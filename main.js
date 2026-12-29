import {setupMotion} from './motion.js'
import {preview,setupViewer} from './previews.js'
const projects = [
 ['PushOff','AI push-up tracking, competitive workouts and group leaderboards in Flutter.'],
 ['Hindsight','An Android app that turns screen time into a daily verdict and a weekly receipt.','hindsight'],
 ['NetMog','A local web dashboard for monitoring devices and bandwidth on Windows.'],
 ['Laura','A film streaming interface with Supabase authentication.','Laura---Free-Movie-Streaming-site','laura-drab'],
 ['Telegram Agent','A Python assistant that summarizes chats and channels using Telethon and Groq.','telegram-agent'],
 ['Kignit','An Ethiopian scale detector for recorded or uploaded melodies, with a kirar tuner and scale reference.','kignit-web','kignit']
]
document.querySelector('#list').innerHTML=projects.map(([title,desc,repo=title,live],i)=>
 `<article>${preview(i,title)}<div class='copy'><small>0${i+1} / 06 &nbsp; · &nbsp; ${['Flutter','Android','C#','JavaScript','Python','TypeScript'][i]}</small><h3>${title}</h3><p>${desc}</p><div class='refs'>
 ${live?`<a href="https://${live}.vercel.app">Live ↗</a>`:''}
 <a href="https://github.com/yerosentamrat63/${repo}">GitHub ↗</a></div></div></article>`).join('')
const root=document.documentElement
const theme=document.querySelector('#theme')
function setTheme(dark){
 root.dataset.theme=dark?'dark':'light'
 theme.setAttribute('aria-pressed',dark)
 theme.querySelector('em').textContent=dark?'Light mode':'Dark mode'
 theme.title=dark?'Use light theme':'Use dark theme'
}
setTheme(root.dataset.theme==='dark')
theme.onclick=()=>{
 setTheme(root.dataset.theme!=='dark')
 try{localStorage.theme=root.dataset.theme}catch{}
}
document.querySelectorAll('.preview').forEach(btn=>{
 btn.onpointermove=e=>{
  if(e.pointerType!=='mouse')return
  const r=btn.getBoundingClientRect()
  btn.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*12+'deg')
  btn.style.setProperty('--y',(.5-(e.clientY-r.top)/r.height)*12+'deg')
 }
})

setupViewer()
setupMotion()
import('./lamp.js')
