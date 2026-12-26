// Florida Costiera — source-level regression checks. Run: node scripts/check-website14.mjs
// These checks do not replace browser/Cloudflare/mobile visual testing.
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
const read=(p)=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const home=read('index.html'), sitemap=read('site-map.html'), closing=read('closing-costs.html');
const buy=read('buy.html'), sell=read('sell.html');
const header=(s)=>s.match(/<header\b[\s\S]*?<\/header>/i)?.[0];
assert(header(home),'Home header must exist');
for(const [name,page] of [['Site Map',sitemap],['Closing Costs',closing]]){
 const h=header(page);
 assert(h?.includes('class="fc-site-header notranslate"'),name+' must use Home header skeleton');
 assert(h.includes('class="fc-header-inner"') && h.includes('class="fc-header-actions"'),name+' missing shared layout');
 assert(h.includes('id="oc-lang-static"'),name+' missing language selector');
 assert(page.includes('assets/fc-canonical-header.css'),name+' missing canonical stylesheet');
 assert(page.includes('assets/fc-canonical-header-menu.js'),name+' missing menu behavior');
 assert(page.includes('assets/language-dropdown.js'),name+' missing shared branding and languages');
 assert(!/<header\b[^>]*class="(?:sc-sitemap-header|sc-cc-header)"/.test(page),name+' has legacy HTML header');
}
assert.equal(header(sitemap),header(closing),'Site Map and Closing Costs header markup diverged');
for(const [name,page] of [['Buy',buy],['Sell',sell]]){
 assert(page.includes('class="fc-header-spacer"'),name+' initial header clearance missing');
 assert(page.includes('fc-canonical-header.css?v=20261219-coast-language2'),name+' stable header stylesheet missing');
 assert.equal((page.match(/<main\b/g)||[]).length,1,name+' main count');
 assert.equal((page.match(/<footer\b/g)||[]).length,1,name+' footer count');
}
assert(buy.includes('id="fc-buy-viewport-repair-20261013"'),'Buy full-width repair missing');
const calculators=read('calculators.html'), investment=read('investment-center.html');
const contact=read('contact.html');
for(const [name,page,anchor] of [['Buyer Closing Costs',calculators,'buyer-costs'],['Investment Calculator',investment,'investment-calculator']]){
 assert(page.includes('id="'+anchor+'"'),name+' destination anchor missing');
}
for(const [name,page] of [['Home',home],['Buy',buy],['Sell',sell],['Contact',contact],['Calculators',calculators],['Investment Center',investment]]){
 assert(page.includes('function toggleTino()'),name+' missing Ask Tino open handler');
 assert(!page.includes('async function sendTino(event)'),name+' retains a duplicate Ask Tino sender');
 assert(page.includes('id="tinoPanel"'),name+' missing Ask Tino panel');
}

// Every key page must retain four named languages and translation wiring.
for(const [name,page] of [['Home',home],['Buy',buy],['Sell',sell],['Contact',contact],['Calculators',calculators],['Site Map',sitemap],['Closing Costs',closing]]){
 for(const [code,label] of [['en','English'],['es','Español'],['it','Italiano'],['pt','Português']]){
  assert(new RegExp('<option\\b[^>]*value="'+code+'"[^>]*>'+label+'</option>').test(page),name+' missing language '+label);
 }
 assert(page.includes('googleTranslateElementInit') && page.includes('translate.google.com/translate_a/element.js'),name+' missing translation wiring');
 assert(page.includes('name="viewport"'),name+' missing responsive viewport');
}
for(const name of ['index.html','buy.html','sell.html','contact.html','calculators.html','investment-center.html']){
 const html=read(name);
 assert(html.includes('assets/language-dropdown.js'),name+' must load the shared assistant installer');
 assert(!html.includes('https://ask-tino-ai.scampilii.workers.dev/'),name+' still calls the incompatible cross-origin endpoint');
}
assert(closing.includes('id="tinoPanel"')&&closing.includes('assets/language-dropdown.js'),'Closing Costs Ask Tino missing');
assert(read('assets/ask-tino-client.js').includes("fetch('/api/ask-tino'"),'Dedicated client must use same-origin endpoint');
assert(read('assets/language-dropdown.js').includes('ask-tino-client.js'),'Shared installer must load dedicated chat client');
// Inquiry forms must be wired to a submit handler and use the official inbox.
for(const [name,page] of [['Contact',contact],['Calculators',calculators],['Seller Closing Costs',read('seller-closing-costs.html')]]){
 assert(page.includes('id="lead-form"'),name+' missing coastal inquiry form');
 assert(page.includes('assets/inquiry-form.js'),name+' missing coastal inquiry handler');
 assert(read('assets/inquiry-form.js').includes('mailto:sabatino@floridacostiera.com?subject='),name+' must use official inquiry address');
}
for(const id of ['mortgage','buyer-costs','seller-net','affordability','loans','dates']){
 assert(calculators.includes('id="'+id+'"'),'Missing calculator section '+id);
}

// Verify relative HTML destinations and same-document hash links without changing the site.
// Run on all production pages, excluding the offline worksheet and historical demo.
import {readdirSync} from 'node:fs';
const productionPages=readdirSync(new URL('../',import.meta.url))
 .filter(n=>n.endsWith('.html')&&!['Florida-Closing-Timeline-OFFLINE.html','calculators_seis_funcionales_footer_aprobado.html','ask-tino-preview.html','ask-tino.html','seller-home-preparation.html'].includes(n));
// The featured property is intentionally noindex and outside the public sitemap.
const propertyPage='private-preview/12198-kneeland-terrace.html';
const property=read(propertyPage);
assert(property.includes('12198 Kneeland Terrace'),'Featured listing missing');
assert.equal(header(property),header(home),'Featured listing header must match Home');
assert(property.includes('class="sc-unified-footer"'),'Featured listing footer must use shared shell');
assert(/noindex\s*,\s*nofollow/i.test(property),'Featured listing indexing policy unexpectedly changed');
const validPages=new Set([...productionPages,propertyPage]);
let linkCount=0;
for(const pageName of productionPages){
 const page=read(pageName);
 const ids=new Set([...page.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(m=>m[1]));
 for(const match of page.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)){
  const value=match[1].replace(/&amp;/g,'&');
  if(/^(https?:|mailto:|tel:|javascript:|data:|\/\/)/i.test(value))continue;
  const [rawPath,fragment]=value.split('#');
  const filePath=rawPath.split('?')[0];
  if(filePath && !filePath.startsWith('/') && filePath.endsWith('.html')){
   assert(validPages.has(filePath),pageName+' links to missing file '+filePath);
   linkCount++;
  }
  if(fragment && (!filePath||filePath===pageName) && fragment!=='top'){
   assert(ids.has(decodeURIComponent(fragment)),pageName+' links to missing section #'+fragment);
  }
 }
}
// Check that external links opening a new tab declare an explicit rel attribute.
for(const pageName of productionPages){
 const page=read(pageName);
 for(const match of page.matchAll(/<a\b[^>]*>/gi)){
  if(/\btarget\s*=\s*["']_blank["']/i.test(match[0])){
   assert(/\brel\s*=/.test(match[0]),pageName+' external new-tab link missing rel');
  }
 }
}
console.log('Verified relative HTML link targets across '+productionPages.length+' pages ('+linkCount+' links).');


// Website 15: ensure approved Questions navigation, contrast, form destination and 1,010 records survive future revisions.
const questions=read('questions.html'), sharedNav=read('assets/language-dropdown.js');
assert(questions.includes('id="qaCategories"')&&questions.includes('id="qaSubtopics"'),'Questions topic navigation absent');
assert(questions.includes('href="#coast-inquiry"')&&questions.includes('id="coast-inquiry"'),'Questions form same-page link or target missing');
assert(questions.includes('id="fc-qa-hover-contrast-fix-20261013"'),'Questions hover contrast fix absent');
assert(questions.includes('id="fc-questions-inquiry-card-20261013"'),'Questions white/gold inquiry card absent');
assert(questions.includes('id="fc-inquiry-anchor-alignment-20261013"'),'Questions exact form anchor alignment absent');
assert(/<a\b[^>]*class="fc-header-menu menu-button"[^>]*href="\/?site-map\.html"/.test(header(home)), 'Home must link directly to the approved Site Map menu');
assert(!sharedNav.includes('function installFullScreenMenu()'), 'Retired overlay menu must not be reactivated');
assert(questions.includes('Search all 1,010 questions'),'Questions collection headline absent');
console.log('Website 15 Questions navigation and form safeguards present.');


// Google launch guard: sitemap lists every public page once, excludes offline/demo pages.
const sitemapXml=read('sitemap.xml');
const listed=[...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const consolidatedRoutes={"boca-grande.html":"boca-grande-florida-real-estate","cape-haze.html":"cape-haze-placida-florida-real-estate","englewood.html":"englewood-manasota-key-florida-real-estate","nokomis-casey-key.html":"nokomis-casey-key-florida-real-estate","punta-gorda-isles.html":"punta-gorda-isles-florida-real-estate","venice.html":"venice-florida-real-estate","closing-costs.html":"calculators","prepare-your-home-for-sale.html":"sellers-guide","buyer-education.html":"buyers-guide","mortgage-calculator.html":"calculators","seller-closing-costs.html":"calculators","florida-gulf-coast-homes-for-sale.html":"search-properties","florida-gulf-coast-condos-for-sale.html":"search-properties"};
const expectedPublic=productionPages.filter(n=>!['index.html','investment-center.html',...Object.keys(consolidatedRoutes)].includes(n)).map(n=>'https://floridacostiera.com/'+n.replace(/\.html$/,''));
expectedPublic.push('https://floridacostiera.com/');
assert.equal(new Set(listed).size,listed.length,'Duplicate sitemap locations');
for(const u of expectedPublic)assert(listed.includes(u),'Missing sitemap URL: '+u);
assert.equal(listed.length,expectedPublic.length,'Unexpected sitemap entries');
const robotsTxt=read('robots.txt');
assert(robotsTxt.includes('Sitemap: https://floridacostiera.com/sitemap.xml'),'robots.txt missing official sitemap');
// Prevent accidental future blocking or malformed Google sitemap changes.
assert(/^User-agent:\s*\*\s*$/m.test(robotsTxt),'robots.txt missing general crawler group');
assert(/^Allow:\s*\/\s*$/m.test(robotsTxt),'robots.txt no longer permits general crawling');
assert(!/^Disallow:\s*\/\s*$/m.test(robotsTxt),'robots.txt blocks the entire site');
assert(sitemapXml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'),'Sitemap XML namespace missing');
assert(sitemapXml.trimEnd().endsWith('</urlset>'),'Sitemap XML closing element missing');
for(const url of listed){
 assert(url==='https://floridacostiera.com/' || /^https:\/\/floridacostiera\.com\/[a-z0-9-]+$/.test(url),'Noncanonical or malformed sitemap URL: '+url);
}

for(const page of productionPages){
 const html=read(page), expected='https://floridacostiera.com/'+(page==='index.html'?'':page==='investment-center.html'?'calculators':(consolidatedRoutes[page]||page.replace(/\.html$/,'')));
 const canonicals=[...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/g)];
 assert.equal(canonicals.length,1,page+' must have one canonical');
 assert(canonicals[0][0].includes('href="'+expected+'"'),page+' canonical must match its final Cloudflare URL');
 assert(listed.includes(expected),page+' canonical missing from sitemap');
}
console.log('Google launch sitemap: '+listed.length+' valid public URLs represented.');


// Global Back to Top is installed by the existing shared navigation script on all public pages.
const shared=read('assets/language-dropdown.js');
assert(shared.includes('fc-universal-backtop') && shared.includes('scrollTo({top:0,left:0,behavior:'),'Shared Back to Top installer missing');
for(const page of productionPages){
 const source=read(page);
 assert.equal((source.match(/id="tinoPanel"/g)||[]).length,1,page+' must include one Ask Tino panel');
 assert.equal((source.match(/class="tino-launcher"/g)||[]).length,1,page+' must include one Ask Tino launcher');
 const chooser=source.match(/<details class="tino-help-chooser"[^>]*>([\s\S]*?)<\/details>/)?.[1];
 assert(chooser && chooser.includes('Choose how we can help') && /\bhref="\/?contact\.html#tell-us-your-plans"/.test(chooser),page+' must retain personal contact inside the single help chooser');
 assert(!source.includes('class="tino-direct-contact"') && !source.includes('<div class="tino-options">'),page+' must not duplicate the help actions');
 assert(!/<aside\b[^>]*id="sideMenu"/.test(source),page+' retains the retired duplicate side menu');
 assert(source.includes('assets/language-dropdown.js'),page+' lacks shared navigation and Back to Top');
}
console.log('Global Back to Top is included by all '+productionPages.length+' public pages.');
for(const page of productionPages){
 const html=read(page);
 assert(/assets\/language-dropdown\.js\?v=[^"']+/.test(html),page+' uses stale shared JS cache key');
}
console.log('All public pages include versioned shared navigation assets.');

import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,[new URL('./sync-inquiry.mjs',import.meta.url).pathname,'--check'],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-inquiry.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-site-map-menu.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-ask-tino-clean.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-new-construction.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-site-search.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-buyer-timeline.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-photo-ownership.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-header-stable.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-page-layout.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-source-integrity.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-translation-layout.mjs',import.meta.url).pathname],{stdio:'inherit'});
console.log('Structural regression and common inquiry checks passed. Browser visual QA remains required.');



execFileSync(process.execPath,[new URL('./check-ask-tino-research.mjs',import.meta.url).pathname],{stdio:'inherit'});
execFileSync(process.execPath,[new URL('./check-ask-tino-policy.mjs',import.meta.url).pathname],{stdio:'inherit'});

execFileSync(process.execPath,[new URL('./check-investment-hub.mjs',import.meta.url).pathname],{stdio:'inherit'});

// Editorial consolidation safeguards.
const redirects=read('_redirects'), directory=read('guides.html');
for(const [old,target] of Object.entries({"boca-grande":"boca-grande-florida-real-estate","cape-haze":"cape-haze-placida-florida-real-estate","englewood":"englewood-manasota-key-florida-real-estate","nokomis-casey-key":"nokomis-casey-key-florida-real-estate","punta-gorda-isles":"punta-gorda-isles-florida-real-estate","venice":"venice-florida-real-estate","closing-costs":"calculators#choose-calculator","prepare-your-home-for-sale":"sellers-guide#seller-preparation-checklist","buyer-education":"buyers-guide","mortgage-calculator":"calculators#mortgage","seller-closing-costs":"calculators#seller-net","florida-gulf-coast-homes-for-sale":"search-properties","florida-gulf-coast-condos-for-sale":"search-properties"}))for(const suffix of ['', '.html', '/'])assert(redirects.includes('/'+old+suffix+' /'+target+' 301'),'Missing redirect: '+old+suffix);
assert(calculators.includes('id="choose-calculator"'),'Closing costs redirect target missing');
assert(!directory.includes('Published toll options'),'Unrelated toll table returned');
assert(!closing.includes('images/fc-local-005.webp'),'Unrelated bridge photo returned');
assert(read('new-construction.html').includes('ShowingNew — new homes only'),'New Construction provider disclosure missing');
console.log('Editorial consolidation safeguards passed.');

// Every Site Map link, including cross-page anchors, is checked against its actual destination.
const siteMapMain=sitemap.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
assert(siteMapMain,'Site Map main missing');
const mainLinks=[...siteMapMain.matchAll(/href="([^"]+)"/g)].map(x=>x[1]);
for(const href of mainLinks){const [file,hash]=href.split('#');assert(validPages.has(file),'Site Map missing page '+file);const destination=read(file);if(hash)assert(destination.includes('id="'+hash+'"')||destination.includes("id='"+hash+"'"),'Site Map missing anchor '+href);assert(!Object.keys(consolidatedRoutes).includes(file),'Site Map still points to retired route '+file);}
assert.equal((siteMapMain.match(/<nav class="primary"[\s\S]*?<\/nav>/)?.[0].match(/<a\b/g)||[]).length,11,'11 main destinations must remain');
console.log('Site Map: '+mainLinks.length+' direct links and anchors verified.');

// A working destination must provide editorial value, not only an existing URL.
const buyerStages=['buyer-preparation.html','buyer-financing-preapproval.html','buyer-property-search.html','buyer-offers-contracts.html','buyer-inspections-appraisals.html','buyer-title-financing.html','buyer-closing-costs.html'];
const stageImages=new Set();
for(const page of buyerStages){
 const html=read(page),main=html.match(/<main\b[\s\S]*?<\/main>/i)?.[0];assert(main,page+' main missing');
 assert(!main.includes('id="point0"'),page+' contains old generic repeated placeholder');
 assert(!html.includes('<nav class="fc-section-navigation fc-page-band"'),page+' contains duplicated generic navigation');
 const photo=html.match(/<style id="fc-local-hero-photo">[\s\S]*?url\(images\/([^)]+)\)/)?.[1];
 assert(photo&&!stageImages.has(photo),page+' missing or reused stage photo');stageImages.add(photo);
 if(page==='buyer-preparation.html'){
  assert(main.includes('id="bp-form"')&&main.includes('class="bp-next-panel"'),'Buyer planner and next-step panel missing');
  for(const field of ['type','purpose','area','budget','timeline','financing','priorities'])assert(main.includes('name="'+field+'"'),'Buyer planner missing '+field);
  assert(main.includes('id="bp-guide"')&&main.includes('Six things to know before buying'),'Buyer guide missing');
  const topics=main.match(/<div class="bp-topics">[\s\S]*?<\/section>/)?.[0]||'';
  assert.equal((topics.match(/<article>/g)||[]).length,6,'Six practical buyer topics required');
  assert(main.includes('id="bp-summary"')&&main.includes('Nothing is sent automatically')&&main.includes('id="bp-email"'),'Reviewable private email draft missing');
  assert(main.includes('class="bp-nav"')&&main.includes('href="buyer-financing-preapproval.html"'),'Planner next stage missing');
 }else{
  assert(main.includes('fc-practical-guide'),page+' lacks practical guidance');
  assert((main.match(/<h2\b/g)||[]).length>=4,page+' must explain practical decisions');
  assert(main.includes('class="pg-next"'),page+' lacks a next action');
 }
}
const sellerGuide=read('sellers-guide.html');for(const term of ['Before you renovate','Living areas & bedrooms','Kitchen & bathrooms','Ready for professional photography','Before each showing'])assert(sellerGuide.includes(term),'Seller preparation missing '+term);assert(!read('sell.html').includes('7 Smart Moves to Help Your Home Sell Faster'),'Duplicate seller preparation block returned');console.log('Buyer stage content and practical seller preparation editorial safeguards passed.');

// Focused home, search and community content safeguards.
assert(home.includes('<div class="fc-coast-ribbon"'),'Approved community ribbon missing');
assert(home.includes('id="fc-community-slider-script"')&&home.includes('belt.children[originals.length]')&&home.includes('fc-slider-toggle'),'Continuous community carousel missing');
assert.equal((home.match(/<article class="fc-community-slide">/g)||[]).length,11,'All 11 community cards must remain');
assert(home.includes('12198 Kneeland Terrace'),'Featured listing missing from Home');
assert(read('search-properties.html').includes('fc-location-directory-grid'),'Search directory missing');
assert(!read('communities.html').includes('href="boca-grande-florida-real-estate.html#fc-community-qa"'),'Community guide incorrectly skips its introduction');
assert(!read('communities.html').includes('images/fc-editorial-134.webp'),'Unrelated West Palm Beach photo returned');
assert(read('new-construction.html').includes('https://www.showingnew.com/sabatinocampilii/homes/florida/'),'Personalized ShowingNew search missing');
console.log('Home, property directory, New Construction and Communities editorial checks passed.');
