import { portrait } from './art.js?v=2474b67b'

const banks=[
  [2,4,8,5,6],
  [3,2,6,9,8,7],
  [6,9,5,4,1,3,7]
]
export function minimums(h) {
  const cost=[0]
  for(let i=1;i<h.length;i++){
    const one=cost[i-1]+Math.abs(h[i]-h[i-1])
    const two=i>1?cost[i-2]+Math.abs(h[i]-h[i-2]):Infinity
    cost.push(Math.min(one,two))
  }
  return cost
}

function randomBank(){
  const h=Array.from({length:9},(_,i)=>i+1)
  for(let i=h.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[h[i],h[j]]=[h[j],h[i]]
  }
  return h.slice(0,7)
}

export function createStones({cleared,record,band}){
  let level=cleared, bank=banks[level]||randomBank(), trail=[0], won=false
  const $=s=>document.getElementById(s)
  function mount(container){
    container.innerHTML=`
      <div class="scorebar"><strong id="round"></strong><span>つかった力 <b id="used"></b> ／ 目標 <b id="goal"></b></span></div>
      <p>右へ１つか２つ先の石に飛ぼう。使う力は<b>高さの差</b>。一番少ない力で右端まで行けるかな？</p>
      <div id="water"><div id="stones"></div><canvas id="jumper" width="42" height="35"></canvas></div>
      <div id="feedback" role="status"></div>
      <div class="row" id="steps">
        <button class="tile" id="undo">１手戻す</button>
        <button class="tile positive" id="one">１つ先</button>
        <button class="tile positive" id="two">２つ先</button>
        <button class="tile positive" id="next"></button>
      </div>
      <details id="trick"><summary>考え方のヒント</summary><p id="clue"></p></details>`
    $('one').onclick=()=>jump(1)
    $('two').onclick=()=>jump(2)
    $('undo').onclick=()=>{
      if(trail.length>1)trail.pop()
      won=false
      band.chime(60)
      paint()
    }
    $('next').onclick=()=>{
      if(won){
        level++
        bank=banks[level]||randomBank()
      }
      trail=[0]
      won=false
      $('trick').open=false
      build()
    }
    function build(){
      $('stones').replaceChildren()
      bank.forEach((height,i)=>{
        const stone=document.createElement('button')
        stone.textContent=height
        stone.setAttribute('aria-label',(i+1)+'番目 高さ'+height)
        stone.style.height=(24+height*4)+'%'
        stone.onclick=()=>jump(i-trail.at(-1))
        $('stones').append(stone)
      })
      $('round').textContent='第'+(level+1)+'面'
      paint()
    }
    function jump(steps){
      const i=trail.at(-1)+steps
      if(i>=bank.length||steps<1||steps>2)return
      trail.push(i)
      band.chime(60+bank[i])
      paint()
      if(won){band.chime(67,72,76,79);record(level+1)}
    }
    function paint(){
      const k=trail.at(-1),last=bank.length-1
      const cost=trail.reduce((v,s,i)=>i?v+Math.abs(bank[s]-bank[trail[i-1]]):0,0)
      const dp=minimums(bank)
      const end=k===last
      won=end && cost===dp[last]
      $('used').textContent=cost
      $('goal').textContent=dp[last]
      Array.from($('stones').children).forEach((el,i)=>{
        el.disabled=i<=k||i>k+2
        el.classList.toggle('past',trail.includes(i))
        el.classList.toggle('here',i===k)
      })
      const j=$('jumper')
      j.style.left=((k+.5)/bank.length*100)+'%'
      j.style.bottom=(24+bank[k]*4)+'%'
      portrait(j.getContext('2d'),'rabbit',0,false,won)
      $('undo').disabled=k===0
      $('one').hidden=end
      $('two').hidden=end
      $('two').disabled=k+2>last
      $('next').hidden=!end
      $('next').textContent=won?'次の池へ':'もう一度'
      const prev=trail[trail.length-2]
      $('feedback').textContent=won?'大成功！ 最小の力で渡れたよ。':
        end?'あと '+(cost-dp[last])+' 減らせるよ。どの石を飛ばそう？':
        k===0?'石の数字が高さだよ。光っている石を選ぼう。':
        '高さ '+bank[prev]+' → '+bank[k]+'　使った力 ＋'+Math.abs(bank[prev]-bank[k])
      $('trick').querySelector('summary').textContent=won?'最小だとわかるのはなぜ？':'考え方のヒント'
      $('clue').textContent=won?
        'どの石へも、最後の一歩は１つ前か２つ前から。各候補の「そこまでの最小の力 ＋ 高さの差」を比べよう。左から順に求めると '+dp.join(' → ')+'。最後の '+dp[last]+' が答えだよ。':
        level===1?'最初の一歩は、高さ２のほうが楽。でも、そこから次の２つを見て。高さ６に直接飛ぶとどうなるかな？':
        '同じ石に着いたら、その先は同じ。そこまでに使った力が少ない道だけ残そう。'
    }
    build()
  }
  return mount
}
