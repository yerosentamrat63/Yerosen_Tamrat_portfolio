const hero=document.querySelector('.hero')
const lamp=document.querySelector('.lamp')
const hint=document.querySelector('.lamp-hint')
hint.onclick=()=>lamp.click()
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const letters=[...hero.querySelectorAll('.line i,.line b')]
let hovering=false, active=true, visible=true, aim=0, swing=0, frame, last=0
let width,height,origin,rod,centers=[]
function measure(){
 width=hero.clientWidth
 height=hero.clientHeight
 rod=lamp.offsetHeight
 origin=lamp.offsetLeft+lamp.offsetWidth/2
 const bounds=hero.getBoundingClientRect()
 centers=letters.map(el=>{
  const r=el.getBoundingClientRect()
  return [r.left+r.width/2-bounds.left,r.top+r.height/2-bounds.top]
 })
 wake()
}
function draw(ms){
 frame=0
 if(!visible)return
 const dt=Math.min(ms-last,80)
 last=ms
 const target=reduced.matches?0:hovering?swing:aim+Math.sin(ms*.00155)*6+Math.sin(ms*.0007)*3
 swing+= (target-swing)*(reduced.matches?1:1-Math.exp(-dt/235))
 const angle=-(width<720?20:34)+swing
 const a=-angle*Math.PI/180
 lamp.style.transform='rotate('+angle+'deg)'
 const x=origin+rod*Math.sin(a), y=rod*Math.cos(a)
 for(let i=0;i<letters.length;i++){
  const [cx,cy]=centers[i]
  const distance=Math.abs((cx-x)*Math.cos(a)-(cy-y)*Math.sin(a))
  const power=active?Math.exp(-((distance/(width*.19))**2)):0
  letters[i].style.setProperty('--lit',Math.round(power*100)+'%')
 }
 if(!reduced.matches&&active&&!hovering)wake()
}
function wake(){if(!frame&&visible)frame=requestAnimationFrame(draw)}
hero.addEventListener('pointermove',e=>{
 if(!reduced.matches&&active)aim=(.5-e.clientX/window.innerWidth)*42
})
hero.addEventListener('pointerleave',()=>aim=0)
lamp.onpointerenter=()=>hovering=true
lamp.onpointerleave=()=>{hovering=false;wake()}
lamp.onclick=()=>{
 active=!active

 hint.querySelector('em').textContent=active?'Turn light off':'Turn light on'
 lamp.setAttribute('aria-pressed',active)
 lamp.title=active?'Turn spotlight off':'Turn spotlight on'
 hero.classList.toggle('unlit',!active)
 wake()
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(hero)
new ResizeObserver(measure).observe(hero)
reduced.addEventListener('change',measure)
document.fonts.ready.then(measure)
setTimeout(measure,1300)
measure()
