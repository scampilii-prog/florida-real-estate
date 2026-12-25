import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {onRequest} from '../functions/api/ask-tino.js';
import * as core from '../assets/ask-tino-core.js';
class Element{
 constructor(){this.children=[];this.style={setProperty(k,v,p=''){this[k]=v;this['__p_'+k]=p;},getPropertyValue(k){return this[k]??'';}};this.value='';const classes=new Set();this.classList={add(...cs){cs.forEach(c=>classes.add(c));},remove(...cs){cs.forEach(c=>classes.delete(c));},contains(c){return classes.has(c);},toggle(c){if(classes.has(c)){classes.delete(c);return false;}classes.add(c);return true;}};}
 focus(){this.focused=true}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 setAttribute(k,v){this[k]=v}
 getAttribute(k){return this[k]??null}
 scrollIntoView(){} addEventListener(type,fn){(this.events??={})[type]=fn} after(node){this.nextSibling=node}
 before(node){notices.push(node)}
}
const notices=[],form=new Element(),input=new Element(),messages=new Element(),panel=new Element(),launcher=new Element();
form.parentNode={querySelector:()=>notices[0]};
const langSelect={value:'en'};
const listeners={};
const document={readyState:'complete',documentElement:{lang:'en'},querySelector:selector=>selector==='.tino-launcher'?launcher:selector==='form.tino-input'?form:selector==='#oc-lang-static,#lang'?langSelect:null,getElementById:id=>id==='tinoPanel'?panel:id==='tinoText'?input:messages,createElement:()=>new Element(),createTextNode:text=>({textContent:text}),addEventListener(){}};
const window={addEventListener(type,fn){(listeners[type]??=[]).push(fn);},location:{protocol:'https:',search:''}};let calls=0;
const code=fs.readFileSync(new URL('../assets/ask-tino-client.js',import.meta.url),'utf8').replace(/^import[^\n]+\n/,'');
vm.runInNewContext(code,{...core,document,window,URL,URLSearchParams,AbortController,setTimeout,clearTimeout,fetch:async()=>{calls++;return{ok:true,json:async()=>({reply:'OK'})}}});
assert.equal(calls,0);assert.equal(notices.length,1);
window.toggleTino();assert.equal(launcher['aria-expanded'],'true');assert(input.focused);
window.toggleTino();assert.equal(launcher['aria-expanded'],'false');assert(launcher.focused);
for(const [lang,question,expected]of [['es','Resume en español','Política de privacidad'],['it','Riassumi in italiano','Privacy'],['pt','Resuma em português','Política de privacidade'],['fr','Résume en français','Politique de confidentialité'],['en','Summarize in English','Privacy Policy']]){
 langSelect.value=lang;document.documentElement.lang=lang;
 for(const fn of listeners.siteLanguageChanged||[])fn();
 assert.equal(notices.length,1);
 assert.equal(notices[0].children[1].textContent,expected,'siteLanguageChanged notice mismatch for '+lang);
 input.value=question;await window.fcAskTino.submit({preventDefault(){}});
 assert.equal(notices.length,1);
 const link=notices[0].children[1];assert.equal(link.href,'/privacy#ask-tino-privacy');assert.equal(link.textContent,expected);
}
const page=fs.readFileSync(new URL('../privacy.html',import.meta.url),'utf8');
assert(page.includes('id="ask-tino-privacy"'));
assert(page.includes('Provider retention periods and model-training settings have not been verified'));
assert(page.includes('does not automatically email Sabatino'));
const sharedLoader=fs.readFileSync(new URL('../assets/language-dropdown.js',import.meta.url),'utf8');
const compatibility=fs.readFileSync(new URL('../assets/ask-tino-widget.js',import.meta.url),'utf8');
const clientMatch=sharedLoader.match(/\/assets\/(ask-tino-client\.js)\?v=[^'"\s]+/);
const browserMatch=compatibility.match(/(ask-tino-browser\.js)\?v=[^'"\s]+/);
assert(clientMatch,'Shared loader must reference ask-tino-client.js');
assert(sharedLoader.includes("id='fc-ask-tino-clean'"),'Shared loader must guard single initialization');
assert(compatibility.includes("id='fc-ask-tino-clean'"),'Compatibility loader must share fc-ask-tino-clean guard');
assert(compatibility.includes(clientMatch[0])||browserMatch,'Compatibility loader must resolve to an approved Ask Tino runtime');
assert(fs.existsSync(new URL('../assets/'+clientMatch[1],import.meta.url)),'Shared Ask Tino client file must exist');
if(browserMatch)assert(fs.existsSync(new URL('../assets/'+browserMatch[1],import.meta.url)),'Ask Tino browser bundle must exist');
console.log('PASS: visible chat notice before first send, five languages, no duplicate notices, privacy anchor, single-loader guard and accurate provider limits.');

// Obvious synthetic sensitive values stay in the input, never in chat history or fetch.
for(const value of ['SSN: 123-45-6789','Password: synthetic-secret','4111 1111 1111 1111']){
 assert(core.sensitiveInput(value));const before=calls;input.value=value;
 await window.fcAskTino.submit({preventDefault(){}});assert.equal(calls,before);assert.equal(input.value,value);
 assert(!JSON.stringify(messages.children).includes(value));
}
for(const value of ['Budget $550,000','Call (941) 270-4877','What is a Social Security number?'])assert(!core.sensitiveInput(value));
const originalFetch=globalThis.fetch;let upstreamCalls=0;
try{
 globalThis.fetch=async()=>{upstreamCalls++;throw Error('Unexpected upstream');};
 const request=body=>new Request('https://floridacostiera.com/api/ask-tino',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 for(const body of [{message:'SSN: 123-45-6789'},{message:'Summarize',history:[{role:'user',content:'Password: synthetic-secret'}]}]){
  const r=await onRequest({request:request(body)});assert.equal(r.status,200);const data=await r.json();assert.deepEqual(data.criteria,{});assert(!data.reply.includes('synthetic-secret'));assert(!data.reply.includes('123-45-6789'));
 }
 const response=await onRequest({request:request({message:'Charlotte',history:{unexpected:true}})});assert.equal(response.status,200);
 assert.equal(upstreamCalls,1); // The malformed history is ignored; ordinary message reaches the model.
}finally{globalThis.fetch=originalFetch;}
console.log('PASS: sensitive-input browser/API checks and malformed-history recovery.');
