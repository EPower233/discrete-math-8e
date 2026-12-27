# 第 4 章补充练习

原版第 24–27 页 · [English](../en/dm-sup-4-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 每周有七天。因此，要确定 n 天中有多少个整周，就要看 n 中有多少个 7。这正是 n <strong>div</strong> 7 所给出的结果。

[原题](dm-4-review.md#b91)

<a id="b1"></a>

<strong>b)</strong> 每天有 24 小时。因此，要确定 n 小时中有多少个整天，就要看 n 中有多少个 24。这正是 n <strong>div</strong> 24 所给出的结果。

<a id="b2"></a>

<strong>4.</strong> 令 $q=\bigl\lceil \frac ad-\frac12\bigr\rceil$，r = a−dq。这样就保证了 a = dq +r，所以只需再证明 −d/2 &lt; r ≤ d/2。由于 $q-1<\frac ad-\frac12\le q$，可得（各部分乘以 d 再加上 $d/2)\quad dq-\frac d2<a\le dq+\frac d2$，所以 $-\frac d2<a-dq\le \frac d2$，符合要求。

[原题](dm-4-review.md#b94)

<a id="b3"></a>

<strong>6.</strong> 由[第 4.1 节](dm-4-1.md)[练习 44](dm-4-1.md#b242) 可知，整数的平方模 4 与 0 或 1 同余，其中奇数的平方显然模 4 与 1 同余。因此两个奇数的平方之和模 4 与 2 同余，不可能是平方数。

[原题](dm-4-review.md#b96)

<a id="b4"></a>

<strong>8.</strong> 若该方程有整数解，则根据定义有 x<sup>2</sup> ≡ 2 (mod 5)。然而，很容易算出（如[第 4.1 节](dm-4-1.md)[练习 46](dm-4-1.md#b244)），形如 5k 的整数的平方模 5 与 0 同余，形如 5k + 1 的整数的平方模 5 与 1 同余，形如 5k + 2 的整数的平方模 5 与 4 同余，形如 5k + 3 的整数的平方模 5 与 4 同余，形如 5k + 4 的整数的平方模 5 与 1 同余。这就产生了矛盾，所以方程无解。

[原题](dm-4-review.md#b98)

<a id="b5"></a>

<strong>10.</strong> 3 在二进制中的作用与 11 在十进制中的作用相同（根本原因是 (11)<sub>2</sub> = 3)。十进制中判断能否被 11 整除的规则是，d<sub>n</sub>d<sub>n−1</sub> . . . d<sub>2</sub>d<sub>1</sub>d<sub>0</sub> 能被 11 整除当且仅当交错和 d<sub>0</sub> − d<sub>1</sub> + d<sub>2</sub> − · · · + (−1)<sup>n</sup>d<sub>n</sub> 能被 11 整除。这里相应的规则是，(d<sub>n</sub>d<sub>n−1</sub> . . . d<sub>2</sub>d<sub>1</sub>d<sub>0</sub>)<sub>2</sub> 能被 3 整除当且仅当交错和 d<sub>0</sub> −d<sub>1</sub> + d<sub>2</sub> −· · · + (−1)<sup>n</sup>d<sub>n</sub> 能被 3 整除。例如，27 = (11011)<sub>2</sub> 能被 3 整除，因为 1 − 1 + 0 − 1 + 1 = 0 能被 3 整除。证明依据如下事实。若 n 为偶数，则 2<sup>n</sup> − 1 ≡ 0 (mod 3)，若 n 为奇数，则 2<sup>n</sup> + 1 ≡ 0 (mod 3)。于是有

[原题](dm-4-review.md#b100)

<a id="b6"></a>

(d<sub>n</sub>d<sub>n−1</sub> . . . d<sub>2</sub>d<sub>1</sub>d<sub>0</sub>)<sub>2</sub> = d<sub>0</sub> + 2d<sub>1</sub> + 2<sup>2</sup>d<sub>2</sub> + 2<sup>3</sup>d<sub>3</sub> + · · · 2<sup>n</sup>d<sub>n</sub><br>= d<sub>0</sub> + (3k<sub>1</sub> − 1)d<sub>1</sub> + (3k<sub>2</sub> + 1)d<sub>2</sub> + (3k<sub>3</sub> − 1)d<sub>3</sub> + · · · + (3k<sub>n</sub> + (−1)<sup>n</sup>)d<sub>n</sub><br>= \[d<sub>0</sub> − d<sub>1</sub> + d<sub>2</sub> − · · · + (−1)<sup>n</sup>d<sub>n</sub>\] + \[3(k<sub>1</sub>d<sub>1</sub> + k<sub>2</sub>d<sub>2</sub> + k<sub>3</sub>d<sub>3</sub> + · · · + k<sub>n</sub>d<sub>n</sub>)\]

<a id="b7"></a>

其中各整数为 k<sub>1</sub> = 1, k<sub>2</sub> = 1, k<sub>3</sub> = 3, k<sub>4</sub> = 5, k<sub>5</sub> = 11, . . .。第二个括号中的表达式总能被 3 整除，所以整个数能被 3 整除当且仅当交错和能被 3 整除。

<a id="b8"></a>

<strong>12.</strong> 由练习 11 可知，至多需要提 n 个问题（猜测）。此外，至少也要提这么多个是/否问题，因为如果问题更少，根据鸽巢原理，就会有两个数给出相同的一组回答，我们就无法准确猜出这个数。因此复杂度为提问 n 次。（不包括 n = 0 的情形，因为此时无需提问。）在本题和上一题中，我们始终假定“在……之间”包括两个端点。

[原题](dm-4-review.md#b102)

<a id="b9"></a>

<strong>14.</strong> 首先注意，由于 a 和 b 都必须大于 1，序列 ⌊ka⌋ 和 ⌊kb⌋ 各自都不会将同一个正整数列出两次。问题在于是否有某个正整数同时出现在两个序列中，或者根本没有出现。令 N(x, n) 表示集合 { ⌊kx⌋ | k 为正整数 } 中小于或等于 n 的正整数个数。那么只需证明 N(a, n) + N(b, n) = n 成立，其中变量可取任意正整数 n.（这样，在合并考察所有的 ⌊ka⌋ 和 ⌊kb⌋ 时，就不可能有正整数被遗漏或出现两次。）现在，N(a, n) 是满足 ⌊ka⌋ ≤ n 的正整数 k 的个数，也就是满足 ka &lt; n + 1 的正整数 k 的个数。由于 a 是无理数，这个数目显然为 ⌊(n + 1)/a⌋。对 b 有类似的结论。令 f(x) 表示 x 的小数部分（即 f(x) = x − ⌊x⌋)。于是有

[原题](dm-4-review.md#b104)

<a id="b10"></a>

$$
N(a,n)+N(b,n)=\left\lfloor\frac{n+1}a\right\rfloor+\left\lfloor\frac{n+1}b\right\rfloor=\frac{n+1}a-f\left(\frac{n+1}a\right)+\frac{n+1}b-f\left(\frac{n+1}b\right).
$$

<a id="b11"></a>

但这里右边第一项和第三项之和为 n + 1，因为已知 (1/a) + (1/b) = 1。第二项和第四项都是严格介于 0 与 1 之间的分数，而整个表达式是整数，所以这两个分数之和必为 1。因此上式的值为 n + 1 − 1 = n，符合要求。

<a id="b12"></a>

<strong>16.</strong> 这些数的前几项为 Q<sub>1</sub> = 2, Q<sub>2</sub> = 3, Q<sub>3</sub> = 7, Q<sub>4</sub> = 25 和 Q<sub>5</sub> = 121。虽然前三个是素数，但接下来的两个都不是。事实上，利用计算机代数系统可知，从 Q<sub>4</sub> 到 Q<sub>10</sub> = 3,628,801 = 11 · 329,891 都不是素数。在前 100 项中，其余的素数只有 Q<sub>11</sub>, Q<sub>27</sub>, Q<sub>37</sub>, Q<sub>41</sub>, Q<sub>73</sub> 和 Q<sub>77</sub>。

[原题](dm-4-review.md#b106)

<a id="b13"></a>

<strong>18.</strong> 这里可以用反置法给出一个巧妙的证明，即证明若 n 不是素数，则其因子之和不等于 n + 1。分两种情形。若 n = 1，则因子之和为 1 ≠ 1 + 1。否则 n 是合数，可以写成 n = ab，其中 a 和 b 都是 n 的因子，既不等于 1，也不等于 n（尽管可能有 a = b)。于是 n 至少有三个不同的因子 1, a 和 n，它们的和显然不等于 n + 1。反置法证明完毕。还应注意，这个命题的逆命题也成立，即若 n 是素数，则其因子之和为 n + 1（因为它的因子只有 1 和它自身）。

[原题](dm-4-review.md#b108)

<a id="b14"></a>

<strong>20.</strong> 本题要求找出相差 6 的最小的一对相邻素数。查素数表可知，它们是 23 和 29，所以最小的五个连续合数为 24、25、26、27 和 28。

[原题](dm-4-review.md#b110)

<a id="b15"></a>

<strong>22.</strong> 解本题唯一合理的办法是使用计算机代数系统，例如支持循环且内置了素性检验功能的 Maple。答案是 7、37、67、97、127、157（即公差为 30）。对七个素数的同类问题，公差为 150。搜索由八个素数组成的等差数列时，找到了一个首项为 17、公差为 6930 的数列。

[原题](dm-4-review.md#b112)

<a id="b16"></a>

<strong>24.</strong> 从 1 到 100 的各数中，每出现一个因数 2，所给数的末尾就有一个 0。计数方法如下。所有偶数都有一个因数 2，这样的数有 100/2 = 50 个。所有 4 的倍数还多一个因数 2，这样的数有 100/4 = 25 个。所有 8 的倍数又多一个因数 2，这样的数有 ⌊100/8⌋ = 12 个，依此类推。因此答案为 50 + 25 + 12 + 6 + 3 + 1 = 97。

[原题](dm-4-review.md#b114)

<a id="b17"></a>

<strong>26.</strong> 需要依次除以 233、144、89、55、34、21、13、8、5、3、2 和 1，共做 12 次除法。

[原题](dm-4-review.md#b116)

<a id="b18"></a>

<strong>28. a)</strong> 第一个陈述显然成立。对于第二个陈述，若 a 和 b 都是偶数，则 2 当然是它们的最大公因数的一个因数，而除去这个因数 2 后，剩下的因数必为原来两数各除以 2 所得两数的最大公因数。对于第三个陈述，若 a 为偶数而 b 为奇数，则 a 的因数 2 不会出现在最大公因数中，故可略去。最后，在[第 4.3 节](dm-4-3.md)[引理 1](dm-4-3.md#b145) 中取 q = 1，即得最后一个陈述（尽管用了这个记号，引理 1 并没有要求 q 必须是商）。

[原题](dm-4-review.md#b118)

<a id="b19"></a>

<strong>b)</strong> 将 (a) 小题实现为算法时，所有步骤都只需比较、减法和将偶数除以 2。由于除以 2 就是向右移一位，因而只用到了这里提及的运算。（注意，算法还需要两条化简规则：若 a 为奇数且 b 为偶数，则 gcd(a, b) = gcd(a, b/2)；若 a &lt; b，则交换 a 和 b。）

<a id="b20"></a>

<strong>c)</strong> 我们用一串等式展示算法的执行过程，每个等式表示一步。

<a id="b21"></a>

gcd(1202, 4848) = gcd(4848, 1202) = 2 gcd(2424, 601) = 2 gcd(1212, 601) = 2 gcd(606, 601)<br>= 2 gcd(303, 601) = 2 gcd(601, 303) = 2 gcd(298, 303) = 2 gcd(303, 298)<br>= 2 gcd(303, 149) = 2 gcd(154, 149) = 2 gcd(77, 149) = 2 gcd(149, 77)<br>= 2 gcd(72, 77) = 2 gcd(77, 72) = 2 gcd(77, 36) = 2 gcd(77, 18)<br>= 2 gcd(77, 9) = 2 gcd(68, 9) = 2 gcd(34, 9) = 2 gcd(17, 9)<br>= 2 gcd(8, 9) = 2 gcd(9, 8) = 2 gcd(9, 4) = 2 gcd(9, 2)<br>= 2 gcd(9, 1) = 2 gcd(8, 1) = 2 gcd(4, 1) = 2 gcd(2, 1)<br>= 2 gcd(1, 1) = 2

<a id="b22"></a>

<strong>30.</strong> 不妨试用[第 4.3 节](dm-4-3.md)[定理 3](dm-4-3.md#b40) 的证明所采用的策略。假设形如 3k + 1 的素数只有 p<sub>1</sub>, p<sub>2</sub>, . . . , p<sub>n</sub>。注意，这种形式的素数相乘，所得的积仍具有这种形式，因为 (3k<sub>1</sub> + 1)(3k<sub>2</sub> + 1) = 9k<sub>1</sub>k<sub>2</sub> + 3k<sub>1</sub> + 3k<sub>2</sub> + 1 = 3(3k<sub>1</sub>k<sub>2</sub> + k<sub>1</sub> + k<sub>2</sub>) + 1。可以试着考察 3p<sub>1</sub>p<sub>2</sub> · · · p<sub>n</sub> + 1，它也具有这种形式。由算术基本定理可知，它有素因数，而且显然没有一个 p<sub>i</sub> 是它的因数。遗憾的是，不能保证它的素因数中一定有形如 3k + 1 的数，因为两个不具有这种形式的素数，即形如 3k + 2 的素数，其乘积也形如 3k + 1。事实上，(3k<sub>1</sub> + 2)(3k<sub>2</sub> + 2) = 9k<sub>1</sub>k<sub>2</sub> + 6k<sub>1</sub> + 6k<sub>2</sub> + 4 = 3(3k<sub>1</sub>k<sub>2</sub> + 2k<sub>1</sub> + 2k<sub>2</sub> + 1) + 1。因此证明到这里就进行不下去了。

[原题](dm-4-review.md#b122)

<a id="b23"></a>

<strong>32.</strong> 用反证法证明。假设 $p>\sqrt [3]n$，其中 p 是 n 的最小素因数，但 n/p 既不是素数，也不等于 1。则 p<sup>3</sup> &gt; n，故 p<sup>2</sup> &gt; n/p。由假设有 n/p = a · b，其中 a, b &gt; 1。由于 a · b &lt; p<sup>2</sup>，a 和 b 中至少有一个小于 p。不失一般性，假设这个数是 a。于是 a 是 n 的一个小于 p 的因数，故 a 的任一素因数都是 n 的一个小于 p 的素因数，这与假设矛盾。

[原题](dm-4-review.md#b124)

<a id="b24"></a>

<strong>34.</strong> 需要使这四个数中的每一对都有一个公共因数。共有六对，因此不妨用前六个素数作为公共因数。将这四个数记为 a, b, c 和 d。让 a 和 b 有公因数 2，a 和 c 有公因数 3，a 和 d 有公因数 5，b 和 c 有公因数 7，b 和 d 有公因数 11，c 和 d 有公因数 13。最简单的做法是令 a = 2 · 3 · 5 = 30，b = 2 · 7 · 11 = 154，c = 3 · 7 · 13 = 273，d = 5 · 11 · 13 = 715。这些数整体互素，因为没有大于 1 的数同时是它们四个的因数（事实上，每个素数至多是其中两个数的因数）。当然，还可以举出许多其他例子。

[原题](dm-4-review.md#b131)

<a id="b25"></a>

<strong>36.</strong> 若 x ≡ 3 (mod 9)，则存在某个整数 t 使 x = 3 + 9t。特别地，由此等式可知 3 | x。另一方面，第一个同余式表明，存在某个整数 s 使 x = 2 + 6s = 2 + 3 · (2s)，这意味着 x 除以 3 的余数为 2。显然这两个结论相互矛盾，因此两个同余方程没有公共解。

[原题](dm-4-review.md#b133)

<a id="b26"></a>

<strong>38. a)</strong> 这里要证明两个方向。先设 gcd(m<sub>1</sub>, m<sub>2</sub>) | a<sub>1</sub>−a<sub>2</sub>，不妨令 a<sub>1</sub>−a<sub>2</sub> = k·gcd(m<sub>1</sub>, m<sub>2</sub>)。由[第 4.3 节](dm-4-3.md)[定理 6](dm-4-3.md#b174) 可知，存在整数 s 和 t 使 gcd(m<sub>1</sub>, m<sub>2</sub>) = sm<sub>1</sub> + tm<sub>2</sub>。等式两边乘以 k，再代入第一个等式，得到 a<sub>1</sub> − a<sub>2</sub> = ksm<sub>1</sub> + ktm<sub>2</sub>，可改写为 a<sub>1</sub> − ksm<sub>1</sub> = a<sub>2</sub> + ktm<sub>2</sub>。这个共同的值显然模 m<sub>1</sub> 与 a<sub>1</sub> 同余，模 m<sub>2</sub> 与 a<sub>2</sub> 同余，所以它是给定方程组的一个解。反过来，假设方程组有解 x。则存在整数 s 和 t 使 x = a<sub>1</sub> + sm<sub>1</sub> = a<sub>2</sub> + tm<sub>2</sub>。这表明 a<sub>1</sub> − a<sub>2</sub> = tm<sub>2</sub> − sm<sub>1</sub>。但 gcd(m<sub>1</sub>, m<sub>2</sub>) 既整除 m<sub>1</sub> 又整除 m<sub>2</sub>，因而整除最后一个等式的右边。故它也整除左边的 a<sub>1</sub> − a<sub>2</sub>，即得所证。

[原题](dm-4-review.md#b135)

<a id="b27"></a>

<strong>b)</strong> 采用[第 4.4 节](dm-4-4.md)[练习 29](dm-4-4.md#b197) 和 [30](dm-4-4.md#b198) 中概述的思路。首先证明，若 a ≡ b (mod m<sub>1</sub>) 且 a ≡ b (mod m<sub>2</sub>)，则 a ≡ b (mod lcm(m<sub>1</sub>, m<sub>2</sub>))。第一个假设表明 m<sub>1</sub> | a − b，第二个假设表明 m<sub>2</sub> | a−b。因此 a−b 是 m<sub>1</sub> 和 m<sub>2</sub> 的公倍数。若 a−b 不是 lcm(m<sub>1</sub>, m<sub>2</sub>) 的倍数，则 (a−b) <strong>mod</strong> lcm(m<sub>1</sub>, m<sub>2</sub>) 也会是一个公倍数，这与 lcm(m<sub>1</sub>, m<sub>2</sub>) 的定义矛盾。因此 a − b 是 lcm(m<sub>1</sub>, m<sub>2</sub>) 的倍数，即 a ≡ b (mod lcm(m<sub>1</sub>, m<sub>2</sub>))。现在假设给定的同余方程组有两个解。由于这两个解模 m<sub>1</sub> 同余（因为它们都同余于 a<sub>1</sub>)，且模 m<sub>2</sub> 同余（因为它们都同余于 a<sub>2</sub>)，根据刚才的证明，它们模 lcm(m<sub>1</sub>, m<sub>2</sub>) 必定同余。这正是所要证明的结论。

<a id="b28"></a>

<strong>40.</strong> 注意，35 的素因数分解为 5·7。因此只需证明，对与 5 和 7 都互素的整数 n，有 5 | n<sup>12</sup>−1 且 7 | n<sup>12</sup>−1。对于这样的整数，由费马小定理可知 n<sup>4</sup> ≡ 1 (mod 5) 且 n<sup>6</sup> ≡ 1 (mod 7)。于是有 n<sup>12</sup>−1 ≡ (n<sup>4</sup>)<sup>3</sup>−1 ≡ 1<sup>3</sup>−1 = 0 (mod 5) 和 n<sup>12</sup>−1 ≡ (n<sup>6</sup>)<sup>2</sup>−1 ≡ 1<sup>2</sup>−1 = 0 (mod 7)。

[原题](dm-4-review.md#b138)

<a id="b29"></a>

<strong>42.</strong> 各小题都只需计算 (a<sub>1</sub> + a<sub>3</sub> + · · · + a<sub>13</sub>) + 3(a<sub>2</sub> + a<sub>4</sub> + · · · + a<sub>12</sub>) <strong>mod</strong> 10，检查结果是否等于 0。

[原题](dm-4-review.md#b141)

<a id="b30"></a>

<strong>a)</strong> (9 + 8 + 0 + 3 + 0 + 7 + 1) + 3(7 + 0 + 7 + 2 + 6 + 9) <strong>mod</strong> 10 = 1，无效

<a id="b31"></a>

<strong>b)</strong> (9 + 8 + 4 + 4 + 4 + 2 + 1) + 3(7 + 0 + 5 + 2 + 5 + 1) <strong>mod</strong> 10 = 2，无效

<a id="b32"></a>

<strong>c)</strong> (9 + 8 + 1 + 1 + 8 + 1 + 0) + 3(7 + 3 + 6 + 4 + 4 + 0) <strong>mod</strong> 10 = 0，有效

<a id="b33"></a>

<strong>d)</strong> (9 + 8 + 2 + 1 + 0 + 7 + 9) + 3(7 + 0 + 0 + 1 + 1 + 9) <strong>mod</strong> 10 = 0，有效

<a id="b34"></a>

<strong>44.</strong> 若交换两个奇数位置上的数字，或交换两个偶数位置上的数字，则和不变，因而检测不出这种错误。

[原题](dm-4-review.md#b147)

<a id="b35"></a>

<strong>46.</strong> 因为 3、7 和 1 都与 10 互素，改变任何一位数字都会改变和模 10 的值，使同余式不再成立。显然，只在 d<sub>1</sub>, d<sub>4</sub> 和 d<sub>7</sub> 之间发生的换位错误无法检测出来（在 {d<sub>2</sub>, d<sub>5</sub>, d<sub>8</sub>} 内部或 {d<sub>3</sub>, d<sub>6</sub>, d<sub>9</sub>}) 内部换位也一样。若不同组的两个数字发生换位错误，当两数相差不为 5 时能检测出来，相差为 5 时则检测不出来（例如交换 1 与 6，或交换 2 与 7，等等）。下面以一种情形说明理由（其他情形类似）。假设交换 d<sub>1</sub> = x 和 d<sub>2</sub> = y，则和的增量为 3(y − x) + 7(x − y) = 4(x − y)。这个增量模 10 为 0 当且仅当 4(x − y) 不是 10 的倍数，这又等价于 x − y 不是 5 的倍数。

[原题](dm-4-review.md#b150)

<a id="b36"></a>

<strong>48. a)</strong> 种子为 23（X）。将它与明文的第一个字符 13（N）相加并取 mod 26 得到 10，即 K。因此密文的第一个字符是 K。密钥流的下一个字符是前面提到的 13（N），将它与 O（14）相加得到 1（B），因此密文的下一个字符是 B。照此继续，得到加密消息 KBK A LAL XBUQ XH RHGKLH。

[原题](dm-4-review.md#b153)

<a id="b37"></a>

<strong>b)</strong> 种子仍为 23（X）。将它与明文的第一个字符 13（N）相加并取 mod 26 得到 10，即 K。因此密文的第一个字符是 K。密钥流的下一个字符是前面提到的 K（10），将它与 O（14）相加得到 24（Y），因此密文的下一个字符是 Y。照此继续，得到加密消息 KYU CU NUY RZLP IW ZDFNQU。
