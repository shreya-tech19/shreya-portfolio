const menuBtn=document.getElementById('menuBtn'),menu=document.getElementById('navMenu');
menuBtn.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));menuBtn.innerHTML=open?'<i data-lucide="x"></i>':'<i data-lucide="menu"></i>';if(window.lucide)lucide.createIcons()});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');menuBtn.innerHTML='<i data-lucide="menu"></i>';if(window.lucide)lucide.createIcons()}));
const progress=document.getElementById('progress');function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();
const toast=document.getElementById('toast');let toastTimer;function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2500)}
const PORTFOLIO_EMAIL='yadavshreya8796@gmail.com'; // Portfolio contact email.
document.getElementById('copyEmail').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(PORTFOLIO_EMAIL);showToast('Email address copied')}catch{showToast('Email: '+PORTFOLIO_EMAIL)}});
const form=document.getElementById('contactForm'),status=document.getElementById('formStatus');
const fields={name:document.getElementById('name'),email:document.getElementById('email'),subject:document.getElementById('subject'),message:document.getElementById('message')};
const emailRE=/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
form.addEventListener('submit',e=>{e.preventDefault();let ok=true;const values={};Object.entries(fields).forEach(([k,f])=>values[k]=f.value.trim());Object.keys(fields).forEach(k=>document.getElementById(k+'Error').textContent='');
if(values.name.length<2){document.getElementById('nameError').textContent='Enter at least 2 characters.';ok=false}
if(!emailRE.test(values.email)){document.getElementById('emailError').textContent='Enter a valid email address.';ok=false}
if(values.subject.length<3){document.getElementById('subjectError').textContent='Enter a subject.';ok=false}
if(values.message.length<10){document.getElementById('messageError').textContent='Message must be at least 10 characters.';ok=false}
if(!ok){status.textContent='Please correct the highlighted fields.';status.style.color='#ff9a9a';return}
if(PORTFOLIO_EMAIL==='yadavshreya8796@gmail.com'){status.textContent='Form validated! Replace the sample email in assets/js/script.js to enable email hand-off.';status.style.color='#d9c78a';return}
const body=`Name: ${values.name}%0D%0AEmail: ${values.email}%0D%0A%0D%0A${encodeURIComponent(values.message)}`;location.href=`mailto:${PORTFOLIO_EMAIL}?subject=${encodeURIComponent(values.subject)}&body=${body}`;status.textContent='Opening your email application with the message prepared.';status.style.color='#c8f169'});
document.querySelectorAll('[data-social]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showToast('Add your '+a.dataset.social+' profile URL in index.html')}));
if(window.lucide)lucide.createIcons();