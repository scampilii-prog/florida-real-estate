// Synchronize the approved footer in root-level public HTML pages.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const template=readFileSync(new URL('assets/fc-master-footer.html',root),'utf8').trim();
const block=/<footer\b[^>]*class=["'][^"']*\bsc-unified-footer\b[^"']*["'][^>]*>[\s\S]*?<\/footer>/gi;
const check=process.argv.includes('--check');
const changes=[];
for(const page of readdirSync(root).filter(p=>p.endsWith('.html')&&!/OFFLINE|calculators_seis|ask-tino-preview|seller-home-preparation/.test(p))){
 const url=new URL(page,root),html=readFileSync(url,'utf8');
 const matches=[...html.matchAll(block)];
 if(matches.length!==1)throw Error(page+': expected exactly one unified footer, found '+matches.length);
 const next=html.replace(block,()=>template);
 if(next!==html)changes.push({page,url,next});
}
if(check&&changes.length)throw Error('Footer mismatch: '+changes.map(x=>x.page).join(', '));
if(!check)for(const {url,next} of changes)writeFileSync(url,next);
console.log('Canonical footer: '+changes.length+' updates.');
