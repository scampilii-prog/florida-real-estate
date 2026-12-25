/* Florida Costiera — 5-language Cookie & Privacy Consent Manager (Preview-safe). */
(function(){
 'use strict';
 if(window.__fcConsentManager)return;
 window.__fcConsentManager=true;

 const GA_ID='G-8W6C9LCS43';
 const STORAGE_KEY='fc_cookie_consent_v2';
 const LEGACY_GA_KEY='fc_analytics_choice_v1';
 const LEGACY_NOTICE_KEY='fc_privacy_notice_20261107';
 const PROD_HOSTS=['floridacostiera.com','www.floridacostiera.com'];
 const IS_PROD=PROD_HOSTS.includes(location.hostname);
 const SUPPORTED=['en','es','it','pt','fr'];

 const COPY={
  en:{
   aria:'Privacy and cookie preferences',
   title:'Your privacy & cookie preferences',
   body:'We use essential browser storage for language and preference settings. Optional Google Analytics stays off unless you consent. You can accept all, reject optional cookies, or choose preferences at any time via Cookie Settings in the footer.',
   privacyLink:'Privacy Policy',
   acceptAll:'Accept All',
   rejectOptional:'Reject Optional',
   preferences:'Preferences',
   save:'Save Preferences',
   cancel:'Cancel',
   close:'Close',
   footerBtn:'Cookie Settings',
   alwaysActive:'Always active',
   optional:'Optional',
   essentialTitle:'Essential storage',
   essentialDesc:'Remembers your chosen language (sc_site_language) and cookie preferences (fc_cookie_consent_v2) so the site works properly. Calculator inputs stay in your browser.',
   analyticsTitle:'Analytics — Google Analytics 4 (G-8W6C9LCS43)',
   analyticsDesc:'Helps measure aggregated visits and page usage. Disabled by default and never loaded until you opt in. Advertising signals and personalization are turned off.',
   translationTitle:'Translation — Google Translate',
   translationDesc:'Translates page text when you select Español, Italiano, Português or Français. Turning this off disables automatic translation on reload; choosing a language manually in the header still works as requested.',
   inventoryTitle:'Other technologies & external services',
   inventoryItems:[
    'Cloudflare Pages — hosting, delivery, security and access logs.',
    'Google Fonts — typography loaded from fonts.googleapis.com / fonts.gstatic.com.',
    'Ask Tino V6 — sends submitted chat messages to the site AI service only when you submit a question.',
    'Stellar MLS & ShowingNew — external property search services opened only when you click or submit a search.',
    'SimplyBook.me — external appointment provider linked from scheduling options.',
    'Unsplash — external photography loaded on selected pages.'
   ],
   previewNote:'Preview mode: your consent choices are saved and testable here, and Google Analytics is never loaded or sent outside floridacostiera.com.',
   savedNote:'Preferences saved.'
  },
  es:{
   aria:'Preferencias de privacidad y cookies',
   title:'Tu privacidad y preferencias de cookies',
   body:'Usamos almacenamiento esencial del navegador para recordar el idioma y tus preferencias. Google Analytics es opcional y permanece desactivado hasta que lo autorices. Puedes aceptar todo, rechazar opcionales o ajustar tus preferencias en cualquier momento desde Configuración de cookies en el pie de página.',
   privacyLink:'Política de privacidad',
   acceptAll:'Aceptar todo',
   rejectOptional:'Rechazar opcionales',
   preferences:'Preferencias',
   save:'Guardar preferencias',
   cancel:'Cancelar',
   close:'Cerrar',
   footerBtn:'Configuración de cookies',
   alwaysActive:'Siempre activo',
   optional:'Opcional',
   essentialTitle:'Almacenamiento esencial',
   essentialDesc:'Guarda el idioma seleccionado (sc_site_language) y tus preferencias de cookies (fc_cookie_consent_v2) para el correcto funcionamiento del sitio. Los cálculos permanecen en tu navegador.',
   analyticsTitle:'Analítica — Google Analytics 4 (G-8W6C9LCS43)',
   analyticsDesc:'Ayuda a medir visitas y uso general del sitio de forma agregada. Desactivado por defecto y nunca se carga sin tu permiso expreso. Las funciones publicitarias están desactivadas.',
   translationTitle:'Traducción — Google Translate',
   translationDesc:'Traduce el contenido al elegir Español, Italiano, Português o Français. Al desactivarlo se evita la traducción automática al recargar; elegir un idioma manualmente en la cabecera sigue funcionando a petición tuya.',
   inventoryTitle:'Otras tecnologías y servicios externos',
   inventoryItems:[
    'Cloudflare Pages — alojamiento, entrega, seguridad y registros técnicos.',
    'Google Fonts — tipografías cargadas desde fonts.googleapis.com / fonts.gstatic.com.',
    'Ask Tino V6 — envía tus mensajes al servicio de IA solo cuando envías una consulta.',
    'Stellar MLS y ShowingNew — portales externos que se abren solo al pulsar o enviar una búsqueda.',
    'SimplyBook.me — proveedor externo para citas enlazado desde las opciones de reserva.',
    'Unsplash — fotografías externas cargadas en páginas seleccionadas.'
   ],
   previewNote:'Modo Preview: tus preferencias se guardan y pueden probarse aquí; Google Analytics nunca se carga ni envía datos fuera de floridacostiera.com.',
   savedNote:'Preferencias guardadas.'
  },
  it:{
   aria:'Preferenze privacy e cookie',
   title:'La tua privacy e le preferenze sui cookie',
   body:'Utilizziamo l’archiviazione essenziale del browser per lingua e preferenze. Google Analytics è facoltativo e resta disattivato fino al tuo consenso esplicito. Puoi accettare tutto, rifiutare gli opzionali o personalizzare le scelte in qualsiasi momento da Impostazioni cookie nel footer.',
   privacyLink:'Informativa sulla privacy',
   acceptAll:'Accetta tutto',
   rejectOptional:'Rifiuta opzionali',
   preferences:'Preferenze',
   save:'Salva preferenze',
   cancel:'Annulla',
   close:'Chiudi',
   footerBtn:'Impostazioni cookie',
   alwaysActive:'Sempre attivo',
   optional:'Opzionale',
   essentialTitle:'Archiviazione essenziale',
   essentialDesc:'Memorizza la lingua scelta (sc_site_language) e le preferenze sui cookie (fc_cookie_consent_v2) per il funzionamento del sito. I dati dei calcolatori restano nel tuo browser.',
   analyticsTitle:'Analitica — Google Analytics 4 (G-8W6C9LCS43)',
   analyticsDesc:'Misura in forma aggregata le visite e l’utilizzo del sito. Disattivato per impostazione predefinita e mai caricato senza consenso. Segnali e personalizzazione pubblicitaria disattivati.',
   translationTitle:'Traduzione — Google Translate',
   translationDesc:'Traduce il testo scegliendo Español, Italiano, Português o Français. Disattivandolo si evita la traduzione automatica al ricaricamento; la scelta manuale della lingua nell’intestazione resta sempre disponibile.',
   inventoryTitle:'Altre tecnologie e servizi esterni',
   inventoryItems:[
    'Cloudflare Pages — hosting, distribuzione, sicurezza e log tecnici.',
    'Google Fonts — font caricati da fonts.googleapis.com / fonts.gstatic.com.',
    'Ask Tino V6 — invia i messaggi al servizio IA solo quando invii una domanda.',
    'Stellar MLS e ShowingNew — servizi esterni di ricerca immobiliare aperti solo su tua azione.',
    'SimplyBook.me — fornitore esterno per appuntamenti raggiungibile dai link dedicati.',
    'Unsplash — fotografie esterne caricate in pagine selezionate.'
   ],
   previewNote:'Modalità Preview: le scelte vengono salvate e testate qui; Google Analytics non viene mai caricato né inviato fuori da floridacostiera.com.',
   savedNote:'Preferenze salvate.'
  },
  pt:{
   aria:'Preferências de privacidade e cookies',
   title:'Sua privacidade e preferências de cookies',
   body:'Usamos armazenamento essencial do navegador para idioma e preferências. O Google Analytics é opcional e permanece desativado até o seu consentimento expresso. Você pode aceitar tudo, rejeitar opcionais ou ajustar suas preferências a qualquer momento em Configurações de cookies no rodapé.',
   privacyLink:'Política de Privacidade',
   acceptAll:'Aceitar tudo',
   rejectOptional:'Rejeitar opcionais',
   preferences:'Preferências',
   save:'Salvar preferências',
   cancel:'Cancelar',
   close:'Fechar',
   footerBtn:'Configurações de cookies',
   alwaysActive:'Sempre ativo',
   optional:'Opcional',
   essentialTitle:'Armazenamento essencial',
   essentialDesc:'Salva o idioma selecionado (sc_site_language) e as preferências de cookies (fc_cookie_consent_v2) para o funcionamento adequado do site. Os cálculos permanecem no seu navegador.',
   analyticsTitle:'Análise — Google Analytics 4 (G-8W6C9LCS43)',
   analyticsDesc:'Ajuda a medir visitas e uso agregado do site. Desativado por padrão e nunca carregado sem autorização expressa. Recursos de publicidade permanecem desativados.',
   translationTitle:'Tradução — Google Translate',
   translationDesc:'Traduz o conteúdo ao selecionar Español, Italiano, Português ou Français. Desativar impede a tradução automática ao recarregar; escolher um idioma manualmente no cabeçalho continua funcionando.',
   inventoryTitle:'Outras tecnologias e serviços externos',
   inventoryItems:[
    'Cloudflare Pages — hospedagem, entrega, segurança e registros técnicos.',
    'Google Fonts — fontes carregadas de fonts.googleapis.com / fonts.gstatic.com.',
    'Ask Tino V6 — envia suas mensagens ao serviço de IA somente quando você envia uma pergunta.',
    'Stellar MLS e ShowingNew — portais externos abertos somente quando você clica ou envia uma busca.',
    'SimplyBook.me — provedor externo de agendamento acessado pelos links de consulta.',
    'Unsplash — fotografias externas carregadas em páginas selecionadas.'
   ],
   previewNote:'Modo Preview: suas preferências são salvas e testáveis aqui; o Google Analytics nunca é carregado nem enviado fora de floridacostiera.com.',
   savedNote:'Preferências salvas.'
  },
  fr:{
   aria:'Préférences de confidentialité et cookies',
   title:'Votre confidentialité et vos cookies',
   body:'Nous utilisons le stockage essentiel du navigateur pour la langue et vos préférences. Google Analytics est optionnel et reste désactivé sans votre accord exprès. Vous pouvez tout accepter, refuser les optionnels ou ajuster vos préférences à tout moment via Paramètres des cookies en pied de page.',
   privacyLink:'Politique de confidentialité',
   acceptAll:'Tout accepter',
   rejectOptional:'Refuser les optionnels',
   preferences:'Préférences',
   save:'Enregistrer les préférences',
   cancel:'Annuler',
   close:'Fermer',
   footerBtn:'Paramètres des cookies',
   alwaysActive:'Toujours actif',
   optional:'Optionnel',
   essentialTitle:'Stockage essentiel',
   essentialDesc:'Mémorise votre langue (sc_site_language) et vos choix de cookies (fc_cookie_consent_v2) pour le bon fonctionnement du site. Les calculs restent dans votre navigateur.',
   analyticsTitle:'Mesure d’audience — Google Analytics 4 (G-8W6C9LCS43)',
   analyticsDesc:'Mesure de façon agrégée les visites et la consultation des pages. Désactivé par défaut et jamais chargé sans accord exprès. Fonctions publicitaires désactivées.',
   translationTitle:'Traduction — Google Translate',
   translationDesc:'Traduit le texte lorsque vous sélectionnez Español, Italiano, Português ou Français. Désactiver empêche la traduction automatique au rechargement ; le choix manuel de langue dans l’en-tête reste disponible.',
   inventoryTitle:'Autres technologies et services externes',
   inventoryItems:[
    'Cloudflare Pages — hébergement, diffusion, sécurité et journaux techniques.',
    'Google Fonts — polices chargées depuis fonts.googleapis.com / fonts.gstatic.com.',
    'Ask Tino V6 — transmet vos messages au service d’IA uniquement lorsque vous envoyez une question.',
    'Stellar MLS et ShowingNew — services externes de recherche ouverts uniquement sur votre action.',
    'SimplyBook.me — prestataire externe de rendez-vous accessible via les liens dédiés.',
    'Unsplash — photographies externes affichées sur certaines pages.'
   ],
   previewNote:'Mode Preview : vos choix sont enregistrés et testables ici ; Google Analytics n’est jamais chargé ni transmis hors de floridacostiera.com.',
   savedNote:'Préférences enregistrées.'
  }
 };

 function detectLang(){
  let stored='';
  try{stored=localStorage.getItem('sc_site_language')||localStorage.getItem('siteLanguage')||'';}catch{}
  const select=document.querySelector('#oc-lang-static,#lang');
  const docLang=(document.documentElement.lang||'').slice(0,2).toLowerCase();
  const pick=[select&&select.value,stored,docLang].map(v=>String(v||'').slice(0,2).toLowerCase()).find(v=>SUPPORTED.includes(v));
  return pick||'en';
 }

 function cleanURL(value){
  try{const u=new URL(value);return u.origin+u.pathname;}catch{return '';}
 }

 function readConsent(){
  try{
   const raw=localStorage.getItem(STORAGE_KEY);
   if(raw){
    const p=JSON.parse(raw);
    if(p&&typeof p==='object'){
     return {
      version:2,
      essential:true,
      analytics:p.analytics===true,
      translation:p.translation!==false,
      updatedAt:typeof p.updatedAt==='string'?p.updatedAt:null,
      source:typeof p.source==='string'?p.source:'saved'
     };
    }
   }
   const legacy=localStorage.getItem(LEGACY_GA_KEY);
   if(legacy==='allow'||legacy==='deny'){
    return {
     version:2,
     essential:true,
     analytics:legacy==='allow',
     translation:true,
     updatedAt:new Date().toISOString(),
     source:'migrated-v1'
    };
   }
  }catch{}
  return null;
 }

 let state=readConsent();
 let gaStarted=false;

 function disableGA(){
  window['ga-disable-'+GA_ID]=true;
  if(gaStarted&&typeof window.gtag==='function'){
   window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  }
  const cookies=document.cookie?document.cookie.split(';'):[];
  cookies.map(c=>c.split('=')[0].trim()).filter(n=>/^_ga(?:_|$)/.test(n)).forEach(n=>{
   document.cookie=n+'=; Max-Age=0; path=/';
   if(IS_PROD){
    document.cookie=n+'=; Max-Age=0; path=/; domain=floridacostiera.com';
    document.cookie=n+'=; Max-Age=0; path=/; domain=.floridacostiera.com';
   }
  });
 }

 function startGA(){
  if(!IS_PROD){window['ga-disable-'+GA_ID]=true;return;}
  if(gaStarted){
   window['ga-disable-'+GA_ID]=false;
   if(typeof window.gtag==='function'){
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
   }
   return;
  }
  gaStarted=true;
  window['ga-disable-'+GA_ID]=false;
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
  window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('js',new Date());
  window.gtag('config',GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:cleanURL(location.href),page_referrer:cleanURL(document.referrer)});
  if(!document.getElementById('fc-ga4-tag')){
   const tag=document.createElement('script');
   tag.async=true;
   tag.id='fc-ga4-tag';
   tag.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
   document.head.appendChild(tag);
  }
 }

 function clearTranslationCookies(){
  try{document.cookie='googtrans=; Max-Age=0; path=/';}catch{}
  try{document.cookie='googtrans=; Max-Age=0; path=/; domain='+location.hostname;}catch{}
 }

 function applyConsent(next){
  state={
   version:2,
   essential:true,
   analytics:!!next.analytics,
   translation:next.translation!==false,
   updatedAt:new Date().toISOString(),
   source:next.source||'preferences'
  };
  try{
   localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
   localStorage.setItem(LEGACY_GA_KEY,state.analytics?'allow':'deny');
   localStorage.setItem(LEGACY_NOTICE_KEY,'acknowledged');
   if(!state.translation){
    clearTranslationCookies();
   }
  }catch{}
  if(state.analytics)startGA();else disableGA();
  window.dispatchEvent(new CustomEvent('fcConsentChanged',{detail:Object.assign({},state,{preview:!IS_PROD})}));
 }

 // Never enable GA4 before explicit opt-in consent.
 if(state&&state.analytics)startGA();else disableGA();

 const ui={};
 let prefsOpen=false;

 function injectStyles(){
  if(document.getElementById('fc-consent-styles'))return;
  const s=document.createElement('style');
  s.id='fc-consent-styles';
  s.textContent=[
   '#fc-privacy-notice{position:fixed;inset:auto 14px 18px;z-index:2147483002;max-width:760px;margin:0 auto;box-sizing:border-box;padding:18px 20px;background:#fffdf9;color:#17374d;border:1px solid #d5bd90;border-top:3px solid #c6a16b;border-radius:12px;box-shadow:0 12px 36px rgba(16,43,67,.28);font:400 13.5px/1.55 Manrope,Arial,sans-serif;max-height:85vh;overflow:auto}',
   '#fc-privacy-notice[hidden]{display:none!important}',
   '#fc-privacy-notice *{box-sizing:border-box}',
   '#fc-privacy-notice .fc-cp-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}',
   '#fc-privacy-notice .fc-cp-title{margin:0;font-size:16px;font-weight:700;color:#102b43}',
   '#fc-privacy-notice .fc-cp-body{margin:6px 0 8px;color:#344f63;font-size:13px}',
   '#fc-privacy-notice .fc-cp-link{color:#102b43;font-weight:600;text-decoration:underline;text-underline-offset:3px;font-size:12.5px}',
   '#fc-privacy-notice .fc-cp-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;justify-content:flex-end}',
   '#fc-privacy-notice button{font:700 13px/1.2 Manrope,Arial,sans-serif;min-height:40px;padding:9px 15px;border-radius:7px;cursor:pointer;border:1px solid #17374d;transition:background .15s,color .15s}',
   '#fc-privacy-notice .fc-cp-primary{background:#102b43;color:#fff;border-color:#102b43}',
   '#fc-privacy-notice .fc-cp-primary:hover{background:#1b4363}',
   '#fc-privacy-notice .fc-cp-secondary{background:#fff;color:#102b43;border-color:#17374d}',
   '#fc-privacy-notice .fc-cp-secondary:hover{background:#f0f4f7}',
   '#fc-privacy-notice .fc-cp-prefs-btn{background:#f8f3ea;color:#102b43;border-color:#c6a16b}',
   '#fc-privacy-notice .fc-cp-prefs-btn:hover{background:#efe5d4}',
   '#fc-privacy-notice .fc-cp-close{background:transparent;border:0;color:#435b6c;min-height:32px;min-width:32px;padding:4px 8px;font-size:20px;line-height:1}',
   '#fc-privacy-notice .fc-cp-panel{margin-top:14px;padding-top:12px;border-top:1px solid #e4dccd;display:grid;gap:10px}',
   '#fc-privacy-notice .fc-cp-panel[hidden]{display:none!important}',
   '#fc-privacy-notice .fc-cp-row{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:10px 12px;background:#f7f4ee;border:1px solid #e4dccd;border-radius:8px}',
   '#fc-privacy-notice .fc-cp-row strong{display:block;font-size:13px;color:#102b43}',
   '#fc-privacy-notice .fc-cp-row p{margin:3px 0 0;font-size:12px;color:#435b6c;line-height:1.45}',
   '#fc-privacy-notice .fc-cp-badge{font-size:11px;font-weight:700;color:#15523b;background:#e4f2eb;border-radius:999px;padding:4px 10px;white-space:nowrap;flex:none}',
   '#fc-privacy-notice .fc-cp-toggle{display:inline-flex;align-items:center;gap:6px;flex:none;cursor:pointer;font-size:12px;font-weight:600;color:#102b43;padding-top:2px}',
   '#fc-privacy-notice .fc-cp-toggle input{width:18px;height:18px;accent-color:#102b43;cursor:pointer}',
   '#fc-privacy-notice .fc-cp-inv{margin:4px 0 0;padding:0 0 0 18px;font-size:11.5px;color:#435b6c;line-height:1.45}',
   '#fc-privacy-notice .fc-cp-inv li{margin:2px 0}',
   '#fc-privacy-notice .fc-cp-preview{margin:4px 0 0;padding:8px 10px;background:#eef4f8;border:1px solid #bdd0de;border-radius:6px;font-size:12px;color:#17374d}',
   '#fc-privacy-notice :focus-visible{outline:3px solid #b48031;outline-offset:2px}',
   '.fc-cookie-settings-btn{background:transparent!important;border:0!important;padding:0!important;margin:0!important;font:500 12px/1.6 Manrope,Arial,sans-serif!important;color:#e6c58c!important;text-decoration:none!important;cursor:pointer!important;display:inline!important}',
   '.fc-cookie-settings-btn:hover,.fc-cookie-settings-btn:focus-visible{text-decoration:underline!important;color:#fff!important;outline:2px solid #e6c58c;outline-offset:3px}',
   '@media(max-width:600px){#fc-privacy-notice{inset:auto 10px 10px;padding:14px;border-radius:10px;max-height:82vh}#fc-privacy-notice .fc-cp-actions{flex-direction:column;align-items:stretch}#fc-privacy-notice .fc-cp-actions button{width:100%}#fc-privacy-notice .fc-cp-row{flex-direction:column;gap:8px}}'
  ].join('\n');
  document.head.appendChild(s);
 }

 function updateTexts(){
  const lang=detectLang();
  const t=COPY[lang]||COPY.en;
  document.querySelectorAll('[data-fc-cookie-settings],.fc-cookie-settings-btn').forEach(btn=>{
   btn.textContent=t.footerBtn;
   btn.setAttribute('aria-label',t.footerBtn);
  });
  if(!ui.box)return;
  ui.box.setAttribute('aria-label',t.aria);
  ui.title.textContent=t.title;
  ui.body.textContent=t.body;
  ui.privacyLink.textContent=t.privacyLink;
  ui.closeBtn.setAttribute('aria-label',t.close);
  ui.acceptBtn.textContent=t.acceptAll;
  ui.rejectBtn.textContent=t.rejectOptional;
  ui.prefsBtn.textContent=t.preferences;
  ui.saveBtn.textContent=t.save;
  ui.cancelBtn.textContent=t.cancel;
  ui.essTitle.textContent=t.essentialTitle;
  ui.essDesc.textContent=t.essentialDesc;
  ui.essBadge.textContent=t.alwaysActive;
  ui.anaTitle.textContent=t.analyticsTitle;
  ui.anaDesc.textContent=t.analyticsDesc;
  ui.anaLbl.textContent=t.optional;
  ui.trTitle.textContent=t.translationTitle;
  ui.trDesc.textContent=t.translationDesc;
  ui.trLbl.textContent=t.optional;
  ui.invTitle.textContent=t.inventoryTitle;
  ui.invList.replaceChildren();
  t.inventoryItems.forEach(item=>{
   const li=document.createElement('li');
   li.textContent=item;
   ui.invList.appendChild(li);
  });
  if(ui.previewNote)ui.previewNote.textContent=t.previewNote;
 }

 function ensureFooterButton(){
  const existing=document.querySelector('[data-fc-cookie-settings],.fc-cookie-settings-btn');
  if(existing){
   existing.classList.add('notranslate');
   existing.setAttribute('translate','no');
   if(!existing.dataset.fcCookieBound){
    existing.dataset.fcCookieBound='1';
    existing.addEventListener('click',()=>openPanel(false));
   }
   return existing;
  }
  const policies=document.querySelector('footer .sc-uf-policies,footer .sc-cc-legal,footer');
  if(!policies)return null;
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='fc-cookie-settings-btn notranslate';
  btn.setAttribute('translate','no');
  btn.setAttribute('data-fc-cookie-settings','');
  btn.dataset.fcCookieBound='1';
  btn.textContent=(COPY[detectLang()]||COPY.en).footerBtn;
  btn.addEventListener('click',()=>openPanel(false));
  policies.appendChild(btn);
  return btn;
 }

 function syncToggles(){
  if(!ui.anaInput||!ui.trInput)return;
  ui.anaInput.checked=!!(state&&state.analytics);
  ui.trInput.checked=state?state.translation!==false:true;
 }

 function setPrefsVisibility(show){
  prefsOpen=!!show;
  if(!ui.panel)return;
  ui.panel.hidden=!prefsOpen;
  ui.prefsBtn.setAttribute('aria-expanded',String(prefsOpen));
  ui.actions.hidden=prefsOpen;
  ui.prefActions.hidden=!prefsOpen;
  ui.box.setAttribute('role',prefsOpen?'dialog':'region');
  if(prefsOpen)syncToggles();
 }

 function openPanel(expandPrefs){
  if(!ui.box)buildUI();
  syncToggles();
  updateTexts();
  setPrefsVisibility(!!expandPrefs);
  ui.box.hidden=false;
  ui.closeBtn.hidden=!state;
  const focusTarget=expandPrefs?ui.anaInput:ui.acceptBtn;
  setTimeout(()=>{try{focusTarget&&focusTarget.focus();}catch{}},20);
 }

 function closePanel(){
  if(!ui.box)return;
  ui.box.hidden=true;
  setPrefsVisibility(false);
 }

 function buildUI(){
  if(ui.box)return;
  injectStyles();
  const box=document.createElement('aside');
  box.id='fc-privacy-notice';
  box.className='notranslate';
  box.setAttribute('translate','no');
  box.setAttribute('role','region');

  const head=document.createElement('div');head.className='fc-cp-head';
  const title=document.createElement('strong');title.className='fc-cp-title';
  const closeBtn=document.createElement('button');closeBtn.type='button';closeBtn.className='fc-cp-close';closeBtn.textContent='×';
  closeBtn.hidden=!state;
  head.append(title,closeBtn);

  const body=document.createElement('p');body.className='fc-cp-body';
  const privacyLink=document.createElement('a');privacyLink.className='fc-cp-link';privacyLink.href='/privacy.html#cookie-settings';

  // Expandable Preferences Panel
  const panel=document.createElement('div');panel.className='fc-cp-panel';panel.hidden=true;

  // Row 1: Essential
  const rEss=document.createElement('div');rEss.className='fc-cp-row';
  const essWrap=document.createElement('div');
  const essTitle=document.createElement('strong');
  const essDesc=document.createElement('p');
  essWrap.append(essTitle,essDesc);
  const essBadge=document.createElement('span');essBadge.className='fc-cp-badge';
  rEss.append(essWrap,essBadge);

  // Row 2: Analytics
  const rAna=document.createElement('div');rAna.className='fc-cp-row';
  const anaWrap=document.createElement('div');
  const anaTitle=document.createElement('strong');
  const anaDesc=document.createElement('p');
  anaWrap.append(anaTitle,anaDesc);
  const anaToggle=document.createElement('label');anaToggle.className='fc-cp-toggle';
  const anaInput=document.createElement('input');anaInput.type='checkbox';anaInput.id='fc-consent-analytics';
  const anaLbl=document.createElement('span');
  anaToggle.append(anaInput,anaLbl);
  rAna.append(anaWrap,anaToggle);

  // Row 3: Translation
  const rTr=document.createElement('div');rTr.className='fc-cp-row';
  const trWrap=document.createElement('div');
  const trTitle=document.createElement('strong');
  const trDesc=document.createElement('p');
  trWrap.append(trTitle,trDesc);
  const trToggle=document.createElement('label');trToggle.className='fc-cp-toggle';
  const trInput=document.createElement('input');trInput.type='checkbox';trInput.id='fc-consent-translation';
  const trLbl=document.createElement('span');
  trToggle.append(trInput,trLbl);
  rTr.append(trWrap,trToggle);

  // Inventory list
  const invWrap=document.createElement('div');
  const invTitle=document.createElement('strong');invTitle.style.cssText='font-size:12px;color:#102b43';
  const invList=document.createElement('ul');invList.className='fc-cp-inv';
  invWrap.append(invTitle,invList);

  panel.append(rEss,rAna,rTr,invWrap);
  let previewNote=null;
  if(!IS_PROD){
   previewNote=document.createElement('p');
   previewNote.className='fc-cp-preview';
   panel.appendChild(previewNote);
  }

  // Primary Actions
  const actions=document.createElement('div');actions.className='fc-cp-actions';
  const prefsBtn=document.createElement('button');prefsBtn.type='button';prefsBtn.className='fc-cp-prefs-btn';prefsBtn.setAttribute('aria-expanded','false');
  const rejectBtn=document.createElement('button');rejectBtn.type='button';rejectBtn.className='fc-cp-secondary';
  const acceptBtn=document.createElement('button');acceptBtn.type='button';acceptBtn.className='fc-cp-primary';
  actions.append(prefsBtn,rejectBtn,acceptBtn);

  // Preferences Actions
  const prefActions=document.createElement('div');prefActions.className='fc-cp-actions';prefActions.hidden=true;
  const cancelBtn=document.createElement('button');cancelBtn.type='button';cancelBtn.className='fc-cp-secondary';
  const saveBtn=document.createElement('button');saveBtn.type='button';saveBtn.className='fc-cp-primary';
  prefActions.append(cancelBtn,saveBtn);

  box.append(head,body,privacyLink,panel,actions,prefActions);
  document.body.appendChild(box);

  Object.assign(ui,{
   box,title,closeBtn,body,privacyLink,panel,
   essTitle,essDesc,essBadge,
   anaTitle,anaDesc,anaInput,anaLbl,
   trTitle,trDesc,trInput,trLbl,
   invTitle,invList,previewNote,
   actions,prefsBtn,rejectBtn,acceptBtn,
   prefActions,cancelBtn,saveBtn
  });

  acceptBtn.addEventListener('click',()=>{applyConsent({analytics:true,translation:true,source:'accept-all'});closePanel();});
  rejectBtn.addEventListener('click',()=>{applyConsent({analytics:false,translation:false,source:'reject-optional'});closePanel();});
  prefsBtn.addEventListener('click',()=>setPrefsVisibility(true));
  cancelBtn.addEventListener('click',()=>{if(state)closePanel();else setPrefsVisibility(false);});
  saveBtn.addEventListener('click',()=>{applyConsent({analytics:anaInput.checked,translation:trInput.checked,source:'preferences'});closePanel();});
  closeBtn.addEventListener('click',closePanel);
  box.addEventListener('keydown',e=>{if(e.key==='Escape'&&state)closePanel();});

  syncToggles();
  updateTexts();
  box.hidden=!!state;
 }

 function init(){
  ensureFooterButton();
  buildUI();
  updateTexts();

  // Delegate clicks for any [data-fc-cookie-settings] buttons (e.g., on privacy.html).
  document.addEventListener('click',e=>{
   const trigger=e.target&&e.target.closest?e.target.closest('[data-fc-cookie-settings],.fc-cookie-settings-btn'):null;
   if(trigger){
    e.preventDefault();
    openPanel(trigger.hasAttribute('data-fc-cookie-prefs'));
   }
  });

  // React to language changes natively in all 5 languages.
  window.addEventListener('siteLanguageChanged',updateTexts);
  document.addEventListener('change',e=>{
   if(e.target&&(e.target.id==='oc-lang-static'||e.target.id==='lang'))updateTexts();
  });
  try{
   const obs=new MutationObserver(updateTexts);
   obs.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }catch{}
 }

 window.fcOpenCookieSettings=function(expandPrefs){openPanel(!!expandPrefs);};
 window.fcPrivacyConsent=Object.freeze({
  getState:()=>state?Object.assign({},state,{preview:!IS_PROD}):{version:2,essential:true,analytics:false,translation:null,updatedAt:null,source:'unset',preview:!IS_PROD},
  isPreview:()=>!IS_PROD,
  open:()=>openPanel(false),
  openPreferences:()=>openPanel(true),
  set:opts=>applyConsent(opts||{})
 });

 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
