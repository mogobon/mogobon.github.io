import {buildScore,periods,scores,pitches} from './scores.js?v=a203f0d1'

export const parts = [
  {id:'fox',name:'キツネ',instrument:'テナー',voice:'tenor'},
  {id:'bear',name:'クマ',instrument:'ベース',voice:'bass'},
  {id:'squirrel',name:'リス',instrument:'ドラム',voice:'drums',
    pads:['キック','スネア','ハット','オープン','ライド','クラッシュ','ロータム','ハイタム']},
  {id:'bird',name:'青い鳥',instrument:'コンガ',voice:'conga',
    pads:['低音','高音','スラップ','ミュート','ヒール','トウ','リム','連打']},
  {id:'rabbit',name:'ウサギ',instrument:'ギター',voice:'guitar',
    pads:['↓ 弾く','↑ 弾く','刻む','分散','低め','高め','裏打ち','余韻']},
  {id:'duck',name:'アヒル',instrument:'ビブラフォン',voice:'vibes'}
]
const freq=midi=>440*2**((midi-69)/12)
const ids=parts.map(p=>p.id)
export function createBand(changed,visual,initial='original') {
  let ctx,master,hiss,reed,timer,next,tick,delay,channels,group
  let enabled=false,playing=false,minus=null,fox='tenor'
  let period=initial,tempo=periods[initial].bpm,score=buildScore('theme',0)
  let current=score.beats[0]
  const pendingBeats=[]
  function init(){
    if(!ctx){
      const Audio=window.AudioContext||window.webkitAudioContext
      if(!Audio)return false
      ctx=new Audio()
      master=ctx.createGain()
      master.gain.value=.43
      const limiter=ctx.createDynamicsCompressor()
      master.connect(limiter).connect(ctx.destination)
      delay=ctx.createDelay()
      delay.delayTime.value=.112
      const wet=ctx.createGain()
      wet.gain.value=.113
      delay.connect(wet).connect(master)
      hiss=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.22),ctx.sampleRate)
      const v=hiss.getChannelData(0)
      for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1
      const harmonics=[0,1,.55,.31,.27,.12,.045,.022,.009]
      reed=ctx.createPeriodicWave(new Float32Array(harmonics.length),Float32Array.from(harmonics))
    }
    if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
    return true
  }
  function note(n,at,length,vol,voice='piano',bus=master){
    const o=ctx.createOscillator(),g=ctx.createGain()
    const sax=voice==='tenor',bass=voice==='bass'
    const pitch=freq(n)
    if(sax){
      o.setPeriodicWave(reed)
      o.frequency.setValueAtTime(pitch*.973,at)
      o.frequency.exponentialRampToValueAtTime(pitch,at+.045)
      const vib=ctx.createOscillator(),wiggle=ctx.createGain()
      vib.frequency.value=5.3
      wiggle.gain.setValueAtTime(0,at)
      wiggle.gain.linearRampToValueAtTime(pitch*.006,at+.24)
      vib.connect(wiggle).connect(o.frequency)
      vib.start(at)
      vib.stop(at+length+.25)
    }else{
      o.type=bass?'triangle':'sine'
      o.frequency.value=pitch
    }
    const level=g.gain,attack=sax?.037:.009
    level.setValueAtTime(.0001,at)
    level.exponentialRampToValueAtTime(vol,at+attack)
    level.exponentialRampToValueAtTime(vol*(sax?.55:bass?.31:.14),at+length)
    level.exponentialRampToValueAtTime(.0001,at+length+(bass?.067:.19))
    o.connect(g).connect(bus)
    if(bus===master)g.connect(delay)
    o.start(at)
    o.stop(at+length+.23)
    if(voice==='piano'){
      const bell=ctx.createOscillator(),over=ctx.createGain()
      bell.frequency.value=pitch*2.006
      over.gain.setValueAtTime(vol*.24,at)
      over.gain.exponentialRampToValueAtTime(.0001,at+.29)
      bell.connect(over).connect(bus);bell.start(at);bell.stop(at+.3)
    }
  }

  // One short-lived voice per partial. A small pitch fall models a struck skin.
  function partial(hz,at,length,volume,bus,{bend=1,attack=.004,shape='sine'}={}){
    const osc=ctx.createOscillator(),amp=ctx.createGain()
    osc.type=shape
    osc.frequency.setValueAtTime(hz*bend,at)
    if(bend!==1)osc.frequency.exponentialRampToValueAtTime(hz,at+Math.min(.064,length*.42))
    amp.gain.setValueAtTime(.0001,at)
    amp.gain.exponentialRampToValueAtTime(volume,at+attack)
    amp.gain.exponentialRampToValueAtTime(.0001,at+length)
    osc.connect(amp).connect(bus)
    osc.start(at)
    osc.stop(at+length+.012)
  }
  function noise(at,volume,cut,bus,duration=.19,filter='highpass'){
    const source=ctx.createBufferSource(),g=ctx.createGain(),hi=ctx.createBiquadFilter()
    hi.type=filter
    hi.frequency.value=cut
    source.buffer=hiss
    if(duration>.21)source.loop=true
    g.gain.setValueAtTime(volume,at)
    g.gain.exponentialRampToValueAtTime(.0001,at+duration)
    source.connect(hi).connect(g).connect(bus)
    source.start(at)
    if(duration>.21)source.stop(at+duration)
  }
  function drum(i,at,v,bus){
    if(i===0){
      partial(57,at,.41,.49*v,bus,{bend:2.65})
      noise(at,.06*v,1200,bus,.038,'bandpass')
    }else if(i===1){
      partial(185,at,.16,.17*v,bus,{bend:1.24})
      noise(at,.27*v,1200,bus,.24)
    }else if(i<6){
      const len=[.093,.4,.55,1.16][i-2]
      noise(at,[.135,.125,.064,.165][i-2]*v,[6800,6200,4900,3500][i-2],bus,len)
      if(i>3)[1932,3071,4829,6200].forEach((hz,j)=>partial(hz,at,len,.015*v/(1+.36*j),bus))
    }else{
      partial(i===6?110:163,at,.56,.34*v,bus,{bend:1.37})
      noise(at,.08*v,2000,bus,.07)
    }
  }
  function conga(i,at,v,bus){
    if(i===7){[0,1,0,1].forEach((k,j)=>conga(k,at+j*.064,v*(.68+j*.08),bus));return}
    const pitch=[178,236,291,216,144,189,495][i]
    const len=[.42,.37,.18,.104,.135,.108,.105][i]
    const slap=i===2||i===6
    partial(pitch,at,len,.28*v,bus,{bend:1.13})
    partial(pitch*1.59,at,len*.84,.125*v,bus,{bend:1.06})
    partial(pitch*2.14,at,len*.51,.047*v,bus)
    noise(at,(slap?.27:.063)*v,slap?3600:1300,bus,slap?.095:.047,'bandpass')
  }
  function string(n,at,len,v,bus){
    const f=freq(n)
    partial(f,at,len,v,bus,{bend:1.008})
    partial(f*2.002,at,len*.68,v*.39,bus)
    partial(f*3.004,at,len*.31,v*.21,bus)
    partial(f*4.01,at,len*.23,v*.085,bus)
    noise(at,v*.22,2650,bus,.035,'bandpass')
  }
  function guitar(notes,i,at,v,bus){
    let chord=[...notes]
    if(i===1||i===6)chord.reverse()
    if(i===4)chord=[chord.at(-1)-12,...chord.slice(0,3)]
    if(i===5)chord=[...chord.slice(1),chord[0]+12]
    const len=[1.1,.68,.14,1.13,1,.95,.23,1.85][i]
    const spread=i===3?.106:i===7?.03:.012
    chord.forEach((n,j)=>string(n,at+j*spread,len,v*(j===3?1:.85),bus))
    if(i===6)chord.forEach((n,j)=>string(n,at+60/tempo*.5+j*.008,.2,v*.73,bus))
  }
  function vibes(n,at,v,bus){
    const f=freq(n)
    partial(f,at,2.12,v*.84,bus)
    partial(f*1.005,at,1.7,v*.29,bus)
    partial(f*4,at,.33,v*.17,bus)
    partial(f*9.04,at,.105,v*.033,bus)
  }
  function lead(n,at,len,v,bus){
    note(fox==='tenor'?n-12:n,at,len,v,fox,bus)
  }
  function playPart(id,index,follow=id==='bear'){
    const part=parts.find(p=>p.id===id)
    if(!part||!Number.isInteger(index))return false
    const notes=part.pads??pitches(score,current,follow,id==='bear')
    if(index<0||index>=notes.length||!enable())return false
    const at=ctx.currentTime, n=notes[index]
    switch(id){
      case 'fox': lead(n,at,.54,.23,master);break
      case 'bear': note(n,at,.64,.36,'bass');break
      case 'squirrel': drum(index,at,1,master);break
      case 'bird': conga(index,at,1,master);break
      case 'rabbit': guitar(current.part.chordNotes,index,at,.165,master);break
      case 'duck': vibes(n,at,.24,master);break
    }
    return true
  }
  // The first version's 112 BPM swing: same bass, brushes, keyboard, line and timing.
  function original(pulse,at,beat){
    const {part,b,walk,melody}=pulse
    note(walk,at,beat*.82,.22,'bass',channels.bear)
    noise(at,b%2?.048:.028,b%2?4170:6450,channels.squirrel)
    if(b%2)noise(at+beat*.66,.021,6900,channels.squirrel)
    const comp=b===0||b===2||b===3&&part.bar%2===1
    if(comp)part.chordNotes.forEach((k,j)=>note(k,at+(b===2?beat*.66:0)+j*.01,b===0?.75:.32,b===0?.059:.041,'piano',channels.rabbit))
    melody.forEach((n,j)=>{if(n!=null)lead(n,at+beat*.66*j,j===0?beat*.57:beat*.27,.104,channels.fox)})
    return ['bear','squirrel',...(comp?['rabbit']:[]),...(melody.some(n=>n!=null)?['fox']:[])]
  }

  function arrange(pulse,at,beat){
    if(period==='original')return original(pulse,at,beat)
    const {part,b,offset,walk,melody}=pulse
    const {bar,bass,chordNotes,root,degrees,len}=part
    const offbeat=at+periods[period].swing*beat
    const active=new Set()
    function bus(id){active.add(id);return channels[id]}
    const playLead=(j,vol,duration)=>{
      if(melody[j]!=null)lead(melody[j],j?offbeat:at,beat*duration,vol,bus('fox'))
    }
    const answer=(when,vol)=>{
      const n=chordNotes[(bar+b)%4]
      vibes(n<65?n+12:n,when,vol,bus('duck'))
    }
    const strum=(type,start,v)=>guitar(chordNotes,type,start,v,bus('rabbit'))
    const kit=(i,time,v)=>drum(i,time,v,bus('squirrel'))
    const hand=(i,time,v)=>conga(i,time,v,bus('bird'))
    const pluck=(n,dur,v)=>note(n,at,beat*dur,v,'bass',bus('bear'))
    if(period==='day'){
      pluck(walk,.78,.214)
      kit(4,at,b%2?.43:.35)
      if(b%2){
        kit(2,at,.23);kit(4,offbeat,.23)
        if(b===3)hand(0,offbeat,.3)
      }else if(b===2)hand(1,at,.23)
      if(!offset)strum(len>1?0:2,at,.094)
      else if(b===2||b===1&&bar%2)strum(1,offbeat,.077)
      if(!melody[0]&&b>=1||b===3&&bar%2===1)answer(at,.072)
      playLead(0,.113,.58)
      playLead(1,.098,.28)
    }else if(period==='dusk'){
      // Two-beat bass and syncopated guitar, with a small conga pickup.
      if(!offset)pluck(bass,Math.min(len,1.48),.175)
      else if(b===2)pluck(bass+degrees[2],1.42,.146)
      kit(b%2?2:0,at,b%2?.18:.156)
      if(!offset)strum(0,at,.102)
      if((b===1||b===3||b===2&&bar%2===0)&&offset<len-1)strum(1,offbeat,.088)
      if(b===1||b===3){hand(b===1?3:0,at,.32);hand(1,offbeat,.28)}
      else hand(4,offbeat,.22)
      if(b===3||!melody[0]&&b===1)answer(offbeat,.085)
      if(b!==3||bar%2===0)playLead(0,.097,.72)
      if((b+bar)%2===0)playLead(1,.084,.35)
    }else{
      // Let the ringing metal bars and space between the phrases carry the ballad.
      if(!offset)pluck(bass,Math.min(1.85,len*.94),.139)
      if(!offset)strum(len>=2?7:1,at,.078)
      if(b===1||b===3)noise(at,.021,3900,bus('squirrel'),.45)
      if(b===3&&bar%2===0)hand(4,offbeat,.154)
      if(bar%2===0&&(!offset||b===2)){
        const pitch=melody[0]??melody[1]??(root+60+degrees[1])
        lead(pitch,at,beat*Math.min(len,.98),.073,bus('fox'))
      }
      if((bar%2&&(!offset||b===2))||b===3&&bar%2===0)answer(at,.097)
    }
    return [...active]
  }
  // Audio uses the context's clock. A hidden document can get infrequent JS
  // callbacks, so fill a longer runway and skip all offscreen beat animations.
  function schedule(redraw=false){
    clearTimeout(timer)
    if(!playing)return
    if(ctx.state!=='running'){
      timer=setTimeout(schedule,250)
      return
    }
    const time=ctx.currentTime
    const hidden=document.hidden
    if(next<time-.15)next=time+.025
    const horizon=time+(hidden?3:.123)
    while(next<horizon){
      const pulse=score.beats[tick%score.beats.length]
      const beat=60/tempo
      const active=arrange(pulse,next,beat)
      pendingBeats.push({at:next,pulse,active})
      tick++
      next+=beat
    }
    // Catch up once when returning to the tab, without replaying old beats.
    let due
    while(pendingBeats.length&&pendingBeats[0].at<=time+.001)due=pendingBeats.shift()
    if(due)current=due.pulse
    if(!hidden&&(due||redraw)){
      visual(current,due?due.active.filter(id=>id!==minus):[])
    }
    const untilBeat=pendingBeats.length?(pendingBeats[0].at-time)*1000:46
    timer=setTimeout(schedule,hidden?500:Math.max(4,Math.min(46,untilBeat)))
  }
  function release(){
    clearTimeout(timer)
    pendingBeats.length=0
    if(group){
      const old=group
      old.gain.setTargetAtTime(0,ctx.currentTime,.017)
      setTimeout(()=>old.disconnect(),240)
      group=null
      channels=null
    }
  }
  function begin(){
    release()
    group=ctx.createGain()
    group.connect(master)
    channels={}
    for(const id of ids){
      const channel=ctx.createGain()
      channel.gain.value=id===minus?0:1
      channel.connect(group)
      channels[id]=channel
    }
    tick=current.tick
    next=ctx.currentTime+.052
    schedule()
  }
  function stop(){
    playing=false
    release()
    current=score.beats[0]
    changed()
  }
  function enable(on=true){
    if(on&&!init())return false
    if(enabled===on)return true
    enabled=on
    if(ctx)master.gain.setTargetAtTime(on?.43:0,ctx.currentTime,.018)
    if(!on)stop()
    else changed()
    return true
  }
  function start(){
    if(!enable())return false
    if(playing)return true
    playing=true
    begin()
    changed()
    return true
  }
  function configure(options){
    const reset=options.period==='original'
    const id=reset?'theme':options.id??score.id
    const key=reset?0:options.key??(options.id?scores[id].key:score.key)
    if(reset){fox='tenor';minus=null}
    // Choosing a different tune keeps the visible scene. "Original" always recalls C at 112.
    if(options.period)period=options.period
    else if(options.id&&period==='original')period='day'
    if(options.period||options.id)tempo=periods[period].bpm
    if(Number.isFinite(options.tempo))tempo=Math.max(48,Math.min(240,Math.round(options.tempo)))
    const restart=options.period||options.id||key!==score.key
    if(restart){
      const pos=options.id||reset?0:current.part.bar*4
      score=buildScore(id,key)
      current=score.beats[pos]
      if(playing)begin()
    }
    changed()
  }
  function take(id){
    minus=id
    if(channels)for(const name of ids)channels[name].gain.setTargetAtTime(name===id?0:1,ctx.currentTime,.012)
  }
  function chime(...keys){
    if(enabled)keys.forEach((n,i)=>note(n+score.shift,ctx.currentTime+.083*i,.36,.112))
  }
  function syncPlayback(){
    if(!ctx||!enabled)return
    if(!document.hidden)init()
    if(playing)schedule(true)
  }
  document.addEventListener('visibilitychange',syncPlayback)
  // Only navigation away from the page suspends sound. Switching tabs or
  // minimizing the window changes visibility without leaving this page.
  window.addEventListener('pagehide',()=>{
    clearTimeout(timer)
    if(ctx?.state==='running')ctx.suspend().catch(()=>{})
  })
  window.addEventListener('pageshow',syncPlayback)
  return {
    enable,start,stop,configure,playPart,chime,take,
    get period(){return period},get tempo(){return tempo},get score(){return score},
    get current(){return current},get enabled(){return enabled},get playing(){return playing},
    get fox(){return fox},set fox(v){fox=v}
  }
}
