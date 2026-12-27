# 5.4 递归算法

原版第 21–25 页 · [English](../en/dm-sup-5-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 首先利用递归步骤写出 6! = 6 · 5!。然后反复使用递归步骤写出 5! = 5 · 4!, 4! = 4 · 3!, 3! = 3 · 2!, 2! = 2 · 1! 和 1! = 1 · 0!。代入 0! = 1 并逐步回代，可得 1! = 1·1 = 1, 2! = 2·1! = 2·1 = 2, 3! = 3·2! = 3·2 = 6, 4! = 4·3! = 4·6 = 24、5! = 5 · 4! = 5 · 24 = 120 和 6! = 6 · 5! = 6 · 120 = 720。

[原题](dm-5-4.md#b118)

<a id="b1"></a>

<strong>4.</strong> 首先，由于 n = 10 是偶数，利用 else if 子句可得

[原题](dm-5-4.md#b120)

<a id="b2"></a>

mpower(2, 10, 7) = mpower(2, 5, 7)<sup>2</sup> <strong>mod</strong> 7 .

<a id="b3"></a>

接着，利用 else 子句可得

<a id="b4"></a>

mpower(2, 5, 7) = (mpower(2, 2, 7)<sup>2</sup> <strong>mod</strong> 7 · 2 <strong>mod</strong> 7) <strong>mod</strong> 7 .

<a id="b5"></a>

然后再次利用 else if 子句可得

<a id="b6"></a>

mpower(2, 2, 7) = mpower(2, 1, 7)<sup>2</sup> <strong>mod</strong> 7 .

<a id="b7"></a>

再次利用 else 子句，有

<a id="b8"></a>

mpower(2, 1, 7) = (mpower(2, 0, 7)<sup>2</sup> <strong>mod</strong> 7 · 2 <strong>mod</strong> 7) <strong>mod</strong> 7 .

<a id="b9"></a>

最后，利用 if 子句可得 mpower(2, 0, 7) = 1。现在从后往前计算：mpower(2, 1, 7) = (1<sup>2</sup> <strong>mod</strong> 7 · 2 <strong>mod</strong> 7) <strong>mod</strong> 7 = 2，mpower(2, 2, 7) = 2<sup>2</sup> <strong>mod</strong> 7 = 4，mpower(2, 5, 7) = (4<sup>2</sup> <strong>mod</strong> 7 · 2 <strong>mod</strong> 7) <strong>mod</strong> 7 = 4，最后得到 mpower(2, 10, 7) = 4<sup>2</sup> <strong>mod</strong> 7 = 2。因此得出 2<sup>10</sup> <strong>mod</strong> 7 = 2。

<a id="b10"></a>

<strong>6.</strong> 对这个输入，算法利用 else 子句得到 gcd(12, 17) = gcd(17 <strong>mod</strong> 12, 12) = gcd(5, 12)。再次利用这个子句得到 gcd(5, 12) = gcd(12 <strong>mod</strong> 5, 5) = gcd(2, 5)，然后得到 gcd(2, 5) = gcd(5 <strong>mod</strong> 2, 2) = gcd(1, 2)，再用一次得到 gcd(1, 2) = gcd(2 <strong>mod</strong> 1, 1) = gcd(0, 1)。最后，为求 gcd(0, 1)，由于 a = 0，利用第一步得到 gcd(0, 1) = 1。因此算法算得 gcd(12, 17) = 1。

[原题](dm-5-4.md#b122)

<a id="b11"></a>

<strong>8.</strong> 前 n 个正整数之和等于前 n − 1 个正整数之和加上 n。由这个简单的观察结果就得到了这里给出的递归算法。

[原题](dm-5-4.md#b124)

<a id="b12"></a>

```
procedure sum of first(n : positive integer)
if n = 1 then return 1
else return sum of first(n − 1) + n
```

<a id="b13"></a>

<strong>10.</strong> 这个递归算法将最后一个元素与其余所有元素的最大值进行比较。假设输入以序列的形式给出。

[原题](dm-5-4.md#b126)

<a id="b14"></a>

```
procedure max(a₁, a₂,..., a_{n} : integers)
if n = 1 then return a₁
else
    m := max(a₁, a₂,..., a_{n−1})
    if m > a_{n} then return m
    else return a_{n}
```

<a id="b15"></a>

<strong>12.</strong> 这是效率较低的方法。

[原题](dm-5-4.md#b128)

<a id="b16"></a>

```
procedure power(x, n, m : positive integers)
if n = 1 then return x mod m
else return (x · power(x, n − 1, m)) mod m
```

<a id="b17"></a>

<strong>14.</strong> 这个问题其实颇为微妙。递归算法既要记录众数究竟是多少，又要记录众数出现了多少次。我们用文字描述这个算法，省去伪代码。输入是整数表 a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>，记为 L。若 n = 1（基础情形），则输出众数为 a<sub>1</sub>，出现 1 次。对于递归情形 (n &gt; 1)，从 L 中删除项 a<sub>n</sub> 以及 L 中所有等于 a<sub>n</sub> 的项，得到新表 L<sup>′</sup>。令 k 为删除的项数。若 k = n（换言之，若 L<sup>′</sup> 是空表），则输出众数为 a<sub>n</sub>，出现 n 次。否则，对 L<sup>′</sup> 递归应用该算法，得到一个众数 m，出现 t 次。此时若 t ≥ k，则输出众数为 m，出现 t 次；否则输出众数为 a<sub>n</sub>，出现 k 次。

[原题](dm-5-4.md#b130)

<a id="b18"></a>

<strong>16.</strong> 只取第一个正整数时，和为 1，而这正是递归算法在 n = 1 时给出的答案，所以基础步骤正确。现在假设当 n = k 时算法正确。若 n = k + 1，则执行算法中的 else 子句，将 k + 1 加到前 k 个正整数的和（假设已正确算出）上。因此算法正确地求出了前 k + 1 个正整数的和。

[原题](dm-5-4.md#b132)

<a id="b19"></a>

<strong>18.</strong> 对 n 作数学归纳。若 n = 0，则由定义知 0! = 1，因此 if 子句正确处理了这一基础情形。现在固定 k ≥ 0，并假定归纳假设成立，即算法能正确算出 k!。考虑输入为 k + 1 时的情形。由于 k + 1 &gt; 0，执行 else 子句，答案等于算法在输入为 k 时的输出（根据归纳假设为 k!）乘以 k + 1。但由定义，k! · (k + 1) = (k + 1)!，所以输入为 k + 1 时算法也正确。

[原题](dm-5-4.md#b134)

<a id="b20"></a>

<strong>20.</strong> 对 y 的值作归纳。当 y = 0 时，乘积 xy = 0，算法正确地返回了这个值。假设算法对较小的 y 值都正确，考察它对 y 的执行情况。若 y 为偶数（且此时必定至少为 2），算法就计算 x 与 y/2 的乘积的 2 倍。由于乘积的计算是正确的（根据归纳假设），所得结果等于 2(x·y/2)，再由乘法的交换律和结合律可知，这等于 xy。类似地，当 y 为奇数时，算法计算 x 与 (y − 1)/2 的乘积的 2 倍，然后加上 x。由于乘积的计算是正确的（根据归纳假设），所得结果等于 2(x · (y − 1)/2) + x，再由代数运算律可知，这等于 xy − x + x = xy。

[原题](dm-5-4.md#b136)

<a id="b21"></a>

<strong>22.</strong> 只含一个整数的表中，最大元素就是这个整数，而这正是递归算法在 n = 1 时给出的答案，所以基础步骤正确。现在假设当 n = k 时算法正确。若 n = k + 1，则执行算法中的 else 子句。首先，根据归纳假设，算法正确地将 m 设为表中前 k 个整数中的最大值。然后算法返回这个值与第 (k + 1) 个元素中较大的一个作为答案。这显然就是整个表中的最大元素。因此，算法能正确地找出给定整数表的最大值。

[原题](dm-5-4.md#b138)

<a id="b22"></a>

<strong>24.</strong> 利用题中的提示。

[原题](dm-5-4.md#b140)

<a id="b23"></a>

```
procedure twopower(n : positive integer, a : real number)
if n = 1 then return a²
else return twopower(n − 1, a)²
```

<a id="b24"></a>

<strong>26.</strong> 采用练习 24 的思路，再利用 n 为偶数时 a<sup>n</sup> = (a<sup>n/2</sup>)<sup>2</sup>、n 为奇数时 a<sup>n</sup> = a · (a<sup>(n−1)/2</sup>)<sup>2</sup> 这一事实，得到下面的递归算法。实质上，我们在这里隐含地使用了 n 的二进制展开式。

[原题](dm-5-4.md#b142)

<a id="b25"></a>

```
procedure fastpower(n : positive integer, a : real number)
if n = 1 then return a
else if n is even then return fastpower(n/2, a)²
else return a · fastpower((n − 1)/2, a)²
```

<a id="b26"></a>

<strong>28.</strong> 计算 f<sub>7</sub> 时，算法 7 需要做 f<sub>8</sub> − 1 = 20 次加法，算法 8 需要做 7 − 1 = 6 次加法。

[原题](dm-5-4.md#b144)

<a id="b27"></a>

<strong>30.</strong> 这基本上就是算法 8，只是运算和初始条件不同。

[原题](dm-5-4.md#b146)

<a id="b28"></a>

```
procedure iterative(n : nonnegative integer)
if n = 0 then y := 1
else
    x := 1
    y := 2
    for i := 1 to n − 1
        z := x · y
        x := y
        y := z
return y {序列的第 n 项}
```

<a id="b29"></a>

<strong>32.</strong> 这与计算斐波那契数的递归过程非常相似。注意，可以把三种基础情形（停止规则）合并成一种。

[原题](dm-5-4.md#b148)

<a id="b30"></a>

```
procedure sequence(n : nonnegative integer)
if n < 3 then return n + 1
else return sequence(n − 1) + sequence(n − 2) + sequence(n − 3)
```

<a id="b31"></a>

<strong>34.</strong> 这里迭代算法的效率高得多。若用递归算法计算，最终会一遍又一遍地重复计算较小的值（数列中靠前的项）（不妨试试 n = 5)。

[原题](dm-5-4.md#b150)

<a id="b32"></a>

<strong>36.</strong> 计算 P(m, m) 就得到答案，其中 P 是下面的过程，只需将[第 5.3 节](dm-5-3.md)[练习 49](dm-5-3.md#b301) 中的递归定义直接写成算法就能得到。

[原题](dm-5-4.md#b152)

<a id="b33"></a>

```
procedure P(m, n : positive integers)
if m = 1 then return 1
else if n = 1 then return 1
else if m < n then return P(m, m)
else if m = n then return 1 + P(m, m − 1)
else return P(m, n − 1) + P(m − n, n)
```

<a id="b34"></a>

<strong>38.</strong> 下面的算法几乎可以直接写出。

[原题](dm-5-4.md#b154)

<a id="b35"></a>

```
procedure power(w : bit string, i : nonnegative integer)
if i = 0 then return λ
else return w concatenated with power(w, i − 1)
```

<a id="b36"></a>

<strong>40.</strong> 若 i = 0，则根据定义，w<sup>i</sup> 是零个 w 连接而成的串，因此输出空串是正确的。按归纳法，若算法能正确返回 w 的 i 次幂，那么再连接一个 w，就能正确返回 w 的 (i + 1) 次幂。

[原题](dm-5-4.md#b156)

<a id="b37"></a>

<strong>42.</strong> 若 n = 3，则该多边形已经完成三角剖分。否则，由[第 5.2 节](dm-5-2.md)[引理 1](dm-5-2.md#b69) 可知该多边形有一条对角线，画出它。这条对角线把多边形分成两个多边形，每个的顶点数都少于 n。对这两个多边形分别递归应用本算法进行三角剖分，所得结果就是原多边形的三角剖分。

[原题](dm-5-4.md#b158)

<a id="b38"></a>

<strong>44.</strong> 过程与例 9 解答中给出的相同。下面用一棵树和一棵倒置的树展示如何将序列拆开，再重新合并。

[原题](dm-5-4.md#b160)

<a id="b39"></a>

![Diagram · 5.4 Recursive Algorithms · p. 24](../../assets/dm-sup/09-024-001.svg)

<a id="b40"></a>

<strong>46.</strong> 由引理 1 之前的分析可知，比较次数为 m + n − r，其中两个表分别有 m 和 n 个元素，r 为一个表耗尽时另一个表中剩余的元素个数。本题中 m = n = 5，因此答案总是 10 − r。

[原题](dm-5-4.md#b162)

<a id="b41"></a>

<strong>a)</strong> 答案为 10 − 1 = 9，因为第一个表耗尽时，第二个表只剩 1 个元素。

<a id="b42"></a>

<strong>b)</strong> 答案为 10 − 5 = 5，因为第一个表耗尽时，第二个表还剩 5 个元素。

<a id="b43"></a>

<strong>c)</strong> 答案为 10 − 2 = 8，因为第一个表耗尽时，第二个表还剩 2 个元素。

<a id="b44"></a>

<strong>48.</strong> 各小题都需要证明，在最坏情况下必须进行一定次数的比较，然后给出一个能用这么多次比较完成合并的算法。

[原题](dm-5-4.md#b167)

<a id="b45"></a>

<strong>a)</strong> 共有 5 种可能的结果（第一个表中的元素可以大于第二个表中的 0、1、2、3 或 4 个元素）。因此根据决策树理论（见[第 11.2 节](dm-11-2.md)），至少需要比较 ⌈log 5⌉ = 3 次。利用二分查找可以达到这个下界：先将第一个表中的元素与第二个表中的第二个元素比较，接着最多再比较两次，就能找到这个元素的正确位置。

<a id="b46"></a>

<strong>b)</strong> 算法 10 用 5 次比较合并这两个表。必须证明在最坏情况下需要 5 次比较。简单套用决策树理论无济于事，因为 ⌈log 15⌉ = 4（为第一个表中的元素在第二个表中选择插入位置共有 C(5 + 2 − 1, 2) = 15 种方法）。不妨设两个表依次为 a<sub>1</sub>, a<sub>2</sub> 和 b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>4</sub>，均已有序。不失一般性，假设第一次比较的是 a<sub>1</sub> 和 b<sub>i</sub>。若 i ≥ 2 且 a<sub>1</sub> &lt; b<sub>i</sub>，则仍有至少 9 种可能的结果，还需要比较 ⌈log 9⌉ = 4 次。若 i = 1 且 a<sub>1</sub> &gt; b<sub>1</sub>，则有 10 种可能的结果，仍需再比较 4 次。

<a id="b47"></a>

<strong>c)</strong> 共有 C(5 + 3 − 1, 3) = 35 种结果，因此至少需要比较 ⌈log 35⌉ = 6 次。另一方面，算法 10 只用 6 次比较。

<a id="b48"></a>

<strong>d)</strong> 共有 C(5 + 4 − 1, 4) = 70 种结果，因此至少需要比较 ⌈log 70⌉ = 7 次。另一方面，算法 10 只用 7 次比较。

<a id="b49"></a>

<strong>50.</strong> 第一趟将表拆成两个表，第一个表包含所有小于 3 的元素（即 1 和 2），第二个表包含所有大于 3 的元素，即 5, 7, 8, 9, 4, 6（按此顺序）。一旦用快速排序（递归地）将两个表分别排好序，就完成了排序。下面用一系列表展示整个过程。圆括号内的数是算法在当前递归层放到正确位置上的数，方括号内的元素是先前已经放到正确位置上的元素。共需五层递归。12(3)578946，(1)2\[3\]4(5)7896，\[1\](2)\[3\](4)\[5\]6(7)89，\[1\]\[2\]\[3\]\[4\]\[5\](6)\[7\](8)9，\[1\]\[2\]\[3\]\[4\]\[5\]\[6\]\[7\]\[8\](9)

[原题](dm-5-4.md#b174)

<a id="b50"></a>

<strong>52.</strong> 实际使用时，这个算法的编码方式与这里展示的有所不同，虽然需要更多次比较，但由于数据结构更简单（且排序是原地进行的），效率反而更高。将表 a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub> 记为 a，其他表也使用类似的记号。另外，我们将 a<sub>1</sub> 放在两个子表之间，不放在第一个子表的末尾，这样两个子表都不必再处理它。

[原题](dm-5-4.md#b176)

<a id="b51"></a>

```
procedure quick(a₁, a₂,..., a_{n})
b := the empty list
c := the empty list
temp := a₁
for i := 2 to n
    if a_{i} < a₁ then adjoin a_{i} to the end of list b
    else adjoin a_{i} to the end of list c
{记号约定为 m = length(b)，k = length(c)}
if m ≠ 0 then quick(b₁, b₂,..., b_{m})
if k ≠ 0 then quick(c₁, c₂,..., c_{k})
{现在将排好序的表放回 a 中}
for i := 1 to m
    a_{i} := b_{i}
a_{m+1} := temp
for i := 1 to k
    a_{m+i+1} := c_{i}
{表 a 现已排好序}
```

<a id="b52"></a>

<strong>54.</strong> 在最好情况下，初次划分需要 3 次比较，得到两个待排序的子表，长度分别为 1 和 2。它们分别需要 0 次和 1 次比较，至此整个表已经排好序。因此答案为 3 + 0 + 1 = 4。

[原题](dm-5-4.md#b178)
