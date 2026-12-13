tags: [ABC, 考察, 深掘り]
---
# ABC484C — Move One Card 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc484/tasks/abc484_c)

## 問題概要

数列Aから要素を1個取り出して任意の位置へ挿入する操作を1回行い、Bに一致させられるか判定する。N ≤ 200000。

## 1. 1枚しか動かさないのに、なぜ多くの位置が変化するか？

A=(1,2,3), B=(3,1,2) ではすべての位置が不一致。しかし3を先頭へ動かせば1回で作れる。

「移動した要素の個数」と「値が変化した添字の個数」は別である。取り出した場所と挿入した場所の間にある要素も1つずつずれる。

取り出し位置・挿入位置を全探索すれば正しいが、N²通りある。どの位置を操作したかをBから制約できないか。

## 2. 変化した添字を観察する

A=(4,1,2,3,4), B=(4,3,1,2,4) を比較する。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>添字</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td>A</td><td>4</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><td>B</td><td>4</td><td>3</td><td>1</td><td>2</td><td>4</td></tr><tr><td>一致</td><td>○</td><td>×</td><td>×</td><td>×</td><td>○</td></tr></tbody></table></div>

変更は区間[1,3]に集中する。その中を見ると、Aの右端3がBの左端に現れ、残りの(1,2)は同じ順番のまま右へ1つずれている。

<div style="max-width:390px;margin:1em auto"><svg viewBox="0 0 340 118" style="display:block;width:100%;height:auto" role="img" aria-label="右端の3を左端へ移し、1と2を右へずらす"><rect x="80" y="8" width="50" height="26" rx="3" stroke="#94a3b8" fill="#dbeafe"/><text x="105" y="26" text-anchor="middle" font-size="14" fill="#334155">1</text><rect x="142" y="8" width="50" height="26" rx="3" stroke="#94a3b8" fill="#dbeafe"/><text x="167" y="26" text-anchor="middle" font-size="14" fill="#334155">2</text><rect x="204" y="8" width="50" height="26" rx="3" stroke="#94a3b8" fill="#ffedd5"/><text x="229" y="26" text-anchor="middle" font-size="14" fill="#334155">3</text><rect x="80" y="86" width="50" height="26" rx="3" stroke="#94a3b8" fill="#ffedd5"/><text x="105" y="104" text-anchor="middle" font-size="14" fill="#334155">3</text><rect x="142" y="86" width="50" height="26" rx="3" stroke="#94a3b8" fill="#dbeafe"/><text x="167" y="104" text-anchor="middle" font-size="14" fill="#334155">1</text><rect x="204" y="86" width="50" height="26" rx="3" stroke="#94a3b8" fill="#dbeafe"/><text x="229" y="104" text-anchor="middle" font-size="14" fill="#334155">2</text><g fill="none" stroke="#64748b" stroke-width="1.6"><path d="M105 36L167 83l-3 -9m3 9-9 -1"/><path d="M167 36L229 83l-3 -9m3 9-9 -1"/><path d="M229 36L105 83l9 0m-9 0 5 -8" stroke="#d97706"/></g></svg></div>

一般に1枚を左に移動する操作は、移動区間の右への1回転。右に移動する操作は、左への1回転と表せる。

### 操作で変わる区間を先に定義する

取り出し位置pと挿入位置qが分かれば、その外の位置は不変である。従ってAとBの不一致を全て含む区間が必要であり、少なくとも最初の不一致lと最後の不一致rは操作に含まれる。ただしこの必要条件だけでは十分ではない。例えばA=(1,2,3,4), B=(4,3,2,1)は不一致区間が全体だが、1回転では一致しない。

必要なのは不一致区間の長さではなく、区間内の並びが1回転で表現できるかの判定である。

## 3. 一致する端を切り詰めてもよいか？

同じ値が複数ある場合、操作区間と不一致区間が完全には一致しないこともある。

A=(2,1,2), B=(2,2,1) なら、末尾の2を先頭へ移動しても、位置1へ移動しても結果は同じ。左端の2は見かけ上変化しないので、操作区間を短くできる。

右回転で区間の左端が操作後も同じなら、左端の値は移動する右端の値と等しい。左端を1つ削っても結果は変わらない。区間の右端が変わらない場合も、その直前と同じ値なので右端を削れる。左回転も対称。

したがって、元と異なる結果なら、最初と最後の不一致まで操作区間を縮めた代表的な操作が必ず存在する。

**ずるいポイント：操作位置は不明でも、操作によって変化する区間の構造は分かる。観察した差分から2通りの操作だけに限定できる。**

### 何を取得すれば判定できるか

**最初と最後の不一致位置、およびその区間の1回転と目標区間の一致の判定。**

左へ移す場合は右端の1要素が先頭へ来て残りが1つ右へずれる。右へ移す場合はその逆。したがって全てのp,qを列挙しなくても、2通りの比較で十分になる。

例えばA=(4,1,2,3,4), B=(4,3,1,2,4)ではl=1,r=3。A[r]=3とB[l]=3が一致し、A[l:r]=(1,2)とB[l+1:r+1]=(1,2)も一致する。端の比較を省くと、ずらした残りだけが同じで移動値が異なるケースを誤判定する。

A=Bの場合は不一致位置が存在しない。元の位置へ挿入する操作が許されているのでYesである。

## 4. 実装

最初と最後の不一致l,rを探し、その区間の左右どちらかの1回転がBと一致するか確認する。A=Bなら元の位置に挿入すればよい。時間・空間O(N)。

~~~python
N = int(input())
A = list(map(int,input().split()))
B = list(map(int,input().split()))
l = 0
while l<N and A[l]==B[l]:
    l += 1
if l==N:
    print("Yes")
else:
    r = N-1
    while A[r]==B[r]:
        r -= 1
    left = A[r]==B[l] and A[l:r]==B[l+1:r+1]
    right = A[l]==B[r] and A[l+1:r+1]==B[l:r]
    print("Yes" if left or right else "No")
~~~

## 次の問題への応用

1回の操作について、直接変える対象だけでなく、周囲にどんな変化が伝わるかを調べる。次に、目標との差分から操作範囲を特定できるか考える。関連：[ABC484 D](ABC484D_analysis.html)、[ABC478 C](ABC478C_analysis.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
