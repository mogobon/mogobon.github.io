tags: [ABC, 考察, 深掘り]
---
# ABC481C — Bank Accounts 深掘り

[AtCoder 公式問題](https://atcoder.jp/contests/abc481/tasks/abc481_c)

## 問題概要

名前を順番に受け取り、既存の名前ならそのIDを、新規なら未使用の最小の正整数を割り当てて出力する。Q ≤ 200000。

## 1. 最小の未使用IDを管理する必要はあるか

「未使用の最小値」と聞くと、使用済み集合や優先度付きキューを持ちたくなる。しかし口座を削除する操作が存在しない。

まず小例を実際に処理する。

<div class="tbw"><table class="tb"><thead><tr><th>名前</th><th>処理前の使用ID</th><th>出力</th><th>処理後の使用ID</th></tr></thead><tbody><tr><td>aki</td><td>なし</td><td>1</td><td>1</td></tr><tr><td>momo</td><td>1</td><td>2</td><td>1,2</td></tr><tr><td>aki</td><td>1,2</td><td>1</td><td>1,2</td></tr><tr><td>kuri</td><td>1,2</td><td>3</td><td>1,2,3</td></tr></tbody></table></div>

使われるIDは必ず1から連続している。既存の名前では変化せず、新規の名前では連続列の右に1つ追加される。途中に穴が空くことはない。

従って現在の口座数をmとすると次のIDはm+1。使用済みID集合は不要である。

## 2. 何を保存すれば答えられるか

口座数だけでは、akiが再登場した際に1を出力できない。必要なのは「名前→過去に割り当てたID」という対応。

これを辞書Dに持てば、口座数もlen(D)から取得できる。別のID管理用変数も必須ではない。

**ずるいポイント：最小未使用値を求めるという言葉に引きずられず、操作で未使用値の構造がどう変化するかを見る。** 口座削除があれば同じ式は成立しない。

## 3. 実装

~~~python
Q = int(input())
D = {}
for _ in range(Q):
    s = input()
    if s not in D:
        D[s] = len(D)+1
    print(D[s])
~~~

期待時間O(Q)、空間O(Q)。文字列長の上限は10。

## 4. 次の問題への応用

最小未使用値を管理する前に、使用済みの集合が連続区間のような簡単な構造に保たれるか確認する。関連：[ABC488 C](ABC488C_analysis.html)。

検証：乱数300ケースで初出順リストを線形探索する方法と一致。

<style>
.tbw{overflow-x:auto;margin:1em 0}.tb{border-collapse:collapse;width:100%;min-width:280px;line-height:1.65;font-size:.94em;border-top:2px solid #64748b;border-bottom:2px solid #64748b}.tb th,.tb td{border:0;border-bottom:1px solid rgba(148,163,184,.35);padding:8px 9px;text-align:left;vertical-align:top}.tb thead th{background:rgba(148,163,184,.12);font-weight:700;border-bottom:1px solid #94a3b8}.tb tbody tr:nth-child(even){background:rgba(148,163,184,.08)}.tb tbody tr:last-child td{border-bottom:0}
</style>

公式解説との照合・ジャッジ提出は未実施。
