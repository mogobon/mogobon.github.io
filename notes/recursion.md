tags: [グラフ, 振り返り]
---
# 再帰

[ABC450 C - Puddles](https://atcoder.jp/contests/abc450/tasks/abc450_c) で、外周まで潜ったはずなのに、根に戻ると `perimeter` が `False` のままだった。

子で計算して `return` したところで、親にも結果が反映されたつもりになっていた。**子は値を返していた。親がその値を捨てていた。**

## どこで情報が消えたか

白マスの連結成分を DFS で探索し、外周のマスを一つでも含むか調べたい。A から B、B から C へ潜り、A に戻ってから D を訪れる。外周にあるのは C だけとする。

図の矢印は、子が親に値を返す向き。各頂点には、その呼び出しが最後に返す値を書いた。

```python
dfs(nx, ny)  # 子を探索したところで終わっている
```

<div style="max-width:420px;margin:1em auto">
<svg viewBox="0 0 340 238" role="img" aria-label="C の True を B が捨てて、A は False のまま" style="width:100%;background:#f8fafc;border-radius:14px;font:14px sans-serif;text-anchor:middle">
<defs><marker id="arr0" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#475569"/></marker></defs>
<path d="M85 193L85 141" stroke="#475569" stroke-width="2" marker-end="url(#arr0)"/>
<path d="M85 103L149 47" stroke="#475569" stroke-width="2" marker-end="url(#arr0)"/>
<path d="M255 103L191 47" stroke="#475569" stroke-width="2" marker-end="url(#arr0)"/>
<rect x="111" y="12" width="118" height="34" rx="10" fill="#e2e8f0"/><text x="170" y="34" fill="#334155" font-weight="bold">A　False</text>
<rect x="26" y="105" width="118" height="34" rx="10" fill="#e2e8f0"/><text x="85" y="127" fill="#334155" font-weight="bold">B　False</text>
<rect x="196" y="105" width="118" height="34" rx="10" fill="#e2e8f0"/><text x="255" y="127" fill="#334155" font-weight="bold">D　False</text>
<rect x="26" y="194" width="118" height="34" rx="10" fill="#ccfbeb"/><text x="85" y="216" fill="#065f46" font-weight="bold">C　True</text>
<text x="80" y="72" fill="#b74424">False</text><text x="260" y="72" fill="#475569">False</text>
<text x="55" y="173" fill="#047857">True</text><text x="211" y="173" fill="#b74424" font-weight="bold">B が True を捨てる</text>
</svg>
</div>

C が `True` を返すと、B の `dfs(nx, ny)` の呼び出し結果は `True` になる。そこで B のコードに戻って、この一行を計算結果で置き換えてみる。

```python
perimeter = False  # B 自身は外周にいない
True               # C の戻り値
return perimeter   # False
```

これなら、なぜ更新されないかが分かる。呼び出しごとに `perimeter` は別の変数だ。共有している `seen` には訪問の記録が残るので、探索はできているのに、結果だけが根に届かない。

## 帰りがけに親が受け取る

```python
perimeter |= dfs(nx, ny)
```

<div style="max-width:420px;margin:1em auto">
<svg viewBox="0 0 340 238" role="img" aria-label="C の True が B を経由して A に届く" style="width:100%;background:#f8fafc;border-radius:14px;font:14px sans-serif;text-anchor:middle">
<defs><marker id="arr1" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#475569"/></marker></defs>
<path d="M85 193L85 141" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
<path d="M85 103L149 47" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
<path d="M255 103L191 47" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
<rect x="111" y="12" width="118" height="34" rx="10" fill="#ccfbeb"/><text x="170" y="34" fill="#065f46" font-weight="bold">A　True</text>
<rect x="26" y="105" width="118" height="34" rx="10" fill="#ccfbeb"/><text x="85" y="127" fill="#065f46" font-weight="bold">B　True</text>
<rect x="196" y="105" width="118" height="34" rx="10" fill="#e2e8f0"/><text x="255" y="127" fill="#334155" font-weight="bold">D　False</text>
<rect x="26" y="194" width="118" height="34" rx="10" fill="#ccfbeb"/><text x="85" y="216" fill="#065f46" font-weight="bold">C　True</text>
<text x="80" y="72" fill="#047857">True</text><text x="260" y="72" fill="#475569">False</text>
<text x="55" y="173" fill="#047857">True</text><text x="211" y="173" fill="#047857" font-weight="bold">B が True を取り込む</text>
</svg>
</div>

B は自分の `False` と C の `True` を OR でまとめて、A に `True` を返す。A は続いて D から `False` を受け取っても、一度得た `True` を保てる。

ここで `perimeter = dfs(nx, ny)` と代入するだけだと、最後に訪れた D の `False` で上書きしてしまう。

## 子では何をするのか

B は C にとっては親で、A にとっては子。どの頂点でも、やることは同じだった。

**自分自身と、そこから新たに探索した白マスの中に、外周のマスが一つでもあるかを返す。**

```python
def dfs(x, y):
    seen[x][y] = True
    # 子がいなければ、自分自身の判定が答え
    perimeter = x == 0 or x == H-1 or y == 0 or y == W-1

    for dx, dy in DIR_4:
        nx, ny = x + dx, y + dy
        if not (0 <= nx < H and 0 <= ny < W):
            continue
        if S[nx][ny] == "." and not seen[nx][ny]:
            perimeter |= dfs(nx, ny)

    return perimeter
```

根まで戻れば、連結成分全体の結果になる。`False` なら、黒マスに囲まれた領域として数えられる。

次に再帰で詰まったら、**子の呼び出しを具体的な戻り値に置き換えてみる。** その一行で、親のどの変数がどう変わるかを確認する。
