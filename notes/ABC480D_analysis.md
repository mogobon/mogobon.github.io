tags: [ABC, 考察, 深掘り]
---
# ABC480D — Concatenation of Prefixes 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc480/tasks/abc480_d)

## 問題概要

Aの長さ1,2,…,Nの接頭辞を順番に連結した巨大な数列Bについて、区間和をQ回求める。N,Q ≤ 100000。

## 1. 累積和が必要だが、Bを作れない

A=(2,-1,4,3)を例にする。

<div class="tbw"><table class="tb"><thead><tr><th>ブロック</th><th>内容</th><th>終了位置</th><th>ブロック和</th><th>累計和</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>1</td><td>2</td><td>2</td></tr><tr><td>2</td><td>2,-1</td><td>3</td><td>1</td><td>3</td></tr><tr><td>3</td><td>2,-1,4</td><td>6</td><td>5</td><td>8</td></tr><tr><td>4</td><td>2,-1,4,3</td><td>10</td><td>8</td><td>16</td></tr></tbody></table></div>

Bの先頭8要素の和を求めたい。最初の3ブロックは丸ごと含まれ、第4ブロックは2要素だけ含まれる。

つまり 8+ (2-1)=9。Bを作らなくても、完全に含まれるブロックの和と、端数の和が分かれば計算できる。

## 2. 何を累積和として保存するか

Aの先頭i個の和をP[i]とする。第iブロックの和がP[i]そのものになる。

完全なブロックk個の合計は P[1]+…+P[k]。ここでもう一度累積和を作る。Qと区別してこれをF[k]と呼ぶ。

ブロック番号kを決めるためには値の和ではなく、要素数を見ればよい。最初のkブロックの総要素数は T[k]=k(k+1)/2。Aに負の値があってもTは単調増加する。

Bの先頭t個に含まれる完全ブロック数は T[k]≤t を満たす最大のk。端数は t-T[k]。したがって先頭t個の和は F[k]+P[t-T[k]]。

**ずるいポイント：累積和の問題なのに対象の数列を実体化できない。** 累積和を位置の階層（ブロック内とブロック間）に分けると、N要素の情報で十分になる。

## 3. 実装

~~~python
from bisect import bisect_right
N,Q = map(int,input().split())
A = list(map(int,input().split()))
P=[0]
F=[0]
for a in A:
    P.append(P[-1]+a)
    F.append(F[-1]+P[-1])
T=[k*(k+1)//2 for k in range(N+1)]
def pref(t):
    k=bisect_right(T,t)-1
    return F[k]+P[t-T[k]]
for _ in range(Q):
    l,r=map(int,input().split())
    print(pref(r)-pref(l-1))
~~~

O(N+Q log N)時間、O(N)空間。t=0も末尾も同じ式で処理できる。

## 4. 次の問題への応用

巨大な列が小さな列の繰り返しで作られているとき、全体の添字をブロック番号とブロック内添字に分ける。関連：[ABC482 C](ABC482C_analysis.html)。

検証：乱数300配列についてBを実際に連結し、全接頭辞の和と一致。

<style>
.tbw{overflow-x:auto;margin:1em 0}.tb{border-collapse:collapse;width:100%;min-width:280px;line-height:1.65;font-size:.94em;border-top:2px solid #64748b;border-bottom:2px solid #64748b}.tb th,.tb td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 9px;text-align:left;vertical-align:top}.tb thead th{background:rgba(148,163,184,.12);font-weight:700;border-bottom:1px solid #94a3b8}.tb tbody tr:nth-child(even){background:rgba(148,163,184,.08)}.tb tbody tr:last-child td{border-bottom:0}
</style>

公式解説との照合・ジャッジ提出は未実施。
