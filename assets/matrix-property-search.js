/* Toggle only our own entry/panel; Matrix filters remain native. */
(()=>{
const entry=document.querySelector('.fc-idx-launch');
const panel=document.getElementById('property-search');
const disclosure=panel?.querySelector('.fc-idx-disclosure');
if(!entry||!panel||!disclosure)return;
entry.addEventListener('click',event=>{
 event.preventDefault();
 panel.hidden=false;
 disclosure.open=true;
 entry.setAttribute('aria-expanded','true');
 requestAnimationFrame(()=>{
  panel.scrollIntoView({behavior:'auto',block:'start'});
  disclosure.querySelector('summary').focus({preventScroll:true});
 });
});
disclosure.addEventListener('toggle',()=>{
 if(!disclosure.open&&!panel.hidden){
  panel.hidden=true;
  entry.setAttribute('aria-expanded','false');
  entry.focus({preventScroll:true});
  entry.scrollIntoView({behavior:'auto',block:'center'});
 }
});
})();
