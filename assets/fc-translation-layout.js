/* Google Translate toolbar suppression (preserving ff78808 selectors/observers) + space-safe notranslate protection. */
(function(){
 'use strict';
 if(window.__fcTranslationLayoutInit)return;
 window.__fcTranslationLayoutInit=true;

 var root=document.documentElement,queued=false,watched=new WeakSet();
 var selector='iframe.goog-te-banner-frame,iframe.VIpgJd-ZVi9od-ORHb-OEVmcd,.skiptranslate>iframe';
 var resize=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;

 /* Inject critical CSS synchronously so Google's top bar never flashes or displaces the header. */
 function ensureHideStyle(){
  if(!document.head||document.getElementById('fc-gt-hide-bar'))return;
  var st=document.createElement('style');
  st.id='fc-gt-hide-bar';
  st.textContent=
   'html{--fc-translate-offset:0px!important}'+
   'html body{top:0!important;margin-top:0!important;position:static!important}'+
   'iframe.goog-te-banner-frame,iframe.VIpgJd-ZVi9od-ORHb-OEVmcd,.goog-te-banner-frame.skiptranslate,.VIpgJd-ZVi9od-ORHb-OEVmcd,.skiptranslate>iframe,body>.skiptranslate{display:none!important;visibility:hidden!important;height:0!important;max-height:0!important;width:0!important;border:0!important;overflow:hidden!important}'+
   '#google_translate_element,#google_translate_element .skiptranslate{display:block!important;visibility:visible!important}'+
   '#goog-gt-tt,.goog-te-balloon-frame,.goog-tooltip,.goog-tooltip:hover{display:none!important;visibility:hidden!important}'+
   '.goog-text-highlight{background-color:transparent!important;box-shadow:none!important}'+
   '.fc-nt-run{display:inline!important;white-space:inherit!important}'+
   '.fc-nt-place{display:inline!important}';
  document.head.appendChild(st);
 }
 ensureHideStyle();

 /* Avoid redundant inline writes: the root MutationObserver observes style changes.
    Rewriting an already-hidden iframe can otherwise schedule another animation frame. */
 function setImportant(style,key,value){
  if(style.getPropertyValue(key)!==value||style.getPropertyPriority(key)!=='important'){
   style.setProperty(key,value,'important');
  }
 }
 function hideFrame(el){
  if(!el||!el.style)return;
  if(el.closest&&el.closest('#google_translate_element'))return;
  setImportant(el.style,'display','none');
  setImportant(el.style,'visibility','hidden');
  setImportant(el.style,'height','0px');
  setImportant(el.style,'max-height','0px');
  if(!/^0(?:px)?(?:\s|$)/.test(el.style.getPropertyValue('border'))||el.style.getPropertyPriority('border')!=='important'){
   el.style.setProperty('border','0','important');
  }
 }

 function schedule(){if(queued)return;queued=true;requestAnimationFrame(measure)}
 function measure(){
  queued=false;
  ensureHideStyle();
  if(root.style.getPropertyValue('--fc-translate-offset')!=='0px'){
   root.style.setProperty('--fc-translate-offset','0px');
  }
  if(document.body){
   if(document.body.style.top&&document.body.style.top!=='0px'){
    document.body.style.setProperty('top','0px','important');
   }
   if(document.body.style.marginTop&&document.body.style.marginTop!=='0px'){
    document.body.style.setProperty('margin-top','0px','important');
   }
   var children=document.body.children;
   for(var i=0;i<children.length;i++){
    var ch=children[i];
    if(ch.id==='google_translate_element')continue;
    if(ch.classList&&ch.classList.contains('skiptranslate')){
     if(ch.tagName==='IFRAME'||(ch.querySelector&&ch.querySelector('iframe')))hideFrame(ch);
    }
   }
  }
  document.querySelectorAll(selector).forEach(function(frame){
   if(frame.closest&&frame.closest('#google_translate_element'))return;
   if(!watched.has(frame)){
    watched.add(frame);
    frame.addEventListener('load',schedule);
    if(resize){resize.observe(frame);if(frame.parentElement)resize.observe(frame.parentElement);}
   }
   hideFrame(frame);
  });
 }

 new MutationObserver(schedule).observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['style','class','hidden']});
 window.addEventListener('resize',schedule);
 window.addEventListener('pageshow',schedule);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',measure,{once:true});else measure();

 /* Google can replace its language selector asynchronously when restoring English.
    Keep the user's last explicit selection authoritative, retry only a mismatched
    provider control, and never reload, hide content, or dispatch a blank value. */
 function createLanguageRecovery(env){
  var generation=0,timer=null,requested=null;
  var supported=['en','es','it','pt','fr'];
  var delays=[250,450,750,1200];
  function cancel(){
   generation++;
   if(timer!==null){env.clearTimer(timer);timer=null;}
  }
  function start(lang){
   if(supported.indexOf(lang)<0)return;
   cancel();requested=lang;
   var token=generation,attempt=0;
   function check(){
    timer=null;
    if(token!==generation||env.selected()!==requested)return;
    var combo=env.combo(),translated=env.translated();
    var correct=combo&&combo.value===requested;
    if(requested==='en'&&!translated){env.setLanguage('en');return;}
    if(correct&&translated&&requested!=='en'){env.setLanguage(requested);return;}
    if(combo&&!correct&&env.hasOption(combo,requested)){
     env.setLanguage(requested);
     combo.value=requested;
     env.change(combo);
    }
    if(++attempt<delays.length)timer=env.setTimer(check,delays[attempt]);
   }
   timer=env.setTimer(check,delays[0]);
  }
  return {start:start,cancel:cancel};
 }
 function initLanguageRecovery(){
  if(!document.querySelector||typeof setTimeout!=='function')return;
  var siteSelect=function(){return document.querySelector('header select#oc-lang-static,header select#lang');};
  var recovery=createLanguageRecovery({
   selected:function(){var sel=siteSelect();return sel?sel.value:'';},
   combo:function(){return document.querySelector('.goog-te-combo');},
   translated:function(){return root.classList&&root.classList.contains('translated-ltr');},
   hasOption:function(combo,lang){return Array.from(combo.options||[]).some(function(option){return option.value===lang;});},
   setLanguage:function(lang){if(root.lang!==lang)root.lang=lang;},
   change:function(combo){combo.dispatchEvent(new Event('change',{bubbles:true}));},
   setTimer:function(fn,delay){return setTimeout(fn,delay);},
   clearTimer:function(id){clearTimeout(id);}
  });
  document.addEventListener('change',function(event){
   var select=siteSelect();
   if(select&&event.target===select)recovery.start(select.value);
  },true);
  window.addEventListener('pagehide',recovery.cancel);
  // Do not independently start translation on load if optional translation was rejected.
  var select=siteSelect(),allow=true;
  try{var consent=JSON.parse(localStorage.getItem('fc_cookie_consent_v2')||'null');if(consent&&consent.translation===false)allow=false;}catch(e){}
  if(allow&&select&&select.value!=='en')recovery.start(select.value);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initLanguageRecovery,{once:true});
 else initLanguageRecovery();

 /* Protect official Southwest Florida geographic names and corporate marks without losing spaces or punctuation. */
 var TERMS=[
  'Little Gasparilla Island','Warm Mineral Springs','FloridaCostiera.com','Tropical Gulf Acres',
  'Hillsborough County','Don Pedro Island','Punta Gorda Isles','Gasparilla Island',
  'LoKation® Real Estate','LoKation Real Estate','Sabatino Campilii','Charlotte County','Charlotte Harbor','Florida Costiera',
  'Kneeland Terrace','North Fort Myers','Rotonda Pinehurst','South Gulf Cove',
  'Harbour Heights','Rotonda Meadows','Sarasota County','Venice Gardens',
  'Lakewood Ranch','Port Charlotte','Rotonda Villas','Babcock Ranch',
  'Bonita Springs','Venice Island','Rotonda Sands','Palmer Ranch',
  'South Venice','Rotonda West','Longboat Key','Manasota Key',
  'Myakka River','Lehigh Acres','North Venice','Boca Grande',
  'Burnt Store','Punta Gorda','Palm Island','Wellen Park',
  'Coral Creek','Deep Creek','Peace River','Saint Cloud',
  'North Port','Siesta Key','Stump Pass','Cape Coral',
  'Fort Myers','Lee County','Boca Royale','Gran Paradiso',
  'ShowingNew','Stellar MLS','Gulf Cove','Englewood',
  'Cape Haze','Casey Key','El Jobean','Lemon Bay',
  'Sarasota','Lido Key','LoKation','Ask Tino',
  'Bradenton','Nokomis','Placida','Osprey',
  'Estero','Naples','Venice','LaBelle','Parrish'
 ];
 var seen=Object.create(null);
 TERMS=TERMS.filter(function(t){var k=t.toLowerCase();if(seen[k])return false;seen[k]=1;return true;})
  .sort(function(a,b){return b.length-a.length;});
 function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
 var PLACE_RE=new RegExp('(^|[^A-Za-zÀ-ÖØ-öø-ÿ0-9])('+TERMS.map(esc).join('|')+')(?=$|[^A-Za-zÀ-ÖØ-öø-ÿ0-9])','gi');
 var SKIP_TAGS={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SELECT:1,OPTION:1,NOSCRIPT:1,CODE:1,PRE:1,SVG:1,TITLE:1,HEAD:1,FONT:1};
 var WS_RE=/\s/;
 var TRAILING_PUNCT_RE=/^[.,;:!?]/;
 var UPPER_START_RE=/^[A-ZÀ-ÖØ-Þ]/;
 var BLOCK_STOP_TAGS={P:1,DIV:1,SECTION:1,ARTICLE:1,LI:1,UL:1,OL:1,TABLE:1,TR:1,TD:1,TH:1,H1:1,H2:1,H3:1,H4:1,H5:1,H6:1,BR:1,HR:1,FORM:1,A:1,BUTTON:1,HEADER:1,FOOTER:1,MAIN:1,ASIDE:1,NAV:1};
 var OPEN_PUNCT_RE=/^[([{"'\u201C\u2018\u00AB\/\-–—]/;
 var CLOSE_PUNCT_RE=/^[.,;:!?)\]}"'\u201D\u2019\u00BB\/·\-–—]/;
 var protectQueued=false,protectObserver=null,protectBusy=false;

 function findNeighbor(node,dir){
  var cur=node?node[dir]:null;
  while(cur){
   var txt=cur.textContent||'';
   if(txt.length>0)return cur;
   cur=cur[dir];
  }
  return null;
 }

 function getEdgeChar(node,side){
  if(!node)return '';
  var txt=node.textContent||'';
  if(!txt)return '';
  return side==='end'?txt.charAt(txt.length-1):txt.charAt(0);
 }

 function shouldSkipNode(node){
  if(!node||!node.parentNode)return true;
  var el=node.parentElement;
  if(!el)return true;
  if(SKIP_TAGS[el.tagName])return true;
  if(el.closest&&el.closest('.notranslate,[translate="no"],.skiptranslate,.goog-te-gadget,.goog-te-combo,font,svg,script,style,textarea,input,select,option,code,pre,noscript,[contenteditable="true"]'))return true;
  return false;
 }

 function isFlexOrGridParent(el){
  if(!el||typeof getComputedStyle!=='function')return false;
  var d=(getComputedStyle(el).display||'').toLowerCase();
  return d.indexOf('flex')!==-1||d.indexOf('grid')!==-1;
 }

 function wrapTextNode(node){
  var val=node.nodeValue;
  if(!val||val.length<5)return false;
  var parent=node.parentElement;
  if(!parent)return false;
  PLACE_RE.lastIndex=0;
  if(!PLACE_RE.test(val))return false;
  PLACE_RE.lastIndex=0;

  var prevSibChar=getEdgeChar(node.previousSibling,'end');
  var nextSibChar=getEdgeChar(node.nextSibling,'start');
  var frag=document.createDocumentFragment();
  var lastIdx=0,m,changed=false;

  while((m=PLACE_RE.exec(val))!==null){
   var lead=m[1],term=m[2];
   var start=m.index+lead.length;
   var end=start+term.length;
   if(start>lastIdx)frag.appendChild(document.createTextNode(val.slice(lastIdx,start)));

   var chBefore=start>0?val.charAt(start-1):prevSibChar;
   var chAfter=end<val.length?val.charAt(end):nextSibChar;
   var chAfter2='';
   if(end+1<val.length){
    chAfter2=val.charAt(end+1);
   }else if(end===val.length&&node.nextSibling){
    var nxtTxt=node.nextSibling.textContent||'';
    if(nxtTxt.length>1)chAfter2=nxtTxt.charAt(1);
   }else if(end+1===val.length&&node.nextSibling){
    chAfter2=getEdgeChar(node.nextSibling,'start');
   }

   var span=document.createElement('span');
   span.className='notranslate fc-nt-place';
   span.setAttribute('translate','no');
   if(chBefore&&WS_RE.test(chBefore))span.setAttribute('data-fc-sp-b','1');
   if(chAfter&&WS_RE.test(chAfter))span.setAttribute('data-fc-sp-a','1');
   if(chAfter&&TRAILING_PUNCT_RE.test(chAfter)){
    span.setAttribute('data-fc-punct-a',chAfter);
    if(chAfter2&&WS_RE.test(chAfter2))span.setAttribute('data-fc-punct-sp-a','1');
   }
   span.textContent=term;
   frag.appendChild(span);

   lastIdx=end;
   changed=true;
  }
  if(!changed)return false;
  if(lastIdx<val.length)frag.appendChild(document.createTextNode(val.slice(lastIdx)));

  /* Prevent Flexbox/Grid parents from turning split text + span into separate flex items and collapsing spaces. */
  if(isFlexOrGridParent(parent)){
   var run=document.createElement('span');
   run.className='fc-nt-run';
   run.appendChild(frag);
   node.parentNode.replaceChild(run,node);
  }else{
   node.parentNode.replaceChild(frag,node);
  }
  return true;
 }

 /* Collect text nodes strictly after `startNode` within `boundary`, descending into Google Translate <font> wrappers. */
 function collectTextNodesAfter(startNode,boundary){
  var out=[],cur=startNode;
  while(cur&&cur!==boundary){
   var sib=cur.nextSibling;
   while(sib){
    if(sib.nodeType===3){
     out.push(sib);
    }else if(sib.nodeType===1){
     if(BLOCK_STOP_TAGS[sib.tagName])return out;
     if(sib.classList&&sib.classList.contains('fc-nt-place'))return out;
     var stack=[sib];
     while(stack.length){
      var el=stack.shift();
      if(el.nodeType===3){out.push(el);continue;}
      var kids=el.childNodes||[];
      for(var k=kids.length-1;k>=0;k--){
       var c=kids[k];
       if(c.nodeType===3)stack.unshift(c);
       else if(c.nodeType===1&&!BLOCK_STOP_TAGS[c.tagName]&&!(c.classList&&c.classList.contains('fc-nt-place')))stack.unshift(c);
      }
     }
    }
    if(out.length>=12)return out;
    sib=sib.nextSibling;
   }
   cur=cur.parentNode;
  }
  return out;
 }

 function repairTrailingPunct(sp){
  var expectedPunct=sp.getAttribute('data-fc-punct-a');
  if(!expectedPunct)return;
  var needSpaceAfter=sp.getAttribute('data-fc-punct-sp-a')==='1';
  var isFr=/^fr\b/i.test((document.documentElement.lang||''));
  var nodes=collectTextNodesAfter(sp,sp.parentNode);
  var wsNodes=[],firstIdxNode=-1,firstCharIdx=-1;

  for(var i=0;i<nodes.length;i++){
   var val=nodes[i].nodeValue||'';
   if(!val.length)continue;
   var m=val.search(/\S/);
   if(m===-1){
    wsNodes.push(nodes[i]);
   }else{
    firstIdxNode=i;
    firstCharIdx=m;
    break;
   }
  }

  /* Case B: Google Translate dropped a trailing sentence period. */
  if(firstIdxNode===-1){
   if(expectedPunct==='.'&&sp.parentNode){
    var hasNextEl=false,sn=sp.nextSibling;
    while(sn){
     if(sn.nodeType===1&&(sn.textContent||'').trim()){hasNextEl=true;break;}
     sn=sn.nextSibling;
    }
    if(!hasNextEl){
     for(var w0=0;w0<wsNodes.length;w0++){if(wsNodes[w0].nodeValue!=='')wsNodes[w0].nodeValue='';}
     sp.parentNode.insertBefore(document.createTextNode('.'),sp.nextSibling);
    }
   }
   return;
  }

  var tn=nodes[firstIdxNode];
  var tVal=tn.nodeValue||'';
  var ch=tVal.charAt(firstCharIdx);

  /* Case A: Punctuation present right after protected term (e.g. Stellar MLS . Usa / Stellar MLS.Usa / Stellar MLS,luego). */
  if(TRAILING_PUNCT_RE.test(ch)){
   var keepFrSpace=isFr&&(ch===';'||ch===':'||ch==='!'||ch==='?');
   if(!keepFrSpace){
    for(var w1=0;w1<wsNodes.length;w1++){
     if(wsNodes[w1].nodeValue!=='')wsNodes[w1].nodeValue='';
    }
   }else{
    var sawOne=false;
    for(var w2=0;w2<wsNodes.length;w2++){
     var desired=(!sawOne&&firstCharIdx===0)?' ':'';
     if(wsNodes[w2].nodeValue!==desired)wsNodes[w2].nodeValue=desired;
     if(desired===' ')sawOne=true;
    }
   }

   var prefix='';
   if(keepFrSpace){
    var hasWsNode=wsNodes.some(function(n){return n.nodeValue.length>0;});
    if(!hasWsNode&&firstCharIdx>0)prefix=' ';
   }
   var afterRaw=tVal.slice(firstCharIdx+1);
   var newAfter=afterRaw;

   if(afterRaw.length>0){
    var am=afterRaw.search(/\S/);
    if(am!==-1){
     var nextChar=afterRaw.charAt(am);
     if(needSpaceAfter&&!CLOSE_PUNCT_RE.test(nextChar)){
      if(am===0||am>1||afterRaw.slice(0,am)!==' '){
       newAfter=' '+afterRaw.slice(am);
      }
     }else if(CLOSE_PUNCT_RE.test(nextChar)&&am>0){
      newAfter=afterRaw.slice(am);
     }
    }else if(needSpaceAfter){
     var moreNonEmpty=false;
     for(var m2=firstIdxNode+1;m2<nodes.length;m2++){
      if((nodes[m2].nodeValue||'').search(/\S/)!==-1){moreNonEmpty=true;break;}
     }
     if(moreNonEmpty&&afterRaw!==' ')newAfter=' ';
    }
   }else if(needSpaceAfter){
    for(var j=firstIdxNode+1;j<nodes.length;j++){
     var nv=nodes[j].nodeValue||'';
     if(!nv.length)continue;
     var nm=nv.search(/\S/);
     if(nm===-1){
      if(nv!==' ')nodes[j].nodeValue=' ';
      break;
     }else{
      var nc2=nv.charAt(nm);
      if(!CLOSE_PUNCT_RE.test(nc2)){
       var targetNv=' '+nv.slice(nm);
       if(nv!==targetNv)nodes[j].nodeValue=targetNv;
      }else if(nm>0){
       nodes[j].nodeValue=nv.slice(nm);
      }
      break;
     }
    }
   }

   var updated=prefix+ch+newAfter;
   if(updated!==tVal)tn.nodeValue=updated;
   return;
  }

  /* Case B2: Original sentence period dropped before an uppercase start word (e.g. "Stellar MLS Use..." -> "Stellar MLS. Use..."). */
  if(expectedPunct==='.'&&UPPER_START_RE.test(ch)){
   for(var w3=0;w3<wsNodes.length;w3++){
    if(wsNodes[w3].nodeValue!=='')wsNodes[w3].nodeValue='';
   }
   var fixed='. '+tVal.slice(firstCharIdx);
   if(fixed!==tVal)tn.nodeValue=fixed;
   return;
  }
  /* Translation may legitimately omit a comma, but must not join two words. */
  if(needSpaceAfter&&!CLOSE_PUNCT_RE.test(ch)&&!wsNodes.length&&firstCharIdx===0){
   sp.parentNode.insertBefore(document.createTextNode(' '),sp.nextSibling);
  }
 }

 /* Restore a single real ASCII space and normalize trailing punctuation whenever Google Translate alters boundaries around a protected span. */
 function repairSpaces(container){
  if(!container||!container.querySelectorAll)return;
  var spans=container.querySelectorAll('span.fc-nt-place[data-fc-sp-b="1"],span.fc-nt-place[data-fc-sp-a="1"],span.fc-nt-place[data-fc-punct-a]');
  for(var i=0;i<spans.length;i++){
   var sp=spans[i];
   if(!sp.parentNode||sp.closest('#tinoMessages'))continue;
   if(sp.getAttribute('data-fc-sp-b')==='1'){
    var prev=findNeighbor(sp,'previousSibling');
    if(prev){
     var pc=getEdgeChar(prev,'end');
     if(pc&&!WS_RE.test(pc)&&!OPEN_PUNCT_RE.test(pc)){
      sp.parentNode.insertBefore(document.createTextNode(' '),sp);
     }
    }
   }
   if(sp.getAttribute('data-fc-sp-a')==='1'){
    var next=findNeighbor(sp,'nextSibling');
    if(next){
     var nc=getEdgeChar(next,'start');
     if(nc&&!WS_RE.test(nc)&&!CLOSE_PUNCT_RE.test(nc)){
      sp.parentNode.insertBefore(document.createTextNode(' '),next);
     }
    }
   }
   if(sp.getAttribute('data-fc-punct-a')){
    repairTrailingPunct(sp);
   }
  }
 }

 function protectBatch(containers){
  if(protectBusy||!document.body)return;
  protectBusy=true;
  if(protectObserver)protectObserver.disconnect();
  try{
   var nodes=new Set();
   containers.forEach(function(container){
    if(!container)return;
    var el=container.nodeType===3?container.parentElement:container;
    if(el&&el.closest&&el.closest('#tinoMessages'))return;
    if(container.nodeType===3){
     if(!shouldSkipNode(container))nodes.add(container);
    }else if(container.nodeType===1||container.nodeType===9){
     var target=container.nodeType===9?container.body:container;
     if(!target)return;
     var walker=document.createTreeWalker(target,4,{
      acceptNode:function(n){return shouldSkipNode(n)?2:1;}
     });
     var cur;
     while((cur=walker.nextNode()))nodes.add(cur);
    }
   });
   nodes.forEach(function(node){if(!shouldSkipNode(node))wrapTextNode(node);});
   repairSpaces(document.body);
  }finally{
   protectBusy=false;
   if(protectObserver)protectObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
 }
 function protectSubtree(container){protectBatch([container]);}

 var pendingNodes=[];
 function flushProtect(){
  protectQueued=false;
  var list=pendingNodes.splice(0,pendingNodes.length);
  // A single spacing pass per frame, even when translation rewrites many nodes.
  protectBatch(list.length>60?[document.body]:list);
 }

 /* Stable local translations for the community hero and chapter headings.
    Translate the original title once per language, not with a second engine.
    Keys are deliberately restricted to the approved community templates. */
 var COMMUNITY_NAMES=[
  'Boca Grande','Boca Grande & Gasparilla Island','Cape Haze & Placida',
  'Englewood & Manasota Key','Nokomis & Casey Key','Port Charlotte',
  'Punta Gorda Isles','Rotonda West','Sarasota','Siesta Key & Longboat Key',
  'Venice','Venice & Venice Island','Wellen Park'
 ];
 var COMMUNITY_TEMPLATES=[
  ['Why buyers love {name}','Por qué les gusta {name} a los compradores','Perché gli acquirenti amano {name}','Por que os compradores adoram {name}','Pourquoi les acheteurs aiment {name}'],
  ['Questions buyers ask about {name}','Preguntas de los compradores sobre {name}','Domande degli acquirenti su {name}','Perguntas dos compradores sobre {name}','Questions des acheteurs sur {name}'],
  ['What to know about {name}','Lo que debes saber sobre {name}','Cosa sapere su {name}','O que saber sobre {name}','Ce qu’il faut savoir sur {name}'],
  ['{name}, Florida','{name}, Florida','{name}, Florida','{name}, Flórida','{name}, Floride'],
  ['{name}, Florida Homes for Sale','Casas en venta en {name}, Florida','Case in vendita a {name}, Florida','Casas à venda em {name}, Flórida','Maisons à vendre à {name}, Floride'],
  ['{name}, Florida Real Estate & Homes for Sale','Bienes raíces y casas en venta en {name}, Florida','Immobili e case in vendita a {name}, Florida','Imóveis e casas à venda em {name}, Flórida','Immobilier et maisons à vendre à {name}, Floride'],
  ['{name}, Florida Real Estate','Bienes raíces en {name}, Florida','Immobili a {name}, Florida','Imóveis em {name}, Flórida','Immobilier à {name}, Floride'],
  ['{name} Homes for Sale','Casas en venta en {name}','Case in vendita a {name}','Casas à venda em {name}','Maisons à vendre à {name}'],
  ['{name} Waterfront Homes for Sale','Casas frente al agua en venta en {name}','Case sul lungomare in vendita a {name}','Casas à beira d’água à venda em {name}','Maisons au bord de l’eau à vendre à {name}'],
  ['Discover {name}','Descubre {name}','Scopri {name}','Descubra {name}','Découvrir {name}'],
  ['Find Your Property in {name}','Encuentra tu propiedad en {name}','Trova il tuo immobile a {name}','Encontre seu imóvel em {name}','Trouvez votre bien à {name}'],
  ['Life in {name}','La vida en {name}','Vivere a {name}','A vida em {name}','La vie à {name}'],
  ['Living in {name}: questions buyers ask','Vivir en {name}: preguntas de los compradores','Vivere a {name}: domande degli acquirenti','Viver em {name}: perguntas dos compradores','Vivre à {name} : questions des acheteurs']
 ];
 var COMMUNITY_FIXED=[
  ['More questions worth asking','Más preguntas que conviene hacer','Altre domande da porre','Mais perguntas que vale a pena fazer','Autres questions à poser'],
  ['EXPLORE MORE · LOCAL INSIGHTS','EXPLORA MÁS · INFORMACIÓN LOCAL','SCOPRI DI PIÙ · INFORMAZIONI LOCALI','EXPLORE MAIS · INFORMAÇÕES LOCAIS','DÉCOUVREZ DAVANTAGE · INFORMATIONS LOCALES'],
  ['More questions buyers ask','Más preguntas de los compradores','Altre domande degli acquirenti','Mais perguntas dos compradores','Autres questions des acheteurs'],
  ['Local directory: schools, healthcare, shopping & recreation','Directorio local: escuelas, salud, compras y recreación','Guida locale: scuole, sanità, acquisti e tempo libero','Guia local: escolas, saúde, compras e lazer','Annuaire local : écoles, santé, commerces et loisirs'],
  ['What to know before buying','Lo que debes saber antes de comprar','Cosa sapere prima di acquistare','O que saber antes de comprar','Ce qu’il faut savoir avant d’acheter'],
  ['Official property research','Consulta de registros oficiales de propiedades','Consultazione dei registri immobiliari ufficiali','Consulta a registros oficiais de imóveis','Consultation des registres immobiliers officiels'],
  ['Frequently asked questions','Preguntas frecuentes','Domande frequenti','Perguntas frequentes','Questions fréquentes'],
  ['Neighborhoods, activities and moving essentials','Vecindarios, actividades y aspectos esenciales de la mudanza','Quartieri, attività e informazioni per trasferirsi','Bairros, atividades e informações para a mudança','Quartiers, activités et informations pour s’installer'],
  ['DISCOVER THE LIFESTYLE','DESCUBRE EL ESTILO DE VIDA','SCOPRI LO STILE DI VITA','DESCUBRA O ESTILO DE VIDA','DÉCOUVREZ LE STYLE DE VIE'],
  ['LOCAL BUYER Q&A','PREGUNTAS DE LOS COMPRADORES','DOMANDE DEGLI ACQUIRENTI','PERGUNTAS DOS COMPRADORES','QUESTIONS DES ACHETEURS'],
  ['MORE LOCAL INSIGHTS','MÁS INFORMACIÓN LOCAL','ALTRE INFORMAZIONI LOCALI','MAIS INFORMAÇÕES LOCAIS','AUTRES INFORMATIONS LOCALES'],
  ['LOCAL DIRECTORY · PLACES & RESOURCES','DIRECTORIO LOCAL · LUGARES Y RECURSOS','GUIDA LOCALE · LUOGHI E RISORSE','GUIA LOCAL · LUGARES E RECURSOS','ANNUAIRE LOCAL · LIEUX ET RESSOURCES'],
  ['LOCAL DIRECTORY · NAMES & RESOURCES','DIRECTORIO LOCAL · NOMBRES Y RECURSOS','GUIDA LOCALE · NOMI E RISORSE','GUIA LOCAL · NOMES E RECURSOS','ANNUAIRE LOCAL · NOMS ET RESSOURCES'],
  ['FLORIDA COSTIERA · COMMUNITY ESSENTIALS','FLORIDA COSTIERA · LO ESENCIAL DE LA COMUNIDAD','FLORIDA COSTIERA · INFORMAZIONI ESSENZIALI','FLORIDA COSTIERA · INFORMAÇÕES ESSENCIAIS','FLORIDA COSTIERA · L’ESSENTIEL DE LA COMMUNAUTÉ'],
  ['SARASOTA · LOCAL BUYER Q&A','SARASOTA · PREGUNTAS DE LOS COMPRADORES','SARASOTA · DOMANDE DEGLI ACQUIRENTI','SARASOTA · PERGUNTAS DOS COMPRADORES','SARASOTA · QUESTIONS DES ACHETEURS'],
  ['EXPLORE MORE · SARASOTA','EXPLORA MÁS · SARASOTA','SCOPRI DI PIÙ · SARASOTA','EXPLORE MAIS · SARASOTA','DÉCOUVREZ DAVANTAGE · SARASOTA']
 ];
 var communityHeadings=new Map(),communityElements=[];
 var communityLanguages=['en','es','it','pt','fr'];
 COMMUNITY_FIXED.forEach(function(row){communityHeadings.set(row[0],row);});
 COMMUNITY_NAMES.forEach(function(name){
  COMMUNITY_TEMPLATES.forEach(function(template){
   var row=template.map(function(word,index){
    return word.replace('{name}',name.replace(/ & /g,[' & ',' y ',' e ',' e ',' et '][index]));
   });
   communityHeadings.set(row[0],row);
  });
 });
 function preferredCommunityLanguage(){
  try{var lang=localStorage.getItem('sc_site_language')||localStorage.getItem('siteLanguage');if(communityLanguages.indexOf(lang)>=0)return lang;}catch(e){}
  return 'en';
 }
 function applyCommunityHeadings(lang){
  var index=communityLanguages.indexOf(lang);
  if(index<0)return;
  communityElements.forEach(function(item){
   var value=item.row[index];
   if(item.el.textContent!==value)item.el.textContent=value;
  });
 }
 function initCommunityHeadings(){
  if(!document.querySelector||!document.querySelector('.fc-block-heading'))return;
  document.querySelectorAll('h1:not([data-i18n]),.fc-block-heading h2,.fc-block-heading .fc-block-eyebrow').forEach(function(el){
   var original=(el.textContent||'').trim().replace(/\s+/g,' ');
   var row=communityHeadings.get(original);
   if(!row)return;
   el.classList.add('notranslate');
   el.setAttribute('translate','no');
   communityElements.push({el:el,row:row});
  });
  applyCommunityHeadings(preferredCommunityLanguage());
  document.addEventListener('change',function(event){
   var el=event.target;
   if(el&&el.id==='oc-lang-static')applyCommunityHeadings(el.value);
  },true);
 }

 function startProtection(){
  if(!document.body||typeof document.createTreeWalker!=='function')return;
  initCommunityHeadings();
  protectSubtree(document.body);
  if(typeof MutationObserver==='function'){
   protectObserver=new MutationObserver(function(mutations){
    if(protectBusy)return;
    var needsRepair=false;
    for(var i=0;i<mutations.length;i++){
     var mut=mutations[i];
     if(mut.type==='characterData'){
      if(!shouldSkipNode(mut.target))pendingNodes.push(mut.target);
      needsRepair=true;
      continue;
     }
     var added=mut.addedNodes;
     for(var j=0;j<added.length;j++){
      var n=added[j];
      if(n.nodeType===1){
       if(n.classList&&(n.classList.contains('fc-nt-place')||n.classList.contains('fc-nt-run')))continue;
       if(n.tagName==='FONT'){needsRepair=true;continue;}
       pendingNodes.push(n);
      }else if(n.nodeType===3){
       if(!shouldSkipNode(n))pendingNodes.push(n);
       needsRepair=true;
      }
     }
    }
    if((pendingNodes.length||needsRepair)&&!protectQueued){
     protectQueued=true;
     requestAnimationFrame(flushProtect);
    }
   });
   protectObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
 }

 // Native translations can replace text after the initial scan. Protect them before the next paint.
 window.fcProtectPlaceNames=function(el){protectSubtree(el||document.body);};
 if(document.body&&document.readyState!=='loading')startProtection();
 else document.addEventListener('DOMContentLoaded',startProtection,{once:true});
})();
