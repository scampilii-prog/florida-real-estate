/* Dedicated search view. The entry uses a normal same-tab link. */
(()=>{
if(new URLSearchParams(location.search).get('view')!=='map')return;
const panel=document.getElementById('property-search');
const disclosure=panel?.querySelector('.fc-idx-disclosure');
if(!panel||!disclosure)return;
document.body.classList.add('fc-idx-map-page');
const inquiry=document.getElementById('coast-inquiry');
if(inquiry){inquiry.hidden=true;inquiry.style.setProperty('display','none','important');}
panel.hidden=false;
disclosure.open=true;
panel.querySelector('.fc-idx-page-toolbar').hidden=false;
panel.querySelector('a[href="#community-search"]').href='search-properties.html#community-search';
})();
