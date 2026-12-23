const fs=require('fs'), read=f=>fs.readFileSync(f,'utf8'),topics=require('./topics.cjs')
const prod=process.argv.includes('--production'), root=prod?'public/guides':'guides'
const snapshot=JSON.parse(read('au.json')),reviews=JSON.parse(read('review.json'))
const notes=Object.fromEntries(Object.entries(reviews).map(([id,v])=>[id,{title:v.title,who:v.takeaways?.who,ask:v.takeaways?.ask,date:v.date,previousDate:v.previousDate,rule:v.rule||'',treatment:v.breastCancerCategory==='New treatments'}]))
const patient=read('patient.js')
const shared=[read('registry.js'),patient.slice(patient.indexOf('const localSites='),patient.indexOf('// Wikimedia Commons')),read('real.js').match(/const limIds=.*/)[0],patient.slice(patient.indexOf('function verifiedSite'),patient.indexOf('function verifiedFirst')),read('demo.js').split('// A single illustration family')[1].split('\n').slice(1).join('\n'),read('guide-model.js')].join('\n')
const {safe,guideCard,guideStudies,studyIllustration}=new Function(shared+';return {safe,guideCard,guideStudies,studyIllustration}')()
const logo=read('finder.template.html').match(/class="logo"[^>]+>(<svg.*?<\/svg>)/)[1]
const path=t=>'/guides/'+t.slug+'/'
const links=(group,prefix)=>group.map(t=>`<a href="${prefix}${t.slug}/">${safe(t.short)} →</a>`).join('')
fs.mkdirSync(root,{recursive:true})
fs.writeFileSync(root+'/app.js',shared+'\n'+read('guide-live.js'))
fs.copyFileSync('guides.css',root+'/style.css')
const stamp=new Date(snapshot.asOf+'T00:00Z').toLocaleDateString('en-AU',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
for(const t of topics){
 const rows=guideStudies(structuredClone(snapshot.studies),t.slug,notes)
 if(!rows.length)throw Error('No studies for '+t.slug)
 const title=t.title+' '+t.accent,canonical='https://evahealth.com.au'+path(t)
 const source=t.source||'https://www.cancer.gov/types/breast/diagnosis/breast-cancer-biomarker-tests'
 const ld={'@context':'https://schema.org','@type':'MedicalWebPage',name:title,url:canonical,description:t.intro,inLanguage:'en-AU',citation:[source,'https://clinicaltrials.gov/'],relatedLink:rows.slice(0,6).map(s=>'https://clinicaltrials.gov/study/'+s.id)}
 const filters=t.slug==='travel'?{'':'All locations',ACT:'ACT',NSW:'NSW',NT:'NT',QLD:'Queensland',SA:'South Australia',TAS:'Tasmania',VIC:'Victoria',WA:'Western Australia'}:t.slug==='her2'?{'':'All HER2 groups',positive:'HER2-positive',negative:'HER2-negative'}:null
 const json=x=>JSON.stringify(x).replaceAll('<','\\u003c')
 const html=`<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer">
 ${prod?'':'<meta name="robots" content="noindex,follow">'}<title>${safe(title)} | Eva Australia</title><meta name="description" content="${safe(t.intro)}"><link rel="canonical" href="${canonical}"><meta property="og:title" content="${safe(title)}"><meta property="og:description" content="${safe(t.intro)}"><meta property="og:image" content="https://evahealth.com.au/eva-rooftop.webp"><meta property="og:url" content="${canonical}"><script type="application/ld+json">${json(ld)}</script>
 <link rel="stylesheet" href="../style.css"><script src="../app.js" defer></script></head>
 <body><header class="wrap"><a class="logo" href="../../" aria-label="Eva home">${logo}eva</a><nav><a href="#guides">Guides</a><a class="pill" href="../../#saved">♡ My trials</a></nav></header>
 <main><div class="hero"><div class="wrap"><h1>${t.title} <em>${t.accent}</em></h1><p>${t.intro}</p><div class="actions"><a class="pill" href="#studies">See studies ↓</a><a href="../../">Find trials near me</a></div></div>${studyIllustration(t.art,t.slug==='referrals')}</div>
 <section class="wrap tips"><h2>${t.heading}</h2><p>${t.text}</p><div class="grid">${t.tips.map(([h,p],i)=>`<div class="tip"><span>0${i+1}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div><div class="question"><strong>Ask your oncologist</strong> &nbsp; “${t.question}”</div></section>
 <div class="band"><section class="wrap" id="studies"><div class="bar"><h2>${t.list}</h2>${filters?`<select id="picker" aria-label="Filter studies by ${t.slug==='travel'?'location':'HER2 status'}">${Object.entries(filters).map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select>`:''}</div>
 <p>${t.note} Only the study team can confirm eligibility and availability.</p>
 <p class="note"><strong id="count" aria-live="polite">${rows.length} studies</strong> · ClinicalTrials.gov · <span id="stamp">Saved data from ${stamp}</span></p>
 <div class="grid" id="list">${rows.slice(0,6).map((s,i)=>guideCard(s,t.slug,i)).join('')}</div>
 <button id="more" ${rows.length<=6?'hidden':''}>Show ${Math.max(0,Math.min(6,rows.length-6))} more ↓</button>
 <noscript><p>Check current status in the registry.</p>${rows.map(s=>`<p><a href="https://clinicaltrials.gov/study/${s.id}">${safe(s.name)} · ${s.id}</a></p>`).join('')}</noscript></section></div>
 <section id="guides" class="wrap"><h2>More patient guides</h2><div class="links">${links(topics.filter(i=>i!==t),'../')}<a href="../../#results">Browse all studies →</a></div><p class="note">Further reading · <a href="${source}">${t.label||'Breast cancer biomarker testing'}</a></p></section></main>
 <footer><div class="wrap"><a href="../../">Eva trial finder</a><a href="https://clinicaltrials.gov/">ClinicalTrials.gov</a><a href="../../team.html">Study coordinator →</a></div></footer>
 <script type="application/json" id="guide-data">${json({topic:t.slug,notes,initial:rows})}</script></body></html>`
 fs.mkdirSync(root+'/'+t.slug,{recursive:true})
 fs.writeFileSync(root+'/'+t.slug+'/index.html',html)
 console.log(t.slug,rows.length)
}
if(!prod)fs.writeFileSync('guide-links.html',`<section class="wrap" id="guides"><h2>Breast cancer trial guides</h2><div class="reading">${links(topics,'./guides/')}</div></section>`)
