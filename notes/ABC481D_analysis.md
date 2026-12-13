tags: [ABC, 考察, 深掘り]
---
# ABC481D — Autopilot 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc481/tasks/abc481_d)

## 問題概要

有向グラフの各頂点から、行き先番号が最小の辺は無料、それ以外も燃料1で利用できる。SからTへの最小燃料を求める。N,M ≤ 200000。

## 1. 普通のBFSでは何を最小化しているか

例えば辺 1→2,1→4,2→3,3→4 があるとする。

<div style="max-width:400px;margin:1em auto"><svg viewBox="0 0 340 125" style="width:100%;height:auto" role="img" aria-label="3本の無料辺と1本の有料辺"><defs><marker id="ar481" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#64748b"/></marker></defs><g fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#ar481)"><path d="M45 45H105 M140 45H200 M235 45H295"/><path d="M30 62Q170 145 310 62" stroke="#d97706"/></g><g fill="#dbeafe" stroke="#64748b"><circle cx="30" cy="45" r="16"/><circle cx="125" cy="45" r="16"/><circle cx="220" cy="45" r="16"/><circle cx="310" cy="45" r="16"/></g><g text-anchor="middle" font-size="12" fill="#334155"><text x="30" y="49">1</text><text x="125" y="49">2</text><text x="220" y="49">3</text><text x="310" y="49">4</text><text x="75" y="35">0</text><text x="175" y="35">0</text><text x="265" y="35">0</text><text x="170" y="116" fill="#b45309">1</text></g></svg></div>

普通のBFSなら1→4を最短とする（1辺）。しかし燃料は1。1→2→3→4は3辺でも燃料0である。

「移動回数」ではなく「有料辺を使った回数」を距離としたい。無料と有料の操作を別々の複雑な状態にする必要はなく、各辺の重みに0と1を割り当てれば表現できる。

### まず最短距離の意味を決める

**出発点から各頂点へ到達するまでの、最小燃料消費量の管理。**

目的地だけを管理しても、その手前の頂点にいくらで到達できるかが分からない。各頂点について最小燃料を保持し、辺を1本進むときに必要な燃料だけを足して更新する。この要求なら、まず重み付き最短経路の一般的な解法であるDijkstra法が使える。

しかし重みが0と1の2種類だけであることから、優先度付きキューをさらに簡単にできる可能性がある。ここでは、先に0-1 BFSという名前を思い出す必要はない。処理待ちの頂点を距離の小さい順に取得したい、という要求から考える。

## 2. BFSの順序をどう変えるか

燃料0で到達した頂点uから、無料辺を1本使うと燃料0のまま。有料辺を1本使うと燃料1になる。

探索の待ち行列に燃料1の候補が先に入っていたとしても、後から追加した燃料0の候補を先に処理したい。ここが通常のFIFOとの違い。

現在処理している距離をdとすると、新しい候補の距離はdかd+1の2種類だけ。dの候補は列の先頭、d+1の候補は末尾に加えれば、距離の小さい順を保てる。これが0-1 BFSの発想。

一度発見したことと、最小距離が確定したことは別。より小さい距離で到達できたときは更新する。古い距離の候補は取り出した際に捨てる。

**ずるいポイント：BFSを使うかどうかは操作回数ではなく、最小化する量と辺の重みで決まる。**

### 待ち行列の前後に追加する理由

<div id="deep-481d" style="border:1px solid #94a3b8;border-radius:10px;padding:12px;margin:1em 0">
<strong>辺 1→2, 1→4, 2→3, 3→4</strong><p data-step aria-live="polite"></p>
<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:.95em"><thead><tr><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">処理中</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">次の待ち行列（頂点,燃料）</th></tr></thead><tbody data-rows></tbody></table></div>
<p data-note aria-live="polite"></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-prev style="padding:8px">← 戻る</button><button type="button" data-next style="padding:8px">次へ →</button><button type="button" data-reset style="padding:8px">最初から</button></div></div>
<script>
(function(){const e=document.getElementById("deep-481d"),q=s=>e.querySelector(s),frames=[["出発",[[1,"(1,0)"]],"距離0から開始。"],["1の辺を処理",[[1,"(2,0), (4,1)"]],"無料の2を先頭、有料の4を末尾へ。"],["2の辺を処理",[[2,"(3,0), (4,1)"]],"後から発見した距離0を先に処理する。"],["3の辺を処理",[[3,"(4,0), (4,1)"]],"4の暫定距離を1から0に更新。"],["4を確定",[[4,"(4,1)"]],"最小燃料0。古い(4,1)は捨てる。"]];let i=0;function render(){const f=frames[i];q("[data-step]").textContent=(i+1)+" / "+frames.length+"　"+f[0];q("[data-rows]").replaceChildren(...f[1].map((row,k)=>{const tr=document.createElement("tr");if(k%2)tr.style.background="rgba(148,163,184,.10)";for(const v of row){const td=document.createElement("td");td.textContent=v;td.style.padding="7px 6px";td.style.borderBottom="1px solid rgba(148,163,184,.3)";tr.append(td);}return tr;}));q("[data-note]").textContent=f[2];q("[data-prev]").disabled=i===0;q("[data-next]").disabled=i===frames.length-1;}q("[data-prev]").onclick=()=>{i--;render();};q("[data-next]").onclick=()=>{i++;render();};q("[data-reset]").onclick=()=>{i=0;render();};render();})();
</script>

普通のBFSのように「最初に訪問したとき確定」とすると4の答えが1になってしまう。重み0の辺があるため、訪問済みかどうかではなく、現在の最小燃料より小さく更新できるかを判定する必要がある。古い候補を捨てる判定は、同じ頂点を古い距離で再処理するのを防ぐ。

## 3. 実装

~~~python
from collections import deque
N,M,S,T = map(int,input().split())
S-=1
T-=1
g=[[] for _ in range(N)]
for _ in range(M):
    a,b=map(int,input().split())
    g[a-1].append(b-1)
z=[min(v,default=-1) for v in g]
INF=10**9
d=[INF]*N
d[S]=0
q=deque([(S,0)])
while q:
    u,du=q.popleft()
    if d[u]!=du:
        continue
    for v in g[u]:
        w=int(v!=z[u])
        nd=du+w
        if nd<d[v]:
            d[v]=nd
            if w:
                q.append((v,nd))
            else:
                q.appendleft((v,nd))
print(-1 if d[T]==INF else d[T])
~~~

O(N+M)時間・空間。距離順に確定した頂点から各辺を調べるため線形になる。

## 4. 次の問題への応用

無料操作と有料操作があるとき、最短経路の距離を「操作の数」から「支払ったコスト」に定義し直す。関連：[ABC486 E 振り返り](ABC486E_reflection.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

公式解説との照合・ジャッジ提出は未実施。
