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

## 実は演算を変えるだけで色々できる

さっきは C から B に `True` を返した。ここで、**B の下に自分を含めて何頂点あるか**を知りたくなったら、C は何を返せばいいだろう？

C の部分木には C しかいないので、返すのは `1`。B も自分の分を `1` として持っておけば、`1 + 1 = 2` を A に返せる。

<div class="rt-table">
<table>
<thead><tr><th>求めたい情報</th><th>自分の初期値</th><th>子との統合</th></tr></thead>
<tbody>
<tr><td>頂点数</td><td><code>1</code></td><td><code>res += dfs(v)</code></td></tr>
<tr><td>重みの総和</td><td><code>A[u]</code></td><td><code>res += dfs(v)</code></td></tr>
<tr><td>最大値</td><td><code>A[u]</code></td><td><code>res = max(res, dfs(v))</code></td></tr>
<tr><td>条件を満たす頂点が存在するか</td><td><code>P(u)</code></td><td><code>res |= dfs(v)</code></td></tr>
<tr><td>全頂点が条件を満たすか</td><td><code>P(u)</code></td><td><code>res &amp;= dfs(v)</code></td></tr>
</tbody>
</table>
</div>

同じ木で、帰りがけの **C → B、B → A、D → A** だけを取り出してみる。表の `A[u]` は頂点 u の重み。重みは A が 2、B が 4、C が 7、D が 6。条件 P(u) は「重みが奇数」とする。

<style>
.rt-table{overflow-x:auto;margin:1em 0}
.rt-table table{border-collapse:collapse;width:100%;font-size:.92em}
.rt-table th,.rt-table td{border-bottom:1px solid #cbd5e1;text-align:left;padding:8px 5px}
.rt-table td code{white-space:nowrap;font-size:.94em}
.rt-card{max-width:490px;margin:1.2em auto;border:1px solid #cbd5e1;border-radius:14px;background:#f8fafc;color:#18334c;padding:12px;font:15px/1.6 system-ui,sans-serif}
.rt-card .rt-bar{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.rt-card button{border-radius:8px;border:1px solid #b9c9dc;padding:9px 11px;min-height:42px;font:14px system-ui,sans-serif;background:white;color:#19334d;cursor:pointer;touch-action:manipulation}
.rt-card button[aria-pressed=true],.rt-card .rt-next{background:#1d4ed8;color:white;border-color:#1d4ed8}
.rt-card button:disabled{opacity:.42;cursor:default}
.rt-card svg{display:block;width:100%;max-width:380px;margin:6px auto}
.rt-card .rt-line{padding:8px 6px;color:#114e48;background:#e3f5ee;border-radius:8px;text-align:center;font:600 14px/1.6 monospace;overflow-wrap:anywhere}
.rt-card .rt-note{margin:9px 0;min-height:4.8em}
.rt-card .rt-init{text-align:center;font-size:14px;margin-top:8px}
</style>

<div class="rt-card" id="rt-op"></div>

「次へ」を 2 回押して、B が A に返したところで演算を切り替えてみる。

- **頂点数 → 重みの総和**　どちらも足し算。B が返す値は `1 + 1 = 2` から `4 + 7 = 11` に変わる。
- **重みの総和 → 最大値**　初期値は同じ。B が返す値は `4 + 7 = 11` から `max(4, 7) = 7` に変わる。

次に「存在」で最後まで進めてみる。D の `False` を受け取っても、C で見つけた `True` は残る。ここは最初の外周判定とまったく同じ。

`or` や `and` は、左辺だけで結果が決まると右辺の `dfs(v)` を呼ばない。全頂点を訪問したいときは、表のように `|=` や `&=` を使う。

## 一般化すると

$$dp(u)=f(u)\ \oplus\!\!\bigoplus_{v\in\mathrm{children}(u)}\!dp(v)$$

- $f(u)$ は自分自身の情報
- $dp(v)$ は子が集約してきた情報
- $\oplus$ は情報を統合する演算

これが木 DP の基本形の一つ。葉なら子がいないので、自分の情報をそのまま返す。根でだけ答えを使っていたけれど、**帰りがけに各頂点の答えを残しておいたら、何に使えるだろう？**

## 応用 1　部分木の頂点数から HLD へ

今度は C から D までの経路上の重みを足したい。木の上でも、配列の区間和のように扱えないだろうか。

まず、さっきの「頂点数」を各頂点に保存する。A の子を見ると、B 側には 2 頂点、D 側には 1 頂点ある。そこで、大きい B 側を優先して、A のすぐ後ろに並べる。

<div class="rt-card" id="rt-hld"></div>

これが Heavy-Light Decomposition（重軽分解、HLD）の出発点。各頂点で部分木が最大の子を一つ選び、その子への辺を **heavy**、残りを **light** とする。同数ならどれか一つを選ぶ。

1. 帰りがけに部分木のサイズを求め、heavy な子を決める。
2. もう一度 DFS し、行きがけに番号を振る。heavy な子から先に潜る。

この順で並べると、heavy な辺だけでつながる道が配列上で連続する。例えば **B → A → D** は、配列で B と D の間をそのまま足すと、通らない C まで入ってしまう。図で経路を切り替えて、どこで区間を分けるか見てみよう。

### なぜ少ない区間で済むのか

light な辺で親から子に下りると、子の部分木のサイズは親の半分未満になる。選ばれた heavy な子も、それ以上のサイズを持つからだ。

したがって根までに通る light な辺は $O(\log N)$ 本。任意の 2 頂点間も、共通祖先までの 2 本の道に分ければ $O(\log N)$ 個の区間で済む。セグメント木で各区間を足すなら、経路和は 1 回 $O(\log^2 N)$ で求まる。

## 応用 2　根を動かして全方位木 DP へ

各頂点から他の全頂点までの距離の総和を求めたい。辺の長さはすべて 1 とする。

A を根にすると、A・B・C・D までの距離は順に 0、1、2、1。総和は 4。ここで **A から B へ一歩動いたら、誰に近づき、誰から遠ざかるだろう？**

<div class="rt-card" id="rt-root"></div>

A と B を結ぶ辺を切ってみる。B 側の B、C には 1 ずつ近づき、残りの A、D からは 1 ずつ遠ざかる。だから総和は $4-2+2=4$。距離が変わっても、和が変わらないことがある。

移動先の側に $s$ 頂点あるとすると、

$$ans(v)=ans(u)-s+(N-s)$$

最初の根を A に固定して親から子へ進むなら、移動先の側の頂点数はそのまま $s=\mathrm{size}[v]$。図の D → A のように逆向きに戻る場合は、D の部分木を除いた $N-\mathrm{size}[D]$ を使う。

```python
# G は木の隣接リスト。頂点 0 を最初の根とする
size = [1] * N
ans = [0] * N

def collect(u, p, depth):
    ans[0] += depth
    for v in G[u]:
        if v == p:
            continue
        collect(v, u, depth + 1)
        size[u] += size[v]  # 帰りがけに子から受け取る

def reroot(u, p):
    for v in G[u]:
        if v == p:
            continue
        ans[v] = ans[u] - size[v] + (N - size[v])
        reroot(v, u)  # 行きがけに親から子へ渡す

collect(0, -1, 0)
reroot(0, -1)
```

各頂点を根にして毎回 DFS すると $O(N^2)$。この例では 2 回の DFS で全頂点の答えが求まり、合計 $O(N)$ になる。

最初は「子から親に何を返すか」を考えた。全方位木 DP では、さらに「子を根にしたとき、親の側にある頂点の情報をどう渡すか」まで考える。今回なら、親側の $N-s$ 頂点から 1 ずつ遠ざかる分がそれに当たる。

<script>
(function(){
  const ids='ABCD', weights=[2,4,7,6], links=[[2,1],[1,0],[3,0]];
  const points=[[170,28],[80,125],[80,222],[260,125]];
  const label=x=>typeof x==='boolean'?(x?'True':'False'):String(x);
  function tree(values,active,styles,caption){
    let out='<svg viewBox="0 0 340 252" role="img" aria-label="'+values.map((v,i)=>ids[i]+' '+v).join(', ')+'"><g text-anchor="middle" font-size="15" font-weight="600">';
    links.forEach(([a,b],k)=>{
      const [x,y]=points[a],[u,v]=points[b],color=styles[k]||'#bacada';
      out+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+(styles[k]?5:2)+'" '+(styles[k]==='#b45309'?'stroke-dasharray="7 5"':'')+'/>';
      if(caption && caption[k]){
        const cx=(x+u)/2,cy=(y+v)/2;
        out+='<rect x="'+(cx-31)+'" y="'+(cy-13)+'" width="62" height="26" rx="7" fill="#fff"/><text x="'+cx+'" y="'+(cy+5)+'" fill="#19334d">'+caption[k]+'</text>';
      }
    });
    points.forEach(([x,y],j)=>{
      out+='<rect x="'+(x-60)+'" y="'+(y-21)+'" width="120" height="42" rx="11" fill="'+(active===j?'#dbeafe':'#e2e8f0')+'" stroke="'+(active===j?'#1d4ed8':'#b9c8da')+'" stroke-width="2"/><text x="'+x+'" y="'+(y+5)+'" fill="#18334c">'+ids[j]+'：'+values[j]+'</text>';
    });
    return out+'</g></svg>';
  }
  function demo(id,tabs,last,view){
    const root=document.getElementById('rt-'+id);
    let m=0,i=0;
    root.innerHTML='<div class="rt-bar">'+tabs.map(t=>'<button type="button">'+t+'</button>').join('')+'</div><div class="rt-init"></div><div class="rt-fig"></div><div aria-live="polite"><div class="rt-line"></div><div class="rt-note"></div></div><div class="rt-bar"><button type="button">← 戻す</button><button type="button" class="rt-next">次へ →</button><button type="button">最初から</button></div>';
    const buttons=Array.from(root.querySelectorAll('button'));
    const [prev,next,reset]=buttons.splice(tabs.length);
    function draw(){
      const [init,fig,eq,msg]=view(m,i);
      buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===m)));
      root.querySelector('.rt-init').textContent=init;
      root.querySelector('.rt-fig').innerHTML=fig;
      root.querySelector('.rt-line').textContent=eq;
      root.querySelector('.rt-note').textContent=i+' / '+last+'　'+msg;
      prev.disabled=reset.disabled=i===0;
      next.disabled=i===last;
    }
    buttons.forEach((b,k)=>b.onclick=()=>{m=k;draw()});
    prev.onclick=()=>{i--;draw()};next.onclick=()=>{i++;draw()};reset.onclick=()=>{i=0;draw()};
    draw();
  }
  const blue='#1d4ed8',green='#047857',amber='#b45309';
  demo('op',['頂点数','重みの総和','最大値','存在','すべて'],3,(m,i)=>{
    const v=weights.map(w=>m===0?1:m<3?w:w%2===1);
    const combine=[(a,b)=>a+b,(a,b)=>a+b,Math.max,(a,b)=>a||b,(a,b)=>a&&b][m];
    const start=['res = 1','res = A[u]','res = A[u]','res = P(u)','res = P(u)'][m];
    const line=['res += dfs(v)','res += dfs(v)','res = max(res, dfs(v))','res |= dfs(v)','res &= dfs(v)'][m];
    let eq=start,msg='各頂点に自分の初期値を置く。'+(m>2?'奇数は C だけ。':'最初に値を返すのは C。'),active=2;
    const caps=[];
    for(let k=0;k<i;k++){
      const [child,parent]=links[k],a=v[parent],b=v[child];
      v[parent]=combine(a,b); active=parent; caps.push(label(b));
      const expr=m===2?'max('+a+', '+b+')':label(a)+[' + ',' + ','',' ∨ ',' ∧ '][m]+label(b);
      eq=ids[parent]+'：'+expr+' = '+label(v[parent]);
      msg=ids[child]+' → '+ids[parent]+'　'+ids[child]+' が '+label(b)+' を返す。'+(k===2?'根 A の答えは '+label(v[0])+'。':ids[parent]+' はこの値を自分の結果に統合する。');
    }
    return [start+'　→　'+line,tree(v.map(label),active,links.map((_,k)=>k===i-1?blue:k<i?green:null),caps),eq,msg];
  });
  demo('hld',['C → D','B → D'],3,(m,i)=>{
    const captions=i===0?[]:['heavy','heavy','light'];
    const eq=['size[B] = 2 ＞ size[D] = 1','A → B → C　｜　D','0:A　 1:B　 2:C　 3:D',m?'[0, 2) + [3, 4)　→　6 + 6 = 12':'[0, 3) + [3, 4)　→　13 + 6 = 19'];
    const note=['A の子のうち、部分木が大きいのは B。B の子は C だけ。','緑の実線が heavy。オレンジの破線を渡ると別の区間に入る。','A、B、C、D の順に番号を振る。これで同じ heavy path が連続する。',m?'B → A で区間 [0, 2) を逆にたどり、D を足す。C の重み 7 は入らない。':'C → B → A を一つの区間にまとめ、D を足す。和なので逆順でもよい。'];
    return [i<2?'頂点の値は部分木のサイズ':i===2?'頂点の値は 0 始まりの添字':'頂点の値は重み。青は選んだ経路',tree(i<2?[4,2,1,1]:i===2?[0,1,2,3]:weights,i===3?3:0,i===0?[]:i===3?[m?null:blue,blue,blue]:[green,green,amber],i===3?[]:captions),eq[i],note[i]];
  });
  demo('root',['A → B → C','A → D → A'],2,(m,i)=>{
    const paths=m?[0,3,0]:[0,1,2],r=paths[i],p=paths[i-1];
    const dist=[[0,1,2,1],[1,0,1,2],[2,1,0,3],[1,2,3,0]];
    const sum=a=>a.reduce((x,y)=>x+y,0);
    const near=[],far=[];
    if(i)dist[r].forEach((d,j)=>(d<dist[p][j]?near:far).push(ids[j]));
    const s=near.length;
    const eq=i?sum(dist[p])+' − '+s+' + '+(4-s)+' = '+sum(dist[r]):'0 + 1 + 2 + 1 = 4';
    const note=i?ids[p]+' → '+ids[r]+'　'+near.join('、')+' に 1 近づき、'+far.join('、')+' から 1 遠ざかる。':'青枠が現在の根。各頂点には根からの距離を表示する。';
    return ['根 '+ids[r]+' からの距離',tree(dist[r],r,links.map(e=>i&&e.includes(r)&&e.includes(p)?blue:null)),eq,note];
  });
})();
</script>
