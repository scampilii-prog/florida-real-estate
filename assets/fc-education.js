(function(){
'use strict';
const guide=document.querySelector('main[data-guide]');
if(!guide)return;
guide.classList.add('ed-enhanced');
const stages=[...guide.querySelectorAll('[data-stage]')],panels=[...guide.querySelectorAll('.ed-panel')];
const tablist=guide.querySelector('.ed-stages');
tablist.setAttribute('role','tablist');
stages.forEach((b,i)=>{b.setAttribute('role','tab');panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('aria-labelledby',b.id);});
function select(index,focus=false){
 stages.forEach((b,i)=>{const active=i===index;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;panels[i].hidden=!active;});
 if(focus)stages[index].focus();
}
stages.forEach((b,i)=>{
 b.addEventListener('click',()=>select(i));
 b.addEventListener('keydown',e=>{
 let n=null;
 if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%stages.length;
 if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+stages.length-1)%stages.length;
 if(e.key==='Home')n=0;if(e.key==='End')n=stages.length-1;
 if(n!==null){e.preventDefault();select(n,true);}
 });
});
let initial=panels.findIndex(p=>('#'+p.id)===location.hash);
const legacy=location.hash.match(/^#topic-(\d+)$/);
if(legacy){const map=guide.dataset.guide==='seller'?[0,0,1,1,1,1,2,2,3]:[0,0,1,2,2,0,3,3,3];initial=map[Number(legacy[1])-1]??0;}
select(initial<0?0:initial);
const tasks=[...guide.querySelectorAll('[data-task]')],key='fc-guide-checks-v4-'+guide.dataset.guide;
let persist=true;
try{const saved=JSON.parse(localStorage.getItem(key)||'[]'); if(Array.isArray(saved))tasks.forEach(t=>t.checked=saved.includes(t.dataset.task));}
catch(e){persist=false;}
const dialog=guide.querySelector('.ed-check-dialog'),openButton=guide.querySelector('[data-open-checklist]'),inlineStatus=guide.querySelector('[data-inline-status]'),inlineCount=guide.querySelector('[data-inline-count]'),count=guide.querySelector('[data-count]'),note=guide.querySelector('[data-save-note]');
if(typeof dialog.showModal==='function'){openButton.hidden=false;inlineStatus.hidden=false;openButton.addEventListener('click',()=>dialog.showModal());dialog.addEventListener('close',()=>openButton.focus());}
function update(save){
 const selected=tasks.filter(t=>t.checked).map(t=>t.dataset.task);
 count.textContent=selected.length;inlineCount.textContent=selected.length;
 if(save&&persist){try{localStorage.setItem(key,JSON.stringify(selected));}catch(e){persist=false;}}
 if(!persist)note.textContent='Progress is available for this visit only. Download the PDF for your own copy.';
}
tasks.forEach(t=>t.addEventListener('change',()=>update(true)));
guide.querySelector('[data-reset]').addEventListener('click',()=>{if(tasks.some(t=>t.checked)&&window.confirm('Clear all checkmarks for this guide?')){tasks.forEach(t=>t.checked=false);update(true);}});
update(false);
})();
