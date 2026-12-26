/* Share the original agent-branded Stellar MLS destination, never the post-redirect URL. */
(function(){
  "use strict";
  const REF="278015732";
  const areas=new Set(["rotonda-west-fl","boca-grande-fl","placida-fl","englewood-fl","venice-fl","34293","nokomis-fl","punta-gorda-isles-punta-gorda-fl","sarasota-fl","siesta-key-fl","longboat-key-fl","florida","33982","punta-gorda-fl","port-charlotte-fl","north-fort-myers-fl","fort-myers-fl","cape-coral-fl","lehigh-acres-fl","alva-fl","labelle-fl","33903","33905","33909","33913","33917","33920","33935","33936","33950","33954","33955","33966","33971","33980","33993","33921","33946","33947","33948","33952","33953","33981","34223","34224","34228","34236","34242","34275","34285","34292"]);
  const route="/search-properties";
  const strings={
    en:["Copy Link","Copy this search link to share properties with someone.","Link copied. Ready to share.","Copy this personalized link.","Close","Choose a city or ZIP code first."],
    es:["Copiar enlace","Copia este enlace para compartir propiedades.","Enlace copiado. Listo para compartir.","Copia este enlace personalizado.","Cerrar","Selecciona una localidad o código postal."],
    it:["Copia link","Copia il link personalizzato prima di aprire Stellar MLS.","Link copiato. Pronto da condividere.","Copia questo link personalizzato.","Chiudi","Seleziona una località o un codice postale."],
    fr:["Copier le lien","Copiez le lien personnalisé avant d’ouvrir Stellar MLS.","Lien copié. Prêt à partager.","Copiez ce lien personnalisé.","Fermer","Sélectionnez une ville ou un code postal."],
    pt:["Copiar link","Copie o link personalizado antes de abrir o Stellar MLS.","Link copiado. Pronto para compartilhar.","Copie este link personalizado.","Fechar","Selecione uma cidade ou CEP."]
  };
  const propertyLabels={en:"Share Property Search",es:"Compartir búsqueda de propiedades",it:"Condividi ricerca immobili",fr:"Partager la recherche immobilière",pt:"Compartilhar busca de imóveis"};
  const propertyLabel=()=>propertyLabels[(document.documentElement.lang||"en").toLowerCase().split("-")[0]]||propertyLabels.en;
  const lang=()=>strings[(document.documentElement.lang||"en").toLowerCase().split("-")[0]]||strings.en;
  const heroLabels={
    en:["Explore Available Properties →","Explore Siesta Key →"],es:["Explorar propiedades disponibles →","Explorar Siesta Key →"],it:["Esplora gli immobili disponibili →","Esplora Siesta Key →"],pt:["Explorar imóveis disponíveis →","Explorar Siesta Key →"],fr:["Explorer les biens disponibles →","Explorer Siesta Key →"]
  };
  function labelHeroLinks(){
    const words=heroLabels[(document.documentElement.lang||"en").toLowerCase().split("-")[0]]||heroLabels.en;
    document.querySelectorAll("[data-fc-hero-primary]").forEach(a=>{
      const label=words[a.dataset.fcHeroPrimary==="siesta-key-fl"?1:0];
      if(a.textContent!==label)a.textContent=label;
    });
  }
  function branded(value){
    try{
      const u=new URL(value);
      if(u.protocol!=="https:"||!["stellarmls.com","www.stellarmls.com"].includes(u.hostname)||!/^\/homes-for-sale\/[a-z0-9-]+\/?$/i.test(u.pathname))return null;
      u.searchParams.set("referrer",REF);
      return u.href;
    }catch(_){return null;}
  }
  const shareText={
    en:["Properties in ","Open Stellar MLS listings","Opens in this tab. Copy the link below first if you want to share your personalized search.","Copy search page","Share this address","Search another area"],
    es:["Propiedades en ","Abrir propiedades en Stellar MLS","Se abre en esta misma pestaña. Copia primero el enlace de abajo si deseas compartir tu búsqueda personalizada.","Copiar página de búsqueda","Comparte esta dirección","Buscar otra localidad"],
    it:["Immobili a ","Apri gli annunci Stellar MLS","Si apre in questa scheda. Copia prima il link qui sotto se vuoi condividere la ricerca personalizzata.","Copia pagina di ricerca","Condividi questo indirizzo","Cerca un’altra località"],
    fr:["Biens immobiliers à ","Ouvrir les annonces Stellar MLS","S’ouvre dans cet onglet. Copiez d’abord le lien ci-dessous pour partager votre recherche personnalisée.","Copier la page de recherche","Partager cette adresse","Rechercher une autre localité"],
    pt:["Imóveis em ","Abrir imóveis no Stellar MLS","Abre nesta mesma aba. Copie primeiro o link abaixo se quiser compartilhar sua busca personalizada.","Copiar página de busca","Compartilhe este endereço","Buscar outra localidade"]
  };
  const shareLang=()=>shareText[(document.documentElement.lang||"en").toLowerCase().split("-")[0]]||shareText.en;
  function areaOf(value){const url=branded(value);if(!url)return null;const area=new URL(url).pathname.split("/").filter(Boolean).pop();return areas.has(area)?area:null;}
  function destination(area){return areas.has(area)?"https://www.stellarmls.com/homes-for-sale/"+area+"?referrer="+REF:null;}
  function sharePage(value){const area=areaOf(value);return area?location.origin+route+"?area="+encodeURIComponent(area)+"&referrer="+REF:null;}
  function areaName(area){
    if(/^\d{5}$/.test(area))return "ZIP "+area;
    const names={"punta-gorda-isles-punta-gorda-fl":"Punta Gorda Isles, FL","placida-fl":"Cape Haze / Placida, FL"};
    return names[area]||area.replace(/-fl$/,"").split("-").map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(" ")+(area.endsWith("-fl")?", FL":"");
  }
  const glyph='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
  let toast,timer;
  function announce(text){
    if(!toast){toast=document.createElement("div");toast.className="fc-mls-copy-toast notranslate";toast.setAttribute("role","status");toast.setAttribute("aria-live","polite");document.body.append(toast);}
    toast.textContent=text;toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{toast.hidden=true;},3800);
  }
  function manualCopy(url){
    const dialog=document.createElement("dialog");dialog.className="fc-mls-copy-dialog notranslate";
    const label=document.createElement("label");label.textContent=lang()[3];
    const field=document.createElement("input");field.type="url";field.readOnly=true;field.value=url;field.setAttribute("aria-label",lang()[3]);label.append(field);
    const close=document.createElement("button");close.type="button";close.textContent=lang()[4];
    dialog.append(label,close);document.body.append(dialog);
    close.addEventListener("click",()=>dialog.close());dialog.addEventListener("close",()=>dialog.remove(),{once:true});
    if(typeof dialog.showModal==="function"){dialog.showModal();field.focus();field.select();}
    else{dialog.remove();window.prompt(lang()[3],url);}
  }
  async function copy(value,button,kind){
    const url=kind==="page"?sharePage(value):branded(value);if(!url){announce(lang()[5]);return;}
    try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(url);}
    catch(_){
      const input=document.createElement("textarea");input.value=url;input.readOnly=true;input.style.cssText="position:fixed;left:0;top:0;opacity:0;pointer-events:none";document.body.append(input);input.select();
      let ok=false;try{ok=document.execCommand("copy");}catch(_){}input.remove();button.focus();if(!ok){manualCopy(url);return;}
    }
    announce(lang()[2]);
    const label=button.querySelector("span");if(label){label.textContent="✓ "+lang()[2];setTimeout(relabel,2500);}
  }
  function makeButton(getValue,kind="mls"){
    const b=document.createElement("button");b.type="button";b.className="fc-mls-copy notranslate";b.dataset.fcCopyKind=kind;b.innerHTML=glyph+"<span></span>";b.addEventListener("click",()=>copy(getValue(),b,kind));return b;
  }
  function relabel(){
    document.querySelectorAll(".fc-mls-copy").forEach(b=>{b.querySelector("span").textContent=b.dataset.fcCopyKind==="page"?shareLang()[3]:b.closest(".fc-mls-form-share")?lang()[0]:propertyLabel();b.title=b.dataset.fcCopyKind==="page"?shareLang()[4]:lang()[1];});
    document.querySelectorAll(".fc-mls-copy-hint").forEach(e=>{e.textContent=lang()[1];});
    document.querySelectorAll("[data-fc-share-text]").forEach(e=>{const i=Number(e.dataset.fcShareText);e.textContent=shareLang()[i]+(i===0?e.dataset.fcAreaName:"");});
  }
  function renderLanding(){
    if(!/^\/search-properties(?:\.html)?\/?$/.test(location.pathname))return;
    const area=new URLSearchParams(location.search).get("area");const url=destination(area);if(!url)return;
    const hero=document.querySelector("#property-search");if(!hero)return;
    const permanent=sharePage(url);
    if(location.href!==permanent)history.replaceState(null,"",permanent);
    const panel=document.createElement("section");panel.className="fc-mls-landing notranslate";panel.setAttribute("translate","no");panel.id="fc-mls-landing";
    const inner=document.createElement("div");inner.className="fc-mls-landing-inner";
    const title=document.createElement("h1");title.dataset.fcShareText="0";title.dataset.fcAreaName=areaName(area);title.textContent=shareLang()[0]+areaName(area);
    const agent=document.createElement("p");agent.className="fc-mls-landing-agent";agent.textContent="Sabatino Campilii, REALTOR® · LoKation® Real Estate";
    const open=document.createElement("a");open.className="fc-mls-open";open.href=url;open.target="_self";open.dataset.fcSameTab="true";open.rel="noopener";open.dataset.fcShareText="1";open.textContent=shareLang()[1];
    const note=document.createElement("p");note.dataset.fcShareText="2";note.className="fc-mls-landing-note";
    const addressLabel=document.createElement("label");addressLabel.dataset.fcShareText="4";addressLabel.htmlFor="fc-mls-share-url";
    const field=document.createElement("input");field.id="fc-mls-share-url";field.type="url";field.readOnly=true;field.value=permanent;field.addEventListener("focus",()=>field.select());
    const actions=document.createElement("div");actions.className="fc-mls-landing-actions";actions.append(makeButton(()=>url,"page"),makeButton(()=>url));
    const back=document.createElement("a");back.className="fc-mls-back";back.href=route;back.dataset.fcShareText="5";
    inner.append(title,agent,open,note,addressLabel,field,actions,back);panel.append(inner);hero.before(panel);hero.hidden=true;hero.style.setProperty("display","none","important");
    document.title=areaName(area)+" | Search Properties | Florida Costiera";
  }
  function init(){
    const style=document.createElement("style");style.textContent=`
      body .fc-mls-link-group{display:inline-flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;max-width:100%;vertical-align:middle}
      body .fc-mls-copy{display:inline-flex!important;width:auto!important;align-items:center;justify-content:center;gap:5px;flex-shrink:0;min-height:34px;padding:7px 10px!important;margin:0!important;font:700 11px/1.3 Manrope,Arial,sans-serif!important;letter-spacing:0!important;text-transform:none!important;background:#fff!important;color:#183245!important;border:1px solid #b7965b!important;border-radius:6px!important;cursor:pointer;text-decoration:none!important;box-shadow:none!important}
      body .fc-mls-copy:hover,body .fc-mls-copy:focus-visible{background:#f3e6ce!important;color:#102b43!important}
      body .fc-mls-copy:disabled{opacity:.55;cursor:not-allowed}
      body .pc-zip-grid>.fc-mls-link-group{display:flex;flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:5px;min-width:0;justify-content:flex-start}
      body .pc-zip-grid>.fc-mls-link-group>a{width:100%}
      body .fc-location-group li>.fc-mls-link-group{display:flex;flex-wrap:nowrap;justify-content:space-between;align-items:center;width:100%;gap:6px}
      body .fc-location-group li>.fc-mls-link-group>a{flex:1;min-width:0}
      body .fc-mls-form-share{display:flex;flex-direction:column;align-items:center;gap:5px;margin-top:0;grid-column:1/-1}
      body .fc-mls-form-share .fc-mls-copy{width:100%!important;min-height:38px;font-size:12px!important;justify-content:center!important}
      body .fc-mls-copy-hint{font:500 11px/1.5 Manrope,Arial,sans-serif;text-align:center;color:inherit;opacity:.9;margin:0}
      body .fc-mls-landing{padding:52px 20px;background:#edf2f4;border-bottom:1px solid #c9a66b}
      body .fc-mls-landing-inner{max-width:890px;margin:auto;text-align:center;padding:35px 24px;background:#fff;border:1px solid #dce4e8;border-top:4px solid #b7965b;border-radius:12px;color:#183245}
      body .fc-mls-landing h1{font-size:clamp(29px,4vw,43px);line-height:1.2;margin:0 0 12px;color:#183245;font-weight:750;text-align:center}
      body .fc-mls-landing-agent{font-size:15px;font-weight:700;margin:0 0 24px;color:#435968}
      body .fc-mls-open{display:inline-block;background:#102b43;color:white!important;border-radius:6px;text-decoration:none;padding:14px 23px;font-weight:800;font-size:15px}
      body .fc-mls-open:hover{background:#b7965b;color:#102b43!important}
      body .fc-mls-landing-note{font-size:13px;line-height:1.6;color:#435968;margin:10px auto 25px;max-width:620px}
      body .fc-mls-landing label{display:block;font-size:14px;font-weight:800;margin:0 0 7px}
      body .fc-mls-landing input{display:block;width:100%;max-width:670px;margin:auto;background:#f5f7f9;border:1px solid #bec9d1;border-radius:6px;color:#183245;font:500 13px/1.5 Manrope,Arial,sans-serif;padding:12px;text-align:center}
      body .fc-mls-landing-actions{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:12px 0 20px}
      body .fc-mls-landing-actions .fc-mls-copy{font-size:13px!important;min-height:40px}
      body .fc-mls-back{color:#183245!important;font-size:14px;font-weight:700;text-decoration:underline}
      body .fc-mls-copy-toast{position:fixed;bottom:86px;left:50%;transform:translateX(-50%);z-index:2147483000;max-width:calc(100% - 32px);width:max-content;text-align:center;background:#12344a;color:white;border:1px solid #c9a66b;border-radius:9px;padding:12px 18px;font:700 13px/1.5 Manrope,Arial,sans-serif;box-shadow:0 4px 18px #0003}
      body .fc-mls-copy-toast[hidden]{display:none!important}
      body .fc-mls-copy-dialog{max-width:min(540px,94vw);width:100%;border:1px solid #b7965b;border-radius:10px;padding:20px;background:#fff;color:#183245}
      body .fc-mls-copy-dialog input{display:block;width:100%;margin:12px 0;padding:10px;border:1px solid #b9c4cb;border-radius:5px;font-size:14px}
      body .fc-mls-copy-dialog button{padding:9px 15px;background:#183245;color:#fff;border:0;border-radius:5px;cursor:pointer}
      @media(max-width:520px){body .fc-mls-copy{font-size:10px!important;padding:6px 7px!important}}
      html body .fc-mls-link-group>.fc-mls-copy{min-height:44px;padding:9px 12px!important;font-size:13px!important;white-space:normal;text-align:center}
      html body .fc-mls-hero-actions{gap:10px}
      html body section.fc-page-hero.fc-unified-community-hero{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;text-align:left!important;min-height:430px!important;height:auto!important;padding-block:72px!important}
      html body section.fc-page-hero.fc-unified-community-hero>h1{font-family:Manrope,Arial,sans-serif!important;font-size:clamp(34px,4.25vw,58px)!important;font-weight:650!important;line-height:1.15!important;margin:12px 0 20px!important;text-align:left!important;color:#fff!important;-webkit-text-fill-color:#fff!important;max-width:950px!important}
      html body section.fc-page-hero.fc-unified-community-hero>p{font-family:Manrope,Arial,sans-serif!important;font-size:clamp(17px,1.7vw,23px)!important;line-height:1.55!important;margin:0!important;max-width:830px!important;text-align:left!important;color:#fff!important}
      html body section.fc-unified-community-hero>.fc-mls-hero-actions>a.fc-community-primary{background:#c9a66b!important;color:#102b43!important;border:1px solid #c9a66b!important;margin:0!important;box-shadow:none!important;white-space:normal;text-decoration:none!important}
      html body section.fc-unified-community-hero>.fc-mls-hero-actions>.fc-mls-copy{background:rgba(16,43,67,.45)!important;color:#fff!important;border:1px solid #e5c895!important}
      html body section.fc-unified-community-hero>.fc-mls-hero-actions>a.fc-community-primary:hover{background:#e5c895!important}
      html body .fc-community-secondary-links{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:10px;margin:12px auto 0;padding:0 20px;max-width:1160px}
      html body .fc-community-secondary-links a{display:inline-flex;align-items:center;justify-content:center;padding:9px 13px;border:1px solid #c7a16c;border-radius:6px;color:#173249!important;background:#fff!important;font:700 13px/1.4 Manrope,Arial,sans-serif;text-decoration:none!important}
      @media(max-width:620px){html body section.fc-page-hero.fc-unified-community-hero{min-height:340px!important;padding-block:56px!important}}
      /* Direct photo-hero action rows need breathing room; nested rows already carry their own margins. */
      html body :is(.hero,.community-hero,.area-hero)>.fc-mls-hero-actions{margin-block-start:clamp(20px,2.1vw,28px)!important;justify-content:flex-start}
      @media(max-width:520px){html body :is(.hero,.community-hero,.area-hero)>.fc-mls-hero-actions{margin-block-start:20px!important}}
      html body .fc-mls-hero-actions>a,html body .fc-mls-hero-actions>.fc-mls-copy,html body .area-actions>a.secondary{box-sizing:border-box;display:inline-flex!important;align-items:center;justify-content:center;min-height:49px;padding:12px 18px!important;font-size:13px!important;line-height:1.3!important;font-weight:700!important;border-radius:6px!important;text-align:center}
      html body .fc-dark-photo-hero .fc-mls-hero-actions>.fc-mls-copy,html body .area-actions .fc-mls-copy{background:rgba(16,43,67,.45)!important;color:#fff!important;border:1px solid #e5c895!important}
      html body .fc-dark-photo-hero .fc-mls-hero-actions>.fc-mls-copy:hover,html body .area-actions .fc-mls-copy:hover{background:#102b43!important;color:#fff!important}
      @media(max-width:520px){html body .fc-mls-hero-actions{max-width:100%}html body .fc-mls-hero-actions>a,html body .fc-mls-hero-actions>.fc-mls-copy{max-width:100%;white-space:normal}}
    `;document.head.append(style);
    // Keep the photo header to two actions; preserve supplementary links below it.
    const community=document.querySelector("#fc-community-lifestyle,#fc-community-qa");
    const hero=community&&document.querySelector("section.hero.fc-page-hero,section.area-hero.fc-page-hero");
    if(hero){
      const primary=Array.from(hero.querySelectorAll("a[href]")).find(a=>branded(a.getAttribute("href")))||Array.from(document.querySelectorAll("main.community-detail .actions>a[href]")).find(a=>branded(a.getAttribute("href")));
      if(primary){
        hero.classList.add("fc-unified-community-hero");
        const row=primary.closest(".actions,.area-actions")||primary.parentElement;
        const extras=Array.from(row===hero?hero.querySelectorAll(".actions>a,.area-actions>a"):row.querySelectorAll(":scope>a")).filter(a=>a!==primary);
        if(extras.length){
          const secondary=document.createElement("div");secondary.className="fc-community-secondary-links";
          const next=hero.nextElementSibling;
          if(next&&next.id==="fc-guides-shortcut")next.after(secondary);else hero.after(secondary);
          extras.forEach(a=>secondary.append(a));
        }
        if(row!==hero){primary.remove();hero.append(primary);if(!row.children.length)row.remove();}
        primary.classList.add("fc-community-primary","notranslate");primary.setAttribute("translate","no");
        primary.dataset.fcHeroPrimary=areaOf(primary.href)||"";
      }
    }
    labelHeroLinks();
    document.querySelectorAll("a[href]").forEach(a=>{
      const url=branded(a.getAttribute("href"));if(!url||a.closest(".fc-mls-link-group"))return;
      a.href=url;a.target="_self";a.dataset.fcSameTab="true";
      if(a.closest(".fc-location-links"))return;
      const group=document.createElement("span");group.className="fc-mls-link-group";
      a.before(group);const button=makeButton(()=>url);if(group.closest(".area-actions,.actions,.pc-search-actions,.fc-dark-photo-hero,.fc-unified-community-hero")){group.classList.add("fc-mls-hero-actions");group.append(button,a);}else{group.append(a,button);}
    });
    document.querySelectorAll("form[data-fc-location-search]:not([data-fc-new-construction])").forEach(form=>{
      const opts=Array.from(form.querySelectorAll("option[value]"));if(!opts.some(o=>branded(o.value)))return;
      opts.forEach(o=>{const u=branded(o.value);if(u)o.value=u;});
      const getValue=()=>Array.from(form.querySelectorAll("select")).find(s=>!s.disabled&&!s.closest("[hidden]"))?.value;
      const share=document.createElement("div");share.className="fc-mls-form-share";const button=makeButton(getValue);
      share.append(button);form.insertBefore(share,form.querySelector(".fc-search-submit"));form.classList.add("fc-compact-share");
      function sync(){button.disabled=!branded(getValue());}
      form.addEventListener("change",()=>queueMicrotask(sync));
      window.addEventListener("pageshow",sync);
      sync();
    });
    const refreshLabels=()=>{relabel();labelHeroLinks();};refreshLabels();window.addEventListener("siteLanguageChanged",refreshLabels);new MutationObserver(refreshLabels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();