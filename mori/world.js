import { icon, portrait } from './art.js?v=2474b67b'

export const friends = [
  {id:'fox', name:'キツネ', title:'テナー吹きのコン', info:'テナーとピアノの二刀流。小屋の窓を開けて、山びこと交互に４小節ずつ吹くのが日課。', hint:'小道で緑のスカーフが揺れている。', line:['次の４小節、どうぞ！','ソロ、聴いてく？','今日はよく鳴るなあ'], note:62, scale:1.08,
    wide:[.447,.765,.37,.48,.677,.79], tall:[.46,.757,.414,.561,.746,.803] },
  {id:'rabbit', name:'ウサギ', title:'ギター弾きのミミ', info:'池の石をひとつ飛ばして、ギターの弦もひとつ飛ばす。得意なコードは６／９。', hint:'草むらに長い耳が２本。', line:['ぴょん、ぴょん！','１つ飛ばしてみる？','あっ、ちょうちょ！'], note:72, scale:.89,
    wide:[.607,.638,.572,.668,.596,.715], tall:[.526,.608,.467,.585,.583,.636] },
  {id:'bear', name:'クマ', title:'ベース弾きのクウ', info:'太い弦をぽろんと鳴らすと、池の水に丸い波が広がる。ハチミツより低音が好き。', hint:'小屋の近くに赤いマフラー。', line:['ぼーん、ぼん。','腹ぺこで低い音が出るよ','４拍、数えるね'], note:48, scale:1.18,
    wide:[.827,.762,.762,.9,.68,.81], tall:[.802,.708,.763,.87,.658,.762] },
  {id:'squirrel', name:'リス', title:'ドラマーのリト', info:'どんぐりを詰めた小さなドラムセット。曲の頭から拍を数えているから、何拍目かはすぐわかる。', hint:'池の手前で、しっぽがくるり。', line:['どんぐり、いる？','今ので何個めだっけ','ほっぺは満員！'], note:69, scale:.94,
    wide:[.231,.882,.154,.281,.851,.907], tall:[.163,.803,.1,.207,.768,.835] },
  {id:'duck', name:'アヒル', title:'ビブラフォンのスイ', info:'ぽろんと響くと、池にも小さな光の輪。夜は音が消えるまでじっと水面を眺めている。', hint:'青い池の波紋をたどってみよう。', line:['すいーっ','２拍目と４拍目！','クワッ、クワッ'], note:65, scale:.92,
    wide:[.145,.732,.075,.214,.676,.739], tall:[.179,.642,.111,.274,.625,.664] },
  {id:'bird', name:'青い鳥', title:'コンガのルリ', info:'左右の翼を交互に使って、低い音と高い音を叩き分ける。巣箱をノックすると帰ってくる。', hint:'空と同じ色。巣箱を押して呼んでみよう。', line:['ピッ、ピピッ！','風はどっち向き？','次は連打するよ！'], note:76, scale:.79,
    wide:[.253,.428,.16,.615,.342,.488], tall:[.284,.464,.18,.514,.363,.506] }
]
const $=s=>document.getElementById(s)
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
const rnd=(a=0,b=1)=>a+Math.random()*(b-a)
const tau=2*Math.PI
const {sin,cos,round}=Math

export function createWorld({onMeet,onGround,onPond,known,paused}) {
  const forest=$('forest'), speech=$('speech')
  const sky=$('air').getContext('2d'), fx=$('effects').getContext('2d')
  const actors=friends.map((data,i)=>{
    const el=document.createElement('button'),pic=document.createElement('canvas')
    el.className='animal'
    el.dataset.id=data.id
    el.setAttribute('aria-label',data.name)
    pic.width=42
    pic.height=35
    el.append(pic)
    $('glade').append(el)
    const actor={...data,i,el,pic,ctx:pic.getContext('2d'),dir:i===1||i===2?-1:1,
      clock:0,rest:[4,1.6,3,2.9,1,.7][i],happy:0,blink:rnd(1,4),freeze:false}
    el.onclick=()=>onMeet(actor)
    el.onpointerenter=e=>{if(e.pointerType==='mouse')actor.freeze=true}
    el.onpointerleave=()=>{actor.freeze=false}
    return actor
  })
  const bird=actors.find(a=>a.id==='bird')
  let W,H,sw,sx,unit,px,tall,t=0,last=0,party=0,animate=!paused
  let effects=[],speaking,until=0,apple,visited=false
  const X=x=>sx+x*sw, Y=y=>H*y
  const p=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(round(x),round(y),round(w),round(h))}
  const place=(el,x,y,w,h)=>{
    Object.assign(el.style,{left:X(x)+'px',top:Y(y)+'px',width:sw*w+'px',height:H*h+'px'})
  }
  function resize(){
    W=forest.clientWidth
    H=forest.clientHeight
    tall=matchMedia('(max-aspect-ratio:1/1)').matches
    sw=Math.min(W*1.22,Math.max(W,H*(tall?.51:1.4)))
    sx=(W-sw)/2
    Object.assign($('scenery').style,{width:sw+'px',left:sx+'px'})
    unit=tall?Math.min(W/204,H/356):Math.min(W/405,H/217)
    unit=clamp(unit,1.32,6.6)
    px=clamp(round(unit*.69),1,4)
    for(const ctx of [sky,fx]){
      ctx.canvas.width=round(W/px)
      ctx.canvas.height=round(H/px)
      ctx.imageSmoothingEnabled=false
    }
    if(tall){
      place($('cabin'),.697,.482,.08,.061)
      place($('nest'),.132,.367,.06,.053)
    }else{
      place($('cabin'),.755,.42,.043,.115)
      place($('nest'),.126,.17,.048,.121)
    }
    apple=null
    effects=[]
    const dock=$('tools').getBoundingClientRect()
    actors.forEach(a=>{
      let [x,y,x1,x2,y1,y2]=tall?a.tall:a.wide
      const mapX=a.id==='duck'?X:q=>q*W
      a.size=unit*a.scale
      a.left=Math.max(a.size*15,mapX(x1))
      a.right=Math.min(W-a.size*15,mapX(x2))
      a.top=Y(y1)
      a.bottom=Y(y2)
      if(a.id==='squirrel' && !tall){
        // Keep the left corner of the lawn available even on short displays.
        a.right=Math.min(a.right,dock.left-Math.max(22,a.size*17))
        a.left=Math.min(a.left,a.right)
      }else if(!['bird','duck'].includes(a.id)){
        a.bottom=Math.min(a.bottom,dock.top-9)
        a.top=Math.min(a.top,a.bottom)
      }
      a.x=clamp(mapX(x),a.left,a.right)
      a.y=clamp(Y(y),a.top,a.bottom)
      a.moving=false
      const w=a.size*[36,23,25,31,28,25][a.i]
      const h=a.size*[28,27,30,26,19,17][a.i]
      Object.assign(a.el.style,{width:round(Math.max(w,42))+'px',height:round(Math.max(h,42))+'px'})
      a.hitW=Math.max(w,42)
      a.hitH=Math.max(h,42)
      a.pic.style.width=round(a.size*42)+'px'
      a.pic.style.height=round(a.size*35)+'px'
      pose(a,0)
    })
  }
  function say(a,msg,seconds=2.1){
    speaking=a
    speech.textContent=msg
    speech.hidden=false
    until=t+seconds
    a.rest=Math.max(a.rest,seconds)
  }
  function hideSpeech(){
    speaking=null
    speech.hidden=true
  }
  function go(a,x,y,duration){
    a.x0=a.x
    a.y0=a.y
    a.tx=x
    a.ty=y
    a.clock=0
    a.duration=duration
    a.dir=x<a.x?-1:1
    a.moving=true
    a.rest=0
  }
  function roam(a){
    if(a.id==='bird' && Math.random()<.33){toNest();return}
    const x=rnd(a.left,a.right),y=rnd(a.top,a.bottom)
    const dist=Math.hypot(x-a.x,y-a.y)
    const duration=clamp(dist/(a.size*[16,23,11,26,11,45][a.i]),.65,4.2)
    go(a,x,y,duration)
  }
  function toNest(){
    go(bird,X(tall?.165:.151),Y(tall?.423:.298),1.45)
  }
  function pose(a,dt){
    const flies=a.id==='bird',swims=a.id==='duck'
    a.rest-=dt
    a.blink-=dt
    a.happy=Math.max(0,a.happy-dt)
    if(a.blink<-.14)a.blink=rnd(1.7,5.8)
    const eating=apple?.actor===a
    const stop=(a.freeze||a.el.matches(':focus-visible')) && !eating
    const move=a.moving && !stop && a.happy<=0 && (animate||a.called||eating)
    let hop=0,frame=0
    if(move){
      a.clock+=dt
      const u=Math.min(1,a.clock/a.duration)
      const curve=u*u*(3-2*u)
      a.x=a.x0+(a.tx-a.x0)*curve
      a.y=a.y0+(a.ty-a.y0)*curve
      if(flies) hop=sin(u*Math.PI)*unit*8
      else if(!swims)hop=Math.abs(sin(u*Math.PI*Math.ceil(a.duration*2.15)))*a.size*(a.id==='rabbit'?5:1.15)
      frame=Math.floor(a.clock*(flies?18:9))%4
      if(u>=1){
        a.moving=false
        a.called=false
        a.rest=flies?rnd(.9,2.4):rnd(1.4,4.6)
        if(eating){apple=null;onMeet(a,true)}
      }
    } else if(animate && !stop && a.rest<=0 && !a.moving && !a.happy)roam(a)
    const phase=t*2.8+a.i*1.5
    if(animate){
      if(flies){hop+=a.size*(2.4+sin(phase*2)*1.4);frame=Math.floor(t*14)%4}
      else if(!move)frame=sin(phase)>.5?1:0
      if(swims)hop+=sin(phase)*a.size*.5
      if(party>0)hop+=Math.abs(sin(t*5.5+a.i))*a.size*3
      if(a.happy>0)hop+=Math.abs(sin(a.happy*8))*a.size*4
    }
    const key=[frame,a.blink<0,a.happy>0,a.dir].join()
    if(a.key!==key){
      portrait(a.ctx,a.id,frame,a.blink<0,a.happy>0,a.dir)
      a.key=key
    }
    const lift=flies?hop:0
    a.el.style.transform='translate('+round(a.x-a.hitW/2)+'px,'+round(a.y-a.hitH-lift)+'px)'
    a.el.style.zIndex=flies?'6000':String(round(a.y))
    a.pic.style.bottom=round(hop-lift-a.size*(swims?5:3))+'px'
    a.crown=a.y-a.size*[27,27,30,26,18,18][a.i]-hop
    if(speaking===a){
      const mx=speech.offsetWidth/2+7
      const cx=clamp(a.x,mx,W-mx)
      speech.style.left=cx+'px'
      speech.style.top=round(a.crown-12)+'px'
      speech.style.setProperty('--tip',a.x-cx+mx-7+'px')
    }
  }
  function toss(a,x,y){
    visited=true
    hideSpeech()
    if(!a){
      const water=inWater(x,y)
      a=actors.filter(b=>water?b.id==='duck':b.id!=='duck'&&b.id!=='bird')
        .sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0]
      if(water){
        x=clamp(x,a.left,a.right)
        y=clamp(y,a.top,a.bottom)
      } else {
        x=clamp(x,unit*17,W-unit*17)
        y=clamp(y,Y(tall?.592:.605),Y(tall?.81:.8))
        if(x<X(tall?.402:.34) && y<Y(tall?.745:.838)){
          if(x<X(.26))y=Y(tall?.775:.853)
          else x=X(tall?.431:.367)
        }
      }
    } else {x=a.x+a.dir*unit*5;y=a.y}
    if(!animate){onMeet(a,true);return}
    // A short trip for a snack, followed by a walk back to the animal's usual patch.
    const dir=x>a.x?1:-1
    const d=clamp(Math.hypot(x-a.x,y-a.y)/(unit*56),.5,2.4)
    a.happy=0
    apple={actor:a,x,y,start:t}
    go(a,x-dir*unit*3,y,d)
    a.dir=dir
  }
  const inWater=(x,y)=>((x-X(tall?.15:.118))/(sw*(tall?.215:.165)))**2+
    ((y-Y(tall?.643:.705))/(H*(tall?.064:.096)))**2<1
  function burst(x,y,type='star',n=6) {
    for(let i=0;i<n;i++){
      const angle=tau*i/n
      effects.push({x,y,type,dx:cos(angle)*rnd(6,19),dy:sin(angle)*rnd(8,16)-8,life:rnd(.7,1.2),age:0})
    }
    effects=effects.slice(-100)
  }
  forest.addEventListener('click',e=>{
    if(e.target.closest('button,a'))return
    const x=e.clientX,y=e.clientY
    if(!onGround(x,y)){
      if(inWater(x,y)){
        effects.push({x,y,age:0,life:1.2,type:'wave'})
        onPond()
      }else burst(x,y,'star',5)
    }
  })

  // Sky and water use a lower-resolution canvas than the crisp interactive sprites.
  const specks=Array.from({length:62},()=>[rnd(),rnd(),rnd(0,tau),rnd(.5,1.8)])
  function gleam(c,x,y,s,color='#fffde6'){
    const l=Math.ceil(s)
    p(c,x-l,y,2*l+1,1,color)
    p(c,x,y-l,1,2*l+1,color)
    if(l>2)p(c,x-1,y-1,3,3,color)
  }
  function halo(c,x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color)
    g.addColorStop(1,'#ffc44200')
    c.fillStyle=g
    c.fillRect(x-r,y-r,r*2,r*2)
  }
  function butterfly(x,y,hue,phase){
    const r=1+Math.floor(2*(1+sin(13*phase)))
    for(const side of [-1,1]){
      const b=side>0?x+1:x-r-1
      p(sky,b,y-3,r+1,4,'#533333')
      p(sky,b+1,y+1,r-1,2,'#6e4033')
      if(r>1)p(sky,b+(side===1?0:1),y-2,r,2,hue)
      if(r>3)p(sky,b+2,y-3,2,1,'#fff9a7')
    }
    p(sky,x,y-1,1,4,'#422224')
  }
  function atmosphere(){
    const time=forest.dataset.time, night=time==='night'
    const w=sky.canvas.width,h=sky.canvas.height, scale=unit/px
    const clock=animate?t:0
    sky.clearRect(0,0,w,h)
    if(time!=='day'){
      const windows=tall?[[.665,.504],[.865,.505],[.729,.449]]:[[.727,.468],[.863,.468],[.769,.346]]
      for(const [x,y] of windows){
        halo(sky,X(x)/px,Y(y)/px,scale*14,night?'#ffdd47ed':'#ffde4085')
        for(const side of [-1,1]) for(const row of [-1,1]){
          p(sky,X(x)/px+side*scale*1.65-scale,Y(y)/px+row*scale*2.1-scale*1.45,2.25*scale,3.05*scale,'#ffdf69c0')
        }
      }
    }
    // Smoke curls, reflected light, drifting seeds and fireflies.
    for(let i=0;i<9;i++){
      const v=(clock*.22+i/9)%1
      sky.globalAlpha=.44*(1-v)
      const r=(1.4+v*4)*scale
      const x=X(tall?.867:.863)/px+v*v*31+sin(v*9+clock*1.7)*4-r
      const y=Y(tall?.395:.23)/px-v*(tall?.09:.16)*h-r
      p(sky,x,y+r*.5,2*r,r,'#fffef1')
      p(sky,x+.4*r,y,1.2*r,1.8*r,'#fffef1')
    }
    sky.globalAlpha=1
    for(let i=0;i<specks.length;i++){
      const [a,b,off,speed]=specks[i]
      const f=sin(clock*speed*2+off)
      if(i<19){
        const sy=Y(tall?.639:.704)/px+(b-.5)*h*(tall?.078:.116)
        const sx=X(.046+a*(tall?.197:.191))/px+sin(clock+off)*4
        if(f>.35)gleam(sky,sx,sy,(f-.35)*5,'#dbffff')
        p(sky,sx+6,sy+5+sin(clock*2+off),2+f*2,1,'#c9fffebd')
      }
      if(night){
        const x=X(.28+.44*a)/px, y=b*h*(tall?.352:.225)
        if(f>.84)gleam(sky,x,y,1.2,'#fff7c1')
        else p(sky,x,y,1,1,'#d6f2ff')
        const bx=a*w+12*sin(clock*.79+off), by=(.42+.55*b)*h+9*cos(clock+off)
        if(f>0){
          halo(sky,bx,by,7*scale,'#e9ff60c4')
          p(sky,bx,by,2,2,'#fff983')
        }
      }else if(i<31){
        const x=(a*w+clock*speed*3)%w,y=(.27+.69*b)*h+sin(off+clock)*5
        if(f>.08)p(sky,x,y,1+speed,1+speed,'#fff9b9bd')
      }
    }
    if(!night){
      for(let i=0;i<3;i++){
        const x=[.338,.69,.905][i], y=[.525,.611,.572][i]
        butterfly(w*x+sin(clock*.83+i)*w*.054,h*y+cos(clock*1.44+i*3)*h*.033,
          ['#ffce1b','#fff3ee','#f697c3'][i],clock+i*.7)
      }
    }
    for(let i=0;i<11;i++){
      const [a,b,off,speed]=specks[i+20]
      const y=(b*h+clock*speed*h*.048)%(h+20)-10
      const x=((a*w+sin(clock*1.9+off)*6+clock*w*.021)%(w+30))-12
      const n=night?'#66a6ac':'#94cc38'
      const d=sin(clock*3+off)>0?1:-1
      p(sky,x,y,4,2,n)
      p(sky,x+2*d,y-1,3,1,n)
      p(sky,x-2*d,y+2,3,1,night?'#4484a6':'#418c35')
      p(sky,x+d,y,2,1,night?'#79afca':'#e3f243')
    }
    const duck=actors[4],x=duck.x/px,y=duck.y/px
    for(let i=0;i<3;i++){
      const u=(i/3+clock*.6)%1
      sky.globalAlpha=1-u
      sky.strokeStyle='#edfffc'
      sky.beginPath()
      sky.ellipse(x-duck.dir*u*scale*6,y-1,scale*(12+u*10),scale*(1+u*2.2),0,0,tau)
      sky.stroke()
    }
    sky.globalAlpha=1
  }
  function drawEffects(dt){
    fx.clearRect(0,0,fx.canvas.width,fx.canvas.height)
    const scale=unit/px
    if(apple){
      const x=apple.x/px, y=apple.y/px
      const offset=Math.max(0,1-(t-apple.start)*3)
      fx.drawImage(icon('apple'),round(x-7*scale),round(y-(12+offset*offset*26)*scale),round(14*scale),round(13*scale))
    }
    for(const e of effects){
      e.age+=dt
      const u=Math.min(1,e.age/e.life)
      fx.globalAlpha=Math.min(1,(1-u)*3)
      if(e.type==='wave'){
        fx.beginPath()
        fx.strokeStyle='#f4fffc'
        fx.lineWidth=1.5
        fx.ellipse(e.x/px,e.y/px,scale*24*u,scale*5*u,0,0,tau)
        fx.stroke()
      } else {
        const x=e.x/px+(e.dx*u)*scale,y=e.y/px+(e.dy*u-8*sin(u*2))*scale
        if(e.type==='star')gleam(fx,x,y,(1-u)*scale*2.1,'#fffd95')
        else {
          const dim=round(scale*9*(.8+.2*sin(u*Math.PI)))
          fx.drawImage(icon(e.type),round(x-dim/2),round(y-dim/2),dim,dim)
        }
      }
    }
    fx.globalAlpha=1
    effects=effects.filter(e=>e.age<e.life)
  }
  function animateFrame(now){
    requestAnimationFrame(animateFrame)
    if(document.hidden || now-last<(animate?30:64))return
    const dt=Math.min((now-last)/1000,.08)
    last=now
    t+=dt
    if(!visited&&!known && t>.45 && !speaking){
      say(actors[0],'タップしてね！',5)
      visited=true
    }
    if(!animate&&!effects.length&&!speaking&&!party&&!actors.some(a=>a.happy>0||a.called))return
    if(speaking && t>until)hideSpeech()
    party=Math.max(0,party-dt)
    actors.forEach(a=>pose(a,dt))
    atmosphere()
    drawEffects(dt)
  }
  function welcome(a,words,complete=false){
    if(apple?.actor===a)apple=null
    a.happy=1.1
    a.moving=false
    say(a,words)
    burst(a.x,a.crown,'heart',3)
    if(complete){
      party=4
      for(let i=0;i<6;i++)burst(W*(i+.5)/6,.48*H,'star',12)
    }
  }
  function sing(active,beat){
    if(!animate||!active.length)return
    if(beat===0)party=1.4
    const a=actors.find(actor=>actor.id===active[Math.floor(rnd(0,active.length))])
    if(a)burst(a.x,a.crown,'note',beat===0?2:1)
  }
  forest.addEventListener('pointerdown',()=>{visited=true;hideSpeech()})
  $('nest').onclick=()=>{
    if(animate){bird.called=true;bird.freeze=false;toNest()}
    else {bird.x=X(tall?.165:.151);bird.y=Y(tall?.423:.298);pose(bird,0)}
    burst(X(tall?.165:.151),Y(tall?.4:.224),'note',3)
  }
  resize()
  atmosphere()
  requestAnimationFrame(animateFrame)
  window.addEventListener('resize',()=>{resize();atmosphere()})
  return {actors,toss,welcome,sing,refresh:atmosphere,
    setMotion(on){animate=on;atmosphere()},
    get motion(){return animate}
  }
}
