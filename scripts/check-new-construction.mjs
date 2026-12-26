import {readFileSync,readdirSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('new-construction.html');
const source=JSON.parse(read('assets/new-construction-locations.json'));
const allLinks=[...source.cities,...source.zipCodes,...source.counties,...source.amenities,source.allCommunities];
const official=new Set(allLinks.map(x=>x.url));
const approved=u=>{const x=new URL(u);return x.protocol==='https:'&&x.hostname==='www.showingnew.com'&&x.pathname.startsWith('/sabatinocampilii/')&&official.has(u);};
assert.equal(source.cities.length,18);assert.equal(source.zipCodes.length,29);assert.equal(source.counties.length,4);assert.equal(source.amenities.length,8);
for(const x of allLinks){
 assert(approved(x.url),x.url);
 const anchor=[...html.matchAll(/<a\b[^>]*>/g)].map(m=>m[0]).find(a=>a.includes('href="'+x.url.replaceAll('&','&amp;')+'"'));
 assert(anchor,x.url+' missing');assert(anchor.includes('target="_self"'));assert(anchor.includes('data-fc-same-tab'));
}
const allowedWidgetUrls=[source.source,source.source+'/new-homes-today',source.source+'/home/redirecttoresultspage'];
for(const m of html.matchAll(/(?:href|action|value)="(https:\/\/www\.showingnew\.com\/[^"<>]+)"/g))assert(allowedWidgetUrls.includes(m[1])||approved(m[1]),'Unapproved New Construction link '+m[1]);
assert(!html.includes('stellarmls.com/homes-for-sale/'),'New Construction must not use Stellar MLS');
assert.match(html,/<form\b[^>]*action="https:\/\/www\.showingnew\.com\/sabatinocampilii\/home\/redirecttoresultspage"[^>]*method="post"[^>]*target="_self"/);
assert.match(html,/<input\b[^>]*name="SearchText"[^>]*value="" required/);
for(const field of ['QuickMoveIn','PriceLow','PriceHigh','BedRooms','Bathrooms','SqFtLow'])assert(html.includes('name="'+field+'"'),field);
assert(!html.includes('id="nc-quick-form"'),'Duplicate search form remains');
assert(!html.includes('value="Tampa-St. Petersburg, FL Area"'),'Unwanted Tampa default');
const directory=html.match(/<section\b[^>]*id="nc-area-search"[\s\S]*?<\/section>/)?.[0];assert(directory,'Location directory missing');
const groups=[...directory.matchAll(/<details\b[^>]*name="fc-new-construction-directory"[^>]*>[\s\S]*?<\/details>/g)].map(m=>m[0]);
assert.equal(groups.length,4,'Four approved expandable location groups');
assert.deepEqual(groups.map(g=>(g.match(/<a\b/g)||[]).length),[18,4,29,9]);
assert(groups.every(g=>/<summary>[^<]+<\/summary>/.test(g)),'Every directory group must have a visible native disclosure label');
assert(html.indexOf('id="nc-area-search"')<html.indexOf('class="fc-nc-paths"'));
assert(/Powered by(?:&nbsp;|\s)+<a[^>]*href="https:\/\/www\.showingnew\.com\/sabatinocampilii"/.test(html),'Official provider attribution');
assert(html.includes('images/fc-editorial-196.webp'),'Allocated distinct hero photograph');
assert(html.includes('assets/fc-nc-original-portrait.webp'),'Approved original portrait');
assert(!/<iframe\b/i.test(html),'Use official HTML widget, not a copy of whole ShowingNew site');
const guide=html.match(/<section\b[^>]*id="fc-newbuild-diligence-20261012"[\s\S]*?<\/section>/)[0];
assert.equal((guide.match(/class="fc-nc-guide-stage(?: fc-nc-first-visit)?"/g)||[]).length,5);
assert.equal((guide.match(/<details class="fc-nc-question">/g)||[]).length,16);
assert.equal((guide.match(/href="https:/g)||[]).length,15);
assert(guide.includes('https://www.floridabar.org/public/consumer/pamphlet006/'));
assert(guide.includes('https://www.flsenate.gov/Laws/Statutes/2026/553.837'));
assert(guide.includes('https://www.nar.realtor/the-facts/consumer-guide-to-written-buyer-agreements'));
assert(guide.includes('https://www.floridarealtors.org/law-ethics/library/compensation-commission'));
assert(guide.includes('If the builder covers the full fee agreed with your agent, you pay $0 out of pocket'));
assert(guide.includes('must be disclosed to all interested parties'));
assert(guide.includes('no credit is guaranteed'));
assert(guide.includes('Going alone does not guarantee a discount'));
assert(!/sabatino/i.test(guide));
assert(/<a\b(?=[^>]*href="#fc-newbuild-diligence-20261012")(?=[^>]*data-fc-nc-scroll)[^>]*>Read the buyer’s guide ↓/.test(html));
assert(html.indexOf('class="fc-nc-buy-alert"')<html.indexOf('id="nc-area-search"'));
assert(guide.includes('Your new construction buyer’s guide'));
assert(guide.includes('Before visiting a builder'));
assert(guide.includes('Your buyer’s agent can accompany you and register you with the builder according to its policy.'));
assert(html.includes('.fc-nc-buyer-guide .fc-nc-guide-grid{border-left:3px solid #b58b4e}'));
assert(guide.includes('Select any question to learn what to do and why it matters.'));
assert.equal((guide.match(/href="#fc-nc-alert-title"/g)||[]).length,1);
assert(html.includes('id="fc-nc-alert-title"'));
assert(html.includes('#fc-nc-alert-title{scroll-margin-top:125px}'));
assert(html.includes('id="nc-showing-search"')&&html.includes('id="nc-area-search"'),'Official widget and location directory both remain');
assert(/<a\b(?=[^>]*href="#fc-newbuild-diligence-20261012")(?=[^>]*data-fc-nc-scroll)[^>]*>Back to the buyer’s guide/.test(guide));
assert(html.includes('id="fc-nc-exact-navigation"'));

for(const p of readdirSync(new URL('../',import.meta.url)).filter(p=>p.endsWith('.html')&&!/OFFLINE|calculators_seis|ask-tino-preview/.test(p))){
 const page=read(p);
 if(p==='new-construction.html')continue;
 const providerUrls=[...page.matchAll(/https?:\/\/[^"'\s<>]+/gi)].map(m=>m[0]).filter(u=>/onehome\.com|showingnew\.com|matrix\.miami|matrix\.miamire|miamirealtors\.com/i.test(u));
 for(const url of providerUrls){
  assert(p==='port-charlotte.html'&&url==='https://www.showingnew.com/sabatinocampilii/homes/florida/punta-gorda/city-port-charlotte'&&approved(url),p+' contains unapproved provider URL '+url);
  const anchors=[...page.matchAll(/<a\b[^>]*>/g)].map(m=>m[0]).filter(a=>a.includes('href="'+url+'"'));
  assert(anchors.length&&anchors.every(a=>a.includes('target="_self"')&&a.includes('data-fc-same-tab')),'Port Charlotte official new construction links must open same tab');
 }
}
const shared=read('assets/language-dropdown.js');
const fn=shared.match(/function qualifies\(a\)\{[\s\S]*?return \/\^https\?:\$\/[\s\S]*?;\}/)?.[0];assert(fn);
const qualifies=vm.runInNewContext('('+fn+')',{location:{href:'https://floridacostiera.com/new-construction',hostname:'floridacostiera.com'},URL});
const anchor=(href,attributes={})=>({href,get target(){return attributes.target??''},set target(value){attributes.target=value},hasAttribute:k=>k in attributes,getAttribute:k=>attributes[k]??null,setAttribute:(k,v)=>{attributes[k]=v},removeAttribute:k=>{delete attributes[k]}});
const link=anchor(source.cities[0].url,{target:'_self','data-fc-same-tab':''});
assert.equal(qualifies(link),false);assert.equal(link.target,'_self');assert(link.hasAttribute('data-fc-same-tab'));assert(!link.hasAttribute('data-fc-external'));assert(!link.hasAttribute('aria-description'));
assert.equal(qualifies(anchor('https://stellarmls.com.example.com/')),true);
assert.equal(qualifies(anchor('https://www.showingnew.com/sabatinocampilii3/')),true);
console.log('ShowingNew: official personalized HTML widget, empty location, 18 cities and communities, 29 ZIPs, 4 counties and 8 scoped amenities in four expandable groups, same-tab navigation and provider attribution.');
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

// New Construction is once again a local page with the official widget.
const middleware=vm.runInNewContext(read('functions/_middleware.js').replace('export async function onRequest','async function onRequest')+'\n;onRequest',{URL,Response,Headers,Request});
for(const path of ['/new-construction','/new-construction.html','/new-construction/']){
 const response=await middleware({request:new Request('https://floridacostiera.com'+path),next:()=>new Response('Official widget page',{headers:{'Content-Type':'text/plain'}})});
 assert.equal(response.status,200);assert.equal(await response.text(),'Official widget page');
}
assert(read('sitemap.xml').includes('<loc>https://floridacostiera.com/new-construction</loc>'));
const other=await middleware({request:new Request('https://floridacostiera.com/search-properties'),next:()=>new Response('Stellar MLS search',{headers:{'Content-Type':'text/plain'}})});assert.equal(await other.text(),'Stellar MLS search');
console.log('New Construction route: local widget page restored; Stellar route unchanged.');
