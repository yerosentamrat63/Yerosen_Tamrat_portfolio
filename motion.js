import {animate, inView, scroll, stagger, hover, press} from 'motion'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const cinematic=matchMedia('(prefers-reduced-motion: no-preference) and (min-height:640px), (prefers-reduced-motion: no-preference) and (min-height:520px) and (min-width:761px)')
const $=selector=>document.querySelector(selector)
const all=selector=>[...document.querySelectorAll(selector)]
const clamp=n=>Math.max(0,Math.min(1,n))
const smooth=n=>clamp(n)**2*(3-2*clamp(n))
const ease=[.18,.82,.22,1]
let cards
const story=$('.story'), hero=$('.hero'), cover=$('.cover'), gallery=$('.gallery')
const controls=all('.controls>button')
const first=1.55
let current=-1
function go(i){
 if(i<0||i>=cards.length)return
 if(!cinematic.matches)return cards[i].scrollIntoView({block:'center'})
 const unit=story.offsetHeight/8
 scrollTo({top:scrollY+story.getBoundingClientRect().top+(first+i)*unit,behavior:'smooth'})
}
function focusProject(i){
 if(current===i)return
 current=i
 $('output').textContent='0'+(i+1)+' / 06'
 controls[0].disabled=i===0
 controls[1].disabled=i===cards.length-1
 all('#track button').forEach((el,n)=>el.setAttribute('aria-current',n===i))
 cards.forEach((el,n)=>{
  el.inert=n!==i
  el.classList.toggle('active',n===i)
 })
}
function render(){
 if(!cinematic.matches)return
 const t=Math.max(0,-story.getBoundingClientRect().top*8/story.offsetHeight)
 const enter=smooth((t-.035)/.64), leave=smooth((t-.83)/.61)
 const show=t>.035&&t<1.44
 hero.style.visibility=t<.7?'visible':'hidden'
 hero.inert=t>=.4
 hero.style.setProperty('--lamp-exit',1-enter)
 if(t<=.72){
  $('.intro').style.transform='scale('+(1-enter*.28)+')'
  $('.intro').style.opacity=1-enter
  all('.mask').forEach((line,i)=>line.style.transform='translateX('+((i?1:-1)*enter*42)+'%)')
 }
 cover.style.visibility=show?'visible':'hidden'
 if(show){
  cover.style.transform='translateY('+((1-enter)*57-leave*106)+'%) rotate('+(-9*(1-enter))+'deg) scale('+(.14+.9*enter)+')'
  cover.style.borderRadius=(1-enter)*14+'%'
  cover.firstElementChild.style.transform='scale('+(.65+.35*enter+leave*.35)+')'
 }
 $('header').style.transform='translateY('+(-105*smooth((t-.47)/.18)*(1-smooth((t-1.28)/.16)))+'%)'
 gallery.style.display=t>=.7?'grid':'none'
 gallery.inert=t<1.2
 if(t<.7)return
 const position=t-first
 focusProject(Math.min(5,Math.max(0,Math.round(position))))
 cards.forEach((el,i)=>{
  const delta=position-i
  const out=i===5?0:smooth((delta-.18)/.62)
  const coming=i===0?1-leave:smooth((-delta-.16)/.65)
  const direction=i%2?1:-1
  el.style.visibility=out===1||coming===1?'hidden':'visible'
  if(out===1||coming===1)return
  el.style.zIndex=6-i
  el.style.opacity=(1-smooth((out-.34)/.66))*(1-coming)
  el.style.transform='translate3d('+direction*out*108+'%, '+coming*13+'%, '+(-620*coming+105*out)+'px) rotateY('+(-direction*out*22)+'deg) rotate('+direction*out*12+'deg)'
  el.querySelector('.copy').style.opacity=1-smooth((Math.max(out,coming)-.14)/.32)
  el.querySelector('.copy').style.transform='translateY('+coming*55+'px)'
  el.querySelector('.preview').style.translate='0 '+(-coming*45)+'px'
 })
}
export function setupMotion(){
 cards=all('article')
 const marker=$('#work')
 function mode(){
  hero.style.removeProperty('--lamp-exit')
  gallery.style.display=''
  marker.id=cinematic.matches?'work':''
  gallery.id=cinematic.matches?'':'work'
  if(cinematic.matches){current=-1;render();return}
  for(const el of [hero,gallery,cover,$('header'),$('.intro'),...all('.mask,article,.copy')]){
   el.inert=false
   for(const key of ['visibility','opacity','transform','zIndex'])el.style[key]=''
  }
  cards.forEach(el=>{el.classList.remove('active');el.querySelector('.preview').style.translate=''})
 }
 cards.forEach((card,i)=>{
  const dot=document.createElement('button')
  dot.setAttribute('aria-label','Show '+card.querySelector('h3').textContent)
  dot.onclick=()=>go(i)
  $('#track').append(dot)
 })
 controls.forEach((el,i)=>el.onclick=()=>go(current+(i?1:-1)))
 window.addEventListener('keydown',e=>{
  if(!cinematic.matches||gallery.inert||story.getBoundingClientRect().bottom<innerHeight*.95)return
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault()
   go(current+(e.key==='ArrowLeft'?-1:1))
  }
 })
 mode()
 cinematic.addEventListener('change',mode)
 window.addEventListener('resize',render)
 scroll(value=>{
  $('#progress').style.transform='scaleX('+value+')'
  render()
 })
 all('.line').forEach(line=>{
   const text=line.firstChild.textContent
   line.firstChild.remove()
   for(const letter of [...text].reverse()){
    const glyph=document.createElement('i')
    glyph.textContent=letter
    line.prepend(glyph)
   }
  })
 if(!reduced.matches&&scrollY<40){
  animate('.nameplate .line i,.nameplate .line b',{y:['115%','0%'],rotate:[12,0],opacity:[0,1]},{delay:stagger(.035),duration:.65,ease})
  animate('.intro p,.links,.status',{y:[22,0],opacity:[0,1]},{delay:stagger(.065,{startDelay:.25}),duration:.6,ease})
 }
 inView('.block h2,.split>div:last-child,footer>p',el=>{
  if(reduced.matches)return
  const items=el.matches('.split>div:last-child')?[...el.children]:[el]
  animate(items,{opacity:[0,1],y:[42,0]},{duration:.65,delay:stagger(.08),ease})
 })
 hover('.links a,.talk,#theme,.refs a',el=>{
  if(reduced.matches)return
  animate(el,{y:-3,scale:1.04},{type:'spring'})
  return ()=>animate(el,{y:0,scale:1},{type:'spring'})
 })
 press('.preview',el=>{
  if(reduced.matches)return
  const pill=el.querySelector('strong')
  animate(pill,{scale:.91},{duration:.1})
  return ()=>animate(pill,{scale:1},{type:'spring'})
 })

}
