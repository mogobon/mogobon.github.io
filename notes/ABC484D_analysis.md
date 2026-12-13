tags: [ABC, 考察, 深掘り]
---
# ABC484D — Move One Card Left 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc484/tasks/abc484_d)

## 問題概要

数列Aから要素を1個取り出し、元の位置かそれより左へ挿入する。得られる異なる数列の個数を求める。N ≤ 200000。

## 1. 操作を全部数えると、どこで重複するのか？

N=3, A=(1,2,2) を0-indexedで考える。取り出し位置rと挿入先lの候補を列挙する。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>l</th><th>r</th><th>完成数列</th><th>備考</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>1,2,2</td><td>元の列</td></tr><tr><td>0</td><td>1</td><td>2,1,2</td><td>新しい列</td></tr><tr><td>1</td><td>1</td><td>1,2,2</td><td>元の列</td></tr><tr><td>0</td><td>2</td><td>2,1,2</td><td>重複</td></tr><tr><td>1</td><td>2</td><td>1,2,2</td><td>元の列</td></tr><tr><td>2</td><td>2</td><td>1,2,2</td><td>元の列</td></tr></tbody></table></div>

操作は6通りなのに、完成数列は2通り。setで完成数列を重複排除すれば正しいが、操作がN²通りあり、1列の生成にもO(N)かかる。

完成数列を直接比較する代わりに、重複する操作を生成しない条件を見つけたい。

## 2. 何が違っても同じ結果になるか？

まず、操作(0,1)と(0,2)を比較する。右端を1つずらしても、移動する値は2のままで、完成数列も変わらない。A[r−1]=A[r]なら、取り出し位置を1つ左へ詰められる。

次に A=(2,1,2) を試す。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>操作(l,r)</th><th>完成数列</th><th>観察</th></tr></thead><tbody><tr><td>(0,2)</td><td>2,2,1</td><td>先頭の2は変わらない</td></tr><tr><td>(1,2)</td><td>2,2,1</td><td>左端を1つ縮めても同じ</td></tr></tbody></table></div>

右端の値をxとすると、A[l]=xの場合も挿入位置を右へ1つ詰められる。

これらは、操作区間を右回転させたときに端の値が変わらない場合である。変化しない端を削っていけば、元の数列と異なる結果については最終的にA[l]≠A[r]、A[r−1]≠A[r]を満たす操作が得られる。

## 3. この条件で重複が本当に消えるのか？

右回転後の位置lの値はA[r]なので、A[l]≠A[r]ならlは不一致になる。右端rの値はA[r−1]に変わるので、A[r−1]≠A[r]ならrも不一致になる。

区間外の値は変わらない。従って、この2条件を満たす操作のl,rは、それぞれ完成数列の最初と最後の不一致位置そのものである。

同じ完成数列に対して最初と最後の不一致位置は一意。つまり、条件を満たす操作が異なれば完成数列も必ず異なる。

ここまでで「完成数列を数える」を「重複のない代表操作を数える」に言い換えられた。

## 4. 代表操作をどう数えるか

右端rを固定し、x=A[r]とする。

A[r−1]=xなら、このrを右端にする代表操作はない。それ以外では、0≤l<rのうちA[l]≠xである位置をすべて数えればよい。

例えば A=(1,2,1,3) を左から見る。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>r</th><th>x</th><th>直前と異なるか</th><th>左側のxの個数</th><th>追加する操作数</th></tr></thead><tbody><tr><td>0</td><td>1</td><td>—</td><td>0</td><td>0</td></tr><tr><td>1</td><td>2</td><td>○</td><td>0</td><td>1</td></tr><tr><td>2</td><td>1</td><td>○</td><td>1</td><td>1</td></tr><tr><td>3</td><td>3</td><td>○</td><td>0</td><td>3</td></tr></tbody></table></div>

右端より前にr個の位置がある。そのうちxの出現回数cnt[x]を除くので、追加数はr−cnt[x]。元の数列1通りを加えればこの例の答えは6。

**ずるいポイント：重複する完成数列を直接分類するより、生成操作を定義し、どの操作が完成数列の代表になるかを考えた方が単純になる。**

## 5. 実装

出現回数を左から更新する。時間・空間O(N)。A_i≤Nなので配列で管理できる。

~~~python
N = int(input())
A = list(map(int,input().split()))
cnt = [0]*(N+1)
ans = 1
for r,x in enumerate(A):
    if r and A[r-1]!=x:
        ans += r-cnt[x]
    cnt[x] += 1
print(ans)
~~~

## 次の問題への応用

数え上げで重複が生じたら、まず同じ結果を作る操作のうち何を変えても結果が変わらないかを具体例で観察する。代表操作と生成物の一対一対応を証明してから数える。関連：[ABC484 C](ABC484C_analysis.html)、[ABC488 C](ABC488C_analysis.html)。

検証：長さ1〜8の3値配列9840件（一般化した値域も含む）について、全左移動を生成して集合で重複排除した結果と代表操作の式が一致。 公式解説との照合・ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
