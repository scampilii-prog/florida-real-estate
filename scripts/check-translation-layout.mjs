import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),read=p=>readFileSync(new URL(p,root),'utf8');
for(const p of readdirSync(root).filter(p=>p.endsWith('.html')&&!/OFFLINE|calculators_seis|ask-tino-preview|seller-home-preparation/.test(p))){
 const html=read(p);
 assert.equal((html.match(/src="assets\/fc-translation-layout\.js\?v=[^"]+"/g)||[]).length,1,p+' translation controller count');
 assert(!/fc-sitemap-translate-position-guard|fc-sitemap-translate-banner-fix/.test(html),p+' contains retired page-specific positioning');
}
const source=read('assets/fc-translation-layout.js');
function makeStyle(){
 const props=new Map(),priorities=new Map();
 return {
  writes:0,
  top:'',
  marginTop:'',
  display:'',
  visibility:'',
  getPropertyValue(k){return props.has(k)?props.get(k):'';},
  getPropertyPriority(k){return priorities.has(k)?priorities.get(k):'';},
  setProperty(k,v,prio=''){this.writes++;props.set(k,String(v));priorities.set(k,prio);if(k==='top')this.top=String(v);if(k==='margin-top')this.marginTop=String(v);if(k==='display')this.display=String(v);if(k==='visibility')this.visibility=String(v);}
 };
}
let frames=[],queued=[],observer,injectedStyles=[],resizeObserved=[];
const rootStyle=makeStyle(),bodyStyle=makeStyle(),bodyChildren=[];
const widgetFrame={
 tagName:'IFRAME',
 parentElement:{},
 style:makeStyle(),
 addEventListener(){},
 closest(sel){return sel==='#google_translate_element'?{}:null;},
 getBoundingClientRect(){return {top:0,bottom:39,height:39,width:150};}
};
const context={
 document:{
  readyState:'complete',
  head:{appendChild(el){injectedStyles.push(el);}},
  body:{
   style:bodyStyle,
   children:bodyChildren,
   appendChild(el){bodyChildren.push(el);}
  },
  documentElement:{lang:'en',clientWidth:1200,style:rootStyle},
  createElement(tag){return {tagName:tag.toUpperCase(),id:'',textContent:'',style:makeStyle()};},
  getElementById(id){return injectedStyles.find(s=>s.id===id)||null;},
  querySelectorAll(sel){
   if(sel.includes('goog-te-banner-frame'))return frames;
   return [];
  },
  addEventListener(){}
 },
 window:{addEventListener(){}},
 WeakSet,
 ResizeObserver:class{constructor(fn){observer=fn;}observe(el){resizeObserved.push(el);}},
 MutationObserver:class{observe(){}},
 requestAnimationFrame(fn){queued.push(fn);},
 getComputedStyle(f){return f.style;}
};
vm.runInNewContext(source,context);
const flush=()=>{while(queued.length)queued.shift()();};
flush();
assert.equal(injectedStyles.length,1,'Must inject global Google Translate hide stylesheet');
assert.equal(injectedStyles[0].id,'fc-gt-hide-bar');
assert(injectedStyles[0].textContent.includes('VIpgJd-ZVi9od-ORHb-OEVmcd'),'Hide CSS must cover new Google Translate banner class');
assert(injectedStyles[0].textContent.includes('--fc-translate-offset:0px!important'),'Hide CSS must pin translate offset to 0px');
assert(injectedStyles[0].textContent.includes('#google_translate_element,#google_translate_element .skiptranslate{display:block!important;visibility:visible!important}'),'Must keep language widget visible');
assert.equal(rootStyle.getPropertyValue('--fc-translate-offset'),'0px');

const bar={
 tagName:'IFRAME',
 parentElement:{},
 style:makeStyle(),
 addEventListener(){},
 closest(){return null;},
 getBoundingClientRect(){return {top:0,bottom:this.height,height:this.height,width:1200};},
 height:39
};
bar.style.display='block';
bar.style.visibility='visible';
const bodySkipWrapper={
 id:'',
 tagName:'DIV',
 classList:{contains(c){return c==='skiptranslate';}},
 querySelector(sel){return sel==='iframe'?bar:null;},
 style:makeStyle()
};
const widgetContainer={
 id:'google_translate_element',
 tagName:'DIV',
 classList:{contains(){return false;}},
 querySelector(){return widgetFrame;},
 style:makeStyle()
};
bodyChildren.push(bodySkipWrapper,widgetContainer);
bodyStyle.top='40px';
bodyStyle.marginTop='40px';
frames=[bar,widgetFrame];
observer();
flush();

assert.equal(rootStyle.getPropertyValue('--fc-translate-offset'),'0px','Toolbar must never displace header');
assert.equal(bar.style.getPropertyValue('display'),'none');
assert.equal(bar.style.getPropertyPriority('display'),'important');
assert.equal(bar.style.getPropertyValue('visibility'),'hidden');
assert.equal(bar.style.getPropertyValue('height'),'0px');
assert.equal(bar.style.getPropertyValue('max-height'),'0px');
assert.equal(bar.style.getPropertyValue('border'),'0');
assert.equal(bodySkipWrapper.style.getPropertyValue('display'),'none','Direct body>.skiptranslate iframe wrapper must be hidden');
assert.equal(widgetContainer.style.getPropertyValue('display'),'','Language widget container must remain untouched');
assert.equal(widgetFrame.style.getPropertyValue('display'),'','Iframe inside #google_translate_element must remain untouched');
assert.equal(bodyStyle.getPropertyValue('top'),'0px');
assert.equal(bodyStyle.getPropertyPriority('top'),'important');
assert.equal(bodyStyle.getPropertyValue('margin-top'),'0px');
assert.equal(bodyStyle.getPropertyPriority('margin-top'),'important');

// Simulated toolbar resize / close / small menu must keep offset pinned at 0px.
bar.height=56;observer();flush();assert.equal(rootStyle.getPropertyValue('--fc-translate-offset'),'0px');
bar.height=0;observer();flush();assert.equal(rootStyle.getPropertyValue('--fc-translate-offset'),'0px');
bar.height=39;bar.getBoundingClientRect=()=>({top:0,bottom:39,height:39,width:150});observer();flush();assert.equal(rootStyle.getPropertyValue('--fc-translate-offset'),'0px');

// Updating an already hidden toolbar must be idempotent.
const stableWrites=bar.style.writes+bodySkipWrapper.style.writes;
for(let i=0;i<10;i++){observer();flush();}
assert.equal(bar.style.writes+bodySkipWrapper.style.writes,stableWrites,'Repeated layout observations must not rewrite hidden frame styles');
bar.style.setProperty('display','block');
observer();flush();
assert.equal(bar.style.getPropertyValue('display'),'none','Recover if translator makes the bar visible again');

const css=read('assets/fc-canonical-header.css');
assert(css.includes('inset:var(--fc-translate-offset) 0 auto'));
assert(css.includes('height:calc(var(--fc-header-height) + var(--fc-translate-offset))'));
assert(css.includes('--fc-translate-offset:0px!important'));
assert(css.includes('VIpgJd-ZVi9od-ORHb-OEVmcd'));
for(const term of ['Rotonda West','Venice','Cape Haze','Punta Gorda Isles','North Port','Port Charlotte','Englewood','Punta Gorda','Stellar MLS','LoKation']){
 assert(source.includes(term),'Missing notranslate protection for '+term);
}
const termScript=source.slice(source.indexOf(' var TERMS='),source.indexOf(' var SKIP_TAGS='));
const termRE=vm.runInNewContext(termScript+'\nPLACE_RE;');
for(const name of ['Rotonda West','ROTONDA WEST','Port Charlotte','PUNTA GORDA ISLES','North Port','Venice']){
 termRE.lastIndex=0;
 assert.equal(termRE.exec('Visit '+name+' today')?.[2],name,'Preserve original capitalisation: '+name);
}
termRE.lastIndex=0;
assert.equal(termRE.test('Veniceville'),false,'Do not protect partial words');
console.log('Translation layout: all public controllers; global toolbar suppression, body reset, widget preservation, zero offset and notranslate terms verified.');

// Native-dictionary headings must change directly without Google translating them again.
const nativeSrc=read('assets/site.js');
const dicStart=nativeSrc.indexOf('const SITE_TRANSLATIONS =');
const dicEnd=nativeSrc.indexOf('function siteText(',dicStart);
const headStart=nativeSrc.indexOf('function applyNativeHeadings(');
const headEnd=nativeSrc.indexOf('// Capture the visible language selector',headStart);
const heading={value:'Discover Rotonda West',writes:0,attrs:{},classList:{add(c){heading.attrs.class=c;}},getAttribute(k){return k==='data-i18n'?'rotondaTitle':this.attrs[k];},setAttribute(k,v){this.attrs[k]=v;},get textContent(){return this.value;},set textContent(v){this.value=v;this.writes++;}};
const nativeContext=vm.createContext({document:{querySelectorAll(){return [heading];}}});
vm.runInContext(nativeSrc.slice(dicStart,dicEnd)+nativeSrc.slice(headStart,headEnd),nativeContext);
for(const [lang,expected] of Object.entries({en:'Discover Rotonda West',es:'Descubre Rotonda West',it:'Scopri Rotonda West',pt:'Descubra Rotonda West',fr:'Découvrir Rotonda West'})){
 vm.runInContext('applyNativeHeadings('+JSON.stringify(lang)+')',nativeContext);
 assert.equal(heading.textContent,expected);
 assert.equal(heading.attrs.translate,'no');
 assert.equal(heading.attrs.class,'notranslate');
 const writes=heading.writes;
 vm.runInContext('applyNativeHeadings('+JSON.stringify(lang)+')',nativeContext);
 assert.equal(heading.writes,writes,'Native heading must not be rewritten for an unchanged language');
}
console.log('Native heading: five exact titles with no duplicate text write or automatic retranslation.');

// All current community H1/chapter titles and chapter eyebrow labels have local translations.
const communityStart=source.indexOf(' var COMMUNITY_NAMES=');
const communityEnd=source.indexOf(' function startProtection(){',communityStart);
const communityContext=vm.createContext({});
vm.runInContext(source.slice(communityStart,communityEnd),communityContext);
const labels=vm.runInContext('communityHeadings',communityContext);
const communityFiles=readdirSync(root).filter(p=>p.endsWith('.html')&&read(p).includes('class="fc-block-heading"'));
const decode=s=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
let titles=0;
for(const file of communityFiles){
 const html=read(file);
 const values=[];
 for(const m of html.matchAll(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi)){
  if(!/data-i18n=/.test(m[1]))values.push(decode(m[2]));
 }
 for(const m of html.matchAll(/<div class="fc-block-heading"[^>]*>([\s\S]*?)<\/h2>/g)){
  const title=m[1].match(/<h2\b[^>]*>([\s\S]*)/);
  const eyebrow=m[1].match(/<span class="fc-block-eyebrow"[^>]*>([\s\S]*?)<\/span>/);
  if(title)values.push(decode(title[1]));
  if(eyebrow)values.push(decode(eyebrow[1]));
 }
 for(const title of values){
  const row=labels.get(title);
  assert(row,file+' missing native heading: '+title);
  assert.equal(row.length,5,title);
  assert(row.every(v=>typeof v==='string'&&v.length>0),title);
  titles++;
 }
}
for(const name of ['Rotonda West','Port Charlotte','Punta Gorda Isles','Venice','Wellen Park','Boca Grande']){
 for(const row of [labels.get('Why buyers love '+name),labels.get('Questions buyers ask about '+name)]){
  assert(row.every(t=>t.includes(name)),'Official name changed: '+name);
 }
}
console.log('Community headings:',titles,'title/eyebrow occurrences across',communityFiles.length,'pages; five native language values each.');
let onCommunityChange;
const modelHeading={textContent:'Why buyers love Rotonda West',attrs:{},classList:{add(name){modelHeading.attrs.class=name;}},setAttribute(k,v){this.attrs[k]=v;}};
communityContext.document={querySelector(){return {};},querySelectorAll(){return [modelHeading];},addEventListener(type,fn,capture){assert.equal(type,'change');assert.equal(capture,true);onCommunityChange=fn;}};
communityContext.localStorage={getItem(){return 'es';}};
vm.runInContext('initCommunityHeadings()',communityContext);
assert.equal(modelHeading.textContent,'Por qué les gusta Rotonda West a los compradores');
assert.equal(modelHeading.attrs.translate,'no');
onCommunityChange({target:{id:'oc-lang-static',value:'fr'}});
assert.equal(modelHeading.textContent,'Pourquoi les acheteurs aiment Rotonda West');
onCommunityChange({target:{id:'oc-lang-static',value:'en'}});
assert.equal(modelHeading.textContent,'Why buyers love Rotonda West');
onCommunityChange({target:{id:'oc-lang-static',value:'es'}});
assert.equal(modelHeading.textContent,'Por qué les gusta Rotonda West a los compradores');
console.log('Community headings: capture-phase switching confirmed, including English to Spanish.');

// Three distinct, approved chapter palettes; retain the original frame geometry.
const chaptersCSS=read('assets/community-block-headings.css');
for(const [selector,color] of [['#fc-community-lifestyle.fc-distinct-sections .fc-block-heading:has(> .fc-block-number)','#E7DED0'],['#fc-community-qa.fc-distinct-sections .fc-block-heading','#D6E5E2'],['#fc-community-qa-more .fc-block-heading','#E4DFED']]){
 const start=chaptersCSS.indexOf(selector);
 assert(start>=0,'Missing chapter selector '+selector);
 const rule=chaptersCSS.slice(start,chaptersCSS.indexOf('}',start));
 assert(rule.includes('background:'+color),'Unexpected chapter color '+selector);
}
console.log('Chapter palette: 01 champagne, 02 sage, 03 muted lavender.');

// Only the redundant divider immediately before the numbered buyer Q&A is hidden.
assert(chaptersCSS.includes('.fc-new-visual-break:has(+ #fc-community-qa.fc-distinct-sections){display:none!important}'));
console.log('Decorative separator: hidden only before community buyer Q&A.');

// Google may asynchronously reset its selector after an English restoration.
// Recovery is bounded, skips an already-working provider, never sends an unsupported
// value, and cancels stale requests when a newer language is selected.
const recoveryStart=source.indexOf(' function createLanguageRecovery(');
const recoveryEnd=source.indexOf(' function initLanguageRecovery(',recoveryStart);
const factory=vm.runInNewContext(source.slice(recoveryStart,recoveryEnd)+'\ncreateLanguageRecovery;');
let requested='es',provider={value:'',options:['','en','es','it','pt','fr']},translated=false,language='auto';
let timers=new Map(),timerId=0,dispatched=[];
const recovery=factory({
 selected:()=>requested,combo:()=>provider,translated:()=>translated,
 hasOption:(combo,lang)=>combo.options.includes(lang),
 setLanguage:lang=>{language=lang;},
 change:combo=>dispatched.push(combo.value),
 setTimer:fn=>{const id=++timerId;timers.set(id,fn);return id;},
 clearTimer:id=>timers.delete(id)
});
function tick(){const first=timers.entries().next().value;if(first){timers.delete(first[0]);first[1]();}}
recovery.start('es');tick();assert.deepEqual(dispatched,['es']);assert.equal(language,'es');
provider.value='';language='auto';tick();assert.deepEqual(dispatched,['es','es'],'Provider reset should retry current language');
translated=true;tick();assert.equal(timers.size,0,'Stop after correct provider translation');assert.equal(language,'es');
requested='it';translated=false;provider.value='';recovery.start('it');
requested='fr';recovery.start('fr');tick();assert.equal(dispatched.at(-1),'fr');assert(!dispatched.includes('it'));
provider.value='';tick();provider.value='';tick();provider.value='';tick();assert.equal(timers.size,0,'Retry must stop after four checks');
requested='en';translated=false;recovery.start('en');tick();assert.equal(language,'en');assert.equal(timers.size,0);
requested='pt';provider={value:'',options:['','es']};recovery.start('pt');const writes=dispatched.length;while(timers.size)tick();assert.equal(dispatched.length,writes,'Never dispatch an unsupported or empty provider selection');
console.log('Language recovery: provider reset, current request, successful stop, bounded timeout and English restoration verified.');
