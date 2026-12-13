tags: [ABC, 考察, 深掘り]
---
# ABC485D — ABC|ABC|ABC 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc485/tasks/abc485_d)

> 独立した解法分析。誤考察は想定であり、本人の実際の提出とは区別する。公式解説との照合は未実施。検証は下記のアルゴリズムの小規模比較であり、ジャッジへの提出・AC確認ではない。

## 問題概要

A,B,Cからなる文字列を3つの非空区間に分割し、各区間が3種類すべてを含む区切り方の個数を求める。N ≤ 300000。

## 1. 自然な誤考察と反例

想定：左からA,B,Cが揃った瞬間に切ればよい。これは条件を満たす分割の存在判定には役立つが、全分割を数えるには不十分。

S=ABCABCABCABCでは、例えば区切りを3,6にしても、4,8にしても、6,9にしても条件を満たす。すべての長さ3以上の部分文字列に3種類が含まれるので、各区間の長さを3+x,3+y,3+zとすると x+y+z=3。答えは10通り。

## 2. ずるいポイントと転換点

「2箇所で区切る」から2変数の全探索を考えたくなるが、1箇所を固定した後のもう一方の有効範囲には単調性がある。

0-indexedで区間を [0,i), [i,j), [j,N) とする。iを固定すると、中央区間はjを大きくするほど文字を失わない。右区間はjを大きくするほど文字を失う。したがって、両条件を満たすjは連続した整数区間になる。

## 3. 解法

各文字の最初の出現位置の最大値+1をlo、最後の出現位置の最小値をhiとする。左区間の条件は i≥lo、右区間は j≤hi。

i以降の各文字の最初の出現位置を管理し、その最大値をmとすると中央区間には j≥m+1 が必要。よって有効なjは [m+1,hi] の整数で、個数は max(0,hi-m)。

<div style="max-width:420px;margin:1em auto"><svg viewBox="0 0 350 90" style="width:100%;height:auto" role="img" aria-label="固定したiから中央を満たす下限と右を満たす上限"><path d="M20 43H330" stroke="#94a3b8" stroke-width="2"/><path d="M145 43H263" stroke="#059669" stroke-width="8" stroke-linecap="round"/><g stroke="#475569" stroke-width="1.5"><path d="M70 30V58 M145 30V58 M263 30V58"/></g><g font-size="12" fill="#334155" text-anchor="middle"><text x="70" y="20">i</text><text x="145" y="20">m+1</text><text x="263" y="20">hi</text><text x="203" y="78" fill="#047857">有効なjの範囲</text></g></svg></div>

右からiを走査すれば、各文字の次の出現位置を3要素の配列で更新できる。時間 O(N)、入力以外の空間 O(1)。

~~~python
N = int(input())
S = input()
first = [S.find(c) for c in "ABC"]
last = [S.rfind(c) for c in "ABC"]
if -1 in first:
    print(0)
else:
    lo = max(first)+1
    hi = min(last)
    nxt = [N]*3
    ans = 0
    for i in range(N-1,-1,-1):
        nxt[ord(S[i])-65] = i
        if i >= lo:
            ans += max(0,hi-max(nxt))
    print(ans)
~~~

## 4. 検証と再利用

長さ3〜9の全ABC文字列について、2箇所の切断位置を全列挙する愚直解と一致した。

区間の存在判定と数え上げを区別する。一方を固定したとき、残りの変数が条件を満たす範囲を閉区間として定義する。関連：[ABC488 C](ABC488C_analysis.html)。
