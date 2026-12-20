import {portrait,paintIcon} from './art.js?v=2474b67b'
import {parts} from './jazz.js?v=75d6092c'
import {keys,periods,scores,keyText,noteName,pitches,pianoKeys,padKeys} from './scores.js?v=a203f0d1'

const $=id=>document.getElementById(id)
const pad=n=>String(n).padStart(2,'0')
const pressed=(el,value)=>el.setAttribute('aria-pressed',String(value))

// Keep the session state when the player goes outside. The forest and the piano
// share one transport, so opening the window never starts a second backing track.
export function createSession(band,setPeriod){
  let player=parts[0],follow=false,bassFollow=true,minus=false,opened=false
  let layout=''
  const following=()=>player.id==='bear'?bassFollow:follow
  const release=new Map()
  function mount(root){
    root.innerHTML=`
      <div class="music-selects">
        <label>コード進行<select id="tune"></select></label>
        <label>キー（実音）<select id="key"></select></label>
      </div>
      <div class="now">
        <button class="tile positive" id="backing">▶ 再生</button>
        <div class="changes"><b id="chord"></b><span id="beats" aria-hidden="true"></span></div>
        <div class="next"><small>次のコード</small><strong id="nextChord"></strong></div>
        <div class="form"><small id="section"></small><span id="bar"></span></div>
      </div>
      <div class="controls">
        <div id="periods" role="group" aria-label="アレンジ">
          <button id="mode-original" title="原曲に戻す（C・112 BPM）">原曲</button>
          <button id="mode-day"><canvas data-icon="day"></canvas>朝</button>
          <button id="mode-dusk"><canvas data-icon="dusk"></canvas>夕</button>
          <button id="mode-night"><canvas data-icon="night"></canvas>夜</button>
        </div>
        <div class="tempo" role="group" aria-label="テンポ">
          <button id="slower" aria-label="テンポを下げる">−</button>
          <label>♩<input id="tempo" type="number" inputmode="numeric" min="48" max="240" aria-label="テンポ BPM"></label>
          <button id="faster" aria-label="テンポを上げる">＋</button>
        </div>
      </div>
      <div id="members" role="group" aria-label="演奏する動物"></div>
      <div class="part-line">
        <strong id="who"></strong>
        <button id="voice" title="キツネの楽器を切り替える"></button>
        <label class="omit"><input id="minus" type="checkbox">このパートを伴奏から抜く</label>
      </div>
      <div id="keyboard" role="group" aria-label="演奏パッド"></div>
      <div class="perform"><button id="follow"></button><span id="musicHelp"></span></div>
      <details id="sheet"><summary id="sheetName">コード表</summary><div id="chart"></div><p id="tip"></p></details>`
    opened=true
    for(const [id,preset] of Object.entries(scores)){
      const opt=document.createElement('option')
      opt.value=id
      opt.textContent=preset.title
      $('tune').append(opt)
    }
    for(let i=0;i<12;i++){
      const opt=document.createElement('option')
      opt.value=i
      $('key').append(opt)
    }
    $('tune').onchange=()=>{
      const id=$('tune').value
      follow=id==='coltrane'||id==='rhythm'
      band.configure({id})
    }
    $('key').onchange=()=>band.configure({key:Number($('key').value)})
    $('tempo').onchange=()=>band.configure({tempo:Number($('tempo').value)||band.tempo})
    $('slower').onclick=()=>band.configure({tempo:band.tempo-4})
    $('faster').onclick=()=>band.configure({tempo:band.tempo+4})
    for(const id of Object.keys(periods)){
      $('mode-'+id).onclick=()=>{
        if(id==='original'){
          player=parts[0]
          follow=false
          bassFollow=true
          minus=false
          $('minus').checked=false
        }
        setPeriod(id)
      }
    }
    $('backing').onclick=()=>{
      if(band.playing)band.stop()
      else if(!band.start())noAudio()
    }
    for(const part of parts){
      const button=document.createElement('button')
      button.id='play-'+part.id
      button.innerHTML='<span class="musician"><canvas id="pet-'+part.id+'" width="42" height="35"></canvas><canvas id="gear-'+part.id+'"></canvas></span><span id="part-'+part.id+'"></span>'
      button.onclick=()=>{
        player=part
        band.take(minus?part.id:null)
        drawPlayer()
        renderKeys()
      }
      $('members').append(button)
    }
    $('voice').onclick=()=>{
      band.fox=band.fox==='tenor'?'piano':'tenor'
      drawPlayer()
      renderKeys()
    }
    $('minus').checked=minus
    $('minus').onchange=()=>{
      minus=$('minus').checked
      band.take(minus?player.id:null)
    }
    band.take(minus?player.id:null)
    $('follow').onclick=()=>{
      if(player.id==='bear')bassFollow=!bassFollow
      else follow=!follow
      renderKeys()
    }
    layout=''
    refresh()
  }
  function setLayout(letters){
    if(letters===layout)return
    layout=letters
    const keyboard=$('keyboard')
    keyboard.replaceChildren()
    keyboard.classList.toggle('chromatic',letters===pianoKeys)
    let column=0
    for(let i=0;i<letters.length;i++){
      const key=document.createElement('button')
      key.id='k'+i
      key.innerHTML='<span id="sound-'+i+'"></span><kbd>'+letters[i].toUpperCase()+'</kbd>'
      if(letters===pianoKeys){
        // Black keys straddle the seam of the adjacent white keys.
        const black='wetyuop'.includes(letters[i])
        key.classList.toggle('black',black)
        key.style.gridColumn=black?column+' / span 2':String(++column)
      }
      key.addEventListener('pointerdown',e=>{if(e.button===0)press(i)})
      // Keyboard and accessibility activations do not have a pointer click count.
      key.addEventListener('click',e=>{if(e.detail===0)press(i)})
      keyboard.append(key)
    }
  }
  function noAudio(){$('musicHelp').textContent='このブラウザでは音を出せません。'}
  function close(){
    opened=false
    band.take(null)
    release.forEach(timer=>clearTimeout(timer))
    release.clear()
  }
  function afterFlash(el,ms,reset){
    clearTimeout(release.get(el))
    release.set(el,setTimeout(()=>{
      release.delete(el)
      reset()
    },ms))
  }
  function press(i){
    if(!opened||i<0||i>=layout.length)return
    if(!band.playPart(player.id,i,following())){noAudio();return}
    const key=$('k'+i)
    key.classList.add('playing')
    afterFlash(key,170,()=>key.classList.remove('playing'))
    bounce(player.id,true)
  }
  function playKey(letter){
    const i=layout.indexOf(letter)
    if(!opened||i<0)return false
    press(i)
    return true
  }
  function bounce(id,manual=false){
    const button=$('play-'+id)
    const ctx=$('pet-'+id).getContext('2d')
    portrait(ctx,id,1,false,manual)
    button.classList.add('on-beat')
    afterFlash(button,manual?215:132,()=>{
      portrait(ctx,id)
      button.classList.remove('on-beat')
    })
  }
  function drawPlayer(){
    const isFox=player.id==='fox'
    $('voice').hidden=!isFox
    $('voice').textContent=band.fox==='tenor'?'ピアノに替える':'テナーに替える'
    for(const part of parts){
      const id=part.id,el=$('play-'+id)
      const voice=id==='fox'?band.fox:part.voice
      const label=voice==='piano'?'ピアノ':part.instrument
      $('part-'+id).textContent=label
      el.setAttribute('aria-label',part.name+'の'+label)
      pressed(el,part===player)
      paintIcon($('gear-'+id),voice==='tenor'?'sax':voice)
      portrait($('pet-'+id).getContext('2d'),id)
      if(part===player)$('who').textContent=part.name+'の'+(voice==='tenor'?'テナーサックス':label)
    }
  }
  function renderKeys(){
    const {score,current}=band
    const bass=player.id==='bear'
    const onChord=following()
    const ns=player.pads?null:pitches(score,current,onChord,bass)
    $('follow').hidden=!!player.pads
    $('follow').textContent=onChord?'コードに追従 ✓':'コードに追従'
    pressed($('follow'),onChord)
    setLayout(player.pads||onChord?padKeys:pianoKeys)
    $('keyboard').classList.toggle('pads',!!player.pads)
    $('keyboard').setAttribute('aria-label',player.pads?'演奏パッド':onChord?'コードの構成音':'半音鍵盤')
    for(let i=0;i<layout.length;i++){
      const sound=player.pads?.[i]??noteName(ns[i],score,current.part,i,onChord)
      const caption=$('sound-'+i)
      caption.textContent=sound
      caption.classList.toggle('long-note',layout===pianoKeys&&sound.length>2)
      const label=player.pads?sound:sound+String(Math.floor(ns[i]/12)-(player.id==='fox'&&band.fox==='tenor'?2:1))
      const shortcut=layout[i].toUpperCase()
      $('k'+i).setAttribute('aria-label',label+'（'+shortcut+'）')
      $('k'+i).setAttribute('aria-keyshortcuts',shortcut)
    }
    $('musicHelp').textContent=layout===pianoKeys?'白鍵は A の列、黒鍵は W E・T Y U・O P。':({
      fox:'今のコードの音でソロを弾いてみよう。',
      bear:'今のコードのルートから２オクターブ分の和音構成音。',
      rabbit:'表示中のコードを、弾き方を変えて鳴らそう。',
      bird:'低音と高音を交互に。４拍目にスラップを入れてみよう。',
      squirrel:'１・３拍目はキック、２・４拍目はスネアを叩いてみよう。',
      duck:'高い音を鳴らしたら、響きが消えるまで耳を澄ませて。'
    })[player.id]
  }
  function drawChart(){
    const {score}=band
    $('chart').replaceChildren()
    $('sheetName').textContent='コード表 ・ '+score.preset.title+' ・ '+score.bars.length+'小節 ・ '+periods[band.period].style
    $('tip').textContent=score.preset.tip
    score.bars.forEach((bar,i)=>{
      const cell=document.createElement('div')
      cell.className='measure'
      const number=document.createElement('small')
      number.textContent=pad(i+1)+(score.id==='rhythm'?' · '+bar[0].section:'')
      cell.append(number)
      for(const part of bar){
        const symbol=document.createElement('span')
        symbol.textContent=part.name
        symbol.id='chord-'+part.start
        symbol.title=part.len+'拍'
        cell.append(symbol)
      }
      $('chart').append(cell)
    })
  }
  let highlighted
  function beat(pulse,active=[]){
    if(!opened)return
    const {part,next,b}=pulse
    $('chord').textContent=part.name
    $('nextChord').textContent=next.name
    $('section').textContent=part.section
    $('bar').textContent=pad(part.bar+1)+' / '+pad(band.score.bars.length)
    $('beats').textContent=[0,1,2,3].map(i=>band.playing&&i===b?'●':'○').join(' ')
    active.forEach(id=>bounce(id))
    const cell=$('chord-'+part.start)
    if(highlighted!==cell){
      if(highlighted)highlighted.classList.remove('now-playing')
      highlighted=cell
      cell.classList.add('now-playing')
      if(!player.pads&&following())renderKeys()
    }
  }
  function refresh(){
    if(!opened)return
    const {score}=band
    $('tune').value=score.id
    keys.forEach((_,i)=>$('key').children[i].textContent=keyText(score.preset,i))
    $('key').value=String(score.key)
    for(const id of Object.keys(periods))pressed($('mode-'+id),id===band.period)
    $('tempo').value=band.tempo
    $('slower').disabled=band.tempo<=48
    $('faster').disabled=band.tempo>=240
    $('backing').textContent=band.playing?'■ 停止':'▶ 再生'
    pressed($('backing'),band.playing)
    drawPlayer()
    drawChart()
    beat(band.current)
    renderKeys()
  }
  return {mount,refresh,beat,playKey,close}
}
