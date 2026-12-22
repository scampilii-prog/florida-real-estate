/* Share the original agent-branded Stellar MLS destination, never the post-redirect URL. */
(function(){
  "use strict";
  const REF="278015732";
  const strings={
    en:["Copy MLS link","Copy the personalized link before opening Stellar MLS.","Link copied. Ready to share.","Copy this personalized link.","Close","Choose a city or ZIP code first."],
    es:["Copiar enlace MLS","Copia el enlace personalizado antes de abrir Stellar MLS.","Enlace copiado. Listo para compartir.","Copia este enlace personalizado.","Cerrar","Selecciona una localidad o código postal."],
    it:["Copia link MLS","Copia il link personalizzato prima di aprire Stellar MLS.","Link copiato. Pronto da condividere.","Copia questo link personalizzato.","Chiudi","Seleziona una località o un codice postale."],
    fr:["Copier le lien MLS","Copiez le lien personnalisé avant d’ouvrir Stellar MLS.","Lien copié. Prêt à partager.","Copiez ce lien personnalisé.","Fermer","Sélectionnez une ville ou un code postal."],
    pt:["Copiar link MLS","Copie o link personalizado antes de abrir o Stellar MLS.","Link copiado. Pronto para compartilhar.","Copie este link personalizado.","Fechar","Selecione uma cidade ou CEP."]
  };
  const lang=()=>strings[(document.documentElement.lang||"en").toLowerCase().split("-")[0]]||strings.en;
  function branded(value){
    try{
      const u=new URL(value);
      if(u.protocol!=="https:"||!["stellarmls.com","www.stellarmls.com"].includes(u.hostname)||!/^\/homes-for-sale\/[a-z0-9-]+\/?$/i.test(u.pathname))return null;
      u.searchParams.set("referrer",REF);
      return u.href;
    }catch(_){return null;}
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
  async function copy(value,button){
    const url=branded(value);if(!url){announce(lang()[5]);return;}
    try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(url);}
    catch(_){
      const input=document.createElement("textarea");input.value=url;input.readOnly=true;input.style.cssText="position:fixed;left:0;top:0;opacity:0;pointer-events:none";document.body.append(input);input.select();
      let ok=false;try{ok=document.execCommand("copy");}catch(_){}input.remove();button.focus();if(!ok){manualCopy(url);return;}
    }
    announce(lang()[2]);
  }
  function makeButton(getValue){
    const b=document.createElement("button");b.type="button";b.className="fc-mls-copy notranslate";b.innerHTML=glyph+"<span></span>";b.addEventListener("click",()=>copy(getValue(),b));return b;
  }
  function relabel(){
    document.querySelectorAll(".fc-mls-copy").forEach(b=>{b.querySelector("span").textContent=lang()[0];b.title=lang()[1];});
    document.querySelectorAll(".fc-mls-copy-hint").forEach(e=>{e.textContent=lang()[1];});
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
      body .fc-mls-form-share{display:flex;flex-direction:column;align-items:center;gap:5px;margin-top:9px}
      body .fc-mls-form-share .fc-mls-copy{width:100%!important;min-height:38px;font-size:12px!important}
      body .fc-mls-copy-hint{font:500 11px/1.5 Manrope,Arial,sans-serif;text-align:center;color:inherit;opacity:.9;margin:0}
      body .fc-mls-copy-toast{position:fixed;bottom:86px;left:50%;transform:translateX(-50%);z-index:2147483000;max-width:calc(100% - 32px);width:max-content;text-align:center;background:#12344a;color:white;border:1px solid #c9a66b;border-radius:9px;padding:12px 18px;font:700 13px/1.5 Manrope,Arial,sans-serif;box-shadow:0 4px 18px #0003}
      body .fc-mls-copy-toast[hidden]{display:none!important}
      body .fc-mls-copy-dialog{max-width:min(540px,94vw);width:100%;border:1px solid #b7965b;border-radius:10px;padding:20px;background:#fff;color:#183245}
      body .fc-mls-copy-dialog input{display:block;width:100%;margin:12px 0;padding:10px;border:1px solid #b9c4cb;border-radius:5px;font-size:14px}
      body .fc-mls-copy-dialog button{padding:9px 15px;background:#183245;color:#fff;border:0;border-radius:5px;cursor:pointer}
      @media(max-width:520px){body .fc-mls-copy{font-size:10px!important;padding:6px 7px!important}}
    `;document.head.append(style);
    document.querySelectorAll("a[href]").forEach(a=>{
      const url=branded(a.getAttribute("href"));if(!url||a.closest(".fc-mls-link-group"))return;
      a.href=url;
      const group=document.createElement("span");group.className="fc-mls-link-group";
      a.before(group);group.append(a,makeButton(()=>a.href));
    });
    document.querySelectorAll("form[data-fc-location-search]:not([data-fc-new-construction])").forEach(form=>{
      const opts=Array.from(form.querySelectorAll("option[value]"));if(!opts.some(o=>branded(o.value)))return;
      opts.forEach(o=>{const u=branded(o.value);if(u)o.value=u;});
      const getValue=()=>Array.from(form.querySelectorAll("select")).find(s=>!s.disabled&&!s.closest("[hidden]"))?.value;
      const share=document.createElement("div");share.className="fc-mls-form-share";const button=makeButton(getValue);
      const hint=document.createElement("p");hint.className="fc-mls-copy-hint notranslate";share.append(button,hint);form.append(share);
      function sync(){button.disabled=!branded(getValue());}
      form.addEventListener("change",()=>queueMicrotask(sync));sync();
    });
    relabel();window.addEventListener("siteLanguageChanged",relabel);new MutationObserver(relabel).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();