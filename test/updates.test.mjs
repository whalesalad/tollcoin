import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from '../worker/updates.js';

function setup(){
  const db=new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../migrations/0001_project_updates.sql',import.meta.url),'utf8'));
  const env={SIGNUP_LIMIT:{limit:async()=>({success:true})},UPDATES_DB:{prepare(sql){return {bind(...args){return {run:async()=>db.prepare(sql).run(...args)};}};}}};
  const post=(fields,route='join',headers={})=>worker.fetch(new Request('https://tollcoin.org/updates/'+route,{method:'POST',body:new URLSearchParams(fields),headers}),env);
  return {db,env,post};
}
test('signup is durable and case-insensitive duplicates keep their original consent and leave key',async()=>{
  const {post,db}=setup();
  const r=await post({email:'  Reader@example.org '});assert.equal(r.status,200);
  const row=db.prepare('SELECT * FROM subscribers').get();
  assert.equal(row.email,'Reader@example.org');assert.equal(row.consent_version,'project-updates-v1');
  const again=await post({email:'reader@example.org'});assert.equal(await again.text(),await r.text());
  assert.deepEqual(db.prepare('SELECT * FROM subscribers').all(),[row]); db.close();
});
test('unsubscribe requires confirmation and only removes the matching subscriber',async()=>{
  const {db,env,post}=setup();
  await post({email:'one@example.org'});await post({email:'two@example.org'});
  const {leave_key:key}=db.prepare('SELECT leave_key FROM subscribers WHERE email=?').get('one@example.org');
  assert.equal((await worker.fetch(new Request('https://tollcoin.org/updates/leave?key='+key),env)).status,200);
  assert.equal(db.prepare('SELECT count(*) AS n FROM subscribers').get().n,2);
  assert.equal((await post({key},'leave')).status,200);
  assert.equal(db.prepare('SELECT email FROM subscribers').get().email,'two@example.org');db.close();
});
test('rejects invalid submissions, ignores the trap, and respects the rate limit',async()=>{
  const {db,env,post}=setup();
  assert.equal((await post({email:'invalid'})).status,400);
  assert.equal((await post({email:'someone@example.org'},'join',{Origin:'https://elsewhere.example'})).status,403);
  assert.equal((await post({email:'someone@example.org',website:'spam'})).status,200);
  assert.equal((await post({email:'a'.repeat(5000)})).status,413);
  env.SIGNUP_LIMIT.limit=async()=>({success:false});
  assert.equal((await post({email:'someone@example.org'})).status,429);
  assert.equal(db.prepare('SELECT count(*) AS n FROM subscribers').get().n,0);db.close();
});
test('does not report success when storage is unavailable',async()=>{
  const {db,post}=setup();db.close();
  assert.equal((await post({email:'reader@example.org'})).status,503);
});
