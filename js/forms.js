document.addEventListener('DOMContentLoaded',()=>{

window.openEnquiry=function(service){
const select=document.getElementById('serviceSelect');
if(select&&service)select.value=service;
const heading=document.getElementById('enquiryHeading');
if(heading)heading.textContent=service?`Enquire: ${service}`:'Book a Conversation';
openModal('enquiryModal');
};

window.setService=function(service){
const select=document.getElementById('ct-service');
if(select)select.value=service;
};

const contactForm=document.getElementById('contactForm');
if(contactForm){
contactForm.addEventListener('submit',e=>{
e.preventDefault();
let valid=true;
contactForm.querySelectorAll('[required]').forEach(field=>{
const group=field.closest('.form-group');
const isEmail=field.type==='email';
const ok=field.value.trim()&&(!isEmail||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
if(!ok){valid=false;if(group)group.classList.add('error');}
else if(group)group.classList.remove('error');
});
if(!valid)return;
const btn=contactForm.querySelector('[type=submit]');
const orig=btn.textContent;
btn.textContent='Sending...';btn.disabled=true;
setTimeout(()=>{
btn.textContent=orig;btn.disabled=false;
const s=contactForm.querySelector('.form-success');
if(s)s.style.display='block';
contactForm.reset();
showToast('Message sent! I\'ll be in touch within 1–2 business days.','success');
setTimeout(()=>{if(s)s.style.display='none';},7000);
},1200);
});
}

const enquiryForm=document.getElementById('enquiryForm');
if(enquiryForm){
enquiryForm.addEventListener('submit',e=>{
e.preventDefault();
let valid=true;
enquiryForm.querySelectorAll('[required]').forEach(field=>{
const group=field.closest('.form-group');
if(!field.value.trim()){valid=false;if(group)group.classList.add('error');}
else if(group)group.classList.remove('error');
});
if(!valid){showToast('Please fill in all required fields','error');return;}
const s=enquiryForm.querySelector('.form-success');
if(s)s.style.display='block';
setTimeout(()=>{
closeModal('enquiryModal');
showToast('Enquiry received! I\'ll be in touch shortly.','success');
if(s)s.style.display='none';
enquiryForm.reset();
},700);
});
}

document.querySelectorAll('input[required],textarea[required]').forEach(f=>{
f.addEventListener('input',()=>{
const g=f.closest('.form-group');
if(g&&f.value.trim())g.classList.remove('error');
});
});

const newsForm=document.getElementById('newsletterForm');
if(newsForm){
newsForm.addEventListener('submit',e=>{
e.preventDefault();
const emailInput=newsForm.querySelector('input[type=email]');
if(!emailInput||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)){
showToast('Please enter a valid email address','error');return;
}
showToast('Subscribed! Thank you.','success');
newsForm.reset();
});
}

const calEl=document.getElementById('bookingCalendar');
if(calEl)initBookingCalendar(calEl);

});

function initBookingCalendar(container){
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const TIME_SLOTS=['9:00 AM','10:00 AM','11:00 AM','1:00 PM','2:00 PM','3:00 PM','4:00 PM'];
const AVAILABLE_DAYS=[1,2,3,4];
const today=new Date();
let viewDate=new Date(today.getFullYear(),today.getMonth(),1);
let selectedDate=null;
let selectedTime=null;

function isAvailable(date){
if(date<today)return false;
const day=date.getDay();
return AVAILABLE_DAYS.includes(day);
}

function render(){
const year=viewDate.getFullYear();
const month=viewDate.getMonth();
const firstDay=new Date(year,month,1).getDay();
const daysInMonth=new Date(year,month+1,0).getDate();

let html=`
<div class="cal-header">
<button class="cal-nav" id="calPrev" aria-label="Previous month">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16"><path d="M15 18l-6-6 6-6"/></svg>
</button>
<span class="cal-month-label">${MONTHS[month]} ${year}</span>
<button class="cal-nav" id="calNext" aria-label="Next month">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16"><path d="M9 18l6-6-6-6"/></svg>
</button>
</div>
<div class="cal-grid">
${DAYS.map(d=>`<div class="cal-day-name">${d}</div>`).join('')}
${Array(firstDay).fill('<div></div>').join('')}
${Array.from({length:daysInMonth},(_,i)=>{
const d=i+1;
const date=new Date(year,month,d);
const avail=isAvailable(date);
const isToday=d===today.getDate()&&month===today.getMonth()&&year===today.getFullYear();
const isSel=selectedDate&&selectedDate.getDate()===d&&selectedDate.getMonth()===month&&selectedDate.getFullYear()===year;
let cls='cal-day';
if(!avail)cls+=' unavailable';
if(isToday)cls+=' today';
if(isSel)cls+=' selected';
return `<button class="${cls}" data-date="${year}-${month+1}-${d}" ${!avail?'disabled':''} aria-label="${MONTHS[month]} ${d}">${d}</button>`;
}).join('')}
</div>`;

if(selectedDate){
const label=`${MONTHS[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`;
html+=`<div class="cal-timeslots">
<div class="cal-time-heading">Available times — <strong>${label}</strong></div>
<div class="cal-times">
${TIME_SLOTS.map(t=>{
const isSel=selectedTime===t;
return `<button class="cal-time${isSel?' selected':''}" data-time="${t}">${t}</button>`;
}).join('')}
</div>
</div>`;
}

if(selectedDate&&selectedTime){
const label=`${MONTHS[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()} at ${selectedTime}`;
html+=`<div class="cal-confirm">
<div class="cal-confirm-detail">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
${label}
</div>
<button class="btn btn-gold btn-sm" id="calConfirmBtn" style="width:100%;justify-content:center;margin-top:12px">Confirm This Time</button>
</div>`;
}

container.innerHTML=html;

container.querySelector('#calPrev')?.addEventListener('click',()=>{
viewDate=new Date(viewDate.getFullYear(),viewDate.getMonth()-1,1);
render();
});
container.querySelector('#calNext')?.addEventListener('click',()=>{
viewDate=new Date(viewDate.getFullYear(),viewDate.getMonth()+1,1);
render();
});
container.querySelectorAll('.cal-day:not([disabled])').forEach(btn=>{
btn.addEventListener('click',()=>{
const [y,m,d]=btn.dataset.date.split('-').map(Number);
selectedDate=new Date(y,m-1,d);
selectedTime=null;
render();
});
});
container.querySelectorAll('.cal-time').forEach(btn=>{
btn.addEventListener('click',()=>{
selectedTime=btn.dataset.time;
render();
});
});
container.querySelector('#calConfirmBtn')?.addEventListener('click',()=>{
const label=`${MONTHS[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()} at ${selectedTime}`;
const msgField=document.getElementById('ct-message');
if(msgField&&!msgField.value)msgField.value=`Preferred time: ${label}`;
const ctMsg=document.getElementById('cal-selected-time');
if(ctMsg){ctMsg.textContent=label;ctMsg.closest('.cal-selection-display').style.display='flex';}
showToast(`Time selected: ${label}. Complete the form below to confirm.`,'success');
container.querySelectorAll('.cal-confirm').forEach(el=>{
el.innerHTML=`<div class="cal-confirm-detail" style="background:var(--accent-soft);border-color:var(--accent);color:var(--accent)">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
${label} — complete the form below
</div>`;
});
});
}
render();
}
