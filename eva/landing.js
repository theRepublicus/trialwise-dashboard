// The patient homepage and results share one in-memory search and one registry refresh.
let homeRoot,homeType=0,homeCode=''
const homeEl=id=>homeRoot.getElementById(id)
function onHomeRoute(){
 return location.hash==='#home'||(!location.hash&&!location.pathname.endsWith('finder.html'))
}
function jumpHome(id){
 const target=homeEl(id)
 target.focus({preventScroll:true})
 target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
function homePage(push=true){
 if(mode==='home'&&push){scrollTo(0,0);return}
 if(push)history.pushState(null,'',location.pathname+(location.pathname.endsWith('finder.html')?'#home':''))
 book=false;mode='home';focused='';token++;homeCode='';editingAnswer=null
 document.body.classList.add('home')
 main.innerHTML='<div id="patientHome"></div>'
 homeRoot=$('#patientHome').attachShadow({mode:'open'})
 homeRoot.append($('#homeTemplate').content.cloneNode(true))
 homeEl('explore').onclick=()=>jumpHome('heading')
 homeEl('postcode').value=originCode()
 homeEl('search').onsubmit=e=>{
  e.preventDefault()
  const field=homeEl('postcode')
  if(!/^\d{4}$/.test(field.value)||!postalPoints[field.value]){
   homeEl('error').textContent='Enter a four-digit Australian postcode or try a nearby suburb.'
   field.setAttribute('aria-invalid','true');field.focus();return
  }
  homeCode=field.value
  homeEl('start').hidden=true;homeEl('travel').hidden=false
  homeEl('ask').textContent='How far can you travel from '+homeCode+'?'
  homeEl('ranges').replaceChildren(...distances.map((km,i)=>{
   const b=document.createElement('button')
   b.textContent=isFinite(km)?km+' km':'Anywhere'
   b.append(document.createElement('small'))
   b.onclick=()=>homeSearch(homeCode,i,0)
   return b
  }))
  refreshHome()
  homeEl('ask').focus({preventScroll:true})
 }
 homeEl('postcode').oninput=e=>{homeEl('error').textContent='';e.target.removeAttribute('aria-invalid')}
 homeEl('change').onclick=()=>{
  homeCode='';homeEl('start').hidden=false;homeEl('travel').hidden=true
  homeEl('postcode').focus()
 }
 homeEl('any').onclick=()=>homeSearch('',-1,0)
 homeEl('tx').onclick=()=>{homeType=0;refreshHome()}
 homeEl('rs').onclick=()=>{homeType=1;refreshHome()}
 homeEl('more').onclick=()=>homeSearch(originCode(),answers[5],homeType)
 draw();scrollTo(0,0)
}
function homeSearch(code,range,type){
 category=type;term='';locationFilter='';limOnly=false;chosen.clear()
 answers[4]=code||-1
 if(code&&range!==undefined)answers[5]=range
 else delete answers[5]
 sortBy='verified';limit=innerWidth<700?3:9
 persist()
 history.pushState(null,'',location.pathname+'#results')
 showList()
 $('.categoryHeading h1').tabIndex=-1
 $('.categoryHeading h1').focus({preventScroll:true})
}
function refreshHome(){
 if(mode!=='home')return
 const candidates=all.filter(s=>!bad(s,answers))
 if(homeCode){
  const treatment=candidates.filter(s=>s.type===choices[0])
  homeEl('ranges').querySelectorAll('small').forEach((node,i)=>{
   const n=treatment.filter(s=>s.sites.some(l=>siteKm(l,homeCode)<=distances[i])).length
   node.textContent=ready?n+' treatment '+(n===1?'trial':'trials'):''
  })
 }
 const visible=candidates.filter(s=>s.sites.some(l=>siteKm(l)<=radius()))
 const rows=choices.map(c=>visible.filter(s=>s.type===c))
 ;['tx','rs'].forEach((id,i)=>{
  homeEl(id).textContent=choices[i]+(ready?' ('+rows[i].length+')':'')
  homeEl(id).setAttribute('aria-pressed',homeType===i)
 })

 const active=rows[homeType]
 homeEl('scope').textContent=ready&&!live?'Saved studies from '+date(stamp):homeType?'Scans, support and other research.':'New treatments and combinations for breast cancer.'
 const cards=homeEl('cards')
 const focus=homeRoot.activeElement?.dataset.trial
 cards.replaceChildren()
 for(const [position,s] of active.slice().sort(verifiedFirst).slice(0,3).entries()){
  const l=s.sites.filter(l=>siteKm(l)<=radius()).sort((a,b)=>siteKm(a)-siteKm(b))[0]
  const box=document.createElement('article')
  box.innerHTML=studyIllustration([1,0,3][position],!!homeType)
  function add(tag,text){const n=document.createElement(tag);n.textContent=text;box.append(n);return n}
  function fact(tag,key,text){
   const el=add(tag,text)
   el.className='fact'
   el.insertAdjacentHTML('afterbegin',studyIcon(key))
  }
  add('h3',s.name)
  fact('small','pin',[siteLabel(l),[l.city,l.state].filter(Boolean).join(', '),originCode()?kmLabel(siteKm(l)):''].filter(Boolean).join(' · '))
  fact('p','flask',s.takeaways?.what||s.shortPlan)
  fact('p','people','Who it’s for · '+audience(s).replace(/[.]+$/,'')+'.')
  const link=add('a','View study →')
  link.href='#'+s.id;link.dataset.trial=s.id
  link.setAttribute('aria-label','View study · '+s.name)
  link.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault();category=homeType
   history.pushState({study:s.id,fromHome:true},'',link.href)
   openTrial(s.id)
  }
  cards.append(box)
  if(focus===s.id)link.focus({preventScroll:true})
 }
 if(!active.length)cards.textContent=ready?'No studies match these answers. Open the finder to review your filters.':checking?'Loading studies…':'Studies are temporarily unavailable.'
 homeEl('more').textContent=active.length?'See all '+active.length+' '+(active.length===1?'study':'studies')+' →':'Open trial finder →'
}
