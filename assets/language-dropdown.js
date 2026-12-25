/* Compact accessible language dropdown; keep original select as translation source. */
(function(){
  
  var css=""+
  ""+
  ""+
  ""+
  ""+
  ""+
  ""+
  ""+
  ""+
  "@media(max-width:390px){}";
  css += '.sc-footer-language{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;padding:24px 16px 30px;border-top:1px solid rgba(255,255,255,.18);background:#102b43;color:#fff;font-family:Manrope,Arial,sans-serif!important}'+
  '.sc-footer-language-caption{font-size:11px;font-weight:650;letter-spacing:.11em;color:#dfc48c}'+
  '.sc-footer-language-select{appearance:auto!important;min-width:160px!important;max-width:230px!important;background:#102b43!important;color:#fff!important;border:1px solid #b99b63!important;border-radius:7px!important;padding:10px 13px!important;font:600 13px Manrope,Arial,sans-serif!important;cursor:pointer!important}'+
  '.sc-footer-language-select option{background:#102b43!important;color:#fff!important}'+
  '.sc-footer-language-select:focus-visible{outline:2px solid #dfc48c!important;outline-offset:3px!important}';
  css += '.sc-legal-footer{background:#0b2134!important;color:#dce4ec!important;padding:26px clamp(16px,3vw,50px) 22px!important;font-family:Manrope,Arial,sans-serif!important}'+
  '.sc-legal-disclosure{max-width:1140px;margin:0 auto 25px;font-size:11px;line-height:1.8;color:#d1dbe3}.sc-legal-disclosure strong{font-size:12px;color:#fff;font-weight:650}.sc-legal-disclosure p{margin:9px 0 0;max-width:1100px}'+
  '.sc-legal-bottom{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:15px 28px;border-top:1px solid #ffffff24;padding-top:20px;font-size:11px;color:#d1dbe3}.sc-legal-bottom nav{display:flex;gap:18px;flex-wrap:wrap}'+
  '.sc-legal-bottom>span:last-child{margin-right:175px!important;white-space:nowrap!important}@media(max-width:700px){.sc-legal-bottom>span:last-child{margin-right:0!important;margin-bottom:100px!important}}'+
  '.sc-legal-bottom a{color:#f1f4f7!important;text-decoration:none!important}.sc-legal-bottom a:hover{text-decoration:underline!important;color:#e6c98c!important}.sc-acromatico span{color:#e8826b!important}'+
  '@media(max-width:700px){.sc-legal-bottom{justify-content:center;text-align:center}.sc-legal-disclosure{text-align:left}}';
  css += '.sc-legal-bottom{display:flex!important;align-items:center!important;justify-content:center!important;flex-wrap:wrap!important;column-gap:28px!important;row-gap:12px!important;max-width:1200px!important;margin:0 auto!important;padding:24px 190px 12px 20px!important;text-align:center!important}'+
  '.sc-legal-bottom>span,.sc-legal-bottom>a,.sc-legal-bottom>nav{margin:0!important;flex:0 0 auto!important;white-space:normal!important}'+
  '.sc-legal-bottom nav{justify-content:center!important;align-items:center!important;gap:22px!important}'+
  '.sc-legal-bottom>span:last-child{margin:0!important;white-space:nowrap!important}'+
  '.sc-legal-bottom>*+*::before{content:"·";display:inline-block;color:#c6a46d;margin-right:22px;font-weight:700}'+
  '@media(max-width:850px){.sc-legal-bottom{padding:22px 18px 110px!important;column-gap:16px!important;row-gap:16px!important}.sc-legal-bottom>*+*::before{display:none!important}.sc-legal-bottom>*{flex:1 1 100%!important}.sc-legal-bottom nav{flex-wrap:wrap!important}}';
  css += '.sc-legal-bottom{width:fit-content!important;max-width:calc(100% - 180px)!important;margin:0 auto!important;padding:20px 0 12px!important;display:flex!important;justify-content:center!important;align-items:center!important;flex-wrap:wrap!important;column-gap:12px!important;row-gap:10px!important;text-align:center!important}'+
  '.sc-legal-bottom>span,.sc-legal-bottom>a,.sc-legal-bottom>nav{margin:0!important;flex:0 0 auto!important}'+
  '.sc-legal-bottom nav{gap:12px!important}'+
  '.sc-legal-bottom>*+*::before{margin-right:12px!important}'+
  '@media(max-width:850px){.sc-legal-bottom{width:100%!important;max-width:100%!important;padding:22px 16px 110px!important;column-gap:12px!important}.sc-legal-bottom>*{flex:0 1 auto!important}.sc-legal-bottom>*+*::before{display:none!important}}';
  css += '.sc-legal-bottom a,.sc-legal-bottom a:visited{color:#f4d79b!important;text-decoration:underline!important;text-decoration-color:#c6a46d!important;text-underline-offset:4px!important;text-decoration-thickness:1px!important;font-weight:700!important;cursor:pointer!important}'+
  '.sc-legal-bottom a:hover,.sc-legal-bottom a:focus-visible{color:#fff!important;text-decoration-color:#fff!important;text-decoration-thickness:2px!important;outline-offset:4px!important}'+
  '.sc-legal-bottom>span{color:#c5d0d9!important;font-weight:400!important;cursor:default!important}'+
  '.sc-legal-bottom .sc-acromatico span{color:#e8826b!important}';
  css += '.sc-legal-bottom a,.sc-legal-bottom a:visited{color:#ffffff!important;text-decoration:none!important;font-weight:650!important;cursor:pointer!important}'+
  '.sc-legal-bottom>span{color:#aab9c6!important;font-weight:400!important;cursor:default!important}'+
  '.sc-legal-bottom a:hover,.sc-legal-bottom a:focus-visible{color:#e6c98c!important;text-decoration:none!important}'+
  '.sc-legal-bottom .sc-acromatico span{color:#e8826b!important}';
  css += '.sc-legal-footer{background:#0b2134!important;border-top:1px solid rgba(198,164,109,.26)!important}'+
  '.sc-legal-disclosure{max-width:980px!important;margin:0 auto 27px!important;text-align:center!important;padding:6px 12px 25px!important;border-bottom:1px solid rgba(198,164,109,.24)!important}'+
  '.sc-legal-identity{display:flex!important;flex-direction:column!important;align-items:center!important;gap:5px!important;margin-bottom:15px!important}'+
  '.sc-legal-identity strong{color:#dbe3e9!important;font:700 clamp(14px,1.3vw,17px) Manrope,Arial,sans-serif!important;letter-spacing:.025em!important}'+
  '.sc-legal-identity span{color:#aab9c5!important;font:500 12px/1.9 Manrope,Arial,sans-serif!important;letter-spacing:.012em!important}'+
  '.sc-legal-identity i{font-style:normal!important;color:#c6a46d!important;margin:0 8px!important}'+
  '.sc-legal-disclosure p{max-width:880px!important;margin:0 auto!important;color:#aebbc6!important;font:400 11px/1.95 Manrope,Arial,sans-serif!important;text-align:center!important}'+
  '.sc-legal-bottom{border-top:0!important;padding-top:0!important}'+
  '@media(max-width:620px){.sc-legal-disclosure{padding-left:4px!important;padding-right:4px!important}.sc-legal-identity span{line-height:2!important}.sc-legal-identity i{margin:0 4px!important}}';
  css += '.sc-footer-language{display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:wrap!important;gap:16px 28px!important;padding:22px clamp(22px,5vw,70px)!important;max-width:100%!important}'+
  '.sc-footer-language .sc-footer-copyright{flex:1 1 340px!important;margin:0!important;padding:0!important;border:0!important;text-align:left!important;background:transparent!important;color:#aebcc9!important;font:500 12px/1.6 Manrope,Arial,sans-serif!important}'+
  '.sc-footer-language-side{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:14px!important;flex:0 1 auto!important}'+
  '.sc-footer-language-caption{font-size:11px!important;white-space:nowrap!important;letter-spacing:.08em!important}'+
  '.sc-footer-language-select{min-width:145px!important}'+
  '@media(max-width:800px){.sc-footer-language{justify-content:center!important;padding:22px 18px!important}.sc-footer-language .sc-footer-copyright{flex:1 1 100%!important;text-align:center!important}.sc-footer-language-side{justify-content:center!important;flex-wrap:wrap!important}}';
  css += 'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link{width:190px!important;max-width:190px!important;margin:22px 0 32px!important;padding:0!important;line-height:0!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>img.lokation-logo{width:190px!important;max-width:190px!important;height:auto!important;max-height:none!important;object-fit:contain!important}'+
  'html body footer.footer .footer-inner{padding-bottom:18px!important}'+
  '@media(max-width:480px){html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link,html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>img.lokation-logo{width:175px!important;max-width:175px!important}}';
  css += 'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link{display:flex!important;align-items:center!important;gap:8px!important;width:205px!important;max-width:205px!important;height:45px!important;margin:20px 0 34px!important;overflow:visible!important}'+
  '.sc-lokation-mark{display:block!important;flex:0 0 27px!important;width:27px!important;height:27px!important;background-repeat:no-repeat!important;background-position:left center!important;background-size:118px 27px!important}'+
  '.sc-lokation-word{display:block!important;position:relative!important;flex:0 0 170px!important;width:170px!important;height:43px!important;overflow:hidden!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link .sc-lokation-word>img.lokation-logo{position:absolute!important;left:-44px!important;top:0!important;width:214px!important;max-width:none!important;height:auto!important;max-height:none!important}'+
  '@media(max-width:480px){html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link{width:205px!important;max-width:205px!important}}';
  css += 'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;width:215px!important;max-width:215px!important;height:44px!important;overflow:hidden!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>.sc-lokation-mark{display:block!important;flex:0 0 27px!important;width:27px!important;height:27px!important;align-self:center!important;background-size:118px 27px!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>.sc-lokation-word{display:block!important;position:relative!important;flex:0 0 170px!important;width:170px!important;height:43px!important;overflow:hidden!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>.sc-lokation-word>img.lokation-logo{position:absolute!important;left:-55px!important;top:0!important;width:214px!important;max-width:none!important;height:auto!important;margin:0!important}';
  css += 'html body #floatingLeftBackTop{background:#0b1016!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border:2px solid #fff!important;box-shadow:0 5px 18px rgba(0,0,0,.22)!important;font-family:Manrope,Arial,sans-serif!important;font-weight:600!important;transition:background-color .2s ease,box-shadow .2s ease,opacity .2s ease,transform .2s ease!important}'+
  'html body #floatingLeftBackTop:hover,html body #floatingLeftBackTop:focus-visible{background:#172d40!important;color:#fff!important;-webkit-text-fill-color:#fff!important;box-shadow:0 6px 21px rgba(0,0,0,.3)!important}'+
  'html body #floatingLeftBackTop:active{background:#000!important;color:#fff!important}';
  css += 'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;width:215px!important;max-width:215px!important;height:45px!important;overflow:visible!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>.sc-lokation-mark{display:block!important;flex:0 0 27px!important;width:27px!important;height:27px!important;background-position:left center!important;background-repeat:no-repeat!important;background-size:118px 27px!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>.sc-lokation-word{display:block!important;position:relative!important;flex:0 0 170px!important;width:170px!important;height:49px!important;overflow:hidden!important;background-size:214px 49px!important;background-position:-45px center!important;background-repeat:no-repeat!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>.sc-lokation-word>img{display:none!important}';
  css += 'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:7px!important;width:205px!important;max-width:205px!important;height:43px!important;overflow:visible!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>.sc-lokation-mark{display:block!important;flex:0 0 27px!important;width:27px!important;height:27px!important;background-size:118px 27px!important;background-position:0 0!important;background-repeat:no-repeat!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>.sc-lokation-word{display:block!important;flex:0 0 160px!important;width:160px!important;height:43px!important;background-size:214px 49px!important;background-position:-56px center!important;background-repeat:no-repeat!important;overflow:hidden!important}'+
  'html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link>img.lokation-logo{display:none!important}';
  css += 'html body footer.footer a.lokation-logo-link,html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link{display:none!important}';
  css += 'html body footer.footer a.lokation-logo-link,html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link{display:inline-flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important;width:auto!important;max-width:none!important;height:auto!important;min-height:46px!important;overflow:visible!important;text-decoration:none!important}'+
  'html body footer.footer a.lokation-logo-link .sc-lokation-icon-only{display:block!important;flex:0 0 40px!important;width:40px!important;height:40px!important;background-repeat:no-repeat!important;background-position:0 0!important;background-size:175px 40px!important}'+
  'html body footer.footer a.lokation-logo-link .sc-lokation-wordmark{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:0!important;color:white!important;line-height:1!important;white-space:nowrap!important}'+
  'html body footer.footer a.lokation-logo-link .sc-lokation-wordmark strong{display:block!important;font:700 23px/1.05 Manrope,Arial,sans-serif!important;letter-spacing:.20em!important;color:#fff!important}'+
  'html body footer.footer a.lokation-logo-link .sc-lokation-wordmark small{display:block!important;font:600 10px/1.3 Manrope,Arial,sans-serif!important;letter-spacing:.19em!important;color:#fff!important;margin-top:3px!important}'+
  'html body footer.footer a.lokation-logo-link img.lokation-logo,html body footer.footer a.lokation-logo-link .sc-lokation-mark,html body footer.footer a.lokation-logo-link .sc-lokation-word{display:none!important}';
  /* Approved global visual system: navy headings, muted supporting text, gold primary CTAs, outlined secondary CTAs. */
  css += 'html body footer.footer a.lokation-logo-link .sc-lokation-icon-only{display:none!important}'+
  'html body footer.footer a.lokation-logo-link,html body footer.footer .footer-inner>div:first-child>a.lokation-logo-link{display:inline-flex!important;align-items:center!important;justify-content:flex-start!important;min-height:42px!important;width:auto!important;max-width:none!important;height:auto!important;gap:0!important;overflow:visible!important}'+
  'html body footer.footer a.lokation-logo-link .sc-lokation-wordmark{display:flex!important;flex-direction:column!important;align-items:center!important;color:#fff!important}'+
  'html body footer.footer a.lokation-logo-link .sc-lokation-wordmark strong{font:700 25px/1.08 Manrope,Arial,sans-serif!important;letter-spacing:.18em!important;color:#fff!important}'+
  'html body footer.footer a.lokation-logo-link .sc-lokation-wordmark small{font:600 10px/1.35 Manrope,Arial,sans-serif!important;letter-spacing:.20em!important;color:#fff!important}';
  css += 'html body footer.footer .sc-footer-language{display:grid!important;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)!important;align-items:center!important;column-gap:24px!important;row-gap:12px!important}'+
  'html body footer.footer .sc-footer-language>.sc-footer-copyright{grid-column:1!important;justify-self:start!important}'+
  'html body footer.footer .sc-footer-language>.sc-footer-bottom-logo{grid-column:2!important;justify-self:center!important;margin:0!important;padding:0!important;min-height:34px!important}'+
  'html body footer.footer .sc-footer-language>.sc-footer-language-side{grid-column:3!important;justify-self:end!important}'+
  'html body footer.footer .sc-footer-language>.sc-footer-bottom-logo .sc-lokation-wordmark strong{font-size:20px!important;letter-spacing:.16em!important}'+
  'html body footer.footer .sc-footer-language>.sc-footer-bottom-logo .sc-lokation-wordmark small{font-size:8px!important}'+
  '@media(max-width:850px){html body footer.footer .sc-footer-language{grid-template-columns:1fr!important;justify-items:center!important;text-align:center!important}html body footer.footer .sc-footer-language>.sc-footer-copyright,html body footer.footer .sc-footer-language>.sc-footer-bottom-logo,html body footer.footer .sc-footer-language>.sc-footer-language-side{grid-column:1!important;justify-self:center!important}}';
  css += 'html body footer.footer .sc-legal-bottom nav a.sc-send-inquiry{color:#e0be7b!important;font-weight:750!important;text-decoration:none!important;white-space:nowrap!important}html body footer.footer .sc-legal-bottom nav a.sc-send-inquiry:hover{text-decoration:underline!important;text-underline-offset:4px!important}';
  css += 'html body footer.footer .footer-inner a.sc-inquiry-footer-link{display:block!important;color:#e0be7b!important;font-weight:750!important;text-decoration:none!important;margin-top:9px!important}html body footer.footer .footer-inner a.sc-inquiry-footer-link:hover{text-decoration:underline!important;text-underline-offset:4px!important}';

  // Retired fullscreen overlay menu removed; site-map.html serves as the navigation directory.

  function installContextNavigation(){
    if(document.querySelector('.sc-context-nav'))return;
    var main=document.querySelector('main');
    if(!main)return;
    var hero=main.querySelector('section[class*="hero"],header[class*="hero"],section[class*="banner"]');
    if(!hero)hero=document.querySelector('main + section[class*="hero"]');
    if(!hero)return;
    var path=location.pathname.split('/').pop()||'index.html';
    if(path==='about.html'||path==='about')return;
    var names={'index.html':'Home','about.html':'About','contact.html':'Contact','buy.html':'Buy','sell.html':'Sell','search-properties.html':'Search Properties','communities.html':'Communities','questions.html':'1,000 Q&A','calculators.html':'Calculators','buyers-guide.html':'Buyers Guide','sellers-guide.html':'Sellers Guide','new-construction.html':'New Construction','waterfront.html':'Waterfront Homes'};
    var title=names[path]||document.title.split(/[|–—]/)[0].trim().replace(/\\s*[-]\\s*Florida.*/i,'');
    var bar=document.createElement('nav');bar.className='sc-context-nav';bar.setAttribute('aria-label','Page navigation');
    var inner=document.createElement('div');inner.className='sc-context-inner';
    var back=document.createElement('a');back.href='/index.html';back.className='sc-context-back';back.textContent='← Back';
    try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&new URL(document.referrer).pathname!==location.pathname){back.href=document.referrer;back.textContent='← Previous page';}}catch(e){}
    inner.appendChild(back);
    var trail=document.createElement('span');trail.className='sc-context-trail';trail.appendChild(document.createTextNode('You are here: '));
    var home=document.createElement('a');home.href='/index.html';home.textContent='Home';trail.appendChild(home);
    if(path!=='index.html'){trail.appendChild(document.createTextNode(' / '+title));}
    inner.appendChild(trail);
    var links=document.createElement('div');links.className='sc-context-links';
    [['Home','/index.html'],['Search Properties','/search-properties.html'],['Buy','/buy.html'],['Sell','/sell.html'],['Communities','/communities.html'],['About','/about.html'],['Contact','/contact.html']].forEach(function(item){var a=document.createElement('a');a.href=item[1];a.textContent=item[0];if((path==='index.html'&&item[0]==='Home')||item[1]==='/'+path){a.setAttribute('aria-current','page');}links.appendChild(a);});
    inner.appendChild(links);bar.appendChild(inner);
    hero.insertAdjacentElement('afterend',bar);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installContextNavigation);else installContextNavigation();
  css += '.sc-context-nav{background:#f8f6f1!important;color:#102b43!important;border:0!important;font-family:Manrope,Arial,sans-serif!important;position:relative!important;z-index:3!important}'+
  '.sc-context-inner{max-width:1320px!important;margin:auto!important;padding:17px clamp(20px,4vw,56px)!important;display:flex!important;align-items:center!important;flex-wrap:wrap!important;column-gap:28px!important;row-gap:13px!important}'+
  '.sc-context-back{font-size:12px!important;font-weight:700!important;color:#aa8046!important;text-decoration:none!important;white-space:nowrap!important}'+
  '.sc-context-trail{font-size:11px!important;color:#74818b!important;white-space:normal!important}'+
  '.sc-context-trail a{color:#aa8046!important;text-decoration:none!important}'+
  '.sc-context-links{display:flex!important;align-items:center!important;justify-content:center!important;flex-wrap:wrap!important;gap:12px 24px!important;flex:1 1 100%!important}'+
  '.sc-context-links a{color:#102b43!important;font-size:clamp(12px,1.15vw,15px)!important;font-weight:700!important;text-decoration:none!important;white-space:nowrap!important}'+
  '.sc-context-links a[aria-current="page"]{color:#aa8046!important}'+
  '.sc-context-links a:hover,.sc-context-back:hover{text-decoration:underline!important;text-underline-offset:5px!important}'+
  '@media(max-width:600px){.sc-context-inner{padding:14px 17px!important}.sc-context-links{justify-content:flex-start!important;gap:10px 17px!important}.sc-context-links a{font-size:12px!important}}';
  css += '.oc-shell .oc-menu .sc-editorial-top{left:clamp(16px,3vw,44px)!important;right:auto!important}'+
  'html body .tino-launcher{z-index:100010!important}'+
  'html body .tino-panel{z-index:100011!important}'+
  'html body .oc-menu[data-sc-full-menu="1"] .sc-editorial-head{background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;height:auto!important;min-height:0!important;max-height:none!important;padding:0!important;display:flex!important;flex-direction:row!important;align-items:flex-start!important;justify-content:space-between!important}'+
  'html body .oc-menu[data-sc-full-menu="1"] .sc-editorial-head h2{display:block!important;visibility:visible!important;opacity:1!important;color:#102b43!important;-webkit-text-fill-color:#102b43!important}';
  css += '.sc-legal-bottom a.sc-acromatico,.sc-legal-bottom a.sc-acromatico:visited{color:#c6a46d!important;-webkit-text-fill-color:#c6a46d!important}.sc-legal-bottom a.sc-acromatico:hover,.sc-legal-bottom a.sc-acromatico:focus-visible{color:#e6c98c!important;-webkit-text-fill-color:#e6c98c!important}.sc-legal-bottom a.sc-acromatico span{-webkit-text-fill-color:#e8826b!important;color:#e8826b!important}';
  var style=document.createElement('style');style.id='sc-custom-language-css';style.textContent=css;document.head.appendChild(style);
  
})();

/* Shared Gulf Coast inquiry: language parity and relevant area preselection. */
(function(){
 var dict={
 es:{eyebrow:"TU COSTA DEL GOLFO DE FLORIDA",title:"¿Qué zona de la costa te gustaría llamar hogar?",lead:"Elige una comunidad y cuéntame qué es lo más importante para ti. Te ayudaré a explorar tus opciones.",legend:"Elige tu zona preferida",decide:"Ayúdame a decidir",interest:"Me interesa",intent:["Comprar una casa","Vender una propiedad","Explorar comunidades","Construcción nueva"],name:"Tu nombre",namePh:"Nombre completo",email:"Tu correo electrónico",phone:"Teléfono (opcional)",phonePh:"Mejor número para contactarte",message:"¿Qué estás buscando?",messagePh:"Presupuesto, habitaciones, fechas, preferencias de costa o cualquier pregunta...",send:"Contactar a Sabatino",note:"Se abrirá tu aplicación de correo con la información lista. No se enviará nada hasta que lo confirmes."},
 it:{eyebrow:"LA TUA COSTA DEL GOLFO IN FLORIDA",title:"Quale zona della costa vorresti chiamare casa?",lead:"Scegli una comunità e raccontami cosa conta di più per te. Ti aiuterò a valutare le possibilità.",legend:"Scegli la zona che preferisci",decide:"Aiutami a decidere",interest:"Mi interessa",intent:["Acquistare una casa","Vendere un immobile","Esplorare le comunità","Nuove costruzioni"],name:"Il tuo nome",namePh:"Nome e cognome",email:"La tua email",phone:"Telefono (facoltativo)",phonePh:"Numero migliore per contattarti",message:"Che cosa stai cercando?",messagePh:"Budget, camere, tempistiche, preferenze sul lungomare o domande...",send:"Contatta Sabatino",note:"Si aprirà l'app email con le tue scelte pronte. Nessun messaggio verrà inviato senza la tua conferma."},
 pt:{eyebrow:"SUA COSTA DO GOLFO DA FLÓRIDA",title:"Qual trecho do litoral você gostaria de chamar de lar?",lead:"Escolha uma comunidade e conte o que é mais importante. Vou ajudar você a explorar suas opções.",legend:"Escolha sua região preferida",decide:"Ajude-me a decidir",interest:"Tenho interesse em",intent:["Comprar uma casa","Vender um imóvel","Conhecer comunidades","Construção nova"],name:"Seu nome",namePh:"Nome completo",email:"Seu e-mail",phone:"Telefone (opcional)",phonePh:"Melhor número para contato",message:"O que você está procurando?",messagePh:"Orçamento, quartos, prazo, preferências à beira-mar ou dúvidas...",send:"Fale com Sabatino",note:"Seu aplicativo de e-mail será aberto com as informações prontas. Nada será enviado até você confirmar."},
 fr:{eyebrow:"VOTRE CÔTE DU GOLFE DE FLORIDE",title:"Quel coin de la côte vous ressemble?",lead:"Choisissez une communauté et indiquez vos priorités. Je vous aiderai à explorer vos options.",legend:"Choisissez votre secteur préféré",decide:"Aidez-moi à choisir",interest:"Je souhaite",intent:["Acheter une maison","Vendre un bien","Découvrir les communautés","Construction neuve"],name:"Votre nom",namePh:"Nom complet",email:"Votre courriel",phone:"Téléphone (facultatif)",phonePh:"Numéro pour vous joindre",message:"Que recherchez-vous?",messagePh:"Budget, chambres, échéancier, préférences au bord de l’eau ou questions…",send:"Contacter Sabatino",note:"Votre application de courriel s’ouvrira avec vos informations. Rien ne sera envoyé avant votre confirmation."}
 };
 var en={eyebrow:"YOUR FLORIDA GULF COAST",title:"Which stretch of coast feels like home?",lead:"Select a community and tell me what matters most. I'll help you explore your next step.",legend:"Choose your preferred area",decide:"Help me decide",interest:"I'm interested in",intent:["Buying a home","Selling a property","Exploring communities","New construction"],name:"Your name",namePh:"Full name",email:"Your email",phone:"Phone (optional)",phonePh:"Best number to reach you",message:"What are you looking for?",messagePh:"Budget, bedrooms, timeline, waterfront preferences, or any questions...",send:"Contact Sabatino",note:"Opens your email app with your selections ready to send. No message is sent until you confirm it."};
 function setText(el,value){if(el)el.textContent=value;}
 function render(){
  var form=document.getElementById('coast-lead-form');if(!form)return;
  var selector=document.querySelector('#oc-lang-static,#lang');
  var language=(selector&&selector.value||document.documentElement.lang||'en').toLowerCase().slice(0,2);
  var t=dict[language]||en,root=form.closest('.coast-inquiry');if(!root)return;
  setText(root.querySelector('.coast-eyebrow'),t.eyebrow);setText(root.querySelector('#coast-title'),t.title);setText(root.querySelector('.coast-lead'),t.lead);
  setText(root.querySelector('legend'),t.legend);
  var labels=root.querySelectorAll('.coast-form-fields>label');
  if(labels.length>=5){
   labels[0].firstChild.textContent=t.interest+' ';
   labels[1].firstChild.textContent=t.name+' ';
   labels[2].firstChild.textContent=t.email+' ';
   labels[3].firstChild.textContent=t.phone+' ';
   labels[4].firstChild.textContent=t.message+' ';
  }
  var options=form.querySelectorAll('select[name="intent"] option');options.forEach(function(o,i){if(t.intent[i])o.textContent=t.intent[i]});
  var name=form.querySelector('[name="name"]'),phone=form.querySelector('[name="phone"]'),msg=form.querySelector('[name="message"]');
  if(name)name.placeholder=t.namePh;if(phone)phone.placeholder=t.phonePh;if(msg)msg.placeholder=t.messagePh;
  setText(form.querySelector('input[value="Help me decide"]+span'),t.decide);
  var send=form.querySelector('.coast-actions button');if(send)send.innerHTML=t.send+' <span aria-hidden="true">→</span>';
  setText(form.querySelector('.coast-actions p'),t.note);
 }
 function preselect(){
  var form=document.getElementById('coast-lead-form');if(!form)return;
  var file=(location.pathname.split('/').pop()||'').toLowerCase();
  var areas={'boca-grande.html':'Boca Grande','cape-haze.html':'Cape Haze','englewood.html':'Englewood','rotonda-west.html':'Rotonda West','port-charlotte.html':'Port Charlotte','port-charlotte':'Port Charlotte','venice.html':'Venice','nokomis-casey-key.html':'Nokomis & Casey Key','punta-gorda-isles.html':'Punta Gorda Isles'};
  var chosen=areas[file];if(chosen){var radio=Array.from(form.querySelectorAll('input[name="coastArea"]')).find(function(x){return x.value===chosen});if(radio)radio.checked=true}
 }
 function init(){
  preselect();render();
  var selector=document.querySelector('#oc-lang-static,#lang');if(selector)selector.addEventListener('change',function(){render();setTimeout(render,80)});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* Consistent, high-contrast Ask Tino outline on light and dark backgrounds. */
(function(){
  function styleAskTino(){
    if(document.getElementById('sc-ask-tino-outline'))return;
    var style=document.createElement('style');
    style.id='sc-ask-tino-outline';
    style.textContent='html body .tino-launcher{border:3px solid #fff!important;box-shadow:0 4px 18px rgba(0,0,0,.38),0 0 0 1px rgba(10,28,44,.16)!important;box-sizing:border-box!important}html body .tino-launcher:hover{box-shadow:0 6px 24px rgba(0,0,0,.45),0 0 0 1px rgba(10,28,44,.20)!important}';
    document.head.appendChild(style);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',styleAskTino);else styleAskTino();
})();


/* 2026-10: compact header language selector on all viewport sizes, retaining Português and mobile icons. */


/* Legacy global menu-to-sitemap redirect removed: menu buttons retain their local navigation behavior. */

/* Florida Costiera premium shared brand, 2026-10-11. Preserves all current controls. */


/* Approved slightly lighter slate-navy for language control, 2026-10-11. */



/* Florida Costiera — stable translated header and multilingual Back to Top, 2026-10-12. */
(function(){
  function install(){
    if(document.getElementById('fc-translate-layout-fix'))return;
    var style=document.createElement('style');
    style.id='fc-translate-layout-fix';
    style.textContent='html body #floatingLeftBackTop .fc-top-label{white-space:nowrap!important}';
    document.head.appendChild(style);
    var dict={en:'Back to Top',es:'Volver arriba',it:'Torna su',pt:'Voltar ao topo',fr:'Retour en haut'};
    var labels={en:'Back to top',es:'Volver arriba',it:'Torna su',pt:'Voltar ao topo',fr:'Retour en haut'};
    function current(){
      var sel=document.querySelector('#oc-lang-static, #lang');
      if(sel&&dict[sel.value])return sel.value;
      try{var stored=localStorage.getItem('sc_site_language');if(dict[stored])return stored;}catch(e){}
      var lang=document.documentElement.lang.split('-')[0];return dict[lang]?lang:'en';
    }
    function sync(){
      var b=document.getElementById('floatingLeftBackTop');if(!b)return;
      var lang=current(),label=b.querySelector('.fc-top-label');
      if(!label)return;
      b.classList.add('notranslate');b.setAttribute('translate','no');
      label.classList.add('notranslate');label.setAttribute('translate','no');
      if(label.textContent!==dict[lang])label.textContent=dict[lang];
      b.setAttribute('aria-label',labels[lang]);b.title=labels[lang];
    }
    document.addEventListener('change',function(e){if(e.target.matches('#oc-lang-static, #lang')){sync();setTimeout(sync,100);setTimeout(sync,850);}},true);
    document.addEventListener('click',function(e){if(e.target.closest('.sc-language-option')){setTimeout(sync,0);setTimeout(sync,350);}},true);
    window.addEventListener('pageshow',sync);
    new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang','class']});
    sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
})();


/* Align the left Back to Top pill to the top edge of Ask Tino on desktop/mobile. */
(function(){
 function apply(){
  if(document.getElementById('fc-top-align-with-tino'))return;
  var st=document.createElement('style');st.id='fc-top-align-with-tino';
  st.textContent='html body #floatingLeftBackTop,html body a.top{bottom:54px!important}@media(max-width:600px){html body #floatingLeftBackTop,html body a.top{bottom:49px!important}}';
  document.head.appendChild(st);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();


/* Footer navigation: one Site Map link, centered above the legal details. */
(function(){
 function placeSiteMap(){
  var footer=document.querySelector('footer.sc-unified-footer');
  if(!footer||footer.querySelector('.fc-footer-brandrow')||footer.querySelector('.fc-footer-sitemap-center'))return;
  var legal=footer.querySelector('.sc-uf-legal');if(!legal)return;
  var links=Array.from(footer.querySelectorAll('a[href]')).filter(function(a){return /(?:^|\/)site-map(?:\.html)?(?:[?#].*)?$/.test(a.getAttribute('href')||'');});
  if(!links.length)return;
  links.forEach(function(a){a.remove()});
  var wrap=document.createElement('div');wrap.className='fc-footer-sitemap-center';
  var link=document.createElement('a');link.href='/site-map.html';link.textContent='Site Map';wrap.appendChild(link);
  legal.appendChild(wrap);
  var st=document.createElement('style');st.id='fc-footer-sitemap-center-style';
  st.textContent='html body footer.sc-unified-footer .fc-footer-sitemap-center{text-align:center!important;margin:22px auto 0!important;padding:17px 12px 0!important;border-top:1px solid rgba(230,197,140,.25)!important}html body footer.sc-unified-footer .fc-footer-sitemap-center a{display:inline-block!important;color:#e6c58c!important;text-decoration:underline!important;text-underline-offset:5px!important;font:700 13px/1.4 Manrope,Arial,sans-serif!important;letter-spacing:.02em!important;margin:0!important}html body footer.sc-unified-footer .fc-footer-sitemap-center a:hover{color:#fff!important}';
  document.head.appendChild(st);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',placeSiteMap);else placeSiteMap();
})();


/* Match the standalone Closing Costs footer to the approved refined design. */
(function(){
 function apply(){
  var foot=document.querySelector('footer.sc-cc-footer');
  if(!foot||document.getElementById('fc-closing-footer-refined'))return;
  var legal=foot.querySelector('.sc-cc-legal');if(!legal)return;
  var links=Array.from(foot.querySelectorAll('a[href="site-map.html"],a[href="/site-map.html"]'));links.forEach(function(a){a.remove()});
  var wrap=document.createElement('div');wrap.className='fc-cc-site-map-center';
  var link=document.createElement('a');link.href='/site-map.html';link.textContent='Site Map';wrap.appendChild(link);legal.insertBefore(wrap,legal.firstChild);
  var st=document.createElement('style');st.id='fc-closing-footer-refined';
  st.textContent="html body footer.sc-cc-footer{background:#102b43!important;color:#eaf0f5!important;padding-block:66px 0!important;overflow:hidden!important}html body footer.sc-cc-footer .sc-cc-footer-grid{margin-block:0 0!important;padding-block:0 50px!important;display:grid!important;grid-template-columns:minmax(220px,1.33fr) repeat(4,minmax(135px,1fr))!important;gap:clamp(22px,2.8vw,42px)!important}html body footer.sc-cc-footer .sc-cc-footer-grid h3{color:#e3c38b!important;letter-spacing:.14em!important}html body footer.sc-cc-footer .sc-cc-legal{max-width:none!important;margin:0!important;padding:27px clamp(22px,5vw,62px) 28px!important;background:#1a3b52!important;border-top:1px solid rgba(222,192,137,.42)!important;text-align:center!important}html body footer.sc-cc-footer .sc-cc-legal p{text-align:center!important;max-width:960px!important;margin:14px auto!important}html body footer.sc-cc-footer .fc-cc-site-map-center{text-align:center!important;margin:0 auto 24px!important}html body footer.sc-cc-footer .fc-cc-site-map-center a{color:#f0d5a6!important;text-decoration:none!important;border-bottom:1px solid rgba(240,213,166,.72)!important;padding:0 2px 5px!important;font:800 13px/1.4 Manrope,Arial,sans-serif!important}@media (max-width:1060px){html body footer.sc-cc-footer .sc-cc-footer-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}html body footer.sc-cc-footer .sc-cc-footer-grid>section:first-child{grid-column:1/-1!important}}@media (max-width:600px){html body footer.sc-cc-footer .sc-cc-footer-grid{grid-template-columns:1fr!important;padding-block:0 32px!important}html body footer.sc-cc-footer .sc-cc-footer-grid>section:first-child{grid-column:auto!important}html body footer.sc-cc-footer .sc-cc-legal{padding:28px 23px 33px!important}}";
  document.head.appendChild(st);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();


/* Florida Costiera business telephone — shared site contact, 2026-10-12.
   Add contact information without changing the approved five-column footer. */
(function(){
 function install(){
  if(document.getElementById('fc-business-phone-style'))return;
  var style=document.createElement('style');
  style.id='fc-business-phone-style';
  style.textContent='html body .fc-business-phone{margin:12px 0 14px!important;font:650 13px/1.6 Manrope,Arial,sans-serif!important}html body .fc-business-phone a{color:#ead09b!important;text-decoration:underline!important;text-underline-offset:3px!important;font-weight:800!important;white-space:nowrap!important}html body .fc-business-phone a:hover{color:#fff!important}html body .fc-business-phone small{display:block;color:#c5d1db;font-size:11px}';
  document.head.appendChild(style);
  var f=document.querySelector('footer.sc-unified-footer,footer.sc-cc-footer');
  if(!f)return;
  var brand=f.querySelector('.sc-uf-brand')||(f.querySelector('.sc-cc-footer-grid')&&f.querySelector('.sc-cc-footer-grid > section:first-child'));
  if(!brand||brand.querySelector('.fc-business-phone'))return;
  var p=document.createElement('p');p.className='fc-business-phone notranslate';
  p.setAttribute('translate','no');
  var a=document.createElement('a');a.href='tel:+19412704877';a.textContent='(941) 270-4877';a.setAttribute('aria-label','Call Florida Costiera at 941 270 4877');
  p.appendChild(a);
  var logo=brand.querySelector('.sc-uf-logo, a:has(img)');
  if(logo)brand.insertBefore(p,logo);else brand.appendChild(p);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();


/* Telephone beside header search; compact touch-to-call icon on phones.
   No change to Site Map's independently approved header. */


/* One refined slate-navy frame for language, search, phone and menu.
   Keep existing controls independent and fully usable on narrow screens. */


/* Clean phone control and fast accessible desktop hint. */


/* Larger readable language names without expanding the 100px selector. */


/* Approved FloridaCostiera brand refresh, Oct 12: icon to the left, no ornaments. */


/* Site Map only — retain the approved custom header and its Google Translate guard.
   Restore a reliable call control beside search after the shared brand is mounted. */


/* FloridaCostiera: slightly larger subtitle, restrained across breakpoints. */


/* Shared approved Back to Top style, October 2026 */
(function(){function run(){document.querySelectorAll('#floatingLeftBackTop,a.top').forEach(function(b){var a=b.querySelector('.fc-top-arrow');if(!a){a=document.createElement('span');a.className='fc-top-arrow';b.prepend(a)}a.innerHTML="<svg viewBox=\"0 0 24 24\" width=\"21\" height=\"21\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 20V4M5 11l7-7 7 7\" stroke=\"#101010\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/></svg>";a.setAttribute('aria-hidden','true');if(b.id==='floatingLeftBackTop'){var label=b.querySelector('.fc-top-label');if(label)label.textContent='Back to Top';b.setAttribute('aria-label','Back to top');b.title='Back to top'}})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run()})();

/* Florida Costiera professional email directory. OceanFL is independent. */
(function(){function add(){document.querySelectorAll('footer.sc-unified-footer,footer.sc-cc-footer').forEach(function(footer){if(footer.querySelector('.fc-email-directory'))return;var section=document.createElement('div');section.className='fc-email-directory';section.setAttribute('aria-label','Florida Costiera email contacts');section.innerHTML='<strong>CONTACT FLORIDA COSTIERA</strong><a href="mailto:info@floridacostiera.com">General inquiries · info@floridacostiera.com</a><a href="mailto:sabatino@floridacostiera.com">Contact Sabatino · sabatino@floridacostiera.com</a><a href="mailto:italo@floridacostiera.com">Contact Italo · Technical support, advertising &amp; photography · italo@floridacostiera.com</a>';var grid=footer.querySelector('.sc-uf-grid,.sc-cc-footer-grid');if(grid)grid.insertAdjacentElement('afterend',section);else footer.prepend(section)});if(!document.getElementById('fc-email-directory-styles')){var st=document.createElement('style');st.id='fc-email-directory-styles';st.textContent=".fc-email-directory{margin-block:0 0;padding-block:18px 24px;border-top:1px solid rgba(230,197,140,.26);display:flex;flex-wrap:wrap;gap:9px 22px;align-items:baseline;color:#f1f5f7!important;font:500 12px/1.65 Manrope,Arial,sans-serif}.fc-email-directory strong{color:#e6c58c;font-size:10px;letter-spacing:.12em;margin-right:12px}.fc-email-directory a{color:#f1f5f7!important;text-decoration:none!important;overflow-wrap:anywhere}.fc-email-directory a:hover,.fc-email-directory a:focus-visible{color:#e6c58c!important;text-decoration:underline!important}@media (max-width:680px){.fc-email-directory{flex-direction:column;align-items:flex-start;gap:9px}}";document.head.appendChild(st)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add()})();

/* Refined, high-visibility email directory in every footer. */
(function(){function render(){document.querySelectorAll('footer .fc-email-directory').forEach(function(el){el.setAttribute('role','group');el.setAttribute('aria-label','Email Florida Costiera');el.innerHTML='<div class="fc-mail-heading">GET IN TOUCH <span>Choose the right contact</span></div><div class="fc-mail-grid"><a href="mailto:info@floridacostiera.com"><b>General Inquiries</b><span>info@floridacostiera.com</span></a><a href="mailto:sabatino@floridacostiera.com"><b>Contact Sabatino</b><span>Real estate guidance</span><span>sabatino@floridacostiera.com</span></a><a href="mailto:italo@floridacostiera.com"><b>Contact Italo</b><span>Technical support · Advertising · Photography</span><span>italo@floridacostiera.com</span></a></div>'});if(!document.getElementById('fc-mail-cards-final')){var st=document.createElement('style');st.id='fc-mail-cards-final';st.textContent="html body footer .fc-email-directory{display:block!important;margin-block:8px 16px!important;padding-block:14px 0!important;border-top:1px solid rgba(230,197,140,.34)!important;color:#fff!important}.fc-mail-heading{display:flex;align-items:baseline;gap:14px;color:#e6c58c;font:800 11px Manrope,Arial,sans-serif;letter-spacing:.14em;margin-bottom:9px}.fc-mail-heading span{color:#cfdae2;font-weight:500;letter-spacing:0;text-transform:none;font-size:12px}.fc-mail-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.fc-mail-grid a{display:flex!important;flex-direction:column;gap:3px;border:1px solid rgba(234,240,245,.24);background:rgba(255,255,255,.055);padding:10px 12px;border-radius:7px;color:#fff!important;text-decoration:none!important;font:600 13px/1.5 Manrope,Arial,sans-serif;overflow-wrap:anywhere}.fc-mail-grid a b{color:#e6c58c;font-size:10px;letter-spacing:.10em}.fc-mail-grid a span:nth-child(2){color:#f6f8f9}.fc-mail-grid a span:nth-child(3){font-size:12px;color:#d7e4ed}.fc-mail-grid a:hover,.fc-mail-grid a:focus-visible{border-color:#e6c58c;background:rgba(230,197,140,.12);outline-offset:3px}@media (max-width:750px){.fc-mail-grid{grid-template-columns:1fr}.fc-mail-heading{display:block}.fc-mail-heading span{display:block;margin-top:6px}}";document.head.appendChild(st)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render()})();

/* Lift Site Map above the contact cards, leaving the existing five-column footer untouched. */
(function(){function apply(){document.querySelectorAll('footer.sc-unified-footer,footer.sc-cc-footer').forEach(function(footer){var directory=footer.querySelector('.fc-email-directory');if(!directory||footer.querySelector('.fc-footer-brandrow'))return;var old=footer.querySelectorAll('.fc-footer-sitemap-center,.fc-cc-site-map-center');old.forEach(function(node){node.remove()});footer.querySelectorAll('nav a[href="site-map.html"],nav a[href="/site-map.html"]').forEach(function(a){a.remove()});var bar=footer.querySelector('.fc-sitemap-prominent');if(!bar){bar=document.createElement('div');bar.className='fc-sitemap-prominent';bar.innerHTML='<a href="/site-map.html" aria-label="Explore the Florida Costiera site map">Explore Our Site Map <span aria-hidden="true">↗</span></a>';}directory.insertAdjacentElement('beforebegin',bar)});if(!document.getElementById('fc-sitemap-prominent-css')){var st=document.createElement('style');st.id='fc-sitemap-prominent-css';st.textContent="html body footer .fc-sitemap-prominent{margin-block:0 0!important;padding-block:0 8px;text-align:center}html body footer .fc-sitemap-prominent a{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(230,197,140,.65);border-radius:999px;background:rgba(230,197,140,.08);padding:8px 18px;color:#f5d69c!important;text-decoration:none!important;font:800 13px/1.3 Manrope,Arial,sans-serif;letter-spacing:.025em;box-shadow:0 5px 18px #0617261f}html body footer .fc-sitemap-prominent a:hover,html body footer .fc-sitemap-prominent a:focus-visible{background:rgba(230,197,140,.18);border-color:#f5d69c;outline-offset:3px}@media (max-width:650px){html body footer .fc-sitemap-prominent{padding-block:0 14px}}";document.head.appendChild(st)}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply()})();

/* Florida Costiera: consistent tasteful Acromatico credit on shared footers. */
(function(){
 function apply(){
  document.querySelectorAll('footer a[href*="acromatico.com"]').forEach(function(a){
   if(!/Created with\s*[♥❤]\s*by Acromatico/i.test(a.textContent||''))return;
   a.classList.add('fc-acromatico-credit');
   a.innerHTML='Created with <span class="fc-acromatico-heart" aria-label="love">♥</span> by Acromatico';
  });
  if(!document.getElementById('fc-acromatico-credit-style')){
   var style=document.createElement('style');
   style.id='fc-acromatico-credit-style';
   style.textContent='html body footer a.fc-acromatico-credit{font-family:Manrope,Arial,sans-serif!important;font-size:14px!important;font-weight:650!important;line-height:1.5!important;color:#e6c58c!important;text-decoration:underline;text-underline-offset:4px}html body footer .fc-acromatico-heart{color:#ed4149!important;font-size:1.08em!important;text-shadow:none}';
   document.head.appendChild(style);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
})();

/* Florida Costiera header controls consistency — 2026-10-13 */


/* Florida Costiera special-page header alignment — 2026-10-13 */

/* Unified special-template header identity, 2026-10-13 */


/* Final special page controls polish 20261013 */


/* Restore approved unboxed Home header controls, Oct 13 2026 */

/* Selected language label only — 20261013 */


/* Readable dropdown and bold telephone 20261013 */


/* Compact language option spacing 20261013 */


/* FINAL uniform transparent header controls 20261013 */


/* External website link advisory - Florida Costiera */
(function(){
 function install(){
  if(document.getElementById('fc-external-link-advisory'))return;
  var style=document.createElement('style');
  style.id='fc-external-link-advisory';
  style.textContent='.fc-external-link-tip{position:fixed;z-index:2147483600;max-width:min(290px,calc(100vw - 24px));padding:10px 14px;background:#102b43;color:#fff;border:1px solid #d5b47b;border-radius:8px;box-shadow:0 8px 25px #0004;font:700 12px/1.5 Manrope,Arial,sans-serif;pointer-events:none;visibility:hidden;opacity:0;transition:opacity .12s ease}.fc-external-link-tip[data-open="true"]{visibility:visible;opacity:1}@media(hover:none){.fc-external-link-tip{display:none}}';
  document.head.appendChild(style);
  var tip=document.createElement('div');tip.className='fc-external-link-tip';tip.id='fc-external-link-tip';tip.setAttribute('role','tooltip');tip.textContent='External website — opens in a new tab';document.body.appendChild(tip);
  function qualifies(a){if(a){var portal;try{portal=new URL(a.href,location.href)}catch(e){}if(portal&&/^https?:$/.test(portal.protocol)&&/(^|\.)(stellarmls\.com)$/i.test(portal.hostname)){a.setAttribute('data-fc-same-tab','true');a.target='_self';a.removeAttribute('data-fc-external');a.removeAttribute('aria-description');return false}}if(!a||a.hasAttribute('download')||a.hasAttribute('data-fc-same-tab')||a.getAttribute('target')==='_self')return false;var u;try{u=new URL(a.href,location.href)}catch(e){return false}return /^https?:$/.test(u.protocol)&&u.hostname!==location.hostname&&!/^(www\.)?floridacostiera\.com$/i.test(u.hostname);}
  document.querySelectorAll('a[href]').forEach(function(a){if(!qualifies(a))return;a.target='_blank';a.rel='noopener noreferrer';a.dataset.fcExternal='true';a.setAttribute('aria-description','External website; opens in a new tab');});
  function position(a){var b=a.getBoundingClientRect(),width=tip.offsetWidth||275,left=Math.min(Math.max(12,b.left),innerWidth-width-12);tip.style.left=left+'px';var y=b.bottom+10;if(y+tip.offsetHeight>innerHeight-8)y=Math.max(8,b.top-tip.offsetHeight-10);tip.style.top=y+'px'}
  var current=null;
  document.addEventListener('pointerover',function(e){var a=e.target.closest&&e.target.closest('a[data-fc-external]');if(!a||e.pointerType==='touch')return;current=a;tip.dataset.open='true';position(a)});
  document.addEventListener('pointerout',function(e){if(current&&(!e.relatedTarget||!current.contains(e.relatedTarget))){tip.dataset.open='false';current=null}});
  document.addEventListener('focusin',function(e){var a=e.target.closest&&e.target.closest('a[data-fc-external]');if(!a)return;current=a;tip.dataset.open='true';position(a)});
  document.addEventListener('focusout',function(){tip.dataset.open='false';current=null});
  new MutationObserver(function(mutations){mutations.forEach(function(m){m.addedNodes.forEach(function(node){if(node.nodeType!==1)return;var links=node.matches&&node.matches('a[href]')?[node]:Array.from(node.querySelectorAll?node.querySelectorAll('a[href]'):[]);links.forEach(function(a){if(qualifies(a)){a.target='_blank';a.rel='noopener noreferrer';a.dataset.fcExternal='true';a.setAttribute('aria-description','External website; opens in a new tab')}})})})}).observe(document.body,{childList:true,subtree:true});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();


/* Florida Costiera — discreet footer brand mark, 2026-10-13 */
(function(){
  function installFooterMark(){
    var footer=document.querySelector('footer.sc-unified-footer');
    if(!footer || footer.querySelector('.fc-footer-brandrow') || footer.querySelector('.fc-footer-coastal-mark'))return;
    var legal=footer.querySelector('.sc-uf-legal');
    if(!legal)return;
    var link=document.createElement('a');
    link.className='fc-footer-coastal-mark';
    link.href='/index.html';
    link.setAttribute('aria-label','Florida Costiera — Back to Home');
    link.title='Florida Costiera · Home';
    var mark=document.createElement('img');
    mark.src='/assets/florida-costiera-coastal-mark.svg';
    mark.alt='Florida Costiera coastal emblem';
    mark.width=58;mark.height=58;
    mark.loading='lazy';
    link.appendChild(mark);
    legal.insertBefore(link,legal.firstChild);
    if(!document.getElementById('fc-footer-mark-style')){
      var style=document.createElement('style');
      style.id='fc-footer-mark-style';
      style.textContent='footer.sc-unified-footer .sc-uf-legal>.fc-footer-coastal-mark{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:0 auto 8px;border-radius:15px;text-decoration:none;transition:transform .18s ease,filter .18s ease}footer.sc-unified-footer .sc-uf-legal>.fc-footer-coastal-mark img{display:block;width:39px;height:39px;object-fit:contain;filter:drop-shadow(0 3px 8px rgba(0,0,0,.16))}footer.sc-unified-footer .sc-uf-legal>.fc-footer-coastal-mark:hover{transform:translateY(-2px);filter:brightness(1.1)}footer.sc-unified-footer .sc-uf-legal>.fc-footer-coastal-mark:focus-visible{outline:2px solid #e7b75c;outline-offset:4px}@media(prefers-reduced-motion:reduce){footer.sc-unified-footer .sc-uf-legal>.fc-footer-coastal-mark{transition:none}}';
      document.head.appendChild(style);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installFooterMark,{once:true});else installFooterMark();
})();

/* 2026-10-13: Final override for dynamically generated special-page header controls. */


/* Site Map phone: final style for the SVG and span inserted by shared JavaScript. */


/* Site Map: align final DOM-generated header controls with Home (no fixed small pill). */





/* One navigation action: hamburgers open the approved button-based Site Map, not the retired editorial overlay. */


/* Florida Costiera: single accessible Back to Top control across public pages. */
(function(){
 function init(){
  var candidates=[...document.querySelectorAll('#floatingLeftBackTop, .back-to-top, .back-to-top-button, [aria-label="Back to top"], a.top.notranslate')];
  var existing=candidates.find(e=>e.offsetParent!==null)||candidates[0];
  if(existing) {
   existing.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,left:0,behavior:'smooth'});},true);
   return;
  }
  var style=document.createElement('style');
  style.id='fc-universal-backtop-style';
  style.textContent='#fc-universal-backtop{position:fixed;z-index:2147483000;left:18px;bottom:20px;display:flex;align-items:center;gap:10px;background:#071b2b;color:#fff;border:2px solid #fff;border-radius:100px;padding:6px 17px 6px 6px;box-shadow:0 5px 18px #0004;font:700 12px/1.2 Manrope,Arial,sans-serif;cursor:pointer}#fc-universal-backtop .fc-arrow-disc{display:grid;place-items:center;background:#ecc478;color:#071b2b;border-radius:50%;width:34px;height:34px;font-size:21px;font-weight:900}#fc-universal-backtop:hover,#fc-universal-backtop:focus-visible{background:#153a52;outline-offset:3px}@media(max-width:600px){#fc-universal-backtop{left:10px;bottom:12px}}';
  document.head.appendChild(style);
  var btn=document.createElement('button');btn.type='button';btn.id='fc-universal-backtop';btn.setAttribute('aria-label','Back to top');btn.innerHTML='<span class="fc-arrow-disc" aria-hidden="true">↑</span><span>Back to Top</span>';
  btn.addEventListener('click',function(){window.scrollTo({top:0,left:0,behavior:'smooth'});});
  document.body.appendChild(btn);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Single shared Florida Costiera identity for every header template. */


/* Unified Back to Top: remove legacy duplicates including non-button variants */
(function(){
 function reconcile(){
  var candidates=Array.from(document.querySelectorAll('#floatingLeftBackTop,[id*="backTop"],[id*="BackTop"],[class*="back-to-top"],[class*="backTop"],[class*="back-top"],[aria-label*="Back to top"],[title*="Back to top"],a.top')).filter(function(e){return /^(BUTTON|A)$/.test(e.tagName)});
  var main=document.getElementById('floatingLeftBackTop');
  if(!main){main=document.createElement('button');main.id='floatingLeftBackTop';main.type='button';main.innerHTML='<span class="fc-top-arrow">↑</span><span class="fc-top-label">Back to Top</span>';main.setAttribute('aria-label','Back to top');document.body.appendChild(main);main.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})})}
  candidates.forEach(function(e){if(e!==main)e.remove()});
  var style=document.getElementById('fc-floating-controls-alignment')||document.createElement('style');style.id='fc-floating-controls-alignment';
  style.textContent='.tino-launcher{right:18px!important;bottom:24px!important}html body #floatingLeftBackTop{position:fixed!important;left:18px!important;right:auto!important;top:auto!important;bottom:24px!important;z-index:9997!important;display:inline-flex!important;align-items:center!important;gap:7px!important;height:48px!important;min-height:48px!important;box-sizing:border-box!important;padding:6px 12px 6px 7px!important;border:1px solid #c9ad76!important;border-radius:999px!important;background:#071b2d!important;color:white!important;box-shadow:0 3px 12px #071b2d26!important;font:700 12px Manrope,Arial,sans-serif!important;cursor:pointer!important}html body #floatingLeftBackTop .fc-top-arrow{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:30px!important;height:30px!important;min-width:30px!important;flex:0 0 30px!important;border-radius:50%!important;background:#e8c77f!important;color:#071b2d!important;font-size:24px!important}html body #floatingLeftBackTop .fc-top-label{display:inline!important}@media(max-width:600px){.tino-launcher{bottom:12px!important;right:12px!important}html body #floatingLeftBackTop{bottom:12px!important;left:12px!important;width:44px!important;height:44px!important;min-height:44px!important;padding:6px!important;justify-content:center!important}html body #floatingLeftBackTop .fc-top-label{display:none!important}}';
  document.head.appendChild(style);
  function show(){main.classList.toggle('is-visible',window.scrollY>240);main.style.opacity=window.scrollY>240?'1':'0';main.style.visibility=window.scrollY>240?'visible':'hidden'}
  window.addEventListener('scroll',show,{passive:true});show();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',reconcile);else reconcile();
})();

/* Final single-control safeguard: legacy a.top removed after all scripts initialize */
(function(){function fix(){var main=document.getElementById('floatingLeftBackTop');document.querySelectorAll('a.top').forEach(function(el){if(el!==main&&(/back to top/i.test(el.textContent||'')||/back to top/i.test(el.getAttribute('aria-label')||'')))el.remove()});if(main){main.style.setProperty('bottom','24px','important');main.style.setProperty('left','18px','important')}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();window.addEventListener('load',fix)})();

/* Back to Top: visible black arrow in gold circle */
(function(){function apply(){var b=document.getElementById('floatingLeftBackTop');if(!b)return;var arrow=b.querySelector('.fc-top-arrow');if(arrow){arrow.textContent='↑';arrow.style.setProperty('color','#071b2d','important');arrow.style.setProperty('font-size','27px','important');arrow.style.setProperty('font-family','Arial,sans-serif','important');arrow.style.setProperty('font-weight','900','important');arrow.style.setProperty('line-height','1','important');arrow.style.setProperty('opacity','1','important');arrow.style.setProperty('-webkit-text-fill-color','#071b2d','important')}var st=document.getElementById('fc-top-arrow-visible')||document.createElement('style');st.id='fc-top-arrow-visible';st.textContent='#floatingLeftBackTop .fc-top-arrow{color:#071b2d!important;-webkit-text-fill-color:#071b2d!important;font:900 27px/1 Arial,sans-serif!important;opacity:1!important}';document.head.appendChild(st)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply()})();

/* Final Back to Top arrow: compact, bold, centered. */
(function(){function fix(){if(document.getElementById('fc-backtop-arrow-compact'))return;var style=document.createElement('style');style.id='fc-backtop-arrow-compact';style.textContent='#floatingLeftBackTop .fc-arrow-disc,#fc-universal-backtop .fc-arrow-disc{font-size:0!important;display:grid!important;place-items:center!important}#floatingLeftBackTop .fc-arrow-disc:after,#fc-universal-backtop .fc-arrow-disc:after{content:""!important;display:block!important;width:11px!important;height:11px!important;border-top:4px solid #071b2b!important;border-left:4px solid #071b2b!important;transform:translateY(3px) rotate(45deg)!important;border-radius:1px!important}#floatingLeftBackTop .fc-arrow-disc:before,#fc-universal-backtop .fc-arrow-disc:before{content:""!important;position:absolute!important;width:4px!important;height:16px!important;background:#071b2b!important;transform:translateY(5px)!important;border-radius:2px!important}';document.head.appendChild(style)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix,{once:true});else fix()})();

/* Correct SVG used by the existing approved Back to Top pill. */
(function(){function fix(){if(document.getElementById('fc-short-wide-existing-arrow'))return;var st=document.createElement('style');st.id='fc-short-wide-existing-arrow';st.textContent='html body #floatingLeftBackTop .fc-top-arrow svg,html body a.top .fc-top-arrow svg{width:19px!important;height:15px!important;stroke-width:3.4!important;stroke-linecap:round!important;stroke-linejoin:round!important}';document.head.appendChild(st)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix,{once:true});else fix()})();



/* Website 18: preserve existing single logo; longer Back to Top arrow. */
(function(){
 function apply(){
  document.querySelectorAll('#floatingLeftBackTop .fc-top-arrow,#fc-universal-backtop .fc-arrow-disc').forEach(function(el){
   if(el.dataset.fcLongArrow==='1')return;
   el.dataset.fcLongArrow='1';
   el.innerHTML='<svg width="21" height="29" viewBox="0 0 24 32" aria-hidden="true" focusable="false"><path d="M12 29V2M5.5 8.5 12 2l6.5 6.5" fill="none" stroke="#071b2b" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  });
  if(!document.getElementById('fc-long-arrow-20261017')){
   var css=document.createElement('style');css.id='fc-long-arrow-20261017';
   css.textContent='#floatingLeftBackTop .fc-top-arrow svg,#fc-universal-backtop .fc-arrow-disc svg{width:21px!important;height:30px!important;display:block!important;fill:none!important;stroke:none!important}';
   document.head.appendChild(css);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
 window.addEventListener('load',apply,{once:true});
})();

/* Single refined SVG arrow; supersedes old glyph and pseudo-element variants. */
(function(){
 function render(){
  var selector='#floatingLeftBackTop .fc-top-arrow, a.top .fc-top-arrow, #fc-universal-backtop .fc-arrow-disc';
  document.querySelectorAll(selector).forEach(function(el){
   el.replaceChildren();
   var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 24 30');
   svg.setAttribute('width','22');
   svg.setAttribute('height','27');
   svg.setAttribute('aria-hidden','true');
   var path=document.createElementNS('http://www.w3.org/2000/svg','path');
   path.setAttribute('d','M12 26V4M5.5 10.5 12 4l6.5 6.5');
   path.setAttribute('stroke','#101923');
   path.setAttribute('stroke-width','3.2');
   path.setAttribute('stroke-linecap','round');
   path.setAttribute('stroke-linejoin','round');
   path.setAttribute('fill','none');
   svg.appendChild(path);el.appendChild(svg);
  });
  var st=document.getElementById('fc-refined-backtop-svg');
  if(!st){st=document.createElement('style');st.id='fc-refined-backtop-svg';document.head.appendChild(st)}
  st.textContent=[
   'html body #floatingLeftBackTop .fc-top-arrow,html body a.top .fc-top-arrow,html body #fc-universal-backtop .fc-arrow-disc{position:relative!important;display:flex!important;align-items:center!important;justify-content:center!important;font-size:0!important}',
   'html body #floatingLeftBackTop .fc-top-arrow::before,html body #floatingLeftBackTop .fc-top-arrow::after,html body a.top .fc-top-arrow::before,html body a.top .fc-top-arrow::after,html body #fc-universal-backtop .fc-arrow-disc::before,html body #fc-universal-backtop .fc-arrow-disc::after{content:none!important;display:none!important}',
   'html body #floatingLeftBackTop .fc-top-arrow svg,html body a.top .fc-top-arrow svg,html body #fc-universal-backtop .fc-arrow-disc svg{display:block!important;width:18px!important;height:22px!important;min-height:22px!important;fill:none!important;stroke:none!important;overflow:visible!important}'
  ].join('');
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render,{once:true});else render();
 window.addEventListener('load',render,{once:true});
})();


/* Mobile identity: give the approved logo its own readable row. */


/* One shared search controller for every header variant. */
(function(){if(document.getElementById('fc-shared-search-script'))return;var s=document.createElement('script');s.id='fc-shared-search-script';s.src='/assets/site-search.js?v=20261216-release2';document.head.appendChild(s)})();

/* Unified 5-language cookie & privacy consent manager (replaces legacy "Got it" notice). */
(function(){if(document.getElementById('fc-analytics-loader')||window.__fcConsentManager)return;var s=document.createElement('script');s.id='fc-analytics-loader';s.defer=true;s.src='/assets/fc-analytics.js?v=20261224-v6-consent';document.head.appendChild(s);})();



/* Ask Tino uses one dedicated module; no conversation rules live here. */
(function(){if(document.getElementById('fc-ask-tino-clean'))return;var script=document.createElement('script');script.id='fc-ask-tino-clean';script.type='module';script.src='/assets/ask-tino-client.js?v=20261109-chooser2';document.head.appendChild(script);})();

