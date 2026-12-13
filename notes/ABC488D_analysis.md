tags: [ABC, 考察, 深掘り]
---
# ABC488D — Moving Rooms 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc488/tasks/abc488_d)

## 問題概要

各部屋iにいる人は、全員同時に部屋P_iへ移動する。いつか同じ部屋に入る人のペア数を求める。N ≤ 200000。

## 1. 同じ閉路へ入れば出会うのか？

各部屋から出る辺は1本なので、移動を続けると必ず閉路に入る。同じ連結成分の人をUnion-Findでまとめたくなる。

しかし P=(2,1) では、2人はずっと部屋を交換し続ける。同じ閉路にいても出会わない。必要なのは「同じ場所」だけでなく「同じ時刻」である。

## 2. ペアが成立する時刻を表にする

P=(2,3,2,1) を実際に動かしてみる。

<div style="max-width:380px;margin:1em auto"><svg viewBox="0 0 340 100" style="display:block;width:100%;height:auto" role="img" aria-label="4から1、1から2へ、2と3は閉路"><defs><marker id="arr488d" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#64748b"/></marker></defs><g stroke="#64748b" fill="none" stroke-width="1.7" marker-end="url(#arr488d)"><path d="M54 48H98"/><path d="M144 48H188"/><path d="M234 40Q260 12 286 40"/><path d="M286 60Q260 88 234 60"/></g><g fill="#e0e7ff" stroke="#64748b"><circle cx="35" cy="50" r="19"/><text x="35" y="55" text-anchor="middle" font-size="14" fill="#334155" stroke="none">4</text><circle cx="125" cy="50" r="19"/><text x="125" y="55" text-anchor="middle" font-size="14" fill="#334155" stroke="none">1</text><circle cx="215" cy="50" r="19"/><text x="215" y="55" text-anchor="middle" font-size="14" fill="#334155" stroke="none">2</text><circle cx="305" cy="50" r="19"/><text x="305" y="55" text-anchor="middle" font-size="14" fill="#334155" stroke="none">3</text></g></svg></div>

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>時刻</th><th>人1</th><th>人2</th><th>人3</th><th>人4</th><th>同室ペア数</th></tr></thead><tbody><tr><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>0</td></tr><tr><td>1</td><td>2</td><td>3</td><td>2</td><td>1</td><td>1</td></tr><tr><td>2</td><td>3</td><td>2</td><td>3</td><td>2</td><td>2</td></tr><tr><td>3</td><td>2</td><td>3</td><td>2</td><td>3</td><td>2</td></tr><tr><td>4</td><td>3</td><td>2</td><td>3</td><td>2</td><td>2</td></tr></tbody></table></div>

人1と人3は時刻1で合流し、時刻2以降も一緒にいる。人2と人4も時刻2で合流した後は離れない。

なぜか。現在同じ部屋iにいれば、次はどちらもP_iへ移動するからである。

**一度成立したペアは消滅しない。** 同室ペア数は0→1→2→2→2と単調に増える。ここから、各時刻のペアを記録せず最後の時刻だけ見ればよいのではないか、と考えられる。

## 3. 新しい合流が起きなくなる時刻はいつか？

例では時刻2に全員が部屋2,3の閉路上にいる。閉路では各頂点の移動先は別々なので、異なる部屋にいた人同士が新たに合流することはない。

一般に部屋数はN。N回移動した時点までにN+1個の位置を訪れるため、どこかが重複する。移動先は一意なので、重複した時点で閉路に入り、その後は閉路から出ない。

よってN回以上移動した後の部屋が同じ人を数えればよい。部屋にc人いれば成立するペアはc(c−1)/2個。

**ずるいポイント：「いつか」を調べる問題なのに、時刻を全探索する必要がない。一度成立したら保持されることと、増加が止まる時刻の上限が鍵。**

## 4. N回の移動を高速化する

全員をN回直接移動するとO(N²)。1回移動後の部屋をf[i]とすれば、2回後はf[f[i]]。全員についてこの合成を繰り返すと2,4,8,…回後を一度に計算できる。

N以上の2の冪に達した時点で集計する。ここで初めてダブリングが必要になる。時間O(N log N)、空間O(N)。

~~~python
from collections import Counter
N = int(input())
f = [x-1 for x in map(int,input().split())]
t = 1
while t < N:
    f = [f[x] for x in f]
    t *= 2
print(sum(c*(c-1)//2 for c in Counter(f).values()))
~~~

## 次の問題への応用

時間に関する存在条件を見たら、一度成立した性質が失われるか、変化が止まる時刻を上から評価できるかを考える。関連：[ABC486 E](ABC486E_reflection.html)。

検証：N=2〜5の全写像3412件について、全ペアをN回直接移動する愚直解と倍々合成が一致。 公式解説との照合・ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
