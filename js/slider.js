class ImageSlider{
constructor(el,options={}){
this.el=typeof el==='string'?document.querySelector(el):el;
if(!this.el)return;
this.opts={
images:options.images||Array.from({length:12},(_,i)=>`images/image${i+1}.jpg`),
captions:options.captions||[
'Reflective supervision for real-world complexity',
'Culturally intelligent practice',
'Cross-cultural clarity and confidence',
'Narrative leadership for practitioners',
'Supporting practitioners across diverse environments',
'Where insight leads to action',
'Clarity in demanding environments',
'Building cultural intelligence',
'Grounded professional wellbeing',
'Strategic and relational supervision',
'Honouring the stories you carry',
'Moving from intention to confident action'
],
startIndex:options.startIndex||0,
autoPlay:options.autoPlay!==false,
interval:options.interval||5000,
arrows:options.arrows!==false,
dots:options.dots!==false,
counter:options.counter||false,
fade:options.fade||false,
...options
};
this.current=0;
this.total=this.opts.images.length;
this.timer=null;
this.startX=0;
this.isDragging=false;
this.init();
}
init(){
this.el.classList.add('slider-section');
this.el.innerHTML='';
this.track=document.createElement('div');
this.track.className='slider-track';
if(this.opts.fade)this.track.style.cssText='position:relative;display:block;';
this.slides=this.opts.images.map((src,i)=>{
const slide=document.createElement('div');
slide.className='slide';
if(this.opts.fade)slide.style.cssText='position:absolute;inset:0;opacity:0;transition:opacity 1s ease;';
const img=document.createElement('img');
img.src=src;
img.alt=this.opts.captions[i%this.opts.captions.length]||'CQ Supervision';
img.className='slide-img';
img.loading=i===0?'eager':'lazy';
img.onerror=()=>{
img.style.display='none';
slide.style.cssText+='background:linear-gradient(135deg,var(--surface-alt),var(--accent-soft));';
const ph=document.createElement('div');
ph.style.cssText='display:flex;align-items:center;justify-content:center;height:clamp(300px,50vw,600px);font-family:Cormorant Garamond,serif;font-size:clamp(18px,2vw,26px);font-style:italic;color:var(--text-muted);opacity:0.4;';
ph.textContent='CQ Supervision';
slide.appendChild(ph);
};
const caption=document.createElement('div');
caption.className='slide-caption';
caption.innerHTML=`<h3>${this.opts.captions[i%this.opts.captions.length]}</h3>`;
slide.appendChild(img);
slide.appendChild(caption);
this.track.appendChild(slide);
return slide;
});
if(this.opts.fade){
const w=document.createElement('div');
w.style.cssText='position:relative;overflow:hidden;width:100%;height:100%;';
w.appendChild(this.track);
this.el.appendChild(w);
}else{
this.el.appendChild(this.track);
}
const controls=document.createElement('div');
controls.className='slider-controls';
if(this.opts.arrows){this.prevBtn=this._makeBtn('prev');controls.appendChild(this.prevBtn);}
if(this.opts.dots){
this.dotsWrap=document.createElement('div');
this.dotsWrap.className='slider-dots';
this.dotEls=Array.from({length:this.total},(_,i)=>{
const d=document.createElement('button');
d.className='slider-dot';
d.setAttribute('aria-label',`Slide ${i+1}`);
d.addEventListener('click',()=>this.goTo(i));
this.dotsWrap.appendChild(d);
return d;
});
controls.appendChild(this.dotsWrap);
}
if(this.opts.arrows){this.nextBtn=this._makeBtn('next');controls.appendChild(this.nextBtn);}
if(this.opts.counter){
this.counterEl=document.createElement('span');
this.counterEl.className='slider-counter';
controls.appendChild(this.counterEl);
}
this.el.appendChild(controls);
this.goTo(this.opts.startIndex);
if(this.opts.autoPlay)this.play();
this.el.addEventListener('touchstart',e=>{this.startX=e.touches[0].clientX;this.isDragging=true;},{passive:true});
this.el.addEventListener('touchend',e=>{
if(!this.isDragging)return;
const dx=e.changedTouches[0].clientX-this.startX;
if(Math.abs(dx)>40)dx<0?this.next():this.prev();
this.isDragging=false;
},{passive:true});
this.el.addEventListener('mouseenter',()=>this.pause());
this.el.addEventListener('mouseleave',()=>{if(this.opts.autoPlay)this.play();});
}
_makeBtn(dir){
const btn=document.createElement('button');
btn.className='slider-btn';
btn.setAttribute('aria-label',dir==='prev'?'Previous':'Next');
btn.innerHTML=dir==='prev'
?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 18l-6-6 6-6"/></svg>'
:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18l6-6-6-6"/></svg>';
btn.addEventListener('click',()=>dir==='prev'?this.prev():this.next());
return btn;
}
goTo(i){
this.current=(i+this.total)%this.total;
if(this.opts.fade){
this.slides.forEach((s,idx)=>{
s.style.opacity=idx===this.current?'1':'0';
s.style.position=idx===this.current?'relative':'absolute';
s.style.zIndex=idx===this.current?'1':'0';
});
}else{
this.track.style.transform=`translateX(-${this.current*100}%)`;
}
if(this.dotEls)this.dotEls.forEach((d,idx)=>d.classList.toggle('active',idx===this.current));
if(this.counterEl)this.counterEl.textContent=`${String(this.current+1).padStart(2,'0')} / ${String(this.total).padStart(2,'0')}`;
}
next(){this.goTo(this.current+1);}
prev(){this.goTo(this.current-1);}
play(){this.pause();this.timer=setInterval(()=>this.next(),this.opts.interval);}
pause(){clearInterval(this.timer);}
destroy(){this.pause();this.el.innerHTML='';}
}
window.ImageSlider=ImageSlider;

document.addEventListener('DOMContentLoaded',()=>{
document.querySelectorAll('[data-slider]').forEach(el=>{
const fade=el.dataset.sliderFade==='true';
const counter=el.dataset.sliderCounter==='true';
const interval=parseInt(el.dataset.sliderInterval)||5000;
const startIndex=parseInt(el.dataset.sliderStart)||0;
const imagesAttr=el.dataset.sliderImages;
const images=imagesAttr?imagesAttr.split(',').map(n=>`images/image${n.trim()}.jpg`):undefined;
new ImageSlider(el,{fade,counter,interval,startIndex,images});
});
const heroSlider=document.querySelector('[data-hero-slider]');
if(heroSlider){
new ImageSlider(heroSlider,{fade:true,interval:6000,dots:true,arrows:true,counter:true,startIndex:0});
}
});
