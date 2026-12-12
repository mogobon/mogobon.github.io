tags: [ABC, 振り返り, 考察]
---
# ABC488C 振り返り

[問題：ABC488 C - Swap to Gather 2](https://atcoder.jp/contests/abc488/tasks/abc488_c)

## 1. コンテスト中の考察

任意の2文字を交換し、すべての1を連続させる最小操作回数を求める問題。

| 段階 | 考察・結果 |
| --- | --- |
| 1 | 連続する1の個数と前後の0の個数が支配的と考えたが失敗。 |
| 2 | 両端の1と0をマッチング。SortedSetでpop時にKeyError、RE1・WA9。 |
| 3 | 移動距離は無関係で、0と1の個数に依存すると気づいた。 |
| 4 | 既存の1の塊を固定し、そこに集約する方針へ。 |
| 5 | 累積和で左右の塊を評価したがWA9。デバッグ中に、さらに離れた移動不要な1の考慮漏れに気づいた。 |

局所的な操作から大域的な最終形へ視点を移せたことはよかった。しかし、既存の塊に拘束され、再び局所的な考察へ戻ってしまった。

連続する1が多いことと、そこに集約すれば交換回数が少ないことは別の命題である。

<svg viewBox="0 0 350 139" style="display:block;width:100%;max-width:600px;height:auto;margin:12px auto" role="img" aria-label="最大の塊を含む区間より左側の区間の方が交換が少ない"><text x="10" y="12" font-size="11" fill="#b45309">最大の塊を含む場合：3回</text><rect x="10" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="38" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="40" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="53.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="70" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="83.5" y="38" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="100" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="113.5" y="38" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="130" y="20" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="143.5" y="38" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="160" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="173.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="190" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="203.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="220" y="20" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="233.5" y="38" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="250" y="20" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="263.5" y="38" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="280" y="20" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="293.5" y="38" text-anchor="middle" fill="#065f46" font-size="14">1</text><path d="M160 50v6h147v-6" fill="none" stroke="#d97706" stroke-width="1.5"/><text x="10" y="78" font-size="11" fill="#047857">左側に集約する場合：2回</text><rect x="10" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="23.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="40" y="86" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="53.5" y="104" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="70" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="83.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="100" y="86" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="113.5" y="104" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="130" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="143.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="160" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="173.5" y="104" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="190" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="203.5" y="104" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="220" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="233.5" y="104" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="250" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="263.5" y="104" text-anchor="middle" fill="#334155" font-size="14">1</text><rect x="280" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="293.5" y="104" text-anchor="middle" fill="#334155" font-size="14">1</text><path d="M10 116v6h147v-6" fill="none" stroke="#059669" stroke-width="1.5"/></svg>

最後のコードでは、隣の1の塊を一部分だけ利用する場合も扱えていなかった。例えば 11011 では計算部分が2を返すが、正解は1。

<svg viewBox="0 0 350 120" style="display:block;width:100%;max-width:600px;height:auto;margin:12px auto" role="img" aria-label="11011 の左端と中央を交換"><text x="10" y="12" font-size="11" fill="currentColor">操作前：11011</text><rect x="10" y="18" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="23.5" y="36" text-anchor="middle" fill="#92400e" font-size="14">1</text><rect x="40" y="18" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="53.5" y="36" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="70" y="18" width="27" height="27" rx="3" fill="#ffedd5" stroke="#d97706"/><text x="83.5" y="36" text-anchor="middle" fill="#92400e" font-size="14">0</text><rect x="100" y="18" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="113.5" y="36" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="130" y="18" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="143.5" y="36" text-anchor="middle" fill="#065f46" font-size="14">1</text><path d="M23.5 49 C23.5 76 83.5 76 83.5 49" fill="none" stroke="#d97706" stroke-width="1.8"/><path d="M79.5 55l4-6 4 6" fill="none" stroke="#d97706" stroke-width="1.8"/><text x="103" y="65" font-size="11" fill="#b45309">交換1回</text><rect x="10" y="86" width="27" height="27" rx="3" fill="#f1f5f9" stroke="#94a3b8"/><text x="23.5" y="104" text-anchor="middle" fill="#334155" font-size="14">0</text><rect x="40" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="53.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="70" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="83.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="100" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="113.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text><rect x="130" y="86" width="27" height="27" rx="3" fill="#d1fae5" stroke="#059669"/><text x="143.5" y="104" text-anchor="middle" fill="#065f46" font-size="14">1</text></svg>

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

| 過去の問題 | 本番中の考察 | 有効だった考察 |
| --- | --- | --- |
| [ABC484 D](https://atcoder.jp/contests/abc484/tasks/abc484_d) | 完成数列の性質 | 生成操作のパラメータ化 |
| [ABC486 E](https://atcoder.jp/contests/abc486/tasks/abc486_e) | 個々の歩道 | 同じ状態の歩道を統合 |
| [保冷庫の順序問題](https://atcoder.jp/contests/awc0208/tasks/awc0208_d) | 個々の値の大小 | 順序による目的関数の変化 |
| [ABC488 C](https://atcoder.jp/contests/abc488/tasks/abc488_c) | 個々の交換・既存の塊 | 最終形と操作前との差分 |

ABC484 Dとは逆に、今回は最終形のパラメータ化が有効だった。どちらかの考え方に固執するのではなく、**どちらをパラメータ化すれば問題の自由度を減らせるか**を考えたい。

今回の課題はアルゴリズム知識の不足というより、発見した性質の重要度の評価と、探索対象の定義にあった。

- 自明な性質も書き出し、探索変数を減らせないか考える。
- 操作前の状態を一旦忘れ、目的を満たす最終形を独立に定義する。
- 最終形を固定し、コスト計算と最適化を分離できないか考える。
- WA時は条件を追加する前に、仮説の正当性を小さな反例で検証する。

### 時間配分

Cに100分近く費やし、終了時はWA2件が残ったとの振り返り。D・Eも分からず、Dに数十分使う勇気がなく数分でCに戻った。

考察が前進しているなら継続してよいが、条件分岐が増え続け、新しい考察が15分ほど出ない場合は、一旦別の問題に移ることも検討する。既に費やした時間ではなく、残り時間で得られる成果を基準に判断する。

※提出件数・エラーの経緯は本番後の自己申告に基づく。
