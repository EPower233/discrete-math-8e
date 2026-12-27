# 2.4 序列与求和

原版第 18–23 页 · [English](../en/dm-sup-2-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 各小题都只需把 n = 8 代入公式即可。

[原题](dm-2-4.md#b190)

<a id="b1"></a>

<strong>a)</strong> 2<sup>8−1</sup> = 128 <strong>b)</strong> 7 <strong>c)</strong> 1 + (−1)<sup>8</sup> = 2 <strong>d)</strong> −(−2)<sup>8</sup> = −256

<a id="b2"></a>

<strong>4. a)</strong> a<sub>0</sub> = (−2)<sup>0</sup> = 1, a<sub>1</sub> = (−2)<sup>1</sup> = −2, a<sub>2</sub> = (−2)<sup>2</sup> = 4, a<sub>3</sub> = (−2)<sup>3</sup> = −8

[原题](dm-2-4.md#b200)

<a id="b3"></a>

<strong>b)</strong> a<sub>0</sub> = a<sub>1</sub> = a<sub>2</sub> = a<sub>3</sub> = 3

<a id="b4"></a>

<strong>c)</strong> a<sub>0</sub> = 7 + 4<sup>0</sup> = 8, a<sub>1</sub> = 7 + 4<sup>1</sup> = 11, a<sub>2</sub> = 7 + 4<sup>2</sup> = 23, a<sub>3</sub> = 7 + 4<sup>3</sup> = 71

<a id="b5"></a>

<strong>d)</strong> a<sub>0</sub> = 2<sup>0</sup> + (−2)<sup>0</sup> = 2, a<sub>1</sub> = 2<sup>1</sup> + (−2)<sup>1</sup> = 0, a<sub>2</sub> = 2<sup>2</sup> + (−2)<sup>2</sup> = 8, a<sub>3</sub> = 2<sup>3</sup> + (−2)<sup>3</sup> = 0

<a id="b6"></a>

<strong>6.</strong> 这些都很容易算出，可以手算，也可以用计算器或计算机计算。

[原题](dm-2-4.md#b214)

<a id="b7"></a>

<strong>a)</strong> 10, 7, 4, 1, −2, −5, −8, −11, −14, −17

<a id="b8"></a>

<strong>b)</strong> 可以使用表 2 中的公式，也可以不断在前一项的基础上做加法 (1 + 2 = 3, 3 + 3 = 6，6 + 4 = 10，依此类推），得到 1，3，6，10，15，21，28，36，45，55。这些数称为三角数。

<a id="b9"></a>

<strong>c)</strong> 1, 5, 19, 65, 211, 665, 2059, 6305, 19171, 58025

<a id="b10"></a>

<strong>d)</strong> 1，1，1，2，2，2，2，2，3，3（共有 2k + 1 个 k) e) 1，5，6，11，17，28，45，73，118，191

<a id="b11"></a>

<strong>f)</strong> 二进制展开式有 n 位的最大数是 (11 . . . 1)<sub>2</sub>，即 2<sup>n</sup> − 1。所以序列为 1，3，7，15，31，63，127，255，511，1023。

<a id="b12"></a>

<strong>g)</strong> 1, 2, 2, 4, 8, 11, 33, 37, 148, 153 <strong>h)</strong> 1, 2, 2, 2, 2, 3, 3, 3, 3, 3

<a id="b13"></a>

<strong>8.</strong> 一种规则可以是每一项都比前一项大 2，这样得到的序列为 3，5，7，9，11，13，…。另一种规则可以是第 n 项为第 n 个奇素数，这样得到的序列为 3，5，7，11，13，17，…。实际上，可以任意选一个数作为第四项（例如 12），再找一个三次多项式，使它在 n 处的值为序列的第 n 项。在这个例子中，需要将 (1, 3), (2, 5), (3, 7), (4, 12) 分别代入 x 和 y，由所得方程组 y = Ax<sup>3</sup> + Bx<sup>2</sup> + Cx + D 求出 A, B, C 和 D。解得 (x<sup>3</sup> − 6x<sup>2</sup> + 15x − 4)/2。按此公式得到的序列是 3，5，7，12，23，43，75，122，187，273。显然还有许多其他可能的答案。

[原题](dm-2-4.md#b224)

<a id="b14"></a>

<strong>10.</strong> 各小题只需依次代入 n = 0, 1, 2, 3, 4, 5，前几项由初始条件给出，随后使用递推关系。

[原题](dm-2-4.md#b231)

<a id="b15"></a>

<strong>a)</strong> a<sub>0</sub> = −1, a<sub>1</sub> = −2a<sub>0</sub> = 2, a<sub>2</sub> = −2a<sub>1</sub> = −4, a<sub>3</sub> = −2a<sub>2</sub> = 8, a<sub>4</sub> = −2a<sub>3</sub> = −16, a<sub>5</sub> = −2a<sub>4</sub> = 32

<a id="b16"></a>

<strong>b)</strong> a<sub>0</sub> = 2, a<sub>1</sub> = −1, a<sub>2</sub> = a<sub>1</sub> − a<sub>0</sub> = −3, a<sub>3</sub> = a<sub>2</sub> − a<sub>1</sub> = −2, a<sub>4</sub> = a<sub>3</sub> − a<sub>2</sub> = 1, a<sub>5</sub> = a<sub>4</sub> − a<sub>3</sub> = 3

<a id="b17"></a>

<strong>c)</strong> <math><msub><mi>a</mi><mn>0</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>1</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><msubsup><mi>a</mi><mn>0</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><msubsup><mi>a</mi><mn>1</mn><mn>2</mn></msubsup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mn>27</mn><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>3</mn><mn>3</mn></msup><mo>,</mo></math> <math><msub><mi>a</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><msubsup><mi>a</mi><mn>2</mn><mn>2</mn></msubsup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mn>2187</mn><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>3</mn><mn>7</mn></msup><mo>,</mo></math> <math><msub><mi>a</mi><mn>4</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><msubsup><mi>a</mi><mn>3</mn><mn>2</mn></msubsup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mn>14348907</mn><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>3</mn><mrow><mn>15</mn></mrow></msup></math>, <math><msub><mi>a</mi><mn>5</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><msubsup><mi>a</mi><mn>4</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">=</mo></math> <math><mn>617673396283947</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>3</mn><mrow><mn>31</mn></mrow></msup></math>

<a id="b18"></a>

<strong>d)</strong> <math><msub><mi>a</mi><mn>0</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>2</mn><msub><mi>a</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><msubsup><mi>a</mi><mn>0</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">=</mo><mn>1</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><msub><mi>a</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><msubsup><mi>a</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>4</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>4</mn><msub><mi>a</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><msubsup><mi>a</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">=</mo><mn>13</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>5</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>5</mn><msub><mi>a</mi><mn>4</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><msubsup><mi>a</mi><mn>3</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">=</mo><mn>74</mn></math>

<a id="b19"></a>

<strong>e)</strong> a<sub>0</sub> = 1, a<sub>1</sub> = 1, a<sub>2</sub> = 2, a<sub>3</sub> = a<sub>2</sub> − a<sub>1</sub> + a<sub>0</sub> = 2 , a<sub>4</sub> = a<sub>3</sub> − a<sub>2</sub> + a<sub>1</sub> = 1 , a<sub>5</sub> = a<sub>4</sub> − a<sub>3</sub> + a<sub>2</sub> = 1

<a id="b20"></a>

<strong>12. a)</strong> −3a<sub>n−1</sub> + 4a<sub>n−2</sub> = −3 · 0 + 4 · 0 = 0 = a<sub>n</sub> <strong>b)</strong> −3a<sub>n−1</sub> + 4a<sub>n−2</sub> = −3 · 1 + 4 · 1 = 1 = a<sub>n</sub>

[原题](dm-2-4.md#b241)

<a id="b21"></a>

<strong>c)</strong> <math><mo lspace=".1em" rspace=".1em">−</mo><mn>3</mn><msub><mi>a</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>4</mn><msub><mi>a</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>2</mn></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>3</mn><mo lspace=".1em" rspace=".1em">·</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><msup><mo stretchy="false">)</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mn>4</mn><mo lspace=".1em" rspace=".1em">·</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><msup><mo stretchy="false">)</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>2</mn></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><msup><mo stretchy="false">)</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>2</mn></mrow></msup></math> <math><mo stretchy="false">(</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>3</mn><mo stretchy="false">)</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mn>4</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><msup><mo stretchy="false">)</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>2</mn></mrow></msup><mo lspace=".1em" rspace=".1em">·</mo><mn>16</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><msup><mo stretchy="false">)</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>2</mn></mrow></msup></math> <math><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><msup><mo stretchy="false">)</mo><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">=</mo></math> (−4)<sup>n</sup> = a<sub>n</sub>

<a id="b22"></a>

<strong>d)</strong> <math><mo lspace=".1em" rspace=".1em">−</mo><mn>3</mn><msub><mi>a</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>4</mn><msub><mi>a</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>2</mn></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>3</mn><mo lspace=".1em" rspace=".1em">·</mo><mo stretchy="false">(</mo><mn>2</mn><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><msup><mo stretchy="false">)</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mn>3</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mn>4</mn><mo lspace=".1em" rspace=".1em">·</mo><mo stretchy="false">(</mo><mn>2</mn><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><msup><mo stretchy="false">)</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>2</mn></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mn>3</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><msup><mo stretchy="false">)</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>2</mn></mrow></msup></math> <math><mo stretchy="false">(</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>6</mn><mo stretchy="false">)</mo><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>4</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mn>4</mn><mo lspace=".1em" rspace=".1em">·</mo><mn>2</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">−</mo><mn>9</mn><mo lspace=".1em" rspace=".1em">+</mo><mn>12</mn><mo lspace=".1em" rspace=".1em">=</mo></math> (−4)<sup>n−2</sup> · 32 + 3 = (−4)<sup>n−2</sup>(−4)<sup>2</sup> · 2 + 3 = 2 · (−4)<sup>n</sup> + 3 = a<sub>n</sub>

<a id="b23"></a>

<strong>14.</strong> 各小题中，直接写出题给等式就是一种可行的答案（它是 0 阶递推关系）。下面给出另一种答案。

[原题](dm-2-4.md#b255)

<a id="b24"></a>

<strong>a)</strong> 一种可能的答案是 a<sub>n</sub> = a<sub>n−1</sub>。

<a id="b25"></a>

<strong>b)</strong> 注意 a<sub>n</sub> − a<sub>n−1</sub> = 2n − (2n − 2) = 2。因此一种可能的答案是 a<sub>n</sub> = a<sub>n−1</sub> + 2。

<a id="b26"></a>

<strong>c)</strong> 与 (b) 小题一样，有 a<sub>n</sub> = a<sub>n−1</sub> + 2。

<a id="b27"></a>

<strong>d)</strong> 最简单的答案大概是 a<sub>n</sub> = 5a<sub>n−1</sub>。

<a id="b28"></a>

<strong>e)</strong> 由于 a<sub>n</sub> − a<sub>n−1</sub> = n<sup>2</sup> − (n − 1)<sup>2</sup> = 2n − 1，有 a<sub>n</sub> = a<sub>n−1</sub> + 2n − 1。

<a id="b29"></a>

<strong>f)</strong> 本题与 (e) 小题类似。一种答案是 a<sub>n</sub> = a<sub>n−1</sub> + 2n。

<a id="b30"></a>

<strong>g)</strong> 注意 a<sub>n</sub>−a<sub>n−1</sub> = n + (−1)<sup>n</sup>−(n−1)−(−1)<sup>n−1</sup> = 1 + 2(−1)<sup>n</sup>。因此有 a<sub>n</sub> = a<sub>n−1</sub> + 1 + 2(−1)<sup>n</sup>。

<a id="b31"></a>

<strong>h)</strong> a<sub>n</sub> = na<sub>n−1</sub>

<a id="b32"></a>

<strong>16.</strong> 采用迭代法时，先用 a<sub>n−1</sub> 表示 a<sub>n</sub>，再用 a<sub>n−2</sub> 表示 a<sub>n−1</sub>（在递推关系中用 n − 1 代替 n)，依此类推。进行到最后一步时，使用给定的初值 a<sub>0</sub>。这样就能直接得到答案的显式公式，或得到一个有限级数，再对它求和就可得到答案的显式公式。

[原题](dm-2-4.md#b269)

<a id="b33"></a>

<strong>a)</strong> a<sub>n</sub> = −a<sub>n−1</sub> = (−1)<sup>2</sup>a<sub>n−2</sub> = · · · = (−1)<sup>n</sup>a<sub>n−n</sub> = (−1)<sup>n</sup>a<sub>0</sub> = 5 · (−1)<sup>n</sup>

<a id="b34"></a>

<strong>b)</strong> a<sub>n</sub> = 3 + a<sub>n−1</sub> = 3 + 3 + a<sub>n−2</sub> = 2 · 3 + a<sub>n−2</sub> = 3 · 3 + a<sub>n−3</sub> = · · · = n · 3 + a<sub>n−n</sub> = n · 3 + a<sub>0</sub> = 3n + 1

<a id="b35"></a>

<strong>c)</strong> a<sub>n</sub> = −n + a<sub>n−1</sub>

<a id="b36"></a>

$$
\begin{aligned}&=-n+\bigl(-(n-1)+a_{n-2}\bigr)=-\bigl(n+(n-1)\bigr)+a_{n-2}\\&=-\bigl(n+(n-1)\bigr)+\bigl(-(n-2)+a_{n-3}\bigr)=-\bigl(n+(n-1)+(n-2)\bigr)+a_{n-3}\\&\qquad\vdots\\&=-\bigl(n+(n-1)+(n-2)+\cdots+(n-(n-1))\bigr)+a_{n-n}\\&=-\bigl(n+(n-1)+(n-2)+\cdots+1\bigr)+a_0\\&=-\frac{n(n+1)}{2}+4=\frac{-n^2-n+8}{2}\end{aligned}
$$

<a id="b37"></a>

<strong>d)</strong> a<sub>n</sub> = −3 + 2a<sub>n−1</sub>

<a id="b38"></a>

= −3 + 2(−3 + 2a<sub>n−2</sub>) = −3 + 2(−3) + 4a<sub>n−2</sub><br>= −3 + 2(−3) + 4(−3 + 2a<sub>n−3</sub>) = −3 + 2(−3) + 4(−3) + 8a<sub>n−3</sub><br>= −3 + 2(−3) + 4(−3) + 8(−3 + 2a<sub>n−4</sub>) = −3 + 2(−3) + 4(−3) + 8(−3) + 16a<sub>n−4</sub><br>⋮<br>= −3(1 + 2 + 4 + · · · + 2<sup>n−1</sup>) + 2<sup>n</sup>a<sub>n−n</sub> = −3(2<sup>n</sup> − 1) + 2<sup>n</sup>(−1) = −2<sup>n+2</sup> + 3

<a id="b39"></a>

<strong>e)</strong> a<sub>n</sub> = (n + 1)a<sub>n−1</sub> = (n + 1)na<sub>n−2</sub>

<a id="b40"></a>

= (n + 1)n(n − 1)a<sub>n−3</sub> = (n + 1)n(n − 1)(n − 2)a<sub>n−4</sub><br>⋮<br>= (n + 1)n(n − 1)(n − 2)(n − 3) · · · (n − (n − 2)) a<sub>n−n</sub><br>= (n + 1)n(n − 1)(n − 2)(n − 3) · · · 2 · a<sub>0</sub><br>= (n + 1)! · 2 = 2(n + 1)!

<a id="b41"></a>

<strong>f)</strong> a<sub>n</sub> = 2na<sub>n−1</sub>

<a id="b42"></a>

$$
\begin{aligned}&=2n\bigl(2(n-1)a_{n-2}\bigr)=2^2\bigl(n(n-1)\bigr)a_{n-2}\\&=2^2\bigl(n(n-1)\bigr)\bigl(2(n-2)a_{n-3}\bigr)=2^3\bigl(n(n-1)(n-2)\bigr)a_{n-3}\\&\qquad\vdots\\&=2^n n(n-1)(n-2)(n-3)\cdots\bigl(n-(n-1)\bigr)a_{n-n}\\&=2^n n(n-1)(n-2)(n-3)\cdots1\cdot a_0\\&=3\cdot2^n n!\end{aligned}
$$

<a id="b43"></a>

<strong>g)</strong> a<sub>n</sub> = n − 1 − a<sub>n−1</sub>

<a id="b44"></a>

$$
\begin{aligned}&=n-1-\bigl((n-1-1)-a_{n-2}\bigr)=(n-1)-(n-2)+a_{n-2}\\&=(n-1)-(n-2)+\bigl((n-2-1)-a_{n-3}\bigr)=(n-1)-(n-2)+(n-3)-a_{n-3}\\&\qquad\vdots\\&=(n-1)-(n-2)+\cdots+(-1)^{n-1}(n-n)+(-1)^n a_{n-n}\\&=\frac{2n-1+(-1)^n}{4}+(-1)^n\cdot7\end{aligned}
$$

<a id="b45"></a>

<strong>18. a)</strong> 用 n−1 年后的金额乘以 1.09，即得 n 年后的金额，因为要加上相当于原金额 9% 的利息。于是有 a<sub>n</sub> = 1.09a<sub>n−1</sub>。初始条件为 a<sub>0</sub> = 1000。

[原题](dm-2-4.md#b286)

<a id="b46"></a>

<strong>b)</strong> 由于每年都乘以 1.09，所以解为 a<sub>n</sub> = 1000(1.09)<sup>n</sup>。

<a id="b47"></a>

<strong>c)</strong> a<sub>100</sub> = 1000(1.09)<sup>100</sup> ≈ $5,529,041

<a id="b48"></a>

<strong>20.</strong> 本题与练习 18 相同。设 a<sub>n</sub> 为从 2017 年算起 n 年后的人口数，以十亿人为单位。

[原题](dm-2-4.md#b293)

<a id="b49"></a>

<strong>a)</strong> a<sub>n</sub> = 1.0112a<sub>n−1</sub>，初始条件为 a<sub>0</sub> = 7.6。b) a<sub>n</sub> = 7.6 · (1.0112)<sup>n</sup>

<a id="b50"></a>

<strong>c)</strong> a<sub>33</sub> = 7.6 · (1.0112)<sup>33</sup> ≈ 10.98（十亿人）

<a id="b51"></a>

<strong>22.</strong> 设 a<sub>n</sub> 为该员工入职公司 n 年后的薪水，以千美元为单位。

[原题](dm-2-4.md#b301)

<a id="b52"></a>

<strong>a)</strong> a<sub>n</sub> = 1 + 1.05a<sub>n−1</sub>，初始条件为 a<sub>0</sub> = 50。

<a id="b53"></a>

<strong>b)</strong> 这里 n = 8。可以将递推关系迭代 8 次，也可以使用 (c) 小题的结果。算得近似值 a<sub>8</sub> = 83.4，即薪水约为 83,400 美元。

<a id="b54"></a>

<strong>c)</strong> 我们采用迭代法。

<a id="b55"></a>

$$
\begin{aligned}a_n&=1+1.05a_{n-1}\\&=1+1.05(1+1.05a_{n-2})\\&=1+1.05+(1.05)^2 a_{n-2}\\&\quad\vdots\\&=1+1.05+(1.05)^2+\cdots+(1.05)^{n-1}+(1.05)^n a_0\\&=\frac{(1.05)^n-1}{1.05-1}+50\cdot(1.05)^n\\&=70\cdot(1.05)^n-20\end{aligned}
$$

<a id="b56"></a>

<strong>24. a)</strong> 每个月，账户都会产生需要支付的利息。由于上个月的贷款余额为 B(k − 1)，应付利息就是 (r/12)B(k − 1)。每月还款 P 美元，扣除利息后，剩下的用于偿还本金。因此有 B(k) = B(k − 1) − (P − (r/12)B(k − 1))。化简得 B(k) = (1 + (r/12))B(k − 1) − P。初始条件为 B(0) = 借款金额。

[原题](dm-2-4.md#b306)

<a id="b57"></a>

<strong>b)</strong> 用迭代法求解，得到

<a id="b58"></a>

B(k) = (1 + (r/12))<sup>k</sup>(B(0) − 12P/r) + 12P/r .

<a id="b59"></a>

令 B(k) = 0，解出 k，经过一番较繁琐的代数运算，就得到所求的 T 值，即

<a id="b60"></a>

$$
T=\frac{\log(-12P/(B(0)r-12P))}{\log(1+(r/12))}.
$$

<a id="b61"></a>

<strong>26. a)</strong> 首项为 3，第 n 项由前一项加上 2n − 1 得到。也就是说，依次加上 3、5、7，等等。也可以直接看出第 n 项为 n<sup>2</sup> + 2。只要注意到每一项都很接近一个完全平方数，就能发现这个规律，也可以用二次多项式拟合这些数据。接下来三项是 123、146、171。

[原题](dm-2-4.md#b317)

<a id="b62"></a>

<strong>b)</strong> 这是首项为 7、公差为 4 的等差数列，所以第 n 项为 7 + 4(n − 1) = 4n + 3。接下来三项是 47、51、55。

<a id="b63"></a>

<strong>c)</strong> 第 n 项显然是 n 的二进制展开式，所以接下来三项是 1100、1101、1110。

<a id="b64"></a>

<strong>d)</strong> 这个数列先有一个 1，接着是三个 2、五个 3、七个 5，依此类推。每换一个数值，重复次数就增加 2，而数值本身遵循如下规律：头两个数值是 1 和 2，随后每个数值都是前两个数值之和。显然，也可能有其他答案。按我们的规律，接下来三项是 8、8、8。

<a id="b65"></a>

<strong>e)</strong> 仔细观察这个数列并与表 1 对照，就会发现第 n 项为 3<sup>n</sup> − 1。因此，接下来三项是 59048、177146、531440。

<a id="b66"></a>

<strong>f)</strong> 可以看出，每一项都能整除下一项，乘数依次是 3、5、7、9、11，等等。这应当就是出题人设想的规律。可用 n!! 表示 n(n − 2)(n − 4) · · ·，因而第 n 项为 (2n − 1)!!。接下来三项是 654729075、13749310575、316234143225。

<a id="b67"></a>

<strong>g)</strong> 这个数列先有一个 1，接着是两个 0、三个 1、四个 0、五个 1，依此类推。各组交替取 0 和 1，每组比前一组多一项。因此，接下来会有六个 0，所以下三项是 0、0、0。

<a id="b68"></a>

<strong>h)</strong> 很容易看出，每一项都是前一项的平方。接下来三项很快就变得非常大，依次是 18446744073709551616、340282366920938463463374607431768211456，最后是

<a id="b69"></a>

115792089237316195423570985008687907853269984665640564039457584007913129639936 .

<a id="b70"></a>

（这些数是用 Maple 算出的。）

<a id="b71"></a>

<strong>28.</strong> 不妨先问，在这个数列中，值为 k 的最后一项是第几项？显然，其序号为 1 + 2 + 3 + · · · + k，等于 k(k + 1)/2。换言之，a<sub>n</sub> ≤ k 当且仅当 k(k + 1)/2 ≥ n。因此，要把 k 表示成 n 的函数，就必须求满足 k(k + 1)/2 ≥ n 的最小的 k。这一条件等价于 k<sup>2</sup> + k − 2n ≥ 0。由一元二次方程求根公式可知，k 至少为 $(-1+\sqrt {1+8n})/2$。因此有 $k=\lceil (-1+\sqrt {1+8n})/2\rceil =\left\lceil -\frac12+\sqrt {2n+\frac14}\right\rceil$。由[第 2.3 节](dm-2-3.md)[练习 49](dm-2-3.md#b343) 可知，这就是最接近 $\sqrt {2n+\frac14}$ 的整数，若 $\sqrt {2n+\frac14}$ 为半整数，则取与它最接近的两个整数中较小的一个。所求的答案是 $\lfloor \sqrt {2n}+\frac12\rfloor$，由[第 2.3 节](dm-2-3.md)[练习 48](dm-2-3.md#b342) 可知，这是最接近 $\sqrt {2n}$ 的整数（注意，$\sqrt {2n}$ 绝不可能是半整数）。要看出两者相同，只需注意，不可能存在正整数 m 使 $\sqrt {2n}\le m+\frac12$ 而同时有 $\sqrt {2n+\frac14}>m+\frac12$，因为这将推出 $2n\le m^2+m+\frac14$ 和 2n &gt; m<sup>2</sup> + m，这是不可能的。因此，最接近 $\sqrt {2n}$ 的整数与最接近 $\sqrt {2n+\frac14}$ 的整数（有两个时取较小者）相同。证毕。

[原题](dm-2-4.md#b327)

<a id="b72"></a>

<strong>30. a)</strong> 1 + 3 + 5 + 7 = 16 <strong>b)</strong> 1<sup>2</sup> + 3<sup>2</sup> + 5<sup>2</sup> + 7<sup>2</sup> = 84

[原题](dm-2-4.md#b334)

<a id="b73"></a>

<strong>c)</strong> (1/1) + (1/3) + (1/5) + (1/7) = 176/105 <strong>d)</strong> 1 + 1 + 1 + 1 = 4

<a id="b74"></a>

<strong>32. a)</strong> 这个数列的各项交替为 2（当 j 为偶数时）和 0（当 j 为奇数时）。因此和为 2 + 0 + 2 + 0 + 2 + 0 + 2 + 0 + 2 = 10。

[原题](dm-2-4.md#b344)

<a id="b75"></a>

<strong>b)</strong> 可以把它拆成两部分，计算 $\bigl(\sum _{j=0}^8 3^j\bigr)-\bigl(\sum _{j=0}^8 2^j\bigr)$。每个和都可以用等比数列求和公式算出。因此答案为

<a id="b76"></a>

$$
\frac{3^9-1}{3-1}-\frac{2^9-1}{2-1}=9841-511=9330.
$$

<a id="b77"></a>

<strong>c)</strong> 与 (b) 小题一样，可以把它拆成两部分，计算 $\bigl(\sum _{j=0}^8 2\cdot 3^j\bigr)+\bigl(\sum _{j=0}^8 3\cdot 2^j\bigr)$。每个和都可以用等比数列求和公式算出。因此答案为

<a id="b78"></a>

$$
\frac{2\cdot3^9-2}{3-1}+\frac{3\cdot2^9-3}{2-1}=19682+1533=21215.
$$

<a id="b79"></a>

<strong>d)</strong> 可以像 (b) 小题那样计算，不过注意到这个和的各项可以相消（见练习 35），计算就更简单了。除了 j = 0 时的 −2<sup>0</sup> 和 j = 8 时的 2<sup>9</sup>，其余 2 的幂都相互抵消。因此答案为 2<sup>9</sup> − 2<sup>0</sup> = 511.（另一种方法是注意到 2<sup>j+1</sup> − 2<sup>j</sup> = 2<sup>j</sup>。）

<a id="b80"></a>

<strong>34.</strong> 各小题都只需把求和式逐项写出。

[原题](dm-2-4.md#b354)

<a id="b81"></a>

<strong>a)</strong> (1 − 1) + (1 − 2) + (2 − 1) + (2 − 2) + (3 − 1) + (3 − 2) = 3

<a id="b82"></a>

<strong>b)</strong> (0 + 0) + (0 + 2) + (0 + 4) + (3 + 0) + (3 + 2) + (3 + 4) + (6 + 0) + (6 + 2) + (6 + 4) + (9 + 0) + (9 + 2) + (9 + 4) = 78

<a id="b83"></a>

<strong>c)</strong> (0 + 1 + 2) + (0 + 1 + 2) + (0 + 1 + 2) = 9

<a id="b84"></a>

<strong>d)</strong> (0 + 0 + 0 + 0) + (0 + 1 + 8 + 27) + (0 + 4 + 32 + 108) = 180

<a id="b85"></a>

<strong>36.</strong> 采用题中的提示（简单的代数运算即可验证这确实是恒等式），注意到求和式中除了 k = 1 时的 1/k 和 k = n 时的 1/(k + 1) 以外，所有项都相互抵消：

[原题](dm-2-4.md#b360)

<a id="b86"></a>

$$
\sum_{k=1}^n\frac{1}{k(k+1)}=\sum_{k=1}^n\left(\frac1k-\frac1{k+1}\right)=\frac11-\frac1{n+1}=\frac{n}{n+1}
$$

<a id="b87"></a>

<strong>38.</strong> 首先注意到 k<sup>3</sup> − (k − 1)<sup>3</sup> = 3k<sup>2</sup> − 3k + 1。然后令 k 从 1 取到 n，把所得等式相加。左边各项相消后只剩 n<sup>3</sup>，右边则得到

[原题](dm-2-4.md#b364)

<a id="b88"></a>

$$
3\sum_{k=1}^n k^2-3\sum_{k=1}^n k+\sum_{k=1}^n 1=3\sum_{k=1}^n k^2-\frac{3n(n+1)}{2}+n.
$$

<a id="b89"></a>

令两边相等，解出 $\sum _{k=1}^n k^2$，就得到所求的公式。

<a id="b90"></a>

$$
\begin{aligned}\sum_{k=1}^n k^2&=\frac13\left(n^3+\frac{3n(n+1)}2-n\right)\\&=\frac n3\left(\frac{2n^2+3n+3-2}{2}\right)\\&=\frac n3\left(\frac{2n^2+3n+1}{2}\right)=\frac{n(n+1)(2n+1)}6\end{aligned}
$$

<a id="b91"></a>

<strong>40.</strong> 本题与例 23 类似。由表 2 可知，$\sum _{k=1}^{200}k^3=200^2\cdot 201^2/4=404{,}010{,}000$，且 $\sum _{k=1}^{98}k^3=98^2\cdot 99^2/4=23{,}532{,}201$。因此所求的和为 404,010,000 − 23,532,201 = 380,477,799。

[原题](dm-2-4.md#b366)

<a id="b92"></a>

<strong>42.</strong> 为了应用表 2 中的公式，先将通项化简，再把原求和式改写成几个已有公式可用的求和式之和。

[原题](dm-2-4.md#b368)

<a id="b93"></a>

$$
\begin{aligned}\sum_{k=10}^{20}(k-1)(2k^2+1)&=\sum_{k=10}^{20}2k^3-2k^2+k-1\\&=2\left(\sum_{k=10}^{20}k^3\right)-2\left(\sum_{k=10}^{20}k^2\right)+\left(\sum_{k=10}^{20}k\right)-\left(\sum_{k=10}^{20}1\right)\end{aligned}
$$

<a id="b94"></a>

仿照例 23，依次计算各个和。

<a id="b95"></a>

$$
\begin{aligned}\sum_{k=10}^{20}k^3&=\sum_{k=1}^{20}k^3-\sum_{k=1}^{9}k^3=\frac{20^2(20+1)^2}{4}-\frac{9^2(9+1)^2}{4}=44100-2025=42075\\\sum_{k=10}^{20}k^2&=\sum_{k=1}^{20}k^2-\sum_{k=1}^{9}k^2=\frac{20(20+1)(2\cdot20+1)}{6}-\frac{9(9+1)(2\cdot9+1)}{6}=2870-285=2585\\\sum_{k=10}^{20}k&=\sum_{k=1}^{20}k-\sum_{k=1}^{9}k=\frac{20(20+1)}{2}-\frac{9(9+1)}{2}=210-45=165\\\sum_{k=10}^{20}1&=11\end{aligned}
$$

<a id="b96"></a>

合并各结果，得到 2 · 42075 − 2 · 2585 + 165 − 11 = 79134。

<a id="b97"></a>

<strong>44.</strong> 写出这个和的前几项，就会发现一个规律。开头是 (1 + 1 + 1 + 1 + 1 + 1 + 1) + (2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2) + (3 + 3 + 3 + 3 + · · · + 3) + · · ·。先有七个 1，接着有 19 个 2、37 个 3，依此类推。一般地，i 的个数为 (i + 1)<sup>3</sup> − i<sup>3</sup> = 3i<sup>2</sup> + 3i + 1。因此需要在适当的 i 取值范围内对 i(3i<sup>2</sup> + 3i + 1) 求和。我们必须确定这个范围。若由于 m 的取值，数列在最后一个值还没重复够次数时就结束了，那么末尾的处理就稍微有些麻烦。令 $n=\lfloor \sqrt [3]m\rfloor -1$。于是共有 n + 1 组，倒数第二组结束于 (n + 1)<sup>3</sup> − 1。这些完整组的和为 $\sum _{i=1}^n i(3i^2+3i+1)=\sum _{i=1}^n 3i^3+3i^2+i=n(3n+4)(n+1)^2/4$（利用表 2 并作代数运算可得）。求和式中其余各项的值均为 n + 1，共有 m − ((n + 1)<sup>3</sup> − 1) 项。因此最终答案为 n(3n + 4)(n + 1)<sup>2</sup>/4 + (n + 1)(m − (n + 1)<sup>3</sup> + 1)，其中仍有 $n=\lfloor \sqrt [3]m\rfloor -1$。

[原题](dm-2-4.md#b370)

<a id="b98"></a>

<strong>46.</strong> $n!=\displaystyle\prod _{i=1}^n i$

[原题](dm-2-4.md#b378)

<a id="b99"></a>

<strong>48.</strong> (0!)(1!)(2!)(3!)(4!) = 1 · 1 · 2 · 6 · 24 = 288

[原题](dm-2-4.md#b380)
