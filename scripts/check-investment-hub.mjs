import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('calculators.html'),elements={};
for(const m of html.matchAll(/id="(inv-[^"]+)"/g))elements[m[1]]={value:'',textContent:'',style:{},events:{},addEventListener(type,fn){(this.events[type]??=[]).push(fn)}};
for(const m of html.matchAll(/<input[^>]*id="(inv-[^"]+)"[^>]*>/g))elements[m[1]].value=m[0].match(/value="([^"]+)"/)?.[1]||'';
let printed='';const popup={document:{open(){},write(t){printed=t},close(){}},focus(){}};
const scope={document:{getElementById:id=>{assert(elements[id],'Missing '+id);return elements[id]}},Intl,window:{open(){return popup}},alert(){throw Error('Unexpected popup failure')}};
vm.runInNewContext(read('assets/investment-calculator-hub.js'),scope);
vm.runInNewContext(read('assets/investment-hub-extras.js'),scope);
assert.equal(elements['inv-income'].textContent,'$31,920');assert.equal(elements['inv-gross-yield'].textContent,'9.60%');assert.equal(elements['inv-net-yield'].textContent,'4.96%');
assert.equal(elements['inv-scenario-cashflow-change'].textContent,'−$1,400');
elements['inv-scenario-insurance'].value='3600';elements['inv-scenario-insurance'].events.input.forEach(fn=>fn());assert.equal(elements['inv-scenario-cashflow-change'].textContent,'+$0');
assert.equal(elements['inv-noi'].textContent,'$17,366');
elements['inv-rate'].value='0';elements['inv-rate'].events.input.forEach(fn=>fn());assert.equal(elements['inv-debt'].textContent,'$8,750');
elements['inv-down'].value='100';elements['inv-down'].events.input.forEach(fn=>fn());assert.equal(elements['inv-debt'].textContent,'$0');
for(const alias of ['/investment-center','/investment-center.html','/investment-center/'])assert(read('_redirects').includes(alias+' /calculators#investment-calculator 301'));
assert.equal((html.match(/class="tool-box"/g)||[]).length,7);
for(const id of ['inv-returns-title','inv-investment-report-title','inv-scenario-insurance'])assert(html.includes('id="'+id+'"'),'Investment detail missing '+id);
console.log('Investment hub: yields, insurance scenario, printable report, zero-interest/cash cases and legacy redirects passed.');
// Exercise the current shared export controller: iframe PDF and rich clipboard email draft.
let exportClick,reportHtml='',clipboardItem;
const field={id:'sample',tagName:'INPUT',type:'number',value:'123',labels:[{textContent:'Sample & input'}]};
const sections={};
for(const id of ['investment-calculator','mortgage','buyer-costs','seller-net','affordability','loans','dates'])sections[id]={
 id,querySelectorAll(selector){return selector==='input,select'?[field]:[]},
 querySelector(selector){return selector==='h2'?{textContent:'Report <'+id+'>'}:selector==='.tool-results'?{innerText:'Estimated result: $123.45 <example>'+(id==='investment-calculator'?'\nNet operating income: '+elements['inv-noi'].textContent:'')}:null}
};
const exportDocument={readyState:'complete',documentElement:{lang:'en'},querySelectorAll(){return []},addEventListener(type,fn){if(type==='click')exportClick=fn},getElementById(id){return sections[id]||elements[id]},createElement(tag){assert.equal(tag,'iframe');return {style:{}}},body:{appendChild(frame){reportHtml=frame.srcdoc;}}};
const exportWindow={location:{href:''},confirm(){assert.fail('Unexpected clipboard fallback')}};
class ClipboardItemMock{constructor(data){this.data=data}}
class ObserverMock{observe(){}}
const exportScope={document:exportDocument,window:exportWindow,navigator:{clipboard:{write(items){clipboardItem=items[0];return Promise.resolve()}}},ClipboardItem:ClipboardItemMock,Blob,MutationObserver:ObserverMock,setTimeout(){return 0},clearTimeout(){},Intl};
vm.runInNewContext(read('assets/calculators-export.js'),exportScope);
function click(action,id){
 const button={dataset:{calcAction:action,calcId:id},closest(selector){return selector==='.tool-box'?sections[id]:null}};
 let prevented=false;
 exportClick({preventDefault(){prevented=true},stopImmediatePropagation(){},target:{closest(selector){return selector==='[data-calc-action]'?button:null}}});
 assert(prevented,'Calculator action not handled');
}
for(const id of Object.keys(sections)){
 assert(html.includes('data-calc-action="pdf" data-calc-id="'+id+'"'));
 assert(html.includes('data-calc-action="email" data-calc-id="'+id+'"'));
 click('email',id);await Promise.resolve();
 const email=new URL(exportWindow.location.href);assert.equal(email.protocol,'mailto:');
 assert(email.searchParams.get('subject').includes('Florida Costiera'));
 const plain=await clipboardItem.data['text/plain'].text(),rich=await clipboardItem.data['text/html'].text();
 assert(plain.includes('Estimated result: $123.45 <example>')&&plain.includes('Sample & input: 123'));
 assert(rich.includes('Sample &amp; input')&&rich.includes('&lt;example&gt;'),'Email data must be escaped');
 click('pdf',id);assert(reportHtml.includes('Sample &amp; input')&&reportHtml.includes('&lt;example&gt;'),'PDF data must be escaped');
 if(id==='investment-calculator')assert(reportHtml.includes('Entered Assumptions')&&reportHtml.includes('Insurance scenario')&&reportHtml.includes('+$0')&&reportHtml.includes('$17,366'),'PDF must include insurance scenario');
}
console.log('All seven PDF/email controls: iframe report, rich clipboard, mail draft and escaped results passed.');
let navigationClick,lastScroll;
const navigationLocation={hash:''};
const navigationSections=Object.fromEntries(Object.keys(sections).map(id=>[id,{id,classList:{contains(c){return c==='tool-box'}},getBoundingClientRect(){return {top:300}},setAttribute(){},focus(options){assert.equal(options.preventScroll,true)}}]));
const navigationRoot={addEventListener(type,fn){navigationClick=fn},contains(){return true}};
vm.runInNewContext(read('assets/calculator-navigation.js'),{document:{querySelector(selector){return selector==='.tool-nav'?navigationRoot:{getBoundingClientRect(){return {bottom:98}}}},getElementById(id){return navigationSections[id]}},location:navigationLocation,history:{pushState(a,b,hash){navigationLocation.hash=hash}},window:{scrollY:100,scrollTo(options){lastScroll=options}}});
for(const id of Object.keys(navigationSections)){
 let prevented=false;navigationClick({preventDefault(){prevented=true},stopImmediatePropagation(){},target:{closest(){return {getAttribute(){return '#'+id}}}}});
 assert(prevented);assert.equal(navigationLocation.hash,'#'+id);assert.equal(lastScroll.top,288);assert.equal(lastScroll.behavior,'instant');
}
console.log('Seven navigation destinations: direct jump, fixed-header offset and focus passed.');
