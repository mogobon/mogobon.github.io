tags: [ABC, 考察, 深掘り]
---
# ABC479C — Bento Packing 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc479/tasks/abc479_c)

## 問題概要

N個のおかずから、体積の合計がW以下になるように選び、おいしさの合計を最大化する。N≤20、Wおよび各値は最大10^9。

## 1. ナップサックと認識してもDPとは限らない

価値・重量・容量があるため、重量を添字にするDPを考えるのは自然。しかしW=10^9なら配列が大きすぎる。

では価値の高いものから選べばよいか。W=4、(価値,体積)が (5,4),(3,2),(3,2) なら先頭の品1つで5、後ろ2つなら6になる。価値順の貪欲は失敗する。

比率順にも反例がある。W=4、(4,3),(5,4)では前者の比率が大きいが、後者を選ぶ方が価値は高い。

### 制約を見て、何を全探索するか決める

容量Wが10^9だからといって、最適化問題そのものが難しいとは限らない。自由に決められる変数は各おかずを選ぶか選ばないかの2択であり、Wは選択肢の個数ではなく、選び終えた集合を判定するための定数である。この区別から、WではなくNに注目できる。

全ての集合を列挙する場合、最大2^20=1,048,576通り。体積に関するDPは10^9状態必要になる可能性がある。DPの名前を知っていることより、実際に管理する状態の数が制約に収まるかを確認する方が重要である。

## 2. 容量ではなく品物の個数に注目する

小さいN=3で選ぶ・選ばないを全部書く。

<div class="tbw"><table class="tb"><thead><tr><th>選択</th><th>価値</th><th>体積</th><th>W=4</th></tr></thead><tbody><tr><td>000</td><td>0</td><td>0</td><td>○</td></tr><tr><td>100</td><td>5</td><td>4</td><td>○</td></tr><tr><td>010 / 001</td><td>3</td><td>2</td><td>○</td></tr><tr><td>011</td><td>6</td><td>4</td><td>○</td></tr><tr><td>110 / 101</td><td>8</td><td>6</td><td>×</td></tr><tr><td>111</td><td>11</td><td>8</td><td>×</td></tr></tbody></table></div>

選択肢は2^N。N=20なら約105万通りである。指数時間という名前だけで候補から外すべきではない。

各選択について毎回N個を加算するとO(N2^N)になる。だが品物を順番に選ぶDFSなら、それまでの体積と価値を引数に持ち、1個追加するごとにO(1)で更新できる。正の体積なので容量超過の枝は捨てられる。

**ずるいポイント：典型のナップサックDPが使える形でも、容量の制約とNの制約を比較すると全探索の方が自然になる。**

### 全探索の途中で何を管理したいか

**現在までに選んだおかずの体積とおいしさの合計の管理。**

i番目までの選択内容を毎回すべて再集計する必要はない。次のおかずを選ぶなら体積と価値を足し、選ばないならそのまま次へ進む。今後の体積は正なので、一度容量を超えた枝は後から有効にならない。この枝を探索しないことも正当化できる。

DFSはこの2択の木を自然に列挙する方法であり、各節点で必要な更新は定数回だけ。全品を選べる場合が最大規模で、木の節点数は2^(N+1)−1。制限時間内かは実際の言語・実装でも確認する必要があるが、少なくとも容量を添字にするDPより自然な候補である。

## 3. 実装

~~~python
N,W=map(int,input().split())
A=[tuple(map(int,input().split())) for _ in range(N)]
def dfs(i,v,w):
    if i==N:
        return v
    a,b=A[i]
    ans=dfs(i+1,v,w)
    if w+b<=W:
        ans=max(ans,dfs(i+1,v+a,w+b))
    return ans
print(dfs(0,0,0))
~~~

時間O(2^N)、空間O(N)。実機での制限時間は未確認。

## 4. 次の問題への応用

DPの典型名を思い出した後にも、各変数の制約を見て候補の個数を数値で見積もる。容量を添字にする必要がない可能性も残す。関連：[ABC486 D](ABC486D_analysis.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.tbw{overflow-x:auto;margin:1em 0}.tb{border-collapse:collapse;width:100%;min-width:280px;line-height:1.65;font-size:.94em;border-top:2px solid #64748b;border-bottom:2px solid #64748b}.tb th,.tb td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 9px;text-align:left;vertical-align:top}.tb thead th{background:rgba(148,163,184,.12);font-weight:700;border-bottom:1px solid #94a3b8}.tb tbody tr:nth-child(even){background:rgba(148,163,184,.08)}.tb tbody tr:last-child td{border-bottom:0}
</style>

公式解説との照合・ジャッジ提出は未実施。
