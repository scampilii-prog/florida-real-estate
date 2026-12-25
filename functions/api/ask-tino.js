import {groundedReply,usefulFallback} from './ask-tino-grounded.js';
import {policyReply,validateModelReply,complementaryCommunityLinks} from './ask-tino-policy.js';
import {guidanceReply} from './ask-tino-guidance.js';
import {researchReply} from './ask-tino-research.js';
import {upstreamPrompt} from './ask-tino-instructions.js';
import siteIndex from './ask-tino-index.js';
import {CONTACT,language,updateCriteria,cleanCriteria,copy,knownReply,sensitiveInput,sensitiveReply} from '../../assets/ask-tino-core.js';
const UPSTREAM='https://ask-tino-ai.scampilii.workers.dev/';
function json(body,status=200,extra={}){return new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...extra}});}
function shouldUsePriorContext(message,history){
 if(!Array.isArray(history)||!history.length)return false;
 const s=message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
 // General topic summaries without personal markers never inherit prior state.
 const isRelocatingOrAdvisory=/\b(?:relocat\w*|mudarm\w*|mudar\w*|trasferirm\w*|trasferiment\w*|d[eé]m[eé]nag\w*|factores?\s+pr[aá]cticos?|practical\s+factors?|fattori\s+pratici|fatores\s+pr[aá]ticos?|el[eé]ments\s+pratiques?|before\s+choosing|antes\s+de\s+elegir|prima\s+di\s+scegliere|antes\s+de\s+escolher|avant\s+de\s+choisir|what\s+is|what\s+are|que\s+es|qu[eé]\s+son|cos['’]?e|o\s+que\s+[eé]|qu['’]?est[- ]ce)\b/.test(s);
 const hasCriteriaUpdate=/\b(?:cambia\w*|cambio|change|aggiorna\w*|actualiza\w*|atualiza\w*|mude|togli\w*|quita\w*|remove|drop|mantieni|keep|subir|aument\w*|bajar|lower|raise|reduce|indispens\w*|flexib\w*|negociab\w*|solamente\s+si|solo\s+si|only\s+if)\b/.test(s);
 const hasPersonal=(/\b(?:criteri\w*|requisit\w*|requirement\w*|preferenc\w*|preferenz\w*|tengo\s+hipoteca|i\s+have\s+a\s+mortgage|ho\s+un\s+mutuo|tenho\s+financiamento|vender\s+mi|sell\s+my|vendere\s+la\s+mia|vender\s+minha|vendre\s+ma)\b/.test(s)
  ||/\b(?:my|mis|miei|meus|mes|mi|mio|meu|mon|il\s+mio|o\s+meu)\s+(?:search|b[uú]squeda|ricerca|pesquisa|recherche|budget|presupuesto|or[cç]amento|plan|lista|list|options|opciones|opzioni|op[cç][oõ]es|casa|home|house|condo|property|propiedad|immobile|im[oó]vel|bien|situaci[oó]n|situation|situazione|situa[cç][aã]o|operaci[oó]n|operation|venta|sale|vendita|venda|vente|caso|case)\b/.test(s)
  ||hasCriteriaUpdate
  ||(/\b(?:budget|presupuesto|or[cç]amento)\b/.test(s)&&!isRelocatingOrAdvisory&&(/\$[\d.,]+|\b(?:hasta|up\s+to|max|m[aá]x|m[ií]n|around|sobre|nuevo|new|nuovo|novo|nouveau)\b/.test(s))));
 const asksGeneralSummary=/\b(?:summari[sz]e|summary|resume|resumen|resuma|riassumi|riepilogo|r[eé]sum[eé])\b/.test(s)&&/\b(?:condo|hoa|escrow|apr|pmi|closing|cierre|impuest\w*|tax\w*|impost\w*|ley\w*|law\w*|statut\w*|contrat\w*|contract\w*|segur\w*|insur\w*|flood|inund\w*|inond\w*|diferenc\w*|difference\w*|differenz\w*|compar\w*|cost\w*|gast\w*|spes\w*|1031|firpta|radon|lead|plomo|piombo|chumbo|plomb|homestead|wind mitigation|four.point|title|titulo|titolo|appraisal|tasacion|perizia|inspection|inspeccion|ispezione)\b/.test(s);
 if((asksGeneralSummary||isRelocatingOrAdvisory)&&!hasCriteriaUpdate&&!/\b(?:mi|mis|my|miei|meus|mes|mio|meu|mon)\s+(?:criteri\w*|requisit\w*|requirement\w*|preferenc\w*|preferenz\w*|search|b[uú]squeda|ricerca|pesquisa|recherche|situaci[oó]n|situation|situazione|situa[cç][aã]o|operaci[oó]n|operation|caso|case)\b/.test(s))return false;
 // Explicit personal/update/recall/draft/handoff cues keep prior context.
 if(hasPersonal)return true;
 if(/\b(?:tambien|also|anche|tambem|aussi|mismo|same|stesso|mesmo|meme|anterior|previous|invece|instead|borrador|draft|bozza|rascunho|brouillon|sabatino|virtual|llamada|call|ricordi|ricorda|recuerdas|recuerda|remember|lembra|rappelles?|por donde empiezo|where do i start|da dove comincio|como comeco|par ou commencer|resumen|resuma|riassumi|riepilogo|riepilogare|riepiloghi|summary|summari[sz]e)\b/.test(s))return true;
 // Active search or seller/occupancy statement updates (no question mark, short/direct).
 if(!/[?¿]/.test(s)&&/\b(?:busco|cerco|procuro|looking for|quiero vender|want to sell|voglio vendere|quero vender|prefiero|preferisco|prefer|prefiro|descarta\w*|exclude|escludi|exclua|ya no hay|ahora esta|now vacant|vendo\b|alquiler|lease|affitto|inquilino|tenant|piscina|pool|piscine|habitacion\w*|bedrooms?|camere|quartos|chambres|banos?|bathrooms?|bagni|banheiros?|estacionamiento\w*|parking|garaje|garage|ascensor\w*|elevator|mascota\w*|pets?|perro|dog)\b/.test(s)&&s.length<180)return true;
 // Short continuation conjunctions or pronoun references to the immediately preceding turn.
 if(s.length<=95&&/^(?:(?:y|e|et|and|also|pero|but|ma|mas|mais|si|no|yes|ok|entonces|then|allora|alors|entao|con|with|sin|without|sem|senza|sans)\b|¿\s*(?:y|si)\b)/.test(s))return true;
 if(s.length<180&&/\b(?:eso|esa|ese|esos|esas|esto|esta|este|estos|estas|ellas|ellos|that|this|those|these|them|it|lo anterior|what about|how about|what if|quelli|quelle|questi|queste|quale di quest[eioa]|quali di quest[eioa]|esses|essas|estes|estas|aqueles|aquelas|dessas|desses|destas|destes|daquelas|daqueles|deles|delas|ceux|celles|ces|laquelle|lesquelles|lequel|lesquels|parmi)\b/.test(s)&&!/\b(?:what is|what are|explain|define|compare|comparar|confronta|diferenc\w*|difference\w*|relocat\w*)\b/.test(s))return true;
 // Short bare criterion-only replies (e.g. "$500k", "Venice", "Charlotte County").
 if(s.length<=60&&!/[?¿]/.test(s)&&/(?:\$[\d.,]+|county|condado|charlotte|sarasota|venice|englewood|rotonda|port charlotte|punta gorda|wellen park|nokomis|boca grande|cape haze|placida|siesta key|longboat|north port|hoa|sin |con |sem |senza )/.test(s))return true;
 // Continuity when both previous and current turns belong to the same transaction thread (tenant/mortgage/permit).
 const priorText=history.filter(x=>x?.role==='user').map(x=>String(x.content||'').toLowerCase()).join(' ');
 const sameThread=(/englewood/.test(priorText)&&/permit|permis|piscina|pool|zon/.test(priorText)&&/(?:charlotte|sarasota|permit|permis)/.test(s))||
  (/(?:vender|sell|vendere|hipoteca|mortgage|mutuo|inquilino|tenant|alquiler|lease)/.test(priorText)&&/(?:hipoteca|mortgage|mutuo|alquiler|lease|inquilino|tenant|deuda|shortfall|no alcanza|meses|months|salir|siguiente|next|gastos|pasos|steps|deposito|escrow|entrega|vacant)/.test(s)&&!/\b(?:diferenc\w*|difference\w*|differenz\w*|compare|comparar|confronta|what is|que es|cos.e|o que e|qu.est.ce|relocat\w*|mudan\w*)\b/.test(s));
 if(sameThread)return true;
 // Everything else (e.g., new open-ended advisory questions, relocating inquiries, comparisons, definitions) starts clean.
 return false;
}
export async function onRequest({request}){
 if(request.method!=='POST')return json({error:'Use POST.'},405,{Allow:'POST'});
 const origin=request.headers.get('Origin');if(origin&&origin!==new URL(request.url).origin)return json({error:'Use the website chat.'},403);
 if(!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json'))return json({error:'Send JSON.'},415);
 let body;try{const text=await request.text();if(text.length>16000)return json({error:'Request too large.'},413);body=JSON.parse(text);}catch{return json({error:'Invalid JSON.'},400);}
 const message=typeof body?.message==='string'?body.message.trim():'';
 if(!message||message.length>2000)return json({error:'Enter 1–2,000 characters.'},400);
 const lang=['en','es','it','pt','fr'].includes(body.language)?body.language:language(message,'en');
 const history=Array.isArray(body.history)?body.history:[];
 if(sensitiveInput(message)||history.some(item=>item?.role==='user'&&sensitiveInput(item.content)))return json({reply:sensitiveReply(lang),criteria:{},language:lang});
 let previous={};
 // Visitor history supplies criteria only; assistant text is never a fact.
 for(const item of history.slice(-8))if(item?.role==='user'&&typeof item.content==='string')previous=updateCriteria(previous,item.content.slice(0,600));
 const supplied=body.criteria&&typeof body.criteria==='object'&&!Array.isArray(body.criteria);
 const criteria=updateCriteria(supplied?cleanCriteria(body.criteria):previous,message);
 // Prioritize the current question: only forward prior history/criteria when the turn is genuinely pertinent.
 const keepContext=shouldUsePriorContext(message,history);
 const effectiveHistory=keepContext?history:[];
 const effectiveCriteria=keepContext||(!history.length&&supplied&&!/\b(?:relocat\w*|mudand\w*|trasfer\w*|demenag\w*|what is|what are|explain|define|compare|comparar|confronta|diferenc\w*|difference\w*|differenz\w*)\b/i.test(message))?criteria:updateCriteria({},message);
 const respond=reply=>json({reply,criteria,language:lang});
 const policy=policyReply(message,effectiveCriteria,lang);if(policy)return respond(policy);
 const researchMessage=/^(?:charlotte|sarasota)(?:\s+county)?[.!]?$/i.test(message.trim()) && history.some(x=>x?.role==='user'&&/englewood/i.test(x.content||'')&&/permit|permis|piscina|pool|zon/i.test(x.content||'')) ? 'Englewood permisos '+message : message;
 const guidance=guidanceReply(message,lang,effectiveCriteria);if(guidance)return respond(guidance);
 const known=knownReply(message,effectiveCriteria,lang);if(known)return respond(known);
 const grounded=await groundedReply(message,lang);if(grounded)return respond(grounded);
 const researched=await researchReply(researchMessage,lang,siteIndex);if(researched)return respond(researched);
 const prompt=upstreamPrompt(message,effectiveCriteria,lang,effectiveHistory);if(!prompt)return respond(copy(lang).long);
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),24000);
 try{
  const hostname=new URL(request.url).hostname;
  const workerURL=
   hostname.endsWith('.florida-real-estate.pages.dev')||
   hostname==='florida-real-estate.pages.dev'
    ?'https://f90c7451-ask-tino-ai.scampilii.workers.dev/'
    :UPSTREAM;
  const response=await fetch(workerURL,{method:'POST',headers:{'Content-Type':'application/json','Origin':'https://floridacostiera.com'},body:JSON.stringify({message:prompt,language:lang}),signal:controller.signal});
  if(!response.ok)throw Error('Upstream unavailable');
  let data=await response.json(),reply=data?.reply??data;
  if(data?.version!=='V6'||data?.language!==lang)throw Error('Unexpected upstream version or language');
  for(let depth=0;depth<4;depth++){
   if(typeof reply==='string'&&reply.trim().startsWith('{')){try{reply=JSON.parse(reply);}catch{break;}}
   if(reply&&typeof reply==='object')reply=reply.reply??reply.choices?.[0]?.message?.content??'';else break;
  }
  if(typeof reply!=='string'||!reply.trim())throw Error('Empty reply');
  const checked=validateModelReply(reply.trim().replace(/\\n/g,'\n').replace(/\*\*/g,''),lang);
  if(/no sé|no se (?:la respuesta|como responder)|no tengo (?:esa|informacion|información)|cannot answer|do not know|don't know/i.test(checked))return respond(usefulFallback(lang));
  const priorText=effectiveHistory.filter(x=>x?.role==='user').map(x=>String(x.content||'')).join(' ');
  const enriched=checked.includes('No puedo verificar')||checked.includes('cannot verify')||checked.includes('Non posso verificar')||checked.includes('Não posso verificar')||checked.includes('ne peux pas vérifier')?checked:checked+complementaryCommunityLinks(message,priorText,checked,lang);
  return json({
   reply:enriched,
   criteria,
   language:lang,
   version:data.version,
   source:'worker',
   revision:data.revision,
   result:data.result
  });
 }catch{return respond(copy(lang).error+usefulFallback(lang));}
 finally{clearTimeout(timer);}
}

