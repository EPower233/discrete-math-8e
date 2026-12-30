# 4.5 同余的应用

原版第 20–22 页 · [English](../en/dm-sup-4-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 各小题都需要计算 k <strong>mod</strong> 101，即除以 101 求余数。用内部保留 13 位有效数字的计算器即可完成。只需把给定的数除以 101，减去结果的整数部分，再将剩下的小数部分乘以 101。结果会极其接近某个整数，这个整数就是答案。

[原题](dm-4-5.md#b82)

<a id="b1"></a>

<strong>a)</strong> 58 <strong>b)</strong> 60 <strong>c)</strong> 52 <strong>d)</strong> 3

<a id="b2"></a>

<strong>4.</strong> 计算如下：h(k<sub>1</sub>) = 1524；h(k<sub>2</sub>) = 578；h(k<sub>3</sub>) = 578，发生冲突，h(k<sub>3</sub>, 1) = 2505，故给 k<sub>3</sub> 分配存储位置 2505；h(k<sub>4</sub>) = 2376；h(k<sub>5</sub>) = 3960；h(k<sub>6</sub>) = 1526；h(k<sub>7</sub>) = 2854；h(k<sub>8</sub>) = 1526，发生冲突，h(k<sub>8</sub>, 1) = 4927，故给 k<sub>8</sub> 分配存储位置 4927；h(k<sub>9</sub>) = 3960，发生冲突，h(k<sub>9</sub>, 1) = 6100 ≡ 1131 (mod 4969)，故给 k<sub>9</sub> 分配存储位置 1131；h(k<sub>10</sub>) = 3960，发生冲突，h(k<sub>10</sub>, 1) = 4702，故给 k<sub>10</sub> 分配存储位置 4702。注意，探查序列中从未需要超过 i = 1 这一步。

[原题](dm-4-5.md#b91)

<a id="b3"></a>

<strong>6.</strong> 直接用公式计算即可。已知 x<sub>0</sub> = 3。于是 x<sub>1</sub> = (4 · 3 + 1) <strong>mod</strong> 7 = 13 <strong>mod</strong> 7 = 6；x<sub>2</sub> = (4 · 6 + 1) <strong>mod</strong> 7 = 25 <strong>mod</strong> 7 = 4；x<sub>3</sub> = (4 · 4 + 1) <strong>mod</strong> 7 = 17 <strong>mod</strong> 7 = 3。从此以后，序列必定不断重复 3、6、4、3、6、4、……。

[原题](dm-4-5.md#b93)

<a id="b4"></a>

<strong>8.</strong> 假设这个过程的输入为模数 (m ≥ 2)、乘数 (a)、增量 (c)、种子 (x<sub>0</sub>) 和所需的伪随机数个数 (n)。输出为序列 {x<sub>i</sub>}。

[原题](dm-4-5.md#b95)

<a id="b5"></a>

```
procedure pseudorandom(m, a, c, x₀, n : nonnegative integers)
for i := 1 to n
    x_{i} := (ax_{i−1} + c) mod m
```

<a id="b6"></a>

<strong>10.</strong> 按题意操作。因为 3792<sup>2</sup> = 14379264，中间四位是 3792，恰好就是起始的数。所以这个序列毫无随机性，它是常数序列！类似地，2916<sup>2</sup> = 08503056, 5030<sup>2</sup> = 25300900, 3009<sup>2</sup> = 09054081，且 0540<sup>2</sup> = 00291600，又得到了起始的数，因此这个序列退化为周期为 4 的重复序列。

[原题](dm-4-5.md#b98)

<a id="b7"></a>

<strong>12.</strong> 题目要求从 x<sub>0</sub> = 3 开始应用公式 $x_{n+1}=x_n^2\ \mathbf{mod}\ 11$。于是 x<sub>1</sub> = 3<sup>2</sup> <strong>mod</strong> 11 = 9，x<sub>3</sub> = 9<sup>2</sup> <strong>mod</strong> 11 = 4, x<sub>4</sub> = 4<sup>2</sup> <strong>mod</strong> 11 = 5, x<sub>5</sub> = 5<sup>2</sup> <strong>mod</strong> 11 = 3，又回到了起点。这里生成的序列为 3, 9, 4, 5, 3, 9, 4, 5, . . .。

[原题](dm-4-5.md#b101)

<a id="b8"></a>

<strong>14.</strong> 如果串中含有奇数个错误，那么包含校验位的串中 1 的个数与正确的个数相差一个奇数。这意味着 1 的个数会是奇数，与预期的偶数不同，因而我们知道有错误。如果串中含有偶数个错误，那么包含校验位的串中 1 的个数与正确的个数相差一个偶数。这意味着 1 的个数仍是预期的偶数，因此我们无法察觉有误。

[原题](dm-4-5.md#b107)

<a id="b9"></a>

<strong>16.</strong> 已知 1 · 0 + 2 · 3 + 3 · 2 + 4 · 1 + 5 · 5 + 6 · 0 + 7 · 0 + 8 · Q + 9 · 1 + 10 · 8 ≡ 0 (mod 11)。化简得 130 + 8Q ≡ 0 (mod 11)。两边减去 130，再利用 −130 = −12 · 11 + 2，化简得 8Q ≡ 2 (mod 11)。现在很容易用试算法（或[第 4.4 节](dm-4-4.md)的方法）求得 Q = 3（因为 24 ≡ 2 (mod 11))。

[原题](dm-4-5.md#b109)

<a id="b10"></a>

<strong>18.</strong> 各小题都只需计算 x<sub>1</sub> + x<sub>2</sub> + · · · + x<sub>10</sub> <strong>mod</strong> 9。手算最简便的办法是用「弃九法」，即遇到和为 9 的数就将它们去掉。

[原题](dm-4-5.md#b112)

<a id="b11"></a>

<strong>a)</strong> 7 + 5 + 5 + 5 + 6 + 1 + 8 + 8 + 7 + 3 <strong>mod</strong> 9 = 1 <strong>b)</strong> 5 <strong>c)</strong> 2 <strong>d)</strong> 0

<a id="b12"></a>

<strong>20.</strong> 各小题都要解方程 x<sub>1</sub> + x<sub>2</sub> + · · · + x<sub>10</sub> ≡ x<sub>11</sub> (mod 9)，求出缺失的数字。通过观察很容易做到这一点（可以用弃九法）。

[原题](dm-4-5.md#b122)

<a id="b13"></a>

<strong>a)</strong>

$$
Q + 1 + 2 + 2 + 3 + 1 + 3 + 9 + 7 + 8 \equiv 4 (\mathrm{mod}\,9) \Rightarrow Q \equiv 4 (\mathrm{mod}\,9) \Rightarrow Q = 4
$$

<a id="b14"></a>

<strong>b)</strong> 6 + 7 + 0 + 2 + 1 + 2 + 0 + Q + 9 + 8 ≡ 8 (mod 9) ⇒ Q + 8 ≡ 8 (mod 9) ⇒ Q ≡ 0 (mod 9)。有两个一位数 Q 能使此式成立，即 Q = 0 和 Q = 9，因此无法确切知道被弄模糊的数字原来是什么。

<a id="b15"></a>

<strong>c)</strong> 2 + 7 + Q + 4 + 1 + 0 + 0 + 7 + 7 + 3 ≡ 4 (mod 9) ⇒ Q + 4 ≡ 4 (mod 9) ⇒ Q ≡ 0 (mod 9)。有两个一位数 Q 能使这个式子成立，即 Q = 0 和 Q = 9，所以无法确定被污迹遮住的数字究竟是什么。

<a id="b16"></a>

<strong>d)</strong>

$$
2 + 1 + 3 + 2 + 7 + 9 + 0 + 3 + 2 + Q \equiv 1 (\mathrm{mod}\,9) \Rightarrow Q + 2 \equiv 1 (\mathrm{mod}\,9) \Rightarrow Q \equiv 8 (\mathrm{mod}\,9) \Rightarrow Q = 8
$$

<a id="b17"></a>

<strong>22.</strong> 如果某位数字变成一个与它模 9 不同余的值，那么题干中的等式所蕴含的同余关系就不再成立。因此，除了把 0 换成 9 或把 9 换成 0 外，所有单个数字的错误都能检测出来。

[原题](dm-4-5.md#b132)

<a id="b18"></a>

<strong>24.</strong> 各小题都要求解方程 3x<sub>1</sub> + x<sub>2</sub> + 3x<sub>3</sub> + x<sub>4</sub> + · · · + 3x<sub>11</sub> + x<sub>12</sub> ≡ 0 (mod 10) 中的 x<sub>12</sub>。由于只需留意最后一位数字，可以用心算完成。

[原题](dm-4-5.md#b134)

<a id="b19"></a>

<strong>a)</strong>

$$
3 \cdot 7 + 3 + 3 \cdot 2 + 3 + 3 \cdot 2 + 1 + 3 \cdot 8 + 4 + 3 \cdot 4 + 3 + 3 \cdot 4 + x_{12} \equiv 0 (\mathrm{mod}\,10) \Rightarrow x_{12} = 5
$$

<a id="b20"></a>

<strong>b)</strong>

$$
3 \cdot 6 + 3 + 3 \cdot 6 + 2 + 3 \cdot 3 + 9 + 3 \cdot 9 + 1 + 3 \cdot 3 + 4 + 3 \cdot 6 + x_{12} \equiv 0 (\mathrm{mod}\,10) \Rightarrow x_{12} = 2
$$

<a id="b21"></a>

<strong>c)</strong>

$$
3 \cdot 0 + 4 + 3 \cdot 5 + 8 + 3 \cdot 7 + 3 + 3 \cdot 2 + 0 + 3 \cdot 7 + 2 + 3 \cdot 0 + x_{12} \equiv 0 (\mathrm{mod}\,10) \Rightarrow x_{12} = 0
$$

<a id="b22"></a>

<strong>d)</strong>

$$
3 \cdot 9 + 3 + 3 \cdot 7 + 6 + 3 \cdot 4 + 3 + 3 \cdot 2 + 3 + 3 \cdot 3 + 4 + 3 \cdot 1 + x_{12} \equiv 0 (\mathrm{mod}\,10) \Rightarrow x_{12} = 3
$$

<a id="b23"></a>

<strong>26.</strong> 能。任何单个数字的错误都会使某个数字发生变化，例如由 x 变成 y，导致例 5 中同余式的一边与正确值相差 x − y 或 3(x − y)。由于 x − y ≢ 0 且 3(x − y) ≢ 0 (mod 10)（因为 3 和 10 互素），该同余式将不再成立。

[原题](dm-4-5.md#b144)

<a id="b24"></a>

<strong>28.</strong> 各小题都需要计算给定的 14 位数除以 7 所得的余数。

[原题](dm-4-5.md#b147)

<a id="b25"></a>

<strong>a)</strong>

$$
10237424413392 \bmod  7 = 1
$$

<strong>b)</strong>

$$
00032781811234 \bmod  7 = 4
$$

<a id="b26"></a>

<strong>c)</strong>

$$
00611232134231 \bmod  7 = 5
$$

<strong>d)</strong>

$$
00193222543435 \bmod  7 = 5
$$

<a id="b27"></a>

<strong>30.</strong> 将机票识别号的前 14 位数字组成一个 14 位数。若其右起第 n 位（以 n = 0 对应个位）发生变化，例如从 x 变成 y，那么这个 14 位数就与正确值相差 (x − y)10<sup>n</sup>。若该差值模 7 等于 0，就检测不出这个错误。由于 7 和 10 互素，当且仅当 |x − y| = 7 时才会出现这种情形。因此除了 0 ↔ 7, 1 ↔ 8, 2 ↔ 9 以外的错误都能检测出来。同样的推理也适用于校验位（当然，7、8 和 9 本来就不是有效的校验位数字）。

[原题](dm-4-5.md#b157)

<a id="b28"></a>

<strong>32.</strong> 由题干可知，要确定校验位 d<sub>8</sub>，需要计算 3d<sub>1</sub> + 4d<sub>2</sub> + 5d<sub>3</sub> + 6d<sub>4</sub> + 7d<sub>5</sub> + 8d<sub>6</sub> + 9d<sub>7</sub> <strong>mod</strong> 11。

[原题](dm-4-5.md#b160)

<a id="b29"></a>

<strong>a)</strong>

$$
3 \cdot 1 + 4 \cdot 5 + 5 \cdot 7 + 6 \cdot 0 + 7 \cdot 8 + 8 \cdot 6 + 9 \cdot 8 \bmod  11 = 3
$$

<a id="b30"></a>

<strong>b)</strong> 3 · 1 + 4 · 5 + 5 · 5 + 6 · 3 + 7 · 7 + 8 · 3 + 9 · 4 <strong>mod</strong> 11 = 10，所以校验位为 X。

<a id="b31"></a>

<strong>c)</strong>

$$
3 \cdot 1 + 4 \cdot 0 + 5 \cdot 8 + 6 \cdot 9 + 7 \cdot 7 + 8 \cdot 0 + 9 \cdot 8 \bmod  11 = 9
$$

<a id="b32"></a>

<strong>d)</strong>

$$
3 \cdot 1 + 4 \cdot 3 + 5 \cdot 8 + 6 \cdot 3 + 7 \cdot 8 + 8 \cdot 1 + 9 \cdot 1 \bmod  11 = 3
$$

<a id="b33"></a>

<strong>34.</strong> 能。任何单个数字的错误都会使某个数字发生变化，例如由 x 变成 y，导致题干中同余式的一边与正确值相差 a(x−y)，其中 a ∈ {1, 3, 4, 5, 6, 7, 8, 9}。由于 a 的这些取值都与 11 互素，所以 a(x − y) ≢ 0 (mod 11)，该同余式不再成立。

[原题](dm-4-5.md#b170)
