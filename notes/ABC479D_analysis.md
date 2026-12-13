tags: [ABC, 考察, 深掘り]
---
# ABC479D — Back and Forth Distance 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc479/tasks/abc479_d)

## 問題概要

マスiから左の任意のマスへL_i、右の任意のマスへR_iの費用で移動できる。各クエリでsからtへの最小費用を求める。N,Q ≤ 300000。

## 1. 直接移動が最安だろうか

s=2,t=3、R_2=10,L_2=1,R_1=2とする。直接なら10だが、2→1→3なら1+2=3。目標と逆方向へ動く方が得な場合がある。

<div style="max-width:400px;margin:1em auto"><svg viewBox="0 0 340 115" style="width:100%;height:auto" role="img" aria-label="直接10より逆方向へ迂回して3が安い"><g fill="#dbeafe" stroke="#64748b"><circle cx="35" cy="65" r="17"/><circle cx="170" cy="65" r="17"/><circle cx="305" cy="65" r="17"/></g><g text-anchor="middle" fill="#334155" font-size="13"><text x="35" y="70">1</text><text x="170" y="70">2</text><text x="305" y="70">3</text></g><path d="M188 65H286l-7 -5m7 5-7 5" fill="none" stroke="#d97706" stroke-width="2"/><path d="M153 65H54l7 -5m-7 5 7 5 M35 46Q170 -15 305 46l-8 -2m8 2-4 -7" fill="none" stroke="#059669" stroke-width="2"/><g font-size="12" fill="#334155" text-anchor="middle"><text x="238" y="56">10</text><text x="100" y="56">1</text><text x="170" y="15">2</text><text x="170" y="107">2 → 1 → 3：費用3</text></g></svg></div>

ではダイクストラ法で全辺を扱うか？ 1頂点から左右のすべての頂点へ辺があるので、辺数は二次規模になる。

## 2. 長い経路が本当に必要か

s<tを固定する。最初に右へ動く経路なら、その最初の一歩をtへの直接移動に変えられる。どの右側のマスへ行っても費用はR_sだから、後の移動を全部省いた方がよい。

最初に左へ動く経路なら、いずれ最初の右移動が必要になる。その直前のマスをiとする。それまでは左移動だけなのでi<s。

ここで経路を s→i→t と置き換える。s→iの費用は最初の左移動と同じL_s。i→tは最初の右移動と同じR_i。その他の移動は省ける。

従って最適解は、直接右へ進むか、一度左へ行ってから右へ進むかの2種類だけで十分。iを選ぶのに必要なのは左側のR_iの最小値だけになる。

s>tの場合も左右を入れ替えれば同じである。

**ずるいポイント：経路探索なのに、経路の長さや中間頂点の列を管理する必要がない。** 行き先に依存しないコストから、経路を短縮できる。

## 3. 実装

~~~python
N,Q=map(int,input().split())
INF=10**20
L=[INF]+list(map(int,input().split()))
R=list(map(int,input().split()))+[INF]
pre=[INF]*(N+1)
suf=[INF]*(N+1)
for i in range(N):
    pre[i+1]=min(pre[i],R[i])
for i in range(N-1,-1,-1):
    suf[i]=min(suf[i+1],L[i])
for _ in range(Q):
    s,t=map(int,input().split())
    s-=1
    t-=1
    if s<t:
        print(min(R[s],L[s]+pre[s]))
    else:
        print(min(L[s],R[s]+suf[s+1]))
~~~

O(N+Q)時間、O(N)空間。費用は正なので省いた移動によって費用が増えない。

## 4. 次の問題への応用

経路が複雑に見えたら、連続する操作の一部を同じ費用の1操作に置き換えられないか調べる。関連：[ABC481 D](ABC481D_analysis.html)。

検証：乱数500ケースで全始点からの密グラフDijkstra法と一致。

公式解説との照合・ジャッジ提出は未実施。
