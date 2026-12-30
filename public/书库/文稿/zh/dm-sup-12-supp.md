# 第 12 章补充练习

原版第 15–16 页 · [English](../en/dm-sup-12-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 若 z = 0，则方程变成真命题 0 = 0，与 x 和 y 的取值无关。因此答案是否定的。

[原题](dm-12-review.md#b61)

<a id="b1"></a>

<strong>b)</strong> 这与 (a) 部分对偶，所以答案仍是否定的（这次取 z = 1）。

<a id="b2"></a>

<strong>c)</strong> 这里答案是肯定的。把这个等式的两边分别与 z 作异或运算，由于 z ⊕ z = 0，且对所有 s 都有 s ⊕ 0 = s，等式就化简为 x = y。

<a id="b3"></a>

<strong>d)</strong> 若取 z = 1，则两边都等于 0，所以答案是否定的。

<a id="b4"></a>

<strong>e)</strong> 这与 (d) 部分对偶，所以答案仍是否定的。

<a id="b5"></a>

<strong>4.</strong> 一个简单的例子是函数 F(x, y, z) = x。事实上，$\overline{F(\overline{x},\overline{y},\overline{z})}=\overline{\overline{x}}=x=F(x,y,z)$。

[原题](dm-12-review.md#b74)

<a id="b6"></a>

<strong>6. a)</strong> 只要 x = 1，x + y 就一定等于 1，所以 F ≤ G。反向的关系显然不成立，因为可以取 x = 0 且 y = 1。

[原题](dm-12-review.md#b77)

<a id="b7"></a>

<strong>b)</strong> 若 G(x, y) = 1，则必有 x = y = 1，因而 F(x, y) = 1 + 1 = 1。所以 G ≤ F。由于可以取 x = 1 且 y = 0，故 F ≤ G 不成立。

<a id="b8"></a>

<strong>c)</strong> F ≤ G 和 G ≤ F 都不成立。对于前者，取 x = y = 0 即可；对于后者，取 x = y = 1 即可。

<a id="b9"></a>

<strong>8.</strong> 先假设 F + G ≤ H。要证明 F ≤ H 和 G ≤ H。由对称性，只需证明 F ≤ H。为此，假设 F(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1，则显然也有 (F + G)(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1。现在根据已知条件 F + G ≤ H，可得 H(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1，正如所要证明的。

[原题](dm-12-review.md#b84)

<a id="b10"></a>

反过来，假设 F ≤ H 且 G ≤ H。要证明 F + G ≤ H。设 (F + G)(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1，这意味着 F(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1 或 G(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1。无论哪种情况，由假设都可以推出 H(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1，证毕。

<a id="b11"></a>

<strong>10.</strong> 图形是一个 4 维立方体。

[原题](dm-12-review.md#b86)

<a id="b12"></a>

![Diagram · Supplementary Exercises for Chapter 12 · p. 15](../../assets/dm-sup/16-015-002.svg)

<a id="b13"></a>

<strong>12.</strong> 由定义显然可知，值为 1 当且仅当 x 和 y 都为 1，或 x 和 y 都为 0。这正是 x y + x̅ y̅ 所表达的意思，所以恒等式成立。

[原题](dm-12-review.md#b92)

<a id="b14"></a>

<strong>14. a)</strong> 分别考察 x = 0 和 x = 1 两种情形下的定义，就能看出这一点。

[原题](dm-12-review.md#b94)

<a id="b15"></a>

<strong>b)</strong> 分别考察 x = 0 和 x = 1 两种情形下的定义，就能看出这一点。

<a id="b16"></a>

<strong>c)</strong> 从定义的对称性就能看出这一点。

<a id="b17"></a>

<strong>16.</strong> 它不具有功能完备性。只含 x 和这个运算符的每个表达式在 x = 1 时都必须取值 1，所以不能只用这个运算符得到 x̅。

[原题](dm-12-review.md#b99)

<a id="b18"></a>

<strong>18. a)</strong> 第一个异或门的输入为 x̅ 和 y，所以输出为 x̅ ⊕ y。因此整个电路的输出为 (x̅ ⊕ y) ⊕ x。注意，根据 ⊕ 的性质，可将其化简为 1 ⊕ y = y̅。

[原题](dm-12-review.md#b107)

<a id="b19"></a>

<strong>b)</strong> 这与 (a) 部分类似。答案为 ((x ⊕ y) ⊕ (x̅ ⊕ z)) ⊕ (y̅ ⊕ z̅)，化简后为 1。

<a id="b20"></a>

<strong>20.</strong> 使用四个与门，将它们的输出接入一个或门。

[原题](dm-12-review.md#b113)

<a id="b21"></a>

![Diagram · Supplementary Exercises for Chapter 12 · p. 16](../../assets/dm-sup/16-016-002.svg)

<a id="b22"></a>

<strong>22.</strong> 每种情形都要给出各个权及阈值。

[原题](dm-12-review.md#b118)

<a id="b23"></a>

<strong>a)</strong> 设 x 的权为 −1，阈值为 −1/2。若 x = 1，则所得的值为 −1，不大于阈值；若 x = 0，则所得的值为 0，大于阈值。因此所得的值大于阈值当且仅当 x̅ = 1。

<a id="b24"></a>

<strong>b)</strong> 可以将 x 和 y 的权都取为 1，阈值取为 1/2。这样，加权和大于阈值当且仅当 x = 1 或 y = 1，正合要求。

<a id="b25"></a>

<strong>c)</strong> 可以将 x 和 y 的权都取为 1，阈值取为 3/2。这样，加权和大于阈值当且仅当 x = y = 1，正合要求。

<a id="b26"></a>

<strong>d)</strong> 可以将 x 和 y 的权都取为 −1，阈值取为 −3/2。这样，加权和大于阈值当且仅当 x = 0 或 y = 0，正合要求。

<a id="b27"></a>

<strong>e)</strong> 可以将 x 和 y 的权都取为 −1，阈值取为 −1/2。这样，加权和大于阈值当且仅当 x = y = 0，正合要求。

<a id="b28"></a>

<strong>f)</strong> 在这种情形下，可以将 x 的权取为 2，y 和 z 的权都取为 1。阈值为 3/2。要使加权和大于阈值，就需要 x = 1 或 y = z = 1，这恰好是使 x + yz 的值为 1 所需的条件。

<a id="b29"></a>

<strong>g)</strong> 这与 (f) 部分类似。将 w, x, y 和 z 的权分别取为 2、1、1 和 2，阈值取为 3/2。

<a id="b30"></a>

<strong>h)</strong> 注意，这个函数等价于 xz(w + y̅)。因此要选择适当的权和阈值，使得要超过阈值，不仅需要 x 和 z 都为 1，还需要 w = 1 或 y = 0。稍加思考便可看出，若阈值为 9/4，只要将 x 和 z 的权都取为 1，w 的权取为 1/2，y 的权取为 −1/2，就能满足要求。

<a id="b31"></a>

<strong>24.</strong> 用反证法证明，假设这是一个阈值函数。设 w、x, y 和 z 的权分别为 a, b, c 和 d，阈值为 T。由于 w = x = 1 且 y = z = 0 时函数值为 1，必须有 a + b ≥ T。同理，必须有 c + d ≥ T。另一方面，由于 w = y = 1 且 x = z = 0 时函数值为 0，必须有 a + c &lt; T。同理，必须有 b + d &lt; T。将前两个不等式相加，得到 a + b + c + d ≥ 2T；将后两个不等式相加，得到 a + b + c + d &lt; 2T。这一矛盾说明 wx + yz 不是阈值函数。

[原题](dm-12-review.md#b128)
