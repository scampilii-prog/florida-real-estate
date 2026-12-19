/* Header behavior only. Geometry, logo and controls are authored before JavaScript. */
(function(){
 function init(){
  var header=document.querySelector('.fc-site-header');if(!header)return;
  var menu=header.querySelector('.fc-header-language'),select=header.querySelector('#oc-lang-static');
  var label=header.querySelector('[data-fc-language-label]');
  var names={en:'English',es:'Español',it:'Italiano',pt:'Português',fr:'Français'};
  // Some content pages have no inline translation engine. Provide the same
  // Google Translate integration there without installing a second widget.
  if(!menu||!select||!label)return;
  menu.classList.add('notranslate');menu.setAttribute('translate','no');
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
   select.value=names[stored]?stored:'en';
   function applyLanguage(){
    var lang=names[select.value]?select.value:'en';
    document.documentElement.lang=lang;
    try{localStorage.setItem('sc_site_language',lang)}catch(e){}
    document.cookie='googtrans=/en/'+lang+';path=/;max-age=31536000;SameSite=Lax';
    var combo=document.querySelector('.goog-te-combo');
    if(combo&&Array.from(combo.options).some(function(o){return o.value===lang})){
     combo.value=lang;combo.dispatchEvent(new Event('change',{bubbles:true}));return true;
    }
    return false;
   }
   select.addEventListener('change',applyLanguage);
   applyLanguage();
   var target=document.getElementById('google_translate_element');
   if(!target){target=document.createElement('div');target.id='google_translate_element';document.body.appendChild(target)}
   window.googleTranslateElementInit=function(){
    new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:'en,es,it,pt,fr',autoDisplay:false},'google_translate_element');
    var count=0,timer=setInterval(function(){if(applyLanguage()||++count>35)clearInterval(timer)},200);
   };
   var script=document.createElement('script');script.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';script.async=true;document.body.appendChild(script);
  }
  function refresh(){
   var language=names[select.value]?select.value:'en';label.textContent=names[language];
   header.querySelectorAll('[data-fc-language]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.fcLanguage===language))});
  }
  header.querySelectorAll('[data-fc-language]').forEach(function(button){button.addEventListener('click',function(){select.value=button.dataset.fcLanguage;select.dispatchEvent(new Event('change',{bubbles:true}));refresh();menu.open=false;menu.querySelector('summary').focus()})});
  select.addEventListener('change',refresh);
  document.addEventListener('click',function(event){if(!menu.contains(event.target))menu.open=false});
  menu.addEventListener('keydown',function(event){if(event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}});
  refresh();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
