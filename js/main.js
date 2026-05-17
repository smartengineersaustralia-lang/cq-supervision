document.addEventListener('DOMContentLoaded',()=>{

const nav=document.querySelector('.site-nav');
const toggle=document.querySelector('.nav-mobile-toggle');
const mobileMenu=document.querySelector('.mobile-menu');

if(nav){
window.addEventListener('scroll',()=>{
nav.classList.toggle('scrolled',window.scrollY>20);
},{passive:true});
}

if(toggle&&mobileMenu){
toggle.addEventListener('click',()=>{
const open=toggle.classList.toggle('open');
mobileMenu.classList.toggle('open',open);
document.body.style.overflow=open?'hidden':'';
});
mobileMenu.querySelectorAll('a,button').forEach(el=>{
el.addEventListener('click',()=>{
toggle.classList.remove('open');
mobileMenu.classList.remove('open');
document.body.style.overflow='';
});
});
}

const currentPage=window.location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a=>{
const href=a.getAttribute('href');
if(href&&(href===currentPage||(currentPage===''&&href==='index.html'))){
a.classList.add('active');
}
});

const observer=new IntersectionObserver((entries)=>{
entries.forEach(e=>{
if(e.isIntersecting)e.target.classList.add('visible');
});
},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.fade-in,.fade-in-left,.fade-in-right').forEach(el=>observer.observe(el));

document.querySelectorAll('.accordion-item').forEach(item=>{
const trigger=item.querySelector('.accordion-trigger');
const content=item.querySelector('.accordion-content');
if(!trigger||!content)return;
trigger.addEventListener('click',()=>{
const open=item.classList.toggle('open');
content.style.maxHeight=open?content.scrollHeight+'px':'0';
document.querySelectorAll('.accordion-item').forEach(other=>{
if(other!==item&&other.classList.contains('open')){
other.classList.remove('open');
other.querySelector('.accordion-content').style.maxHeight='0';
}
});
});
});

document.querySelectorAll('.tabs').forEach(tabsEl=>{
const btns=tabsEl.querySelectorAll('.tab-btn');
const panels=tabsEl.closest('[data-tabs]')||tabsEl.parentElement;
btns.forEach(btn=>{
btn.addEventListener('click',()=>{
btns.forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
const target=btn.dataset.tab;
panels.querySelectorAll('.tab-panel').forEach(p=>{
p.classList.toggle('active',p.dataset.panel===target);
});
});
});
});

window.openModal=function(id){
const modal=document.getElementById(id);
const backdrop=document.getElementById(id+'-backdrop')||document.querySelector('.modal-backdrop');
if(modal)modal.classList.add('active');
if(backdrop)backdrop.classList.add('active');
document.body.style.overflow='hidden';
};

window.closeModal=function(id){
const modal=document.getElementById(id);
const backdrop=document.getElementById(id+'-backdrop')||document.querySelector('.modal-backdrop');
if(modal)modal.classList.remove('active');
if(backdrop)backdrop.classList.remove('active');
document.body.style.overflow='';
};

document.querySelectorAll('[data-modal-open]').forEach(el=>{
el.addEventListener('click',()=>openModal(el.dataset.modalOpen));
});
document.querySelectorAll('[data-modal-close]').forEach(el=>{
el.addEventListener('click',()=>closeModal(el.dataset.modalClose));
});
document.querySelectorAll('.modal-backdrop').forEach(backdrop=>{
backdrop.addEventListener('click',()=>{
document.querySelectorAll('.modal.active').forEach(m=>m.classList.remove('active'));
backdrop.classList.remove('active');
document.body.style.overflow='';
});
});

window.showToast=function(msg,type='info',duration=3500){
let toast=document.querySelector('.toast');
if(!toast){
toast=document.createElement('div');
toast.className='toast';
document.body.appendChild(toast);
}
toast.className='toast '+type;
toast.textContent=msg;
toast.classList.add('show');
clearTimeout(toast._t);
toast._t=setTimeout(()=>toast.classList.remove('show'),duration);
};

const enquiryForm=document.getElementById('enquiryForm');
if(enquiryForm){
enquiryForm.addEventListener('submit',e=>{
e.preventDefault();
let valid=true;
enquiryForm.querySelectorAll('[required]').forEach(field=>{
const group=field.closest('.form-group');
if(!field.value.trim()){
valid=false;
if(group)group.classList.add('error');
}else{
if(group)group.classList.remove('error');
}
});
if(!valid){showToast('Please fill in all required fields','error');return;}
const success=enquiryForm.querySelector('.form-success');
if(success){success.style.display='block';}
setTimeout(()=>{
closeModal('enquiryModal');
showToast('Thank you! Your enquiry has been received. I\'ll be in touch shortly.','success');
if(success)success.style.display='none';
enquiryForm.reset();
},800);
});
}

document.querySelectorAll('input[required],textarea[required]').forEach(f=>{
f.addEventListener('input',()=>{
const g=f.closest('.form-group');
if(g&&f.value.trim())g.classList.remove('error');
});
});

});
