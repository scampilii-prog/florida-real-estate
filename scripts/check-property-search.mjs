import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {COLLECTIONS,FIELDS,cleanCriteria,validateCriteria,matchArea,summaryRows,summaryText,emailUrl} from '../assets/property-search-core.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
for(const a of COLLECTIONS.areas){
 for(const term of [a.name,...a.aliases,...a.zips])assert.equal(matchArea(term).area?.key,a.key);
 const url=new URL(a.url);assert.equal(url.protocol,'https:');assert.equal(url.hostname,'portal.onehome.com');
 if(url.searchParams.has('token')){const t=JSON.parse(Buffer.from(url.searchParams.get('token'),'base64').toString());assert(!t.contactid&&!t.email,'Never publish personal contact access');}
}
assert.equal(matchArea('Rotonda West, FL').area.key,'rotonda');
assert.equal(matchArea('34293').kind,'ambiguous');assert.equal(matchArea('33981').kind,'tailored');
assert.equal(matchArea('https://evil.example/').kind,'tailored');assert.equal(COLLECTIONS.directFilterTransfer,false);
const request=cleanCriteria({location:'Rotonda West',purpose:'buy',type:'house',minPrice:'200000',maxPrice:'600000',beds:'3',baths:'2',minSqft:'1500',garage:'2',pool:'private',waterfront:'boat',timing:'3months',token:'must not persist',email:'private@example.com'});
assert(!('token' in request)&&!('email' in request));assert.equal(validateCriteria(request),null);
assert.equal(validateCriteria({...request,minPrice:'700000'}).field,'maxPrice');
assert.equal(validateCriteria({...request,minSqft:'2000',maxSqft:'1800'}).field,'maxSqft');
assert.equal(validateCriteria({...request,yearBuilt:'1000'}).field,'yearBuilt');assert.equal(validateCriteria({}).field,'location');
assert(!('financing' in cleanCriteria({purpose:'rent',financing:'cash'})));
assert(summaryRows(request).some(([label,value])=>label==='Bedrooms'&&value==='3+'));
const draft=new URL(emailUrl(request));assert.equal(draft.protocol,'mailto:');assert.equal(draft.pathname,'sabatino@floridacostiera.com');assert(draft.searchParams.get('body').includes('$600,000'));assert(summaryText(request).includes('not filters already applied'));
for(const file of ['index.html','search-properties.html']){
 const h=read(file);assert.equal((h.match(/id="fc-property-form"/g)||[]).length,1);assert(h.includes('target="_self" data-fc-same-tab'));assert(h.includes('Shared collections do not automatically apply these filters'));
 for(const name of FIELDS)assert(h.includes('name="'+name+'"'),'Missing '+name+' in '+file);
 assert(h.includes('property-search.js?v=20261201-search1'));
}
assert(!read('assets/property-search.js').includes('window.open'));
console.log('Property search draft: nine public collections, aliases, ZIP ambiguity, validation, safe preferences, same-tab controls and truthful provider limits passed.');
