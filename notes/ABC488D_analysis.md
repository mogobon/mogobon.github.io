tags: [ABC, 考察, 深掘り]
---
# ABC488D — Moving Rooms 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc488/tasks/abc488_d)

> 独立した解法分析。誤考察は想定であり、本人の実際の提出とは区別する。公式解説との照合は未実施。検証は下記のアルゴリズムの小規模比較であり、ジャッジへの提出・AC確認ではない。

## 問題概要

N人が各部屋から指定先へ同時に移動する。いつか同じ部屋になる人のペア数を求める。N ≤ 200000。

## 1. 自然な誤考察と反例

想定：移動先を辺としてUnion-Findで連結成分を作り、成分内の全ペアを数える。いつか同じ閉路へ入るためもっともらしい。

しかしP=(2,1)では2人は毎回部屋を交換するだけで一度も出会わない。連結成分は1個だが答えは0。

<div style="margin:1em auto;max-width:360px"><svg viewBox="0 0 320 105" style="width:100%;height:auto" role="img" aria-label="2人が位置を交換し続ける"><g fill="#dbeafe" stroke="#2563eb"><circle cx="60" cy="45" r="22"/><circle cx="260" cy="45" r="22"/></g><g text-anchor="middle" fill="#334155" font-size="15"><text x="60" y="50">1</text><text x="260" y="50">2</text></g><path d="M85 35 Q160 0 235 35 l-9 -1 m9 1 -5 -8 M235 55 Q160 90 85 55 l9 1 m-9 -1 5 8" stroke="#64748b" fill="none" stroke-width="2"/><text x="160" y="100" text-anchor="middle" font-size="12">同じ閉路でも同時刻には一致しない</text></svg></div>

## 2. ずるいポイントと転換点

必要なのは同じ頂点に「いつか各自が」到達することではなく、同時刻の一致。一方、一度合流した人はその後ずっと同じ場所へ移る。

全ペアの合流時刻を調べる代わりに、十分後の共通時刻を一つ固定できないか考える。N回移動すれば全員が閉路上にいる。閉路上の移動は単射なので、その時点で異なる人が後から合流することはない。

## 3. 解法

f=Pとして、2倍ずつ合成する。全頂点に対し f(f(i)) を計算すれば移動回数が2倍になる。2の冪がN以上になった時点の行き先ごとに人数cを集計し、c(c-1)/2を加算。時間 O(N log N)、空間 O(N)。

~~~python
from collections import Counter
N = int(input())
f = [x-1 for x in map(int,input().split())]
t = 1
while t < N:
    f = [f[x] for x in f]
    t *= 2
print(sum(c*(c-1)//2 for c in Counter(f).values()))
~~~

## 4. 検証と再利用

N=2〜5の全写像について、全ペアをN回直接移動する愚直解と倍々合成による集計が一致した。

「いつか成立する」が一度成立すると永久に成立する性質なら、全時刻を探索せず、十分後の一時点に帰着できないか考える。関連：[ABC486 E 振り返り](ABC486E_reflection.html)。
