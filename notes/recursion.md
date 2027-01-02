tags: [グラフ, 振り返り]
---
# 再帰

[ABC450 C - Puddles](https://atcoder.jp/contests/abc450/tasks/abc450_c) で、外周まで潜ったはずなのに、根に戻ると `perimeter` が `False` のままだった。

子で計算して `return` したところで、親にも結果が反映されたつもりになっていた。**子は値を返していた。親がその値を捨てていた。**

## 図で考える

例えば、白マスを A から DFS で探索し、C だけが最外周にあるとする。

「次へ」で青枠の頂点が移動する。行きがけは親から子へ潜り、**帰りがけに子から親へ情報が集約される。** 途中で「戻り値を捨てる」に切り替えると、同じ時点での違いを確認できる。

<style>
#rec-demo{max-width:490px;margin:1em auto;padding:12px;border:1px solid #cbd5e1;border-radius:14px;background:#f8fafc;color:#19334d;font:15px/1.5 system-ui,sans-serif}
#rec-demo .bar{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
#rec-demo button{font:inherit;font-size:14px;border:1px solid #bacadd;border-radius:8px;background:white;color:#19334d;cursor:pointer;padding:9px 10px;touch-action:manipulation}
#rec-demo button[aria-pressed=true],#rec-next{background:#2563eb!important;color:white!important;border-color:#2563eb!important}
#rec-demo button:disabled{opacity:.42;cursor:default}
#rec-demo svg{display:block;width:100%;max-width:400px;margin:6px auto}
#rec-msg{min-height:4.6em;margin:8px 0}
#rec-eq{background:white;padding:8px;border-radius:8px;font:clamp(12px,3.6vw,16px)/1.8 monospace;white-space:pre-wrap}
</style>
<div id="rec-demo">
<div class="bar"><button type="button" aria-pressed="true">戻り値を集約</button><button type="button" aria-pressed="false">戻り値を捨てる</button></div>
<svg viewBox="0 0 340 222" role="img" aria-label="DFS 木"></svg>
<div id="rec-eq"></div>
<div id="rec-msg" aria-live="polite"></div>
<div class="bar"><button type="button">← 戻す</button><button type="button" id="rec-next">次へ →</button><button type="button">最初から</button></div>
</div>
<script>
(function(){
  const root=document.getElementById('rec-demo');
  const [merge,drop,prev,next,reset]=root.querySelectorAll('button');
  const svg=root.querySelector('svg');
  let i=0, keep=true;
  function draw(){
    const vals={A:keep&&i>=4,B:keep&&i>=3,C:true,D:false};
    const names=['A','B','C','B','A','D','A'];
    const label=v=>v?'True':'False';
    const steps=['各頂点には、自分自身が外周にあるかを書いた。C だけが True。','A から B に潜る。A は B の結果を待つ。','B から C に潜る。C には子がいないので、自分の True を返す。',keep?'C → B　B は自分の False と C の True を統合する。':'C → B　C は True を返したが、B は受け取らず False のまま。',keep?'B → A　今度は B が子として True を返す。A も True になる。':'B → A　B が返すのは False。C の True はもう届かない。','A から D に潜る。D には子がいないので、自分の False を返す。',keep?'D → A　False を受け取っても A は True のまま。外周を含むので数えない。':'D → A　A は False のまま。外周を含む領域を誤って数えてしまう。'];
    let html='';
    function edge(x,y,u,v,tx,ty,down,up,child){
      const back=i>=up, active=i===down||i===up;
      if(back){[x,u]=[u,x];[y,v]=[v,y]}
      const color=active?'#2563eb':back?'#475569':'#94a3b8';
      const angle=Math.atan2(v-y,u-x)*180/Math.PI;
      html+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+(active?3:2)+'"/><path transform="translate('+u+' '+v+') rotate('+angle+')" d="M0 0L-10 -5V5Z" fill="'+color+'"/>';
      if(back)html+='<text x="'+tx+'" y="'+ty+'" fill="'+color+'">'+label(vals[child])+'</text>';
    }
    edge(145,42,88,89,83,62,1,4,'B');
    edge(195,42,252,89,257,62,5,6,'D');
    edge(83,129,83,178,117,159,2,3,'C');
    for(const [n,x,y] of [['A',170,22],['B',83,109],['D',257,109],['C',83,198]]){
      html+='<rect x="'+(x-60)+'" y="'+(y-18)+'" width="120" height="36" rx="10" fill="'+(vals[n]?'#ccfbeb':'#e2e8f0')+'" stroke="'+(names[i]===n?'#2563eb':'none')+'" stroke-width="3"/><text x="'+x+'" y="'+(y+5)+'" fill="'+(vals[n]?'#065f46':'#334155')+'">'+n+'：'+label(vals[n])+'</text>';
    }
    svg.innerHTML='<g font-size="15" font-weight="600" text-anchor="middle">'+html+'</g>';
    svg.setAttribute('aria-label',Object.keys(vals).map(n=>n+' '+label(vals[n])).join(', '));
    const b=i<3?'False':keep?'False ∨ True = True':'False（True を破棄）';
    const a=i<4?'False':keep?'False ∨ True'+(i===6?' ∨ False':'')+' = True':'False（戻り値を破棄）';
    root.querySelector('#rec-eq').textContent='B：'+b+'\nA：'+a;
    root.querySelector('#rec-msg').textContent=i+' / 6　'+steps[i];
    prev.disabled=reset.disabled=i===0; next.disabled=i===6;
    merge.setAttribute('aria-pressed',String(keep));drop.setAttribute('aria-pressed',String(!keep));
  }
  merge.onclick=()=>{keep=true;draw()};drop.onclick=()=>{keep=false;draw()};
  prev.onclick=()=>{i--;draw()};next.onclick=()=>{i++;draw()};reset.onclick=()=>{i=0;draw()};
  draw();
})();
</script>

C は自分の情報を返すだけ。B は C の情報と自分の情報を統合して、A に返す。

- B は `False ∨ True = True`
- A は `False ∨ True ∨ False = True`

A にとって B は子で、C にとって B は親。**B が親として受け取った情報を、今度は子として返す。** これを繰り返すと、C の情報が根の A まで届く。

## どこで情報が消えたか

自分のコードでは、B から C を呼び出したところで終わっていた。

```python
dfs(nx, ny)
```

C が `True` を返すと、B の側ではどうなるか。呼び出しを戻り値に置き換えてみる。

```python
perimeter = False  # B 自身は外周にいない
True               # C の戻り値
return perimeter   # False
```

呼び出しごとに `perimeter` は別の変数だ。共有している `seen` には訪問の記録が残るので、探索はできているのに、結果だけが根に届かない。

そこで、親が子の戻り値を使って自分の変数を更新する。

```python
perimeter |= dfs(nx, ny)
```

ここで `perimeter = dfs(nx, ny)` と代入するだけだと、A が B から受け取った `True` を最後の D の `False` で上書きしてしまう。

## 子では何をするのか

B は C にとっては親で、A にとっては子。どの頂点でも、やることは同じだった。

**自分自身と、そこから新たに探索した白マスの中に、外周のマスが一つでもあるかを返す。**

```python
def dfs(x, y):
    seen[x][y] = True
    # 子がいなければ、自分自身の判定が答え
    perimeter = x == 0 or x == H-1 or y == 0 or y == W-1

    for dx, dy in DIR_4:
        nx, ny = x + dx, y + dy
        if not (0 <= nx < H and 0 <= ny < W):
            continue
        if S[nx][ny] == "." and not seen[nx][ny]:
            perimeter |= dfs(nx, ny)

    return perimeter
```

根まで戻れば、連結成分全体の結果になる。`False` なら、黒マスに囲まれた領域として数えられる。

次に再帰で詰まったら、**子の呼び出しを具体的な戻り値に置き換えてみる。** その一行で、親のどの変数がどう変わるかを確認する。
