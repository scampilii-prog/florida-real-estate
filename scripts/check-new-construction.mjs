import {readFileSync,readdirSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('new-construction.html');
const source=JSON.parse(read('assets/new-construction-locations.json'));
const approved=u=>{const x=new URL(u);return x.protocol==='https:'&&x.hostname==='www.stellarmls.com'&&x.pathname.startsWith('/homes-for-sale/')&&x.searchParams.get('referrer')==='278015732';};
assert.equal(source.cities.length,9);assert.equal(source.zipCodes.length,16);
for(const x of [...source.cities,...source.zipCodes]){
 assert(approved(x.url),x.url);
 const anchor=[...html.matchAll(/<a\b[^>]*>/g)].map(m=>m[0]).find(a=>a.includes('href="'+x.url+'"'));
 assert(anchor,x.url+' missing');assert(anchor.includes('target="_self"'));assert(anchor.includes('data-fc-same-tab'));
}
assert(!/<iframe\b/i.test(html),'Search should direct visitors to Stellar MLS, not embed it');
assert.match(html,/<form\b[^>]*id="nc-quick-form"[^>]*data-fc-location-search/);
assert.match(html,/<select id="nc-quick-location" required>/);
assert.equal((html.match(/<option value="https:\/\/www\.stellarmls\.com\//g)||[]).length,25);
for(const p of readdirSync(new URL('../',import.meta.url)).filter(p=>p.endsWith('.html')&&!/OFFLINE|calculators_seis|ask-tino-preview/.test(p))){
 const page=read(p);
 assert(!/https?:\/\/[^"'\s<>]*(?:onehome\.com|showingnew\.com|matrix\.miami|matrix\.miamire|miamirealtors\.com)/i.test(page),p+' contains a legacy property search link');
}
const shared=read('assets/language-dropdown.js');
const fn=shared.match(/function qualifies\(a\)\{[\s\S]*?return \/\^https\?:\$\/[\s\S]*?;\}/)?.[0];assert(fn);
const qualifies=vm.runInNewContext('('+fn+')',{location:{href:'https://floridacostiera.com/new-construction',hostname:'floridacostiera.com'},URL});
const anchor=(href,attributes={})=>({href,get target(){return attributes.target??''},set target(value){attributes.target=value},hasAttribute:k=>k in attributes,getAttribute:k=>attributes[k]??null,setAttribute:(k,v)=>{attributes[k]=v},removeAttribute:k=>{delete attributes[k]}});
const link=anchor(source.cities[0].url,{target:'_blank','data-fc-external':'','aria-description':'External website'});
assert.equal(qualifies(link),false);assert.equal(link.target,'_self');assert(link.hasAttribute('data-fc-same-tab'));assert(!link.hasAttribute('data-fc-external'));assert(!link.hasAttribute('aria-description'));
assert.equal(qualifies(anchor('https://stellarmls.com.example.com/')),true);
let selected='',handler,assigned='',prevented=false;
const form={querySelector:()=>({value:selected}),addEventListener:(name,fn)=>{assert.equal(name,'submit');handler=fn}};
vm.runInNewContext(read('assets/fc-location-search.js'),{document:{querySelectorAll:()=>[form]},window:{location:{assign:u=>assigned=u}}});
for(const entry of [...source.cities,...source.zipCodes]){selected=entry.url;handler({preventDefault(){prevented=true}});assert(prevented);assert.equal(assigned,entry.url)}
for(const value of ['https://portal.onehome.com/','https://stellarmls.com.example.com/','https://www.stellarmls.com/homes-for-sale/33903?referrer=123','']){selected=value;assigned='';handler({preventDefault(){}});assert.equal(assigned,'','Unapproved destination '+value)}
console.log('Stellar MLS: 9 city/community and 16 ZIP links, safe same-tab search and no legacy provider links on public pages verified.');
