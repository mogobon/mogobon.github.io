tags: [ABC, 考察, 深掘り]
---
# ABC480D — Concatenation of Prefixes 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc480/tasks/abc480_d)

## 問題概要

Aの長さ1,2,…,Nの接頭辞を順番に連結した巨大な数列Bについて、区間和をQ回求める。N,Q ≤ 100000。

## 1. 累積和が必要だが、Bを作れない

A=(2,-1,4,3)を例にする。

<div class="tbw"><table class="tb"><thead><tr><th>ブロック</th><th>内容</th><th>終了位置</th><th>ブロック和</th><th>累計和</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>1</td><td>2</td><td>2</td></tr><tr><td>2</td><td>2,-1</td><td>3</td><td>1</td><td>3</td></tr><tr><td>3</td><td>2,-1,4</td><td>6</td><td>5</td><td>8</td></tr><tr><td>4</td><td>2,-1,4,3</td><td>10</td><td>8</td><td>16</td></tr></tbody></table></div>

Bの先頭8要素の和を求めたい。最初の3ブロックは丸ごと含まれ、第4ブロックは2要素だけ含まれる。

つまり 8+ (2-1)=9。Bを作らなくても、完全に含まれるブロックの和と、端数の和が分かれば計算できる。

### 区間和を得るために、本当にB全体が必要か

例えば1-indexedでL=4,R=8とすると、求めたい和はBの4〜8番目。前から8個の和から前から3個の和を引けばよい。従って、任意の区間を直接取り出す要求を、前からt個の和を取得する要求に置き換えられる。ここでBを全て作る必要があるかを考える。

**巨大な数列Bの先頭t要素の和の取得。**

N=10^5ならBは5,000,050,000要素。B全体の累積和を配列に保存するのは無理である。一方、BはAの接頭辞だけから作られている。前からt個を読む際に、どのブロックを丸ごと通過し、最後のブロックを何個だけ読むかが分かれば、必要な和をAの情報から取得できる。

## 2. 何を累積和として保存するか

Aの先頭i個の和をP[i]とする。第iブロックの和がP[i]そのものになる。

完全なブロックk個の合計は P[1]+…+P[k]。ここでもう一度累積和を作る。Qと区別してこれをF[k]と呼ぶ。

ブロック番号kを決めるためには値の和ではなく、要素数を見ればよい。最初のkブロックの総要素数は T[k]=k(k+1)/2。Aに負の値があってもTは単調増加する。

Bの先頭t個に含まれる完全ブロック数は T[k]≤t を満たす最大のk。端数は t-T[k]。したがって先頭t個の和は F[k]+P[t-T[k]]。

**ずるいポイント：累積和の問題なのに対象の数列を実体化できない。** 累積和を位置の階層（ブロック内とブロック間）に分けると、N要素の情報で十分になる。

### 3種類の情報を分離して管理する

まずブロックの長さは1,2,…と決まっている。前からt個に丸ごと含まれるブロック数kは、長さの合計T[k]がt以下である最大のkである。値に負数があっても要素数は単調増加するので、ここでは二分探索が使える。次に、完全なkブロックの値の合計F[k]を取得したい。さらに端数t−T[k]個の値の合計P[t−T[k]]が必要になる。

**ブロックの終了位置、完全なブロックの累計和、ブロック内の接頭辞和の管理。**

<div id="deep-480d" style="border:1px solid #94a3b8;border-radius:10px;padding:12px;margin:1em 0">
<strong>A=(2,-1,4,3) で先頭t個の和を求める</strong><p data-step aria-live="polite"></p>
<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:.95em"><thead><tr><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">t</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">完全なブロック k</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">端数 t−T[k]</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">F[k]</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">P[端数]</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">合計</th></tr></thead><tbody data-rows></tbody></table></div>
<p data-note aria-live="polite"></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-prev style="padding:8px">← 戻る</button><button type="button" data-next style="padding:8px">次へ →</button><button type="button" data-reset style="padding:8px">最初から</button></div></div>
<script>
(function(){const e=document.getElementById("deep-480d"),q=s=>e.querySelector(s),frames=[["空の接頭辞",[[0,0,0,0,0,0]],"何も含まない。"],["境界ちょうど",[[3,2,0,3,0,3]],"2ブロックが完全に含まれる。端数0。"],["ブロックの途中",[[5,2,2,3,1,4]],"第3ブロックの最初の2個だけ含む。"],["境界ちょうど",[[6,3,0,8,0,8]],"第3ブロックまで完全に含まれる。"],["第4ブロックの途中",[[8,3,2,8,1,9]],"完全ブロックの和8＋端数の和1。"],["全体",[[10,4,0,16,0,16]],"全ブロックを含む。"]];let i=0;function render(){const f=frames[i];q("[data-step]").textContent=(i+1)+" / "+frames.length+"　"+f[0];q("[data-rows]").replaceChildren(...f[1].map((row,k)=>{const tr=document.createElement("tr");if(k%2)tr.style.background="rgba(148,163,184,.10)";for(const v of row){const td=document.createElement("td");td.textContent=v;td.style.padding="7px 6px";td.style.borderBottom="1px solid rgba(148,163,184,.3)";tr.append(td);}return tr;}));q("[data-note]").textContent=f[2];q("[data-prev]").disabled=i===0;q("[data-next]").disabled=i===frames.length-1;}q("[data-prev]").onclick=()=>{i--;render();};q("[data-next]").onclick=()=>{i++;render();};q("[data-reset]").onclick=()=>{i=0;render();};render();})();
</script>

PとFは別の対象の累積和である。P[i]はAの先頭i個の和、同時に第iブロックの和にもなっている。このPをさらに累積するとFになる。二重の累積和という名前から逆算したわけではなく、取得したい2種類の和が別々に存在するため2つの配列が必要になる。

最後にprefix(R)−prefix(L−1)とする。L=1ならprefix(0)=0が必要になるので、P,F,Tの添字0には0を用意しておく。RがBの最後の位置であっても同じ式で処理できる。

## 3. 実装

~~~python
from bisect import bisect_right
N,Q = map(int,input().split())
A = list(map(int,input().split()))
P=[0]
F=[0]
for a in A:
    P.append(P[-1]+a)
    F.append(F[-1]+P[-1])
T=[k*(k+1)//2 for k in range(N+1)]
def pref(t):
    k=bisect_right(T,t)-1
    return F[k]+P[t-T[k]]
for _ in range(Q):
    l,r=map(int,input().split())
    print(pref(r)-pref(l-1))
~~~

O(N+Q log N)時間、O(N)空間。t=0も末尾も同じ式で処理できる。

## 4. 次の問題への応用

巨大な列が小さな列の繰り返しで作られているとき、全体の添字をブロック番号とブロック内添字に分ける。関連：[ABC482 C](ABC482C_analysis.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.tbw{overflow-x:auto;margin:1em 0}.tb{border-collapse:collapse;width:100%;min-width:280px;line-height:1.65;font-size:.94em;border-top:2px solid #64748b;border-bottom:2px solid #64748b}.tb th,.tb td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 9px;text-align:left;vertical-align:top}.tb thead th{background:rgba(148,163,184,.12);font-weight:700;border-bottom:1px solid #94a3b8}.tb tbody tr:nth-child(even){background:rgba(148,163,184,.08)}.tb tbody tr:last-child td{border-bottom:0}
</style>

公式解説との照合・ジャッジ提出は未実施。
