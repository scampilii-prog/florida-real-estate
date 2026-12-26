/* Header behavior only. Geometry, logo and controls are authored before JavaScript. */
(function(){
 var siteRoot=new URL("../",document.currentScript.src);
 function init(){
  var header=document.querySelector('.fc-site-header');if(!header)return;
  // Wire skip-to-main-content link to the page's primary landmark without editing every HTML file.
  var skipLink=header.querySelector('.fc-skip-link');
  var mainEl=document.querySelector('main, [role="main"], #main, #fc-main-content');
  if(skipLink&&mainEl){
   if(!mainEl.id)mainEl.id='fc-main-content';
   skipLink.setAttribute('href','#'+mainEl.id);
   skipLink.addEventListener('click',function(){
    if(!mainEl.hasAttribute('tabindex'))mainEl.setAttribute('tabindex','-1');
    setTimeout(function(){try{mainEl.focus({preventScroll:true});}catch(e){}},0);
   });
  }else if(skipLink){skipLink.remove();}
  // Resolve contact relative to the shared script, not the filesystem root.
  header.querySelectorAll('a.fc-header-contact').forEach(function(a){
   a.href=new URL('contact.html#tell-us-your-plans',siteRoot).href;
  });

  var menu=header.querySelector('.fc-header-language'),select=header.querySelector('#oc-lang-static');
  var label=header.querySelector('[data-fc-language-label]');
  var names={en:'English',es:'Español',it:'Italiano',pt:'Português',fr:'Français'};
  // Some content pages have no inline translation engine. Provide the same
  // Google Translate integration there without installing a second widget.
  if(!menu||!select||!label)return;
  menu.classList.add('notranslate');menu.setAttribute('translate','no');
  // Restore the selected language before rendering labels, even on native-dictionary pages.
  try{var preferred=localStorage.getItem('sc_site_language')||localStorage.getItem('siteLanguage');if(names[preferred])select.value=preferred;}catch(e){}
  // Keep the public menu and native translation source in sync even when a cached
  // or server-rendered header has only the previous four languages.
  var languageList=menu.querySelector('.fc-header-language-menu');
  Object.keys(names).forEach(function(code){
   if(!Array.from(select.options).some(function(option){return option.value===code})){
    var option=document.createElement('option');option.value=code;option.textContent=names[code];select.appendChild(option);
   }
   if(languageList&&!languageList.querySelector('[data-fc-language="'+code+'"]')){
    var button=document.createElement('button');button.type='button';button.dataset.fcLanguage=code;button.textContent=names[code];button.setAttribute('aria-pressed','false');languageList.appendChild(button);
   }
  });
  if(!document.getElementById('universal-language-js')&&!document.querySelector('script[src*="translate_a/element.js"]')&&typeof window.googleTranslateElementInit!=='function'){
   var stored='en';try{stored=localStorage.getItem('sc_site_language')||'en'}catch(e){}
   var consentAllowsAuto=true;
   try{
    var rawConsent=localStorage.getItem('fc_cookie_consent_v2');
    if(rawConsent){
     var parsed=JSON.parse(rawConsent);
     if(parsed&&parsed.translation===false)consentAllowsAuto=false;
    }
   }catch(e){}
   select.value=names[stored]?stored:'en';
   var gtRequested=false;
   function ensureTranslateLoaded(){
    if(gtRequested||document.querySelector('script[src*="translate_a/element.js"]'))return;
    gtRequested=true;
    var target=document.getElementById('google_translate_element');
    if(!target){target=document.createElement('div');target.id='google_translate_element';document.body.appendChild(target)}
    window.googleTranslateElementInit=function(){
     new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:'en,es,it,pt,fr',autoDisplay:false},'google_translate_element');
     var count=0,timer=setInterval(function(){if(applyLanguage(true)||++count>35)clearInterval(timer)},200);
    };
    var script=document.createElement('script');script.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';script.async=true;document.body.appendChild(script);
   }
   function applyLanguage(fromUserOrAuto){
    var lang=names[select.value]?select.value:'en';
    document.documentElement.lang=lang;
    try{localStorage.setItem('sc_site_language',lang)}catch(e){}
    if(fromUserOrAuto&&lang!=='en')ensureTranslateLoaded();
    if(fromUserOrAuto||consentAllowsAuto){
     document.cookie='googtrans=/en/'+lang+';path=/;max-age=31536000;SameSite=Lax';
    }
    var combo=document.querySelector('.goog-te-combo');
    if(combo&&Array.from(combo.options).some(function(o){return o.value===lang})){
     combo.value=lang;combo.dispatchEvent(new Event('change',{bubbles:true}));return true;
    }
    return false;
   }
   select.addEventListener('change',function(){applyLanguage(true)});
   if(consentAllowsAuto){
    applyLanguage(false);
    ensureTranslateLoaded();
   }else{
    document.documentElement.lang=select.value;
   }
  }
  function refresh(){
   var language=names[select.value]?select.value:'en';label.textContent=names[language];
   try{localStorage.setItem('sc_site_language',language);localStorage.setItem('siteLanguage',language);}catch(e){}
   var contactLabels={en:['Let’s Talk','Tell Tino about your plans'],es:['Hablemos','Cuéntale a Tino tus planes'],it:['Parliamone','Racconta a Tino i tuoi progetti'],pt:['Vamos falar','Conte a Tino os seus planos'],fr:['Parlons-en','Parlez à Tino de vos projets']};
   header.querySelectorAll('.fc-header-contact').forEach(function(a){
    var words=contactLabels[language],span=a.querySelector('span');
    a.classList.add('notranslate');a.setAttribute('translate','no');
    if(span)span.textContent=words[0];
    a.setAttribute('aria-label',words[1]);a.title=words[1];
   });
   header.querySelectorAll('[data-fc-language]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.fcLanguage===language))});
  }
  header.querySelectorAll('[data-fc-language]').forEach(function(button){button.addEventListener('click',function(){select.value=button.dataset.fcLanguage;select.dispatchEvent(new Event('change',{bubbles:true}));refresh();menu.open=false;menu.querySelector('summary').focus()})});
  select.addEventListener('change',refresh);
  document.addEventListener('click',function(event){if(!menu.contains(event.target))menu.open=false});
  menu.addEventListener('keydown',function(event){if(event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}});
  refresh();
  header.classList.add('fc-language-ready');
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
