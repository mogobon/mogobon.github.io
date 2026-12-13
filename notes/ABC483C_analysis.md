tags: [ABC, 考察, 深掘り]
---
# ABC483C — Second Choice Election 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc483/tasks/abc483_c)

## 問題概要

N人の候補者とM人の投票者がいる。第一希望の候補者が辞退した投票者だけが第二希望に投票する。各候補者が単独で辞退した場合の当選者を求める。同票なら番号の小さい方。N,M ≤ 200000。

## 1. まず1回の選挙を再現する

辞退者ごとにM票を集計する方法は正しい。しかし全N通りで集計するとO(NM)。どの処理を繰り返しているのか、具体例で観察する。

投票先が (第一希望, 第二希望) = (1,3),(1,3),(2,1),(3,2) の場合を考える。

<div class="tbw"><table class="tb"><thead><tr><th>辞退者</th><th>候補1</th><th>候補2</th><th>候補3</th><th>当選</th></tr></thead><tbody><tr><td>なし</td><td>2</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>—</td><td>1</td><td>3</td><td>3</td></tr><tr><td>2</td><td>3</td><td>—</td><td>1</td><td>1</td></tr><tr><td>3</td><td>2</td><td>2</td><td>—</td><td>1</td></tr></tbody></table></div>

辞退者1の場合に変わったのは、候補1に投票する予定だった2票だけ。それ以外の投票を数え直す必要はない。

## 2. 変更される票だけを処理しても、最大値の探索が残る

第一希望ごとに第二希望をまとめると、辞退者kの処理はそのグループだけで済む。全グループを1回ずつ処理するので変更の総数はM。

しかし辞退者ごとにN候補を走査して最大を探すと、まだO(N²)。ここで変更されない候補の最大得票者を再利用できないか考える。

辞退前の1位をp、2位をqとする。kがpでなければp、pならqが、辞退者を除く元の最大。これを初期の当選者候補にする。

他の候補の得票は減らない。増えた候補だけが現在の最大を追い越し得る。そこで1票加えるたびに当選者候補との比較を行えば、全候補の再探索が不要になる。最後に増やした票を戻せば、次の辞退者についても同じ初期状態を使える。

**ずるいポイント：辞退者ごとに独立した選挙を作るのではなく、共通の状態からの差分だけを扱う。**

## 3. 実装

~~~python
N,M = map(int,input().split())
g = [[] for _ in range(N)]
a = [0]*N
for _ in range(M):
    x,y = map(int,input().split())
    a[x-1] += 1
    g[x-1].append(y-1)
p,q = sorted(range(N),key=lambda i:(-a[i],i))[:2]
for k in range(N):
    best = q if k==p else p
    for b in g[k]:
        a[b] += 1
        if a[b]>a[best] or (a[b]==a[best] and b<best):
            best = b
    print(best+1)
    for b in g[k]:
        a[b] -= 1
~~~

O(N log N+M)、空間O(N+M)。初期上位2人は線形走査でも取得できる。

## 4. 次の問題への応用

複数の独立した仮定を評価する際、全状態を作り直す前に「何が変わるか」「変化しない部分の最良候補は何か」を調べる。関連：[ABC488 C](ABC488C_analysis.html)。

検証：乱数500ケースで辞退者ごとに全票を数え直す愚直解と一致。

<style>
.tbw{overflow-x:auto;margin:1em 0}.tb{border-collapse:collapse;width:100%;min-width:280px;line-height:1.65;font-size:.94em;border-top:2px solid #64748b;border-bottom:2px solid #64748b}.tb th,.tb td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 9px;text-align:left;vertical-align:top}.tb thead th{background:rgba(148,163,184,.12);font-weight:700;border-bottom:1px solid #94a3b8}.tb tbody tr:nth-child(even){background:rgba(148,163,184,.08)}.tb tbody tr:last-child td{border-bottom:0}
</style>

公式解説との照合・ジャッジ提出は未実施。
