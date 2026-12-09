tags: [反例]
---
# 反例集

競技プログラミングで立てた仮説と、その反例を集める。反例そのものだけでなく、どうすれば反例を作れたのかも記録する。

## 1. 保冷庫を運び出す順番（2026/11/25）

出典：[AWC0208 D](https://atcoder.jp/contests/awc0208/tasks/awc0208_d) ／ [考察の記録](AWC0208D.html)

### 仮説

保冷庫の消費電力を P、搬出時間を T とする。P も T も小さい方が嬉しいので、PT の昇順にソートすればよいのではないか。

### 反例の作り方

N = 2 とし、T = 1 に固定して P だけを変える。

| 保冷庫 | T | P | PT |
|---|---:|---:|---:|
| A | 1 | 1 | 1 |
| B | 1 | 2 | 2 |

PT 昇順では A → B となる。しかし、総消費電力量は次の通り。

<div class="math-block">
$$
\begin{aligned}
E_{AB}&=1\cdot 1+2\cdot 2=5\\
E_{BA}&=2\cdot 1+1\cdot 2=4
\end{aligned}
$$
</div>

B → A の方がよいので、PT 昇順は誤り。

### 学び

- 2変数が絡む仮説は、要素数を減らし、一方の変数を固定して、もう一方だけを動かす。
- 順序を最適化する問題では、要素単体の評価値ではなく、異なる順序の目的関数を比較する。

## 2. LCAのダブリングにおける探索順序（2026/11/28）

参考：[AWC0143 E 解説](https://atcoder.jp/contests/awc0143/editorial/24839)

### 仮説

深さを揃えた異なる頂点 u, v に対して、2冪個上の祖先が一致しない場合に移動する。指数 k を降順で回す必要はあるのか。昇順でもいいのではないか。

~~~python
# 昇順で探索する誤った実装
for k in range(K):
    if dp[k][u] != dp[k][v]:
        u = dp[k][u]
        v = dp[k][v]

return dp[0][u]
~~~

ここで dp[k][i] は頂点 i の2のk乗個上の祖先とする。根の親は根自身とする。

### 反例の作り方

先に行った小さいジャンプが、後から行う大きいジャンプを妨げるケースを考える。

f(u,x) を u から根方向に x 個上がった頂点とする。LCA が5個上にある場合、最後に不一致となる移動距離は4である。

| 移動距離 x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 一致判定 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

0 は不一致、1 は一致を表す。

昇順の場合：

| 現在位置 | 試す距離 | 移動先 | 更新後 |
|---:|---:|---:|---:|
| 0 | 1 | 1 | 1 |
| 1 | 2 | 3 | 3 |
| 3 | 4 | 7 | 3 |
| 3 | 8 | 11 | 3 |

先に1と2を使ってしまったため、4を使えなくなり、位置3で止まる。その親は位置4であり、LCA（位置5）ではない。

降順の場合：

| 現在位置 | 試す距離 | 移動先 | 更新後 |
|---:|---:|---:|---:|
| 0 | 8 | 8 | 0 |
| 0 | 4 | 4 | 4 |
| 4 | 2 | 6 | 4 |
| 4 | 1 | 5 | 4 |

位置4まで移動でき、その親が LCA となる。

### なぜ降順なのか

今回やっていることは、条件を満たす最大の整数の2進数表現を求めること。

<div class="math-block">
$$
4=(0100)_2
$$
</div>

昇順では下位ビットから確定してしまう。

<div class="math-block">
$$
(0011)_2=3
$$
</div>

しかし、下位ビットを1にすることよりも、上位ビットを1にすることの方が、値を最大化するうえでは重要。

~~~python
# 深さが等しく、u != v であることが前提
for k in reversed(range(K)):
    if dp[k][u] != dp[k][v]:
        u = dp[k][u]
        v = dp[k][v]

return dp[0][u]
~~~

### 学び

「昇順でいいのでは？」と思ったとき、昇順でうまくいかない反例を作ることを疎かにした。

順序に関する仮説を検証するときは、先に行った操作が、後の操作を妨げるケースを考える。

## 3. ABC486 D：優先度付きキューによる貪欲法（2026/11/29）

出典：[ABC486 D](https://atcoder.jp/contests/abc486/tasks/abc486_d)

### 仮説

モンスターの必要レベルを L、消費体力を P とする。(L, P) を優先度付きキューに入れ、L の昇順、L が等しければ P の昇順で倒せばよいのではないか。

~~~python
for i in range(N):
    heappush(que, (L[i], P[i]))
~~~

### 反例1：出現順序だけを変える

L, P を固定し、最後のモンスターを除いて出現順序だけを変える。初期レベルは1で、モンスターを1体倒すとレベルが1上がる。

| ケース | 1体目 (L, P) | 2体目 (L, P) | 最後 (L, P) | 正解 |
|---|---|---|---|---:|
| A | (1, 1) | (2, 1) | (3, 1) | 3 |
| B | (2, 1) | (1, 1) | (3, 1) | -1 |

ケースAでは順番に倒すことでレベル3に到達できる。

ケースBでは最初のモンスターを倒せず、2体目を倒してもレベル2にしかならないため、最後のモンスターを倒せない。

しかし、優先度付きキューから取り出す順序はどちらも (1, 1), (2, 1), (3, 1) であり、同じ答えを返してしまう。

~~~text
3
2 1
1 1
3 1
~~~

誤った出力：3

正解：-1

### 反例2：L の小さいものを優先しても最適とは限らない

仮に出現順序を無視できたとしても、L の小さいものを優先すること自体が最適とは限らない。

~~~text
4
1 1
1 2
2 1
3 1
~~~

| 選択 | 倒すモンスター（1-indexed） | 消費体力の総和 |
|---|---|---:|
| 優先度付きキュー | 1, 2, 4 | 4 |
| 最適解 | 1, 3, 4 | 3 |

レベル2になった時点では、L = 1 のモンスターも L = 2 のモンスターも倒せる。どちらを倒してもレベルは1上がるので、L が小さいことを優先する根拠はない。

### 学び

**アルゴリズムが捨てている情報だけを変化させ、正解が変化しないか検証する。**

今回は (L, P) を優先度付きキューに入れることで出現順序の情報を捨てていた。L, P を固定して順序だけを入れ替えれば、反例を作ることができる。

## 4. 半額券は、最安ルートを決めてから？（2026/12/03）

### 問題（ABC D 相当・オリジナル）

町 1 から町 N へ移動したい。道路は双方向で、通行料は正整数。半額券を1回だけ使うと、その道路の通行料 w が floor(w/2) 円になる。支払額の最小値を求めよ。

- 入力：1行目に N M、続く M 行に道路 u v w。
- 制約：連結な単純グラフ。2 ≤ N ≤ 2×10^5、M ≤ 2×10^5、1 ≤ w ≤ 10^9。
- 出力：最小支払額を1行に出力する。

### 仮説

まず定価で最安のルートを選び、そのルートで最も高い道路に半額券を使えばよい。定価最安のルートが複数なら、割引後に最も安くなるものを選ぶ。

この仮説が初めて崩れる例を、できるだけ少ない町で作ってみよう。

### 反例を作るおもちゃ

三角形と二股を切り替え、各辺の重みを変えて実験できる。「次へ」で定価最短路を選ぶ場合と、もう一方のルートに半額券を使う場合を比較する。

<div id="coupon-lab" style="border:1px solid #cbd5e1;border-radius:12px;padding:12px;margin:1.2em 0;font-size:.95em">
<div class="coupon-controls"><button type="button" data-shape="triangle" aria-pressed="true">三角形（3頂点）</button><button type="button" data-shape="diamond" aria-pressed="false">二股（4頂点）</button></div>
<div id="coupon-step" style="text-align:center;font-weight:bold;margin:12px 0">STEP 1 / 4：元のグラフ</div>
<svg id="coupon-graph" viewBox="0 0 340 210" role="img" aria-label="町1から町3への三角形の道路" style="display:block;width:100%;max-width:460px;height:auto;margin:auto"><g stroke="#94a3b8" stroke-width="2.5"><path d="M30 150 L170 35 L310 150 Z" fill="none"/></g><g fill="#64748b"><circle cx="30" cy="150" r="17"/><circle cx="170" cy="35" r="17"/><circle cx="310" cy="150" r="17"/></g><g text-anchor="middle" fill="white" font-size="15"><text x="30" y="155">1</text><text x="170" y="40">2</text><text x="310" y="155">3</text></g><g text-anchor="middle" fill="currentColor" font-size="15"><text x="88" y="85">2</text><text x="252" y="85">2</text><text x="170" y="175">5</text></g></svg>
<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;font-size:.82em"><span style="color:#2563eb">● 定価最短路</span><span style="color:#b45309">● 半額券</span><span style="color:#15803d">● 比較する別ルート</span></div>
<div id="coupon-weights" style="margin:12px 0"></div>
<div id="coupon-costs" class="coupon-costs" aria-live="polite"></div>
<div id="coupon-message" aria-live="polite" style="margin:12px 0;min-height:3em"></div>
<div class="coupon-controls"><button type="button" id="coupon-back">戻る</button><button type="button" id="coupon-next">次へ</button><button type="button" id="coupon-reset">初期の反例に戻す</button></div>
<noscript>三角形の定価最短路は 2+2=4 円、割引後は 3 円。直通の定価は 5 円、割引後は 2 円。</noscript>
</div>

<style>
#coupon-lab *{box-sizing:border-box}
#coupon-lab .coupon-controls{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
#coupon-lab button{font:inherit;font-size:.88em;padding:8px 10px;border:1px solid #94a3b8;border-radius:8px;color:#334155;background:#fff;cursor:pointer}
#coupon-lab button[aria-pressed=true],#coupon-lab #coupon-next:not(:disabled){background:#2563eb;color:white;border-color:#2563eb}
#coupon-lab button:disabled{opacity:.4;cursor:default}
#coupon-lab .coupon-weight{display:grid;grid-template-columns:70px minmax(0,1fr) 28px;gap:6px;align-items:center;margin:8px 0}
#coupon-lab input[type=range]{width:100%;min-width:0;accent-color:#2563eb}
#coupon-lab .coupon-costs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#coupon-lab .coupon-cost{border:1px solid #cbd5e1;border-radius:8px;padding:9px;min-width:0;overflow-wrap:anywhere}
#coupon-lab .coupon-cost strong{display:block;font-size:1.4em;font-variant-numeric:tabular-nums}
#coupon-lab .coupon-result{grid-column:1/-1;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;border-top:1px solid #cbd5e1;padding-top:8px}
</style>

<script>
(function(){
  const root=document.getElementById('coupon-lab');
  if(!root)return;
  const $=id=>document.getElementById('coupon-'+id);
  const configs={
    triangle:{nodes:[[30,150],[170,35],[310,150]],edges:[[0,1,88,82],[1,2,252,82],[0,2,170,150]],routes:[[0,1],[2]],names:['1 → 2 → 3','1 → 3'],weights:[2,2,5]},
    diamond:{nodes:[[30,105],[170,30],[170,180],[310,105]],edges:[[0,1,88,59],[1,3,252,59],[0,2,88,154],[2,3,252,154]],routes:[[2,3],[0,1]],names:['1 → 3 → 4','1 → 2 → 4'],weights:[1,8,4,4]}
  };
  let shape='triangle',step=0,weights=configs.triangle.weights.slice();
  const ns='http://www.w3.org/2000/svg';
  function calc(){
    const cfg=configs[shape];
    const costs=cfg.routes.map(route=>{
      const total=route.reduce((s,i)=>s+weights[i],0);
      const coupon=route.reduce((best,i)=>weights[i]>weights[best]?i:best,route[0]);
      return {total,coupon,discount:total-weights[coupon]+Math.floor(weights[coupon]/2)};
    });
    const greedy=costs[0].total<costs[1].total?0:costs[0].total>costs[1].total?1:costs[0].discount<=costs[1].discount?0:1;
    return {costs,greedy,other:1-greedy,optimal:Math.min(...costs.map(c=>c.discount))};
  }
  function render(){
    const cfg=configs[shape],r=calc();
    const chosen=step===0?-1:step===3?r.other:r.greedy;
    const coupon=step>=2?r.costs[chosen].coupon:-1;
    const active=chosen<0?[]:cfg.routes[chosen];
    const svg=$('graph');
    svg.replaceChildren();
    svg.setAttribute('aria-label',shape==='triangle'?'三角形の道路':'二股の道路');
    function make(tag,attrs,label){
      const el=document.createElementNS(ns,tag);
      Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));
      if(label!==undefined)el.textContent=label;
      svg.appendChild(el);
    }
    cfg.edges.forEach(([u,v],i)=>{
      const [x1,y1]=cfg.nodes[u],[x2,y2]=cfg.nodes[v];
      const color=i===coupon?'#b45309':active.includes(i)?(step===3?'#15803d':'#2563eb'):'#94a3b8';
      make('line',{x1,y1,x2,y2,stroke:color,'stroke-width':active.includes(i)?4:2.5,'stroke-linecap':'round'});
    });
    cfg.edges.forEach(([u,v,x,y],i)=>{
      const color=i===coupon?'#b45309':active.includes(i)?(step===3?'#15803d':'#2563eb'):'#64748b';
      make('rect',{x:x-29,y:y-14,width:58,height:28,rx:6,fill:color});
      make('text',{x,y:y+5,'text-anchor':'middle',fill:'white','font-size':i===coupon?13:16,'font-weight':'bold'},i===coupon?weights[i]+'→'+Math.floor(weights[i]/2):weights[i]);
    });
    cfg.nodes.forEach(([x,y],i)=>{
      make('circle',{cx:x,cy:y,r:17,fill:'#475569'});
      make('text',{x,y:y+5,'text-anchor':'middle',fill:'white','font-size':16,'font-weight':'bold'},i+1);
    });
    make('text',{x:30,y:shape==='triangle'?187:139,'text-anchor':'middle',fill:'currentColor','font-size':11},'始点');
    make('text',{x:310,y:shape==='triangle'?187:139,'text-anchor':'middle',fill:'currentColor','font-size':11},'終点');
    $('step').textContent='STEP '+(step+1)+' / 4：'+['元のグラフ','定価最短路を選択','定価最短路で半額券を使う','別ルートで半額券を使う'][step];
    $('back').disabled=step===0;
    $('next').disabled=step===3;
    root.querySelectorAll('[data-shape]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.shape===shape)));
    $('costs').innerHTML=cfg.routes.map((route,i)=>{
      const c=r.costs[i],show=step===3||(step===2&&i===r.greedy);
      const expr=route.map(j=>show&&j===c.coupon?'⌊'+weights[j]+'/2⌋':weights[j]).join(' + ');
      return '<div class="coupon-cost"><span style="font-size:.85em">'+cfg.names[i]+(i===r.greedy?'（定価最短）':'')+'</span><strong style="color:'+(i===r.greedy?'#2563eb':step===3?'#15803d':'#334155')+'">'+(show?c.discount:c.total)+' 円</strong><span style="font-size:.85em">'+expr+'</span></div>';
    }).join('')+(step===3?'<div class="coupon-result"><span>仮説の答え：<b>'+r.costs[r.greedy].discount+' 円</b></span><span>正解：<b>'+r.optimal+' 円</b></span></div>':'');
    const messages=['どちらのルートが安くなるか考えてみよう。','定価で比較し、安いルートを選ぶ。同額なら割引後の安い方を選ぶ。','仮説に従い、選んだルートの最も高い辺を半額にする。',r.costs[r.greedy].discount>r.optimal?'反例成立！ 定価では高かったルートが、割引後には '+(r.costs[r.greedy].discount-r.optimal)+' 円安くなる。':'この重みでは仮説は崩れない。'];
    $('message').textContent=messages[step];
  }
  function controls(){
    const cfg=configs[shape];
    $('weights').replaceChildren();
    cfg.edges.forEach(([u,v],i)=>{
      const row=document.createElement('label');
      row.className='coupon-weight';
      const name=document.createElement('span');name.textContent='辺 '+(u+1)+'–'+(v+1);
      const slider=document.createElement('input');slider.type='range';slider.min='1';slider.max='15';slider.step='1';slider.value=weights[i];
      const output=document.createElement('output');output.textContent=weights[i];
      slider.addEventListener('input',()=>{weights[i]=Number(slider.value);output.textContent=slider.value;render();});
      row.append(name,slider,output);$('weights').appendChild(row);
    });
  }
  function reset(){step=0;weights=configs[shape].weights.slice();controls();render();}
  root.querySelectorAll('[data-shape]').forEach(b=>b.addEventListener('click',()=>{shape=b.dataset.shape;reset();}));
  $('back').addEventListener('click',()=>{step=Math.max(0,step-1);render();});
  $('next').addEventListener('click',()=>{step=Math.min(3,step+1);render();});
  $('reset').addEventListener('click',reset);
  reset();
})();
</script>

### 反例の作り方

まず二股を考える。定価が安い方の辺の重みを 4, 4、高い方を 1, 8 とする。定価は 8 < 9 だが、割引後は 6 > 5 となる。

さらに頂点数を減らすと、三角形でも反例が作れる。2辺のルートの重みを 2, 2、直通の重みを 5 にする。

| ルート | 定価 | 半額券使用後 |
|---|---:|---:|
| 1 → 2 → 3 | 4 | 3 |
| 1 → 3 | 5 | 2 |

~~~text
3 3
1 2 2
2 3 2
1 3 5
~~~

仮説の出力：3

正解：2

2頂点の連結単純グラフでは道路が1本しかなく、ルートを選ぶ余地がない。したがって反例に必要な最小の町数は3である。

### 学び

定価の総和が小さいことと、割引後の総和が小さいことは別の条件である。

ルートの定価を S、最大辺の重みを W とすると、割引後の支払額は S − ceil(W/2) となる。S だけを最小化してから W を考えるのではなく、両者を含む目的関数を比較する必要がある。

<a id="coin-grid"></a>

## 5. 縦横1本ずつのコイン回収（2026/12/04）

行と列を1本ずつ選び、その上のコインを回収する。交点は1回だけ数える。**合計が最大の行と、合計が最大の列を選べば、最も多く回収できるだろうか。**

| 盤面 | 左列 | 右列 | 行合計 |
|---|---:|---:|---:|
| 上段 | **3** | 1 | **4** |
| 下段 | 1 | 2 | 3 |
| 列合計 | **4** | 3 | |

仮説が選ぶのは上段と左列。上段の4枚を取ったところで手を止めて、列の選択だけを比べる。

| 次に選ぶ列 | 新しく取れるマス | 合計 |
|---|---|---:|
| 左列 | 左下の1枚 | 4＋1＝5枚 |
| 右列 | 右下の2枚 | 4＋2＝6枚 |

左列の合計を押し上げていた左上の3枚は、上段ですでに回収している。右列を選ぶと、取り残すのは盤面で最も少ない1枚だけ。したがって6枚が最大となる。

### この盤面をどう作るか

1行か1列しかなければ全回収できる。そこで最小候補の2×2を使い、まず下段を **1、2** に固定する。これだけで「上段を取った後は、右列が1枚有利」が決まる。

次に上段を **x、1** と置く。上段と左列の合計はどちらも x＋1、下段と右列はどちらも3。左上だけを増やすと何が起きるか。

| 左上 x | 仮説の選択 | 仮説の回収枚数 | 最大 |
|---:|---|---:|---:|
| 1 | 下段＋右列 | 4 | 4 |
| 2 | 全部同率。上段＋右列を選べる | 5 | 5 |
| 3 | 上段＋左列に決まる | 5 | 6 |

**先に「右列を選ぶと得する理由」を下段に作り、それを固定したまま、仮説が左列を選ぶまで左上を増やす。** 左上が3枚になれば同率の選び方にも依存しない反例ができる。

<a id="ribbon-gcd"></a>

## 6. リボンを1本外して等分する（2026/12/06）

リボンを1本外し、残りをすべて同じ整数の長さに余りなく切る。1片をできるだけ長くしたい。「1片の長さは最短のリボン以下だから、最短の1本を外せばよい」という仮説を試す。

### 最小反例は3本

2本なら、短い方を外して長い方を丸ごと残せる。そこで3本を `[2, 3, x]` と置き、最短の2を固定したまま、最後の長さだけを1増やす。

| リボン | 2を外す（仮説） | 3を外す | 最適値 |
|---|---:|---:|---:|
| 2, 3, 3 | 3 | 1 | 3 |
| 2, 3, 4 | 1 | 2 | 2 |

反例は **2, 3, 4**。2を外すと残る3と4の最大公約数は1。3を外せば2と4が残り、どちらも長さ2に切れる。最短の長さは上限を与えるが、その長さで全部を割り切れるかは別に確かめる必要がある。

### 「1個除く」と聞いたら、残る添字を書く

除く位置を0始まりの `i` に固定する。残るのは **左の `A[:i]` と右の `A[i+1:]`**。例えば `[2, 3, 4]` の真ん中を外すと、左は `[2]`、右は `[4]` になる。

では、外す位置を1つ右へずらすとどうなるか。左の区間は末尾に1個増える。右の区間も、右端から逆順に作れば先頭に1個ずつ足していける。ここで左右の累積を使う理由が出てくる。

| 残りについて知りたいもの | 左右の結果を合わせる式 | 空区間の値 |
|---|---|---|
| 最大公約数 | `gcd(left[i], right[i+1])` | `0` |
| 最小値 | `min(left[i], right[i+1])` | `float("inf")` |

GCDもminも結合則が成り立つので、左右を別々に集計してから合わせられる。下の関数は、各位置を外した結果を順番に返す。

~~~python
from math import gcd, inf

def excluding_each(a, op, identity):
    n = len(a)
    left = [identity] * (n + 1)
    right = [identity] * (n + 1)
    for i in range(n):
        left[i + 1] = op(left[i], a[i])
    for i in reversed(range(n)):
        right[i] = op(a[i], right[i + 1])
    return [op(left[i], right[i + 1]) for i in range(n)]

a = [2, 3, 4]
print(excluding_each(a, gcd, 0))    # [1, 2, 1]
print(excluding_each(a, min, inf))  # [3, 2, 2]
~~~

リボンの答えは `max(excluding_each(a, gcd, 0))`。どの位置を外すかをすべて試し、左右の累積を再利用するので、演算の呼び出しは全体で O(N) 回、追加領域は O(N)。

<a id="card-extrema"></a>

## 7. カードを順に使って最大値を作る（2026/12/07）

### 問題

最初は `x = 0`。各カード `(a, b)` を順に使い、そのたびに `x + a` と `b − x` のどちらかを新しい値にする。最後の値を最大にしたい。

入力は枚数 N と、続く N 行の整数 a, b（1 ≤ N ≤ 200,000、0 ≤ a, b ≤ 10⁹）。出力は最後の最大値。

**仮説**　毎回、大きい方だけを残せばよい？

### 段階的なヒント

1. 1枚目で 1 と 2 が作れたとする。2枚目で、捨てた 1 が役に立つとしたら、どちらの操作だろう？
2. 2枚目を `(0, b)` にする。1 から作れる `b − 1` が、2 を残した場合の最大値を初めて超えるのはいつだろう？

### 反例の作り方

最小性はカードの枚数で測る。1枚なら大きい方を選んだ時点で終わるので、2枚で試す。1枚目を `(1, 2)` にすると、0 から 1 と 2 が作れる。2枚目は a を 0 に固定し、b だけを 0 から 1 ずつ増やす。

| b | 1 からの最大 | 2 からの最大（仮説） |
|---:|---:|---:|
| 0 | 1 | 2 |
| 1 | 1 | 2 |
| 2 | 1 | 2 |
| 3 | 2 | 2 |
| **4** | **3** | **2** |

b = 4 で初めて逆転する。2 を残すと、そのままでも 4 − 2 でも 2。捨てた 1 からは **4 − 1 = 3** が作れる。

### 解法の正当性

では、作れる値が100個あったら、全部覚える必要があるかな？　**次にどちらの操作を選ぶか**で考えると絞れる。

- **x + a を選ぶ場合**　100個すべてに同じ a を足す。元の最大値に足せば、結果も最大になる。
- **b − x を選ぶ場合**　同じ b から引く。引く量が小さいほど結果が大きいので、元の最小値を使えばよい。

この2候補の大きい方が、次の最大値になる。どの選び方も上のどちらかに入るし、どちらの候補も実際に作れた値から計算している。

もう1枚先を考えると、そのときも引き算に使う最小値が要る。では、**次の最小値**はどこから作れるか？　足し算なら一番小さい値に足す。引き算なら一番大きい値を引く。この2候補の小さい方を取ればよい。

つまり、**今の両端を知っていれば、次の両端も作れる。** 最初の両端はどちらも 0。これをカードの枚数だけ繰り返せば、最後の最大値が手に入る。

~~~python
lo = hi = 0
for _ in range(int(input())):
    a, b = map(int, input().split())
    next_hi = max(hi + a, b - lo)
    next_lo = min(lo + a, b - hi)
    lo, hi = next_lo, next_hi
print(hi)
~~~

時間は O(N)、追加領域は O(1)。

<a id="meeting-point"></a>

## 8. 集合場所はどこ？（2026/12/09）

### 問題

数直線上に N 人いて、人 i の位置は整数 Aᵢ。集合場所として整数 x を1つ選ぶ。全員の移動距離の合計を最小にせよ。

入力は1行目に N、2行目に N 人の位置。1 ≤ N ≤ 200,000、0 ≤ Aᵢ ≤ 10⁹ で、同じ位置に何人いてもよい。出力は移動距離の合計の最小値。

**仮説**　全員の位置の平均を四捨五入して集合場所にすれば、合計は最小になる？

### 段階的なヒント

1. 2人の間で集合場所を1歩右に動かすと、それぞれの距離はどう変わる？
2. 左に2人、右に1人を置こう。集合場所を右へ1歩動かすと、何人が1歩得して、何人が1歩損する？

### 反例の作り方

最小性は人数で測る。1人なら本人の位置が最適。2人なら、2人の間のどこに集まっても合計は2人の間隔に等しい。四捨五入した平均もその間にある。

そこで3人の位置を (a, a, b) と置く。**左の位置 a = 0 を固定し、右の位置 b を0から1ずつ増やす。**

| 3人の位置 | 丸めた平均 | そこでの合計 | 0に集まる合計 |
|---|---:|---:|---:|
| 0, 0, 0 | 0 | 0 | 0 |
| 0, 0, 1 | 0 | 1 | 1 |
| **0, 0, 2** | **1** | **3** | **2** |

初めて食い違うのは **(0, 0, 2)**。0に集まれば距離は 0 + 0 + 2 = 2。平均を丸めた1に集まると 1 + 1 + 1 = 3。右の1人が1歩得する一方、左の2人がそれぞれ1歩損する。

### 解法の正当性

さっきの「2人なら、間のどこに集まってもよい」を全員に使えないだろうか。

位置を小さい順に並べ、**一番左の人と一番右の人**を組にする。2人の位置を L, R とすると、この組の移動距離の合計は少なくとも R − L。集合場所が2人の間なら、左の人が歩く分と右の人が歩く分をつなぐと、ちょうど R − L になる。間の外に出ると、その分だけ2人とも余計に歩く。

次に、残った人の両端を組にする。これを繰り返すと、内側の組の区間は、外側の組の区間にすっぽり収まる。だから**中央の位置を1つ選べば、すべての組が同時に自分たちの最小距離を達成する**。奇数人なら、最後に余る中央の1人の移動も0。これより合計を小さくする余地はない。

~~~python
n = int(input())
a = sorted(map(int, input().split()))
x = a[n // 2]
print(sum(abs(v - x) for v in a))
~~~

偶数人のとき、このコードは中央の2人のうち右の人の位置を選ぶ。そこも全組の区間に含まれる。時間はソートを含めて O(N log N)、空間は O(N)。

## 反例を作るための方針

| 仮説の種類 | 検証方法 |
|---|---|
| 複数の変数が絡む評価基準 | 要素数を減らし、一方の変数を固定する |
| 操作の順序 | 先の操作が後の操作を妨げるケースを考える |
| 情報を捨てる操作（ソート・優先度付きキューなど） | 捨てた情報だけを変化させ、正解が変化しないか検証する |
| 最適化を段階に分ける仮説 | 先に最適化する値が少し悪くても、最終的な目的関数が改善する例を考える |

「この方法でもよいのでは？」と思ったら、その方法が成立しないケースを自分から探す。
