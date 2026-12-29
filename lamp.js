const hero=document.querySelector('.hero')
const lamp=hero.querySelector('.lamp')
const hint=hero.querySelector('.lamp-hint')
const nameplate=hero.querySelector('.nameplate')
const roleplate=hero.querySelector('.roleplate')
const title=hero.querySelector('h1')
const blur=hero.querySelector('feGaussianBlur')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const letters=[...hero.querySelectorAll('.line i,.line b')]
let width,origin,rod,centers=[]
let hovering=false,active=true,visible=true,aim=0,swing=0,frame,last=0,start=null
const ease=(t,start,end)=>{
 const n=Math.max(0,Math.min(1,(t-start)/(end-start)))
 return n*n*(3-2*n)
}
function measure(){
 width=hero.clientWidth
 rod=lamp.offsetHeight
 origin=lamp.offsetLeft+lamp.offsetWidth/2
 // Layout offsets ignore the title's entrance transforms and scroll position.
 centers=letters.map(el=>{
  let x=el.offsetWidth/2,y=el.offsetHeight/2
  for(let node=el;node&&node!==hero;node=node.offsetParent){
   x+=node.offsetLeft
   y+=node.offsetTop
  }
  return [x,y,el.closest('.roleplate')!==null]
 })
 wake()
}
const root=document.documentElement
function settle(){
 if(!root.classList.contains('opening'))return
 root.classList.remove('opening')
 root.classList.add('arrived')
 setTimeout(()=>root.classList.remove('arrived'),900)
 wake()
}
window.addEventListener('scroll',()=>{if(scrollY>2)settle()},{passive:true})
window.addEventListener('keydown',settle,{once:true})
function draw(ms){
 frame=0
 if(!visible)return
 const dt=Math.min(ms-last,80)
 last=ms
 start??=ms
 const elapsed=(ms-start)/1000
 if(elapsed>=2.48||reduced.matches||scrollY>2)settle()
 const intro=root.classList.contains('opening')
 const t=intro?elapsed:2.48
 const travel=ease(t,.76,1.41)
 const switchText=ease(t,.88,1.22)
 // Brief local dips in the bulb, without a full-screen flash.
 const flicker=.78*(ease(t,2.02,2.11)-ease(t,2.11,2.21))
              +.93*(ease(t,2.22,2.32)-ease(t,2.32,2.48))
 const finish=ease(t,2.24,2.46)
 const power=active?1-flicker:0
 const rest=width<680?20:34
 const moving=active&&!reduced.matches
 const steer=moving&&!intro?aim:0
 if(!hovering)swing+=(steer-swing)*(1-Math.exp(-dt/200))
 const offset=(width-2*origin)*(1-travel)
 const angle=rest*(1-2*travel)+swing-5*Math.sin(Math.PI*ease(t,1.41,2.3))
 lamp.style.transform='translateX('+offset+'px) rotate('+angle+'deg)'
 lamp.style.setProperty('--power',power)

 const nameShift=(1-finish)*switchText*width*.23
 const roleShift=-(1-switchText)*width*.23
 nameplate.style.opacity=1-switchText+finish
 roleplate.style.opacity=switchText*(1-finish)
 nameplate.style.transform='translateX('+nameShift+'px)'
 roleplate.style.transform='translateX('+roleShift+'px)'
 const streak=4*switchText*(1-switchText)
 blur.setAttribute('stdDeviation',streak*Math.min(16,width*.022)+' 0')
 title.style.filter=streak?'url(#sweep)':'none'

 const a=-angle*Math.PI/180
 const x=origin+offset+rod*Math.sin(a),y=rod*Math.cos(a)
 letters.forEach((letter,i)=>{
  const [cx,cy,role]=centers[i]
  const distance=Math.abs((cx+(role?roleShift:nameShift)-x)*Math.cos(a)-(cy-y)*Math.sin(a))
  const lit=power*Math.exp(-((distance/(width*.18))**2))
  letter.style.setProperty('--lit',Math.round(lit*100)+'%')
 })
 if(intro||(moving&&!hovering&&Math.abs(steer-swing)>.01))wake()
}
function wake(){if(!frame&&visible)frame=requestAnimationFrame(draw)}
hero.addEventListener('pointermove',e=>{
 if(!reduced.matches&&active&&!root.classList.contains('opening')){aim=(.5-e.clientX/window.innerWidth)*34;wake()}
})
hero.addEventListener('pointerleave',()=>{aim=0;wake()})
lamp.onpointermove=e=>{if(e.pointerType==='mouse')hovering=true}
lamp.onpointerleave=()=>{hovering=false;wake()}
hint.onclick=()=>lamp.click()
lamp.onclick=()=>{
 active=!active
 settle()
 swing=0
 hovering=false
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
measure()
