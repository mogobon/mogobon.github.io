import {drawLogo,paintIcon,portrait} from './art.js?v=43541c8a'
import {createWorld,friends} from './world.js?v=88c28243'
import {createBand,tones,letters,syllables} from './jazz.js?v=e242694b'
import {createStones} from './stones.js?v=d3f653cb'

const $ = id=>document.getElementById(id)
const panel=$('panel'), content=$('content'), count=$('count')
const storageKey='mogobon-forest-1'
let data={}
try{data=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
const seen=new Set(friends.filter(f=>data.seen?.includes?.(f.id)).map(f=>f.id))
let best=Number.isSafeInteger(data.best)&&data.best>=0?data.best:0
let lastSeen=seen.values().next().value, snack=false, newsTimer, showing, voice='tenor'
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
const band=createBand((enabled,playing)=>{
  const el=$('sound')
  paintIcon(el.firstElementChild,enabled?'sound':'mute')
  el.setAttribute('aria-pressed',String(enabled))
  label(el,enabled?'音を消す':'森のジャズを流す')
  if($('backing')){
    $('backing').textContent=playing?'伴奏を止める':'伴奏を鳴らす'
    $('backing').setAttribute('aria-pressed',String(playing))
    if(!playing){
      $('chord').textContent='休憩中'
      $('beats').replaceChildren()
    }
  }
},(chord,beat,bar)=>{
  if(beat===0)world.sing()
  if(!$('chord'))return
  $('chord').textContent=chord
  $('beats').textContent='○○○○'.split('').map((s,i)=>i===beat?'●':s).join(' ')
  $('bar').textContent=String(bar+1).padStart(2,'0')+' / 08'
})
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
  else if(first)band.chime(a.note,a.note+7,a.note+12)
  else band.chime(a.note,a.note+5)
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
$('time').onclick=()=>{
  const ids=['day','dusk','night'],names=['昼','夕方','夜']
  const n=(ids.indexOf($('forest').dataset.time)+1)%3
  $('forest').dataset.time=ids[n]
  drawLogo($('title'),ids[n]==='night')
  paintIcon($('time').firstElementChild,ids[n])
  label($('time'),names[n]+'から'+names[(n+1)%3]+'にする')
  world.refresh()
  band.chime([72,67,60][n])
}
$('sound').onclick=()=>{
  if(band.enabled)band.enable(false)
  else if(!band.start())notify('このブラウザでは音を出せません')
}
function openPanel(name,title,draw){
  selectSnack(false)
  showing=name
  band.solo=name==='sax'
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
  showing=null
  band.solo=false
  content.replaceChildren()
})
$('book').onclick=()=>openPanel('book','どうぶつずかん',showBook)
$('puzzle').onclick=()=>openPanel('puzzle','ミミの飛び石',stones)
$('jam').onclick=$('cabin').onclick=()=>openPanel('sax','森のジャズセッション',showJam)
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
    el.onclick=()=>{select(a);band.chime(a.note)}
    $('album').append(el)
  }
  select(friends.find(a=>a.id===lastSeen)||friends[0])
}

function showJam(root){
  root.innerHTML=`
    <div class="stage">
      <canvas id="player" width="42" height="35"></canvas>
      <div><b id="chord">${band.playing?'演奏中':'休憩中'}</b><span id="beats"></span></div>
      <div class="tempo">SWING<br>♩ = 112<br><span id="bar">01 / 08</span></div>
    </div>
    <div class="row"><button class="tile" id="backing" aria-pressed="${band.playing}">${band.playing?'伴奏を止める':'伴奏を鳴らす'}</button><button class="tile" id="voice"></button></div>
    <p>鍵盤を押すと音が出るよ。伴奏に合わせて、自由にソロを吹いてみよう。</p>
    <div id="keyboard"></div>
    <p id="musicHelp">最初は「ミ・ソ・ラ」と吹いて１拍休んでみてね。</p>`
  const player=$('player').getContext('2d')
  portrait(player,'fox')
  const choose=()=>{
    $('voice').textContent=voice==='tenor'?'テナーサックス ⇄':'ピアノ ⇄'
    $('voice').title='楽器を切り替える'
  }
  choose()
  $('voice').onclick=()=>{voice=voice==='tenor'?'piano':'tenor';choose()}
  $('backing').onclick=()=>{
    if(band.playing)band.stop()
    else if(!band.start())$('musicHelp').textContent='このブラウザでは音を出せません。'
  }
  tones.forEach((n,i)=>{
    const key=document.createElement('button')
    key.id='k'+i
    key.innerHTML='<span>'+syllables[i]+'</span><kbd>'+letters[i].toUpperCase()+'</kbd>'
    label(key,(i>=5?'高い':'')+syllables[i]+'（'+letters[i].toUpperCase()+'）')
    let release
    const play=()=>{
      if(!band.play(n,voice)){$('musicHelp').textContent='このブラウザでは音を出せません。';return}
      key.classList.add('playing')
      portrait(player,'fox',1,false,true)
      clearTimeout(release)
      release=setTimeout(()=>{
        key.classList.remove('playing')
        portrait(player,'fox')
      },200)
    }
    key.addEventListener('pointerdown',e=>{if(e.button===0)play()})
    key.addEventListener('click',e=>{if(!e.detail)play()})
    $('keyboard').append(key)
  })
}
function showHelp(root){
  root.innerHTML=`
    <ul class="how">
      <li><canvas data-icon="book"></canvas><p>動物をタップすると図鑑に登録。もう一度タップすると、おしゃべりしてくれるよ。</p></li>
      <li><canvas data-icon="apple"></canvas><p>「おやつ」を選んだら、動物か地面をタップ。おやつを取りにくるよ。</p></li>
      <li><canvas data-icon="sax"></canvas><p>スピーカーで森の曲をオン・オフ。赤い屋根の小屋のドアからもセッションに入れるよ。</p></li>
      <li><canvas data-icon="puzzle"></canvas><p>ウサギと一緒に池を渡ろう。３面をクリアすると、毎回違う並びで遊べるよ。</p></li>
      <li><canvas data-icon="night"></canvas><p>空のボタンで昼・夕方・夜を切り替え。夜の草むらには、何が光るかな？</p></li>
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
  if(!panel.open||showing!=='sax'||e.key.length!==1)return
  const i=letters.indexOf(e.key.toLowerCase())
  if(i>=0){e.preventDefault();$('k'+i).click()}
})
