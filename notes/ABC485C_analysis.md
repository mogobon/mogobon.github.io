tags: [ABC, 考察, 深掘り]
---
# ABC485C — Different Neighbor 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc485/tasks/abc485_c)

## 問題概要

数直線の位置1〜Nに色付きの点が1つずつある。各点について異なる色の点までの最短距離を求める。N ≤ 300000、2色以上が存在する。

## 1. 各点から左右に探せばよいが、何度も同じ場所を調べている

例えば C=(1,1,1,1,2) を考える。各点から異なる色を探す方法は正しい。しかし先頭4点は全員、右端の2を探すことになる。右への探索回数は4,3,2,1と重複する。

一つ右の点の答えを再利用できないか考える。右隣も同色であれば、右隣から最初の異色までの距離に1を足すだけでよい。右隣が異色なら距離は1。

ここで注意したいのは、右隣の「左右を含めた最小距離」を使うのではなく、右方向の距離だけを使うこと。

## 2. 左右を別々に計算してみる

C=(1,2,2,2,3) の例では、中央の同色区間の位置によって最も近い方向が異なる。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>位置</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><td>色</td><td>1</td><td>2</td><td>2</td><td>2</td><td>3</td></tr><tr><td>左の異色まで</td><td>∞</td><td>1</td><td>2</td><td>3</td><td>1</td></tr><tr><td>右の異色まで</td><td>1</td><td>3</td><td>2</td><td>1</td><td>∞</td></tr><tr><td>答え</td><td>1</td><td>1</td><td>2</td><td>1</td><td>1</td></tr></tbody></table></div>

<div style="max-width:380px;margin:1em auto"><svg viewBox="0 0 340 95" style="display:block;width:100%;height:auto" role="img" aria-label="同色区間と左右の異色点"><rect x="10" y="24" width="52" height="32" rx="4" stroke="#94a3b8" fill="#ffedd5"/><text x="36" y="45" font-size="14" text-anchor="middle" fill="#334155">1</text><rect x="76" y="24" width="52" height="32" rx="4" stroke="#94a3b8" fill="#dbeafe"/><text x="102" y="45" font-size="14" text-anchor="middle" fill="#334155">2</text><rect x="142" y="24" width="52" height="32" rx="4" stroke="#94a3b8" fill="#dbeafe"/><text x="168" y="45" font-size="14" text-anchor="middle" fill="#334155">2</text><rect x="208" y="24" width="52" height="32" rx="4" stroke="#94a3b8" fill="#dbeafe"/><text x="234" y="45" font-size="14" text-anchor="middle" fill="#334155">2</text><rect x="274" y="24" width="52" height="32" rx="4" stroke="#94a3b8" fill="#d1fae5"/><text x="300" y="45" font-size="14" text-anchor="middle" fill="#334155">3</text><path d="M76 61v6h184v-6" stroke="#2563eb" stroke-width="1.5" fill="none"/><text x="168" y="86" text-anchor="middle" font-size="12">同色区間の外側に初めて異色が現れる</text></svg></div>

左方向の距離は左から走査すると1つ前の値を使える。右方向の距離は右から走査すると1つ右の値を使える。色の種類別に全位置を管理する必要はない。

### 最も近い異色までの距離をそのまま再利用するとどうなるか

色(1,2,2,2,3)の位置2の最短距離は1だが、位置3から右へ見たときの最短距離は2である。位置2の全方向の答え1を使って位置3の右方向を更新してよいわけではない。方向が混ざると、その候補が現在地のどちら側にあるか分からなくなる。

そこで方向ごとに問いを分ける。左方向で最初に異色になる位置、右方向で最初に異色になる位置が分かれば、距離のminだけで答えられる。この分離は色の種類に依存しない。

## 3. 何を計算しているか定義する

L[i]を位置iより左にある異色点までの最短距離とする。異色がなければ∞とする。

直前の色が異なればL[i]=1。同色なら、直前の点にとって異色である点は現在の点にとっても異色だからL[i]=L[i−1]+1でよい。右方向も対称。

最も近い異色点は左右のどちらかの最初の異色点なので、答えはmin(L[i],R[i])となる。

**ずるいポイント：異なる色を探すのに、異色の種類を管理する必要はない。現在の同色区間から外へ出る位置だけで答えが決まる。**

### 取得と更新を定義する

**左右それぞれについて、現在位置から最初の異色点までの距離の管理。**

左から右に走査する場合、必要なのは前の位置の左方向の距離と現在・直前の色だけ。右方向も逆順で同じ処理を行う。例えば色(1,2,2,2,3)では左側の距離は∞,1,2,3,1と更新される。右の値と比較するまで左の結果を保存する必要があるが、右側の全配列は不要である。

番兵Nは実際の最大距離N−1より大きい。片側に異色がない場合でも他方には必ず存在する制約なので、minを取れば正しい答えになる。

## 4. 実装

左方向の結果を配列dに保存し、右方向は1変数で走査しながらminを取る。N以上を番兵とする。時間・空間O(N)。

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

## 次の問題への応用

各位置からの探索が似た経路を通るなら、左右など方向を固定してから隣接位置の結果を再利用できないか調べる。関連：[ABC486 C](ABC486C_analysis.html)、[ABC488 C](ABC488C_analysis.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
