# 第 2 章补充练习

原版第 28–30 页 · [English](../en/dm-sup-2-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 已知 A ⊆ B。要证明 A 的幂集是 B 的幂集的子集，也就是要证明若 C ⊆ A，则 C ⊆ B。这可由[第 2.1 节](dm-2-1.md)[练习 17](dm-2-1.md#b227) 直接得出。

[原题](dm-2-review.md#b112)

<a id="b1"></a>

<strong>4. a)</strong> <strong>Z</strong> <strong>b)</strong> ∅ <strong>c)</strong> <strong>O</strong> <strong>d)</strong> <strong>E</strong>

[原题](dm-2-review.md#b114)

<a id="b2"></a>

<strong>6.</strong> 若 A ⊆ B，则 A 的每个元素都属于 B，所以显然 A ∩ B = A。反过来，若 A ∩ B = A，则 A 的每个元素也必属于 A ∩ B，从而属于 B。因此 A ⊆ B。

[原题](dm-2-review.md#b120)

<a id="b3"></a>

<strong>8.</strong> 这个恒等式成立，所以我们要证明左边的每个元素也是右边的元素，反之亦然。设 x ∈ (A − B) − C。则 x ∈ A − B，但 x ∉ C。这意味着 x ∈ A，但 x ∉ B 且 x ∉ C。因此 x ∈ A − C，从而 x ∈ (A − C) − B。反向的证明完全相同。

[原题](dm-2-review.md#b122)

<a id="b4"></a>

<strong>10.</strong> 不等式由显而易见的事实 A ∩ B ⊆ A ∪ B 推出。等号成立的必要条件是，凡属于 A 或 B 的元素都同时属于 A 和 B，而这只有在 A = B 时才可能发生。

[原题](dm-2-review.md#b124)

<a id="b5"></a>

<strong>12.</strong> 由于 $\overline A\cap \overline B=\overline{(A\cup B)}$，我们要证明的是 $|\overline{(A\cup B)}|=|U|-(|A|+|B|-|A\cap B|)$。这可由两个事实立即得出，即 |X̅| = |U| − |X|（由定义显然可知）以及 |A ∪ B| = |A| + |B| − |A ∩ B|（见[第 2.2 节](dm-2-2.md)[例 5](dm-2-2.md#b20) 之后的讨论）。

[原题](dm-2-review.md#b128)

<a id="b6"></a>

<strong>14.</strong> 对 f(S) 中的每个元素 x，选取一个元素 g(x) ∈ S，使 f(g(x)) = x，以此定义函数 g : f(S) → S。显然 g 是单射，故 |f(S)| ≤ |S|。注意，这里不需要假设 A 和 B 是有限集。

[原题](dm-2-review.md#b133)

<a id="b7"></a>

<strong>16. a)</strong> 已知 f 是单射，必须证明 S<sub>f</sub> 是单射。假设 X<sub>1</sub> ≠ X<sub>2</sub>，其中两者都是 A 的子集。要证明 S<sub>f</sub>(X<sub>1</sub>) ≠ S<sub>f</sub>(X<sub>2</sub>)。不失一般性，可以假设存在元素 a ∈ X<sub>1</sub> − X<sub>2</sub>。这意味着 f(a) ∈ S<sub>f</sub>(X<sub>1</sub>)。若 f(a) 也是 S<sub>f</sub>(X<sub>2</sub>) 的元素，就必须存在元素 a<sup>′</sup> ∈ X<sub>2</sub> 使得 f(a<sup>′</sup>) = f(a)。但由于 f 是单射，必有 a<sup>′</sup> = a。这不可能，因为 a ∉ X<sub>2</sub>。因此 f(a) ∈ S<sub>f</sub>(X<sub>1</sub>) − S<sub>f</sub>(X<sub>2</sub>)，故 S<sub>f</sub>(X<sub>1</sub>) ≠ S<sub>f</sub>(X<sub>2</sub>)。

[原题](dm-2-review.md#b137)

<a id="b8"></a>

<strong>b)</strong> 已知 f 是满射，要证明 S<sub>f</sub> 是满射。设 Y ⊆ B。需要找出 X ⊆ A 使 S<sub>f</sub>(X) = Y。令 X = { x ∈ A | f(x) ∈ Y }。我们断言 S<sub>f</sub>(X) = Y。显然 S<sub>f</sub>(X) ⊆ Y。为证明 Y ⊆ S<sub>f</sub>(X)，设 b ∈ Y。由于 f 是满射，存在某个 a ∈ A 使 f(a) = b。由前面的定义可知，对于 X , a ∈ X。因此根据定义有 b ∈ S<sub>f</sub>(X)。

<a id="b9"></a>

<strong>c)</strong> 已知 f 是满射，必须证明 $S_{f^{-1}}$ 是单射。假设 Y<sub>1</sub> ≠ Y<sub>2</sub>，其中两者都是 B 的子集。要证明 $S_{f^{-1}}(Y_1)\ne S_{f^{-1}}(Y_2)$。不失一般性，可以假设存在元素 b ∈ Y<sub>1</sub> − Y<sub>2</sub>。由于 f 是满射，存在 a ∈ A 使得 f(a) = b。因此 $a\in S_{f^{-1}}(Y_1)$。但我们还知道 $a\notin S_{f^{-1}}(Y_2)$，因为若 a 是 $S_{f^{-1}}(Y_2)$ 的元素，就会有 b = f(a) ∈ Y<sub>2</sub>，与 b 的选取相矛盾。这个 a 的存在说明 $S_{f^{-1}}(Y_1)\ne S_{f^{-1}}(Y_2)$。

<a id="b10"></a>

<strong>d)</strong> 已知 f 是单射，要证明 $S_{f^{-1}}$ 是满射。设 X ⊆ A。需要找出 Y ⊆ B 使 $S_{f^{-1}}(Y)=X$。令 Y = S<sub>f</sub>(X)。换言之，Y = { f(x) | x ∈ X }。必须证明 $S_{f^{-1}}(Y)=X$，也就是要证明 { u ∈ A | f(u) ∈ { f(x) | x ∈ X } } = X（为清楚起见，把哑变量改成了 u）。右边是左边的子集，这是显然的，因为若 u ∈ X，则 f(u) 就是某个 x ∈ X 所对应的 f(x)。反过来，设 u 属于左边的集合。于是对某个 x<sub>0</sub> ∈ X 有 f(u) = f(x<sub>0</sub>)。但由于 f 是单射，可知 u = x<sub>0</sub>，即 u ∈ X。

<a id="b11"></a>

<strong>e)</strong> 由前面各小题的结论可立即推出这一点，因为一一对应意味着既是单射又是满射。

<a id="b12"></a>

<strong>18.</strong> 若 n 为偶数，则 n/2 为整数，故 ⌈n/2⌉ + ⌊n/2⌋ = (n/2) + (n/2) = n。若 n 为奇数，则 ⌈n/2⌉ = (n + 1)/2 且 ⌊n/2⌋ = (n − 1)/2，故和仍为 n。

[原题](dm-2-review.md#b144)

<a id="b13"></a>

<strong>20.</strong> 若 x 或 y 是整数，等式当然成立，因为此时它等价于[第 2.3 节](dm-2-3.md)[表 1](dm-2-3.md#b159) 中的恒等式 (4b)。否则，将 x 和 y 分别写成整数部分与小数部分之和，即 x = n + ϵ 和 y = m + δ，其中 n = ⌊x⌋, 0 &lt; ϵ &lt; 1, m = ⌊y⌋，且 0 &lt; δ &lt; 1。若 δ + ϵ &gt; 1，则等式成立，因为两边都等于 m + n + 2。若 δ + ϵ ≤ 1，则等式不成立，因为左边等于 m + n + 1，而右边等于 m + n + 2。综上，等式成立当且仅当 x 和 y 中至少有一个是整数，或者 x 与 y 的小数部分之和大于 1。

[原题](dm-2-review.md#b146)

<a id="b14"></a>

<strong>22.</strong> 向下取整函数和向上取整函数的值取决于自变量是否为整数。因此，这里看来要分两种情形。先设 n 为偶数。此时 n/2 是整数，n<sup>2</sup>/4 也是整数，因而等式就是一个简单的代数事实。第二种情形较难处理。设 n 为奇数，不妨令 n = 2k + 1。则 $n/2=k+\frac12$。由于第一个因子要向下取整，第二个因子要向上取整，左边得到 k(k + 1) = k<sup>2</sup> + k。右边又如何呢？因为 n<sup>2</sup> = (2k + 1)<sup>2</sup> = 4k<sup>2</sup> + 4k + 1，所以 $n^2/4=k^2+k+\frac14$。因此向下取整得到 k<sup>2</sup> + k。证毕。

[原题](dm-2-review.md#b148)

<a id="b15"></a>

<strong>24.</strong> 由于要除以 4，不妨写成 x = 4n − k，其中 0 ≤ k &lt; 4。换言之，先找出不小于 x 的最小的 4 的倍数，再用这个倍数减去二者之差来表示原数。分三种情形。若 k = 0，则 x 本身就是 4 的倍数，所以两边都等于 n。若 0 &lt; k ≤ 2，则 ⌊x/2⌋ = 2n − 1，故左边为 $\lfloor n-\frac12\rfloor =n-1$。右边当然也是 n − 1，所以两边仍相等。最后，设 2 &lt; k &lt; 4。则 ⌊x/2⌋ = 2n − 2，左边为 ⌊n − 1⌋ = n − 1，右边当然也仍为 n − 1。由于已证明所有情形下两边都相等，证明完毕。

[原题](dm-2-review.md#b150)

<a id="b16"></a>

<strong>26.</strong> 若 x 是整数，两边当然完全相同。因此设 x = k + ϵ，其中 k 是整数，ϵ 是满足 0 &lt; ϵ &lt; 1 的实数。此时左边 ⌊(k + n)/m⌋ 与右边 ⌊(k + n + ϵ)/m⌋ 的值相同，因为对于分子和分母均为整数的分数，给分子加上一个严格介于 0 和 1 之间的数，不可能使分数达到下一个更大的整数值（分子还达不到分母的下一个倍数，这里的分母是 m)。

[原题](dm-2-review.md#b152)

<a id="b17"></a>

<strong>28. a)</strong> 1, 2, 3, 4, 6, 8, 11, 13, 16, 18, 26, 28, 36, 38, 47, 48, 53, 57, 62, 69

[原题](dm-2-review.md#b156)

<a id="b18"></a>

<strong>b)</strong> 假设乌拉姆数只有有限个，记为 u<sub>1</sub> &lt; u<sub>2</sub> &lt; · · · &lt; u<sub>n</sub>。显然，u<sub>n−1</sub> + u<sub>n</sub> 能唯一地写成两个不同的乌拉姆数之和，因而它是一个比 u<sub>n</sub> 更大的乌拉姆数，矛盾。因此乌拉姆数有无穷多个。

<a id="b19"></a>

<strong>30.</strong> 仔细研究一番，可能会注意到，从第四项开始，每一项都是前三项之和。按照这个规律，接下来四项是 169、311、572、1052。这里可以借助技术手段，例如将所给数列提交给《整数数列在线百科全书》（`oeis.org`）。

[原题](dm-2-review.md#b160)

<a id="b20"></a>

<strong>32.</strong> 我们知道有理数集可数。如果无理数集也可数，则由[第 2.5 节](dm-2-5.md)[定理 1](dm-2-5.md#b58) 可知，这两个集合的并也可数。但已知它们的并，即实数集，是不可数的。这个矛盾说明无理数集不可数。

[原题](dm-2-review.md#b162)

<a id="b21"></a>

<strong>34.</strong> <strong>Z</strong><sup>+</sup> 的有限子集有最大元素，因此对某个正整数 n，它是 {1, 2, 3, . . . , n} 的子集。令 S<sub>n</sub> 为 {1, 2, 3, . . . , n} 的所有子集组成的集合。它是有限集，因而可数。事实上，|S<sub>n</sub>| = 2<sup>n</sup>。<strong>Z</strong><sup>+</sup> 的所有有限子集组成的集合就是并集 $\bigcup _{n=1}^\infty S_n$。由于它是可数个可数集的并，根据[第 2.5 节](dm-2-5.md)[练习 27](dm-2-5.md#b139)，它是可数的。

[原题](dm-2-review.md#b164)

<a id="b22"></a>

<strong>36.</strong> 这由练习 35 立即可得，因为把复数 a + bi（其中 a 和 b 为实数）映射到有序对 (a, b)，就可以把 <strong>C</strong> 与 <strong>R</strong> × <strong>R</strong> 等同起来。

[原题](dm-2-review.md#b166)

<a id="b23"></a>

<strong>38.</strong> 由于矩阵 <strong>A</strong> 由 a<sub>ii</sub> = c 以及当 i ≠ j 时 a<sub>ij</sub> = 0 定义，从矩阵乘法的定义很容易看出，<strong>AB</strong> 和 <strong>BA</strong> 都是将 <strong>B</strong> 的每个元素乘以 c 得到的。因此这两个矩阵相等。

[原题](dm-2-review.md#b169)

<a id="b24"></a>

<strong>40.</strong> 只需证明所给的 <strong>AB</strong> 的候选逆矩阵满足逆矩阵的定义，即它与 <strong>AB</strong> 的乘积（无论左乘还是右乘）都是单位矩阵。为此计算

[原题](dm-2-review.md#b171)

<a id="b25"></a>

(<strong>AB</strong>)(<strong>B</strong><sup>−1</sup><strong>A</strong><sup>−1</sup>) = <strong>A</strong>(<strong>BB</strong><sup>−1</sup>)<strong>A</strong><sup>−1</sup> = <strong>AIA</strong><sup>−1</sup> = <strong>AA</strong><sup>−1</sup> = <strong>I</strong> ,

<a id="b26"></a>

同理，(<strong>B</strong><sup>−1</sup><strong>A</strong><sup>−1</sup>)(<strong>AB</strong>) = <strong>I</strong>。因此 (<strong>AB</strong>)<sup>−1</sup> = <strong>B</strong><sup>−1</sup><strong>A</strong><sup>−1</sup>.（注意，这里的矩阵乘法都有定义，因为由假设可知，对某个相同的 n，<strong>A</strong> 和 <strong>B</strong> 都是 n × n 矩阵。）
