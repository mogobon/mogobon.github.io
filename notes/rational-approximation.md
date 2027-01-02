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


## 分母の下限

$2/5<p/q<3/7$ を左右に分けると、整数の差なので

$$
5p-2q\ge 1,\qquad 3q-7p\ge 1
$$

となる。$p$ を消すために、左の式を 7 倍、右の式を 5 倍して足す。

$$
q=7(5p-2q)+5(3q-7p)\ge 12
$$

つまり $5/12$ は、この区間で分母が最小の分数になる。

一般に $a/b<p/q<c/d$ かつ $bc-ad=1$ なら、同様に

$$
\begin{aligned}
q&=d(bp-aq)+b(cq-dp)\\
&\ge d+b
\end{aligned}
$$

が成り立つ。初期区間を $0/1,\ 1/1$ とすると $bc-ad=1$ であり、どちらの端点を媒介分数に置き換えてもこの値は変わらない。

$$
\begin{aligned}
(b+d)c-(a+c)d&=bc-ad\\
b(a+c)-a(b+d)&=bc-ad
\end{aligned}
$$

したがって、$b+d>N$ になったら区間の内側に分母が $N$ 以下の分数はない。両端のうち $x$ に近い方を選んで終了できる。

## 端点の単調性

$b,d>0$、$k=0,1,2,\ldots$ とする。

$$
\frac ab<\frac cd\iff bc-ad>0
$$

<style>
@media(max-width:600px){
#endpoint-proof .katex-display{font-size:1em!important}
#endpoint-proof .katex-display>.katex{font-size:clamp(13px,4.1vw,17px)!important}
}
</style>
<section id="endpoint-proof">

### 左に進む場合（右端を更新）

$$
\begin{aligned}
R_k&=\frac{c+ka}{d+kb}\\[4pt]
R_{k+1}&=\frac{c+(k+1)a}{d+(k+1)b}
\end{aligned}
$$

$$
\begin{aligned}
&R_k-R_{k+1}\\
&=\frac{A}{(d+kb)(d+(k+1)b)}
\end{aligned}
$$

$$
\begin{aligned}
A&=(c+ka)(d+(k+1)b)\\
 &\quad -(c+(k+1)a)(d+kb)\\
 &=cd+(k+1)bc\\
 &\quad +kad+k(k+1)ab\\
 &\quad -cd-kbc\\
 &\quad -(k+1)ad-k(k+1)ab\\
 &=(k+1)bc-kbc\\
 &\quad +kad-(k+1)ad\\
 &=(k+1)(bc-ad)\\
 &\quad -k(bc-ad)\\
 &=bc-ad>0
\end{aligned}
$$

$$
\begin{aligned}
&R_k-R_{k+1}>0\\
&\iff \boxed{R_{k+1}<R_k}
\end{aligned}
$$

### 右に進む場合（左端を更新）

$$
\begin{aligned}
L_k&=\frac{a+kc}{b+kd}\\[4pt]
L_{k+1}&=\frac{a+(k+1)c}{b+(k+1)d}
\end{aligned}
$$

$$
\begin{aligned}
&L_{k+1}-L_k\\
&=\frac{B}{(b+(k+1)d)(b+kd)}
\end{aligned}
$$

$$
\begin{aligned}
B&=(a+(k+1)c)(b+kd)\\
 &\quad -(a+kc)(b+(k+1)d)\\
 &=ab+kad\\
 &\quad +(k+1)bc+k(k+1)cd\\
 &\quad -ab-(k+1)ad\\
 &\quad -kbc-k(k+1)cd\\
 &=(k+1)bc-kbc\\
 &\quad +kad-(k+1)ad\\
 &=(k+1)(bc-ad)\\
 &\quad -k(bc-ad)\\
 &=bc-ad>0
\end{aligned}
$$

$$
\begin{aligned}
&L_{k+1}-L_k>0\\
&\iff \boxed{L_k<L_{k+1}}
\end{aligned}
$$

</section>

## 同じ方向に何回進めるか

左右の端点を $L=a/b,\ R=c/d$ とする。$x$ が端点に一致したら終了し、以下では $L<x<R$ とする。

### 右に進む場合

右端を固定し、左端を媒介分数で更新する。

$$
\frac{a}{b}
\to\frac{a+c}{b+d}
\to\frac{a+2c}{b+2d}
\to\cdots\to\frac{a+kc}{b+kd}
$$

$x$ を超えない条件を、非負整数 $k$ について解く。$c-dx>0$ より、

$$
\begin{aligned}
\frac{a+kc}{b+kd}&\le x\\
k(c-dx)&\le bx-a\\
k&\le\frac{bx-a}{c-dx}
\end{aligned}
$$

一方、更新後の分母にも上限がある。

$$
b+kd\le N\iff k\le\frac{N-b}{d}
$$

両方を満たす最大の移動回数は

$$
k_{\max}=\min\left(
\left\lfloor\frac{bx-a}{c-dx}\right\rfloor,
\left\lfloor\frac{N-b}{d}\right\rfloor
\right)
$$

となる。

### なぜ分母の上限が必要か

例えば $x=9/10,\ N=5$ とし、初期区間から右へ進む。

$$
\frac01\to\frac12\to\frac23\to\frac34\to\frac45\to\frac56\to\cdots
$$

$x$ を超えないという条件だけなら 9 回進める。しかし 5 回目の $5/6$ は、すでに分母が 5 を超えている。したがって $k_{\max}=\min(9,4)=4$ となる。

### 分子の上限は必要か

今回は $0/1$ と $1/1$ の間だけを探索する。どの候補も $0\le p/q\le 1$ を満たすので、

$$
0\le p\le q\le N
$$

となり、分子の上限も自動的に満たされる。1 より大きい分数も扱う場合は、分子の上限を別途確認する必要がある。

### 左に進む場合

今度は左端を固定し、右端を媒介分数で更新する。

$$
\frac{c}{d}
\to\frac{c+a}{d+b}
\to\frac{c+2a}{d+2b}
\to\cdots\to\frac{c+ka}{d+kb}
$$

$x$ を下回らない条件を解く。$bx-a>0$ より、

$$
\begin{aligned}
\frac{c+ka}{d+kb}&\ge x\\
c-dx&\ge k(bx-a)\\
k&\le\frac{c-dx}{bx-a}
\end{aligned}
$$

分母の条件 $d+kb\le N$ と合わせると、

$$
k_{\max}=\min\left(
\left\lfloor\frac{c-dx}{bx-a}\right\rfloor,
\left\lfloor\frac{N-d}{b}\right\rfloor
\right)
$$
