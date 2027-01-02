tags: [数学, 全探索]
---
# 有理数近似

$x$ にできるだけ近い分数 $p/q$ を作りたい。ここでは $0 \le x \le 1$ とし、分子は $0 \le p \le N$、分母は $1 \le q \le N$ の整数とする。

## 分母を固定する

求めたいのは

$$
\underset{p,q}{\arg\min}\left|x-\frac{p}{q}\right|
$$

である。分母 $q$ を固定すると、

$$
\begin{aligned}
\underset{p}{\arg\min}\left|x-\frac{p}{q}\right|
&=\underset{p}{\arg\min}\frac{1}{q}|qx-p| \\
&=\underset{p}{\arg\min}|qx-p|
\end{aligned}
$$

となる。したがって、$qx$ に最も近い整数を求めるには、次の高々 2 つを調べればよい。

$$
p=\lfloor qx\rfloor \quad\text{または}\quad p=\lceil qx\rceil
$$

## 整数だけで実装する

$x=a/b$ と表せるとき、誤差は $|aq-bp|/(bq)$。共通の $b$ は省き、残りは交差積で比較できる。

```python
def closest(a, b, N):
    p0, q0 = 0, 1
    best = a
    for q in range(1, N + 1):
        l = a * q // b
        r = (a * q + b - 1) // b
        for p in (l, r):
            e = abs(a * q - b * p)
            if e * q0 < best * q:
                p0, q0, best = p, q, e
    return p0, q0

print(closest(414, 1000, 10))  # (2, 5)
```

各分母につき調べる分子は高々 2 個。時間計算量は $O(N)$、追加空間は $O(1)$。

## 次の一手

今度は分母の全探索も省きたい。$2/5 < 0.414 < 3/7$ まで絞れたとき、この 2 つの分数の間に、分母が 10 以下の分数はあるだろうか？


## 媒介分数が両端の間に入る理由

$2/5$ と $3/7$ の分子同士、分母同士を足すと $5/12$ ができる。このように作った分数を媒介分数という。

一般に、$b,d>0$ とし、$a/b<c/d$ とする。両辺に $bd$ を掛けると、$ad<bc$ が得られる。これを出発点に、左右の不等式を一つずつ示す。

### 左側の証明

示したいのは次の不等式。

$$
\frac{a}{b}<\frac{a+c}{b+d}
$$

$$
\begin{aligned}
ab+ad &< ab+bc \\
a(b+d) &< b(a+c)
\end{aligned}
$$

両辺を正の数 $b(b+d)$ で割ると、$a/b<(a+c)/(b+d)$ が得られる。

### 右側の証明

示したいのは次の不等式。

$$
\frac{a+c}{b+d}<\frac{c}{d}
$$

$$
\begin{aligned}
ad+cd &< bc+cd \\
d(a+c) &< c(b+d)
\end{aligned}
$$

両辺を正の数 $d(b+d)$ で割ると、$(a+c)/(b+d)<c/d$ が得られる。

以上の二つを合わせると、

$$
\frac{a}{b}<\frac{a+c}{b+d}<\frac{c}{d}
$$

となる。これで $5/12$ が区間の内側にあるとわかった。では、もっと小さな分母でこの区間に入れるだろうか？
