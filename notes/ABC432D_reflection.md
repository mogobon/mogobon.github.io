tags: [ABC, 考察, グラフ]
---
# ABC432 D - Suddenly, A Tempest：何を、いつ管理するか

[問題文](https://atcoder.jp/contests/abc432/tasks/abc432_d)

## 1. 問題概要

初期状態では、黒マスが横 $X$、縦 $Y$ の長方形を作っている。$N$ 回の嵐で黒マスを移動させ、最後に連結成分の個数と各成分の黒マス数を昇順に求める。

制約は $N\leq14$、$X,Y\leq10^8$。黒マスは最大 $10^{16}$ 個なので、1マスずつ管理できない。

## 2. 何を管理したいのか？

[単調スタックの記事](MonotonicStack.html)では、「次の現在地から見えるビルの管理」と言語化した結果、スタックの更新方法や答えの取得方法が自然に決まった。

今回も先にデータ構造の名前を決めるのではなく、次の処理に必要な情報を考えたい。

まず $X$ のクエリだけ考える。境界 $x=a$ の左側は縦方向に $-b$、右側は $+b$ 移動する。問題文は移動後のマスがどの位置の色を受け取るかを記述しているので、黒マスそのものの移動方向に読み替えると符号が逆になる。

同じ側にあるマスは全て同じ量だけ動く。初期領域は長方形であり、境界で分割しても各部分は長方形、平行移動しても長方形である。

**次の嵐を適用するための、黒マス領域を構成する長方形の管理。**

長方形を $(l,r,u,d)$ とおき、$[l,r)\times[d,u)$ の整数マスを表すことにする。1個の長方形を4つの値で管理できる。

## 3. 最初の考察：UFの中身を取り出して更新する？

当初は長方形をUFの頂点として持ち、嵐のたびに全頂点を取り出して移動させ、別のリストに退避した後、連結しているものをmergeすることを考えた。さらにmerge関数を改造して黒マス数も管理しようとした。

しかし、次の嵐を適用するとき、前の嵐でどの長方形同士が連結していたかを使う処理はない。連結していても分断される場合があるため、UFの連結関係を維持すること自体が余計な仕事になる。

<div class="tp-scroll"><table class="tp-table"><thead><tr><th>情報</th><th>嵐の処理中</th><th>最終集計</th></tr></thead><tbody><tr><td>各長方形の座標</td><td>必要</td><td>必要</td></tr><tr><td>連結関係</td><td>不要</td><td>必要</td></tr><tr><td>連結成分の面積</td><td>不要</td><td>必要</td></tr></tbody></table></div>

**この情報を、次の処理のどこで使うのか？**

使わないなら管理しなくてよい。最終状態が欲しいので、連結関係の管理はクエリのforループから独立させればよい。長方形はlistで十分である。

## 4. 長方形の更新を考える

$X$ クエリについて、一つの長方形の横方向の区間を境界で切る。

<div class="math-block">
$$
\begin{aligned}
\text{左側}&:[l,\min(r,a))\\
\text{右側}&:[\max(l,a),r)
\end{aligned}
$$
</div>

境界より完全に左にある場合、右側は空区間になる。完全に右にある場合は左側が空になる。したがって、境界をまたぐかどうかを3通りに分ける必要はなく、空でない部分だけを追加すればよい。

~~~python
nxt = []
for l, r, u, d in rects:
    nr = min(r, a)
    if l < nr:
        nxt.append((l, nr, u-b, d-b))

    nl = max(l, a)
    if nl < r:
        nxt.append((nl, r, u+b, d+b))

rects = nxt
~~~

$Y$ クエリも対称である。下側 $[d,\min(u,a))$ は横方向に $-b$、上側 $[\max(d,a),u)$ は $+b$ 移動する。

移動前後で黒マス数が変わらないことも確認できる。各クエリはマスの座標の全単射であり、長方形の内部が重複することもない。

### 4.1. 公式サンプル1を1手ずつ動かす

~~~text
2 3 5
X 2 2
Y -1 1
~~~

<div class="tp-lab" id="tp-storm"><strong id="tp-storm-title"></strong>
<svg id="tp-storm-svg" viewBox="0 0 340 310" role="img" aria-label="長方形の分割と平行移動"></svg>
<div class="tp-scroll"><table class="tp-table"><thead><tr><th>長方形</th><th>(l, r, u, d)</th><th>面積</th></tr></thead><tbody id="tp-storm-rows"></tbody></table></div>
<p id="tp-storm-msg" class="tp-msg" aria-live="polite"></p>
<div class="tp-actions"><button id="tp-storm-prev" type="button">← 戻る</button><button id="tp-storm-next" type="button">次へ →</button><button id="tp-storm-reset" type="button">最初から</button></div></div>

最終状態だけを取り出せばよい。ここまでUFは必要ない。

## 5. 最終状態の連結関係を考える

各長方形の内部は必ず連結している。したがって長方形 $(l,r,u,d)$ を1頂点に縮約し、隣接する長方形同士に辺を張れば、黒マス全体の連結成分と対応する。

**最終状態における長方形同士の連結関係の管理。**

ここで初めてUFが必要になる。残るのは長方形2個の隣接判定だけである。

### 5.1. まず左右方向だけを考える

長方形 $i$ の右に長方形 $j$ が隣接するとする。必要条件は $r_i=l_j$。ただし、辺の座標が一致するだけでは不十分で、縦方向に共通区間が必要。

直接共通区間の条件を考えたとき、最初は $d_j<u_i$ または $d_i<u_j$ ではないかと考えた。しかし、離れた区間でも一方は成立する。

共通区間が存在しない条件を先に列挙する。

<div class="math-block">
$$
u_i\leq d_j\ \lor\ u_j\leq d_i
$$
</div>

否定を取ると、ド・モルガンの法則により

<div class="math-block">
$$
\boxed{d_j<u_i\ \land\ d_i<u_j}
$$
</div>

半開区間なので、端が一致するだけでは共通するマスがない。角だけの接触は連結しない。

<div class="tp-lab"><strong>辺の座標が同じなら、必ず隣接するか？</strong>
<svg id="tp-touch-svg" viewBox="0 0 340 180" role="img" aria-label="共通区間の有無"></svg>
<div class="tp-actions"><button type="button" data-tp-touch="0">辺を共有</button><button type="button" data-tp-touch="1">角だけ</button><button type="button" data-tp-touch="2">離れている</button></div><p id="tp-touch-msg" class="tp-msg" aria-live="polite"></p></div>

左右を入れ替えた場合もあるので、辺の一致条件は $r_i=l_j$ または $r_j=l_i$。上下方向は $x,y$ を入れ替えて同様に考える。

## 6. 全ペアを調べるのは本当に遅いか？

最終的な長方形数を $M$ とする。自然な考察は $\binom M2$ 通りを調べること。

一度の嵐で長方形は高々2倍なので $M\leq2^{14}=16384$。この粗い上限では約1.34億ペアとなり、Pythonでは厳しそうに見えた。そのため、辺の座標ごとに候補を管理する方法（後述）を考え、実際にACした。

ところが、[公式解説の高度な計算量解析](https://atcoder.jp/contests/abc432/editorial/14576)によると、分割可能な長方形数の幾何的な制約を考慮した上限は471個。これは公式解説がDPによって評価した上限であり、ここではその導出を省略する。

<div class="tp-scroll"><table class="tp-table"><thead><tr><th>評価</th><th>長方形数の上限</th><th>ペア数の上限</th></tr></thead><tbody><tr><td>単純に毎回2倍</td><td>16,384</td><td>134,209,536</td></tr><tr><td>公式解説の精密な評価</td><td>471</td><td>110,685</td></tr></tbody></table></div>

全ペアを combinations で調べても実際にACした。こちらが素直な解である。

**高速化が可能であることと、高速化が必要であることは別である。**

### 6.1. 最終状態の全ペアを1つずつ確認する

サンプル1の最終状態から、長方形のペアを順に取り出し、隣接していればmergeする。最後に面積を集計する。

<div class="tp-lab"><strong id="tp-pair-title"></strong><svg id="tp-pair-svg" viewBox="0 0 340 310" role="img" aria-label="最終長方形と比較対象"></svg><p id="tp-pair-msg" class="tp-msg" aria-live="polite"></p><p id="tp-pair-groups" style="font-size:.9em"></p><div class="tp-actions"><button id="tp-pair-prev" type="button">← 戻る</button><button id="tp-pair-next" type="button">次へ →</button><button id="tp-pair-reset" type="button">最初から</button></div></div>

## 7. 実装（素直な全探索）

黒マスの個数は長方形の個数とは違う。各長方形の面積 $(r-l)(u-d)$ を、全merge終了後に代表元ごとに加算する。途中で面積を取得しないのでUFのmerge関数を改造する必要もない。

~~~python
from collections import defaultdict as DD
from itertools import combinations
from atcoder.dsu import DSU

N, X, Y = map(int, input().split())

# ① 次の嵐を適用するための長方形の管理
rects = [(0, X, Y, 0)]

for _ in range(N):
    c, a, b = input().split()
    a, b = int(a), int(b)
    nxt = []

    if c == "X":
        for l, r, u, d in rects:
            nr = min(r, a)
            if l < nr:
                nxt.append((l, nr, u-b, d-b))
            nl = max(l, a)
            if nl < r:
                nxt.append((nl, r, u+b, d+b))
    else:
        for l, r, u, d in rects:
            nu = min(u, a)
            if d < nu:
                nxt.append((l-b, r-b, nu, d))
            nd = max(d, a)
            if nd < u:
                nxt.append((l+b, r+b, u, nd))

    rects = nxt

# ② 最終状態の長方形同士の連結関係の管理
uf = DSU(len(rects))

for i, j in combinations(range(len(rects)), 2):
    li, ri, ui, di = rects[i]
    lj, rj, uj, dj = rects[j]

    # 左右方向の連結
    if ri == lj or rj == li:
        if dj < ui and di < uj:
            uf.merge(i, j)

    # 上下方向の連結
    if ui == dj or uj == di:
        if lj < ri and li < rj:
            uf.merge(i, j)

# ③ 連結成分ごとの黒マスの個数
cnt = DD(int)
for i, (l, r, u, d) in enumerate(rects):
    cnt[uf.leader(i)] += (r-l)*(u-d)

print(len(cnt))
print(*sorted(cnt.values()))
~~~

全時点の長方形数の最大を $P$、最終状態の長方形数を $M$ とすると、分割処理は $O(NP)$、連結判定とUFの処理は $O(M^2\alpha(M))$ 以下、面積の集計とソートは $O(M\alpha(M)+M\log M)$。空間は $O(P)$。

## 8. 発展：連結する可能性のある候補だけを取得する

今回の考察では、粗い上限から全ペア探索がTLEすると予想し、先に以下の実装を考えた。

$A$ の右辺に接する可能性があるのは、左辺が $r_A$ にある長方形だけ。欲しい情報を言語化すると、

**左辺のx座標ごとの長方形の管理。**

左辺の座標をkey、該当する長方形の添字のリストをvalueとする。座標を与えて候補をすぐ取得したいので、defaultdict(list) を選ぶ。上下方向についても同様。

~~~python
L = DD(list)
D = DD(list)

for i, (l, r, u, d) in enumerate(rects):
    L[l].append(i)
    D[d].append(i)

for i, (l, r, u, d) in enumerate(rects):
    for j in L[r]:
        lj, rj, uj, dj = rects[j]
        if dj < u and d < uj:
            uf.merge(i, j)

    for j in D[u]:
        lj, rj, uj, dj = rects[j]
        if lj < r and l < rj:
            uf.merge(i, j)
~~~

比較回数は $\sum_i (|L[r_i]|+|D[u_i]|)$。全ペアより候補を絞れるが、一般的な上限は依然として $O(M^2)$。今回の制約では辞書による高速化は必須ではない。

<div class="tp-lab"><strong>辺の座標で候補を限定する</strong><svg id="tp-candidate-svg" viewBox="0 0 340 310" role="img" aria-label="右辺・上辺が一致する候補"></svg><div class="tp-actions"><button id="tp-candidate-prev" type="button">← 長方形</button><button id="tp-candidate-next" type="button">長方形 →</button><button id="tp-candidate-axis" type="button">方向：右</button></div><p id="tp-candidate-msg" class="tp-msg" aria-live="polite"></p></div>

## 9. 今回の考察を振り返る

ABC488 Cでは「文字列・塊」からRLEを連想し、何を取得したいかが定まる前に実装を考えていた。今回は「連結成分」からUFを連想して、必要のない途中のmergeや面積更新を考えてしまった。

データ構造を先に選んだために、本来存在しなかった仕事が発生していた。

<div class="tp-scroll"><table class="tp-table"><thead><tr><th>目的</th><th>何を管理するか</th><th>どう管理するか</th></tr></thead><tbody><tr><td>次の嵐の処理</td><td>黒マス領域を構成する長方形</td><td>list</td></tr><tr><td>最終状態の連結判定</td><td>長方形同士の連結関係</td><td>UF</td></tr><tr><td>答えの取得</td><td>連結成分ごとの面積</td><td>defaultdict(int)</td></tr><tr><td>発展：候補の絞り込み</td><td>辺の座標ごとの長方形</td><td>defaultdict(list)</td></tr></tbody></table></div>

今回の学びは、「何を管理したいか」「その情報をいつ使うか」「必要な取得・更新は何か」を先に言語化すること。次に制約を確認し、必要な手段だけを選ぶ。

**アルゴリズムを使うことが目的なのではなく、考察によって定義した要求を実現することが目的である。**

関連：[単調スタック](MonotonicStack.html)、[ABC488 Cの振り返り](ABC488C_reflection.html)。

検証：本人の報告では辞書版・combinations版の両方がAC。記事と同じ分割・隣接判定のJavaScript実装は公式サンプル2件および小さなグリッド500件のマス単位の愚直シミュレーションと一致。記事のPythonコードを別途ジャッジへ再提出したわけではない。

<style>
.tp-lab{border:1px solid #cbd5e1;border-radius:12px;padding:14px;margin:1em 0;background:#f8fafc;color:#334155;box-sizing:border-box}
.tp-lab svg{display:block;width:100%;max-width:420px;height:auto;margin:8px auto}
.tp-actions{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.tp-actions button{font:inherit;padding:10px 12px;flex:1 1 auto;border:1px solid #94a3b8;border-radius:8px;background:white;color:#334155;cursor:pointer}
.tp-actions button:disabled{opacity:.4;cursor:default}
.tp-actions button:focus-visible{outline:3px solid #2563eb}
.tp-msg{background:white;border-left:3px solid #64748b;padding:10px;min-height:2em;overflow-wrap:anywhere}
.tp-scroll{overflow-x:auto;margin:1em 0}
.tp-table{border-collapse:collapse;width:100%;min-width:280px;font-size:.94em;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.tp-table th,.tp-table td{border:0;border-bottom:1px solid rgba(148,163,184,.35);text-align:left;padding:8px 10px}
.tp-table tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
</style>
<script>
(function(){
const $=id=>document.getElementById(id), ns='http://www.w3.org/2000/svg';
const split=function split(rects,c,a,b,move=true){
 const nxt=[];
 for(const [l,r,u,d] of rects){
  if(c==="X"){let nr=Math.min(r,a),nl=Math.max(l,a);if(l<nr)nxt.push([l,nr,u-(move?b:0),d-(move?b:0)]);if(nl<r)nxt.push([nl,r,u+(move?b:0),d+(move?b:0)]);}
  else{let nu=Math.min(u,a),nd=Math.max(d,a);if(d<nu)nxt.push([l-(move?b:0),r-(move?b:0),nu,d]);if(nd<u)nxt.push([l+(move?b:0),r+(move?b:0),u,nd]);}
 }return nxt;
};
const adjacent=function adjacent(a,b){const [l,r,u,d]=a,[L,R,U,D]=b;return ((r===L||R===l)&&D<u&&d<U)||((u===D||U===d)&&L<r&&l<R);};
const initial=[[0,3,5,0]], xsplit=split(initial,'X',2,2,false), xm=split(initial,'X',2,2), ysplit=split(xm,'Y',-1,1,false), final=split(xm,'Y',-1,1);
const colors=['#2563eb','#059669','#d97706','#9333ea'];
const name=i=>String.fromCharCode(65+i);
function el(svg,tag,attr,txt){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attr))e.setAttribute(k,String(v));if(txt!==undefined)e.textContent=txt;svg.appendChild(e);return e;}
function draw(id,rs,{boundary=null,highlight=null,groups=null,focus=null,axis=null}={}){
 const svg=$(id);svg.replaceChildren();
 const X=x=>80+28*x,Y=y=>222-28*y;
 for(let x=-2;x<=6;x++){el(svg,'line',{x1:X(x),x2:X(x),y1:Y(7),y2:Y(-3),stroke:'#cbd5e1','stroke-width':.7});el(svg,'text',{x:X(x),y:Y(-3)+13,'text-anchor':'middle','font-size':10,fill:'#64748b'},x);}
 for(let y=-3;y<=7;y++){el(svg,'line',{x1:X(-2),x2:X(6),y1:Y(y),y2:Y(y),stroke:'#cbd5e1','stroke-width':.7});el(svg,'text',{x:X(-2)-7,y:Y(y)+3,'text-anchor':'end','font-size':10,fill:'#64748b'},y);}
 rs.forEach(([l,r,u,d],i)=>{
 const col=colors[(groups?groups[i]:i)%colors.length], opacity=highlight&&!highlight.includes(i)?.2:.78;
 el(svg,'rect',{x:X(l),y:Y(u),width:(r-l)*28,height:(u-d)*28,fill:col,opacity,stroke:col,'stroke-width':1.5});
 for(let x=l+1;x<r;x++)el(svg,'line',{x1:X(x),x2:X(x),y1:Y(u),y2:Y(d),stroke:'#fff',opacity:.6});
 for(let y=d+1;y<u;y++)el(svg,'line',{x1:X(l),x2:X(r),y1:Y(y),y2:Y(y),stroke:'#fff',opacity:.6});
 el(svg,'text',{x:(X(l)+X(r))/2,y:(Y(u)+Y(d))/2+4,'text-anchor':'middle','font-weight':'bold','font-size':13,fill:opacity<.3?'#334155':'white'},name(i));
 if(i===focus){let coord=axis==='right'?r:u;el(svg,'line',axis==='right'?{x1:X(coord),x2:X(coord),y1:Y(u),y2:Y(d),stroke:'#dc2626','stroke-width':4}:{x1:X(l),x2:X(r),y1:Y(coord),y2:Y(coord),stroke:'#dc2626','stroke-width':4});}
 });
 if(boundary){const [c,a]=boundary;el(svg,'line',c==='X'?{x1:X(a),x2:X(a),y1:Y(7),y2:Y(-3),stroke:'#b45309','stroke-width':2,'stroke-dasharray':'5 4'}:{x1:X(-2),x2:X(6),y1:Y(a),y2:Y(a),stroke:'#b45309','stroke-width':2,'stroke-dasharray':'5 4'});el(svg,'text',{x:c==='X'?X(a)+5:255,y:c==='X'?20:Y(a)-7,'font-size':11,fill:'#92400e'},c.toLowerCase()+' = '+a);}
}
const frames=[
 [initial,null,'初期状態','長方形1個。黒マスは15個。'],
 [xsplit,['X',2],'① X 2 2：境界で分割','左 [0,2)、右 [2,3) の2長方形。まだ移動していない。'],
 [xm,['X',2],'② X 2 2：平行移動','左を下へ2、右を上へ2。'],
 [ysplit,['Y',-1],'③ Y -1 1：境界で分割','下側と上側に分ける。境界をまたがない長方形は分割されない。'],
 [final,['Y',-1],'④ Y -1 1：平行移動','下側を左へ1、上側を右へ1。全クエリ終了。']
];
let st=0;
function storm(){const [rs,b,t,m]=frames[st];$('tp-storm-title').textContent=t+'（'+(st+1)+'/'+frames.length+'）';draw('tp-storm-svg',rs,{boundary:b});$('tp-storm-msg').textContent=m+' 面積合計 = '+rs.reduce((s,[l,r,u,d])=>s+(r-l)*(u-d),0);$('tp-storm-rows').replaceChildren(...rs.map(([l,r,u,d],i)=>{const tr=document.createElement('tr');for(const v of [name(i),'('+[l,r,u,d].join(', ')+')',(r-l)*(u-d)]){const td=document.createElement('td');td.textContent=v;tr.append(td);}return tr;}));$('tp-storm-prev').disabled=st===0;$('tp-storm-next').disabled=st===frames.length-1;}
function controls(prefix,max,get,set,render){$(prefix+'-prev').addEventListener('click',()=>{set(Math.max(0,get()-1));render();});$(prefix+'-next').addEventListener('click',()=>{set(Math.min(max,get()+1));render();});$(prefix+'-reset').addEventListener('click',()=>{set(0);render();});}
controls('tp-storm',frames.length-1,()=>st,v=>st=v,storm);
function touch(k){const svg=$('tp-touch-svg');svg.replaceChildren();const top=[52,100,120][k],a={x:24,y:28,w:112,h:72},b={x:136,y:top,w:100,h:48};for(const [p,col,label] of [[a,'#2563eb','i'],[b,'#059669','j']]){el(svg,'rect',{x:p.x,y:p.y,width:p.w,height:p.h,fill:col,'fill-opacity':.22,stroke:col,'stroke-width':2});el(svg,'text',{x:p.x+p.w/2,y:p.y+p.h/2+4,'text-anchor':'middle','font-size':16,fill:'#334155'},label);}if(k===0)el(svg,'line',{x1:136,x2:136,y1:52,y2:100,stroke:'#16a34a','stroke-width':5});if(k===1)el(svg,'circle',{cx:136,cy:100,r:4,fill:'#dc2626'});$('tp-touch-msg').textContent=['縦方向の共通部分が正の長さを持つ → 隣接する。','端点が一致するだけ。共通する整数マスはない → 隣接しない。','縦方向に離れている → 隣接しない。'][k];}
document.querySelectorAll('[data-tp-touch]').forEach(b=>b.addEventListener('click',()=>touch(Number(b.dataset.tpTouch))));
const pairs=[];for(let i=0;i<final.length;i++)for(let j=i+1;j<final.length;j++)pairs.push([i,j]);
let ps=0;
function pair(){let p=final.map((_,i)=>i);const root=i=>{while(p[i]!==i)i=p[i];return i;};for(let k=0;k<Math.min(ps,pairs.length);k++){let [i,j]=pairs[k];if(adjacent(final[i],final[j]))p[root(j)]=root(i);}
 let gs=final.map((_,i)=>root(i)),current=ps>0&&ps<=pairs.length?pairs[ps-1]:null;
 draw('tp-pair-svg',final,{groups:gs,highlight:current});
 $('tp-pair-title').textContent=ps===0?'開始：すべて独立':ps===pairs.length+1?'全ペア終了：面積を集計':'ペア '+ps+' / '+pairs.length;
 $('tp-pair-msg').textContent=ps===0?'まだmergeしていない。':ps===pairs.length+1?'出力：連結成分2個、面積 2 13':name(current[0])+' と '+name(current[1])+'：'+(adjacent(final[current[0]],final[current[1]])?'辺を共有する → merge':'隣接しない → 何もしない');
 const groups=new Map();gs.forEach((g,i)=>{if(!groups.has(g))groups.set(g,[]);groups.get(g).push(i);});
 $('tp-pair-groups').textContent='連結成分：'+[...groups.values()].map(g=>'{'+g.map(name).join(', ')+'}（面積 '+g.reduce((a,i)=>{let [l,r,u,d]=final[i];return a+(r-l)*(u-d)},0)+'）').join(' ／ ');
 $('tp-pair-prev').disabled=ps===0;$('tp-pair-next').disabled=ps===pairs.length+1;
}
controls('tp-pair',pairs.length+1,()=>ps,v=>ps=v,pair);
let ci=0,axis='right';
function cand(){let [l,r,u,d]=final[ci],cs=final.flatMap(([L,R,U,D],j)=>j!==ci&&(axis==='right'?L===r:D===u)?[j]:[]);draw('tp-candidate-svg',final,{highlight:[ci,...cs],focus:ci,axis});$('tp-candidate-axis').textContent='方向：'+(axis==='right'?'右':'上');$('tp-candidate-msg').textContent=name(ci)+' の'+(axis==='right'?'右辺 x = '+r:'上辺 y = '+u)+'。候補：'+(cs.map(name).join(', ')||'なし')+'。この候補だけについて共通区間を判定する。';}
$('tp-candidate-prev').addEventListener('click',()=>{ci=(ci+final.length-1)%final.length;cand();});
$('tp-candidate-next').addEventListener('click',()=>{ci=(ci+1)%final.length;cand();});
$('tp-candidate-axis').addEventListener('click',()=>{axis=axis==='right'?'up':'right';cand();});
storm();touch(0);pair();cand();
})();
</script>
