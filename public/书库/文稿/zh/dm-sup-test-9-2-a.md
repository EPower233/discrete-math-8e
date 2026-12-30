# 第 9 章 · 测验 2 解答

原版第 37 页 · [English](../en/dm-sup-test-9-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-9-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> (a) R<sub>1</sub> 不是自反的，因为 1 + 1 &lt; 10，所以 (1, 1) 不属于 R<sub>1</sub>. R<sub>2</sub> 是自反的，因为对每个正整数 x 都有 x | x，故 (x, x) ∈ R<sub>2</sub> 对应于任意正整数 x. R<sub>3</sub> 不是自反的，因为 gcd(2, 2) = 2，所以 (2, 2) 不属于 R<sub>3</sub>. R<sub>4</sub> 是自反的，因为对每个正整数 x，x 和 x 具有相同的素因子，所以 (x, x) ∈ R<sub>4</sub> 对任意正整数 x 都成立。

[原题](dm-sup-test-9-2-q.md#b0)

<a id="b1"></a>

(b) R<sub>1</sub> 是对称的，因为由 x + y &gt; 10 可推出 y + x &gt; 10. R<sub>2</sub> 不是对称的，因为 1 | 2 但 2 ∤ 1. R<sub>3</sub> 是对称的，因为由 gcd(x, y) = 1 可推出 gcd(y, x) = 1. R<sub>4</sub> 是对称的，因为 x 和 y 具有相同的素因子当且仅当 y 和 x 具有相同的素因子。

<a id="b2"></a>

(c) R<sub>1</sub> 不是反对称的，因为 (2, 9) 和 (9, 2) 都属于 R<sub>1</sub>. R<sub>2</sub> 是反对称的，因为当 x 和 y 是正整数时，由 y | x 和 x | y 可推出 x = y。R<sub>3</sub> 不是反对称的，因为 gcd(2, 1) = gcd(1, 2) = 1. R<sub>4</sub> 不是反对称的，因为 12 和 18 具有相同的素因子，即 2 和 3，而 18 和 12 也具有相同的素因子。

<a id="b3"></a>

(d) R<sub>1</sub> 不是传递的，因为 (2, 9) ∈ R<sub>1</sub> 且 (9, 3) ∈ R<sub>1</sub>，但 (2, 3) ∉ R<sub>1</sub>. R<sub>2</sub> 是传递的，因为由 y | x 和 z | y 可推出 z | x. R<sub>3</sub> 不是传递的，因为 gcd(2, 3) = 1 且 gcd(3, 2) = 1，但 gcd(2, 2) = 2. R<sub>4</sub> 是传递的，因为若 x 和 y 具有相同的素因子，y 和 z 也具有相同的素因子，则 x 和 z 具有相同的素因子。

<a id="b4"></a>

<strong>2.</strong> 假设 R<sub>1</sub> 和 R<sub>2</sub> 都是对称的。若 (a, b) ∈ R<sub>1</sub> − R<sub>2</sub>，则 (a, b) ∈ R<sub>1</sub> 且 (a, b) ∉ R<sub>2</sub>。由于 R<sub>1</sub> 是对称的，故 (b, a) ∈ R<sub>1</sub>。由于 R<sub>2</sub> 是对称的，故 (b, a) ∉ R<sub>2</sub>，因为若 (b, a) ∈ R<sub>2</sub>，就会有 (a, b) ∈ R<sub>2</sub>。因此 (b, a) ∈ R<sub>1</sub> − R<sub>2</sub>。由此可知 R<sub>1</sub> − R<sub>2</sub> 是对称的。

[原题](dm-sup-test-9-2-q.md#b6)

<a id="b5"></a>

<strong>3.</strong> 连接结果为

[原题](dm-sup-test-9-2-q.md#b7)

<a id="b6"></a>

$$
\{ (\mathrm{Lewis}, MS410, N507, \mathrm{Monday}, 6:00), (\mathrm{Lewis}, MS410, N507, \mathrm{Wednesday}, 6:00),
$$



$$
(\mathrm{Rosen}, CS540, N525, \mathrm{Monday}, 7:30), (\mathrm{Smith}, CS518, N504, \mathrm{Tuesday}, 6:00),
$$



$$
(\mathrm{Smith}, CS518, N504, \mathrm{Thursday}, 6:00)\}
$$

<a id="b7"></a>

<strong>4.</strong> 对每个有理数 x，x − x = 0 都是整数，所以 R 是自反的。假设 (x, y) ∈ R，则 x − y 是整数，从而 y − x 也是整数。因此 (y, x) ∈ R。由此可知 R 是对称的。现在假设 (x, y) ∈ R 且 (y, z) ∈ R，则 x − y 和 y − z 都是整数，所以 x − z = (x − y) + (y − z) 也是整数。由此可知 R 是传递的。因此 R 是等价关系。有 \[0\]<sub>R</sub> = { x ∈ <strong>Q</strong> | x − 0 ∈ <strong>Z</strong> } = <strong>Z</strong> 和 $[\frac12]_R=\{\,x\in\mathbf{Q}\mid x-\frac12\in\mathbf{Z}\,\}=\{\,k+\frac12\mid k\in\mathbf{Z}\,\}=$ $\{\ldots,-\frac52,-\frac32,-\frac12,\frac12,\frac32,\frac52,\ldots\}$。

[原题](dm-sup-test-9-2-q.md#b12)

<a id="b8"></a>

<strong>5.</strong> (a) 极大元为 l。

[原题](dm-sup-test-9-2-q.md#b13)

<a id="b9"></a>

(b) 极小元为 a, b, c 和 d。

<a id="b10"></a>

(c) 由于极小元不止一个，所以没有最小元。

<a id="b11"></a>

(d) 最大元为 l。

<a id="b12"></a>

(e) 集合 {a, b, c} 没有下界，所以没有下确界。

<a id="b13"></a>

(f) 集合 {a, b, c} 的上界为元素 j 和 l。由于 j 小于 l, j 就是上确界。

<a id="b14"></a>

<strong>6.</strong> 一种可能的次序为 a, b, e, h, c, d, g, f, i, k, j, l。

[原题](dm-sup-test-9-2-q.md#b21)
