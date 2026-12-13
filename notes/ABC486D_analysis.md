tags: [ABC, 考察, 深掘り]
---
# ABC486D — Monsters 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc486/tasks/abc486_d)

> 独立した解法分析。誤考察は想定であり、本人の実際の提出とは区別する。公式解説との照合は未実施。検証は下記のアルゴリズムの小規模比較であり、ジャッジへの提出・AC確認ではない。

## 問題概要

モンスターを順番に見て、現在のレベル以上の条件を満たす相手と戦うか選ぶ（相手のレベル以下ではなく、相手のレベルが自分以下なら戦える）。1勝でレベルが1増え、体力を消費する。最後のモンスターを倒す最小消費体力を求める。N ≤ 6000、レベル・体力は最大10^9。

## 1. 自然な誤考察と反例

想定：最終的に必要な勝利数が分かるなら、安いモンスターから倒せばよい。

次の4体を順番に処理する（各組はレベル、消費体力）。

<div style="overflow-x:auto;margin:1em 0"><table style="border-collapse:collapse;width:100%;border-top:2px solid #64748b;border-bottom:2px solid #64748b;font-size:.94em"><thead><tr style="background:#f1f5f9"><th style="padding:8px;text-align:left">番号</th><th style="padding:8px;text-align:right">レベル</th><th style="padding:8px;text-align:right">消費</th></tr></thead><tbody><tr style="border-top:1px solid #cbd5e1"><td style="padding:8px">1</td><td style="text-align:right;padding:8px">1</td><td style="text-align:right;padding:8px">5</td></tr><tr style="background:#f8fafc;border-top:1px solid #cbd5e1"><td style="padding:8px">2</td><td style="text-align:right;padding:8px">2</td><td style="text-align:right;padding:8px">1</td></tr><tr style="border-top:1px solid #cbd5e1"><td style="padding:8px">3</td><td style="text-align:right;padding:8px">1</td><td style="text-align:right;padding:8px">6</td></tr><tr style="background:#f8fafc;border-top:1px solid #cbd5e1"><td style="padding:8px">4</td><td style="text-align:right;padding:8px">3</td><td style="text-align:right;padding:8px">1</td></tr></tbody></table></div>

最後の前に2勝が必要。先に安い2番を選ぶことはできない。最初に1番を倒すからこそ2番を倒せる。1,2,4番で7が最小。戦える相手をすべて倒すと13になる。

## 2. ずるいポイントと転換点

安い選択肢が存在することと、その選択肢を使えることは違う。順番を勝手に変更する貪欲法ではレベルの条件を保存できない。

一方、過去にどのモンスターを倒したかは、現在のレベルと消費体力に集約できる。処理位置と勝利数が同じなら、今後戦える相手は同じである。高い消費の経路を残す意味はない。

レベルの入力上限は10^9だが、1勝につき1しか増えない。最後の戦闘前までの勝利数は高々N-1。入力値の上限ではなく、操作によって到達できる状態の上限で配列を設計する。

## 3. 解法

dp[k]を、ここまでにk勝したときの最小消費とする。初期値はdp[0]=0。相手のレベルLに対して k+1≥L なら dp[k+1] を dp[k]+P で更新できる。降順更新すれば同じ相手を2回倒さない。

最後の相手は必ず倒すので、前N-1体を処理した後、条件を満たす勝利数の最小値に最後の消費を足す。時間 O(N²)、空間 O(N)。PythonではPyPyを想定するが実機の制限時間は未確認。

~~~python
N = int(input())
A = [tuple(map(int,input().split())) for _ in range(N)]
INF = 10**20
dp = [INF]*(N+1)
dp[0] = 0
for i,(L,P) in enumerate(A[:-1]):
    for k in range(i,L-2,-1):
        v = dp[k]+P
        if v < dp[k+1]:
            dp[k+1] = v
L,P = A[-1]
ans = min(dp[L-1:N],default=INF)
print(-1 if ans==INF else ans+P)
~~~

## 4. 検証と再利用

N=1〜7の乱数ケース1000個で、戦う集合を全列挙する愚直解とDPの結果が一致した。

貪欲が壊れたら、未来の選択肢が同じになる状態は何かを考える。関連：[ABC486 E 振り返り](ABC486E_reflection.html)、[ABC487 C](ABC487C_analysis.html)。
