tags: [ABC, 考察, 深掘り]
---
# ABC488C — Swap to Gather 2 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc488/tasks/abc488_c)

## 問題概要

任意の2文字を交換して、すべての1を連続させるための最小交換回数を求める。N ≤ 500000。

## 1. 1の塊を作るのだから、1の塊に注目する？

最初にRLEで既存の1の塊を取り出すのは自然である。長い塊を残せば、それだけ交換しなくてよい1が多いように見える。

しかし S = 1010100011 では、最長の塊は右端の11。1は全部で5個なので、右端の11を含む長さ5の区間は00011となり、交換が3回必要。一方、左端の10101なら2回でよい。

さらに S = 11011 では、右端の11を丸ごと残さなくても11110を1回で作れる。既存の塊の内部に最終形の境界が来てもよい。

ここでRLEの管理変数を増やすと、隣の塊、その隣の塊、塊の一部分まで考慮する必要が出てくる。**既存の塊をどこまで使うかではなく、交換しなくてよい1が何個あるかを直接数えられないか。**

### 塊の管理を始める前に、取得したい量を確認する

RLEを使うなら、各塊の長さや位置を保存することになる。しかしそれらを取得した直後に何を計算するのか、まだ決まっていない。右端の長い塊を選んだ例では、長さ2という情報だけから必要な交換回数は求まらなかった。

そこで、最小化の対象を操作列から完成形へ一度移す。完成形を固定したとき、交換の具体的な方法まで知る必要があるのかを先に調べる。これはRLEを否定するためではなく、RLEに要求する処理が本当に存在するか確かめるためである。

## 2. 交換相手を決める前に、完成形を一つ決めてみる

S = 1001011 を1111000にしたいと仮定する。位置2,3の0と位置6,7の1を交換すればよい。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>交換方法</th><th>1回目</th><th>2回目</th><th>回数</th></tr></thead><tbody><tr><td>方法A</td><td>2 ↔ 6</td><td>3 ↔ 7</td><td>2</td></tr><tr><td>方法B</td><td>2 ↔ 7</td><td>3 ↔ 6</td><td>2</td></tr></tbody></table></div>

対応を入れ替えても回数は同じ。完成形が決まれば、必要なのは区間内の0の個数であって、交換相手の選択ではない。

では、完成形には何通りあるのだろうか。

## 3. 自明な不変量から探索対象を決める

交換の前後で1の総数Kは変わらない。したがって、完成形の1の塊の長さは必ずK。どの1を集めるかを考える代わりに、どの長さKの区間を1で埋めるかを考えられる。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>S = 11011</th><th>区間内の1</th><th>区間内の0</th><th>交換回数</th></tr></thead><tbody><tr><td>[0,4) → 11110</td><td>3</td><td>1</td><td>1</td></tr><tr><td>[1,5) → 01111</td><td>3</td><td>1</td><td>1</td></tr></tbody></table></div>

左端lを決めれば右端はl+K。ここで初めて、区間を全探索するという考察に至る。

**ずるいポイント：問題文の「塊」は操作後の塊であって、操作前の塊とは限らない。また、自明な不変量は探索する変数を減らすための情報である。**

### 左端を固定したら、何を取得したいか

**1を集める候補区間内の0の個数の管理。**

左端を1ずつ動かすとき、区間から抜ける文字と入る文字はそれぞれ1つだけ。例えば S=1010011、K=4 では、最初の区間1010の0は2個。次の0100では左端の1が抜け、右から0が入るので3個になる。その後の1001では0が抜け、1が入るので2個に戻る。

<div id="deep-488c" style="border:1px solid #94a3b8;border-radius:10px;padding:12px;margin:1em 0">
<strong>候補区間を右へ動かす</strong>
<p data-step aria-live="polite"></p>
<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:.95em"><thead><tr><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">区間</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">0の個数</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">これまでの最小</th></tr></thead><tbody data-rows></tbody></table></div>
<p data-note aria-live="polite"></p>
<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-prev style="padding:8px">← 戻る</button><button type="button" data-next style="padding:8px">次へ →</button><button type="button" data-reset style="padding:8px">最初から</button></div>
</div>
<script>
(function(){const e=document.getElementById("deep-488c"),q=s=>e.querySelector(s),frames=[["左端0",[["1010",2,2]],"最初の4文字を数える。"],["左端1",[["0100",3,2]],"1が抜け、0が入る。"],["左端2",[["1001",2,2]],"0が抜け、1が入る。"],["左端3",[["0011",2,2]],"1が抜け、1が入る。答え2。"]];let i=0;function render(){const f=frames[i];q("[data-step]").textContent=(i+1)+" / "+frames.length+"　"+f[0];q("[data-rows]").replaceChildren(...f[1].map((row,k)=>{const tr=document.createElement("tr");if(k%2)tr.style.background="rgba(148,163,184,.10)";for(const v of row){const td=document.createElement("td");td.textContent=v;td.style.padding="7px 6px";td.style.borderBottom="1px solid rgba(148,163,184,.3)";tr.append(td);}return tr;}));q("[data-note]").textContent=f[2];q("[data-prev]").disabled=i===0;q("[data-next]").disabled=i===frames.length-1;}q("[data-prev]").onclick=()=>{i--;render();};q("[data-next]").onclick=()=>{i++;render();};q("[data-reset]").onclick=()=>{i=0;render();};render();})();
</script>

ここまでで必要な取得・更新が定義できた。区間の個数を繰り返し取得するなら累積和、隣の区間へ逐次移動するなら差分更新が使える。どちらも目的を満たす手段であり、塊の位置や交換相手を保持する必要はない。

## 4. 正当性と高速化

長さKの区間に1がc個あれば、不足する1と区間外の1は共にK−c個。1回の交換で不足を高々1個減らせ、対応付けて交換すればK−c回で達成できる。

累積和accを作ればc=acc[l+K]−acc[l]。全候補をO(N)時間・O(N)空間で評価できる。

~~~python
N = int(input())
S = input()
K = S.count("1")
acc = [0]*(N+1)
for i, x in enumerate(S):
    acc[i+1] = acc[i] + (x == "1")
print(min(K-acc[l+K]+acc[l] for l in range(N-K+1)))
~~~

## 次の問題への応用

交換の問題では、操作を決める前に完成形を一つ仮定してコストが決まるか調べる。関連：[本番の振り返り・操作可能な図](ABC488C_reflection.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
