tags: [ABC, 考察, 深掘り]
---
# ABC487D — Two stamps 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc487/tasks/abc487_d)

## 問題概要

点集合Sを最大2回平行移動して塗り、塗られた点の集合をTに一致させる。可能なら移動量を出力する。N,M ≤ 200000。

## 1. 2枚のスタンプをどう配置するか

2回塗るのでTを2つに分割し、それぞれSと同じ形か調べたくなる。しかし重ねて塗ってもよい。

例えば1次元に簡単化して、S={0,1}, T={0,1,2}。Sを0だけ移動した集合{0,1}と、1だけ移動した集合{1,2}の和集合がTになる。点1は両方に属する。

Tを分割する方法を考えると候補が多い。では、スタンプを置く位置を決める根拠は何か。

## 2. まず一次元の両端を見てみる

S={0,1,3}, T={0,1,3,4,6} とする。Tの最小値0は少なくともどちらかのスタンプで塗る必要がある。

<div class="discovery-tw"><table class="discovery-t"><thead><tr><th>Tの0に重ねるSの点</th><th>移動量</th><th>塗られる点</th><th>可否</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0,1,3</td><td>候補</td></tr><tr><td>1</td><td>-1</td><td>−1,0,2</td><td>Tの外</td></tr><tr><td>3</td><td>-3</td><td>−3,−2,0</td><td>Tの外</td></tr></tbody></table></div>

Tの最小点はSの最小点としか合わせられない。最大点6についてもSの最大点3としか合わせられないため、もう一つの移動量は3。

<div style="max-width:420px;margin:1em auto"><svg viewBox="0 0 340 105" style="display:block;width:100%;height:auto" role="img" aria-label="2つのスタンプの配置を左右端から決める"><rect x="18" y="35" width="36" height="32" rx="3" stroke="#94a3b8" fill="#e2e8f0"/><text x="36" y="55" text-anchor="middle" font-size="12" fill="#334155">0</text><rect x="61" y="35" width="36" height="32" rx="3" stroke="#94a3b8" fill="#e2e8f0"/><text x="79" y="55" text-anchor="middle" font-size="12" fill="#334155">1</text><rect x="104" y="35" width="36" height="32" rx="3" stroke="#94a3b8" fill="none"/><text x="122" y="55" text-anchor="middle" font-size="12" fill="#334155">2</text><rect x="147" y="35" width="36" height="32" rx="3" stroke="#94a3b8" fill="#e2e8f0"/><text x="165" y="55" text-anchor="middle" font-size="12" fill="#334155">3</text><rect x="190" y="35" width="36" height="32" rx="3" stroke="#94a3b8" fill="#e2e8f0"/><text x="208" y="55" text-anchor="middle" font-size="12" fill="#334155">4</text><rect x="233" y="35" width="36" height="32" rx="3" stroke="#94a3b8" fill="none"/><text x="251" y="55" text-anchor="middle" font-size="12" fill="#334155">5</text><rect x="276" y="35" width="36" height="32" rx="3" stroke="#94a3b8" fill="#e2e8f0"/><text x="294" y="55" text-anchor="middle" font-size="12" fill="#334155">6</text><rect x="18" y="35" width="36" height="32" rx="3" fill="none" stroke="#2563eb" stroke-width="2"/><rect x="61" y="35" width="36" height="32" rx="3" fill="none" stroke="#2563eb" stroke-width="2"/><rect x="147" y="35" width="36" height="32" rx="3" fill="none" stroke="#2563eb" stroke-width="2"/><rect x="150" y="38" width="30" height="26" rx="3" fill="none" stroke="#059669" stroke-width="2"/><rect x="193" y="38" width="30" height="26" rx="3" fill="none" stroke="#059669" stroke-width="2"/><rect x="279" y="38" width="30" height="26" rx="3" fill="none" stroke="#059669" stroke-width="2"/><text x="18" y="19" font-size="12" fill="#2563eb">最小点を合わせる</text><text x="312" y="91" text-anchor="end" font-size="12" fill="#059669">最大点を合わせる</text></svg></div>

この例では、配置候補を探索する前に、両端から2つの配置が決まった。

### 候補の全探索は何が大きいか

Sの基準点を1つ固定し、その点をTのどこかに合わせれば、移動量の候補は高々M個にできる。しかし2つの配置の組はO(M²)、さらに配置ごとにN点が目標に含まれるかを確認する必要がある。候補を有限にするだけでは十分ではない。

一方、Tの最小点は必ず塗る必要があるという制約から、1つ目の配置は1通りに決まる。最大点にも同じ議論が使える。必要な配置の数が2以下であることが、極値2個だけを使う根拠である。3回まで許される問題なら、両端だけから中間の配置は決まらない。

## 3. 二次元で何を最小・最大とするか？

行だけを見ると同じ行に複数の点があり、どの点を合わせるべきか決まらない。そこで行が等しい場合は列を比較する辞書式順序を使う。

平行移動では、どの2点に同じ移動量を足しても辞書式大小は変わらない。一次元と同じように、Tの最小点を覆うスタンプはSの最小点をそこへ合わせるしかない。最大点も同様である。

片方のスタンプが両端を担当する場合も考える。その移動量aに対し、別の移動量bが辞書式でaより小さければ最小点がTからはみ出し、大きければ最大点がはみ出す。したがってb=aしか許されない。

よって2つの移動量は常に min(T)−min(S), max(T)−max(S) でよい。

**ずるいポイント：二次元に広がる無限の配置候補が、順序を一つ定義するだけで2候補に限定される。**

### 配置が決まった後に何を管理するか

**候補の2回の平行移動で黒くなる点の集合の管理。**

まずSの全点に移動量aを足し、次にbを足した点を集める。このとき同じ点を2回塗っても面積は増えないため、必要なのは点の出現回数ではなく存在判定である。順番も関係ない。ここから集合を選ぶ。

UがTに含まれるだけでは足りない。例えばS={0,1}, T={0,1,2,3,4} なら極値から求めた配置0,3でU={0,1,3,4}となり、はみ出していないが2が塗れていない。逆にTがUに含まれるだけでは余分な点を許してしまう。必要なのはU=Tである。

操作回数は最小化しなくてよいので、1回で作れる場合も同じ位置に2回押してよい。

## 4. 実装

2つの平行移動で作る集合の和がTと一致するか確認する。同じ移動量を2回使うことも許される。期待時間・空間O(N+M)。

~~~python
N,M = map(int,input().split())
S = {tuple(map(int,input().split())) for _ in range(N)}
T = {tuple(map(int,input().split())) for _ in range(M)}
def diff(a,b):
    return a[0]-b[0],a[1]-b[1]
a = diff(min(T),min(S))
b = diff(max(T),max(S))
U = {(x+dx,y+dy) for dx,dy in (a,b) for x,y in S}
if U == T:
    print(2)
    print(*a)
    print(*b)
else:
    print(-1)
~~~

## 次の問題への応用

配置の自由度が大きい場合、操作によって順序が保存される量を探し、必ず覆わなければならない極値から選択肢を制約する。関連：[ABC488 C](ABC488C_analysis.html)。

検証：今回の追記では公式問題文・条件と例を確認。旧稿の実行検証は再実行していない。ジャッジ提出は未実施。

<style>
.discovery-tw{overflow-x:auto;margin:1em 0}
.discovery-t{border-collapse:collapse;width:100%;min-width:300px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.discovery-t th,.discovery-t td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 10px;text-align:left;vertical-align:top}
.discovery-t thead th{font-weight:700;background:rgba(148,163,184,.1);border-bottom:1px solid #94a3b8}
.discovery-t tbody tr:nth-child(even){background:rgba(148,163,184,.08)}
.discovery-t tbody tr:last-child td{border-bottom:0}
</style>
