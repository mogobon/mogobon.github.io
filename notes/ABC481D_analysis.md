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

## 2. BFSの順序をどう変えるか

燃料0で到達した頂点uから、無料辺を1本使うと燃料0のまま。有料辺を1本使うと燃料1になる。

探索の待ち行列に燃料1の候補が先に入っていたとしても、後から追加した燃料0の候補を先に処理したい。ここが通常のFIFOとの違い。

現在処理している距離をdとすると、新しい候補の距離はdかd+1の2種類だけ。dの候補は列の先頭、d+1の候補は末尾に加えれば、距離の小さい順を保てる。これが0-1 BFSの発想。

一度発見したことと、最小距離が確定したことは別。より小さい距離で到達できたときは更新する。古い距離の候補は取り出した際に捨てる。

**ずるいポイント：BFSを使うかどうかは操作回数ではなく、最小化する量と辺の重みで決まる。**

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

検証：乱数500グラフでDijkstra法の距離と一致。

公式解説との照合・ジャッジ提出は未実施。
