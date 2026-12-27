# 2.4 Sequences and Summations

原版第 18–23 页 · [中文](../zh/dm-sup-2-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> In each case we just plug n = 8 into the formula.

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

<strong>6.</strong> These are easy to compute by hand, calculator, or computer.

[原题](dm-2-4.md#b214)

<a id="b7"></a>

<strong>a)</strong> 10, 7, 4, 1, −2, −5, −8, −11, −14, −17

<a id="b8"></a>

<strong>b)</strong> We can use the formula in Table 2, or we can just keep adding to the previous term (1 + 2 = 3, 3 + 3 = 6, 6 + 4 = 10, and so on): 1, 3, 6, 10, 15, 21, 28, 36, 45, 55. These are called the triangular numbers.

<a id="b9"></a>

<strong>c)</strong> 1, 5, 19, 65, 211, 665, 2059, 6305, 19171, 58025

<a id="b10"></a>

<strong>d)</strong> 1, 1, 1, 2, 2, 2, 2, 2, 3, 3 (there will be 2k + 1 copies of k) <strong>e)</strong> 1, 5, 6, 11, 17, 28, 45, 73, 118, 191

<a id="b11"></a>

<strong>f)</strong> The largest number whose binary expansion has n bits is (11 . . . 1)<sub>2</sub>, which is 2<sup>n</sup> − 1. So the sequence is 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023.

<a id="b12"></a>

<strong>g)</strong> 1, 2, 2, 4, 8, 11, 33, 37, 148, 153 <strong>h)</strong> 1, 2, 2, 2, 2, 3, 3, 3, 3, 3

<a id="b13"></a>

<strong>8.</strong> One rule could be that each term is 2 greater than the previous term; the sequence would be 3, 5, 7, 9, 11, 13,.... Another rule could be that the n<sup>th</sup> term is the n<sup>th</sup> odd prime; the sequence would be 3, 5, 7, 11, 13, 17,.... Actually, we could choose any number we want for the fourth term (say 12) and find a third degree polynomial whose value at n would be the n<sup>th</sup> term; in this case we need to solve for A, B, C, and D in the equations y = Ax<sup>3</sup> + Bx<sup>2</sup> + Cx + D where (1, 3), (2, 5), (3, 7), (4, 12) have been plugged in for x and y. Doing so yields (x<sup>3</sup> − 6x<sup>2</sup> + 15x − 4)/2. With this formula, the sequence is 3, 5, 7, 12, 23, 43, 75, 122, 187, 273. Obviously many other answers are possible.

[原题](dm-2-4.md#b224)

<a id="b14"></a>

<strong>10.</strong> In each case we simply plug n = 0, 1, 2, 3, 4, 5, using the initial conditions for the first few and then the recurrence relation.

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

<strong>14.</strong> In each case, one possible answer is just the equation as presented (it is a recurrence relation of degree 0). We will give an alternate answer.

[原题](dm-2-4.md#b255)

<a id="b24"></a>

<strong>a)</strong> One possible answer is a<sub>n</sub> = a<sub>n−1</sub>.

<a id="b25"></a>

<strong>b)</strong> Note that a<sub>n</sub> − a<sub>n−1</sub> = 2n − (2n − 2) = 2. Therefore we have a<sub>n</sub> = a<sub>n−1</sub> + 2 as one possible answer.

<a id="b26"></a>

<strong>c)</strong> Just as in part (b), we have a<sub>n</sub> = a<sub>n−1</sub> + 2.

<a id="b27"></a>

<strong>d)</strong> Probably the simplest answer is a<sub>n</sub> = 5a<sub>n−1</sub>.

<a id="b28"></a>

<strong>e)</strong> Since a<sub>n</sub> − a<sub>n−1</sub> = n<sup>2</sup> − (n − 1)<sup>2</sup> = 2n − 1, we have a<sub>n</sub> = a<sub>n−1</sub> + 2n − 1.

<a id="b29"></a>

<strong>f)</strong> This is similar to part (e). One answer is a<sub>n</sub> = a<sub>n−1</sub> + 2n.

<a id="b30"></a>

<strong>g)</strong> Note that a<sub>n</sub>−a<sub>n−1</sub> = n + (−1)<sup>n</sup>−(n−1)−(−1)<sup>n−1</sup> = 1 + 2(−1)<sup>n</sup>. Thus we have a<sub>n</sub> = a<sub>n−1</sub> + 1 + 2(−1)<sup>n</sup>.

<a id="b31"></a>

<strong>h)</strong> a<sub>n</sub> = na<sub>n−1</sub>

<a id="b32"></a>

<strong>16.</strong> In the iterative approach, we write a<sub>n</sub> in terms of a<sub>n−1</sub>, then write a<sub>n−1</sub> in terms of a<sub>n−2</sub> (using the recurrence relation with n − 1 plugged in for n), and so on. When we reach the end of this procedure, we use the given initial value of a<sub>0</sub>. This will give us an explicit formula for the answer or it will give us a finite series, which we then sum to obtain an explicit formula for the answer.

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

<strong>18. a)</strong> The amount after n−1 years is multiplied by 1.09 to give the amount after n years, since 9% of the value must be added to account for the interest. Thus we have a<sub>n</sub> = 1.09a<sub>n−1</sub>. The initial condition is a<sub>0</sub> = 1000.

[原题](dm-2-4.md#b286)

<a id="b46"></a>

<strong>b)</strong> Since we multiply by 1.09 for each year, the solution is a<sub>n</sub> = 1000(1.09)<sup>n</sup>.

<a id="b47"></a>

<strong>c)</strong> a<sub>100</sub> = 1000(1.09)<sup>100</sup> ≈ $5,529,041

<a id="b48"></a>

<strong>20.</strong> This is just like Exercise 18. We are letting a<sub>n</sub> be the population, in billions of people, n years after 2017.

[原题](dm-2-4.md#b293)

<a id="b49"></a>

<strong>a)</strong> a<sub>n</sub> = 1.0112a<sub>n−1</sub>, with a<sub>0</sub> = 7.6 <strong>b)</strong> a<sub>n</sub> = 7.6 · (1.0112)<sup>n</sup>

<a id="b50"></a>

<strong>c)</strong> a<sub>33</sub> = 7.6 · (1.0112)<sup>33</sup> ≈ 10.98 billion people

<a id="b51"></a>

<strong>22.</strong> We let a<sub>n</sub> be the salary, in thousands of dollars, n years after the employee started at the company.

[原题](dm-2-4.md#b301)

<a id="b52"></a>

<strong>a)</strong> a<sub>n</sub> = 1 + 1.05a<sub>n−1</sub>, with a<sub>0</sub> = 50

<a id="b53"></a>

<strong>b)</strong> Here n = 8. We can either iterate the recurrence relation 8 times, or we can use the result of part (c). The answer turns out to be approximately a<sub>8</sub> = 83.4, i.e., a salary of approximately $83,400.

<a id="b54"></a>

<strong>c)</strong> We use the iterative approach.

<a id="b55"></a>

$$
\begin{aligned}a_n&=1+1.05a_{n-1}\\&=1+1.05(1+1.05a_{n-2})\\&=1+1.05+(1.05)^2 a_{n-2}\\&\quad\vdots\\&=1+1.05+(1.05)^2+\cdots+(1.05)^{n-1}+(1.05)^n a_0\\&=\frac{(1.05)^n-1}{1.05-1}+50\cdot(1.05)^n\\&=70\cdot(1.05)^n-20\end{aligned}
$$

<a id="b56"></a>

<strong>24. a)</strong> Each month our account accrues some interest that must be paid. Since the balance the previous month is B(k − 1), the amount of interest we owe is (r/12)B(k − 1). After paying this interest, the rest of the P dollar payment we make each month goes toward reducing the principle. Therefore we have B(k) = B(k − 1) − (P − (r/12)B(k − 1)). This can be simplified to B(k) = (1 + (r/12))B(k − 1) − P. The initial condition is that B(0) = the amount borrowed.

[原题](dm-2-4.md#b306)

<a id="b57"></a>

<strong>b)</strong> Solving this by iteration yields

<a id="b58"></a>

B(k) = (1 + (r/12))<sup>k</sup>(B(0) − 12P/r) + 12P/r .

<a id="b59"></a>

Setting B(k) = 0 and solving this for k yields the desired value of T after some messy algebra, namely

<a id="b60"></a>

$$
T=\frac{\log(-12P/(B(0)r-12P))}{\log(1+(r/12))}.
$$

<a id="b61"></a>

<strong>26. a)</strong> The first term is 3, and the nth term is obtained by adding 2n − 1 to the previous term. In other words, we successively add 3, then 5, then 7, and so on. Alternatively, we see that the nth term is n<sup>2</sup> + 2; we can see this by inspection if we happen to notice how close each term is to a perfect square, or we can fit a quadratic polynomial to the data. The next three terms are 123, 146, 171.

[原题](dm-2-4.md#b317)

<a id="b62"></a>

<strong>b)</strong> This is an arithmetic sequence whose first term is 7 and whose difference is 4. Thus the nth term is 7 + 4(n − 1) = 4n + 3. Thus the next three terms are 47, 51, 55.

<a id="b63"></a>

<strong>c)</strong> The nth term is clearly the binary expansion of n. Thus the next three terms are 1100, 1101, 1110.

<a id="b64"></a>

<strong>d)</strong> The sequence consists of one 1, followed by three 2’s, followed by five 3’s, followed by seven 5’s, and so on, with the number of copies of the next value increasing by 2 each time, and the values themselves following the rule that the first two values are 1 and 2 and each subsequent value is the sum of the previous two values. Obviously other answers are possible as well. By our rule, the next three terms would be 8, 8, 8.

<a id="b65"></a>

<strong>e)</strong> If we stare at this sequence long enough and compare it with Table 1, then we notice that the nth term is 3<sup>n</sup> − 1. Thus the next three terms are 59048, 177146, 531440.

<a id="b66"></a>

<strong>f)</strong> We notice that each term evenly divides the next, and the multipliers are successively 3, 5, 7, 9, 11, and so on. That must be the intended pattern. One notation for this is to use n!! to mean n(n − 2)(n − 4) · · ·; thus the nth term is (2n − 1)!!. Thus the next three terms are 654729075, 13749310575, 316234143225.

<a id="b67"></a>

<strong>g)</strong> The sequence consists of one 1, followed by two 0s, then three 1s, four 0s, five 1s, and so on, alternating between 0s and 1s and having one more item in each group than in the previous group. Thus six 0’s will follow next, so the next three terms are 0, 0, 0.

<a id="b68"></a>

<strong>h)</strong> It doesn’t take long to notice that each term is the square of its predecessor. The next three terms get very big very fast: 18446744073709551616, 340282366920938463463374607431768211456, and then

<a id="b69"></a>

115792089237316195423570985008687907853269984665640564039457584007913129639936 .

<a id="b70"></a>

(These were computed using <em>Maple</em>.)

<a id="b71"></a>

<strong>28.</strong> Let us ask ourselves which is the last term in the sequence whose value is k? Clearly it is 1 + 2 + 3 + · · · + k, which equals k(k + 1)/2. We can rephrase this by saying that a<sub>n</sub> ≤ k if and only if k(k + 1)/2 ≥ n. Thus, to find k as a function of n, we must find the smallest k such that k(k + 1)/2 ≥ n. This is equivalent to k<sup>2</sup> + k − 2n ≥ 0. By the quadratic formula, this tells us that k has to be at least $(-1+\sqrt {1+8n})/2$. Therefore we have $k=\lceil (-1+\sqrt {1+8n})/2\rceil =\left\lceil -\frac12+\sqrt {2n+\frac14}\right\rceil$. By [Exercise 49](dm-2-3.md#b343) in [Section 2.3](dm-2-3.md), this is the same as the integer closest to $\sqrt {2n+\frac14}$, where we choose the smaller of the two closest integers if $\sqrt {2n+\frac14}$ is a half integer. The desired answer is $\lfloor \sqrt {2n}+\frac12\rfloor$, which by [Exercise 48](dm-2-3.md#b342) in [Section 2.3](dm-2-3.md) is the integer closest to $\sqrt {2n}$ (note that $\sqrt {2n}$ can never be a half integer). To see that these are the same, note that it can never happen that $\sqrt {2n}\le m+\frac12$ while $\sqrt {2n+\frac14}>m+\frac12$ for some positive integer m, since this would imply that $2n\le m^2+m+\frac14$ and 2n &gt; m<sup>2</sup> + m, an impossibility. Therefore the integer closest to $\sqrt {2n}$ and the (smaller) integer closest to $\sqrt {2n+\frac14}$ are the same, and we are done.

[原题](dm-2-4.md#b327)

<a id="b72"></a>

<strong>30. a)</strong> 1 + 3 + 5 + 7 = 16 <strong>b)</strong> 1<sup>2</sup> + 3<sup>2</sup> + 5<sup>2</sup> + 7<sup>2</sup> = 84

[原题](dm-2-4.md#b334)

<a id="b73"></a>

<strong>c)</strong> (1/1) + (1/3) + (1/5) + (1/7) = 176/105 <strong>d)</strong> 1 + 1 + 1 + 1 = 4

<a id="b74"></a>

<strong>32. a)</strong> The terms of this sequence alternate between 2 (if j is even) and 0 (if j is odd). Thus the sum is 2 + 0 + 2 + 0 + 2 + 0 + 2 + 0 + 2 = 10.

[原题](dm-2-4.md#b344)

<a id="b75"></a>

<strong>b)</strong> We can break this into two parts and compute $\bigl(\sum _{j=0}^8 3^j\bigr)-\bigl(\sum _{j=0}^8 2^j\bigr)$. Each summation can be computed from the formula for the sum of a geometric progression. Thus the answer is

<a id="b76"></a>

$$
\frac{3^9-1}{3-1}-\frac{2^9-1}{2-1}=9841-511=9330.
$$

<a id="b77"></a>

<strong>c)</strong> As in part (b) we can break this into two parts and compute $\bigl(\sum _{j=0}^8 2\cdot 3^j\bigr)+\bigl(\sum _{j=0}^8 3\cdot 2^j\bigr)$. Each summation can be computed from the formula for the sum of a geometric progression. Thus the answer is

<a id="b78"></a>

$$
\frac{2\cdot3^9-2}{3-1}+\frac{3\cdot2^9-3}{2-1}=19682+1533=21215.
$$

<a id="b79"></a>

<strong>d)</strong> This could be worked as in part (b), but it is easier to note that the sum telescopes (see Exercise 35). Each power of 2 cancels except for the −2<sup>0</sup> when j = 0 and the 2<sup>9</sup> when j = 8. Therefore the answer is 2<sup>9</sup> − 2<sup>0</sup> = 511. (Alternatively, note that 2<sup>j+1</sup> − 2<sup>j</sup> = 2<sup>j</sup>.)

<a id="b80"></a>

<strong>34.</strong> We will just write out the sums explicitly in each case.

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

<strong>36.</strong> We use the suggestion (simple algebra shows that this is indeed an identity) and note that all the terms in the summation cancel out except for the 1/k when k = 1 and the 1/(k + 1) when k = n:

[原题](dm-2-4.md#b360)

<a id="b86"></a>

$$
\sum_{k=1}^n\frac{1}{k(k+1)}=\sum_{k=1}^n\left(\frac1k-\frac1{k+1}\right)=\frac11-\frac1{n+1}=\frac{n}{n+1}
$$

<a id="b87"></a>

<strong>38.</strong> First we note that k<sup>3</sup> − (k − 1)<sup>3</sup> = 3k<sup>2</sup> − 3k + 1. Then we sum this equation for all values of k from 1 to n. On the left, because of telescoping, we have just n<sup>3</sup>; on the right we have

[原题](dm-2-4.md#b364)

<a id="b88"></a>

$$
3\sum_{k=1}^n k^2-3\sum_{k=1}^n k+\sum_{k=1}^n 1=3\sum_{k=1}^n k^2-\frac{3n(n+1)}{2}+n.
$$

<a id="b89"></a>

Equating the two sides and solving for $\sum _{k=1}^n k^2$, we obtain the desired formula.

<a id="b90"></a>

$$
\begin{aligned}\sum_{k=1}^n k^2&=\frac13\left(n^3+\frac{3n(n+1)}2-n\right)\\&=\frac n3\left(\frac{2n^2+3n+3-2}{2}\right)\\&=\frac n3\left(\frac{2n^2+3n+1}{2}\right)=\frac{n(n+1)(2n+1)}6\end{aligned}
$$

<a id="b91"></a>

<strong>40.</strong> This exercise is like Example 23. From Table 2 we know that $\sum _{k=1}^{200}k^3=200^2\cdot 201^2/4=404{,}010{,}000$, and $\sum _{k=1}^{98}k^3=98^2\cdot 99^2/4=23{,}532{,}201$. Therefore the desired sum is 404,010,000 − 23,532,201 = 380,477,799.

[原题](dm-2-4.md#b366)

<a id="b92"></a>

<strong>42.</strong> In order to apply the formulas from Table 2, we first simplify the summand and rewrite the summation as several summations for which we have formulae.

[原题](dm-2-4.md#b368)

<a id="b93"></a>

$$
\begin{aligned}\sum_{k=10}^{20}(k-1)(2k^2+1)&=\sum_{k=10}^{20}2k^3-2k^2+k-1\\&=2\left(\sum_{k=10}^{20}k^3\right)-2\left(\sum_{k=10}^{20}k^2\right)+\left(\sum_{k=10}^{20}k\right)-\left(\sum_{k=10}^{20}1\right)\end{aligned}
$$

<a id="b94"></a>

We compute each summation in turn, following Example 23.

<a id="b95"></a>

$$
\begin{aligned}\sum_{k=10}^{20}k^3&=\sum_{k=1}^{20}k^3-\sum_{k=1}^{9}k^3=\frac{20^2(20+1)^2}{4}-\frac{9^2(9+1)^2}{4}=44100-2025=42075\\\sum_{k=10}^{20}k^2&=\sum_{k=1}^{20}k^2-\sum_{k=1}^{9}k^2=\frac{20(20+1)(2\cdot20+1)}{6}-\frac{9(9+1)(2\cdot9+1)}{6}=2870-285=2585\\\sum_{k=10}^{20}k&=\sum_{k=1}^{20}k-\sum_{k=1}^{9}k=\frac{20(20+1)}{2}-\frac{9(9+1)}{2}=210-45=165\\\sum_{k=10}^{20}1&=11\end{aligned}
$$

<a id="b96"></a>

Putting them together, we have 2 · 42075 − 2 · 2585 + 165 − 11 = 79134.

<a id="b97"></a>

<strong>44.</strong> If we write down the first few terms of this sum we notice a pattern. It starts (1 + 1 + 1 + 1 + 1 + 1 + 1) + (2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2) + (3 + 3 + 3 + 3 + · · · + 3) + · · ·. There are seven 1s, then 19 2s, then 37 3s, and so on; in general, the number of i’s is (i + 1)<sup>3</sup> − i<sup>3</sup> = 3i<sup>2</sup> + 3i + 1. So we need to sum i(3i<sup>2</sup> + 3i + 1) for an appropriate range of values for i. We must find this range. It gets a little messy at the end if m is such that the sequence stops before a complete range of the last value is present. Let $n=\lfloor \sqrt [3]m\rfloor -1$. Then there are n + 1 blocks, and (n + 1)<sup>3</sup> − 1 is where the next-to-last block ends. The sum of those complete blocks is $\sum _{i=1}^n i(3i^2+3i+1)=\sum _{i=1}^n 3i^3+3i^2+i=n(3n+4)(n+1)^2/4$ (using Table 2 and algebra). The remaining terms in our summation all have the value n + 1 and the number of them present is m − ((n + 1)<sup>3</sup> − 1). Our final answer is therefore n(3n + 4)(n + 1)<sup>2</sup>/4 + (n + 1)(m − (n + 1)<sup>3</sup> + 1), where, once again, $n=\lfloor \sqrt [3]m\rfloor -1$.

[原题](dm-2-4.md#b370)

<a id="b98"></a>

<strong>46.</strong> $n!=\displaystyle\prod _{i=1}^n i$

[原题](dm-2-4.md#b378)

<a id="b99"></a>

<strong>48.</strong> (0!)(1!)(2!)(3!)(4!) = 1 · 1 · 2 · 6 · 24 = 288

[原题](dm-2-4.md#b380)
