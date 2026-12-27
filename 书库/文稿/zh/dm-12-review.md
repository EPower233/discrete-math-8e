# 第 12 章复习与项目

原版第 903–907 页 · [English](../en/dm-12-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 12 章　关键术语和结论、复习题](../../references/dm.pdf#page=774)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

布尔变元：只能取值 0 和 1 的变元

<a id="b3"></a>

$\overline{\boldsymbol{x}}$（<strong><em>x</em></strong> 的补）：当 <em>x</em> 的值为 0 时值为 1，当 <em>x</em> 的值为 1 时值为 0 的表达式

<a id="b4"></a>

<strong><em>x</em></strong> <strong>⋅</strong> <strong><em>y</em></strong>（或 <strong><em>xy</em></strong>）（<strong><em>x</em></strong> 与 <strong><em>y</em></strong> 的布尔积或合取）：当 <em>x</em> 与 <em>y</em> 的值均为 1 时值为 1，否则值为 0 的表达式

<a id="b5"></a>

<strong><em>x</em></strong> <strong>+</strong> <strong><em>y</em></strong>（<strong><em>x</em></strong> 与 <strong><em>y</em></strong> 的布尔和或析取）：当 <em>x</em> 和 <em>y</em> 中至少有一个的值为 1 时值为 1，否则值为 0 的表达式

<a id="b6"></a>

布尔表达式：按如下规则递归得到的表达式。0, 1, <em>x</em><sub>1</sub>, … <em>, x</em><sub><em>n</em></sub> 是布尔表达式，若 <em>E</em><sub>1</sub> 和 <em>E</em><sub>2</sub> 是布尔表达式，则 $\overline{E}_{1},(E_{1}+E_{2})$ 和 (<em>E</em><sub>1</sub><em>E</em><sub>2</sub>) 也是布尔表达式

<a id="b7"></a>

布尔表达式的对偶式：将 + 号与 ⋅ 号互换、0 与 1 互换得到的表达式

<a id="b8"></a>

<strong><em>n</em></strong> 元布尔函数：从 <em>B</em><sup><em>n</em></sup> 到 <em>B</em> 的函数，其中 <em>B</em> = {0, 1}

<a id="b9"></a>

布尔代数：集合 <em>B</em> 连同其上的两个二元运算 ∨ 和 ∧、元素 0 和 1 以及取补运算符 ¯ 所构成的系统，满足恒等律、互补律、结合律、交换律和分配律

<a id="b10"></a>

布尔变元 <strong><em>x</em></strong> 的文字：<em>x</em> 或 $\overline{x}$

<a id="b11"></a>

<strong><em>x</em></strong><sub><strong>1</strong></sub><strong>,</strong> <strong><em>x</em></strong><sub><strong>2</strong></sub><strong>,</strong> <strong>…</strong> <strong><em>, x</em></strong><sub><strong><em>n</em></strong></sub> 的最小项：形如 <em>y</em><sub>1</sub><em>y</em><sub>2</sub> ⋯ <em>y</em><sub><em>n</em></sub> 的布尔积，其中每个 <em>y</em><sub><em>i</em></sub> 都是 <em>x</em><sub><em>i</em></sub> 或 $\overline{x}_{i}$

<a id="b12"></a>

积之和展开式（或析取范式）：将布尔函数表示为若干最小项的析取的形式

<a id="b13"></a>

功能完备：若每个布尔函数都能用某个布尔运算符集合中的运算符表示，则称该集合是功能完备的

<a id="b14"></a>

<strong><em>x</em></strong> <strong>∣</strong> <strong><em>y</em></strong>（或 <strong><em>x</em></strong> NAND <strong><em>y</em></strong>）：当 <em>x</em> 与 <em>y</em> 的值均为 1 时值为 0，否则值为 1 的表达式

<a id="b15"></a>

<strong><em>x</em></strong> <strong>↓</strong> <strong><em>y</em></strong>（或 <strong><em>x</em></strong> NOR <strong><em>y</em></strong>）：当 <em>x</em> 和 <em>y</em> 中至少有一个的值为 1 时值为 0，否则值为 0 的表达式

> 校注　或非运算（NOR）定义末尾的“否则值为 0”应为“否则值为 1”。当且仅当两个输入都为 0 时，或非运算的结果为 1。

<a id="b16"></a>

反相器：接受一个布尔变元的值作为输入，并输出其补的器件

<a id="b17"></a>

或门：接受两个或多个布尔变元的值作为输入，并输出它们的布尔和的器件

<a id="b18"></a>

与门：接受两个或多个布尔变元的值作为输入，并输出它们的布尔积的器件

<a id="b19"></a>

半加器：将两个比特相加，产生一个和位和一个进位位的电路

<a id="b20"></a>

全加器：将两个比特和一个进位相加，产生一个和位和一个进位位的电路

<a id="b21"></a>

<strong><em>n</em></strong> 个变元的 <strong>K</strong> 图：划分成 2<sup><em>n</em></sup> 个单元格的矩形，每个单元格表示这些变元的一个最小项

<a id="b22"></a>

布尔函数的最小化：把布尔函数表示为尽可能少的文字乘积之和，并使这些乘积所含的文字总数在该布尔函数的所有积之和表示中最少

<a id="b23"></a>

布尔函数的蕴涵项：满足以下条件的文字乘积，若该乘积的值为 1，则此布尔函数的值也为 1

<a id="b24"></a>

布尔函数的质蕴涵项：作为该布尔函数的蕴涵项的文字乘积，且删去其中任意一个文字后所得的乘积都不再是该函数的蕴涵项

<a id="b25"></a>

布尔函数的必要质蕴涵项：在这个函数的最小化表示中必须包含的质蕴涵项

<a id="b26"></a>

无关条件：电路中不可能出现或从不出现的一种输入值组合

<a id="b27"></a>

结果

<a id="b28"></a>

布尔代数的恒等式（见[第 12.1 节](dm-12-1.md)[表 5](dm-12-1.md#b53)）。

<a id="b29"></a>

对用布尔表达式表示的布尔函数之间的恒等式，两边同时取对偶式后，所得等式仍成立。

<a id="b30"></a>

每个布尔函数都能用积之和展开式表示。

<a id="b31"></a>

集合 {+,<sup>−</sup>} 和 {⋅,<sup>−</sup>} 都是功能完备的。

<a id="b32"></a>

集合 { ↓ } 和 { | } 都是功能完备的。

<a id="b33"></a>

利用卡诺图使布尔表达式最小化。

<a id="b34"></a>

使布尔表达式最小化的奎因–麦克拉斯基法。

<a id="b35"></a>

## 复习题

<a id="b36"></a>

<strong>1.</strong> 给出 <em>n</em> 元布尔函数的定义。

<a id="b37"></a>

<strong>2.</strong> 二元布尔函数有多少个？

<a id="b38"></a>

<strong>3.</strong> 给出布尔表达式集合的递归定义。

<a id="b39"></a>

<strong>4. a)</strong> 什么是布尔表达式的对偶式？

<a id="b40"></a>

<strong>b)</strong> 什么是对偶原理？如何用它找出新的布尔表达式恒等式？

<a id="b41"></a>

<strong>5.</strong> 说明怎样构造一个布尔函数的积之和展开式。

<a id="b42"></a>

<strong>6. a)</strong> 说一个运算符集合是功能完备的，是什么意思？

<a id="b43"></a>

<strong>b)</strong> 集合 {+, ⋅} 是功能完备的吗？

<a id="b44"></a>

<strong>c)</strong> 是否存在只含一个运算符的功能完备集？

<a id="b45"></a>

<strong>7.</strong> 说明怎样用或门、与门和反相器构造一个由两个开关控制一盏灯的电路。

<a id="b46"></a>

<strong>8.</strong> 用或门、与门和反相器构造一个半加器。

<a id="b47"></a>

<strong>9.</strong> 能否只用一种逻辑门就构造出所有可以用或门、与门和反相器构造的电路？

<a id="b48"></a>

<strong>10. a)</strong> 说明如何用卡诺图化简三个布尔变元的积之和展开式。

<a id="b49"></a>

<strong>b)</strong> 用卡诺图化简积之和展开式 xyz $+x\overline{y}z+x\overline{y}\,\overline{z}+\overline{x}yz+\overline{x}\,\overline{y}\,\overline{z}$。

<a id="b50"></a>

<strong>11. a)</strong> 说明如何用卡诺图化简四个布尔变元的积之和展开式。

<a id="b51"></a>

<strong>b)</strong> 用卡诺图化简积之和展开式 wxyz $+wxy\overline{z}+wx\overline{y}z+wx\overline{y}\,\overline{z}+w\overline{x}yz+w\overline{x}\,\overline{y}z+$ $\overline{w}xyz+\overline{w}\,\overline{x}yz+\overline{w}\,\overline{x}y\overline{z}$。

<a id="b52"></a>

<strong>12. a)</strong> 什么是无关条件？

<a id="b53"></a>

<strong>b)</strong> 说明如何利用无关条件，用或门、与门和反相器构造一个电路，使得当十进制数字大于或等于 6 时输出 1，小于 6 时输出 0。

<a id="b54"></a>

<strong>13. a)</strong> 说明如何用奎因–麦克拉斯基法化简积之和展开式。

<a id="b55"></a>

<strong>b)</strong> 用这种方法化简 $xy\overline{z}+x\overline{y}\,\overline{z}+\overline{x}y\overline{z}+\overline{x}\,\overline{y}z+$ $\overline{x}\,\overline{y}\,\overline{z}$。

<a id="b56"></a>

## 补充练习

<a id="b57"></a>

<strong>1.</strong> 布尔变元 <em>x</em>, <em>y</em> 和 <em>z</em> 取哪些值时，下列等式成立？

[答案](dm-answers-12.md#b106)

<a id="b58"></a>

<strong>a)</strong> <em>x</em> + <em>y</em> + <em>z</em> = xyz？

<a id="b59"></a>

<strong>b)</strong> <em>x</em>(<em>y</em> + <em>z</em>) = <em>x</em> + <em>yz</em>?

<a id="b60"></a>

<strong>c)</strong> $\overline{x}\,\overline{y}\,\overline{z}=x+y+z$?

<a id="b61"></a>

<strong>2.</strong> 设 <em>x</em> 和 <em>y</em> 都属于 {0, 1}。若 {0, 1} 中存在某个值 <em>z</em>，满足下列条件，是否一定能推出 <em>x</em> = <em>y</em>？

[题解](dm-sup-12-supp.md#b0)

<a id="b62"></a>

<strong>a)</strong> <em>xz</em> = <em>yz</em>?

<a id="b63"></a>

<strong>b)</strong> <em>x</em> + <em>z</em> = <em>y</em> + <em>z</em>?

<a id="b64"></a>

<strong>c)</strong> <em>x ⊕ z</em> = <em>y ⊕ z</em>?

<a id="b65"></a>

<strong>d)</strong> <em>x</em> ↓ <em>z</em> = <em>y</em> ↓ <em>z</em>?

<a id="b66"></a>

<strong>e)</strong> <em>x</em> ∣ <em>z</em> = <em>y</em> ∣ <em>z</em>?

<a id="b67"></a>

称布尔函数 <em>F</em> 是自对偶的，当且仅当

<a id="b68"></a>

$F(x_{1},\ldots,x_{n})=\overline{F(\overline{x}_{1},\ldots,\overline{x}_{n})}$.

<a id="b69"></a>

<strong>3.</strong> 下列函数中哪些是自对偶的？

[答案](dm-answers-12.md#b107)

<a id="b70"></a>

<strong>a)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em>

<a id="b71"></a>

<strong>b)</strong> $F(x,y)=xy+\overline{x}\,\overline{y}$

<a id="b72"></a>

<strong>c)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> + <em>y</em>

<a id="b73"></a>

<strong>d)</strong> $F(x,y)=xy+\overline{x}y$

<a id="b74"></a>

<strong>4.</strong> 举出一个自对偶的三元布尔函数。

[题解](dm-sup-12-supp.md#b5)

<a id="b75"></a>

∗5. 有多少个 <em>n</em> 元布尔函数是自对偶的？

[答案](dm-answers-12.md#b108)

<a id="b76"></a>

在 <em>n</em> 元布尔函数的集合上定义关系 ≤。对于布尔函数 <em>F</em> 和 <em>G</em>，规定 <em>F</em> ≤ <em>G</em> 当且仅当每当 <em>F</em>(<em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, …，<em>x</em><sub><em>n</em></sub>) = 1 时都有 <em>G</em>(<em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub>) = 1。

<a id="b77"></a>

<strong>6.</strong> 对下列每对函数，判断 <em>F</em> ≤ <em>G</em> 或 <em>G</em> ≤ <em>F</em> 是否成立。

[题解](dm-sup-12-supp.md#b6)

<a id="b78"></a>

<strong>a)</strong> <em>F</em>(<em>x, y</em>) = <em>x, G</em>(<em>x, y</em>) = <em>x</em> + <em>y</em>

<a id="b79"></a>

<strong>b)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> + <em>y, G</em>(<em>x, y</em>) = <em>xy</em>

<a id="b80"></a>

<strong>c)</strong> $F(x,y)=\overline{x},G(x,y)=x+y$

<a id="b81"></a>

<strong>7.</strong> 证明，若 <em>F</em> 和 <em>G</em> 是 <em>n</em> 元布尔函数，则

[答案](dm-answers-12.md#b109)

<a id="b82"></a>

<strong>a)</strong> <em>F</em> ≤ <em>F</em> + <em>G</em>.

<a id="b83"></a>

<strong>b)</strong> <em>FG</em> ≤ <em>F</em>.

<a id="b84"></a>

<strong>8.</strong> 证明，若 <em>F</em>, <em>G</em> 和 <em>H</em> 是 <em>n</em> 元布尔函数，则 <em>F</em> + <em>G</em> ≤ <em>H</em> 当且仅当 <em>F</em> ≤ <em>H</em> 且 <em>G</em> ≤ <em>H</em>。

[题解](dm-sup-12-supp.md#b9)

<a id="b85"></a>

∗9. 证明，关系 ≤ 是 <em>n</em> 元布尔函数集合上的偏序。

[答案](dm-answers-12.md#b110)

<a id="b86"></a>

∗10. 12.1 节[表 3](dm-12-1.md#b41) 所示的 16 个二元布尔函数组成的集合与偏序 ≤ 构成一个偏序集。画出它的哈斯图。

[题解](dm-sup-12-supp.md#b11)

<a id="b87"></a>

∗11. 对下列每个等式，证明它是恒等式，或找出使它不成立的一组变量取值。

[答案](dm-answers-12.md#b111)

<a id="b88"></a>

<strong>a)</strong> <em>x</em> ∣ (<em>y</em> ∣ <em>z</em>) = (<em>x</em> ∣ <em>y</em>) ∣ <em>z</em>

<a id="b89"></a>

<strong>b)</strong> <em>x</em> ↓ (<em>y</em> ↓ <em>z</em>) = (<em>x</em> ↓ <em>y</em>) ↓ (<em>x</em> ↓ <em>z</em>)

<a id="b90"></a>

<strong>c)</strong> <em>x</em> ↓ (<em>y</em> ∣ <em>z</em>) = (<em>x</em> ↓ <em>y</em>) ∣ (<em>x</em> ↓ <em>z</em>)

<a id="b91"></a>

布尔运算符 ⊙ 定义如下：1 ⊙ 1 = 1, 1 ⊙ 0 = 0, 0 ⊙ 1 = 0，0 ⊙ 0 = 1。

<a id="b92"></a>

<strong>12.</strong> 证明 $x\odot y=xy+\overline{x}\,\overline{y}$。

[题解](dm-sup-12-supp.md#b13)

<a id="b93"></a>

<strong>13.</strong> 证明 $x\odot y=\overline{(x\oplus y)}$。

[答案](dm-answers-12.md#b112)

<a id="b94"></a>

<strong>14.</strong> 证明下列各恒等式成立。

[题解](dm-sup-12-supp.md#b14)

<a id="b95"></a>

<strong>a)</strong> <em>x ⊙ x</em> = 1

<a id="b96"></a>

<strong>b)</strong> $x\odot\overline{x}=0$

<a id="b97"></a>

<strong>c)</strong> <em>x ⊙ y</em> = <em>y ⊙ x</em>

<a id="b98"></a>

<strong>15.</strong> (<em>x ⊙ y</em>) <em>⊙ z</em> = <em>x ⊙</em> (<em>y ⊙ z</em>) 总是成立吗？

[答案](dm-answers-12.md#b114)

<a id="b99"></a>

∗16. 判断集合 {⊙} 是否具有功能完备性。

[题解](dm-sup-12-supp.md#b17)

<a id="b100"></a>

∗17. 变量为 <em>x</em> 和 <em>y</em> 的 16 个二元布尔函数中，有多少个能只用给定的运算符集合、变量 <em>x</em> 和 <em>y</em> 以及值 0 和 1 表示？

[答案](dm-answers-12.md#b115)

<a id="b101"></a>

<strong>a)</strong> {¯}

<a id="b102"></a>

<strong>b)</strong> {⋅}

<a id="b103"></a>

<strong>c)</strong> {+}

<a id="b104"></a>

<strong>d)</strong> {⋅, +}

<a id="b105"></a>

异或门由输入 <em>x</em> 和 <em>y</em> 产生输出 <em>x ⊕ y</em>，其符号如下：

<a id="b106"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig01.svg)

<a id="b107"></a>

<strong>18.</strong> 确定下列各电路的输出。

[题解](dm-sup-12-supp.md#b18)

<a id="b108"></a>

<strong>a)</strong>

<a id="b109"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig02.svg)

<a id="b110"></a>

<strong>b)</strong>

<a id="b111"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig03.svg)

<a id="b112"></a>

<strong>19.</strong> 若除了或门、与门和反相器外，还可以使用异或门，说明如何用比 12.3 节[图 8](dm-12-3.md#b43) 更少的门构造半加器。

[答案](dm-answers-12.md#b116)

<a id="b113"></a>

<strong>20.</strong> 一个委员会由 4 人组成，每人用一个开关投票。设计一个电路，判断是否有至少 3 人对某项议题投赞成票。

[题解](dm-sup-12-supp.md#b20)

<a id="b114"></a>

给定布尔变量 <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub> 的一组输入值，阈值门产生取值为 0 或 1 的输出 <em>y</em>。阈值门有一个实数阈值 <em>T</em> 和一组实数权重 <em>w</em><sub>1</sub><em>, w</em><sub>2</sub>, … <em>, w</em><sub><em>n</em></sub>。阈值门的输出 <em>y</em> 为 1 当且仅当 <em>w</em><sub>1</sub><em>x</em><sub>1</sub> + <em>w</em><sub>2</sub><em>x</em><sub>2</sub> + ⋯ + <em>w</em><sub><em>n</em></sub><em>x</em><sub><em>n</em></sub> ≥ <em>T</em>。阈值为 <em>T</em>、权重为 <em>w</em><sub>1</sub><em>, w</em><sub>2</sub>, … <em>, w</em><sub><em>n</em></sub> 的阈值门用下图表示。阈值门在神经生理学和人工智能的建模中很有用。

<a id="b115"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig04.svg)

<a id="b116"></a>

<strong>21.</strong> 阈值门表示一个布尔函数。求下图所示阈值门表示的布尔函数的一个布尔表达式。

[答案](dm-answers-12.md#b118)

<a id="b117"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig05.svg)

<a id="b118"></a>

<strong>22.</strong> 能由阈值门表示的布尔函数称为阈值函数。证明下列各函数都是阈值函数。

[题解](dm-sup-12-supp.md#b22)

<a id="b119"></a>

<strong>a)</strong> $F(x)=\overline{x}$

<a id="b120"></a>

<strong>b)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> + <em>y</em>

<a id="b121"></a>

<strong>c)</strong> <em>F</em>(<em>x, y</em>) = <em>xy</em>

<a id="b122"></a>

<strong>d)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> ∣ <em>y</em>

<a id="b123"></a>

<strong>e)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> ↓ <em>y</em>

<a id="b124"></a>

<strong>f)</strong> <em>F</em>(<em>x, y, z</em>) = <em>x</em> + <em>yz</em>

<a id="b125"></a>

<strong>g)</strong> <em>F</em>(<em>w, x, y, z</em>) = <em>w</em> + <em>xy</em> + <em>z</em>

<a id="b126"></a>

<strong>h)</strong> <em>F</em>(<em>w, x, y, z</em>) = wxz $+x\overline{y}z$

<a id="b127"></a>

∗23. 证明 <em>F</em>(<em>x, y</em>) = <em>x ⊕ y</em> 不是阈值函数。

[答案](dm-answers-12.md#b119)

<a id="b128"></a>

∗24. 证明 <em>F</em>(<em>w, x, y, z</em>) = <em>wx</em> + <em>yz</em> 不是阈值函数。

[题解](dm-sup-12-supp.md#b31)

<a id="b129"></a>

## 上机项目

<a id="b130"></a>

> 按下列输入和输出要求编写程序。

<a id="b131"></a>

<strong>1.</strong> 给定两个布尔变量 <em>x</em> 和 <em>y</em> 的值，求 <em>x</em> + <em>y</em>, <em>xy</em>, <em>x ⊕ y</em>, <em>x</em> ∣ <em>y</em> 和 <em>x</em> ↓ <em>y</em> 的值。

<a id="b132"></a>

<strong>2.</strong> 列表给出全部 256 个三元布尔函数的各个取值。

<a id="b133"></a>

<strong>3.</strong> 给定一个 <em>n</em> 元布尔函数的各个取值，其中 <em>n</em> 为正整数，构造该函数的积之和展开式。

<a id="b134"></a>

<strong>4.</strong> 给定一个布尔函数的值表，只用运算符 ⋅ 和  ¯ 表示该函数。

<a id="b135"></a>

<strong>5.</strong> 给定一个布尔函数的值表，只用运算符 + 和  ¯ 表示该函数。

<a id="b136"></a>

∗6. 给定一个布尔函数的值表，只用运算符 | 表示该函数。

<a id="b137"></a>

∗7. 给定一个布尔函数的值表，只用运算符 ↓ 表示该函数。

<a id="b138"></a>

<strong>8.</strong> 给定一个三元布尔函数的值表，构造它的卡诺图。

<a id="b139"></a>

<strong>9.</strong> 给定一个四元布尔函数的值表，构造它的卡诺图。

<a id="b140"></a>

∗∗10. 给定一个布尔函数的值表，用奎因–麦克拉斯基法求该函数的一个最简积之和表示。

<a id="b141"></a>

<strong>11.</strong> 给定一个阈值门的阈值和一组权重，以及输入的 <em>n</em> 个布尔变量的值，确定这个门的输出。

<a id="b142"></a>

<strong>12.</strong> 给定正整数 <em>n</em>，随机构造一个具有析取范式的 <em>n</em> 元布尔表达式。

<a id="b143"></a>

## 计算与探索

<a id="b144"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b145"></a>

<strong>1.</strong> 计算七元、八元、九元和十元布尔函数的个数。

<a id="b146"></a>

<strong>2.</strong> 列出三元布尔函数表。

<a id="b147"></a>

<strong>3.</strong> 列出四元布尔函数表。

<a id="b148"></a>

<strong>4.</strong> 只用与非运算符表示每个不同的三元析取范式布尔表达式，并尽量减少与非运算符的用量。最多需要多少个与非运算符？

<a id="b149"></a>

<strong>5.</strong> 只用或非运算符表示每个不同的四元析取范式布尔表达式，并尽量减少或非运算符的用量。最多需要多少个或非运算符？

<a id="b150"></a>

<strong>6.</strong> 随机生成 10 个不同的四元布尔表达式，求利用奎因–麦克拉斯基法将它们最小化所需的平均步数。

<a id="b151"></a>

<strong>7.</strong> 随机生成 10 个不同的五元布尔表达式，求利用奎因–麦克拉斯基法将它们最小化所需的平均步数。

<a id="b152"></a>

## 写作项目

<a id="b153"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b154"></a>

<strong>1.</strong> 介绍几种早期为解决逻辑问题而设计的机器，例如斯坦霍普演示器、杰文斯逻辑机和马昆德机。

<a id="b155"></a>

<strong>2.</strong> 解释组合电路与时序电路的区别，再说明如何用触发器构造时序电路。

<a id="b156"></a>

<strong>3.</strong> 给出移位寄存器的定义，讨论它的用途。说明怎样用触发器和逻辑门构造移位寄存器。

<a id="b157"></a>

<strong>4.</strong> 说明如何用逻辑门构造乘法器。

<a id="b158"></a>

<strong>5.</strong> 了解逻辑门在物理上是如何构造的。讨论构造电路时是否使用与非门和或非门。

<a id="b159"></a>

<strong>6.</strong> 说明如何用依赖关系记法描述复杂的开关电路。

<a id="b160"></a>

<strong>7.</strong> 介绍如何用多路复用器构造开关电路。

<a id="b161"></a>

<strong>8.</strong> 说明用阈值门构造开关电路的优点。用阈值门构造半加器和全加器来说明这一点。

<a id="b162"></a>

<strong>9.</strong> 介绍无冒险开关电路的概念，并给出设计这类电路时采用的若干原则。

<a id="b163"></a>

<strong>10.</strong> 说明如何用卡诺图将六元函数最小化。

<a id="b164"></a>

<strong>11.</strong> 讨论 Espresso 等较新的布尔函数最小化方法所采用的思想。说明这些方法如何帮助解决变量数多达 25 个的最小化问题。

<a id="b165"></a>

<strong>12.</strong> 说明什么是 <em>n</em> 元布尔函数的函数分解，并讨论如何将布尔函数分解为若干个变量较少的布尔函数的复合。
