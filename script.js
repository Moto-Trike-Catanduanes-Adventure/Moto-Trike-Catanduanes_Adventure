
const CFG={phone:'0963 152 9942',email:'kennethtabiostabo@gmail.com',fb:'Moto-Trike Catanduanes Adventure',
 pay:[['GCash','Account name • 09XX XXX XXXX'],['MariBank','Account name • Account number'],['Bank Transfer','Bank • Account name • Account number']]};
 
 

const PIC={
 logo:'Screenshot 2026-11-05 230009.png',   
 tiles:{
  west:'images/tour-west.jpg.jpg',
  east:'Binurong.jpg',
  north:'tuwadtuwadan.jpg',
  caramoan:'caramoan.jpg'
 },
 
 bg:{hero:'main3.webp',home:'',about:'',tours:'',prices:'',destinations:'',gallery:'',services:'',contact:''},
 
 spots:{
  'Happy Island Arc':'landmarkofcatanduanes.jpg',
  'Museo de Catanduanes':'museodecatanduanes.jpg.',
  'Mamangal White Sand Beach':'mamangal.jpg',
  'Batag Natural Arc':'batagnaturalarc.jpg',
  'Jesus Face Rock Formation':'jesusfacerockformation.jpg',
  'Twin Rock Beach Resort':'twinrock.jpg',
  'Maribina Falls':'maribina.webp',
  'Bato Church':'images/tour-west.jpg.jpg',
  'Batalay Mangrove Eco Park':'batalaymangrove.jpg',
  'Sacahon Beach':'sacahonbeach.jpg',
  'Bote Lighthouse':'botelighthoouse.png',
  'Binurong Point':'Binurong.jpg',
  'Balacay Point':'balacaypoint.jpg',
  'Stanza Benedicto':'stanzadebenedicto.jpg',
  'Puraran Beach':'Puraran beach.jpg',
  'Bahaw Falls':'bahawfalls.jpg',
  'Nahulugan Falls':'nahuluganfalls.jpg',
  'Nupa Green/Blue Lagoon':'nupagreenlagoon.jpg',
  'ENN Infinity Pool':'enninfitypool.jpg',
  'Tagbak River':'tagbakriver.jpg',
  'Summit View Deck':'summitviewviga.jpg',
  'Fertility Islet':'buto.jpg',
  'Catanduanes Half Way Resort':'halfwayresort.jpg',
  'Hiyop Highlands':'hiyop.jpg',
  'Cagnipa Rolling Hills':'cagnipa.jpg',
  'Tuwad-Tuwadan Blue Lagoon':'tuwadtuwadan.jpg',
  'Muraw Beach':'muraw.jpg',
  'Carangyan Beach Resort':'carangyan.jpg',
  'Luhos Islands':'luhos.jpg',
  'Tinago Islands':'tinagoisland.jpg',
  'Matukad Islands':'matukadisland.jpg',
  'Kabalanga Islands':'kabalangaisland.jpg',
  'Minalahos Islands':'minalahosisland.jpg',
  'Kayak Islands':'kayakisland.jpg',
  'Pitogo Islands':'pitogoisland.jpg',
  'Katanhawan Islands':'katanhawaan.jpg',
 },

 gallery:[
  {src:'images/tour-west.jpg.jpg',k:'west'},
  {src:'Binurong.jpg',k:'east'},
  {src:'tuwadtuwadan.jpg',k:'north'},
  {src:'caramoan.jpg',k:'caramoan'},
  {src:'museodecatanduanes.jpg.',k:'west'},
  {src:'mamangal.jpg',k:'west'},
  {src:'batagnaturalarc.jpg',k:'west'},
  {src:'jesusfacerockformation.jpg',k:'west'},
  {src:'twinrock.jpg',k:'west'},
  {src:'maribina.webp',k:'west'},
  {src:'batalaymangrove.jpg',k:'west'},
  {src:'sacahonbeach.jpg',k:'west'},
  {src:'botelighthoouse.png',k:'west'},
  {src:'balacaypoint.jpg',k:'east'},
  {src:'stanzadebenedicto.jpg',k:'east'},
  {src:'Puraran beach.jpg',k:'east'},
  {src:'bahawfalls.jpg',k:'east'},
  {src:'nahuluganfalls.jpg',k:'east'},
  {src:'nupagreenlagoon.jpg',k:'east'},
  {src:'enninfitypool.jpg',k:'east'},
  {src:'tagbakriver.jpg',k:'north'},
  {src:'buto.jpg',k:'north'},
  {src:'halfwayresort.jpg',k:'north'},  
  {src:'hiyop.jpg',k:'north'},  
  {src:'cagnipa.jpg',k:'north'},  
  {src:'tuwadtuwadan.jpg',k:'north'},  
  {src:'muraw.jpg',k:'north'},  
  {src:'carangyan.jpg',k:'north'},  
  {src:'luhos.jpg',k:'caramoan'},  
  {src:'tinagoisland.jpg',k:'caramoan'},  
  {src:'matukadisland.jpg',k:'caramoan'},  
  {src:'kabalangaisland.jpg',k:'caramoan'},  
  {src:'minalahosisland.jpg',k:'caramoan'},  
  {src:'kayakisland.jpg',k:'caramoan'},  
  {src:'pitogoisland.jpg',k:'caramoan'},  
  {src:'katanhawaan.jpg',k:'caramoan'},  

  
 ]
};
 

const FB=["photo-1506744038136-46273834b3fb","photo-1507525428034-b723cf961d3e","photo-1520250497591-112f2f40a3f4","photo-1519046904884-53103b34f59d","photo-1533105079780-92b9be482077"];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const peso=n=>'₱'+n.toLocaleString();
const T={
west:{title:'West Tour',sub:'Virac to Bato',tag:'Discover wonders',spots:[
['Happy Island Arc','The Happy Island welcome landmark in Virac — a must-photo stop.'],
['Museo de Catanduanes','Learn the history and culture of the island.'],
['Mamangal White Sand Beach','White sand beach, great for a relaxing stop.'],
['Batag Natural Arc','Natural rock arch formation. Best seen at low tide.'],
['Jesus Face Rock Formation','Popular rock formation and photo stop.'],
['Twin Rock Beach Resort','Beach resort with its famous twin rock formations.'],
['Maribina Falls','Refreshing waterfall. Bring extra clothes if you want to swim.'],
['Bato Church','St. John the Baptist Church, a centuries-old church of coral stone.'],
['Batalay Mangrove Eco Park','Mangrove eco park with nature views.'],
['Sacahon Beach','Beach stop for photos and a short swim.'],
['Bote Lighthouse','Scenic lighthouse with ocean views.']],
rates:[['Motorcycle',[[1,3500]]],['Tricycle',[[2,2800],[3,2200],[4,1900]]],['Private Car',[[1,6000],[2,3500],[3,2700],[4,2300],[5,2300],[6,2100]]],['Tourist Van',[[7,2100],[8,2000],[9,1900],[10,1800],[11,1700],[12,1600]]]]},
east:{title:'East Tour',sub:'Baras to Gigmoto',tag:'Where land meets ocean',spots:[
['Binurong Point','Iconic cliffs with sweeping ocean views. Wear comfy shoes; it can be windy.'],
['Balacay Point','Scenic coastal viewpoint on the east side.'],
['Stanza Benedicto','Scenic stop along the east tour route.'],
['Puraran Beach','Famous surf beach known for its big waves.'],
['Bahaw Falls','Waterfall stop for nature lovers.'],
['Nahulugan Falls','Waterfall stop with a refreshing atmosphere.'],
['Nupa Green/Blue Lagoon','Lagoon with green-blue water. Bring extra clothes.'],
['ENN Infinity Pool','Infinity pool with a relaxing view.']],
rates:[['Motorcycle',[[1,4300]]],['Tricycle',[[2,2800],[3,2300],[4,2000]]],['Private Car',[[1,7000],[2,3800],[3,2900],[4,2500],[5,2500],[6,2200]]],['Tourist Van',[[7,2200],[8,2100],[9,2000],[10,1900],[11,1800],[12,1700]]]]},
north:{title:'North Tour',sub:'360° Catanduanes',tag:'Find your paradise',spots:[
['Tagbak River','Peaceful river stop.'],
['Summit View Deck','Viewing deck with panoramic scenery.'],
['Fertility Islet','Small islet known locally as Fertility Islet.'],
['Catanduanes Half Way Resort','Rest stop resort along the North route.'],
['Hiyop Highlands','Highland viewpoint with cool breeze and wide landscape.'],
['Cagnipa Rolling Hills','Green rolling hills overlooking the ocean.'],
['Tuwad-Tuwadan Blue Lagoon','Natural blue lagoon with turquoise water.'],
['Muraw Beach','Quiet beach stop.'],
['Carangyan Beach Resort','Beach resort for swimming and rest.']],
rates:[['Motorcycle',[[1,5000]]],['Private Car',[[1,9000],[2,4500],[3,3400],[4,2800],[5,2700],[6,2400]]],['Tourist Van',[[7,2500],[8,2300],[9,2200],[10,2100],[11,2000],[12,1900]]]]},
caramoan:{title:'Caramoan Island Hopping',sub:'Call time 5:00 AM',tag:'Island adventure',spots:[
['Luhos Islands','Island stop for swimming and photos.'],
['Tinago Islands','Island stop in the Caramoan group.'],
['Matukad Islands','Island stop in the Caramoan group.'],
['Kabalanga Islands','Island stop in the Caramoan group.'],
['Minaluhos Islands','Island stop in the Caramoan group.'],
['Kayak Islands','Island stop in the Caramoan group.'],
['Pitogo Islands','Island stop in the Caramoan group.'],
['Katanhawan Islands','Island stop in the Caramoan group.']],
note:'Call time: 5:00 AM. Swimming is allowed, subject to weather and local conditions. Island stops are subject to accessibility, weather, and local regulations. Rates for 11–12 pax are subject to confirmation of boat capacity and transportation. Additional boat charges may apply if another boat is required.',
rates:[['Solo Service',[[1,7500]]],['Tricycle + Boat',[[2,4500],[3,3400]]],['Private Car + Boat',[[4,3300],[5,2800],[6,2500]]],['Tourist Van + Boat',[[7,2800],[8,2600],[9,2400],[10,2300],[11,2200],[12,2100]]]]}
};
const DRONE=[['1–2 pax',2000],['3–5 pax',3000],['6–10 pax',4000],['More than 10 pax',5000]];
const ACC=[['1 pax',1200],['2 pax',750],['3 pax',650],['4 pax',600],['5 pax',550],['6 pax',500],['7–8 pax',450],['9–10 pax',400],['11–12 pax',350]];
const droneP=p=>p<=2?2000:p<=5?3000:p<=10?4000:5000;
const accP=p=>[1200,750,650,600,550,500,450,450,400,400,350,350][Math.min(p,12)-1];
const GROUP=[['1–12 pax','Published Price List'],['13–15 pax','Customized Group Rate'],['16–20 pax','Customized Group Rate'],['21–24 pax','Customized Group Rate'],['25 pax and above','Special Group Package – Request a Quotation']];
const INCL=['Selected transportation service','Driver','Fuel','Parking fees','Service fee','Entrance fees','Environmental fees','Local tour guide fee'];
const REM=['Advance reservation is recommended.','Tour schedules and destinations may change depending on weather, sea conditions, and local advisories.','Personal expenses, meals, and other services not listed as inclusions are not covered.','Prices are subject to confirmation upon inquiry and availability.','For groups exceeding 12 passengers, please request a customized quotation.'];
const rows=k=>T[k].rates.flatMap(([v,a])=>a.map(([p,c])=>({v,p,c})));
const SP={};Object.entries(T).forEach(([k,t])=>t.spots.forEach(([n,d],i)=>{SP[n]={d,k,i};}));
 

const $=id=>document.getElementById(id);
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
// Photo lookup: images/<spot-name>.jpg  (e.g. images/binurong-point.jpg). Falls back to a stock photo.
const imgTag=(n,extra='')=>`<img ${extra} alt="${esc(n)}" src="${esc(PIC.spots[n]||'images/'+slug(n)+'.jpg')}" onerror="this.onerror=null;this.alt='';this.removeAttribute('src')">`;
const li=n=>`<li data-spot="${esc(n)}">${esc(n)} <span>→ View</span></li>`;
const digits=CFG.phone.replace(/[^\d+]/g,'');
 

function renderTours(f='all'){
 $('tourTabs').innerHTML=[['all','All Tours'],...Object.entries(T).map(([k,t])=>[k,t.title])].map(([k,l])=>`<button class="${k===f?'active':''}" onclick="renderTours('${k}')">${l}</button>`).join('');
 $('tourCards').innerHTML=Object.entries(T).filter(([k])=>f==='all'||k===f).map(([k,t])=>{
  const min=Math.min(...rows(k).map(r=>r.c));
  return `<div class="card reveal"><div style="height:210px;overflow:hidden;background:linear-gradient(135deg,#0E6B5A,#06281C)"><img src="${esc(PIC.tiles[k])}" alt="${t.title}" onclick="openDetail('${k}')" onerror="this.onerror=null;this.alt='';this.removeAttribute('src')"></div><div class="card-body"><span class="badge">${t.title.toUpperCase()} • ${t.spots.length} ${k==='caramoan'?'Islands':'Stops'}</span><h3 style="margin-top:8px">${t.sub} — ${t.tag}</h3><ul class="spot-list">${t.spots.slice(0,3).map(s=>li(s[0])).join('')}</ul><p class="extra-spots">+ ${t.spots.slice(3).map(s=>s[0]).join(', ')}</p><div class="price">From ${peso(min)} / person</div><button class="btn" onclick="openDetail('${k}')">Itinerary</button> <button class="btn gr" onclick="showPrices('${k}')">Price List</button></div></div>`;}).join('');
 $('tour-detail').style.display='none';
}
function openDetail(k){const t=T[k],h=Math.ceil(t.spots.length/2),c=a=>`<ul class="spot-list">${a.map(s=>li(s[0])).join('')}</ul>`;
 $('tour-detail-body').innerHTML=`<h2>${t.title} – ${t.sub}</h2><div class="grid2" style="gap:10px;margin-top:12px">${c(t.spots.slice(0,h))}${c(t.spots.slice(h))}</div>${t.note?`<p class="note">${t.note}</p>`:''}<br><button class="btn" onclick="showPrices('${k}')">See Prices & Book</button> <button class="btn alt" onclick="$('tour-detail').style.display='none'">Close</button>`;
 $('tour-detail').style.display='block';$('tour-detail').scrollIntoView({behavior:'smooth'});}
function showPrices(k){showPage('prices');renderPrices(k);}
function renderPrices(k='west'){
 $('priceTabs').innerHTML=Object.entries(T).map(([key,t])=>`<button class="${key===k?'active':''}" onclick="renderPrices('${key}')">${t.title}</button>`).join('');
 const t=T[k],r=rows(k);
 const tbl=(h,b)=>`<div class="tw"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${b}</table></div>`;
 $('priceBody').innerHTML=`<h3 class="t">${t.title} – ${t.sub}</h3><p style="font-size:14px;color:#555">${t.spots.map(s=>s[0]).join(' • ')}</p>
 <div style="margin-top:14px">${tbl(['Vehicle','Pax','Price per Person',''],r.map((x,i)=>`<tr><td>${x.v}</td><td>${x.p}</td><td><b>${peso(x.c)}</b></td><td><button class="btn sm" onclick="bookRow('${k}',${i})">Book ${x.p} pax →</button></td></tr>`).join(''))}</div>
 ${t.note?`<p class="note">${t.note}</p>`:''}
 <h3 class="t">Package Inclusions</h3><ul class="list">${INCL.map(x=>`<li>${x}</li>`).join('')}</ul><p class="note">The combined Entrance Fee, Environmental Fee, and Local Tour Guide Fee is ₱1,000 per person, per tour, already included in the published prices.</p>
 <div class="grid2"><div><h3 class="t">Optional: Unlimited Drone Shots</h3>${tbl(['Guests','Price per Group / Day'],DRONE.map(d=>`<tr><td>${d[0]}</td><td>${peso(d[1])}</td></tr>`).join(''))}<p class="note">Subject to weather, location restrictions, and flight safety.</p></div>
 <div><h3 class="t">Optional: Accommodation</h3>${tbl(['Guests','Per Person / Night'],ACC.map(d=>`<tr><td>${d[0]}</td><td>${peso(d[1])}</td></tr>`).join(''))}<p class="note">Subject to room availability. Final rates may vary depending on the accommodation selected.</p></div></div>
 <h3 class="t">Customized Group Rates</h3>${tbl(['Group Size','Pricing'],GROUP.map(d=>`<tr><td>${d[0]}</td><td>${d[1]}</td></tr>`).join(''))}
 <p class="note">Additional vehicles or boats may be needed. Final pricing depends on transportation, boat capacity, itinerary, and inclusions.</p><br><button class="btn gr" onclick="bookRow('${k}',-1)">Request a group quotation</button>
 <h3 class="t">Important Reminders</h3><ul class="list">${REM.map(x=>`<li>${x}</li>`).join('')}</ul>`;
}
function renderDest(){const d=['Binurong Point','Batag Natural Arc','Tuwad-Tuwadan Blue Lagoon','Puraran Beach','Bato Church','Cagnipa Rolling Hills'];
 $('destGrid').innerHTML=d.map(n=>`<div class="card reveal"><div style="height:210px;overflow:hidden;background:linear-gradient(135deg,#0E6B5A,#06281C)">${imgTag(n,`data-spot="${esc(n)}"`)}</div><div class="card-body"><h3>${n}</h3><small style="color:#888">${T[SP[n].k].title}</small><br><button class="btn sm" style="margin-top:10px" data-spot="${esc(n)}">View Spot →</button></div></div>`).join('');}
function renderGallery(f='all'){
 $('galTabs').innerHTML=[['all','All'],...Object.entries(T).map(([k,t])=>[k,t.title])].map(([k,l])=>`<button class="${k===f?'active':''}" onclick="renderGallery('${k}')">${l}</button>`).join('');
 $('galGrid').innerHTML=PIC.gallery.filter(x=>x.src&&(f==='all'||x.k===f)).map(x=>`<img src="${esc(x.src)}" alt="" data-big="${esc(x.src)}" onerror="this.remove()">`).join('');
}
document.addEventListener('click',e=>{const g=e.target.closest('[data-big]');if(g){$('lbImg').src=g.dataset.big;$('lb').classList.add('active');}});
 

function showPage(p){document.querySelectorAll('.page').forEach(e=>e.classList.remove('active'));$('page-'+p).classList.add('active');
 document.querySelectorAll('nav button').forEach(b=>b.classList.remove('active'));const b=$('nav-'+p);if(b)b.classList.add('active');
 if(p==='prices'&&!$('priceBody').innerHTML)renderPrices('west');window.scrollTo(0,0);setTimeout(obs,30);}
let curTour='west';
function openSpot(n){const s=SP[n];if(!s)return;$('modalTitle').innerText=n;$('modalDesc').innerText=s.d;
 $('modalImg').outerHTML=imgTag(n,'id="modalImg"');$('modalTour').innerText='Part of the '+T[s.k].title+' • Inclusions: driver, fuel, parking, entrance, environmental & guide fees.';
 curTour=s.k;$('spotModal').classList.add('active');}
function closeSpot(){$('spotModal').classList.remove('active');}
$('modalBook').onclick=()=>{closeSpot();showPrices(curTour);};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSpot();});
document.addEventListener('click',e=>{const el=e.target.closest('[data-spot]');if(el)openSpot(el.dataset.spot);});
 

function fillOpts(sel){const k=$('fTour').value,r=rows(k);
 $('fOpt').innerHTML=r.map((x,i)=>`<option value="${i}">${x.v} • ${x.p} pax — ${peso(x.c)}/person</option>`).join('')+'<option value="-1">13 pax or more (request quotation)</option>';
 if(sel!==undefined)$('fOpt').value=sel;calc();}
function bookRow(k,i){showPage('contact');$('fTour').value=k;fillOpts(String(i));}
function state(){const k=$('fTour').value,i=+$('fOpt').value,n=Math.max(0,+$('fNights').value||0),d=$('fDrone').checked;
 if(i<0)return{k,quote:true,n,d};const x=rows(k)[i];
 const tour=x.c*x.p,dr=d?droneP(x.p):0,ac=n*accP(x.p)*x.p;return{k,x,tour,dr,ac,n,d,total:tour+dr+ac};}
function calc(){const s=state();$('est').innerHTML=s.quote?'<b>Group of 13+ pax:</b> please send your inquiry for a customized quotation.':
 `Tour: ${peso(s.x.c)} × ${s.x.p} pax = <b>${peso(s.tour)}</b>${s.d?`<br>Drone shots: <b>${peso(s.dr)}</b>`:''}${s.n?`<br>Accommodation: ${peso(accP(s.x.p))} × ${s.x.p} pax × ${s.n} night(s) = <b>${peso(s.ac)}</b>`:''}<div class="tot">Estimated Total: ${peso(s.total)}</div>`;}
function send(how){const s=state(),name=$('fName').value.trim(),num=$('fNum').value.trim();
 if(!name||!num){alert('Please enter your name and contact number.');return;}
 const t=T[s.k].title;let m=`Hi Moto-Trike Catanduanes Adventure! I'd like to book the ${t}.\n`;
 m+=s.quote?'Group size: 13+ pax (quotation request)\n':`Vehicle: ${s.x.v}\nPax: ${s.x.p}\nTour price: ${peso(s.x.c)}/person\n`;
 if(s.d)m+='Add-on: Drone shots\n';if(s.n)m+=`Accommodation: ${s.n} night(s)\n`;
 if(!s.quote)m+=`Estimated total: ${peso(s.total)}\n`;
 m+=`Date/Pickup: ${$('fDate').value}\nName: ${name}\nContact: ${num}\nMessage: ${$('fMsg').value}`;
 if(how==='mail')location.href=`mailto:${CFG.email}?subject=${encodeURIComponent('Booking Inquiry – '+t)}&body=${encodeURIComponent(m)}`;
 else{try{navigator.clipboard.writeText(m);}catch(e){}window.open(`https://m.me/${CFG.fb}?text=${encodeURIComponent(m)}`,'_blank');}}
 
 
document.documentElement.classList.add('js');
const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.08}):null;
function obs(){document.querySelectorAll('.reveal:not(.in)').forEach(el=>io?io.observe(el):el.classList.add('in'));}
new MutationObserver(obs).observe(document.body,{childList:true,subtree:true});

function renderHome(){
 $('homeTiles').innerHTML=Object.entries(T).map(([k,t])=>`<div class="tile reveal" style="background:linear-gradient(135deg,#0E6B5A,#06281C)" onclick="showPrices('${k}')"><img src="${esc(PIC.tiles[k])}" alt="${t.title}" onerror="this.style.display='none'"><div><small>${t.sub}</small><h3>${t.title}</h3><span class="from">From ${peso(Math.min(...rows(k).map(r=>r.c)))} / person</span></div></div>`).join('');
 const names=Object.values(T).flatMap(t=>t.spots.map(x=>x[0]));
 const line=names.map(n=>`<span>${n}</span><i>✦</i>`).join('');
 $('marq').innerHTML=line+line;
}
 

$('logoImg').src=PIC.logo;$('aboutImg').src=PIC.about;
Object.entries(PIC.bg).forEach(([k,v])=>{if(v)document.documentElement.style.setProperty('--img-'+k,'url("'+v+'")');});
$('fTour').innerHTML=Object.entries(T).map(([k,t])=>`<option value="${k}">${t.title}</option>`).join('');
$('payBox').innerHTML=CFG.pay.map(p=>`<div class="pay"><b>${p[0]}</b><br>${p[1]}</div>`).join('');
['tbPhone','cPhone'].forEach(id=>{$(id).href='tel:'+digits;$(id).textContent=CFG.phone;});
$('cMail').href=$('bMail').href='mailto:'+CFG.email;$('cMail').textContent=CFG.email;
$('bCall').href='tel:'+digits;$('bText').href='sms:'+digits;
$('cFb').href=$('bFb').href='https://m.me/'+CFG.fb;
renderTours();renderDest();renderGallery();renderHome();fillOpts();obs();
