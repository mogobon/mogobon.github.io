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

参考問題：[ABC372 D - Buildings](https://atcoder.jp/contests/abc372/tasks/abc372_d)（解法はここでは扱わない）。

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
