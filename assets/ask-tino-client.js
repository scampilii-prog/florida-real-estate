import {CONTACT,cleanCriteria,updateCriteria,language,copy,sensitiveInput,sensitiveReply} from './ask-tino-core.js?v=20261107-round6';

function localPreviewReply(message,lang){const s=message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(/inspeccion|inspection|ispezione|inspecao|vistoria/.test(s)&&/tasacion|appraisal|perizia|avaliacao|evaluation|estimation/.test(s)&&/diferenc|difference|differenz|distinc|compar/.test(s)&&!/cuanto vale|how much|quanto vale|combien vaut|mi casa|my house|ma maison|mia casa|minha casa/.test(s))return ({
 en:'A home inspection assesses the physical condition of a property and identifies potential defects. An appraisal estimates market value, often for a mortgage lender. An appraisal does not replace an inspection.',
 es:'Una inspección evalúa el estado físico de la vivienda y detecta posibles defectos. Una tasación estima su valor de mercado, normalmente para el prestamista hipotecario. La tasación no sustituye a la inspección.',
 it:'Un’ispezione valuta le condizioni fisiche dell’immobile e individua eventuali difetti. Una perizia stima il valore di mercato, spesso per il finanziatore. La perizia non sostituisce l’ispezione.',
 pt:'Uma inspeção avalia as condições físicas do imóvel e identifica possíveis defeitos. Uma avaliação estima o valor de mercado, geralmente para o credor hipotecário. A avaliação não substitui a inspeção.',
 fr:'Une inspection évalue l’état physique du logement et relève les défauts éventuels. Une estimation immobilière évalue sa valeur marchande, souvent pour le prêteur. Elle ne remplace pas une inspection.'
 })[lang];

return null;}


// Exactly one sender; page-local structured state, not a shrinking list of facts.
const state={criteria:{},history:[],lang:'en',busy:false};
let transcript=[];
const privacyCopy={
 en:['Messages are processed by this website and may be sent to an external AI service. Do not share identity documents, passwords or bank details. ','Privacy Policy'],
 es:['El sitio procesa tus mensajes y puede enviarlos a un servicio externo de IA. No compartas documentos de identidad, contraseñas ni datos bancarios. ','Política de privacidad'],
 it:['Il sito elabora i messaggi e può inviarli a un servizio AI esterno. Non condividere documenti di identità, password o dati bancari. ','Privacy'],
 pt:['O site processa suas mensagens e pode enviá-las a um serviço externo de IA. Não compartilhe documentos de identidade, senhas ou dados bancários. ','Política de privacidade'],
 fr:['Ce site traite vos messages et peut les transmettre à un service d’IA externe. Ne partagez pas de pièces d’identité, mots de passe ni coordonnées bancaires. ','Politique de confidentialité']
};
function privacyNotice(lang='en'){
 const form=document.querySelector?.('form.tino-input');if(!form)return;
 let notice=form.parentNode.querySelector('.tino-data-notice');
 if(!notice){notice=document.createElement('p');notice.className='tino-data-notice notranslate';notice.setAttribute('translate','no');notice.style.cssText='margin:8px 12px;font-size:12px;line-height:1.5;color:#435b6c';form.before(notice);}
 const text=privacyCopy[lang]||privacyCopy.en,link=document.createElement('a');link.href='/privacy#ask-tino-privacy';link.textContent=text[1];link.style.cssText='color:#153e59;text-decoration:underline';
 const compact=typeof transcript!=='undefined' && transcript.some(m=>m.role==='user');
 notice.style.cssText=compact?'margin:2px 12px;font-size:11px;line-height:1.3;text-align:center;color:#435b6c':'margin:8px 12px;font-size:12px;line-height:1.5;color:#435b6c';
 notice.replaceChildren(document.createTextNode(compact?'':text[0]),link);
 const chooser=document.querySelector?.('#tinoPanel .tino-help-chooser');if(chooser){chooser.style.setProperty('display',compact?'none':'','important');if(compact)chooser.removeAttribute('open');}
}
function selectedLanguage(){
 const supported=['en','es','it','pt','fr'];
 let stored;try{stored=localStorage.getItem('sc_site_language')||localStorage.getItem('siteLanguage');}catch{}
 const candidates=[document.querySelector('#oc-lang-static,#lang')?.value,stored,document.documentElement.lang?.slice(0,2)];
 return candidates.find(x=>supported.includes(x))||'en';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>privacyNotice(selectedLanguage()),{once:true});else privacyNotice(selectedLanguage());
document.addEventListener('change',()=>privacyNotice(selectedLanguage()));
window.addEventListener('siteLanguageChanged',()=>privacyNotice(selectedLanguage()));
const labels={en:['Explore buying options','Contact Sabatino','Selling information','Visit Florida Costiera','Call','Send email','Open contact form'],es:['Ver opciones de compra','Contactar a Sabatino','Información para vender','Visitar Florida Costiera','Llamar','Enviar correo','Abrir formulario'],it:['Esplora le opzioni di acquisto','Contatta Sabatino','Informazioni per vendere','Visita Florida Costiera','Chiama','Invia email','Apri modulo'],pt:['Ver opções de compra','Contatar Sabatino','Informações para vender','Visitar Florida Costiera','Ligar','Enviar email','Abrir formulário'],fr:['Explorer les options d’achat','Contacter Sabatino','Informations pour vendre','Visiter Florida Costiera','Appeler','Envoyer un courriel','Ouvrir le formulaire']};
function renderReply(bubble,text,lang){
 text=text.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'$2');
 bubble.classList.add('notranslate');bubble.setAttribute('translate','no');bubble.replaceChildren();bubble.style.whiteSpace='pre-wrap';
 const pattern=/https?:\/\/[^\s<>]+|\b(?:www\.)?floridacostiera\.com(?:\/[^\s<>]*)?|sabatino@floridacostiera\.com|\(941\)\s*270[-– ]4877/g;
 let offset=0;const names=labels[lang]||labels.en;
 for(const match of text.matchAll(pattern)){
  const value=match[0].replace(/[.,;!?]+$/,'');
  bubble.append(document.createTextNode(text.slice(offset,match.index)));
  const link=document.createElement('a');link.textContent=value;
  if(value===CONTACT.email)link.href='mailto:'+CONTACT.email;
  else if(value.startsWith('(941)'))link.href=CONTACT.tel;
  else {
   const url=new URL(value.startsWith('http')?value:'https://'+value);
   if(url.hostname.replace(/^www\./,'')==='floridacostiera.com'){
    url.pathname=url.pathname.replace(/\.html$/,'');
    const key=url.pathname.replace(/^\//,'').replace(/\/$/,'');
    if(['buy','contact','sell',''].includes(key))link.textContent=names[{buy:0,contact:1,sell:2,'':3}[key]];
   }
   link.href=url.href;
  }
  link.style.cssText='color:#153e59;text-decoration:underline;overflow-wrap:anywhere';
  bubble.append(link,document.createTextNode(match[0].slice(value.length)));offset=match.index+match[0].length;
 }
 bubble.append(document.createTextNode(text.slice(offset)));
 if(text.includes(CONTACT.email)){
  const actions=document.createElement('div');actions.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-top:12px';
  [CONTACT.tel,'mailto:'+CONTACT.email,CONTACT.form].forEach((href,i)=>{const a=document.createElement('a');a.href=href;a.textContent=names[i+4];a.style.cssText='display:inline-flex;align-items:center;min-height:44px;padding:8px 12px;border:1px solid #c6a164;border-radius:10px;color:#102f43;background:white;text-decoration:none;font-weight:700;font-size:14px';actions.append(a);});bubble.append(actions);
 }
}
const transcriptKey='fc-ask-tino-session-v1';

function persistTranscript(){try{sessionStorage.setItem(transcriptKey,JSON.stringify({messages:transcript,criteria:state.criteria,history:state.history}));}catch{}}
function rememberMessage(role,content,lang){if(sensitiveInput(content))return;transcript.push({role,content,lang});persistTranscript();privacyNotice(lang);}
function restoreTranscript(){
 const messages=document.getElementById('tinoMessages');if(!messages||messages.fcRestored)return;
 messages.fcRestored='1';
 try{const saved=JSON.parse(sessionStorage.getItem(transcriptKey)||'null');if(saved&&Array.isArray(saved.messages)){transcript=saved.messages.filter(m=>m&&['user','assistant'].includes(m.role)&&typeof m.content==='string'&&!sensitiveInput(m.content));state.criteria=cleanCriteria(saved.criteria||{});state.history=Array.isArray(saved.history)?saved.history.filter(m=>m&&['user','assistant'].includes(m.role)&&typeof m.content==='string'&&!sensitiveInput(m.content)).slice(-8):[];}}catch{}
 for(const m of transcript){const b=document.createElement('div');b.className='tino-bubble notranslate';b.setAttribute('translate','no');if(m.role==='user'){b.textContent=m.content;b.style.background='#e8f3f0';}else renderReply(b,m.content,m.lang);messages.append(b);}
 if(transcript.length)messages.scrollTop=messages.scrollHeight;privacyNotice(selectedLanguage());
 const panel=document.getElementById('tinoPanel');if(!panel)return;
 const reset=document.createElement('button');reset.type='button';reset.className='notranslate';reset.setAttribute('translate','no');reset.style.cssText='align-self:center;background:none;border:0;text-decoration:underline;font-size:12px;cursor:pointer;color:inherit';
 const update=()=>{reset.textContent=({en:'New conversation',es:'Nueva conversación',it:'Nuova conversazione',pt:'Nova conversa',fr:'Nouvelle conversation'})[selectedLanguage()];};update();document.addEventListener('change',update);window.addEventListener('siteLanguageChanged',update);
 reset.addEventListener('click',()=>{if(state.busy)return;transcript=[];state.history=[];state.criteria={};try{sessionStorage.removeItem(transcriptKey);}catch{}while(messages.children.length>1)messages.lastElementChild.remove();privacyNotice(selectedLanguage());});messages.after(reset);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',restoreTranscript,{once:true});else restoreTranscript();
async function submit(event){
 event.preventDefault();
 const input=document.getElementById('tinoText'),messages=document.getElementById('tinoMessages');
 if(!input||!messages||state.busy)return;
 const message=input.value.trim();if(!message)return;
 if(sensitiveInput(message)){
  state.lang=selectedLanguage();privacyNotice(state.lang);
  const warning=document.createElement('div');warning.className='tino-bubble';warning.textContent=sensitiveReply(state.lang);messages.append(warning);warning.scrollIntoView({behavior:'smooth',block:'end'});return;
 }
 state.busy=true;state.lang=selectedLanguage();privacyNotice(state.lang);state.criteria=updateCriteria(state.criteria,message);
 const history=state.history.slice(-8);state.history.push({role:'user',content:message.slice(0,600)});state.history=state.history.slice(-8);
 const user=document.createElement('div');user.className='tino-bubble notranslate';user.setAttribute('translate','no');user.textContent=message;user.style.background='#e8f3f0';messages.append(user);input.value='';rememberMessage('user',message,state.lang);
 const reply=document.createElement('div');reply.className='tino-bubble';reply.textContent=({es:'Estoy preparando tu respuesta y, si hace falta, consultando fuentes oficiales…',en:'Preparing your answer and consulting official sources if needed…',it:'Sto preparando la risposta e, se necessario, consultando fonti ufficiali…',pt:'Estou preparando a resposta e, se necessário, consultando fontes oficiais…',fr:'Je prépare votre réponse et, si nécessaire, je consulte des sources officielles…'}[state.lang]||'…');messages.append(reply);reply.scrollIntoView({behavior:'smooth',block:'end'});
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),28000);
 try{
  if(location.protocol==='file:'){const local=localPreviewReply(message,state.lang);const notice=({en:'Local preview — AI connection is not available here.',es:'Vista previa local: la conexión con la IA no está disponible aquí.',it:'Anteprima locale: connessione AI non disponibile.',pt:'Prévia local: conexão com IA indisponível.',fr:'Aperçu local : connexion IA indisponible.'})[state.lang];renderReply(reply,local?local+'\n\n'+notice:notice,state.lang);return;}
  const response=await fetch('/api/ask-tino',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({message,criteria:state.criteria,history,language:state.lang})});
  const result=await response.json();if(!response.ok||typeof result.reply!=='string')throw Error('Request failed');
  state.criteria=cleanCriteria(result.criteria||state.criteria);state.history.push({role:'assistant',content:result.reply.slice(0,1800)});state.history=state.history.slice(-8);renderReply(reply,result.reply,state.lang);rememberMessage('assistant',result.reply,state.lang);
 }catch{renderReply(reply,copy(state.lang).error+CONTACT.form,state.lang);}
 finally{clearTimeout(timer);state.busy=false;reply.scrollIntoView({behavior:'smooth',block:'end'});}
}
// Capture prevents legacy inline handlers from issuing a second request.
document.addEventListener('submit',event=>{if(event.target.matches('form.tino-input')){event.stopImmediatePropagation();submit(event);}},true);
window.sendTino=submit;
window.fcAskTino={submit};
// Existing page buttons share this controller, including pages without inline UI code.
window.toggleTino=function(){
 const panel=document.getElementById('tinoPanel');if(!panel)return;
 const open=panel.classList.toggle('open'),launcher=document.querySelector('.tino-launcher');
 for(const [key,value] of Object.entries({display:open?'flex':'none',visibility:open?'visible':'hidden',opacity:open?'1':'0','pointer-events':open?'auto':'none'}))panel.style.setProperty(key,value,'important');panel.setAttribute('aria-hidden',String(!open));
 launcher?.setAttribute('aria-expanded',String(open));
 if(open){restoreTranscript();document.getElementById('tinoText')?.focus();}else launcher?.focus();
};


// A shareable entry point opens the assistant without submitting a message.
if(window.location?.search && new URLSearchParams(window.location.search).get('ask')==='tino'){
 const panel=document.getElementById('tinoPanel');
 if(panel&&!panel.classList.contains('open'))window.toggleTino();
}
