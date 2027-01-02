tags: [数学, 全探索]
---
# 有理数近似

$x$ にできるだけ近い分数 $p/q$ を作りたい。ここでは $0 \le x \le 1$ とし、分子は $0 \le p \le N$、分母は $1 \le q \le N$ の整数とする。

## 分母を固定する

分子と分母を両方動かすと候補は $N(N+1)$ 個。片方を固定したら、もう片方はどこまで絞れるだろう？

例えば $x=0.414$、$q=8$ とする。

$$
\left|x-\frac{p}{8}\right|=\frac{|3.312-p|}{8}
$$

分母はどの候補も同じ。あとは数直線上で 3.312 に最も近い整数を探せばいい。3 より左に行けば 3 より遠く、4 より右に行けば 4 より遠い。だから 3 と 4 だけ調べれば十分。

一般には $p=\lfloor qx\rfloor$ と $p=\lceil qx\rceil$ の高々 2 候補になる。$qx$ が整数なら候補は一致し、小数部分が 0.5 なら両方が同じ距離になる。

## 分母を動かしてみる

$N=10$ とする。「次へ」で分母を 1 ずつ増やす。数直線は $qx$ の前後の整数を拡大したもの。

<style>
#rat-demo{max-width:480px;margin:20px auto;border:1px solid #bdced9;background:#f6fafc;color:#183348;border-radius:16px;padding:16px;font:15px/1.6 system-ui;font-variant-numeric:tabular-nums}
#rat-demo .row{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
#rat-demo button,#rat-demo select{font:inherit;padding:7px 10px;background:white;border:1px solid #adc2d1;border-radius:8px;color:#183348;cursor:pointer}
#rat-demo button:last-child{background:#165579;color:white}
#rat-demo button:disabled{opacity:.4}
#rat-demo .track{height:4px;margin:52px 26px 44px;background:#a2bdcc;position:relative}
#rat-demo .track span{position:absolute;transform:translateX(-50%);text-align:center;top:7px}
#rat-demo .track b{position:absolute;transform:translateX(-50%);top:-35px;color:#006d61}
#rat-demo .track b:after{display:block;content:"";margin:6px auto;width:12px;height:12px;border-radius:50%;background:#008676}
#rat-demo .best{background:#dbf3ed;color:#07574f;padding:10px;margin:12px 0;border-radius:8px}
</style>
<div id="rat-demo">
<div class="row"><label>x = <select aria-label="近似する値"><option value="414">0.414</option><option value="500">0.5</option></select></label><strong></strong></div>
<div class="track"><span style="left:0"></span><span style="left:100%"></span><b></b></div>
<div aria-live="polite"><div class="cand"></div><div class="best"></div></div>
<div class="row"><button>最初へ</button><button>戻る</button><button>次へ</button></div>
</div>
<script>
(()=>{
const el=document.getElementById('rat-demo'), get=s=>el.querySelector(s);
const [first,prev,next]=el.querySelectorAll('button'), [lo,hi]=el.querySelectorAll('span');
let q=8;
function draw(){
const a=Number(get('select').value), t=a*q, l=Math.floor(t/1000);
get('strong').textContent='q = '+q+' / 10';
lo.textContent=l;hi.textContent=l+1;
get('b').style.left=(t%1000)/10+'%';get('b').textContent=t/1000;
let p=0,d=1,e=a;
for(let j=1;j<=q;j++){
const u=Math.floor(a*j/1000), v=Math.ceil(a*j/1000);
const options=[...new Set([u,v])];
if(j===q)get('.cand').textContent='候補　'+options.map(i=>i+'/'+j).join(' と ');
for(const i of options){
const z=Math.abs(a*j-1000*i);
if(z*d<e*j){p=i;d=j;e=z}
}
}
get('.best').textContent='分母 '+q+' 以下の最良例　'+p+'/'+d+'　誤差 '+(e/(1000*d)).toFixed(6);
first.disabled=prev.disabled=q===1;next.disabled=q===10;
}
first.onclick=()=>{q=1;draw()};prev.onclick=()=>{q--;draw()};next.onclick=()=>{q++;draw()};get('select').onchange=draw;draw();
})();
</script>

## 分母が変わったら何を比較する？

$x=0.414$ で $1/2$ と $3/8$ を比べる。

| 分数 | 整数までの距離 | 元の誤差 |
|---|---|---|
| 1/2 | 0.172 | 0.086 |
| 3/8 | 0.312 | 0.039 |

$|qx-p|$ だけを見ると $1/2$ が勝つ。ところが、それぞれ 2 と 8 で割って元の尺度に戻すと、実際に近いのは $3/8$ だ。**分母を固定したときに省いた割り算は、分母が変わったら必要になる。**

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

分母を払うと左辺に $a(b+d)=ab+ad$ が現れる。そこで、$ad<bc$ の両辺に $ab$ を足す。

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

今度は分母を払うと右辺に $c(b+d)=bc+cd$ が現れる。そこで、$ad<bc$ の両辺に $cd$ を足す。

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
