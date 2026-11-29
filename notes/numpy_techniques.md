tags: [DP, NumPy]
---
# NumPyテクニック：DPの一括更新

## 1. 基本：漸化式をスライス演算に変換する

DPの内側のループで、連続する添字に対して同じ演算をしている場合、NumPyで一括更新できることがある。

| 関数 | 意味 |
|---|---|
| np.minimum(a, b) | 対応する要素ごとの最小値 |
| np.maximum(a, b) | 対応する要素ごとの最大値 |
| a + x | 全要素に x を加算 |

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

| スライス | 添字の範囲 |
|---|---|
| dp[:W-w+1] | 0, ..., W-w |
| dp[w:] | w, ..., W |

例えば W = 5, w = 2, v = 3 の場合：

| 添字 | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| 更新前 dp | 0 | 0 | 4 | 4 | 7 | 7 |
| 選んだ場合 | — | — | 3 | 3 | 7 | 7 |
| 更新後 dp | 0 | 0 | 4 | 4 | 7 | 7 |

~~~python
import numpy as np

N, W = map(int, input().split())
dp = np.zeros(W+1, dtype=np.int64)

for _ in range(N):
    w, v = map(int, input().split())
    if w <= W:
        dp[w:] = np.maximum(dp[w:], dp[:W-w+1] + v)

print(dp[W])
~~~

右辺の計算が完了してから左辺に代入されるため、同じ品物を複数回選ぶことはない。明示的なコピーも降順ループも不要。

時間計算量は O(NW)、空間計算量は O(W)。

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

| レベル | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| 更新前 dp | INF | 0 | 3 | 8 | 15 | INF |
| 倒す場合 | — | — | — | 5 | 10 | 17 |
| 更新後 dp | INF | 0 | 3 | 5 | 10 | 17 |

| スライス | 添字の範囲 |
|---|---|
| dp[l:-1] | l, ..., N-1 |
| dp[l+1:] | l+1, ..., N |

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

## 4. 共通点

| | ナップサック | ABC486 D |
|---|---|---|
| 状態 | 容量 | レベル |
| 遷移先 | j+w | lv+1 |
| 最適化 | max | min |
| 一括更新 | np.maximum | np.minimum |
| 遷移元と遷移先の差 | w | 1 |

**一定の添字差を持つDPの遷移は、2つのスライスの演算として表現できる。**

計算量そのものは変わらないが、内側のループをNumPyに任せられる。

## 5. 注意点

- np.minimum / np.maximum は要素ごとの演算。np.min / np.max は配列の集約。
- スライスは通常ビューであり、それ自体がコピーになるわけではない。上記のコードでは右辺の加算とminimum/maximumが結果配列を作るため、上書き前の値を使える。
- np.int64 は固定長整数なので、INF や加算結果がオーバーフローしないようにする。
- NumPyが使える実行環境を選ぶ。小さな配列に対して何度も関数を呼ぶ場合など、必ずしも高速になるとは限らない。

上記のNumPy実装のジャッジ上での実行時間は未確認。
