/* Florida Costiera — optional first-party preference for Google Analytics. */
(function(){
 'use strict';
 if(!['floridacostiera.com','www.floridacostiera.com'].includes(location.hostname))return;
 const id='G-8W6C9LCS43',key='fc_analytics_choice_v1';
 let started=false, choice=null;
 try{choice=localStorage.getItem(key)}catch{}
 const cleanURL=value=>{try{const u=new URL(value);return u.origin+u.pathname}catch{return ''}};
 function start(){
  if(started){window['ga-disable-'+id]=false;window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});return;}started=true;window['ga-disable-'+id]=false;
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
  window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('js',new Date());
  window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:cleanURL(location.href),page_referrer:cleanURL(document.referrer)});
  const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;tag.id='fc-ga4-tag';document.head.append(tag);
 }
 function setChoice(value){
  choice=value;try{localStorage.setItem(key,value)}catch{}
  if(value==='allow')start();
  else{
   window['ga-disable-'+id]=true;
   if(started)window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
   document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>/^_ga(?:_|$)/.test(n)).forEach(n=>{
    document.cookie=n+'=; Max-Age=0; path=/';
    document.cookie=n+'=; Max-Age=0; path=/; domain=floridacostiera.com';
   });
  }
 }
 if(choice==='allow')start();else window['ga-disable-'+id]=true;
 function init(){
  let box=document.getElementById('fc-privacy-notice');
  if(!box){
   box=document.createElement('aside');box.id='fc-analytics-notice';box.setAttribute('aria-label','Analytics preferences');
   box.style.cssText='position:fixed;bottom:80px;left:12px;right:12px;max-width:720px;margin:auto;z-index:2147483001;background:#fffdf9;color:#17374d;padding:16px;border:1px solid #c6a16b;border-radius:10px;box-shadow:0 6px 25px #102b4330;font:14px/1.5 Arial,sans-serif';
   const copy=document.createElement('div'),title=document.createElement('strong'),p=document.createElement('p'),link=document.createElement('a'),dismiss=document.createElement('button');
   title.textContent='Your privacy matters';link.href='/privacy';link.textContent='Privacy Policy';dismiss.type='button';copy.append(title,p,link);box.append(copy,dismiss);document.body.append(box);
   dismiss.addEventListener('click',()=>box.hidden=true);
   const opener=document.createElement('button');opener.type='button';opener.textContent='Privacy notice';opener.addEventListener('click',()=>{box.hidden=false;dismiss.focus()});(document.querySelector('footer .sc-uf-policies,footer')||document.body).append(opener);
  }
  const p=box.querySelector('p'),decline=box.querySelector('button');
  if(!p||!decline)return;
  p.textContent+=' We also offer optional Google Analytics to measure website visits. You can allow or decline analytics; the website works either way.';
  decline.textContent='Decline analytics';
  const allow=document.createElement('button');allow.type='button';allow.textContent='Allow analytics';
  const actions=document.createElement('div');actions.style.cssText='display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end';
  decline.before(actions);actions.append(decline,allow);
  for(const button of [decline,allow])button.style.cssText='white-space:normal;flex:1;min-width:110px;padding:9px 12px';
  decline.addEventListener('click',()=>{setChoice('deny');box.hidden=true});
  allow.addEventListener('click',()=>{setChoice('allow');box.hidden=true;try{localStorage.setItem('fc_privacy_notice_20261107','acknowledged')}catch{}});
  box.hidden=choice==='allow'||choice==='deny';
 }
 if(document.readyState==='complete')init();else window.addEventListener('load',init,{once:true});
})();
