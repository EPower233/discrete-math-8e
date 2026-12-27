# 7.2 概率论

原版第 4–8 页 · [English](../en/dm-sup-7-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 题中告知，对每个 x ≠ 3 都有 p(3) = 2p(x)，还隐含了 p(1) = p(2) = p(4) = p(5) = p(6) 这一条件。我们也知道这六个数的和必须为 1。经简单的代数运算可得 p(3) = 2/7，且对 x = 1, 2, 4, 5, 6 有 p(x) = 1/7。

[原题](dm-7-2.md#b188)

<a id="b1"></a>

<strong>4.</strong> 若各个结果等可能，则每个结果的概率为 1/n，其中 n 为结果的个数。显然，这个量在 0 到 1 之间（含两端），所以满足 (<em>i</em>)。此外，共有 n 个结果，每个结果的概率为 1/n，所以 (ii) 中的和必等于 n · (1/n) = 1。

[原题](dm-7-2.md#b190)

<a id="b2"></a>

<strong>6.</strong> 可利用对称性解答这些小题。

[原题](dm-7-2.md#b192)

<a id="b3"></a>

<strong>a)</strong> 由于 1 要么排在 3 之前，要么排在 3 之后，而且这两种情况没有哪一种更可能发生，因此立即看出答案为 1/2。也可以直接列出全部 6 个排列，数出其中有 3 个排列的 1 排在 3 之前，即 123、132 和 213。

<a id="b4"></a>

<strong>b)</strong> 由与 (a) 小题相同的推理，答案仍为 1/2。

<a id="b5"></a>

<strong>c)</strong> 题设条件要求 3 必须排在首位，因此只有 312 和 321 符合条件。故答案为 2/6 = 1/3。

<a id="b6"></a>

<strong>8.</strong> 其中许多小题都可利用对称性来解答。

[原题](dm-7-2.md#b202)

<a id="b7"></a>

<strong>a)</strong> 由于 1 要么排在 2 之前，要么排在 2 之后，而且这两种情况没有哪一种更可能发生，因此立即看出答案为 1/2。

<a id="b8"></a>

<strong>b)</strong> 由与 (a) 小题相同的推理，答案仍为 1/2。

<a id="b9"></a>

<strong>c)</strong> 要使 1 紧挨着排在 2 前面，可以在排列时把这两个数看成粘在一起的整体。这样实际上排列的是 n − 1 个对象，即从 3 到 n 的各个数和粘在一起的整体 12。共有 (n−1)! 种排法。由于总共有 n! 个排列，随机选到一个符合条件的排列的概率为 (n − 1)!/n! = 1/n。

<a id="b10"></a>

<strong>d)</strong> 一半的排列中 n 排在 1 之前，其中又有一半的排列中 n−1 排在 2 之前。因此，四分之一的排列满足这些条件，故概率为 1/4。

<a id="b11"></a>

<strong>e)</strong> 考察 1、2 和 n 的相对位置，可以看出，有三分之一的情形是 n 排在三者之首。因此答案为 1/3。

<a id="b12"></a>

<strong>10.</strong> 注意，这些字母共有 26! 个排列，所以各小题答案的分母都是 26!。要求分子，必须计算给定事件能以多少种方式发生。有些小题也可以利用对称性。

[原题](dm-7-2.md#b215)

<a id="b13"></a>

<strong>a)</strong> 排列中的前 13 个字母共有 13! 种可能的排法，其中只有一种按字母表顺序排列。因此答案为 1/13!。

<a id="b14"></a>

<strong>b)</strong> 满足这两个条件后，把剩余的字母安排在第 2 至第 25 个位置上有 24! 种方法。因此答案为 24!/26! = 1/650。

<a id="b15"></a>

<strong>c)</strong> 实际上我们在排列 25 个对象，即从 b 到 y 的字母和双字母组合 az 或 za。这些对象有 25! 种排列，对每种排列，a 和 z 谁在前面又有两种选择。因此共有 2 · 25! 种方法构成这样的排列，故答案为 2 · 25!/26! = 1/13。

<a id="b16"></a>

<strong>d)</strong> 由 (c) 小题可知，a 和 b 相邻的概率为 1/13。因此，a 和 b 不相邻的概率为 12/13。

<a id="b17"></a>

<strong>e)</strong> 共有六种情形：ax<sup>24</sup>z, zx<sup>24</sup>a, xax<sup>23</sup>z, xzx<sup>23</sup>a, ax<sup>23</sup>zx 和 zx<sup>23</sup>ax，其中 x 代表除 a 和 z 以外的任意字母（当然，在每个排列中，各个 x 代表的字母都不同）。对于每种情形，除 a 和 z 之外的字母都可按 24! 种方式排列，所以每一类都有 24! 个排列。这样，符合条件的排列共有 6 · 24! 个，故答案为 (6 · 24!)/26! = 3/325。

<a id="b18"></a>

<strong>f)</strong> 考察 z, a 和 b 的相对位置可知，有三分之一的情形是 z 排在三者之首。因此答案为 1/3。

<a id="b19"></a>

<strong>12.</strong> 显然，p(E ∪ F) ≥ p(E) = 0.8。又有 p(E ∪ F) ≤ 1。应用[第 7.1 节](dm-7-1.md)[定理 2](dm-7-1.md#b57)，可将后一式改写为 p(E) + p(F) − p(E ∩ F) ≤ 1，即 0.8 + 0.6 − p(E ∩ F) ≤ 1。解出 p(E ∩ F)，得 p(E ∩ F) ≥ 0.4。

[原题](dm-7-2.md#b223)

<a id="b20"></a>

<strong>14.</strong> 基础步骤 n = 1 只是显然成立的陈述 p(E<sub>1</sub>) ≥ p(E<sub>1</sub>)，而 n = 2 的情形已在练习 13 中证明。假定归纳假设成立：

[原题](dm-7-2.md#b225)

<a id="b21"></a>

p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub>) ≥ p(E<sub>1</sub>) + p(E<sub>2</sub>) + · · · + p(E<sub>n</sub>) − (n − 1)

<a id="b22"></a>

现在令 E = E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub> 和 F = E<sub>n+1</sub>，应用练习 13，得到

<a id="b23"></a>

p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub> ∩ E<sub>n+1</sub>) ≥ p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub>) + p(E<sub>n+1</sub>) − 1 .

<a id="b24"></a>

代入归纳假设，得到

<a id="b25"></a>

p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub> ∩ E<sub>n+1</sub>) ≥ p(E<sub>1</sub>) + p(E<sub>2</sub>) + · · · + p(E<sub>n</sub>) − (n − 1) + p(E<sub>n+1</sub>) − 1<br>= p(E<sub>1</sub>) + p(E<sub>2</sub>) + · · · + p(E<sub>n</sub>) + p(E<sub>n+1</sub>) − ((n + 1) − 1) ,

<a id="b26"></a>

这正是所要证明的。

<a id="b27"></a>

<strong>16.</strong> 根据定义，说 E̅ 和 $\overline F$ 相互独立，就是说 $p(\overline E\cap \overline F)=p(\overline E)\cdot p(\overline F)$。由德摩根律得 $\overline E\cap \overline F=\overline{E\cup F}$。因此

[原题](dm-7-2.md#b229)

<a id="b28"></a>

$$
\begin{aligned}p(\overline E\cap\overline F)&=p(\overline{E\cup F})=1-p(E\cup F)\\&=1-(p(E)+p(F)-p(E\cap F))\\&=1-p(E)-p(F)+p(E\cap F)\\&=1-p(E)-p(F)+p(E)\cdot p(F)\\&=(1-p(E))\cdot(1-p(F))=p(\overline E)\cdot p(\overline F).\end{aligned}
$$

<a id="b29"></a>

（这里使用了事件组合一小节中介绍的两个事实。）

<a id="b30"></a>

<strong>18.</strong> 按照题意，假设各人的出生相互独立，且出生在一星期中每一天的概率均为 1/7.（这并不完全符合实际，例如医生往往把剖宫产安排在工作日。）

[原题](dm-7-2.md#b232)

<a id="b31"></a>

<strong>a)</strong> 无论第一个人出生在星期几，第二个人与他出生在星期中同一天的概率均为 1/7。

<a id="b32"></a>

<strong>b)</strong> 采用例 13 中的方法。所有人出生的日子在一星期中各不相同的概率为

<a id="b33"></a>

$$
p_n=\frac67\cdot\frac57\cdot\ldots\cdot\frac{8-n}7
$$

<a id="b34"></a>

因为从第二个人开始，每个人出生在星期几都必须与本组前面所有人不同。注意，若 n ≥ 8，则 p<sub>n</sub> = 0，因为第七个分数为 0（这也可由鸽巢原理推出）。因此，至少两人出生在星期中同一天的概率为 1 − p<sub>n</sub>。

<a id="b35"></a>

<strong>c)</strong> 对 n = 2, 3, . . . 计算 1−p<sub>n</sub>，发现它在 n = 4 时第一次超过 1/2，所以这就是答案。有四个人时，至少两人出生在星期中同一天的概率为 223/343，约为 65%。

<a id="b36"></a>

<strong>20.</strong> 若随机选出 n 人（按题意，假设 366 个生日等可能且各人的生日相互独立），则没有人今天过生日的概率为 (365/366)<sup>n</sup>。题目要求使这个量小于 1/2 的最小的 n。可以用试算法确定，也可以用对数解方程 (365/366)<sup>n</sup> = 1/2。两种方法都能得到，当 n ≤ 253, (365/366)<sup>n</sup> &gt; 1/2，但 (365/366)<sup>254</sup> ≈ .4991。因此答案为 254。

[原题](dm-7-2.md#b238)

<a id="b37"></a>

<strong>22. a)</strong> 考虑到我们所处的年代已离 1900 年这个平年很远，不妨假设每四年中 2 月 29 日出现一次，其他日期各出现四次。一个四年周期共有 4 · 365 + 1 = 1461 天。因此，随机选出的一天是 2 月 29 日的概率为 1/1461，是其余 365 个日期中任意一个指定日期的概率均为 4/1461。

[原题](dm-7-2.md#b240)

<a id="b38"></a>

<strong>b)</strong> 需要计算一组 n 人的生日各不相同的概率。这里不逐步计算概率，而是计算从四年周期中为 n 人选定出生日期且使生日各不相同的方式数。根据组内是否有人出生于 2 月 29 日，分两种情形。先假设有一人出生于这个闰日，指定此人有 n 种方式。接着，为使第二个人的生日与第一个人不同，第二个人的出生日期可从 1460 天中选取；为使第三个人的生日与前两个人都不同，第三个人的出生日期可从 1456 天中选取，依此类推，直到第 n 个人，为使其生日与其他所有人都不同，出生日期可从 1468 − 4n 天中选取。这样总共有

<a id="b39"></a>

n · 1460 · 1456 · · · (1468 − 4n)

<a id="b40"></a>

种方式。另一种情形是没有人在闰日过生日。此时第一个人有 1460 个可选的出生日期，第二个人有 1456 个，依此类推，直到第 n 个人有 1464 − 4n 个。因此，不含 2 月 29 日的生日选法总数为

<a id="b41"></a>

1460 · 1456 · · · (1464 − 4n) .

<a id="b42"></a>

这两个数之和就是表示所有人生日都不相同的概率的分数的分子。分母为 1461<sup>n</sup>，因为每个人的生日都可能是四年周期内的任意一天。综合以上结果，可知至少有两个人生日相同的概率为

<a id="b43"></a>

$$
1-\frac{n\cdot1460\cdot1456\cdots(1468-4n)+1460\cdot1456\cdots(1464-4n)}{1461^n}.
$$

<a id="b44"></a>

<strong>24.</strong> 抛一枚均匀硬币五次，第一次出现反面的等可能结果有 16 种（其余每次都可以是正面或反面）。其中只有一种结果会出现四次正面，即 THHHH。因此答案为 1/16。

[原题](dm-7-2.md#b244)

<a id="b45"></a>

<strong>26.</strong> 直观上，答案应该是肯定的，因为 1 的个数为奇数或偶数的可能性各占一半，任意一次抛掷（例如最后一次）都可以起决定作用。其他各次抛掷的结果其实无关紧要。不过，下面还是作更严格的论证。长度为 3 的比特串有 8 个，其中 4 个含有奇数个 1（即 001、010、100 和 111）。因此 p(E) = 4/8 = 1/2。由于长度为 3 的比特串中有 4 个以 1 开头（即 100、101、110 和 111），也有 p(F) = 4/8 = 1/2。此外，由于有 2 个串既以 1 开头又含奇数个 1（即 100 和 111），所以 p(E ∩ F) = 2/8 = 1/4。于是由 p(E) · p(F) = (1/2) · (1/2) = 1/4 = p(E ∩ F)，根据定义可断定 E 与 F 相互独立。

[原题](dm-7-2.md#b246)

<a id="b46"></a>

<strong>28.</strong> 这几小题都是二项分布的应用。仿照亨利八世国王的想法，把生男孩称为成功。那么在本题中有 p = 0.51，n = 5。

[原题](dm-7-2.md#b251)

<a id="b47"></a>

<strong>a)</strong> 题目要求 k = 3 的概率。根据定理 2，答案为 C(5, 3)0.51<sup>3</sup>0.49<sup>2</sup> ≈ 0.32。

<a id="b48"></a>

<strong>b)</strong> 只要不全是女孩，就至少有一个男孩。全是女孩的概率为 0.49<sup>5</sup>，所以答案为 1 − 0.49<sup>5</sup> ≈ 0.972。

<a id="b49"></a>

<strong>c)</strong> 与 (b) 小题相同。全是男孩的概率为 0.51<sup>5</sup>，所以答案为 1 − 0.51<sup>5</sup> ≈ 0.965。

<a id="b50"></a>

<strong>d)</strong> 这种情况有两种可能，答案显然是 0.51<sup>5</sup> + 0.49<sup>5</sup> ≈ 0.063。

<a id="b51"></a>

<strong>30. a)</strong> 所有比特都为 1 的概率为 (1/2)<sup>10</sup> = 1/1024。这正是所求的概率。

[原题](dm-7-2.md#b257)

<a id="b52"></a>

<strong>b)</strong> 与 (a) 小题相同，只是比特为 1 的概率从 1/2 变为 0.6。因此答案为 0.6<sup>10</sup> ≈ 0.0060。

<a id="b53"></a>

<strong>c)</strong> 需要将每个比特为 1 的概率相乘，所以答案为

<a id="b54"></a>

$$
\frac12\cdot\frac1{2^2}\cdots\frac1{2^{10}}=\frac1{2^{1+2+\cdots+10}}=\frac1{2^{55}}\approx2.8\times10^{-17}.
$$

<a id="b55"></a>

注意，这个数实际上接近于 0。

<a id="b56"></a>

<strong>32.</strong> 设 E 为比特串以 1 开头的事件，F 为比特串以 00 结尾的事件。各小题都需要计算概率 p(E ∪ F)，它等于 p(E) + p(F) − p(E) · p(F).（由于 E 和 F 显然相互独立，可得 p(E ∩ F) = p(E) · p(F)。）因此每小题都先计算 p(E) 和 p(F)，再代入这个公式。

[原题](dm-7-2.md#b265)

<a id="b57"></a>

<strong>a)</strong> 已知 p(E) = 1/2 和 p(F) = (1/2) · (1/2) = 1/4。因此答案为

<a id="b58"></a>

$$
\frac12+\frac14-\frac12\cdot\frac14=\frac58.
$$

<a id="b59"></a>

<strong>b)</strong> 已知 p(E) = 0.6 和 p(F) = (0.4) · (0.4) = 0.16。因此答案为

<a id="b60"></a>

0.6 + 0.16 − 0.6 · 0.16 = 0.664 .

<a id="b61"></a>

<strong>c)</strong> 已知 p(E) = 1/2，且

<a id="b62"></a>

$$
p(F)=\left(1-\frac1{2^9}\right)\cdot\left(1-\frac1{2^{10}}\right)=1-\frac1{2^9}-\frac1{2^{10}}+\frac1{2^{19}}.
$$

<a id="b63"></a>

因此答案为

<a id="b64"></a>

<math style="padding-block:.18em"><mfrac><mn>1</mn><mrow><mn>2</mn></mrow></mfrac><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mn>9</mn></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>10</mn></mrow></msup></mrow></mfrac><mo lspace=".1em" rspace=".1em">+</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>19</mn></mrow></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><mn>2</mn></mrow></mfrac><mo lspace=".1em" rspace=".1em">·</mo><mo stretchy="false">(</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mn>9</mn></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>10</mn></mrow></msup></mrow></mfrac><mo lspace=".1em" rspace=".1em">+</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>19</mn></mrow></msup></mrow></mfrac><mo stretchy="false">)</mo></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">=</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mn>9</mn></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">+</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>11</mn></mrow></msup></mrow></mfrac><mo lspace=".1em" rspace=".1em">+</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>19</mn></mrow></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>20</mn></mrow></msup></mrow></mfrac><mo>.</mo></math>

<a id="b65"></a>

<strong>34.</strong> 需要使用二项分布。由此可知，成功 k 次的概率为

[原题](dm-7-2.md#b267)

<a id="b66"></a>

b(k; n, p) = C(n, k)p<sup>k</sup>(1 − p)<sup>n−k</sup> .

<a id="b67"></a>

<strong>a)</strong> 这里 k = 0，因为要求所有试验都失败。代入计算，得到 b(0; n, p) = 1 · p<sup>0</sup> · (1 − p)<sup>n</sup> = (1 − p)<sup>n</sup>。

<a id="b68"></a>

<strong>b)</strong> 至少成功一次的对立事件就是一次也不成功。因此用 1 减去 (a) 小题中的概率，就得到答案 1 − (1 − p)<sup>n</sup>。

<a id="b69"></a>

<strong>c)</strong> 至多成功一次有两种情形，即一次也不成功或成功一次。我们已经算出一次也不成功的概率为 (1−p)<sup>n</sup>。代入 k = 1，算得恰好成功一次的概率为 b(1; n, p) = n · p<sup>1</sup> · (1 − p)<sup>n−1</sup>。因此答案为 (1 − p)<sup>n</sup> + np(1 − p)<sup>n−1</sup>。当然，这个公式只有当 n &gt; 0 时才有意义。若 n = 0，则答案显然为 1。

<a id="b70"></a>

<strong>d)</strong> 由于这个事件恰好是 (c) 小题中事件的对立事件，答案为 1−\[(1−p)<sup>n</sup> + np(1−p)<sup>n−1</sup>\]。同样，这里假定 n &gt; 0。若 n = 0，概率显然为 0。

<a id="b71"></a>

<strong>36.</strong> 这里可取 n = 2 为基础情形，此时要证明 p(E<sub>1</sub> ∪ E<sub>2</sub>) = p(E<sub>1</sub>) + p(E<sub>2</sub>)。左边是对所有 x ∈ E<sub>1</sub> ∪ E<sub>2</sub> 的 p(x) 求和。由于 E<sub>1</sub> 和 E<sub>2</sub> 不相交，这个和等于对所有 x ∈ E<sub>1</sub> 的 p(x) 求和，再加上对所有 x ∈ E<sub>2</sub> 的 p(x) 求和，即等于右边。作强归纳假设，设命题对 n ≤ k 成立，再考虑 n = k + 1 时的命题，即 $p\bigl(\bigcup _{i=1}^{k+1}E_i\bigr)=\sum _{i=1}^{k+1}p(E_i)$。令 $F=\Bigl(\bigcup _{i=1}^k E_i\Bigr)$。于是左边可以改写为 p(F ∪E<sub>k+1</sub>)。根据 n = 2 时的归纳假设（因为 F ∩ E<sub>k+1</sub> = ∅)，这等于 p(F) + p(E<sub>k+1</sub>)。再根据 n = k 时的归纳假设（因为各 E<sub>i</sub> 两两不相交），这等于 $\sum _{i=1}^k p(E_i)+p(E_{k+1})=\sum _{i=1}^{k+1}p(E_i)$，符合要求。

[原题](dm-7-2.md#b277)

<a id="b72"></a>

<strong>38. a)</strong> 假定观察者事先接到指示，只告诉我们是否至少有一枚骰子掷出 6 点，除此之外不提供任何信息。若不作此假设，下面的分析就不成立。用记号 (i, j) 表示第一枚骰子掷出 i 点、第二枚骰子掷出 j 点。注意，共有 36 种等可能的结果。

[原题](dm-7-2.md#b279)

<a id="b73"></a>

令 S 为至少有一枚骰子掷出 6 的事件，T 为骰子点数之和为 7 的事件。要求的是 p(T | S)。由定义 3 可知，它等于 p(S ∩ T)/p(S)。S ∩ T 中的结果为 (1, 6) 和 (6, 1)，所以 p(S ∩ T) = 2/36。S̅ 中有 5<sup>2</sup> = 25 种结果（每枚骰子都有五种可能的点数），所以 p(S) = (36 − 25)/36 = 11/36。因此答案为 (2/36)/(11/36) = 2/11。

<a id="b74"></a>

<strong>b)</strong> 分析与 (a) 小题完全相同，所以答案仍为 2/11。

<a id="b75"></a>

<strong>40.</strong> 假设 n 远大于 k，否则只要将列表中每个元素与它的后继比较，就可以确切知道列表是否已排好序。从 1 到 n 中随机选取两个不同的整数 i 和 j，比较给定列表中的第 i 个和第 j 个元素。若二者的相对顺序正确，则这一步回答“未知”，然后继续。否则，回答“真”（即列表未排好序）并停机。将这一过程重复 k 步（或直至找到次序不对的元素），每次都重新随机选取下标。若经过 k 步仍未找到次序不对的元素，就停机并回答“假”（即原列表很可能已排好序）。由于在随机列表中，随机选出的两个元素的相对顺序正确的概率为 1/2，所以若列表是一个随机排列，错误地回答“假”的概率约为 1/2<sup>k</sup>。当 k 很大时，这个概率非常小。例如，若 k = 100，概率就会小于 10<sup>30</sup> 分之一。

[原题](dm-7-2.md#b288)
