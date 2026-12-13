tags: [ABC, 考察, 深掘り]
---
# ABC486C — Skip Lighting 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc486/tasks/abc486_c)

## 問題概要

K間隔で連続するランプを1回の操作でまとめて点灯できる。指定されたoのみが点灯するための最小操作回数を求める。1 ≤ K < N ≤ 300000。

## 1. 連続するoの塊を数えればよいか？

K=1なら連続するoの塊ごとに1回でよい。だからRLEを考えるのは自然である。

K=2に変えるだけでどうなるか。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>S</th><th>通常のoの塊数</th><th>点灯方法</th><th>最小回数</th></tr></thead><tbody><tr><td>o.o</td><td>2</td><td>位置1,3を同時に点灯</td><td>1</td></tr><tr><td>oo.</td><td>1</td><td>位置1と2を別々に点灯</td><td>2</td></tr></tbody></table></div>

連続して並ぶランプが1回で点灯できるとは限らず、離れたランプが同時に点灯できる。通常の文字列上の隣接関係が、操作にとっての隣接関係ではない。

## 2. では、どんな順に並べれば隣接になるか？

K=2, S=oo.oo の例を、位置1〜5として見る。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>開始位置</th><th>1回の操作で進める位置</th><th>目標状態</th></tr></thead><tbody><tr><td>1</td><td>1 → 3 → 5</td><td>o.o</td></tr><tr><td>2</td><td>2 → 4</td><td>oo</td></tr></tbody></table></div>

位置1と2の列は交わらない。位置1から2へは何回Kを足しても到達できない。

一般化すると、iからi+Kへ移動してもi mod Kは不変。従ってK個の剰余類に分ければ、各列では普通の連続区間の点灯問題になる。

この例では奇数位置の列o.oに2回、偶数位置の列ooに1回、合計3回必要。最初に考えたRLEが、並べ替えた後の各列ではそのまま有効になる。

### なぜ列の中の塊数が答えになるか

同じ剰余類のoを1回でまとめて点灯できるのは、その間の全ての位置がoの場合に限る。途中に.があれば、それを一緒に点灯してしまい、以後消灯できない。例えば位置1,3,5がo,.,oなら1と5を同時に選ぶ操作は不可能である。

逆にoが連続している部分は、先頭を選び、Kずつ進む操作1回で全て点灯できる。よって剰余類ごとのoの塊の個数が下限でもあり、達成可能でもある。

## 3. 実際にK本の列を作る必要はあるか？

RLEで数えたいのはoの塊の開始位置である。現在の位置iがoで、同じ剰余類で一つ前の位置が存在しない、または消灯の.なら、新しい塊が始まる。

一つ前の位置はi−Kである。よって元の文字列を1回走査するだけでよい。

**ずるいポイント：RLEの考察は誤りではなく、RLEを適用する順序が問題だった。操作が定める隣接関係を先に特定する。**

### 管理するのは塊そのものか、塊の開始数か

**各ランプが、K間隔で並ぶ点灯区間の開始位置であるかの判定。**

答えに必要なのは開始位置の総数だけ。塊の長さを保存したり、K本の文字列を作ったりしなくてよい。0-indexedでi<Kなら直前のランプは存在しない。それ以外ならS[i-K]だけを取得すれば十分。S[i]が.ならどの場合でも加算しない。

S=oo.oo,K=2 でi=0,1,4が開始位置になる。i=3は直前のi=1がoなので加算しない。こうしてRLEを使う前に、必要な情報をさらに小さくできる。

## 4. 正当性と実装

異なる剰余類を同時に点灯できず、同じ列でも.を飛び越すことはできない。各oの塊には少なくとも1回が必要であり、その塊を1回で点灯すれば下限を達成する。時間O(N)、入力を含む空間O(N)。

~~~python
N,K = map(int,input().split())
S = input()
print(sum(S[i]=="o" and (i<K or S[i-K]!="o")
          for i in range(N)))
~~~

## 次の問題への応用

区間や塊を扱う問題では、何を隣接と定義するかを操作から考える。関連：[ABC488 C](ABC488C_analysis.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
