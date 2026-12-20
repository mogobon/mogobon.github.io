// An original, looping eight-bar swing tune. No audio is loaded or started on entry.
const changes = [
  ['Dm9',   [38,41,45,44], [53,60,64,69], [65,69,72,null,76,74,null,69]],
  ['G13',   [43,47,50,49], [53,59,64,69], [71,null,67,64,62,null,null,null]],
  ['Cmaj9', [48,43,40,38], [52,59,62,67], [null,64,67,69,71,null,74,71]],
  ['A7♭9',  [45,40,37,36], [55,58,61,64], [70,69,null,67,64,null,61,null]],
  ['Dm9',   [38,45,41,42], [53,60,64,69], [62,null,null,64,65,69,72,74]],
  ['G13',   [43,38,41,47], [53,59,64,69], [76,null,74,71,69,null,67,65]],
  ['C6/9',  [48,47,45,43], [52,57,62,67], [64,null,62,60,null,null,67,null]],
  ['A7',    [45,43,40,37], [55,61,64,69], [69,null,null,67,64,null,61,64]]
]
export const tones=[60,62,64,67,69,72,74,76]
export const letters='asdfghjk'
export const syllables=['ド','レ','ミ','ソ','ラ','ド','レ','ミ']
const freq=midi=>440*2**((midi-69)/12)
const beat=60/112
export function createBand(changed,visual) {
  let ctx, master, hiss, reed, bandBus, timer, next, tick, delay
  let enabled=false, playing=false, solo=false
  const hooks=new Set()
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
    if(ctx.state==='suspended')ctx.resume().catch(()=>{})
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
  function brush(at,volume,cut){
    const noise=ctx.createBufferSource(),g=ctx.createGain(),hi=ctx.createBiquadFilter()
    hi.type='highpass'
    hi.frequency.value=cut
    noise.buffer=hiss
    g.gain.setValueAtTime(volume,at)
    g.gain.exponentialRampToValueAtTime(.0001,at+.19)
    noise.connect(hi).connect(g).connect(bandBus)
    noise.start(at)
  }
  function schedule(){
    if(!playing||ctx.state!=='running')return
    const time=ctx.currentTime
    if(next<time-.15) next=time+.025
    while(next<time+.123){
      const bar=Math.floor(tick/4)%changes.length,b=tick%4
      const [chord,bass,keys,melody]=changes[bar]
      note(bass[b],next,beat*.82,.22,'bass',bandBus)
      brush(next,b%2?.048:.028,b%2?4170:6450)
      if(b%2)brush(next+beat*.66,.021,6900)
      if(b===0||b===2||b===3&&bar%2===1){
        const at=next+(b===2?beat*.66:0)
        keys.forEach((k,j)=>note(k,at+j*.01,b===0?.75:.32,b===0?.059:.041,'piano',bandBus))
      }
      if(!solo){
        for(let j=0;j<2;j++){
          const n=melody[b*2+j]
          if(n!=null)note(n-12,next+beat*.66*j,j===0?beat*.57:beat*.27,.104,'tenor',bandBus)
        }
      }
      const id=setTimeout(()=>{hooks.delete(id);if(playing)visual(chord,b,bar)},Math.max(0,(next-time)*1000))
      hooks.add(id)
      tick++
      next+=beat
    }
  }
  function stop(){
    playing=false
    clearInterval(timer)
    hooks.forEach(id=>clearTimeout(id))
    hooks.clear()
    if(bandBus){
      bandBus.gain.setTargetAtTime(0,ctx.currentTime,.017)
      const remove=bandBus
      setTimeout(()=>remove.disconnect(),260)
      bandBus=null
    }
    changed(enabled,playing)
  }
  function enable(on=true){
    if(on&&!init())return false
    enabled=on
    if(ctx)master.gain.setTargetAtTime(on?.43:0,ctx.currentTime,.018)
    if(!on)stop()
    else changed(enabled,playing)
    return true
  }
  function start(){
    if(!enable(true))return false
    if(playing)return true
    playing=true
    tick=0
    next=ctx.currentTime+.052
    bandBus=ctx.createGain()
    bandBus.connect(master)
    schedule()
    timer=setInterval(schedule,46)
    changed(enabled,playing)
    return true
  }
  function play(n,voice){
    if(!enable())return false
    note(voice==='tenor'?n-12:n,ctx.currentTime,.54,.23,voice)
    return true
  }
  function chime(...keys){
    if(enabled)keys.forEach((n,i)=>note(n,ctx.currentTime+.083*i,.36,.112))
  }
  function hide(){if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})}
  function show(){if(ctx&&enabled&&ctx.state==='suspended')ctx.resume().catch(()=>{})}
  document.addEventListener('visibilitychange',()=>document.hidden?hide():show())
  window.addEventListener('pagehide',hide)
  window.addEventListener('pageshow',show)
  return {enable,start,stop,play,chime,get enabled(){return enabled},get playing(){return playing},set solo(v){solo=v}}
}
