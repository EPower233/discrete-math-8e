# 6.4 二项式系数

原版第 13–16 页 · [English](../en/dm-sup-6-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 展开 (x + y)<sup>5</sup> = (x + y)(x + y)(x + y)(x + y)(x + y) 时，要从第一个和式、第二个和式、第三个和式、第四个和式和第五个和式中各取一项相乘，再把所有这样的乘积相加。所得各项的形式为 x<sup>5</sup>, x<sup>4</sup>y, x<sup>3</sup>y<sup>2</sup>, x<sup>2</sup>y<sup>3</sup>, xy<sup>4</sup> 和 y<sup>5</sup>。要得到形如 x<sup>5</sup> 的项，必须从每个和式中都选取 x，这只有一种选法。因此乘积中 x<sup>5</sup> 项的系数为 1。（可以把这个系数看作 $\binom55$。）要得到形如 x<sup>4</sup>y 的项，必须在五个和式中的四个中选取 x（因而在另一个和式中选取 y）。所以这种项的个数就是五个对象的 4 组合数，即 $\binom54=5$。类似地，形如 x<sup>3</sup>y<sup>2</sup> 的项的个数，等于从五个和式中选出三个来取 x 的方法数（因而从其余两个因式中各取一个 y）。共有 $\binom53=10$ 种选法。同理，得到 x<sup>2</sup>y<sup>3</sup> 项有 $\binom52=10$ 种选法，得到 xy<sup>4</sup> 项有 $\binom51=5$ 种选法，得到 y<sup>5</sup> 项只有一种选法（可将其看作 $\binom50)$）。因此乘积为 x<sup>5</sup> + 5x<sup>4</sup>y + 10x<sup>3</sup>y<sup>2</sup> + 10x<sup>2</sup>y<sup>3</sup> + 5xy<sup>4</sup> + y<sup>5</sup>。

[原题](dm-6-4.md#b102)

<a id="b1"></a>

<strong>b)</strong> 例 2 已对此作了说明。展开式为 $\binom50 x^5+\binom51 x^4y+\binom52 x^3y^2+\binom53 x^2y^3+\binom54 xy^4+\binom55 y^5=$ x<sup>5</sup> + 5x<sup>4</sup>y + 10x<sup>3</sup>y<sup>2</sup> + 10x<sup>2</sup>y<sup>3</sup> + 5xy<sup>4</sup> + y<sup>5</sup>。注意，二项式系数下方的数既可像 (a) 小题那样看作 x 的指数，也可像这里一样看作 y 的指数，二者没有区别。

<a id="b2"></a>

<strong>4.</strong> $\binom{13}8=1287$

[原题](dm-6-4.md#b106)

<a id="b3"></a>

<strong>6.</strong> $\binom{11}7 1^4=330$

[原题](dm-6-4.md#b108)

<a id="b4"></a>

<strong>8.</strong> $\binom{17}9 3^8 2^9=24310\cdot 6561\cdot 512=81{,}662{,}929{,}920$

[原题](dm-6-4.md#b110)

<a id="b5"></a>

<strong>10.</strong> <math style="padding-block:.18em"><mo stretchy="false">(</mo><mn>3</mn><mi>x</mi><mo lspace=".1em" rspace=".1em">−</mo><msup><mi>y</mi><mn>2</mn></msup><msup><mo stretchy="false">)</mo><mn>4</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn></mrow><mn>4</mn></msubsup><mrow><mo>(</mo><mfrac linethickness="0"><mrow><mn>4</mn></mrow><mrow><mi>j</mi></mrow></mfrac><mo>)</mo></mrow><mo stretchy="false">(</mo><mn>3</mn><mi>x</mi><msup><mo stretchy="false">)</mo><mrow><mn>4</mn><mo lspace=".1em" rspace=".1em">−</mo><mi>j</mi></mrow></msup></math> <math style="padding-block:.18em"><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><msup><mi>y</mi><mn>2</mn></msup><msup><mo stretchy="false">)</mo><mi>j</mi></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">=</mo><mn>81</mn><msup><mi>x</mi><mn>4</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mn>108</mn><msup><mi>x</mi><mn>3</mn></msup><msup><mi>y</mi><mn>2</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">+</mo><mn>54</mn><msup><mi>x</mi><mn>2</mn></msup><msup><mi>y</mi><mn>4</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mn>12</mn><mi>x</mi><msup><mi>y</mi><mn>6</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">+</mo><msup><mi>y</mi><mn>8</mn></msup></math>

[原题](dm-6-4.md#b112)

<a id="b6"></a>

<strong>12.</strong> 由二项式定理得 $(5x^2+2y^3)^6=\sum _{j=0}^6\binom6j(5x^2)^{6-j}(2y^3)^j=\sum _{j=0}^6\binom6j 5^{6-j}x^{12-2j}2^jy^{3j}$。因此 j = b/3。

[原题](dm-6-4.md#b114)

<a id="b7"></a>

<strong>a)</strong> $\binom63(5x^2)^{6-3}(2y^3)^3=20{,}000$

<a id="b8"></a>

<strong>b)</strong> $\binom65(5x^2)^{6-5}(2y^3)^5=960$

<a id="b9"></a>

<strong>c)</strong> 若 y 的指数为 12，则 j = 4，且 x 的指数为 12 − 2 · 4 = 4。因此 x<sup>3</sup>y<sup>12</sup> 的系数为 0。

<a id="b10"></a>

<strong>d)</strong> $\binom60(5x^2)^{6-0}(2y^3)^0=15{,}625$

<a id="b11"></a>

<strong>e)</strong> 若 y 的指数为 9，则 j = 3，且 x 的指数为 12−2·3 = 6。因此 x<sup>8</sup>y<sup>9</sup> 的系数为 0。

<a id="b12"></a>

<strong>14.</strong> 根据二项式定理，这个展开式的通项为 $\binom{100}j x^{100-j}(1/x)^j$，可以改写为 $\binom{100}j x^{100-2j}$。当 j 从 0 取到 100 时，指数从 100 开始每次减少 2，一直降至 −100。若用 k 表示指数，则由 k = 100 − 2j 解出 j 得 j = (100 − k)/2。因此，使 x<sup>k</sup> 出现在这个展开式中的 k 值为 −100, −98, . . . , −2, 0, 2, 4, . . . , 100。对于这样的 k 值，系数为 $\binom{100}{(100-k)/2}$。

[原题](dm-6-4.md#b126)

<a id="b13"></a>

<strong>16.</strong> 把这一行中相邻的数相加，就得到下一行（当然，首尾都是 1）：

[原题](dm-6-4.md#b128)

<a id="b14"></a>

1 11 55 165 330 462 462 330 165 55 11 1

<a id="b15"></a>

<strong>18.</strong> 利用计算二项式系数的阶乘公式，可知 $\binom n{k-1}=\frac{k}{n-k+1}\binom nk$。若 k ≤ n/2，则 $\frac{k}{n-k+1}<1$，所以各个小于号都成立。类似地，若 k &gt; n/2，则 $\frac{k}{n-k+1}>1$，所以各个大于号都成立。由于 ⌊n/2⌋ + ⌈n/2⌉ = n，中间的等式就是[第 6.3 节](dm-6-3.md)的[推论 2](dm-6-3.md#b69)。两端的等式显然成立。

[原题](dm-6-4.md#b132)

<a id="b16"></a>

<strong>20. a)</strong> 由练习 18 可知，$\binom n{\lfloor n/2\rfloor }$ 是从 $\binom n1$ 到 $\binom n{n-1}$ 的 n − 1 个二项式系数中最大的一个。因此它至少与这些系数的平均值 (2<sup>n</sup> − 2)/(n − 1) 一样大。但当 n ≥ 2 时有 2n ≤ 2<sup>n</sup>，因而 (2<sup>n</sup> − 2)/(n − 1) ≥ 2<sup>n</sup>/n。证毕。

[原题](dm-6-4.md#b135)

<a id="b17"></a>

<strong>b)</strong> 当 n ≥ 2 时，在 (a) 小题中将 n 换成 2n 即得此结论。当 n = 1 时，结论显然成立。

<a id="b18"></a>

<strong>22.</strong> 在 b 进制中，数码串 11 表示数 b + 1。因此这个数的四次幂为 b<sup>4</sup> + 4b<sup>3</sup> + 6b<sup>2</sup> + 4b + 1，其中的二项式系数可以从帕斯卡三角形中读出。只要 b ≥ 7，这些系数在 b 进制下就都是一位数，因而这正是数码串 (14641)<sub>b</sub> 所表示的值。简言之，把帕斯卡三角形第四行中的符号依次连接起来，得到的数码串就是答案。

[原题](dm-6-4.md#b139)

<a id="b19"></a>

<strong>24.</strong> 很容易看出，两边都等于

[原题](dm-6-4.md#b141)

<a id="b20"></a>

$$
\frac{(n-1)!n!(n+1)!}{(k-1)!k!(k+1)!(n-k-1)!(n-k)!(n-k+1)!}.
$$

<a id="b21"></a>

<strong>26. a)</strong> 假设有一个含 n 个元素的集合，要从中选取一个含 k 个元素的子集 A 和另一个与之不相交、含 r − k 个元素的子集。左边给出了选法数，即先选出将要放入两个子集之一的 r 个元素的选法数，再乘以从这些元素中选出哪些放入第一个子集的选法数。右边也给出了选法数，即选取第一个子集的选法数乘以从剩余元素中选取第二个子集的选法数。

[原题](dm-6-4.md#b147)

<a id="b22"></a>

<strong>b)</strong> 一方面，

<a id="b23"></a>

$$
\binom nr\binom rk=\frac{n!}{r!(n-r)!}\cdot\frac{r!}{k!(r-k)!}=\frac{n!}{k!(n-r)!(r-k)!},
$$

<a id="b24"></a>

另一方面，

<a id="b25"></a>

$$
\binom nk\binom{n-k}{r-k}=\frac{n!}{k!(n-k)!}\cdot\frac{(n-k)!}{(r-k)!(n-r)!}=\frac{n!}{k!(n-r)!(r-k)!}.
$$

<a id="b26"></a>

<strong>28.</strong> 我们知道

[原题](dm-6-4.md#b153)

<a id="b27"></a>

$$
\binom pk=\frac{p!}{k!(p-k)!}.
$$

<a id="b28"></a>

显然 p 整除分子。另一方面，p 不可能整除分母，因为这些阶乘的素因数分解中只含有小于 p 的数。因此，将这个分数约为最简分数（即一个整数）时，因子 p 不会被约去，故 p 整除 $\binom pk$。

<a id="b29"></a>

<strong>30.</strong> 先用练习 29 将这个恒等式的右边改写为 $\binom{2n}{n+1}$。下面给出一个组合证明，说明两边计算的都是从 n 名男性和 n 名女性中选出一个男性比女性多一人的子集的选法数。对于左边，注意到这个子集必定含有 k 名男性和 k − 1 名女性，其中 k 是 1 到 n 之间的某个整数（含两端）。对于（改写后的）右边，从这 n 名男性和 n 名女性中任选 n + 1 人；选中的男性与未选中的女性就组成了所需的子集。

[原题](dm-6-4.md#b156)

<a id="b30"></a>

<strong>32. a)</strong> 从 n 名男性和 n 名女性中选出 2 人，可以选 2 名男性 $(\binom n2$ 种选法），选 2 名女性 $(\binom n2$ 种选法），或男女各选一名 (n · n 种选法）。因此由加法法则，右边计算的就是完成这一选择的方式数。左边计算的也是同一个数目，因为我们只是在 2n 人中选出 2 人。

[原题](dm-6-4.md#b163)

<a id="b31"></a>

<strong>b)</strong>

<a id="b32"></a>

$$
2\binom n2+n^2=n(n-1)+n^2=2n^2-n=n(2n-1)=2n(2n-1)/2=\binom{2n}2
$$

<a id="b33"></a>

<strong>34.</strong> 按照提示进行证明。选出这个委员会的方式数等于从 n 名数学家中选出主席的方式数 (n 种）乘以从其余 2n − 1 名教授中选出另外 n − 1 名委员的方式数。这样得到 $n\binom{2n-1}{n-1}$，即右边的表达式。另一方面，对 1 至 n 之间的每个 k，委员会都可由 k 名数学家和 n − k 名计算机科学家组成。选出数学家有 $\binom nk$ 种方法，从他们当中选出主席有 k 种方法，选出计算机科学家有 $\binom n{n-k}$ 种方法。由于最后这个数等于 $\binom nk$，便得到恒等式左边的表达式。

[原题](dm-6-4.md#b167)

<a id="b34"></a>

<strong>36.</strong> 当 n = 0 时，要证明

[原题](dm-6-4.md#b169)

<a id="b35"></a>

$$
(x+y)^0=\sum_{j=0}^0\binom0j x^{0-j}y^j=\binom00 x^0 y^0,
$$

<a id="b36"></a>

由于 1 = 1，这个等式成立。假定归纳假设成立，则有

<a id="b37"></a>

$$
\begin{aligned}(x+y)^{n+1}&=(x+y)\sum_{j=0}^n\binom nj x^{n-j}y^j\\&=\sum_{j=0}^n\binom nj x^{n+1-j}y^j+\sum_{j=0}^n\binom nj x^{n-j}y^{j+1}\\&=\sum_{k=0}^n\binom nk x^{n+1-k}y^k+\sum_{k=1}^{n+1}\binom n{k-1}x^{n+1-k}y^k\\&=\binom n0 x^{n+1}+\left(\sum_{k=1}^n\Big[\binom nk+\binom n{k-1}\Big]x^{n+1-k}y^k\right)+\binom nn y^{n+1}\\&=x^{n+1}+\sum_{k=1}^n\binom{n+1}k x^{n+1-k}y^k+y^{n+1}\\&=\sum_{k=0}^{n+1}\binom{n+1}k x^{n+1-k}y^k,\end{aligned}
$$

<a id="b38"></a>

符合要求。这里的关键是利用帕斯卡恒等式化简计算过程第四行方括号中的表达式。

<a id="b39"></a>

<strong>38.</strong> 由练习 37 可知，从 (0, 0) 到 (n − k, k) 有 $\binom{n-k+k}k=\binom nk$ 条路径，从 (0, 0) 到 (k, n − k) 有 $\binom{k+n-k}{n-k}=\binom n{n-k}$ 条路径。根据对称性，这两个数必定相同（将图形沿 45<sup>◦</sup> 直线翻转）。

[原题](dm-6-4.md#b174)

<a id="b40"></a>

<strong>40.</strong> 以 (n + 1 − k, k) 为终点的路径，最后一步必定向上或向右。若最后一步向上，就来自 (n + 1 − k, k − 1)，若向右，就来自 (n − k, k)。这条路径不可能同时经过这两个点。因此到达 (n + 1−k, k) 的路径数等于到达 (n + 1−k, k−1) 的路径数加上到达 (n−k, k) 的路径数。由练习 37 可得 $\binom{n+1-k+k}k=\binom{n+1-k+k-1}{k-1}+\binom{n-k+k}k$，化简即为 $\binom{n+1}k=\binom n{k-1}+\binom nk$，这就是帕斯卡恒等式。

[原题](dm-6-4.md#b176)

<a id="b41"></a>

<strong>42.</strong> 按照提示，先注意到可以从 k = 1 开始求和，因为 k = 0 对应的项为 0。左边按子集中的元素个数分类，计算按提示所述方式选取子集的方案数。注意，若子集的大小为 k，则每个指定元素都有 k 种选法。对于右边，首先注意到 n(n + 1)2<sup>n−2</sup> = n(n − 1 + 2)2<sup>n−2</sup> = n(n − 1)2<sup>n−2</sup> + n2<sup>n−1</sup>。第一项计算两个指定元素不同时的选法数（先选出这两个元素，再从其余元素中任选一个子集，作为所选子集的剩余部分）。第二项计算两个指定元素相同时的选法数（先选出这个元素，再从其余元素中任选一个子集，作为所选子集的剩余部分）。注意，即使 n = 1，这个方法也适用。

[原题](dm-6-4.md#b178)
