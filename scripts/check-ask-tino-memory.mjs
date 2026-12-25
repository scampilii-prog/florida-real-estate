import assert from 'node:assert/strict';
import {onRequest} from '../functions/api/ask-tino.js';
import {readFileSync} from 'node:fs';
const core=readFileSync(new URL('../assets/ask-tino-core.js',import.meta.url),'utf8').replace(/export /g,'');
const browser=readFileSync(new URL('../assets/ask-tino-browser.js',import.meta.url),'utf8');
assert.ok(browser.includes(core),'Browser core must match server core');
let criteria={},history=[];
for(const [language,message] of [['en','I am looking for a waterfront home with a pool under $500,000 in Port Charlotte, Punta Gorda Isles and Englewood.'],['es','Mi presupuesto ahora es $650,000.'],['it','Ti ricordi quali erano le mie esigenze iniziali e qual è il mio budget attuale?'],['it','Puoi riepilogare tutte le caratteristiche della casa che sto cercando e le tre località che abbiamo discusso?'],['pt','Você se lembra de todas as características da casa que estou procurando, das três localidades e do meu orçamento atual?']]){
 const r=await onRequest({request:new Request('https://example.com/api/ask-tino',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({language,message,criteria,history})})});const d=await r.json();criteria=d.criteria;history.push({role:'user',content:message});
 if(language==='pt'){for(const value of ['Port Charlotte','Punta Gorda Isles','Englewood','$650,000','Piscina'])assert.ok(d.reply.includes(value),d.reply+' missing '+value);}
 if(language==='it'){for(const value of ['Port Charlotte','Punta Gorda Isles','Englewood','$650,000','Piscina','Accesso all’acqua'])assert.ok(d.reply.includes(value),d.reply+' missing '+value);}
}
console.log('PASS: synchronized browser core and multilingual criteria recall');
