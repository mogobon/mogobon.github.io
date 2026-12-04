tags: [データ構造]
---
# LCA（最近共通祖先）の実装

[Library Checker：Lowest Common Ancestor](https://judge.yosupo.jp/problem/lca) を題材に、ダブリングによるLCAを導出する。特に、BuildとQueryの違い、深さ調整と共通祖先探索でビットを処理する順序が異なる理由、境界条件を整理する。

## 1. LCAの定義

根付き木において、頂点自身も祖先に含める。頂点 u, v の共通祖先のうち、深さが最大の頂点をLCAと呼ぶ。

<div class="math-block">
$$
\operatorname{LCA}(u,v)=\underset{w\in A(u)\cap A(v)}{\arg\max}\ \operatorname{depth}(w)
$$
</div>

ここで A(u) は u 自身を含む祖先の集合である。

<div style="max-width:360px;margin:1em auto;">
<svg viewBox="0 0 320 205" width="100%" role="img" aria-label="根0、子1と2、頂点2の子3と4">
<g stroke="#94a3b8" stroke-width="2"><path d="M150 25L65 90 M150 25L235 90 M235 90L185 160 M235 90L285 160" fill="none"/></g>
<g fill="#64748b"><circle cx="150" cy="25" r="16"/><circle cx="65" cy="90" r="16"/></g>
<circle cx="235" cy="90" r="18" fill="#16803d"/>
<g fill="#2563eb"><circle cx="185" cy="160" r="16"/><circle cx="285" cy="160" r="16"/></g>
<g fill="white" font-size="14" text-anchor="middle" dominant-baseline="central"><text x="150" y="25">0</text><text x="65" y="90">1</text><text x="235" y="90">2</text><text x="185" y="160">3</text><text x="285" y="160">4</text></g>
<text x="205" y="61" fill="#16803d" font-size="12">LCA(3,4)</text>
<text x="235" y="195" fill="#334155" font-size="12" text-anchor="middle">LCA(2,3) も 2</text>
</svg>
</div>

## 2. なぜダブリングテーブルが必要なのか？

親を管理していれば、根方向に1辺ずつ登れる。

~~~python
for _ in range(d):
    u = parent[u]
~~~

しかし、移動距離 d に比例する時間がかかる。一本道の木ではクエリ1回が O(N) になる。そこで、2冪個先の祖先を前計算する。

<div class="math-block">
$$
dp[u][k]=f(u,2^k)
$$
</div>

f(u,x) は u から根方向に x 辺登った頂点とする。根に到達した後は根に留まると定義する。これにより、任意の距離を2進数で分解して O(log N) 回の参照で移動できる。

## 3. Build：ダブリングテーブルの構築

2^k 辺先に移動し、そこからさらに2^k 辺移動すれば、合計2^(k+1) 辺移動できる。

<div class="math-block">
$$
\begin{aligned}
dp[u][0]&=\operatorname{parent}(u)\\
dp[u][k+1]&=dp[dp[u][k]][k]
\end{aligned}
$$
</div>

~~~python
for k in range(K - 1):
    for u in range(N):
        dp[u][k+1] = dp[dp[u][k]][k]
~~~

k を外側に回すと、参照する k 列が計算済みになる。根0の親は0とする。

### BuildとQueryの違い

| | Build | Query |
|---|---|---|
| 目的 | 祖先の情報を前計算する | 現在地を移動させる |
| 実装 | `dp[u][k+1] = dp[dp[u][k]][k]` | `u = dp[u][k]` |
| 更新対象 | DPテーブル | 現在地 u |

最初は、Buildの漸化式ではなく `u = dp[u][k]` と書けばよいのではないかと考えた。しかし、両者は対立する式ではなく、前計算とその利用という関係にある。

## 4. Query：深さを揃える

v の方が深いものとし、移動距離を次のように定める。

<div class="math-block">
$$
d=\operatorname{depth}(v)-\operatorname{depth}(u)
$$
</div>

v を d 辺だけ登らせれば、u と同じ深さになる。d は既に確定しているので、2進数の各ビットを参照して移動すればよい。

~~~python
if depth[u] > depth[v]:
    u, v = v, u

d = depth[v] - depth[u]
for k in range(K):
    if d & (1 << k):
        v = dp[v][k]
~~~

例えば d=13 なら、1,4,8 辺の移動をどの順に行っても合計13辺になる。

## 5. 深さを揃えた段階で一致する場合

~~~python
if u == v:
    return u
~~~

深さ調整の直後にこの処理を入れる必要がある。一方の頂点が他方の祖先である場合や、最初から同じ頂点である場合は、深さを揃えた時点で既にLCAへ到達している。

第1節の木で `query(2, 3)` を考える。

| 処理 | u | v |
|---|---:|---:|
| 初期状態 | 2 | 3 |
| 深さを揃える | 2 | 2 |
| 不一致なら登る処理 | 2 | 2 |
| 最後に親を返す | 0（誤答） | — |

u=v なら、どの k でも `dp[u][k] == dp[v][k]` であり、後続のループでは移動しない。そのまま `return dp[u][0]` を実行すると、LCAそのものではなくLCAの親を返してしまう。

**後続の探索は「同じ深さにあり、かつ異なる頂点である」ことを前提に、不一致を維持できる最大の移動距離を求める。** u=v の場合は、移動距離0ですら不一致の条件を満たさない。したがって、別の場合として処理する必要がある。

## 6. Query：不一致を維持できる最大の移動距離

深さ調整後の異なる頂点 u,v について、

<div class="math-block">
$$
x^*=\max\{x\geq 0\mid f(u,x)\neq f(v,x)\}
$$
</div>

を求める。ただし x は整数である。両頂点が一度一致すれば、それ以降は同じ祖先を辿るため、不一致の条件には単調性がある。x=0 は条件を満たす。

この最大の移動距離だけ登った地点は、LCAの直前にある。したがって、

<div class="math-block">
$$
\operatorname{LCA}(u,v)=f(u,x^*+1)
$$
</div>

となる。

~~~python
for k in reversed(range(K)):
    if dp[u][k] != dp[v][k]:
        u = dp[u][k]
        v = dp[v][k]

return dp[u][0]
~~~

各桁について、不一致を維持できるなら、そのビットを1にして現在地を更新する。一致する場合は、LCAに到達するか通り越すため、そのビットを0にする。

### なぜ上位ビットから決定するのか？

最大化する移動距離が4のときを考える。

<div class="math-block">
$$
4=(0100)_2
$$
</div>

下位ビットから貪欲に確定すると、1辺、2辺の順に移動して合計3辺になる。次に4辺移動すると合計7辺となり、条件を満たさないため、3で止まる。

<div class="math-block">
$$
(0011)_2=3
$$
</div>

しかし、上位ビットから確定すれば4辺を選べる。下位ビットをすべて1にするより、上位の1ビットを1にする方が、移動距離を最大化するうえで重要である。

## 7. 深さ調整とLCA探索の違い

| | 深さ調整 | LCA探索 |
|---|---|---|
| 移動距離 | 既に確定 | 未確定 |
| 目的 | 指定距離だけ移動 | 条件を満たす移動距離を最大化 |
| ビットの役割 | 参照 | 決定 |
| 昇順 | 可能 | 不可（一般に誤答） |
| 降順 | 可能 | 可能 |

**ビットを参照する処理と、ビットを決定する処理は異なる。**

## 8. 実装

Library Checkerでは頂点番号が0-indexedであり、親の番号は子より小さい。そのため、深さは頂点番号の昇順に計算でき、DFSやBFSは不要である。一般の木では、根からのDFSやBFSなどで深さを計算する。

~~~python
import sys
input = sys.stdin.buffer.readline

N, Q = map(int, input().split())
p = list(map(int, input().split()))
K = N.bit_length()

class LCA:
    def __init__(self):
        self.dp = [[0] * K for _ in range(N)]
        self.depth = [0] * N
        dp = self.dp
        depth = self.depth

        # Build
        for u in range(1, N):
            dp[u][0] = p[u-1]

        for k in range(K-1):
            for u in range(N):
                dp[u][k+1] = dp[dp[u][k]][k]

        for u in range(1, N):
            depth[u] = depth[p[u-1]] + 1

    def query(self, u, v):
        dp = self.dp
        depth = self.depth

        # 深さを揃える
        if depth[u] > depth[v]:
            u, v = v, u

        d = depth[v] - depth[u]
        for k in range(K):
            if d & (1 << k):
                v = dp[v][k]

        # 既にLCAに到達している場合
        if u == v:
            return u

        # 不一致を維持したまま最大限登る
        for k in reversed(range(K)):
            if dp[u][k] != dp[v][k]:
                u = dp[u][k]
                v = dp[v][k]

        return dp[u][0]

lca = LCA()
for _ in range(Q):
    u, v = map(int, input().split())
    print(lca.query(u, v))
~~~

構築時間・メモリは O(N log N)、クエリ1回は O(log N)。最大制約での実行時間およびジャッジでのACは未確認。

### テストケース

~~~text
5 5
0 0 2 2
0 1
0 4
1 2
2 3
3 4
~~~

期待出力：

~~~text
0
0
0
2
2
~~~

同一頂点のクエリ `query(2, 2)` も2を返す必要がある。

## 9. まとめ

- Buildでは祖先の情報を前計算し、Queryではその情報を利用して現在地を更新する。
- 深さ調整では、確定済みの移動距離のビットを参照する。
- LCA探索では、不一致を満たす最大の移動距離のビットを上位から決定する。
- 深さ調整後に一致している場合は、不一致を維持するという探索の前提が成立しないため、先に返す。
- 入力の頂点番号が0-indexedなら、1を引かない。
