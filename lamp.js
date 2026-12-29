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
let hovering=false,active=true,visible=true,aim=0,swing=0,frame,last=0,time=0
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
function draw(ms){
 frame=0
 if(!visible)return
 const dt=Math.min(ms-last,80)
 last=ms
 const moving=active&&!reduced.matches
 if(!moving)time=0
 else if(!hovering)time=(time+dt/1000)%6.4
 const t=time
 const exit=ease(t,1.8,2.55)
 const arrive=ease(t,4,4.78)
 const sweep=ease(t,5.65,6.4)
 const right=t>=3.2
 const power=active?(right?ease(t,4.12,4.64):1-ease(t,1.9,2.4)):0
 const rest=width<680?20:34
 const steer=moving?aim+4*Math.sin(t*Math.PI*2/6.4):0
 if(!hovering)swing+=(steer-swing)*(1-Math.exp(-dt/200))
 // Move the suspension point beyond either edge while the light is out.
 const offset=right?(width-2*origin+(1-arrive)*(origin+width*.36))*(1-sweep)
                   :-(origin+width*.36)*exit
 const angle=right?(rest+(1-arrive)*18)*(1-sweep)-rest*sweep+swing
                  :-rest+exit*(rest+12)+swing
 lamp.style.transform='translateX('+offset+'px) rotate('+angle+'deg)'
 lamp.style.setProperty('--power',power)
 hint.classList.toggle('right',right&&sweep<.5)
 hint.style.setProperty('--arrow',power*(1-4*sweep*(1-sweep)))

 const fade=1-ease(t,3.36,3.78)
 const reveal=ease(t,4.12,4.62)
 const slide=ease(t,5.75,6.18)
 const back=ease(t,5.86,6.33)
 const nameShift=right?(1-back)*width*.58:0
 const roleShift=-slide*width*.68
 nameplate.style.opacity=right?back:fade
 roleplate.style.opacity=reveal*(1-slide)
 nameplate.style.transform='translateX('+nameShift+'px)'
 roleplate.style.transform='translateX('+roleShift+'px)'
 const streak=4*Math.max(slide*(1-slide),back*(1-back))
 blur.setAttribute('stdDeviation',streak*Math.min(21,width*.024)+' 0')
 title.style.filter=streak?'url(#sweep)':'none'

 const a=-angle*Math.PI/180
 const x=origin+offset+rod*Math.sin(a),y=rod*Math.cos(a)
 letters.forEach((letter,i)=>{
  const [cx,cy,role]=centers[i]
  const distance=Math.abs((cx+(role?roleShift:nameShift)-x)*Math.cos(a)-(cy-y)*Math.sin(a))
  const lit=power*Math.exp(-((distance/(width*.18))**2))
  letter.style.setProperty('--lit',Math.round(lit*100)+'%')
 })
 if(moving&&!hovering)wake()
}
function wake(){if(!frame&&visible)frame=requestAnimationFrame(draw)}
hero.addEventListener('pointermove',e=>{
 if(!reduced.matches&&active)aim=(.5-e.clientX/window.innerWidth)*38
})
hero.addEventListener('pointerleave',()=>aim=0)
lamp.onpointermove=e=>{if(e.pointerType==='mouse'&&(time<1.8||time>4.78&&time<5.65))hovering=true}
lamp.onpointerleave=()=>{hovering=false;wake()}
hint.onclick=()=>lamp.click()
lamp.onclick=()=>{
 active=!active
 time=0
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
