# 7.4 期望与方差

原版第 10–14 页 · [English](../en/dm-sup-7-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 根据定理 2，n 次伯努利试验中成功次数的期望为 np。本题中 n = 10，p = 1/2。因此成功次数（即出现正面的次数）的期望为 10·(1/2) = 5。

[原题](dm-7-4.md#b231)

<a id="b1"></a>

<strong>4.</strong> 与练习 2 完全相同，只是 p = 0.6。因此出现正面的次数的期望为 10 · 0.6 = 6。

[原题](dm-7-4.md#b233)

<a id="b2"></a>

<strong>6.</strong> 选取中奖号码时共有 C(50, 6) 种等可能的结果。因此赢得 1000 万美元的概率为 1/C(50, 6)，赢得 0 美元的概率为 1 − (1/C(50, 6))。根据定义，奖金的期望为 10,000,000 · 1/C(50, 6) + 0 = 10,000,000/15,890,700 ≈ 0.63 美元。

[原题](dm-7-4.md#b235)

<a id="b3"></a>

<strong>8.</strong> 根据定理 3，和的期望等于期望之和。在本题中，可设随机变量 X 表示第一枚骰子的点数，随机变量 Y 表示第二枚骰子的点数，随机变量 Z 表示第三枚骰子的点数。分别计算 X、Y 和 Z 的期望时，都可以忽略当前没有考虑的其他骰子的结果。于是只看第一枚骰子，算得 X 的期望为

[原题](dm-7-4.md#b237)

<a id="b4"></a>

$$
1\cdot\frac16+2\cdot\frac16+3\cdot\frac16+4\cdot\frac16+5\cdot\frac16+6\cdot\frac16=3.5.
$$

<a id="b5"></a>

同理，E(Y ) = 3.5，E(Z) = 3.5。因此 E(X + Y + Z) = 3 · 3.5 = 10.5。

<a id="b6"></a>

<strong>10.</strong> 这个试验有 6 种不同的结果。设随机变量 X 为抛硬币的次数。对于 i = 1, 2, . . . , 6，需要计算 X = i 的概率。当 i &lt; 6 时，要使这一事件发生，前 i − 1 次抛掷中必须恰好出现一次反面，共有 i − 1 种可能。由于抛掷 i 次共有 2<sup>i</sup> 种等可能的结果，所以 p(X = i) = (i − 1)/2<sup>i</sup>。于是有 p(X = 1) = 0，p(X = 2) = 1/4, p(X = 3) = 2/8 = 1/4, p(X = 4) = 3/16, p(X = 5) = 4/32 = 1/8。为计算 p(X = 6)，注意到前五次抛掷中恰好出现一次反面或没有出现反面时，就会发生这一事件（概率为 5/32 + 1/32 = 6/32 = 3/16)。作为验算，可以看到 0 + 1/4 + 1/4 + 3/16 + 1/8 + 3/16 = 1。将 i 与 p(X = i) 的乘积求和，算出抛掷次数的期望为 1·0 + 2·1/4 + 3·1/4 + 4·3/16 + 5·1/8 + 6·3/16 = 3.75。

[原题](dm-7-4.md#b239)

<a id="b7"></a>

<strong>12.</strong> 若 X 为掷骰子的次数，则 X 服从参数为 p = 1/6 的几何分布。

[原题](dm-7-4.md#b241)

<a id="b8"></a>

<strong>a)</strong> p(X = n) = (1 − p)<sup>n−1</sup>p = (5/6)<sup>n−1</sup>(1/6) = 5<sup>n−1</sup>/6<sup>n</sup>

<a id="b9"></a>

<strong>b)</strong> 由定理 4 得 1/(1/6) = 6

<a id="b10"></a>

<strong>14.</strong> 需要证明 $\sum _{k=1}^\infty (1-p)^{k-1}p=\sum _{i=0}^\infty (1-p)^i p=1$。这是首项为 p、公比为 1 − p 的等比级数，公比的绝对值小于 1。因此该级数收敛，且其和为 p/(1 − (1 − p)) = 1。

[原题](dm-7-4.md#b245)

<a id="b11"></a>

<strong>16.</strong> 需要证明 p(X = i 且 Y = j) 并不总是等于 p(X = i)p(Y = j)。试取 i = j = 2，可见前者为 0（因为正面次数与反面次数之和必须等于抛掷次数 2），而后者为 (1/4)(1/4) = 1/16。

[原题](dm-7-4.md#b247)

<a id="b12"></a>

<strong>18.</strong> 注意，根据最大值的定义以及 X 和 Y 都只取非负值这一事实，对每个结果 s 都有 Z(s) ≤ X(s) + Y (s)。于是

[原题](dm-7-4.md#b249)

<a id="b13"></a>

$$
E(Z)=\sum_{s\in S}p(s)Z(s)\le\sum_{s\in S}p(s)(X(s)+Y(s))=\sum_{s\in S}p(s)X(s)+\sum_{s\in S}p(s)Y(s)=E(X)+E(Y).
$$

<a id="b14"></a>

<strong>20.</strong> 对 n 用归纳法。n = 1 时结论显然成立，n = 2 的情形就是定理 5。假设等式对 n 成立，考虑 $E\Bigl(\prod _{i=1}^{n+1}X_i\Bigr)$。令 $Y=\prod _{i=1}^n X_i$。根据归纳假设，$E(Y)=\prod _{i=1}^n E(X_i)$。各个 X<sub>i</sub> 相互独立，保证了 Y 和 X<sub>n+1</sub> 独立。因此由定理 5，E(Y X<sub>n+1</sub>) = E(Y )E(X<sub>n+1</sub>)。结论随即成立。

[原题](dm-7-4.md#b251)

<a id="b15"></a>

<strong>22.</strong> 本题基本上只需应用定义：

[原题](dm-7-4.md#b255)

<a id="b16"></a>

$$
\begin{aligned}E(X)&=\sum_r r\cdot P(X=r)\\&=\sum_r r\cdot\left(\sum_{j=1}^n P(X=r\cap S_j)\right)\\&=\sum_r r\cdot\left(\sum_{j=1}^n P(X=r\mid S_j)\cdot P(S_j)\right)\end{aligned}
$$

<a id="b17"></a>

$$
\begin{aligned}&=\sum_{j=1}^n\left(\sum_r r\cdot P(X=r\mid S_j)\right)\cdot P(S_j)\\&=\sum_{j=1}^n E(X\mid S_j)\cdot P(S_j)\end{aligned}
$$

<a id="b18"></a>

<strong>24.</strong> 由期望的定义可得 $E(I_A)=\sum _{s\in S}p(s)I_A(s)=\sum _{s\in A}p(s)$，因为当 s ∈ A 时 I<sub>A</sub>(s) 为 1，当 s ∉ A 时则为 0。而根据定义有 $\sum _{s\in A}p(s)=p(A)$。

[原题](dm-7-4.md#b257)

<a id="b19"></a>

<strong>26.</strong> 根据定义，$E(X)=\sum _{k=1}^\infty k\cdot p(X=k)$。将它展开并重新分组（由于各项均为正数，即使是无穷和，这样重新分组也有效）：

[原题](dm-7-4.md#b259)

<a id="b20"></a>

E(X) = p(X = 1) + (p(X = 2) + p(X = 2)) + (p(X = 3) + p(X = 3) + p(X = 3)) + · · ·<br>= (p(X = 1) + p(X = 2) + p(X = 3) + · · · ) + (p(X = 2) + p(X = 3) + · · · ) + (p(X = 3) + · · · ) + · · · .

<a id="b21"></a>

而这恰好是 p(A<sub>1</sub>) + p(A<sub>2</sub>) + p(A<sub>3</sub>) + · · ·，即得所证。

<a id="b22"></a>

<strong>28.</strong> 由例 18 可知，n 次伯努利试验中成功次数的方差为 npq。这里 n = 10，p = 1/6，q = 5/6。因此方差为 25/18。

[原题](dm-7-4.md#b261)

<a id="b23"></a>

<strong>30.</strong> 这是一道利用本节定义和定理进行代数运算的练习。根据定理 6，左边为 E(X<sup>2</sup>Y <sup>2</sup>) − E(XY )<sup>2</sup>。由于 X 和 Y 独立，它等于 E(X<sup>2</sup>)E(Y <sup>2</sup>) − E(X)<sup>2</sup>E(Y )<sup>2</sup>。右边为

[原题](dm-7-4.md#b265)

<a id="b24"></a>

E(X)<sup>2</sup>V (Y ) + V (X)V (Y ) + E(Y )<sup>2</sup>V (X) = V (Y )(E(X)<sup>2</sup> + V (X)) + E(Y )<sup>2</sup>V (X)<br>= (E(Y <sup>2</sup>) − E(Y )<sup>2</sup>)(E(X)<sup>2</sup> + V (X)) + E(Y )<sup>2</sup>V (X)<br>= E(Y <sup>2</sup>)E(X)<sup>2</sup> + E(Y <sup>2</sup>)V (X) − E(Y )<sup>2</sup>E(X)<sup>2</sup><br>= E(Y <sup>2</sup>)E(X)<sup>2</sup> + E(Y <sup>2</sup>)(E(X<sup>2</sup>) − E(X)<sup>2</sup>) − E(Y )<sup>2</sup>E(X)<sup>2</sup><br>= E(Y <sup>2</sup>)E(X<sup>2</sup>) − E(Y )<sup>2</sup>E(X)<sup>2</sup> ,

<a id="b25"></a>

二者相同。

<a id="b26"></a>

<strong>32.</strong> 一个鲜明的例子是取 Y = −X。此时两个随机变量的和恒等于 0，所以和的方差当然为 0；但方差之和为 2V (X)，因为 Y 与 X 的方差相同。再举一个更具体的例子，令 X 为抛一次硬币时正面朝上的次数，Y 为反面朝上的次数。由例 14，V (X) = V (Y ) = 1/4；但显然 X + Y = 1，所以 V (X + Y ) = 0。

[原题](dm-7-4.md#b267)

<a id="b27"></a>

<strong>34.</strong> 实际上，只需照搬定理 7 的证明，将两个事件的和换成 n 个事件的和即可。代数运算只稍微复杂一些。我们将使用求和记号。注意，由分配律有

[原题](dm-7-4.md#b272)

<a id="b28"></a>

$$
\left(\sum_{i=1}^n a_i\right)^2=\sum_{i=1}^n a_i^2+2\sum_{1\le i<j\le n}a_i a_j.
$$

<a id="b29"></a>

由定理 6 得

<a id="b30"></a>

$$
V\left(\sum_{i=1}^n X_i\right)=E\left(\left(\sum_{i=1}^n X_i\right)^2\right)-\left(E\left(\sum_{i=1}^n X_i\right)\right)^2.
$$

<a id="b31"></a>

由代数运算和期望的线性性质可得

<a id="b32"></a>

$$
\begin{aligned}V\left(\sum_{i=1}^n X_i\right)&=E\left(\sum_{i=1}^n X_i^2+2\sum_{1\le i<j\le n}X_iX_j\right)-\left(\sum_{i=1}^n E(X_i)\right)^2\\&=\sum_{i=1}^n E(X_i^2)+2\sum_{1\le i<j\le n}E(X_iX_j)-\sum_{i=1}^n E(X_i)^2-2\sum_{1\le i<j\le n}E(X_i)E(X_j).\end{aligned}
$$

<a id="b33"></a>

由于这些事件两两独立，由定理 5 可得 E(X<sub>i</sub>X<sub>j</sub>) = E(X<sub>i</sub>)E(X<sub>j</sub>)。由此推出

<a id="b34"></a>

$$
V\left(\sum_{i=1}^n X_i\right)=\sum_{i=1}^n(E(X_i^2)-E(X_i)^2)=\sum_{i=1}^n V(X_i).
$$

<a id="b35"></a>

<strong>36.</strong> 仿照例 19，利用例 18 给出的 V (X) = (0.6)(0.4)n = 0.24n，并取 $r=\sqrt n$，应用切比雪夫不等式，得到 $p(|X(s)-E(X)|\ge \sqrt n)\le V(X)/r^2=(0.24n)/(\sqrt n)^2=0.24$。

[原题](dm-7-4.md#b274)

<a id="b36"></a>

<strong>38.</strong> 有趣的是，马尔可夫曾在俄国师从切比雪夫。有一点需要注意，方差的单位是罐的平方，所以方差是 1000 罐²，不能说是 1000 罐（X 的方差的单位是原量单位的平方，原量为 X )。因此，衡量每天灌装罐数波动幅度的量约为这个数的平方根，即约 31 罐。

[原题](dm-7-4.md#b276)

<a id="b37"></a>

<strong>a)</strong> 已知 E(X) = 10,000，取 a = 11,000。则 p(X ≥ 11,000) ≤ 10,000/11,000 = 10/11。这个估计并不太好。

<a id="b38"></a>

<strong>b)</strong> 在定理 8 中取 r = 1000。灌装罐数与其期望值 10,000 至少相差 1000 的概率至多为 1000/1000<sup>2</sup> = 0.001。因此，该厂灌装的罐数在 9,000 到 11,000 之间的概率至少为 0.999。这个估计也不太好，因为若每天的灌装罐数通常与平均值 10,000 只差约 31 罐，那么差值超过这一数量的 30 倍几乎是不可能的，其概率远远小于千分之一。

<a id="b39"></a>

<strong>40.</strong> 由于

[原题](dm-7-4.md#b282)

<a id="b40"></a>

$$
\sum_{i=1}^n\frac{i}{n(n+1)}=\frac1{n(n+1)}\sum_{i=1}^n i=\frac1{n(n+1)}\frac{n(n+1)}2=\frac12,
$$

<a id="b41"></a>

所以该元素不在表中的概率为 1/2。我们知道（见例 8），若该元素不在表中，则需要比较 2n + 2 次；若它是表中第 i 个元素，则需要比较 2i + 1 次。因此比较次数的期望为

<a id="b42"></a>

$$
\frac12(2n+2)+\sum_{i=1}^n\frac{i}{n(n+1)}(2i+1).
$$

<a id="b43"></a>

要计算这个和，除了使用 $\sum _{i=1}^n i=n(n+1)/2$ 这一事实以外，还用到 $\sum _{i=1}^n i^2=$ n(n + 1)(2n + 1)/6 这一事实：

<a id="b44"></a>

$$
\begin{aligned}\frac12(2n+2)+\sum_{i=1}^n\frac{i}{n(n+1)}(2i+1)&=n+1+\frac2{n(n+1)}\sum_{i=1}^n i^2+\frac1{n(n+1)}\sum_{i=1}^n i\\&=n+1+\frac2{n(n+1)}\frac{n(n+1)(2n+1)}6+\frac1{n(n+1)}\frac{n(n+1)}2\\&=n+1+\frac{(2n+1)}3+\frac12=\frac{10n+11}6\end{aligned}
$$

<a id="b45"></a>

<strong>42. a)</strong> n! 个排列中的每一个都以 1/n! 的概率出现，因此 E(X) 显然就是对所有这些排列求得的平均比较次数。

[原题](dm-7-4.md#b294)

<a id="b46"></a>

<strong>b)</strong> 求和式对每个无序对 jk 都只考虑一次，若第 j 小的元素和第 k 小的元素进行了比较，就计入 1（否则计入 0）。因此求和式统计的是比较次数，正是 X 的定义。注意，按照算法的执行方式，每轮中用作比较基准的元素都被放在两个子表之间，所以这一轮结束后，它就不会再与任何其他元素比较。

<a id="b47"></a>

<strong>c)</strong> 对 (b) 小题等式两边取期望。由期望的线性性质有 $E(X)=\sum _{k=2}^n\sum _{j=1}^{n-1} E(I_{j,k})$，而由定理 2（取 n = 1) 可知，E(I<sub>j,k</sub>) 就是题中所说的概率。

<a id="b48"></a>

<strong>d)</strong> 对 n 作强归纳证明。当 n = 2 时结论成立，因为此时两个元素确实比较了一次，且 2/(k − j + 1) = 2/(2 − 1 + 1) = 1。假定归纳假设成立，考察快速排序的第一轮。设第一个位置上的元素（本轮用作比较基准的元素）是第 i 小的元素。若 j &lt; i &lt; k，则第 j 小的元素被放入第一个子表，第 k 小的元素被放入第二个子表，因此这两个元素永远不会比较。在随机排列中，这种情况发生的概率为 (k − j − 1)/n。若 i = j 或 i = k，则第 j 小的元素与第 k 小的元素会在这一轮比较。这种情况发生的概率为 2/n。若 i &lt; j，则第 j 小的元素和第 k 小的元素都被放入第二个子表，因此根据归纳假设，它们以后进行比较的概率为 2/(k − j + 1)。若 i &gt; k，情形类似。i &lt; j 的概率为 (j − 1)/n，i &gt; k 的概率为 (n − k)/n。综合上述各项，所求的比较发生的概率为

<a id="b49"></a>

$$
0\cdot\frac{k-j-1}n+1\cdot\frac2n+\frac2{k-j+1}\cdot\left(\frac{j-1}n+\frac{n-k}n\right),
$$

<a id="b50"></a>

稍作代数运算，这就化简为 2/(k − j + 1)，即得所证。

<a id="b51"></a>

<strong>e)</strong> 根据前两小题，需要证明

<a id="b52"></a>

$$
\sum_{k=2}^n\sum_{j-1}^{k-1}\frac2{k-j+1}=2(n+1)\sum_{i=2}^n\frac1i-2(n-1).
$$

> 校注　第 42 题 (e) 的内层求和下限 j − 1 应为 j = 1。由 (c) 可知，固定 k 后，j 从 1 取到 k − 1。

<a id="b53"></a>

这可以用归纳法证明，不过相当费力。

<a id="b54"></a>

<strong>f)</strong> 由前两小题可立即得到这一结论。

<a id="b55"></a>

<strong>44.</strong> 利用下列事实（定理 3）对定义式作一些代数变换，即可证明这一点：和（或差）的期望等于期望的和（或差），常数与随机变量之积的期望等于该常数乘以随机变量的期望。

[原题](dm-7-4.md#b303)

<a id="b56"></a>

Cov(X, Y ) = E((X − E(X)) · (Y − E(Y ))) = E(XY − Y · E(X) − X · E(Y ) + E(X) · E(Y ))<br>= E(XY ) − E(Y ) · E(X) − E(X) · E(Y ) + E(X) · E(Y ) = E(XY ) − E(X) · E(Y )

<a id="b57"></a>

若 X 和 Y 独立，则由定理 5 可知，最后两项相等，因此它们的差为 0。

<a id="b58"></a>

<strong>46.</strong> 可以利用练习 44 的结论。很容易看出 E(X) = 7 且 E(Y ) = 7（见例 4）。为了求 XY 的期望，构造下表，列出 36 种等可能的结果所对应的 2i(i + j) 的值 (i 为行标，j 为列标）：

[原题](dm-7-4.md#b305)

<a id="b59"></a>

|   | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 4 | 6 | 8 | 10 | 12 | 14 |
| 2 | 12 | 16 | 20 | 24 | 28 | 32 |
| 3 | 24 | 30 | 36 | 42 | 48 | 54 |
| 4 | 40 | 48 | 56 | 64 | 72 | 80 |
| 5 | 60 | 70 | 80 | 90 | 100 | 110 |
| 6 | 84 | 96 | 108 | 120 | 132 | 144 |

<a id="b60"></a>

因此 XY 的期望等于表中各项之和除以 36，即 1974/36 = 329/6。故协方差为 329/6 − 7 · 7 = 35/6 ≈ 5.8。

<a id="b61"></a>

<strong>48.</strong> 令 X = X<sub>1</sub> + X<sub>2</sub> + · · · + X<sub>m</sub>，其中若第 i 个球落入第一个箱子，则 X<sub>i</sub> = 1，否则 X<sub>i</sub> = 0。于是 X 是落入第一个箱子里的球数，故题目要求计算 E(X)。显然 E(X<sub>i</sub>) = p(X<sub>i</sub> = 1) = 1/n。因此根据期望的线性性质（定理 3），落入第一个箱子的球数的期望为 m/n。

[原题](dm-7-4.md#b307)
