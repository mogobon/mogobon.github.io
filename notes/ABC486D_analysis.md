tags: [ABC, 考察, 深掘り]
---
# ABC486D — Monsters 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc486/tasks/abc486_d)

## 問題概要

レベル1から始め、順にモンスターを処理する。相手のレベルが自分以下なら、戦うか選べる。戦うと体力を消費しレベルが1上がる。最後のモンスターを倒す最小消費体力を求める。N ≤ 6000、L_i,P_i ≤ 10^9。

## 1. 必要な勝利数を決めて、安い相手を選べばよいか？

最後の相手のレベルが3なら、その前に2勝すれば戦える。消費の安い2体を選びたくなる。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>モンスター</th><th>必要レベル</th><th>消費体力</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>5</td></tr><tr><td>2</td><td>2</td><td>1</td></tr><tr><td>3</td><td>1</td><td>2</td></tr><tr><td>4</td><td>3</td><td>1</td></tr></tbody></table></div>

最後の前の安い2体は2番と3番（消費1,2）。しかし1番を見送るとレベル1のままなので、2番とは戦えない。後から3番でレベルを上げても、2番まで戻れない。

一方、1番と2番なら順に戦えて、最後も倒せる。消費は5+1+1=7。

安い相手を選ぶには、その相手に到達した時点で必要なレベルを確保する必要がある。価値の大小だけでなく、選んだ順番に依存している。

## 2. 何が違う経路を区別する必要があるか？

1〜3番を処理した段階で、戦った集合を列挙してみる。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>戦った相手</th><th>現在レベル</th><th>消費体力</th></tr></thead><tbody><tr><td>なし</td><td>1</td><td>0</td></tr><tr><td>1</td><td>2</td><td>5</td></tr><tr><td>3</td><td>2</td><td>2</td></tr><tr><td>1,2</td><td>3</td><td>6</td></tr><tr><td>1,3</td><td>3</td><td>7</td></tr><tr><td>1,2,3</td><td>4</td><td>8</td></tr></tbody></table></div>

集合{1}と{3}は過去の選択が異なるが、現在レベルは同じ2。次の相手と戦える条件はどちらも同じである。消費の少ない{3}だけ残せばよい。

集合{1,2}と{1,3}についても、消費6の方だけを残せる。

ここから、戦った集合そのものを状態として持つのではなく、処理済みの相手の数と勝利数kに情報を圧縮できる。現在レベルはk+1から復元可能。kは入力の最大レベル10^9ではなく、処理済みの相手の数を上限とする。

## 3. 具体例を表にして更新規則を見つける

dp[k]をここまでk勝した最小消費体力とする。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>処理済み</th><th>0勝</th><th>1勝</th><th>2勝</th><th>3勝</th></tr></thead><tbody><tr><td>なし</td><td>0</td><td>∞</td><td>∞</td><td>∞</td></tr><tr><td>1番</td><td>0</td><td>5</td><td>∞</td><td>∞</td></tr><tr><td>2番</td><td>0</td><td>5</td><td>6</td><td>∞</td></tr><tr><td>3番</td><td>0</td><td>2</td><td>6</td><td>8</td></tr></tbody></table></div>

2番の必要レベルは2。0勝の状態からは戦えないが、1勝の状態なら体力1を払って2勝へ移れる。見送った状態もそのまま残す。

3番を処理するとき、もし1勝の値を2に更新してから2勝を更新したら、3番を2回使ったことになってしまう。従ってkを大きい方から順に走査し、更新済みの状態を同じ相手で再利用しない。

**ずるいポイント：戦えるか否かが過去の選択に依存するのに、過去の選択を丸ごと管理する必要はない。現在レベルが同じなら以降の選択肢も同じである。**

## 4. 実装

最後の相手だけは戦うことが必須。前N−1体で、最後の必要レベル以上になる状態のうち最小消費を選び、最後の消費を加える。存在しなければ−1。

時間O(N²)、空間O(N)。同じ状態からは将来のコストも同じように加算されるため、最小消費だけを残してよい。Pythonの実機制限時間は未確認。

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

## 次の問題への応用

選ぶ・選ばない問題で貪欲が破綻したら、異なる選択履歴のうち将来の条件が同じになるものを探す。また、状態の上限は入力値の最大値ではなく、実際に到達できる範囲で考える。関連：[ABC486 E](ABC486E_reflection.html)。

検証：N=1〜7の乱数1000件で、戦う集合の全列挙とDPの結果が一致。 公式解説との照合・ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
