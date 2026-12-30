# 期末考试 1 解答

原版第 55–56 页 · [English](../en/dm-sup-final-1-a.md) · [目录](../目录.md)

[试卷](dm-sup-final-1-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> 假设 x ∈ A，则 x ∈ A∪B，所以 x ∈ A∩(A∪B)。反过来，假设 x ∈ A∩(A∪B)，则 x ∈ A。因此 A ∩ (A ∪ B) = A。

[原题](dm-sup-final-1-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> 可以看出，2 不整除 16,575，但 3 能整除它，且 16,575/3 = 5525。3 不整除 5525，但 5 能整除它，且 5525/5 = 1105。5 也整除 1105，且 1105/5 = 221。5、7 和 11 都不整除 221，但 13 能整除它，且 221/13 = 17。因此 16,575 = 3 · 5<sup>2</sup> · 13 · 17。

[原题](dm-sup-final-1-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> (a) 假设 a ≡ b (mod 5)。则 5 | a − b，所以存在整数 k 使得 a − b = 5k。由此可得 a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b) = (a + b)5k。因此 a<sup>2</sup> − b<sup>2</sup> = 5l，其中 l = (a + b)k。于是 5 | a<sup>2</sup> − b<sup>2</sup>，所以 a<sup>2</sup> ≡ b<sup>2</sup> (mod 5)。

[原题](dm-sup-final-1-q.md#b2)

<a id="b3"></a>

(b) 可以看出，1<sup>2</sup> ≡ 4<sup>2</sup> (mod 5)，但 1 ≢ 4 (mod 5)。

<a id="b4"></a>

<strong>4.</strong> 由于 1! = 1 = 2<sup>0</sup>，基础步骤成立。作为归纳假设，设 n! ≥ 2<sup>n−1</sup>。则 (n + 1)! = (n + 1) · n! ≥ (n + 1) · 2<sup>n−1</sup> ≥ 2 · 2<sup>n−1</sup> = 2<sup>n</sup>。

[原题](dm-sup-final-1-q.md#b4)

<a id="b5"></a>

<strong>5.</strong> 注意到 a<sub>1</sub> = 10 和 a<sub>2</sub> = 5 都能被 5 整除，基础步骤就完成了。在归纳步骤中，假设对满足 k &lt; n 的每个正整数 k，a<sub>k</sub> 都能被 5 整除，其中 n ≥ 3。由于两个能被 5 整除的整数之和也能被 5 整除，所以 a<sub>n</sub> = 2a<sub>n−1</sub> + 3a<sub>n−2</sub> 能被 5 整除。

[原题](dm-sup-final-1-q.md#b5)

<a id="b6"></a>

<strong>6.</strong> 长度为 10 且至少含一个 0 的比特串的个数，等于长度为 10 的所有比特串的个数减去长度为 10 且不含 0 的比特串的个数，即 2<sup>10</sup> − 1 = 1024 − 1 = 1023。

[原题](dm-sup-final-1-q.md#b6)

<a id="b7"></a>

<strong>7.</strong> (a) 从一个有三个元素的集合到一个有四个元素的集合，共有 4<sup>3</sup> = 64 个函数。

[原题](dm-sup-final-1-q.md#b7)

<a id="b8"></a>

(b) 从一个有三个元素的集合到一个有四个元素的集合，共有 4 · 3 · 2 = 24 个单射。

<a id="b9"></a>

(c) 从一个有三个元素的集合到一个有四个元素的集合，不存在满射。

<a id="b10"></a>

<strong>8.</strong> 开锁组合中的每次按键，既可以按五个键中的一个，也可以同时按五个键中的两个，后者有 C(5, 2) = 10 种组合。因此这把门锁共有 15 · 15 · 15 = 3375 种可能的开锁组合。

[原题](dm-sup-final-1-q.md#b10)

<a id="b11"></a>

<strong>9.</strong> 设每次可以上一级、两级或三级台阶时，上 n 级台阶的方法数为 a<sub>n</sub>。假设 n 是正整数且 n ≥ 4。要上 n 级台阶，可以先上 n − 1 级再上一级，也可以先上 n − 2 级再上两级，还可以先上 n − 3 级再上三级。因此 a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + a<sub>n−3</sub>。注意，上一级台阶只有一种方法，所以 a<sub>1</sub> = 1。上两级台阶，可以每次上一级，也可以一次上两级，所以 a<sub>2</sub> = 2。上三级台阶，可以每次上一级，先上两级再上一级，先上一级再上两级，或一次上完三级，所以 a<sub>3</sub> = 4。

[原题](dm-sup-final-1-q.md#b11)

<a id="b12"></a>

<strong>10.</strong> 不超过 1000 且既不能被 8 整除也不能被 12 整除的正整数的个数，等于 1000 减去其中能被 8 或 12 整除的正整数的个数。根据容斥原理，能被 8 或 12 整除的正整数有 ⌊1000/8⌋ + ⌊1000/12⌋ − ⌊1000/24⌋ = 125 + 83 − 41 = 167 个，这里利用了同时能被 8 和 12 整除的整数恰好是能被 lcm(8, 12) = 24 整除的整数这一事实。因此，不超过 1000 且既不能被 8 整除也不能被 12 整除的正整数有 1000 − 167 = 833 个。

[原题](dm-sup-final-1-q.md#b12)

<a id="b13"></a>

<strong>11.</strong> (a) 由于对每个实数 x，x − x = 0 都是偶整数，所以 R 是自反的。若 (x, y) ∈ R，则 x − y 是偶整数。由此可得 y − x = −(x − y) 也是偶整数。因此 R 是对称的。现在假设 (x, y) ∈ R 且 (y, z) ∈ R，则 x−y 和 y −z 都是偶整数。由于 x − z = (x − y) + (y − z)，且两个偶整数之和仍为偶整数，所以 x − z 也是偶整数。这说明 R 是传递的。因此 R 是等价关系。

[原题](dm-sup-final-1-q.md#b13)

<a id="b14"></a>

(b) 有 \[1\]<sub>R</sub> = { x | x − 1 是偶整数 }。因此 \[1\]<sub>R</sub> = { x | x = 1 + 2k，其中 k 是整数 }。换句话说，\[1\]<sub>R</sub> 是奇整数的集合。同理，$[\frac12]_R=\{\,x\mid x-\frac12$ 是偶整数 }。因此 $[\frac12]_R=\{\,x\mid x=\frac12+2k$，其中 k 是整数 }。这就是集合 $\{\ldots,-\frac72,-\frac32,\frac12,\frac52,\frac92,\ldots\}$。

<a id="b15"></a>

<strong>12.</strong> (a) 图 K<sub>3,4</sub> 有 3 + 4 = 7 个顶点和 3 · 4 = 12 条边。

[原题](dm-sup-final-1-q.md#b15)

<a id="b16"></a>

(b) K<sub>3,4</sub> 不是平面图，因为它包含一个与非平面图 K<sub>3,3</sub> 同构的子图。

<a id="b17"></a>

(c) K<sub>3,4</sub> 有三个度数为 4 的顶点和四个度数为 3 的顶点。由于度数为奇数的顶点有两个以上，这个图没有欧拉路径，因而也没有欧拉回路。

<a id="b18"></a>

(d) K<sub>3,4</sub> 的色数为 2，因为它是二部图。

<a id="b19"></a>

<strong>13.</strong> 左图给出 K<sub>3,4</sub> 的一棵深度优先生成树，右图给出 K<sub>3,4</sub> 的一棵广度优先生成树。（注意，第一个答案取决于从图的哪一部分出发。）

[原题](dm-sup-final-1-q.md#b20)

<a id="b20"></a>

![Diagram · Final Exam 1 Solutions · p. 56](../../assets/dm-sup/19-056-001.svg)

<a id="b21"></a>

<strong>14.</strong> 积之和展开式为 f(x, y, z) = x y z + x y̅ z̅ + x̅ y z̅ + x̅ y̅ z。

[原题](dm-sup-final-1-q.md#b23)

<a id="b22"></a>

<strong>15.</strong> 所识别的集合是 (<strong>01</strong>)<sup>∗</sup> 所表示的集合。

[原题](dm-sup-final-1-q.md#b24)

<a id="b23"></a>

<strong>16.</strong> 抛掷次数服从参数为 p = 1/2 的几何分布。

[原题](dm-sup-final-1-q.md#b26)

<a id="b24"></a>

(a) 硬币必须连续四次正面朝上，接着一次反面朝上，其概率为 (1/2)<sup>5</sup> = 1/32。

<a id="b25"></a>

(b) 根据几何分布，抛掷次数的期望为 1/p = 2。
