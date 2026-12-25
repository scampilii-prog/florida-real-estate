const property='/private-preview/12198-kneeland-terrace';
const page=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Florida Costiera | Under Construction</title><style>*{box-sizing:border-box}body{margin:0;background:#faf8f3;color:#123444;font:16px system-ui,sans-serif}header{background:#102c40;border-bottom:3px solid #d6ac65;padding:24px;color:#fff9ef;text-align:center;font:32px Georgia,serif}header span{color:#e6ba73}main{min-height:70vh;display:grid;place-content:center;text-align:center;padding:32px}h1{font:clamp(32px,6vw,52px) Georgia,serif;margin:16px 0}p{line-height:1.7}a{color:#123444;border:1px solid #b28b48;padding:14px 20px;text-decoration:none;border-radius:6px;display:inline-block}footer{text-align:center;background:#102c40;color:#fff9ef;padding:24px;border-top:3px solid #d6ac65}</style></head><body><header>Florida<span>Costiera</span>.com</header><main><small>SOUTHWEST FLORIDA · GULF COAST REAL ESTATE</small><h1>Website Under Construction</h1><p>We are preparing a new experience for you.</p><p><a href="${property}">Explore 12198 Kneeland Terrace</a></p></main><footer>Sabatino Campilii · REALTOR® · LoKation® Real Estate<br>Español · Italiano</footer></body></html>`;
// Preview remains excluded from indexing. The reviewed production website is live.
const PUBLIC_LAUNCH=true;
export async function onRequest(context){
 const response=await handleRequest(context);
 const headers=new Headers(response.headers);
 headers.set('X-Content-Type-Options','nosniff');
 headers.set('Referrer-Policy','strict-origin-when-cross-origin');
 headers.set('X-Frame-Options','SAMEORIGIN');
 headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');
 return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
}
async function handleRequest(context){
 const url=new URL(context.request.url),path=url.pathname;
 const production=['floridacostiera.com','www.floridacostiera.com'].includes(url.hostname);
 const preview=url.hostname==='florida-real-estate.pages.dev'||url.hostname.endsWith('.florida-real-estate.pages.dev');
 const isProperty=path===property||path===property+'.html'||path===property+'/';
 // Repository documentation, debugging data and unused historical demos are not public website content.
 let decoded;try{decoded=decodeURIComponent(path)}catch{return new Response('Not found',{status:404})}
 const restricted=/^\/(?:private-preview|docs|scripts|functions|\.github|\.git)(?:\/|$)/i.test(decoded)||(decoded.toLowerCase()!=='/robots.txt'&&/^\/[^/]+\.(?:md|txt|zip|lock)$/i.test(decoded))||/^\/(?:_routes\.json|_redirects|_headers|package(?:-lock)?\.json|ask-tino-preview(?:\.html)?|calculators_seis_funcionales_footer_aprobado(?:\.html)?|Florida-Closing-Timeline-OFFLINE(?:\.html)?)(?:\/|$)/i.test(decoded);
 if((restricted&&!isProperty)||/^\/assets\/buyer-timeline\.(?:css|js)$/i.test(decoded))return new Response('Not found',{status:404,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
 if(decoded.toLowerCase()==='/robots.txt'){
  if(production&&PUBLIC_LAUNCH){
   return new Response('User-agent: *\nAllow: /\nSitemap: https://floridacostiera.com/sitemap.xml\n',{status:200,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=3600'}});
  }
  return new Response('User-agent: *\nDisallow: /\n',{status:200,headers:{'Content-Type':'text/plain; charset=utf-8','X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store'}});
 }
 if(!isProperty&&!(preview||(production&&PUBLIC_LAUNCH)))return new Response(page,{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Retry-After':'3600'}});
 const aliases={"investment-center":"/calculators#investment-calculator","boca-grande":"/boca-grande-florida-real-estate","cape-haze":"/cape-haze-placida-florida-real-estate","englewood":"/englewood-manasota-key-florida-real-estate","nokomis-casey-key":"/nokomis-casey-key-florida-real-estate","punta-gorda-isles":"/punta-gorda-isles-florida-real-estate","venice":"/venice-florida-real-estate","closing-costs":"/calculators#choose-calculator","prepare-your-home-for-sale":"/sellers-guide#seller-preparation-checklist","buyer-education":"/buyers-guide","mortgage-calculator":"/calculators#mortgage","seller-closing-costs":"/calculators#seller-net","florida-gulf-coast-homes-for-sale":"/search-properties","florida-gulf-coast-condos-for-sale":"/search-properties","seller-home-preparation":"/sellers-guide#seller-preparation-checklist"};
 const route=decoded.replace(/^\//,'').replace(/\/$/,'').replace(/\.html$/,'');
 if(Object.hasOwn(aliases,route)){const target=new URL(aliases[route],url);target.search=url.search;return Response.redirect(target,301);}
 const response=await context.next(),headers=new Headers(response.headers);
 const privateOrInternal=/^\/(?:private-preview|docs|scripts|\.github)(?:\/|$)/.test(path)||/\b(?:ask-tino-preview|calculators_seis|Florida-Closing-Timeline-OFFLINE)\b/i.test(path);
 if(preview||privateOrInternal)headers.set('X-Robots-Tag','noindex, nofollow');
 if(response.ok&&(headers.get('content-type')||'').includes('text/html')&&(!privateOrInternal||isProperty)&&!path.startsWith('/assets/')){
  const [h,f]=await Promise.all(['/assets/fc-master-header.html','/assets/fc-master-footer.html'].map(p=>context.env.ASSETS.fetch(new Request(new URL(p,url)))));
  if(h.ok&&f.ok){
   const [header,footer]=await Promise.all([h.text(),f.text()]);headers.delete('content-length');headers.delete('etag');
   const source=await response.text();
   let output=source
    .replace(/(assets\/page-layout\.css)(?:\?[^"'\s<>]*)?/g,'$1?v=20261224-v6-consent')
    .replace(/(assets\/fc-canonical-footer\.css)(?:\?[^"'\s<>]*)?/g,'$1?v=20261224-v6-consent')
    .replace(/(assets\/fc-canonical-header\.css)(?:\?[^"'\s<>]*)?/g,'$1?v=20261224-v6-fix1')
    .replace(/(assets\/fc-canonical-header-menu\.js)(?:\?[^"'\s<>]*)?/g,'$1?v=20261224-v6-consent')
    .replace(/(assets\/language-dropdown\.js)(?:\?[^"'\s<>]*)?/g,'$1?v=20261224-v6-consent')
    .replace(/(assets\/fc-translation-layout\.js)(?:\?[^"'\s<>]*)?/g,'$1?v=20261224-v6-fix2')
    .replace(/(assets\/fc-analytics\.js)(?:\?[^"'\s<>]*)?/g,'$1?v=20261224-v6-consent')
    .replace(/(assets\/calculators-export\.js)(?:\?[^"'\s<>]*)?/g,'$1?v=20261223-csp')
    .replace(/(assets\/investment-hub-extras\.js)(?:\?[^"'\s<>]*)?/g,'$1?v=20261224-v14')
    .replace(/(assets\/investment-calculator-hub\.js)(?:\?[^"'\s<>]*)?/g,'$1?v=20261224-v14')
    .replace(/(assets\/fc-location-search\.js)(?:\?[^"'\s<>]*)?/g,'$1?v=20261223-sn61')
    .replace(/(assets\/fc-mls-share\.js)(?:\?[^"'\s<>]*)?/g,'$1?v=20261223-sametab')
    .replace(/<!-- FC-MASTER-HEADER -->|<header\b[^>]*class="[^"]*\bfc-site-header\b[^"]*"[^>]*>[\s\S]*?<\/header>/i,()=>header.trim())
    .replace(/<!-- FC-MASTER-FOOTER -->|<footer\b[^>]*class="[^"]*\b(?:sc-unified-footer|sc-cc-footer)\b[^"]*"[^>]*>[\s\S]*?<\/footer>/i,()=>footer.trim());
   // Load the unified privacy consent manager on both production and preview.
   // GA4 itself is strictly gated inside fc-analytics.js to floridacostiera.com + explicit opt-in.
   if((production||preview)&&!/id=["']fc-analytics-loader["']|assets\/fc-analytics\.js/i.test(output)){
    output=output.replace(/<\/head>/i,'<script id="fc-analytics-loader" defer src="/assets/fc-analytics.js?v=20261224-v6-consent"></script></head>');
   }
   return new Response(output,{status:response.status,headers});
  }
 }
 return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
}
