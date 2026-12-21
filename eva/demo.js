// The public prototype stores only browser-local demo data.
const EvaDemo=(()=>{
 const directory={
  "NCT07173751": {
    "id": -1,
    "name": "Adding a new drug to chemotherapy for triple-negative cancer",
    "city": "Kinghorn Cancer Centre · Darlinghurst",
    "r": {},
    "nct": "NCT07173751",
    "short": "ROSETTA Breast-01",
    "goal": 8,
    "verified": true
  },
  "NCT04947189": {
    "id": -2,
    "name": "Adding medicines to chemotherapy for triple-negative breast cancer",
    "city": "Kinghorn Cancer Centre · Darlinghurst",
    "r": {},
    "nct": "NCT04947189",
    "short": "Seviteronel with chemotherapy",
    "goal": 5,
    "verified": true
  },
  "NCT06926920": {
    "id": -3,
    "name": "Changing the dose and timing of treatment",
    "city": "Kinghorn Cancer Centre · Darlinghurst",
    "r": {},
    "nct": "NCT06926920",
    "short": "Sacituzumab dosing",
    "goal": 6,
    "verified": true
  },
  "NCT06784193": {
    "id": -4,
    "name": "First tests of a new drug in people with advanced cancer",
    "city": "Kinghorn Cancer Centre · Darlinghurst",
    "r": {},
    "nct": "NCT06784193",
    "short": "OP-3136",
    "goal": 4,
    "verified": true
  },
  "NCT06435429": {
    "id": -5,
    "name": "What comes next after treatment for HER2-positive cancer?",
    "city": "Kinghorn Cancer Centre · Darlinghurst",
    "r": {},
    "nct": "NCT06435429",
    "short": "Zanidatamab vs trastuzumab",
    "goal": 6,
    "verified": false
  },
  "NCT06533332": {
    "id": -6,
    "name": "Testing a medicine when earlier treatments haven’t worked",
    "city": "Kinghorn Cancer Centre · Darlinghurst",
    "r": {},
    "nct": "NCT06533332",
    "short": "ERX-315",
    "goal": 5,
    "verified": false
  }
}
 const key='eva.connected.v1'
 const samples=[
['Amelia Chen',4,0,0,[1,2,-1,0,0,1,0],'Hi, I’m interested in this study. I’m not sure about my HER2 result. Where can I find it?'],
['Grace Patel',2,0,0,[2,1,1,0,1,0,0],'I’d like to know more about the exercises and how often I’d visit the clinic.'],
['Olivia Martin',6,1,1,[0,1,1,-1,1,1,0],'I’d like to discuss the treatment schedule with my specialist.'],
['Hannah Wilson',8,0,1,[2,1,1,0,0,0,0],'I’m interested in joining the online survey.'],
['Alex Nguyen',4,2,2,[1,2,0,0,0,1,0],'I’d like to take part. Could you let me know the next steps?'],
['Ruby Davies',1,1,3,[1,1,0,1,1,1,0],'Could you tell me how long the walking sessions are?'],
['Priya Shah',6,3,4,[0,1,1,1,1,1,0],'Thanks for explaining the screening appointment.'],
['Kate Walker',2,4,6,[2,1,1,0,0,0,0],'Thank you for sending the study information.'],
['Zoe Wright',1,2,7,[1,2,1,0,1,1,0],'I’m interested in the walking programme.'],
['Isla Harris',4,1,8,[1,-1,0,1,0,1,0],'I’d like to check the stage with my doctor before proceeding.'],
['Maya Ellis',8,4,10,[2,1,0,1,0,0,0],'I’m happy to take part in the survey.'],
['Lily Brooks',6,6,12,[0,1,1,1,1,1,0],'I’ve decided to withdraw my interest. Thank you.']]

 const now=Date.now()
 function seed(){return samples.map(([name,trial,stage,days,a,body],id)=>{
 const time=now-(days*1440+id*29+22)*60000,history=[{stage:0,time}],chat=[{body,time,out:false}]
 if(stage)history.push({stage,time:time+1800000})
 if([2,3,4].includes(stage))chat.push({time:time+2400000,out:true,body:id===4?'Hi Alex, would you like to arrange a short call to discuss the study visits? Let me know a day and time that suits you.':'Thanks for getting in touch. We can talk through the study and any questions on a call.'})
 if(id===4)chat.push({time:now-480000,out:false,body:'Tuesday morning works for me. Could we speak at 10 am?'})
 return {id,name,trial,time,history,chat,a,stage,unread:[0,1,4].includes(id),patientUnread:false}
 })}
 const size=samples.length
 function addExamples(rows){
  const names=['Zara Evans','Mia Tran','Leah Young','Alice Chen','Olivia Jones','Eva Moore','Ivy Harris','Lena King','Lucy Grant','Jade Foster','Lily Park','Molly Lee']
  const indices=[0,1,2,3,4,5,0,2,3,4,0,4]
  names.forEach((name,i)=>{
   const id=40+i
   if(rows[id])return
   const n=indices[i],t=Object.values(directory)[n],time=now-(i+1)*7200000,stage=[0,0,1,1,2,3,2,4,1,3,1,4][i]
   const body=['Could we discuss what visits would involve?','I would like to learn more about this trial.','Can my oncologist send you my reports?'][i%3]
   const history=[{stage:0,time}]
   if(stage)history.push({stage,time:time+3600000})
   const fields=[['Age',(36+i*2)+' years'],['Breast cancer stage','Metastatic (stage 4)'],['HER2 status',n===4?'HER2-positive':n===5?'I’m not sure':'HER2-negative'],['Hormone receptors',n<3?'Negative (ER− and PR−)':n===5?'I’m not sure':'Positive (ER+ or PR+)'],['Postcode',['2010','2000','2021'][i%3]],['Travel distance','25 km']]
   rows[id]={id,trial:t.id,nct:t.nct,example:true,name,email:'patient'+id+'@example.com',fields,time,history,chat:[{body,time,out:false}],stage,unread:!stage,patientUnread:false}
  })
  return rows
 }
 let fallback=addExamples(seed())
 function get(){try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}}
 function write(rows){fallback=rows;try{localStorage.setItem(key,JSON.stringify(rows));return true}catch{return false}}
 function change(id,fn){
 const rows=get(),r=rows[id];if(!r)return false
 fn(r);return write(rows)
 }
 function add(trial,name,email,a,body,interest){
 const rows=get(),id=size+trial,time=Date.now()
 const r=rows[id]||{id,trial,time,history:[],chat:[],stage:-1,patientUnread:false}
 if(interest&&r.stage<0){r.stage=0;r.history.push({stage:0,time});r.time=time}
 r.name=name;r.email=email;if(a)r.a=a
 r.chat.push({body,out:false,time});r.unread=true;rows[id]=r
 return write(rows)
 }
 function register(nct,name,email,fields,body){
  const t=directory[nct]
  if(!t)return false
  const rows=get(),id=31-t.id,time=Date.now()
  if(rows[id])return rows[id].nct===nct
  rows[id]={id,trial:t.id,nct,name,email,fields,time,history:[{stage:0,time}],chat:[{body,time,out:false}],stage:0,unread:true,patientUnread:false}
  try{localStorage.setItem(key,JSON.stringify(rows));fallback=rows;return true}catch{return false}
 }
 function removeRegistration(id){const rows=get();if(rows[id]?.nct){rows[id]=null;return write(rows)}}
 function send(id,body,out){return change(id,r=>{r.chat.push({body,out,time:Date.now()});r.unread=!out;r.patientUnread=out})}
 function update(id,stage){return change(id,r=>{r.stage=stage;r.history.push({stage,time:Date.now()});r.changed=true})}
 function listen(fn){
 addEventListener('storage',e=>{if(!e.key||e.key===key)fn()})
 addEventListener('pageshow',e=>{if(e.persisted)fn()})
 }
 function visible(id){try{let t=JSON.parse(localStorage.getItem('eva.management.1')||'[]').find(t=>t.id===id);return !t||t.status===1}catch{return true}}
 if(!write(addExamples(get())))addEventListener('DOMContentLoaded',()=>{const n=document.querySelector('.demoNav strong');if(n)n.textContent='Enable browser storage to connect demo roles'})
 return {size,directory,register,removeRegistration,getAll:get,get:()=>get().map(r=>r?.nct?null:r),change,add,send,update,listen,visible,clearPatient:()=>write(get().map(r=>r&&(r.id<size||r.example)?r:null)),reset:()=>write(addExamples(seed()))}
})()
