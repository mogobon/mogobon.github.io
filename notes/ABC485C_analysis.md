tags: [ABC, 考察, 深掘り]
---
# ABC485C — Different Neighbor 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc485/tasks/abc485_c)

> 独立した解法分析。誤考察は想定であり、本人の実際の提出とは区別する。公式解説との照合は未実施。検証は下記のアルゴリズムの小規模比較であり、ジャッジへの提出・AC確認ではない。

## 問題概要

数直線に並ぶ各点から、異なる色の点までの最短距離を求める。N ≤ 300000、色は2種類以上。

## 1. 自然な初期考察と難点

想定：各点から左右に1つずつ調べ、異なる色を見つけたら止まる。正しいが、同じ色の長い区間で何度も同じ比較をする。

例えば C=(1,1,1,1,2) の答えは(4,3,2,1,1)。先頭4点それぞれから右を探索すると4+3+2+1回の比較が発生する。同色の長さが増えると二次時間になる。

また、左右のどちらか片方だけを見ればよいという仮説も C=(1,2,2,2,3) の4番目で破綻する。左の異色まで3、右なら1である。

## 2. ずるいポイントと転換点

異なる色を探す問題に見えるが、知りたいのは色の種類ではない。今いる点の同色連続区間の外側に初めて出る位置だけである。

<div style="max-width:360px;margin:1em auto"><svg viewBox="0 0 340 90" style="width:100%;height:auto" role="img" aria-label="同色区間の両端の隣が異色"><g stroke="#94a3b8"><rect x="10" y="20" width="52" height="32" rx="3" fill="#ffedd5"/><rect x="76" y="20" width="52" height="32" rx="3" fill="#dbeafe"/><rect x="142" y="20" width="52" height="32" rx="3" fill="#dbeafe"/><rect x="208" y="20" width="52" height="32" rx="3" fill="#dbeafe"/><rect x="274" y="20" width="52" height="32" rx="3" fill="#d1fae5"/></g><g font-size="14" fill="#334155" text-anchor="middle"><text x="36" y="41">1</text><text x="102" y="41">2</text><text x="168" y="41">2</text><text x="234" y="41">2</text><text x="300" y="41">3</text></g><path d="M76 58v6h184v-6" fill="none" stroke="#2563eb" stroke-width="1.5"/><text x="168" y="83" text-anchor="middle" font-size="12">同色区間内の答えは境界までの距離</text></svg></div>

同じ色の点が並ぶなら、隣の点で計算した異色までの距離を再利用できる。色別に座標リストを構築する必要はない。

## 3. 解法

左から走査して左方向の最短距離を計算する。直前の色が異なれば1、同じなら直前の距離+1。左に異色がなければN以上の番兵値を使う。右からも同じ処理を行い、両方の最小値を求める。

最も近い異色は左右のどちらかの最初の異色であるため、この2方向だけで十分。時間・空間 O(N)。

~~~python
N = int(input())
C = list(map(int,input().split()))
d = [N]*N
for i in range(1,N):
    d[i] = 1 if C[i]!=C[i-1] else d[i-1]+1
r = N
for i in range(N-2,-1,-1):
    r = 1 if C[i]!=C[i+1] else r+1
    d[i] = min(d[i],r)
print(*d)
~~~

右端のdは左方向の値だけで十分（異色は必ず存在する）。

## 4. 検証と再利用

N=2〜7、3色からなる全配列（同色のみを除く）で、全点を比較する愚直解と一致した。

同じ情報を何度も探索しているときは、隣接位置の答えから更新できないか考える。今回はRLEも有効だが、ABC488 Cでは操作前の塊を保存できない。RLEが適切かは、答えを決める境界が既存の塊の境界と一致するかで判断する。関連：[ABC488 C](ABC488C_analysis.html)。
