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

// Each entry is one bar of 4/4. Two chords split it 2+2, three split it 2+1+1.
const rhythmA=['B♭6 G7','Cm7 F7','Dm7 G7','Cm7 F7','Fm7 B♭7','E♭maj7 E°7']
const lastA=[...rhythmA,'B♭6 F7','B♭6']
const bridge=['D7','D7','G7','G7','C7','C7','F7','F7']
export const scores={
  theme:{title:'もごぼんの森',key:0,bars:changes.map(c=>c[0]),form:'テーマ',
    tip:'３小節目はメジャー。最初の８小節のメロディーをそのまま移調できます。'},
  loop:{title:'ii–V–iii–vi',key:0,bars:['Dm7','G7','Em7','Am7'],form:'循環',
    tip:'３小節目をマイナーに。森のテーマと同じキーで聴き比べてみよう。'},
  coltrane:{title:'Coltrane Changes · Giant Steps型',key:11,form:'３つの調',
    bars:['Bmaj7 D7','Gmaj7 B♭7','E♭maj7','Am7 D7','Gmaj7 B♭7','E♭maj7 F♯7','Bmaj7','Fm7 B♭7',
      'E♭maj7','Am7 D7','Gmaj7','C♯m7 F♯7','Bmaj7','Fm7 B♭7','E♭maj7','C♯m7 F♯7'],
    tip:'３つの調を行き来する16小節。キーは最初のコードを基準に選べます。'},
  rhythm:{title:'Rhythm Changes · Oleo型',key:10,form:'AABA',
    bars:[...rhythmA,'Dm7 G7','Cm7 F7',...lastA,...bridge,...lastA],
    tip:'８小節ずつの A・A・B・A。サビはドミナントセブンスを２小節ずつ。'},
  two:{title:'Just the Two of Us 進行',key:8,form:'ソウル',relative:true,
    bars:['D♭maj7 C7','Fm7 E♭m7 A♭7','D♭maj7 C7','Fm7'],
    tip:'長調と平行短調の両方を表示。２小節目は２拍・１拍・１拍。'},
  blues:{title:'Jazz Blues',key:5,form:'ブルース',
    bars:['F7','B♭7','F7','Cm7 F7','B♭7','B°7','F7','Am7 D7','Gm7','C7','F7 D7','Gm7 C7'],
    tip:'12小節のジャズブルース。最後の２小節で頭に戻る準備をしよう。'},
  major:{title:'メジャー ii–V–I',key:0,form:'長調',
    bars:['Dm9','G13','Cmaj9','C6/9'],tip:'最初の２小節に緊張があって、３小節目で一息。'},
  minor:{title:'マイナー iiø–V–i',key:0,form:'短調',minor:true,
    bars:['Dm7♭5','G7♭9','Cm6','Cm6'],tip:'ハーフディミニッシュから短調に解決。最後の長６度を聴いてみてね。'},
  backdoor:{title:'Backdoor ii–V',key:0,form:'裏口終止',
    bars:['Fm7','B♭7','Cmaj7','C6/9'],tip:'メジャーの着地点は同じ。ひとつ前のコードの響きが変わるよ。'}
}
export const periods={
  original:{name:'原曲',bpm:112,swing:.66,style:'SWING',scene:'day'},
  day:{name:'朝',bpm:116,swing:.65,style:'SWING',scene:'day'},
  dusk:{name:'夕',bpm:88,swing:.5,style:'BOSSA',scene:'dusk'},
  night:{name:'夜',bpm:68,swing:.56,style:'BALLAD',scene:'night'}
}
// Physical piano keys in semitone order, with W between A and S.
export const pianoKeys='awsedftgyhujkolp;'
export const padKeys='asdfghjk'
const solfege='ド ド♯ レ レ♯ ミ ファ ファ♯ ソ ソ♯ ラ ラ♯ シ'.split(' ')
export const tones=[60,62,64,67,69,72,74,76]
export const mod=n=>(n%12+12)%12
const flats='C D♭ D E♭ E F G♭ G A♭ A B♭ B'.split(' ')
const sharps='C C♯ D D♯ E F F♯ G G♯ A A♯ B'.split(' ')
export const keys=[...flats]
keys[6]='F♯'
const minorKeys='C C♯ D E♭ E F F♯ G G♯ A B♭ B'.split(' ')
const scale='CDEFGAB'
// Preserve the letter of the requested scale degree as well as its pitch class.
function spell(n,tonic,steps){
  const letter=scale[(scale.indexOf(tonic[0])+steps+7)%7]
  const accidental=mod(n-flats.indexOf(letter))
  if(accidental===0)return letter
  if(accidental===1)return letter+'♯'
  if(accidental===11)return letter+'♭'
  return keys[mod(n)]
}
export function keyText(score,key){
  if(score.minor)return minorKeys[key]+'m'
  return keys[key]+(score.relative?' / '+spell(key-3,keys[key],5)+'m':'')
}
export function noteName(n,score,part,i,onChord){
  if(onChord){
    const step=[0,2,4,part.degrees[3]===9&&part.suffix!=='°7'?5:6][i%4]
    return spell(n,part.rootName,step)
  }
  const {key,preset}=score
  if(key===0&&!preset.minor)return solfege[mod(n)]
  const scaleNotes=preset.minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]
  const degree=scaleNotes.indexOf(mod(n-key))
  if(degree>=0)return spell(n,(preset.minor?minorKeys:keys)[key],degree)
  const useSharps=(preset.minor?[1,4,6,8,9,11]:[2,4,6,7,9,11]).includes(key)
  return (useSharps?sharps:flats)[mod(n)]
}
const spellings={
  'maj7':[0,4,7,11], 'maj9':[0,4,7,11,14], '6':[0,4,7,9], '6/9':[0,4,7,9,14],
  '7':[0,4,7,10], '13':[0,4,7,10,14,21], '7♭9':[0,4,7,10,13],
  'm7':[0,3,7,10], 'm9':[0,3,7,10,14], 'm6':[0,3,7,9], 'm7♭5':[0,3,6,10], '°7':[0,3,6,9]
}
const durations=[[],[4],[2,2],[2,1,1]]
const transpose=(n,shift)=>n==null?null:n+shift
const register=(n,lo)=>lo+mod(n-lo)
function chord(symbol,shift,key,id) {
  const [,letter,suffix]=/^([A-G][♯♭]?)(.+)$/.exec(symbol)
  const root=mod(Math.max(flats.indexOf(letter),sharps.indexOf(letter))+shift)
  let rootName=letter
  if(id==='coltrane'){
    // The three tonal centres each have their own ii and V spellings.
    const step=suffix==='7'?4:suffix==='m7'?1:0
    const centre=mod(root-(step===4?7:step===1?2:0))
    rootName=spell(root,keys[centre],step)
  }else if(shift){
    const tonic=(scores[id].minor?minorKeys:keys)[key]
    const distance=scale.indexOf(letter[0])-scale.indexOf(keys[scores[id].key][0])
    rootName=spell(root,tonic,distance)
  }
  const name=rootName+suffix
  const degrees=spellings[suffix]
  const bass=register(root,32)
  const notes=degrees.map(n=>root+n)
  const stack=degrees.length===4?notes:[notes[1],notes[3],notes[4],notes[5]??notes[2]]
  const chordNotes=stack.map(n=>register(n,54)).sort((a,b)=>a-b)
  // Spread the top voice when the bottom two notes rub against one another.
  if(chordNotes[1]-chordNotes[0]<3)chordNotes.push(chordNotes.shift()+12)
  return {name,rootName,root,suffix,degrees,bass,chordNotes}
}

// Keep successive chord voicings in range, favouring small movements in all four voices.
function voiceLead(previous,voicing){
  if(!previous)return voicing
  const candidates=[voicing]
  let v=voicing
  for(let i=0;i<3;i++){
    v=v.slice(1).concat(v[0]+12)
    candidates.push(v,v.map(n=>n-12))
  }
  const cost=v=>v.reduce((acc,n,i)=>acc+Math.abs(n-previous[i])+Math.max(51-n,n-75,0)*4,0)
  return candidates.reduce((a,b)=>cost(b)<cost(a)?b:a)
}
// Independent call-and-response phrases for the practice changes. Negative slots are rests.
const shapes=[
  [1,-1,2,3,1,2,-1,0], [3,2,1,-1,0,-1,-1,-1],
  [-1,0,1,2,3,-1,2,1], [2,-1,-1,1,3,-1,-1,-1],
  [0,1,-1,2,1,-1,3,2], [1,-1,0,1,-1,2,3,-1],
  [-1,2,1,0,3,1,2,-1], [1,-1,-1,0,-1,-1,-1,-1]
]
export function buildScore(id,key){
  const preset=scores[id]
  const shift=mod(key-preset.key+5)-5
  const bars=[],beats=[]
  let previous, lastPitch=68
  for(const [i,bar] of preset.bars.entries()){
    const symbols=bar.split(' ')
    const slots=[]
    for(const [j,symbol] of symbols.entries()){
      const info=chord(symbol,shift,key,id)
      const len=durations[symbols.length][j]
      info.chordNotes=id==='theme'?changes[i][2].map(n=>n+shift):voiceLead(previous,info.chordNotes)
      previous=info.chordNotes
      const start=beats.length
      const part={...info,start,len,bar:i,section:id==='rhythm'?'AABA'[Math.floor(i/8)]:preset.form}
      slots.push(part)
      for(let k=0;k<len;k++){
        const tick=beats.length,b=tick%4
        let melody
        if(id==='theme')melody=changes[i][3].slice(b*2,b*2+2).map(n=>transpose(n,shift))
        else melody=shapes[i%shapes.length].slice(b*2,b*2+2).map(index=>{
          if(index<0)return null
          const pc=info.root+info.degrees[index]
          const around=Math.round((lastPitch+68)/2)
          let n=register(pc,around-5)
          if(n>78)n-=12
          if(n<60)n+=12
          lastPitch=n
          return n
        })
        beats.push({part,b,tick,offset:k,melody})
      }
    }
    bars.push(slots)
  }
  for(const pulse of beats){
    const {part,offset,b}=pulse
    pulse.next=beats[(part.start+part.len)%beats.length].part
    if(id==='theme')pulse.walk=changes[part.bar][1][b]+shift
    else if(!offset)pulse.walk=part.bass
    else if(offset===part.len-1){
      const dest=pulse.next.bass
      pulse.walk=dest+(dest>part.bass?-1:1)
    }else pulse.walk=register(part.root+part.degrees[offset],35)
  }
  return {id,key,shift,preset,beats,bars}
}

// The free keyboard transposes as one unit. Only follow mode changes with each chord.
export function pitches(score,pulse,follow=false,bass=false){
  const {part}=pulse
  if(follow){
    const base=bass?part.bass:register(part.root,56)
    return Array.from(padKeys,(_,i)=>base+part.degrees[i%4]+12*Math.floor(i/4))
  }
  const base=register(score.key,bass?31:55)
  return Array.from(pianoKeys,(_,i)=>base+i)
}
