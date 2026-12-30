# 第 9 章补充练习

原版第 25–27 页 · [English](../en/dm-sup-9-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 每个小题中都构造一个满足条件的最简单的关系。

[原题](dm-9-review.md#b124)

<a id="b1"></a>

<strong>a)</strong>

$$
\{ (a, a), (b, b), (c, c), (a, b), (b, a), (b, c), (c, b), (d, d)\}
$$

<strong>b)</strong>

$$
\emptyset
$$

<strong>c)</strong>

$$
\{ (a, b), (b, c)\}
$$

<a id="b2"></a>

<strong>d)</strong>

$$
\{ (a, a), (b, b), (c, c), (a, b), (b, a), (c, a), (c, b), (d, d)\}
$$

<strong>e)</strong>

$$
\{ (a, b), (b, a), (c, c), (c, a)\}
$$

<a id="b3"></a>

<strong>4.</strong> 假设 R<sub>1</sub> ⊆ R<sub>2</sub> 且 R<sub>2</sub> 是反对称的。必须证明 R<sub>1</sub> 也是反对称的。设 (a, b) ∈ R<sub>1</sub> 且 (b, a) ∈ R<sub>1</sub>。由于这两个有序对也都在 R<sub>2</sub> 中，可知 a = b，即得所证。

[原题](dm-9-review.md#b131)

<a id="b4"></a>

<strong>6.</strong> 由于对所有 a ∈ A 都有 (a, a) ∈ R<sub>1</sub> 且 (a, a) ∈ R<sub>2</sub>，可得对所有 a ∈ A 都有 (a, a) ∉ R<sub>1</sub> ⊕ R<sub>2</sub>。

[原题](dm-9-review.md#b133)

<a id="b5"></a>

<strong>8.</strong> 在这个假设下，R̅ 也必定是对称的，因为若 (a, b) ∈ R̅，则 (a, b) ∉ R，从而 (b, a) 也不可能属于 R（由以下关系的对称性可知，这个关系为 R)；换言之，(b, a) 也属于 R̅。

[原题](dm-9-review.md#b135)

<a id="b6"></a>

<strong>10.</strong> 先假设 R 是自反且循环的。需要证明 R 是对称且传递的。设 (a, b) ∈ R。由于还有 (b, b) ∈ R，由循环性得 (b, a) ∈ R，这就证明了对称性。现在，若 (a, b) ∈ R 且 (b, c) ∈ R，则由循环性得 (c, a) ∈ R，再由对称性得 (a, c) ∈ R，故 R 是传递的。反过来，由传递性和对称性可立即推出循环性，因此每个等价关系都是自反且循环的。

[原题](dm-9-review.md#b137)

<a id="b7"></a>

<strong>12.</strong> 第一个关系中的主键未必是连接所得关系中的主键。设第一个关系含有有序对 (约翰, 男孩) 和 (玛丽, 女孩)，第二个关系含有有序对 (男孩, 虚荣)、(女孩, 擅长运动) 和 (女孩, 聪明)。显然，姓名是第一个关系的主键。若按性别列进行连接，得到的关系含有 (约翰, 男孩, 虚荣)、(玛丽, 女孩, 擅长运动) 和 (玛丽, 女孩, 聪明)。在这个关系中，姓名不是主键。

[原题](dm-9-review.md#b139)

<a id="b8"></a>

<strong>14. a)</strong> 两位数学家在 R<sup>2</sup> 下有关系，当且仅当存在某位数学家 c，使得这两人都曾分别与这位数学家合写过论文。

[原题](dm-9-review.md#b141)

<a id="b9"></a>

<strong>b)</strong> 若存在有限的数学家序列 a = c<sub>0</sub>, c<sub>1</sub>, c<sub>2</sub>，. . . , c<sub>m−1</sub>, c<sub>m</sub> = b，其中 m ≥ 1，且对从 1 到 m 的每个 i，数学家 c<sub>i</sub> 都曾与数学家 c<sub>i−1</sub> 合写过论文，则这两位数学家在 R<sup>∗</sup> 下有关系。

<a id="b10"></a>

<strong>c)</strong> 若在 R 中存在从 a 到埃尔德什的路径，则 a 的埃尔德什数就是这样的最短路径的长度。（有些数学家没有埃尔德什数。）

<a id="b11"></a>

<strong>16.</strong> 假设这里的调用指可能发生的调用，即若子程序 <strong>P</strong> 在执行期间有可能调用 <strong>Q</strong>，则子程序 <strong>P</strong> 与子程序 <strong>Q</strong> 有关系（换言之，调用 <strong>Q</strong> 是下列子程序中的一个步骤，该子程序为 <strong>P</strong> )。否则，本题就没有明确的定义，因为实际调用无法预先确定，它们取决于程序执行时的实际情况。

[原题](dm-9-review.md#b147)

<a id="b12"></a>

<strong>a)</strong> 设 <strong>P</strong> 和 <strong>Q</strong> 为子程序。则 <strong>P</strong> 与 <strong>Q</strong> 在 R 的传递闭包下有关系，当且仅当在 <strong>P</strong> 的某次调用尚未结束时，<strong>Q</strong> 有可能在某一时刻被调用。

<a id="b13"></a>

<strong>b)</strong> 这样的例程通常称为递归例程，即 <strong>P</strong> 的一次调用尚未结束时，它就有可能再次被调用。

<a id="b14"></a>

<strong>c)</strong> 任意关系的传递闭包的自反闭包，就是在传递闭包（见 (a) 小题）中添加所有自环所得的关系。

<a id="b15"></a>

<strong>18.</strong> 可以用符号运算证明这一点，因为一个关系的对称闭包就是该关系与其逆关系的并。因此有 (R ∪ S) ∪ (R ∪ S)<sup>−1</sup> = R ∪ S ∪ R<sup>−1</sup> ∪ S<sup>−1</sup> = (R ∪ R<sup>−1</sup>) ∪ (S ∪ S<sup>−1</sup>)。

[原题](dm-9-review.md#b151)

<a id="b16"></a>

<strong>20. a)</strong> 在[第 9.5 节](dm-9-5.md)[练习 9](dm-9-5.md#b124) 中，令 f(x) 为 x 出生时所属的黄道星座，可知这是等价关系。

[原题](dm-9-review.md#b153)

<a id="b17"></a>

<strong>b)</strong> 在[第 9.5 节](dm-9-5.md)[练习 9](dm-9-5.md#b124) 中，令 f(x) 为 x 的出生年份，可知这是等价关系。

<a id="b18"></a>

<strong>c)</strong> 这不是等价关系（它不具有传递性）。

<a id="b19"></a>

<strong>22.</strong> 由于 x − x = 0 ∈ <strong>Q</strong>，这个关系是自反的。为说明它是对称的，设 x − y ∈ <strong>Q</strong>。则 y − x = −(x − y) 仍是有理数。对于传递性，若 x − y ∈ <strong>Q</strong> 且 y − z ∈ <strong>Q</strong>，则二者之和即 x − z 也是有理数（有理数集对加法封闭）。1 和 1/2 的等价类都是有理数集。π 的等价类是与 π 相差一个有理数的所有实数组成的集合，换言之，就是 { π + r | r ∈ <strong>Q</strong> }。

[原题](dm-9-review.md#b158)

<a id="b20"></a>

<strong>24.</strong> 对 R 先取自反闭包，再取对称闭包，最后取传递闭包，记结果为 S。由[练习 23](dm-9-4.md#b169) 可知，见 §9.4, S 是对称的。由于它显然也是传递且自反的，S 就是等价关系。再者，从 R 得到 S 时加入的每个元素都是为保证自反性、对称性或传递性而必须加入的，因此 S 是包含 R 的最小等价关系。

[原题](dm-9-review.md#b165)

<a id="b21"></a>

<strong>26.</strong> 由以下两个事实可得此结论：两个划分之间有细化关系，当且仅当它们对应的等价关系之间有 ⊆ 关系（[第 9.5 节](dm-9-5.md)[练习 54](dm-9-5.md#b237)）；而 ⊆ 是任意集合族上的偏序。

[原题](dm-9-review.md#b167)

<a id="b22"></a>

<strong>28.</strong> 链的子集仍是链，因此只列出极大链。

[原题](dm-9-review.md#b171)

<a id="b23"></a>

<strong>a)</strong> {a, b, c} 和 {a, b, d} b) {a, b, e}, {a, b, d} 和 {a, c, d}

<a id="b24"></a>

<strong>c)</strong> 这里有 9 条极大链，每条都由顶行的一个元素、中间的元素和底行的一个元素组成。

<a id="b25"></a>

<strong>30.</strong> 顶点排成三列，同一列中的任意两个顶点显然可比。因此最大的反链至多含有三个元素。这样的一条反链是 {a, b, c}。

[原题](dm-9-review.md#b173)

<a id="b26"></a>

<strong>32.</strong> 这个结果称为狄尔沃思定理。证明可参见 Béla Bollobás 的《图论》（Springer-Verlag，1979 年）第 58 页。

[原题](dm-9-review.md#b175)

<a id="b27"></a>

<strong>34.</strong> 设 x 是 S 中的一个极小元素。则前提 ∀y(y ≺ x → P(y)) 空真，所以结论 P(x) 为真，这正是所要证明的。

[原题](dm-9-review.md#b178)

<a id="b28"></a>

<strong>36.</strong> 自反性指的是 f 是 O(f)。在大 <em>O</em> 关系的定义中取 C = 1 和 k = 1 即可，这显然成立。传递性已在[第 3.2 节](dm-3-2.md)[练习 17](dm-3-2.md#b220) 中证明。

[原题](dm-9-review.md#b181)

<a id="b29"></a>

<strong>38.</strong> 练习 37 已经证明，只要 R 是集合 A 上的拟序，R ∩ R<sup>−1</sup> 就是等价关系。因此，讨论 R ∩ R<sup>−1</sup> 的等价类是有意义的，而且从关系 S 的表达形式来看，它具有良好定义。要证明 S 是偏序，必须证明它是自反的、反对称的和传递的。对于第一条性质，需要证明 (C, C) 属于 S，即存在元素 c ∈ C 和 d ∈ C 使 (c, d) 属于 R。根据等价类的定义，C 非空，故取 C 中的任意元素 c，并令 d = c。则由 R 的自反性可得 (c, c) 属于 R。接下来，对于反对称性，假设 (C, D) 和 (D, C) 都属于 S，必须证明 C = D。已知存在某些 c ∈ C 和 d ∈ D 使 (c, d) 属于 R，并且存在某些 d<sup>′</sup> ∈ D 和 c<sup>′</sup> ∈ C 使 (d<sup>′</sup>, c<sup>′</sup>) 属于 R。如果能证明 (c, d) 也属于 R<sup>−1</sup>，就可以知道 c 和 d 属于 R ∩ R<sup>′</sup> 的同一等价类，进而得到 C = D。为此，需要证明 (d, c) 属于 R。由于 d 和 d<sup>′</sup> 在同一个等价类中，可知 (d, d<sup>′</sup>) 属于 R；前面已经提到 (d<sup>′</sup>, c<sup>′</sup>) 属于 R；又由于 c<sup>′</sup> 和 c 在同一个等价类中，可知 (c<sup>′</sup>, c) 属于 R。 三次应用 R 的传递性，断定 (d, c) 属于 R，即得所证。

[原题](dm-9-review.md#b183)

<a id="b30"></a>

最后，为了证明 S 的传递性，必须证明若 (C, D) 属于 S，且 (D, E) 属于 S，则 (C, E) 属于 S。由假设可知，存在某些 c ∈ C 和 d ∈ D 使 (c, d) 属于 R，并且存在某些 d<sup>′</sup> ∈ D 和 e ∈ E 使 (d<sup>′</sup>, e) 属于 R。如上一段所述，可知 (d, d<sup>′</sup>) 属于 R。因此，三次应用 R 的传递性可得 (c, e) 属于 R。证毕。

<a id="b31"></a>

<strong>40.</strong> 由练习 39 的 (c) 小题基本上一步就能推出这个结论。设 x ∨ y = y。则由第一吸收律得 x = x∧(x∨y) = x∧y。反过来，若 x∧y = x，则由第二吸收律（交换 x 和 y 的角色）得 y = y ∨ (x ∧ y) = y ∨ x.（当然，这里也用了交换律。）

[原题](dm-9-review.md#b190)

<a id="b32"></a>

<strong>42.</strong> 由[第 9.6 节](dm-9-6.md)[练习 51](dm-9-6.md#b307) 可知，每个有限格都有最小元和最大元。这两个元素分别就是本题前的说明中讨论的 0 和 1。

[原题](dm-9-review.md#b197)

<a id="b33"></a>

<strong>44.</strong> 由[第 9.6 节](dm-9-6.md)[例 24](dm-9-6.md#b112) 可知，这个格中的交和并分别为 ∩ 和 ∪。由[第 2.2 节](dm-2-2.md)（见[表 1](dm-2-2.md#b52)）可知，这两种运算彼此满足分配律。无须再证。

[原题](dm-9-review.md#b200)

<a id="b34"></a>

<strong>46.</strong> 下面给出一个例子。读者可以画出哈斯图，以便更直观地理解。格中的元素为 0, 1, a, b, c, d 和 e。各个关系为：0 先于所有其他元素，所有其他元素先于 1，b, d 和 e 先于 c，b 先于 a。则 d 和 e 都是 a 的补元，但 b 没有补元（因为 b ∨ x ≠ 1，除非 x = 1)。

[原题](dm-9-review.md#b203)

<a id="b35"></a>

<strong>48.</strong> 通过符号运算可以证明这一点。假设 a 和 b 都是 x 的补元。这意味着 x∨a = 1, x∧a = 0, x∨b = 1 且 x∧b = 0。利用练习 39、41 以及练习 43 前的说明中的各个恒等式，得到 a = a∧1 = a∧(x∨b) = (a∧x)∨(a∧b) = 0∨(a∧b) = a∧b。同理也可证明 b = a ∧ b。由相等关系的传递性得 a = b。

[原题](dm-9-review.md#b205)

<a id="b36"></a>

<strong>50.</strong> 事实上，在所有有限博弈中，总有一方拥有必胜策略。画出博弈树并自下而上进行分析，就能看出这一点，如[第 11.2 节](dm-11-2.md)所示。这里可以证明先手拥有必胜策略。我们用反证法证明。

[原题](dm-9-review.md#b208)

<a id="b37"></a>

根据上面的说明，若先手没有必胜策略，则后手有。特别地，若先手第一步选取 b，则后手有必胜的应对方式和策略。假设 c 是后手这一必胜策略的第一步。但由于 c ⪯ b，如果先手第一步就选取 c，那么接下来的博弈可以完全照着先手先选 b、后手再选 c 的情形进行（因为选取 c 时元素 b 反正也会被移除）。因此，先手可以采用后手本来会采用的策略取胜。这就产生了矛盾，因为双方不可能同时拥有必胜策略。因此，先手没有必胜策略的假设有误，故先手确实拥有必胜策略。
