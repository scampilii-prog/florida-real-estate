// Regression gate: Florida Costiera no longer publishes the legacy timeline tool.
// Keep general transaction education, original buyer/seller content, and all other features.
import {readFileSync,readdirSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),read=p=>readFileSync(new URL(p,root),'utf8');
const pages=readdirSync(root).filter(n=>n.endsWith('.html')&&!/OFFLINE|calculators_seis|ask-tino-preview/.test(n));
let count=0;
for(const name of pages){
 const html=read(name);
 assert(!/href\s*=\s*["'](?:\/)?buy(?:\.html)?#(?:contract-deadline-planner|buyer-contract-timeline)/i.test(html),name+' links to retired timeline');
 assert(!/assets\/buyer-timeline\.(?:js|css)|id=["'](?:contract-deadline-planner|buyer-contract-timeline|closing-timeline-intro)["']|My Closing Timeline|Create My Timeline|Open Buyer Closing Timeline/i.test(html),name+' contains retired tool');
 for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)){
  if(/src=|application\/ld\+json|type="module"/.test(m[1]))continue;
  new vm.Script(m[2],{filename:name+' inline script'});count++;
 }
}
const buy=read('buy.html'),sell=read('sell.html');
for(const section of ['id="international-buyers"','id="get-prepared"','id="working-together"','href="buyers-guide.html"','href="search-properties.html"','id="coast-inquiry"'])assert(buy.includes(section),'Original Buyer content missing: '+section);
for(const section of ['id="seller-contract-milestones"','href="sellers-guide.html"','id="coast-inquiry"'])assert(sell.includes(section),'Original Seller content missing: '+section);
console.log('PASS: retired timeline absent from '+pages.length+' public HTML pages; original Buy/Sell content retained; '+count+' inline scripts parse.');
