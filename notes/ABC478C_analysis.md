tags: [ABC, 考察, 深掘り]
---
# ABC478C — Sort Subarray 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc478/tasks/abc478_c)

## 問題概要

長さKの連続区間をちょうど1回ソートし、配列全体を非減少にできるか判定する。1≤K<N≤200000。

## 1. 逆転している隣接箇所を直せばよいか

A=(3,1,2,4)、K=2を考える。隣接する逆転は最初の3,1だけ。そこをソートすると(1,3,2,4)となり、新しく3,2の逆転が現れる。答えはNo。

逆転箇所はソート前の局所的な情報であって、操作後の全体の整列を保証しない。

では全区間を試してソートするか。Kが大きい場合、同じ要素を何度も並べ替えることになる。

### 操作後の状態を先に仮定する

ソートする区間が決まっていないため、最初はどの区間を選ぶかを探索したくなる。しかし操作の結果が条件を満たすなら、その全体は元のAの要素を昇順に並べた列と一致する。つまり操作後の目標はすでに一意に決まっている。区間の探索より先に、目標との比較ができる。

この発想はABC488 Cと共通している。操作の組合せを直接探索する代わりに、操作後の状態から必ず変更しなければならない位置を調べる。

## 2. 目標の配列を先に作る

操作後の配列はAの要素を並べ替えただけであり、全体が非減少なら値の並び方は一意。B=sorted(A)を先に求めればよい。

A=(3,1,2,4), B=(1,2,3,4)を比較する。

<div class="tbw"><table class="tb"><thead><tr><th>添字</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody><tr><td>A</td><td>3</td><td>1</td><td>2</td><td>4</td></tr><tr><td>B</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><td>変更必要</td><td>○</td><td>○</td><td>○</td><td>×</td></tr></tbody></table></div>

0〜2は必ず操作区間に含まなければならないので、K=2では不可能。この考察は隣接逆転の位置ではなく、目標との差分から得られている。

## 3. 不一致を含む区間なら必ず直せるか

操作区間の外側でAとBが一致しているとする。AとB全体の多重集合は同じ。外側の要素が位置ごとに一致するため、区間内の多重集合も一致する。

Bの区間内は既にソート済みなので、Aのその区間をソートすればBと一致する。

よって最初と最後の不一致の添字をl,rとすると、必要十分条件は r-l+1≤K。長さが足りれば配列内の長さKの区間に必ず拡張できる。最初から整列済みなら任意の区間をソートしても整列済みのまま。

**ずるいポイント：どの区間をソートするかを試す問題に見えるが、操作後の配列が一意であることから、必要な区間が決まる。**

### 不一致区間の外側を含めてよいか

**目標の昇順列との最初・最後の不一致位置の取得。**

不一致位置がl,rで幅w=r−l+1≤Kなら、区間の左端をs=max(0,r−K+1)にすれば、s≤lかつs+K−1≥rになる。またr<Nなのでs≤N−K。従って配列内の長さKの区間へ必ず拡張できる。余分に含める位置はもともと目標と一致しているが、拡張した区間全体の多重集合は目標と同じなので、ソートしても問題ない。

例えばA=(1,3,2,4,5)でK=3なら、不一致幅は2。区間[0,3)をソートすればよい。K=1なら幅2を含めることができずNo。最初から整列している場合も、問題はちょうど1回の操作を要求しているが、どの区間をソートしても列は変わらないためYesになる。

## 4. 実装

~~~python
N,K=map(int,input().split())
A=list(map(int,input().split()))
B=sorted(A)
bad=[i for i in range(N) if A[i]!=B[i]]
print("Yes" if not bad or bad[-1]-bad[0]+1<=K else "No")
~~~

O(N log N)時間、O(N)空間。

## 5. 次の問題への応用

操作を試す前に、目標の状態が一意かどうかを確認する。一意なら元の状態との差分が操作範囲を制約する。関連：[ABC488 C](ABC488C_analysis.html)、[ABC484 C](ABC484C_analysis.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.tbw{overflow-x:auto;margin:1em 0}.tb{border-collapse:collapse;width:100%;min-width:280px;line-height:1.65;font-size:.94em;border-top:2px solid #64748b;border-bottom:2px solid #64748b}.tb th,.tb td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 9px;text-align:left;vertical-align:top}.tb thead th{background:rgba(148,163,184,.12);font-weight:700;border-bottom:1px solid #94a3b8}.tb tbody tr:nth-child(even){background:rgba(148,163,184,.08)}.tb tbody tr:last-child td{border-bottom:0}
</style>

公式解説との照合・ジャッジ提出は未実施。
