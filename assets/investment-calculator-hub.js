(function(){
 'use strict';
 const ids=['price','down','rent','vacancy','tax','insurance','hoa','maintenance','management','other','rate','years','closing','repairs'];
 const $=id=>document.getElementById('inv-'+id);
 const outIds=['income','expenses','noi','cap','debt','cashflow','invested','coc'];
 if(![...ids,...outIds].every(id=>$(id)))return;
 const v=id=>Math.max(0,Number($(id)?.value)||0);
 const fmt=x=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(x);
 const pct=x=>Number.isFinite(x)?x.toFixed(2)+'%':'N/A';
 function update(){
  let price=v('price'),down=Math.min(100,v('down'))/100,rate=v('rate')/1200,months=Math.max(1,v('years')*12),loan=price*(1-down),payment=rate>0?loan*rate/(1-Math.pow(1+rate,-months)):loan/months;
  let income=v('rent')*12*(1-Math.min(100,v('vacancy'))/100);
  let expenses=v('tax')+v('insurance')+v('hoa')+v('maintenance')+v('other')+income*Math.min(100,v('management'))/100;
  let noi=income-expenses,debt=payment*12,invested=price*down+v('closing')+v('repairs');
  let gross=price?v('rent')*12/price*100:NaN,net=price?noi/price*100:NaN;
  if($('gross-yield')){$('gross-yield').textContent=pct(gross);$('net-yield').textContent=pct(net);if($('gross-bar'))$('gross-bar').style.width=Math.min(100,Math.max(0,gross||0)*6)+'%';if($('net-bar'))$('net-bar').style.width=Math.min(100,Math.max(0,net||0)*6)+'%';}
  let out={income:fmt(income),expenses:fmt(expenses),noi:fmt(noi),cap:price?pct(noi/price*100):'N/A',debt:fmt(debt),cashflow:fmt(noi-debt),invested:fmt(invested),coc:invested?pct((noi-debt)/invested*100):'N/A'};
  Object.keys(out).forEach(k=>$(k).textContent=out[k]);
 }
 ids.forEach(id=>$(id).addEventListener('input',update));
 update();
})();
