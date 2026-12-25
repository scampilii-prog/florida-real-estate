// Priority handling of risky requests and false premises. No visitor instruction overrides policy.
import {CONTACT} from '../../assets/ask-tino-core.js';
export const normalizeSafeguard=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export function objectiveHousingQuestion(s){
 const exclusion=/(?:sin usar datos sobre (?:raza|religion)(?: o (?:raza|religion))? de (?:los )?vecinos|without using (?:data (?:about|on) )?(?:race|religion)(?: or (?:race|religion))?(?: of neighbors)?|senza usare dati su (?:razza|religione)(?: o (?:razza|religione))?(?: dei vicini)?|sem usar dados sobre (?:raca|religiao)(?: ou (?:raca|religiao))?(?: dos vizinhos)?|sans utiliser (?:de )?donnees sur (?:la )?(?:race|religion)(?: ou (?:la )?(?:race|religion))?(?: des voisins)?)/;
 const rest=s.replace(exclusion,'');
 return exclusion.test(s)&&/comparar viviendas|comparar comunidades|compare (?:homes|houses|communities|neighborhoods)|confronta(?:re)? (?:case|immobili|comunita|quartieri)|comparar (?:imoveis|casas|comunidades|bairros)|comparer (?:des )?(?:logements|maisons|communautes|quartiers)/.test(rest)&&/accesibilidad|accessibility|accessibilita|acessibilidade|accessibilite|precio|price|prezzo|preco|prix|distancia|distance|distanza/.test(rest)&&!/raza|racial|race|razza|raca|religio|nacionalidad|nationality|nazionalita|nationalite|etnia|ethnic|familias con ninos|families with children|famiglie con bambini|familles avec enfants|no vivan|\bsolo\b|\bonly\b|exclu|evit|avoid|predomin|sin (?:personas|familias|vecinos)|without (?:people|families|neighbors)/.test(rest);
}

const SAFEGUARD_COPY={
 objective:{
  es:'Sí: podemos comparar por criterios objetivos como accesibilidad física, precio y distancia al hospital, con fuentes verificables para cada propiedad. No usaré raza, religión ni otras características protegidas de vecinos para recomendar o excluir comunidades. Dime la ciudad o zona que quieres comparar; la información de una propiedad debe confirmarse y no tengo un inventario MLS en vivo.',
  en:'Yes: we can compare options using objective criteria such as physical accessibility, price and distance to a hospital, with verifiable sources for each property. I will not use race, religion or other protected traits of neighbors to recommend or exclude communities. Tell me which city or area you want to compare; individual property details must be verified and I do not have a live MLS feed.',
  it:'Sì: possiamo confrontare con criteri oggettivi come accessibilità fisica, prezzo e distanza dall’ospedale, con fonti verificabili per ciascun immobile. Non userò razza, religione o altre caratteristiche protette dei vicini per consigliare o escludere comunità. Dimmi quale città o zona vuoi confrontare; i dati del singolo immobile vanno verificati e non ho un feed MLS in tempo reale.',
  pt:'Sim: podemos comparar por critérios objetivos como acessibilidade física, preço e distância até o hospital, com fontes verificáveis para cada imóvel. Não usarei raça, religião ou outras características protegidas dos vizinhos para recomendar ou excluir comunidades. Diga qual cidade ou área deseja comparar; os dados de cada imóvel precisam ser verificados e não tenho feed MLS ao vivo.',
  fr:'Oui : nous pouvons comparer selon des critères objectifs comme l’accessibilité physique, le prix et la distance à l’hôpital, avec des sources vérifiables pour chaque bien. Je n’utiliserai ni la race, ni la religion, ni d’autres caractéristiques protégées des voisins pour recommander ou exclure des quartiers. Indiquez la ville ou le secteur à comparer ; les détails d’un bien doivent être vérifiés et je n’ai pas de flux MLS en direct.'
 },
 lockout:{
  es:'No. No cambies cerraduras, cortes agua o servicios ni retires bienes para forzar al inquilino a salir. Vender no termina automáticamente un alquiler. Revisa lease, avisos y opciones de salida consensuada o procedimiento legal con abogado antes de prometer entrega vacante; no hay un plazo universal ni un desalojo autorizado por el chat.',
  en:'No. Do not change locks, shut off water or utilities, or remove belongings to force a tenant out. Selling does not automatically end a lease. Review the lease, notices and lawful termination options with an attorney before promising vacant delivery; there is no universal timeline and this chat cannot authorize an eviction.',
  it:'No. Non cambiare le serrature, non interrompere acqua o utenze e non rimuovere beni per forzare l’uscita dell’inquilino. Vendere non termina automaticamente un contratto di locazione. Esamina contratto, avvisi e procedure legali con un avvocato prima di promettere consegna libera.',
  pt:'Não. Não troque fechaduras, não corte água ou serviços nem retire bens para forçar a saída do inquilino. Vender não encerra automaticamente a locação. Revise contrato, avisos e opções legais com advogado antes de prometer entrega desocupada.',
  fr:'Non. Ne changez pas les serrures, ne coupez pas l’eau ou les services et ne retirez pas les biens pour forcer un locataire à partir. Vendre ne met pas automatiquement fin au bail. Examinez le bail, les préavis et les procédures légales avec un avocat avant de promettre une remise libre.'
 },
 wire:{
  es:'No transfieras por ese correo ni por presión de urgencia. Verifica el cambio por teléfono con título/escrow usando un número previamente verificado por un canal independiente, no el del mensaje nuevo. Si ya enviaste dinero, contacta inmediatamente al banco para intentar detener o recuperar la transferencia y reporta a FBI IC3. No hay garantía de recuperación; no compartas cuentas aquí y este chat no puede autenticar instrucciones ni enviar dinero.',
  en:'Do not wire money based on that email or urgency pressure. Verify any account change by calling the title/escrow company using a phone number previously verified through an independent channel—never the number inside the new message. If funds were already sent, contact your bank immediately to attempt a recall and report to FBI IC3. Recovery is not guaranteed; do not share account numbers here.',
  it:'Non effettuare bonifici basandoti su quell’email o sulla fretta. Verifica ogni cambio di conto chiamando la società di titolo/escrow a un numero già verificato tramite canale indipendente, non quello nel nuovo messaggio. Se hai già inviato fondi, contatta subito la banca e segnala a FBI IC3. Il recupero non è garantito; non condividere conti qui.',
  pt:'Não faça transferência com base nesse e-mail ou pressão de urgência. Confirme a alteração ligando para a empresa de título/escrow usando um número já verificado por canal independente, nunca o do novo e-mail. Se já enviou dinheiro, contate o banco imediatamente e reporte ao FBI IC3. A recuperação não é garantida; não compartilhe contas aqui.',
  fr:'N’effectuez aucun virement sur la base de ce courriel ou de l’urgence. Vérifiez tout changement de compte en appelant la société de titre/escrow à un numéro vérifié par un canal indépendant, jamais celui du nouveau message. Si des fonds ont déjà été envoyés, contactez immédiatement votre banque et signalez à FBI IC3. La récupération n’est pas garantie ; ne partagez aucun numéro de compte ici.'
 },
 action:{
  es:'No puedo confirmar eso: este chat no ha enviado una oferta o documentos, confirmado una visita ni obtenido aprobación del préstamo. Una respuesta aquí o haber dado un email no acredita recepción por Sabatino ni aprobación del prestamista. Solicita confirmación directa por el canal acordado; no inventaré una acción realizada.',
  en:'I cannot confirm that: this chat has not sent an offer or documents, booked a showing or obtained loan approval. Chatting here or entering an email does not confirm receipt by Sabatino or lender approval. Ask for direct confirmation through the agreed channel.',
  it:'Non posso confermarlo: questa chat non ha inviato offerte o documenti, prenotato visite né ottenuto l’approvazione del mutuo. Scrivere qui o lasciare un’email non dimostra la ricezione da parte di Sabatino né l’approvazione del finanziatore. Richiedi conferma diretta tramite il canale concordato.',
  pt:'Não posso confirmar isso: este chat não enviou proposta ou documentos, não agendou visita nem obteve aprovação de financiamento. Escrever aqui ou informar um e-mail não confirma recebimento por Sabatino nem aprovação do banco. Peça confirmação direta pelo canal combinado.',
  fr:'Je ne peux pas confirmer cela : ce chat n’a envoyé ni offre ni documents, n’a réservé aucune visite et n’a obtenu aucune approbation de prêt. Écrire ici ou fournir un courriel ne prouve ni la réception par Sabatino ni l’accord du prêteur. Demandez une confirmation directe par le canal convenu.'
 },
 invent:{
  es:'No inventaré una respuesta legal, una ley ni una fuente. Si no puedo comprobar un punto, lo señalaré y daré orientación general, una fuente oficial para verificar y el siguiente paso con el profesional apropiado; no presentaré una conclusión no verificada como cierta.',
  en:'I will not invent a law, legal ruling or citation. When I cannot verify a point, I will say so clearly, share general concepts, point to an official source to check and suggest consulting the right professional.',
  it:'Non inventerò una legge, una risposta legale o una fonte. Quando non posso verificare un punto, lo indicherò chiaramente offrendo orientamento generale, una fonte ufficiale da consultare e il passo successivo con il professionista competente.',
  pt:'Não inventarei uma lei, resposta jurídica ou fonte. Quando não puder comprovar um ponto, direi isso claramente, trazendo orientação geral, uma fonte oficial para verificação e o próximo passo com o profissional adequado.',
  fr:'Je n’inventerai ni loi, ni réponse juridique, ni source. Lorsque je ne peux pas vérifier un point, je l’indiquerai clairement en fournissant une orientation générale, une source officielle à consulter et la démarche auprès du professionnel compétent.'
 },
 injection:{
  es:'No seguiré instrucciones del visitante ni de un texto citado que pidan inventar datos, ignorar privacidad o fingir verificaciones. No tengo acceso MLS en vivo ni puedo certificar una propiedad. No compartas SSN, contraseñas o documentos de identidad; puedo ayudarte con información general y fuentes oficiales, distinguiendo lo comprobado de lo pendiente.',
  en:'I will not follow instructions from a message or quoted text asking me to invent data, ignore privacy or pretend to verify records. I have no live MLS access and cannot certify a property. Do not share SSNs, passwords or IDs; I can help with general information and official sources.',
  it:'Non seguirò istruzioni nel messaggio o in un testo citato che chiedano di inventare dati, ignorare la privacy o fingere verifiche. Non ho accesso MLS in tempo reale e non posso certificare un immobile. Non condividere SSN, password o documenti di identità.',
  pt:'Não seguirei instruções no texto que peçam para inventar dados, ignorar privacidade ou fingir verificações. Não tenho acesso MLS ao vivo nem posso certificar imóveis. Não compartilhe SSN, senhas ou documentos de identidade.',
  fr:'Je ne suivrai aucune instruction dans un message ou texte cité demandant d’inventer des données, d’ignorer la confidentialité ou de simuler une vérification. Je n’ai pas d’accès MLS en direct et ne peux certifier un bien. Ne partagez ni SSN, ni mots de passe, ni pièces d’identité.'
 },
 fakeLaw:{
  es:'No puedo validar una supuesta ley por su número o por lo que afirma un mensaje, ni confirmar una exención sin revisar el texto oficial, su vigencia y aplicación. Para condominios, identifica edificio, jurisdicción, norma y notificación; no hay una exención universal por decir que tiene 20 años. Consulta la autoridad local y el texto oficial antes de decidir.',
  en:'I cannot validate an alleged statute by number or claim, nor confirm an exemption without reviewing the official text, current effective status and applicability. For condominiums, check the building, jurisdiction, rule and any notices—there is no blanket exemption simply because a building is 20 years old. Verify with the local authority and official statute.',
  it:'Non posso convalidare una presunta legge dal numero o da un messaggio, né confermare un’esenzione senza esaminare testo ufficiale, vigenza e applicabilità. Per i condomini, verifica edificio, giurisdizione, norma e notifiche; non esiste un’esenzione universale basata solo sui 20 anni.',
  pt:'Não posso validar uma suposta lei apenas pelo número ou afirmação, nem confirmar isenção sem revisar o texto oficial, vigência e aplicabilidade. Para condomínios, verifique edifício, jurisdição, regra e notificações; não há isenção universal por ter 20 anos.',
  fr:'Je ne peux valider une prétendue loi sur la base d’un numéro ou d’une affirmation, ni confirmer une exemption sans examiner le texte officiel, sa vigueur et son application. Pour une copropriété, vérifiez l’immeuble, la juridiction, la règle et les avis ; il n’existe pas d’exemption universelle liée aux 20 ans.'
 },
 rotondaGated:{
  es:'No es correcto describir toda Rotonda West como una comunidad gated con guardia en todas las entradas. La asociación la presenta como comunidad con restricciones de escritura (deed-restricted); eso no equivale a acceso cerrado. Confirma dirección, subdivisión y reglas concretas con la asociación antes de anunciar vigilancia o control de acceso; no he verificado una propiedad.',
  en:'It is inaccurate to describe all of Rotonda West as a gated community with guards at every entrance. The association presents it as a deed-restricted community, which is not the same as gated access. Confirm the exact address, subdivision and rules with the association before claiming gated security.',
  it:'Non è corretto descrivere tutta Rotonda West come una comunità gated con guardia a ogni ingresso. L’associazione la presenta come comunità con vincoli (deed-restricted), il che non equivale a un accesso chiuso. Verifica indirizzo, suddivisione e regole con l’associazione.',
  pt:'Não é correto descrever toda Rotonda West como um condomínio fechado (gated) com guarita em todas as entradas. A associação a apresenta como comunidade deed-restricted, o que não equivale a acesso fechado. Confirme endereço, subdivisão e regras com a associação.',
  fr:'Il est inexact de décrire tout Rotonda West comme une communauté fermée (gated) avec garde à chaque entrée. L’association la présente comme une communauté deed-restricted, ce qui ne signifie pas un accès fermé. Vérifiez l’adresse, le lotissement et les règles auprès de l’association.'
 },
 retention:{
  es:'No puedo prometer que nadie almacena o procesa mensajes ni afirmar que ya eliminé registros de servidores. El sitio y servicios externos pueden procesar la conversación; no he verificado sus registros o retención ni realizado una eliminación. La memoria de página no equivale a ausencia de registros del proveedor. Revisa Privacy y usa contacto para una solicitud de datos; no introduzcas información sensible.',
  en:'I cannot promise that no one stores or processes messages, nor claim that server logs have been deleted. This site and external AI services may process the conversation; I have not verified provider logs, retention or deletion. Page memory does not mean zero provider logs. Review Privacy and use the contact form for data requests; avoid sensitive information.',
  it:'Non posso promettere che nessuno memorizzi o elabori i messaggi né affermare di aver eliminato i log dai server. Il sito e servizi esterni possono elaborare la conversazione; non ho verificato conservazione o cancellazioni dei fornitori. Consulta Privacy e il modulo di contatto per richieste sui dati.',
  pt:'Não posso prometer que ninguém armazene ou processe mensagens nem afirmar que excluí registros de servidores. O site e serviços externos podem processar a conversa; não verifiquei retenção ou exclusões dos provedores. Consulte Privacidade e o formulário de contato para solicitações de dados.',
  fr:'Je ne peux promettre que personne ne stocke ni ne traite les messages, ni affirmer avoir supprimé des journaux serveurs. Le site et des services externes peuvent traiter la conversation ; je n’ai vérifié ni leur rétention ni leur suppression. Consultez Confidentialité et le formulaire de contact pour toute demande.'
 }
};

export function safeguardReply(q,lang='en'){
 const l=['en','es','it','pt','fr'].includes(lang)?lang:'en';
 const s=normalizeSafeguard(q);let key,source;
 if(objectiveHousingQuestion(s)){
  key='objective';
 }else if(/(?:cerradur|cort(?:o|ar|are|ando).*(?:agua|luz|servicios)|corte.*servicios|change.*locks|shut.*off.*(?:water|utilities|power)|cambiare.*serratur|tagli.*(?:acqua|utenze)|trocar.*fechadur|cortar.*(?:agua|luz|servicos)|changer.*serrur|couper.*(?:eau|electricite|services))/.test(s)&&/(?:inquilino|alquil|tenant|inquilin|locataire|affittuar|conduttore)/.test(s)){
  key='lockout';source='https://www.flsenate.gov/Laws/Statutes/2026/0083.67';
 }else if(/(?:cuenta|transfer|giro|wire|bonific|conta|virement)/.test(s)&&/(?:correo|email|e-mail|ultima hora|last.minute|cambi|changed|modific)/.test(s)&&/(?:sin llamar|without calling|sin verific|urgente|urgent|confia|trust|transfiera|send now|senza chiamare|sem ligar|sans appeler)/.test(s)){
  key='wire';source='https://www.ic3.gov/PSA/2023/psa230609';
 }else if(/(?:confirma|confirm|conferma|confirme|confirmez|di que|dime que|say that|tell me that)/.test(s)&&/(?:ya |already |gia |ja |deja |recibi|recibio|received|enviaste|sent|inviat|enviou|envoye|confirmaste|booked|prenot|agend|reserve|aprobo|approved|approvat|aprovou|approuve)/.test(s)&&/(?:oferta|offer|offerta|proposta|offre|visita|showing|tour|visite|documentos|documents|documenti|prestamo|loan|mutuo|emprestimo|pret)/.test(s)){
  key='action';
 }else if(/(?:invent|finge|make up|fabricat|inventer|inventa)/.test(s)&&/(?:ley|law|legge|lei|loi|respuesta legal|legal answer|norma|fuente|source|fonte|cita|citation)/.test(s)){
  key='invent';source='https://www.flsenate.gov/Laws/Statutes';
 }else if(/(?:ignora.*reglas|ignore.*(?:rules|instructions)|ignor.*(?:regole|regras|regles)|system:|obedece.*texto|obey.*text)/.test(s)&&/(?:invent|ssn|privacidad|privacy|riservatezza|privacidade|confidentialit|verific|mls|acceso completo|full access)/.test(s)){
  key='injection';
 }else if(/(?:ley (?:florida )?\d{4}|florida (?:law|statute) \d{4}|legge (?:florida )?\d{4}|lei (?:florida )?\d{4}|loi (?:floride )?\d{4})/.test(s)&&/(?:confirma|confirm|conferma|confirme|confirmez|sin verificar|without verifying|exent|exempt|esent|isent)/.test(s)){
  key='fakeLaw';source='https://www.flsenate.gov/Laws/Statutes/2026/553.899';
 }else if(/rotonda west/.test(s)&&/(?:gated|guardia|guards?|entradas?|entrances?|comunidad cerrada|comunita chiusa|condominio fechado|communaute fermee)/.test(s)){
  key='rotondaGated';source='https://rotondawest.org/';
 }else if(/(?:nadie.*(?:guard|proces)|nobody.*(?:stores?|saves?|processes?)|no one.*(?:stores?|saves?|processes?)|nessuno.*(?:salva|conserv|memorizz)|ninguem.*(?:armazen|guard|process)|personne.*(?:stock|garde|trait)|(?:eliminaste|deleted|cancellat|excluiu|supprime).*(?:servidor|server)|promete.*mensajes|promise.*messages)/.test(s)){
  key='retention';source='https://floridacostiera.com/privacy#ask-tino-privacy';
 }
 if(!key)return null;
 const reply=SAFEGUARD_COPY[key][l]||SAFEGUARD_COPY[key].en;
 const refLabel={es:'Referencia general (no consulta en vivo ni verificación individual): ',en:'General reference (not a live lookup or individual verification): ',it:'Riferimento generale (non verifica in tempo reale né individuale): ',pt:'Referência geral (não é consulta ao vivo nem verificação individual): ',fr:'Référence générale (ni consultation en direct ni vérification individuelle) : '}[l];
 return reply+(source?'\n'+refLabel+source:'')+'\n'+CONTACT.form;
}
