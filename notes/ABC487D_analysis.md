tags: [ABC, 考察, 深掘り]
---
# ABC487D — Two stamps 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc487/tasks/abc487_d)

> 独立した解法分析。誤考察は想定であり、本人の実際の提出とは区別する。公式解説との照合は未実施。検証は下記のアルゴリズムの小規模比較であり、ジャッジへの提出・AC確認ではない。

## 問題概要

点集合Sを平行移動して最大2回塗り、黒マス集合をTと一致させる。可能なら移動量を出力する。N,M ≤ 200000。

## 1. 自然な誤考察と反例

想定：2回押すなら2枚のスタンプでTを重複なく分割する。N個ずつ塗るためM=2Nを必要条件にしたくなる。

しかしS={(1,1),(1,2)}、T={(1,1),(1,2),(1,3)}なら移動量(0,0),(0,1)で作れる。重複する点が1個あるためM=3でもよい。

<div style="max-width:320px;margin:1em auto"><svg viewBox="0 0 300 95" style="width:100%;height:auto" role="img" aria-label="2枚のスタンプが中央で重なる"><g stroke="#94a3b8" fill="#f1f5f9"><rect x="30" y="24" width="65" height="40"/><rect x="95" y="24" width="65" height="40"/><rect x="160" y="24" width="65" height="40"/></g><rect x="30" y="24" width="130" height="40" fill="#2563eb" opacity=".25"/><rect x="95" y="24" width="130" height="40" fill="#059669" opacity=".35"/><rect x="30" y="24" width="130" height="40" fill="none" stroke="#2563eb" stroke-width="2"/><rect x="95" y="24" width="130" height="40" fill="none" stroke="#059669" stroke-width="2"/><text x="127" y="83" text-anchor="middle" font-size="12">中央を重複して塗る</text></svg></div>

## 2. ずるいポイントと転換点

無限平面の2つの移動量は自由に見える。Tのどの点とSのどの点を対応させるか考えると組合せが膨大になる。

そこで点を辞書式順序で並べる。平行移動しても大小関係は保存される。Tの最小点を覆うスタンプの最小点は必ずTの最小点に一致する。もしそれより小さい点があればTの外を塗ってしまう。最大点についても同様。

2枚が別々に両端を担当すれば2つの移動量は一意に決まる。同じ1枚が両端を担当する場合、もう1枚が存在すれば、その辞書式最小点がそれ以上、最大点がそれ以下になる必要がある。平行移動量の辞書式大小から、両条件を満たすには同じ移動量しかない。

## 3. 解法

min(T)-min(S) と max(T)-max(S) の2候補で作った集合の和がTに等しいか調べる。等しければ2回の操作を出力（同じ移動量を2回使ってもよい）。期待時間・空間 O(N+M)。

~~~python
N,M = map(int,input().split())
S = {tuple(map(int,input().split())) for _ in range(N)}
T = {tuple(map(int,input().split())) for _ in range(M)}
def diff(a,b):
    return a[0]-b[0],a[1]-b[1]
a = diff(min(T),min(S))
b = diff(max(T),max(S))
U = {(x+dx,y+dy) for dx,dy in (a,b) for x,y in S}
if U == T:
    print(2)
    print(*a)
    print(*b)
else:
    print(-1)
~~~

## 4. 検証と再利用

2×2盤面の非空部分集合15個ずつをS,Tに選ぶ225組について、Sの最小点をTの全点へ合わせる候補の全ペアを試す愚直解と一致した。

平行移動の自由度が大きいときは、順序が保存される極値を探す。関連：[ABC488 C](ABC488C_analysis.html)。
