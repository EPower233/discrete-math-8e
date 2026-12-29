# 2.2 集合运算

原版第 4–9 页 · [English](../en/dm-sup-2-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> A ∩ B b) A ∩ B̅，即 A − B c) A ∪ B d) A̅ ∪ B̅

[原题](dm-2-2.md#b173)

<a id="b1"></a>

<strong>4.</strong> 注意 A ⊆ B。

[原题](dm-2-2.md#b183)

<a id="b2"></a>

<strong>a)</strong>

$$
\{ a, b, c, d, e, f, g, h\} = B
$$

<strong>b)</strong>

$$
\{ a, b, c, d, e\} = A
$$

<a id="b3"></a>

<strong>c)</strong> A 中没有不属于 B 的元素，所以答案是 ∅。d) {f, g, h}

<a id="b4"></a>

<strong>6. a)</strong>

$$
A \cup \emptyset = \{ x | x \in A \lor x \in \emptyset \} = \{ x | x \in A \lor \mathbf{F} \} = \{ x | x \in A \} = A
$$

[原题](dm-2-2.md#b190)

<a id="b5"></a>

<strong>b)</strong>

$$
A \cap U = \{ x | x \in A \land x \in U \} = \{ x | x \in A \land \mathbf{T} \} = \{ x | x \in A \} = A
$$

<a id="b6"></a>

<strong>8. a)</strong>

$$
A \cup A = \{ x | x \in A \lor x \in A \} = \{ x | x \in A \} = A
$$

[原题](dm-2-2.md#b196)

<a id="b7"></a>

<strong>b)</strong>

$$
A \cap A = \{ x | x \in A \land x \in A \} = \{ x | x \in A \} = A
$$

<a id="b8"></a>

<strong>10. a)</strong>

$$
A - \emptyset = \{ x | x \in A \land x \notin \emptyset \} = \{ x | x \in A \land \mathbf{T} \} = \{ x | x \in A \} = A
$$

[原题](dm-2-2.md#b202)

<a id="b9"></a>

<strong>b)</strong>

$$
\emptyset - A = \{ x | x \in \emptyset \land x \notin A \} = \{ x | \mathbf{F} \land x \notin A \} = \{ x | \mathbf{F} \} = \emptyset
$$

<a id="b10"></a>

<strong>12.</strong> 我们通过证明两个集合互为子集来证明它们相等。假设 x ∈ A ∪ (A ∩ B)。根据并集的定义，x ∈ A 或 x ∈ A ∩ B。在前一种情形下，x ∈ A。在后一种情形下，根据交集的定义，x ∈ A 且 x ∈ B。因此无论哪种情形，都有 x ∈ A，从而证明了左边是右边的子集。反过来，设 x ∈ A。根据并集的定义，也有 x ∈ A ∪ (A ∩ B)。这就证明了右边是左边的子集。

[原题](dm-2-2.md#b208)

<a id="b11"></a>

<strong>14.</strong> 由于 A = (A − B) ∪ (A ∩ B)，可得 A = {1, 5, 7, 8} ∪ {3, 6, 9} = {1, 3, 5, 6, 7, 8, 9}。同理，B = (B − A) ∪ (A ∩ B) = {2, 10} ∪ {3, 6, 9} = {2, 3, 6, 9, 10}。

[原题](dm-2-2.md#b210)

<a id="b12"></a>

<strong>16. a)</strong> 若 x 属于 A ∩ B，则它必属于 A（根据交集的定义）。

[原题](dm-2-2.md#b214)

<a id="b13"></a>

<strong>b)</strong> 若 x 属于 A，则它必属于 A ∪ B（根据并集的定义）。

<a id="b14"></a>

<strong>c)</strong> 若 x 属于 A − B，则它必属于 A（根据差集的定义）。

<a id="b15"></a>

<strong>d)</strong> 若 x ∈ A，则 x ∉ B − A。因此 A ∩ (B − A) 中不可能有任何元素，故 A ∩ (B − A) = ∅。

<a id="b16"></a>

<strong>e)</strong> 左边恰由这样一些对象组成，它们或者属于 A，或者属于 B 但不属于 A。换言之，它们属于 A 或 B（当然也可以同时属于两者）。这正是右边集合的定义。

<a id="b17"></a>

<strong>18.</strong>

[原题](dm-2-2.md#b221)

<a id="b18"></a>

![Diagram · 2.2 Set Operations · p. 4](../../assets/dm-sup/06-004-012.svg)

<a id="b19"></a>

<strong>20. a)</strong> 假设 x ∈ A ∪ B。则 x ∈ A 或 x ∈ B。无论哪种情形，显然都有 x ∈ A ∪ B ∪ C。这就证明了所需的包含关系。

[原题](dm-2-2.md#b227)

<a id="b20"></a>

<strong>b)</strong> 假设 x ∈ A ∩ B ∩ C。那么 x 同时属于这三个集合。特别地，它既属于 A 又属于 B，因此属于 A ∩ B，符合要求。

<a id="b21"></a>

<strong>c)</strong> 设 x ∈ (A − B) − C。则 x 属于 A − B 但不属于 C。由于 x ∈ A − B，可知 x ∈ A（还知道 x ∉ B，不过这里用不到）。既然已知 x ∈ A 但 x ∉ C，就证明了 x ∈ A − C。

<a id="b22"></a>

<strong>d)</strong> 要证明左边的集合为空集，只需假设 x 是其中一个元素，并导出矛盾，从而表明这样的 x 不存在。为此假设 x ∈ (A−C)∩(C −B)。则 x ∈ A − C 且 x ∈ C − B。由定义，第一个陈述蕴含 x ∉ C，而第二个陈述蕴含 x ∈ C。这是不可能的，反证完毕。

<a id="b23"></a>

<strong>e)</strong> 要证明两个集合相等，必须证明它们互相包含。为证明 (B −A)∪(C −A) ⊆ (B ∪ C) − A，设 x ∈ (B − A) ∪ (C − A)。则 x ∈ (B − A) 或 x ∈ (C − A)。不失一般性，假设前一种情形成立（后一种情形的证明完全类似）。则 x ∈ B 且 x ∉ A。由第一个断言得 x ∈ B ∪C。因此可以断定 x ∈ (B ∪C)−A，即得所证。反过来，为证明 (B ∪ C) − A ⊆ (B − A) ∪ (C − A)，设 x ∈ (B ∪ C) − A。这意味着 x ∈ (B ∪ C) 且 x ∉ A。第一个断言表明 x ∈ B 或 x ∈ C。因此 x ∈ B − A 或 x ∈ C − A。无论哪种情形，都有 x ∈ (B − A) ∪ (C − A).（也可以用维恩图证明，说明两边表示相同的区域。）

<a id="b24"></a>

<strong>22. a)</strong> 总有 B ⊆ A ∪ B，所以只需证明 A ∪ B ⊆ B。事实上，若 x ∈ A ∪ B，则或者 x ∈ A，此时有 x ∈ B（因为已知 A ⊆ B），或者 x ∈ B。两种情形下都有 x ∈ B。

[原题](dm-2-2.md#b236)

<a id="b25"></a>

<strong>b)</strong> 总有 A ∩ B ⊆ A，所以只需证明 A ⊆ A ∩ B。事实上，若 x ∈ A，则也有 x ∈ B（因为已知 A ⊆ B），故 x ∈ A ∩ B。

<a id="b26"></a>

<strong>24.</strong> 先证明左边的每个元素也必属于右边。若 x ∈ A∩(B∩C)，则 x 必须既属于 A 又属于 B ∩ C。于是 x 必须同时属于 A、B 和 C。由于 x 同时属于 A 和 B，可得 x ∈ A∩B。结合 x ∈ C 这一事实可得 x ∈ (A∩B)∩C，符合要求。另一个方向的论证（若 x ∈ (A ∩ B) ∩ C，则 x 必属于 A ∩ (B ∩ C)) 几乎完全相同。

[原题](dm-2-2.md#b240)

<a id="b27"></a>

<strong>26.</strong> 先设 x 属于左边的集合。则 x 必定属于 A，但既不属于 B 也不属于 C。因此 x ∈ A − C，但 x ∉ B − C，故 x 属于右边的集合。再设 x 属于右边的集合。则 x 必定属于 A − C 而不属于 B − C。由前者推出 x ∈ A 且 x ∉ C。但此时还必须有 x ∉ B，否则就会有 x ∈ B − C。这样就证明了 x 属于 A，但既不属于 B 也不属于 C，这意味着 x 属于左边的集合。

[原题](dm-2-2.md#b242)

<a id="b28"></a>

<strong>28.</strong> 各图中的阴影部分表示所求集合。

[原题](dm-2-2.md#b248)

<a id="b29"></a>

![Diagram · 2.2 Set Operations · p. 5](../../assets/dm-sup/06-005-009.svg)

<a id="b30"></a>

<strong>30.</strong> 下面是一个可表示四个集合的文氏图。注意，图中的集合 A 和 B 都不是凸集。我们给集合 A 涂上了阴影。注意，16 种不同的组合各有一个对应的区域。

[原题](dm-2-2.md#b256)

<a id="b31"></a>

![Diagram · 2.2 Set Operations · p. 6](../../assets/dm-sup/06-006-001.svg)

<a id="b32"></a>

现在可以给本题各表达式所对应的区域涂上阴影了。

<a id="b33"></a>

![Diagram · 2.2 Set Operations · p. 6](../../assets/dm-sup/06-006-002.svg)

<a id="b34"></a>

<strong>c)</strong>

<a id="b35"></a>

![Diagram · 2.2 Set Operations · p. 6](../../assets/dm-sup/06-006-003.svg)

<a id="b36"></a>

<strong>32. a)</strong> 不能断定 A = B。例如，只要 A 和 B 都是 C 的子集，这个等式就总是成立，而 A 未必等于 B。

[原题](dm-2-2.md#b266)

<a id="b37"></a>

<strong>b)</strong> 不能断定 A = B，例如可令 C = ∅。

<a id="b38"></a>

<strong>c)</strong> 现在将这两个条件结合起来，可以断定 A = B。由对称性，只需证明 A ⊆ B。设 x ∈ A。分两种情形。若 x ∈ C，则 x ∈ A ∩ C = B ∩ C，这就要求 x ∈ B。另一方面，若 x ∉ C，则由于 x ∈ A ∪ C = B ∪ C，必有 x ∈ B。

<a id="b39"></a>

<strong>34.</strong> 根据已知恒等式以及交换律、结合律和吸收律，可得

[原题](dm-2-2.md#b271)

<a id="b40"></a>

$$
(A - B) \cap (B - C) \cap (A - C) = (A \cap \bar{B}) \cap (B \cap \bar{C}) \cap (A \cap \bar{C}) = A \cap (B \cap \bar{B}) \cap \bar{C}.
$$

<a id="b41"></a>

根据补集律，括号中的项为 ∅，故由支配律可知，原式等于 ∅。

<a id="b42"></a>

<strong>36. a)</strong> 设 (x, y) ∈ A × (B ∪ C)，这意味着 x ∈ A，且 y 属于 B 或 C。因此 (x, y) ∈ A × B 或 (x, y) ∈ A × C，故根据并集的定义可得 (x, y) ∈ (A × B) ∪ (A × C)。反过来，设 (x, y) ∈ (A × B) ∪ (A × C)，则 (x, y) ∈ A × B 或 (x, y) ∈ A × C。因此 x ∈ A，且 y ∈ B 或 y ∈ C。由此可得 y ∈ B ∪ C，故 (x, y) ∈ A × (B ∪ C)。

[原题](dm-2-2.md#b273)

<a id="b43"></a>

<strong>b)</strong> 设 (x, y) ∈ A × (B ∩ C)，这意味着 x ∈ A，且 y 同时属于 B 和 C。因此 (x, y) ∈ A×B 且 (x, y) ∈ A×C，故根据交集的定义可得 (x, y) ∈ (A×B)∩(A×C)。反过来，设 (x, y) ∈ (A × B) ∩ (A × C)，则 (x, y) ∈ A × B 和 (x, y) ∈ A × C 同时成立。因此 x ∈ A，且 y ∈ B 和 y ∈ C 同时成立。由此可得 y ∈ B ∩ C，故 (x, y) ∈ A × (B ∩ C)。

<a id="b44"></a>

<strong>38.</strong> 这是恰好属于这两个集合之一的所有元素组成的集合，即 {2, 5}。

[原题](dm-2-2.md#b280)

<a id="b45"></a>

<strong>40.</strong> 如图所示，我们给 A 中不属于 B 的部分和 B 中不属于 A 的部分涂上阴影。

[原题](dm-2-2.md#b282)

<a id="b46"></a>

![Diagram · 2.2 Set Operations · p. 7](../../assets/dm-sup/06-007-001.svg)

<a id="b47"></a>

<strong>42.</strong> 一个对象属于 A 或 B 但不同时属于二者，恰好有两种可能。它可以属于 A 而不属于 B（等价于说它属于 A − B)，也可以属于 B 而不属于 A（等价于说它属于 B − A)。因此，一个元素属于 A ⊕ B 当且仅当它属于 (A − B) ∪ (B − A)。

[原题](dm-2-2.md#b284)

<a id="b48"></a>

<strong>44. a)</strong> 这直接来自对称差定义中的对称性（即可以互换 A 和 B)。

[原题](dm-2-2.md#b290)

<a id="b49"></a>

<strong>b)</strong> 分两个方向证明。为证明 A ⊆ (A ⊕ B) ⊕ B，设 x ∈ A。若 x ∈ B，则 x ∉ A ⊕ B，所以 x 是右边集合中的元素。另一方面，若 x ∉ B，则 x ∈ A ⊕ B，所以 x 同样属于右边的集合。反过来，设 x 是右边集合中的元素。分两种情形。若 x ∉ B，则必有 x ∈ A ⊕ B，从而 x ∈ A。若 x ∈ B，则必有 x ∉ A ⊕ B，而要使这种情况发生（因为 x ∈ B)，唯一的可能就是 x 属于 A。

<a id="b50"></a>

<strong>46.</strong> 这是一个恒等式。两边都由在 A, B 和 C 这些集合中恰好属于奇数个集合的对象组成。

[原题](dm-2-2.md#b294)

<a id="b51"></a>

<strong>48.</strong> 这是一个恒等式。两边都由在 A, B, C 和 D 这些集合中恰好属于奇数个集合的对象组成。

[原题](dm-2-2.md#b296)

<a id="b52"></a>

<strong>50.</strong> 有限集是指元素个数为 k 的集合，其中 k 是某个自然数。假设 A 有 n 个元素，B 有 m 个元素。则 A ∪ B 中的元素个数至多为 n + m（也可能更少，因为 A ∩ B 可能非空）。因此根据定义，A ∪ B 是有限集。

[原题](dm-2-2.md#b298)

<a id="b53"></a>

<strong>52.</strong> 我们按如下步骤计算 A∪B ∪C 的元素个数。先分别计算各集合的元素个数，再相加。这样当然计入了并集的所有元素，但也有重复计数。A ∩ B、A ∩ C 和 B ∩ C 中的每个元素都计了两次。因此要减去这些交集的基数，扣除重复计数的部分。最后，由于 A ∩ B ∩ C 中的元素计了三次又减了三次，这样就多减了一些。为此，要把 A ∩ B ∩ C 的基数加回来。

[原题](dm-2-2.md#b300)

<a id="b54"></a>

<strong>54.</strong> 注意，这些集合是递增的，即 A<sub>1</sub> ⊆ A<sub>2</sub> ⊆ A<sub>3</sub> ⊆ · · ·。因此，从中任取若干集合，它们的并就是其中下标最大的集合，交就是其中下标最小的集合。

[原题](dm-2-2.md#b306)

<a id="b55"></a>

<strong>a)</strong>

$$
A_{n} = \{ . . . , -2, -1, 0, 1, . . . , n\}
$$

<strong>b)</strong>

$$
A_{1} = \{ . . . , -2, -1, 0, 1\}
$$

<a id="b56"></a>

<strong>56. a)</strong> 随着 i 增大，这些集合越来越小，即 · · · ⊂ A<sub>3</sub> ⊂ A<sub>2</sub> ⊂ A<sub>1</sub>。所有集合都是 A<sub>1</sub> 的子集，而后者就是正整数集 <strong>Z</strong><sup>+</sup>。由此可得 $\bigcup _{i=1}^\infty A_i=\mathbf{Z}^+$。每个正整数都至少被一个集合排除在外（事实上被无穷多个集合排除在外），所以 $\bigcap _{i=1}^\infty A_i=\emptyset$。

[原题](dm-2-2.md#b312)

<a id="b57"></a>

<strong>b)</strong> 所有集合都是自然数集 <strong>N</strong>（即非负整数集）的子集。每个集合都包含 0，而每个正整数恰好属于其中一个集合，所以 $\bigcup _{i=1}^\infty A_i=\mathbf{N}$ 且 $\bigcap _{i=1}^\infty A_i=\{0\}$。

<a id="b58"></a>

<strong>c)</strong> 随着 i 增大，这些集合越来越大，即 A<sub>1</sub> ⊂ A<sub>2</sub> ⊂ A<sub>3</sub> · · ·。所有集合都是正实数集 <strong>R</strong><sup>+</sup> 的子集，且每个正实数最终都会被包含在内，所以 $\bigcup _{i=1}^\infty A_i=\mathbf{R}^+$。由于 A<sub>1</sub> 是其余每个集合的子集，因此 $\bigcap _{i=1}^\infty A_i=A_1=(0,1)$（即由 0 与 1 之间的所有实数组成的区间，不含两个端点）。

<a id="b59"></a>

<strong>d)</strong> 这次与 (a) 小题一样，随着 i 增大，这些集合越来越小，即 · · · ⊂ A<sub>3</sub> ⊂ A<sub>2</sub> ⊂ A<sub>1</sub>。由于 A<sub>1</sub> 包含其余所有集合，因此 $\bigcup _{i=1}^\infty A_1=(1,\infty )$（即全体大于 1 的实数）。随着 i 增大，每个数最终都会被排除在外，所以 $\bigcap _{i=1}^\infty A_i=\emptyset$。注意，∞ 不是实数，因此不能写成 $\bigcap _{i=1}^\infty A_i=\{\infty \}$。

> 校注　此处并集的被并集合印作 A₁。按下标 i 和本题其余各式，应写作 Aᵢ。由于 A₁ 包含所有这些集合，并集恰好等于 A₁。

<a id="b60"></a>

<strong>58. a)</strong> 00 1110 0000 <strong>b)</strong> 10 1001 0001 <strong>c)</strong> 01 1100 1110

[原题](dm-2-2.md#b322)

<a id="b61"></a>

<strong>60. a)</strong> 不包含任何元素，所以这是空集。

[原题](dm-2-2.md#b330)

<a id="b62"></a>

<strong>b)</strong> 包含所有元素，所以这是全集。

<a id="b63"></a>

<strong>62.</strong> 将表示这两个集合的比特串按位异或，就得到表示其对称差的比特串，因为我们要选取的是属于两个集合之一但不同时属于二者的元素。

[原题](dm-2-2.md#b334)

<a id="b64"></a>

<strong>64.</strong> 可以对表示这些集合的所有比特串按位做或运算（求并集）或与运算（求交集）。

[原题](dm-2-2.md#b340)

<a id="b65"></a>

<strong>66.</strong> 后继集比原集合多一个元素，即原集合本身。因此答案为 n + 1。

[原题](dm-2-2.md#b347)

<a id="b66"></a>

<strong>68.</strong> 由于这里讨论的是普通集合，并非多重集，本题中的每个集合其实都是 {a}。因此由幂等律可知，(a)、(b)、(c) 和 (d) 都为真，而 (e) 为假，因为 {a} − {a} = ∅。

[原题](dm-2-2.md#b354)

<a id="b67"></a>

<strong>70. a)</strong> 如果两个系共用设备，则每类设备只需按两个系需求量中的较大值配备，因此要求多重集的并 A ∪ B。

[原题](dm-2-2.md#b361)

<a id="b68"></a>

<strong>b)</strong> 对每类设备，两个系都会用到的数量是各自用量中的较小值，因此要求多重集的交 A ∩ B。

<a id="b69"></a>

<strong>c)</strong> 这就是多重集的差 B − A。

<a id="b70"></a>

<strong>d)</strong> 如果不允许共用，那么学校需要购买的每类设备的数量就是两个系用量之和，这就是多重集的和 A + B。

<a id="b71"></a>

<strong>72. a)</strong> 由幂等律立即可得 A ∩ A = A ∪ A = A。

[原题](dm-2-2.md#b372)

<a id="b72"></a>

<strong>b)</strong> 这由交集和并集的交换律立即可得。

<a id="b73"></a>

<strong>c)</strong> 充分性已在本题的 (a) 小题中证明。反过来，若 A ≠ B，则 A ∪ B 必为 A 的真超集，故 |A ∪ B| &gt; |A|，而 |A ∩ B| ≤ |A|，因此 J(A, B) &lt; 1。

<a id="b74"></a>

<strong>d)</strong> 这些结论可由以下事实立即得出。由于 A ∩ B ⊆ A ∪ B，所以 |A ∩ B| ≤ |A ∪ B|。

<a id="b75"></a>

<strong>e)</strong> 先给出几点初步观察，并回顾一些事实。第一，始终假定所有集合都是有限集。第二，注意对于实数 x, y 和 z，若 0 &lt; x ≤ y 且 $z\ge 0,\ \frac{x}{y}\le \frac{x+z}{y+z}$，则 $\frac{x}{y+z}\le \frac{x}{y}$。

<a id="b76"></a>

第三，回顾一下，A ⊕ B 表示集合的对称差，由属于 A 或 B 但不同时属于二者的元素组成。由练习 41 和 42, A ⊕ B = (A ∪ B) − (A ∩ B) = (A − B) ∪ (B − A)。注意，第一个等式意味着 |A ⊕ B| = |A ∪ B| − |A ∩ B|。

<a id="b77"></a>

第四，根据定义，$d_J(A,B)=1-\frac{|A\cap B|}{|A\cup B|}$。把这个差通分写成一个分式，再应用对称差的元素个数公式，就得到 $d_J(A,B)=\frac{|A\oplus B|}{|A\cup B|}$。

<a id="b78"></a>

第五，我们断言 B ⊆ (A ⊕ B) ∪ A。对任意 b ∈ B，考虑 b ∈ A 或 b ∉ A 两种情形。第二种情形下有 b ∈ B−A ⊆ A⊕B。因此在两种情形下都有 b ∈ (A⊕B)∪A。由此可得 |B| ≤ |A⊕B| + |A|。

<a id="b79"></a>

最后一个预备结论是，对于任意有限集 A, B 和 C , |A ⊕ C| ≤ |A ⊕ B| + |B ⊕ C|。为说明这一点，我们将证明 A ⊕ C ⊆ (A ⊕ B) ∪ (B ⊕ C)。设 x ∈ A ⊕ C。不失一般性，可以假设 x ∈ A − C。考虑 x ∈ B 或 x ∉ B 两种情形。若 x ∈ B，由于 x ∉ C，有 x ∈ B − C，从而 x ∈ B ⊕ C。另一种情形是 x ∉ B，此时由于 x ∈ A，有 x ∈ A − B 且 x ∈ A ⊕ B。因此无论哪种情形，都有 x ∈ (A ⊕ B) ∪ (B ⊕ C)，从而得到所需的集合包含关系和不等式。再注意，不等式 |A ⊕ C| ≤ |A ⊕ B| + |B ⊕ C| 蕴含 |A ⊕ B| + |B ⊕ C| − |A ⊕ C| ≥ 0。更换变量还可得到 |B ⊕ C| + |C ⊕ ∅| − |B ⊕ ∅| ≥ 0，即 |B ⊕ C| + |C| − |B| ≥ 0。类似地，|A ⊕ B| + |A| − |B| ≥ 0。

<a id="b80"></a>

现在来证明主要论断，即对于集合 A, B 和 C , d<sub>J</sub>(A, C) ≤ d<sub>J</sub>(A, B) + d<sub>J</sub>(B, C)。

<a id="b81"></a>

|   |   |
| --- | --- |
| $d_J(A,C)=\dfrac{\|A\oplus C\|}{\|A\cup C\|}$ |   |
| $=\dfrac{2\|A\oplus C\|}{2\|A\cup C\|}$ |   |
| $=\dfrac{2\|A\oplus C\|}{\|A\cup C\|+\|A\cup C\|}$ |   |
| $=\dfrac{2\|A\oplus C\|}{\|A\cup C\|+\|A\|+\|C\|-\|A\cap C\|}$ | 由容斥恒等式 |
| $=\dfrac{2\|A\oplus C\|}{\|A\oplus C\|+\|A\|+\|C\|}$ | 由上述第三个结论 |
| $=\dfrac{\|A\oplus C\|+\|A\oplus C\|}{\|A\oplus C\|+\|A\|+\|C\|}$ |   |
| $\le\dfrac{\|A\oplus B\|+\|B\oplus C\|+\|A\oplus C\|}{\|A\oplus C\|+\|A\|+\|C\|}$ | 由最后一个结论 |
| $\le\dfrac{\|A\oplus B\|+\|B\oplus C\|+\|A\oplus C\|+(\|A\oplus B\|+\|B\oplus C\|-\|A\oplus C\|)}{\|A\oplus C\|+\|A\|+\|C\|+(\|A\oplus B\|+\|B\oplus C\|-\|A\oplus C\|)}$ | 由第二个和最后一个结论 |
| $=\dfrac{2\|A\oplus B\|+2\|B\oplus C\|}{\|A\|+\|C\|+\|A\oplus B\|+\|B\oplus C\|}$ |   |
| $=\dfrac{2\|A\oplus B\|}{\|A\|+\|C\|+\|A\oplus B\|+\|B\oplus C\|}+\dfrac{2\|B\oplus C\|}{\|A\|+\|C\|+\|A\oplus B\|+\|B\oplus C\|}$ |   |
| $=\dfrac{2\|A\oplus B\|}{\|A\|+\|B\|+\|A\oplus B\|+\|B\oplus C\|+\|C\|-\|B\|}$ |   |
| $\quad{}+\dfrac{2\|B\oplus C\|}{\|B\|+\|C\|+\|B\oplus C\|+\|A\oplus B\|+\|A\|-\|B\|}$ | 两个分母都加上 \|B\| − \|B\|，再重新整理 |
| $=\dfrac{2\|A\oplus B\|}{2\|A\cup B\|+\|B\oplus C\|+\|C\|-\|B\|}$ |   |
| $\quad{}+\dfrac{2\|B\oplus C\|}{2\|B\cup C\|+\|A\oplus B\|+\|A\|-\|B\|}$ | 因为 \|A ⊕ B\| = \|A ∪ B\| − \|A ∩ B\| 且 \|A\| + \|B\| − \|A ∩ B\| = \|A ∪ B\|，对 B ⊕ C 也类似 |
| $\le\dfrac{2\|A\oplus B\|}{2\|A\cup B\|}+\dfrac{2\|B\oplus C\|}{2\|B\cup C\|}$ | 由最后一个结论以及 $\frac{x}{y+z}\le \frac{x}{y}$ |
| = d<sub>J</sub>(A, B) + d<sub>J</sub>(B, C) |   |

<a id="b82"></a>

要证明这一结果，还可以采用一种更一般的方法，即使用施泰因豪斯变换，相关说明见网页 `https://mathoverflow.net/questions/18084/is-the-jaccard-distance-a-distance`。

<a id="b83"></a>

<strong>74.</strong> 对每个人取最大值，得到 S ∪ T = {0.6 艾丽斯, 0.9 布赖恩, 0.4 弗雷德, 0.9 奥斯卡, 0.7 丽塔}。

[原题](dm-2-2.md#b379)
