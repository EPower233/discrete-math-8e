# 第 8 章补充练习

原版第 31–34 页 · [English](../en/dm-sup-8-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 设 a<sub>n</sub> 为经过 n 小时后的剩余量。则 a<sub>n</sub> = 0.99a<sub>n−1</sub>。

[原题](dm-8-review.md#b63)

<a id="b1"></a>

<strong>b)</strong> 用迭代法求得解 a<sub>n</sub> = (0.99)<sup>n</sup>a<sub>0</sub>，其中 a<sub>0</sub> 是该同位素的初始量。

<a id="b2"></a>

<strong>4. a)</strong> 设 B<sub>n</sub> 为经过 n 小时后的细菌数。初始条件为 B<sub>0</sub> = 100 和 B<sub>1</sub> = 300。此后有 B<sub>n</sub> = B<sub>n−1</sub> + 2B<sub>n−1</sub> − B<sub>n−2</sub> = 3B<sub>n−1</sub> − B<sub>n−2</sub>。

[原题](dm-8-review.md#b73)

<a id="b3"></a>

<strong>b)</strong> 特征方程为 r<sup>2</sup>−3r + 1 = 0，其根为 $(3\pm \sqrt 5)/2$。因此通解为 $B_n=\alpha _1((3+\sqrt 5)/2)^n+\alpha _2((3-\sqrt 5)/2)^n$。代入初始条件，确定 $\alpha _1=50+30\sqrt 5$ 和 $\alpha _2=50-30\sqrt 5$。因此解为 $B_n=(50+30\sqrt 5)((3+\sqrt 5)/2)^n+(50-30\sqrt 5)((3-\sqrt 5)/2)^n$。

<a id="b4"></a>

<strong>c)</strong> 代入几个较小的 n 值，得到 B<sub>9</sub> = 676,500 和 B<sub>10</sub> = 1,771,100。因此经过 10 小时后，菌落中的细菌将超过 100 万个。

<a id="b5"></a>

<strong>6.</strong> 第一张邮票可以任意贴，余下的问题就是凑出较少的美分数。因此递推关系为 a<sub>n</sub> = a<sub>n−4</sub> + a<sub>n−6</sub> + a<sub>n−10</sub>。需要 10 个初始条件，很容易看出 a<sub>0</sub> = 1, a<sub>1</sub> = a<sub>2</sub> = a<sub>3</sub> = a<sub>5</sub> = a<sub>7</sub> = a<sub>9</sub> = 0，且 a<sub>4</sub> = a<sub>6</sub> = a<sub>8</sub> = 1。

[原题](dm-8-review.md#b81)

<a id="b6"></a>

<strong>8.</strong> 两个方程相加得到 a<sub>n</sub> + b<sub>n</sub> = 2a<sub>n−1</sub>，即 b<sub>n</sub> = 2a<sub>n−1</sub> −a<sub>n</sub>。代回第一个方程，得到 a<sub>n</sub> = a<sub>n−1</sub> + (2a<sub>n−2</sub> − a<sub>n−1</sub>) = 2a<sub>n−2</sub>。初始条件为 a<sub>0</sub> = 1（已知）和 a<sub>1</sub> = 3（由第一个递推关系和给定的初始条件推出）。可以用特征方程 r<sup>2</sup> −2 = 0 求解，不过还有一种更简单的方法，可以避免使用无理数。显然 a<sub>2n</sub> = 2<sup>n</sup>a<sub>0</sub> = 2<sup>n</sup>，且 a<sub>2n+1</sub> = 2<sup>n</sup>a<sub>1</sub> = 3 · 2<sup>n</sup>。这是一个简洁的显式公式，而所谓“解”所要求的也不过如此。当然，还需要求出 b<sub>n</sub> 的公式。由上面得到的 b<sub>n</sub> = 2a<sub>n−1</sub> − a<sub>n</sub>，有 b<sub>2n</sub> = 3 · 2<sup>n</sup> − 2<sup>n</sup> = 2<sup>n+1</sup> 和 b<sub>2n+1</sub> = 2 · 2<sup>n</sup> − 3 · 2<sup>n</sup> = −2<sup>n</sup>。

[原题](dm-8-review.md#b87)

<a id="b7"></a>

<strong>10.</strong> 按照提示，令 b<sub>n</sub> = log a<sub>n</sub>。于是递推关系变为 b<sub>n</sub> = 3b<sub>n−1</sub> + 2b<sub>n−2</sub>，初始条件为 b<sub>0</sub> = b<sub>1</sub> = 1。用通常的方法求解。特征方程为 r<sup>2</sup> − 3r − 2 = 0，根为 $(3\pm \sqrt {17})/2$。将初始条件代入通解，经过一番繁琐的代数运算，得到

[原题](dm-8-review.md#b90)

<a id="b8"></a>

$$
b_n=\frac{17-\sqrt{17}}{34}\left(\frac{3+\sqrt{17}}2\right)^n+\frac{17+\sqrt{17}}{34}\left(\frac{3-\sqrt{17}}2\right)^n.
$$

<a id="b9"></a>

于是原问题的解为 $a_n=2^{b_n}$。

<a id="b10"></a>

<strong>12.</strong> 特征方程为 r<sup>3</sup> −3r<sup>2</sup> + 3r −1 = 0。分解因式得到 (r −1)<sup>3</sup> = 0，所以只有一个根 1，重数为 3。因此通解为 a<sub>n</sub> = α<sub>1</sub> + α<sub>2</sub>n + α<sub>3</sub>n<sup>2</sup>。代入初始条件得到 2 = α<sub>1</sub>, 2 = α<sub>1</sub> + α<sub>2</sub> + α<sub>3</sub> 和 4 = α<sub>1</sub> + 2α<sub>2</sub> + 4α<sub>3</sub>。解得 α<sub>1</sub> = 2, α<sub>2</sub> = −1 和 α<sub>3</sub> = 1。因此解为 a<sub>n</sub> = 2 − n + n<sup>2</sup>。

[原题](dm-8-review.md#b92)

<a id="b11"></a>

<strong>14.</strong> 这个算法之所以有效，很大程度上依赖于重量是整数这一事实。时间复杂度为 nW。如果重量是实数（或者 W 大得难以处理，实际效果相同），那么目前还没有已知的高效算法能解决这个背包问题。事实上，该问题是 NP 完全问题。

[原题](dm-8-review.md#b94)

<a id="b12"></a>

<strong>a)</strong> 在这种情形下，单是物品 j 的重量就超过 w，所以前 j 件物品中总重量不超过 w 的任何子集都不可能包含物品 j。因此，在前 j 件物品中能取得的不超过 w 的最大总重量，是由前 j − 1 件物品的某个子集实现的，这个最大值就是 M(j − 1, w)。

<a id="b13"></a>

<strong>b)</strong> 在前 j 件物品中取得不超过 w 的最大总重量时，或者选用了物品 j，或者没有选用物品 j。如果没有选用，最大值就是从前 j − 1 件物品中可取得的不超过 w 的最大总重量，即 M(j − 1, w)。若选用了这件物品，前 j − 1 件物品的子集所能贡献的最大重量为 M(j − 1, w − w<sub>j</sub>)，所以此时 M(j, w) = w<sub>j</sub> + M(j − 1, w − w<sub>j</sub>)。

<a id="b14"></a>

<strong>c)</strong> 不失一般性，可以假设每件物品都满足 w<sub>j</sub> ≤ W。超重的物品不可能属于所求子集，开始前就可以将其丢弃。需要对所有 1 ≤ j ≤ n 和所有 0 ≤ w ≤ W 计算 M(j, w)。初始化时，当 w<sub>1</sub> ≤ w ≤ W 时令 M(1, w) = w<sub>1</sub>，当 0 ≤ w &lt; w<sub>1</sub> 时令 M(1, w) = 0，当 1 ≤ j ≤ n 时令 M(j, 0) = 0。然后对 j = 2, 3, . . . , n 依次循环，在每个 j 下再对 w = 1, 2, . . . , W 依次循环，按 (a) 和 (b) 小题中的规则计算 M(j, w) 的值。

<a id="b15"></a>

<strong>d)</strong> 最大总重量为 M(n, W)。根据算法的工作方式，该值或者是 M(n − 1, W)，或者是 w<sub>n</sub> + M(n − 1, W − w<sub>n</sub>)。计算这两个量就可以确定是哪一种情形。前一种情形下，可知物品 n 不在最优子集中，接下来考察 M(n − 1, W)，继续同样的计算。后一种情形下，可知物品 n 在最优子集中，接下来考察 M(n − 1, W − w<sub>n</sub>)，继续同样的计算。

<a id="b16"></a>

<strong>16.</strong> 初始条件 L(i, 0) = L(0, j) = 0 显然成立。由练习 15a 立即可得，末尾符号相同时有 L(i, j) = L(i − 1, j − 1) + 1。由练习 15b 立即可得，末尾符号不同时有 L(i, j) = max(L(i, j − 1), L(i − 1, j))。

[原题](dm-8-review.md#b103)

<a id="b17"></a>

<strong>18.</strong> 最长公共子序列的长度为 L(m, n)。若 a<sub>m</sub> = b<sub>n</sub>，则最长公共子序列以这个符号结尾，接着考察 L(m − 1, n − 1)，继续同样的计算，就能找出前 L(m, n) − 1 个符号。否则，比较 L(m, n − 1) 与 L(m − 1, n)，在表中较大值所在的位置继续同样的计算（该值等于 L(m, n))。

[原题](dm-8-review.md#b105)

<a id="b18"></a>

<strong>20.</strong> 利用[第 8.3 节](dm-8-3.md)[练习 31](dm-8-3.md#b167) 的结果，取 a = 3, b = 5, c = 2，d = 4。因此解为 $f(n)=625n^4/311-314n^{\log_5 3}/311$。

[原题](dm-8-review.md#b107)

<a id="b19"></a>

<strong>22.</strong> 算法先比较两半各自的最大元素（一次比较），再将这两个最大元素中较小的一个与另一半的第二大元素比较（再比较一次）。这样就足以确定列表的最大元素和第二大元素。（若列表只有一个元素，就规定第二大元素为 −∞。）设 f(n) 为这个算法处理大小为 n 的列表时所用的比较次数。列表被拆成两个列表，大小分别为 ⌊n/2⌋ 和 ⌈n/2⌉。因此递推关系为 f(n) = f(⌊n/2⌋) + f(⌈n/2⌉) + 2，初始条件为 f(1) = 0.（若将基础情形从 n = 1 改为 n = 2 和 n = 3，还能稍微提高算法的效率。）

[原题](dm-8-review.md#b109)

<a id="b20"></a>

<strong>24. a)</strong> 由给定的定义立即可得，a<sub>m</sub> 大于 a<sub>m−1</sub> 且大于 a<sub>m+1</sub>。注意，也可能出现 a<sub>m</sub> = a<sub>1</sub> 或 a<sub>m</sub> = a<sub>n</sub> 的情形，这时条件中有一半是空真成立的。此外，由于各项在达到 a<sub>m</sub> 之前严格递增，此后严格递减，不可能有两项都满足这一条件。

[原题](dm-8-review.md#b111)

<a id="b21"></a>

<strong>b)</strong> 若 m 小于或等于 i，条件 a<sub>i</sub> &lt; a<sub>i+1</sub> 就会与序列中的项一旦到达 a<sub>m</sub> 就必须递减这一事实矛盾。

<a id="b22"></a>

<strong>c)</strong> 若 m 大于 i，条件 a<sub>i</sub> &gt; a<sub>i+1</sub> 就会与序列中的项在到达 a<sub>m</sub> 之前必须递增这一事实矛盾。

<a id="b23"></a>

<strong>d)</strong> 这个算法类似于二分查找。假设已将查找范围缩小到 a<sub>i</sub>, a<sub>i+1</sub>, . . . , a<sub>j</sub>，初始时 i = 1，j = n。若 j − i = 1，则 a<sub>m</sub> = a<sub>i</sub>。若 j − i = 2，则 a<sub>m</sub> 是 a<sub>i</sub> 和 a<sub>j</sub> 中较大的一个。否则，考察该序列的中间项 a<sub>k</sub>，其中 k = ⌊(i + j)/2⌋。由 (b) 小题可知，若 a<sub>k−1</sub> &lt; a<sub>k</sub>，则 a<sub>m</sub> 必在 a<sub>k</sub>, a<sub>k+1</sub>, . . . , a<sub>j</sub> 中，因而可以用 k 替换 i，继续迭代。由 (c) 小题可知，若 a<sub>k</sub> &gt; a<sub>k+1</sub>，则 a<sub>m</sub> 必在 a<sub>i</sub>, a<sub>i+1</sub>, . . . , a<sub>k</sub> 中，因而可以用 k 替换 j，继续迭代。（如果愿意，也可以在这两个条件同时满足时直接断定 a<sub>m</sub> = a<sub>k</sub>。）这个算法也可以写成递归形式。

<a id="b24"></a>

<strong>26. a)</strong>

$$
\Delta a_{n} = 3 - 3 = 0
$$

<strong>b)</strong>

$$
\Delta a_{n} = 4(n + 1) + 7 - (4n + 7) = 4
$$

[原题](dm-8-review.md#b118)

<a id="b25"></a>

<strong>c)</strong>

$$
\Delta a_n=((n+1)^2+(n+1)+1)-(n^2+n+1)=2n+2
$$

<a id="b26"></a>

<strong>28.</strong> 下面证明一个稍强的结论。若 a<sub>n</sub> = P(n) 是次数至多为 d 的多项式，则 ∆a<sub>n</sub> 是次数至多为 d − 1 的多项式。为说明这一点，令 P(n) = c<sub>d</sub>n<sup>d</sup> +（低次项）。则

[原题](dm-8-review.md#b125)

<a id="b27"></a>

∆P(n) = c<sub>d</sub>(n + 1)<sup>d</sup> +（低次项）− c<sub>d</sub>n<sup>d</sup> +（低次项）<br> = c<sub>d</sub>n<sup>d</sup> +（低次项）− c<sub>d</sub>n<sup>d</sup> +（低次项）<br> =（低次项）.

<a id="b28"></a>

将这个结论应用 d + 1 次，可知 ∆<sup>d+1</sup>a<sub>n</sub> 的次数至多为 −1，即恒等于 0。

<a id="b29"></a>

<strong>30.</strong> 由于对绝对收敛的无穷级数可以使用交换律、结合律和分配律，因此可直接写出

[原题](dm-8-review.md#b128)

<a id="b30"></a>

$$
(cF+dG)(x)=cF(x)+dG(x)=c\sum_{k=0}^\infty a_k x^k+d\sum_{k=0}^\infty b_k x^k=\sum_{k=0}^\infty(ca_k+db_k)x^k.
$$

<a id="b31"></a>

<strong>32.</strong>

$$
14 + 18 - 22 = 10
$$

[原题](dm-8-review.md#b134)

<a id="b32"></a>

<strong>34.</strong> 若调查结果准确，则根据容斥原理，这两门学科的课程都没修过的一年级学生人数必为 2175 − 1675 − 1074 − 444 + 607 + 350 + 201 − 143 = −3。由于人数不可能为负，可断定这些回答不可能全部准确。

[原题](dm-8-review.md#b136)

<a id="b33"></a>

<strong>36.</strong> 每次取 i 个集合组成的项共有 C(7, i) 项。因此答案为 C(7, 1) + C(7, 2) + C(7, 3) + C(7, 4) + C(7, 5) = 119。

[原题](dm-8-review.md#b138)

<a id="b34"></a>

<strong>38.</strong> 为使记号更简洁，将 1,000,000 记为 M。

[原题](dm-8-review.md#b140)

<a id="b35"></a>

<strong>a)</strong>

$$
\left\lfloor \frac{M}{2}\right\rfloor + \left\lfloor \frac{M}{3}\right\rfloor + \left\lfloor \frac{M}{5}\right\rfloor - \left\lfloor \frac{M}{2 \cdot 3}\right\rfloor - \left\lfloor \frac{M}{2 \cdot 5}\right\rfloor - \left\lfloor \frac{M}{3 \cdot 5}\right\rfloor + \left\lfloor \frac{M}{2 \cdot 3 \cdot 5}\right\rfloor = 733{,}334
$$

<a id="b36"></a>

<strong>b)</strong>

$$
M -\left\lfloor \frac{M}{7}\right\rfloor -\left\lfloor \frac{M}{11}\right\rfloor -\left\lfloor \frac{M}{13}\right\rfloor + \left\lfloor \frac{M}{7\cdot 11}\right\rfloor + \left\lfloor \frac{M}{7\cdot 13}\right\rfloor + \left\lfloor \frac{M}{11\cdot 13}\right\rfloor -\left\lfloor \frac{M}{7\cdot 11\cdot 13}\right\rfloor = 719{,}281
$$

<a id="b37"></a>

<strong>c)</strong> 这里要求能被 3 整除但不能被 21 整除的数的个数。由于能被 21 整除的数所成的集合是能被 3 整除的数所成的集合的子集，所以答案就是 ⌊M/3⌋ − ⌊M/21⌋ = 285,714。

<a id="b38"></a>

<strong>40.</strong> 分配好最难和最容易的工作后，还有 4 项不同的工作要分配给 3 名不同的雇员。题目未说明有任何限制，因此假定没有限制。于是只需求从一个有 4 个元素的集合到一个有 3 个元素的集合的函数个数，这样的函数有 3<sup>4</sup> = 81 个。（若加上每名雇员必须至少分到一项工作的限制，问题就稍难一些。具体地说，必须排除把工作全部分配给已有工作的那两名雇员的所有方案。这样的方案有 2<sup>4</sup> = 16 种，所以此时答案为 81 − 16 = 65。）

[原题](dm-8-review.md#b150)

<a id="b39"></a>

<strong>42.</strong> 先计算含有四个连续的 1 的比特串个数。可能是第 1 至第 4 位都为 1，或第 2 至第 5 位都为 1，或第 3 至第 6 位都为 1。每种情形下都有 4 个满足条件的串（因为其余两位可任选），合计 12 个。不过，由于可能同时出现多种情形，这样会重复计数。第 1 至第 4 位和第 2 至第 5 位都为 1 的串有 2 个，第 2 至第 5 位和第 3 至第 6 位都为 1 的串有 2 个，第 1 至第 4 位和第 3 至第 6 位都为 1 的串有 1 个。最后，三个子串都全为 1 的串有 1 个。于是含有 4 个连续的 1 的比特串个数为 12 − 2 − 2 − 1 + 1 = 8。因此本题答案为 2<sup>6</sup> − 8 = 56。

[原题](dm-8-review.md#b152)
