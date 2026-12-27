# 13.4 语言识别

原版第 14–17 页 · [English](../en/dm-sup-13-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 这个正则表达式生成所有由恰好两个 0 后接零个或多个 1 组成的串。

[原题](dm-13-4.md#b101)

<a id="b1"></a>

<strong>b)</strong> 这个正则表达式生成所有由 01 重复零次或多次组成的串。

<a id="b2"></a>

<strong>c)</strong> 这是串 01 加上所有由恰好两个 0 后接零个或多个 1 组成的串。

<a id="b3"></a>

<strong>d)</strong> 这个集合包含所有以 0 开头且满足如下条件的串，即每个全由 1 组成的极大子串中都有偶数个 1。

<a id="b4"></a>

<strong>e)</strong> 这个集合由所有满足以下条件的串组成，每个 0 前面都紧挨着一个 1，而且如果串非空，就必须以 10 开头。

<a id="b5"></a>

<strong>f)</strong> 这样得到所有由零个或多个 0 后接 11 组成的串，外加串 111。

<a id="b6"></a>

<strong>4. a)</strong> 这个串属于该集合，因为它就是 10<sup>1</sup>1<sup>2</sup>。

[原题](dm-13-4.md#b117)

<a id="b7"></a>

<strong>b)</strong> 这个串属于该集合，因为它就是 (10)(11)。

<a id="b8"></a>

<strong>c)</strong> 这个串属于该集合，因为它就是 1(01)1。

<a id="b9"></a>

<strong>d)</strong> 这个串属于该集合，只需将第一个 ∗ 取为 1，并在并集中选取 1。

<a id="b10"></a>

<strong>e)</strong> 这个串属于该集合，因为它就是 (10)(11)。

<a id="b11"></a>

<strong>f)</strong> 该集合中的串的长度必为奇数，所以给定的串不属于该集合。

<a id="b12"></a>

<strong>g)</strong> 这个串属于该集合，只需将 ∗ 取为 0。

<a id="b13"></a>

<strong>h)</strong> 这个串属于该集合，只需从第一组中选取 1，从第二组中选取 01，并令 ∗ = 1。

<a id="b14"></a>

<strong>6. a)</strong> 有许多种做法，例如 (λ ∪ <strong>0</strong> ∪ <strong>1</strong>)(λ ∪ <strong>0</strong> ∪ <strong>1</strong>)(λ ∪ <strong>0</strong> ∪ <strong>1</strong>)。

[原题](dm-13-4.md#b132)

<a id="b15"></a>

<strong>b)</strong> <strong>001</strong><sup>∗</sup><strong>0</strong>

<a id="b16"></a>

<strong>c)</strong> 假设题意并不要求每个 1 后面都恰好跟两个 0，于是可以写成 <strong>0</strong><sup>∗</sup>(<strong>100</strong> ∪ <strong>0</strong>)<sup>∗</sup>。

<a id="b17"></a>

<strong>d)</strong> 一种表述方式是，每个 1 后面都必须紧跟一个 0。因此可以写成 <strong>0</strong><sup>∗</sup>(<strong>10</strong> ∪ <strong>0</strong>)<sup>∗</sup><strong>00</strong>。

<a id="b18"></a>

<strong>e)</strong> 要得到偶数个 1，可以写出形如 (<strong>0</strong><sup>∗</sup><strong>10</strong><sup>∗</sup><strong>10</strong><sup>∗</sup>)<sup>∗</sup> 的表达式。

<a id="b19"></a>

<strong>8. a)</strong> 由于不希望接受任何串，所以不设终态。只需一个状态，即初始状态，在任何输入下都有从该状态到自身的转移。

[原题](dm-13-4.md#b143)

<a id="b20"></a>

<strong>b)</strong> 这与 (a) 部分基本相同，只是这次希望接受空串。机器有两个状态。初始状态是终态，另一个状态是非终态。对所有输入，从任一状态都转移到该非终态。

<a id="b21"></a>

<strong>c)</strong> 这次需要三个状态，即 s<sub>0</sub>（初始状态）、s<sub>1</sub> 和 s<sub>2</sub>。只有 s<sub>1</sub> 是终态。输入 a 时，有从 s<sub>0</sub> 到 s<sub>1</sub> 的转移，这就保证了 a 被接受。其他所有转移都到达充当死状态的 s<sub>2</sub>，即从 s<sub>0</sub> 出发时除 a 外的所有输入都转移到那里，从 s<sub>1</sub> 和 s<sub>2</sub> 出发时所有输入都转移到那里。（题目没有说清楚，a 是像这里假定的那样指 I 的某一个固定元素，还是要求接受所有长度为 1 的串。若是后者，则对每个 a ∈ I 都有从状态 s<sub>0</sub> 到状态 s<sub>1</sub> 的转移。）

<a id="b22"></a>

<strong>10.</strong> 每种情形下的构造都很直接，只需在出现所要求的输入时转移到终态即可。

[原题](dm-13-4.md#b148)

<a id="b23"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-001.svg)

<a id="b24"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-002.svg)

<a id="b25"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-003.svg)

<a id="b26"></a>

<strong>12.</strong> 这些图若把细节都画出来，会相当繁杂。

[原题](dm-13-4.md#b153)

<a id="b27"></a>

<strong>a)</strong> 对应于 0 的机器见图 3（第三台机器）。对应于 1<sup>∗</sup> 的机器见图 3（第二台机器）。需要将它们连接起来，于是得到下图。

<a id="b28"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-004.svg)

<a id="b29"></a>

<strong>b)</strong> 对应于 0 的机器见图 3（第三台机器）。对应于 1 的机器与之类似。需要先取它们的并，再将所得的机器与图 3 中对应于 1<sup>∗</sup> 的机器（第二台机器）连接起来。于是得到下图。

<a id="b30"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-005.svg)

<a id="b31"></a>

<strong>c)</strong> 对应于 10<sup>∗</sup> 的机器与 (a) 部分的答案类似，只需交换 0 和 1 的作用。需要将它与图 3 中对应于 1<sup>∗</sup> 的机器（第二台机器）取并。然后在所得机器之前接上两个对应于 0 的机器（图 3 中的第三台机器）的副本，于是得到下图。

<a id="b32"></a>

![Diagram · 13.4 Language Recognition · p. 16](../../assets/dm-sup/17-016-001.svg)

<a id="b33"></a>

<strong>14.</strong> 每种情形都采用定理 2 的证明中蕴含的构造方法。每个非终结符对应一个状态（用该符号本身的名称表示），另有一个记为 F 的状态，除非有转移 S → λ，否则它是唯一的终态。

[原题](dm-13-4.md#b161)

<a id="b34"></a>

![Diagram · 13.4 Language Recognition · p. 16](../../assets/dm-sup/17-016-002.svg)

<a id="b35"></a>

![Diagram · 13.4 Language Recognition · p. 16](../../assets/dm-sup/17-016-003.svg)

<a id="b36"></a>

<strong>16.</strong> 根据状态之间的转移，加入规则 S → 0A, S → 1B, A → 0B, A → 1A, B → 0B 和 B → 1A。根据到终态的转移，加入规则 S → 0, A → 1 和 B → 1。最后，由于 s<sub>0</sub> 是终态，再加入规则 S → λ。

[原题](dm-13-4.md#b168)

<a id="b37"></a>

<strong>18.</strong> 这一点很清楚，因为文法中每个终结符串的唯一推导都准确地反映在机器的运行过程中。恰好是那些能由文法生成的非空串使机器进入终态，而空串被接受当且仅当它属于该语言。

[原题](dm-13-4.md#b172)

<a id="b38"></a>

<strong>20.</strong> 从给定的非确定性有限自动机出发，按如下方式构造一台新的非确定性有限自动机。增加一个新状态 $s'_0$（但初态仍为 s<sub>0</sub>）。新状态是终态当且仅当 s<sub>0</sub> 是终态。将所有进入 s<sub>0</sub> 的转移改为以 $s'_0$ 为终点。然后复制所有从 s<sub>0</sub> 出发的转移，使副本从 $s'_0$ 出发。显然，机器不可能再次访问 s<sub>0</sub>，因为所有进入它的转移都已改向。此外，读入一个或多个输入符号后，$s'_0$ 起着原来 s<sub>0</sub> 所起的作用，所以新旧机器接受的串的集合完全相同。

[原题](dm-13-4.md#b174)

<a id="b39"></a>

<strong>22.</strong> 设输入 x 时依次经过的状态为 $s_0,\ s_{i_1},\ s_{i_2},\ \ldots,\ s_{i_n}$，其中 n = l(x)。已知 n ≥ |S|，根据鸽巢原理，这个含 n + 1 个状态的列表中必有重复。设第一个重复出现的状态是 s<sub>r</sub>。令 v 为 x 中使机器从第一次到达 s<sub>r</sub> 到第二次回到 s<sub>r</sub> 所读入的那部分。令 u 为 x 中位于 v 之前的部分，w 为 x 中位于 v 之后的部分。特别地，l(v) ≥ 1 且 l(uv) ≤ |S|（因为第二次到达 s<sub>r</sub> 之前出现的状态各不相同）。此外，对每个非负整数 i，串 uv<sup>i</sup>w 都必定使机器到达与 x = uvw 完全相同的终态，因为串中的 v<sup>i</sup> 部分只会使机器沿一条以 s<sub>r</sub> 为起点和终点的回路反复行进（共走 i 次）。因此，所有这些串都被接受（因为 x 被接受），所以它们都属于该语言。

[原题](dm-13-4.md#b176)

<a id="b40"></a>

<strong>24.</strong> 假设这个集合是正则集，且由一台状态集为 S 的确定性有限自动机接受。对某个 $n\ge \sqrt {|S|}$，令 $x=1^{n^2}$。由泵引理，可写成 x = uvw，其中 v 非空，且对所有 i，uv<sup>i</sup>w 都属于这个集合。由于只涉及一种符号，可以写成 u = 1<sup>r</sup> , v = 1<sup>s</sup> 和 w = 1<sup>t</sup>。于是，说 uv<sup>i</sup>w 属于这个集合，就是说 (r + t) + si 是完全平方数。但这是不可能的，因为相邻完全平方数之差会随着数的增大而越来越大，而数列 (r + t) + si 在 i = 0, 1, . . . 时相邻两项之差为常数。这一矛盾说明该集合不是正则集。

[原题](dm-13-4.md#b178)

<a id="b41"></a>

<strong>26.</strong> 这个证明（远非易事）的思路与沃舍尔算法相似。感兴趣的读者可查阅计算理论方面的参考书，例如 H. R. Lewis 和 C. H. Papadimitriou 所著的《计算理论基础》（Prentice-Hall，1981 年）。

[原题](dm-13-4.md#b180)

<a id="b42"></a>

<strong>28.</strong> 只需理清定义即可。若 x 和 y 关于 L(M) 可区分，则不失一般性，必存在一个串 z，使得 xz ∈ L(M) 且 yz ∉ L(M)。这意味着串 xz 使 M 从初态转移到某个终态，而串 yz 使 M 从初态转移到某个非终态。用反证法，假设 f(s<sub>0</sub>, x) = f(s<sub>0</sub>, y)，换句话说，x 和 y 都使 M 到达同一个状态。但这样一来，再经过 l(z) 步计算后，xz 和 yz 也会使 M 到达同一个状态（其中 l(z) 是下列串的长度：z)，而这一状态不可能既是终态又是非终态。这个矛盾说明 f(s<sub>0</sub>, x) ≠ f(s<sub>0</sub>, y)。

[原题](dm-13-4.md#b183)

<a id="b43"></a>

<strong>30.</strong> 我们断言，长度为 n 的全部 2<sup>n</sup> 个比特串关于 L 两两可区分。若 x 和 y 是两个长度为 n 的比特串，且在第 i 位不同，其中 i ≤ 1 ≤ n，则任意长度为 i − 1 的串 z 都能区分它们，因为 xz 和 yz 中，一个的倒数第 n 位为 0，另一个的这一位为 1。因此由练习 29，识别 L<sub>n</sub> 的任何确定性有限自动机都必须至少有 2<sup>n</sup> 个状态。

[原题](dm-13-4.md#b186)
