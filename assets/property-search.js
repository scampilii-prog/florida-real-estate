import {FIELDS,cleanCriteria,validateCriteria,matchArea,summaryRows,summaryText,emailUrl} from './property-search-core.js?v=20261201-search1';
const form=document.getElementById('fc-property-form');
if(form){
 const $=id=>document.getElementById(id),dialog=$('ps-review'),error=$('ps-error');
 let currentText='';
 function mode(){
  const renting=form.elements.purpose.value==='rent';
  for(const [name,text] of [['minPrice',renting?'Min monthly rent ($)':'Min price ($)'],['maxPrice',renting?'Max monthly rent ($)':'Max price ($)']]){
   const label=$('ps-'+name).closest('label');label.firstChild.textContent=text;
  }
  form.elements.financing.disabled=renting;form.elements.financing.closest('label').hidden=renting;
 }
 function read(){return cleanCriteria(Object.fromEntries(new FormData(form)));}
 function check(data){
  for(const field of ['location','minPrice','maxPrice','minSqft','maxSqft','yearBuilt'])form.elements[field].setCustomValidity('');
  const invalid=validateCriteria(data);error.hidden=!invalid;error.textContent=invalid?.message||'';
  if(invalid){form.elements[invalid.field].setCustomValidity(invalid.message);form.elements[invalid.field].reportValidity();return false;}
  return form.reportValidity();
 }
 function review(data){
  const match=matchArea(data.location),list=$('ps-summary');list.replaceChildren();
  for(const [name,value] of summaryRows(data)){const row=document.createElement('div'),term=document.createElement('dt'),description=document.createElement('dd');term.textContent=name;description.textContent=value;row.append(term,description);list.append(row);}
  const link=$('ps-onehome');link.hidden=match.kind!=='collection';
  if(match.kind==='collection'){
   link.href=match.area.url;link.textContent='Open '+match.area.name+' collection in OneHome';
   $('ps-area-note').textContent='Available area collection: '+match.area.name+'. Review your preferences below before continuing.';
  }else if(match.kind==='ambiguous')$('ps-area-note').textContent='This ZIP covers more than one search area. Choose '+match.areas.join(' or ')+' in the location field, or email Sabatino for a tailored search.';
  else $('ps-area-note').textContent='A verified public collection is not configured for this exact area. You can email Sabatino these preferences to request a tailored OneHome search.';
  $('ps-provider-note').textContent=(data.purpose==='rent'?'The shared collection is not a rental-only search. ':'')+'Your selected prices, property type and features are not automatically applied to a shared collection. Copy the summary and confirm filters/status inside OneHome, or request a tailored search. OneHome may ask you to connect or sign in to create a new search.';
  currentText=summaryText(data);$('ps-email').href=emailUrl(data);$('ps-email').textContent=match.kind==='collection'?'Request a tailored search by email':'Email Sabatino to request this search';
  $('ps-copy-fallback').hidden=true;$('ps-status').textContent='';
  if(!dialog.open)dialog.showModal();
 }
 form.addEventListener('submit',event=>{
  event.preventDefault();const data=read();if(!check(data))return;
  if(form.dataset.context==='home'){
   const url=new URL(form.action,location.href);url.search='';for(const key of FIELDS)if(data[key]!==undefined)url.searchParams.set(key,data[key]);url.searchParams.set('review','1');location.assign(url.href);return;
  }
  review(data);
 });
 form.addEventListener('input',()=>{for(const name of ['location','minPrice','maxPrice','minSqft','maxSqft','yearBuilt'])form.elements[name].setCustomValidity('');error.hidden=true;});
 form.elements.purpose.addEventListener('change',mode);
 form.addEventListener('reset',()=>{if(dialog.open)dialog.close();error.hidden=true;for(const name of ['location','minPrice','maxPrice','minSqft','maxSqft','yearBuilt'])form.elements[name].setCustomValidity('');requestAnimationFrame(mode);});
 for(const id of ['ps-close','ps-edit'])$(id).addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
 $('ps-copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(currentText);$('ps-status').textContent='Search summary copied. You can paste it into OneHome notes or a message to Sabatino.';}
  catch{const box=$('ps-copy-fallback');box.value=currentText;box.hidden=false;box.focus();box.select();$('ps-status').textContent='Select and copy the summary below.';}
 });
 const params=new URLSearchParams(location.search),initial=cleanCriteria(Object.fromEntries(params));
 for(const key of FIELDS){if(initial[key]===undefined||!form.elements[key])continue;const el=form.elements[key];if(el.tagName==='SELECT'&&!Array.from(el.options).some(o=>o.value===initial[key]))continue;el.value=initial[key];}
 mode();
 if(form.dataset.context==='search'&&params.get('review')==='1'&&initial.location&&!validateCriteria(initial))review(initial);
}
