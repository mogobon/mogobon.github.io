tags: [ABC, 考察, 深掘り]
---
# ABC482C — Band Count 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc482/tasks/abc482_c)

## 問題概要

H×Wのグリッド上にN個の駒がある。指定された行の範囲、または列の範囲にある駒の数をQ回求める。H,W ≤ 10^9、N,Q ≤ 300000。

## 1. グリッドを作る必要はあるか？

最初はグリッドに駒を配置して二次元累積和を取る発想が自然。しかしH,Wが10^9では配列を作れない。

そこで駒を座標だけで持つことにする。毎回N個を調べればメモリは足りるが、時間O(NQ)が問題になる。

駒が (1,4),(3,1),(3,5),(7,2) にあるとする。2〜4行にある駒を数えると、答えは2。3行にある駒の列を1から8へ変更しても、答えは変わらない。

<div class="tbw"><table class="tb"><thead><tr><th>駒</th><th>行</th><th>列</th><th>2〜4行に含むか</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>4</td><td>×</td></tr><tr><td>2</td><td>3</td><td>1</td><td>○</td></tr><tr><td>3</td><td>3</td><td>5</td><td>○</td></tr><tr><td>4</td><td>7</td><td>2</td><td>×</td></tr></tbody></table></div>

列を見なくても全く同じ判定ができる。行クエリのときは行座標だけ、列クエリのときは列座標だけが必要。

## 2. さらに数える対象を連続区間にする

行座標をソートすると [1,3,3,7]。2以上の最初の位置は添字1、4より大きい最初の位置は添字3。該当する駒は添字[1,3)の2個になる。

同じ行に複数の駒が存在するのでsetで重複を除くと誤り。座標の種類ではなく駒の数を数える。

**ずるいポイント：グリッドの問題なのに、二次元の情報を保持する必要がない。** クエリの条件式 u≤R_i≤d にC_iが登場しないことが、次元を減らす根拠になる。

## 3. 実装

~~~python
from bisect import bisect_left,bisect_right
H,W,N,Q = map(int,input().split())
R,C = [],[]
for _ in range(N):
    r,c = map(int,input().split())
    R.append(r)
    C.append(c)
R.sort()
C.sort()
for _ in range(Q):
    t,l,r = map(int,input().split())
    a = R if t==1 else C
    print(bisect_right(a,r)-bisect_left(a,l))
~~~

時間O((N+Q)log N)、空間O(N)。ソート後、条件を満たす添字が連続するため二分探索が使える。

## 4. 次の問題への応用

座標や状態を保存する前に、答えの条件式に本当に登場する変数だけを残す。関連：[ABC488 C](ABC488C_analysis.html)。

検証：乱数500ケースで全駒の直接集計と一致。

<style>
.tbw{overflow-x:auto;margin:1em 0}.tb{border-collapse:collapse;width:100%;min-width:280px;line-height:1.65;font-size:.94em;border-top:2px solid #64748b;border-bottom:2px solid #64748b}.tb th,.tb td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 9px;text-align:left;vertical-align:top}.tb thead th{background:rgba(148,163,184,.12);font-weight:700;border-bottom:1px solid #94a3b8}.tb tbody tr:nth-child(even){background:rgba(148,163,184,.08)}.tb tbody tr:last-child td{border-bottom:0}
</style>

公式解説との照合・ジャッジ提出は未実施。
