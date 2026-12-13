tags: [データ構造]
---
# 単調スタック

単調スタックは、単にスタックの中身を単調に保つテクニックではなく、**将来の探索において不要になる候補を削除するアルゴリズム**である。

単調性を維持することを出発点とするのではなく、不要な要素を削除できる理由から考える。

## 1. 問題設定

数列 $A$ の各要素について、自分より大きい最も近い左側の要素の添字を求めたい。存在しない場合は $-1$ とする。

<div class="math-block">
$$
f(i)=\max\{j\mid 0\leq j\lt i,\ A_j>A_i\}
$$
</div>

大きさの最大値ではなく、**条件を満たす添字の最大値**を求める問題である。

## 2. $3$ と $5$ を読んだ後、$3$ を管理する必要はあるか？

左から順に $3,5$ を読み込んだ。次に来る要素を $x$ とする。

<div id="ms-lab1" class="ms-lab">
<svg id="ms-chart1" viewBox="0 0 300 180" role="img" aria-label="3, 5, x の棒グラフ"></svg>
<div class="ms-control"><label for="ms-x">次の要素 $x$ = <output id="ms-xval">2</output></label><input type="range" id="ms-x" min="0" max="8" value="2" step="1"></div>
<div class="ms-result" id="ms-result1" aria-live="polite"></div>
<small>スライダーを動かして、$5$ ではなく $3$ が答えになる場合を探してみよう。</small>
</div>

$3$ が $x$ より大きいならば、$5$ も必ず $x$ より大きい。

<div class="math-block">
$$
x\lt 3\lt 5
$$
</div>

しかも $5$ は $3$ より右側にいる。したがって、$5$ が確定した時点で、その右側のどの要素についても $3$ が答えになることはない。

**$3$ は以降の探索候補として管理する必要がない。**

## 3. 管理する必要がない要素を選ぶ

今度は $8,6,4,2$ を順に読み込んだ後、$5$ が出現したとする。

<div id="ms-lab2" class="ms-lab">
<svg id="ms-chart2" viewBox="0 0 330 195" role="img" aria-label="8, 6, 4, 2, 5 の棒グラフ"></svg>
<p><strong>$5$ が確定した後、$5$ より右側の要素について考える。今後、管理する必要がない要素をすべて選択せよ。</strong></p>
<div class="ms-choices" role="group" aria-label="管理する必要がない要素">
<button type="button" data-value="8" aria-pressed="false">8</button><button type="button" data-value="6" aria-pressed="false">6</button><button type="button" data-value="4" aria-pressed="false">4</button><button type="button" data-value="2" aria-pressed="false">2</button>
</div>
<small>不要な要素を削除し、$5$ を末尾に追加したときの管理候補</small>
<div id="ms-preview" class="ms-choices" aria-live="polite"></div>
<div class="ms-actions"><button type="button" id="ms-check">回答する</button><button type="button" id="ms-reset">リセット</button></div>
<div id="ms-feedback" class="ms-result" aria-live="polite">数字を押すと管理から除外する要素を選択できる。</div>
</div>

## 4. $1$ が来たら $4$ や $2$ も候補になるのでは？

$5$ の次に $1$ が来た場合、確かに $4$ も $2$ も $1$ より大きい。

<div id="ms-lab3" class="ms-lab">
<svg id="ms-chart3" viewBox="0 0 330 195" role="img" aria-label="8, 6, 4, 2, 5, 1 の棒グラフ"></svg>
<div class="ms-control"><label for="ms-y">次の要素 $x$ = <output id="ms-yval">1</output></label><input type="range" id="ms-y" min="0" max="9" value="1" step="1"></div>
<div id="ms-result3" class="ms-result" aria-live="polite"></div>
</div>

しかし今回求めたいのは、条件を満たす要素のうち最も右側の要素である。

| 要素 | $1$ より大きいか | 答えになるか |
|---|:---:|:---:|
| $8$ | ○ | × |
| $6$ | ○ | × |
| $4$ | ○ | × |
| $2$ | ○ | × |
| $5$ | ○ | ○ |

**候補になることと、答えになることは異なる。**

$4$ や $2$ が候補になる場合には必ず $5$ も候補になり、しかも $5$ の方が右側にいる。よって $4$ と $2$ は以降の探索候補として管理する必要がない。

一方、$6$ は $x=5$ のとき、$8$ は $x=6$ のときに答えになる。したがって残す必要がある。

ここで考えているのは、$5$ 自身の答えではなく、**$5$ が確定した後の探索**である。$5$ 自身の答えとなる要素の値は $6$ である。

## 5. なぜ単調減少性が保たれるのか？

管理中の要素が狭義単調減少している状態から、新しい要素 $x$ を追加することを考える。

<div class="math-block">
$$
a_1>a_2>\cdots>a_k
$$
</div>

既存の要素間の単調性は保証されている。そのため、$x$ を末尾に追加しても単調減少性が保たれるかどうかは、末尾の要素との比較だけで判定できる。

<div class="math-block">
$$
\boxed{a_k>x}
$$
</div>

この判定は $O(1)$ で行える。

条件を満たさなければ、末尾の要素を削除する。残った要素の単調減少性は壊れないので、再び末尾の要素と $x$ を比較すればよい。

最悪の場合はすべての要素を削除することになる。しかし、$x$ だけからなる数列でも単調減少性は成立する。

例えば、$(8,6,4,2)$ に $5$ を追加する場合を考える。

<div class="math-block">
$$
\begin{aligned}
(8,6,4,2)&\longrightarrow (8,6,4)\\
&\longrightarrow (8,6)\\
&\longrightarrow (8,6,5)
\end{aligned}
$$
</div>

<div id="ms-lab4" class="ms-lab">
<div class="ms-control"><label for="ms-z">新しい要素 $x$ = <output id="ms-zval">5</output></label><input type="range" id="ms-z" min="1" max="10" value="5" step="1"></div>
<small>更新前（赤色：削除する要素、青色：新しい要素）</small>
<svg id="ms-chart4" viewBox="0 0 330 195" role="img" aria-label="新要素を追加する前の棒グラフ"></svg>
<small>更新後</small>
<div id="ms-after" class="ms-choices" aria-live="polite"></div>
<div id="ms-result4" class="ms-result" aria-live="polite"></div>
</div>

初期状態は空であり、単調減少性を満たす。任意の単調減少な状態から上記の方法で更新すれば、更新後も単調減少性を満たす。したがって、すべての要素を順番に処理しても単調減少性は維持される。

ただし、単調性を保つためだけに要素を削除しているわけではない。前章で考えたように、今回の問題では $a_k\leq x$ を満たす要素は、以降の探索候補として管理する必要がない（等しい場合も、より右側の $x$ が代わりになる）。

末尾との比較・末尾の削除・末尾への追加だけで更新できるので、スタックを用いる。

~~~python
while st and st[-1] <= x:
    st.pop()

st.append(x)
~~~

## 6. 計算量

単調性の判定は $O(1)$ だが、ある要素を追加する際に、既存の要素をすべて削除する可能性がある。そのため、$1$ 回の更新は最悪 $O(N)$ となる。

では、長さ $N$ の数列を最初から最後まで処理する場合、全体の計算量は $O(N^2)$ になるのだろうか？

**そもそも追加される要素は $N$ 個しかない。**

追加された要素しか削除できず、一度削除した要素が再び追加されることはない。各添字について追加は $1$ 回、削除は高々 $1$ 回である。

<div class="math-block">
$$
\begin{aligned}
\operatorname{append}\text{ の総回数}&=N\\
\operatorname{pop}\text{ の総回数}&\leq N-1
\end{aligned}
$$
</div>

（$N\geq 1$ とする。最後に追加した要素はスタックに残る。）

while文の条件判定も、削除 $1$ 回につき $1$ 回と、各更新を終了する判定 $1$ 回で数えられるため、全体で高々 $2N-1$ 回となる。

<div class="math-block">
$$
\begin{aligned}
T(N)&=O(N+\#\operatorname{pop})\\
&=O(N+(N-1))\\
&=\boxed{O(N)}
\end{aligned}
$$
</div>

$1$ 回の更新には多くの処理が必要になる場合があるが、全更新を通じた操作回数には上限がある。これが償却計算量の考え方である。

## 7. 何を管理するかを定義する

基本問題では、これから現れる要素に対して、最も近い大きな要素の候補となり得る添字をスタックに管理する。

現在の要素 $A_i$ に対し、末尾から $A_j\leq A_i$ を満たす候補を削除すると、残った要素はすべて $A_j>A_i$ を満たす。添字は追加順に増加しているので、末尾の添字が最大である。すでに管理から除外した添字は答えにならないため、残った末尾が答えとなる。

~~~python
st = []
ans = [-1] * N

for i in range(N):
    while st and A[st[-1]] <= A[i]:
        st.pop()

    if st:
        ans[i] = st[-1]

    st.append(i)
~~~

**何を管理するかを定義すると、答えの取得方法も自然に決まる。**

## 8. 応用：ABC372 D - Buildings

[問題文](https://atcoder.jp/contests/abc372/tasks/abc372_d)

### 8.1. まず問題の意味を理解する

ビル $i$ から右側のビル $j$ が見えるとは、ビル $i,j$ の間にビル $j$ より高いビルが存在しないことをいう。

ビルの高さは互いに異なるので、見えるビルの添字の集合を次のように定義できる。

<div class="math-block">
$
V_i=\{j\mid i\lt j,\ H_j=\max(H_{i+1},\ldots,H_j)\}
$
</div>

**見る側のビル $i$ の高さは関係ない。** 比較するのは、見る対象の高さと、その間にあるビルの高さである。

求めたいのは各 $i$ に対する $|V_i|$ である。

例えば、高さが $(5,1,3,2,4)$ のビルが並んでいるとする。一番左のビルから右側のビルを見てみよう。

<div id="bd-target-lab" class="ms-lab bd-lab">
<svg id="bd-target-svg" viewBox="0 0 340 205" role="img" aria-label="見る対象を切り替える棒グラフ"></svg>
<div id="bd-target-buttons" class="ms-choices" role="group" aria-label="見る対象"></div>
<div id="bd-target-result" class="ms-result" aria-live="polite"></div>
<small>ボタンを押して、見る対象を切り替える。青色が現在地、緑色は見える対象、赤色は見えない対象、橙色は遮るビル。</small>
</div>

### 8.2. 現在地を左へ移動すると何が起きるか？

高さが $(4,1,3,2)$ の場合を考える。

<div id="bd-move-lab" class="ms-lab bd-lab">
<svg id="bd-move-svg" viewBox="0 0 340 205" role="img" aria-label="現在地を移動させる棒グラフ"></svg>
<div id="bd-move-result" class="ms-result" aria-live="polite"></div>
<div class="ms-actions"><button type="button" id="bd-left">← 左へ移動</button><button type="button" id="bd-right">右へ移動 →</button><button type="button" id="bd-move-reset">リセット</button></div>
<small>右端から左へ移動し、見えるビルがどう変化するかを確認する。</small>
</div>

| 現在地の高さ | 見えるビルの高さ |
|---:|---|
| $2$ | なし |
| $3$ | $2$ |
| $1$ | $3$ |
| $4$ | $1,3$ |

高さ $3$ のビルからは高さ $2$ のビルが見える。しかし、高さ $1$ のビルへ移動すると、高さ $3$ のビルが間に入るため見えなくなる。

さらに左へ移動しても、高さ $3$ のビルはその間に存在し続ける。

**一度見えなくなったビルは、以降どれだけ左へ移動しても見えることはない。したがって管理する必要がない。**

### 8.3. 管理する必要がないビルを選ぶ

現在地の高さが $5$ で、右側に見えるビルの高さが $(2,4,6,8)$ であるとする（以下は高さの大小関係を示す模式例）。

ここから左隣のビルへ移動する。移動先の高さはまだ分からない。

<div id="bd-quiz-lab" class="ms-lab bd-lab">
<svg id="bd-quiz-svg" viewBox="0 0 340 205" role="img" aria-label="左へ移動すると見えなくなるビルを選ぶ"></svg>
<p><strong>左へ移動した後、今後管理する必要がなくなるビルをすべて選べ。</strong></p>
<div id="bd-quiz-buttons" class="ms-choices" role="group" aria-label="管理から除外するビル"></div>
<div class="ms-actions"><button type="button" id="bd-quiz-check">回答する</button><button type="button" id="bd-quiz-reset">リセット</button></div>
<div id="bd-quiz-result" class="ms-result" aria-live="polite">数字を押すと選択できる。</div>
<div id="bd-add-stage" hidden>
<p><strong>次に、新しく管理対象に追加するビルを選べ。</strong></p>
<div id="bd-add-buttons" class="ms-choices" role="group" aria-label="新しく追加するビル"></div>
<div id="bd-add-result" class="ms-result" aria-live="polite"></div>
</div>
</div>

高さ $2,4$ のビルは、高さ $5$ のビルに遮られるため管理する必要がなくなる。一方、高さ $6,8$ のビルは遮られない。

また、高さ $5$ のビルは移動先のすぐ右隣に位置するので必ず見える。新しい管理対象に加える必要がある。

位置の左から右の順に並べると、管理対象は次のように変化する。

<div class="math-block">
$
(2,4,6,8)\longrightarrow (6,8)
\longrightarrow (5,6,8)
$
</div>

今回も、不要な要素の削除と新要素の追加によって単調性が保たれる。

### 8.4. 何を管理するかを定義すると、答えの取得方法も自然に決まる

右から左へ処理する。ループでビル $i$ を処理する直前に、

**スタックにはビル $i$ から見えるビルの高さだけが、右から左の順に格納されている。**

という状態を維持することを考える。

これは、単に「単調減少の数列を管理する」という定義ではない。問題で数えたい集合 $V_i$ の各要素の高さを管理するという定義である。

すると、答えの取得方法は自然に決まる。

<div class="math-block">
$
\boxed{\mathrm{ans}_i=|V_i|=\operatorname{len}(st)}
$
</div>

答えを取得した後に行うのは、**次の現在地（ビル $i-1$）から見えるビルの管理**である。

スタックの更新は、次のループで数えたい集合 $V_{i-1}$ を作るために行う。つまり、現在地が左へ移動するのに合わせて、スタックの管理対象も切り替えている。

- $H_j\lt H_i$ を満たす既存の候補 $j$ は、間にビル $i$ が入ることで見えなくなる。
- $H_j>H_i$ を満たす既存の候補は引き続き見える。
- ビル $i$ 自身は、ビル $i-1$ のすぐ右隣にあるので必ず見える。
- すでに見えなくなったビルは、新たに見えるようにはならない。

見えるビルの高さは位置の左から右に向かって狭義単調増加する。逆順で格納するスタックでは狭義単調減少になるため、削除すべき要素は末尾に連続して存在する。

よって末尾から $H_i$ より小さい要素を削除し、$H_i$ を末尾に追加すればよい。

### 8.5. 答えの取得とスタックの更新順序

高さ $5$ のビルを処理する場合、スタックに格納している順序は $(8,6,4,2)$ となる。

<div id="bd-step-lab" class="ms-lab bd-lab">
<div id="bd-step-title" style="font-weight:bold"></div>
<div id="bd-step-stack" class="ms-choices" aria-live="polite"></div>
<div id="bd-step-result" class="ms-result" aria-live="polite"></div>
<div class="ms-actions"><button type="button" id="bd-prev">← 戻る</button><button type="button" id="bd-next">次へ →</button><button type="button" id="bd-step-reset">リセット</button></div>
<small>スタックの左端が底、右端が末尾（top）。</small>
</div>

まず、現在のスタックからビル $i$ の答えを取得する。その後、不要なビルを削除し、ビル $i$ を追加することで、**次の現在地から見えるビルだけをスタックに格納する。** これが次のループの答えになる。

~~~python
N = int(input())
H = list(map(int, input().split()))

st = []
ans = [0] * N

for i in reversed(range(N)):
    ans[i] = len(st)

    # 次の現在地から見えるビルを管理する
    while st and st[-1] < H[i]:
        st.pop()

    st.append(H[i])

print(*ans)
~~~

初期状態では右端のビルから見えるビルが存在しないため、空のスタックでよい。更新によって次のビルから見える集合が正しく管理されるので、すべての答えを求められる。

各ビルは高々 $1$ 回ずつ追加・削除される。時間計算量は $O(N)$、空間計算量は $O(N)$。


#### 具体例：右から左へ1手ずつシミュレーション

入力を次のようにする。

~~~text
5
2 1 6 3 5
~~~

各ビルの答えを取得してから、**次の現在地から見えるビルだけをスタックに残す。** 特に高さ $6$ を処理するときは、高さ $3$ と $5$ が順に遮られるため、2回の pop が必要になる。

<div id="bd-full-lab" class="ms-lab bd-lab">
<div id="bd-full-title" style="font-weight:bold" aria-live="polite"></div>
<svg id="bd-full-svg" viewBox="0 0 340 242" role="img" aria-label="ビルの高さと答えの途中経過"></svg>
<div style="font-weight:bold;font-size:.9em">スタック（底 → top）</div>
<div id="bd-full-stack" class="ms-choices" aria-live="polite"></div>
<div id="bd-full-result" class="ms-result" aria-live="polite"></div>
<div class="ms-actions"><button type="button" id="bd-full-prev">← 1手戻る</button><button type="button" id="bd-full-next">次へ →</button><button type="button" id="bd-full-reset">最初から</button><button type="button" id="bd-full-play">自動再生</button></div>
<small id="bd-full-progress"></small>
<small>青：処理中のビル、緑：スタックに残っているビル、赤い×：スタックから削除されたビル。破線は次の現在地。削除されても実際のビルは消えない。</small>
</div>


### 8.6. 基本問題との比較

| | 基本問題 | Buildings |
|---|---|---|
| 走査方向 | 左から右 | 右から左 |
| 管理対象 | 将来、最も近い大きな要素になり得る添字 | 現在地から見えるビルの高さ |
| 答えの取得 | `st[-1]`（空なら $-1$） | `len(st)` |
| 取得タイミング | 削除後・追加前 | 削除前 |
| 時間計算量 | $O(N)$ | $O(N)$ |

単調スタックというデータ構造を先に決めて解法を当てはめるのではなく、何を管理すべきか、どの要素が今後不要になるかを考える。管理対象が明確になれば、答えの取得方法や更新順序も自然に決まる。



<style>
.ms-lab{border:1px solid #cbd5e1;border-radius:12px;padding:14px;margin:1.2em 0;color:#334155;background:#f8fafc;box-sizing:border-box}
.ms-lab svg{display:block;width:100%;max-width:460px;height:auto;margin:0 auto 8px}
.ms-lab .ms-control{display:grid;gap:8px;margin:12px 0}
.ms-lab input[type=range]{width:100%;min-width:0;accent-color:#2563eb}
.ms-lab .ms-choices{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}
.ms-lab .ms-choices button,.ms-lab .ms-chip{flex:1 1 0;min-width:38px;box-sizing:border-box;text-align:center;font-size:1.15em;font-weight:bold;padding:12px 5px;border:1px solid #94a3b8;border-radius:8px;color:#334155;background:#fff}
.ms-lab button{font:inherit;cursor:pointer;touch-action:manipulation}
.ms-lab button:focus-visible,.ms-lab input:focus-visible{outline:3px solid #2563eb;outline-offset:2px}
.ms-lab .ms-choices button[aria-pressed=true]{color:#b91c1c;background:#fee2e2;border-color:#dc2626;text-decoration:line-through}
.ms-lab .ms-chip:last-child{background:#dbeafe;border-color:#2563eb}
.ms-lab .ms-actions{display:flex;gap:8px;margin:12px 0}
.ms-lab .ms-actions button{border:1px solid #94a3b8;border-radius:8px;background:white;color:#334155;padding:10px 14px}
.ms-lab #ms-check{background:#2563eb;border-color:#2563eb;color:#fff;flex:1}
.ms-lab .ms-result{padding:10px 12px;margin:10px 0;background:#fff;border-left:3px solid #94a3b8;border-radius:4px;overflow-wrap:anywhere}
.ms-lab .ms-result[data-status=correct]{border-color:#15803d}
.ms-lab .ms-result[data-status=wrong]{border-color:#dc2626}
.ms-lab small{display:block;color:#475569}
</style>

<script>
(function(){
  const $=id=>document.getElementById(id);
  const ns='http://www.w3.org/2000/svg';
  function nearest(a,x){
    for(let i=a.length-1;i>=0;i--)if(a[i]>x)return i;
    return -1;
  }
  function draw(id,values,{current=values.length-1,answer=-1,removed=[],labels=[]}={}){
    const svg=$(id);
    const width=id==='ms-chart1'?300:330;
    const base=id==='ms-chart1'?150:165;
    const unit=15,slot=(width-20)/values.length,bw=Math.min(50,slot-12);
    svg.replaceChildren();
    function make(tag,attrs,label){
      const node=document.createElementNS(ns,tag);
      for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));
      if(label!==undefined)node.textContent=label;
      svg.appendChild(node);
    }
    make('line',{x1:8,x2:width-8,y1:base,y2:base,stroke:'#94a3b8'});
    values.forEach((v,i)=>{
      const x=10+slot*(i+.5),h=v*unit,y=base-h,drop=removed.includes(i);
      const fill=i===current?'#2563eb':i===answer?'#15803d':drop?'#dc2626':'#94a3b8';
      make('rect',{x:x-bw/2,y:base-Math.max(2,h),width:bw,height:Math.max(2,h),rx:3,fill,opacity:drop?.28:.9});
      make('text',{x,y:Math.max(13,y-7),'text-anchor':'middle','font-size':16,'font-weight':'bold',fill:'#334155'},v);
      if(drop)make('path',{d:'M'+(x-10)+' '+(base-19)+' l20 16 m-20 0 l20 -16',stroke:'#dc2626','stroke-width':2,fill:'none'});
      make('text',{x,y:base+18,'text-anchor':'middle','font-size':11,fill},labels[i]||'');
    });
  }
  function update1(){
    const x=Number($('ms-x').value),a=[3,5],i=nearest(a,x);
    $('ms-xval').textContent=x;
    draw('ms-chart1',[...a,x],{answer:i,labels:[i===0?'答え':'',i===1?'答え':'','x']});
    $('ms-result1').textContent='答え：'+(i<0?'存在しない':a[i]);
  }
  const a=[8,6,4,2],selected=new Set();
  const buttons=[...$('ms-lab2').querySelectorAll('button[data-value]')];
  function render2(){
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(selected.has(Number(b.dataset.value)))));
    draw('ms-chart2',[...a,5],{removed:a.flatMap((v,i)=>selected.has(v)?[i]:[]),labels:['','','','','新要素']});
    $('ms-preview').replaceChildren(...a.filter(v=>!selected.has(v)).concat(5).map(v=>{
      const node=document.createElement('span');node.className='ms-chip';node.textContent=v;return node;
    }));
  }
  function feedback(message,status=''){
    $('ms-feedback').textContent=message;
    $('ms-feedback').dataset.status=status;
  }
  buttons.forEach(b=>b.addEventListener('click',()=>{
    const v=Number(b.dataset.value);
    if(selected.has(v))selected.delete(v);else selected.add(v);
    render2();feedback('選択した要素：'+(a.filter(v=>selected.has(v)).join(', ')||'なし'));
  }));
  $('ms-check').addEventListener('click',()=>{
    if(selected.size===2&&selected.has(4)&&selected.has(2)){
      feedback('正解！ 4と2は5が必ず代替する。残る候補は8, 6, 5。','correct');
    }else if(selected.has(8)||selected.has(6)){
      feedback('8や6を消すと、次に6や5が来たときに正しい答えを失う。もう一度考えよう。','wrong');
    }else{
      feedback('まだ管理から除外できる要素がある。次に1が来ても、4や2より右に5がいることを考えよう。','wrong');
    }
  });
  $('ms-reset').addEventListener('click',()=>{selected.clear();render2();feedback('数字を押すと管理から除外する要素を選択できる。');});
  function update3(){
    const x=Number($('ms-y').value),a=[8,6,4,2,5],i=nearest(a,x);
    $('ms-yval').textContent=x;
    draw('ms-chart3',[...a,x],{answer:i,labels:a.map((v,j)=>i===j?'答え':v>x?'候補':'').concat('x')});
    const candidates=a.filter(v=>v>x);
    $('ms-result3').textContent='候補：'+(candidates.join(', ')||'なし')+' ／ 答え：'+(i<0?'存在しない':a[i]);
  }
  function update4(){
    const x=Number($('ms-z').value),st=a.slice(),removed=[];
    while(st.length&&st[st.length-1]<=x)removed.push(st.length-1),st.pop();
    $('ms-zval').textContent=x;
    draw('ms-chart4',[...a,x],{removed,labels:['','','','','新要素']});
    st.push(x);
    $('ms-after').replaceChildren(...st.map(v=>{
      const node=document.createElement('span');node.className='ms-chip';node.textContent=v;return node;
    }));
    $('ms-result4').textContent=removed.length+' 個削除 ／ 更新後：'+st.join(' > ');
  }
  $('ms-z').addEventListener('input',update4);
  $('ms-x').addEventListener('input',update1);
  $('ms-y').addEventListener('input',update3);
  update1();render2();update3();update4();
})();
</script>


<style>
.bd-lab .ms-actions{flex-wrap:wrap}
.bd-lab .ms-actions button{flex:1 1 auto}
.bd-lab button:disabled{opacity:.45;cursor:default}
.bd-lab .ms-choices button[data-active=true]{background:#dbeafe;color:#1d4ed8;border-color:#2563eb}
.bd-lab .ms-chip:last-child{background:#fff;border-color:#94a3b8}
.bd-lab .ms-chip[data-drop=true]{color:#b91c1c;background:#fee2e2;border-color:#dc2626;text-decoration:line-through}
.bd-lab .ms-chip[data-new=true]{background:#dbeafe;border-color:#2563eb;color:#1d4ed8}
.bd-lab [hidden]{display:none!important}
</style>

<script>
(function(){
  const $=id=>document.getElementById(id);
  const ns='http://www.w3.org/2000/svg';
  function visible(h,i){
    const result=[];
    let max=-Infinity;
    for(let j=i+1;j<h.length;j++){
      if(h[j]>max)result.push(j);
      max=Math.max(max,h[j]);
    }
    return result;
  }
  function chart(id,h,{current=-1,shown=[],blocked=[],obstacles=[],muted=[],labels=[],target=-1,unknown=false,selected=[]}={}){
    const svg=$(id),w=340,base=165,slot=(w-16)/h.length,bw=Math.min(43,slot-10);
    const unit=135/Math.max(5,...h.filter(v=>v!==null));
    svg.replaceChildren();
    function add(tag,attrs,label){
      const e=document.createElementNS(ns,tag);
      for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));
      if(label!==undefined)e.textContent=label;
      svg.appendChild(e);
    }
    add('line',{x1:6,x2:334,y1:base,y2:base,stroke:'#94a3b8'});
    h.forEach((v,i)=>{
      const x=8+slot*(i+.5),height=v===null?100:v*unit;
      const color=i===current?'#2563eb':selected.includes(i)||blocked.includes(i)?'#dc2626':obstacles.includes(i)?'#d97706':shown.includes(i)?'#15803d':'#94a3b8';
      add('rect',{x:x-bw/2,y:base-height,width:bw,height,rx:3,fill:v===null?'none':color,stroke:v===null?'#2563eb':color,'stroke-dasharray':v===null?'4 3':'none',opacity:muted.includes(i)?.25:selected.includes(i)?.28:.9});
      add('text',{x,y:v===null?base-49:base-height-7,'text-anchor':'middle','font-size':16,'font-weight':'bold',fill:'#334155'},v===null?'?':v);
      if(selected.includes(i))add('path',{d:'M'+(x-10)+' '+(base-22)+' l20 18 m-20 0 l20 -18',stroke:'#dc2626','stroke-width':2,fill:'none'});
      add('text',{x,y:base+18,'text-anchor':'middle','font-size':10,fill:color},labels[i]||'');
    });
    if(target>=0&&h[target]!==null){
      const x1=8+slot*(current+.5)+bw/2,x2=8+slot*(target+.5)-bw/2,y=base-h[target]*unit;
      add('line',{x1,x2,y1:y,y2:y,stroke:blocked.includes(target)?'#dc2626':'#15803d','stroke-dasharray':'4 3','stroke-width':1.8});
    }
  }
  function button(text,fn){
    const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',fn);return b;
  }
  function chips(id,values,{drop=[],fresh=null}={}){
    $(id).replaceChildren(...values.map(v=>{
      const e=document.createElement('span');e.className='ms-chip';e.textContent=v;
      if(drop.includes(v))e.dataset.drop='true';
      if(v===fresh)e.dataset.new='true';
      return e;
    }));
  }
  function msg(id,text,status=''){
    $(id).textContent=text;$(id).dataset.status=status;
  }
  const t=[5,1,3,2,4];
  let target=1;
  const tb=t.slice(1).map((_,k)=>button((k+2)+'番目',()=>{target=k+1;renderTarget();}));
  $('bd-target-buttons').replaceChildren(...tb);
  function renderTarget(){
    const between=t.slice(1,target),bad=between.flatMap((v,k)=>v>t[target]?[k+1]:[]),ok=bad.length===0;
    chart('bd-target-svg',t,{current:0,shown:ok?[target]:[],blocked:ok?[]:[target],obstacles:bad,muted:t.flatMap((_,i)=>i>target?[i]:[]),target,labels:t.map((_,i)=>i===0?'現在地':i===target?'見る対象':bad.includes(i)?'遮る':'')});
    tb.forEach((b,k)=>{b.dataset.active=String(target===k+1);b.setAttribute('aria-pressed',String(target===k+1));});
    msg('bd-target-result','間の高さ：'+(between.join(', ')||'なし')+' ／ 対象の高さ：'+t[target]+' ／ '+(ok?'見える':'見えない'));
  }
  const h=[4,1,3,2];let pos=h.length-1;
  function renderMove(){
    const shown=visible(h,pos);
    chart('bd-move-svg',h,{current:pos,shown,blocked:h.flatMap((_,i)=>i>pos&&!shown.includes(i)?[i]:[]),muted:h.flatMap((_,i)=>i<pos?[i]:[]),labels:h.map((_,i)=>i===pos?'現在地':shown.includes(i)?'見える':i>pos?'見えない':'')});
    msg('bd-move-result','見える高さ：'+(shown.map(i=>h[i]).join(', ')||'なし')+' ／ 答え：'+shown.length);
    $('bd-left').disabled=pos===0;$('bd-right').disabled=pos===h.length-1;
  }
  $('bd-left').addEventListener('click',()=>{if(pos>0)pos--;renderMove();});
  $('bd-right').addEventListener('click',()=>{if(pos<h.length-1)pos++;renderMove();});
  $('bd-move-reset').addEventListener('click',()=>{pos=h.length-1;renderMove();});
  const q=[2,4,6,8],sel=new Set();let solved=false,added=false;
  const qb=q.map(v=>button(v,()=>{
    if(sel.has(v))sel.delete(v);else sel.add(v);
    solved=false;added=false;renderQuiz();
    msg('bd-quiz-result','選択：'+(q.filter(x=>sel.has(x)).join(', ')||'なし'));
  }));
  $('bd-quiz-buttons').replaceChildren(...qb);
  const addButtons=[2,4,5,6,8].map(v=>button(v,()=>{
    added=v===5;renderQuiz();
    msg('bd-add-result',added?'正解！ 5はすぐ右隣なので必ず見える。管理対象は 5, 6, 8。':'新しく右隣になったビルを考えよう。',added?'correct':'wrong');
  }));
  $('bd-add-buttons').replaceChildren(...addButtons);
  function renderQuiz(){
    const values=[null,5,...q];
    chart('bd-quiz-svg',values,{current:0,shown:solved?[4,5,...(added?[1]:[])]:[2,3,4,5],selected:q.flatMap((v,k)=>sel.has(v)?[k+2]:[]),labels:['移動先',added?'追加':'元の現在地',...q.map(v=>sel.has(v)?'除外':'')]});
    qb.forEach((b,k)=>b.setAttribute('aria-pressed',String(sel.has(q[k]))));
    $('bd-add-stage').hidden=!solved;
    if(!solved)msg('bd-add-result','');
  }
  $('bd-quiz-check').addEventListener('click',()=>{
    solved=sel.size===2&&sel.has(2)&&sel.has(4);added=false;renderQuiz();
    msg('bd-quiz-result',solved?'正解！ 2と4は5に遮られる。':sel.has(6)||sel.has(8)?'5より高いビルは遮られない。':'5より低いビルは今後見えるだろうか？',solved?'correct':'wrong');
    if(solved)msg('bd-add-result','数字を押して回答する。');
  });
  $('bd-quiz-reset').addEventListener('click',()=>{sel.clear();solved=false;added=false;renderQuiz();msg('bd-quiz-result','数字を押すと選択できる。');});
  let step=0;
  const stepStates=[
    {title:'① 答えを取得',values:[8,6,4,2],message:'ans[i] = len(st) = 4。まず現在地から見えるビルを数える。'},
    {title:'② 末尾から不要な要素を削除',values:[8,6,4,2],drop:[4,2],message:'次の現在地のために、5より低い2と4を削除する。'},
    {title:'③ 現在のビルを追加',values:[8,6,5],fresh:5,message:'5を末尾に追加。スタックには次の現在地から見えるビルだけが入っている。'}
  ];
  function renderStep(){
    const s=stepStates[step];$('bd-step-title').textContent=s.title;
    chips('bd-step-stack',s.values,{drop:s.drop||[],fresh:s.fresh});
    msg('bd-step-result',s.message);
    $('bd-prev').disabled=step===0;$('bd-next').disabled=step===2;
  }
  $('bd-prev').addEventListener('click',()=>{if(step>0)step--;renderStep();});
  $('bd-next').addEventListener('click',()=>{if(step<2)step++;renderStep();});
  $('bd-step-reset').addEventListener('click',()=>{step=0;renderStep();});

  // Full step-by-step walkthrough, with independent snapshots for rewind.
  const fullH=[2,1,6,3,5];
  const fullFrames=(function(h){
  const st=[],ans=Array(h.length).fill(null),frames=[];
  function save(i,phase,msg,popped=null){
    frames.push({i,phase,msg,popped,st:st.slice(),ans:ans.slice()});
  }
  save(h.length-1,"start","右端から開始する。右側にビルがないので、スタックは空。");
  for(let i=h.length-1;i>=0;i--){
    const x=h[i];
    ans[i]=st.length;
    save(i,"answer","ans["+(i+1)+"] = len(st) = "+ans[i]+"（現在地から見えるビルの個数）。");
    while(st.length && h[st[st.length-1]]<x){
      const j=st.pop();
      save(i,"pop",h[j]+" < "+x+"。次の現在地からは高さ "+x+" に遮られるため、高さ "+h[j]+" を pop する。",j);
    }
    st.push(i);
    save(i,"append","高さ "+x+" を append。"+(i>0?"次の現在地から見えるビルは "+st.slice().reverse().map(j=>h[j]).join(", ")+"。":"左端まで処理したので、すべての答えが確定。"));
  }
  return frames;
})(fullH);
  let fullStep=0,fullTimer=null;
  function renderFull(){
    const s=fullFrames[fullStep], svg=$('bd-full-svg'), base=143;
    svg.replaceChildren();
    function el(tag,attrs,label){
      const e=document.createElementNS(ns,tag);
      for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));
      if(label!==undefined)e.textContent=label;
      svg.appendChild(e);
    }
    const cx=i=>44+i*63;
    el('line',{x1:12,x2:330,y1:base,y2:base,stroke:'#94a3b8'});
    fullH.forEach((v,i)=>{
      const x=cx(i),y=base-v*19;
      const current=i===s.i, next=i===s.i-1 && ['pop','append'].includes(s.phase);
      const seen=i>=s.i, kept=s.st.includes(i), removed=seen&&!current&&!kept;
      const color=current?'#2563eb':kept?'#15803d':removed?'#94a3b8':'#64748b';
      if(seen){
        el('rect',{x:x-19,y,width:38,height:v*19,rx:3,fill:color,opacity:removed?.23:.9});
        el('text',{x,y:y-7,'text-anchor':'middle','font-size':16,'font-weight':'bold',fill:color},v);
        if(removed){
          el('path',{d:'M'+(x-14)+' '+(y+3)+' L'+(x+14)+' '+(base-4)+' M'+(x+14)+' '+(y+3)+' L'+(x-14)+' '+(base-4),stroke:'#dc2626','stroke-width':s.popped===i?3:1.6,opacity:s.popped===i?1:.65,fill:'none'});
        }
      }else if(next){
        el('rect',{x:x-19,y,width:38,height:v*19,rx:3,fill:'none',stroke:'#64748b','stroke-dasharray':'4 3','stroke-width':1.5});
        el('text',{x,y:y-7,'text-anchor':'middle','font-size':14,fill:'#64748b'},v);
      }
      el('text',{x,y:base+15,'font-size':10,'text-anchor':'middle',fill:'#475569'},'i = '+(i+1));
      if(current||next)el('text',{x,y:base+29,'font-size':10,'text-anchor':'middle',fill:current?'#2563eb':'#64748b'},current?'処理中':'次の現在地');
      el('rect',{x:x-22,y:191,width:44,height:32,rx:4,fill:s.ans[i]===null?'#f1f5f9':'#fff',stroke:i===s.i&&s.phase==='answer'?'#2563eb':'#cbd5e1','stroke-width':i===s.i&&s.phase==='answer'?2:1});
      el('text',{x,y:212,'text-anchor':'middle','font-size':16,'font-weight':'bold',fill:s.ans[i]===null?'#94a3b8':'#334155'},s.ans[i]===null?'–':s.ans[i]);
    });
    el('text',{x:12,y:184,'font-size':11,fill:'#475569'},'ans の途中経過');
    const phaseTitle={start:'開始',answer:'① 答えを取得',pop:'② 不要なビルを削除',append:'③ 現在のビルを追加'};
    $('bd-full-title').textContent=phaseTitle[s.phase]+' ／ i = '+(s.i+1)+'、高さ '+fullH[s.i];
    if(s.st.length)chips('bd-full-stack',s.st.map(j=>fullH[j]),{fresh:s.phase==='append'?fullH[s.i]:null});
    else $('bd-full-stack').textContent='空（[]）';
    msg('bd-full-result',s.msg);
    $('bd-full-progress').textContent='ステップ '+fullStep+' / '+(fullFrames.length-1)+' ／ ans = '+s.ans.map(v=>v===null?'–':v).join(' ');
    $('bd-full-prev').disabled=fullStep===0;
    $('bd-full-next').disabled=fullStep===fullFrames.length-1;
  }
  function stopFull(){if(fullTimer!==null){clearInterval(fullTimer);fullTimer=null;}$('bd-full-play').textContent='自動再生';}
  $('bd-full-prev').addEventListener('click',()=>{stopFull();if(fullStep>0)fullStep--;renderFull();});
  $('bd-full-next').addEventListener('click',()=>{stopFull();if(fullStep<fullFrames.length-1)fullStep++;renderFull();});
  $('bd-full-reset').addEventListener('click',()=>{stopFull();fullStep=0;renderFull();});
  $('bd-full-play').addEventListener('click',()=>{
    if(fullTimer!==null){stopFull();return;}
    if(fullStep===fullFrames.length-1)fullStep=0;
    $('bd-full-play').textContent='一時停止';renderFull();
    fullTimer=setInterval(()=>{if(fullStep<fullFrames.length-1){fullStep++;renderFull();}if(fullStep===fullFrames.length-1)stopFull();},1050);
  });
  renderFull();

  renderTarget();renderMove();renderQuiz();renderStep();
})();
</script>
