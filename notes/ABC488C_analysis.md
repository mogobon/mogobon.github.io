tags: [ABC, 考察, 深掘り]
---
# ABC488C — Swap to Gather 2 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc488/tasks/abc488_c)

## 問題概要

任意の2文字を交換して、すべての1を連続させるための最小交換回数を求める。N ≤ 500000。

## 1. 1の塊を作るのだから、1の塊に注目する？

最初にRLEで既存の1の塊を取り出すのは自然である。長い塊を残せば、それだけ交換しなくてよい1が多いように見える。

しかし S = 1010100011 では、最長の塊は右端の11。1は全部で5個なので、右端の11を含む長さ5の区間は00011となり、交換が3回必要。一方、左端の10101なら2回でよい。

さらに S = 11011 では、右端の11を丸ごと残さなくても11110を1回で作れる。既存の塊の内部に最終形の境界が来てもよい。

ここでRLEの管理変数を増やすと、隣の塊、その隣の塊、塊の一部分まで考慮する必要が出てくる。**既存の塊をどこまで使うかではなく、交換しなくてよい1が何個あるかを直接数えられないか。**

## 2. 交換相手を決める前に、完成形を一つ決めてみる

S = 1001011 を1111000にしたいと仮定する。位置2,3の0と位置6,7の1を交換すればよい。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>交換方法</th><th>1回目</th><th>2回目</th><th>回数</th></tr></thead><tbody><tr><td>方法A</td><td>2 ↔ 6</td><td>3 ↔ 7</td><td>2</td></tr><tr><td>方法B</td><td>2 ↔ 7</td><td>3 ↔ 6</td><td>2</td></tr></tbody></table></div>

対応を入れ替えても回数は同じ。完成形が決まれば、必要なのは区間内の0の個数であって、交換相手の選択ではない。

では、完成形には何通りあるのだろうか。

## 3. 自明な不変量から探索対象を決める

交換の前後で1の総数Kは変わらない。したがって、完成形の1の塊の長さは必ずK。どの1を集めるかを考える代わりに、どの長さKの区間を1で埋めるかを考えられる。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>S = 11011</th><th>区間内の1</th><th>区間内の0</th><th>交換回数</th></tr></thead><tbody><tr><td>[0,4) → 11110</td><td>3</td><td>1</td><td>1</td></tr><tr><td>[1,5) → 01111</td><td>3</td><td>1</td><td>1</td></tr></tbody></table></div>

左端lを決めれば右端はl+K。ここで初めて、区間を全探索するという考察に至る。

**ずるいポイント：問題文の「塊」は操作後の塊であって、操作前の塊とは限らない。また、自明な不変量は探索する変数を減らすための情報である。**

## 4. 正当性と高速化

長さKの区間に1がc個あれば、不足する1と区間外の1は共にK−c個。1回の交換で不足を高々1個減らせ、対応付けて交換すればK−c回で達成できる。

累積和accを作ればc=acc[l+K]−acc[l]。全候補をO(N)時間・O(N)空間で評価できる。

~~~python
N = int(input())
S = input()
K = S.count("1")
acc = [0]*(N+1)
for i, x in enumerate(S):
    acc[i+1] = acc[i] + (x == "1")
print(min(K-acc[l+K]+acc[l] for l in range(N-K+1)))
~~~

## 次の問題への応用

交換の問題では、操作を決める前に完成形を一つ仮定してコストが決まるか調べる。関連：[本番の振り返り・操作可能な図](ABC488C_reflection.html)。

検証：長さ2〜6の1を含む全二進文字列119件について、任意の2文字交換を辺とする多始点BFSの最短距離と区間評価式が一致。 公式解説との照合・ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
