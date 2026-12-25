(function(){if(window.fcAskTino)return;
// One source of truth for visitor criteria and supported deterministic replies.
const CONTACT = Object.freeze({phone:'(941) 270-4877',tel:'tel:+19412704877',email:'sabatino@floridacostiera.com',buy:'https://floridacostiera.com/buy',form:'https://floridacostiera.com/contact#tell-us-your-plans'});
// Bounded detection of obvious secrets, not a complete personal-data classifier.
function sensitiveInput(text){
 if(typeof text!=='string')return false;
 if(/\b\d{3}[- ]\d{2}[- ]\d{4}\b/.test(text))return true;
 if(/\b(?:password|contrase[nñ]a|senha|ssn|social security(?: number)?|numero (?:de )?cuenta|account number|routing number|iban)\s*(?::|=|is\b|es\b|e\b|è\b|é\b)\s*\S+/i.test(text))return true;
 for(const match of text.matchAll(/\b(?:\d[ -]?){12,18}\d\b/g)){
  const digits=match[0].replace(/\D/g,'');if(digits.length<13||digits.length>19||/^(\d)\1+$/.test(digits))continue;
  let sum=0;for(let i=digits.length-1;i>=0;i--){let n=Number(digits[i]);if((digits.length-1-i)%2){n*=2;if(n>9)n-=9;}sum+=n;}
  if(sum%10===0)return true;
 }
 return false;
}
function sensitiveReply(lang='en'){
 return ({en:'Please remove identity, account or password details before sending. Ask Tino does not need them for an initial property question.',es:'Quita los datos de identidad, cuentas o contraseñas antes de enviar. Ask Tino no los necesita para una consulta inmobiliaria inicial.',it:'Rimuovi dati di identità, conti o password prima di inviare. Ask Tino non ne ha bisogno per una prima domanda immobiliare.',pt:'Remova dados de identidade, contas ou senhas antes de enviar. Ask Tino não precisa deles para uma consulta imobiliária inicial.',fr:'Veuillez retirer vos données d’identité, de compte ou vos mots de passe avant l’envoi. Ask Tino n’en a pas besoin pour une première question immobilière.'})[lang]||sensitiveReply('en');
}
const CITIES = /South Gulf Cove|Rotonda West|Port Charlotte|North Port|Punta Gorda(?: Isles)?|Boca Grande|Gasparilla Island|Cape Haze|Placida|Wellen Park|Englewood|Manasota Key|Venice|Sarasota|Siesta Key|Longboat Key|Nokomis|Casey Key/gi;
const POOL_NO = /senza piscina|sin piscina|without (?:a )?pool|sem piscina|sans piscine|non (?:voglio|desidero)(?: più)? (?:una |la )?piscina|no (?:quiero|deseo)(?: ya)? (?:una |la )?piscina|ne veux (?:plus |pas )?(?:de )?piscine|(?:don't|do not|no longer) want (?:a |the )?pool|(?:remove|drop) (?:the )?pool|(?:togli|rimuovi|quita|elimina|retira|retire) (?:la )?piscina/i;
const POOL_YES = /con (?:una )?piscina|with (?:a )?pool|and (?:a )?pool|y piscina|e piscina|com piscina|avec (?:une )?piscine|(?:voglio|desidero)(?: di nuovo)? (?:una |la )?piscina|(?:quiero|deseo)(?: de nuevo)? (?:una |la )?piscina|(?:want|add)(?: again)? (?:a |the )?pool/i;
const NUMBERS = {one:1,uno:1,una:1,un:1,une:1,two:2,dos:2,due:2,dois:2,duas:2,deux:2,three:3,tres:3,tre:3,'três':3,trois:3,four:4,cuatro:4,quattro:4,quatro:4,quatre:4,five:5,cinco:5,cinque:5,cinq:5,six:6,seis:6,sei:6};
function language(text, fallback='en') {
 if (/in English|en ingl[eé]s|in inglese|en anglais/i.test(text)) return 'en';
 if (/in italiano|en italiano|en italien/i.test(text)) return 'it';
 if (/in Spanish|en español|in spagnolo|en espagnol/i.test(text)) return 'es';
 if (/in Portuguese|em português|en portugués|en portugais/i.test(text)) return 'pt';
 if (/in French|en français|en francais|en francés|in francese|em francês/i.test(text)) return 'fr';
 if (/\b(bonjour|bonsoir|je cherche|je voudrais|je veux|j'ai|chambres?|piscine|maison|acheteur|vendeur|locataire|propriétaire|budget\s+de|résum(?:e|er|ez)|pr[eê]t\s+immobilier|hypoth[eè]que|construction\s+neuve|salle\s+de\s+bain)\b/i.test(text)) return 'fr';
 if (/\b(quero|você|orçamento|minha|mude|procuro|gostaria|resuma|quartos|contato|ligar|falar|entrar em|como posso|vocês|imóvel)\b/i.test(text)) return 'pt';
 if (/\b(cerco|vorrei|puoi|ricordi|riassumi|preferisco|mantieni|voglio|mio|città|mutuo|vendere)\b/i.test(text)) return 'it';
 if (/[¿¡]|\b(busco|quiero|puedo|recuerdas|presupuesto|resumen|comprar|vender|habitaciones|hipoteca)\b/i.test(text)) return 'es';
 if (/\b(procuro|gostaria|você|orçamento|lembra|resuma|quartos|mude|cidade|minha|apenas)\b/i.test(text)) return 'pt';
 if (/\b(looking|want|can you|summari[sz]e|remember|what|my|budget now|buy|sell|mortgage|remove|change)\b/i.test(text)) return 'en';
 return ['en','es','it','pt','fr'].includes(fallback) ? fallback : 'en';
}
function cleanCriteria(value={}) {
 const c={};
 if (!value || typeof value!=='object') return c;
 if (typeof value.city==='string' && (value.city.match(CITIES)||[]).some(city=>city.toLowerCase()===value.city.toLowerCase())) c.city=value.city;
 if(Array.isArray(value.cities)){
  const cities=[...new Set(value.cities.filter(v=>typeof v==='string'&&(v.match(CITIES)||[]).some(c=>c.toLowerCase()===v.toLowerCase())))].slice(0,6);
  if(cities.length>1){c.cities=cities;delete c.city;}else if(cities.length===1)c.city=cities[0];
 }
 if(Number.isInteger(value.garageSpaces)&&value.garageSpaces>0&&value.garageSpaces<=10)c.garageSpaces=value.garageSpaces;
 if(['yes','no','any'].includes(value.hoa))c.hoa=value.hoa;
 if(value.use==='mixed')c.use='mixed';
 if(Number.isInteger(value.personalUseMonths)&&value.personalUseMonths>0&&value.personalUseMonths<=12)c.personalUseMonths=value.personalUseMonths;
 if(['sell','invest','buy-sell'].includes(value.activity))c.activity=value.activity;
 if(['tenant','vacant'].includes(value.occupancy))c.occupancy=value.occupancy;
 if(['tenant','vacant'].includes(value.salePossession))c.salePossession=value.salePossession;
 if(Number.isInteger(value.leaseRemainingMonths)&&value.leaseRemainingMonths>0&&value.leaseRemainingMonths<=120)c.leaseRemainingMonths=value.leaseRemainingMonths;
 if(value.budgetAny===true)c.budgetAny=true;
 if (!c.budgetAny && typeof value.budget==='string' && /^\$[\d,.]+(?:\s*[km])?$/i.test(value.budget) && value.budget.length<25) c.budget=value.budget;
 if (Number.isInteger(Number(value.bedrooms)) && Number(value.bedrooms)>0 && Number(value.bedrooms)<=30) c.bedrooms=Number(value.bedrooms);
 if(Number.isFinite(value.bathrooms)&&value.bathrooms>0&&value.bathrooms<=20&&value.bathrooms*2%1===0)c.bathrooms=value.bathrooms;
 if(['space','extra-room'].includes(value.office))c.office=value.office;
 if(value.bathroomsRequired===true&&c.bathrooms)c.bathroomsRequired=true;
 if(['condo','house','townhouse','land'].includes(value.propertyType))c.propertyType=value.propertyType;
 if(['yes','no','any'].includes(value.pets))c.pets=value.pets;
 if(['yes','no','any'].includes(value.elevator))c.elevator=value.elevator;
 if(value.elevatorRequired===true&&c.elevator==='yes')c.elevatorRequired=true;
 if(c.pets!=='no'&&value.petType==='dog')c.petType='dog';
 if(value.petSize==='large'&&c.petType==='dog')c.petSize='large';
 if(Number.isInteger(value.assignedParkingSpaces)&&value.assignedParkingSpaces>0&&value.assignedParkingSpaces<=10)c.assignedParkingSpaces=value.assignedParkingSpaces;
 const cb=value.conditionalBudget;
 if(!c.budgetAny&&c.budget&&cb&&typeof cb==='object'&&typeof cb.amount==='string'&&/^\$[\d,.]+(?:\s*[km])?$/i.test(cb.amount)&&cb.amount.length<25&&Number.isInteger(cb.assignedParkingSpaces)&&cb.assignedParkingSpaces>0&&cb.assignedParkingSpaces<=10)c.conditionalBudget={amount:cb.amount,assignedParkingSpaces:cb.assignedParkingSpaces};
 if(value.accessibility==='wheelchair')c.accessibility='wheelchair';
 if(['yes','no'].includes(value.waterfront))c.waterfront=value.waterfront;
 if (['yes','no','any'].includes(value.pool)) c.pool=value.pool;
 return c;
}
function updateCriteria(previous, text) {
 const c=cleanCriteria(previous);
 if(/without waterfront|sin acceso al agua|senza accesso all.acqua|sem acesso a agua|sans acces a l.eau/i.test(text))c.waterfront='no';
 else if(/waterfront (?:home|house|property)|casa (?:frente al agua|con acceso al agua)|casa (?:sul waterfront|con accesso all.acqua)|casa com acesso a agua|maison au bord de l.eau/i.test(text))c.waterfront='yes';
 if(/wheelchair|silla de ruedas|sedia a rotelle|cadeira de rodas/i.test(text))c.accessibility='wheelchair';
 if(/busco|cerco|procuro|looking for|quiero|prefiero|preferisco|prefer|quero/i.test(text)){if(/terreno|\bland\b|\blot\b/i.test(text))c.propertyType='land';else if(/condomin|\bcondo\b/i.test(text))c.propertyType='condo';else if(/casa|house|home/i.test(text))c.propertyType='house';}
 if(/mascotas|pets|animali|animais/i.test(text)){if(/sin mascotas|no pets|senza animali|sem animais/i.test(text))c.pets='no';else if(/permita|permit|allowed|indispens|necesit|need|accept|ammess|aceit/i.test(text))c.pets='yes';}
 const cities=text.match(CITIES);
 if(cities?.length){
  const only=text.match(/(?:solamente|solo|only|soltanto|apenas)\s+(.+)/i)?.[1]?.match(CITIES);
  const excluded=[...text.matchAll(/(?:descarta|elimina|quita|exclude|remove|drop|escludi|exclua)\s+([A-Za-z ]+?)(?=\s+(?:y|and|e)\b|[.,;]|$)/gi)].flatMap(m=>m[1].match(CITIES)||[]);
  const add=/tambien|also|anche|tambem/i.test(text.normalize('NFD').replace(/[\u0300-\u036f]/g,''));
  const chosen=[...new Set(only||[...(add||excluded.length?(c.cities||[c.city].filter(Boolean)):[]),...cities].filter(v=>!excluded.some(x=>x.toLowerCase()===v.toLowerCase())))];
  delete c.city;delete c.cities;
  if(chosen.length>1)c.cities=chosen;else if(chosen.length===1)c.city=chosen[0];
 }
 const normalized=text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(/inquilino|tenant|conduttore|inquilino/.test(normalized)&&/vive|living|occupied|ocupad|dentro|in place|occupat/.test(normalized)&&!/sin inquilino|no tenant|senza inquilino|sem inquilino/.test(normalized))c.occupancy='tenant';
 if(/(?:vender|sell|vendere).{0,25}(?:con el inquilino|with (?:the )?tenant|con l.inquilino|com o inquilino)/.test(normalized))c.salePossession='tenant';
 if(/alquiler|lease|affitto|locacao/.test(normalized)&&/termina|ends?|scade|acaba/.test(normalized)){
  const term=normalized.match(/\b(\d{1,3}|ocho|eight|otto|oito|seis|six|sei|doce|twelve|dodici)\s*(?:meses|months|mesi)\b/);
  if(term)c.leaseRemainingMonths=({ocho:8,eight:8,otto:8,oito:8,seis:6,six:6,sei:6,doce:12,twelve:12,dodici:12})[term[1]]||Number(term[1]);
 }
 if(/ya no hay inquilino|ahora esta vacia|now vacant|no tenant remains|ora e vuota|agora esta vazio/.test(normalized)){c.occupancy='vacant';delete c.leaseRemainingMonths;}
 const parking=normalized.match(/\b(\d{1,2}|dos|two|due|dois|tres|three|tre)\s*(?:estacionamientos|assigned parking spaces|posti auto|vagas)(?:\s+asignados|\s+assegnati|\s+atribuidas)?/);
 const conditional=/solamente si|solo si|only if|solo se|apenas se/.test(normalized)&&parking&&/asignad|assigned|assegnat|atribuid/.test(normalized);
 if(parking&&!conditional)c.assignedParkingSpaces=NUMBERS[parking[1]]||Number(parking[1]);
 if(/ascensor|elevator|ascensore|elevador/.test(normalized)&&!/\?/.test(text)){
  if(/descarta.{0,40}sin ascensor|exclude.{0,40}without.{0,10}elevator|indispens|must.have|obbligator/.test(normalized)){c.elevator='yes';c.elevatorRequired=true;}
  else if(/sin ascensor|no elevator|senza ascensore|sem elevador/.test(normalized)){c.elevator='no';delete c.elevatorRequired;}
  else if(/con ascensor|with (?:an? )?elevator|con ascensore|com elevador/.test(normalized))c.elevator='yes';
 }
 if(/perro|\bdog\b|\bcane\b|cachorro/.test(normalized)&&/permita|permit|allowed|accett|aceit|con |with /.test(normalized)){c.pets='yes';c.petType='dog';if(/grande|large|big|grosso/.test(normalized))c.petSize='large';}
 const garage=normalized.match(/(?:garaje|garage|garagem).{0,12}\b(\d{1,2}|dos|two|due|dois|tres|three|tre)\s*(?:carros?|coches?|autos?|cars?)/);
 if(garage)c.garageSpaces=NUMBERS[garage[1]]||Number(garage[1]);
 if(/sin (?:asociacion|hoa)|no hoa|senza (?:associazione|hoa)|sem (?:associacao|hoa)/.test(normalized))c.hoa='no';
 else if(/con asociacion|with (?:an? )?hoa|com associacao|con associazione/.test(normalized))c.hoa='yes';
 if(/alquil|rent|affitt|loca/.test(normalized)&&/personal|own use|uso proprio/.test(normalized)){
  c.use='mixed';const months=normalized.match(/\b(\d{1,2}|dos|two|due|dois|tres|three|tre)\s*(?:meses?|months?|mesi)\b/);if(months)c.personalUseMonths=NUMBERS[months[1]]||Number(months[1]);
 }
 const calculation=/calcul|cuota mensual|monthly payment|rata mensile|pagamento mensal|down payment|anticipo|net proceeds/.test(normalized);
 if(!calculation){
  if(/(?:quiero comprar|want to buy|voglio comprare|quero comprar).{0,90}(?:antes de vender|before selling|prima di vendere|antes de vender)/.test(normalized))c.activity='buy-sell';
  else if(/(?:quiero|voy a|want to|planning to|voglio|vorrei|quero|pretendo)\s+(?:vender|sell|vendere)|^vendo\b/.test(normalized)){c.activity='sell';delete c.budget;delete c.budgetAny;}
  else if(/invertir|investir|investire|\binvest\b/.test(normalized))c.activity='invest';
  else if(/comprar|acquistare|\bbuy\b|cerco|busco|looking for|procuro/.test(normalized))delete c.activity;
  const budgetContext=/\b(?:i have|tengo|ho|tenho|j.ai)\s+\$[\d,.]+|budget|presupuesto|orcamento|price range|limite|limit|subir (?:hasta|a)|aumentar|increase|raise|invertir|investir|investire|\binvest\b/.test(normalized)||/busco|cerco|procuro|looking for|searching for/.test(normalized)||/^\s*\$[\d.,]+\s*[km]?\s*$/i.test(text);
  if(/(?:remove|clear|drop|quita|elimina|togli|rimuovi|remova).{0,25}(?:budget|presupuesto|orcamento)|(?:sin limite|sem limite|senza limite|no limit).{0,25}(?:budget|presupuesto|orcamento)|(?:budget|presupuesto|orcamento).{0,25}(?:sin limite|sem limite|senza limite|no limit)/.test(normalized)){delete c.budget;delete c.conditionalBudget;c.budgetAny=true;}
  else if(budgetContext&&c.activity!=='sell'){
   const amounts=[...text.matchAll(/\$\s*\d[\d.,]*(?:\s*[kKmM]\b)?/g)];
   if(amounts.length===1){
    const amount=amounts[0][0].replace(/\s/g,'').replace(/[.,]$/,'');
    if(conditional&&c.budget)c.conditionalBudget={amount,assignedParkingSpaces:NUMBERS[parking[1]]||Number(parking[1])};
    else{c.budget=amount;delete c.budgetAny;delete c.conditionalBudget;}
   }
   else if(!/euros?|reais|pounds?|sterline/.test(normalized)){
    const scaled=normalized.match(/\b(\d+(?:[.,]\d+)?)\s*(mil(?:a)?|thousand|millon(?:es)?|milion[ei]|million)\b/);
    const words={cien:100,doscientos:200,trescientos:300,cuatrocientos:400,quinientos:500,seiscientos:600,setecientos:700,ochocientos:800,novecientos:900};
    const written=normalized.match(/\b(cien|doscientos|trescientos|cuatrocientos|quinientos|seiscientos|setecientos|ochocientos|novecientos)\s+mil\b/);
    if(scaled){c.budget='$'+Number(Number(scaled[1].replace(',','.'))*(/millon|milion|million/.test(scaled[2])?1000000:1000));delete c.budgetAny;}
    else if(written){c.budget='$'+words[written[1]]*1000;delete c.budgetAny;}
   }
  }
 }
 let rooms=text.match(/\b(\d{1,2}|one|uno|una|un|two|dos|due|dois|duas|three|tres|tre|três|four|cuatro|quattro|quatro|five|cinco|cinque|six|seis|sei)\s*(?:bedrooms?|beds?|BR\b|habitaciones?|dormitorios?|camere(?: da letto)?|quartos?)\b/i);
 if(rooms&&/oficina|office|ufficio|escritorio/i.test(text.slice(Math.max(0,rooms.index-45),rooms.index))&&/adicional|additional|extra|aggiuntiv/i.test(text.slice(rooms.index)))rooms=null;
 const baths=normalized.match(/\b(\d{1,2}(?:[.,]5)?|one|un|uno|two|dos|due|dois|three|tres|tre|four|cuatro|quattro)\s*(?:banos?|bathrooms?|baths?|bagni|banheiros?)\b/);
 if(baths)c.bathrooms=NUMBERS[baths[1]]||Number(baths[1].replace(',','.'));
 if(/banos?|bathrooms?|bagni|banheiros?/.test(normalized)&&/indispens|essential|must.have|obligatori/.test(normalized)&&c.bathrooms)c.bathroomsRequired=true;
 if(/banos?|bathrooms?|bagni|banheiros?/.test(normalized)&&/negociable|flexible|optional|opzional|opcional/.test(normalized))delete c.bathroomsRequired;
 if(/oficina|office|ufficio|escritorio/.test(normalized))c.office=/habitacion adicional|extra (?:bed)?room|additional (?:bed)?room|camera aggiuntiva|quarto adicional/.test(normalized)?'extra-room':'space';
 const replacement=text.match(/\b(\d{1,2}|one|uno|una|un|two|dos|due|dois|three|tres|tre|four|cuatro|quattro)\s+(?:ser[ií]a|would be|sarebbe)\s+(?:suficiente|enough|sufficiente)/i);
 if(replacement&&(rooms||c.bedrooms))c.bedrooms=NUMBERS[replacement[1].toLowerCase()]||Number(replacement[1]);
 else if(rooms) c.bedrooms=NUMBERS[rooms[1].toLowerCase()]||Number(rooms[1]);
 if(/(?:pool|piscina).{0,25}(?:ya no es necesaria|no es necesaria|no longer (?:needed|required)|non e necessaria|nao e necessaria)/.test(normalized))c.pool='any';
 else if(/(?:pool|piscina).{0,20}(?:indifferente|indiferente|no preference)|(?:indifferente|indiferente|no preference).{0,20}(?:pool|piscina)/i.test(text)) c.pool='any';
 else if(POOL_NO.test(text)) c.pool='no';
 else if(POOL_YES.test(text)) c.pool='yes';
 return cleanCriteria(c);
}
const COPY={
 en:{city:'City',budget:'Budget',bedrooms:'Bedrooms',pool:'Pool',yes:'yes',no:'no',any:'no preference',summary:'Current criteria',missing:'I do not have those details in this conversation yet. Please share the city, budget and preferences.',search:'I can help you organize your search. Availability, addresses and prices must be verified with Sabatino. Explore buying options: ',contact:'Contact Sabatino Campilii, Realtor® with LoKation® Real Estate.',form:'Contact form',email:'Email',phone:'Phone',virtual:'I cannot book or confirm a visit. Send Sabatino your preferred date, time and time zone using the contact form. He can confirm availability and arrange a virtual tour.',guarantee:'I cannot guarantee a sale price or a selling deadline. These depend on the property, pricing, market conditions and the offers received.',mortgage:'You can generally sell a home even if you still have a mortgage. Start by requesting a payoff statement from your loan servicer for the expected payoff date; it can differ from the balance on your monthly statement. Then review an estimated sale price and selling costs with Sabatino to estimate what would remain. Sale proceeds normally pay off the mortgage at closing. If they will not cover the debt and costs, discuss the shortfall with the servicer before proceeding. Do not share account numbers or loan documents here.',before:'Before commissions and expenses',final:'Actual closing costs and adjustments still need to be deducted.',shortfall:'The price would not cover the mortgage; the shortfall and selling costs must be resolved.',error:'The assistant is temporarily unavailable. Please try again or contact Sabatino: ',long:'Please split your question into shorter messages.'},
 es:{city:'Ciudad',budget:'Presupuesto',bedrooms:'Habitaciones',pool:'Piscina',yes:'sí',no:'no',any:'sin preferencia',summary:'Criterios actuales',missing:'Todavía no tengo esos datos en esta conversación. Indícame la ciudad, el presupuesto y tus preferencias.',search:'Puedo ayudarte a organizar la búsqueda. Sabatino debe verificar disponibilidad, direcciones y precios. Ver opciones de compra: ',contact:'Contacta a Sabatino Campilii, Realtor® de LoKation® Real Estate.',form:'Formulario',email:'Correo',phone:'Teléfono',virtual:'No puedo reservar ni confirmar una visita. Envía a Sabatino la fecha, la hora y la zona horaria que prefieres mediante el formulario. Él podrá confirmar disponibilidad y coordinar una visita virtual.',guarantee:'No puedo garantizar un precio de venta ni un plazo. Dependen de la propiedad, el precio, las condiciones del mercado y las ofertas recibidas.',mortgage:'Normalmente puedes vender aunque todavía tengas hipoteca. Empieza solicitando al administrador de tu préstamo un saldo de cancelación (payoff) para la fecha prevista; puede ser distinto del saldo de tu estado de cuenta. Después, revisa con Sabatino un precio estimado de venta y los gastos para calcular cuánto quedaría. La hipoteca normalmente se paga al cierre con los fondos de la venta. Si no alcanzan para la deuda y los gastos, consulta la diferencia con el prestamista antes de avanzar. No compartas aquí números de cuenta ni documentos del préstamo.',before:'Antes de comisiones y gastos',final:'Todavía deben descontarse los gastos y ajustes reales del cierre.',shortfall:'El precio no cubriría la hipoteca; habría que resolver la diferencia y los gastos.',error:'El asistente no está disponible temporalmente. Inténtalo de nuevo o contacta a Sabatino: ',long:'Divide tu consulta en mensajes más cortos.'},
 it:{city:'Città',budget:'Budget',bedrooms:'Camere da letto',pool:'Piscina',yes:'sì',no:'no',any:'indifferente',summary:'Criteri attuali',missing:'Non ho ancora questi dati in questa conversazione. Indicami città, budget e preferenze.',search:'Posso aiutarti a organizzare la ricerca. Sabatino deve verificare disponibilità, indirizzi e prezzi. Esplora le opzioni di acquisto: ',contact:'Contatta Sabatino Campilii, Realtor® con LoKation® Real Estate.',form:'Modulo',email:'Email',phone:'Telefono',virtual:'Non posso prenotare o confermare una visita. Invia a Sabatino la data, l’ora e il fuso orario desiderati tramite il modulo. Potrà confermare la disponibilità e organizzare una visita virtuale.',guarantee:'Non posso garantire un prezzo di vendita o una scadenza. Dipendono dall’immobile, dal prezzo, dal mercato e dalle offerte ricevute.',mortgage:'Normalmente puoi vendere anche con un mutuo ancora aperto. Inizia chiedendo al gestore del mutuo il conteggio di estinzione alla data prevista: può differire dal saldo dell’estratto conto. Poi esamina con Sabatino un prezzo di vendita indicativo e le spese per stimare il ricavato netto. Il mutuo viene normalmente estinto al rogito con il ricavato della vendita. Se non copre debito e spese, chiarisci la differenza con il finanziatore prima di procedere. Non condividere qui numeri di conto o documenti del mutuo.',before:'Prima delle commissioni e delle spese',final:'Restano da detrarre le spese e i conguagli effettivi.',shortfall:'Il prezzo non coprirebbe il mutuo; occorre risolvere la differenza e le spese.',error:'L’assistente non è temporaneamente disponibile. Riprova o contatta Sabatino: ',long:'Dividi la richiesta in messaggi più brevi.'},
 pt:{city:'Cidade',budget:'Orçamento',bedrooms:'Quartos',pool:'Piscina',yes:'sim',no:'não',any:'sem preferência',summary:'Critérios atuais',missing:'Ainda não tenho esses dados nesta conversa. Informe a cidade, o orçamento e suas preferências.',search:'Posso ajudar a organizar a busca. Sabatino deve verificar disponibilidade, endereços e preços. Ver opções de compra: ',contact:'Contate Sabatino Campilii, Realtor® da LoKation® Real Estate.',form:'Formulário',email:'Email',phone:'Telefone',virtual:'Não posso reservar ou confirmar uma visita. Envie a Sabatino a data, o horário e o fuso horário desejados pelo formulário. Ele poderá confirmar a disponibilidade e organizar uma visita virtual.',guarantee:'Não posso garantir um preço ou prazo de venda. Dependem do imóvel, preço, mercado e ofertas recebidas.',mortgage:'Normalmente é possível vender mesmo com financiamento em aberto. Comece solicitando ao administrador do empréstimo o valor de quitação para a data prevista; ele pode diferir do saldo do extrato. Depois, analise com Sabatino um preço de venda estimado e as despesas para estimar o valor líquido. A dívida normalmente é quitada no fechamento com os recursos da venda. Se não cobrirem a dívida e as despesas, esclareça a diferença com o credor antes de prosseguir. Não compartilhe números de conta ou documentos do empréstimo aqui.',before:'Antes de comissões e despesas',final:'Ainda é necessário descontar os custos e ajustes reais.',shortfall:'O preço não cobriria a dívida; a diferença e os custos precisam ser resolvidos.',error:'O assistente está temporariamente indisponível. Tente novamente ou contate Sabatino: ',long:'Divida a consulta em mensagens mais curtas.'},
 fr:{city:'Ville',budget:'Budget',bedrooms:'Chambres',pool:'Piscine',yes:'oui',no:'non',any:'sans préférence',summary:'Critères actuels',missing:'Je n’ai pas encore ces informations dans cette conversation. Indiquez la ville, le budget et vos préférences.',search:'Je peux vous aider à organiser votre recherche. Sabatino doit vérifier la disponibilité, les adresses et les prix. Voir les options d’achat : ',contact:'Contactez Sabatino Campilii, Realtor® chez LoKation® Real Estate.',form:'Formulaire de contact',email:'Courriel',phone:'Téléphone',virtual:'Je ne peux pas réserver ni confirmer une visite. Envoyez à Sabatino la date, l’heure et le fuseau horaire souhaités via le formulaire. Il pourra confirmer la disponibilité et organiser une visite virtuelle.',guarantee:'Je ne peux garantir ni prix de vente ni délai. Ils dépendent du bien, du prix, du marché et des offres reçues.',mortgage:'Vous pouvez généralement vendre un bien même avec un prêt hypothécaire en cours. Commencez par demander au gestionnaire du prêt le solde de remboursement (payoff) à la date prévue ; il peut différer du solde du relevé mensuel. Analysez ensuite avec Sabatino un prix de vente estimé et les frais pour estimer le produit net. Le prêt est normalement remboursé à la clôture avec le produit de la vente. Si cela ne couvre pas la dette et les frais, clarifiez l’écart avec le prêteur avant d’avancer. Ne partagez pas de numéros de compte ni de documents de prêt ici.',before:'Avant commissions et frais',final:'Les frais réels de clôture et ajustements restent à déduire.',shortfall:'Le prix ne couvrirait pas le prêt ; l’écart et les frais doivent être résolus.',error:'L’assistant est temporairement indisponible. Réessayez ou contactez Sabatino : ',long:'Veuillez diviser votre question en messages plus courts.'}
};
const copy=lang=>COPY[lang]||COPY.en;
function criteriaText(state,lang='en',only) {
 const c=cleanCriteria(state),t=copy(lang),parts=[];
 if(!only&&c.waterfront)parts.push(({en:'Waterfront',es:'Frente al agua',it:'Accesso all’acqua',pt:'Frente à água',fr:'Bord de l’eau'}[lang])+': '+t[c.waterfront]);
 if(!only&&c.cities)parts.push(({en:'Cities to consider',es:'Ciudades a considerar',it:'Città da considerare',pt:'Cidades a considerar',fr:'Villes envisagées'}[lang]||'Cities')+': '+c.cities.join(' / '));
 if(!only&&c.garageSpaces)parts.push(({en:'Garage spaces',es:'Garaje para carros',it:'Posti auto in garage',pt:'Vagas na garagem',fr:'Places de garage'}[lang]||'Garage spaces')+': '+c.garageSpaces);
 if(!only&&c.hoa)parts.push(({en:'Association',es:'Asociación',it:'Associazione',pt:'Associação',fr:'Association (HOA)'}[lang]||'Association')+': '+t[c.hoa]);
 if(!only&&c.use==='mixed')parts.push(({en:'Use: rental and personal',es:'Uso: alquiler y personal',it:'Uso: affitto e personale',pt:'Uso: aluguel e pessoal',fr:'Usage : location et personnel'}[lang]||'Use: rental and personal')+(c.personalUseMonths?' ('+c.personalUseMonths+' '+({en:'personal-use months per year',es:'meses de uso personal al año',it:'mesi personali all’anno',pt:'meses pessoais por ano',fr:'mois d’usage personnel par an'}[lang]||'months')+')':''));
 if(!only&&c.propertyType)parts.push(({en:{condo:'Property: condominium',house:'Property: house',townhouse:'Property: townhouse',land:'Property: land'},es:{condo:'Tipo: condominio',house:'Tipo: casa',townhouse:'Tipo: townhouse',land:'Tipo: terreno'},it:{condo:'Tipo: condominio',house:'Tipo: casa',townhouse:'Tipo: villetta a schiera',land:'Tipo: terreno'},pt:{condo:'Tipo: condomínio',house:'Tipo: casa',townhouse:'Tipo: sobrado',land:'Tipo: terreno'},fr:{condo:'Type : appartement / condo',house:'Type : maison',townhouse:'Type : maison de ville',land:'Type : terrain'}}[lang]||{})[c.propertyType]);
 if(!only&&c.pets)parts.push(({en:'Pets',es:'Mascotas',it:'Animali domestici',pt:'Animais de estimação',fr:'Animaux'}[lang]||'Pets')+': '+t[c.pets]);
 if(!only&&c.elevator)parts.push(({es:'Ascensor',en:'Elevator',it:'Ascensore',pt:'Elevador',fr:'Ascenseur'}[lang])+': '+t[c.elevator]+(c.elevatorRequired?' ('+({es:'indispensable incluso en planta baja',en:'required even on the ground floor',it:'indispensabile anche al piano terra',pt:'indispensável mesmo no térreo',fr:'indispensable même au rez-de-chaussée'}[lang])+')':''));
 if(!only&&c.petType)parts.push(({es:'Mascota prevista: perro',en:'Intended pet: dog',it:'Animale previsto: cane',pt:'Animal previsto: cachorro',fr:'Animal prévu : chien'}[lang])+(c.petSize==='large'?' '+({es:'grande',en:'large',it:'grande',pt:'grande',fr:'de grande taille'}[lang]):''));
 if(!only&&c.assignedParkingSpaces)parts.push(({es:'Estacionamientos asignados requeridos',en:'Required assigned parking spaces',it:'Posti auto assegnati richiesti',pt:'Vagas atribuídas necessárias',fr:'Places de stationnement attribuées requises'}[lang])+': '+c.assignedParkingSpaces);
 if(!only&&c.conditionalBudget)parts.push(({es:'Presupuesto ampliado: hasta ',en:'Extended budget: up to ',it:'Budget esteso: fino a ',pt:'Orçamento ampliado: até ',fr:'Budget élargi : jusqu’à '}[lang])+c.conditionalBudget.amount+({es:' solamente con ',en:' only with ',it:' solo con ',pt:' somente com ',fr:' uniquement avec '}[lang])+c.conditionalBudget.assignedParkingSpaces+({es:' estacionamientos asignados; sin esa condición se mantiene el presupuesto base',en:' assigned parking spaces; otherwise the base budget remains',it:' posti auto assegnati; altrimenti resta il budget base',pt:' vagas atribuídas; caso contrário permanece o orçamento base',fr:' places de stationnement attribuées ; sinon le budget de base reste applicable'}[lang]));
 if(c.activity&&c.activity!=='buy-sell')parts.push(({en:{sell:'Goal: sell',invest:'Goal: invest'},es:{sell:'Objetivo: vender',invest:'Objetivo: invertir'},it:{sell:'Obiettivo: vendere',invest:'Obiettivo: investire'},pt:{sell:'Objetivo: vender',invest:'Objetivo: investir'},fr:{sell:'Objectif : vendre',invest:'Objectif : investir'}}[lang]||{sell:'Goal: sell',invest:'Goal: invest'})[c.activity]);
 if(!only&&c.activity==='buy-sell')parts.push(({es:'Objetivo: comprar antes de vender',en:'Goal: buy before selling',it:'Obiettivo: comprare prima di vendere',pt:'Objetivo: comprar antes de vender',fr:'Objectif : acheter avant de vendre'}[lang]));
 if(!only&&c.occupancy==='tenant')parts.push(({es:'Ocupación actual: con inquilino',en:'Current occupancy: tenant',it:'Occupazione attuale: inquilino',pt:'Ocupação atual: inquilino',fr:'Occupation actuelle : locataire'}[lang]));
 if(!only&&c.occupancy==='vacant')parts.push(({es:'Ocupación actual indicada: vacía',en:'Stated current occupancy: vacant',it:'Occupazione attuale indicata: vuota',pt:'Ocupação atual informada: vazio',fr:'Occupation actuelle indiquée : libre'}[lang]));
 if(!only&&c.leaseRemainingMonths)parts.push(({es:'Plazo restante de alquiler indicado',en:'Stated remaining lease months',it:'Mesi residui di affitto indicati',pt:'Meses restantes de locação informados',fr:'Mois de bail restants indiqués'}[lang])+': '+c.leaseRemainingMonths+({es:' meses',en:'',it:'',pt:'',fr:' mois'}[lang]));
 if(!only&&c.salePossession==='tenant')parts.push(({es:'Entrega prevista: con inquilino; no se ha acordado entrega vacía',en:'Intended possession: tenant in place; vacant delivery not agreed',it:'Consegna prevista: con inquilino; consegna libera non concordata',pt:'Entrega prevista: com inquilino; entrega desocupada não acordada',fr:'Livraison prévue : avec locataire ; remise libre non convenue'}[lang]));
 if(c.budgetAny)parts.push(({en:'No maximum budget specified',es:'Sin presupuesto máximo indicado',it:'Nessun budget massimo indicato',pt:'Sem orçamento máximo informado',fr:'Aucun budget maximal indiqué'})[lang]||'No maximum budget specified');
 if(c.accessibility)parts.push(({en:'Accessibility: wheelchair access',es:'Accesibilidad: silla de ruedas',it:'Accessibilità: sedia a rotelle',pt:'Acessibilidade: cadeira de rodas',fr:'Accessibilité : fauteuil roulant'})[lang]||'Accessibility: wheelchair access');
 for(const key of ['city','budget','bedrooms','pool']) if((!only||key===only)&&c[key]!==undefined) parts.push((key==='budget'&&c.conditionalBudget?({es:'Presupuesto base',en:'Base budget',it:'Budget base',pt:'Orçamento base',fr:'Budget de base'}[lang]):t[key])+': '+(key==='pool'?t[c[key]]:c[key]));
 if(!only&&c.bathrooms)parts.push(({es:'Baños',en:'Bathrooms',it:'Bagni',pt:'Banheiros',fr:'Salles de bain'}[lang])+': '+c.bathrooms+(c.bathroomsRequired?' ('+({es:'indispensables',en:'required',it:'indispensabili',pt:'indispensáveis',fr:'indispensables'}[lang])+')':''));
 if(!only&&c.office)parts.push(({es:'Oficina: '+(c.office==='extra-room'?'puede ser una habitación adicional':'espacio deseado'),en:'Office: '+(c.office==='extra-room'?'an extra room is acceptable':'space requested'),it:'Ufficio: '+(c.office==='extra-room'?'va bene una camera aggiuntiva':'spazio richiesto'),pt:'Escritório: '+(c.office==='extra-room'?'pode ser um quarto adicional':'espaço desejado'),fr:'Bureau : '+(c.office==='extra-room'?'une chambre supplémentaire convient':'espace souhaité')}[lang]));
 return parts.length ? (only?'':t.summary+': ')+parts.join('. ')+'.' : t.missing;
}
function money(raw) {
 let s=raw.replace(/[$\s]/g,'');const suffix=s.match(/[km]$/i)?.[0];if(suffix)s=s.slice(0,-1);
 if(/^\d{1,3}(?:[.,]\d{3})+$/.test(s))s=s.replace(/[.,]/g,'');else s=s.replace(/,/g,'');
 return Number(s)*(suffix?.toLowerCase()==='k'?1000:suffix?.toLowerCase()==='m'?1000000:1);
}
function monthlyPrincipalInterest(principal,annualPercent,years){
 if(!Number.isFinite(principal)||principal<=0||!Number.isFinite(annualPercent)||annualPercent<0||annualPercent>100||!Number.isInteger(years)||years<1||years>50)return null;
 const n=years*12,r=annualPercent/1200;return r===0?principal/n:principal*r/(1-Math.pow(1+r,-n));
}
function calculationReply(message,lang){
 const amounts=[...message.matchAll(/\$\s*\d[\d.,]*(?:\s*[kKmM]\b)?/g)].map(m=>money(m[0]));
 const rates=[...message.matchAll(/(\d+(?:[.,]\d+)?)\s*%/g)].map(m=>Number(m[1].replace(',','.')));
 const fmt=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
 if(/down payment|anticipo|entrada|enganche|apport/i.test(message)&&/calcul|cu[aá]nto|how much|quanto|combien/i.test(message)){
  if(amounts.length!==1||rates.length!==1||rates[0]<0||rates[0]>100)return {en:'Please provide the purchase price and down-payment percentage.',es:'Indica el precio de compra y el porcentaje de anticipo.',it:'Indica il prezzo di acquisto e la percentuale di anticipo.',pt:'Informe o preço de compra e o percentual de entrada.',fr:'Indiquez le prix d’achat et le pourcentage d’apport.'}[lang];
  const down=amounts[0]*rates[0]/100,loan=amounts[0]-down;
  return {en:'Down payment',es:'Anticipo',it:'Anticipo',pt:'Entrada',fr:'Apport initial'}[lang]+': '+fmt(amounts[0])+' × '+rates[0]+'% = '+fmt(down)+'. '+{en:'Loan before fees',es:'Préstamo antes de gastos',it:'Mutuo prima delle spese',pt:'Empréstimo antes das despesas',fr:'Prêt avant frais'}[lang]+': '+fmt(loan)+'.';
 }
 if(/monthly payment|cuota mensual|pago mensual|rata mensile|pagamento mensal|mensualit[eé]/i.test(message)){
  const years=message.match(/(\d{1,2})\s*(?:years?|a[nñ]os?|anni|anos?|ans?)\b/i);
  if(amounts.length!==1||rates.length!==1||!years||!/loan|pr[eé]stamo|mutuo|empr[eé]stimo|hipoteca|mortgage|pr[eê]t|hypoth[eè]que/i.test(message))return {en:'Provide the loan principal, annual interest rate and term in years. The calculation will cover principal and interest only.',es:'Indica el importe del préstamo, el interés anual y el plazo en años. El cálculo cubrirá solo capital e intereses.',it:'Indica l’importo del mutuo, il tasso annuo e la durata in anni. Il calcolo includerà solo capitale e interessi.',pt:'Informe o valor do empréstimo, a taxa anual e o prazo em anos. O cálculo incluirá apenas principal e juros.',fr:'Indiquez le montant du prêt, le taux annuel et la durée en années. Le calcul couvrira uniquement le capital et les intérêts.'}[lang];
  const payment=monthlyPrincipalInterest(amounts[0],rates[0],Number(years[1]));if(payment===null)return copy(lang).long;
  return {en:'Fixed-rate assumption. Monthly principal and interest',es:'Supuesto: tasa fija. Capital e intereses mensuales',it:'Ipotesi: tasso fisso. Capitale e interessi mensili',pt:'Hipótese: taxa fixa. Principal e juros mensais',fr:'Hypothèse : taux fixe. Capital et intérêts mensuels'}[lang]+': '+fmt(payment)+'. '+{en:'Inputs',es:'Datos',it:'Dati',pt:'Dados',fr:'Données'}[lang]+': '+fmt(amounts[0])+', '+rates[0]+'%, '+years[1]+' '+{en:'years',es:'años',it:'anni',pt:'anos',fr:'ans'}[lang]+'. '+{en:'Excludes taxes, insurance, HOA, PMI and fees; not a lender quote.',es:'Excluye impuestos, seguro, HOA, PMI y cargos; no es una oferta de préstamo.',it:'Esclude imposte, assicurazione, HOA, PMI e spese; non è un’offerta di mutuo.',pt:'Exclui impostos, seguro, HOA, PMI e taxas; não é uma oferta de empréstimo.',fr:'Hors impôts, assurance, HOA, PMI et frais ; ce n’est pas une offre de prêt.'}[lang];
 }
 return null;
}
function knownReply(message,state,lang='en') {
 const t=copy(lang);
 if(/indispens|essential|required|obbligator/.test(message)&&/flexib|flessib/.test(message))return criteriaText(state,lang)+'\n\n'+({
 es:(state.bathroomsRequired?'Indispensable confirmado: '+state.bathrooms+' baños. ':'No has marcado requisitos indispensables. ')+(state.office==='extra-room'?'Flexibilidad confirmada: la oficina puede resolverse con una habitación adicional; no has dicho que sea opcional. ':'')+'Los demás criterios indicados no se han marcado como negociables. '+(state.office?'Falta aclarar: ¿la oficina debe ser adicional a las habitaciones indicadas o puede ocupar una de ellas?':'¿Qué otros criterios son indispensables o negociables?'),
 en:(state.bathroomsRequired?'Confirmed requirement: '+state.bathrooms+' bathrooms. ':'No must-have requirements confirmed. ')+(state.office==='extra-room'?'Confirmed flexibility: an extra room may serve as the office; you have not said the office is optional. ':'')+'Other stated criteria have not been marked negotiable. '+(state.office?'Should the office be additional to the stated bedrooms or may it occupy one of them?':'Which other criteria are required or flexible?'),
 it:(state.bathroomsRequired?'Requisito confermato: '+state.bathrooms+' bagni. ':'Nessun requisito indispensabile confermato. ')+(state.office==='extra-room'?'Flessibilità: una camera aggiuntiva può essere l’ufficio; non hai detto che sia facoltativo. ':'')+'Gli altri criteri non sono stati dichiarati negoziabili. '+(state.office?'L’ufficio deve essere aggiuntivo alle camere indicate o può occuparne una?':'Quali altri criteri sono indispensabili o flessibili?'),
 pt:(state.bathroomsRequired?'Requisito confirmado: '+state.bathrooms+' banheiros. ':'Nenhum requisito indispensável confirmado. ')+(state.office==='extra-room'?'Flexibilidade: um quarto adicional pode servir de escritório; você não disse que é opcional. ':'')+'Os demais critérios não foram declarados negociáveis. '+(state.office?'O escritório deve ser adicional aos quartos indicados ou pode ocupar um deles?':'Quais outros critérios são indispensáveis ou flexíveis?'),
 fr:(state.bathroomsRequired?'Exigence confirmée : '+state.bathrooms+' salles de bain. ':'Aucune exigence indispensable confirmée. ')+(state.office==='extra-room'?'Flexibilité : une chambre supplémentaire peut servir de bureau ; vous n’avez pas indiqué qu’il était facultatif. ':'')+'Les autres critères n’ont pas été déclarés négociables. '+(state.office?'Le bureau doit-il s’ajouter aux chambres indiquées ou peut-il en occuper une ?':'Quels autres critères sont indispensables ou flexibles ?')
 }[lang]);
 if(/prepar|draft|redact/.test(message.toLowerCase())&&/resum|summary|riepilog/.test(message.toLowerCase())&&/sabatino/i.test(message))return ({en:'Draft for you to copy and send; I have not sent it.\n\nHello Sabatino,\nHere are the preferences I have shared:\n',es:'Borrador para que lo copies y envíes; no lo he enviado.\n\nHola, Sabatino:\nEstos son los requisitos que he indicado:\n',it:'Bozza da copiare e inviare; non l’ho inviata.\n\nCiao Sabatino,\nEcco le preferenze indicate:\n',pt:'Rascunho para copiar e enviar; não o enviei.\n\nOlá Sabatino,\nEstas são minhas preferências:\n',fr:'Brouillon à copier et envoyer ; je ne l’ai pas envoyé.\n\nBonjour Sabatino,\nVoici les préférences que j’ai indiquées :\n'}[lang]||'Draft:\n')+criteriaText(state,lang);
 const recallExplicit=/\b(ricordi|ricorda|recuerdas|recuerda|remember|lembra|rappelles?)\b|(?:qual|what|cu[aá]l|quel).{0,40}(?:mio|my|mi |meu|mon ).{0,15}(?:budget|presupuesto|orçamento)/i.test(message);
 const recallWord=/\b(summari[sz]e|summary|resumen|resume|resuma|riassumi|riassumere|riepilogo|riepilogare|riepiloghi|r[eé]sum[eé]|r[eé]sumer)\b/i.test(message);
 const topicSummary=/\b(condo|condomini\w*|hoa|escrow|apr|pmi|closing|cierre|impuest\w*|tax\w*|impost\w*|ley\w*|law\w*|statut\w*|contrat\w*|contract\w*|segur\w*|insur\w*|assicur\w*|flood|inund\w*|alluv\w*|diferenc\w*|difference\w*|differenz\w*|compar\w*|cost\w*|gast\w*|spes\w*|hipotec\w*|mortgage|mutu\w*|rotonda|venice|englewood|port charlotte|punta gorda|sarasota|wellen|nokomis|boca grande|cape haze|placida|siesta key|longboat|north port|1031|firpta|radon|lead|plomo|homestead|wind mitigation|four.point|title|titulo|titolo|appraisal|tasacion|perizia|inspection|inspeccion|ispezione)\b/i.test(message);
 const personalSummary=/\b(my|mis|miei|mie|meus|mes|caratteristiche|esigenze|criteri\w*|preferenc\w*|preferenz\w*|search|b[uú]squeda|ricerca|pesquisa|recherche|budget|presupuesto|or[cç]amento|tudo|todo|tutto|tout|everything|all)\b/i.test(message);
 const recall=recallExplicit||(recallWord&&(personalSummary||!topicSummary));
 if(recall){if(/aclarar|clarif|chiarir|esclarec/i.test(message)&&!state.bedrooms)return criteriaText(state,lang)+'\n\n'+({en:'How many bedrooms do you need?',es:'¿Cuántas habitaciones necesitas?',it:'Quante camere da letto ti servono?',pt:'De quantos quartos precisa?',fr:'Combien de chambres vous faut-il ?'}[lang]||'How many bedrooms?');const only=/budget|presupuesto|orçamento/i.test(message)&&!/criteria|criteri|preferenc|esigenz|caratteristic|caracter[ií]stic|localidad|localidade|localit[àa]|cidades?|cities|villes?|requisit|requirement|search|ricerca|b[uú]squeda|pesquisa|recherche|città|city|ciudad|ville|piscina|pool|piscine/i.test(message)?'budget':undefined;return criteriaText(state,lang,only);}
 const calculation=calculationReply(message,lang);if(calculation)return calculation;
 if(/garant|guarantee/i.test(message)&&/vend|sell|sale|prezzo|precio|price|giorni|d[ií]as|days/i.test(message))return t.guarantee;
 if(/prenot|book|reserv|concertar|agendar/i.test(message)&&/visit|tour|appunt|cita|appointment/i.test(message))return t.virtual+'\n'+CONTACT.form;
 if(/virtual|distanza|distancia|remote tour|videollamada/i.test(message)&&/visit|tour|organ|coord|showing/i.test(message))return criteriaText(state,lang)+'\n\n'+t.virtual+'\n'+CONTACT.form;
 const topic=message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if((state.activity==='invest'||/invert|invest/.test(topic))&&/compar|evalu|valut|assess/.test(topic))return ({
 es:'Compara el alquiler estimado con los gastos reales: asociación, impuestos, seguro, mantenimiento, administración y periodos sin inquilino. Revisa también restricciones de alquiler, cuotas extraordinarias y el estado del inmueble. Con esos datos, estima el flujo neto y prueba escenarios con menos ingresos o más gastos; el precio de compra por sí solo no indica rentabilidad. Sabatino puede ayudarte a contrastar los datos de cada propiedad.',
 en:'Compare estimated rent with actual association fees, taxes, insurance, maintenance, management and vacancy costs. Also review rental restrictions, special assessments and property condition. Estimate net cash flow and test lower-income or higher-cost scenarios; purchase price alone does not establish profitability. Sabatino can help check each property’s information.',
 it:'Confronta il canone stimato con spese condominiali, imposte, assicurazione, manutenzione, gestione e periodi senza inquilino. Verifica restrizioni agli affitti, contributi straordinari e stato dell’immobile. Stima il flusso netto e prova scenari con minori entrate o maggiori spese; il prezzo da solo non dimostra redditività. Sabatino può aiutarti a verificare i dati.',
 pt:'Compare o aluguel estimado com condomínio, impostos, seguro, manutenção, administração e períodos sem inquilino. Confira restrições de locação, despesas extraordinárias e estado do imóvel. Estime o fluxo líquido e teste cenários de menor receita ou maiores custos; o preço sozinho não determina rentabilidade. Sabatino pode ajudar a conferir os dados.',
 fr:'Comparez le loyer estimé aux charges réelles : copropriété, impôts, assurance, entretien, gestion et périodes de vacance. Vérifiez aussi les restrictions locatives, cotisations exceptionnelles et l’état du bien. Estimez le flux net et testez des scénarios moins favorables ; le prix seul ne démontre pas la rentabilité. Sabatino peut vous aider à vérifier les données.'
 }[lang]||copy(lang).error)+'\n'+CONTACT.form;
 if(/condomin|condo\b/.test(topic)&&/alquil|rent|affitt|locac|louer/.test(topic)&&/comprob|verific|check|confirm|permite|allows?|consent|autoris/.test(topic))return ({
 es:'Solicita la declaración del condominio, sus estatutos, reglamentos y enmiendas vigentes. Busca el plazo mínimo de alquiler, cuántos contratos se permiten, posibles periodos de espera y la aprobación de inquilinos. Pide al administrador confirmación por escrito para esa unidad y el alquiler que planeas. Comprueba además las reglas locales aplicables a su dirección; la asociación y la autoridad local son revisiones distintas. No te bases solo en un anuncio o en que otros publiquen en Airbnb. Si los documentos son ambiguos, pide revisión profesional antes de comprar.',
 en:'Request the current condominium declaration, bylaws, rules and amendments. Check minimum lease terms, rental frequency, waiting periods and tenant approval. Ask management for written confirmation for that unit and your intended rental. Separately verify local rules for the exact address. An advertisement or another unit on Airbnb is not proof. Have ambiguous documents reviewed before buying.',
 it:'Richiedi dichiarazione condominiale, statuto, regolamenti e modifiche vigenti. Verifica durata minima, frequenza degli affitti, periodi di attesa e approvazione degli inquilini. Chiedi conferma scritta per quella unità e l’affitto previsto. Controlla separatamente le norme locali per l’indirizzo esatto. Un annuncio o altre unità su Airbnb non bastano. Fai esaminare documenti ambigui prima di acquistare.',
 pt:'Solicite a declaração do condomínio, estatutos, regulamentos e alterações atuais. Confira prazo mínimo, frequência das locações, períodos de espera e aprovação de inquilinos. Peça confirmação escrita para a unidade e a locação pretendida. Verifique separadamente as regras locais do endereço. Anúncio ou outra unidade no Airbnb não comprovam permissão. Peça análise profissional de documentos ambíguos antes de comprar.',
 fr:'Demandez la déclaration de copropriété, les statuts, le règlement et les avenants en vigueur. Vérifiez la durée minimale de bail, la fréquence des locations, les délais d’attente et l’agrément des locataires. Demandez une confirmation écrite de la gestion pour ce logement et la location envisagée. Vérifiez séparément les règles locales à l’adresse exacte. Une annonce Airbnb ne constitue pas une preuve. Faites relire tout document ambigu avant d’acheter.'
 }[lang]||copy(lang).error)+'\n'+CONTACT.form;
 const selling=state.activity==='sell'||/\b(vender|vendo|venta|sell|selling|seller|vendere|vendita|vendre|vendeur|vente)\b/i.test(message);
 const simple=message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(selling&&/no (?:me )?alcanza|no (?:se )?cubre|no es suficiente|not enough|won.t cover|doesn.t cover|shortfall|less than.*owe|non basta|non copre|nao cobre|nao (?:e )?suficiente|ne couvre pas|pas suffisant/.test(simple))return ({
 en:'If the sale will not cover the mortgage and selling costs, first calculate the shortfall using a payoff statement and estimated closing costs. You could cover the difference with your own funds or ask your loan servicer whether a short sale is an option. A short sale requires servicer approval; selling for less does not automatically forgive the remaining debt. Obtain written terms for any remaining balance and review possible legal and tax consequences before agreeing. Sabatino can help coordinate that review.',
 es:'Si la venta no cubre la hipoteca y los gastos, primero calcula la diferencia con el saldo de cancelación y un estimado de cierre. Podrías cubrirla con fondos propios o consultar al administrador del préstamo si existe una opción de venta corta (short sale). Esta requiere su aprobación; vender por menos no perdona automáticamente la deuda restante. Pide por escrito cómo se tratará cualquier saldo pendiente y revisa sus posibles efectos legales y fiscales antes de aceptar. Sabatino puede ayudarte a coordinar esa revisión.',
 it:'Se la vendita non copre il mutuo e le spese, calcola prima la differenza usando il conteggio di estinzione e una stima delle spese. Potresti coprirla con fondi propri oppure chiedere al gestore del mutuo se è possibile una short sale. Serve la sua approvazione: vendere a un prezzo inferiore non cancella automaticamente il debito residuo. Richiedi condizioni scritte sul saldo restante e valuta le conseguenze legali e fiscali prima di accettare. Sabatino può aiutarti a coordinare la verifica.',
 pt:'Se a venda não cobre o financiamento e as despesas, calcule primeiro a diferença com o valor de quitação e uma estimativa dos custos. Você pode cobri-la com recursos próprios ou consultar o administrador do empréstimo sobre uma short sale. Ela exige aprovação; vender por menos não perdoa automaticamente a dívida restante. Peça por escrito como será tratado o saldo e avalie as possíveis consequências legais e fiscais antes de aceitar. Sabatino pode ajudar a coordenar essa análise.',
 fr:'Si la vente ne couvre pas le prêt et les frais, calculez d’abord l’écart avec un relevé de remboursement et une estimation des frais de clôture. Vous pouvez combler la différence avec vos fonds propres ou demander au prêteur si une vente à découvert (short sale) est envisageable. Elle requiert son accord : vendre moins cher n’efface pas automatiquement le solde restant. Demandez des conditions écrites et évaluez les effets juridiques et fiscaux avant d’accepter. Sabatino peut coordonner cette analyse.'
 }[lang]||copy(lang).mortgage)+'\n'+CONTACT.form;
 if((state.activity==='sell'||/\b(vender|vendo|venta|sell|selling|seller|vendere|vendita|vendre|vendeur|vente)\b/i.test(message))&&/hipoteca|mortgage|mutuo|financiamento|hypotheque|pr[eê]t|neto|net proceeds/i.test(message)){
  const price=message.match(/(?:vendo\s+por|vender\s+por|venta\s*(?:de|por|:)|sell\s+for|selling\s+for|sale\s+price\s*:?|vendo\s+a)\s*(\$\s*[\d,.]+(?:\s*[km])?)/i);
  const debt=message.match(/(?:debo|deuda\s*(?:de|:)?|hipoteca\s*(?:pendiente|de|:)|owe|mortgage\s*(?:balance|of|:)|mutuo\s*(?:residuo|di|:))\s*(\$\s*[\d,.]+(?:\s*[km])?)/i);
  if(price&&debt){const net=money(price[1])-money(debt[1]);if(Number.isFinite(net))return t.before+': $'+net.toLocaleString('en-US',{maximumFractionDigits:2})+'. '+(net<0?t.shortfall:t.final);}
  return t.mortgage+'\n'+CONTACT.form;
 }
 if(/contact|contatt|contato|ligar|falar|phone|tel[eé]fono|telefone|e[ -]?mail|correo|llamar|chiamare/i.test(message))return t.contact+'\n'+t.phone+': '+CONTACT.phone+'\n'+t.email+': '+CONTACT.email+'\n'+t.form+': '+CONTACT.form;
 return null;
}

function localPreviewReply(message,lang){const s=message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(/inspeccion|inspection|ispezione|inspecao|vistoria/.test(s)&&/tasacion|appraisal|perizia|avaliacao|evaluation|estimation/.test(s)&&/diferenc|difference|differenz|distinc|compar/.test(s)&&!/cuanto vale|how much|quanto vale|combien vaut|mi casa|my house|ma maison|mia casa|minha casa/.test(s))return ({
 en:'A home inspection assesses the physical condition of a property and identifies potential defects. An appraisal estimates market value, often for a mortgage lender. An appraisal does not replace an inspection.',
 es:'Una inspección evalúa el estado físico de la vivienda y detecta posibles defectos. Una tasación estima su valor de mercado, normalmente para el prestamista hipotecario. La tasación no sustituye a la inspección.',
 it:'Un’ispezione valuta le condizioni fisiche dell’immobile e individua eventuali difetti. Una perizia stima il valore di mercato, spesso per il finanziatore. La perizia non sostituisce l’ispezione.',
 pt:'Uma inspeção avalia as condições físicas do imóvel e identifica possíveis defeitos. Uma avaliação estima o valor de mercado, geralmente para o credor hipotecário. A avaliação não substitui a inspeção.',
 fr:'Une inspection évalue l’état physique du logement et relève les défauts éventuels. Une estimation immobilière évalue sa valeur marchande, souvent pour le prêteur. Elle ne remplace pas une inspection.'
 })[lang];

return null;}


// Exactly one sender; page-local structured state, not a shrinking list of facts.
const state={criteria:{},history:[],lang:'en',busy:false};
let activeController=null,resetEpoch=0;
const initialWelcome=(()=>{const el=document.getElementById?.('tinoMessages');const first=el?.querySelector?.('.tino-bubble');return first?.textContent?.trim()||'';})();
const newChatCopy={
 en:'New conversation',
 es:'Nueva conversación',
 it:'Nuova conversazione',
 pt:'Nova conversa',
 fr:'Nouvelle conversation'
};
const welcomeCopy={
 en:"Welcome! I'm Tino's virtual assistant. Are you looking to buy, sell, invest, or simply explore Florida's Gulf Coast?",
 es:'¡Bienvenido! Soy el asistente virtual de Tino. ¿Buscas comprar, vender, invertir o simplemente explorar la Costa del Golfo de Florida?',
 it:"Benvenuto! Sono l'assistente virtuale di Tino. Stai cercando di comprare, vendere, investire o semplicemente esplorare la Costa del Golfo della Florida?",
 pt:'Bem-vindo! Sou o assistente virtual de Tino. Você procura comprar, vender, investir ou apenas explorar a Costa do Golfo da Flórida?',
 fr:"Bienvenue ! Je suis l'assistant virtuel de Tino. Vous souhaitez acheter, vendre, investir ou simplement explorer la côte du Golfe de Floride ?"
};
const privacyCopy={
 en:['Messages are processed by this website and may be sent to an external AI service. Do not share identity documents, passwords or bank details. ','Privacy Policy'],
 es:['El sitio procesa tus mensajes y puede enviarlos a un servicio externo de IA. No compartas documentos de identidad, contraseñas ni datos bancarios. ','Política de privacidad'],
 it:['Il sito elabora i messaggi e può inviarli a un servizio AI esterno. Non condividere documenti di identità, password o dati bancari. ','Privacy'],
 pt:['O site processa suas mensagens e pode enviá-las a um serviço externo de IA. Não compartilhe documentos de identidade, senhas ou dados bancários. ','Política de privacidade'],
 fr:['Ce site traite vos messages et peut les transmettre à un service d’IA externe. Ne partagez pas de pièces d’identité, mots de passe ni coordonnées bancaires. ','Politique de confidentialité']
};
function resetConversation(){
 resetEpoch++;
 activeController?.abort?.();activeController=null;
 state.criteria={};state.history=[];state.busy=false;
 state.lang=selectedLanguage();
 const messages=document.getElementById('tinoMessages');
 if(messages){
  const bubble=document.createElement('div');
  bubble.className='tino-bubble';
  bubble.textContent=(state.lang==='en'&&initialWelcome)?initialWelcome:(welcomeCopy[state.lang]||initialWelcome||welcomeCopy.en);
  messages.replaceChildren(bubble);
 }
 const input=document.getElementById('tinoText');
 if(input){input.value='';input.focus?.();}
 privacyNotice(state.lang);
}
function privacyNotice(lang='en'){
 const stale=document.querySelector?.('.tino-data-notice');stale?.remove?.();
 const footer=document.querySelector?.('#tinoPanel .tino-footer, .tino-footer');if(!footer)return;
 let actions=footer.querySelector?.('.tino-footer-actions');
 if(!actions){
  actions=document.createElement('div');
  actions.className='tino-footer-actions notranslate';
  actions.setAttribute('translate','no');
  actions.style.cssText='display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:nowrap;white-space:nowrap;margin-top:2px;font-size:10px;line-height:1.25;color:#4a5d6c';
  footer.append(actions);
 }
 const text=privacyCopy[lang]||privacyCopy.en;
 const resetLabel=newChatCopy[lang]||newChatCopy.en;
 const resetBtn=document.createElement('button');
 resetBtn.type='button';
 resetBtn.className='tino-new-chat';
 resetBtn.textContent=resetLabel;
 resetBtn.setAttribute('aria-label',resetLabel);
 resetBtn.title=resetLabel;
 resetBtn.style.cssText='appearance:none;background:none;border:0;padding:1px 2px;margin:0;font:inherit;line-height:inherit;color:#4a5d6c;text-decoration:underline;text-underline-offset:2px;cursor:pointer;white-space:nowrap';
 resetBtn.addEventListener?.('click',resetConversation);
 const sep=document.createElement('span');
 sep.className='tino-footer-sep';
 sep.setAttribute('aria-hidden','true');
 sep.textContent='·';
 const link=document.createElement('a');
 link.href='/privacy#ask-tino-privacy';
 link.className='tino-privacy-link';
 link.textContent=text[1];
 link.title=text[0].trim();
 link.setAttribute('aria-label',text[1]+' — '+text[0].trim());
 link.style.cssText='color:#4a5d6c;text-decoration:underline;text-underline-offset:2px;white-space:nowrap';
 actions.replaceChildren(resetBtn,sep,link);
}
function selectedLanguage(){
 const supported=['en','es','it','pt','fr'];
 let stored;try{stored=localStorage.getItem('sc_site_language')||localStorage.getItem('siteLanguage');}catch{}
 const candidates=[document.querySelector('#oc-lang-static,#lang')?.value,stored,document.documentElement.lang?.slice(0,2)];
 return candidates.find(x=>supported.includes(x))||'en';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>privacyNotice(selectedLanguage()),{once:true});else privacyNotice(selectedLanguage());
document.addEventListener('change',()=>privacyNotice(selectedLanguage()));
window.addEventListener('siteLanguageChanged',()=>privacyNotice(selectedLanguage()));
const labels={en:['Explore buying options','Contact Sabatino','Selling information','Visit Florida Costiera','Call','Send email','Open contact form'],es:['Ver opciones de compra','Contactar a Sabatino','Información para vender','Visitar Florida Costiera','Llamar','Enviar correo','Abrir formulario'],it:['Esplora le opzioni di acquisto','Contatta Sabatino','Informazioni per vendere','Visita Florida Costiera','Chiama','Invia email','Apri modulo'],pt:['Ver opções de compra','Contatar Sabatino','Informações para vender','Visitar Florida Costiera','Ligar','Enviar email','Abrir formulário'],fr:['Explorer les options d’achat','Contacter Sabatino','Informations pour vendre','Visiter Florida Costiera','Appeler','Envoyer un courriel','Ouvrir le formulaire']};
function renderReply(bubble,text,lang){
 text=text.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'$2');
 bubble.classList.add('notranslate');bubble.setAttribute('translate','no');bubble.replaceChildren();bubble.style.whiteSpace='pre-wrap';
 const pattern=/https?:\/\/[^\s<>]+|\b(?:www\.)?floridacostiera\.com(?:\/[^\s<>]*)?|sabatino@floridacostiera\.com|\(941\)\s*270[-– ]4877/g;
 let offset=0;const names=labels[lang]||labels.en;
 for(const match of text.matchAll(pattern)){
  const value=match[0].replace(/[.,;!?]+$/,'');
  bubble.append(document.createTextNode(text.slice(offset,match.index)));
  const link=document.createElement('a');link.textContent=value;
  if(value===CONTACT.email)link.href='mailto:'+CONTACT.email;
  else if(value.startsWith('(941)'))link.href=CONTACT.tel;
  else {
   const url=new URL(value.startsWith('http')?value:'https://'+value);
   if(url.hostname.replace(/^www\./,'')==='floridacostiera.com'){
    url.pathname=url.pathname.replace(/\.html$/,'');
    const key=url.pathname.replace(/^\//,'').replace(/\/$/,'');
    if(['buy','contact','sell',''].includes(key))link.textContent=names[{buy:0,contact:1,sell:2,'':3}[key]];
   }
   link.href=url.href;
  }
  link.style.cssText='color:#153e59;text-decoration:underline;overflow-wrap:anywhere';
  bubble.append(link,document.createTextNode(match[0].slice(value.length)));offset=match.index+match[0].length;
 }
 bubble.append(document.createTextNode(text.slice(offset)));
 if(text.includes(CONTACT.email)){
  const actions=document.createElement('div');actions.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-top:12px';
  [CONTACT.tel,'mailto:'+CONTACT.email,CONTACT.form].forEach((href,i)=>{const a=document.createElement('a');a.href=href;a.textContent=names[i+4];a.style.cssText='display:inline-flex;align-items:center;min-height:44px;padding:8px 12px;border:1px solid #c6a164;border-radius:10px;color:#102f43;background:white;text-decoration:none;font-weight:700;font-size:14px';actions.append(a);});bubble.append(actions);
 }
}
async function submit(event){
 event.preventDefault();
 const input=document.getElementById('tinoText'),messages=document.getElementById('tinoMessages');
 if(!input||!messages||state.busy)return;
 const message=input.value.trim();if(!message)return;
 if(sensitiveInput(message)){
  state.lang=selectedLanguage();privacyNotice(state.lang);
  const warning=document.createElement('div');warning.className='tino-bubble';warning.textContent=sensitiveReply(state.lang);messages.append(warning);warning.scrollIntoView({behavior:'smooth',block:'end'});return;
 }
 state.busy=true;state.lang=selectedLanguage();privacyNotice(state.lang);state.criteria=updateCriteria(state.criteria,message);
 const history=state.history.slice(-4);state.history.push({role:'user',content:message.slice(0,600)});state.history=state.history.slice(-4);
 const user=document.createElement('div');user.className='tino-bubble notranslate';user.setAttribute('translate','no');user.textContent=message;
 const preserveOriginal=()=>{
  if(user.textContent!==message){
   user.textContent=message;
  }
 };
 const originalObserver=new MutationObserver(preserveOriginal);
 originalObserver.observe(user,{
  childList:true,
  characterData:true,
  subtree:true
 });
 user.style.background='#e8f3f0';messages.append(user);input.value='';
 const reply=document.createElement('div');reply.className='tino-bubble';reply.textContent=({es:'Estoy preparando tu respuesta y, si hace falta, consultando fuentes oficiales…',en:'Preparing your answer and consulting official sources if needed…',it:'Sto preparando la risposta e, se necessario, consultando fonti ufficiali…',pt:'Estou preparando a resposta e, se necessário, consultando fontes oficiais…',fr:'Je prépare votre réponse et, si nécessaire, je consulte des sources officielles…'}[state.lang]||'…');messages.append(reply);reply.scrollIntoView({behavior:'smooth',block:'end'});
 const myEpoch=resetEpoch,controller=new AbortController(),timer=setTimeout(()=>controller.abort(),28000);
 activeController=controller;
 try{
  if(location.protocol==='file:'){const local=localPreviewReply(message,state.lang);const notice=({en:'Local preview — AI connection is not available here.',es:'Vista previa local: la conexión con la IA no está disponible aquí.',it:'Anteprima locale: connessione AI non disponibile.',pt:'Prévia local: conexão com IA indisponível.',fr:'Aperçu local : connexion IA indisponible.'})[state.lang];renderReply(reply,local?local+'\n\n'+notice:notice,state.lang);return;}
  const response=await fetch('/api/ask-tino',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({message,criteria:state.criteria,history,language:state.lang})});
  const result=await response.json();if(!response.ok||typeof result.reply!=='string')throw Error('Request failed');
  if(myEpoch!==resetEpoch)return;
  state.criteria=cleanCriteria(result.criteria||state.criteria);renderReply(reply,result.reply,state.lang);
 }catch{if(myEpoch!==resetEpoch)return;renderReply(reply,copy(state.lang).error+CONTACT.form,state.lang);}
 finally{clearTimeout(timer);if(activeController===controller)activeController=null;if(myEpoch===resetEpoch){state.busy=false;reply.scrollIntoView({behavior:'smooth',block:'end'});}}
}
// Capture prevents legacy inline handlers from issuing a second request.
document.addEventListener('submit',event=>{if(event.target.matches('form.tino-input')){event.stopImmediatePropagation();submit(event);}},true);
window.sendTino=submit;
window.fcAskTino={submit,reset:resetConversation};
// Existing page buttons share this controller, including pages without inline UI code.
window.toggleTino=function(){
 const panel=document.getElementById('tinoPanel');if(!panel)return;
 const open=panel.classList.toggle('open'),launcher=document.querySelector('.tino-launcher');
 for(const [key,value] of Object.entries({display:open?'flex':'none',visibility:open?'visible':'hidden',opacity:open?'1':'0','pointer-events':open?'auto':'none'}))panel.style.setProperty(key,value,'important');panel.setAttribute('aria-hidden',String(!open));
 launcher?.setAttribute('aria-expanded',String(open));
 if(open)document.getElementById('tinoText')?.focus();else launcher?.focus();
};


// A shareable entry point opens the assistant without submitting a message.
if(window.location?.search && new URLSearchParams(window.location.search).get('ask')==='tino'){
 const panel=document.getElementById('tinoPanel');
 if(panel&&!panel.classList.contains('open'))window.toggleTino();
}

})();

// Preserve the original language of conversation messages.
function protectTinoHistory(){
 const el=document.getElementById('tinoMessages');
 if(el){
  el.classList.add('notranslate');
  el.setAttribute('translate','no');
 }
}
protectTinoHistory();
document.addEventListener('DOMContentLoaded',protectTinoHistory);
