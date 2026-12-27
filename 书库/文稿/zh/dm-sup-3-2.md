# 3.2 函数的增长

原版第 8–13 页 · [English](../en/dm-sup-3-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 注意，C 和 k 的选取并不唯一。

[原题](dm-3-2.md#b185)

<a id="b1"></a>

<strong>a)</strong> 是，因为对所有 x &gt; 11 都有 17x + 11 ≤ 17x + x = 18x ≤ 18x<sup>2</sup>。见证常数为 C = 18 和 k = 11。

<a id="b2"></a>

<strong>b)</strong> 是，因为对所有 $x>\sqrt {1000}$ 都有 x<sup>2</sup> + 1000 ≤ x<sup>2</sup> + x<sup>2</sup> = 2x<sup>2</sup>。见证常数为 C = 2 和 $k=\sqrt {1000}$。

<a id="b3"></a>

<strong>c)</strong> 是，因为对函数定义域中的所有 x 都有 x log x ≤ x · x = x<sup>2</sup>。（对所有 x 都有 x &lt; 2<sup>x</sup>，观察这两个函数的图像即可看出这一点，由此可知对所有 x 都有 log x &lt; x。）见证常数为 C = 1 和 k = 0。

<a id="b4"></a>

<strong>d)</strong> 否。若存在常数 C，使得对充分大的 x 有 x<sup>4</sup>/2 ≤ Cx<sup>2</sup>，则必有 C ≥ x<sup>2</sup>/2。显然，常数不可能满足这一条件。

<a id="b5"></a>

<strong>e)</strong> 否。若 2<sup>x</sup> 是 O(x<sup>2</sup>)，则分式 2<sup>x</sup>/x<sup>2</sup> 必须以某个常数 C 为上界。事实上，可以证明，对于所有 x ≥ 10 都有 2<sup>x</sup> &gt; x<sup>3</sup>（用数学归纳法，见[第 5.1 节](dm-5-1.md)，或用微积分）。因此当 x 充分大时，有 2<sup>x</sup>/x<sup>2</sup> ≥ x<sup>3</sup>/x<sup>2</sup> = x，这当然不可能小于或等于 C。

<a id="b6"></a>

<strong>f)</strong> 是，因为对所有 x &gt; 1 都有 ⌊x⌋⌈x⌉ ≤ x(x + 1) ≤ x · 2x = 2x<sup>2</sup>。见证常数为 C = 2 和 k = 1。

<a id="b7"></a>

<strong>4.</strong> 若 x &gt; 5，则 2<sup>x</sup> + 17 ≤ 2<sup>x</sup> + 2<sup>x</sup> = 2 · 2<sup>x</sup> ≤ 2 · 3<sup>x</sup>。这表明 2<sup>x</sup> + 17 是 O(3<sup>x</sup>)（见证常数为 C = 2 和 k = 5)。

[原题](dm-3-2.md#b193)

<a id="b8"></a>

<strong>6.</strong> 可以使用下面的不等式，它们对所有 x &gt; 1 都成立（注意，减小分式的分母会使分式的值增大）。

[原题](dm-3-2.md#b195)

<a id="b9"></a>

$$
\frac{x^3+2x}{2x+1}\le\frac{x^3+2x^3}{2x}=\frac32x^2
$$

<a id="b10"></a>

这就证明了所需的命题，见证常数为 k = 1 和 C = 3/2。

<a id="b11"></a>

<strong>8. a)</strong> 由于 x<sup>3</sup> log x 不是 O(x<sup>3</sup>)（因为因子 log x 会随着 x 的增大而无限增大），所以 n = 3 太小。另一方面，log x 的增长显然比 x 慢，所以 2x<sup>2</sup> + x<sup>3</sup> log x ≤ 2x<sup>4</sup> + x<sup>4</sup> = 3x<sup>4</sup>。因此答案为 n = 4，其中 C = 3，k = 0。

[原题](dm-3-2.md#b201)

<a id="b12"></a>

<strong>b)</strong> 与 x<sup>5</sup> 项相比，(log x)<sup>4</sup> 微不足道，所以答案为 n = 5。严格地说，可取 C = 4 和 k = 1 为见证常数。

<a id="b13"></a>

<strong>c)</strong> 当 x 很大时，这个分式的值相当接近 1。（将分子和分母同时除以 x<sup>4</sup> 即可看出这一点。）因此可以取 n = 0，换言之，这个函数是 O(x<sup>0</sup>) = O(1)。注意，取 n = −1 不行，因为当 n 很大时，一个接近 1 的数不会小于某个常数与 n<sup>−1</sup> 的乘积。严格地说，对所有 x &gt; 1 都可写出 f(x) ≤ 3x<sup>4</sup>/x<sup>4</sup> = 3，因此见证常数为 C = 3 和 k = 1。

<a id="b14"></a>

<strong>d)</strong> 与上一小题类似，但这次取 n = −1 即可，因为当自变量很大时有 x, f(x) ≈ 1/x。严格地说，对所有 x &gt; 1 都可写出 f(x) ≤ 6x<sup>3</sup>/x<sup>3</sup> = 6，所以见证常数为 C = 6 和 k = 1。

<a id="b15"></a>

<strong>10.</strong> 由于对所有 x &gt; 1 都有 x<sup>3</sup> ≤ x<sup>4</sup>，故 x<sup>3</sup> 是 O(x<sup>4</sup>)（见证常数为 C = 1 和 k = 1)。另一方面，若 x<sup>4</sup> ≤ Cx<sup>3</sup>，则（两边除以 x<sup>3</sup>) x ≤ C。无论常数 C 取何值，后一条件都不可能对所有充分大的 x 成立，因此 x<sup>4</sup> 不是 O(x<sup>3</sup>)。

[原题](dm-3-2.md#b207)

<a id="b16"></a>

<strong>12.</strong> 我们在练习 2c 中已经证明 x log x 是 O(x<sup>2</sup>)。为证明 x<sup>2</sup> 不是 O(x log x)，只需证明 x<sup>2</sup>/(x log x) 无界，这等价于证明 x/ log x 无界。首先注意，对所有 x &gt; 16 都有 $\log x<\sqrt x$。观察这些函数的图像或运用微积分即可看出这一点。因此对所有 x &gt; 16，分式 x/ log x 都大于 $x/\sqrt x=\sqrt x$，而后者显然无界。

[原题](dm-3-2.md#b209)

<a id="b17"></a>

<strong>14. a)</strong> 否，论证与练习 10 类似。

[原题](dm-3-2.md#b211)

<a id="b18"></a>

<strong>b)</strong> 是，因为对所有 x 都有 x<sup>3</sup> ≤ x<sup>3</sup>（见证常数为 C = 1, k = 0)。

<a id="b19"></a>

<strong>c)</strong> 是，因为对所有 x 都有 x<sup>3</sup> ≤ x<sup>2</sup> + x<sup>3</sup>（见证常数为 C = 1, k = 0)。

<a id="b20"></a>

<strong>d)</strong> 是，因为对所有 x 都有 x<sup>3</sup> ≤ x<sup>2</sup> + x<sup>4</sup>（见证常数为 C = 1, k = 0)。

<a id="b21"></a>

<strong>e)</strong> 是，因为对所有 x &gt; 10 都有 x<sup>3</sup> ≤ 2<sup>x</sup> ≤ 3<sup>x</sup>（见练习 2e）。因此可取见证常数 C = 1 和 k = 10。

<a id="b22"></a>

<strong>f)</strong> 是，因为对所有 x 都有 x<sup>3</sup> ≤ 2 · (x<sup>3</sup>/2)（见证常数为 C = 2, k = 0)。

<a id="b23"></a>

<strong>16.</strong> 已知对所有 x &gt; k 都有 |f(x)| ≤ C|x|，其中 C 和 k 是两个特定的常数。令 k<sup>′</sup> 为 k 与 1 中较大的数。由于对所有 x &gt; 1 都有 |x| ≤ |x<sup>2</sup>|，故对所有 x &gt; k<sup>′</sup> 都有 |f(x)| ≤ C|x<sup>2</sup>|，符合要求。

[原题](dm-3-2.md#b219)

<a id="b24"></a>

<strong>18.</strong> 1<sup>k</sup> + 2<sup>k</sup> + · · · + n<sup>k</sup> ≤ n<sup>k</sup> + n<sup>k</sup> + · · · + n<sup>k</sup> = n · n<sup>k</sup> = n<sup>k+1</sup>

[原题](dm-3-2.md#b221)

<a id="b25"></a>

<strong>20.</strong> 两者都是。对第一个函数，当 n &gt; 2 时有 log(n + 1) &lt; log(2n) = log n + log 2 &lt; 2 log n。对第二个函数，当 n &gt; 2 时有 log(n<sup>2</sup> + 1) &lt; log(2n<sup>2</sup>) = 2 log n + log 2 &lt; 3 log n。

[原题](dm-3-2.md#b223)

<a id="b26"></a>

<strong>22.</strong> 只要记住指数函数比多项式函数增长得快，阶乘函数增长得更快，而对数函数增长得很慢，就很容易排出顺序。其顺序为 $(\log n)^3,\ \sqrt n\log n,\ n^{99}+n^{98},\ n^{100},\ 1.5^n,\ 10^n,\ (n!)^2$。

[原题](dm-3-2.md#b225)

<a id="b27"></a>

<strong>24.</strong> 第一个算法使用的运算次数较少，因为 n<sup>2</sup>2<sup>n</sup> 是 O(n!)，而 n! 不是 O(n<sup>2</sup>2<sup>n</sup>)。事实上，从 n = 8 开始，第二个函数就始终超过第一个函数，此时 8<sup>2</sup> · 2<sup>8</sup> = 16,384，而 8! = 40,320。

[原题](dm-3-2.md#b227)

<a id="b28"></a>

<strong>26.</strong> 这几小题的做法是选出每个和式中增长最快的项，舍去其余各项（也舍去常数因子）。

[原题](dm-3-2.md#b232)

<a id="b29"></a>

<strong>a)</strong> 这是 O(n<sup>3</sup> · log n + log n · n<sup>3</sup>)，即 O(n<sup>3</sup> · log n)。

<a id="b30"></a>

<strong>b)</strong> 由于 2<sup>n</sup> 比 n<sup>2</sup> 增长得快，3<sup>n</sup> 比 n<sup>3</sup> 增长得快，所以结果为 O(2<sup>n</sup> · 3<sup>n</sup>) = O(6<sup>n</sup>)。

<a id="b31"></a>

<strong>c)</strong> 两个因子中的主导项分别为 n<sup>n</sup> 和 n!。因此结果为 O(n<sup>n</sup>n!)。

<a id="b32"></a>

<strong>28.</strong> 要确定用哪个简单的函数来给出大 Θ 估计，可采用以下经验法则。舍去所有低阶项（即增长速度不及其他项的项）以及所有常数系数。

[原题](dm-3-2.md#b240)

<a id="b33"></a>

<strong>a)</strong> 这个函数是 Θ(1)，所以它不是 Θ(x)，因为 1（或 10）比 x 增长得慢。确切地说，x 不是 O(10)。同理，这个函数也不是 Ω(x)。

<a id="b34"></a>

<strong>b)</strong> 这个函数是 Θ(x)。可以忽略“+ 7”，因为它是低阶项，系数也可以忽略。当然，由于 f(x) 是 Θ(x)，所以它也是 Ω(x)。

<a id="b35"></a>

<strong>c)</strong> 这个函数比 x 增长得快。因此 f(x) 不是 Θ(x)，但它是 Ω(x)。

<a id="b36"></a>

<strong>d)</strong> 这个函数比 x 增长得慢。因此 f(x) 既不是 Θ(x)，也不是 Ω(x)。

<a id="b37"></a>

<strong>e)</strong> 在实际应用中，这个函数的值可以看作等于 x（显然，⌊x⌋ 总是在 x/2 和 x 之间，只要 x &gt; 2)，所以它是 Θ(x)，因而也是 Ω(x)。

<a id="b38"></a>

<strong>f)</strong> 与 (e) 小题一样，在实际应用中，这个函数的值可以看作等于 x/2，所以它是 Θ(x)，因而也是 Ω(x)。

<a id="b39"></a>

<strong>30. a)</strong> 这是因为对所有满足条件的自变量都有如下不等式，x &gt; 7, x ≤ 3x + 7 ≤ 4x。

[原题](dm-3-2.md#b242)

<a id="b40"></a>

<strong>b)</strong> 当 x 充分大时，显然 x<sup>2</sup> ≤ 2x<sup>2</sup> + x − 7。另一方面，当 x ≥ 1 时，有 2x<sup>2</sup> + x − 7 ≤ 3x<sup>2</sup>。

<a id="b41"></a>

<strong>c)</strong> 当 x &gt; 2 时，显然有 $\lfloor x+\frac12\rfloor \le 2x$，且有 $x\le 2\lfloor x+\frac12\rfloor$。

<a id="b42"></a>

<strong>d)</strong> 当 x &gt; 2, log(x<sup>2</sup> + 1) ≤ log(2x<sup>2</sup>) = 1 + 2 log x ≤ 3 log x（记住，log 表示 log<sub>2</sub>)。另一方面，由于对所有正数 x 都有 x &lt; x<sup>2</sup> + 1，故 log x ≤ log(x<sup>2</sup> + 1)。

<a id="b43"></a>

<strong>e)</strong> 这可由 log<sub>10</sub> x = C(log<sub>2</sub> x) 得出，其中 C = 1/ log<sub>2</sub> 10。

<a id="b44"></a>

<strong>32.</strong> 只需看一下定义。说 f(x) 是 O(g(x))，就是说存在常数 C 和 k，使得对所有 x &gt; k 都有 |f(x)| ≤ C|g(x)|。注意，不失一般性，可以取 C 和 k 为正数。说 g(x) 是 Ω(f(x))，就是说存在正常数 C<sup>′</sup> 和 k<sup>′</sup>，使得对所有 x &gt; k 都有 |g(x)| ≥ C<sup>′</sup>|f(x)|。只要令 C<sup>′</sup> = 1/C 且 k<sup>′</sup> = k，这两种说法就完全相同。

[原题](dm-3-2.md#b249)

<a id="b45"></a>

<strong>34. a)</strong> 根据练习 31，需要证明 3x<sup>2</sup> + x + 1 是 O(3x<sup>2</sup>)，且 3x<sup>2</sup> 是 O(3x<sup>2</sup> + x + 1)。后者显然成立，因为当 x &gt; 0 时有 3x<sup>2</sup> ≤ 3x<sup>2</sup> + x + 1。前者也几乎同样显然，因为对所有 x &gt; 1 都有 3x<sup>2</sup> + x + 1 ≤ 3x<sup>2</sup> + 3x<sup>2</sup> = 2·3x<sup>2</sup>。我们已经证明，对所有 x &gt; 1 都有 1·3x<sup>2</sup> ≤ 3x<sup>2</sup> + x + 1 ≤ 2·3x<sup>2</sup>。换言之，在练习 33 中可取 k = 1、C<sub>1</sub> = 1 和 C<sub>2</sub> = 2。

[原题](dm-3-2.md#b251)

<a id="b46"></a>

<strong>b)</strong> 下图表明，对所有 x &gt; 1，3x<sup>2</sup> + x + 1 的图像都落在 3x<sup>2</sup> 与 2 · 3x<sup>2</sup> 的图像之间的阴影区域内。

<a id="b47"></a>

![Diagram · 3.2 The Growth of Functions · p. 10](../../assets/dm-sup/07-010-003.svg)

<a id="b48"></a>

<strong>36.</strong> 从定义可以看出，说 f(x) 是 Ω(1)，就是说存在某些正常数 k 和 C，使得当 x &gt; k 时有 |f(x)| ≥ C。换言之，当 x 充分大时，f(x) 与 0 之间至少保持一定距离。例如，1/x 不是 Ω(1)，因为它可以任意接近 0。而 (x − 2)(x − 10) 是 Ω(1)，因为当 x &gt; 11 时有 f(x) ≥ 9。

[原题](dm-3-2.md#b254)

<a id="b49"></a>

<strong>38.</strong> 第 n 个正奇数是 2n−1。因此前 n 个正奇数中的每一个都不超过 2n。于是它们的乘积至多为 (2n)<sup>n</sup>，所以一种答案是 $O\bigl((2n)^n\bigr)$。当然也可能有其他答案。

[原题](dm-3-2.md#b256)

<a id="b50"></a>

<strong>40.</strong> 这是因为 log<sub>b</sub> x 与 log<sub>a</sub> x 只相差一个常数因子，即 d = log<sub>b</sub> a。因此若 f(x) ≤ C log<sub>b</sub> x，则 f(x) ≤ Cd log<sub>a</sub> x。

[原题](dm-3-2.md#b258)

<a id="b51"></a>

<strong>42.</strong> 推不出这一结论。令 f(x) = 2x，g(x) = x。则 f(x) 是 O(g(x))。此时 2<sup>f(x)</sup> = 2<sup>2x</sup> = 4<sup>x</sup>，2<sup>g(x)</sup> = 2<sup>x</sup>，而 4<sup>x</sup> 不是 O(2<sup>x</sup>)。事实上，4<sup>x</sup>/2<sup>x</sup> = 2<sup>x</sup>，所以这个比值会随着 x 的增大而无限增大，不可能以某个常数为上界。

[原题](dm-3-2.md#b260)

<a id="b52"></a>

<strong>44.</strong> “f(x) 是 Θ(g(x))”的定义是 f(x) 既是 O(g(x)) 又是 Ω(g(x))。这意味着存在正常数 C<sub>1</sub>, k<sub>1</sub>, C<sub>2</sub> 和 k<sub>2</sub>，使得对所有 x &gt; k<sub>2</sub> 都有 |f(x)| ≤ C<sub>2</sub>|g(x)|，对所有 x &gt; k<sub>1</sub> 都有 |f(x)| ≥ C<sub>1</sub>|g(x)|。同理，存在正常数 $C'_1,\ k'_1,\ C'_2$ 和 $k'_2$，使得对所有 $x>k'_2$ 都有 $|g(x)|\le C'_2|h(x)|$，对所有 $x>k'_1$ 都有 $|g(x)|\ge C'_1|h(x)|$。结合这些不等式，可得对所有 $x>\max(k_2,k'_2)$ 都有 |f(x)| ≤ $C_2 C'_2|h(x)|$，对所有 $x>\max(k_1,k'_1)$ 都有 $|f(x)|\ge C_1 C'_1|h(x)|$。这意味着 f(x) 是 Θ(h(x))。

[原题](dm-3-2.md#b262)

<a id="b53"></a>

<strong>46.</strong> 由定义可知，存在正常数 C<sub>1</sub>, k<sub>1</sub>, C<sub>2</sub> 和 k<sub>2</sub>，使得对所有 x &gt; k<sub>2</sub> 都有 |f<sub>1</sub>(x)| ≤ C<sub>2</sub>|g<sub>1</sub>(x)|，对所有 x &gt; k<sub>1</sub> 都有 |f<sub>1</sub>(x)| ≥ C<sub>1</sub>|g<sub>1</sub>(x)|。又存在正常数 $C'_1,\ k'_1,\ C'_2$ 和 $k'_2$，使得对所有 $x>k'_2$ 都有 $|f_2(x)|\le C'_2|g_2(x)|$，对所有 $x>k'_1$ 都有 $|f_2(x)|\ge C'_1|g_2(x)|$。将这些不等式相乘，可得对所有 $x>\max(k_2,k'_2)$ 都有 $|f_1(x)f_2(x)|\le C_2 C'_2|g_1(x)g_2(x)|$，对所有 $x>\max(k_1,k'_1)$ 都有 |f<sub>1</sub>(x)f<sub>2</sub>(x)| ≥ $C_1 C'_1|g_1(x)g_2(x)|$。这意味着 f<sub>1</sub>(x)f<sub>2</sub>(x) 是 Θ(g<sub>1</sub>(x)g<sub>2</sub>(x))。

[原题](dm-3-2.md#b264)

<a id="b54"></a>

<strong>48.</strong> 通常 C 会小于 1。从某一点开始向右 (x &gt; k)，f(x) 的图像必须位于将 g(x) 的图像沿纵向缩小到原来的 C 倍后所得图像的上方。注意，f(x) 不一定要大于 g(x) 本身。

[原题](dm-3-2.md#b266)

<a id="b55"></a>

![Diagram · 3.2 The Growth of Functions · p. 11](../../assets/dm-sup/07-011-022.svg)

<a id="b56"></a>

<strong>50.</strong> 需要证明两个方向的不等式。先如下证明对所有 x ≥ 1 都有 |f(x)| ≤ Cx<sup>n</sup>。注意，对这样的 x，只要 i &lt; n，就有 x<sup>i</sup> ≤ x<sup>n</sup>。于是有下列不等式，其中 M 是各系数绝对值中的最大值，C 为 M(n + 1)。

[原题](dm-3-2.md#b268)

<a id="b57"></a>

|f(x)| = |a<sub>n</sub>x<sup>n</sup> + a<sub>n−1</sub>x<sup>n−1</sup> + · · · + a<sub>1</sub>x + a<sub>0</sub>|<br>≤ |a<sub>n</sub>|x<sup>n</sup> + |a<sub>n−1</sub>|x<sup>n−1</sup> + · · · + |a<sub>1</sub>|x + |a<sub>0</sub>|<br>≤ |a<sub>n</sub>|x<sup>n</sup> + |a<sub>n−1</sub>|x<sup>n</sup> + · · · + |a<sub>1</sub>|x<sup>n</sup> + |a<sub>0</sub>|x<sup>n</sup><br>≤ Mx<sup>n</sup> + Mx<sup>n</sup> + · · · + Mx<sup>n</sup> + Mx<sup>n</sup> = Cx<sup>n</sup>

<a id="b58"></a>

另一个方向的证明稍微复杂一些。选取 k，使它既大于 1 又大于 2nm/|a<sub>n</sub>|，其中 m 是满足 i &lt; n 的各 a<sub>i</sub> 的绝对值中的最大值。于是对所有 x &gt; k，每个 a<sub>n−i</sub>/x<sup>i</sup> 的绝对值都小于 |a<sub>n</sub>|/2n。现在，对所有 x &gt; k，有

<a id="b59"></a>

$$
\begin{aligned}|f(x)|&=|a_n x^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0|\\&=x^n\left|a_n+\frac{a_{n-1}}x+\cdots+\frac{a_1}{x^{n-1}}+\frac{a_0}{x^n}\right|\\&\ge x^n\,|a_n/2|,\end{aligned}
$$

<a id="b60"></a>

这正是所要证明的。

<a id="b61"></a>

<strong>52.</strong> 只需仿照大 <em>O</em> 定义中的改动，对大 Ω 的定义作相应修改。存在正常数 C , k<sub>1</sub> 和 k<sub>2</sub>，使得对所有 x &gt; k<sub>1</sub> 和 y &gt; k<sub>2</sub> 都有 |f(x, y)| ≥ C|g(x, y)|。

[原题](dm-3-2.md#b271)

<a id="b62"></a>

<strong>54.</strong> 对所有大于 1 的 x 和 y，给定表达式的每一项都大于 x<sup>3</sup>y<sup>3</sup>，因而整个表达式大于 x<sup>3</sup>y<sup>3</sup>。换言之，在练习 52 的解答所给的定义中取 C = k<sub>1</sub> = k<sub>2</sub> = 1 即可。

[原题](dm-3-2.md#b273)

<a id="b63"></a>

<strong>56.</strong> 对 x 和 y 的所有正值，根据定义可知 ⌈xy⌉ ≥ xy（因为向上取整函数的值不能小于自变量）。因此取 C = 1 和 k<sub>1</sub> = k<sub>2</sub> = 0，由定义可得 ⌈xy⌉ 是 Ω(xy)。事实上，⌈xy⌉ 也是 O(xy)（因而是 Θ(xy))。这一点很容易看出，因为对所有大于 1 的 x 和 y，都有 ⌈xy⌉ ≤ (x + 1)(y + 1) ≤ (2x)(2y) = 4xy。

[原题](dm-3-2.md#b275)

<a id="b64"></a>

<strong>58.</strong> 只需证明

[原题](dm-3-2.md#b277)

<a id="b65"></a>

$$
\lim_{n\to\infty}\frac{(\log_b n)^c}{n^d}=0,
$$

<a id="b66"></a>

这里把 n 视为连续变量。由于分子和分母都趋于 ∞，应用洛必达法则，计算

<a id="b67"></a>

$$
\lim_{n\to\infty}\frac{c(\log_b n)^{c-1}}{d\cdot n^d\cdot\ln b}.
$$

<a id="b68"></a>

此时若 c ≤ 1，则极限为 0。否则又得到一个 ∞/∞ 型表达式，故再次应用洛必达法则，得到

<a id="b69"></a>

$$
\lim_{n\to\infty}\frac{c(c-1)(\log_b n)^{c-2}}{d^2\cdot n^d\cdot(\ln b)^2}.
$$

<a id="b70"></a>

若 c ≤ 2，则极限为 0；否则继续重复这一过程。最终 log<sub>b</sub> n 的指数变为非正数，便可断定极限为 0，即得所证。

<a id="b71"></a>

<strong>60.</strong> 只需考察 lim<sub>n→∞</sub> b<sup>n</sup>/c<sup>n</sup> = (b/c)<sup>n</sup> 和 lim<sub>n→∞</sub> c<sup>n</sup>/b<sup>n</sup> = (c/b)<sup>n</sup>。由于 c &gt; b &gt; 1，有 0 &lt; b/c &lt; 1 和 c/b &gt; 1，故前一个极限显然为 0，后一个极限显然为 ∞。

[原题](dm-3-2.md#b279)

<a id="b72"></a>

<strong>62.</strong> 该陈述为假。比值 (2n)!/n! 大于 n + 1，而后者在 n → ∞ 时趋于 ∞。因此，(2n)! 不可能以 n! 的某个常数倍为上界。

[原题](dm-3-2.md#b281)

<a id="b73"></a>

<strong>64. a)</strong> 在所给假设下，

[原题](dm-3-2.md#b289)

<a id="b74"></a>

$$
\lim_{x\to\infty}\frac{cf(x)}{g(x)}=c\lim_{x\to\infty}\frac{f(x)}{g(x)}=c\cdot0=0.
$$

<a id="b75"></a>

<strong>b)</strong> 在所给假设下，

<a id="b76"></a>

$$
\lim_{x\to\infty}\frac{f_1(x)+f_2(x)}{g(x)}=\lim_{x\to\infty}\frac{f_1(x)}{g(x)}+\lim_{x\to\infty}\frac{f_2(x)}{g(x)}=0+0=0.
$$

<a id="b77"></a>

<strong>66.</strong> 单独考察 f 和 g 的变化并不能说明问题，关键在于当 x → ∞ 时，f(x)/g(x) 是否趋于 0。因此，如图所示，可能出现这样的情况：f 和 g 的图像都在上升，但 g 比 f 增长得快得多，因而二者的比值变得很小。图中可见，f(x)/g(x) 的图像以 x 轴为渐近线。

[原题](dm-3-2.md#b293)

<a id="b78"></a>

![Diagram · 3.2 The Growth of Functions · p. 13](../../assets/dm-sup/07-013-001.svg)

<a id="b79"></a>

<strong>68.</strong> 否。令 f(x) = x，g(x) = x<sup>2</sup>。则显然 f(x) 是 o(g(x))，但二者绝对值的对数之比为常数 2，而 2 并不趋于 0。因此，在这个例子中，log |f(x)| 并不是 o(log |g(x)|)。

> 校注　判断 log |f(x)| 是否为 o(log |g(x)|) 时，应取前者除以后者。这里的比值为 1/2，原页的 2 是其倒数。两者都不趋于 0，因此反例仍成立。

[原题](dm-3-2.md#b295)

<a id="b80"></a>

<strong>70.</strong> 这是因为此时 f(x)/g(x) 的极限为 0。要看出这一点，最简单的方法是将分子和分母同时除以 x<sup>n</sup>（此时分子有界，而分母的绝对值无限增大，条件是 x → ∞)。

[原题](dm-3-2.md#b299)

<a id="b81"></a>

<strong>72.</strong> 由于 f(x) = 1/x 是递减函数，在 x = j 处取值 1/x，显然在从 j − 1 到 j 的整个区间上都有 1/j &lt; 1/x。对 j = 2, 3, . . . , n 对应的所有区间求和，再注意到定积分就是曲线下方的面积，便得到提示中的不等式。因此

[原题](dm-3-2.md#b301)

<a id="b82"></a>

$$
H_n=1+\sum_{j=2}^{n}\frac1j<1+\int_1^n\frac1x\,dx=1+\ln n=1+C\log n\le2C\log n
$$

<a id="b83"></a>

对 n &gt; 2 成立，其中 C = log e。

<a id="b84"></a>

<strong>74.</strong> 由例 6，log n! 是 O(n log n)。由练习 71, n log n 是 O(log n!)。因此由练习 31, log n! 是 Θ(n log n)。

[原题](dm-3-2.md#b307)

<a id="b85"></a>

<strong>76.</strong> 各小题都需要求 x → ∞ 时 f(x)/g(x) 的极限。若极限为 1，则 f 和 g 渐近等价；否则（包括极限不存在的情形），二者不渐近等价。大多数小题直接应用代数运算、极限的基本概念或洛必达法则即可。

[原题](dm-3-2.md#b310)

<a id="b86"></a>

<strong>a)</strong> $\displaystyle\lim_{x\to \infty }\frac{x^2+3x+7}{x^2+10}=\lim_{x\to \infty }\frac{1+3/x+7/x^2}{1+10/x^2}=1$，因此 f 与 g 渐近等价。

<a id="b87"></a>

<strong>b)</strong> $\displaystyle\lim_{x\to \infty }\frac{x^2\log x}{x^3}=\lim_{x\to \infty }\frac{\log x}x=\lim_{x\to \infty }\frac1{x\cdot \ln2}=0$（最后一步等价变换使用了洛必达法则），因此 f 与 g 不渐近等价。

<a id="b88"></a>

<strong>c)</strong> 这里 f(x) 的增长由其最高次项 x<sup>4</sup> 决定，而 g(x) 是四次多项式，因此与 (a) 小题一样，比值趋于两个最高次项的系数之比 1。故 f 与 g 渐近等价。

<a id="b89"></a>

<strong>d)</strong> 这里 f 和 g 都是 12 次多项式，因此与 (a) 小题一样，比值趋于两个最高次项的系数之比 1。故 f 与 g 渐近等价。
