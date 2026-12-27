# 8.5 容斥原理

原版第 29–30 页 · [English](../en/dm-sup-8-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> |C ∪ D| = |C| + |D| − |C ∩ D| = 345 + 212 − 188 = 369

[原题](dm-8-5.md#b68)

<a id="b1"></a>

<strong>4.</strong> |P ∩ S| = |P| + |S| − |P ∪ S| = 650,000 + 1,250,000 − 1,450,000 = 450,000

[原题](dm-8-5.md#b70)

<a id="b2"></a>

<strong>6. a)</strong> 在这种情形下，并集就是 A<sub>3</sub>，所以答案为 |A<sub>3</sub>| = 10,000。

[原题](dm-8-5.md#b76)

<a id="b3"></a>

<strong>b)</strong> 在这种情形下，并集的基数等于各集合基数之和，所以答案为 100+ 1000 + 10000 = 11,100。

<a id="b4"></a>

<strong>c)</strong> |A<sub>1</sub> ∪ A<sub>2</sub> ∪ A<sub>3</sub>| = |A<sub>1</sub>| + |A<sub>2</sub>| + |A<sub>3</sub>| − |A<sub>1</sub> ∩ A<sub>2</sub>| − |A<sub>1</sub> ∩ A<sub>3</sub>| − |A<sub>2</sub> ∩ A<sub>3</sub>| + |A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>| = 100 + 1000 + 10000 − 2 − 2 − 2 + 1 = 11,095

<a id="b5"></a>

<strong>8.</strong> 270 − 64 − 94 − 58 + 26 + 28 + 22 − 14 = 116

[原题](dm-8-5.md#b81)

<a id="b6"></a>

<strong>10.</strong> 100 − ⌊100/5⌋ − ⌊100/7⌋ + ⌊100/(5 · 7)⌋ = 100 − 20 − 14 + 2 = 68

[原题](dm-8-5.md#b83)

<a id="b7"></a>

<strong>12.</strong> 可以按如下方式计算

[原题](dm-8-5.md#b85)

<a id="b8"></a>

$$
\begin{aligned}&10{,}000-\Biggl(\left\lfloor\frac{10{,}000}3\right\rfloor+\left\lfloor\frac{10{,}000}4\right\rfloor+\left\lfloor\frac{10{,}000}7\right\rfloor+\left\lfloor\frac{10{,}000}{11}\right\rfloor-\left\lfloor\frac{10{,}000}{3\cdot4}\right\rfloor-\left\lfloor\frac{10{,}000}{3\cdot7}\right\rfloor-\left\lfloor\frac{10{,}000}{3\cdot11}\right\rfloor-\left\lfloor\frac{10{,}000}{4\cdot7}\right\rfloor\\&\quad{}-\left\lfloor\frac{10{,}000}{4\cdot11}\right\rfloor-\left\lfloor\frac{10{,}000}{7\cdot11}\right\rfloor+\left\lfloor\frac{10{,}000}{3\cdot4\cdot7}\right\rfloor+\left\lfloor\frac{10{,}000}{3\cdot4\cdot11}\right\rfloor+\left\lfloor\frac{10{,}000}{3\cdot7\cdot11}\right\rfloor+\left\lfloor\frac{10{,}000}{4\cdot7\cdot11}\right\rfloor-\left\lfloor\frac{10{,}000}{3\cdot4\cdot7\cdot11}\right\rfloor\Biggr)=3896\end{aligned}
$$

<a id="b9"></a>

<strong>14.</strong> 平方数有 $\lfloor \sqrt {1000}\rfloor =31$ 个，立方数有 $\lfloor \sqrt [3]{1000}\rfloor =10$ 个。此外，有 $\lfloor \sqrt [6]{1000}\rfloor =3$ 个数既是平方数又是立方数，即六次幂。因此答案为 31 + 10 − 3 = 38。

[原题](dm-8-5.md#b87)

<a id="b10"></a>

<strong>16.</strong> 共有 26! 个串。为计算含有 fish 的串数，把这四个字母合成一个整体，再把这个整体和其他 22 个字母排列起来，所以这样的串共有 23! 个。同理，含有 rat 的串有 24! 个，含有 bird 的串有 23! 个。此外，同时含有 fish 和 rat 的串有 21! 个（将这两组字母分别合成整体），但没有串能同时含有 bird 和另外两个串中的任何一个。因此答案为 26! − 23! − 24! − 23! + 21! ≈ 4.0 × 10<sup>26</sup>。

[原题](dm-8-5.md#b89)

<a id="b11"></a>

<strong>18.</strong> 4 · 100 − 6 · 50 + 4 · 25 − 5 = 195

[原题](dm-8-5.md#b91)

<a id="b12"></a>

<strong>20.</strong> 等式右边有 C(10, 1) + C(10, 2) + · · · + C(10, 10) = 2<sup>10</sup> − C(10, 0) = 1023 项。

[原题](dm-8-5.md#b93)

<a id="b13"></a>

<strong>22.</strong> 5 · 10,000 − 10 · 1000 + 10 · 100 − 5 · 10 + 1 = 40,951

[原题](dm-8-5.md#b95)

<a id="b14"></a>

<strong>24.</strong> 基础情形为 n = 2，我们已经知道此时公式成立。假设公式对 n 个集合成立。现在考虑 n + 1 个集合的情形，暂时把 A<sub>n</sub> ∪ A<sub>n+1</sub> 看成一个集合。于是根据归纳假设，有

[原题](dm-8-5.md#b97)

<a id="b15"></a>

$$
\begin{aligned}|A_1\cup\cdots\cup A_{n+1}|&=\sum_{i<n}|A_i|+|A_n\cup A_{n+1}|-\sum_{i<j<n}|A_i\cap A_j|\\&\quad{}-\sum_{i<n}|A_i\cap(A_n\cup A_{n+1})|+\cdots+(-1)^n|A_1\cap\cdots\cap A_{n-1}\cap(A_n\cup A_{n+1})|.\end{aligned}
$$

> 校注　第 24 题把最后两个集合的并看作一个集合，此时共有 n 个集合。依照容斥原理，末项系数应为 (−1)ⁿ⁺¹，原式指数少了 1。

<a id="b16"></a>

接下来，对右边含有 A<sub>n</sub> ∪ A<sub>n+1</sub> 的每一项应用分配律，得到

<a id="b17"></a>

<math><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><mo stretchy="false">(</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><mo stretchy="false">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">∪</mo><msub><mi>A</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">|</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><mo stretchy="false">(</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">∪</mo><mo stretchy="false">(</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">|</mo><mo>.</mo></math>

<a id="b18"></a>

现在利用基础步骤，将这些项分别改写为

<a id="b19"></a>

<math><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">|</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">|</mo></math> <math><mo lspace=".1em" rspace=".1em">−</mo><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">|</mo><mo>,</mo></math>

<a id="b20"></a>

这样就恰好得到所需的和式。

<a id="b21"></a>

<strong>26.</strong> 按题目给出的顺序，用 E<sub>1</sub>, E<sub>2</sub> 和 E<sub>3</sub> 表示这三个事件。则 p(E<sub>1</sub>) = C(5, 3)/2<sup>5</sup> = 10/32，p(E<sub>2</sub>) = 2<sup>3</sup>/2<sup>5</sup> = 8/32，p(E<sub>3</sub>) = 2<sup>3</sup>/2<sup>5</sup> = 8/32。此外，p(E<sub>1</sub> ∩ E<sub>2</sub>) = C(3, 1)/2<sup>5</sup> = 3/32，p(E<sub>1</sub> ∩ E<sub>3</sub>) = 1/32，p(E<sub>2</sub> ∩ E<sub>3</sub>) = 2/32。最后，p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ E<sub>3</sub>) = 1/32。因此这三个事件中至少有一个发生的概率为 (10 + 8 + 8 − 3 − 1 − 2 + 1)/32 = 21/32。

[原题](dm-8-5.md#b99)

<a id="b22"></a>

<strong>28.</strong> 只需列出含一个或两个事件的项。因此有

[原题](dm-8-5.md#b101)

<a id="b23"></a>

$$
p(E_1\cup E_2\cup E_3\cup E_4)=\sum_{1\le i\le4}p(E_i)-\sum_{1\le i<j\le4}p(E_i\cap E_j),
$$

<a id="b24"></a>

或者，明确写出各项即为 p(E<sub>1</sub> ∪E<sub>2</sub> ∪E<sub>3</sub> ∪E<sub>4</sub>) = p(E<sub>1</sub>) + p(E<sub>2</sub>) + p(E<sub>3</sub>) + p(E<sub>4</sub>)−p(E<sub>1</sub> ∩E<sub>2</sub>)−p(E<sub>1</sub> ∩E<sub>3</sub>)−p(E<sub>1</sub> ∩E<sub>4</sub>)− p(E<sub>2</sub> ∩ E<sub>3</sub>) − p(E<sub>2</sub> ∩ E<sub>4</sub>) − p(E<sub>3</sub> ∩ E<sub>4</sub>)。

<a id="b25"></a>

<strong>30.</strong> 在这种情形下，并事件的概率是各事件的概率之和

[原题](dm-8-5.md#b103)

<a id="b26"></a>

$$
p(E_1\cup E_2\cup\cdots\cup E_n)=\sum_{i=1}^n p(E_i)=p(E_1)+p(E_2)+\cdots+p(E_n)
$$
