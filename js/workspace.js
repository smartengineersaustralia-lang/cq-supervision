document.addEventListener('DOMContentLoaded',()=>{
if(!document.querySelector('.workspace-layout'))return;

const sidebar=document.querySelector('.workspace-sidebar');
const menuBtn=document.querySelector('.ws-menu-btn');
const overlay=document.querySelector('.overlay');

function toggleSidebar(force){
const open=typeof force!=='undefined'?force:!sidebar.classList.contains('open');
sidebar.classList.toggle('open',open);
if(overlay)overlay.classList.toggle('active',open);
}

if(menuBtn)menuBtn.addEventListener('click',()=>toggleSidebar());
if(overlay)overlay.addEventListener('click',()=>toggleSidebar(false));

function navigateWS(view){
document.querySelectorAll('.ws-view').forEach(v=>v.classList.remove('active'));
document.querySelectorAll('.ws-nav-item').forEach(n=>n.classList.remove('active'));
const v=document.getElementById('wsv-'+view);
const n=document.querySelector(`[data-wsview="${view}"]`);
if(v)v.classList.add('active');
if(n)n.classList.add('active');
const title=document.querySelector('.ws-topbar-title');
if(title)title.textContent=n?n.querySelector('.nav-label').textContent:'Dashboard';
toggleSidebar(false);
}

document.querySelectorAll('.ws-nav-item[data-wsview]').forEach(item=>{
item.addEventListener('click',()=>navigateWS(item.dataset.wsview));
});

const SESSIONS=JSON.parse(localStorage.getItem('cq_sessions')||'null')||[
{id:'s1',client:'Dr. Sarah Okafor',date:'2026-05-14',duration:60,type:'Individual',notes:'Explored cross-cultural communication challenges in new role.',billed:false},
{id:'s2',client:'Michael Tran',date:'2026-05-12',duration:90,type:'Group',notes:'Team reflection on organisational change and alignment.',billed:true},
{id:'s3',client:'Amara Diallo',date:'2026-05-08',duration:60,type:'Individual',notes:'Narrative exploration of leadership identity.',billed:false},
{id:'s4',client:'Rebecca Lim',date:'2026-05-05',duration:60,type:'Individual',notes:'Ethical dilemma in cross-cultural clinical context.',billed:true},
{id:'s5',client:'James Kowalski',date:'2026-04-30',duration:120,type:'Team Reflection',notes:'Cultural intelligence workshop with community team.',billed:false},
];

const CLIENTS=JSON.parse(localStorage.getItem('cq_clients')||'null')||[
{id:'c1',name:'Dr. Sarah Okafor',email:'sarah.okafor@email.com',type:'Individual',rate:180,sessions:8,started:'2025-09-01'},
{id:'c2',name:'Michael Tran',email:'michael.tran@email.com',type:'Group',rate:120,sessions:5,started:'2025-11-15'},
{id:'c3',name:'Amara Diallo',email:'amara.diallo@email.com',type:'Individual',rate:180,sessions:3,started:'2026-02-10'},
{id:'c4',name:'Rebecca Lim',email:'r.lim@email.com',type:'Individual',rate:200,sessions:12,started:'2025-06-01'},
{id:'c5',name:'James Kowalski',email:'j.kowalski@org.com',type:'Team',rate:350,sessions:4,started:'2026-01-20'},
];

const ENQUIRIES=JSON.parse(localStorage.getItem('cq_enquiries')||'null')||[
{id:'e1',name:'Priya Sharma',email:'priya@email.com',service:'Individual Supervision',message:'Looking for culturally-informed supervision as an international social worker.',date:'2026-05-15',status:'new',video:true},
{id:'e2',name:'Thomas Nkosi',email:'t.nkosi@ngo.org',service:'Team Reflection',message:'Our team of 8 would benefit from cultural intelligence work.',date:'2026-05-13',status:'contacted',video:false},
{id:'e3',name:'Lena Mueller',email:'lena.m@counselling.com',service:'Individual Supervision',message:'Cross-cultural counsellor seeking regular reflective supervision.',date:'2026-05-10',status:'new',video:true},
{id:'e4',name:'Ahmad Hassan',email:'ahmad.hassan@gmail.com',service:'Narrative Coaching',message:'Want to develop my leadership communication skills.',date:'2026-05-07',status:'booked',video:false},
];

const INVOICES=JSON.parse(localStorage.getItem('cq_invoices')||'null')||[
{id:'INV-2026-001',client:'Dr. Sarah Okafor',sessions:3,hours:3,rate:180,total:540,date:'2026-05-01',status:'paid'},
{id:'INV-2026-002',client:'Rebecca Lim',sessions:4,hours:4,rate:200,total:800,date:'2026-05-08',status:'paid'},
{id:'INV-2026-003',client:'Michael Tran',sessions:2,hours:3,rate:120,total:360,date:'2026-05-10',status:'unpaid'},
{id:'INV-2026-004',client:'James Kowalski',sessions:1,hours:2,rate:350,total:700,date:'2026-05-14',status:'unpaid'},
];

function save(){
localStorage.setItem('cq_sessions',JSON.stringify(SESSIONS));
localStorage.setItem('cq_clients',JSON.stringify(CLIENTS));
localStorage.setItem('cq_enquiries',JSON.stringify(ENQUIRIES));
localStorage.setItem('cq_invoices',JSON.stringify(INVOICES));
}

function totalHours(){return SESSIONS.reduce((a,s)=>a+(s.duration/60),0);}
function totalRevenue(){return INVOICES.filter(i=>i.status==='paid').reduce((a,i)=>a+i.total,0);}
function monthlyHours(){
const now=new Date();
return SESSIONS.filter(s=>{
const d=new Date(s.date);
return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear();
}).reduce((a,s)=>a+(s.duration/60),0);
}

function renderStats(){
const el=id=>document.getElementById(id);
if(el('stat-clients'))el('stat-clients').textContent=CLIENTS.length;
if(el('stat-sessions'))el('stat-sessions').textContent=SESSIONS.length;
if(el('stat-hours'))el('stat-hours').textContent=totalHours().toFixed(1);
if(el('stat-revenue'))el('stat-revenue').textContent='$'+totalRevenue().toLocaleString();
if(el('stat-month-hours'))el('stat-month-hours').textContent=monthlyHours().toFixed(1)+' hrs';
}

function renderEnquiries(){
const tbody=document.getElementById('enquiryTable');
if(!tbody)return;
tbody.innerHTML=ENQUIRIES.map(e=>`
<tr>
<td>
<div class="name">${e.name}${e.video?'&nbsp;<span class="badge badge-video">Video</span>':''}</div>
<div class="sub">${e.email}</div>
</td>
<td>${e.service}</td>
<td>${new Date(e.date).toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'})}</td>
<td><span class="badge badge-${e.status==='new'?'new':e.status==='contacted'?'pending':'active'}">${e.status}</span></td>
<td>
<div class="ws-table-actions">
<button class="ws-action-btn primary" onclick="viewEnquiry('${e.id}')">View</button>
<button class="ws-action-btn" onclick="updateEnquiryStatus('${e.id}')">Update</button>
</div>
</td>
</tr>`).join('');
}

function renderSessions(){
const el=document.getElementById('sessionTable');
if(!el)return;
el.innerHTML=SESSIONS.map(s=>`
<tr>
<td><div class="name">${s.client}</div><div class="sub">${s.type}</div></td>
<td>${new Date(s.date).toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'})}</td>
<td>${s.duration} min</td>
<td><span class="badge badge-${s.billed?'paid':'pending'}">${s.billed?'Billed':'Unbilled'}</span></td>
<td class="sub">${s.notes.substring(0,60)}...</td>
<td><div class="ws-table-actions">
<button class="ws-action-btn primary" onclick="generateInvoiceFromSession('${s.id}')">Invoice</button>
</div></td>
</tr>`).join('');
}

function renderClients(){
const el=document.getElementById('clientTable');
if(!el)return;
el.innerHTML=CLIENTS.map(c=>`
<tr>
<td><div class="name">${c.name}</div><div class="sub">${c.email}</div></td>
<td>${c.type}</td>
<td>$${c.rate}/hr</td>
<td>${c.sessions}</td>
<td>${new Date(c.started).toLocaleDateString('en-AU',{month:'short',year:'numeric'})}</td>
<td><div class="ws-table-actions">
<button class="ws-action-btn" onclick="viewClient('${c.id}')">Profile</button>
</div></td>
</tr>`).join('');
}

function renderInvoices(){
const el=document.getElementById('invoiceTable');
if(!el)return;
el.innerHTML=INVOICES.map(inv=>`
<tr>
<td class="name">${inv.id}</td>
<td>${inv.client}</td>
<td>${inv.sessions} sessions</td>
<td class="name">$${inv.total.toLocaleString()}</td>
<td>${new Date(inv.date).toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'})}</td>
<td><span class="badge badge-${inv.status==='paid'?'paid':'unpaid'}">${inv.status}</span></td>
<td><div class="ws-table-actions">
<button class="ws-action-btn primary" onclick="printInvoice('${inv.id}')">View/Print</button>
<button class="ws-action-btn" onclick="markPaid('${inv.id}')">Mark Paid</button>
</div></td>
</tr>`).join('');
}

function renderHourLog(){
const el=document.getElementById('hourLogTable');
if(!el)return;
const byClient={};
SESSIONS.forEach(s=>{
if(!byClient[s.client])byClient[s.client]={hours:0,sessions:0};
byClient[s.client].hours+=s.duration/60;
byClient[s.client].sessions++;
});
const total=totalHours();
el.innerHTML=Object.entries(byClient).map(([name,data])=>`
<tr>
<td class="name">${name}</td>
<td>${data.sessions}</td>
<td>${data.hours.toFixed(1)} hrs</td>
<td>
<div class="hour-bar-wrap"><div class="hour-bar" style="width:${Math.min(100,(data.hours/total)*100}%"></div></div>
</td>
</tr>`).join('');
const totalEl=document.getElementById('totalHoursDisplay');
if(totalEl)totalEl.textContent=total.toFixed(1);
}

window.viewEnquiry=function(id){
const e=ENQUIRIES.find(x=>x.id===id);
if(!e)return;
const body=document.getElementById('enquiryDetail');
if(body)body.innerHTML=`
<div class="form-group"><label class="form-label">Name</label><p>${e.name}</p></div>
<div class="form-group"><label class="form-label">Email</label><p><a href="mailto:${e.email}">${e.email}</a></p></div>
<div class="form-group"><label class="form-label">Service Requested</label><p>${e.service}</p></div>
<div class="form-group"><label class="form-label">Date</label><p>${new Date(e.date).toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p></div>
<div class="form-group"><label class="form-label">Message</label><p style="line-height:1.7">${e.message}</p></div>
${e.video?'<div class="highlight-box">Client requested a video consultation.</div>':''}
<div class="form-group" style="margin-top:24px">
<label class="form-label">Quick Reply</label>
<textarea class="form-control" rows="4" placeholder="Type a reply to send via email..."></textarea>
</div>`;
openModal('enquiryDetailModal');
};

window.updateEnquiryStatus=function(id){
const e=ENQUIRIES.find(x=>x.id===id);
if(!e)return;
const statuses=['new','contacted','booked'];
const next=statuses[(statuses.indexOf(e.status)+1)%statuses.length];
e.status=next;
save();
renderEnquiries();
showToast(`Status updated to "${next}"`, 'success');
};

window.generateInvoiceFromSession=function(sid){
const s=SESSIONS.find(x=>x.id===sid);
if(!s)return;
const client=CLIENTS.find(c=>c.name===s.client);
const rate=client?client.rate:180;
const hours=s.duration/60;
const inv={
id:'INV-'+Date.now(),
client:s.client,
sessions:1,
hours,
rate,
total:rate*hours,
date:new Date().toISOString().split('T')[0],
status:'unpaid',
sessionRef:sid
};
INVOICES.unshift(inv);
s.billed=true;
save();
renderSessions();
renderInvoices();
showToast('Invoice generated for '+s.client,'success');
navigateWS('invoices');
};

window.printInvoice=function(id){
const inv=INVOICES.find(x=>x.id===id);
if(!inv)return;
const w=window.open('','_blank');
w.document.write(`<!DOCTYPE html><html><head><title>Invoice ${inv.id}</title>
<link rel="stylesheet" href="styles/base.css">
<link rel="stylesheet" href="styles/workspace.css">
<style>body{background:#fff;font-family:'Outfit',sans-serif}@media print{body{margin:0}}</style>
</head><body>
<div class="invoice-print">
<div class="invoice-header">
<div><div class="brand">CQ Supervision</div><div style="font-size:12px;opacity:0.5;margin-top:4px">Cross-Cultural Professional Supervision</div></div>
<div class="inv-num">INVOICE<strong>${inv.id}</strong>${new Date(inv.date).toLocaleDateString('en-AU',{day:'numeric',month:'long',year:'numeric'})}</div>
</div>
<div class="invoice-body">
<div class="invoice-parties">
<div><div class="invoice-label">From</div><div class="invoice-name">CQ Supervision</div><div class="invoice-sub">Cross-Cultural Supervisor<br>Australasian Association of Supervision Member</div></div>
<div><div class="invoice-label">Bill To</div><div class="invoice-name">${inv.client}</div><div class="invoice-sub">Supervision Client</div></div>
</div>
<table class="invoice-table">
<thead><tr><th>Description</th><th>Hours</th><th>Rate</th><th>Amount</th></tr></thead>
<tbody><tr><td>Professional Supervision Sessions (${inv.sessions} session${inv.sessions>1?'s':''})</td><td>${inv.hours.toFixed(1)}</td><td>$${inv.rate}/hr</td><td>$${inv.total.toLocaleString()}</td></tr></tbody>
</table>
<div class="invoice-totals">
<div class="invoice-total-row"><span>Subtotal</span><span>$${inv.total.toLocaleString()}</span></div>
<div class="invoice-total-row grand"><span>Total Due</span><span>$${inv.total.toLocaleString()} AUD</span></div>
</div>
</div>
<div class="invoice-footer-bar"><span>Thank you for your trust and commitment to your practice.</span><span>Payment due within 14 days</span></div>
</div>
<div style="text-align:center;margin-top:24px"><button onclick="window.print()" style="padding:12px 32px;background:#1C1C18;color:#F5F2EC;border:none;font-family:Outfit,sans-serif;font-size:12px;letter-spacing:0.15em;text-transform:uppercase;cursor:pointer;border-radius:2px">Print Invoice</button></div>
</body></html>`);
w.document.close();
};

window.markPaid=function(id){
const inv=INVOICES.find(x=>x.id===id);
if(!inv)return;
inv.status='paid';
save();
renderInvoices();
renderStats();
showToast('Invoice marked as paid','success');
};

window.viewClient=function(id){
const c=CLIENTS.find(x=>x.id===id);
if(!c)return;
const body=document.getElementById('clientDetailBody');
if(body)body.innerHTML=`
<div class="ws-stats" style="margin-bottom:24px">
<div class="ws-stat"><div class="label">Total Sessions</div><div class="value">${c.sessions}</div></div>
<div class="ws-stat"><div class="label">Hourly Rate</div><div class="value">$${c.rate}</div></div>
<div class="ws-stat"><div class="label">Type</div><div class="value" style="font-size:20px">${c.type}</div></div>
</div>
<div class="form-group"><label class="form-label">Email</label><p><a href="mailto:${c.email}">${c.email}</a></p></div>
<div class="form-group"><label class="form-label">Client Since</label><p>${new Date(c.started).toLocaleDateString('en-AU',{month:'long',year:'numeric'})}</p></div>`;
openModal('clientDetailModal');
};

const sessionForm=document.getElementById('sessionLogForm');
if(sessionForm){
sessionForm.addEventListener('submit',e=>{
e.preventDefault();
const data=Object.fromEntries(new FormData(sessionForm));
const newSession={
id:'s'+Date.now(),
client:data.client,
date:data.date,
duration:parseInt(data.duration),
type:data.type,
notes:data.notes||'',
billed:false
};
SESSIONS.unshift(newSession);
save();
renderSessions();
renderHourLog();
renderStats();
closeModal('sessionModal');
sessionForm.reset();
showToast('Session logged successfully','success');

if(data.autoInvoice==='on'){
generateInvoiceFromSession(newSession.id);
}
});
}

const exportBtn=document.getElementById('exportHoursBtn');
if(exportBtn){
exportBtn.addEventListener('click',()=>{
const rows=[['Client','Date','Duration (min)','Duration (hrs)','Type','Notes']];
SESSIONS.forEach(s=>rows.push([s.client,s.date,s.duration,(s.duration/60).toFixed(2),s.type,`"${s.notes}"`]));
const csv=rows.map(r=>r.join(',')).join('\n');
const blob=new Blob([csv],{type:'text/csv'});
const url=URL.createObjectURL(blob);
const a=document.createElement('a');
a.href=url;
a.download='CQSupervision_HourLog_'+new Date().toISOString().split('T')[0]+'.csv';
a.click();
URL.revokeObjectURL(url);
showToast('Hour log exported for compliance','success');
});
}

const logoutBtn=document.getElementById('wsLogoutBtn');
if(logoutBtn){
logoutBtn.addEventListener('click',()=>{
localStorage.removeItem('cq_ws_auth');
window.location.href='index.html';
});
}

renderStats();
renderEnquiries();
renderSessions();
renderClients();
renderInvoices();
renderHourLog();
});
