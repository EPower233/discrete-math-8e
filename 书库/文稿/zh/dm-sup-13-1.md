# 13.1 语言与文法

原版第 1–5 页 · [English](../en/dm-sup-13-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 当然，可能的答案有很多。下面列出其中五个句子：“the sleepy hare runs quickly”、“the hare passes the tortoise”、“the happy hare runs slowly”、“the happy tortoise passes the hare”和“the hare passes the happy hare”。

[原题](dm-13-1.md#b123)

<a id="b1"></a>

<strong>4. a)</strong> 只需给出这个串的一个推导。按显而易见的方式写出推导如下：S ⇒ 1S ⇒ 11S ⇒ 111S ⇒ 11100A ⇒ 111000。

[原题](dm-13-1.md#b125)

<a id="b2"></a>

<strong>b)</strong> 每条产生式得到的串都以 S, A 或 0 结尾。因此无法生成这个以 1 结尾的串。

<a id="b3"></a>

<strong>c)</strong> 注意，反复使用产生式 S → 1S，可以使串的开头出现任意多个 1（也可以一个都没有）。最终 S 必须变成 00A，因此接下来至少要有两个 0。然后反复使用产生式 A → 0A，就可以再加上任意多个 0。由于只有使用 A → 0 才能使 A 消失，串的最右端最终必须至少再加一个 0（所以总共至少有三个 0）。因此，G 生成的语言是由零个或多个 1 后接三个或更多个 0 构成的所有串的集合。可将其写为 { 0<sup>n</sup>1<sup>m</sup> | n ≥ 0 且 m ≥ 3 }。

<a id="b4"></a>

<strong>6. a)</strong> 这里只有一个可能的终结符串，即 abbb。因此该语言为 {abbb}。

[原题](dm-13-1.md#b133)

<a id="b5"></a>

<strong>b)</strong> 这次只有两个可能的串，所以答案为 {aba, aa}。

<a id="b6"></a>

<strong>c)</strong> 注意，A 最终必须变成 ab。因此答案为 {abb, abab}。

<a id="b7"></a>

<strong>d)</strong> 如果先应用规则 S → AA，所得的串就必定由 N a 组成，其中 N 是大于等于 4 的偶数，因为每个 A 都会变成正偶数个 a。如果先应用规则 S → B，所得的串就由一个或多个 b 组成。因此该语言为 { a<sup>2n</sup> | n ≥ 2 }∪{ b<sup>n</sup> | n ≥ 1 }。

<a id="b8"></a>

<strong>e)</strong> 根据这些规则，串将由若干个 a、随后若干个 b、最后再加若干个 a 组成（这里的“若干个”也可以是零个）。此外，a 的总数等于 b 的总数。因此答案可写为 { a<sup>n</sup>b<sup>n+m</sup>a<sup>m</sup> | m, n ≥ 0 }。

<a id="b9"></a>

<strong>8.</strong> 若应用规则 S → 0S1 n 次，接着应用规则 S → λ，就得到串 0<sup>n</sup>1<sup>n</sup>。另一方面，不可能有其他推导，因为一旦使用规则 S → λ，推导就终止了。这就证明了所给命题。

[原题](dm-13-1.md#b140)

<a id="b10"></a>

<strong>10. a)</strong> 用归纳法可知，只要推导尚未终止，无论按什么顺序应用规则，所生成的串都必定具有 0<sup>n</sup>S1<sup>m</sup> 的形式，其中 n 和 m 为某两个非负整数。反过来，这种形式的每个串都可以得到。由于另外只有一条规则 S → λ，这个文法生成的终结符串只能是 0<sup>n</sup>1<sup>m</sup>。

[原题](dm-13-1.md#b143)

<a id="b11"></a>

<strong>b)</strong> 一个推导先应用若干次规则，直到 S 消失，此后可能还要再应用若干次规则。先看看在 S 消失之前及消失时可能发生什么。第一条规则在 S 左侧添加 0。最后一条规则使 S 消失，而第二条和第三条规则把 S 变成 1A 或 1。因此，在 S 消失时，可能生成的串为 0<sup>n</sup>, 0<sup>n</sup>1 和 0<sup>n</sup>1A，其中 n 为非负整数。根据第四条和第五条规则，A 最终变成一个或多个 1。故可能的串为 0<sup>n</sup>1<sup>m</sup>，其中 n 和 m 为非负整数。

<a id="b12"></a>

<strong>12.</strong> 按练习 11 的解答中给出的模式，当然可以生成 n ≥ 0 时的所有串 0<sup>n</sup>1<sup>n</sup>2<sup>n</sup>。还须证明不可能生成其他终结符串。首先，在 S 消失时，0、A 和 B 的个数必定相同，所有的 0 都在左端（并且必须留在那里）。规则 BA → BA 表明，A 只能向左越过 B，不能反向移动。此外，A 可以变成 1，但只有当它与某个 0 之间全是 1 时才能如此。因此，要消去所有 A，就只能让它们全部移到 B 的左边，再变成 1。最后，B 只能变成 2，而且都在右边。

[原题](dm-13-1.md#b146)

<a id="b13"></a>

<strong>14.</strong> 在每种情形下都只列出产生式，因为从上下文很容易看出 V 和 T，至于 S 则不言自明。

[原题](dm-13-1.md#b152)

<a id="b14"></a>

<strong>a)</strong> 对于这个有限的串集合，只需使用 S → 10, S → 01 和 S → 101。

<a id="b15"></a>

<strong>b)</strong> 开始时可以用 S → 00A，这就给出了该语言中每个串开头的两个 0。接下来，中间部分可以任意，所以需要 A → 0A 和 A → 1A。最后要求以 1 结尾，所以有 A → 1。

<a id="b16"></a>

<strong>c)</strong> 用 S → 11S 可以生成偶数个 1，而末尾的 0 表明，只需再加入另一条产生式 S → 0。注意，零是偶数，所以串 0 属于这个语言。

<a id="b17"></a>

<strong>d)</strong> 若既没有两个连续的 0，也没有两个连续的 1，则符号必须交替出现。为此可以在开头放一个可选的 0，接着将 10 重复任意多次，再在末尾放一个可选的 1。一种做法是使用产生式 S → ABC , A → 0, A → λ, B → 10B, B → λ, C → 1，C → λ。

<a id="b18"></a>

<strong>16.</strong> 在每种情形下都只列出产生式，因为从上下文很容易看出 V 和 T，至于 S 则不言自明。

[原题](dm-13-1.md#b165)

<a id="b19"></a>

<strong>a)</strong> 只需使用 S → 1S 和 S → λ。

<a id="b20"></a>

<strong>b)</strong> 用 A 表示由 0 组成的串。因此取 S → 1A, A → 0A 和 A → λ.（这里 A → A0 与 A → 0A 的效果一样，所以二者均可。）

<a id="b21"></a>

<strong>c)</strong> 只需使用 S → 11S 和 S → λ。

<a id="b22"></a>

<strong>18. a)</strong> 要求恰有一个 0，且它的右边有偶数个 1。因此可以使用规则 S → 0A、A → 11A 和 A → λ。

[原题](dm-13-1.md#b173)

<a id="b23"></a>

<strong>b)</strong> 可以用规则 S → 0S11 和 S → λ 从中心向两侧生成新的符号。

<a id="b24"></a>

<strong>c)</strong> 可以先从中心向两侧生成 0，然后让中心转而生成 1。我们采用的规则是 S → 0S0, S → A, A → 1A 和 A → λ。

<a id="b25"></a>

<strong>20.</strong> 只需从中心向两侧生成相同的符号，最后还可以选择在中心位置本身生成一个符号。因此使用规则 S → 0S0, S → 1S1, S → λ, S → 0 和 S → 1。注意，这个文法是上下文无关的，因为每条产生式的左部都是单个非终结符。

[原题](dm-13-1.md#b188)

<a id="b26"></a>

<strong>22. a)</strong> 从左到右读出树的叶子就得到这个串。因此这个串是“a large mathematician hops wildly”。

[原题](dm-13-1.md#b193)

<a id="b27"></a>

<strong>b)</strong> 同样，从左到右读出叶子就得到这个串，即 +987。

<a id="b28"></a>

<strong>24. a)</strong> 观察串的开头，可知首先可以使用规则 S → bcS。然后，由于串的剩余部分（去掉开头的 bc) 以 bb 开头，可以使用规则 S → bbS。最后，可以使用规则 S → a。于是得到下面的第一棵树。

[原题](dm-13-1.md#b196)

<a id="b29"></a>

<strong>b)</strong> 这与 (a) 部分类似，用三条规则每次处理两个字符，处理完前六个字符。

<a id="b30"></a>

<strong>c)</strong> 同样从左边开始每次处理两个字符，得到图示的树。

<a id="b31"></a>

![Diagram · 13.1 Languages and Grammars · p. 3](../../assets/dm-sup/17-003-001.svg)

<a id="b32"></a>

<strong>26. a)</strong> 由于串以 b 开头，推导的最后一步可能是 Baba ⇒ baba 或 Caba ⇒ baba。后者看起来更有希望，因为 Ca 可能来自规则 A → Ca，这意味着推导的结尾为 Aba ⇒ Caba ⇒ baba。现在可以看出，由于 B → Ba 和 B → b 都是文法中的规则，因此推导可能为 S ⇒ AB ⇒ ABa ⇒ Aba ⇒ Caba ⇒ baba。

[原题](dm-13-1.md#b205)

<a id="b33"></a>

<strong>b)</strong> 不可能在最左端得到 a，因为每条规则中的每个 a 前面都有另一个符号（它永远不会变成 λ)。

<a id="b34"></a>

<strong>c)</strong> 这与 (a) 部分几乎完全一样，因为可以用规则 C → cb 代替规则 C → b，从而在左边多得到一个 c。因此推导为 S ⇒ AB ⇒ ABa ⇒ Aba ⇒ Caba ⇒ cbaba。

<a id="b35"></a>

<strong>d)</strong> 符号 c 只能由规则 C → cb 产生。因此不失一般性，可以假设推导的最后一步为 bbbCa ⇒ bbbcba。现在，Ca 只能由规则 A → Ca 产生。因此可以假定推导的结尾为 bbbA ⇒ bbbCa ⇒ bbbcba。但 A 不可能出现在末尾（能产生 A 的唯一规则在它后面放置了一个 B）。因此这个串不属于该语言。

<a id="b36"></a>

<strong>28. a)</strong> 直接将巴科斯–瑙尔范式逐条转换成产生式。为方便起见，用 E 表示 ⟨ 表达式 ⟩（假定它是开始符号），用 V 表示 ⟨ 变量 ⟩。规则为 E → (E)、E → E + E, E → E ∗ E 和 E → V（来自第一个式子），以及 V → x 和 V → y（来自第二个式子）。

[原题](dm-13-1.md#b207)

<a id="b37"></a>

<strong>b)</strong> 这棵树很容易构造。最外层的运算为 +，所以树的顶部表示将 E 改写为 E + E。此时右边的 E 就是变量 x。左边的 E 是括号中的表达式，它本身是两个变量的乘积。

<a id="b38"></a>

![Diagram · 13.1 Languages and Grammars · p. 3](../../assets/dm-sup/17-003-002.svg)

<a id="b39"></a>

<strong>30. a)</strong> 先采用练习 29a 解答中除前两条以外的所有规则。然后只需加上规则 S → ⟨ 符号 ⟩⟨ 整数 ⟩/⟨ 正整数 ⟩。

[原题](dm-13-1.md#b213)

<a id="b40"></a>

<strong>b)</strong> 采用练习 29b 解答中除第一行外的所有内容，再加上规则 ⟨ 分数 ⟩ ::= ⟨ 符号 ⟩⟨ 整数 ⟩/⟨ 正整数 ⟩。

<a id="b41"></a>

<strong>c)</strong> 根据这些规则，几乎不费力就能画出这棵树。

<a id="b42"></a>

![Diagram · 13.1 Languages and Grammars · p. 4](../../assets/dm-sup/17-004-001.svg)

<a id="b43"></a>

<strong>32.</strong> 我们忽略名字之间需要空格的要求，并假定名字必须非空。除此以外，不作题目所给条件之外的任何假设。

[原题](dm-13-1.md#b221)

<a id="b44"></a>

```
⟨person⟩ ::= ⟨firstname⟩⟨middleinitial⟩⟨lastname⟩
⟨lastname⟩ ::= ⟨letterstring⟩
⟨middleinitial⟩ ::= ⟨letter⟩
⟨firstname⟩ ::= ⟨ucletter⟩ | ⟨ucletter⟩letterstring
⟨letterstring⟩ ::= ⟨letter⟩ | ⟨letterstring⟩⟨letter⟩
⟨letter⟩ ::= ⟨lcletter⟩ | ⟨ucletter⟩
⟨lcletter⟩ ::= a | b | c |... | z
⟨ucletter⟩ ::= A | B | C |... | Z
```

<a id="b45"></a>

<strong>34. a)</strong> 这个集合中的串由一个或多个字母、一个可选的二进制数字以及接下来的一个或多个字母组成。不过，只能使用字母 a, b 和 c。

[原题](dm-13-1.md#b224)

<a id="b46"></a>

<strong>b)</strong> 这个集合中的串由一个可选的正号或负号以及随后一个或多个数字组成。

<a id="b47"></a>

<strong>c)</strong> 这个集合中的串由任意多个字母、接下来的任意多个二进制数字以及再接下来的任意多个字母组成。“任意多个”包括 0 个，所以串可以只由字母或只由二进制数字组成，也可以是空串。不过，仅使用字母 x 和 y。注意，(D+)? 等价于 D∗。

<a id="b48"></a>

<strong>36.</strong> 按照约定很容易写出。我们假定串按从上到下的顺序描述三明治。注意，这里用正体排印的单词是常量，用斜体排印的单词是变量。

[原题](dm-13-1.md#b229)

<a id="b49"></a>

```
sandwich ::= bread dressing lettuce?tomato?meat+ cheese∗ bread
dressing ::= mustard | mayonnaise
meat ::= turkey | chicken | beef
```

<a id="b50"></a>

<strong>38.</strong> 形式上的改动是给表示非终结符的变量加上尖括号。实质性的改动是用具有相同效果的规则替代 + , ∗ 和 ? 的用法。对于加号，用一个新符号（不妨记为 ⟨ xplus ⟩）替换 x+，其中 x 是一个符号，并加入新规则

[原题](dm-13-1.md#b231)

<a id="b51"></a>

```
⟨xplus⟩ ::= x | ⟨xplus⟩x
```

<a id="b52"></a>

类似地，用一个新符号（不妨记为 ⟨ xstar ⟩）替换 x∗，其中 x 是一个符号，并加入新规则

<a id="b53"></a>

```
⟨xstar⟩ ::= λ | ⟨xstar⟩x
```

<a id="b54"></a>

其中 λ 是空串。最后，将每个 x? 替换成一个新符号（不妨记为 ⟨ xquestion ⟩），并加入新规则

<a id="b55"></a>

```
⟨xquestion⟩ ::= λ | x
```

<a id="b56"></a>

其中 x 是一个符号。再将每个 (junk)? 替换成一个新符号（不妨记为 ⟨ junkquestion ⟩），并加入新规则

<a id="b57"></a>

```
⟨junkquestion⟩ ::= λ | junk
```

<a id="b58"></a>

其中 junk 是一个符号串。

<a id="b59"></a>

<strong>40.</strong> 这与练习 39 前的说明非常相似。唯一区别是，运算符位于操作数之间而非操作数之后，且用作因子的表达式必须加括号。因此得到如下巴科斯–瑙尔范式。

[原题](dm-13-1.md#b240)

<a id="b60"></a>

```
⟨expression⟩ ::= ⟨term⟩ | ⟨term⟩⟨addOperator⟩⟨term⟩
⟨addOperator⟩ ::= + | −
⟨term⟩ ::= ⟨factor⟩ | ⟨factor⟩⟨mulOperator⟩⟨factor⟩
⟨mulOperator⟩ ::= ∗ | /
⟨factor⟩ ::= ⟨identifier⟩ | (⟨expression⟩)
⟨identifier⟩ ::= a | b | · · · | z
```

<a id="b61"></a>

<strong>42.</strong> 根据定义，“可由……推导出”关系是“可由……直接推导出”关系的自反传递闭包。事实上，在定义中取 n = 0，得到每个串都可由自身推导出。而对某个 n ≥ 1，存在序列 w<sub>0</sub> ⇒ w<sub>1</sub> ⇒ · · · ⇒ w<sub>n</sub>，意味着 (w<sub>0</sub>, w<sub>n</sub>) 属于关系 ⇒ 的传递闭包（见[第 9.4 节](dm-9-4.md)[定理 2](dm-9-4.md#b47)）。

[原题](dm-13-1.md#b248)
