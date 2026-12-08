import { readFile, writeFile, rm, mkdir, copyFile, cp } from 'node:fs/promises';
import { marked } from 'marked';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
const dist = new URL('../dist/', import.meta.url);
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const slug = s => s.toLowerCase().replaceAll('’','').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const inline = s => marked.parseInline(s);
const sectionize = s => {
  const [start, ...parts] = s.trim().split(/^## /m);
  return { start, sections: parts.map(p => {
    const end = p.indexOf('\n'), title = p.slice(0,end).trim();
    return {title,id:slug(title),html:marked.parse(p.slice(end).trim())};
  })};
};
const nav = home => `<header class="mast"><a class="brand" href="/" aria-label="Tollcoin home"><img src="/mark.svg" width="32" height="32" alt="">Tollcoin</a><nav aria-label="Main"><a href="/"${home?' aria-current="page"':''}>The idea</a><a href="/proposal/"${home?'':' aria-current="page"'}>Proposal</a></nav></header>`;
const layout = ({title,description,body,home,path}) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f8f7f1"><title>${escape(title)}</title><meta name="description" content="${escape(description)}">
<link rel="canonical" href="https://tollcoin.org${path}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="https://tollcoin.org${path}"><link rel="icon" href="/mark.svg" type="image/svg+xml"><link rel="stylesheet" href="/style.css"></head>
<body><a class="skip" href="#main">Skip to content</a><div class="frame">${nav(home)}<main id="main">${body}</main><footer><a class="brand" href="/"><img src="/mark.svg" width="23" height="23" alt="">Tollcoin</a><span>Open protocol proposal</span><a href="#main">Back to top ↑</a></footer></div></body></html>`;
const marker = i => String(i+1).padStart(2,'0');
function article(sections) {
  const toc=sections.map(({title,id},i)=>`<li><a href="#${id}"><span>${marker(i)}</span>${escape(title.replace(/^\d+\. /,''))}</a></li>`).join('');
  return `<div class="reading"><aside><nav aria-label="On this page"><p class="label">On this page</p><ol>${toc}</ol></nav></aside><div class="chapters">${sections.map(({title,id,html},i)=>`<section id="${id}"><div class="number" aria-hidden="true">${marker(i)}</div><h2>${inline(title.replace(/^\d+\. /,''))}</h2>${html.replace(/<table>/g,'<div class="scroll"><table>').replace(/<\/table>/g,'</table></div>')}</section>`).join('')}</div></div>`;
}
await rm(dist,{recursive:true,force:true});
await mkdir(new URL('proposal/',dist),{recursive:true});
const {start,sections}=sectionize(await read('docs/homepage-draft.md'));
const [title,...intro]=start.trim().split('\n');
const blurb='An open protocol proposal for websites to earn from bots, readers to buy a single story, and researchers to put volunteered computing power to use.';
const hero = `<div class="hero hero-illustrated"><div class="hero-copy"><p class="kicker"><span></span> Open protocol proposal</p><h1>${escape(title.slice(2))}</h1><div class="intro">${marked.parse(intro.join('\n'))}</div><div class="actions"><a class="button" href="#${sections[0].id}">Explore the idea <span aria-hidden="true">↓</span></a><a href="/proposal/">Read the proposal <span aria-hidden="true">→</span></a></div></div><figure class="traffic"><img src="/media/catalog-traffic.svg" width="420" height="296" alt="A heavy crawl fills the catalog queue while customers wait. With an agreed rate limit, the same customers share the queue with fewer crawler requests."><figcaption>A crawler could pay for catalog access and agree to leave time between requests.</figcaption></figure></div>`;
await writeFile(new URL('index.html',dist),layout({title:'Tollcoin — What if bots paid their way?',description:blurb,body:hero+article(sections),home:true,path:'/'}));
// The public proposal includes the research, not the internal website production brief.
const graphic = await read('site/media/access-protocol.svg');
const diagram = `<figure class="protocol-flow" id="access-diagram" aria-label="Proposed access protocol">
<figcaption><strong>How a request gets access</strong></figcaption>
<div class="route-controls" role="group" aria-label="Follow a route">${['Compute','Pay','Contribute'].map(label => `<button type="button" data-path="${label.toLowerCase()}">${label}</button>`).join('')}</div>
${graphic}
<p class="route-note" aria-live="polite"></p>
</figure>`;
const proposalSource = (await read('README.md')).replace(/^!\[.*?\]\(site\/media\/access-protocol\.svg\)$/m, () => diagram);
const proposal = sectionize(proposalSource).sections.filter(s=>/^\d+\. /.test(s.title) && !s.title.startsWith('9. '));
const pricing=await read('docs/pricing-research.md');
proposal.splice(4,0,{id:'pricing-research',title:'Pricing experiments',html:marked.parse(pricing.replace(/^# .*\n/,'').replace(/^## /gm,'### '))});
const proposalIntro='<div class="hero"><p class="kicker"><span></span> Concept and research</p><h1>The working proposal</h1><div class="intro"><p>How Tollcoin could work, where we’d start, and what we still need to find out.</p></div></div>';
await writeFile(new URL('proposal/index.html',dist),layout({title:'Working proposal — Tollcoin',description:blurb,home:false,path:'/proposal/',body:proposalIntro+article(proposal)+'<script type="module" src="/protocol-flow.js"></script>' }));
await writeFile(new URL('404.html',dist),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found — Tollcoin</title><link rel="stylesheet" href="/style.css"></head><body><main class="frame hero"><h1>Page not found</h1><p><a href="/">Return to Tollcoin</a></p></main></body></html>');
for(const name of ['style.css','mark.svg','_headers','protocol-flow.js']) await copyFile(new URL('../site/'+name,import.meta.url),new URL(name,dist));
await cp(new URL('../site/media/',import.meta.url),new URL('media/',dist),{recursive:true});
