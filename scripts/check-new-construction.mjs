import {readFileSync,readdirSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('new-construction.html');
const source=JSON.parse(read('assets/new-construction-locations.json'));
const approved=u=>{const x=new URL(u);return x.protocol==='https:'&&x.hostname==='www.showingnew.com'&&x.pathname.startsWith('/sabatinocampilii/homes/florida/')&&/\/(city-|postalcode-)[a-z0-9-]+\/?$/.test(x.pathname)&&!x.search;};
assert.equal(source.cities.length,16);assert.equal(source.zipCodes.length,26);
for(const x of [...source.cities,...source.zipCodes]){
 assert(approved(x.url),x.url);
 const anchor=[...html.matchAll(/<a\b[^>]*>/g)].map(m=>m[0]).find(a=>a.includes('href="'+x.url.replaceAll('&','&amp;')+'"'));
 assert(anchor,x.url+' missing');assert(anchor.includes('target="_self"'));assert(anchor.includes('data-fc-same-tab'));
}
for(const m of html.matchAll(/(?:href|value)="(https:\/\/www\.showingnew\.com\/[^"<>]+)"/g))assert(m[1]===source.source||approved(m[1]),'Unapproved New Construction link '+m[1]);
assert(!html.includes('stellarmls.com/homes-for-sale/'),'New Construction must not use Stellar MLS');
assert(html.includes('href="https://www.showingnew.com/sabatinocampilii" target="_self" rel="noopener noreferrer" data-fc-same-tab>Search Anywhere in Florida</a>'),'Statewide search must open personalized ShowingNew in the same tab');
assert(!/<iframe\b/i.test(html),'Search should direct visitors to ShowingNew, not embed it');
assert.match(html,/<form\b[^>]*id="nc-quick-form"[^>]*data-fc-location-search/);
assert.match(html,/<select id="nc-quick-location" required><option value="https:\/\/www\.showingnew\.com\/sabatinocampilii" selected>All Florida<\/option>/);
assert.equal((html.match(/<option value="https:\/\/www\.showingnew\.com\//g)||[]).length,43);
for(const p of readdirSync(new URL('../',import.meta.url)).filter(p=>p.endsWith('.html')&&!/OFFLINE|calculators_seis|ask-tino-preview/.test(p))){
 const page=read(p);
 if(p==='new-construction.html')continue;
 assert(!/https?:\/\/[^"'\s<>]*(?:onehome\.com|showingnew\.com|matrix\.miami|matrix\.miamire|miamirealtors\.com)/i.test(page),p+' contains a legacy property search link');
}
const shared=read('assets/language-dropdown.js');
const fn=shared.match(/function qualifies\(a\)\{[\s\S]*?return \/\^https\?:\$\/[\s\S]*?;\}/)?.[0];assert(fn);
const qualifies=vm.runInNewContext('('+fn+')',{location:{href:'https://floridacostiera.com/new-construction',hostname:'floridacostiera.com'},URL});
const anchor=(href,attributes={})=>({href,get target(){return attributes.target??''},set target(value){attributes.target=value},hasAttribute:k=>k in attributes,getAttribute:k=>attributes[k]??null,setAttribute:(k,v)=>{attributes[k]=v},removeAttribute:k=>{delete attributes[k]}});
const link=anchor(source.cities[0].url,{target:'_self','data-fc-same-tab':''});
assert.equal(qualifies(link),false);assert.equal(link.target,'_self');assert(link.hasAttribute('data-fc-same-tab'));assert(!link.hasAttribute('data-fc-external'));assert(!link.hasAttribute('aria-description'));
assert.equal(qualifies(anchor('https://stellarmls.com.example.com/')),true);
assert.equal(qualifies(anchor('https://www.showingnew.com/sabatinocampilii3/')),true);
let selected='',handler,assigned='',prevented=false;
const form={hasAttribute:name=>name==='data-fc-new-construction',querySelector:()=>({value:selected}),addEventListener:(name,fn)=>{assert.equal(name,'submit');handler=fn}};
vm.runInNewContext(read('assets/fc-location-search.js'),{document:{querySelectorAll:()=>[form]},window:{location:{assign:u=>assigned=u}}});
for(const entry of [{url:source.source},...source.cities,...source.zipCodes]){selected=entry.url;handler({preventDefault(){prevented=true}});assert(prevented);assert.equal(assigned,entry.url)}
for(const value of ['https://portal.onehome.com/','https://stellarmls.com.example.com/','https://www.stellarmls.com/homes-for-sale/33903?referrer=123','https://www.stellarmls.com/homes-for-sale/33903?referrer=278015732','https://www.showingnew.com/sabatinocampilii3/homes/florida/fort-myers/postalcode-33903','']){selected=value;assigned='';handler({preventDefault(){}});assert.equal(assigned,'','Unapproved destination '+value)}
console.log('ShowingNew: All Florida plus 16 city/community selections and 26 ZIP links; personalized portal, same-tab search, and no ShowingNew on other public pages verified.');

const home=read('index.html'), search=read('search-properties.html');
for(const page of [home,search]){
 assert.match(page,/<form\b[^>]*data-fc-search-modes/);
 assert.match(page,/data-fc-search-field="zip" hidden/);
 assert(page.includes('https://www.stellarmls.com/homes-for-sale/port-charlotte-fl?referrer=278015732'));assert(page.includes('https://www.stellarmls.com/homes-for-sale/33981?referrer=278015732'));
 const modesForm=page.match(/<form\b[^>]*data-fc-search-modes[\s\S]*?<\/form>/)[0];
 assert.equal((modesForm.match(/<option value="https:\/\/www\.stellarmls\.com\//g)||[]).length,44);
}
assert.match(search,/<article class="location fc-port-charlotte-card" id="port-charlotte">[\s\S]*?private-preview\/12198-kneeland-terrace\.html[\s\S]*?Search Port Charlotte/);
const radios=[{value:'city',checked:true},{value:'zip',checked:false}].map(r=>({...r,addEventListener(name,fn){this.change=fn}}));
const fields=['city','zip'].map(type=>({hidden:false,control:{disabled:false,value:type==='city'?'https://www.stellarmls.com/homes-for-sale/port-charlotte-fl?referrer=278015732':'https://www.stellarmls.com/homes-for-sale/33981?referrer=278015732'},getAttribute:()=>type,querySelector(){return this.control}}));
let mixedHandler,mixedAssigned;
const mixed={querySelectorAll:q=>q.includes('mode')?radios:fields,querySelector:()=>fields[0].control,addEventListener:(name,fn)=>{mixedHandler=fn}};
vm.runInNewContext(read('assets/fc-location-search.js'),{document:{querySelectorAll:()=>[mixed]},window:{location:{assign:u=>mixedAssigned=u}}});
assert(!fields[0].hidden&&fields[1].hidden&&fields[1].control.disabled);
mixedHandler({preventDefault(){}});assert.equal(mixedAssigned,'https://www.stellarmls.com/homes-for-sale/port-charlotte-fl?referrer=278015732');
radios[0].checked=false;radios[1].checked=true;radios[1].change();
assert(fields[0].hidden&&fields[0].control.disabled&&!fields[1].hidden&&!fields[1].control.disabled);
mixedHandler({preventDefault(){}});assert.equal(mixedAssigned,'https://www.stellarmls.com/homes-for-sale/33981?referrer=278015732');
fields[1].control.value='https://example.com';mixedAssigned='';mixedHandler({preventDefault(){}});assert.equal(mixedAssigned,'');
console.log('Home and Search Properties: city/ZIP mode, 12 city links and 32 verified ZIP choices, featured Port Charlotte listing and blocked unapproved URLs passed.');

const questions=read('questions.html');
assert((questions.match(/<details\b[^>]*class="fc-photo-attribution"/g)||[]).length<=1);
assert.match(questions,/<a class="qa-coast-link" href="#coast-inquiry">Tell Tino about your plans/);
const qScript=questions.match(/<script id="fc-inquiry-anchor-alignment-20261013">([\s\S]*?)<\/script>/)[1];
let qClick,qScroll,qFocus,qHash,qPrevented;
const heading={setAttribute(){},focus:opts=>{qFocus=opts.preventScroll}};
const box={getBoundingClientRect:()=>({top:700}),querySelector:()=>heading};
const sec={querySelector:s=>s==='.lead-intake-inner'?box:null};
vm.runInNewContext(qScript,{document:{getElementById:()=>sec,querySelector:()=>({getBoundingClientRect:()=>({bottom:94})}),querySelectorAll:()=>[{addEventListener:(event,cb)=>{qClick=cb}}]},window:{scrollY:120,matchMedia:()=>({matches:false}),scrollTo:o=>{qScroll=o.top}},location:{hash:''},history:{pushState:(a,b,c)=>{qHash=c}}});
qClick({preventDefault(){qPrevented=true}});
assert.equal(qScroll,712);assert.equal(qHash,'#coast-inquiry');assert(qFocus&&qPrevented);
console.log('Questions CTA: actual shared inquiry container receives focus and scroll; one collapsed credit section.');

assert(!home.includes('<a class="gold" href="search-properties.html#property-search">Search Properties</a>'),'duplicated Home search action');assert(!home.includes('src="images/fc-editorial-055.webp"'),'unrelated hotel image remains on Home');

// The original directory remains as a recoverable source; the public route bypasses it.
const middleware=vm.runInNewContext(read('functions/_middleware.js').replace('export async function onRequest','async function onRequest')+'\n;onRequest',{URL,Response,Headers,Request});
for(const path of ['/new-construction','/new-construction.html','/new-construction/']){
 const response=await middleware({request:new Request('https://floridacostiera.com'+path+'?utm_source=local-test'),next:()=>{throw Error('Do not serve intermediate new construction page')}});
 assert.equal(response.status,302);assert.equal(response.headers.get('Location'),source.source);assert.equal(response.headers.get('Cache-Control'),'no-store');
}
assert(!read('sitemap.xml').includes('<loc>https://floridacostiera.com/new-construction</loc>'),'External redirect must not be indexed as a local page');
const other=await middleware({request:new Request('https://floridacostiera.com/search-properties'),next:()=>new Response('Stellar MLS search',{headers:{'Content-Type':'text/plain'}})});assert.equal(await other.text(),'Stellar MLS search');
console.log('New Construction route: direct personalized portal redirect; clean URL; Stellar route unchanged.');
