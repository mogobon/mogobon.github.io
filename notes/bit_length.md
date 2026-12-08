tags: [数学]
---
# N.bitlength()

Python の正整数 `N` に対して、`N.bit_length()` は2進数で表現するために必要な桁数を返す。以下では $N\geq1$ とし、次の関係を証明する。

<div class="math-block">

$$
\boxed{\lfloor\log_2 N\rfloor=N.\mathrm{bit\_length}()-1}
$$

</div>

## 床関数の定義を用いた証明

$b$ = `N.bit_length()` とおく。

2進数の桁数の定義より、

<div class="math-block">

$$
2^{b-1}\leq N\lt 2^b
$$

</div>

各辺の底 $2$ の対数を取ると、

<div class="math-block">

$$
b-1\leq\log_2 N\lt b
$$

</div>

ここで $b$ は整数なので、

- $b-1$ は $\log_2 N$ 以下の整数である。
- $b$ 以上の整数はすべて $\log_2 N$ より大きい。

したがって、$\log_2 N$ 以下の最大の整数は $b-1$ である。床関数の定義より、

<div class="math-block">

$$
\boxed{\lfloor\log_2 N\rfloor=b-1}
$$

</div>

以上で証明が完了する。

以下では、2つの不等式を導き、その解の一意性を背理法で示す別証明も記録する。

## 1. それぞれの定義から不等式を導く

$b$ = `N.bit_length()` とおく。

$b$ 桁の2進数の最小値は、最上位ビットだけが $1$ である $2^{b-1}$。最大値はすべてのビットが $1$ である $2^b-1$ なので、

<div class="math-block">

$$
\begin{aligned}
2^{b-1}&\leq N\leq 2^b-1\\
2^{b-1}&\leq N\lt 2^b
\end{aligned}
$$

</div>

一方、床関数 $\lfloor t\rfloor$ は $t$ 以下の最大の整数なので、

<div class="math-block">

$$
\lfloor t\rfloor\leq t\lt\lfloor t\rfloor+1
$$

</div>

$t=\log_2 N$ とおき、指数関数の単調増加性を用いると、

<div class="math-block">

$$
\begin{aligned}
\lfloor\log_2 N\rfloor
&\leq\log_2 N\lt\lfloor\log_2 N\rfloor+1\\
2^{\lfloor\log_2 N\rfloor}
&\leq N\lt 2^{\lfloor\log_2 N\rfloor+1}
\end{aligned}
$$

</div>

以上より、次の2つの不等式を得る。

<div class="math-block">

$$
\boxed{
\begin{aligned}
2^{b-1}&\leq N\lt 2^b\\
2^{\lfloor\log_2 N\rfloor}&\leq N\lt 2^{\lfloor\log_2 N\rfloor+1}
\end{aligned}
}
$$

</div>

## 2. 2つの不等式の両端は一致するか？

$x=\lfloor\log_2 N\rfloor,\ y=b-1$ とおくと、$x,y\in\mathbb Z$ であり、

<div class="math-block">

$$
\begin{cases}
2^x\leq N\lt 2^{x+1}\\
2^y\leq N\lt 2^{y+1}
\end{cases}
$$

</div>

この2つの不等式の形が同じであることだけでは、$x=y$ と結論づけることはできない。そこで背理法を用いる。

$x\ne y$ と仮定する。一般性を失わず $x\lt y$ とする。$x,y$ は整数なので、

<div class="math-block">

$$
\begin{aligned}
x+1&\leq y\\
2^{x+1}&\leq 2^y
\end{aligned}
$$

</div>

これを先ほどの不等式に代入すると、

<div class="math-block">

$$
2^x\leq N\lt 2^{x+1}\leq 2^y\leq N
$$

</div>

したがって $N\lt N$ となり矛盾。よって $x=y$ であり、

<div class="math-block">

$$
\boxed{\lfloor\log_2 N\rfloor=b-1=N.\mathrm{bit\_length}()-1}
$$

</div>

整数性によって $x\lt y$ から $x+1\leq y$ を導けることが重要だった。また、右端の不等号は厳密な不等号である必要がある。

## 3. 10進数の桁数と2進数の桁数

高校数学で扱う常用対数による桁数の計算は、2進数にもそのまま適用できる。正の整数 $n$ の桁数を $k$ とする。

<div style="overflow-x:auto; margin:1rem 0;">
<table style="border-collapse:collapse; width:100%; min-width:620px; font-variant-numeric:tabular-nums;">
<thead style="border-top:2px solid #999; border-bottom:1px solid #999;">
<tr><th scope="col" style="padding:10px 14px; text-align:left; width:24%;">項目</th><th scope="col" style="padding:10px 14px; text-align:center; width:38%;">10進数</th><th scope="col" style="padding:10px 14px; text-align:center; width:38%;">2進数</th></tr>
</thead>
<tbody style="border-bottom:2px solid #999;">
<tr><th scope="row" style="text-align:left; font-weight:normal; padding:10px 14px; white-space:nowrap;">底</th><td style="text-align:center; padding:10px 14px;">10</td><td style="text-align:center; padding:10px 14px;">2</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="text-align:left; font-weight:normal; padding:10px 14px; white-space:nowrap;">桁数の条件</th><td style="text-align:center; padding:10px 14px; white-space:nowrap;">$10^{k-1}\leq n&lt;10^k$</td><td style="text-align:center; padding:10px 14px; white-space:nowrap;">$2^{k-1}\leq n&lt;2^k$</td></tr>
<tr><th scope="row" style="text-align:left; font-weight:normal; padding:10px 14px; white-space:nowrap;">対数を取る</th><td style="text-align:center; padding:10px 14px; white-space:nowrap;">$k-1\leq\log_{10}n&lt;k$</td><td style="text-align:center; padding:10px 14px; white-space:nowrap;">$k-1\leq\log_2n&lt;k$</td></tr>
<tr style="background:rgba(128,128,128,.07);"><th scope="row" style="text-align:left; font-weight:normal; padding:10px 14px;">桁数</th><td style="text-align:center; padding:10px 14px;">$\lfloor\log_{10}n\rfloor+1$</td><td style="text-align:center; padding:10px 14px;">$\lfloor\log_2n\rfloor+1$</td></tr>
<tr><th scope="row" style="text-align:left; font-weight:normal; padding:10px 14px;">Python</th><td style="text-align:center; padding:10px 14px;"><code>len(str(n))</code></td><td style="text-align:center; padding:10px 14px;"><code>n.bit_length()</code></td></tr>
</tbody>
</table>
</div>

表の2進数の列より、`n.bit_length()` は2進数の桁数、すなわち $\lfloor\log_2n\rfloor+1$ を返す。Sparse Tableでは、構築時には指数0から最大の指数までの列数が必要なので `n.bit_length()` を使う。一方、クエリ時には区間長 `d` 以下の最大の2冪の指数が必要なので `d.bit_length() - 1` を使う。

## 4. Sparse Tableでの具体例

[Sparse Tableの実装](SparseTable.html) では、構築時とクエリ時で `bit_length()` の使い方が異なる。

### 構築時：必要な列数

配列長を $N=13$ とすると、管理する区間長は次の通り。

| 指数 $k$ | 区間長 $2^k$ |
|---:|---:|
| $0$ | $1$ |
| $1$ | $2$ |
| $2$ | $4$ |
| $3$ | $8$ |

最大の指数は $\lfloor\log_2 13\rfloor=3$ だが、必要な列数は $4$ である。

~~~python
K = N.bit_length()
st = [[INF] * K for _ in range(N)]
~~~

<div class="math-block">

$$
K=\lfloor\log_2 N\rfloor+1
$$

</div>

ここで $K$ は最大添字ではなく列数である。`range(K)` は $0$ から $K-1$ までを走査する。

### クエリ時：区間長以下の最大の2冪の指数

半開区間 $[l,r)$ の長さを $d=r-l\geq1$ とする。求めたいのは、

<div class="math-block">

$$
k=\max\{j\in\mathbb Z_{\geq0}\mid 2^j\leq d\}
=\lfloor\log_2 d\rfloor
$$

</div>

例えば $[0,13)$ なら $k=3$ であり、長さ $8$ の2区間 $[0,8)$ と $[5,13)$ を使用する。

~~~python
def prod(self, l, r):
    k = (r - l).bit_length() - 1
    w = 1 << k
    return min(self.st[l][k], self.st[r - w][k])
~~~

構築時に必要なのは列数、クエリ時に必要なのは最大の指数。したがって前者では `-1` が不要であり、後者では必要となる。

なお、Python での正しいメソッド名は `bit_length()` である。$N=0$ の場合は `(0).bit_length()` が $0$ を返すが、$\log_2 0$ は定義されないため、上の等式は正整数に限る。
