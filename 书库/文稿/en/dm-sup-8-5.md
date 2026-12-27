# 8.5 Inclusion–Exclusion

原版第 29–30 页 · [中文](../zh/dm-sup-8-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> |C ∪ D| = |C| + |D| − |C ∩ D| = 345 + 212 − 188 = 369

[原题](dm-8-5.md#b68)

<a id="b1"></a>

<strong>4.</strong> |P ∩ S| = |P| + |S| − |P ∪ S| = 650,000 + 1,250,000 − 1,450,000 = 450,000

[原题](dm-8-5.md#b70)

<a id="b2"></a>

<strong>6. a)</strong> In this case the union is just A<sub>3</sub>, so the answer is |A<sub>3</sub>| = 10,000.

[原题](dm-8-5.md#b76)

<a id="b3"></a>

<strong>b)</strong> The cardinality of the union is the sum of the cardinalities in this case, so the answer is 100+ 1000 + 10000 = 11,100.

<a id="b4"></a>

<strong>c)</strong> |A<sub>1</sub> ∪ A<sub>2</sub> ∪ A<sub>3</sub>| = |A<sub>1</sub>| + |A<sub>2</sub>| + |A<sub>3</sub>| − |A<sub>1</sub> ∩ A<sub>2</sub>| − |A<sub>1</sub> ∩ A<sub>3</sub>| − |A<sub>2</sub> ∩ A<sub>3</sub>| + |A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>| = 100 + 1000 + 10000 − 2 − 2 − 2 + 1 = 11,095

<a id="b5"></a>

<strong>8.</strong> 270 − 64 − 94 − 58 + 26 + 28 + 22 − 14 = 116

[原题](dm-8-5.md#b81)

<a id="b6"></a>

<strong>10.</strong> 100 − ⌊100/5⌋ − ⌊100/7⌋ + ⌊100/(5 · 7)⌋ = 100 − 20 − 14 + 2 = 68

[原题](dm-8-5.md#b83)

<a id="b7"></a>

<strong>12.</strong> This can be computed as follows:

[原题](dm-8-5.md#b85)

<a id="b8"></a>

$$
\begin{aligned}&10{,}000-\Biggl(\left\lfloor\frac{10{,}000}3\right\rfloor+\left\lfloor\frac{10{,}000}4\right\rfloor+\left\lfloor\frac{10{,}000}7\right\rfloor+\left\lfloor\frac{10{,}000}{11}\right\rfloor-\left\lfloor\frac{10{,}000}{3\cdot4}\right\rfloor-\left\lfloor\frac{10{,}000}{3\cdot7}\right\rfloor-\left\lfloor\frac{10{,}000}{3\cdot11}\right\rfloor-\left\lfloor\frac{10{,}000}{4\cdot7}\right\rfloor\\&\quad{}-\left\lfloor\frac{10{,}000}{4\cdot11}\right\rfloor-\left\lfloor\frac{10{,}000}{7\cdot11}\right\rfloor+\left\lfloor\frac{10{,}000}{3\cdot4\cdot7}\right\rfloor+\left\lfloor\frac{10{,}000}{3\cdot4\cdot11}\right\rfloor+\left\lfloor\frac{10{,}000}{3\cdot7\cdot11}\right\rfloor+\left\lfloor\frac{10{,}000}{4\cdot7\cdot11}\right\rfloor-\left\lfloor\frac{10{,}000}{3\cdot4\cdot7\cdot11}\right\rfloor\Biggr)=3896\end{aligned}
$$

<a id="b9"></a>

<strong>14.</strong> There are $\lfloor \sqrt {1000}\rfloor =31$ squares and $\lfloor \sqrt [3]{1000}\rfloor =10$ cubes. Furthermore there are $\lfloor \sqrt [6]{1000}\rfloor =3$ numbers that are both squares and cubes, i.e., sixth powers. Therefore the answer is 31 + 10 − 3 = 38.

[原题](dm-8-5.md#b87)

<a id="b10"></a>

<strong>16.</strong> There are 26! strings in all. To count the strings that contain <em>fish</em>, we glue these four letters together as one and permute it and the 22 other letters, so there are 23! such strings. Similarly there are 24! strings that contain <em>rat</em> and 23! strings that contain <em>bird</em>. Furthermore, there are 21! strings that contain both <em>fish</em> and <em>rat</em> (glue each of these sets of letters together), but there are no strings that contain both <em>bird</em> and another of these strings. Therefore the answer is 26! − 23! − 24! − 23! + 21! ≈ 4.0 × 10<sup>26</sup>.

[原题](dm-8-5.md#b89)

<a id="b11"></a>

<strong>18.</strong> 4 · 100 − 6 · 50 + 4 · 25 − 5 = 195

[原题](dm-8-5.md#b91)

<a id="b12"></a>

<strong>20.</strong> There are C(10, 1) + C(10, 2) + · · · + C(10, 10) = 2<sup>10</sup> − C(10, 0) = 1023 terms on the right-hand side of the equation.

[原题](dm-8-5.md#b93)

<a id="b13"></a>

<strong>22.</strong> 5 · 10,000 − 10 · 1000 + 10 · 100 − 5 · 10 + 1 = 40,951

[原题](dm-8-5.md#b95)

<a id="b14"></a>

<strong>24.</strong> The base case is n = 2, for which we already know the formula to be valid. Assume that the formula is true for n sets. Look at a situation with n + 1 sets, and temporarily consider A<sub>n</sub> ∪ A<sub>n+1</sub> as one set. Then by the inductive hypothesis we have

[原题](dm-8-5.md#b97)

<a id="b15"></a>

$$
\begin{aligned}|A_1\cup\cdots\cup A_{n+1}|&=\sum_{i<n}|A_i|+|A_n\cup A_{n+1}|-\sum_{i<j<n}|A_i\cap A_j|\\&\quad{}-\sum_{i<n}|A_i\cap(A_n\cup A_{n+1})|+\cdots+(-1)^n|A_1\cap\cdots\cap A_{n-1}\cap(A_n\cup A_{n+1})|.\end{aligned}
$$

> 校注　第 24 题把最后两个集合的并看作一个集合，此时共有 n 个集合。依照容斥原理，末项系数应为 (−1)ⁿ⁺¹，原式指数少了 1。

<a id="b16"></a>

Next we apply the distributive law to each term on the right involving A<sub>n</sub> ∪ A<sub>n+1</sub>, giving us

<a id="b17"></a>

<math><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><mo stretchy="false">(</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><mo stretchy="false">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">∪</mo><msub><mi>A</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">|</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><mo stretchy="false">(</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">∪</mo><mo stretchy="false">(</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">|</mo><mo>.</mo></math>

<a id="b18"></a>

Now we apply the basis step to rewrite each of these terms as

<a id="b19"></a>

<math><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">|</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">|</mo></math> <math><mo lspace=".1em" rspace=".1em">−</mo><mo>∑</mo><mo lspace=".1em" rspace=".1em">|</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mn>1</mn></msub></mrow></msub><mo lspace=".1em" rspace=".1em">∩</mo><mo>⋯</mo><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><msub><mi>i</mi><mi>m</mi></msub></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">∩</mo><msub><mi>A</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">|</mo><mo>,</mo></math>

<a id="b20"></a>

which gives us precisely the summation we want.

<a id="b21"></a>

<strong>26.</strong> Let E<sub>1</sub>, E<sub>2</sub>, and E<sub>3</sub> be these three events, in the order given. Then p(E<sub>1</sub>) = C(5, 3)/2<sup>5</sup> = 10/32; p(E<sub>2</sub>) = 2<sup>3</sup>/2<sup>5</sup> = 8/32; and p(E<sub>3</sub>) = 2<sup>3</sup>/2<sup>5</sup> = 8/32. Furthermore p(E<sub>1</sub> ∩ E<sub>2</sub>) = C(3, 1)/2<sup>5</sup> = 3/32; p(E<sub>1</sub> ∩ E<sub>3</sub>) = 1/32; and p(E<sub>2</sub> ∩ E<sub>3</sub>) = 2/32. Finally p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ E<sub>3</sub>) = 1/32. Therefore the probability that at least one of these events occurs is (10 + 8 + 8 − 3 − 1 − 2 + 1)/32 = 21/32.

[原题](dm-8-5.md#b99)

<a id="b22"></a>

<strong>28.</strong> We only need to list the terms that have one or two events in them. Thus we have

[原题](dm-8-5.md#b101)

<a id="b23"></a>

$$
p(E_1\cup E_2\cup E_3\cup E_4)=\sum_{1\le i\le4}p(E_i)-\sum_{1\le i<j\le4}p(E_i\cap E_j),
$$

<a id="b24"></a>

or, explicitly, p(E<sub>1</sub> ∪E<sub>2</sub> ∪E<sub>3</sub> ∪E<sub>4</sub>) = p(E<sub>1</sub>) + p(E<sub>2</sub>) + p(E<sub>3</sub>) + p(E<sub>4</sub>)−p(E<sub>1</sub> ∩E<sub>2</sub>)−p(E<sub>1</sub> ∩E<sub>3</sub>)−p(E<sub>1</sub> ∩E<sub>4</sub>)− p(E<sub>2</sub> ∩ E<sub>3</sub>) − p(E<sub>2</sub> ∩ E<sub>4</sub>) − p(E<sub>3</sub> ∩ E<sub>4</sub>).

<a id="b25"></a>

<strong>30.</strong> The probability of the union, in this case, is the sum of the probabilities of the events:

[原题](dm-8-5.md#b103)

<a id="b26"></a>

$$
p(E_1\cup E_2\cup\cdots\cup E_n)=\sum_{i=1}^n p(E_i)=p(E_1)+p(E_2)+\cdots+p(E_n)
$$
