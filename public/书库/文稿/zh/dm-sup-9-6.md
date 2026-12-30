# 9.6 偏序关系

原版第 20–25 页 · [English](../en/dm-sup-9-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 各小题都要判断关系是否具有自反性、反对称性和传递性。设该关系为 R。

[原题](dm-9-6.md#b152)

<a id="b1"></a>

<strong>a)</strong> 这个关系不具有自反性，因为 1 与自身没有该关系。因此 R 不是偏序关系。该关系具有反对称性，因为只有当 a 等于 b 时，a 才可能与 b 有该关系。同理，它具有传递性，因为若 a 与 b 有该关系，b 与 c 也有该关系，则必有 a = b = c ≠ 1，所以 a 与 c 有该关系。

<a id="b2"></a>

<strong>b)</strong> 这是偏序关系，因为它具有自反性，且有序对 (2, 0) 和 (2, 3) 不会破坏反对称性或传递性。

<a id="b3"></a>

<strong>c)</strong> 这不是偏序关系，因为它不具有传递性。虽然 3R 1 且 1R 2，但 3 与 2 没有该关系。这个关系具有自反性，而且有序对 (1, 2) 和 (3, 1) 不会破坏反对称性。

<a id="b4"></a>

<strong>d)</strong> 这不是偏序关系，因为它不具有传递性。虽然 1R 2 且 2R 0，但 1 与 0 没有该关系。这个关系具有自反性，而且两个分量不同的有序对不会破坏反对称性。

<a id="b5"></a>

<strong>e)</strong> 这个关系显然具有自反性，但不具有反对称性 (0R 1 且 1R 0，但 0 ≠ 1)，也不具有传递性 (2 R 0 且 0R 1，但 2 与 1 没有该关系）。

<a id="b6"></a>

<strong>4.</strong> 各小题都要判断关系是否具有自反性、反对称性和传递性。

[原题](dm-9-6.md#b163)

<a id="b7"></a>

<strong>a)</strong> 不论测量身高的精度如何，肯定有身高相同的不同的人，所以这个关系不具有反对称性，(S, R) 不可能是偏序集。

<a id="b8"></a>

<strong>b)</strong> 由于没有人比自己重，这个关系不具有自反性，所以 (S, R) 不可能是偏序集。

<a id="b9"></a>

<strong>c)</strong> 这是一个偏序集。R 的定义中的相等条件保证了 R 具有自反性。检验反对称性和传递性时只需考虑不相等的元素（对相等的元素，这些性质显然成立）。若 a 是 b 的后代，则 b 不可能是 a 的后代（一个原因是后代必定出生在任一祖先之后），所以反对称性空真成立。若 a 是 b 的后代，b 又是 c 的后代，则根据“后代”的定义，可知 a 是 c 的后代，所以 R 具有传递性。

<a id="b10"></a>

<strong>d)</strong> 这个关系不具有自反性，因为任何人和他自己都有共同的朋友。

<a id="b11"></a>

<strong>6.</strong> 各小题都要判断关系是否具有自反性、反对称性和传递性。

[原题](dm-9-6.md#b173)

<a id="b12"></a>

<strong>a)</strong> 任何集合上的相等关系都满足这三个条件，因此是偏序关系。（这是最小的偏序关系，因为自反性保证每个偏序关系至少都包含所有形如 (a, a) 的有序对。）

<a id="b13"></a>

<strong>b)</strong> 这不是偏序集，因为这个关系虽具有反对称性和传递性，却不具有自反性。给这类关系加上所有形如 (a, a) 的有序对，就能把它变成偏序关系。

<a id="b14"></a>

<strong>c)</strong> 这是一个偏序集，与例 1 非常相似。

<a id="b15"></a>

<strong>d)</strong> 这不是偏序集，因为该关系不具有自反性、反对称性或传递性（只要缺少其中一种性质，就足以给出否定的答案）。

<a id="b16"></a>

<strong>8. a)</strong> 这个关系为 {(1, 1), (1, 3), (2, 1), (2, 2), (3, 3)}。它显然具有自反性和反对称性。只有不在对角线上的有序对 (2, 1) 和 (1, 3) 可能给传递性带来问题。若关系具有传递性，就还需要包含有序对 (2, 3)。由于这个有序对不在其中，该关系不是偏序关系。

[原题](dm-9-6.md#b180)

<a id="b17"></a>

<strong>b)</strong> 与 (a) 小题同理，可知这是偏序关系，因为有序对 (3, 1) 不会给传递性带来任何问题。

<a id="b18"></a>

<strong>c)</strong> 稍作尝试即可发现，这个关系不具有传递性 ((1, 3) 和 (3, 4) 都在其中，却没有 (1, 4))，因此不是偏序关系。

<a id="b19"></a>

<strong>10.</strong> 这个关系不具有传递性（没有箭头从 c 指向 b)，所以不是偏序关系。

[原题](dm-9-6.md#b185)

<a id="b20"></a>

<strong>12.</strong> 由定义即可得出结论。显然，若 R 具有自反性，则 R<sup>−1</sup> 也具有自反性。为证明反对称性，假设 (a, b) ∈ R<sup>−1</sup> 且 a ≠ b。则 (b, a) ∈ R，所以 (a, b) ∉ R，从而 (b, a) ∉ R<sup>−1</sup>。最后，若 (a, b) ∈ R<sup>−1</sup> 且 (b, c) ∈ R<sup>−1</sup>，则 (b, a) ∈ R 且 (c, b) ∈ R，所以 (c, a) ∈ R（因为 R 具有传递性），因而 (a, c) ∈ R<sup>−1</sup>。由此可见 R<sup>−1</sup> 具有传递性。

[原题](dm-9-6.md#b189)

<a id="b21"></a>

<strong>14. a)</strong> 二者可比，因为 5 | 15。

[原题](dm-9-6.md#b195)

<a id="b22"></a>

<strong>b)</strong> 二者不可比，因为谁也不能整除对方。

<a id="b23"></a>

<strong>c)</strong> 二者可比，因为 8 | 16。

<a id="b24"></a>

<strong>d)</strong> 二者可比，因为 7 | 7。

<a id="b25"></a>

<strong>16. a)</strong> 要求第一坐标小于 2，或者第一坐标等于 2 且第二坐标小于 3。因此答案为 (1, 1), (1, 2), (1, 3), (1, 4), (2, 1) 和 (2, 2)。

[原题](dm-9-6.md#b203)

<a id="b26"></a>

<strong>b)</strong> 要求第一坐标大于 3，或者第一坐标等于 3 且第二坐标大于 1。因此答案为 (4, 1), (4, 2), (4, 3), (4, 4), (3, 2), (3, 3) 和 (3, 4)。

<a id="b27"></a>

<strong>c)</strong> 由于这是全序关系，哈斯图是一条直线上排着 16 个点。有序对 (4, 4) 在最上方，其下是 (4, 3)，再往下是 (4, 2)，依此类推，最下方是 (1, 1)。为节省篇幅，这里不再画图。

<a id="b28"></a>

<strong>18. a)</strong> 串 quack 排在最前面，因为它是 quacking 的前缀，而 quacking 紧随其后（因为其余三个串都以 qui 开头，并非以 qua 开头）。同理，最后三个串的顺序为 quick、quicksand、quicksilver。

[原题](dm-9-6.md#b211)

<a id="b29"></a>

<strong>b)</strong> 顺序为 open、opened、opener、opera、operand。

<a id="b30"></a>

<strong>c)</strong> 顺序为 zero、zoo、zoological、zoology、zoom。

<a id="b31"></a>

<strong>20.</strong> 如图所示，这个全序关系的哈斯图是一条直线，0 在最上方（它是“大于或等于”关系下的“最大”元素），5 在最下方。

[原题](dm-9-6.md#b216)

<a id="b32"></a>

![Diagram · 9.6 Partial Orderings · p. 21](../../assets/dm-sup/13-021-004.svg)

<a id="b33"></a>

<strong>22.</strong> 各小题中，若 b | a 且不存在异于 a 和 b 的元素 c 使得 b | c 且 c | a，就将 a 放在 b 上方，在二者之间画一条线。

[原题](dm-9-6.md#b218)

<a id="b34"></a>

<strong>a)</strong> 注意，1 能整除所有数，所以从下往上数第二层的数都是素数。

<a id="b35"></a>

![Diagram · 9.6 Partial Orderings · p. 21](../../assets/dm-sup/13-021-005.svg)

<a id="b36"></a>

<strong>b)</strong> 这里的数两两互素，所以哈斯图中没有连线。

<a id="b37"></a>

![Diagram · 9.6 Partial Orderings · p. 21](../../assets/dm-sup/13-021-006.svg)

<a id="b38"></a>

<strong>c)</strong> 注意，只要在 b | a 时将 a 放在 b 上方，各点的位置就可以任意安排。

<a id="b39"></a>

![Diagram · 9.6 Partial Orderings · p. 22](../../assets/dm-sup/13-022-001.svg)

<a id="b40"></a>

<strong>d)</strong> 这里每个数都能整除下一个数，所以哈斯图是一条直线。

<a id="b41"></a>

![Diagram · 9.6 Partial Orderings · p. 22](../../assets/dm-sup/13-022-002.svg)

<a id="b42"></a>

<strong>24.</strong> 这幅图是一个四维立方体。将含 k 个元素的集合画在第 k 层，空集在第 0 层（最下层），整个集合在第 4 层（最上层）。

[原题](dm-9-6.md#b228)

<a id="b43"></a>

![Diagram · 9.6 Partial Orderings · p. 22](../../assets/dm-sup/13-022-003.svg)

<a id="b44"></a>

<strong>26.</strong> 方法同练习 25: {(a, a), (a, b), (a, c), (a, d), (a, e), (b, b), (b, d), (b, e), (c, c), (c, d), (d, d), (e, e)}

[原题](dm-9-6.md#b232)

<a id="b45"></a>

<strong>28.</strong> 在本题中，a | b 时有 a ⪯ b。要使 (a, b) 属于覆盖关系，需要 a 是 b 的真因子，而且集合 {1, 2, 3, 4, 6, 12} 中不能有任何元素既是 a 的真倍数又是 b 的真因子。例如，(2, 12) 不属于覆盖关系，因为 2 | 6 且 6 | 12。明白了这一点，就很容易列出覆盖关系中的有序对 (1, 2), (1, 3), (2, 4), (2, 6), (3, 6), (4, 12) 和 (6, 12)。

[原题](dm-9-6.md#b236)

<a id="b46"></a>

<strong>30.</strong> 这个偏序集有 32 个元素，由所有形如 (A, C) 的有序对组成，其中 A 是 0、1、2、3 之一（这里分别表示非密、秘密、机密和绝密），C 是 {s, m, d} 的八个子集之一（这三个字母分别代表间谍、潜伏人员和双重间谍）。覆盖关系包括以下各项，(0, ∅) ≺ (0, {s})，(0, ∅) ≺ (0, {m}), (0, ∅) ≺ (0, {d}), (0, {s}) ≺ (0, {s, m}), (0, {s}) ≺ (0, {s, d}), (0, {m}) ≺ (0, {s, m})，(0, {m}) ≺ (0, {m, d}), (0, {d}) ≺ (0, {s, d}), (0, {d}) ≺ (0, {m, d}), (0, {s, m}) ≺ (0, {s, m, d}), (0, {s, d}) ≺ (0, {s, m, d}), (0, {m, d}) ≺ (0, {s, m, d})，依次将其中的 0 换成 1、2 和 3 得到的另外 36 项，以及形如 (0, C) ≺ (1, C), (1, C) ≺ (2, C) 和 (2, C) ≺ (3, C) 的各 8 项，其中 C ⊆ {s, m, d}。覆盖关系总共有 72 个有序对。

[原题](dm-9-6.md#b238)

<a id="b47"></a>

<strong>32. a)</strong> 极大元是上方没有其他元素的那些元素，即 l 和 m。

[原题](dm-9-6.md#b240)

<a id="b48"></a>

<strong>b)</strong> 极小元是下方没有其他元素的那些元素，即 a, b 和 c。

<a id="b49"></a>

<strong>c)</strong> 不存在最大元，因为 l 和 m 都不比对方大。

<a id="b50"></a>

<strong>d)</strong> 不存在最小元，因为 a 和 b 都不比对方小。

<a id="b51"></a>

<strong>e)</strong> 需要找出那些从它出发沿向下的路径可以分别到达 a, b 和 c 的元素。显然，符合这一描述的元素是 k、l 和 m。

<a id="b52"></a>

<strong>f)</strong> 由于 k 既小于 l 又小于 m，所以它是 a, b 和 c 的最小上界。

<a id="b53"></a>

<strong>g)</strong> 没有元素既小于 f 又小于 h，所以不存在下界。

<a id="b54"></a>

<strong>h)</strong> 既然不存在下界，就不可能有最大下界。

<a id="b55"></a>

<strong>34.</strong> 读者应画出哈斯图，以便回答这些问题。

[原题](dm-9-6.md#b259)

<a id="b56"></a>

<strong>a)</strong> 显然，27、48、60 和 72 是极大元，因为对于其中每个数，列表中除它自身外没有其他数能被它整除。但其余所有数都能整除 72，所以都不是极大元。

<a id="b57"></a>

<strong>b)</strong> 只有 2 和 9 是极小元。其余每个元素都能被 2 或 9 整除。

<a id="b58"></a>

<strong>c)</strong> 不存在最大元，例如，集合中没有能同时被 60 和 72 整除的数。

<a id="b59"></a>

<strong>d)</strong> 不存在最小元，因为集合中没有能同时整除 2 和 9 的数。

<a id="b60"></a>

<strong>e)</strong> 需要在列表中找出 2 和 9 的公倍数。显然，所求的数为 18、36 和 72。

<a id="b61"></a>

<strong>f)</strong> 在上一小题找到的数中，18 满足最小上界的定义，因为它能整除另外两个上界。

<a id="b62"></a>

<strong>g)</strong> 需要在列表中找出 60 和 72 的公因子。显然，所求的数为 2、4、6 和 12。

<a id="b63"></a>

<strong>h)</strong> 在上一小题找到的数中，12 满足最大下界的定义，因为其余三个下界都能整除它。

<a id="b64"></a>

<strong>36. a)</strong> 一个例子是“小于或等于”关系下的自然数集。其中 1 是唯一的极小元，没有极大元。

[原题](dm-9-6.md#b277)

<a id="b65"></a>

<strong>b)</strong> 与 (a) 小题对偶，答案是“大于或等于”关系下的自然数集。

<a id="b66"></a>

<strong>c)</strong> 结合前两小题的答案，考察“小于或等于”关系下的整数集。显然，既没有极大元，也没有极小元。

<a id="b67"></a>

<strong>38.</strong> 由定义显然可得自反性。为证明反对称性，假设 a<sub>1</sub> . . . a<sub>m</sub> &lt; b<sub>1</sub> . . . b<sub>n</sub>，令 t = min(m, n)。这意味着或者 a<sub>1</sub> . . . a<sub>t</sub> = b<sub>1</sub> . . . b<sub>t</sub> 且 m &lt; n，所以 b<sub>1</sub> . . . b<sub>n</sub> ≮ a<sub>1</sub> . . . a<sub>m</sub>，或者 a<sub>1</sub> . . . a<sub>t</sub> &lt; b<sub>1</sub> . . . b<sub>t</sub>，所以 b<sub>1</sub> . . . b<sub>t</sub> ≮ a<sub>1</sub> . . . a<sub>t</sub>，从而仍有 b<sub>1</sub> . . . b<sub>n</sub> ≮ a<sub>1</sub> . . . a<sub>m</sub>。最后，为证明传递性，假设 a<sub>1</sub> . . . a<sub>m</sub> &lt; b<sub>1</sub> . . . b<sub>n</sub> &lt; c<sub>1</sub> . . . c<sub>p</sub>。令 t = min(m, n), r = min(n, p), s = min(m, p)，l = min(m, n, p)。若 a<sub>1</sub> . . . a<sub>l</sub> &lt; b<sub>1</sub> . . . b<sub>l</sub> &lt; c<sub>1</sub> . . . c<sub>l</sub>，显然有 a<sub>1</sub> . . . a<sub>m</sub> &lt; c<sub>1</sub> . . . c<sub>p</sub>。否则，不失一般性，可以假设 a<sub>1</sub> . . . a<sub>l</sub> = b<sub>1</sub> . . . b<sub>l</sub>。若 l = t，则 m &lt; n 且 m ≤ p。此外，或者 b<sub>1</sub> . . . b<sub>r</sub> &lt; c<sub>1</sub> . . . c<sub>r</sub>，或者 b<sub>1</sub> . . . b<sub>r</sub> = c<sub>1</sub> . . . c<sub>r</sub> 且 n &lt; p。在前一种情形下，若 r &gt; l，则由于 p &gt; m，有 a<sub>1</sub> . . . a<sub>m</sub> &lt; c<sub>1</sub> . . . c<sub>p</sub>，若 r = l，则 a<sub>1</sub> . . . a<sub>l</sub> &lt; c<sub>1</sub> . . . c<sub>l</sub>。在后一种情形下，a<sub>1</sub> . . . a<sub>s</sub> = c<sub>1</sub> . . . c<sub>s</sub> 且 m &lt; p，所以仍有 a<sub>1</sub> . . . a<sub>m</sub> &lt; c<sub>1</sub> . . . c<sub>p</sub>。若 l &lt; t，则必有 b<sub>1</sub> . . . b<sub>l</sub> &lt; c<sub>1</sub> . . . c<sub>l</sub>，从而 a<sub>1</sub> . . . a<sub>l</sub> &lt; c<sub>1</sub> . . . c<sub>l</sub>。

[原题](dm-9-6.md#b282)

<a id="b68"></a>

<strong>40. a)</strong> 若 x 和 y 都是最大元，则根据定义，x ⪯ y 且 y ⪯ x，从而 x = y。

[原题](dm-9-6.md#b284)

<a id="b69"></a>

<strong>b)</strong> 这与 (a) 小题对偶。若 x 和 y 都是最小元，则根据定义，x ⪯ y 且 y ⪯ x，从而 x = y。

<a id="b70"></a>

<strong>42. a)</strong> 若 x 和 y 都是最小上界，则根据定义，x ⪯ y 且 y ⪯ x，从而 x = y。

[原题](dm-9-6.md#b288)

<a id="b71"></a>

<strong>b)</strong> 这与 (a) 小题对偶。若 x 和 y 都是最大下界，则根据定义，x ⪯ y 且 y ⪯ x，从而 x = y。

<a id="b72"></a>

<strong>44.</strong> 各小题都需要判断是否每一对元素都有最小上界和最大下界。

[原题](dm-9-6.md#b292)

<a id="b73"></a>

<strong>a)</strong> 这不是格，因为元素 6 和 9 没有上界（集合中没有元素是二者的公倍数）。

<a id="b74"></a>

<strong>b)</strong> 这是格。事实上，由于列表中的每个元素都能整除下一个元素，它是一个线序。列表中两个数的最小上界是较大者，最大下界是较小者。

<a id="b75"></a>

<strong>c)</strong> 这也是格，因为它是线序。列表中两个数的最小上界是较小的数（因为这里的“大于”实际上指的是“小于”！），最大下界是二者中较大的数。

<a id="b76"></a>

<strong>d)</strong> 这与例 24 类似，只是子集与超集的作用互换了。这里两个子集 A 和 B 的最大下界为 A ∪ B，最小上界为 A ∩ B。

<a id="b77"></a>

<strong>46.</strong> 由定义中的对偶性可知，S 中两个元素在 R 下的最大下界就是它们在 R<sup>−1</sup> 下的最小上界，而它们在 R 下的最小上界就是在 R<sup>−1</sup> 下的最大下界。因此，若 (S, R) 是格（即所有最小上界和最大下界都存在），则 (S, R<sup>−1</sup>) 也是格。

[原题](dm-9-6.md#b298)

<a id="b78"></a>

<strong>48.</strong> 需要验证格的定义中的各项性质。首先要证明 S 在给定关系 ⪯ 下是偏序集。显然 (A, C) ⪯ (A, C)，因为 A ≤ A 且 C ⊆ C，这就证明了自反性。为证明反对称性，假设 (A<sub>1</sub>, C<sub>1</sub>) ⪯ (A<sub>2</sub>, C<sub>2</sub>) 且 (A<sub>2</sub>, C<sub>2</sub>) ⪯ (A<sub>1</sub>, C<sub>1</sub>)。这意味着 A<sub>1</sub> ≤ A<sub>2</sub>、C<sub>1</sub> ⊆ C<sub>2</sub>, A<sub>2</sub> ≤ A<sub>1</sub> 且 C<sub>2</sub> ⊆ C<sub>1</sub>。根据 ≤ 和 ⊆ 的性质立即可得 A<sub>1</sub> = A<sub>2</sub> 且 C<sub>1</sub> = C<sub>2</sub>，所以 (A<sub>1</sub>, C<sub>1</sub>) = (A<sub>2</sub>, C<sub>2</sub>)。利用 ≤ 和 ⊆ 的传递性，可按类似方法证明传递性。其次，需要证明最大下界和最小上界存在。设 (A<sub>1</sub>, C<sub>1</sub>) 和 (A<sub>2</sub>, C<sub>2</sub>) 是 S 的两个元素，我们断言 (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>) 是它们的最大下界。显然 min(A<sub>1</sub>, A<sub>2</sub>) ≤ A<sub>1</sub> 且 min(A<sub>1</sub>, A<sub>2</sub>) ≤ A<sub>2</sub>，此外 C<sub>1</sub> ∩ C<sub>2</sub> ⊆ C<sub>1</sub> 且 C<sub>1</sub> ∩ C<sub>2</sub> ⊆ C<sub>2</sub>。因此 (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>) ⪯ (A<sub>1</sub>, C<sub>1</sub>) 且 (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>) ⪯ (A<sub>2</sub>, C<sub>2</sub>)，所以它是一个下界。另一方面，若 (A, C) 是任意一个下界，则 A ≤ A<sub>1</sub>, A ≤ A<sub>2</sub>, C ⊆ C<sub>1</sub> 且 C ⊆ C<sub>2</sub>。由 ≤ 和 ⊆ 的性质可得 A ≤ min(A<sub>1</sub>, A<sub>2</sub>) 且 C ⊆ C<sub>1</sub> ∩ C<sub>2</sub>。因此 (A, C) ⪯ (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>)。这就说明 (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>) 是最大下界。证明 (max(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∪ C<sub>2</sub>) 是最小上界的论证与此完全对偶。

[原题](dm-9-6.md#b304)

<a id="b79"></a>

<strong>50.</strong> 这个问题在练习 44 的 (b) 和 (c) 小题的解答中已经讨论过。若 (S, ≤) 是全序（线序），则两个元素的最小上界是较大者，最大下界是较小者。

[原题](dm-9-6.md#b306)

<a id="b80"></a>

<strong>52.</strong> 根据练习 50，可以尝试从全序集中选取例子，例如 ≤ 关系下的 <strong>Z</strong> 的子集。

[原题](dm-9-6.md#b308)

<a id="b81"></a>

<strong>a)</strong> (<strong>Z</strong>, ≤) b) (<strong>Z</strong><sup>+</sup>, ≤) c) (<strong>Z</strong><sup>−</sup>, ≤)，其中 <strong>Z</strong><sup>−</sup> 为负整数集 d) ({1}, ≤)

<a id="b82"></a>

<strong>54.</strong> 各小题的关键都是判断每个非空子集是否都有最小元。

[原题](dm-9-6.md#b314)

<a id="b83"></a>

<strong>a)</strong> 这是良序集，因为任意非空子集的最小元就是其中最小的数。

<a id="b84"></a>

<strong>b)</strong> 这不是良序集。例如，集合 $\{\frac1n\mid n\in \mathbf N\}$ 没有最小元。

<a id="b85"></a>

<strong>c)</strong> 注意 $S=\{\frac12,1,\frac32,2,\frac52,\ldots\}$。这是良序集，因为任意非空子集的最小元就是其中最小的数。

<a id="b86"></a>

<strong>d)</strong> 这是良序集，因为它与 ≤ 关系下的正整数集具有相同的结构，这是由于 x ≥ y 当且仅当 −x ≤ −y。因此任意非空子集的最小元就是其中最大的数。

<a id="b87"></a>

<strong>56.</strong> 设 x<sub>0</sub> 和 x<sub>1</sub> 是这个稠密偏序集中的两个元素，且 x<sub>0</sub> ≺ x<sub>1</sub>（题设条件保证它们存在）。由稠密性，存在元素 x<sub>2</sub> 介于 x<sub>0</sub> 和 x<sub>1</sub> 之间，即 x<sub>0</sub> ≺ x<sub>2</sub> ≺ x<sub>1</sub>。再由稠密性，存在元素 x<sub>3</sub> 介于 x<sub>0</sub> 和 x<sub>2</sub> 之间，即 x<sub>0</sub> ≺ x<sub>3</sub> ≺ x<sub>2</sub>。照此继续，便得到一个无穷递减序列 · · · ≺ x<sub>4</sub> ≺ x<sub>3</sub> ≺ x<sub>2</sub> ≺ x<sub>1</sub>。因此该偏序集不是良基的。

[原题](dm-9-6.md#b321)

<a id="b88"></a>

<strong>58.</strong> 它不是良基的，因为存在无穷递减序列 · · · ≺ aaab ≺ aab ≺ ab ≺ b。它也不稠密，因为在这个序下，a 和 aa 之间没有元素。

[原题](dm-9-6.md#b323)

<a id="b89"></a>

<strong>60.</strong> 这是引理 1 的对偶命题。可以直接照搬该证明，把所有「极小」改为「极大」，并将每个不等号的方向反过来。

[原题](dm-9-6.md#b325)

<a id="b90"></a>

<strong>62.</strong> 由于较大的数绝不可能整除较小的数，任意这样的集合上的「小于或等于」关系都是与整除关系相容的全序。因此得到 1 ≺<sub>t</sub> 2 ≺<sub>t</sub> 3 ≺<sub>t</sub> 6 ≺<sub>t</sub> 8 ≺<sub>t</sub> 12 ≺<sub>t</sub> 24 ≺<sub>t</sub> 36。

[原题](dm-9-6.md#b327)

<a id="b91"></a>

<strong>64.</strong> 显然 g 必须居中，g 之前可以是 {a, b, c} 的六种排列之一，g 之后可以是 {d, e, f} 的六种排列之一。因此这个偏序集有 36 个相容的全序，例如 a ≺ b ≺ c ≺ g ≺ d ≺ e ≺ f 和 b ≺ a ≺ c ≺ g ≺ f ≺ e ≺ d。

[原题](dm-9-6.md#b329)

<a id="b92"></a>

<strong>66.</strong> 这里有许多相容的全序。只需从下往上处理即可。一种答案为：地基 ≺ 框架 ≺ 屋顶 ≺ 外墙板 ≺ 布线 ≺ 管道安装 ≺ 铺地板 ≺ 墙面−板材安装 ≺ 外墙涂装 ≺ 室内涂装 ≺ 铺地毯 ≺ 室内固定设施安装 ≺ 室外固定设施安装 ≺ 竣工。

[原题](dm-9-6.md#b331)
