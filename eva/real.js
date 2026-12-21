const paths={heart:'M12 21 3 12C-3 5 6 -1 12 6C18 -1 27 5 21 12Z',next:'m9 6 6 6-6 6',arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',why:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3v.1',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',close:'m5 5 14 14M19 5 5 19',layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',sprout:'M12 21v-5C12 8 3 9 2 9c0 6 4 8 10 7ZM12 15C11 6 15 3 22 3q0 10-10 10',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',bloom:'M12 8C6 -1 0 8 7 12C-1 17 7 23 12 16C17 23 25 16 17 12C24 7 17 0 12 8ZM14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',check:'m4 12 5 5L20 6'};
function icon(k,n=20,f='none'){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="'+f+'"><path d="'+paths[k]+'"/></svg>'}
function land(id){
 const k=id===4?0:id===7?1:id===8?2:(id+1)%3,[sky,far,near,dark,bloom,sun]=[['#ffdbce','#fba78e','#d95f70','#812e52','#fff1c6','#ffad39'],['#e6dcf5','#b59adc','#866597','#4a305e','#ffb9b9','#fff3c7'],['#ffe5ad','#fac67d','#ef8764','#942f56','#ffdee2','#fff9e3']][k]
 const flower=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0Q6 50 0 115" fill="none" stroke="${dark}" stroke-width="3"/><path fill="${dark}" d="M3 65Q-40 61-38 27Q-6 33 3 65M3 44Q8 15 40 17Q27 46 3 44"/>${Array.from({length:9},(_,i)=>'<ellipse rx="8" ry="20" cy="-19" fill="'+bloom+'" transform="rotate('+40*i+')"/>').join('')}<circle r="10" fill="#f9983b"/></g>`
 return `<svg class="land" preserveAspectRatio="xMidYMid slice" viewBox="0 0 380 152" aria-hidden="true"><path fill="${sky}" d="M0 0H380V152H0Z"/><circle cx="201" cy="72" r="44" fill="${sun}"/>${k===1?'<circle cx="219" cy="54" r="39" fill="'+sky+'"/>':''}
 <path fill="${far}" d="M0 77Q49 37 149 87T380 54V152H0Z"/><path fill="${near}" d="M0 136C115 153 226 38 380 94V152H0Z"/>
 <path fill="${dark}" d="M0 96Q95 85 201 134T380 105V152H0Z"/>
 ${flower(80,79,1.02,-19)}${flower(28,110,.66,9)}${flower(315,111,.8,19)}${flower(364,91,.56,10)}
 <g fill="#fff">${[[126,42],[273,60],[106,17],[250,26]].map(([x,y],j)=>'<path transform="translate('+x+' '+y+') scale('+(j<2?1:.55)+')" d="M0-13Q1 0 10 0Q1 1 0 13Q-1 1-10 0Q-1-1 0-13"/>').join('')}</g></svg>`
}
Object.assign(paths,{search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',filter:'M4 7h7m4 0h5M4 17h3m4 0h9M15 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0'})
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const url=id=>'https://clinicaltrials.gov/study/'+id
const official=(id,label='View registry record',anchor='')=>`<a href="${url(id)+anchor}" rel="noopener noreferrer" target="_blank">${label}</a>`
const choices=['All studies','New treatments','General research'],savedKey='eva.registry.bookmarks.1',saved=new Set(),checked=new Set()
try{for(const k of JSON.parse(localStorage.getItem(savedKey)||'[]'))if(/^NCT\d{8}$/.test(k))saved.add(k)}catch{}
const quiz=[
 ['How old are you?',[], 'Studies often set age limits. Enter your age in whole years, or choose “I’m not sure”.'],
 ['How has your care team described your breast cancer?',['DCIS (stage 0)','Early invasive','Locally advanced','Metastatic (stage 4)'],'Some studies require cancer that has spread, while others are for early disease. Use your current diagnosis. If these words don’t fit, choose “I’m not sure”.'],
 ['What is your HER2 status?',['HER2-positive','HER2-negative'],'HER2 is a protein that can affect which treatments a study tests. Check your latest pathology report or ask your care team.'],
 ['What is your hormone receptor status?',['Positive (ER+ or PR+)','Negative (ER− and PR−)'],'Some studies test medicines that target oestrogen or progesterone receptors. Your report may list these as ER or PR.'],
 ['Where are you based?',[], 'Sort trials by distance.'],
 ['How far are you willing to travel?',['10 km','25 km','50 km','100 km','Anywhere in Australia'],'Distances are straight-line estimates from your postcode. Actual travel may be longer.']
]
let all=[],reviews={},locationFilter='',term='',category=0,limit=9,answers={},book=false,mode='list',stamp='',ready=false,statusText='',live=false,scrollAt=0,seen=0,token=0,focused='',timer
const date=s=>s?new Date(s+'T00:00:00Z').toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'Not stated'
function updateSaved(){ $('#saved').innerHTML=icon('heart',17,saved.size?'#fda6ba':'none')+' Saved'+(saved.size?' ('+saved.size+')':'')}
function toast(s){clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',3500)}
function popup(html){modal.innerHTML='<button aria-label="Close" class="close" onclick="modal.close()">'+icon('close')+'</button>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function about(){popup(`<h2>About this finder</h2><p>Eva checks <a href="${apiURL}" target="_blank" rel="noreferrer">ClinicalTrials.gov</a> when you open this page. The same Australia-wide search runs for everyone. The registry is maintained by the US National Library of Medicine. Study sponsors provide the records.</p><p>We include studies that list a breast-related condition, overall recruiting status and a recruiting Australian location. Studies covering several cancers may have different openings at each hospital. Confirm the breast cancer group directly with the team.</p>
 <p>A green tick means the trial ID was also listed on <a href="${limDirectory}" target="_blank" rel="noreferrer">Professor Lim’s trials page</a> on 21 Dec 2026. A grey outline means no match on that page. The ticks describe listing sources only. The team must confirm openings and eligibility.</p><p>Eva summarises studies in plain language and keeps the original wording in each overview. Eva groups studies by purpose and checks published age ranges. Selected records also have limited stage and receptor filters. Changes to those records disable these extra filters pending review. Clinical staff have not validated this tool. It cannot determine eligibility.</p>
 <p>New treatments includes trials testing treatment approaches. General research includes observation, diagnosis, prevention and other purposes. When you enter a postcode, we sort by the closest listed site. Distances are straight-line estimates using postcode and suburb coordinates derived from <a href="https://download.geonames.org/export/zip/" target="_blank" rel="noreferrer">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>) and ClinicalTrials.gov. Otherwise we order by breast cancer relevance and site coverage.</p>
 <p>Quiz answers stay in memory unless you register demo interest. Registration copies your answers, demo contact details and messages into browser storage, visible to both roles until deleted. Saved study IDs stay in this browser. Contact lookup requests the selected record from ClinicalTrials.gov. No quiz answers go with that request. Don’t save on shared devices.</p><p>${esc(statusText)}</p><a href="https://clinicaltrials.gov/about-site/terms-conditions" target="_blank" rel="noopener">Registry terms of use</a>`)}
// NCT identifiers listed by Professor Lim on 21 Dec 2026. This identifies a listing only.
const limDirectory='https://therepublicus.github.io/drlim-homepage-v1/clinical-trials.html'
const limIds=new Set(['NCT07173751','NCT04947189','NCT06926920','NCT06784193'])
let limOnly=location.hash==='#verified'
function seal(verified){
 return `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.8" stroke="currentColor" stroke-width="1.5" fill="${verified?'currentColor':'none'}"/><path d="m5.9 10.1 2.7 2.7 5.6-5.6" fill="none" stroke="${verified?'white':'currentColor'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`
}
function listingBadge(id){
 const yes=limIds.has(id),label=yes?'Verified listing':'Registry only'
 const note=yes?'This trial ID appeared on Professor Elgene Lim’s Kinghorn Cancer Centre trials page on 21 Dec 2026. Ask the team about availability and eligibility.':'Listed on ClinicalTrials.gov. We found no matching ID on Professor Lim’s page on 21 Dec 2026. The outline only indicates where we found the listing.'
 return `<span class="listing ${yes?'confirmed':''}"><button class="statusTick" aria-label="${label}" aria-describedby="tip-${id}" aria-expanded="false" onclick="toggleTip(this)">${seal(yes)}${yes?'Verified':''}</button>
 <span class="tickTip" id="tip-${id}"><strong>${label}</strong>${note}<a href="${limDirectory+(yes?'#'+id:'')}" target="_blank" rel="noreferrer">View Professor Lim’s ${yes?'listing':'trials'}</a></span></span>`
}
function dismissTips(){
 document.querySelectorAll('.statusTick[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'))
}
function toggleTip(btn){
 const open=btn.getAttribute('aria-expanded')==='true'
 dismissTips()
 btn.setAttribute('aria-expanded',String(!open))
 btn.parentElement.classList.toggle('dismissed',open)
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.listing'))dismissTips()})
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.listing'))dismissTips()
 else e.target.closest('.listing').classList.remove('dismissed')
})
document.addEventListener('pointerover',e=>{
 const badge=e.target.closest('.listing')
 if(badge&&!badge.contains(e.relatedTarget))badge.classList.remove('dismissed')
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  dismissTips()
  document.querySelectorAll('.listing').forEach(el=>el.classList.add('dismissed'))
 }
})
function trialTotal(n){
 return ready?n+(n===1?' trial':' trials'):checking?'Loading…':'Unavailable'
}
function previewCount(i,value){
 return matching(radius(),{...answers,[i]:value}).length
}
function refreshOptions(){
 if(!modal.open)return
 const zip=$('#postcode')
 if(zip){
  const total=matching(Infinity).length
  $('#postcodeCount').textContent=trialTotal(total)
  $('#skipPostCount').textContent=trialTotal(total)
  const code=zip.value
  $('#zipPreview').textContent=ready&&/^\d{4}$/.test(code)&&postalPoints[code]?
   trialTotal(matching(10,answers,code).length)+' within 10 km · '+trialTotal(total)+' at any distance':''
 }
 const age=$('#ageAnswer')
 if(age){
  const valid=age.value!==''&&age.validity.valid
  $('#ageCount').textContent=valid?trialTotal(previewCount(0,age.valueAsNumber)):''
 }
 modal.querySelectorAll('[data-answer]').forEach(el=>{
  el.textContent=trialTotal(previewCount(+el.dataset.question,+el.dataset.answer))
 })
 const skip=$('#allDistances')
 if(skip)skip.textContent=trialTotal(matching(Infinity).length)
}

function prepare(rows){
 const ranked=['NCT05417516','NCT07085767','NCT07527819']
 for(const s of rows){
 const review=reviews[s.id]?.date===s.updated?reviews[s.id]:null
 const topic=/triple.negative/i.test(s.title)?'triple-negative breast cancer':/HER2.positive/i.test(s.title)?'HER2-positive breast cancer':/metastatic|advanced/i.test(s.title)?'advanced cancer':'breast cancer'
 const kind=s.phase==='Observational'?'Observational study of ':s.type==='New treatments'?'Treatment study for ':'Research on '
 s.name=review?.title||kind+topic
 s.blurb=review?.desc||'The registry lists breast cancer among the conditions studied. Open the original study overview for details and ask the team which groups are open.'
 s.rule=review?.rule||''
 s.focused=review?.breastOnly??s.conditions.every(c=>/breast|tnbc|dcis/i.test(c))
 s.rank=ranked.includes(s.id)?1000-ranked.indexOf(s.id):(s.focused?100:0)+s.sites.length
 s.search=[s.id,s.name,s.title,s.blurb,s.sponsor,...s.conditions,...s.sites.flatMap(l=>[l.city,l.name,l.zip,l.state])].join(' ').toLowerCase()
 }
 return rows.sort((a,b)=>b.rank-a.rank||b.updated.localeCompare(a.updated))
}
function tests(s){
 const [min,max]=s.age,r=s.rule,stages='DELM'.split('').map((l,i)=>r.includes(l)?i:-1).filter(i=>i!==-1),out=[]
 if(min!==null||max!==null)out.push([0,'Age',min!==null&&max!==null?min+'–'+max+' years':min!==null?min+' years or older':'Up to '+max+' years',v=>(min===null||v>=min)&&(max===null||v<=max)])
 if(stages.length)out.push([1,'Disease extent',stages.map(i=>quiz[1][1][i]).join(' or '),v=>stages.includes(v)])
 if(/[+-]/.test(r))out.push([2,'HER2',r.includes('+')?'Positive':'Negative',v=>v===(r.includes('+')?0:1)])
 if(/[hn]/.test(r))out.push([3,'Hormone receptors',r.includes('h')?'Positive':'Negative',v=>v===(r.includes('h')?0:1)])
 return out
}
function bad(s,a=answers){return tests(s).some(([i,,,ok])=>i in a&&a[i]!==-1&&!ok(a[i]))}
function pool(maxKm=radius(),a=answers,code=originCode(),only=limOnly){return all.filter(s=>book?saved.has(s.id):(!only||limIds.has(s.id))&&!bad(s,a)&&cardSites(s,maxKm,code).length>0&&s.search.includes(term.trim().toLowerCase()))}
const originCode=()=>typeof answers[4]==='string'?answers[4]:''
function siteKm(l,code=originCode()){
 if(!code)return Infinity
 const zip=l.zip.match(/^(?:[A-Z]{2,3}\s*|0)?(\d{4})$/i)?.[1]
 // Prefer the specific campus area for known generic or conflicting registry addresses.
 const area=({
  'Sydney|Westmead Breast Cancer Institute':'2145',
  'Sydney|Royal North Shore Hospital':'2065',
  'Sydney|GenesisCare St Leonards':'2065',
  'Sydney|St Vincents Hospital':'2010',
  'Adelaide|SOCRU':'5042',
  'Melbourne|The Royal Melbourne Hospital':'3052',
  'Melbourne|Peter MacCallum Cancer Centre-East Melbourne':'3002'
 })[l.city+'|'+l.name] || (l.city==='Melbourne'&&/^Peter MacCallum Cancer Cent/i.test(l.name)?'3052':zip)
 const point=postalPoints[area]||localityPoints[l.city]||(l.city==='Newcastle'&&/Calvary Mater/i.test(l.name)?postalPoints['2298']:null)
 if(!point)return Infinity
 const [a,b]=postalPoints[code], [c,d]=point, rad=Math.PI/180
 const h=Math.sin((a-c)*rad/2)**2+Math.cos(a*rad)*Math.cos(c*rad)*Math.sin((b-d)*rad/2)**2
 return 12742*Math.asin(Math.sqrt(Math.min(1,h)))
}
function kmLabel(k){
 if(!isFinite(k))return 'Distance unavailable'
 if(k===0)return 'Same postcode area'
 return k<1?'Under 1 km':'≈ '+Math.round(k).toLocaleString('en-AU')+' km'
}
function distanceBadge(l){
 return originCode()?'<span class="distance">'+kmLabel(siteKm(l))+'</span>':''
}
const distances=[10,25,50,100,Infinity]
const radius=()=>originCode()?(distances[answers[5]]??Infinity):Infinity
function updateDistances(){
 const list=$('#rangeList')
 if(!list||!modal.open)return
 const totals=ready?distances.map(km=>matching(km).length):[]
 const max=totals.at(-1)||1
 list.querySelectorAll('.rangeChoice').forEach((btn,i)=>{
  const n=totals[i],extra=i?n-totals[i-1]:0
  btn.querySelector('.total').textContent=ready?n+(n===1?' trial':' trials'):'…'
  btn.querySelector('.gain').textContent=extra>0?'+'+extra:''
  btn.style.setProperty('--amount',ready?100*n/max+'%':'0%')
 })
 $('#rangeNote').textContent=!ready?(checking?'Loading trial counts…':'Counts unavailable. You can still choose a distance.'):(live?'':'Saved data · ')+(category||term||locationFilter||[0,1,2,3].some(i=>answers[i]>=0)?'Your other filters apply. ':'')+'+ shows extra trials compared with the row above.'
}
function travelPrompt(continueQuiz=false){
 if(!originCode())return locationPrompt(!continueQuiz)
 popup(`<div class="kicker">${continueQuiz?'Refine your results · 2 of 6':'Travel distance'}</div>
 <h2>${quiz[5][0]}</h2>
 <p class="introNote">From <b>${originCode()}</b> · <button class="help" id="changeOrigin">Change postcode</button></p>
 <div id="rangeList">
 ${quiz[5][1].map((label,i)=>`<button class="option rangeChoice" aria-pressed="${answers[5]===i}" data-range="${i}"><span class="rangeName">${label}</span><span class="gain"></span><span class="total"></span>${icon(answers[5]===i?'check':'next',17)}<span class="meter" aria-hidden="true"></span></button>`).join('')}
 </div>
 <p id="rangeNote" class="subtle" role="status"></p>
 <p class="subtle distanceNote">Straight-line estimates. Travel may be longer. Distance limits hide sites with unknown locations.</p>
 <button class="help short" id="skipRange">I’m not sure · All distances <span id="allDistances" class="answerTotal"></span></button>`)
 refreshOptions()
 updateDistances()
 $('#changeOrigin').onclick=()=>locationPrompt(!continueQuiz)
 function choose(i){
  answers[5]=i;limit=9;draw()
  if(continueQuiz&&(!ready||filtered().length)&&[0,1,2,3].some(k=>!(k in answers)))refine()
  else modal.close()
 }
 modal.querySelectorAll('.rangeChoice').forEach(b=>b.onclick=()=>choose(Number(b.dataset.range)))
 $('#skipRange').onclick=()=>choose(-1)
}
function cardSites(s,maxKm=radius(),code=originCode()){
 const sites=s.sites.filter(l=>book||((!locationFilter||l.state===locationFilter)&&siteKm(l,code)<=maxKm))
 return code?sites.sort((a,b)=>siteKm(a,code)-siteKm(b,code)):sites
}
function locationPrompt(standalone=false){
 popup(`<div class="kicker">${standalone?'Search by location':'Refine your results · 1 of 6'}</div>
 <h2>Where are you based?</h2>
 <p class="introNote">Enter your Australian postcode to see the closest trial sites first.</p>
 <form id="postcodeForm"><label for="postcode">Postcode</label>
 <input type="text" id="postcode" inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{4}" placeholder="e.g. 2000" required value="${originCode()}">
 <div id="zipPreview" role="status"></div><div id="postalError" class="no" role="alert"></div>
 <button class="primary">Choose travel distance <span id="postcodeCount" class="answerTotal"></span> ${icon('arrow')}</button>
 </form>
 <button class="help short" id="skipPost">${standalone?'Clear postcode':'Skip this question'} <span class="answerTotal" id="skipPostCount"></span></button>
 ${standalone?'':'<button class="help short" style="float:right" onclick="modal.close()">Skip to trials</button>'}
 <details class="short"><summary>How distances work</summary><p>We estimate straight-line distances between postcode areas or suburbs. Hospital names can help resolve ambiguous registry addresses. Travel distances can be longer, especially in rural areas. Your postcode never excludes a trial.</p></details>`)
 $('#postcode').oninput=()=>{$('#postalError').textContent='';refreshOptions()}
 refreshOptions()
 const finish=(v,more)=>{
  answers[4]=v;delete answers[5];limit=9;draw()

  if(originCode()&&!book)travelPrompt(!standalone);else if(more)refine();else modal.close()
 }
 $('#skipPost').onclick=()=>finish(-1,!standalone)
 $('#postcodeForm').onsubmit=e=>{
  e.preventDefault()
  const code=$('#postcode').value
  if(!postalPoints[code]){$('#postalError').textContent='We couldn’t locate that postcode. Try a nearby suburb’s postcode or skip this step.';return}
  finish(code,e.submitter?.value==='continue')
 }
}

function matching(maxKm,a=answers,code=originCode(),only=limOnly){return pool(maxKm,a,code,only).filter(s=>book||!category||s.type===choices[category])}
function filtered(){
 const rows=matching(radius())
 if(!originCode())return rows
 const closest=new Map(rows.map(s=>[s,siteKm(cardSites(s)[0])]))
 return rows.sort((a,b)=>closest.get(a)-closest.get(b))
}
function switchCat(i){category=i;limit=9;draw()}
function clearAll(){limOnly=false;term='';category=0;locationFilter='';answers={};limit=9;browse()}
function browse(){history.replaceState(null,'',location.pathname);book=false;showList()}
function shortlist(){history.replaceState(null,'','#saved');book=true;showList()}
function showList(){
 mode='list';token++;focused='';updateSaved()
 main.innerHTML=`<section class="wide results">
 <h1>${book?'Saved studies':'Breast cancer trials'}</h1>
 ${book?'<div class="short"><button onclick="browse()">← Back to trials</button></div>':`<div class="toolbar"><label>${icon('search',20)}<input id="query" type="search" aria-label="Search studies" placeholder="Treatment, hospital, suburb or ID" value="${esc(term)}" oninput="term=this.value;limit=9;draw()"></label>
 <select id="region" aria-label="State or territory" onchange="locationFilter=this.value;limit=9;draw()"><option value="">All Australia</option>${Object.entries(regions).map(([n,c])=>`<option value="${c}" ${c===locationFilter?'selected':''}>${n}</option>`).join('')}</select>
 <button class="primary" id="refine" onclick="refine()">${icon('filter',18)} <span>Add filters</span></button></div>

 <div class="row"><div class="flex listingFilters"><div class="filters" id="tabs"></div><button id="limOnly" onclick="limOnly=!limOnly;history.replaceState(null,'',limOnly?'#verified':location.pathname);limit=9;draw()"></button></div><button id="reset" class="smallBtn" onclick="clearAll()">Clear filters</button></div>`}
 <div class="contextLine"><button class="nearButton" id="near" onclick="originCode()&&!book?travelPrompt():locationPrompt(true)"></button> <div class="registryStatus"><span id="source" role="status"></span> <button onclick="about()">How this works</button></div></div><div id="myInterests"></div><div id="hits"></div></section>`
 draw();scrollTo(0,0)
}
function draw(){
 refreshOptions()
 updateDistances()
 if(mode!=='list')return
 $('#myInterests').innerHTML=interestLinks()
 const p=pool(),rows=filtered()
 $('#near').innerHTML=icon('pin',17)+(originCode()?(book?'Closest to '+originCode():isFinite(radius())?'Within '+radius()+' km of '+originCode():'All distances from '+originCode())+' · Edit':'Enter postcode to sort by distance')
 const source=$('#source')
 source.parentElement.dataset.state=checking||!statusText?'loading':live?'live':'offline'
 source.textContent=live?statusText.split(' · ').pop():statusText||'Checking ClinicalTrials.gov…'
 const count=$('#studyCount')
 if(count)count.textContent=countText()
 if(!book){
 updateHint()
 $('#limOnly').setAttribute('aria-pressed',String(limOnly))
 $('#limOnly').innerHTML=seal(true)+' Verified '+(ready?matching(radius(),answers,originCode(),true).length:'')
 $('#reset').hidden=!(limOnly||term||locationFilter||category||Object.keys(answers).length)
 $('#tabs').innerHTML=choices.map((name,i)=>`<button aria-pressed="${category===i}" onclick="switchCat(${i})">${name} <span>${i?p.filter(s=>s.type===name).length:p.length}</span></button>`).join('')
 }
 const missing=book?[...saved].filter(id=>!all.some(t=>t.id===id)):[]
 $('#hits').innerHTML=`<p aria-live="polite" class="source short">${ready?rows.length+' '+(rows.length===1?'study':'studies')+(book?' in the current list':live?' with recruiting Australian sites':' in the saved registry snapshot'):'Getting study records…'}</p>
 ${!checking&&!live&&ready?'<div class="notice">Live status unavailable. Results are from a dated snapshot and may have changed. Check the official record before making plans. <button class="help" onclick="load()">Retry</button></div>':''}
 ${rows.length?`<div class="cards">${rows.slice(0,limit).map(card).join('')}</div>`:ready?`<div class="notice">${book?'No saved studies in the current list. Heart a trial to save it.':'No studies meet these filters. Try a wider travel distance or change your answers.'} <button class="help" onclick="clearAll()">Browse all studies</button></div>`:''}
 ${rows.length>limit?'<button class="pill more" onclick="limit+=9;draw()">Show more studies ↓</button>':''}
 ${missing.map(id=>`<div class="notice row">${official(id,id)} Outside the current list <button class="help" onclick="toggle('${id}')">Remove</button></div>`).join('')}
`
}
function heart(id){return icon('heart',20,saved.has(id)?'#f48ca4':'none')}
function toggle(id){
 if(saved.has(id))saved.delete(id);else saved.add(id)
 try{localStorage.setItem(savedKey,JSON.stringify([...saved]))}catch{toast('Storage unavailable. Saved for this page only.')}
 updateSaved()
 if(mode==='list')draw();else if($('#heart'))$('#heart').innerHTML=heart(id)+(saved.has(id)?' Saved':' Save')
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
const pausedSites=new Set()
function siteCarousel(s){
 const sites=cardSites(s)
 const paused=pausedSites.has(s.id)||reducedMotion.matches
 return `<div class="siteCycle" data-study="${s.id}">
 <div class="placeHeader">${icon('pin',16)}<span>${sites.length} ${book?'Australian':isFinite(radius())?'nearby':locationFilter||'Australian'} site${sites.length===1?'':'s'}</span>
 ${sites.length>1?`<button class="cycleToggle" aria-label="${paused?'Play':'Pause'} locations" onclick="toggleSites(this)">${cycleIcon(paused)}</button>
 <button class="cycleNext" aria-label="Next location" onclick="nextSite(this.parentElement.parentElement)"><span>1</span> / ${sites.length} ${icon('next',15)}</button>`:''}</div>
 ${originCode()&&sites.length>1?'<div class="nearest">Closest site · '+kmLabel(siteKm(sites[0]))+'</div>':''}
 <div class="places" aria-live="off">${sites.map((l,i)=>`<div class="place" aria-hidden="${i!==0}"><strong>${esc([l.city,l.state].filter(Boolean).join(', ')||'Australia')} ${distanceBadge(l)}</strong>${esc(l.name)}</div>`).join('')}</div></div>`
}
function cycleIcon(paused){
 return '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="'+(paused?'M4 2L14 8L4 14Z':'M3 2h3v12H3zM10 2h3v12h-3z')+'"/></svg>'
}
function toggleSites(btn){
 const id=btn.closest('.siteCycle').dataset.study,paused=btn.getAttribute('aria-label')==='Pause locations'
 if(paused)pausedSites.add(id);else pausedSites.delete(id)
 btn.setAttribute('aria-label',paused?'Play locations':'Pause locations')
 btn.innerHTML=cycleIcon(paused)
}
function nextSite(box){
 const slides=box.querySelectorAll('.place'),counter=box.querySelector('.cycleNext span')
 const index=Number(counter.textContent)
 slides[index-1].setAttribute('aria-hidden','true')
 slides[index%slides.length].setAttribute('aria-hidden','false')
 counter.textContent=index%slides.length+1
}
setInterval(()=>{
 if(document.hidden||modal.open||mode!=='list')return
 for(const btn of document.querySelectorAll('.cycleToggle[aria-label="Pause locations"]')){
  const box=btn.closest('.siteCycle'),rect=box.getBoundingClientRect()
  if(rect.bottom>0&&rect.top<innerHeight)nextSite(box)
 }
},4000)
reducedMotion.addEventListener('change',()=>{if(mode==='list')draw()})
const demoStatuses=['New','Under review','Contacted','Screening','Enrolled','Not eligible','Withdrawn']
const sharedFields=['Age','Breast cancer stage','HER2 status','Hormone receptors','Postcode','Travel distance']
const registrationFor=id=>EvaDemo.getAll().find(r=>r?.nct===id&&!r.example)
function demoRows(){
 return EvaDemo.getAll().filter(r=>r?.nct&&!r.example&&limIds.has(r.nct)).sort((a,b)=>b.time-a.time)
}
function canRegister(s){
 return !!s&&limIds.has(s.id)&&s.sites.some(l=>/Kinghorn/i.test(l.name))&&!bad(s)
}
function interestButton(s){
 if(!s||!limIds.has(s.id))return ''
 const row=registrationFor(s.id)
 if(row)return `<button class="interest registered" onclick="openInterest('${s.id}')">View registration · ${demoStatuses[row.stage]}${row.patientUnread?' · New reply':''}</button>`
 if(!canRegister(s))return ''
 return `<button class="interest" onclick="openInterest('${s.id}')">Register interest <small>Demo</small></button>`
}
function interestLinks(){
 const rows=demoRows()
 return rows.length?`<button class="myInterest" onclick="registrationsList()">My registrations (${rows.length})${rows.some(r=>r.patientUnread||r.changed)?' · New update':''}</button>`:''
}
function registrationsList(){
 popup('<h2>My registrations</h2><p>Demo activity in this browser</p>'+demoRows().map(r=>`<button class="option" onclick="openInterest('${r.nct}')"><span>${esc(EvaDemo.directory[r.nct].name)}<br><small>${demoStatuses[r.stage]}${r.patientUnread?' · New reply':''}</small></span>${icon('next')}</button>`).join(''))
}
function refreshInterest(){
 if(mode==='list')draw()
 else if($('#interestAction'))$('#interestAction').innerHTML=interestButton(all.find(s=>s.id===focused))
}
function openInterest(id){
 if(!limIds.has(id))return
 const existing=registrationFor(id)
 if(existing)return showInterest(existing)
 const s=all.find(t=>t.id===id)
 if(!canRegister(s))return popup('<h2>Review this study</h2><p>This study is no longer in the list or conflicts with your answers.</p>'+official(id))
 const fields=[0,1,2,3,4,5].map(i=>[sharedFields[i],i in answers?answerName(i):'Unanswered'])
 const previous=demoRows()[0]
 popup(`<div class="kicker">Verified listing · Demo</div><h2>Register interest</h2>
 <strong>${esc(s.name)}</strong><p class="subtle">${id} · Kinghorn Cancer Centre, Darlinghurst</p>
 <p class="demoInfo">Use fictional details only. This saves a demo registration in this browser. No information goes to the hospital. ${official(id,'Contact the actual team','#contacts-and-locations')}</p>
 <form id="interestForm">
 <label>Demo name<input required maxlength="70" name="person" autocomplete="off" value="${esc(previous?.name||'Alex Demo')}"></label>
 <label>Demo email<input required type="email" maxlength="120" name="email" autocomplete="off" value="${esc(previous?.email||'alex@example.com')}"></label>
 <h3>Your answers</h3>
 ${fields.map(([label,value])=>`<div class="shareLine"><span>${label}</span><b>${esc(value)}</b></div>`).join('')}
 <label>Message (optional)<textarea name="note" maxlength="1000" rows="2" placeholder="I’d like to discuss the study visits."></textarea></label>
 <label class="agree"><input type="checkbox" required name="consent"><span>These details are fictional. I agree to share them and the answers above with the demo co-ordinator on this browser.</span></label>
 <p id="submitError" class="no" role="alert"></p>
 <button class="primary" type="submit">Register interest</button></form>`)
 $('#interestForm').onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(e.target),person=data.get('person').trim(),email=data.get('email').trim()
  if(!person){$('#submitError').textContent='Add a demo name.';return}
  if(!canRegister(all.find(t=>t.id===id))){$('#submitError').textContent='Study availability has changed. Check the official listing.';return}
  const message=data.get('note').trim()||'I would like to register my interest in this study.'
  if(!EvaDemo.register(id,person,email,fields,message)){$('#submitError').textContent='Unable to save the registration. Check browser storage.';return}
  refreshInterest();showInterest(registrationFor(id),true)
 }
}
function showInterest(r,created=false){
 if(!r)return modal.close()
 if(r.patientUnread||r.changed)EvaDemo.change(r.id,x=>{x.patientUnread=false;x.changed=false})
 popup(`<div class="kicker">Demo · ${r.nct}</div><h2>${created?'Interest registered':'My registration'}</h2>
 <strong>${esc(EvaDemo.directory[r.nct].name)}</strong><p class="feedback">Status · ${demoStatuses[r.stage]}</p>
 <p class="demoInfo">Saved in this browser only. For a real enquiry, ${official(r.nct,'contact the study team','#contacts-and-locations')}.</p>
 <a class="teamJump" target="_blank" rel="noopener" href="./team.html#registration-${r.id}">View in co-ordinator dashboard →</a>
 <details class="short"><summary>Shared answers</summary>${r.fields.map(([k,v])=>`<div class="shareLine"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</details>
 <h3>Messages</h3><div id="interestChat">${r.chat.map(m=>`<div class="demoInfo"><b>${m.out?'Demo co-ordinator':'You'}</b><br>${esc(m.body)}</div>`).join('')}</div>
 <form id="sendReply" data-row="${r.id}"><textarea aria-label="Demo reply" maxlength="1000" rows="2" required placeholder="Write a demo reply"></textarea>
 <button class="primary">Send reply</button></form>
 <button class="help short" id="deleteInterest">Delete demo registration</button>`)
 $('#sendReply').onsubmit=e=>{
  e.preventDefault();const message=e.target.querySelector('textarea').value.trim()
  if(message&&EvaDemo.send(r.id,message,false))showInterest(EvaDemo.getAll()[r.id])
 }
 if(r.example)$('#deleteInterest').hidden=true
 $('#deleteInterest').onclick=()=>{
  if(confirm('Delete this demo registration, answers and conversation from both dashboards?')){
   EvaDemo.removeRegistration(r.id);modal.close();refreshInterest()
  }
 }
}
EvaDemo.listen(()=>{
 refreshInterest()
 const form=$('#sendReply')
 if(modal.open&&form){
  const message=form.querySelector('textarea').value
  showInterest(EvaDemo.getAll()[form.dataset.row])
  if(modal.open)$('#sendReply textarea').value=message
 }
})
modal.addEventListener('close',()=>{if($('#sendReply'))refreshInterest()})

function card(s){
 return `<article class="trial">${land(s.rank+1)}<button class="save" aria-label="Save ${esc(s.name)}" aria-pressed="${saved.has(s.id)}" onclick="toggle('${s.id}')">${heart(s.id)}</button>
 <div class="copy"><div class="row"><span class="listingGroup">${listingBadge(s.id)}<span class="${live?'open':'subtle'}">${live?'Recruiting':'Snapshot'}</span></span><span class="tag">${esc(s.phase)}</span></div><div class="kicker">${s.type}</div>
 <h3><button onclick="openTrial('${s.id}')">${esc(s.name)}</button></h3>${s.blurb?'<p>'+esc(s.blurb)+'</p>':''}
 ${!s.focused?'<p class="subtle">Ask if the breast cancer group is open at your site.</p>':''}
 ${book&&bad(s)?'<div class="no">Outside your current answers</div>':''}
 <div class="bottom">${siteCarousel(s)}</div>
 <div class="subtle">${s.id} · Updated ${date(s.updated)}</div>
 <button class="primary" onclick="openTrial('${s.id}')">View study ${icon('arrow')}</button>${interestButton(s)}</div></article>`
}
const answerName=i=>i===4&&answers[i]===-1?'Skipped':answers[i]===-1?'I’m not sure':i===4?answers[i]:i===0?answers[i]+' years':quiz[i][1][answers[i]]
function countText(){
 if(!ready)return 'Loading studies…'
 const n=filtered().length
 return n+(n===1?' study':' studies')+' to explore so far.'
}
function updateHint(){
 const btn=$('#refine')
 if(!btn)return
 const complete=[0,1,2,3].every(i=>i in answers)
 btn.querySelector('span').textContent=complete?'Edit filters':'Add filters'
 btn.classList.toggle('prompt',!modal.open&&!complete)
}
modal.addEventListener('close',updateHint)
function refine(id='',i=null){
 const t=all.find(s=>s.id===id),steps=t?tests(t).map(x=>x[0]):originCode()||!(4 in answers)?[4,5,0,1,2,3]:[4,0,1,2,3]
 if(i===null)i=steps.find(k=>!(k in answers))
 if(i===undefined){review(id);return}
 if(i===4)return locationPrompt()
 if(i===5)return travelPrompt(true)
 const [q,opts,why]=quiz[i]
 popup(`<div class="kicker">${t?'Study check':'Refine your results'} · ${steps.indexOf(i)+1} of ${steps.length}</div><h2>${q}</h2>
 ${!t&&i===0?'<p class="introNote">Four optional health questions help narrow your trial list. You can see results at any time.</p>':''}
 <details><summary>Why we ask</summary><p>${why}</p></details>
 ${i===0?`<form class="short row ageForm"><input id="ageAnswer" type="number" step="1" min="0" max="120" inputmode="numeric" required placeholder="Age in years" aria-label="Age in years" value="${answers[0]>=0?answers[0]:''}"><button class="primary">Continue <span class="answerTotal" id="ageCount" aria-live="polite"></span> →</button></form>`:opts.map((o,j)=>`<button class="option answerChoice" onclick="pick(${j})"><span>${o}</span><span class="answerTotal" data-question="${i}" data-answer="${j}"></span>${icon(answers[i]===j?'check':'next')}</button>`).join('')}
 <button class="option answerChoice" onclick="pick(-1)"><span>I’m not sure</span><span class="answerTotal" data-question="${i}" data-answer="-1"></span>${icon('next')}</button>
 <p class="feedback">${t?'Counts show trials across your search. The study team confirms eligibility.':'<span id="studyCount">'+countText()+'</span>'}</p>
 <div class="row"><button class="help" onclick="modal.close()">${t?'Back to study':Object.keys(answers).length?'Show results':'Skip to trials'}</button><button class="help" onclick="review('${id}')">Review answers</button></div>`)
 if(i===0)$('#ageAnswer').oninput=refreshOptions
 refreshOptions()
 window.pick=v=>{answers[i]=v;limit=9;if(t)updateCheck(t);else{draw()}
 if((t&&bad(t))||steps.every(k=>k in answers)){modal.close();if(!t&&ready)toast(filtered().length+' studies with your filters');return}
 refine(id)}
 if(i===0)modal.querySelector('form').onsubmit=e=>{e.preventDefault();window.pick(+e.target.querySelector('input').value)}
}
function review(id){
 popup('<h2>Your answers</h2><p>“I’m not sure” keeps all options for that question.</p>'+[4,5,0,1,2,3].map(i=>id&&!tests(all.find(s=>s.id===id)).some(([k])=>i===k)?"":`<button class="edit" onclick="refine('${id}',${i})">${quiz[i][0]}<span>${i in answers?esc(answerName(i)):'Unanswered'} · Edit</span></button>`).join('')+'<button class="pill" id="forget">Clear answers</button>')
 $('#forget').onclick=()=>{answers={};modal.close();if(id)updateCheck(all.find(s=>s.id===id));else showList()}
}
function back(){showList();scrollTo(0,scrollAt)}
function openTrial(id){
 const s=all.find(t=>t.id===id)
 if(!s)return back()
 if(mode==='list'){scrollAt=scrollY;history.pushState({study:id},'',location.pathname+'#'+id)}
 mode='detail';focused=id
 const sites=s.sites.slice().sort((a,b)=>originCode()?siteKm(a)-siteKm(b):Number(b.state===locationFilter)-Number(a.state===locationFilter))
 main.innerHTML=`<section class="wide"><div class="row"><button class="help" onclick="history.back()">← Back to ${book?'saved studies':'results'}</button><div class="flex"><button id="heart" class="pill" onclick="toggle('${id}')">${heart(id)}${saved.has(id)?' Saved':' Save'}</button><button class="pill" onclick="pdf('${id}')">Download PDF ↓</button></div></div>
 <div class="detail"><div>${land(s.rank+1)}<div class="kicker">${s.type} · ${esc(s.phase)}</div><h1>${esc(s.name)}</h1>
 <div class="source detailStatus">${listingBadge(id)} ${official(id,id)} · Updated ${date(s.updated)}</div>
 <p>${esc(s.blurb||s.sponsor)}</p><div class="source">${esc(statusText)} · ${live?'Recruiting in Australia':'Snapshot only. Check current status.'}</div>
 <details><summary>Original study overview</summary><h3>${esc(s.title)}</h3><p>Lead sponsor · ${esc(s.sponsor)}</p><p>${esc(s.conditions.join(' · '))}</p><div class="bodyCopy">${esc(s.summary)}</div></details>
 <details><summary>Full registry eligibility criteria</summary><p>Sex listed · ${esc(s.sex)}</p><div class="bodyCopy">${esc(s.criteria||'See the official record.')}</div>${official(id)}</details></div>
 <aside class="panel sitePanel"><div id="interestAction"></div><div id="check"></div>
 <details id="sites"><summary>${icon('pin',19)} Australian sites (${sites.length}) ${icon('next',18)}</summary>
 ${!book&&isFinite(radius())?'<p class="subtle">'+cardSites(s).length+' within your filters · All Australian sites listed below</p>':''}${originCode()?'<div class="source">Estimated straight-line distances from '+originCode()+' · Closest first</div>':''}<p>Confirm that the breast cancer group is open at your preferred hospital. You can contact the team directly without sharing your answers with Eva.</p>
 <div class="flex"><button class="primary" id="contact" onclick="contacts('${id}')">Look up study contacts</button>${official(id,'Official contacts and locations','#contacts-and-locations')}</div><div aria-live="polite" id="info"></div>
 <div class="siteRows">${sites.map(l=>`<div class="site"><b>${esc(l.name)}</b> ${distanceBadge(l)}<div>${esc([l.city,l.state,l.zip.replace(/^[A-Z]{2,3}\s*/,'')].filter(Boolean).join(' '))}</div></div>`).join('')}</div></details></aside></div></section>`
 updateCheck(s);scrollTo(0,0)
}
function updateCheck(s){
 $('#interestAction').innerHTML=interestButton(s)
 const rows=tests(s),more=rows.some(([i])=>!(i in answers)),conflict=bad(s)
 $('#check').innerHTML=`<div class="kicker">Optional eligibility check</div><h2>${conflict?'A criterion conflicts':more?'Could this fit?':rows.some(([i])=>answers[i]>=0)?'Possible match':'Needs team review'}</h2>
 <p>${conflict?'We’ve removed this study from your filtered results. Review your answers or ask the team.':'This checks only the criteria below. The study team must review all other requirements.'}</p>
 ${rows.map(([i,label,req,ok])=>`<div class="resultLine"><strong>${label}</strong> · ${req}<div class="${answers[i]>=0&&!ok(answers[i])?'no':'subtle'}">${i in answers?'Your answer · '+answerName(i)+(answers[i]===-1?' · Check with team':ok(answers[i])?' ✓':' · Outside criterion'):'Unanswered'}</div></div>`).join('')}
 ${more?'<button class="primary" onclick="refine(\''+s.id+'\')">Check eligibility →</button>':''}
 <button class="help" onclick="review('${s.id}')">Review answers</button>`
}
async function contacts(id){
 const info=$('#info');info.textContent='Checking the official record…'
 try{
 const p=(await retrieve('https://clinicaltrials.gov/api/v2/studies/'+id)).protocolSection
 if(!study(p)){all=all.filter(s=>s.id!==id);if(focused===id){back();popup('<h2>Availability changed</h2><p>This study no longer lists a recruiting Australian site in this search.</p>'+official(id))}return}
 const c=p.contactsLocationsModule,group=(label,people)=>(people||[]).filter(x=>x.role==='CONTACT'&&(x.email||x.phone)).map(x=>{
 const mail=/^[\w.+-]+@[\w.-]+$/.test(x.email||'')?`<a href="mailto:${esc(x.email)}?subject=Australian%20sites%20for%20${id}">${esc(x.email)}</a>`:''
 const tel=x.phone?`<a href="tel:${x.phone.replace(/[^+0-9]/g,'')}">${esc(x.phone)}</a> ${x.phoneExt?' ext. '+esc(x.phoneExt):''}`:''
 return `<div class="site"><b>${esc(label)}</b> · ${esc(x.name)}<div class="flex">${mail} ${tel}</div></div>`
 }).join('')
 info.innerHTML=group('Central team',c.centralContacts)+c.locations.filter(l=>l.country==='Australia'&&l.status==='RECRUITING').map(l=>group([l.facility,l.city].join(' '),l.contacts)).join('')||'Please use the official contacts link above for enquiry options.'
 }catch{info.textContent='Contact lookup unavailable. Use the official contacts link above.'}
}
async function pdf(id){
 try{
 if(!window.downloadReal)await new Promise((resolve,reject)=>{const el=document.createElement('script');el.src='./pdf-tools.js';el.onload=resolve;el.onerror=reject;document.body.append(el)})
 await downloadReal(all.find(t=>t.id===id))
 }catch(e){console.error(e);window.print()}
}
let checking=false
async function load(){
 if(checking)return
 checking=true;statusText='Checking ClinicalTrials.gov…';draw()
 const refresh=refreshRegistry().catch(()=>null)
 try{reviews=await retrieve('./review.json')}catch{}
 if(!ready)try{const snap=await retrieve('./au.json');stamp=snap.asOf;all=prepare(snap.studies);ready=true}catch{}
 draw()
 const rows=await refresh
 checking=false;live=!!rows
 if(live){all=prepare(rows);ready=true}
 statusText=live?'ClinicalTrials.gov · Last updated '+new Date().toLocaleDateString('en-AU'):ready?'Saved data from '+date(stamp):'Registry unavailable'
 if(mode==='detail'&&!all.some(s=>s.id===focused)){back();popup('<h2>Study no longer in this search</h2>')}
 else if(mode==='list')draw();else if(focused&&!modal.open){const y=scrollY;openTrial(focused);scrollTo(0,y)}
 if(!ready)$('#hits').innerHTML='<p>Couldn’t load studies. <button class="help" onclick="load()">Retry</button> or <a href="https://clinicaltrials.gov/search?cond=Breast%20Cancer&country=AU">search the registry</a>.</p>'
}
window.onpopstate=()=>{const id=history.state?.study;if(all.some(t=>t.id===id)){mode='detail';openTrial(id)}else back()}
book=location.hash==='#saved';showList();
if(/^#example-\d+$/.test(location.hash)){
 const sample=EvaDemo.getAll()[Number(location.hash.slice(9))]
 if(sample?.example)showInterest(sample)
}
if(location.hash.startsWith('#interest-')&&registrationFor(location.hash.slice(10)))openInterest(location.hash.slice(10))
load().then(()=>{const id=location.hash.slice(1);if(all.some(s=>s.id===id)){history.replaceState(null,'',location.pathname);openTrial(id)}})

if(!location.hash){
 const key='eva.registry.intro.3'
 let first=true
 try{first=!localStorage.getItem(key);if(first)localStorage.setItem(key,'seen')}catch{}
 if(first){refine();updateHint()}
}
