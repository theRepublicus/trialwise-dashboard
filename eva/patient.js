// Local preferences are opt-in. The demo registration store has separate consent.
const profileKey='eva.finder.preferences.v1',compareSet=new Set(),chosen=new Map()
let remember=false,section='saved',hinted=false
const findStudy=id=>all.find(s=>s.id===id)
function restoreProfile(){
 try{
 const a=JSON.parse(localStorage.getItem(profileKey))
 if(!a)return
 remember=true
 for(let i=0;i<quiz.length;i++){
 const v=a[i]
 if(v===-1||(i===4?typeof v==='string'&&/^\d{4}$/.test(v)&&postalPoints[v]:Number.isInteger(v)&&v>=0&&v<(i===0?121:quiz[i][1].length)))answers[i]=v
 }
 }catch{}
}
addEventListener('storage',e=>{
 if(e.key===profileKey||e.key===null){
 remember=false
 if(e.newValue){answers={};restoreProfile()}
 if(mode==='list')draw()
 }
})
function persist(){
 if(!remember)return
 try{localStorage.setItem(profileKey,JSON.stringify(answers))}catch{remember=false;toast('Could not save answers on this device.')}
}
function memoryBox(){
 return `<div class="memory"><label><input type="checkbox" ${remember?'checked':''} onchange="setMemory(this)"> Remember my answers on this device</label>
 <small>Includes health answers and postcode. Anyone using this browser could see them. Untick to delete the saved copy. Demo registrations are stored separately.</small></div>`
}
function setMemory(input){
 remember=input.checked
 if(remember)persist()
 else try{localStorage.removeItem(profileKey)}catch{toast('Could not remove data. Clear site storage in your browser.')}
 input.checked=remember
}
const followUps=[
 ['Have you had surgery to remove breast cancer?', ['Yes','No'],'Some studies take place after surgery. We can flag those for you.'],
 ['Are you taking hormone therapy for breast cancer now?', ['Yes','No'],'Some studies involve hormone therapy. Ask your oncologist how participation might affect your treatment.'],
 ['Has a tumour test found a PIK3CA gene change?', ['Yes','No'],'Some treatment studies focus on this gene change. Your care team can check your report.'],
 ['Has your breast cancer returned after treatment?', ['Yes','No'],'Some studies focus on cancer that has returned or grown again.'],
 ['Have you had chemotherapy for breast cancer before?', ['Yes','No'],'Some study groups have specific requirements about earlier chemotherapy.']
]
const topics=['After surgery','Hormone treatment','PIK3CA','Cancer returning','Prior chemotherapy']
function related(s,i){
 if(!s.current)return false
 return [ /after surgery|when surgery shows/i.test(s.blurb),/hormone treatment|hormone therapy/i.test(s.blurb),/PIK3CA/.test(s.blurb),['NCT06982521','NCT07173751','NCT06926920'].includes(s.id),['NCT06926920','NCT04889924'].includes(s.id)][i-6]
}
function flags(s){return topics.filter((_,j)=>answers[j+6]===0&&related(s,j+6))}
function useful(){
 const rows=filtered()
 return [6,7,8,9,10].filter(i=>rows.some(s=>related(s,i))&&rows.some(s=>!related(s,i)))
}
function extra(i){
 if(book)browse()
 const possible=useful(),k=i??possible.find(n=>!(n in answers))
 if(k==null){modal.close();return}
 const count=filtered().filter(s=>related(s,k)).length
 popup(`<div class="kicker">Optional · Study topics</div><h2>${quiz[k][0]}</h2><details><summary>Why we ask</summary><p>${quiz[k][2]}</p></details>
 <p>Your answer can highlight studies to discuss. It won’t rule any out.</p>
 ${[0,1,-1].map(v=>`<button class="option" onclick="chooseTopic(${k},${v})">${quiz[k][1][v]||'I’m not sure'}<small>${trialTotal(filtered().length)}${!v?' · '+count+' highlighted':''}</small></button>`).join('')}
 <button class="help short" onclick="modal.close()">Show results</button>`)
}
function chooseTopic(i,v){answers[i]=v;persist();draw();extra()}
const detailsById={
 NCT05417516:['After breast-conserving surgery, with no cancer in the lymph nodes','Five radiation treatments, once a day over one week.','Researchers assess outcomes at three years. Ask about follow-up visits.'],
 NCT07173751:['Inoperable recurrent or metastatic triple-negative or ER-low, HER2-negative breast cancer','Two groups assigned by chance. Both receive chemotherapy.'],
 NCT04947189:['Breast cancer subtypes vary by study part. Part 2 focuses on triple-negative disease.','Ask which study part is open and about previous treatment requirements.'],
 NCT06784193:['The breast cancer group studies advanced or metastatic ER-positive, HER2-negative disease.','OP-3136 alone or with other medicines, depending on the study group.'],
 NCT06926920:['Locally advanced or metastatic triple-negative breast cancer','The timing and dose depend on the group. Ask about earlier treatment requirements.'],
 NCT06982521:['Advanced hormone receptor-positive, HER2-negative breast cancer with a PIK3CA change','Participants receive fulvestrant with either zovegalisib or capivasertib.']
}
function audience(s){
 const stages=tests(s).find(t=>t[0]===1)
 return (s.current&&detailsById[s.id]?.[0])||stages?.[2]||(s.focused?'Breast cancer · confirm the subtype with the team':'Several cancer types · confirm the breast cancer group is open')
}
const schedule={
 NCT05417516:['Five radiation treatments, once a day over one week.'],
 NCT07072728:['A follow-up visit three months after week 10 of the final cycle. Ask about earlier appointments.'],
 NCT07339176:['Injections every two weeks plus clinic checks, scans and samples.','Injections for eight or twelve weeks. Ask about follow-up.'],
 NCT07527819:[null,'Follow-up for up to 24 months after treatment.'],
 NCT07623369:[null,'Treatment and follow-up are each expected to last about 6 to 12 months.'],
 NCT05696626:['One group receives injections on days 1, 15 and 29, then monthly. Ask about visits for the tablet group.'],
 NCT06242470:['The pembrolizumab schedule is every three weeks. Confirm which group is open.'],
 NCT07062965:['Daily tablets at home in 28-day cycles. The fulvestrant group also receives injections at the clinic.']
}
function facts(s){
 const timing=s.current&&schedule[s.id]||[]
 const data=s.current&&detailsById[s.id]||[]
 return [['Who it’s for',audience(s)],['Study plan',s.blurb+(data[1]&&s.id!=='NCT05417516'?' '+data[1]:'')],['Visits',timing[0]||'Ask how often you would attend and which visits can happen closer to home.'],['Duration',timing[1]||data[2]||'Ask about the study length and follow-up schedule.'],['Costs','Ask about out-of-pocket costs and travel reimbursement.'],['Current treatment','Ask your oncologist whether your treatment would need to change.']]
}
function readable(x){return x==='HER2'?x:x==='Disease extent'?'stage':x.toLowerCase()}
function evidence(s){
 if(bad(s))return 'An answer conflicts with a listed criterion'
 const rows=tests(s),met=rows.filter(([i])=>answers[i]>=0).map(r=>r[1]),missing=rows.filter(([i])=>!(answers[i]>=0)).map(r=>r[1])
 if(!met.length&&rows.some(([i])=>answers[i]===-1)&&rows.every(([i])=>i in answers))return 'Ask the team to check '+rows.map(r=>readable(r[1])).join(', ')
 if(!met.length)return rows.length?'Check '+rows.map(r=>readable(r[1])).join(', '):'Ask the team to review eligibility'
 return met.join(', ')+(met.length===1?' fits':' fit')+' · '+(missing.length?'Confirm '+missing.map(readable).join(', '):'Other criteria need review')
}
function ordered(s){
 return [...s.sites].sort((a,b)=>Number(b.state===locationFilter)-Number(a.state===locationFilter)||(originCode()?siteKm(a)-siteKm(b):0))
}
function selected(s){
 const sites=ordered(s)
 return sites.find(l=>l===chosen.get(s.id))||sites[0]
}
function siteLabel(l){
 return /^(?:clinical trial site|research site|study site|.* recruiting site|.* investigative site)$/i.test(l.name.trim())?'Hospital name unavailable':l.name
}
function siteText(l){return [siteLabel(l),l.city,l.state,originCode()?kmLabel(siteKm(l)):''].filter(Boolean).join(' · ')}
function chooseSite(id,n){
 const s=findStudy(id)
 chosen.set(id,s.sites[n])
 openTrial(id)
 $('#contact').focus()
}
function compareButton(s){
 return `<button class="comparePick" aria-label="Compare ${esc(s.name)}" aria-pressed="${compareSet.has(s.id)}" onclick="pickCompare('${s.id}')">${compareSet.has(s.id)?'✓ Added':'+ Compare'}</button>`
}
function pickCompare(id){
 if(compareSet.has(id))compareSet.delete(id)
 else if(compareSet.size<3)compareSet.add(id)
 else return toast('Choose up to three. Remove one to add another.')
 if(mode==='detail')$('#detailCompare').innerHTML=compareButton(findStudy(id))
 else draw()
 compareBar()
}
function compareBar(){
 for(const id of compareSet)if(!findStudy(id))compareSet.delete(id)
 $('#compareBar').hidden=!compareSet.size
 document.body.classList.toggle('comparing',!!compareSet.size)
 $('#compareBar').innerHTML=`<button onclick="compareView()">Compare studies (${compareSet.size}/3) →</button><button aria-label="Clear comparison" onclick="compareSet.clear();compareBar();if(mode==='detail')openTrial(focused);else draw()">✕</button>`
}
function compareView(){
 const rows=[...compareSet].map(findStudy).filter(Boolean)
 if(!rows.length)return modal.close()
 const table=[['Study',s=>`<button class="help" onclick="modal.close();openTrial('${s.id}')">${esc(s.name)}</button><br><button class="removePick" onclick="pickCompare('${s.id}');compareView()">Remove</button>`],['Hospital',s=>esc(siteText(selected(s)))],['Eligibility',s=>esc(evidence(s))+'<br>'+tests(s).map(t=>esc(t[1]+' · '+t[2])).join('<br>')],...facts(rows[0]).map(([key],i)=>[key,s=>esc(facts(s)[i][1])])]
 popup(`<div class="matrix"><h2>Compare studies</h2><p>${rows.length===1?'Choose up to two more studies from your results.':'Swipe across on mobile. Confirm eligibility and local openings with each team.'}</p><div class="scrollTable" tabindex="0"><table>${table.map(([key,fn])=>`<tr><th scope="row">${key}</th>${rows.map(s=>'<td>'+fn(s)+'</td>').join('')}</tr>`).join('')}</table></div><button class="primary" onclick="brief([...compareSet])">Share with my oncologist ↓</button> <button class="help" onclick="modal.close()">Keep browsing</button></div>`)
}
function relevance(s){
 if(bad(s))return '<div class="fit changed">Saved earlier · Outside your current answers</div>'
 const reasons=[],eligible=tests(s).filter(([i,,,ok])=>answers[i]>=0&&ok(answers[i])).map(r=>r[0])
 const labels=['age','stage','HER2 status','hormone receptor status']
 const traits=[1,2,3,0].filter(i=>eligible.includes(i)).map(i=>labels[i])
 const fields=new Intl.ListFormat('en-AU').format(traits)
 if(fields==='age')reasons.push('You’re in the study’s age range.')
 else if(traits.length)reasons.push(`Your ${fields} ${traits.length===1?'matches':'match'} the study description.`)
 const topics=flags(s)
 if(topics.length)reasons.push('Related to your answers · '+topics.join(' · '))
 const sites=s.sites.filter(l=>book||!locationFilter||l.state===locationFilter)
 const close=sites.filter(l=>siteKm(l)<=radius()).length
 if(isFinite(radius())&&close)reasons.push(`${close} ${close===1?'site':'sites'} within your ${radius()} km range.`)
 else if(!book&&locationFilter&&sites.length)reasons.push(`A site is listed in ${locationFilter}.`)
 else if(!book&&limOnly&&limIds.has(s.id))reasons.push('Listed by Kinghorn.')
 else if(!book&&term.trim())reasons.push(`The listing includes “${term.trim().slice(0,45)}”.`)
 const specific=(s.current&&detailsById[s.id]?.[0])||tests(s).some(t=>t[0]===1)
 if(!reasons.length&&specific)reasons.push(audience(s))
 if(!reasons.length){
 const subject=s.focused?(s.type==='New treatments'?'Breast cancer treatment study':'Breast cancer research'):'Includes breast cancer'
 reasons.push(`${subject} · ${s.sites.length} Australian ${s.sites.length===1?'site':'sites'}`)
 }
 if(!traits.length&&!(isFinite(radius())&&close))return `<div class="fit context"><span aria-hidden="true">ⓘ</span><div><strong>Why you’re seeing this</strong>${esc(reasons.slice(0,2).join(' '))}</div></div>`
 return `<div class="fit"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="M2 10h4v11H2zM6 11c3-2 5-5 5-9 4 0 4 4 3 7h6a2 2 0 0 1 2 2.4l-1.8 8a2 2 0 0 1-2 1.6H6"/></svg><div><strong>${traits.length?'Why this might fit':'Matches your distance filter'}</strong>${esc(reasons.slice(0,2).join(' '))}</div></div>`
}
function card(s){
 const l=selected(s),near=cardSites(s),more=near.includes(l)?near.length-1:near.length
 return `<article class="trial"><div class="copy"><div class="cardTop"><div class="kicker">${book?s.type+' · ':''}${esc(s.phase)}</div><button class="save" aria-label="Save ${esc(s.name)}" aria-pressed="${saved.has(s.id)}" onclick="toggle('${s.id}')">${heart(s.id)}</button></div>
 <h3><button onclick="openTrial('${s.id}')">${esc(s.name)}</button></h3>
 <div class="local">${icon('pin',18)}<div><strong>${esc(siteLabel(l))}</strong><br>${esc(l.city)} ${distanceBadge(l)} ${!near.includes(l)?' · Selected outside filters':more>0?' · +'+more+' more':''}</div></div>
 <p>${esc(s.shortPlan)}</p>
 ${relevance(s)}
 <div class="cardBottom"><button class="primary" onclick="openTrial('${s.id}')">View study →</button>${compareButton(s)}</div>
 <div class="sources">${listingBadge(s.id)}<span>${live?'Recruiting':'Snapshot'} · ${s.id}</span></div>
 </div></article>`
}
function sitePanel(s){
 const l=selected(s),id=s.id
 return `<div class="kicker">Your study site</div><h2>${esc(siteLabel(l))}</h2><div>${esc(l.city)} · ${esc(l.state)} ${distanceBadge(l)}</div>
 <details id="sites"><summary>Australian sites (${s.sites.length})</summary>
 <p>All listed sites, including those outside your filters. Distances are straight-line estimates.</p>
 ${ordered(s).map(x=>`<button class="siteSelect" aria-pressed="${x===l}" onclick="chooseSite('${id}',${s.sites.indexOf(x)})">${x===l?'✓ ':''}${esc(siteText(x))}</button>`).join('')}</details>
 <button class="primary" id="contact" onclick="contacts('${id}')">Contact study team</button>
 <div aria-live="polite" id="info"></div><div class="official">${official(id,'Registry contacts ↗','#contacts-and-locations')}</div>
 <small>Confirm your group is open at this hospital before travelling.</small>`
}
function openTrial(id){
 const s=findStudy(id)
 if(!s)return back()
 if(mode==='list'){scrollAt=scrollY;history.pushState({study:id},'',location.pathname+'#'+id)}
 else if(id!==focused)history.replaceState({study:id},'',location.pathname+'#'+id)
 mode='detail';focused=id
 main.innerHTML=`<section class="wide navigator"><div class="navline"><button class="help" onclick="history.back()">← Back to ${book?'My trials':'results'}</button><div class="flex"><button id="heart" class="pill" onclick="toggle('${id}')">${heart(id)}${saved.has(id)?' Saved':' Save'}</button><span id="detailCompare">${compareButton(s)}</span><button class="pill" onclick="brief(['${id}'])">Download PDF ↓</button></div></div>
 <div class="layout"><div class="intro"><div class="kicker">${s.type} · ${esc(s.phase)}</div><h1>${esc(s.name)}</h1>
 <div class="sources">${listingBadge(id)} ${official(id,id)} · ${live?'Recruiting':'Snapshot only'} · Updated ${date(s.updated)}</div><p>${esc(s.blurb)}</p>
 <div class="who"><b>Who it’s for</b> · ${esc(audience(s))}</div></div>
 <aside class="station"><div class="sheet">${sitePanel(s)}</div><div id="interestAction"></div></aside>
 <div class="sheet" id="check"></div>
 <div class="sheet"><h2>What participation involves</h2>${facts(s).slice(1).map(([k,v])=>`<div class="fact"><b>${k}</b><span>${esc(v)}</span></div>`).join('')}
 <details><summary>Original study overview</summary><h3>${esc(s.title)}</h3><p>Lead sponsor · ${esc(s.sponsor)}</p><div class="bodyCopy">${esc(s.summary)}</div></details>
 <details><summary>Full registry eligibility criteria</summary><p>Sex listed · ${esc(s.sex)}</p><div class="bodyCopy">${esc(s.criteria)}</div>${official(id)}</details></div></div></section>`
 updateCheck(s);scrollTo(0,0)
}
function updateCheck(s){
 $('#interestAction').innerHTML=interestButton(s)
 const rows=tests(s),more=rows.some(([i])=>!(i in answers))
 $('#check').innerHTML=`<div class="kicker">Eligibility · Partial check</div><h2>${esc(evidence(s))}</h2>
 ${bad(s)?'<p>Removed from your results. You can review your answers or ask the team.</p>':''}
 ${rows.map(([i,label,req,ok])=>`<div class="fact"><b>${label}</b><span>${esc(req)}<br><span class="${answers[i]>=0&&!ok(answers[i])?'no':'subtle'}">${i in answers?esc(answerName(i))+(answers[i]===-1?' · Check with team':ok(answers[i])?' ✓':' · Outside criterion'):'Unanswered'}</span></span></div>`).join('')}
 <p>Only the study team can confirm eligibility. Ask about prior treatment, test results and other requirements.</p>
 ${more?'<button class="primary" onclick="refine(\''+s.id+'\')">Check eligibility →</button>':''}
 <button class="help" onclick="review('${s.id}')">Review answers</button>`
}

function emptyState(){
 const wide=matching(Infinity)
 if(isFinite(radius())&&wide.length){
 const unknown=wide.filter(s=>!cardSites(s,Infinity).some(l=>isFinite(siteKm(l)))).length
 return `<div class="sheet"><h2>No listed site within ${radius()} km of ${originCode()}</h2><p>Keep your health answers and see sites farther away, closest first. Ask which visits could happen closer to home.</p>
 <button class="primary" onclick="answers[5]=4;persist();chosen.clear();draw()">Show nearest sites farther away · ${trialTotal(wide.length)}</button>
 ${unknown?'<p>Distance unavailable for '+unknown+' studies. These appear last.</p>':''}</div>`
 }
 return '<div class="sheet"><h2>No studies found with these filters</h2><p>Try a wider search or switch study type. Your health answers will stay in place.</p><button class="primary" onclick="expandSearch()">Search across Australia</button> <button class="help" onclick="review()">Review answers</button></div>'
}
function expandSearch(){term=locationFilter='';limOnly=false;chosen.clear();if(originCode())answers[5]=4;persist();browse()}
function dashboard(){
 const regs=demoRows(),recommend=section==='recommended'
 const rows=recommend?all.filter(s=>!bad(s)&&s.sites.some(l=>siteKm(l)<=radius())).sort((a,b)=>flags(b).length-flags(a).length||siteKm(selected(a))-siteKm(selected(b))):all.filter(s=>saved.has(s.id))
 const tabs=['Saved','Recommended','Enquiries','Messages']
 const isMessage=section==='messages'
 const unread=regs.filter(r=>r.patientUnread).length
 $('#hits').innerHTML=`<div class="dashTabs">${tabs.map(t=>`<button aria-pressed="${section===t.toLowerCase()}" onclick="section='${t.toLowerCase()}';limit=9;draw()">${t} ${t==='Saved'?saved.size:t==='Enquiries'?regs.length:t==='Messages'&&unread?unread+' new':''}</button>`).join('')}</div>
 ${memoryBox()}<button class="help" onclick="review()">Review or clear answers</button>
 ${recommend||section==='saved'?`<p>${recommend?'Based on your answers and distance. Confirm eligibility with the team.':'Saved on this browser. Anyone using this device may see these studies.'} ${live?'':' · '+esc(statusText)}</p>
 ${rows.length?`<div class="cards">${rows.slice(0,limit).map(card).join('')}</div>${rows.length>limit?'<button class="pill more" onclick="limit+=9;draw()">Show more studies</button>':''}`:'<div class="sheet">'+(recommend?'No nearby studies in your current range.':'Use the heart on a study to save it here.')+' <button class="help" onclick="browse()">Find trials →</button></div>'}
 ${recommend?'':[...saved].filter(id=>!findStudy(id)).map(id=>`<p>${official(id,id)} · Outside current results <button onclick="toggle('${id}')">Remove</button></p>`).join('')}`:
 `<p>Demo only · Stored in this browser. No information goes to hospitals.</p>${regs.map(r=>`<button class="thread" onclick="openInterest('${r.nct}')"><strong>${esc(EvaDemo.directory[r.nct].name)}</strong><span>${demoStatuses[r.stage]} ${r.changed?' · Updated':''} ${r.patientUnread?' · New reply':''}</span><small>${isMessage?esc(r.chat.at(-1)?.body||'Open conversation'):'Kinghorn Cancer Centre · Darlinghurst'}</small></button>`).join('')||'No demo '+section+' yet.'}`}`
}
function brief(ids){
 const studies=ids.map(findStudy).filter(Boolean)
 popup(`<h2>For my oncologist</h2><p>Download a PDF to share at your appointment. Nothing is sent automatically.</p>${studies.map(s=>`<p><b>${esc(s.name)}</b><br>${esc(siteText(selected(s)))}</p>`).join('')}
 <p>Includes study plans, selected sites, published criteria and questions to ask. The site may reveal your area.</p>
 ${Object.keys(answers).filter(i=>+i!==4&&+i!==5).map(i=>`<label class="shareAnswer"><input type="checkbox" value="${i}"> Include ${sharedFields[i]} · ${esc(answerName(+i))}</label>`).join('')}
 <button class="primary" id="createPDF">Download PDF ↓</button><div id="pdfNote" role="status"></div>`)
 $('#createPDF').onclick=async e=>{
 const button=e.currentTarget,note=$('#pdfNote')
 button.disabled=true;note.textContent='Preparing your PDF…'
 const labels=[...modal.querySelectorAll('input:checked')].map(x=>sharedFields[x.value]+' · '+answerName(+x.value))
 try{
 if(!window.downloadReal)await new Promise((resolve,reject)=>{const el=document.createElement('script');el.src='./pdf-tools.js';el.onload=resolve;el.onerror=reject;document.body.append(el)})
 await downloadReal(studies,labels)
 note.textContent='PDF ready. Check your downloads.'
 }catch{note.textContent='PDF unavailable. Try again when connected.'}
 button.disabled=false
 }
}
