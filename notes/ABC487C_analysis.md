tags: [ABC, 考察, 深掘り]
---
# ABC487C — Melonpan 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc487/tasks/abc487_c)

## 問題概要

N×Nの盤面で左上から右下を目指す。次に食べるマスのかたさは小、大、小、大…と交互に変わり、既に食べたマスには戻れない。食べるマス数の最小値を求める。N ≤ 500。

## 1. 最短なら右・下だけでよいか？

次は公式サンプル1の盤面。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th></th><th>列0</th><th>列1</th><th>列2</th></tr></thead><tbody><tr><td>行0</td><td>7</td><td>5</td><td>1</td></tr><tr><td>行1</td><td>6</td><td>5</td><td>1</td></tr><tr><td>行2</td><td>8</td><td>3</td><td>3</td></tr></tbody></table></div>

右と下だけでは、7→6→8→3の後、同じかたさ3へ進めない。右を先に選んでも次の大きいマスがない。

一方、(0,0)→(1,0)→(2,0)→(2,1)→(1,1)→(1,2)→(2,2) と進むと、7→6→8→3→5→1→3で到達する。上への移動も必要になり得る。

## 2. 探索状態に何を入れるか

次の大小条件は何番目のマスを食べたかで変わり、訪問済みマスも再使用できない。そこで「現在位置、食べた個数、訪問済み集合」を持つ探索を考えたくなる。しかし経路ごとに集合を管理すると指数的に増える。

まず個数の偶奇だけで足りるのではないか。具体的に位置と食べた順番を比べる。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>順番</th><th>座標</th><th>i+jの偶奇</th><th>次のかたさ</th></tr></thead><tbody><tr><td>1</td><td>(0,0)</td><td>偶数</td><td>小</td></tr><tr><td>2</td><td>(1,0)</td><td>奇数</td><td>大</td></tr><tr><td>3</td><td>(2,0)</td><td>偶数</td><td>小</td></tr><tr><td>4</td><td>(2,1)</td><td>奇数</td><td>大</td></tr><tr><td>5</td><td>(1,1)</td><td>偶数</td><td>小</td></tr></tbody></table></div>

上下左右のどの移動でもi+jが1増減する。出発地点の和は0なので、何回遠回りしても、現在位置だけで次の大小条件が決まる。

### 偶奇を別の状態として管理する必要がない理由

同じ(1,1)へ2歩で到着する経路と4歩で到着する経路を考える。実際に値の条件を満たすかは別として、格子上の移動だけならどちらも偶数歩である。1歩進むたびに座標和の偶奇が反転するため、同じマスに偶数歩と奇数歩の両方で到達することはできない。従って、次に必要な大小条件は現在座標から常に復元できる。

ここでは、偶奇を持たない方が速いから捨てるのではなく、偶奇が座標の関数になっているため情報として重複している。

## 3. 訪問済み集合も捨てられるか

現在位置だけで移動可能な隣が決まるなら、各マスを頂点、移動可能な組を有向辺とするグラフを作れる。

仮に経路が同じマスuを2回通った場合、最初のuから2回目のuまでを削除しても、その先の移動条件は変わらない。位置から次の条件が決まるためである。

つまり最短経路は同じマスを2回通らない。最短を求める限り、個々の経路について訪問済み集合を状態に含めなくてもよい。

**ずるいポイント：履歴に依存する条件に見えても、位置の偶奇から復元できる。履歴を捨てた後に最短経路の性質を利用する。**

### 何を管理すれば最短経路を取得できるか

**各マスに到達するまでに食べるマス数の最小値の管理。**

辺の条件は座標と値から決まり、1回の移動で食べるマス数は必ず1増える。従って距離1の頂点、距離2の頂点…の順で調べたい。通常の待ち行列を使えば、先に追加された小さい距離が先に処理される。

初期距離は0ではなく1。開始マスも食べた個数に含まれるからである。訪問済み判定は経路ごとの禁止集合ではなく、最短距離が既に発見されているかの判定として使う。例えば同じマスに3個で到達済みなら、5個で到達する経路をその先まで調べる必要はない。

## 4. 実装

グラフ上の全辺のコストは1なのでBFS。開始マスも数えるため距離の初期値は1。各マスから4方向だけ調べるので時間・空間O(N²)。

~~~python
from collections import deque
N = int(input())
A = [list(map(int,input().split())) for _ in range(N)]
d = [[-1]*N for _ in range(N)]
d[0][0] = 1
q = deque([(0,0)])
while q:
    i,j = q.popleft()
    for di,dj in ((1,0),(-1,0),(0,1),(0,-1)):
        x,y = i+di,j+dj
        if not (0<=x<N and 0<=y<N) or d[x][y]!=-1:
            continue
        if (A[x][y]<A[i][j] if (i+j)%2==0 else A[x][y]>A[i][j]):
            d[x][y] = d[i][j]+1
            q.append((x,y))
print(d[-1][-1])
~~~

## 次の問題への応用

操作回数に依存する条件を見たら、座標・値・他の状態からその情報を復元できないか調べる。関連：[ABC481 D](ABC481D_analysis.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
