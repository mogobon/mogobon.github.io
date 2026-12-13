tags: [ABC, 考察, 深掘り]
---
# ABC485D — ABC|ABC|ABC 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc485/tasks/abc485_d)

## 問題概要

A,B,Cからなる文字列を3つの非空部分文字列に分割し、各部分が3種類の文字をすべて含む区切り方の数を求める。N ≤ 300000。

## 1. A,B,Cが揃った瞬間に切るのは存在判定にはよいが、数え上げには足りない

S=ABCABCABCABCを考える。左から最短で3文字ずつ切ると ABC | ABC | ABCABC となる。しかし、ABCA | BCAB | CABC も有効である。

必要なのは1通りの分割を見つけることではなく、可能な区切りの個数をすべて数えること。区切りを2つ選ぶので、まず半開区間 [0,i), [i,j), [j,N) と表してみる。

## 2. 片方を固定すると、もう片方はどう動くか？

i=4に固定する。左区間ABCAは既に条件を満たす。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>j</th><th>中央区間</th><th>右区間</th><th>有効</th></tr></thead><tbody><tr><td>6</td><td>BC</td><td>ABCABC</td><td>×</td></tr><tr><td>7</td><td>BCA</td><td>BCABC</td><td>○</td></tr><tr><td>8</td><td>BCAB</td><td>CABC</td><td>○</td></tr><tr><td>9</td><td>BCABC</td><td>ABC</td><td>○</td></tr><tr><td>10</td><td>BCABCA</td><td>BC</td><td>×</td></tr></tbody></table></div>

jを大きくすると中央区間は長くなり、一度3種類を含んだらその性質を失わない。一方、右区間は短くなるので、一度3種類を含まなくなれば復活しない。

この2条件を同時に満たすjは連続する整数区間になる。すべてのjを確認しなくても両端さえ求めれば個数が分かる。

## 3. 境界の値をどう取得するか？

iを固定したとき、中央区間に最初に現れるA,B,Cの位置をp_A,p_B,p_Cとする。最も遅く現れる文字まで含める必要がある。0-indexedでm=max(p_A,p_B,p_C)とすると、中央の条件はj≥m+1。

右区間は、各文字の最後の出現位置をすべて含む必要がある。最後の出現位置の最小値をhiとすると、右の条件はj≤hi。

したがって、jの有効範囲は閉区間[m+1,hi]であり、個数はmax(0,hi−m)。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>i</th><th>最小j</th><th>最大j</th><th>個数</th></tr></thead><tbody><tr><td>3</td><td>6</td><td>9</td><td>4</td></tr><tr><td>4</td><td>7</td><td>9</td><td>3</td></tr><tr><td>5</td><td>8</td><td>9</td><td>2</td></tr><tr><td>6</td><td>9</td><td>9</td><td>1</td></tr><tr><td>7</td><td>10</td><td>9</td><td>0</td></tr></tbody></table></div>

この例の答えは4+3+2+1=10。

左区間にも条件がある。各文字の最初の出現位置の最大値+1をloとすればi≥loである。文字が1種類でも存在しなければ答えは0。

## 4. 全iについて中央区間の境界を求める

iを右から左へ1つずつ動かす。新しく中央区間の候補に入る文字はS[i]だけ。各文字の次の出現位置を3要素の配列で管理すれば、1回O(1)でmが求まる。

**ずるいポイント：2つの区切りを選ぶ問題なのに、片方を固定した後の選択肢を列挙する必要がない。条件の単調性から選択肢の集合が閉区間になる。**

時間O(N)、入力以外の空間O(1)。

~~~python
N = int(input())
S = input()
first = [S.find(c) for c in "ABC"]
last = [S.rfind(c) for c in "ABC"]
if -1 in first:
    print(0)
else:
    lo = max(first)+1
    hi = min(last)
    nxt = [N]*3
    ans = 0
    for i in range(N-1,-1,-1):
        nxt[ord(S[i])-65] = i
        if i >= lo:
            ans += max(0,hi-max(nxt))
    print(ans)
~~~

## 次の問題への応用

区間の数え上げでは、一方の境界を固定し、他方が条件を満たす最小値・最大値を定義する。その後で個数を式にする。関連：[ABC480 D](ABC480D_analysis.html)。

検証：長さ3〜9の全ABC文字列29511件について、2つの区切りを全列挙する愚直解と一致。 公式解説との照合・ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
