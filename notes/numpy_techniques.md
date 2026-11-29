tags: [DP, NumPy]
---
# NumPyテクニック：DPの一括更新

## 1. 基本：漸化式をスライス演算に変換する

DPの内側のループで、連続する添字に対して同じ演算をしている場合、NumPyで一括更新できることがある。

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; min-width:300px; font-variant-numeric:tabular-nums; border:0;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">関数</th><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">意味</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;"><code>np.minimum(a, b)</code></th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">対応する要素ごとの最小値</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;"><code>np.maximum(a, b)</code></th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">対応する要素ごとの最大値</td></tr>
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;"><code>a + x</code></th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">全要素に x を加算</td></tr>
</tbody>
</table>
</div>

~~~python
import numpy as np

a = np.array([1, 5, 3])
b = np.array([4, 2, 6])

print(np.minimum(a, b))  # [1 2 3]
print(np.maximum(a, b))  # [4 5 6]
print(a + 2)            # [3 7 5]
~~~

## 2. 0-1ナップサックDP

出典：[Educational DP Contest D - Knapsack 1](https://atcoder.jp/contests/dp/tasks/dp_d)

dp[j] を、これまでの品物から重さの総和が j 以下となるように選んだときの価値の最大値とする。

重さ w、価値 v の品物を処理する。選ぶ場合と選ばない場合の最大値を取る。

<div class="math-block">
$$
dp_{\mathrm{new}}[j]=\max(dp_{\mathrm{old}}[j],dp_{\mathrm{old}}[j-w]+v)
\quad (w\le j\le W)
$$
</div>

通常のPythonでは、同じ品物を複数回選ばないように降順で更新する。

~~~python
N, W = map(int, input().split())
dp = [0] * (W+1)

for _ in range(N):
    w, v = map(int, input().split())
    for j in range(W, w-1, -1):
        dp[j] = max(dp[j], dp[j-w] + v)

print(dp[W])
~~~

NumPyでは、遷移元と遷移先をそれぞれスライスとして表現する。

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; min-width:300px; font-variant-numeric:tabular-nums; border:0;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">スライス</th><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">添字の範囲</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;"><code>dp[:-w]</code></th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">0, ..., W-w</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;"><code>dp[w:]</code></th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">w, ..., W</td></tr>
</tbody>
</table>
</div>

例えば W = 5, w = 2, v = 3 の場合：

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; min-width:560px; font-variant-numeric:tabular-nums; border:0;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">添字</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">1</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">2</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">3</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">4</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">更新前 dp</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">4</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">4</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">7</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">7</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">選んだ場合</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">—</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">—</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">3</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">3</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">7</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">7</td></tr>
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">更新後 dp</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">4</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">4</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">7</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">7</td></tr>
</tbody>
</table>
</div>

~~~python
import numpy as np

N, W = list(map(int, input().split()))
dp = np.zeros(W + 1, dtype=np.int64)

for _ in range(N):
    w, v = list(map(int, input().split()))
    dp[w:] = np.maximum(dp[w:], dp[:-w] + v)

print(dp[W])
~~~

この問題では重さ w は1以上なので、dp[:-w] で末尾 w 要素を除いた配列を取得できる。右辺の計算が完了してから左辺に代入されるため、同じ品物を複数回選ぶことはない。明示的なコピーも降順ループも不要。

時間計算量は O(NW)、空間計算量は O(W)。

### コラム：なぜ dp[W] を取るだけでいいのか？

これは **dp[j] の定義が「重さがちょうど j」ではなく「重さが j 以下」だから**である。

#### 1. DPの定義による違い

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; min-width:440px; font-variant-numeric:tabular-nums; border:0;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="border:0; padding:10px 14px; text-align:left;">状態の定義</th><th scope="col" style="border:0; padding:10px 14px; text-align:left;">初期化</th><th scope="col" style="border:0; padding:10px 14px; text-align:left;">答え</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="border:0; padding:10px 14px; font-weight:normal; text-align:left;">重さがちょうど j の最大価値</th><td style="border:0; padding:10px 14px;"><code>dp[0]=0</code>、他は <code>-INF</code></td><td style="border:0; padding:10px 14px;"><code>max(dp)</code></td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; font-weight:normal; text-align:left;">重さが j 以下の最大価値</th><td style="border:0; padding:10px 14px;">全要素を <code>0</code></td><td style="border:0; padding:10px 14px;"><code>dp[W]</code></td></tr>
</tbody>
</table>
</div>

今回のコードは、

~~~python
dp = np.zeros(W + 1, dtype=np.int64)
~~~

なので後者に該当する。

#### 2. なぜ全要素を0にするとよいのか

例えば、重さ2、価値5の品物が1つだけあるとする。

<div id="knapsack-init-demo" style="margin:1em 0; border:1px solid #94a3b8; border-radius:10px; padding:12px;">
<style>
#knapsack-init-demo .knap-choice { display:inline-block; padding:8px 12px; margin:3px; border:1px solid #94a3b8; border-radius:6px; cursor:pointer; }
#knapsack-init-demo input[type=radio] { position:absolute; opacity:0; width:1px; height:1px; }
#knapsack-init-demo input:focus-visible + label { outline:2px solid #3182ce; outline-offset:2px; }
#knap-mode-le:checked + label, #knap-mode-eq:checked + label { background:#3182ce; color:#fff; border-color:#3182ce; }
#knapsack-init-demo .knap-panel { display:none; margin-top:12px; overflow-x:auto; }
#knap-mode-le:checked ~ .knap-le, #knap-mode-eq:checked ~ .knap-eq { display:block; }
</style>
<input type="radio" name="knapsack-init-mode" id="knap-mode-eq"><label class="knap-choice" for="knap-mode-eq">ちょうど j</label>
<input type="radio" name="knapsack-init-mode" id="knap-mode-le" checked><label class="knap-choice" for="knap-mode-le">j 以下</label>
<div class="knap-panel knap-eq">
<svg viewBox="0 0 550 208" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重さがちょうどjのDP遷移" style="display:block; width:100%; height:auto; min-width:330px; max-width:680px; margin:0 auto;" font-family="sans-serif" fill="currentColor">
<defs><marker id="knap-arrow-eq" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#16834c"/></marker></defs>
<text x="65" y="66" text-anchor="end" font-size="13">初期値</text>
<text x="65" y="177" text-anchor="end" font-size="13">更新後</text><text x="102" y="23" text-anchor="middle" font-size="14">0</text>
<rect x="71" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="102" y="65" text-anchor="middle" font-size="19">0</text>
<rect x="71" y="148" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".12" stroke="#94a3b8"/>
<text x="102" y="175" text-anchor="middle" font-size="19">0</text><text x="177" y="23" text-anchor="middle" font-size="14">1</text>
<rect x="146" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="177" y="65" text-anchor="middle" font-size="19">−∞</text>
<rect x="146" y="148" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".12" stroke="#94a3b8"/>
<text x="177" y="175" text-anchor="middle" font-size="19">−∞</text><text x="252" y="23" text-anchor="middle" font-size="14">2</text>
<rect x="221" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="252" y="65" text-anchor="middle" font-size="19">−∞</text>
<rect x="221" y="148" width="62" height="43" rx="5" fill="#16834c" fill-opacity=".12" stroke="#16834c"/>
<text x="252" y="175" text-anchor="middle" font-size="19">5</text><text x="327" y="23" text-anchor="middle" font-size="14">3</text>
<rect x="296" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="327" y="65" text-anchor="middle" font-size="19">−∞</text>
<rect x="296" y="148" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".12" stroke="#94a3b8"/>
<text x="327" y="175" text-anchor="middle" font-size="19">−∞</text><text x="402" y="23" text-anchor="middle" font-size="14">4</text>
<rect x="371" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="402" y="65" text-anchor="middle" font-size="19">−∞</text>
<rect x="371" y="148" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".12" stroke="#94a3b8"/>
<text x="402" y="175" text-anchor="middle" font-size="19">−∞</text><text x="477" y="23" text-anchor="middle" font-size="14">5</text>
<rect x="446" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="477" y="65" text-anchor="middle" font-size="19">−∞</text>
<rect x="446" y="148" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".12" stroke="#94a3b8"/>
<text x="477" y="175" text-anchor="middle" font-size="19">−∞</text><path d="M102 82 L252 145" stroke="#16834c" stroke-width="1.7" fill="none" marker-end="url(#knap-arrow-eq)"/><text x="177" y="106" font-size="12" fill="#16834c" text-anchor="middle">+5</text></svg>
<p>dp[5] = −INF なので、配列全体の最大値を取得する必要がある。答えは max(dp) = 5。</p>
</div>
<div class="knap-panel knap-le">
<svg viewBox="0 0 550 208" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重さがj以下のDP遷移" style="display:block; width:100%; height:auto; min-width:330px; max-width:680px; margin:0 auto;" font-family="sans-serif" fill="currentColor">
<defs><marker id="knap-arrow-le" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#16834c"/></marker></defs>
<text x="65" y="66" text-anchor="end" font-size="13">初期値</text>
<text x="65" y="177" text-anchor="end" font-size="13">更新後</text><text x="102" y="23" text-anchor="middle" font-size="14">0</text>
<rect x="71" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="102" y="65" text-anchor="middle" font-size="19">0</text>
<rect x="71" y="148" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".12" stroke="#94a3b8"/>
<text x="102" y="175" text-anchor="middle" font-size="19">0</text><text x="177" y="23" text-anchor="middle" font-size="14">1</text>
<rect x="146" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="177" y="65" text-anchor="middle" font-size="19">0</text>
<rect x="146" y="148" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".12" stroke="#94a3b8"/>
<text x="177" y="175" text-anchor="middle" font-size="19">0</text><text x="252" y="23" text-anchor="middle" font-size="14">2</text>
<rect x="221" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="252" y="65" text-anchor="middle" font-size="19">0</text>
<rect x="221" y="148" width="62" height="43" rx="5" fill="#16834c" fill-opacity=".12" stroke="#16834c"/>
<text x="252" y="175" text-anchor="middle" font-size="19">5</text><text x="327" y="23" text-anchor="middle" font-size="14">3</text>
<rect x="296" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="327" y="65" text-anchor="middle" font-size="19">0</text>
<rect x="296" y="148" width="62" height="43" rx="5" fill="#16834c" fill-opacity=".12" stroke="#16834c"/>
<text x="327" y="175" text-anchor="middle" font-size="19">5</text><text x="402" y="23" text-anchor="middle" font-size="14">4</text>
<rect x="371" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="402" y="65" text-anchor="middle" font-size="19">0</text>
<rect x="371" y="148" width="62" height="43" rx="5" fill="#16834c" fill-opacity=".12" stroke="#16834c"/>
<text x="402" y="175" text-anchor="middle" font-size="19">5</text><text x="477" y="23" text-anchor="middle" font-size="14">5</text>
<rect x="446" y="38" width="62" height="43" rx="5" fill="#94a3b8" fill-opacity=".10" stroke="#94a3b8"/>
<text x="477" y="65" text-anchor="middle" font-size="19">0</text>
<rect x="446" y="148" width="62" height="43" rx="5" fill="#16834c" fill-opacity=".12" stroke="#16834c"/>
<text x="477" y="175" text-anchor="middle" font-size="19">5</text><path d="M102 82 L252 145" stroke="#16834c" stroke-width="1.7" fill="none" marker-end="url(#knap-arrow-le)"/><text x="177" y="106" font-size="12" fill="#16834c" text-anchor="middle">+5</text><path d="M177 82 L327 145" stroke="#16834c" stroke-width="1.7" fill="none" marker-end="url(#knap-arrow-le)"/><text x="252" y="106" font-size="12" fill="#16834c" text-anchor="middle">+5</text><path d="M252 82 L402 145" stroke="#16834c" stroke-width="1.7" fill="none" marker-end="url(#knap-arrow-le)"/><text x="327" y="106" font-size="12" fill="#16834c" text-anchor="middle">+5</text><path d="M327 82 L477 145" stroke="#16834c" stroke-width="1.7" fill="none" marker-end="url(#knap-arrow-le)"/><text x="402" y="106" font-size="12" fill="#16834c" text-anchor="middle">+5</text></svg>
<p>dp[5] = 5 なので、そのまま答えを取得できる。</p>
</div>
<p style="font-size:.88em; opacity:.75; margin:8px 0 0;">重さ2、価値5の品物による更新（W = 5）。矢印は品物を選んだ場合の遷移。ボタンで状態の定義を切り替えられる。</p>
</div>

品物を何も選ばない場合、重さは0、価値は0。

重さが **j 以下**という条件なら、どの容量でも空集合は条件を満たす。だから全要素を0で初期化できる。

一方、重さが **ちょうど j** という条件なら、品物をまだ1つも処理していないときに実現可能なのは重さ0だけである。dp[0] = 0 とし、正の重さは到達不能を表す -INF にする。

~~~python
# 重さがちょうど j
dp = [-INF] * (W + 1)
dp[0] = 0
# 全品物を処理した後は max(dp)
~~~

~~~python
# 重さが j 以下
dp = [0] * (W + 1)
# 全品物を処理した後は dp[W]
~~~

図の数値を表にまとめると、次のようになる。

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; min-width:560px; font-variant-numeric:tabular-nums; border:0;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">状態 / 添字</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">1</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">2</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">3</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">4</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">初期状態（ちょうど j）</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">−∞</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">−∞</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">−∞</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">−∞</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">−∞</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">初期状態（j 以下）</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td></tr>
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">更新後（ちょうど j）</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">−∞</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">−∞</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">−∞</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">−∞</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">更新後（j 以下）</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</td></tr>
</tbody>
</table>
</div>

#### 3. 数学的な関係

「ちょうど j」のDPを f(j)、「j 以下」のDPを g(j) とすると、

<div class="math-block">
$$
g(j)=\max_{0\le k\le j}f(k)
$$
</div>

つまり、g は f の累積最大値になっている。

求めたい答えは、

<div class="math-block">
$$
\boxed{g(W)=\max_{0\le k\le W}f(k)}
$$
</div>

今回の実装では、この g を直接計算している。

**漸化式が同じでも、初期条件によってDPの状態が持つ意味が変わる。**

初期値は暗記するものではなく、操作を一度も行っていない時点での状態の定義から導出する。

## 3. ABC486 D：レベルを状態とする最小化DP

出典：[ABC486 D](https://atcoder.jp/contests/abc486/tasks/abc486_d)

### 状態空間を導出する

dp[lv] を、現在のレベルが lv になるまでに消費した体力の最小値とする。

初期レベルは1で、モンスターを1体倒すたびにレベルが1上がる。i 体を処理した直後のレベルの範囲は、

<div class="math-block">
$$
1\le lv\le i+1
$$
</div>

最後のモンスターを倒す直前まで考えれば、レベルの上限は N となる。

**入力の値域をそのまま状態空間と考えず、初期状態と遷移から状態空間を導出する。**

本番では defaultdict と deepcopy を用いてPyPyでTLEし、CodonでACした。しかし、状態空間が小さいので一次元配列で管理できる。

### 遷移

必要レベル l、消費体力 p のモンスターについて、lv が l 以上なら倒すことができる。

<div class="math-block">
$$
dp_{\mathrm{new}}[lv+1]=
\min(dp_{\mathrm{old}}[lv+1],dp_{\mathrm{old}}[lv]+p)
$$
</div>

通常のPythonでは降順に更新する。

~~~python
for lv in range(N-1, l-1, -1):
    dp[lv+1] = min(dp[lv+1], dp[lv] + p)
~~~

NumPyでは次の1行で同じ遷移を表現できる。

~~~python
dp[l+1:] = np.minimum(dp[l+1:], dp[l:-1] + p)
~~~

例えば N = 5, l = 2, p = 2 の場合：

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; min-width:560px; font-variant-numeric:tabular-nums; border:0;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">レベル</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">1</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">2</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">3</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">4</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">更新前 dp</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">INF</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">3</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">8</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">15</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">INF</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">倒す場合</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">—</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">—</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">—</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">10</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">17</td></tr>
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">更新後 dp</th><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">INF</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">0</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">3</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">5</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">10</td><td style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">17</td></tr>
</tbody>
</table>
</div>

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; min-width:300px; font-variant-numeric:tabular-nums; border:0;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">スライス</th><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">添字の範囲</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;"><code>dp[l:-1]</code></th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">l, ..., N-1</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;"><code>dp[l+1:]</code></th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">l+1, ..., N</td></tr>
</tbody>
</table>
</div>

### 全体のコード

入力を受け取りながらDPを更新する。L, P を別の配列として保存する必要はない。最後のモンスターだけは必ず倒す必要があるので、別に処理する。

~~~python
import numpy as np

INF = 10**18
N = int(input())

dp = np.full(N+1, INF, dtype=np.int64)
dp[1] = 0

for _ in range(N-1):
    l, p = map(int, input().split())
    dp[l+1:] = np.minimum(dp[l+1:], dp[l:-1] + p)

l, p = map(int, input().split())
ans = dp[l:].min(initial=INF) + p

print(ans if ans < INF else -1)
~~~

l が N 以上の場合、途中の更新は両方とも空スライスになる。最後のモンスターの必要レベルに到達できない場合は -1 を出力する。

時間計算量は O(N²)、空間計算量は O(N)。

### 別解：レベルが j 以上になるための最小消費体力

これまでの実装では、dp[j] を「レベルがちょうど j になるための最小消費体力」と定義していた。

ナップサックの「重さが j 以下」の定義と同じように、今回は dp[j] を **レベルが j 以上になるための最小消費体力** と定義する。

#### 初期値

初期レベルは1なので、レベル0以上、レベル1以上は消費体力0で実現できる。レベル2以上はまだ到達不能である。

~~~python
dp = np.full(N + 1, INF, dtype=np.int64)
dp[:2] = 0
~~~

#### 遷移

必要レベル l、消費体力 p のモンスターを倒してレベル j 以上になりたいなら、倒す前にレベル l 以上かつ j-1 以上である必要がある。

<div class="math-block">
$$
dp_{\mathrm{new}}[j]=\min\left(dp_{\mathrm{old}}[j],\,dp_{\mathrm{old}}[\max(l,j-1)]+p\right)
$$
</div>

j が l 以下の場合、レベル l 以上を既に達成しているので、正のコスト p を払って倒す必要はない。

j が l+1 以上の場合、max(l, j-1) = j-1 となるので、

<div class="math-block">
$$
dp_{\mathrm{new}}[j]=\min(dp_{\mathrm{old}}[j],dp_{\mathrm{old}}[j-1]+p)\quad(l+1\le j\le N)
$$
</div>

したがって、NumPyでの更新式は「ちょうど」の定義の場合と同じになる。

~~~python
dp[l+1:] = np.minimum(dp[l+1:], dp[l:-1] + p)
~~~

#### 全体のコード

最後のモンスターを倒すために必要なのはレベル l 以上。dp[l] がその最小消費体力なので、区間の最小値を取る必要はない。

~~~python
import numpy as np

INF = 10**18
N = int(input())

dp = np.full(N + 1, INF, dtype=np.int64)
dp[:2] = 0

for _ in range(N - 1):
    l, p = map(int, input().split())
    dp[l+1:] = np.minimum(dp[l+1:], dp[l:-1] + p)

l, p = map(int, input().split())
ans = dp[l] + p if l <= N else INF

print(ans if ans < INF else -1)
~~~

時間計算量は O(N²)、空間計算量は O(N)。入力を受け取りながらDPを更新できる。

#### 「ちょうど」と「以上」の関係

レベルがちょうど j の最小消費体力を f(j)、レベルが j 以上の最小消費体力を g(j) とすると、

<div class="math-block">
$$
g(j)=\min_{j\le k\le N}f(k)
$$
</div>

g は f の右からの累積最小値である。

さらに、この問題では消費体力が正であり、レベル k を達成するために倒したモンスターの列の末尾を削れば、より低いレベルをより小さいコストで達成できる。よって f(j) は到達可能な範囲で単調非減少であり、j が1以上なら g(j) = f(j) が成立する。

そのため、この問題に限っては「ちょうど」の定義でも dp[l] を直接取得できる。

**ナップサックでは容量以下の最大値、ABC486 Dではレベル以上の最小値を状態として持つことで、最後の答えを1つの添字から取得できる。**

小さなランダム入力1000件で、全探索による答えと各途中状態が一致することを確認した。ジャッジ上の実行時間は未確認。

## 4. 共通点

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; min-width:420px; font-variant-numeric:tabular-nums; border:0;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;"></th><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">ナップサック</th><th scope="col" style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">ABC486 D</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">状態</th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">容量</td><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">レベル</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">遷移先</th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">j+w</td><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">lv+1</td></tr>
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">最適化</th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">max</td><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">min</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">一括更新</th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;"><code>np.maximum</code></td><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;"><code>np.minimum</code></td></tr>
<tr><th scope="row" style="border:0; padding:10px 14px; text-align:left; font-weight:normal; white-space:nowrap;">遷移元と遷移先の差</th><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">w</td><td style="border:0; padding:10px 14px; text-align:left; white-space:nowrap;">1</td></tr>
</tbody>
</table>
</div>

**一定の添字差を持つDPの遷移は、2つのスライスの演算として表現できる。**

計算量そのものは変わらないが、内側のループをNumPyに任せられる。

## 5. 注意点

- np.minimum / np.maximum は要素ごとの演算。np.min / np.max は配列の集約。
- スライスは通常ビューであり、それ自体がコピーになるわけではない。上記のコードでは右辺の加算とminimum/maximumが結果配列を作るため、上書き前の値を使える。
- np.int64 は固定長整数なので、INF や加算結果がオーバーフローしないようにする。
- NumPyが使える実行環境を選ぶ。小さな配列に対して何度も関数を呼ぶ場合など、必ずしも高速になるとは限らない。

### np.int64 が表現できる範囲

符号付き64ビット整数（np.int64）の値域は、

<div class="math-block">
$$
-2^{63}\le x\le 2^{63}-1
$$
</div>

具体的には次の範囲。

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; font-variant-numeric:tabular-nums; border:0;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="border:0; padding:10px 14px; text-align:left;">項目</th><th scope="col" style="border:0; padding:10px 14px; text-align:right; white-space:nowrap;">値</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="border:0; padding:10px 14px; font-weight:normal; text-align:left; white-space:nowrap;">最小値</th><td style="border:0; padding:10px 14px; text-align:right;">-9,223,372,036,854,775,808</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="border:0; padding:10px 14px; font-weight:normal; text-align:left; white-space:nowrap;">最大値</th><td style="border:0; padding:10px 14px; text-align:right;">9,223,372,036,854,775,807</td></tr>
</tbody>
</table>
</div>

最大値は約 9.22 × 10^18。10^18 は収まるが、10^19 や 10^20 は収まらない。

~~~python
import numpy as np

print(np.iinfo(np.int64).min)
print(np.iinfo(np.int64).max)
~~~

Python の int と異なり、np.int64 の配列演算は範囲を超えるとオーバーフローする。

DPでは答えだけでなく、途中の計算結果も値域に収まる必要がある。例えば最小化DPで INF = 10**18 を使うなら、次の両方を確認する。

- 実現可能なコストの上限が INF 未満であること。
- INF + p が np.int64 の最大値以下であること。

最大値そのものを INF にすると、INF + p でオーバーフローする可能性があるので注意する。

上記のNumPy実装のジャッジ上での実行時間は未確認。
