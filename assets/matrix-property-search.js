/* Toggle only our own entry/panel; Matrix filters remain native. */
(()=>{
const entry=document.querySelector('.fc-idx-launch');
const panel=document.getElementById('property-search');
const disclosure=panel?.querySelector('.fc-idx-disclosure');
if(!entry||!panel||!disclosure)return;
const mapPage=new URLSearchParams(location.search).get('view')==='map';
if(mapPage){
 document.body.classList.add('fc-idx-map-page');
 document.title='Property Search & Map | Florida Costiera';
 panel.hidden=false;
 disclosure.open=true;
 panel.querySelector('.fc-idx-page-toolbar').hidden=false;
 panel.querySelector('a[href="#community-search"]').href='search-properties.html#community-search';
 panel.querySelector('.fc-idx-back').addEventListener('click',event=>{
  if(document.referrer){
   const previous=new URL(document.referrer);
   if(previous.origin===location.origin&&previous.pathname===location.pathname&&!previous.search){event.preventDefault();history.back();}
  }
 });
 return;
}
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
