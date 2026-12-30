# 第 8 章 · 测验 1 解答

原版第 31 页 · [English](../en/dm-sup-test-8-1-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-8-1-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> 设 f(n) 是 n 周后的果蝇数，则对每个正整数 n 都有 f(n) = 6f(n − 1)，初始条件为 f(0) = 12。

[原题](dm-sup-test-8-1-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> 通过迭代可得 a<sub>n</sub> = 3a<sub>n−1</sub> = 3(3a<sub>n−2</sub>) = 3<sup>2</sup>a<sub>n−2</sub> = · · · = 3<sup>n</sup>a<sub>0</sub> = 2 · 3<sup>n</sup>。可以用数学归纳法验证这一结果。

[原题](dm-sup-test-8-1-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> 特征方程为 r<sup>2</sup> − 7r + 6 = (r − 1)(r − 6) = 0，特征根为 r = 1 和 r = 6。解具有 a<sub>n</sub> = c<sub>1</sub> · 1<sup>n</sup> + c<sub>2</sub> · 6<sup>n</sup> = c<sub>1</sub> + c<sub>2</sub> · 6<sup>n</sup> 的形式。由于 a<sub>0</sub> = −1 且 a<sub>1</sub> = 4，有 c<sub>1</sub> + c<sub>2</sub> = −1 和 c<sub>1</sub> + 6c<sub>2</sub> = 4。用第二个方程减去第一个方程得 5c<sub>2</sub> = 5，所以 c<sub>2</sub> = 1。由此可得 c<sub>1</sub> + 1 = −1，所以 c<sub>1</sub> = −2。故所求的解为 a<sub>n</sub> = −2 + 6<sup>n</sup>。

[原题](dm-sup-test-8-1-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> 反复使用递推关系，并尽可能化简，得到 f(81) = 2 · f(27) + 5 = 2·(2·f(9) + 5) + 5 = 4·f(9) + 15 = 4·(2·f(3) + 5) + 15 = 8·f(3) + 35 = 8·(2·f(1) + 5) + 35 = 16·f(1) + 75 = 16 · 7 + 75 = 187。

[原题](dm-sup-test-8-1-q.md#b3)

<a id="b4"></a>

<strong>5.</strong> 由容斥原理，|A∪B∪C| = |A| + |B| + |C|−|A∩B|−|A∩C|−|B∩C| + |A∩B∩C|。于是 175 = 100 + 100 + 100 − 60 − 50 − 40 + |A ∩ B ∩ C|。因此 |A ∩ B ∩ C| = 175 − 150 = 25。

[原题](dm-sup-test-8-1-q.md#b4)

<a id="b5"></a>

<strong>6.</strong> 不超过 1000 且既不能被 4 整除也不能被 6 整除的正整数共有 1000 − ⌊1000/4⌋ − ⌊1000/6⌋ + ⌊1000/12⌋ = 1000 − 250 − 166 + 83 = 667 个。这里利用了一个事实，即同时能被 4 和 6 整除的整数恰好是能被 12 整除的整数。

[原题](dm-sup-test-8-1-q.md#b5)

<a id="b6"></a>

<strong>7.</strong> 共有 4<sup>6</sup> − C(4, 3)3<sup>6</sup> + C(4, 2)2<sup>6</sup> − C(4, 1)1<sup>6</sup> = 4096 − 4 · 729 + 6 · 64 − 4 = 1560 个满射。

[原题](dm-sup-test-8-1-q.md#b6)

<a id="b7"></a>

<strong>8.</strong> {1, 2, 3, 4} 的错排就是这四个整数的排列中没有任何一个整数留在原位的那些排列。它们是 2143、2341、2413、3142、3412、3421、4123、4312 和 4321。

[原题](dm-sup-test-8-1-q.md#b7)

<a id="b8"></a>

<strong>9.</strong> 已知序列 1, 2, 3, 4, . . . 的生成函数为 $\displaystyle \frac1{(1-x)^2}$。因此，序列 0, 2, 3, 4, . . . 的生成函数就是从这个函数中去掉常数项所得的函数，即 $\displaystyle \frac1{(1-x)^2}-1$。由此可知，题给序列的生成函数就是最后这个函数除以 x，即 $\displaystyle \left(\frac1{(1-x)^2}-1\right)/x$。也可以将其写成 $\displaystyle \frac{2-x}{(1-x)^2}$。

[原题](dm-sup-test-8-1-q.md#b8)
