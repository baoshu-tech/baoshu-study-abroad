const $=s=>document.querySelector(s);
const routes={welcome:'欢迎',about:'认识暴叔',young:'低龄规划',study:'留学服务',pathways:'升学规划',stories:'过往案例',team:'团队与服务'};
function route(){
 const requested=location.hash.slice(1)||'welcome';const key=requested==='svip'?'young':requested;const active=routes[key]?key:'welcome';
 document.querySelectorAll('[data-page]').forEach(p=>{p.hidden=p.dataset.page!==active;p.classList.toggle('is-active',!p.hidden)});
 document.querySelectorAll('[data-route]').forEach(a=>{if(a.dataset.route===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.body.classList.toggle('is-welcome',active==='welcome');document.body.classList.toggle('is-young-page',active==='young');document.title='暴叔讲留学｜'+routes[active];window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);route();
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)window.scrollTo({top:0,behavior:'smooth'})}));
$('#back-top')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const offers=[{"region":"hk","short":"HKU","school":"香港大学","name":"董同学","background":"均分 84.4 · 雅思 6.5","program":"佛学硕士","image":"assets/study-service/case-01.jpg"},{"region":"hk","short":"HKUST","school":"香港科技大学","name":"刘同学","background":"GRE 330 · 雅思 6.5","program":"信息系统管理理学硕士","image":"assets/study-service/case-02.jpg"},{"region":"hk","short":"CUHK","school":"香港中文大学","name":"王同学","background":"均分 85.6 · 雅思 7","program":"可持续旅游理学硕士","image":"assets/study-service/case-03.jpg"},{"region":"hk","short":"NTU","school":"南洋理工大学","name":"寇同学","background":"GPA 3.6 · 雅思 7","program":"会计学理学硕士","image":"assets/study-service/case-04.jpg"},{"region":"hk","short":"NUS","school":"新加坡国立大学","name":"李同学","background":"GPA 3.51 · 雅思 7","program":"战略分析与创新理学硕士","image":"assets/study-service/case-05.jpg"},{"region":"us","short":"JHU","school":"约翰霍普金斯大学","name":"应同学","background":"均分 90 · 雅思 7","program":"市场营销理学硕士","image":"assets/study-service/case-06.jpg"},{"region":"us","short":"NEU","school":"东北大学","name":"张同学","background":"GPA 2.52 · 摩根士丹利（中国）实习","program":"分析学专业硕士","image":"assets/study-service/case-07.jpg"},{"region":"us","short":"CU","school":"哥伦比亚大学","name":"严同学","background":"GPA 3.8 · 雅思 8","program":"心理咨询教育学硕士","image":"assets/study-service/case-08.jpg"},{"region":"us","short":"NYU","school":"纽约大学","name":"宋同学","background":"GPA 3.74 · 托福 106","program":"全球体育理学硕士","image":"assets/study-service/case-09.jpg"},{"region":"us","short":"NYU","school":"纽约大学","name":"","background":"","program":"人力资源管理理学硕士","image":"assets/study-service/case-10.jpg"},{"region":"us","short":"BU","school":"波士顿大学","name":"","background":"","program":"应用商业分析理学硕士","image":"assets/study-service/case-11.jpg"},{"region":"uk","short":"UCL","school":"伦敦大学学院","name":"崔同学","background":"均分 60.5 · GRE 339","program":"教育与技术文学硕士","image":"assets/study-service/case-12.jpg"},{"region":"uk","short":"ICL","school":"帝国理工学院","name":"朱同学","background":"均分 60 · 雅思 6","program":"管理学理学硕士","image":"assets/study-service/case-13.jpg"},{"region":"uk","short":"UCL","school":"伦敦大学学院","name":"李同学","background":"GPA 3.5 · 雅思 7","program":"建设经济与管理理学硕士","image":"assets/study-service/case-14.jpg"},{"region":"uk","short":"ICL","school":"帝国理工学院","name":"","background":"","program":"数学本科","image":"assets/study-service/case-15.jpg"},{"region":"uk","short":"UCL","school":"伦敦大学学院","name":"","background":"","program":"本科录取","image":"assets/study-service/case-16.jpg"}];
const labels={hk:'港三新二',us:'美国',uk:'英国G5'};
function renderOffers(key){
 document.querySelectorAll('[data-region]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.region===key)));
 $('#offer-grid').innerHTML=offers.filter(c=>key==='all'||c.region===key).map(c=>`<article class="offer-card service-case"><div class="service-case-proof"><button type="button" class="photo-open" data-photo="${c.image}" data-caption="${c.school}${c.program?' · '+c.program:''}" aria-label="查看录取通知书：${c.school}"><img src="${c.image}" alt="${c.school}录取通知书" loading="lazy" decoding="async"><span class="photo-expand" aria-hidden="true">↗</span></button></div><div class="offer-content">${c.name?'<small>'+c.name+'</small>':''}<h3>${c.school}</h3>${c.program?'<p class="offer-program">'+c.program+'</p>':''}${c.background?'<div class="offer-detail"><span>'+c.background+'</span></div>':''}</div></article>`).join('');
 document.querySelectorAll('[data-proof-region]').forEach(p=>p.hidden=key!=='all'&&p.dataset.proofRegion!==key);
 document.querySelectorAll('[data-service-feedback-region]').forEach(p=>p.hidden=key!=='all'&&p.dataset.serviceFeedbackRegion!==key);
}

renderOffers('all');document.querySelectorAll('[data-region]').forEach((b,i,buttons)=>{b.onclick=()=>renderOffers(b.dataset.region);b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[n].focus();renderOffers(buttons[n].dataset.region)}}});

function filterFeedback(key){let count=0;document.querySelectorAll('[data-feedback]').forEach(q=>{q.hidden=key!=='all'&&q.dataset.feedback!==key;if(!q.hidden)count++});document.querySelectorAll('[data-feedback-filter]').forEach(b=>{const active=b.dataset.feedbackFilter===key;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});$('#feedback-count').textContent=count+' 条真实反馈';}
filterFeedback('all');document.querySelectorAll('[data-feedback-filter]').forEach(b=>b.onclick=()=>filterFeedback(b.dataset.feedbackFilter));
const teacherCards=[...document.querySelectorAll('.full-teacher,.extra-teachers article')];
function filterTeachers(){const query=$('#teacher-search').value.trim().toLowerCase();let count=0;teacherCards.forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(query);if(!card.hidden)count++});$('#teacher-count').textContent=count+' 位老师';$('#teacher-empty').hidden=count!==0;}
$('#teacher-search').addEventListener('input',filterTeachers);filterTeachers();

// The welcome page is the only opening screen; entering reveals the existing six sections.
const welcomeScene=document.querySelector('#page-welcome');
const counters=[...welcomeScene.querySelectorAll('[data-counter]')];
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let counterRun=0,counterFrame=0,counterTimer=0;
function finishCounters(){counters.forEach(n=>n.textContent=n.dataset.counter);welcomeScene.dataset.counterState='complete';}
function animateWelcome(){
 const run=++counterRun;cancelAnimationFrame(counterFrame);clearTimeout(counterTimer);
 if(welcomeScene.hidden)return;
 counters.forEach(n=>n.textContent=reduceMotion.matches?n.dataset.counter:'0');welcomeScene.dataset.counterState='waiting';
 if(reduceMotion.matches){finishCounters();return;}
 counterTimer=setTimeout(()=>{
  let start;welcomeScene.dataset.counterState='running';
  function tick(time){
   if(run!==counterRun)return;if(start===undefined)start=time;
   const progress=Math.min((time-start)/1900,1),eased=1-Math.pow(1-progress,3);
   counters.forEach(n=>n.textContent=String(Math.floor(Number(n.dataset.counter)*eased)));
   if(progress<1)counterFrame=requestAnimationFrame(tick);else finishCounters();
  }
  counterFrame=requestAnimationFrame(tick);
 },260);
}
window.addEventListener('hashchange',()=>{if(!welcomeScene.hidden)animateWelcome();else{counterRun++;cancelAnimationFrame(counterFrame);clearTimeout(counterTimer);}});
reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches){cancelAnimationFrame(counterFrame);clearTimeout(counterTimer);finishCounters();}});
animateWelcome();

// Original award and magazine photographs can be inspected at full display size.
const photoDialog=document.querySelector('#photo-dialog');
const photoViewport=photoDialog.querySelector('.photo-viewport');
const photoTools=photoDialog.querySelector('.photo-tools');
const photoZoom=document.querySelector('#photo-zoom');
let photoPages=[],photoPageIndex=0;
function resetPhotoZoom(){photoDialog.classList.remove('is-zoomed');photoZoom.textContent='放大阅读';photoZoom.setAttribute('aria-pressed','false');photoViewport.scrollTo(0,0);}
function showPhoto(button){
 const full=document.querySelector('#photo-full');full.src=button.dataset.photo;full.alt=button.dataset.caption;
 document.querySelector('#photo-caption').textContent=button.dataset.caption;resetPhotoZoom();
 photoTools.hidden=!button.dataset.reportGroup;
 photoDialog.querySelector('[data-photo-step="-1"]').disabled=photoPageIndex===0;
 photoDialog.querySelector('[data-photo-step="1"]').disabled=photoPageIndex===photoPages.length-1;
 if(!photoDialog.open)photoDialog.showModal();document.body.classList.add('photo-is-open');
}
document.addEventListener('click',event=>{
 const button=event.target.closest?.('[data-photo]');if(!button)return;
 photoPages=button.dataset.reportGroup?[...document.querySelectorAll('[data-report-group]')].filter(p=>p.dataset.reportGroup===button.dataset.reportGroup):[button];
 photoPageIndex=photoPages.indexOf(button);showPhoto(button);
});
photoDialog.querySelectorAll('[data-photo-step]').forEach(button=>button.addEventListener('click',()=>{
 const next=photoPageIndex+Number(button.dataset.photoStep);if(next<0||next>=photoPages.length)return;photoPageIndex=next;showPhoto(photoPages[next]);
}));
photoZoom.addEventListener('click',()=>{const zoomed=photoDialog.classList.toggle('is-zoomed');photoZoom.textContent=zoomed?'适合屏幕':'放大阅读';photoZoom.setAttribute('aria-pressed',String(zoomed));photoViewport.scrollTo(0,0);});
photoDialog.querySelector('.photo-close').addEventListener('click',()=>photoDialog.close());
photoDialog.addEventListener('close',()=>{document.body.classList.remove('photo-is-open');document.querySelector('#photo-full').removeAttribute('src');resetPhotoZoom();});
photoDialog.addEventListener('click',event=>{if(event.target===photoDialog)photoDialog.close();});
photoDialog.addEventListener('keydown',event=>{if(photoTools.hidden)return;const step=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;if(step){event.preventDefault();const next=photoPageIndex+step;if(next>=0&&next<photoPages.length){photoPageIndex=next;showPhoto(photoPages[next]);}}});
window.addEventListener('hashchange',()=>{if(photoDialog.open)photoDialog.close();});


// Swipe, keyboard and button navigation share the same native scroll position.
const forbesFocus=document.querySelector('.forbes-gallery');
if(forbesFocus&&'IntersectionObserver' in window&&!reduceMotion.matches){
 forbesFocus.classList.add('is-awaiting');
 const focusObserver=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
   forbesFocus.classList.remove('is-awaiting');forbesFocus.classList.add('is-revealed');focusObserver.unobserve(forbesFocus);
  }
 },{threshold:.22});
 focusObserver.observe(forbesFocus);
}
document.querySelectorAll('[data-carousel]').forEach(carousel=>{
 const track=carousel.querySelector('.journey-track');
 const slides=[...track.querySelectorAll('.journey-slide')];
 const currentLabel=carousel.querySelector('[data-slide-current]');
 let current=0,frame=0;
 function update(){
  current=slides.reduce((best,slide,i)=>Math.abs(slide.offsetLeft-track.scrollLeft)<Math.abs(slides[best].offsetLeft-track.scrollLeft)?i:best,0);
  currentLabel.textContent=String(current+1).padStart(2,'0');
 }
 function go(step){
  update();const next=(current+step+slides.length)%slides.length;
  track.scrollTo({left:slides[next].offsetLeft,behavior:reduceMotion.matches?'instant':'smooth'});
 }
 carousel.querySelectorAll('[data-slide-step]').forEach(button=>button.addEventListener('click',()=>go(Number(button.dataset.slideStep))));
 track.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)},{passive:true});
 track.addEventListener('keydown',event=>{
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();go(event.key==='ArrowRight'?1:-1);}
 });
 update();
});

// Service-specific navigation and mentor details do not affect the team page.
document.querySelectorAll('[data-service-jump]').forEach(button=>button.addEventListener('click',()=>{
 document.getElementById(button.dataset.serviceJump)?.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
}));
const serviceMentors=[...document.querySelectorAll('.service-mentor')];
const serviceMentorSearch=document.querySelector('#service-mentor-search');
const serviceMentorToggle=document.querySelector('#service-mentor-toggle');
function updateMentorToggle(){
 const visible=serviceMentors.filter(card=>!card.hidden),allOpen=visible.length>0&&visible.every(card=>card.open);
 serviceMentorToggle.textContent=allOpen?'收起全部履历':'展开全部履历';serviceMentorToggle.setAttribute('aria-expanded',String(allOpen));serviceMentorToggle.disabled=visible.length===0;
}
function filterServiceMentors(){
 const query=serviceMentorSearch.value.trim().toLowerCase();let count=0;
 serviceMentors.forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(query);if(!card.hidden)count++;});
 document.querySelector('#service-mentor-count').textContent=count+' 位老师';document.querySelector('#service-mentor-empty').hidden=count!==0;updateMentorToggle();
}
serviceMentorSearch.addEventListener('input',filterServiceMentors);
serviceMentorToggle.addEventListener('click',()=>{
 const visible=serviceMentors.filter(card=>!card.hidden),next=!visible.every(card=>card.open);visible.forEach(card=>card.open=next);updateMentorToggle();
});
serviceMentors.forEach(card=>card.addEventListener('toggle',updateMentorToggle));filterServiceMentors();

// Entering study services replays the six admission figures in reading order.
const studyScene=document.querySelector('#page-study');
const admissionRates=[...studyScene.querySelectorAll('.admission-rate')];
const admissionCounters=[...studyScene.querySelectorAll('[data-admission-counter]')];
let admissionFrame=0,admissionRun=0;
function finishAdmissions(){admissionRates.forEach(rate=>rate.classList.add('is-visible'));admissionCounters.forEach(n=>n.textContent=n.dataset.value);}
function enterStudy(){
 const run=++admissionRun;cancelAnimationFrame(admissionFrame);
 if(studyScene.hidden){finishAdmissions();return;}
 if(reduceMotion.matches){finishAdmissions();return;}
 studyScene.classList.add('study-motion-ready');admissionRates.forEach(rate=>rate.classList.remove('is-visible'));admissionCounters.forEach(n=>n.textContent='0.0');
 let start;function tick(time){
  if(run!==admissionRun)return;if(start===undefined)start=time;const elapsed=time-start;
  admissionCounters.forEach((n,i)=>{const progress=Math.max(0,Math.min((elapsed-120-i*210)/850,1));if(elapsed>=120+i*210)admissionRates[i].classList.add('is-visible');n.textContent=(Number(n.dataset.value)*(1-Math.pow(1-progress,3))).toFixed(1);});
  if(elapsed<2020)admissionFrame=requestAnimationFrame(tick);else finishAdmissions();
 }admissionFrame=requestAnimationFrame(tick);
}
window.addEventListener('hashchange',enterStudy);
document.querySelector('[data-route="study"]').addEventListener('click',()=>{if(location.hash==='#study')enterStudy();});
reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches){admissionRun++;cancelAnimationFrame(admissionFrame);finishAdmissions();studyScene.querySelectorAll('[data-growth-system],[data-study-reveal]').forEach(n=>n.classList.add('is-revealed'));}});
if('IntersectionObserver' in window&&!reduceMotion.matches){
 const studyObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-revealed');studyObserver.unobserve(entry.target);}});},{threshold:.12});
 studyScene.querySelectorAll('[data-growth-system],[data-study-reveal]').forEach(n=>studyObserver.observe(n));
}else{studyScene.querySelectorAll('[data-growth-system],[data-study-reveal]').forEach(n=>n.classList.add('is-revealed'));
}
enterStudy();

// Low-age planning: each tab owns one panel; hidden panels leave the reading flow.
const youngTabs=[...document.querySelectorAll('[data-young-jump]')];
const youngPanels=youngTabs.map(button=>document.getElementById(button.dataset.youngJump));
const youngSubnav=document.querySelector('#page-young>.young-index');
function sizeYoungNavigation(){
 const bottom=window.matchMedia('(max-width:699px)').matches?document.querySelector('.main-nav').getBoundingClientRect().height:0;
 document.querySelector('#page-young').style.setProperty('--young-main-nav-height',bottom+'px');
 document.body.style.setProperty('--young-mobile-nav-space',(bottom+youngSubnav.getBoundingClientRect().height+16)+'px');
}
function selectYoungPanel(index,{scroll=true,focusTab=false}={}){
 if(index<0||index>=youngTabs.length)return;
 youngTabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;youngPanels[i].hidden=i!==index;});
 document.querySelector('#page-young [data-young-entrance]').hidden=index!==0;
 if(focusTab)youngTabs[index].focus({preventScroll:true});
 const panel=youngPanels[index];
 if(panel.id==='young-gatherings')updateYoungGallery();else cancelYoungBookTurn();
 if(scroll){
  // A predictable cut keeps the selected content in view on short mobile screens.
  const top=panel.getBoundingClientRect().top+window.scrollY;
  const offset=window.matchMedia('(max-width:699px)').matches?0:document.querySelector('.main-nav').getBoundingClientRect().height+youngSubnav.getBoundingClientRect().height;
  window.scrollTo({top:Math.max(0,top-offset),behavior:'instant'});
 }
}
youngTabs.forEach((button,index)=>{
 button.addEventListener('click',()=>selectYoungPanel(index));
 button.addEventListener('keydown',event=>{
  let next=index;
  if(event.key==='ArrowRight')next=(index+1)%youngTabs.length;
  else if(event.key==='ArrowLeft')next=(index+youngTabs.length-1)%youngTabs.length;
  else if(event.key==='Home')next=0;
  else if(event.key==='End')next=youngTabs.length-1;
  else return;
  event.preventDefault();selectYoungPanel(next,{focusTab:true});
 });
});
let youngNavigationWidth=window.innerWidth;
window.addEventListener('resize',()=>{if(window.innerWidth===youngNavigationWidth)return;youngNavigationWidth=window.innerWidth;sizeYoungNavigation();},{passive:true});
window.addEventListener('hashchange',()=>{if(!document.querySelector('#page-young').hidden)sizeYoungNavigation();});
sizeYoungNavigation();
// The tour begins as a photographic ring and unfolds into a wall of real meetings.
(()=>{
 const tour=document.querySelector('[data-young-tour]');if(!tour)return;
 const experience=tour.querySelector('[data-tour-experience]'),stage=tour.querySelector('[data-tour-photos]');
 const cards=[...tour.querySelectorAll('[data-tour-photo]')],toggle=tour.querySelector('[data-tour-toggle]'),copy=tour.querySelector('[data-tour-copy]');
 const introLines=[...tour.querySelectorAll('.young-tour-transition > *')],title=copy.querySelector('[data-tour-title]'),cities=[...copy.querySelectorAll('[data-tour-city]')],more=copy.querySelector('[data-tour-more]'),glow=copy.querySelector('[data-tour-glow]');
 // Tour geometry: pure math shared by the mesh, trajectories and pointer hit testing.
 const M=(()=>{
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>{x=clamp(x);return x*x*x*(10+x*(-15+6*x));};
  function quat(x,y,z,out=new Float32Array(4)){
   const a=Math.cos(x/2),b=Math.sin(x/2),c=Math.cos(y/2),d=Math.sin(y/2),e=Math.cos(z/2),f=Math.sin(z/2);
   out[0]=b*c*e-a*d*f;out[1]=a*d*e+b*c*f;out[2]=a*c*f-b*d*e;out[3]=a*c*e+b*d*f;return out;
  }
  function mul(a,b,out=new Float32Array(4)){
   const x=a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],y=a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],z=a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],w=a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2];out[0]=x;out[1]=y;out[2]=z;out[3]=w;return out;
  }
  function rotate(q,x,y,z,out=new Float32Array(3)){
   const tx=2*(q[1]*z-q[2]*y),ty=2*(q[2]*x-q[0]*z),tz=2*(q[0]*y-q[1]*x);
   out[0]=x+q[3]*tx+q[1]*tz-q[2]*ty;out[1]=y+q[3]*ty+q[2]*tx-q[0]*tz;out[2]=z+q[3]*tz+q[0]*ty-q[1]*tx;return out;
  }
  function slerp(a,b,t,out){
   let dot=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],sign=dot<0?-1:1;dot=Math.abs(dot);let u=1-t,v=t;
   if(dot<.9995){const angle=Math.acos(clamp(dot,-1,1)),s=Math.sin(angle);u=Math.sin((1-t)*angle)/s;v=Math.sin(t*angle)/s;}
   for(let k=0;k<4;k++)out[k]=u*a[k]+v*b[k]*sign;const l=Math.hypot(...out);for(let k=0;k<4;k++)out[k]/=l;return out;
  }
  const pose=()=>({p:new Float32Array(3),q:new Float32Array([0,0,0,1]),w:100,h:141.4,alpha:1,bend:.62,axis:0,flutter:0,phase:0,bendV:0,last:new Float32Array(3)});
  function snapshot(p){const r=pose();r.p.set(p.p);r.q.set(p.q);for(const k of ['w','h','alpha','bend','axis','flutter','phase','bendV'])r[k]=p[k];r.last.set(p.last);return r;}
  function bezier(a,b,c,d,t){const s=1-t;return s*s*s*a+3*s*s*t*b+3*s*t*t*c+t*t*t*d;}
  function spring(value,velocity,target,dt,out){const w=11,delta=value-target,j=(velocity+w*delta)*dt,e=Math.exp(-w*dt),next=target+(delta+j)*e,speed=(velocity-w*j)*e;if(out){out.bend=next;out.bendV=speed;return out;}return[next,speed];}
  function surface(p,u,v,out){
   const c=Math.cos(p.axis),s=Math.sin(p.axis),x=u*p.w,y=v*p.h,a=x*c+y*s,b=-x*s+y*c,k=p.bend/p.w;
   const angle=a*k,across=Math.abs(k)>.000001?Math.sin(angle)/k:a,z=(Math.abs(k)>.000001?(1-Math.cos(angle))/k:0)+p.flutter*Math.sin(b/p.h*Math.PI+p.phase);
   rotate(p.q,across*c-b*s,across*s+b*c,z,out);for(let j=0;j<3;j++)out[j]+=p.p[j];return out;
  }
  return{clamp,mix,smooth,quat,mul,rotate,slerp,pose,snapshot,bezier,spring,surface};
 })();
 // One instanced GPU draw renders the entire scene; no per-frame DOM transforms or layout reads.
 function createRenderer(canvas,atlas,profile=false){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:true,premultipliedAlpha:true,powerPreference:'default'});if(!gl)return null;
  const inst=gl.getExtension('ANGLE_instanced_arrays');if(!inst)return null;
  const derivative=!!gl.getExtension('OES_standard_derivatives'),precision=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision?'highp':'mediump';
  const vs=`precision highp float;
attribute vec2 aVertex;attribute vec3 iCenter;attribute vec4 iRotation;attribute vec2 iSize;attribute vec4 iPaper;attribute vec4 iAtlas;attribute vec2 iLook;
uniform vec2 uView;uniform vec2 uOffset;uniform float uFocal;
varying vec2 vUV;varying ${precision} vec2 vTexture;varying vec2 vSize;varying float vLight;varying vec2 vLook;
vec3 turn(vec3 p){return p+2.0*cross(iRotation.xyz,cross(iRotation.xyz,p)+iRotation.w*p);}
void main(){
 vec2 p=aVertex*iSize;float c=cos(iPaper.y),s=sin(iPaper.y),across=p.x*c+p.y*s,along=-p.x*s+p.y*c,k=iPaper.x/iSize.x;
 float a=across*k,b=across,z=0.0;if(abs(k)>0.000001){b=sin(a)/k;z=(1.0-cos(a))/k;}
 float wave=along/iSize.y*3.14159265+iPaper.w;z+=iPaper.z*sin(wave);
 vec3 n=normalize(turn(vec3(-sin(a)*c,-sin(a)*s-iPaper.z/iSize.y*3.14159265*cos(wave),cos(a))));
 vec3 world=turn(vec3(b*c-along*s,b*s+along*c,z))+iCenter;float depth=max(1.01,uFocal-world.z);
 gl_Position=vec4((world.xy*uFocal+uOffset*depth)/(uView*.5),depth*1.0001-2.0,depth);
 vUV=vec2(aVertex.x+.5,.5-aVertex.y);vTexture=iAtlas.xy+vUV*iAtlas.zw;vSize=iSize;
 vLight=.84+.16*abs(dot(n,normalize(vec3(-.25,.5,1.0))));vLook=iLook;
}`;
  const fs=(derivative?'#extension GL_OES_standard_derivatives : enable\n':'')+`precision mediump float;
uniform sampler2D uAtlas;
varying vec2 vUV;varying ${precision} vec2 vTexture;varying vec2 vSize;varying float vLight;varying vec2 vLook;
void main(){
 float r=min(vSize.x,vSize.y)*.043;vec2 q=abs((vUV-.5)*vSize)-(vSize*.5-r);float d=length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;
 float aa=${derivative?'max(.45,fwidth(d))':'1.1'};float alpha=(1.0-smoothstep(-aa,aa,d))*vLook.x;if(alpha<.005)discard;
 vec3 rgb=texture2D(uAtlas,vTexture).rgb*vLight;if(vLook.y>.5&&d>-3.0*aa)rgb=vec3(.506,.008,.122);gl_FragColor=vec4(rgb*alpha,alpha);
}`;
  const shader=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
  const program=gl.createProgram(),vshader=shader(gl.VERTEX_SHADER,vs),fshader=shader(gl.FRAGMENT_SHADER,fs);gl.attachShader(program,vshader);gl.attachShader(program,fshader);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
  const vertex=[],indices=[],nx=20,ny=12;
  for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)vertex.push(x/nx-.5,y/ny-.5);
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const n=y*(nx+1)+x;indices.push(n,n+1,n+nx+1,n+1,n+nx+2,n+nx+1);}
  const vertices=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vertices);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertex),gl.STATIC_DRAW);
  const location=gl.getAttribLocation(program,'aVertex');gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,2,gl.FLOAT,false,0,0);
  const index=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  const instances=gl.createBuffer(),data=new Float32Array(54*19);gl.bindBuffer(gl.ARRAY_BUFFER,instances);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
  let offset=0;for(const [name,size] of [['iCenter',3],['iRotation',4],['iSize',2],['iPaper',4],['iAtlas',4],['iLook',2]]){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,76,offset*4);inst.vertexAttribDivisorANGLE(loc,1);offset+=size;}
  const texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const anisotropic=gl.getExtension('EXT_texture_filter_anisotropic')||gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');let anisotropy=1;
  if(anisotropic){anisotropy=Math.min(4,gl.getParameter(anisotropic.MAX_TEXTURE_MAX_ANISOTROPY_EXT));gl.texParameterf(gl.TEXTURE_2D,anisotropic.TEXTURE_MAX_ANISOTROPY_EXT,anisotropy);}
  const view=gl.getUniformLocation(program,'uView'),screenOffset=gl.getUniformLocation(program,'uOffset'),focal=gl.getUniformLocation(program,'uFocal');gl.uniform1i(gl.getUniformLocation(program,'uAtlas'),0);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  const timer=profile?gl.getExtension('EXT_disjoint_timer_query'):null;let query=null,queryTick=0;
  const order=Array.from({length:54},(_,i)=>i),uv=new Float32Array(30*4);let scale=1,renderWidth=1,oldWidth=0,oldHeight=0;
  for(let i=0;i<30;i++){uv[i*4]=(i%10*408+4)/4096;uv[i*4+1]=(Math.floor(i/10)*574+4)/2048;uv[i*4+2]=400/4096;uv[i*4+3]=566/2048;}
  const details={tileWidth:400,tileHeight:566,anisotropy,trianglesPerPhoto:indices.length/3,gpuMs:null,renderWidth:1,visibleInstances:0};
  return{
   details,
   resize(w,h,pixelRatio){scale=pixelRatio;renderWidth=w;details.renderWidth=w;if(oldWidth!==Math.round(w*scale)||oldHeight!==Math.round(h*scale)){canvas.width=oldWidth=Math.round(w*scale);canvas.height=oldHeight=Math.round(h*scale);}gl.viewport(0,0,canvas.width,canvas.height);},
   draw(poses,w,h,f,clip,focus){
    if(query&&timer.getQueryObjectEXT(query,timer.QUERY_RESULT_AVAILABLE_EXT)){if(!gl.getParameter(timer.GPU_DISJOINT_EXT))details.gpuMs=timer.getQueryObjectEXT(query,timer.QUERY_RESULT_EXT)/1e6;timer.deleteQueryEXT(query);query=null;}
    const profiling=timer&&!query&&++queryTick%30===0;if(profiling){query=timer.createQueryEXT();timer.beginQueryEXT(timer.TIME_ELAPSED_EXT,query);}
    gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,Math.min(canvas.width,Math.ceil(clip*scale)),canvas.height);
    const fading=poses.some(p=>p.alpha>.004&&p.alpha<.995);order.sort(fading?(a,b)=>poses[a].p[2]-poses[b].p[2]:(a,b)=>poses[b].p[2]-poses[a].p[2]);let count=0;
    for(const i of order){
     const p=poses[i];if(p.alpha<.004)continue;
     const r=Math.hypot(p.w,p.h)*.5+p.w*Math.abs(p.bend)*.15+p.flutter,s=f/Math.max(1,f-p.p[2]),bound=f*r/Math.max(1,f-p.p[2]-r),cx=w*.5+p.p[0]*s,cy=h*.5-p.p[1]*s,rx=bound*(1+Math.abs(p.p[0])/f),ry=bound*(1+Math.abs(p.p[1])/f);
     if(cx+rx<0||cx-rx>Math.min(clip,renderWidth)||cy+ry<0||cy-ry>h)continue;
     const j=count++*19,n=i%30,k=n*4;data.set(p.p,j);data.set(p.q,j+3);data[j+7]=p.w;data[j+8]=p.h;data[j+9]=p.bend;data[j+10]=p.axis;data[j+11]=p.flutter;data[j+12]=p.phase;
     data[j+13]=uv[k];data[j+14]=uv[k+1];data[j+15]=uv[k+2];data[j+16]=uv[k+3];data[j+17]=p.alpha;data[j+18]=focus===n?1:0;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,instances);gl.bufferSubData(gl.ARRAY_BUFFER,0,data.subarray(0,count*19));gl.uniform2f(view,renderWidth,h);gl.uniform2f(screenOffset,(w-renderWidth)/2,0);gl.uniform1f(focal,f);inst.drawElementsInstancedANGLE(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0,count);details.visibleInstances=count;
    if(profiling)timer.endQueryEXT(timer.TIME_ELAPSED_EXT);return count;
   },
   dispose(){if(query)timer.deleteQueryEXT(query);gl.deleteTexture(texture);gl.deleteBuffer(vertices);gl.deleteBuffer(index);gl.deleteBuffer(instances);gl.deleteProgram(program);gl.deleteShader(vshader);gl.deleteShader(fshader);}
  };
 }
 // Tour controller: all motion shares a clock and retains the live pose when interrupted.
 const count=54,poses=Array.from({length:count},M.pose),targets=Array.from({length:count},M.pose),from=Array.from({length:count},M.pose);
 const spin=new Float32Array(4),temp=new Float32Array(3),normal=new Float32Array(3),right=new Float32Array(3),up=new Float32Array(3),ringQ=M.quat(-.12,0,0),wallQ=M.mul(M.quat(0,0,-Math.PI/30),M.mul(M.quat(-53*Math.PI/180,0,0),M.quat(0,0,35*Math.PI/180)));
 const slots=[];for(let r=0;r<6;r++)for(let c=0;c<9;c++)slots.push({x:c-4,y:r-2.5,row:r});slots.sort((a,b)=>Math.hypot(a.x*.8,a.y)-Math.hypot(b.x*.8,b.y));
 const canvas=document.createElement('canvas');canvas.className='young-tour-canvas';canvas.setAttribute('aria-hidden','true');experience.prepend(canvas);experience.dataset.renderer='loading';
 let renderer=null,atlasImage=null,loading=null,ready=false,entered=false,expanded=false,visible=false,frame=0,lastStamp=0,clock=0,entryAge=0,transition=null,width=1,height=1,galleryWidth=1,focal=1,clip=1,focus=-1,resizeFrame=0,pointer=null;
 const isMobile=()=>width<700,metricsEnabled=new URLSearchParams(location.search).has('tourPerf');let metricsFrames=[],cpuTimes=[],metricsClock=0,dpr=1;
 const ratio=()=>Math.min(window.devicePixelRatio||1,2);
 let introStarted=false,introDone=false,introRun=0,introAnimations=[],copyVisible=false,copyStarted=false,copyRun=0,copyAnimations=[];
 experience.dataset.copy='waiting';
 function cancelTextAnimations(list){list.forEach(a=>a.cancel());list.length=0;}
 function textAnimation(element,frames,options,list){
  if(!element?.animate)return null;const a=element.animate(frames,{fill:'both',...options});list.push(a);return a;
 }
 function updateToggle(){toggle.hidden=expanded||!introDone||experience.dataset.mode!=='clustered'||experience.dataset.motion!=='settled';}
 function completeIntro(run){
  if(run!==introRun)return;introDone=true;tour.dataset.intro='photos';cancelTextAnimations(introAnimations);updateToggle();
  if(!reduceMotion.matches){const appearance=textAnimation(experience,[{opacity:0},{opacity:1}],{duration:480,easing:'ease-out'},introAnimations);appearance?.finished.then(()=>appearance.cancel()).catch(()=>{});}
  if(ready&&visible)enter();
 }
 function startIntro(){
  if(introStarted)return;introStarted=true;const run=++introRun;tour.dataset.intro='text';
  if(reduceMotion.matches||introLines.length!==2||!introLines[0].animate){completeIntro(run);return;}
  textAnimation(introLines[0],[{opacity:0},{opacity:1}],{duration:620,easing:'ease-out'},introAnimations);
  const last=textAnimation(introLines[1],[{opacity:0},{opacity:1}],{duration:700,delay:830,easing:'ease-out'},introAnimations);
  last.finished.then(()=>completeIntro(run)).catch(()=>{});
 }
 function revealCopy(){
  if(!expanded||copyStarted||!copyVisible)return;copyStarted=true;const run=++copyRun;experience.dataset.copy='playing';
  cancelTextAnimations(copyAnimations);
  if(reduceMotion.matches||!title?.animate){experience.dataset.copy='shown';return;}
  // If the phone reader reaches the copy later, begin its sequence when it is actually visible.
  const base=transition?Math.max(0,1700-transition.age*1000):0;
  textAnimation(title,[{opacity:0},{opacity:1}],{duration:700,delay:base,easing:'ease-out'},copyAnimations);
  let delay=base+880;
  cities.forEach((city,i)=>{
   textAnimation(city,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:360,delay,easing:'cubic-bezier(.2,.7,.2,1)'},copyAnimations);
   delay+=Math.max(300,650*Math.pow(.94,i));
  });
  const finale=delay+220;
  textAnimation(more,[{opacity:0},{opacity:1}],{duration:520,delay:finale,easing:'ease-out'},copyAnimations);
  textAnimation(glow,[{opacity:0,transform:'scaleX(0)'},{opacity:1,transform:'scaleX(1)'}],{duration:700,delay:finale+480,easing:'cubic-bezier(.16,1,.3,1)'},copyAnimations);
  Promise.allSettled(copyAnimations.map(a=>a.finished)).then(()=>{if(run!==copyRun)return;experience.dataset.copy='shown';cancelTextAnimations(copyAnimations);});
 }
 function resetTour(){
  introRun++;copyRun++;cancelTextAnimations(introAnimations);cancelTextAnimations(copyAnimations);cancelAnimationFrame(frame);frame=0;lastStamp=0;
  introStarted=false;introDone=false;copyStarted=false;copyVisible=false;entered=false;transition=null;entryAge=0;clock=0;focus=-1;pointer=null;
  setUI(false);tour.dataset.intro='waiting';experience.dataset.copy='waiting';experience.dataset.mode='waiting';experience.dataset.motion='waiting';
 }

 function renderBounds(cropped=expanded&&!transition){
  const activeWidth=cropped?galleryWidth:width;canvas.style.width=activeWidth+'px';canvas.style.height=height+'px';renderer?.resize(activeWidth,height,dpr);
 }
 function measure(full=false){
  const w=experience.clientWidth,h=stage.clientHeight;if(!w||!h)return false;
  const dy=(h-height)/2;width=w;height=h;galleryWidth=stage.clientWidth;focal=width*(isMobile()?5:3);dpr=ratio();
  experience.style.setProperty('--tour-stage-height',height+'px');renderBounds(!full&&expanded&&!transition);
  if(entered&&transition)for(const p of transition.from)p.p[1]+=dy;
  return true;
 }
 function ringPose(i,time,out){
  const angle=i/30*Math.PI*2+time*.19,radius=Math.min(310,width*(isMobile() ? .43 : .28)),h=isMobile() ? 148 : 268;
  M.rotate(ringQ,Math.sin(angle)*radius,Math.sin(angle*2)*height*.015,Math.cos(angle)*radius*.82,out.p);M.quat(0,angle+Math.PI/2,0,spin);M.mul(ringQ,spin,out.q);out.w=h*600/848;out.h=h;out.alpha=i<30?1:0;
 }
 function wallPose(i,time,out){
  const slot=slots[i],h=Math.max(132,Math.min(220,Math.sqrt(galleryWidth*height)*.35)),w=h*600/848,pitch=w*1.14,period=pitch*9;
  const flow=time*8*(slot.row%2?1:-1),x=((slot.x*pitch+flow+period/2)%period+period)%period-period/2;
  M.rotate(wallQ,x,slot.y*(h+w*.14),0,out.p);out.p[0]+=(galleryWidth-width)/2;out.q.set(wallQ);out.w=w;out.h=h;out.alpha=1;
 }
 function setUI(open){expanded=open;experience.dataset.mode=open?'expanded':'gathering';toggle.setAttribute('aria-expanded',String(open));updateToggle();copy.hidden=!open;stage.inert=!open;stage.setAttribute('aria-hidden',String(!open));}
 function fallback(){
  renderer?.dispose();renderer=null;ready=false;cancelAnimationFrame(frame);frame=0;canvas.hidden=true;experience.dataset.renderer='fallback';experience.dataset.motion='settled';experience.dataset.mode=expanded?'expanded':'clustered';updateToggle();
 }
 async function prepare(){
  if(loading)return loading;
  loading=(async()=>{
   try{
    const image=new Image();image.decoding='async';image.src=tour.dataset.tourAtlas;await image.decode();atlasImage=image;
    renderer=createRenderer(canvas,image,metricsEnabled);if(!renderer){fallback();return;}
    ready=true;canvas.hidden=false;experience.dataset.renderer='webgl';measure();if(visible)enter();
   }catch(error){fallback();}
  })();return loading;
 }
 function schedule(){if(!frame&&ready&&introDone&&entered&&visible&&!document.hidden&&!photoDialog.open)frame=requestAnimationFrame(tick);}
 function enter(){
  if(!introDone)return;
  if(!entered){const requestedOpen=expanded;entered=true;entryAge=0;setUI(false);measure();experience.dataset.motion='gathering';
   for(let i=0;i<count;i++){
    const p=poses[i],edge=i%4,offset=(i%7-3)*height*.18;p.p.set([edge===0?-width*.85:edge===1?width*.85:offset,edge===2?height*.9:edge===3?-height*.9:offset,-width*.45]);
    M.quat((i%3-1)*.7,(i%5-2)*.65,(i%7-3)*.25,p.q);p.w=(isMobile() ? 148 : 268)*600/848*.78;p.h=(isMobile() ? 148 : 268)*.78;p.alpha=0;p.last.set(p.p);p.bend=.85;from[i]=M.snapshot(p);
   }
   if(requestedOpen){unfold(true);return;}
  }
  if(reduceMotion.matches){entryAge=10;drawStatic();}else schedule();
 }
 function drawStatic(){
  if(!ready||!entered)return;renderBounds(expanded);for(let i=0;i<count;i++){(expanded?wallPose:ringPose)(i,clock,poses[i]);poses[i].bend=expanded ? .12 : .55;poses[i].flutter=0;poses[i].last.set(poses[i].p);}
  clip=expanded?galleryWidth:width;experience.dataset.mode=expanded?'expanded':'clustered';experience.dataset.motion='settled';renderer.draw(poses,width,height,focal,clip,focus);updateToggle();
 }
 function updatePaper(p,dt,travel){
  const vx=(p.p[0]-p.last[0])/dt,vy=(p.p[1]-p.last[1])/dt,vz=(p.p[2]-p.last[2])/dt,speed=Math.hypot(vx,vy,vz);
  M.rotate(p.q,0,0,1,normal);M.rotate(p.q,1,0,0,right);M.rotate(p.q,0,1,0,up);
  const normalSpeed=vx*normal[0]+vy*normal[1]+vz*normal[2],alongX=vx*right[0]+vy*right[1]+vz*right[2],alongY=vx*up[0]+vy*up[1]+vz*up[2];
  const axis=Math.atan2(alongY,alongX),delta=.5*Math.atan2(Math.sin(2*(axis-p.axis)),Math.cos(2*(axis-p.axis)));p.axis+=delta*(1-Math.exp(-dt*5));
  const target=(expanded ? .06 : .18)+Math.tanh(-normalSpeed/(p.h*4))*1.05+Math.sin(Math.PI*travel)*.72;
  M.spring(p.bend,p.bendV,target,dt,p);p.bend=M.clamp(p.bend,-1.35,1.35);p.flutter=M.mix(p.flutter,Math.min(p.h*.025,speed*.0018),1-Math.exp(-dt*8));p.phase+=dt*(4+Math.min(12,speed*.008));p.last.set(p.p);
 }
 function tick(stamp){
  frame=0;if(!ready||!visible||document.hidden||photoDialog.open){lastStamp=0;return;}
  const start=performance.now(),elapsed=lastStamp?(stamp-lastStamp)/1000:1/60,dt=Math.min(.25,Math.max(.001,elapsed));lastStamp=stamp;
  const moving=focus<0;if(moving){clock+=dt;entryAge+=dt;if(transition)transition.age+=dt;}
  let done=false;
  for(let i=0;i<count;i++){
   const p=poses[i],target=targets[i];(expanded?wallPose:ringPose)(i,clock,target);let travel=1;
   if(transition){
    const delay=i<30?(i%6)*.028:0,t=M.clamp((transition.age-delay)/1.82),s=M.smooth(t),a=transition.from[i];travel=t;
    for(let k=0;k<3;k++){const lift=k===2?Math.sin(i*.9)*70+100:0,c1=a.p[k]+(k===0?(i%2?1:-1)*width*.07:0)+lift,c2=target.p[k]+(k===1?height*.12:0)+lift*.55;p.p[k]=M.bezier(a.p[k],c1,c2,target.p[k],s);}
    M.slerp(a.q,target.q,s,p.q);p.w=M.mix(a.w,target.w,s);p.h=M.mix(a.h,target.h,s);p.alpha=M.mix(a.alpha,target.alpha,s);
   }else if(entryAge<2.95){
    const t=M.clamp((entryAge-(i%30)*.018)/2.35),s=M.smooth(t),a=from[i];travel=t;
    for(let k=0;k<3;k++)p.p[k]=M.bezier(a.p[k],a.p[k]+(k===2?width*.35:0),target.p[k]+(k===1?height*.08:0),target.p[k],s);
    M.slerp(a.q,target.q,s,p.q);p.w=M.mix(a.w,target.w,s);p.h=M.mix(a.h,target.h,s);p.alpha=target.alpha*M.smooth(t*3);
   }else{p.p.set(target.p);p.q.set(target.q);p.w=target.w;p.h=target.h;p.alpha=target.alpha;}
   if(moving)updatePaper(p,dt,travel);
   if(focus>=0&&i%30===focus&&i<30){p.p.set([(galleryWidth-width)/2,0,100]);p.q.set([0,0,0,1]);p.h=height*.68;p.w=p.h*600/848;p.bend=.16;p.alpha=1;}
  }
  if(transition){const t=M.smooth(transition.age/2.05);clip=M.mix(transition.clip,expanded?galleryWidth:width,t);if(transition.age>=2.05){transition=null;done=true;}}
  else clip=expanded?galleryWidth:width;
  if(done)renderBounds(expanded);
  if(done||entryAge>=2.95&&experience.dataset.motion==='gathering'){experience.dataset.mode=expanded?'expanded':'clustered';experience.dataset.motion='settled';updateToggle();}
  const drawn=renderer.draw(poses,width,height,focal,clip,focus);
  if(metricsEnabled){
   cpuTimes.push(performance.now()-start);if(elapsed<.25)metricsFrames.push(elapsed*1000);metricsClock+=dt;
   if(metricsClock>=1){const sorted=metricsFrames.slice().sort((a,b)=>a-b);canvas.dataset.metrics=JSON.stringify({samples:sorted.length,meanMs:+(sorted.reduce((a,b)=>a+b,0)/sorted.length).toFixed(2),p95Ms:+sorted[Math.floor(sorted.length*.95)].toFixed(2),cpuMs:+(cpuTimes.reduce((a,b)=>a+b,0)/cpuTimes.length).toFixed(2),drawCalls:1,instances:drawn,dpr,domStrips:0,gpuMs:renderer.details?.gpuMs??null,textureWidth:400,renderWidth:renderer.details?.renderWidth??width,triangles:drawn*480});metricsClock=0;metricsFrames=[];cpuTimes=[];}
  }
  if(!reduceMotion.matches&&focus<0)schedule();
 }
 function unfold(open){
  if(!ready){setUI(open);experience.dataset.mode=open?'expanded':'clustered';revealCopy();return;}
  const saved=poses.map(M.snapshot),oldHeight=height,oldClip=clip;setUI(open);measure(true);const dy=(height-oldHeight)/2;for(let i=0;i<count;i++){saved[i].p[1]+=dy;poses[i].last[1]+=dy;}
  transition={from:saved,age:0,clip:oldClip};experience.dataset.motion='unfolding';
  revealCopy();
  if(reduceMotion.matches){transition=null;drawStatic();}else schedule();
 }
 function hitTest(x,y){
  let selected=-1,near=-Infinity;const pnt=new Float32Array(3);
  for(let i=0;i<count;i++){
   const p=poses[i];if(p.alpha<.4)continue;const polygon=[];
   for(let k=0;k<=8;k++){M.surface(p,-.5+k/8,.5,pnt);const s=focal/(focal-pnt[2]);polygon.push([width/2+pnt[0]*s,height/2-pnt[1]*s]);}
   for(let k=0;k<=8;k++){M.surface(p,.5-k/8,-.5,pnt);const s=focal/(focal-pnt[2]);polygon.push([width/2+pnt[0]*s,height/2-pnt[1]*s]);}
   let inside=false;for(let a=0,b=polygon.length-1;a<polygon.length;b=a++){const u=polygon[a],v=polygon[b];if((u[1]>y)!==(v[1]>y)&&x<(v[0]-u[0])*(y-u[1])/(v[1]-u[1])+u[0])inside=!inside;}
   if(inside&&p.p[2]>near){near=p.p[2];selected=i%30;}
  }return selected;
 }
 toggle.addEventListener('click',()=>{if(!toggle.hidden&&!expanded)unfold(true);});
 stage.addEventListener('pointerdown',e=>{pointer={x:e.clientX,y:e.clientY,moved:false};},{passive:true});
 stage.addEventListener('pointermove',e=>{if(pointer&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>9)pointer.moved=true;},{passive:true});
 stage.addEventListener('pointercancel',()=>{pointer=null;},{passive:true});
 stage.addEventListener('click',e=>{
  if(!ready||!expanded||!pointer||pointer.moved||e.target.closest('[data-tour-photo]'))return;const box=experience.getBoundingClientRect(),index=hitTest(e.clientX-box.left,e.clientY-box.top);pointer=null;if(index>=0)cards[index].click();
 });
 stage.addEventListener('focusin',e=>{const i=cards.indexOf(e.target);if(i>=0&&e.target.matches(':focus-visible')){cancelAnimationFrame(frame);frame=0;lastStamp=0;focus=i;tick(performance.now());}});
 stage.addEventListener('focusout',()=>{focus=-1;poses.forEach(p=>p.last.set(p.p));lastStamp=0;schedule();});
 photoDialog.addEventListener('close',()=>{lastStamp=0;schedule();});
 function visibility(on){visible=on;experience.dataset.visible=String(on);if(on){prepare();if(ready){if(width!==experience.clientWidth)measure();enter();}}else{cancelAnimationFrame(frame);frame=0;lastStamp=0;}}
 if('IntersectionObserver' in window){
  const preload=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){preload.disconnect();prepare();}},{rootMargin:'700px'});preload.observe(tour);
  const observer=new IntersectionObserver(entries=>visibility(entries.some(e=>e.isIntersecting)),{threshold:.02});observer.observe(stage);
  const introObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))startIntro();},{threshold:.25,rootMargin:'0px 0px -110px 0px'});introObserver.observe(tour.querySelector('.young-tour-transition'));
  const copyObserver=new IntersectionObserver(entries=>{copyVisible=entries.some(e=>e.isIntersecting);if(copyVisible)revealCopy();},{threshold:.12,rootMargin:'0px 0px -110px 0px'});copyObserver.observe(copy);
 }else{visible=true;startIntro();copyVisible=true;prepare();}
 if('MutationObserver' in window){
  const screens=[document.querySelector('#page-young'),document.querySelector('#young-gatherings')].filter(Boolean);
  const navigationObserver=new MutationObserver(()=>{if(screens.some(screen=>screen.hidden))resetTour();});screens.forEach(screen=>navigationObserver.observe(screen,{attributes:true,attributeFilter:['hidden']}));
 }
 window.addEventListener('resize',()=>{
  if(experience.clientWidth===width)return;cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{measure();poses.forEach(p=>p.last.set(p.p));if(reduceMotion.matches)drawStatic();else schedule();});
 },{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;lastStamp=0;}else schedule();});
 reduceMotion.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;lastStamp=0;transition=null;if(reduceMotion.matches){if(introStarted&&!introDone)completeIntro(introRun);copyRun++;cancelTextAnimations(copyAnimations);if(expanded)experience.dataset.copy='shown';drawStatic();}else schedule();});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback();});
 canvas.addEventListener('webglcontextrestored',()=>{try{renderer=createRenderer(canvas,atlasImage,metricsEnabled);if(renderer){ready=true;canvas.hidden=false;experience.dataset.renderer='webgl';measure();drawStatic();schedule();}}catch{fallback();}});
})();

// The meeting album is a two-page book; each turn changes text and image together.
const youngBook=document.querySelector('[data-young-book]');
const youngBookTurn=document.querySelector('[data-young-book-turn]');
const youngSlides=[...youngBook.querySelectorAll('[data-young-spread]')];
const youngSteps=[...document.querySelectorAll('[data-young-step]')];
let youngPosition=0,youngBookPending=null,youngBookTurning=false,youngBookRun=0,youngBookAnimation=null;
let youngBookPointer=null,youngBookSuppressClickUntil=0;
function preloadYoungBook(){
 if(!youngBook.getClientRects().length)return;
 [youngPosition-1,youngPosition,youngPosition+1].forEach(i=>youngSlides[i]?.querySelectorAll('img').forEach(img=>img.loading='eager'));
}
function fitYoungBookText(spreads=youngSlides){
 if(!youngBook.getClientRects().length)return;
 spreads.forEach(spread=>{
  const hidden=spread.hidden;spread.hidden=false;
  const page=spread.querySelector('.young-book-text'),copy=page.querySelector('.young-book-copy');
  const padding=getComputedStyle(page),space=page.clientHeight-parseFloat(padding.paddingTop)-parseFloat(padding.paddingBottom);
  copy.style.setProperty('--young-book-copy-scale','1');
  if(copy.scrollHeight>space){
   let low=.55,high=1;
   for(let i=0;i<9;i++){
    const scale=(low+high)/2;copy.style.setProperty('--young-book-copy-scale',String(scale));
    if(copy.scrollHeight<=space)low=scale;else high=scale;
   }
   copy.style.setProperty('--young-book-copy-scale',String(low));
  }
  spread.hidden=hidden;
 });
}
function renderYoungBook(index){
 if(youngBookAnimation){youngBookAnimation.cancel();youngBookAnimation=null;}
 youngPosition=index;youngBookPending=null;youngBookTurning=false;
 youngSlides.forEach((spread,i)=>spread.hidden=i!==index);
 youngBookTurn.replaceChildren();youngBookTurn.hidden=true;
 youngBook.classList.remove('is-turning','is-dragging');youngBook.setAttribute('aria-busy','false');youngBook.dataset.state='ready';youngBook.dataset.position=String(index);delete youngBook.dataset.progress;
 document.querySelector('[data-young-position]').textContent=(index+1)+' / '+youngSlides.length;
 youngSteps.forEach(button=>button.disabled=Number(button.dataset.youngStep)<0?index===0:index===youngSlides.length-1);
 youngSlides.forEach(spread=>spread.querySelectorAll('.young-book-photo').forEach(button=>button.disabled=false));
 fitYoungBookText([youngSlides[index]]);
 preloadYoungBook();
}
function cancelYoungBookTurn(){
 if(!youngBookTurning)return;
 const target=youngBookPointer?.locked?youngPosition:(youngBookPending??youngPosition);
 releaseYoungBookPointer();youngBookRun++;renderYoungBook(target);
}
function updateYoungGallery(){
 if(!youngBook.getClientRects().length)return;
 cancelYoungBookTurn();fitYoungBookText();preloadYoungBook();
}
function cloneYoungBookPage(page){
 const clone=page.cloneNode(true);
 clone.querySelectorAll('[id]').forEach(element=>element.removeAttribute('id'));
 clone.querySelectorAll('button').forEach(button=>{button.disabled=true;button.tabIndex=-1;button.removeAttribute('data-photo');});
 return clone;
}
function beginYoungBookTurn(index){
 youngBookPending=index;youngBookTurning=true;
 youngBook.classList.add('is-turning');youngBook.setAttribute('aria-busy','true');youngBook.dataset.state='turning';
 youngSteps.forEach(button=>button.disabled=true);
 youngSlides.forEach(spread=>spread.querySelectorAll('.young-book-photo').forEach(button=>button.disabled=true));
}
function buildYoungBookSheet(from,index){
 fitYoungBookText([youngSlides[index]]);
 const forward=index>from;
 const hold=document.createElement('div');hold.className='young-book-hold';hold.style[forward?'left':'right']='0';
 hold.append(cloneYoungBookPage(youngSlides[from].querySelector(forward?'.young-book-text':'.young-book-visual')));
 const sheet=document.createElement('div');sheet.className='young-book-sheet '+(forward?'is-forward':'is-backward');
 const front=document.createElement('div');front.className='young-book-face';
 const back=document.createElement('div');back.className='young-book-face is-back';
 front.append(cloneYoungBookPage(youngSlides[from].querySelector(forward?'.young-book-visual':'.young-book-text')));
 back.append(cloneYoungBookPage(youngSlides[index].querySelector(forward?'.young-book-text':'.young-book-visual')));
 sheet.append(front,back);youngBookTurn.replaceChildren(hold,sheet);youngBookTurn.hidden=false;
 youngSlides.forEach((spread,i)=>spread.hidden=i!==index);
 return sheet;
}
async function animateYoungBookSheet(sheet,from,to,index,run,duration){
 const sign=sheet.classList.contains('is-backward')?180:-180;
 if(reduceMotion.matches||!sheet.animate){if(run===youngBookRun)renderYoungBook(index);return;}
 try{
  youngBookAnimation=sheet.animate([{transform:'rotateY('+(sign*from)+'deg)'},{transform:'rotateY('+(sign*to)+'deg)'}],{duration,easing:'cubic-bezier(.42,.12,.24,1)',fill:'forwards'});
  await youngBookAnimation.finished;
  if(run===youngBookRun)renderYoungBook(index);
 }catch{if(run===youngBookRun)renderYoungBook(index);}
}
async function turnYoungBook(index){
 if(youngBookTurning||index<0||index>=youngSlides.length||index===youngPosition)return;
 const from=youngPosition,run=++youngBookRun;
 beginYoungBookTurn(index);
 try{
  await Promise.all([...youngSlides[index].querySelectorAll('img')].map(image=>{
   image.loading='eager';
   return !image.complete&&image.decode?image.decode().catch(()=>{}):Promise.resolve();
  }));
  if(run!==youngBookRun)return;
  if(reduceMotion.matches){renderYoungBook(index);return;}
  await animateYoungBookSheet(buildYoungBookSheet(from,index),0,1,index,run,1150);
 }catch{if(run===youngBookRun)renderYoungBook(index);}
}
function moveYoungGallery(step){return turnYoungBook(youngPosition+step);}
youngSteps.forEach(button=>button.addEventListener('click',()=>moveYoungGallery(Number(button.dataset.youngStep))));
youngBook.addEventListener('keydown',event=>{
 if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();moveYoungGallery(event.key==='ArrowRight'?1:-1);}
});
function releaseYoungBookPointer(){
 const pointer=youngBookPointer;youngBookPointer=null;
 if(pointer?.captured&&youngBook.hasPointerCapture?.(pointer.id))youngBook.releasePointerCapture(pointer.id);
}
function finishYoungBookPointer(commit){
 const pointer=youngBookPointer;
 if(!pointer?.locked){releaseYoungBookPointer();return;}
 releaseYoungBookPointer();youngBook.classList.remove('is-dragging');youngBook.dataset.state='turning';
 youngBookSuppressClickUntil=performance.now()+500;
 const target=commit?pointer.target:pointer.from;youngBookPending=target;
 const duration=Math.max(180,Math.abs((commit?1:0)-pointer.progress)*700);
 animateYoungBookSheet(pointer.sheet,pointer.progress,commit?1:0,target,pointer.run,duration);
}
youngBook.addEventListener('pointerdown',event=>{
 if(event.isPrimary===false||event.button>0||youngBookTurning)return;
 youngBookPointer={id:event.pointerId,x:event.clientX,y:event.clientY,lastX:event.clientX,lastTime:performance.now(),velocity:0,from:youngPosition,locked:false};
});
youngBook.addEventListener('pointermove',event=>{
 const pointer=youngBookPointer;if(!pointer||event.pointerId!==pointer.id)return;
 const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;
 if(!pointer.locked){
  if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)*1.15){releaseYoungBookPointer();return;}
  if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy)*1.15)return;
  const target=pointer.from+(dx<0?1:-1);if(target<0||target>=youngSlides.length){releaseYoungBookPointer();return;}
  pointer.locked=true;pointer.target=target;pointer.run=++youngBookRun;
  beginYoungBookTurn(target);pointer.sheet=buildYoungBookSheet(pointer.from,target);
  youngBook.classList.add('is-dragging');youngBook.dataset.state='dragging';
  youngBook.setPointerCapture?.(event.pointerId);pointer.captured=true;
 }
 event.preventDefault();
 const now=performance.now();pointer.velocity=(event.clientX-pointer.lastX)/Math.max(1,now-pointer.lastTime);pointer.lastX=event.clientX;pointer.lastTime=now;
 const directed=(pointer.target>pointer.from?-dx:dx);
 pointer.progress=Math.max(0,Math.min(1,directed/Math.max(100,youngBook.getBoundingClientRect().width*.55)));
 pointer.sheet.style.transform='rotateY('+((pointer.target>pointer.from?-180:180)*pointer.progress)+'deg)';
 youngBook.dataset.progress=String(pointer.progress);
},{passive:false});
youngBook.addEventListener('pointerup',event=>{
 const pointer=youngBookPointer;if(!pointer||event.pointerId!==pointer.id)return;
 if(!pointer.locked){releaseYoungBookPointer();return;}
 const speed=(pointer.target>pointer.from?-pointer.velocity:pointer.velocity);
 finishYoungBookPointer(pointer.progress>.2||(speed>.45&&Math.abs(event.clientX-pointer.x)>24));
});
youngBook.addEventListener('pointercancel',()=>finishYoungBookPointer(false));
youngBook.addEventListener('lostpointercapture',()=>{if(youngBookPointer?.locked)finishYoungBookPointer(false);});
youngBook.addEventListener('dragstart',event=>event.preventDefault());
let youngBookWheel=0,youngBookWheelTime=0;
youngBook.addEventListener('wheel',event=>{
 if(Math.abs(event.deltaX)<=Math.abs(event.deltaY)||Math.abs(event.deltaX)<2)return;
 const next=youngPosition+(event.deltaX>0?1:-1);if(next<0||next>=youngSlides.length)return;
 event.preventDefault();if(youngBookTurning)return;
 const now=performance.now();youngBookWheel=now-youngBookWheelTime>200?event.deltaX:youngBookWheel+event.deltaX;youngBookWheelTime=now;
 if(Math.abs(youngBookWheel)>48){moveYoungGallery(youngBookWheel>0?1:-1);youngBookWheel=0;}
},{passive:false});
youngBook.addEventListener('click',event=>{
 if(performance.now()<youngBookSuppressClickUntil){event.preventDefault();event.stopPropagation();}
},{capture:true});
window.addEventListener('hashchange',()=>{if(document.querySelector('#page-young').hidden)cancelYoungBookTurn();else updateYoungGallery();});
let youngBookLayoutWidth=window.innerWidth,youngBookLayoutHeight=window.innerHeight,youngBookResizeFrame=0;
window.addEventListener('resize',()=>{
 const width=window.innerWidth,height=window.innerHeight,mobile=window.matchMedia('(max-width:699px)').matches;
 // Safari's moving toolbar changes height without changing this fixed-height mobile album.
 if(width===youngBookLayoutWidth&&(mobile||height===youngBookLayoutHeight))return;
 youngBookLayoutWidth=width;youngBookLayoutHeight=height;cancelAnimationFrame(youngBookResizeFrame);
 youngBookResizeFrame=requestAnimationFrame(()=>{cancelYoungBookTurn();fitYoungBookText();preloadYoungBook();});
},{passive:true});
reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches)cancelYoungBookTurn();});
renderYoungBook(0);

// The low-age opening appears on every visit; tapping the scene enters immediately.
const youngEntranceScene=document.querySelector('#page-young');
const youngEntranceHero=youngEntranceScene.querySelector('[data-young-entrance]');
const youngEntranceCopy=[...youngEntranceHero.querySelectorAll('[data-young-copy]')];
const youngEntranceTrigger=youngEntranceHero.querySelector('[data-young-enter]');
const youngEntranceNavigation=youngEntranceScene.querySelector('.young-index');
const youngEntranceSections=[...youngEntranceScene.querySelectorAll('.young-section')];
let youngIntroActive=false,youngEntranceAnimations=[],youngEntranceInert=[],youngOpeningRun=0;
function stopYoungEntranceAnimations(){youngOpeningRun++;youngEntranceAnimations.forEach(animation=>animation.cancel());youngEntranceAnimations=[];document.body.classList.remove('young-opening-transition');}
function sizeYoungOpening(){
 if(!youngIntroActive)return;
 const top=Math.max(0,youngEntranceHero.getBoundingClientRect().top);
 const bottom=window.matchMedia('(max-width:699px)').matches?document.querySelector('.main-nav').getBoundingClientRect().height:0;
 youngEntranceHero.style.setProperty('--young-intro-height',Math.max(1,window.innerHeight-top-bottom)+'px');
}
function releaseYoungSections(){
 youngEntranceInert.forEach(([section,wasInert])=>section.inert=wasInert);youngEntranceInert=[];
}
function settleYoungOpening(){
 if(!youngIntroActive)return;
 const triggerFocused=document.activeElement===youngEntranceTrigger;
 const animate=!reduceMotion.matches&&typeof youngEntranceHero.animate==='function';
 // Read the live positions before cancelling a partly played opening animation.
 const startHeight=animate?youngEntranceHero.getBoundingClientRect().height:0;
 const startCopy=animate?youngEntranceCopy.map(element=>({box:element.getBoundingClientRect(),opacity:getComputedStyle(element).opacity})):[];
 stopYoungEntranceAnimations();youngIntroActive=false;
 if(animate)document.body.classList.add('young-opening-transition');
 youngEntranceHero.dataset.youngPhase='settled';youngEntranceTrigger.hidden=true;
 document.body.classList.remove('young-intro');
 youngEntranceHero.scrollTop=0;window.scrollTo({top:0,behavior:'instant'});
 if(triggerFocused)youngEntranceHero.querySelector('h1').focus({preventScroll:true});
 if(!animate){releaseYoungSections();return;}
 const endHeight=youngEntranceHero.getBoundingClientRect().height;
 const endCopy=youngEntranceCopy.map(element=>element.getBoundingClientRect());
 const options={duration:920,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'};
 const contraction=youngEntranceHero.animate([{height:startHeight+'px'},{height:endHeight+'px'}],options);
 youngEntranceAnimations.push(contraction);
 youngEntranceCopy.forEach((element,index)=>{
  const before=startCopy[index],after=endCopy[index];
  const transform=`translate(${before.box.left-after.left}px,${before.box.top-after.top}px) scale(${before.box.width/Math.max(1,after.width)},${before.box.height/Math.max(1,after.height)})`;
  youngEntranceAnimations.push(element.animate([{transform,opacity:before.opacity},{transform:'none',opacity:1}],options));
 });
 [youngEntranceNavigation,youngEntranceSections.find(section=>!section.hidden)].filter(Boolean).forEach(element=>{
  youngEntranceAnimations.push(element.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:700,delay:160,easing:options.easing,fill:'both'}));
 });
 const run=youngOpeningRun;
 contraction.finished.then(()=>{if(run!==youngOpeningRun)return;stopYoungEntranceAnimations();releaseYoungSections();}).catch(()=>{});
}
function enterYoungOpening(){
 stopYoungEntranceAnimations();releaseYoungSections();youngIntroActive=false;
 youngEntranceHero.dataset.youngPhase='settled';youngEntranceTrigger.hidden=true;
 document.body.classList.remove('young-intro');
 if(youngEntranceScene.hidden)return;
 window.scrollTo({top:0,behavior:'instant'});youngEntranceHero.scrollTop=0;
 selectYoungPanel(0,{scroll:false});
 youngIntroActive=true;youngEntranceHero.dataset.youngPhase='intro';
 document.body.classList.add('young-intro');youngEntranceTrigger.hidden=false;sizeYoungOpening();
 youngEntranceInert=[youngEntranceNavigation,...youngEntranceSections].filter(Boolean).map(section=>[section,section.inert]);
 youngEntranceInert.forEach(([section])=>section.inert=true);
 if(!reduceMotion.matches)youngEntranceCopy.forEach((element,index)=>{
  if(!element.animate)return;
  youngEntranceAnimations.push(element.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:760,delay:200+index*240,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'}));
 });
 youngEntranceHero.querySelector('h1').focus({preventScroll:true});
}
youngEntranceHero.addEventListener('click',()=>{if(youngIntroActive)settleYoungOpening();});
window.addEventListener('hashchange',enterYoungOpening);
document.querySelector('[data-route="young"]').addEventListener('click',()=>{if(location.hash==='#young')enterYoungOpening();});
window.addEventListener('pageshow',event=>{if(!youngEntranceScene.hidden){if(event.persisted)enterYoungOpening();else sizeYoungOpening();}});
window.addEventListener('resize',sizeYoungOpening,{passive:true});
document.addEventListener('keydown',event=>{if(youngIntroActive&&event.key==='Escape'){event.preventDefault();settleYoungOpening();}});
reduceMotion.addEventListener('change',()=>{
 if(reduceMotion.matches){stopYoungEntranceAnimations();if(!youngIntroActive)releaseYoungSections();youngEntranceScene.classList.remove('young-motion-ready');youngEntranceScene.querySelectorAll('[data-young-reveal]').forEach(element=>element.classList.add('is-revealed'));}
});
if('IntersectionObserver' in window&&!reduceMotion.matches){
 youngEntranceScene.classList.add('young-motion-ready');
 const youngRightsObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('is-revealed');youngRightsObserver.unobserve(entry.target);}
 }),{threshold:.12});
 youngEntranceScene.querySelectorAll('[data-young-reveal]').forEach(element=>youngRightsObserver.observe(element));
}else{youngEntranceScene.querySelectorAll('[data-young-reveal]').forEach(element=>element.classList.add('is-revealed'));}
enterYoungOpening();
