export const COLLECTIONS = {
  "checked": "2026-12-01",
  "mode": "shared-collections",
  "directFilterTransfer": false,
  "areas": [
    {
      "name": "Rotonda West",
      "key": "rotonda",
      "aliases": [
        "rotonda west",
        "rotonda"
      ],
      "zips": [
        "33947"
      ],
      "url": "https://portal.onehome.com/en-US/share/2930501t89184"
    },
    {
      "name": "Boca Grande",
      "key": "boca",
      "aliases": [
        "boca grande",
        "gasparilla island"
      ],
      "zips": [
        "33921"
      ],
      "url": "https://portal.onehome.com/en-US/share/2930487I77513"
    },
    {
      "name": "Cape Haze & Placida",
      "key": "cape",
      "aliases": [
        "cape haze",
        "placida",
        "cape haze & placida"
      ],
      "zips": [
        "33946"
      ],
      "url": "https://portal.onehome.com/en-US/share/2930491J56251"
    },
    {
      "name": "Englewood & Manasota Key",
      "key": "englewood",
      "aliases": [
        "englewood",
        "manasota key",
        "englewood & manasota key"
      ],
      "zips": [
        "34223",
        "34224"
      ],
      "url": "https://portal.onehome.com/en-US/share/2930496d56861"
    },
    {
      "name": "Venice",
      "key": "venice",
      "aliases": [
        "venice"
      ],
      "zips": [
        "34285",
        "34292"
      ],
      "url": "https://portal.onehome.com/en-US/share/2930502K33528"
    },
    {
      "name": "Nokomis & Casey Key",
      "key": "nokomis",
      "aliases": [
        "nokomis",
        "casey key",
        "nokomis & casey key"
      ],
      "zips": [
        "34275"
      ],
      "url": "https://portal.onehome.com/en-US/share/2930507L78648"
    },
    {
      "name": "Punta Gorda Isles",
      "key": "punta",
      "aliases": [
        "punta gorda isles",
        "punta gorda",
        "pgi"
      ],
      "zips": [
        "33950"
      ],
      "url": "https://portal.onehome.com/en-US/share/2930510k82865"
    },
    {
      "name": "Sarasota & Siesta Key",
      "key": "sarasota",
      "aliases": [
        "sarasota",
        "siesta key",
        "sarasota & siesta key"
      ],
      "zips": [
        "34242"
      ],
      "url": "https://portal.onehome.com/en-US/share/2930512R13063"
    },
    {
      "name": "Wellen Park",
      "key": "wellen",
      "aliases": [
        "wellen park",
        "west villages"
      ],
      "zips": [],
      "url": "https://portal.onehome.com/en-US/properties/list?token=eyJPU04iOiJTVEVMTEFSIiwiYWdlbnRpZCI6IjUzNTgzNiIsInNldGlkIjogIjMxNDU3MDMiLCJzZXRUeXBlIjogIlBST1BFUlRZIiwic2F2ZWRTZWFyY2hJZCI6ICJlZWNmODNjYi03MGUwLTM1OWItOWJiYy02MTY2Zjk2ZDVjODgiLCJlbWFpbCI6ICIiLCAiVmlld01vZGUiOiAiMyJ9&searchId=eecf83cb-70e0-359b-9bbc-6166f96d5c88"
    }
  ],
  "ambiguousZips": {
    "34293": [
      "Venice",
      "Wellen Park"
    ]
  }
};
export const FIELDS=['purpose','type','location','minPrice','maxPrice','beds','baths','minSqft','maxSqft','yearBuilt','lotAcres','garage','maxHoa','pool','waterfront','community','condition','timing','financing'];
const NUMBERS=new Set(['minPrice','maxPrice','minSqft','maxSqft','yearBuilt','lotAcres','maxHoa']);
export const CHOICES={purpose:{buy:'Buy a property',rent:'Rent a property'},type:{house:'House',condo:'Condominium',townhouse:'Townhouse / villa',land:'Land / lot',multifamily:'Multi-family',manufactured:'Manufactured home'},beds:{'0':'Studio','1':'1+','2':'2+','3':'3+','4':'4+','5':'5+'},baths:{'1':'1+','2':'2+','3':'3+','4':'4+'},garage:{'1':'1+','2':'2+','3':'3+'},pool:{private:'Private pool',community:'Community pool'},waterfront:{waterfront:'Waterfront',boat:'Boating / Gulf access',beach:'Near the beach'},community:{golf:'Golf community',gated:'Gated community',none:'No association preferred'},condition:{new:'New construction',movein:'Move-in ready',project:'Open to renovation'},timing:{soon:'As soon as practical','3months':'Within 3 months','6months':'Within 6 months',exploring:'Just exploring'},financing:{cash:'Cash purchase',preapproved:'Mortgage pre-approved',mortgage:'Need mortgage guidance'}};
export function cleanCriteria(raw={}){
 const data={purpose:'buy'};
 for(const key of FIELDS){const value=String(raw[key]??'').trim().slice(0,80);if(!value)continue;
  if(key==='location')data[key]=value;
  else if(NUMBERS.has(key)){const n=Number(value);if(Number.isFinite(n)&&n>=0&&n<=1000000000)data[key]=String(n);}
  else if(CHOICES[key]&&Object.hasOwn(CHOICES[key],value))data[key]=value;
 }
 if(data.purpose==='rent')delete data.financing;
 return data;
}
export function validateCriteria(data){
 if(!data.location)return {field:'location',message:'Enter a city, community or ZIP code to start.'};
 for(const [min,max,label] of [['minPrice','maxPrice','price'],['minSqft','maxSqft','interior size']]){
  if(data[min]!==undefined&&data[max]!==undefined&&Number(data[min])>Number(data[max]))return {field:max,message:'Choose a maximum '+label+' at least as high as the minimum.'};
 }
 if(data.yearBuilt!==undefined&&(Number(data.yearBuilt)<1800||Number(data.yearBuilt)>2100))return {field:'yearBuilt',message:'Enter a construction year between 1800 and 2100.'};
 return null;
}
const normalize=text=>String(text||'').normalize('NFKC').toLowerCase().replace(/\s*(?:,\s*)?(?:florida|fl)\s*$/,'').replace(/&/g,' and ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
export function matchArea(location){
 const q=normalize(location);
 if(COLLECTIONS.ambiguousZips[q])return {kind:'ambiguous',areas:COLLECTIONS.ambiguousZips[q]};
 const area=COLLECTIONS.areas.find(a=>[a.name,...a.aliases,...a.zips].some(value=>normalize(value)===q));
 return area?{kind:'collection',area}:{kind:'tailored'};
}
const dollars=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(Number(n));
export function summaryRows(data){
 const rows=[['Looking to',CHOICES.purpose[data.purpose]||CHOICES.purpose.buy],['Area requested',data.location||'Not selected'],['Property type',CHOICES.type[data.type]||'Any property type']];
 if(data.minPrice!==undefined||data.maxPrice!==undefined)rows.push([data.purpose==='rent'?'Monthly rent range':'Purchase price range',(data.minPrice!==undefined?dollars(data.minPrice):'Any minimum')+' – '+(data.maxPrice!==undefined?dollars(data.maxPrice):'Any maximum')]);
 for(const [key,label] of [['beds','Bedrooms'],['baths','Bathrooms'],['garage','Garage spaces'],['pool','Pool'],['waterfront','Water preference'],['community','Community preference'],['condition','Home preference'],['timing','Timing'],['financing','Purchase plans']])if(data[key]!==undefined)rows.push([label,CHOICES[key][data[key]]]);
 for(const [key,label,suffix] of [['minSqft','Min interior size',' sq ft'],['maxSqft','Max interior size',' sq ft'],['yearBuilt','Built in or after',''],['lotAcres','Min lot size',' acres']])if(data[key]!==undefined)rows.push([label,data[key]+suffix]);
 if(data.maxHoa!==undefined)rows.push(['Max HOA / condo fee',dollars(data.maxHoa)+'/month']);
 return rows;
}
export function summaryText(data){return 'MY FLORIDA PROPERTY SEARCH\n'+summaryRows(data).map(([k,v])=>k+': '+v).join('\n')+'\n\nThese are my preferences, not filters already applied to a OneHome collection. Please help me confirm available properties and property-specific details.';}
export function emailUrl(data){return 'mailto:sabatino@floridacostiera.com?subject='+encodeURIComponent('My property search — '+(data.location||'Florida Gulf Coast'))+'&body='+encodeURIComponent('Hello Sabatino,\n\nI would appreciate a tailored OneHome search based on these preferences:\n\n'+summaryText(data)+'\n\nThank you.');}
