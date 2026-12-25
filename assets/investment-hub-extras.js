(function(){
 'use strict';
 const ids=['price','down','rent','vacancy','tax','insurance','hoa','maintenance','management','other','rate','years','closing','repairs'];
 const $=id=>document.getElementById('inv-'+id);
 const val=id=>Math.max(0,Number($(id)?.value)||0);
 const UI={
  en:{locale:'en-US',note:(b,a)=>'Baseline annual premium: '+b+'. Scenario premium: '+a+'. The difference flows directly into estimated annual operating expenses and cash flow.'},
  es:{locale:'es-US',note:(b,a)=>'Prima anual base: '+b+'. Prima del escenario: '+a+'. La diferencia impacta directamente los gastos operativos anuales estimados y el flujo de efectivo.'},
  it:{locale:'it-IT',note:(b,a)=>'Premio annuo di base: '+b+'. Premio dello scenario: '+a+'. La differenza confluisce direttamente nelle spese operative annue stimate e nel flusso di cassa.'},
  pt:{locale:'pt-BR',note:(b,a)=>'Prêmio anual base: '+b+'. Prêmio do cenário: '+a+'. A diferença reflete diretamente nas despesas operacionais anuais estimadas e no fluxo de caixa.'},
  fr:{locale:'fr-FR',note:(b,a)=>'Prime annuelle de base : '+b+'. Prime du scénario : '+a+'. La différence est intégrée directement aux dépenses d’exploitation annuelles estimées et au flux de trésorerie.'}
 };
 const lang=()=>{const c=(document.documentElement?.lang||'en').toLowerCase().split('-')[0];return UI[c]?c:'en';};
 const money=n=>new Intl.NumberFormat(UI[lang()].locale,{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
 const pct=n=>Number.isFinite(n)?n.toFixed(2)+'%':'N/A';
 function calc(insurance){
  const price=val('price'),down=Math.min(100,val('down'))/100,loan=price*(1-down),monthlyRate=val('rate')/1200,months=Math.max(1,val('years')*12);
  const payment=monthlyRate>0?loan*monthlyRate/(1-Math.pow(1+monthlyRate,-months)):loan/months;
  const income=val('rent')*12*(1-Math.min(100,val('vacancy'))/100);
  const expenses=val('tax')+insurance+val('hoa')+val('maintenance')+val('other')+income*Math.min(100,val('management'))/100;
  const noi=income-expenses;const debt=payment*12;const invested=price*down+val('closing')+val('repairs');
  return {price,income,expenses,noi,debt,invested,cashflow:noi-debt,cap:price?noi/price*100:NaN,coc:invested?(noi-debt)/invested*100:NaN};
 }
 function refresh(){
  const baseline=calc(val('insurance')),alternate=calc(val('scenario-insurance'));
  const t=UI[lang()];
  $('scenario-cashflow-change').textContent=(alternate.cashflow-baseline.cashflow>=0?'+':'−')+money(Math.abs(alternate.cashflow-baseline.cashflow));
  $('scenario-cap-rate').textContent=pct(alternate.cap);
  $('scenario-insurance-note').textContent=t.note(money(val('insurance')),money(val('scenario-insurance')));
 }
 if(![...ids,'scenario-insurance','scenario-cashflow-change','scenario-cap-rate','scenario-insurance-note','investment-report-print'].every(id=>$(id)))return;
 ids.forEach(id=>$(id).addEventListener('input',refresh));
 $('scenario-insurance').addEventListener('input',refresh);
 if(typeof MutationObserver==='function')new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 refresh();
})();
