import './screens.css'
const images=import.meta.glob('./media/*.{jpg,png}',{eager:true,import:'default'})
const sets=[
 ['#badd47','Design screens',['push1.jpg','Dashboard'],['push2.jpg','Workout setup'],['push4.jpg','Set summary'],['push7.jpg','Leaderboard']],
 ['#b6a1ed','Screens',['home.png','Today'],['receipt.png','Weekly receipt']],
 ['#7295ad','Dashboard',['screenshot.png','Device inventory']],
 ['#388079','Screens',['laura.jpg','Featured film'],['browse.jpg','Browse films']],
 ['#78b69c','Screens',['telegram.jpg','Chat home'],['schedule.jpg','New schedule']],
 ['#c89267','Screens',['Detector.jpg','Kignit detector'],['Scales.jpg','Scale reference']]
]
const url=file=>images['./media/'+file]
export function preview(i,title){
 const [color,label,...shots]=sets[i]
 const desktop=i===2||i===3
 return `<button class="preview ${desktop?'desktop':'phones'}" style="--bg:${color}" aria-haspopup="dialog" aria-label="View ${title} ${label.toLowerCase()}">
 <span class="frames">${shots.slice(0,desktop?1:i===0?3:2).map(([file,alt])=>`<img src="${url(file)}" alt="${alt}" decoding="async">`).join('')}</span>
 <strong>⤢ &nbsp; ${label}${shots.length>1?' · '+shots.length:''}</strong></button>`
}
export function setupViewer(){
 const viewer=document.createElement('dialog')
 viewer.className='viewer'
 viewer.setAttribute('aria-labelledby','screen-title')
 viewer.innerHTML=`<div><h3 id="screen-title"></h3><button aria-label="Close preview" autofocus>×</button></div>
 <a target="_blank" rel="noopener" title="Open full resolution"><img></a>
 <div><button aria-label="Previous screen">←</button><output aria-live="polite"></output><button aria-label="Next screen">→</button></div>`
 document.body.append(viewer)
 const [close,prev,next]=viewer.querySelectorAll('button')
 const img=viewer.querySelector('img')
 let shots,page
 function show(n){
  page=(n+shots.length)%shots.length
  const [file,name]=shots[page]
  viewer.querySelector('a').href=img.src=url(file)
  img.alt=name+' — open full resolution'
  viewer.querySelector('output').textContent=shots.length===1?name:page+1+' / '+shots.length+' · '+name
  prev.hidden=next.hidden=shots.length===1
 }
 document.querySelectorAll('.preview').forEach((btn,i)=>{
  btn.onclick=()=>{
   shots=sets[i].slice(2)
   viewer.querySelector('h3').textContent=btn.closest('article').querySelector('h3').textContent+(i===0?' · Design':'')
   show(0)
   viewer.showModal()
  }
 })
 prev.onclick=()=>show(page-1)
 next.onclick=()=>show(page+1)
 close.onclick=()=>viewer.close()
 viewer.onkeydown=e=>{
  e.stopPropagation()
  if(e.key==='ArrowLeft')prev.click()
  if(e.key==='ArrowRight')next.click()
 }
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
}
