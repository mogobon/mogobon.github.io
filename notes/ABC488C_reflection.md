tags: [ABC, 振り返り, 考察]
---
# ABC488C 振り返り

[問題：ABC488 C - Swap to Gather 2](https://atcoder.jp/contests/abc488/tasks/abc488_c)

## 1. コンテスト中の考察

任意の2文字を交換し、すべての1を連続させる最小操作回数を求める問題。

<style>
.abc488-tibble-wrap{overflow-x:auto;margin:1.2em 0}
.abc488-tibble{border-collapse:collapse;width:100%;min-width:320px;font-size:.94em;line-height:1.65;border-top:2px solid #64748b;border-bottom:2px solid #64748b}
.abc488-tibble th,.abc488-tibble td{border:0;border-bottom:1px solid rgba(148,163,184,.35);text-align:left;padding:9px 12px;vertical-align:top}
.abc488-tibble thead th{font-weight:700;background:rgba(148,163,184,.09);border-bottom:1px solid #94a3b8}
.abc488-tibble tbody th{font-weight:600;white-space:nowrap}
.abc488-tibble tbody tr:nth-child(even){background:rgba(148,163,184,.07)}
.abc488-tibble tbody tr:last-child>*{border-bottom:0}
@media(max-width:480px){.abc488-tibble th,.abc488-tibble td{padding:8px 7px}}
</style>

<div class="abc488-tibble-wrap">
<table class="abc488-tibble">
<thead><tr><th scope="col">段階</th><th scope="col">考察・結果</th></tr></thead>
<tbody><tr><th scope="row">1</th><td>連続する1の個数と前後の0の個数が支配的と考えたが失敗。</td></tr>
<tr><th scope="row">2</th><td>両端の1と0をマッチング。SortedSetでpop時にKeyError、RE1・WA9。</td></tr>
<tr><th scope="row">3</th><td>移動距離は無関係で、0と1の個数に依存すると気づいた。</td></tr>
<tr><th scope="row">4</th><td>既存の1の塊を固定し、そこに集約する方針へ。</td></tr>
<tr><th scope="row">5</th><td>累積和で左右の塊を評価したがWA9。デバッグ中に、さらに離れた移動不要な1の考慮漏れに気づいた。</td></tr></tbody>
</table>
</div>

局所的な操作から大域的な最終形へ視点を移せたことはよかった。しかし、既存の塊に拘束され、再び局所的な考察へ戻ってしまった。

連続する1が多いことと、そこに集約すれば交換回数が少ないことは別の命題である。

<svg viewBox="0 0 350 139" style="display:block;width:100%;max-width:600px;height:auto;margin:12px auto" role="img" aria-label="最大の塊を含む区間より左側の区間の方が交換が少ない"><text x="10" y="12" font-size="11" fill="#b45309">最大の塊を含む場合：3回</text><rect x="10" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="38" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="40" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="53.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="70" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="83.5" y="38" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="100" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="113.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="130" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="143.5" y="38" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="160" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="173.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="190" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="203.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="220" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="233.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="250" y="20" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="263.5" y="38" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="280" y="20" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="293.5" y="38" text-anchor="middle" fill="#065f46" font-size="14">1</text><path d="M160 50v6h147v-6" fill="none" stroke="#d97706" stroke-width="1.5"/><text x="10" y="78" font-size="11" fill="#047857">左側に集約する場合：2回</text><rect x="10" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="23.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="40" y="86" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="53.5" y="104" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="70" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="83.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="100" y="86" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="113.5" y="104" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="130" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="143.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="160" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="173.5" y="104" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="190" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="203.5" y="104" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="220" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="233.5" y="104" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="250" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="263.5" y="104" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="280" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="293.5" y="104" text-anchor="middle" fill="#334155" font-size="14">1</text><path d="M10 116v6h147v-6" fill="none" stroke="#059669" stroke-width="1.5"/></svg>

最後のコードでは、隣の1の塊を一部分だけ利用する場合も扱えていなかった。例えば 11011 では計算部分が2を返すが、正解は1。

<svg viewBox="0 0 350 120" style="display:block;width:100%;max-width:600px;height:auto;margin:12px auto" role="img" aria-label="11011 の左端と中央を交換"><text x="10" y="12" font-size="11" fill="currentColor">操作前：11011</text><rect x="10" y="18" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="23.5" y="36" text-anchor="middle" fill="#92400e" font-size="14">1</text><rect x="40" y="18" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="53.5" y="36" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="70" y="18" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="83.5" y="36" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="100" y="18" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="113.5" y="36" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="130" y="18" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="143.5" y="36" text-anchor="middle" fill="#065f46" font-size="14">1</text><path d="M23.5 49 C23.5 76 83.5 76 83.5 49" fill="none" stroke="#d97706" stroke-width="1.8"/><path d="M79.5 55l4-6 4 6" fill="none" stroke="#d97706" stroke-width="1.8"/><text x="103" y="65" font-size="11" fill="#b45309">交換1回</text><rect x="10" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="104" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="40" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="53.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="70" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="83.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="100" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="113.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="130" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="143.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text></svg>

### この問題のずるいところ

#### ① 1の塊を作る問題なのに、既存の塊を単位にすると考察が難しくなる

「1をひとまとまりにする」と聞けば、RLEで現在の1の塊と0の塊を取り出し、それらを結合することを考えるのは自然である。塊の個数や長さが重要に見えるからである。

しかし、例えば 11011 を 11110 にする場合、右側の塊 11 のうち片方だけを残し、もう片方を中央の0と交換する。最終形の境界は、既存の塊の途中にも置かれる。

RLE自体が誤りなのではない。問題文に登場する「塊」は操作後に作りたいものであって、操作前の塊がそのまま保存されるとは限らない。

本番では L0, L1, R0, R1 と周囲の塊を管理し始めた。さらに離れた塊や、塊の一部分まで考慮しなければならなくなった時点で、管理単位を見直す余地があった。

#### ② 交換する問題なのに、交換方法を決める必要がない

例えば 1001011 を 1111000 にすることを考える（位置は1-indexed）。

<div style="max-width:460px;margin:1em auto;border:1px solid #94a3b8;border-radius:8px;padding:12px">
<svg viewBox="0 0 320 132" role="img" aria-label="位置2と3の0を位置6と7の1と交換する。対応を入れ替えても交換回数は2回" style="display:block;width:100%;height:auto">
<text x="30" y="12" text-anchor="middle" font-size="10" fill="#64748b">1</text><rect x="13" y="18" width="34" height="28" rx="4" fill="#d1fae5" stroke="#059669"/><text x="30" y="37" text-anchor="middle" font-size="14" fill="#334155">1</text><text x="72" y="12" text-anchor="middle" font-size="10" fill="#64748b">2</text><rect x="55" y="18" width="34" height="28" rx="4" fill="#ffedd5" stroke="#d97706"/><text x="72" y="37" text-anchor="middle" font-size="14" fill="#334155">0</text><text x="114" y="12" text-anchor="middle" font-size="10" fill="#64748b">3</text><rect x="97" y="18" width="34" height="28" rx="4" fill="#ffedd5" stroke="#d97706"/><text x="114" y="37" text-anchor="middle" font-size="14" fill="#334155">0</text><text x="156" y="12" text-anchor="middle" font-size="10" fill="#64748b">4</text><rect x="139" y="18" width="34" height="28" rx="4" fill="#d1fae5" stroke="#059669"/><text x="156" y="37" text-anchor="middle" font-size="14" fill="#334155">1</text><text x="198" y="12" text-anchor="middle" font-size="10" fill="#64748b">5</text><rect x="181" y="18" width="34" height="28" rx="4" fill="#f1f5f9" stroke="#94a3b8"/><text x="198" y="37" text-anchor="middle" font-size="14" fill="#334155">0</text><text x="240" y="12" text-anchor="middle" font-size="10" fill="#64748b">6</text><rect x="223" y="18" width="34" height="28" rx="4" fill="#ffedd5" stroke="#d97706"/><text x="240" y="37" text-anchor="middle" font-size="14" fill="#334155">1</text><text x="282" y="12" text-anchor="middle" font-size="10" fill="#64748b">7</text><rect x="265" y="18" width="34" height="28" rx="4" fill="#ffedd5" stroke="#d97706"/><text x="282" y="37" text-anchor="middle" font-size="14" fill="#334155">1</text>
<rect x="10" y="15" width="166" height="34" rx="5" fill="none" stroke="#059669" stroke-width="1.8"/>
<path d="M72 50 Q156 99 240 50 M114 50 Q198 78 282 50" stroke="#d97706" fill="none" stroke-width="1.6"/>
<text x="160" y="93" text-anchor="middle" font-size="11" fill="#92400e">どちらの対応付けでも2回</text>
<rect x="13" y="101" width="34" height="27" rx="4" fill="#d1fae5" stroke="#059669"/><text x="30" y="119" text-anchor="middle" font-size="14" fill="#334155">1</text><rect x="55" y="101" width="34" height="27" rx="4" fill="#d1fae5" stroke="#059669"/><text x="72" y="119" text-anchor="middle" font-size="14" fill="#334155">1</text><rect x="97" y="101" width="34" height="27" rx="4" fill="#d1fae5" stroke="#059669"/><text x="114" y="119" text-anchor="middle" font-size="14" fill="#334155">1</text><rect x="139" y="101" width="34" height="27" rx="4" fill="#d1fae5" stroke="#059669"/><text x="156" y="119" text-anchor="middle" font-size="14" fill="#334155">1</text><rect x="181" y="101" width="34" height="27" rx="4" fill="#f1f5f9" stroke="#94a3b8"/><text x="198" y="119" text-anchor="middle" font-size="14" fill="#334155">0</text><rect x="223" y="101" width="34" height="27" rx="4" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="119" text-anchor="middle" font-size="14" fill="#334155">0</text><rect x="265" y="101" width="34" height="27" rx="4" fill="#f1f5f9" stroke="#94a3b8"/><text x="282" y="119" text-anchor="middle" font-size="14" fill="#334155">0</text>
</svg>
</div>

2と6、3と7を交換しても、2と7、3と6を交換しても、操作回数は2回である。任意の2文字を交換できるので、距離にも対応付けにも依存しない。

本番ではSortedSetで交換相手を探していたが、「交換相手を変えると操作回数も変わるか？」と考えれば、マッチング自体が不要と気づく可能性があった。移動距離が無関係だと見抜いた時点で、その性質をここまで利用したかった。

#### ③ 自明すぎる性質が、探索対象を決める

1の総数が変わらないことは本番でも分かっていた。しかし、それは当たり前の事実に見え、考察する優先度を下げた。

「1をひとまとまりにする」と「左端 l を全探索する」の間には、次の言い換えが必要だった。

<div style="max-width:460px;margin:1em auto;text-align:center;line-height:1.7">
<div style="border:1px solid #94a3b8;border-radius:8px;padding:9px">1をひとまとまりにする</div>
<div>↓ 1の総数 K は変わらない</div>
<div style="border:1px solid #94a3b8;border-radius:8px;padding:9px">長さ K の区間をすべて1にする</div>
<div>↓ 長さは既に決まっている</div>
<div style="border:1px solid #94a3b8;border-radius:8px;padding:9px">どの位置に区間を置くか決める</div>
<div>↓</div>
<div style="border:1px solid #059669;border-radius:8px;padding:9px"><strong>区間の左端 l を全探索する</strong></div>
</div>

「1を集める」と考えると1が主体になり、どの1をどこに動かすかを考えたくなる。「区間を1で埋める」と言い換えると、区間が主体になり、どこに置くかを考えられる。

**問題文で操作する対象と、解法で探索する対象は必ずしも一致しない。**

このような発想の切り替えは、正解を知ってからなら自然に説明できる。しかし、RLEという合理的な出発点から、初見でその考察を捨てるべきだと判断することは別の難しさである。解法の正当性を説明することと、その解法を初見で発見できることは区別して振り返りたい。

## 2. なぜ解けなかったか

今回は「1の総数が不変であることに気づかなかった」のではなく、**気づいていたが、自明な性質であるため、解法への貢献度が低いと判断した。**

難しい性質や、考察によって新しく発見した性質に対して、優先度を高く設定していた可能性がある。

しかし、性質の重要度は、発見する難しさではなく、**問題をどれだけ簡単にできるか**で評価すべきだった。

1の総数を $K$ とすると、最終形の半開区間 $[l,r)$ は $r-l=K$ を満たす。したがって $r=l+K$ と表せる。

<svg viewBox="0 0 350 126" style="display:block;width:100%;max-width:600px;height:auto;margin:12px auto" role="img" aria-label="区間の両端から長さ固定の左端だけへ探索変数が減る"><text x="10" y="12" font-size="11" fill="currentColor">長さを利用しない：左端 l、右端 r</text><rect x="10" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="38" text-anchor="middle" fill="#334155" font-size="14"> </text><rect x="40" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="53.5" y="38" text-anchor="middle" fill="#334155" font-size="14"> </text><rect x="70" y="20" width="27" height="27" rx="3" fill="#dbeafe" stroke="#2563eb"/><text x="83.5" y="38" text-anchor="middle" fill="#1e40af" font-size="14"> </text><rect x="100" y="20" width="27" height="27" rx="3" fill="#dbeafe" stroke="#2563eb"/><text x="113.5" y="38" text-anchor="middle" fill="#1e40af" font-size="14"> </text><rect x="130" y="20" width="27" height="27" rx="3" fill="#dbeafe" stroke="#2563eb"/><text x="143.5" y="38" text-anchor="middle" fill="#1e40af" font-size="14"> </text><rect x="160" y="20" width="27" height="27" rx="3" fill="#dbeafe" stroke="#2563eb"/><text x="173.5" y="38" text-anchor="middle" fill="#1e40af" font-size="14"> </text><rect x="190" y="20" width="27" height="27" rx="3" fill="#dbeafe" stroke="#2563eb"/><text x="203.5" y="38" text-anchor="middle" fill="#1e40af" font-size="14"> </text><rect x="220" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="233.5" y="38" text-anchor="middle" fill="#334155" font-size="14"> </text><rect x="250" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="263.5" y="38" text-anchor="middle" fill="#334155" font-size="14"> </text><rect x="280" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="293.5" y="38" text-anchor="middle" fill="#334155" font-size="14"> </text><path d="M70 50v6h147v-6" fill="none" stroke="#2563eb" stroke-width="1.5"/><text x="10" y="78" font-size="11" fill="currentColor">長さ K = 5 を利用：左端 l だけ決める</text><rect x="10" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="104" text-anchor="middle" fill="#334155" font-size="14"> </text><rect x="40" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="53.5" y="104" text-anchor="middle" fill="#334155" font-size="14"> </text><rect x="70" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="83.5" y="104" text-anchor="middle" fill="#065f46" font-size="14"> </text><rect x="100" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="113.5" y="104" text-anchor="middle" fill="#065f46" font-size="14"> </text><rect x="130" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="143.5" y="104" text-anchor="middle" fill="#065f46" font-size="14"> </text><rect x="160" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="173.5" y="104" text-anchor="middle" fill="#065f46" font-size="14"> </text><rect x="190" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="203.5" y="104" text-anchor="middle" fill="#065f46" font-size="14"> </text><rect x="220" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="233.5" y="104" text-anchor="middle" fill="#334155" font-size="14"> </text><rect x="250" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="263.5" y="104" text-anchor="middle" fill="#334155" font-size="14"> </text><rect x="280" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="293.5" y="104" text-anchor="middle" fill="#334155" font-size="14"> </text><path d="M70 116v6h147v-6" fill="none" stroke="#059669" stroke-width="1.5"/></svg>

区間を両端で表すと候補は最大 $O(N^2)$ だが、長さ固定なら $O(N)$ である。

自明な性質を一つ利用するだけで、探索の次元が減っている。

**選択の余地がない量は、考慮する価値がないのではなく、探索する必要のある変数を減らすために利用できる。**

もう一つの原因は、操作前の構造に考察が拘束されていたこと。最終形を考えるよう促されても、既存の1の塊を基準に、左右にどれだけ広げるかを考えていたと思う。

<svg viewBox="0 0 350 183" style="display:block;width:100%;max-width:600px;height:auto;margin:12px auto" role="img" aria-label="既存の塊を広げる考察と、最終形の独立した列挙"><text x="10" y="12" font-size="11" fill="currentColor">本番：既存の1の塊を基準に左右へ広げる</text><rect x="10" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="38" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="40" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="53.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="70" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="83.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="100" y="20" width="27" height="27" rx="3" fill="#dbeafe" stroke="#2563eb"/><text x="113.5" y="38" text-anchor="middle" fill="#1e40af" font-size="14">1</text><rect x="130" y="20" width="27" height="27" rx="3" fill="#dbeafe" stroke="#2563eb"/><text x="143.5" y="38" text-anchor="middle" fill="#1e40af" font-size="14">1</text><rect x="160" y="20" width="27" height="27" rx="3" fill="#dbeafe" stroke="#2563eb"/><text x="173.5" y="38" text-anchor="middle" fill="#1e40af" font-size="14">1</text><rect x="190" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="203.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="220" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="233.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="250" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="263.5" y="38" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="280" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="293.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><path d="M97 54H40m0 0 6-4m-6 4 6 4 M190 54h57m0 0-6-4m6 4-6 4" fill="none" stroke="#d97706" stroke-width="1.5"/><text x="10" y="80" font-size="11" fill="currentColor">別の考察：操作後の候補を独立に定義する</text><rect x="10" y="88" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="23.5" y="106" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="40" y="88" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="53.5" y="106" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="70" y="88" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="83.5" y="106" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="100" y="88" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="113.5" y="106" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="130" y="88" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="143.5" y="106" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="160" y="88" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="173.5" y="106" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="190" y="88" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="203.5" y="106" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="220" y="88" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="233.5" y="106" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="250" y="88" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="263.5" y="106" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="280" y="88" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="293.5" y="106" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="10" y="119" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="137" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="40" y="119" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="53.5" y="137" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="70" y="119" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="83.5" y="137" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="100" y="119" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="113.5" y="137" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="130" y="119" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="143.5" y="137" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="160" y="119" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="173.5" y="137" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="190" y="119" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="203.5" y="137" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="220" y="119" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="233.5" y="137" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="250" y="119" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="263.5" y="137" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="280" y="119" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="293.5" y="137" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="10" y="150" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="168" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="40" y="150" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="53.5" y="168" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="70" y="150" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="83.5" y="168" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="100" y="150" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="113.5" y="168" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="130" y="150" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="143.5" y="168" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="160" y="150" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="173.5" y="168" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="190" y="150" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="203.5" y="168" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="220" y="150" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="233.5" y="168" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="250" y="150" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="263.5" y="168" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="280" y="150" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="293.5" y="168" text-anchor="middle" fill="#065f46" font-size="14">1</text></svg>

<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;text-align:center;margin:1em 0;font-size:.9em">
<div style="border:1px solid #94a3b8;border-radius:8px;padding:10px"><strong>本番中</strong><p>既存の1の塊を固定</p>↓<p>周囲の0と1を調べる</p>↓<p>交換方法を考える</p>↓<p>最終形が決まる</p></div>
<div style="border:1px solid #94a3b8;border-radius:8px;padding:10px"><strong>別の考察</strong><p>不変量を確認</p>↓<p>最終形を定義</p>↓<p>操作前との差分を求める</p>↓<p>操作回数が決まる</p></div>
</div>

操作回数と最終形を同時に決めるのではなく、最終形を固定してコストを計算する。

## 3. 解法

1の総数を $K$ とし、操作後に1となる区間を $[l,l+K)$ とする。操作前の区間内の1の個数を $c(l)$ とすると、区間内の0も区間外の1も $K-c(l)$ 個である。

1回の交換で区間内の0を高々1個減らせる。一方、区間外の1と区間内の0を1対1で交換すれば、ちょうどその回数で最終形に到達できる。交換の順序や距離を考える必要はない。

<div id="abc488-window" style="border:1px solid #94a3b8;border-radius:10px;padding:12px;margin:1em 0">
<svg viewBox="0 0 350 110" style="display:block;width:100%;max-width:600px;height:auto;margin:12px auto" role="img" aria-label="長さ5の区間を動かして交換回数を確認"><text x="10" y="12" font-size="11" fill="currentColor">操作前</text><g id="abc488-before"><rect x="10" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="23.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">1</text><rect x="40" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="53.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">1</text><rect x="70" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="83.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="100" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="113.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="130" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="143.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="160" y="20" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="173.5" y="38" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="190" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="203.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="220" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="233.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="250" y="20" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="263.5" y="38" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="280" y="20" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="293.5" y="38" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="310" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="323.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text></g><text x="10" y="65" font-size="11" fill="currentColor">操作後</text><g id="abc488-after"><rect x="10" y="73" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="91" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="40" y="73" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="53.5" y="91" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="70" y="73" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="83.5" y="91" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="100" y="73" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="113.5" y="91" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="130" y="73" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="143.5" y="91" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="160" y="73" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="173.5" y="91" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="190" y="73" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="203.5" y="91" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="220" y="73" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="233.5" y="91" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="250" y="73" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="263.5" y="91" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="280" y="73" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="293.5" y="91" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="310" y="73" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="323.5" y="91" text-anchor="middle" fill="#334155" font-size="14">0</text></g></svg>
<label for="abc488-range">集約先の左端（0-indexed）：<strong id="abc488-l">5</strong></label>
<input id="abc488-range" type="range" min="0" max="6" value="5" step="1" style="width:100%;accent-color:#059669">
<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-around;font-size:.9em"><span>移動不要な1：<strong id="abc488-keep">3</strong></span><span>区間内の0：<strong id="abc488-cost">2</strong></span><span>交換回数：<strong id="abc488-swaps">2</strong></span></div>
</div>
<script>
(function(){
  const s="11000100110", k=5, get=id=>document.getElementById("abc488-"+id);
  const colors={plain:["#f1f5f9","#94a3b8","#334155"],keep:["#d1fae5","#059669","#065f46"],move:["#ffedd5","#d97706","#92400e"]};
  function draw(id, str, y, classify){
    const g=get(id), ns="http://www.w3.org/2000/svg";
    g.replaceChildren();
    Array.from(str).forEach((v,i)=>{
      const [fill,stroke,ink]=colors[classify(i,v)];
      const rect=document.createElementNS(ns,"rect"), t=document.createElementNS(ns,"text");
      Object.entries({x:10+i*30,y,width:27,height:27,rx:3,fill,stroke}).forEach(([a,b])=>rect.setAttribute(a,b));
      Object.entries({x:23.5+i*30,y:y+18,"text-anchor":"middle",fill:ink,"font-size":14}).forEach(([a,b])=>t.setAttribute(a,b));
      t.textContent=v; g.append(rect,t);
    });
  }
  function update(){
    const l=Number(get("range").value), inside=i=>l<=i&&i<l+k;
    const keep=Array.from(s).filter((v,i)=>inside(i)&&v==="1").length;
    draw("before",s,20,(i,v)=>inside(i)?(v==="1"?"keep":"move"):v==="1"?"move":"plain");
    draw("after",Array.from(s,(_,i)=>inside(i)?"1":"0").join(""),73,i=>inside(i)?"keep":"plain");
    get("l").textContent=l;get("keep").textContent=keep;get("cost").textContent=k-keep;get("swaps").textContent=k-keep;
  }
  get("range").addEventListener("input",update);update();
})();
</script>

よって、

<div style="overflow-x:auto;text-align:center;margin:1em 0">
$$\begin{aligned}
c(l)&=\mathrm{acc}[l+K]-\mathrm{acc}[l],\\
\mathrm{cost}(l)&=K-c(l),\\
\mathrm{ans}&=\min_{0\le l\le N-K}\mathrm{cost}(l).
\end{aligned}$$
</div>

累積和を用いれば、各区間を $O(1)$ で評価できる。時間計算量・空間計算量はともに $O(N)$。

```python
N = int(input())
S = input()
K = S.count("1")
acc = [0] * (N + 1)
for i in range(N):
    acc[i + 1] = acc[i] + (S[i] == "1")

print(min(K - (acc[l + K] - acc[l])
          for l in range(N - K + 1)))
```

## 4. 弱点と再発防止

### 過去の問題と今回の共通点

<div class="abc488-tibble-wrap">
<table class="abc488-tibble">
<thead><tr><th scope="col">問題</th><th scope="col">何を考えていたか</th><th scope="col">何を固定・削減したか</th></tr></thead>
<tbody><tr><th scope="row"><a href="https://atcoder.jp/contests/abc484/tasks/abc484_d">ABC484 D</a></th><td>カード移動後の数列を直接分類し、重複しない数え方を考えた。</td><td>操作を取り出す位置 i と挿入先 j で表す。同じ数列を作る操作の重複を除いて数える。</td></tr>
<tr><th scope="row"><a href="https://atcoder.jp/contests/abc486/tasks/abc486_e">ABC486 E</a></th><td>重みが増加する歩道を1本ずつDFSで列挙しようとした。</td><td>現在の頂点と直前の辺の重みが同じ歩道は、今後の選択肢が同じ。総和が最大の歩道だけ残す。</td></tr>
<tr><th scope="row"><a href="https://atcoder.jp/contests/awc0208/tasks/awc0208_d">保冷庫の順序問題</a></th><td>保冷庫単体の PT が小さいものから搬出しようとした。</td><td>隣接する2台の順序だけを変え、消費電力量の差を取る。自分自身の搬出中の消費や、それ以外の保冷庫の消費は差から消える。</td></tr>
<tr><th scope="row"><a href="https://atcoder.jp/contests/abc488/tasks/abc488_c">ABC488 C</a></th><td>既存の1の塊を固定し、左右の0と1をどう交換するか考えた。</td><td>1の総数 K が不変なので、操作後の区間の左端 l だけを決める。交換順序や位置の対応付けは不要。</td></tr></tbody>
</table>
</div>

表だけでは具体的な考察を思い出せないので、各問題の転換点を残す。

**ABC484 D：最終形ではなく生成操作を数える。** 例えば A = (1, 2, 2) では、2番目の2を先頭に移しても、3番目の2を先頭に移しても (2, 1, 2) になる。操作 (i, j) を候補として定義し、同じ結果を生む操作の重複をどう除くかに問題を分解する。

**ABC486 E：過去の経路を捨てる。** 頂点 u に到達した歩道Aの辺の重みが (1, 5)、歩道Bが (2, 4, 5) なら、総和は6と11。どちらも最後の重みが5なので、次に使える辺は同じである。Bだけ残せばよく、Aから先を探索する必要はない。[振り返り記事](ABC486E_reflection.html)

**保冷庫：順序を変えても変わらない項を捨てる。** 2台 x, y の順序を入れ替えた場合、消費電力量の差は P_y T_x − P_x T_y だけになる。PTの総和も、それ以前の経過時間も変わらない。例えば T_x = T_y = 1、P_x = 1、P_y = 2 なら、x→y は5、y→x は4。PTの昇順は誤りである。[振り返り記事](AWC0208D.html)

**ABC488 C：交換の過程を捨てる。** S = 11011 では、1の総数は4なので、最終形は11110か01111の2通りだけ。どちらも対象区間内に0が1個あるため、答えは1。既存の塊の長さや、左右のどちらから1を持ってくるかを考える必要はない。

ABC484 Dとは逆に、今回は最終形のパラメータ化が有効だった。違いは、ABC484 Dでは異なる操作が同じ完成数列を生むため重複を除く必要があり、ABC488 Cでは完成形を指定すると最小交換回数が一意に決まることである。

**操作と最終形のどちらをパラメータ化すれば問題の自由度を減らせるか**は、固定した後に何を数えればよいか、何が不要になるかまで具体的に考えて判断したい。

### 本番で何をすればよかったか

今回、累積和やSortedSetを知っていても解けなかったのは、何を全探索し、何を計算するかを定義する前に、交換方法の実装へ進んだからである。

次に同じような問題に出会ったら、コードを書く前に次の順で紙に書く。

<div class="abc488-tibble-wrap">
<table class="abc488-tibble">
<thead><tr><th scope="col">確認すること</th><th scope="col">今回なら何を書くか</th></tr></thead>
<tbody><tr><th scope="row">変わらない量</th><td>交換しても1の総数 K は変わらない。例えば K = 4 なら完成形の1の塊の長さも必ず4。</td></tr>
<tr><th scope="row">自分で決められる量</th><td>完成形を 0…0 1…1 0…0 と書く。区間の右端 r は l + K と決まるので、左端 l だけ全探索する。</td></tr>
<tr><th scope="row">固定した後の評価</th><td>例えば S = 11011、区間 [0,4) を選ぶと 1101。区間内の0は1個、外の1も1個。どの1をどこへ動かすかを列挙せず、コスト1と分かる。</td></tr>
<tr><th scope="row">正当性</th><td>1回の交換で区間内の0を高々1個減らせる。外の1と内の0は同数なので、すべて交換すればその下限を達成できる。</td></tr>
<tr><th scope="row">高速化</th><td>ここで初めて累積和を使う。長さ K の区間の1の数を acc[l+K] − acc[l] で取得する。</td></tr></tbody>
</table>
</div>

WAが出た場合も、すぐに L1、R1 のような管理変数を追加するのではなく、まず仮説を小さな入力で検証する。今回なら 11011 を手で解いて答え1を求め、計算部分の答え2と比較する。塊単位の評価が、塊の一部分だけ残す場合を表せていないと分かる。

**自明な性質を書き出す目的は、知っていることを確認するためではなく、探索する変数を減らすためである。** 今回なら K を書き出した直後に r = l + K と式にするところまで行う。

### 時間配分

Cに100分近く費やし、終了時はWA2件が残ったとの振り返り。D・Eも分からず、Dに数十分使う勇気がなく数分でCに戻った。

考察が前進しているなら継続してよいが、条件分岐が増え続け、新しい考察が15分ほど出ない場合は、一旦別の問題に移ることも検討する。既に費やした時間ではなく、残り時間で得られる成果を基準に判断する。

※提出件数・エラーの経緯は本番後の自己申告に基づく。
