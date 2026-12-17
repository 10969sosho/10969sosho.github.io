const $=id=>document.getElementById(id)
const menu=$('menu'),links=$('links')
function toggle(open){
 links.classList.toggle('visible',open)
 menu.setAttribute('aria-expanded',String(open))
 menu.textContent=open?'Close':'Menu'
}
menu.onclick=()=>toggle(!links.classList.contains('visible'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('visible')){toggle(false);menu.focus()}})
const thread=$('thread'),trigger=$('handoff'),original=thread.innerHTML
const steps=[
 ['AI active',original,'Ask for a person →'],
 ['AI paused','<div class="ask">Can I talk to someone?</div><div class="reply">Maya has joined the chat. Automated replies are now paused.</div>','Ask about pickup →'],
 ['Staff active','<div class="ask">Can I pick them up today?</div><div class="reply">Maya · Yes, I can set a pair aside until 6 pm. What name should I use?</div>','Replay demo ↻']
]
let step=0
function display(n){
 step=n
 const [status,html,label]=steps[n]
 $('status').textContent=status
 thread.innerHTML=html
 trigger.textContent=label
 $('reset').hidden=n===2
}
trigger.onclick=()=>display((step+1)%steps.length)
$('reset').onclick=()=>display(0)
function openCase(){if(location.hash==='#reviews')$('reviews').open=true}
window.addEventListener('hashchange',openCase)
openCase()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){
 target.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'})
 observer.unobserve(target)
 }
 }))
 document.querySelectorAll('section').forEach(s=>observer.observe(s))
}
