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

### 同室の集合を時刻ごとに保存する必要はあるか

時刻tで同室のペア集合をE(t)とする。例のE(1)には(1,3)、E(2)には(1,3),(2,4)が入る。E(t)が包含関係で増加するなら、過去に成立したペアの和集合は最後のE(t)と等しくなる。ただし、単調に増えるというだけでは有限のどの時刻で止まるか分からない。次の考察では停止時刻の上限を求める。

<div id="deep-488d" style="border:1px solid #94a3b8;border-radius:10px;padding:12px;margin:1em 0">
<strong>移動と同室の関係</strong>
<p data-step aria-live="polite"></p>
<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:.95em"><thead><tr><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">人</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">1</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">2</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">3</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">4</th></tr></thead><tbody data-rows></tbody></table></div>
<p data-note aria-live="polite"></p>
<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-prev style="padding:8px">← 戻る</button><button type="button" data-next style="padding:8px">次へ →</button><button type="button" data-reset style="padding:8px">最初から</button></div>
</div>
<script>
(function(){const e=document.getElementById("deep-488d"),q=s=>e.querySelector(s),frames=[["時刻 0",[["部屋",1,2,3,4]],"成立ペア数 0。同室になった人は以降も同室。"],["時刻 1",[["部屋",2,3,2,1]],"成立ペア数 1。同室になった人は以降も同室。"],["時刻 2",[["部屋",3,2,3,2]],"成立ペア数 2。同室になった人は以降も同室。"],["時刻 3",[["部屋",2,3,2,3]],"成立ペア数 2。同室になった人は以降も同室。"],["時刻 4",[["部屋",3,2,3,2]],"成立ペア数 2。同室になった人は以降も同室。"]];let i=0;function render(){const f=frames[i];q("[data-step]").textContent=(i+1)+" / "+frames.length+"　"+f[0];q("[data-rows]").replaceChildren(...f[1].map((row,k)=>{const tr=document.createElement("tr");if(k%2)tr.style.background="rgba(148,163,184,.10)";for(const v of row){const td=document.createElement("td");td.textContent=v;td.style.padding="7px 6px";td.style.borderBottom="1px solid rgba(148,163,184,.3)";tr.append(td);}return tr;}));q("[data-note]").textContent=f[2];q("[data-prev]").disabled=i===0;q("[data-next]").disabled=i===frames.length-1;}q("[data-prev]").onclick=()=>{i--;render();};q("[data-next]").onclick=()=>{i++;render();};q("[data-reset]").onclick=()=>{i=0;render();};render();})();
</script>

## 3. 新しい合流が起きなくなる時刻はいつか？

例では時刻2に全員が部屋2,3の閉路上にいる。閉路では各頂点の移動先は別々なので、異なる部屋にいた人同士が新たに合流することはない。

一般に部屋数はN。N回移動した時点までにN+1個の位置を訪れるため、どこかが重複する。移動先は一意なので、重複した時点で閉路に入り、その後は閉路から出ない。

よってN回以上移動した後の部屋が同じ人を数えればよい。部屋にc人いれば成立するペアはc(c−1)/2個。

**ずるいポイント：「いつか」を調べる問題なのに、時刻を全探索する必要がない。一度成立したら保持されることと、増加が止まる時刻の上限が鍵。**

### 最後に必要な情報を定義する

**十分な回数移動した後の、各人の部屋の管理。**

途中の同室ペアや、何回目に出会ったかは答えに使わない。例の時刻4では部屋2と3に2人ずついるので、2組。時刻3でも部屋番号は逆になるが、人数とペア数は同じである。閉路上で移動先が一意かつ異なることから、この関係は以降も保たれる。

必要な取得操作は、全ての開始位置から同じ大きな回数だけ移動した結果を求めること。全員について同時に1ステップ進むのではなく、移動先の対応そのものを合成して、進む回数を増やせないか考える。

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

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
