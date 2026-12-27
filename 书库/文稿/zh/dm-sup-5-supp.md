# 第 5 章补充练习

原版第 26–36 页 · [English](../en/dm-sup-5-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 当 n = 1 时命题为真，因为 1<sup>3</sup> + 3<sup>3</sup> = 28 = 1(1 + 1)<sup>2</sup>(2 · 1<sup>2</sup> + 4 · 1 + 1)。假定归纳假设成立，则

[原题](dm-5-review.md#b54)

<a id="b1"></a>

1<sup>3</sup> + 3<sup>3</sup> + · · · + (2n + 1)<sup>3</sup> + (2n + 3)<sup>3</sup> = (n + 1)<sup>2</sup>(2n<sup>2</sup> + 4n + 1) + (2n + 3)<sup>3</sup><br>= 2n<sup>4</sup> + 8n<sup>3</sup> + 11n<sup>2</sup> + 6n + 1 + 8n<sup>3</sup> + 36n<sup>2</sup> + 54n + 27<br>= 2n<sup>4</sup> + 16n<sup>3</sup> + 47n<sup>2</sup> + 60n + 28<br>= (n + 2)<sup>2</sup>(2n<sup>2</sup> + 8n + 7)<br>= (n + 2)<sup>2</sup>(2(n + 1)<sup>2</sup> + 4(n + 1) + 1) .

<a id="b2"></a>

<strong>4.</strong> 用归纳法证明。当 n = 1 时显然成立，因为 1/3 = 1/3。根据归纳假设，

[原题](dm-5-review.md#b56)

<a id="b3"></a>

$$
\begin{aligned}\frac1{1\cdot3}+\cdots+\frac1{(2n-1)(2n+1)}+\frac1{(2n+1)(2n+3)}&=\frac n{2n+1}+\frac1{(2n+1)(2n+3)}\\&=\frac1{2n+1}\left(n+\frac1{2n+3}\right)\\&=\frac1{2n+1}\left(\frac{2n^2+3n+1}{2n+3}\right)\\&=\frac1{2n+1}\left(\frac{(2n+1)(n+1)}{2n+3}\right)=\frac{n+1}{2n+3},\end{aligned}
$$

<a id="b4"></a>

这正是所要证明的。

<a id="b5"></a>

<strong>6.</strong> 用归纳法证明这个命题。基础情形是 n = 5，此时确有 5<sup>2</sup> + 5 = 30 &lt; 32 = 2<sup>5</sup>。假定归纳假设成立，有 (n + 1)<sup>2</sup> + (n + 1) = n<sup>2</sup> + 3n + 2 &lt; n<sup>2</sup> + 4n &lt; n<sup>2</sup> + n<sup>2</sup> = 2n<sup>2</sup> &lt; 2(n<sup>2</sup> + n)，根据归纳假设，这小于 2 · 2<sup>n</sup>，而后者等于 2<sup>n+1</sup>，符合要求。

[原题](dm-5-review.md#b62)

<a id="b6"></a>

<strong>8.</strong> 可令 N = 16。我们来证明对所有 n &gt; N 都有 n<sup>4</sup> &lt; 2<sup>n</sup>。基础情形是 n = 17，此时 17<sup>4</sup> = 83521 &lt; 131072 = 2<sup>17</sup>。假定归纳假设成立，有 (n + 1)<sup>4</sup> = n<sup>4</sup> + 4n<sup>3</sup> + 6n<sup>2</sup> + 4n + 1 &lt; n<sup>4</sup> + 4n<sup>3</sup> + 6n<sup>3</sup> + 4n<sup>3</sup> + 2n<sup>3</sup> = n<sup>4</sup> + 16n<sup>3</sup> &lt; n<sup>4</sup> + n<sup>4</sup> = 2n<sup>4</sup>，根据归纳假设，这小于 2·2<sup>n</sup>，而后者等于 2<sup>n+1</sup>，符合要求。

[原题](dm-5-review.md#b64)

<a id="b7"></a>

<strong>10.</strong> 若 n = 0（基础情形），则表达式的值为 0 + 1 + 8 = 9，能被 9 整除。假设 n<sup>3</sup> + (n + 1)<sup>3</sup> + (n + 2)<sup>3</sup> 能被 9 整除。必须证明 (n + 1)<sup>3</sup> + (n + 2)<sup>3</sup> + (n + 3)<sup>3</sup> 也能被 9 整除。这两个表达式的差是 (n + 3)<sup>3</sup> − n<sup>3</sup> = 9n<sup>2</sup> + 27n + 27 = 9(n<sup>2</sup> + 3n + 3)，为 9 的倍数。因此，既然第一个表达式能被 9 整除，第二个也能被 9 整除。

[原题](dm-5-review.md#b66)

<a id="b8"></a>

<strong>12.</strong> 要证明对每个正整数 n，64 都能整除 9<sup>n+1</sup> + 56n + 55。当 n = 1 时，表达式的值为 192 = 64 · 3。作归纳假设，设 64 | 9<sup>n+1</sup> + 56n + 55，再考察 9<sup>n+2</sup> + 56(n + 1) + 55。有 9<sup>n+2</sup> + 56(n + 1) + 55 = 9(9<sup>n+1</sup> + 56n + 55)−8·56n + 56−8·55 = 9(9<sup>n+1</sup> + 56n + 55)−64·7n−6·64。根据归纳假设，第一项能被 64 整除，而第二项和第三项显然也能被 64 整除，至此数学归纳法的证明完成。

[原题](dm-5-review.md#b68)

<a id="b9"></a>

<strong>14.</strong> 两小题几乎完全相同，所以这里只做 (a) 小题。(b) 小题的证明方法相同，只需把所有加法换成乘法。基础步骤是重言式“若 a<sub>1</sub> ≡ b<sub>1</sub> (mod m)，则 a<sub>1</sub> ≡ b<sub>1</sub> (mod m)”。假定归纳假设成立，即 $\displaystyle\sum _{j=1}^n a_j\equiv \sum _{j=1}^n b_j\pmod m$。将这一事实与 a<sub>n+1</sub> ≡ b<sub>n+1</sub> (mod m) 结合起来，根据[第 4.1 节](dm-4-1.md)[定理 5](dm-4-1.md#b60) 就得到所需的同余式 $\displaystyle\sum _{j=1}^{n+1}a_j\equiv \sum _{j=1}^{n+1}b_j\pmod m$。

[原题](dm-5-review.md#b71)

<a id="b10"></a>

<strong>16.</strong> 经过一些计算，猜想 n + 6 &lt; (n<sup>2</sup> − 8n)/16 对以下所有取值均成立，即 n ≥ 28.（计算发现，对于更小的 n 值，它不成立。）在基础步骤中有 28 + 6 = 34 和 (28<sup>2</sup> − 8 · 28)/16 = 35，所以命题为真。假设命题在 n = k 时为真。那么由于 k &gt; 27，有

[原题](dm-5-review.md#b76)

<a id="b11"></a>

|   |   |
| --- | --- |
| $\frac{(k+1)^2-8(k+1)}{16}=\frac{k^2-8k}{16}+\frac{2k-7}{16}>k+6+\frac{2k-7}{16}$ | 由归纳假设 |
| ${}>k+6+\frac{2\cdot27-7}{16}>k+6+2.9>(k+1)+6,$ |   |

<a id="b12"></a>

这正是所要证明的。

<a id="b13"></a>

<strong>18.</strong> 当 n = 1 时，要求的是 g(x) = e<sup>cx</sup> 的导数，根据链式法则，该导数为 ce<sup>cx</sup>，所以命题在 n = 1 时为真。假设命题在 n = k 时为真，即第 k 阶导数为 g<sup>(k)</sup> = c<sup>k</sup>e<sup>cx</sup>。再次利用链式法则求导（注意 c<sup>k</sup> 是常数），得到第 (k + 1) 阶导数 g<sup>(k+1)</sup> = c · c<sup>k</sup>e<sup>cx</sup> = c<sup>k+1</sup>e<sup>cx</sup>，符合要求。

[原题](dm-5-review.md#b78)

<a id="b14"></a>

<strong>20.</strong> 先看看前几个斐波那契数有没有规律（所有同余式的模数均为 3): f<sub>0</sub> = 0，f<sub>1</sub> = 1, f<sub>2</sub> = 1, f<sub>3</sub> = 2, f<sub>4</sub> = 3 ≡ 0, f<sub>5</sub> = 5 ≡ 2, f<sub>6</sub> = 8 ≡ 2, f<sub>7</sub> = 13 ≡ 1, f<sub>8</sub> = 21 ≡ 0, f<sub>9</sub> = 34 ≡ 1。或许还看不出规律，但注意到 f<sub>8</sub> 和 f<sub>9</sub> 模 3 分别与 f<sub>0</sub> 和 f<sub>1</sub> 同余。于是序列从这里开始必然重复，因为递归定义仅用 n<sub>n−1</sub> 和 f<sub>n−2</sub> 就确定了 f<sub>n</sub>。特别地，f<sub>10</sub> ≡ f<sub>2</sub> = 1, f<sub>11</sub> ≡ f<sub>3</sub> = 2，依此类推。由于这个规律以 8 为周期，可以提出如下猜想

[原题](dm-5-review.md#b80)

<a id="b15"></a>

若 n ≡ 0 或 4 (mod 8)，则 f<sub>n</sub> ≡ 0 (mod 3) <br> 若 n ≡ 1, 2, 或 7 (mod 8)，则 f<sub>n</sub> ≡ 1 (mod 3) <br> 若 n ≡ 3, 5, 或 6 (mod 8)，则 f<sub>n</sub> ≡ 2 (mod 3)

<a id="b16"></a>

用数学归纳法证明这一点颇为繁琐。基础情形有两个，即 n = 0 和 n = 1。猜想在这两种情形下当然都为真，因为 0 ≡ 0 (mod 8) 且 f<sub>0</sub> ≡ 0 (mod 3)，而 1 ≡ 1 (mod 8) 且 f<sub>0</sub> ≡ 1 (mod 3)。假定归纳假设成立，再考虑给定的 n + 1。根据 (n + 1) <strong>mod</strong> 8 的取值，需要分八种情形讨论。这里只证明其中一种，其余七种类似。例如，若 n + 1 ≡ 5 (mod 8)，则 n − 1 和 n 模 8 分别与 3 和 4 同余。由归纳假设有 f<sub>n−1</sub> ≡ 2 (mod 3) 和 f<sub>n</sub> ≡ 0 (mod 3)。因此这两个数之和 f<sub>n+1</sub> 模 3 与 2 + 0 即 2 同余，符合要求。

<a id="b17"></a>

<strong>22.</strong> 有两个基础情形。当 n = 0 时有 f<sub>0</sub> + f<sub>2</sub> = 0 + 1 = 1 = l<sub>1</sub>，另外还有 f<sub>1</sub> + f<sub>3</sub> = 1 + 2 = 3 = l<sub>2</sub>，均符合要求。作归纳假设，设对所有 k ≤ n 都有 f<sub>k</sub> + f<sub>k+2</sub> = l<sub>k+1</sub>（这里用的是强归纳法）。于是根据归纳假设（分别取 k = n 和 k = n − 1)，得到 f<sub>n+1</sub> + f<sub>n+3</sub> = f<sub>n</sub> + f<sub>n−1</sub> + f<sub>n+2</sub> + f<sub>n+1</sub> = (f<sub>n</sub> + f<sub>n+2</sub>) + (f<sub>n−1</sub> + f<sub>n+1</sub>) = l<sub>n+1</sub> + l<sub>n</sub>。但根据卢卡斯数的定义，最后这个表达式等于 l<sub>n+2</sub> = l<sub>(n+1)+1</sub>，符合要求。

[原题](dm-5-review.md#b83)

<a id="b18"></a>

<strong>24.</strong> 按照提示，从显然成立的恒等式

[原题](dm-5-review.md#b85)

<a id="b19"></a>

$$
\frac{m+n-1}n=\frac{m-1}n+1
$$

<a id="b20"></a>

出发，两边同时乘以

<a id="b21"></a>

$$
\frac{m(m+1)\cdots(m+n-2)}{(n-1)!},
$$

<a id="b22"></a>

就得到提示中给出的恒等式

<a id="b23"></a>

$$
\frac{m(m+1)\cdots(m+n-1)}{n!}=\frac{(m-1)m(m+1)\cdots(m+n-2)}{n!}+\frac{m(m+1)\cdots(m+n-2)}{(n-1)!}.
$$

<a id="b24"></a>

现在要证明，任意 n 个连续正整数的乘积都能被 n! 整除。我们对 n 用归纳法证明。n = 1 时显然成立，因为每个整数都能被 1! 整除。作归纳假设，设命题对 n−1 成立。现在要证明命题对 n 成立，我们对这 n 个连续正整数中的起始数用归纳法证明。称这个起始数为 m。基础步骤 m = 1 同样显然，因为前 n 个正整数的乘积就是 n!。作归纳假设，设命题对 m − 1 成立。注意，这里有两个同时可用的归纳假设，即命题对 n − 1 成立，而且对 m − 1 和 n 也成立。我们要证明命题对 m 和 n 成立。现在只需仔细观察上面给出的恒等式。根据关于 m − 1 和 n 的归纳假设，右边第一项是整数。根据关于 n − 1 的归纳假设，右边第二项也是整数。因此整个式子是整数。而左边是整数这件事恰好就是我们要证明的，即从 m 开始的 n 个连续正整数的乘积能被 n! 整除。

<a id="b25"></a>

<strong>26.</strong> 这里的代数运算相当繁琐，但思路并不深奥。我们将使用下面这个常见的三角恒等式，它可以由正弦和余弦的和差公式证明

[原题](dm-5-review.md#b87)

<a id="b26"></a>

$$
\cos A\sin B=\frac{\sin(A+B)-\sin(A-B)}2
$$

<a id="b27"></a>

本题中的恒等式当然要用归纳法证明。基础步骤 (n = 1) 是下列真命题

<a id="b28"></a>

$$
\cos x=\frac{\cos x\sin(x/2)}{\sin(x/2)}.
$$

<a id="b29"></a>

作如下归纳假设

<a id="b30"></a>

$$
\sum_{j=1}^n\cos jx=\frac{\cos((n+1)x/2)\sin(nx/2)}{\sin(x/2)}
$$

<a id="b31"></a>

现在很明显，归纳步骤等价于证明，将和式中的第 (n + 1) 项加到上一个等式的右边，所得结果与在该式右边用 n + 1 代替 n 后所得的表达式相同。换言之，必须证明

<a id="b32"></a>

$$
\cos(n+1)x+\frac{\cos((n+1)x/2)\sin(nx/2)}{\sin(x/2)}=\frac{\cos((n+2)x/2)\sin((n+1)x/2)}{\sin(x/2)},
$$

<a id="b33"></a>

去掉分母后可改写为

<a id="b34"></a>

sin(x/2) cos(n + 1)x + cos((n + 1)x/2) sin(nx/2) = cos((n + 2)x/2) sin((n + 1)x/2) .

<a id="b35"></a>

利用本解答开头列出的三角恒等式稍作计算便可得出这一结果，因为两边都等于

<a id="b36"></a>

$$
\frac{\sin((2n+3)x/2)-\sin(x/2)}2.
$$

<a id="b37"></a>

<strong>28.</strong> 先算出几项来了解变化趋势，得到 $x_1=\sqrt 6\approx 2.45,\ x_2=\sqrt {\sqrt 6+6}\approx 2.91,\ x_3\approx 2.98$，依此类推。这些值似乎从小于 3 的一侧逐渐递增，趋近于 3。

[原题](dm-5-review.md#b89)

<a id="b38"></a>

<strong>a)</strong> 显然 x<sub>0</sub> &lt; x<sub>1</sub>。假设 x<sub>k−1</sub> &lt; x<sub>k</sub>，则 $x_k=\sqrt {x_{k-1}+6}<\sqrt {x_k+6}=x_{k+1}$，归纳步骤得证。

<a id="b39"></a>

<strong>b)</strong> 由于 $\sqrt 6<\sqrt 9=3$，基础步骤得证。假设 x<sub>k</sub> &lt; 3，则 $x_{k+1}=\sqrt {x_k+6}<\sqrt {3+6}=3$，归纳步骤得证。

<a id="b40"></a>

<strong>c)</strong> 根据数学分析中的一个结论，有界递增序列必收敛于某个极限。将这个极限记为 L，在定义式中令 n → ∞，必有 $L=\sqrt {L+6}$。解这个关于 L 的方程，得到 L = 3.（由于 L 为正数，根 L = −2 应舍去。）

<a id="b41"></a>

<strong>30.</strong> 先证明这样的表示存在。基础步骤涵盖所有 n &lt; b 的情形。这些情形显然成立，因为可以取 k = 0 和 a<sub>0</sub> = n。作归纳假设，设小于 n 的所有非负整数都能用这种方式表示，再考虑任意 n ≥ b。根据带余除法（[第 4.1 节](dm-4-1.md)[定理 2](dm-4-1.md#b26)），可将 n 写成 q · b + r，其中 0 ≤ r &lt; b。根据归纳假设，可将 q 写成 a<sub>k</sub>b<sup>k</sup> + a<sub>k−1</sub>b<sup>k−1</sup> + · · · + a<sub>1</sub>b + a<sub>0</sub>。这意味着 n = (a<sub>k</sub>b<sup>k</sup> + a<sub>k−1</sub>b<sup>k−1</sup> + · · · + a<sub>1</sub>b + a<sub>0</sub>) · b + r = a<sub>k</sub>b<sup>k+1</sup> + a<sub>k−1</sub>b<sup>k</sup> + · · · + a<sub>1</sub>b<sup>2</sup> + a<sub>0</sub>b + r，正是所需的形式。

[原题](dm-5-review.md#b95)

<a id="b42"></a>

为证明唯一性，假设 a<sub>k</sub>b<sup>k</sup> + a<sub>k−1</sub>b<sup>k−1</sup> + · · · + a<sub>1</sub>b + a<sub>0</sub> = c<sub>k</sub>b<sup>k</sup> + c<sub>k−1</sub>b<sup>k−1</sup> + · · · + c<sub>1</sub>b + c<sub>0</sub>，其中必要时在开头补上系数为零的项，使两边的项数相同。于是对所有 i 都有 0 ≤ a<sub>i</sub> &lt; b 和 0 ≤ c<sub>i</sub> &lt; b。两边同时减去第二个展开式，得到 (a<sub>k</sub> − c<sub>k</sub>)b<sup>k</sup> + (a<sub>k−1</sub> − c<sub>k−1</sub>)b<sup>k−1</sup> + · · · + (a<sub>1</sub> − c<sub>1</sub>)b + (a<sub>0</sub> − c<sub>0</sub>) = 0。若两个表达式不同，则存在使 a<sub>j</sub> ≠ c<sub>j</sub> 成立的最小整数 j，这意味着当 i = 0, 1, . . . , j − 1 时有 a<sub>i</sub> = c<sub>i</sub>。因此

<a id="b43"></a>

<math><msup><mi>b</mi><mi>j</mi></msup><mo stretchy="false">(</mo><mo stretchy="false">(</mo><msub><mi>a</mi><mi>k</mi></msub><mo lspace=".1em" rspace=".1em">−</mo><msub><mi>c</mi><mi>k</mi></msub><mo stretchy="false">)</mo><msup><mi>b</mi><mrow><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mi>j</mi></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><msub><mi>a</mi><mrow><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">−</mo><msub><mi>c</mi><mrow><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><mo stretchy="false">)</mo><msup><mi>b</mi><mrow><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mi>j</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo>⋯</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><msub><mi>a</mi><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">−</mo><msub><mi>c</mi><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo stretchy="false">)</mo><mi>b</mi></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><msub><mi>a</mi><mi>j</mi></msub><mo lspace=".1em" rspace=".1em">−</mo><msub><mi>c</mi><mi>j</mi></msub><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn><mo>,</mo></math>

<a id="b44"></a>

所以

<a id="b45"></a>

(a<sub>k</sub> − c<sub>k</sub>)b<sup>k−j</sup> + (a<sub>k−1</sub> − c<sub>k−1</sub>)b<sup>k−j−1</sup> + · · · + (a<sub>j+1</sub> − c<sub>j+1</sub>)b + (a<sub>j</sub> − c<sub>j</sub>) = 0 .

<a id="b46"></a>

解出 a<sub>j</sub> − c<sub>j</sub>，得到

<a id="b47"></a>

$$
\begin{aligned}a_j-c_j&=(c_k-a_k)b^{k-j}+(c_{k-1}-a_{k-1})b^{k-j-1}+\cdots+(c_{j+1}-a_{j+1})b\\&=b\big((c_k-a_k)b^{k-j-1}+(c_{k-1}-a_{k-1})b^{k-j-2}+\cdots+(c_{j+1}-a_{j+1})\big).\end{aligned}
$$

<a id="b48"></a>

但这意味着 b 能整除 a<sub>j</sub> − c<sub>j</sub>。由于 a<sub>j</sub> 和 c<sub>j</sub> 都介于 0 和 b − 1 之间（含两端），只有在 a<sub>j</sub> = b<sub>j</sub> 时才可能如此，产生矛盾。因此表示是唯一的。

<a id="b49"></a>

<strong>32.</strong> 为简便起见，省略自变量（“(x)”），只用 f<sup>′</sup> 表示 f 的导数。当然，还假定分母都不为零。若 n = 1，则无须证明。n = 2 的情形只需应用乘积求导法则即可

[原题](dm-5-review.md#b97)

<a id="b50"></a>

$$
\frac{(f_1 f_2)'}{f_1 f_2}=\frac{f_1'f_2+f_1f_2'}{f_1f_2}=\frac{f_1'}{f_1}+\frac{f_2'}{f_2}.
$$

<a id="b51"></a>

假定归纳假设成立，考虑 n + 1 的情形

<a id="b52"></a>

$$
\begin{aligned}\frac{(f_1f_2\cdots f_n f_{n+1})'}{f_1f_2\cdots f_n f_{n+1}}&=\frac{(f_1f_2\cdots f_n)'f_{n+1}+(f_1f_2\cdots f_n)f_{n+1}'}{(f_1f_2\cdots f_n)f_{n+1}}\\&=\frac{(f_1f_2\cdots f_n)'}{(f_1f_2\cdots f_n)}+\frac{f_{n+1}'}{f_{n+1}}\\&=\frac{f_1'}{f_1}+\frac{f_2'}{f_2}+\cdots+\frac{f_n'}{f_n}+\frac{f_{n+1}'}{f_{n+1}}.\end{aligned}
$$

<a id="b53"></a>

第一行由乘积求导法则得到，第二行是代数运算，第三行由归纳假设得到。

<a id="b54"></a>

<strong>34.</strong> 如果任何两个有公共边的区域颜色都不同，就称这种着色为正常着色。基础步骤中，若只有一条直线，将直线一侧的半平面涂成红色，另一侧涂成蓝色，就得到一种正常着色。假设有 k 条直线时可以进行正常着色。若有 k + 1 条直线，先除去其中一条，对其余直线构成的图形进行正常着色，再把最后一条直线放回去。将最后一条直线一侧的所有颜色对调，所得着色就是正常着色。

[原题](dm-5-review.md#b101)

<a id="b55"></a>

<strong>36.</strong> 为方便起见，将两边同时乘以所有 x<sub>s</sub> 的乘积以去掉分母，这样所要证明的不等式就成为

[原题](dm-5-review.md#b103)

<a id="b56"></a>

<math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mi>n</mi><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">≥</mo><mo stretchy="false">(</mo><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mn>2</mn></msub><msub><mi>x</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><msub><mi>x</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mi>n</mi></msub><msub><mi>x</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>.</mo></math>

<a id="b57"></a>

基础步骤为

<a id="b58"></a>

$$
(x_1^2+1)(x_2^2+1)\ge(x_1x_2+1)(x_2x_1+1),
$$

<a id="b59"></a>

经代数化简并分解因式，得到 (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> ≥ 0，因此成立。在归纳步骤中，假设不等式对 n 成立，希望证明

<a id="b60"></a>

<math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mi>n</mi><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">≥</mo><mo stretchy="false">(</mo><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mn>2</mn></msub><msub><mi>x</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><msub><mi>x</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mi>n</mi></msub><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><msub><mi>x</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>.</mo></math>

<a id="b61"></a>

由于这个不等式具有循环对称性，不失一般性，可以假设 x<sub>n+1</sub> 是所有给定数中最大的一个（也可能并列最大）。由归纳假设有

<a id="b62"></a>

<math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mi>n</mi><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">≥</mo><mo stretchy="false">(</mo><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mn>2</mn></msub><msub><mi>x</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><msub><mi>x</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mi>n</mi></msub><msub><mi>x</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>,</mo></math>

<a id="b63"></a>

所以只需证明

<a id="b64"></a>

$$
(x_nx_1+1)(x_{n+1}^2+1)\ge(x_nx_{n+1}+1)(x_{n+1}x_1+1).
$$

<a id="b65"></a>

但经代数化简并分解因式，这就变成 (x<sub>n+1</sub> − x<sub>1</sub>)(x<sub>n+1</sub> − x<sub>n</sub>) ≥ 0，根据 x<sub>n+1</sub> 为所列数中最大值的假设，这个不等式成立。

<a id="b66"></a>

<strong>38.</strong> （读者可以画一幅图来帮助理解这个证明。）对城市数 n 用归纳法证明。若 n = 1 或 n = 2，结论显然成立。假定归纳假设成立，并设某国有 k + 1 座城市，编号从 c<sub>1</sub> 到 c<sub>k+1</sub>。去掉 c<sub>k+1</sub>，应用归纳假设找出一座城市 c，使得从 c<sub>1</sub> 到 c<sub>k</sub> 中的其余每座城市都能直接或经一座中转城市到达它。若单行道从 c<sub>k+1</sub> 通往 c，证明就完成了，因此可假设这条路从 c 通往 c<sub>k+1</sub>。若从 c<sub>k+1</sub> 出发有单行道通往某座有单行道通往 c 的城市，证明也就完成了。因此可以假设，在 c<sub>k+1</sub> 与每座有单行道通往 c 的城市之间，道路方向都是从该城市通往 c<sub>k+1</sub>。于是，c 以及所有有单行道通往 c 的城市都有直达 c<sub>k+1</sub> 的道路。其余每座城市都必有单行道通往某座有单行道通往 c 的城市（这是选取该城市时的条件之一，所选城市为 c)，因此它们都可以经由这样一座城市，沿长度为 2 的路径到达 c<sub>k+1</sub>。故 c<sub>k+1</sub> 满足题目条件，证明完毕。

[原题](dm-5-review.md#b107)

<a id="b67"></a>

<strong>40.</strong> 根据题意，必须假设所有汽车每加仑燃料所能行驶的英里数相同。对车队中的汽车数 n 用归纳法证明。若 n = 1，唯一的一辆车就有足够的燃料跑完一圈。作归纳假设，设命题对有 k 辆车的车队成立，再假设有一个由 k + 1 辆车组成的车队。不妨先想象所有车辆都停在原地，还没有出发。我们断言，车队中至少有一辆车 c 的燃料足以让它开到下一辆车所在的位置。否则，所有汽车的燃料合起来也不足以跑完一圈（设想每辆车都只靠自己的燃料尽可能往前开）。现在设想紧挨着 c 前面的那辆车 d 不在场，而它的燃料都装在 c 的油箱里。根据归纳假设（燃料总量仍未改变），在这种情形下，必有某辆车能在沿跑道行驶时从其他汽车处获得燃料，从而跑完一圈。 那么在实际情况下，同一辆车也能跑完全程。因为如果它需要从车 c 所在的位置开到车 d 所在的位置，那么即使不计我们假定车 c 已经拥有的车 d 的燃油，它现有的燃油也足以让它到达 d，到时就能获得这部分额外的燃油（因为这辆车已经到达车 c 所在的位置，而车 c 的燃油足以让它开到车 d 所在的位置）。

[原题](dm-5-review.md#b109)

<a id="b68"></a>

<strong>42.</strong> 基础步骤是 n = 3。因为斜边是直角三角形中最长的边，所以 c &gt; a 且 c &gt; b。因此

[原题](dm-5-review.md#b112)

<a id="b69"></a>

c<sup>3</sup> = c · c<sup>2</sup> = c(a<sup>2</sup> + b<sup>2</sup>) = c · a<sup>2</sup> + c · b<sup>2</sup> &gt; a · a<sup>2</sup> + b · b<sup>2</sup> = a<sup>3</sup> + b<sup>3</sup> .

<a id="b70"></a>

对于归纳步骤，有

<a id="b71"></a>

c<sup>k+1</sup> = c · c<sup>k</sup> &gt; c(a<sup>k</sup> + b<sup>k</sup>) = c · a<sup>k</sup> + c · b<sup>k</sup> &gt; a · a<sup>k</sup> + b · b<sup>k</sup> = a<sup>k+1</sup> + b<sup>k+1</sup> .

<a id="b72"></a>

也可以沿用大致相同的思路，给出一个不用归纳法的证明：

<a id="b73"></a>

c<sup>n</sup> = c<sup>2</sup> · c<sup>n−2</sup> = (a<sup>2</sup> + b<sup>2</sup>) · c<sup>n−2</sup> = a<sup>2</sup> · c<sup>n−2</sup> + b<sup>2</sup> · c<sup>n−2</sup> &gt; a<sup>2</sup> · a<sup>n−2</sup> + b<sup>2</sup> · b<sup>n−2</sup> = a<sup>n</sup> + b<sup>n</sup>

<a id="b74"></a>

<strong>44. a)</strong> 基础步骤要证明，对所有形如 1/q 的分数，该算法都能终止。由于这样的分数本身就是单位分数，故无须再证。

[原题](dm-5-review.md#b114)

<a id="b75"></a>

<strong>b)</strong> 对于归纳步骤，假设对分子小于 p 的所有正真分数，算法都能终止。设从正真分数 p/q 开始，且算法第一步选取了 1/n。注意，必有 n &gt; 1。因此可写成 p/q = p<sup>′</sup>/q<sup>′</sup> + 1/n。若 p/q = 1/n，证明就完成了，故设 p/q &gt; 1/n。通分并相减可知，可以取 p<sup>′</sup> = np − q 和 q<sup>′</sup> = nq。我们断言 p<sup>′</sup> &lt; p，稍作代数运算就能看出这等价于 p/q &lt; 1/(n − 1)。而根据 n 的选取，1/n 是不超过 p/q 的最大单位分数，因此这个不等式成立。于是，根据归纳假设，可以将 p<sup>′</sup>/q<sup>′</sup> 写成分母递增的不同单位分数之和，从而也将 p/q 写成了单位分数之和。最后只需检验 p<sup>′</sup>/q<sup>′</sup> &lt; 1/n，以确保算法在处理 p<sup>′</sup>/q<sup>′</sup> 时不会再次选取 1/n。若不满足这个条件，就有 p/q ≥ 2/n，结合前面给出的不等式 p/q &lt; 1/(n−1) 得 2/n &lt; 1/(n−1)，这意味着 n = 1，矛盾。

<a id="b76"></a>

<strong>46.</strong> 真正需要证明的是，对每个 n，这个定义的应用都会「终止」。在应用这个定义时，使用第二行也许会让我们陷入某种无限循环，需要证明这种情形不会发生。我们将给出一种很特别的数学归纳法证明。首先，按照提示证明，由定义可得对所有满足 n ≤ 101 的正整数都有 M(n) = 91。采用反向归纳法，从 n = 101 开始，逐步递减至 n = 1。共有 11 个基础情形：n = 101, 100, 99, . . . , 91。由定义的第一行立即得到 M(101) = 101 − 10 = 91。为计算 M(100)，有

[原题](dm-5-review.md#b127)

<a id="b77"></a>

M(100) = M(M(100 + 11)) = M(M(111))<br>= M(111 − 10) = M(101) = 91 .

<a id="b78"></a>

最后一个等号利用了已经算出的 M(101) 的值。类似地，

<a id="b79"></a>

M(99) = M(M(99 + 11)) = M(M(110))<br>= M(110 − 10) = M(100) = 91 ,

<a id="b80"></a>

依此类推，直到

<a id="b81"></a>

M(91) = M(M(91 + 11)) = M(M(102))<br>= M(102 − 10) = M(92) = 91 .

<a id="b82"></a>

每一种情形中的最后一个等号都利用了先前算出的值。现在假定归纳假设成立，即当 k 从 n + 1 取到 101 时（即 n + 1 ≤ k ≤ 101)，均有 M(k) = 91。必须证明 M(n) = 91，其中 n 是某个固定的小于 91 的正整数。为计算 M(n)，有

<a id="b83"></a>

M(n) = M(M(n + 11)) = M(91) = 91

<a id="b84"></a>

其中倒数第二个等号利用了 n + 11 介于 n + 1 与 101 之间这一事实。这样就证明了对所有 n ≤ 101 都有 M(n) = 91。定义的第一行处理了 n 大于 101 的情形，所以整个函数都有良好定义。

<a id="b85"></a>

<strong>48.</strong> 对 n 作归纳。n = 2 的情形就是对称差的定义。假设陈述对 n − 1 成立，必须证明它对 n 也成立。由定义有 R<sub>n</sub> = R<sub>n−1</sub> ⊕ A<sub>n</sub>。要证明元素 x 属于 R<sub>n</sub> 当且仅当它属于 A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n</sub> 中奇数个集合。根据归纳假设，x 属于 R<sub>n−1</sub> 当且仅当 x 属于 A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n−1</sub> 中奇数个集合。分四种情形。先设 x ∈ R<sub>n−1</sub> 且 x ∈ A<sub>n</sub>。则 x 属于 A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n−1</sub> 中奇数个集合，因而属于 A<sub>1</sub>, A<sub>2</sub>，. . . , A<sub>n</sub> 中偶数个集合，故应有 x ∉ R<sub>n</sub>。由 ⊕ 的定义可知确实如此。再设 x ∈ R<sub>n−1</sub> 且 x ∉ A<sub>n</sub>。则 x 属于 A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n−1</sub> 中奇数个集合，因而属于 A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n</sub> 中奇数个集合，故应有 x ∈ R<sub>n</sub>。由 ⊕ 的定义可知也确实如此。第三种情形，设 x ∉ R<sub>n−1</sub> 且 x ∈ A<sub>n</sub>。则 x 属于 A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n−1</sub> 中偶数个集合，因而属于 A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n</sub> 中奇数个集合，故应有 x ∈ R<sub>n</sub>。由 ⊕ 的定义可知也确实如此。最后一种情形 (x ∉ R<sub>n−1</sub> 且 x ∉ A<sub>n</sub>) 与此类似。

[原题](dm-5-review.md#b137)

<a id="b86"></a>

<strong>50.</strong> 本题与[第 5.1 节](dm-5-1.md)[练习 62](dm-5-1.md#b381) 类似，并且要用到该题的结论。所需的引理为：若有 n 个满足给定条件的平面，再添加一个按题述方式与原图形相交的平面，就会新增 (n<sup>2</sup> + n + 2)/2 个区域。理由如下。新平面与原有各平面的所有交线在新平面上构成一个图形。根据上述[练习 62](dm-5-1.md#b381)，见 §5.1, (n<sup>2</sup> + n + 2)/2 个区域由这些交线划分出来，而每个这样的二维区域都把它穿过的三维区域分成两个三维区域。因此，要用归纳法证明本题，只需注意到一个平面把空间分成 (1<sup>3</sup> + 5·1 + 6)/6 = 2 个区域，再验证下列代数恒等式：

[原题](dm-5-review.md#b139)

<a id="b87"></a>

$$
\frac{n^3+5n+6}6+\frac{n^2+n+2}2=\frac{(n+1)^3+5(n+1)+6}6.
$$

<a id="b88"></a>

<strong>52. a)</strong> 这个集合不是良序集，因为集合本身就没有最小元素（负整数可以越来越小）。

[原题](dm-5-review.md#b141)

<a id="b89"></a>

<strong>b)</strong> 这个集合是良序集。(a) 小题中的问题在这里并不存在，因为整个集合有最小元素 −99。每个子集也都有最小元素。

<a id="b90"></a>

<strong>c)</strong> 这个集合不是良序集。例如，整个集合没有最小元素，因为当 n 取正整数时，形如 1/n 的数可以越来越小。

<a id="b91"></a>

<strong>d)</strong> 这个集合是良序集。情形与 (b) 小题类似。

<a id="b92"></a>

<strong>54.</strong> [第 4.3 节](dm-4-3.md)[例 18](dm-4-3.md#b201) 演示了如何用广义欧几里得算法将两个正整数的最大公因数写成这两个整数的线性组合（另见该节[定理 6](dm-4-3.md#b174) 和[例 17](dm-4-3.md#b184)）。将这个算法与练习 53 的结论结合起来，就可以解决本题。当 n = 1 时，由于 a<sub>1</sub> = a<sub>1</sub>，无须任何操作；对于 n = 2 的情形，已有相应算法。当 n &gt; 2 时，可以将 gcd(a<sub>n−1</sub>, a<sub>n</sub>) 写成 a<sub>n−1</sub> 和 a<sub>n</sub> 的线性组合，设为

[原题](dm-5-review.md#b148)

<a id="b93"></a>

gcd(a<sub>n−1</sub>, a<sub>n</sub>) = c<sub>n−1</sub>a<sub>n−1</sub> + c<sub>n</sub>a<sub>n</sub> .

<a id="b94"></a>

然后对 a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n−2</sub>, gcd(a<sub>n−1</sub>, a<sub>n</sub>) 这些数递归应用该算法，得到如下等式：

<a id="b95"></a>

gcd(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n−2</sub>, gcd(a<sub>n−1</sub>, a<sub>n</sub>)) = c<sub>1</sub>a<sub>1</sub> + c<sub>2</sub>a<sub>2</sub> + · · · + c<sub>n−2</sub>a<sub>n−2</sub> + Q · gcd(a<sub>n−1</sub>, a<sub>n</sub>)

<a id="b96"></a>

将前面的表达式代入，得到所求的线性组合：

<a id="b97"></a>

gcd(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>) = gcd(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n−2</sub>, gcd(a<sub>n−1</sub>, a<sub>n</sub>))<br>= c<sub>1</sub>a<sub>1</sub> + c<sub>2</sub>a<sub>2</sub> + · · · + c<sub>n−2</sub>a<sub>n−2</sub> + Q(c<sub>n−1</sub>a<sub>n−1</sub> + c<sub>n</sub>a<sub>n</sub>)<br>= c<sub>1</sub>a<sub>1</sub> + c<sub>2</sub>a<sub>2</sub> + · · · + c<sub>n−2</sub>a<sub>n−2</sub> + Qc<sub>n−1</sub>a<sub>n−1</sub> + Qc<sub>n</sub>a<sub>n</sub>

<a id="b98"></a>

<strong>56.</strong> 可以采用如下定义。空串在集合中；若 x 和 y 在集合中，则 xy、1x00, 00x1 和 0x1y0 也都在集合中。要理解这一点，可以对集合中的一个串，以串中的位置为自变量，将截至该位置的（0 的个数）− 2 ·（1 的个数）画成函数图像。图像的起点和终点必须都在横轴上。若图像还有其他点落在横轴上，则可以将串拆成 xy，其中 x 和 y 都在集合中。若图像一直在横轴上方，则串必定形如 00x1；若一直在横轴下方，则串必定形如 1x00。仅余的一种情形是，图像在串中的某个 1 处越过横轴，却没有点落在横轴上。此时，串必定形如 0x1y0。

[原题](dm-5-review.md#b150)

<a id="b99"></a>

<strong>58. a)</strong> 集合中有三个长度为 3 的串。应用第四至第七条规则，每个串都能再生成四个长度为 6 的串，但由于有些重复，实际上总共只有 13 个串。它们是 abc, bac, acb, abcabc, ababcc, aabcbc, abcbac, abbacc, abacbc, bacabc, abcacb, aacbbc 和 acbabc。

[原题](dm-5-review.md#b154)

<a id="b100"></a>

<strong>b)</strong> 对串长作归纳证明。基础步骤空真，因为集合中没有长度为 0 的串（而且即便如此，命题也显然为真，因为 0 是 3 的倍数）。假定归纳假设成立，即对较短的串，陈述为真。令 y 为 S 中的一个串。若由前三条规则之一得到 y ∈ S，则 y 的长度为 3。若由后四条规则之一得到 y ∈ S，则 y 的长度等于 x 的长度加 3。由归纳假设可知，x 的长度是 3 的倍数，所以 y 的长度也是 3 的倍数。

<a id="b101"></a>

<strong>60.</strong> 应用递归规则，得到如下各串：((()))，(()())，()()()，()(())，(())()。

[原题](dm-5-review.md#b162)

<a id="b102"></a>

<strong>62.</strong> 对平衡括号串 x 的长度作归纳。若 x = λ，则由于 0 = 0，陈述成立。否则，x = (a) 或 x = ab，其中 a 和 b 是较短的平衡括号串。第一种情形下，x 中每种括号的个数都比 a 中相应括号的个数多一，因此由归纳假设可知，两种括号的个数相等。第二种情形下，x 中每种括号的个数都是 a 与 b 中相应括号的个数之和，因此同样由归纳假设可知，两种括号的个数相等。

[原题](dm-5-review.md#b164)

<a id="b103"></a>

<strong>64.</strong> 对平衡串 w 的长度作归纳，证明必要性。若 w = λ，则无须证明。若 w = (x)，则由归纳假设可知 N(x) = 0，且只要 a 是 x 的前缀，就有 N(a) ≥ 0。于是 N(w) = 1 + 0 + (−1) = 0；若 b 是 w 的非空前缀，则因 b = (a 而有 N(b) ≥ 1 ≥ 0。若 w = xy，则由归纳假设可知 N(x) = N(y) = 0，且只要 a 是 x 或 y 的前缀，就有 N(a) ≥ 0。于是 N(w) = 0 + 0 = 0；若 b 是 w 的前缀，则 N(b) ≥ 0，因为或者 b 是 x 的前缀，或者 b = xa，其中 a 是 y 的前缀。

[原题](dm-5-review.md#b172)

<a id="b104"></a>

也对串 w 的长度作归纳，证明充分性。假设 w 满足条件。若 w = λ，则 w ∈ B。否则 w 必须以一个括号开头，而且必须是左括号，因为不然的话，长度为 1 的前缀就会使 $N\bigl()\bigr)=-1$ 成立。现在分两种情形：一种是 w = ab，其中 N(a) = N(b) = 0 且 a ≠ λ ≠ b；另一种是不满足这个条件。第一种情形下，由归纳假设可知 a 和 b 都是平衡括号串（注意，a 的前缀也是 w 的前缀，而在 b 的前缀前加上 a 就得到原串的相应前缀，原串为 w)，因此由平衡括号串集合的递归定义可知 w 是平衡的。另一种情形下，对于 w 的所有非空前缀 u，除 w 本身外，都有 N(u) ≥ 1。因此 w 必须以右括号结尾，才能使 N(w) = 0。于是 w = (x) 且 N(x) = 0。再者，对 x 的每个前缀 u 都有 N(u) ≥ 0，因为若 N(u) 降至 −1，则 $N\bigl((u\bigr)=0$，就回到了第一种情形。因此根据归纳假设可知 x 是平衡的，从而由平衡串的定义可知 w 是平衡的，即得所证。

<a id="b105"></a>

<strong>66.</strong> 将定义直接写成算法即可。

[原题](dm-5-review.md#b174)

<a id="b106"></a>

```
procedure gcd(a, b : nonnegative integers, not both zero)
if a > b then return gcd(b, a)
else if a = 0 then return b
else if a and b are even then return 2 · gcd(a/2, b/2)
else if a is even and b is odd then return gcd(a/2, b)
else return gcd(a, b − a)
```

<a id="b107"></a>

<strong>68.</strong> 要证明一个递归程序正确，需要检验它在基础情形下能正确执行，并检验在递归调用能正确执行这一归纳假设下，它在归纳步骤中也能正确执行。将这条推理规则应用于[第 5.4 节](dm-5-4.md)[算法 1](dm-5-4.md#b10) 时，论证如下。基础情形是 n = 1。此时执行 then 子句，不执行 else 子句，因此过程给出正确的值 1。现在假设该过程对 n − 1 能正确执行，要证明它对输入 n 能给出正确的值，其中 n &gt; 1。此时执行 else 子句，不执行 then 子句，所以该过程给出的结果是 n 乘以输入为 n − 1 时该过程给出的值。根据归纳假设可知，后一个值为 (n − 1)!。因此该过程给出 n · (n − 1)!，根据定义它等于 n!，恰好是所需的结果。

[原题](dm-5-review.md#b176)

<a id="b108"></a>

<strong>70.</strong> 应用定义：

[原题](dm-5-review.md#b179)

<a id="b109"></a>

a(0) = 0<br>a(1) = 1 − a(a(0)) = 1 − a(0) = 1 − 0 = 1<br>a(2) = 2 − a(a(1)) = 2 − a(1) = 2 − 1 = 1<br>a(3) = 3 − a(a(2)) = 3 − a(1) = 3 − 1 = 2<br>a(4) = 4 − a(a(3)) = 4 − a(2) = 4 − 1 = 3<br>a(5) = 5 − a(a(4)) = 5 − a(3) = 5 − 2 = 3<br>a(6) = 6 − a(a(5)) = 6 − a(3) = 6 − 2 = 4<br>a(7) = 7 − a(a(6)) = 7 − a(4) = 7 − 3 = 4<br>a(8) = 8 − a(a(7)) = 8 − a(4) = 8 − 3 = 5<br>a(9) = 9 − a(a(8)) = 9 − a(5) = 9 − 3 = 6

<a id="b110"></a>

<strong>72.</strong> 按照提示进行证明。首先注意，由代数运算可知 µ<sup>2</sup> = 1 − µ，且 µ ≈ 0.618。由于 µn 是无理数，因而不是整数，故有 (µn − ⌊µn⌋) + (µ<sup>2</sup>n − ⌊µ<sup>2</sup>n⌋) = µn − ⌊µn⌋ + (1 − µ)n − ⌊(1 − µ)n⌋ = µn − ⌊µn⌋ + n − µn − ⌊n − µn⌋ = µn−⌊µn⌋+n−µn−n−⌊−µn⌋ = −⌊µn⌋−(−⌈µn⌉) = −⌊µn⌋+⌈µn⌉ = 1。（这里用到了[第 2.3 节](dm-2-3.md)[表 1](dm-2-3.md#b159) 中向下取整函数和向上取整函数的一些性质。）接下来，继续按照提示，假设 0 ≤ α &lt; 1 − µ，考察 ⌊(1 + µ)(1 − α)⌋ + ⌊α + µ⌋。由于 α &lt; 1−µ，第二个向下取整项为 0。乘积 (1 + µ)(1−α) 大于 (1 + µ)µ = µ + µ<sup>2</sup> = 1 且小于 (1 + 1 − α)(1 − α) &lt; 2 · 1 = 2，所以整个和等于 1，即得所证。对于另一种情形，假设 1 − µ &lt; α &lt; 1，再次考察 ⌊(1 + µ)(1 − α)⌋ + ⌊α + µ⌋。此时 α + µ 介于 1 和 2 之间，且 (1 + µ)(1 − α) &lt; 1，所以和仍为 1。

[原题](dm-5-review.md#b181)

<a id="b111"></a>

证明的剩余部分是相当繁琐的代数运算。由练习 71 已知，对所有 n ≥ 1 的递推关系 a(n) = n − a(a(n − 1)) 和初始条件 a(0) = 0 给出了函数 a(n) 的良好定义，因此只需证明 ⌊(n + 1)µ⌋ 满足这些等式。由于 0 &lt; µ &lt; 1，它显然满足第二个等式。因此，必须证明对所有 n ≥ 1 都有 ⌊(n + 1)µ⌋ = n − ⌊(⌊nµ⌋ + 1)µ⌋。令 α = nµ − ⌊nµ⌋，则 0 ≤ α &lt; 1，且由于 µ 是无理数，有 α ≠ 1 − µ。先考察 ⌊(⌊nµ⌋ + 1)µ⌋。根据上面证明的第一个事实，它等于 ⌊µ(1 + µn − α)⌋ = ⌊µ + µ<sup>2</sup>n − αµ⌋ = ⌊µ + 1 − α + ⌊µ<sup>2</sup>n⌋ − αµ⌋。由于 ⌊µ<sup>2</sup>n⌋ 是整数，这又等于 ⌊µ<sup>2</sup>n⌋ + ⌊µ + 1 − α − αµ⌋ = ⌊µ<sup>2</sup>n⌋ + ⌊(1 + µ)(1 − α)⌋ = µ<sup>2</sup>n − 1 + α + ⌊(1 + µ)(1 − α)⌋。再考察 ⌊(n + 1)µ⌋，它等于 ⌊µn + µ⌋ = ⌊⌊µn⌋ + α + µ⌋ = ⌊µn⌋ + ⌊α + µ⌋ = µn − α + ⌊α + µ⌋。合并以上结果，得到 ⌊(⌊nµ⌋ + 1)µ⌋ + ⌊(n + 1)µ⌋ − n = µ<sup>2</sup>n − 1 + α + ⌊(1 + µ)(1 − α)⌋ + µn − α + ⌊α + µ⌋ − n = (µ<sup>2</sup> + µ − 1)n − 1 + ⌊(1 + µ)(1 − α)⌋ + ⌊α + µ⌋，利用 µ 的定义及上面证明的第二个事实可知，这等于 0 − 1 + 1 = 0。这与所要证明的结论等价。

<a id="b112"></a>

<strong>74. a)</strong> 应用定义：

[原题](dm-5-review.md#b183)

<a id="b113"></a>

a(0) = 0<br>a(1) = 1 − a(a(a(0))) = 1 − a(a(0)) = 1 − a(0) = 1 − 0 = 1<br>a(2) = 2 − a(a(a(1))) = 2 − a(a(1)) = 2 − a(1) = 2 − 1 = 1<br>a(3) = 3 − a(a(a(2))) = 3 − a(a(1)) = 3 − a(1) = 3 − 1 = 2<br>a(4) = 4 − a(a(a(3))) = 4 − a(a(2)) = 4 − a(1) = 4 − 1 = 3<br>a(5) = 5 − a(a(a(4))) = 5 − a(a(3)) = 5 − a(2) = 5 − 1 = 4<br>a(6) = 6 − a(a(a(5))) = 6 − a(a(4)) = 6 − a(3) = 6 − 2 = 4<br>a(7) = 7 − a(a(a(6))) = 7 − a(a(4)) = 7 − a(3) = 7 − 2 = 5<br>a(8) = 8 − a(a(a(7))) = 8 − a(a(5)) = 8 − a(4) = 8 − 3 = 5<br>a(9) = 9 − a(a(a(8))) = 9 − a(a(5)) = 9 − a(4) = 9 − 3 = 6

<a id="b114"></a>

<strong>b)</strong> 应用定义：

<a id="b115"></a>

a(0) = 0<br>a(1) = 1 − a(a(a(a(0)))) = 1 − a(a(a(0))) = 1 − a(a(0)) = 1 − a(0) = 1 − 0 = 1<br>a(2) = 2 − a(a(a(a(1)))) = 2 − a(a(a(1))) = 2 − a(a(1)) = 2 − a(1) = 2 − 1 = 1<br>a(3) = 3 − a(a(a(a(2)))) = 3 − a(a(a(1))) = 3 − a(a(1)) = 3 − a(1) = 3 − 1 = 2<br>a(4) = 4 − a(a(a(a(3)))) = 4 − a(a(a(2))) = 4 − a(a(1)) = 4 − a(1) = 4 − 1 = 3<br>a(5) = 5 − a(a(a(a(4)))) = 5 − a(a(a(3))) = 5 − a(a(2)) = 5 − a(1) = 5 − 1 = 4<br>a(6) = 6 − a(a(a(a(5)))) = 6 − a(a(a(4))) = 6 − a(a(3)) = 6 − a(2) = 6 − 1 = 5<br>a(7) = 7 − a(a(a(a(6)))) = 7 − a(a(a(5))) = 7 − a(a(4)) = 7 − a(3) = 7 − 2 = 5<br>a(8) = 8 − a(a(a(a(7)))) = 8 − a(a(a(5))) = 8 − a(a(4)) = 8 − a(3) = 8 − 2 = 6<br>a(9) = 9 − a(a(a(a(8)))) = 9 − a(a(a(6))) = 9 − a(a(5)) = 9 − a(4) = 9 − 3 = 6

<a id="b116"></a>

<strong>c)</strong> 应用定义：

<a id="b117"></a>

a(1) = 1

<a id="b118"></a>

a(2) = 1<br>a(3) = a(3 − a(2)) + a(3 − a(1)) = a(3 − 1) + a(3 − 1) = a(2) + a(2) = 1 + 1 = 2<br>a(4) = a(4 − a(3)) + a(4 − a(2)) = a(4 − 2) + a(4 − 1) = a(2) + a(3) = 1 + 2 = 3<br>a(5) = a(5 − a(4)) + a(5 − a(3)) = a(5 − 3) + a(5 − 2) = a(2) + a(3) = 1 + 2 = 3<br>a(6) = a(6 − a(5)) + a(6 − a(4)) = a(6 − 3) + a(6 − 3) = a(3) + a(3) = 2 + 2 = 4<br>a(7) = a(7 − a(6)) + a(7 − a(5)) = a(7 − 4) + a(7 − 3) = a(3) + a(4) = 2 + 3 = 5<br>a(8) = a(8 − a(7)) + a(8 − a(6)) = a(8 − 5) + a(8 − 4) = a(3) + a(4) = 2 + 3 = 5<br>a(9) = a(9 − a(8)) + a(9 − a(7)) = a(9 − 5) + a(9 − 5) = a(4) + a(4) = 3 + 3 = 6<br>a(10) = a(10 − a(9)) + a(10 − a(8)) = a(10 − 6) + a(10 − 5) = a(4) + a(5) = 3 + 3 = 6

<a id="b119"></a>

<strong>76.</strong> 第一项 a<sub>1</sub> 表示有多少个 1。若 a<sub>1</sub> ≥ 2，序列就不是非递减的了，因为这个 2 后面还会出现 1。因此 a<sub>1</sub> = 1。这说明只有一个 1，所以下一项至少为 2。根据前面同样的推理，a<sub>2</sub> 不可能大于或等于 3，所以 a<sub>2</sub> = 2。这说明有两个 2，且由于序列非递减，它们必须紧挨在一起。因此也有 a<sub>3</sub> = 2。但现在知道有两个 3，它们当然必须紧接在后面。依此继续，得到前 20 项

[原题](dm-5-review.md#b189)

<a id="b120"></a>

1, 2, 2, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 6, 7, 7, 7, 7, 8
