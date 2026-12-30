# 期末考试 2 解答

原版第 58–59 页 · [English](../en/dm-sup-final-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-final-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> 这个集合等式有多种不同的证明方法。一种方法是利用已知成立的集合恒等式。可得 $\overline{(A-B)}=\overline{(A\cap\overline B)}=\overline A\cup\overline{(\overline B)}=\overline A\cup B$，这里使用了德摩根律和双重取补律。

[原题](dm-sup-final-2-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> 假设 a 是奇整数，则 a = 2k + 1。有 a<sup>4</sup> = (2k + 1)<sup>4</sup> = 16k<sup>4</sup> + 32k<sup>3</sup> + 24k<sup>2</sup> + 8k + 1 = 16(k<sup>4</sup> + 2k<sup>3</sup>) + 8k(3k + 1) + 1。若 k 为偶数，则 8k = 16l，其中 k = 2l，所以 a<sup>4</sup> = 16N + 1，其中 N 是整数。若 k 为奇数，则 3k + 1 = 3(2l + 1) + 1 = 6l + 4 = 2m，其中 m = 3l + 2，所以仍有 a<sup>4</sup> = 16N + 1，其中 N 是整数。由此可知，只要 a 是奇整数，就有 a ≡ 1 (mod 16)。

[原题](dm-sup-final-2-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> 用两张 3 美分的邮票可以凑成 6 美分的邮资，这就完成了基础步骤。现在假设可以凑成 n 美分的邮资，其中 n 是大于等于 6 的正整数。若凑成 n 美分的邮资时用了一张 3 美分的邮票，就把它换成一张 4 美分的邮票，得到 n + 1 美分的邮资。否则，若只用了 4 美分的邮票，则至少用了两张，把其中两张 4 美分的邮票换成三张 3 美分的邮票，就得到 n + 1 美分的邮资。

[原题](dm-sup-final-2-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> 长度为 10 且至少含有八个 1 的比特串的个数，等于其中恰含八个 1、恰含九个 1 和恰含十个 1 的比特串的个数之和。恰含八个 1 的串有 C(10, 8) = 10!/(2!8!) = 45 个，恰含九个 1 的串有 C(10, 9) = 10 个，恰含十个 1 的串有 C(10, 10) = 1 个。因此长度为 10 且至少含有八个 1 的比特串有 45 + 10 + 1 = 56 个。

[原题](dm-sup-final-2-q.md#b3)

<a id="b4"></a>

<strong>5.</strong> (a) 从一个有四个元素的集合到一个有三个元素的集合，共有 3<sup>4</sup> = 81 个函数。

[原题](dm-sup-final-2-q.md#b4)

<a id="b5"></a>

(b) 由于 4 &gt; 3，从一个有四个元素的集合到一个有三个元素的集合不存在单射。

<a id="b6"></a>

(c) 从一个有四个元素的集合到一个有三个元素的集合的满射函数共有 3<sup>4</sup> − C(3, 2)2<sup>4</sup> + C(3, 1)1<sup>4</sup> = 81 − 48 + 3 = 36 个。

<a id="b7"></a>

<strong>6.</strong> 要确定一个对称关系，只需对满足 i ≠ j 的各对元素指定 (i, j) 和 (j, i) 是否同属于该关系，并对集合中每个元素 i 指定 (i, i) 是否属于该关系。由于集合有八个元素，所以满足 i ≠ j 的 (i, j) 和 (j, i) 共有 C(8, 2) = 28 对，元素 i 共有八个。因此八元素集合上共有 2<sup>28+8</sup> = 2<sup>36</sup> 个对称关系。

[原题](dm-sup-final-2-q.md#b7)

<a id="b8"></a>

<strong>7.</strong> (a) 设 a 为整数。由于 m | a − a，所以 a ≡ a (mod m)。由此得 R 具有自反性。现在假设 (a, b) ∈ R。则 a ≡ b (mod m) 或 a ≡ −b (mod m)。容易看出，b ≡ a (mod m) 或 b ≡ −a (mod m)。因此 (b, a) ∈ R。由此得 R 具有对称性。现在假设 (a, b) ∈ R 且 (b, c) ∈ R。则 a ≡ b (mod m) 或 a ≡ −b (mod m)，并且 b ≡ c (mod m) 或 b ≡ −c (mod m)。容易看出，四种组合中的每一种都能推出 a ≡ c (mod m) 或 a ≡ −c (mod m)。因此 (a, c) ∈ R，所以 R 具有传递性。

[原题](dm-sup-final-2-q.md#b8)

<a id="b9"></a>

(b) 令 m = 4。R 的等价类为 \[0\]<sub>R</sub> = { a ∈ <strong>Z</strong> | a ≡ 0 (mod 4) } = {. . . , −8, −4, 0, 4, 8, . . .}, \[1\]<sub>R</sub> = { a ∈ <strong>Z</strong> | a ≡ ±1 (mod 4) } = {. . . , −5, −3, −1, 1, 3, 5, . . .} 和 \[2\]<sub>R</sub> = { a ∈ <strong>Z</strong> | a ≡ 2 (mod 4) } = {. . . , −6, −2, 2, 6, . . .}。

<a id="b10"></a>

<strong>8.</strong> (a) 图 K<sub>2,5</sub> 有两个度为 5 的顶点和五个度为 2 的顶点。因此它有欧拉路径而没有欧拉回路。

[原题](dm-sup-final-2-q.md#b10)

<a id="b11"></a>

(b) 这个图中不存在哈密顿路径，因为任何包含全部五个度为 2 的顶点的路径都必须多次访问某些度为 5 的顶点。

<a id="b12"></a>

<strong>9.</strong> 有四个顶点的互不同构的无根树有两棵，如图所示。

[原题](dm-sup-final-2-q.md#b12)

<a id="b13"></a>

![Diagram · Final Exam 2 Solutions · p. 58](../../assets/dm-sup/19-058-004.svg)

<a id="b14"></a>

<strong>10.</strong> 构造如下二叉搜索树。

[原题](dm-sup-final-2-q.md#b13)

<a id="b15"></a>

![Diagram · Final Exam 2 Solutions · p. 59](../../assets/dm-sup/19-059-001.svg)

<a id="b16"></a>

<strong>11.</strong> 除非 x = y = z = 0，否则布尔函数 x + y + z 的值为 1，所以在这些变元的其他七种取值组合下，它的值均为 1。因此积之和展开式为 f(x, y, z) = x y z + x y z̅ + x y̅ z + x y̅ z̅ + x̅ y z + x̅ y z̅ + x̅ y̅ z。

[原题](dm-sup-final-2-q.md#b14)

<a id="b17"></a>

<strong>12.</strong> (a) 这个集合中的串以任意多个 0 开头，接着是两个连续的 1，再接着是任意一个比特串。

[原题](dm-sup-final-2-q.md#b15)

<a id="b18"></a>

(b) 下面的非确定性有限自动机识别这个集合。

<a id="b19"></a>

![Diagram · Final Exam 2 Solutions · p. 59](../../assets/dm-sup/19-059-003.svg)

<a id="b20"></a>

<strong>13.</strong> 抛掷次数服从参数为 p = 1/3 的几何分布。

[原题](dm-sup-final-2-q.md#b17)

<a id="b21"></a>

(a) 图钉必须连续四次尖端朝上落地，然后一次尖端朝下落地，其概率为 (2/3)<sup>4</sup>(1/3) = 16/243。

<a id="b22"></a>

(b) 在几何分布下，抛掷次数的期望为 1/p = 3。
