// Sprite units are individual pixels. All parts face right before mirroring.
const ink = '#3d2630'
const colors = {
  X: ink, B: '#79503d', b: '#a35936', h: '#6a372e', R: '#cd492e', r: '#f57832',
  o: '#ff9e3a', y: '#ffce60', Y: '#fff080', W: '#fffdf1', w: '#ffedc5', e: '#ffc88b',
  P: '#ff917b', p: '#ffbda2', L: '#abe042', G: '#68af37', g: '#34874a', f: '#196041',
  D: '#244573', C: '#3385c1', c: '#5dcde2', i: '#a1edee', v: '#82507a', V: '#e1768d',
  A: '#82422f', a: '#b4663a', k: '#db8c47', K: '#f4af5b', t: '#cba998', n: '#95a1bb',
  j: '#e5d7cd', S: '#fff6db', u: '#ffd679', l: '#e7a842', z: '#df513b', Z: '#ff7250'
}

function canvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

// Compact pixel rows for articulated parts, instruments and inventory icons.
function stamp(ctx, grid, x, y, outline = false) {
  const rows = grid.trim().split(/\s+/)
  if (outline) {
    ctx.fillStyle = ink
    rows.forEach((line, v) => {
      for (let u = 0; u < line.length; u++) {
        if (line[u] !== '.') {
          ctx.fillRect(x+u-1, y+v, 3, 1)
          ctx.fillRect(x+u, y+v-1, 1, 3)
        }
      }
    })
  }
  rows.forEach((line, v) => {
    for (let u = 0; u < line.length; u++) {
      const c = colors[line[u]]
      if (c) {
        ctx.fillStyle = c
        ctx.fillRect(x+u, y+v, 1, 1)
      }
    }
  })
}

const icons = {
  piano: `
    BBBBBBBBBBBBBBBBB
    BahhhahhhhhahhhaB
    BWWXWWXWWWXWWXWWB
    BWWXWWXWWWXWWXWWB
    BWWXWWXWWWXWWXWWB
    BWWXWWXWWWXWWXWWB
    BWWtWWtWWWtWWtWWB
    BWWtWWtWWWtWWtWWB
    BjjBjjBjjjBjjBjjB
    aBBBBBBBBBBBBBBBa`,
  bass: `
    ......yy...
    .....yyy...
    .....hA....
    ....yAAy...
    .....BA....
    .....BA....
    .....Bk....
    ...aaBkaa..
    ..kkkBkoka.
    ..kKkBkooa.
    ...kaWkaa..
    ...kaWkea..
    ..kKkWookb.
    .kKakWoAorb
    .kKakWoAorb
    .akkkhyorrb
    ..aakyhrrb.
    ....bbb....
    .....B.....`,
  drums: `
    .kk.........ky
    ..yk.......ky.
    ...yk.....ky..
    ....yk...ky...
    ..iiiikikyii..
    .iWWWWWkWWWWi.
    iWWWWWWWWWWWWi
    .iiicccccciii.
    .zRzRzRzRzRzR.
    .zWzRzWzRzWzR.
    .zjzRzjzRzjzR.
    .zzRRzzRRzzRR.
    .ccciiiiiiicc.
    ...nnnnnnnn...`,
  conga: `
    ..www.........
    .wWWWw...www..
    wwwwwww.wWWWw.
    BBBBBBBwwwwwww
    ryrZrZrBBBBBBB
    rBrZrBryoyoyoy
    rBrZrBryBoyBoy
    rrrZrrRyooyooo
    .rrZrR.yooyooo
    .rrZrR..ooyoo.
    .rrZrR..ooyoo.
    .brZrb..ooyoo.
    .BBBBB..BBBBB.`,
  guitar: `
    ..............yo.
    ............oyyo.
    ............oyyo.
    ...........hB.o..
    ..........hB.....
    .........hB......
    ......oohBo......
    .....oyhBoo......
    ..oyyyhBooo......
    .oyyyXXyyor......
    oyyoBXXyor.......
    oyoyyyyor........
    .oyyyyor.........
    ..oooor..........`,
  vibes: `
    .cc.........cc..
    .cc.........cc..
    ...k.......k....
    ....k.....k.....
    ................
    yy.yy.yy.yy.yy.y
    ww.ww.ww.ww.ww.w
    ro.ro.ro.ro.ro.r
    BBBBBBBBBBBBBBBB
    .c..c..c..c..c..
    .C..C..C..C..C..
    .C..C..C..C..D..
    .C..C..C..D.....
    .C..C..D........
    .D..D...........`,
  apple: `
    ........AB..gggg.
    .........B.gLLLg.
    .........BAgGgg..
    ....RRR..AARRR...
    ..RZZZZRRAZZZZR..
    .RZWWZZZZZZZZzzR.
    .ZWZZZZZZZZZZzzR.
    .ZWWZZZZZZZZzzzh.
    .ZZZZZZZZZZzzzzh.
    .zZZZZZZZZzzzzRh.
    .RzzZZZZzzzzzRRh.
    ..RzzzzzzzzRRRh..
    ..hRzzzzzzzRRRh..
    ...hRRRzRzRRRh...
    ....hhh...hhh....`,
  book: `
    ....AAA.......AA....
    ..AAwwwAA...AAwwAA..
    .AwWWWWwwAAAwWWWWaA.
    .AwWWWWWWwAwWWWWWwa.
    aAwWtttWWwAwWGGWgwaA
    aAwWWWWWWwAwWgGGWwaA
    bAwWttttWwAwWWgWWwaA
    bAwWWWWWWwAwWWWWWwaA
    bAwWtttWWwAwWtttWwaA
    bAwwwwwwwwewwwwwwwaA
    bAeeeeeeewAweeeezeeA
    RAbbbbbAAwAwAAbbzzAA
    hRRRRRRRRAAARRRRzzRh
    .hhhhhhhhhhhhhhhz.z.`,
  sax: `
    .XXhhh.............
    ....yll............
    ......yo...........
    ......yul..........
    ......aYol...rYYYYY
    .......YYl...looooy
    ......WWll....yYol.
    ........Yyo...yYol.
    .......WWll...yYol.
    .........Yol..yYol.
    ........WWll..yYol.
    ..........YyloYYol.
    ..........yYYWYoob.
    ..........looooob..
    ...........bbbbb...`,
  puzzle: `
    ......gggg.......
    .....gLYLLG......
    .....gLYLLG......
    ......gLLG.......
    .gLLLLLLLLLLg....
    .gLYYYLLLLLLG....
    .gLYLLLLLLGLG.gg.
    .gLLLLLLLLLGGGLLG
    .gLLLLLLLLLLGLLLG
    .gLGGLLLLLLLGGGGg
    .gGggGGLLLLGg.ff.
    .gLLggGLLLGGg....
    .gLLLGLLLGGGg....
    .gGGGGGGGGGGg....
    .fffffffffff.....`,
  day: `
    .......o.......
    ..o....y....o..
    ...y.......y...
    ......yyy......
    .....yYYYy.....
    ....yYWWYYo....
    ....yYWYYyo....
    oy..yYYYYyo..yo
    ....oyYYyyo....
    ....oyyyyo.....
    .....oooo......
    ...y.......y...
    ..o....y....o..
    .......o.......`,
  dusk: `
    .......o.......
    ..r....y....r..
    ...y.......y...
    ......yyo......
    ....yyyyyyo....
    ....Yyyyyyo....
    ry.yyyyyyyyo.yr
    ...ooooooooo...
    ..rrrrrrrrrrr..
    ccccccccccccccc
    ...iiiiyyii....
    ..CCCiyyiiCC...
    .....iiyii.....`,
  night: `
    .....YYY......
    ...YYy......Y.
    ..YYy......YYY
    .Yyy........Y.
    .Yyy..........
    YYYy..........
    YYYyo.........
    YYYyyo.......y
    yYYYyyo.....yy
    .yYYyyyoooyyy.
    .oyYYyyyyyyo..
    ..oyyyyyyyo...
    ....ooooo.....`,
  mute: `
    ......B..........
    .....BB..........
    ....BtB..........
    ...BwtB...h...h..
    BBBwwtB....h.h...
    BwwwwtB.....h....
    BwwwttB....h.h...
    BBttttB...h...h..
    ...BBtB..........
    .....BB..........
    ......B..........`,
  sound: `
    ......B......f..
    .....BB.......f.
    ....BeB...f...f.
    ...ByeB....f...f
    BBBwyeB....f...f
    BwwyyeB....f...f
    BwwyyeB....f...f
    BBeyeeB...f...f.
    ...BeeB.......f.
    .....BB......f..
    ......B.........`,
  help: `
    ..ggggg..
    .gLLLLLG.
    gLGgggLLG
    gG....GLG
    .....gLGg
    ....gLGg.
    ...gLGg..
    ...ggg...
    .........
    ...GGG...
    ...ggg...`,
  back: `
    .....B........
    ....BB........
    ...ByB........
    ..BuyBBBBBBBB.
    .BuyyyyyyyyyyB
    ByyyyyyyyyyyoB
    .ByoooBBBBBBB.
    ..ByoB........
    ...BoB........
    ....BB........
    .....B........`,
  close: `
    BB.....BB
    BRB...BRB
    .BRB.BRB.
    ..BRBRB..
    ...BRB...
    ..BRBRB..
    .BRB.BRB.
    BRB...BRB
    BB.....BB`,
  heart: `
    .zzz...zzz.
    zWWWz.zZZZz
    zWZZZzZZZZz
    zZZZZZZZZZz
    zZZZZZZZZzz
    .zZZZZZZzz.
    ..zZZZZzz..
    ...zZZzz...
    ....zzz....
    .....z.....`,
  note: `
    .........yy
    ......yyyyy
    ...yyyyy.yy
    ...yy....yy
    ...yy....yy
    ...yy..yyyy
    ...yy.yyyyy
    .yyyy.yyyy.
    yyyyy......
    yyyy.......`,
  sprout: `
    ...........ffggggf
    .fffff....fgLLLLgf
    fgLLLLgf.fgLLGGggf
    fGggLLLgfLLggggff.
    .fGggggLgGgffff...
    ..fffffgGgf.......
    ......fgf.........
    ......fgf.........`,
  star: `
    ....y....
    ....Y....
    ...YWY...
    ..YWWWY..
    yYWWWWWYy
    ..YWWWY..
    ...YWY...
    ....Y....
    ....y....`
}

const iconCache = new Map()
export function icon(name) {
  if (!iconCache.has(name)) {
    const rows = icons[name].trim().split(/\s+/)
    const c = canvas(Math.max(...rows.map(r=>r.length))+2, rows.length+2)
    stamp(c.getContext('2d'), icons[name], 1, 1, true)
    iconCache.set(name, c)
  }
  return iconCache.get(name)
}
export function paintIcon(el, name) {
  const img = icon(name)
  el.width = img.width
  el.height = img.height
  el.getContext('2d').drawImage(img, 0, 0)
}

// Pixel lettering drawn on a small canvas so the title is consistent across OS fonts.
const kana = [
  `......XXX...... ......XXX...... .....XXX....... .XXXXXXXXXXXX.. .XXXXXXXXXXXX.. .....XXX....... ....XXX........ XXXXXXXXXXX.... XXXXXXXXXXX..XX ....XXX.....XXX ....XXX.....XXX ....XXX.....XXX ....XXXX...XXX. .....XXXXXXXX.. ......XXXXXX...`,
  `..........XX.XX ..........XX.XX ...........XX.X ..XXXXXXXX..... ..XXXXXXXX..... .......XXX..... ......XXX...... ............... ..XX........... .XXX........... XXX............ XXX.........XX. .XXXX.....XXXX. ..XXXXXXXXXXXX. ....XXXXXXXX...`,
  `...........XX.XX .XXX.......XX.XX .XXX........XX.X .XX..XXXXXXXX... XXX..XXXXXXXX... XXX......XX..... XXX......XX..... XXX..XXXXXXXXX.. XXX..XXXXXXXXX.. XXX......XXX.... XXX...XXXXXX.... XXX..XXXXXXXXX.. XXX.XXX..XX.XXX. XXX..XXXXXX..XX. .XX...XXXX......`,
  `......XXX...... ......XXX...... .....XXX....... .....XXX....... ....XXX........ ....XXX........ ...XXXXX....... ...XXXXXX...... ..XXX..XXX...XX ..XXX..XXX...XX .XXX...XXX..XXX .XXX...XXX..XXX XXX....XXX.XXX. XXX.....XXXXX.. XX.......XXX...`,
  `............... ............... .....XXXXX..... ...XXXXXXXXX... ..XXX..XX.XXX.. .XXX...XX..XXX. XXX....XX...XXX XXX...XXX...XXX XXX...XX....XXX XXX..XXX....XXX XXX..XX....XXX. .XXXXXX...XXXX. ..XXX....XXXX.. .........XXX... ...............`,
  `........XX........ ........XX........ ..XXXXXXXXXXXXXX.. ..XXXXXXXXXXXXXX.. .....XXXXXXX...... ...XXX..XX.XXXX... .XXXX...XX...XXXX. ....XX......XX.... ....XX......XX.... XXXXXXXXX.XXXXXXXX XXXXXXXXX.XXXXXXXX ...XXX.....XXXX... ..XXXXX....XXXX... .XXXXXXX..XX.XXX.. XX.XX.XXXXX..XXXX. X..XX...X....XX.XX ...XX........XX..X`
]

const capitals = {
  M:'10001 11011 10101 10101 10001 10001 10001',
  O:'01110 10001 10001 10001 10001 10001 01110',
  G:'01111 10000 10000 10111 10001 10001 01111',
  B:'11110 10001 10001 11110 10001 10001 11110',
  N:'10001 11001 11001 10101 10011 10011 10001',
  F:'11111 10000 10000 11110 10000 10000 10000',
  R:'11110 10001 10001 11110 10100 10010 10001',
  E:'11111 10000 10000 11110 10000 10000 11111',
  S:'01111 10000 10000 01110 00001 00001 11110',
  T:'11111 00100 00100 00100 00100 00100 00100'
}
export function drawLogo(c, night=false) {
  c.width=260
  c.height=66
  const ctx=c.getContext('2d')
  const letter=canvas(c.width,c.height)
  const g=letter.getContext('2d')
  const points=[]
  kana.forEach((glyph,j)=>{
    const x=[19,55,90,128,164,201][j],y=[12,10,10,11,14,9][j]
    glyph.split(' ').forEach((row,i)=>{
      for (let k=0;k<row.length;k++) if (row[k]==='X') points.push([x+2*k,y+2*i])
    })
  })
  for (const [r,d,color] of [[3,4,'#46291e'],[3,0,'#46291e'],[1,3,'#9a5028'],[1,1,'#814327'],[0,2,'#e6993c'],[0,0,'#fff8d8']]) {
    g.fillStyle=color
    points.forEach(([x,y])=>{
      g.fillRect(x-r,y+d-Math.max(0,r-1),2+r*2,2+Math.max(0,r-1)*2)
      g.fillRect(x-Math.max(0,r-1),y+d-r,2+Math.max(0,r-1)*2,2+r*2)
    })
  }
  g.fillStyle='#fffef0'
  points.forEach(([x,y])=>{if(y<25)g.fillRect(x,y,2,2)})
  ctx.drawImage(letter,0,0)
  ctx.drawImage(icon('sprout'),202,0)
  ctx.drawImage(icon('star'),4,22)
  ctx.drawImage(icon('star'),244,13)
  ctx.drawImage(icon('star'),240,36,7,7)
  const caption='MOGOBON FOREST'
  const foreground=night?'#fff4b4':ink
  const shade=night?'#081536':'#ffedc5'
  ;[...caption].forEach((ch,k)=>{
    const gl=capitals[ch]
    if(!gl) return
    gl.split(' ').forEach((row,y)=>{
      for(let x=0;x<5;x++)if(row[x]==='1'){
        ctx.fillStyle=shade
        ctx.fillRect(76+8*k+x,57+y,1,1)
        ctx.fillStyle=foreground
        ctx.fillRect(76+8*k+x,56+y,1,1)
      }
    })
  })
  for(const x of [44,191]){
    ctx.fillStyle=foreground
    ctx.fillRect(x,59,25,1)
    ctx.fillRect(x===44?x:x+22,58,3,3)
  }
}

const sprites = new Map()
export function critter(species, frame = 0, blink = false, happy = false) {
  const key = [species,frame,blink,happy].join('/')
  if (sprites.has(key)) return sprites.get(key)
  const c = canvas(42,35)
  const ctx = c.getContext('2d')
  const draw=(x,y,shape)=>stamp(ctx,shape,x,y,true)
  const mark=(x,y,shape)=>stamp(ctx,shape,x,y)
  const dot=(x,y,w,h,color)=>{
    ctx.fillStyle=colors[color]
    ctx.fillRect(x,y,w,h)
  }
  const step = [0,1,0,-1][frame]
  const bob = Math.abs(step)
  const eye = (x,y,small=false)=>{
    if(happy) mark(x-1,y, '.XX. X..X')
    else if(blink) dot(x,y+1,small?2:3,1,'X')
    else {
      dot(x,y,2,small?2:3,'X')
      if(!small)dot(x,y,1,1,'W')
    }
  }
  const legs=(a,b,y,color)=>{
    const foot=color+color+color+color
    for(const [pos,dir] of [[a,1],[b,-1]]){
      draw(pos+step*dir,y-Math.max(0,step*dir),foot+' '+foot+' '+foot)
    }
  }
  if(species==='fox'){
    draw(2,13+step,`
      WWw.............
      WWWww...........
      .WWWWWwo........
      .wWWWWowoo......
      .wWWWooooooo....
      ..wWoooyyyooo...
      ..wwooyoooooor..
      ..ewooooooooorr.
      ...ooooooorrrrr.
      ...rooorrrrrrrrr
      ....rrrrrrrRRRRR
      .....rRRRRRRRbb.
      .......bbbbbb...`)
    legs(14,24,28,'h')
    draw(11,18-bob,`
      .....ooooooo....
      ...oyyyooooooo..
      ..oyyooooooooor.
      .oyoooooooooorrr
      .oooooooooorrwww
      oooorroooorwwwww
      oooorroooorwwwwe
      rooorrooorowwwe.
      .rrrroooorowwe..
      ..bbroooorbbe...
      ...bbrrrrbb.....`)
    draw(15,21-bob,'ggGGGLLGGGGG.. .Gggggggggggg. ..gggffGGggf.. ..gg....gff... .fg...........')
    const y=4-bob
    draw(17,y,`
      .h...............hh.
      .hh.............hhh.
      .hoo...........oohh.
      .rooo.........ooorr.
      .roWoooyyyyyyooWorr.
      .roPPoyyyoooooPWWor.
      .roPoyyooooooooPeor.
      ..ooyyooooooooooor..
      .ooyyoooooooooooor..
      .oyooooooooooooooor.
      .ooooooooooooooooor.
      rooooooooooooooooor.
      roooooooooooooooooor
      rWwooooooooooooowWWr
      WWwwwoooowwwwoowWWWW
      .WWWwwwwWWWWWwwWWWW.
      ..wWWWWWWWWWWWWWWw..
      ....wWWWWWWWWWWw....
      ......ewwwwwwe......`)
    eye(23,y+10)
    eye(32,y+10)
    dot(20,y+13,3,1,'P')
    dot(34,y+13,2,1,'P')
    mark(27,y+13,'XXX .X. X.X')
  } else if(species==='bear'){
    legs(14,24,28,'A')
    draw(12,16-bob,`
      .....aaaaaaa....
      ...aaakkkkkkaa..
      .aaakkkkkeekkka.
      .aakkkkeeeeeeeka
      aakkakeewwwwweek
      aakkakewwwwwwwea
      aakkakewwwwwwwee
      AakaaAwwwwwwwwea
      .aaaAewwwwwwwwea
      .Aaaakewwwwwwwea
      ..Aaaakeeeeeeeka
      ...Aaaakkkkkkaa.
      ....AAAaaaaaAA..`)
    draw(13,21-bob,'zZZZZZZZZZZZZZZz. .RzzzzzzzzzzzzzR. .RRRzzzzzzzzzRR.. .zR..RRRRRRR..... zZz.............. RR...............')
    const y=4-bob
    const ear=`.akkkk. akKKKka kkaaaak kahPPak kahhhaa .aaaaa.`
    draw(11,y,ear)
    draw(27,y,ear)
    draw(11,y+2,`
      ........kkkkkk........
      .....kkKKKKKKKkkk.....
      ...kkKKKKkkkkkkkkkk...
      ..kKKKkkkkkkkkkkkkka..
      ..kKKkkkkkkkkkkkkaaa..
      .kKkkkkkkkkkkkkkkkaaa.
      .kkkkkkkkkkkkkkkkkaaa.
      .kkkkkkkkkkkkkkkkkaaa.
      kkkkkkkkkkkeeeekkkkaaa
      kkkkkkkkkeewwwweekkkaa
      akkkkkkkewwwwwwwwekaaA
      .aakkkkkewwwwwwwweaaA.
      ..aaakkkeewwwwwwweaA..
      ....aaaaaeeeeeeeaa....
      .......aaaaaaaa.......`)
    eye(18,y+8)
    eye(28,y+8)
    dot(15,y+11,3,1,'P')
    dot(30,y+11,2,1,'P')
    mark(22,y+10,'XXXX .XX. .X.. X.X.')
    if(happy)draw(8,15,'..kk. .kKkk kkkaa .aa..')
  } else if(species==='rabbit'){
    draw(8,23-bob,'..WW.. .WWWW. WWWWWW .WWWWj ..jjj.')
    legs(15,21,28,'j')
    draw(13,19-bob,`
      ....WWWWWWW.
      ..WWWWWWWWWW
      .WWWWWWwwWWW
      .WWWWWWwwWWW
      WWWWWWWwwWWW
      WWWWWWWwwWWj
      WWWWWWWwwWjj
      jWWWWWjwwwj.
      .jWWWWjwwj..
      ..jjjjjjj...`)
    const y=1-bob
    draw(15-step,y+1,`
      .WW..
      WWWW.
      WppW.
      WPPWW
      WPPWW
      WPPWW
      WPPWW
      WppWW
      .WWWj
      .WWjj`)
    draw(25+step,y,`
      ..WW.
      .WWWW
      .WppW
      WWPPW
      WWPPW
      WWPPW
      WWPPW
      WWppW
      jWWWW
      jWWW.
      .WWW.`)
    draw(14,y+9,`
      ......WWWWWW......
      ...WWWWWWWWWWWW...
      ..WWWWWWWWWWWWWW..
      .WWWWWWWWWWWWWWWW.
      .WWWWWWWWWWWWWWWW.
      .WWWWWWWWWWWWWWWW.
      WWWWWWWWWWWWWWWWWW
      WWWWWWWWWWWWWWWWWW
      WWWWWWWWWWWWWWWWWW
      jWWWWWWWWWWWWWWWWj
      .jWWWWWWWWWWWWWWj.
      ...jjWWWWWWWWWjj..
      .....jjjjjjjj.....`)
    eye(19,y+14)
    eye(27,y+14)
    dot(16,y+17,3,1,'P')
    dot(29,y+17,2,1,'P')
    mark(22,y+16,'.VV. .XX. X..X')
    mark(18,y+21,'...v...v. ..VvV.VvV ..VVzVvVV ..vvzVvvv')
  }
  else if(species==='squirrel'){
    draw(4,9+step,`
      ....kkkkkk......
      ..kkKKKKKKkk....
      .kKKkkkkkkkkk...
      kKKkkkaaaakkkk..
      kKkkaahhhhaakk..
      kkkkahhkkkhakk..
      kkkahakKKkkahk..
      kkkaakKKkkkaak..
      akkkakkkkaaaak..
      akkkkakaaaaak...
      Aakkkaahhhhh....
      .Aakkkah........
      .Aakkkkah.......
      ..Aakkkkah......
      ..Aakkkkkkah....
      ...Aakkkkkkka...
      ....Aaaakkkkkaaa
      ......Aaaaaaaaaa
      .........AAAAAAA`)
    legs(17,26,28,'a')
    draw(14,18-bob,`
      ........kkkkk..
      ......kkkekeka.
      ....kkkkeewwea.
      ...kkkkewwwwwwa
      ..kkkkeewwwwwwa
      .kkkkkeewwwwwwk
      akkkkkeewwwwwwe
      akkkkkaewwwwwwe
      aakkkkaewwwwwea
      .aaakkkaeeeeeaa
      ..Aaaaaaaakkka.
      ...AAAaaaaaaA..`)
    const y=5-bob
    draw(18,y,`
      .aa........aa....
      .kka......akka...
      .kPka.kkkkakPka..
      .aPkkKKKKkkkPka..
      .kkKKkkkkkkkkka..
      .kKKkkkkkkkkkka..
      .kkkkkkkkkkkkkka.
      .kkkkkkkkkkkkkka.
      .kkkkkkkkkkkkkka.
      aaekkkeeekkkeeeaa
      eeeeeeewwwweeeeew
      ewwwwwwwwwwwwwwwe
      .eewwwwwwwwwwwwe.
      ...eeeeeeeeeee...
      ......aaaaa......`)
    eye(23,y+7,true)
    eye(31,y+7,true)
    mark(27,y+9,'XX .X')
    dot(20,y+9,2,1,'P')
    draw(27,20-bob,'...A.. .BBaB. BaaaBB .Kyko. .kkoA. ..oA..')
    draw(24,21-bob,'.kk kkK akk')
  } else if(species==='bird'){
    const y=13-bob
    legs(20,25,27,'o')
    draw(7,y+7,'C............. CCci.......... DCCCCCC....... .DCCcccCC....D ..DDDDCCCCCDDD ....DDDDDDDDD.')
    draw(13,y+4,`
      ....cccccccc...
      ...ciccccccic..
      ..ccccccciiiic.
      .CccccciiWWWwii
      .CccccciWWWWWWi
      CCcccciWWWWWWWW
      DCCCcciWWWWWWWW
      .DDCCCiwWWWWWWw
      ...DDCCiwwwwww.
      ......DDiiiii..`)
    draw(18,y-2,`
      .cc...........
      ..Cic.ccc.....
      ..iccciiiii...
      .ciiiiiiiicc..
      .ciiicccccccc.
      ciiicccccccccc
      cicccccccccccc
      cccccccccccccc
      Cccccccccccccc
      .CcccciiiWWiii
      ..CCCiiiWWWWWW
      ....CiiWWWWWW.`)
    draw(31,y+5,'yy. yyo oo.')
    eye(27,y+3)
    dot(23,y+6,3,1,'P')
    draw(11,y+5,frame===1 || frame===3 ?
      'CC....... CCC...... Dccci.... DCccci... .DCccci.. ..DCccci. ...DCCCC. ....DDDDC' :
      '.....cccc. ...ccciccc ..ciiicccC .cciccccCC CCCCCCCCD. DDDDDDDD..')
  } else if(species==='duck'){
    const y=12-bob
    draw(10,y+7,`
      W..............
      WWW............
      .WWWWWWWWWWWWj.
      .WWWWWWWWWWWWWj
      .WWWWWWWWWWWWWW
      .WWWWWWWWWWWWWW
      ..jWWWWWWWWWWWW
      ...jWWWWWWWWWWj
      ....jjWWWWWWWjj
      ......jjjjjj...`)
    draw(21,y-1,`
      ....WWWWW...
      ..WWWWWWWW..
      .WWWWWWWWWW.
      .WWWWWWWWWW.
      WWWWWWWWWWWW
      WWWWWWWWWWWW
      WWWWWWWWWWWW
      jWWWWWWWWWWj
      .jWWWWWWWWj.
      ..jWWWWWWj..
      ..WWWWWWWw..
      ..WWWWWWWW..
      ..WWWWWWWWj.
      ..WWWWWWWWj.
      ..WWWWWWWj..`)
    mark(21,y+9,'WWWW WWWW WWWW WWWW WWWW .WWW')
    draw(31,y+5,'yyy.. ooooo rrrr.')
    eye(27,y+3)
    dot(24,y+6,3,1,'P')
    draw(13,y+10+step,'......WWW. .WWWWWWWWW WWWWWWWWWW .jWWWWWWWj ..jjjjjjj.')
  }
  sprites.set(key,c)
  return c
}

export function portrait(ctx, type, frame=0, blink=false, happy=false, dir=1) {
  ctx.clearRect(0,0,42,35)
  ctx.save()
  if(dir<0){ctx.translate(42,0);ctx.scale(-1,1)}
  ctx.drawImage(critter(type,frame,blink,happy),0,0)
  ctx.restore()
}
