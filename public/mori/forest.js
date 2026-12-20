import {drawLogo,paintIcon,portrait} from './art.js?v=2474b67b'
import {createWorld,friends} from './world.js?v=6fe69263'
import {createBand} from './jazz.js?v=75d6092c'
import {periods,tones} from './scores.js?v=a203f0d1'
import {createSession} from './session.js?v=2fd2d90d'
import {createStones} from './stones.js?v=32ae3140'

const $ = id=>document.getElementById(id)
const panel=$('panel'), content=$('content'), count=$('count')
const storageKey='mogobon-forest-1'
let data={}
try{data=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
const seen=new Set(friends.filter(f=>data.seen?.includes?.(f.id)).map(f=>f.id))
let best=Number.isSafeInteger(data.best)&&data.best>=0?data.best:0
let lastSeen=seen.values().next().value, snack=false, newsTimer, showing
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const save=()=>{
  try{localStorage.setItem(storageKey,JSON.stringify({seen:[...seen],best}))}catch{}
}
function notify(message,ms=2300){
  clearTimeout(newsTimer)
  $('news').textContent=message
  if(ms)newsTimer=setTimeout(()=>{$('news').textContent=''},ms)
}
function refreshCount(){
  count.textContent=seen.size+'/'+friends.length
  count.classList.toggle('complete',seen.size===friends.length)
  $('book').setAttribute('aria-label','どうぶつずかん '+friends.length+'匹のうち'+seen.size+'匹')
}
function label(el,text){
  el.setAttribute('aria-label',text)
  el.title=text
}
function decorate(el){
  el.querySelectorAll('[data-icon]').forEach(c=>paintIcon(c,c.dataset.icon))
}
drawLogo($('title'))
decorate(document)
refreshCount()

const world=createWorld({
  onMeet:meet,
  onGround(x,y){
    if(!snack){band.chime(tones[Math.floor(x/window.innerWidth*tones.length)]||60);return false}
    give(null,x,y)
    return true
  },
  onPond(){band.chime(72,79)},
  known:seen.size>0,
  paused:reduce.matches
})
function timeOfDay(){
  const h=new Date().getHours()
  return h>=5&&h<16?'day':h>=16&&h<19?'dusk':'night'
}
let automatic=true
const band=createBand(()=>{
  const el=$('sound')
  paintIcon(el.firstElementChild,band.enabled?'sound':'mute')
  el.setAttribute('aria-pressed',String(band.enabled))
  label(el,band.enabled?'音を消す':'森のジャズを流す')
  session.refresh()
},(pulse,playing)=>{
  if(!panel.open)world.sing(playing,pulse.b)
  session.beat(pulse,playing)
},timeOfDay())
const session=createSession(band,setPeriod)
const stones=createStones({cleared:best,band,record:n=>{best=Math.max(best,n);save()}})
function meet(a,fed=false){
  if(snack&&!fed){give(a);return}
  const first=!seen.has(a.id)
  const complete=first && seen.size===friends.length-1
  lastSeen=a.id
  if(first){
    seen.add(a.id)
    refreshCount()
    save()
    notify(complete?'６匹そろった！ ずかんに全員集合！':a.name+'を ずかんに登録したよ！')
  }
  const words=fed?'おいしい！':first?a.name+'だよ！':a.line[Math.floor(Math.random()*a.line.length)]
  world.welcome(a,words,complete)
  if(complete)band.chime(60,64,67,69,72,76,79,84)
  else if(band.enabled)band.playPart(a.id,first?0:Math.floor(Math.random()*8),true)
}
function selectSnack(on){
  snack=on
  $('feed').setAttribute('aria-pressed',String(on))
  $('forest').classList.toggle('feeding',on)
  notify(on?'動物か、地面をタップしてね':'',0)
}
function give(a,x,y){
  selectSnack(false)
  world.toss(a,x,y)
  band.chime(67,64)
}
$('feed').onclick=()=>selectSnack(!snack)
const scenes=['day','dusk','night']
function scene(){
  const id=periods[band.period].scene
  $('forest').dataset.time=id
  drawLogo($('title'),id==='night')
  paintIcon($('time').firstElementChild,id)
  const i=scenes.indexOf(id),names=['朝','夕方','夜']
  label($('time'),names[i]+'から'+names[(i+1)%3]+'にする')
  world.refresh()
}
function setPeriod(id,manual=true){
  if(manual)automatic=false
  band.configure({period:id})
  scene()
}
scene()
$('time').onclick=()=>{
  const next=(scenes.indexOf($('forest').dataset.time)+1)%3
  setPeriod(scenes[next])
  if(!band.playing)band.chime([72,67,60][next])
}
function syncClock(){
  if(automatic&&band.period!==timeOfDay())setPeriod(timeOfDay(),false)
}
setInterval(syncClock,60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncClock()})
$('sound').onclick=()=>{
  if(band.enabled)band.enable(false)
  else if(!band.start())notify('このブラウザでは音を出せません')
}
function openPanel(name,title,draw){
  selectSnack(false)
  showing=name
  panel.classList.toggle('jam',name==='sax')
  $('heading').textContent=title
  paintIcon($('panelIcon'),name)
  content.replaceChildren()
  draw(content)
  decorate(content)
  panel.showModal()
  panel.scrollTop=0
  if(name!=='sax')band.chime(67,72)
}
$('close').onclick=()=>panel.close()
panel.addEventListener('click',e=>{
  if(e.target!==panel)return
  const rect=panel.getBoundingClientRect()
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)panel.close()
})
panel.addEventListener('close',()=>{
  if(showing==='sax')session.close()
  showing=null
  panel.classList.remove('jam')
  content.replaceChildren()
})
$('book').onclick=()=>openPanel('book','どうぶつずかん',showBook)
$('puzzle').onclick=()=>openPanel('puzzle','ミミの飛び石',stones)
$('jam').onclick=$('cabin').onclick=()=>openPanel('sax','森のジャズセッション',session.mount)
$('help').onclick=()=>openPanel('help','森の歩き方',showHelp)

function showBook(root){
  root.innerHTML=`
    <p class="lead">${seen.size===friends.length?'全員集合！ 森のバンドがそろったよ。':'動物をタップして、６匹に会いに行こう。'} <b>${seen.size} / ${friends.length}</b></p>
    <div id="album"></div>
    <div class="inset" aria-live="polite" id="bio"></div>`
  function select(a){
    friends.forEach(f=>$('entry-'+f.id).setAttribute('aria-pressed',String(f===a)))
    const bio=$('bio')
    bio.replaceChildren()
    const title=document.createElement('strong')
    title.textContent=seen.has(a.id)?a.title:'見つけるヒント'
    const line=document.createElement('p')
    line.textContent=seen.has(a.id)?a.info:a.hint
    bio.append(title,line)
  }
  for(const a of friends){
    const el=document.createElement('button')
    el.id='entry-'+a.id
    const pic=document.createElement('canvas')
    pic.width=42
    pic.height=35
    portrait(pic.getContext('2d'),a.id)
    if(!seen.has(a.id))pic.className='shadow'
    el.append(pic,seen.has(a.id)?a.name:'？？？')
    el.onclick=()=>{select(a);if(band.enabled&&seen.has(a.id))band.playPart(a.id,0,true)}
    $('album').append(el)
  }
  select(friends.find(a=>a.id===lastSeen)||friends[0])
}

function showHelp(root){
  root.innerHTML=`
    <ul class="how">
      <li><canvas data-icon="book"></canvas><p>動物をタップすると図鑑に登録。もう一度タップすると、おしゃべりしてくれるよ。</p></li>
      <li><canvas data-icon="apple"></canvas><p>「おやつ」を選んだら、動物か地面をタップ。おやつを取りにくるよ。</p></li>
      <li><canvas data-icon="sax"></canvas><p>小屋のドアからジャズセッションへ。６匹のどれかを選んで、鍵盤やパッドをタップ。「原曲」で最初の曲と編成に戻るよ。</p></li>
      <li><canvas data-icon="puzzle"></canvas><p>ウサギと一緒に池を渡ろう。３面をクリアすると、毎回違う並びで遊べるよ。</p></li>
      <li><canvas data-icon="night"></canvas><p>森の音楽と景色は端末の時刻で変わるよ。朝５時からスウィング、夕方４時からボサノヴァ、夜７時からバラード。手動で選ぶと、ページを開き直すまでその時間になるよ。</p></li>
    </ul>
    <div class="row"><button class="tile" id="motion"></button></div>
    <p class="note">図鑑とパズルの記録はこのブラウザに保存されます。</p>`
  const text=()=>$('motion').textContent=world.motion?'森の動きを止める':'森の動きを再開する'
  $('motion').onclick=()=>{world.setMotion(!world.motion);text()}
  text()
}
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return
  if(e.key==='Escape'&&snack)selectSnack(false)
  if(!panel.open||showing!=='sax'||e.isComposing)return
  // A closed tune/key selector can still have focus. Letters should play
  // notes there, while arrows and an open menu keep their native behaviour.
  if(e.target.closest('input:not([type=checkbox]),textarea,[contenteditable]'))return
  if(e.target.tagName==='SELECT'&&CSS.supports('selector(select:open)')&&e.target.matches(':open'))return
  const letter=/^Key[A-Z]$/.test(e.code)?e.code.slice(3).toLowerCase()
    :e.code==='Semicolon'?';':e.key.toLowerCase()
  if(letter.length===1&&session.playKey(letter))e.preventDefault()
})
