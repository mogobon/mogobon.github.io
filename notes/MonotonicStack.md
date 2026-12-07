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

## 2. 3と5を読んだ後、3を管理する必要はあるか？

左から順に3, 5を読み込んだ。次に来る要素を $x$ とする。

<div id="ms-lab1" class="ms-lab">
<svg id="ms-chart1" viewBox="0 0 300 180" role="img" aria-label="3, 5, x の棒グラフ"></svg>
<div class="ms-control"><label for="ms-x">次の要素 x = <output id="ms-xval">2</output></label><input type="range" id="ms-x" min="0" max="8" value="2" step="1"></div>
<div class="ms-result" id="ms-result1" aria-live="polite"></div>
<small>スライダーを動かして、5ではなく3が答えになる場合を探してみよう。</small>
</div>

3が $x$ より大きいならば、5も必ず $x$ より大きい。

<div class="math-block">
$$
x\lt 3\lt 5
$$
</div>

しかも5は3より右側にいる。したがって、5が確定した時点で、その右側のどの要素についても3が答えになることはない。

**3は以降の探索候補として管理する必要がない。**

## 3. 管理する必要がない要素を選ぶ

今度は8, 6, 4, 2を順に読み込んだ後、5が出現したとする。

<div id="ms-lab2" class="ms-lab">
<svg id="ms-chart2" viewBox="0 0 330 195" role="img" aria-label="8, 6, 4, 2, 5 の棒グラフ"></svg>
<p><strong>5が確定した後、5より右側の要素について考える。今後、管理する必要がない要素をすべて選択せよ。</strong></p>
<div class="ms-choices" role="group" aria-label="管理する必要がない要素">
<button type="button" data-value="8" aria-pressed="false">8</button><button type="button" data-value="6" aria-pressed="false">6</button><button type="button" data-value="4" aria-pressed="false">4</button><button type="button" data-value="2" aria-pressed="false">2</button>
</div>
<small>不要な要素を削除し、5を末尾に追加したときの管理候補</small>
<div id="ms-preview" class="ms-choices" aria-live="polite"></div>
<div class="ms-actions"><button type="button" id="ms-check">回答する</button><button type="button" id="ms-reset">リセット</button></div>
<div id="ms-feedback" class="ms-result" aria-live="polite">数字を押すと管理から除外する要素を選択できる。</div>
</div>

## 4. 1が来たら4や2も候補になるのでは？

5の次に1が来た場合、確かに4も2も1より大きい。

<div id="ms-lab3" class="ms-lab">
<svg id="ms-chart3" viewBox="0 0 330 195" role="img" aria-label="8, 6, 4, 2, 5, 1 の棒グラフ"></svg>
<div class="ms-control"><label for="ms-y">次の要素 x = <output id="ms-yval">1</output></label><input type="range" id="ms-y" min="0" max="9" value="1" step="1"></div>
<div id="ms-result3" class="ms-result" aria-live="polite"></div>
</div>

しかし今回求めたいのは、条件を満たす要素のうち最も右側の要素である。

| 要素 | 1より大きいか | 答えになるか |
|---|:---:|:---:|
| 8 | ○ | × |
| 6 | ○ | × |
| 4 | ○ | × |
| 2 | ○ | × |
| 5 | ○ | ○ |

**候補になることと、答えになることは異なる。**

4や2が候補になる場合には必ず5も候補になり、しかも5の方が右側にいる。よって4と2は以降の探索候補として管理する必要がない。

一方、6は $x=5$ のとき、8は $x=6$ のときに答えになる。したがって残す必要がある。

ここで考えているのは、5自身の答えではなく、**5が確定した後の探索**である。5自身の答えは6である。

## 5. 管理する必要がない要素の条件

添字 $j,k$ が次の条件を満たすとする。

<div class="math-block">
$$
j\lt k,\qquad A_j\leq A_k
$$
</div>

任意の $i>k$ について、もし $A_j>A_i$ ならば、

<div class="math-block">
$$
A_k\geq A_j>A_i
$$
</div>

となる。$k$ も条件を満たし、かつ $j\lt k$ なので、$j$ が答えになることはない。従って、

<div class="math-block">
$$
j\lt k,\ A_j\leq A_k
\implies
\forall i>k,\ f(i)\neq j
$$
</div>

といえる。等しい値の場合も、右側の要素が古い要素を代替できる。

**不要な要素を削除できるのは、条件を満たさないからではなく、条件を満たしても絶対に答えにならないからである。**

今回の例では、管理候補は (8, 6, 4, 2) から (8, 6, 5) へ変化した。次は、この削除・追加を繰り返すとなぜ単調減少性が保たれるのかを考えたい。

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
  $('ms-x').addEventListener('input',update1);
  $('ms-y').addEventListener('input',update3);
  update1();render2();update3();
})();
</script>
