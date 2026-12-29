# 第 8 章 · 测验 2 解答

原版第 33 页 · [English](../en/dm-sup-test-8-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-8-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> (a) 设 a<sub>n</sub> 为上 n 级台阶的方法数。假设 n ≥ 4，则 a<sub>n</sub> = a<sub>n−2</sub> + a<sub>n−3</sub>，因为上 n 级台阶时，可以先上 n − 2 级，最后一步上 2 级，也可以先上 n − 3 级，最后一步上 3 级。

[原题](dm-sup-test-8-2-q.md#b0)

<a id="b1"></a>

(b) 容易看出，a<sub>1</sub> = 0, a<sub>2</sub> = 1，且 a<sub>3</sub> = 1。

<a id="b2"></a>

(c) 注意，a<sub>4</sub> = a<sub>2</sub> + a<sub>1</sub> = 1 + 0 = 1, a<sub>5</sub> = a<sub>3</sub> + a<sub>2</sub> = 1 + 1 = 2, a<sub>6</sub> = a<sub>4</sub> + a<sub>3</sub> = 1 + 1 = 2，a<sub>7</sub> = a<sub>5</sub> + a<sub>4</sub> = 2 + 1 = 3，且 a<sub>8</sub> = a<sub>6</sub> + a<sub>5</sub> = 2 + 2 = 4。

<a id="b3"></a>

<strong>2.</strong> 这个线性齐次递推关系的特征方程为 r<sup>2</sup> −8r −9 = (r −9)(r + 1) = 0，特征根为 r = 9 和 r = −1。因此解具有 a<sub>n</sub> = c<sub>1</sub> · 9<sup>n</sup> + c<sub>2</sub>(−1)<sup>n</sup> 的形式，其中 c<sub>1</sub> 和 c<sub>2</sub> 为常数。由 a<sub>0</sub> = 3 和 a<sub>1</sub> = 7 得 3 = c<sub>1</sub> + c<sub>2</sub> 和 7 = 9c<sub>1</sub> − c<sub>2</sub>。将这两个方程相加，得到 10 = 10c<sub>1</sub>，所以 c<sub>1</sub> = 1。把 c<sub>1</sub> 的这个值代入第一个方程，得到 c<sub>2</sub> = 2。因此所求的解为 a<sub>n</sub> = 9<sup>n</sup> + 2(−1)<sup>n</sup>。

[原题](dm-sup-test-8-2-q.md#b3)

<a id="b4"></a>

<strong>3.</strong> 有

$$
f(64)=3f(16)+\frac{64^2}{8}=3f(16)+512=3\left(3f(4)+\frac{16^2}{8}\right)+512=9f(4)+608=9\left(3f(1)+\frac{4^2}{8}\right)+608=27f(1)+626=27\cdot2+626=680.
$$

[原题](dm-sup-test-8-2-q.md#b4)

<a id="b5"></a>

<strong>4.</strong> 由容斥原理，不超过 1000 且能被 4、6 或 9 整除的正整数的个数等于 ⌊1000/4⌋ + ⌊1000/6⌋ + ⌊1000/9⌋ − ⌊1000/12⌋ − ⌊1000/36⌋ − ⌊1000/18⌋ + ⌊1000/36⌋ = 250 + 166 + 111 − 83 − 27 − 55 + 27 = 389。因此，不超过 1000 且不能被 4、6 或 9 中的任一个整除的正整数共有 1000 − 389 = 611 个。

[原题](dm-sup-test-8-2-q.md#b5)

<a id="b6"></a>

<strong>5.</strong> 把六项工作分配给四名员工，使每名员工至少分得一项工作，其方法数等于从一个有六个元素的集合到一个有四个元素的集合的满射数，即 4<sup>6</sup> − C(4, 3)3<sup>6</sup> + C(4, 2)2<sup>6</sup> − C(4, 1)1<sup>6</sup> = 4096 − 2916 + 384 − 4 = 1560。

[原题](dm-sup-test-8-2-q.md#b6)

<a id="b7"></a>

<strong>6.</strong> 在 12345 的排列中，只有 3 留在原位而其他整数都不在原位的排列数，等于 1、2、4、5 这 4 个整数的错排数，即 D<sub>4</sub> = 4!(1 − 1/1! + 1/2! − 1/3! + 1/4!) = 24(1 − 1 + 1/2 − 1/6 + 1/24) = 9。

[原题](dm-sup-test-8-2-q.md#b7)

<a id="b8"></a>

<strong>7.</strong> 设 G(x) 是序列 {a<sub>k</sub>} 的生成函数，即 $\displaystyle G(x)=\sum_{k=0}^\infty a_kx^k$。则 xG(x) = $\displaystyle \sum_{k=0}^\infty a_kx^{k+1}=\sum_{k=1}^\infty a_{k-1}x^k$。由给定的递推关系和初始条件可得 $\displaystyle G(x)-5xG(x)=\sum_{k=0}^\infty a_kx^k-5\sum_{k=1}^\infty a_{k-1}x^k=a_0+\sum_{k=1}^\infty(a_k-5a_{k-1})x^k=$ 3。因此 G(x)−5xG(x) = (1−5x)G(x) = 3，所以 G(x) = 3/(1−5x)。由[第 8.4 节](dm-8-4.md)[表 1](dm-8-4.md#b73) 中的一个恒等式可知 $\displaystyle G(x)=3\sum_{k=0}^\infty5^kx^k$。于是 a<sub>k</sub> = 3 · 5<sup>k</sup>。

[原题](dm-sup-test-8-2-q.md#b8)
