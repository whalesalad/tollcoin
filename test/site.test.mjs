import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, access} from 'node:fs/promises';
const root=new URL('../dist/',import.meta.url);
const pages=['index.html','proposal/index.html','404.html'];
for(const file of pages){
  test(file+' has a document title and one main heading',async()=>{
    const html=await readFile(new URL(file,root),'utf8');
    assert.match(html,/<title>[^<]+<\/title>/);
    assert.equal([...html.matchAll(/<h1>/g)].length,1);
  });
  test(file+' local links and section targets resolve',async()=>{
    const html=await readFile(new URL(file,root),'utf8');
    const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(x=>x[1]);
    assert.equal(new Set(ids).size,ids.length);
    for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      if(url.startsWith('/') && url.includes('#')){
        const [path, id]=url.split('#');
        const target=await readFile(new URL(path.slice(1)+(path.endsWith('/')?'index.html':''),root),'utf8');
        assert.ok(target.includes(' id="'+id+'"'),url);
      } else if(url.startsWith('#')) assert.ok(ids.includes(url.slice(1)),url);
      else if(url.startsWith('/')) await access(new URL(url.slice(1)+(url.endsWith('/')?'index.html':''),root));
    }
  });
}
test('proposal includes pricing research and omits the internal website brief',async()=>{
  const html=await readFile(new URL('proposal/index.html',root),'utf8');
  assert.match(html,/price experiment/i);
  assert.match(html,/first technical prototype/);
  assert.doesNotMatch(html,/Suggested hero copy|Landing page implementation brief/);
});
test('the proposal diagram offers all three routes and loads its interaction module',async()=>{
  const html=await readFile(new URL('proposal/index.html',root),'utf8');
  assert.match(html,/<svg[^>]*aria-labelledby="flow-title flow-desc"/);
  for(const route of ['compute','pay','contribute']){
    assert.ok(html.includes('data-path="'+route+'"'));
    assert.ok(html.includes('data-route="'+route+'"'));
  }
  assert.ok(html.includes('type="module" src="/protocol-flow.js"'));
});
