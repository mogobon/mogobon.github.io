tags: [ABC, 考察, 深掘り]
---
# ABC482D — Wannabe Zombie 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc482/tasks/abc482_d)

## 問題概要

偶数座標 X_1 < … < X_N にいる人のうちk番目が最初のゾンビになる。全員が速さ1以下で自由に動け、ゾンビと接触すると感染する。全員が感染する最小時刻を各kについて求める。N ≤ 200000。

## 1. 端の人と会うだけなら何秒か？

例として座標 (0,4,10,18)、最初のゾンビを4とする。左端0とは2秒、右端18とは7秒あれば会える。そこで max(2,7)=7 が答えだと考えたくなる。

ただしこの2つの最短時間は別々の移動方法から得ている。最初のゾンビは同時に左右へ最大速度で進めない。

反例として (0,4,8) の中央4から始める。左右それぞれとは2秒で会えるが、時刻2に両方と会うことは不可能。右の人と座標6で時刻2に会い、そこから左へ感染を広げれば時刻4に全員が感染する。

### なぜ端点までの距離だけでは足りないのか

左端への感染と右端への感染を別々に最適化すると、同一人物が同時に左右へ移動できることを暗黙に仮定してしまう。まずゾンビが1人しかいない時間と、2人以上になった後の時間を分ける。後者なら、感染を左右へ伝える役割を別の人に担当させられる。

ここから最初に誰を感染させるかが重要になる。ただし全員を候補にすると各kについてO(N)になり、全体ではO(N²)。最初の感染相手を左右の隣にまで絞れるかを、距離の下限と実際に達成する動きの両方から考える。

## 2. 一人から二人に増える瞬間を観察する

最初に右側の人と会うと、それ以降は2人のゾンビが左右へ別々に進める。そこで初めて、左右の感染を独立に扱える。

<div style="max-width:440px;margin:1em auto"><svg viewBox="0 0 340 155" style="width:100%;height:auto" role="img" aria-label="中央のゾンビが右の人と接触後に左右へ分かれる"><g stroke="#94a3b8" fill="none"><path d="M25 38H315 M25 95H315"/><path d="M170 38L242 95 M315 38L242 95 M25 38L97 95" stroke-width="2"/></g><path d="M242 95L170 141 M242 95L314 141" stroke="#d97706" stroke-width="2.5" fill="none"/><g fill="#64748b"><circle cx="25" cy="38" r="6"/><circle cx="315" cy="38" r="6"/></g><g fill="#d97706"><circle cx="170" cy="38" r="7"/><circle cx="242" cy="95" r="8"/></g><g font-size="11" text-anchor="middle" fill="#334155"><text x="25" y="20">0</text><text x="170" y="20">4</text><text x="315" y="20">8</text><text x="242" y="82">時刻2：合流</text><text x="120" y="150">左へ</text><text x="305" y="150">右へ</text></g></svg></div>

最初に右側へ感染させる方針を考える。最も近い右隣 X_{k+1} と最大速度で接近すれば、時刻 d=(X_{k+1}-X_k)/2 に中点mで出会う。

ここから一方は左端へ、もう一方は右端へ進む。他の人も接近してくるため、左端との接触時刻は (X_{k+1}-X_1)/2、右端との接触時刻は (X_N-X_k)/2 になる。

## 3. なぜ最初の感染方向だけを決めればよいか

最初に右の人jを感染させたとする。その接触地点を経由して左端へ感染が伝わる。人jの初期位置から接触地点まで、そこから感染経路で左端の人との接触まで、それぞれ速さ1以下。左端の人も速さ1以下なので、全体で時刻Tまでに縮められる初期距離は高々2T。よって 2T≥X_j-X_1≥X_{k+1}-X_1。

同様に最初のゾンビから右端までの初期距離より 2T≥X_N-X_k。途中の感染者を増やしても、情報（感染）が速さ1を超えて移動することはない。

右隣と接触してから左右へ分かれる構成がこの下限を達成する。中間の人も各端へ向かう感染経路と接触できる。左を先に感染させる場合は対称である。

**ずるいポイント：全員の軌跡を設計する問題に見えるが、最初の分岐を左右の2通りに限定できる。**

### 最初の接触から時間を計算する

右隣を最初に感染させる場合、時刻h=(X[k+1]−X[k])/2に中点mで出会う。その時刻から左端までの残りの距離はm−(X[0]+h)。両者が近づく速度の合計は2なので、追加時間はその半分。合計は(X[k+1]−X[0])/2となる。右端についても同じ計算をすると(X[N−1]−X[k])/2となる。両端のうち遅い方が全員感染する時刻である。

例えば座標(2,4,10,14,18)で初期ゾンビが4の場合、右隣10と時刻3、座標7で接触する。その後一方は左へ、一方は右へ向かう。左端の人とは時刻4で、右端の人とは時刻7で接触できる。途中にいる人もその経路上で接触する。

<div id="deep-482d" style="border:1px solid #94a3b8;border-radius:10px;padding:12px;margin:1em 0">
<strong>最初の感染で役割を分ける</strong><p data-step aria-live="polite"></p>
<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:.95em"><thead><tr><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">時刻</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">ゾンビの位置</th><th style="padding:6px;border-bottom:1px solid #94a3b8;text-align:left">未感染者の位置</th></tr></thead><tbody data-rows></tbody></table></div>
<p data-note aria-live="polite"></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-prev style="padding:8px">← 戻る</button><button type="button" data-next style="padding:8px">次へ →</button><button type="button" data-reset style="padding:8px">最初から</button></div></div>
<script>
(function(){const e=document.getElementById("deep-482d"),q=s=>e.querySelector(s),frames=[["開始",[[0,"4","2, 10, 14, 18"]],"4の人だけがゾンビ。"],["右隣と接触",[[3,"7, 7","5, 11, 15"]],"2人が左右別々に移動できるようになる。"],["左端と接触",[[4,"6, 6, 8","10, 14"]],"左方向の感染が完了。左側の2人はここで停止する。"],["途中の人と接触",[[5,"6, 6, 9, 9","13"]],"右向きのゾンビと14から来た人が接触。新しいゾンビは座標9で停止する。"],["右端と接触",[[7,"6, 6, 11, 9, 11","なし"]],"全員感染。"]];let i=0;function render(){const f=frames[i];q("[data-step]").textContent=(i+1)+" / "+frames.length+"　"+f[0];q("[data-rows]").replaceChildren(...f[1].map((row,k)=>{const tr=document.createElement("tr");if(k%2)tr.style.background="rgba(148,163,184,.10)";for(const v of row){const td=document.createElement("td");td.textContent=v;td.style.padding="7px 6px";td.style.borderBottom="1px solid rgba(148,163,184,.3)";tr.append(td);}return tr;}));q("[data-note]").textContent=f[2];q("[data-prev]").disabled=i===0;q("[data-next]").disabled=i===frames.length-1;}q("[data-prev]").onclick=()=>{i--;render();};q("[data-next]").onclick=()=>{i++;render();};q("[data-reset]").onclick=()=>{i=0;render();};render();})();
</script>

**最初の感染方向ごとに、全員感染までに必要な時間の取得。**

必要な座標は初期ゾンビ、左右の隣、両端だけ。全員の移動履歴を保存したり、感染順序をシミュレーションしたりする必要はない。左隣が存在しないときは左先行を候補から除外する。N=1なら時刻0から全員ゾンビなので答えは0である。

## 4. 実装

~~~python
N = int(input())
X = list(map(int,input().split()))
if N==1:
    print(0)
else:
    INF = 10**20
    for k,x in enumerate(X):
        r = max(X[k+1]-X[0], X[-1]-x) if k+1<N else INF
        l = max(x-X[0], X[-1]-X[k-1]) if k else INF
        print(min(l,r)//2)
~~~

時間O(N)、空間O(N)。端では存在する方向のみ選ぶ。

## 5. 次の問題への応用

別々に求めた最小値を同時に達成できるとは限らない。選択肢が独立になる瞬間を特定し、それ以前の制約を式に残す。関連：[ABC488 D](ABC488D_analysis.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

公式解説との照合・ジャッジ提出は未実施。
