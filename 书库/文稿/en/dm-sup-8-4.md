# 8.4 Generating Functions

原版第 17–28 页 · [中文](../zh/dm-sup-8-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> The generating function is f(x) = 1 + 4x + 16x<sup>2</sup> + 64x<sup>3</sup> + 256x<sup>4</sup>. Since the i<sup>th</sup> term in this sequence (the coefficient of x<sup>i</sup>) is 4<sup>i</sup> for 0 ≤ i ≤ 4, we can also write the generating function as

[原题](dm-8-4.md#b185)

<a id="b1"></a>

$$
f(x)=\sum_{i=0}^4(4x)^i=\frac{1-(4x)^5}{1-4x}.
$$

<a id="b2"></a>

<strong>4.</strong> We will use Table 1 in much of this solution.

[原题](dm-8-4.md#b196)

<a id="b3"></a>

<strong>a)</strong> Apparently all the terms are 0 except for the seven −1’s shown. Thus f(x) = −1−x−x<sup>2</sup>−x<sup>3</sup>−x<sup>4</sup>−x<sup>5</sup>−x<sup>6</sup>. This is already in closed form, but we can also write it more compactly as f(x) = −(1 − x<sup>7</sup>)/(1 − x), making use of the identity from Example 2.

<a id="b4"></a>

<strong>b)</strong> This sequence fits the pattern in Table 1 for 1/(1 − ax) with a = 3. Therefore the generating function is 1/(1 − 3x).

<a id="b5"></a>

<strong>c)</strong> We can factor out 3x<sup>2</sup> and write the generating function as 3x<sup>2</sup>(1 − x + x<sup>2</sup> − x<sup>3</sup> + · · · ) = 3x<sup>2</sup>/(1 + x), again using the identity in Table 1.

<a id="b6"></a>

<strong>d)</strong> Except for the extra x (the coefficient of x is 2 rather than 1), the generating function is just 1/(1 − x). Therefore the answer is x + (1/(1 − x)).

<a id="b7"></a>

<strong>e)</strong> From Table 1, we see that the binomial theorem applies and we can write this as (1 + 2x)<sup>7</sup>.

<a id="b8"></a>

<strong>f)</strong> We can factor out −3 and write the generating function as −3(1 − x + x<sup>2</sup> − x<sup>3</sup> + · · · ) = −3/(1 + x), using the identity in Table 1.

<a id="b9"></a>

<strong>g)</strong> We can factor out x and write the generating function as x(1 − 2x + 4x<sup>2</sup> − 8x<sup>3</sup> + · · · ) = x/(1 + 2x), using the sixth identity in Table 1 with a = −2.

<a id="b10"></a>

<strong>h)</strong> From Table 1 we see that the generating function here is 1/(1 − x<sup>2</sup>).

<a id="b11"></a>

<strong>6. a)</strong> Since the sequence with a<sub>n</sub> = 1 for all n has generating function 1/(1 − x), this sequence has generating function −1/(1 − x).

[原题](dm-8-4.md#b212)

<a id="b12"></a>

<strong>b)</strong> By Table 1, the generating function for the sequence in which a<sub>n</sub> = 2<sup>n</sup> for <em>all</em> n is 1/(1 − 2x). Here we can either think of subtracting out the missing constant term (since a<sub>0</sub> = 0) or factoring out 2x. Therefore the answer can be written as either 1/(1−2x)−1 or 2x/(1−2x), which are of course algebraically equivalent.

<a id="b13"></a>

<strong>c)</strong> We need to split this into two parts. Since we know that the generating function for the sequence {n + 1} is 1/(1 − x)<sup>2</sup>, we write n − 1 = (n + 1) − 2. Therefore the generating function is (1/(1 − x)<sup>2</sup>) − (2/(1 − x)). We can combine terms and write this function as (2x−1)/(1−x)<sup>2</sup>, but there is no particular reason to prefer that form in general.

<a id="b14"></a>

<strong>d)</strong> The power series for the function e<sup>x</sup> is $\sum _{n=0}^\infty x^n/n!$. That is almost what we have here; the difference is that the denominator is (n + 1)! instead of n!. So we have

<a id="b15"></a>

$$
\sum_{n=0}^{\infty}\frac{x^n}{(n+1)!}=\frac1x\sum_{n=0}^{\infty}\frac{x^{n+1}}{(n+1)!}=\frac1x\sum_{n=1}^{\infty}\frac{x^n}{n!}
$$

<a id="b16"></a>

by a change of variable. This last sum is e<sup>x</sup> − 1 (only the first term is missing), so our answer is (e<sup>x</sup> − 1)/x.

<a id="b17"></a>

<strong>e)</strong> Let f(x) be the generating function we seek. From Table 1 we know that $1/(1-x)^3=\sum _{n=0}^\infty C(n+2,2)x^n$, and that is almost what we have here. To transform this to f(x) need to factor out x<sup>2</sup> and change the variable of summation:

<a id="b18"></a>

$$
\frac1{(1-x)^3}=\sum_{n=0}^{\infty} C(n+2,2)x^n=\frac1{x^2}\sum_{n=0}^{\infty} C(n+2,2)x^{n+2}=\frac1{x^2}\sum_{n=2}^{\infty} C(n,2)x^n=\frac1{x^2}\cdot(f(x)-f(0)-f(1))
$$

> 校注　第 6 题 (e) 中，略去的两项是 a₀ 和 a₁x，均为 0。末式括号内应写成 f(x) − a₀ − a₁x。下文的 f(0) = f(1) = 0 应为 a₀ = a₁ = 0，生成函数在 x = 1 处并不收敛。

<a id="b19"></a>

Noting that f(0) = f(1) = 0 by definition, we have f(x) = x<sup>2</sup>/(1 − x)<sup>3</sup>.

<a id="b20"></a>

<strong>f)</strong> We again use Table 1:

<a id="b21"></a>

$$
\sum_{n=0}^{\infty} C(10,n+1)x^n=\sum_{n=1}^{\infty} C(10,n)x^{n-1}=\frac1x\sum_{n=1}^{\infty} C(10,n)x^n=\frac1x((1+x)^{10}-1)
$$

<a id="b22"></a>

<strong>8. a)</strong> By the binomial theorem (the third line of Table 1) we get a<sub>2n</sub> = C(3, n) for n = 0, 1, 2, 3, and the other coefficients are all 0. Alternatively, we could just multiply out this finite polynomial and note the nonzero coefficients: a<sub>0</sub> = 1, a<sub>2</sub> = 3, a<sub>4</sub> = 3, a<sub>6</sub> = 1.

[原题](dm-8-4.md#b228)

<a id="b23"></a>

<strong>b)</strong> This is like part (a). First we need to factor out −1 and write this as −(1 − 3x)<sup>3</sup>. Then by the binomial theorem (the second line of Table 1) we get a<sub>n</sub> = −C(3, n)(−3)<sup>n</sup> for n = 0, 1, 2, 3, and the other coefficients are all 0. Alternatively, we could (by hand or with <em>Maple</em>) just multiply out this finite polynomial and note the nonzero coefficients: a<sub>0</sub> = −1, a<sub>1</sub> = 9, a<sub>2</sub> = −27, a<sub>3</sub> = 27.

<a id="b24"></a>

<strong>c)</strong> This problem requires a combination of the results of the sixth and seventh identities in Table 1. The coefficient of x<sup>2n</sup> is 2<sup>n</sup>, and the odd coefficients are all 0.

<a id="b25"></a>

<strong>d)</strong> We know that <math><msup><mi>x</mi><mn>2</mn></msup><mo>/</mo><mo stretchy="false">(</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">−</mo><mi>x</mi><msup><mo stretchy="false">)</mo><mn>3</mn></msup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mi>x</mi><mn>2</mn></msup><msubsup><mo>∑</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn></mrow><mo>∞</mo></msubsup></math> <math><mi>C</mi><mo stretchy="false">(</mo><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy="false">)</mo><msup><mi>x</mi><mi>n</mi></msup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mo>∑</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn></mrow><mo>∞</mo></msubsup></math> <math><mi>C</mi><mo stretchy="false">(</mo><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy="false">)</mo><msup><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>2</mn></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mo>∑</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>2</mn></mrow><mo>∞</mo></msubsup><mi>C</mi><mo stretchy="false">(</mo><mi>n</mi><mo>,</mo><mn>2</mn><mo stretchy="false">)</mo><msup><mi>x</mi><mi>n</mi></msup></math>. Therefore a<sub>n</sub> = C(n, 2) = n(n− 1)/2 for n ≥ 2 and a<sub>0</sub> = a<sub>1</sub> = 0. (Actually, since C(0, 2) = C(1, 2) = 0, we really don’t need to make a special statement for n &lt; 2.)

<a id="b26"></a>

<strong>e)</strong> The last term gives us, from Table 1, a<sub>n</sub> = 3<sup>n</sup>. We need to adjust this for n = 0 and n = 1 because of the first two terms. Thus a<sub>0</sub> = −1 + 3<sup>0</sup> = 0, and a<sub>1</sub> = 1 + 3<sup>1</sup> = 4.

<a id="b27"></a>

<strong>f)</strong> We split this into two parts and proceed as in part (d):

<a id="b28"></a>

$$
\begin{aligned}\frac1{(1+x)^3}+\frac{x^3}{(1+x)^3}&=\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^n+x^3\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^n\\&=\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^n+\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^{n+3}\\&=\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^n+\sum_{n=3}^\infty(-1)^{n-3}C(n-1,2)x^n\end{aligned}
$$

<a id="b29"></a>

Note that n and n − 3 have opposite parities. Therefore a<sub>n</sub> = (−1)<sup>n</sup>C(n + 2, 2) + (−1)<sup>n−3</sup>C(n − 1, 2) = (−1)<sup>n</sup>(C(n + 2, 2) − C(n − 1, 2)) = (−1)<sup>n</sup>3n for n ≥ 3 and a<sub>n</sub> = (−1)<sup>n</sup>C(n + 2, 2) = (−1)<sup>n</sup>(n + 2)(n + 1)/2 for n &lt; 3. This answer can be confirmed using the `series` command in <em>Maple</em>.

<a id="b30"></a>

<strong>g)</strong> The key here is to recall the algebraic identity 1 − x<sup>3</sup> = (1 − x)(1 + x + x<sup>2</sup>). Therefore the given function can be rewritten as x(1 − x)/(1 − x<sup>3</sup>), which can then be split into x/(1 − x<sup>3</sup>) plus −x<sup>2</sup>/(1 − x<sup>3</sup>). From Table 1 we know that 1/(1 − x<sup>3</sup>) = 1 + x<sup>3</sup> + x<sup>6</sup> + x<sup>9</sup> + · · ·. Therefore x/(1 − x<sup>3</sup>) = x + x<sup>4</sup> + x<sup>7</sup> + x<sup>10</sup> + · · ·, and −x<sup>2</sup>/(1 − x<sup>3</sup>) = −x<sup>2</sup> − x<sup>5</sup> − x<sup>8</sup> − x<sup>11</sup> − · · ·. Thus we see that a<sub>n</sub> is 0 when n is a multiple of 3, it is 1 when n is 1 greater than a multiple of 3, and it is −1 when n is 2 greater than a multiple of 3. One can check this answer with <em>Maple</em>.

<a id="b31"></a>

<strong>h)</strong> From Table 1 we know that e<sup>x</sup> = 1 + x + x<sup>2</sup>/2! + x<sup>3</sup>/3! + · · ·. It follows that

<a id="b32"></a>

$$
e^{3x^2}=1+3x^2+\frac{(3x^2)^2}{2!}+\frac{(3x^2)^3}{3!}+\cdots.
$$

<a id="b33"></a>

We can therefore read off the coefficients of the generating function for $e^{3x^2}-1$. First, clearly a<sub>0</sub> = 0. Second, a<sub>n</sub> = 0 when n is odd. Finally, when n is even, we have a<sub>2m</sub> = 3<sup>m</sup>/m!.

<a id="b34"></a>

<strong>10.</strong> Different approaches are possible for obtaining these answers. One can use brute force algebra and just multiply everything out, either by hand or with computer algebra software such as <em>Maple</em>. One can view the problem as asking for the solution to a particular combinatorial problem and solve the problem by other means (e.g., listing all the possibilities). Or one can get a closed form expression for the coefficients, using the generating function theory developed in this section.

[原题](dm-8-4.md#b242)

<a id="b35"></a>

<strong>a)</strong> First we view this combinatorially. By brute force we can list the ten ways to obtain x<sup>9</sup> when this product is multiplied out (where “ijk” means choose an x<sup>i</sup> term from the first factor, an x<sup>j</sup> term from the second factor, and an x<sup>k</sup> term from the third factor): 009, 036, 063, 090, 306, 333, 360, 603, 630, 900. Second, it is clear that we can view this problem as asking for the coefficient of x<sup>3</sup> in (1 + x + x<sup>2</sup> + x<sup>3</sup> + · · · )<sup>3</sup>, since each x<sup>3</sup> in the original is playing the role of x here. Since $(1+x+x^2+x^3+\cdots)^3=1/(1-x)^3=\sum _{n=0}^\infty C(n+2,2)x^n$, the answer is clearly C(3 + 2, 2) = C(5, 2) = 10. A third way to get the answer is to ask <em>Maple</em> to expand (1 + x<sup>3</sup> + x<sup>6</sup> + x<sup>9</sup>)<sup>3</sup> and look at the coefficient of x<sup>9</sup>, which will turn out to be 10. Note that we don’t have to go beyond x<sup>9</sup> in each factor, because the higher terms can’t contribute to an x<sup>9</sup> term in the answer.

<a id="b36"></a>

<strong>b)</strong> If we factor out x<sup>2</sup> from each factor, we can write this as x<sup>6</sup>(1 + x + x<sup>2</sup> + · · · )<sup>3</sup>. Thus we are seeking the coefficient of x<sup>3</sup> in $(1+x+x^2+\cdots)^3=\sum _{n=0}^\infty C(n+2,2)x^n$, so the answer is C(3 + 2, 2) = 10. The other two methods explained in part (a) work here as well.

<a id="b37"></a>

<strong>c)</strong> If we factor out as high a power of x from each factor as we can, then we can write this as

<a id="b38"></a>

x<sup>7</sup>(1 + x<sup>2</sup> + x<sup>3</sup>)(1 + x)(1 + x + x<sup>2</sup> + x<sup>3</sup> + · · · ) ,

<a id="b39"></a>

and so we seek the coefficient of x<sup>2</sup> in (1 + x<sup>2</sup> + x<sup>3</sup>)(1 + x)(1 + x + x<sup>2</sup> + x<sup>3</sup> + · · · ). We could do this by brute force, but let’s try it more analytically. We write our expression in closed form as

<a id="b40"></a>

$$
\frac{(1+x^2+x^3)(1+x)}{1-x}=\frac{1+x+x^2+\text{higher order terms}}{1-x}=\frac1{1-x}+x\cdot\frac1{1-x}+x^2\cdot\frac1{1-x}+\text{irrelevant terms}.
$$

<a id="b41"></a>

The coefficient of x<sup>2</sup> in this power series comes either from the coefficient of x<sup>2</sup> in the first term in the final expression displayed above, or from the coefficient of x<sup>1</sup> in the second factor of the second term of that expression, or from the coefficient of x<sup>0</sup> in the second factor of the third term. Each of these coefficients is 1, so our answer is 3. This could also be confirmed by having <em>Maple</em> multiply out (“`expand`”) the original expression (truncating the last factor at x<sup>3</sup>).

<a id="b42"></a>

<strong>d)</strong> The easiest approach here is simply to note that there are only two combinations of terms that will give us an x<sup>9</sup> term in the product: x · x<sup>8</sup> and x<sup>7</sup> · x<sup>2</sup>. So the answer is 2.

<a id="b43"></a>

<strong>e)</strong> The highest power of x appearing in this expression when multiplied out is x<sup>6</sup>. Therefore the answer is 0.

<a id="b44"></a>

<strong>12.</strong> These can all be checked by using the `series` command in <em>Maple</em>.

[原题](dm-8-4.md#b254)

<a id="b45"></a>

<strong>a)</strong> By Table 1, the coefficient of x<sup>n</sup> in this power series is (−3)<sup>n</sup>. Therefore the answer is (−3)<sup>12</sup> = 531,441.

<a id="b46"></a>

<strong>b)</strong> By Table 1, the coefficient of x<sup>n</sup> in this power series is 2<sup>n</sup>C(n + 1, 1). Thus the answer is 2<sup>12</sup>C(12 + 1, 1) = 53,248.

<a id="b47"></a>

<strong>c)</strong> By Table 1, the coefficient of x<sup>n</sup> in this power series is (−1)<sup>n</sup>C(n + 7, 7). Therefore the answer is (−1)<sup>12</sup>C(12 + 7, 7) = 50,388.

<a id="b48"></a>

<strong>d)</strong> By Table 1, the coefficient of x<sup>n</sup> in this power series is 4<sup>n</sup>C(n + 2, 2). Thus the answer is 4<sup>12</sup>C(12 + 2, 2) = 1,526,726,656.

<a id="b49"></a>

<strong>e)</strong> This is really asking for the coefficient of x<sup>9</sup> in 1/(1 + 4x)<sup>2</sup>. Following the same idea as in part (d), we see that the answer is (−4)<sup>9</sup>C(9 + 1, 1) = −2,621,440.

<a id="b50"></a>

<strong>14.</strong> Each child will correspond to a factor in our generating function. We can give 0, 1, 2, or 3 figures to the child; therefore the generating function for each child is 1 + x + x<sup>2</sup> + x<sup>3</sup>. We want to find the coefficient of x<sup>12</sup> in the expansion of (1 + x + x<sup>2</sup> + x<sup>3</sup>)<sup>5</sup>. We can multiply this out (preferably with a computer algebra package such as <em>Maple</em>), and the coefficient of x<sup>12</sup> turns out to be 35. To solve it analytically, we write our generating function as

[原题](dm-8-4.md#b261)

<a id="b51"></a>

$$
\left(\frac{1-x^4}{1-x}\right)^5=\frac{1-5x^4+10x^8-10x^{12}+\text{higher order terms}}{(1-x)^5}.
$$

<a id="b52"></a>

There are four contributions to the coefficient of x<sup>12</sup>, one for each term in the numerator, from the power series for 1/(1 − x)<sup>5</sup>. Since the coefficient of x<sup>n</sup> in 1/(1 − x)<sup>5</sup> is C(n + 4, 4), our answer is C(12 + 4, 4) − 5C(8 + 4, 4) + 10C(4 + 4, 4) − 10C(0 + 4, 4) = 1820 − 2475 + 700 − 10 = 35.

<a id="b53"></a>

<strong>16.</strong> The factors in the generating function for choosing the egg and plain bagels are both x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + · · ·. The factor for choosing the salty bagels is x<sup>2</sup> + x<sup>3</sup>. Therefore the generating function for this problem is (x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + · · · )<sup>2</sup>(x<sup>2</sup> + x<sup>3</sup>). We want to find the coefficient of x<sup>12</sup>, since we want 12 bagels. This is equivalent to finding the coefficient of x<sup>6</sup> in (1 + x + x<sup>2</sup> + · · · )<sup>2</sup>(1 + x) This function is (1 + x)/(1 − x)<sup>2</sup>, so we want the coefficient of x<sup>6</sup> in 1/(1 − x)<sup>2</sup>, which is 7, plus the coefficient of x<sup>5</sup> in 1/(1 − x)<sup>2</sup>, which is 6. Thus the answer is 13.

[原题](dm-8-4.md#b263)

<a id="b54"></a>

<strong>18.</strong> Without changing the answer, we can assume that the jar has an infinite number of balls of each color; this will make the algebra easier. For the red and green balls the generating function is 1 + x + x<sup>2</sup> + · · ·, but for the blue balls the generating function is x<sup>3</sup> + x<sup>4</sup> + · · · + x<sup>10</sup>, so the generating function for the whole problem is (1 + x + x<sup>2</sup> + · · · )<sup>2</sup>(x<sup>3</sup> + x<sup>4</sup> + · · · + x<sup>10</sup>). We seek the coefficient of x<sup>14</sup>. This is the same as the coefficient of x<sup>11</sup> in

[原题](dm-8-4.md#b265)

<a id="b55"></a>

$$
(1+x+x^2+\cdots)^2(1+x+\cdots+x^7)=\frac{1-x^8}{(1-x)^3}.
$$

<a id="b56"></a>

Since the coefficient of x<sup>n</sup> in 1/(1 − x)<sup>3</sup> is C(n + 2, 2), and we have two contributing terms determined by the numerator, our answer is C(11 + 2, 2) − C(3 + 2, 2) = 68.

<a id="b57"></a>

<strong>20.</strong> We want the coefficient of x<sup>k</sup> to be the number of ways to make change for k pesos. Ten-peso bills contribute 10 each to the exponent of x. Thus we can model the choice of the number of 10-peso bills by the choice of a term from 1 + x<sup>10</sup> + x<sup>20</sup> + x<sup>30</sup> + · · ·. Twenty-peso bills contribute 20 each to the exponent of x. Thus we can model the choice of the number of 20-peso bills by the choice of a term from 1 + x<sup>20</sup> + x<sup>40</sup> + x<sup>60</sup> + · · ·. Similarly, 50-peso bills contribute 50 each to the exponent of x, so we can model the choice of the number of 50-peso bills by the choice of a term from 1 + x<sup>50</sup> + x<sup>100</sup> + x<sup>150</sup> + · · ·. Similar reasoning applies to 100-peso bills. Thus the generating function is f(x) = (1 + x<sup>10</sup> + x<sup>20</sup> + x<sup>30</sup> + · · · )(1 + x<sup>20</sup> + x<sup>40</sup> + x<sup>60</sup> + · · · )(1 + x<sup>50</sup> + x<sup>100</sup> + x<sup>150</sup> + · · · )(1 + x<sup>100</sup> + x<sup>200</sup> + x<sup>300</sup> + · · · ), which can also be written as

[原题](dm-8-4.md#b267)

<a id="b58"></a>

$$
f(x)=\frac1{(1-x^{10})(1-x^{20})(1-x^{50})(1-x^{100})}
$$

<a id="b59"></a>

by Table 1. Note that c<sub>k</sub> = 0 unless k is a multiple of 10, and the power series has no terms whose exponents are not powers of 10.

<a id="b60"></a>

<strong>22.</strong> Let e<sub>i</sub>, for i = 1, 2, . . . , n, be the exponent of x taken from the i<sup>th</sup> factor in forming a term x<sup>6</sup> in the expansion. Thus e<sub>1</sub> + e<sub>2</sub> + · · · + e<sub>n</sub> = 6. The coefficient of x<sup>6</sup> is therefore the number of ways to solve this equation with nonnegative integers, which, from [Section 6.5](dm-6-5.md), is C(n + 6 − 1, 6) = C(n + 5, 6). Its value, of course, depends on n.

[原题](dm-8-4.md#b269)

<a id="b61"></a>

<strong>24. a)</strong> The restriction on x<sub>1</sub> gives us the factor x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + · · ·. The restriction on x<sub>2</sub> gives us the factor x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup>. The restriction on x<sub>3</sub> gives us the factor 1 + x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup>. And the restriction on x<sub>4</sub> gives us the factor x + x<sup>2</sup> + x<sup>3</sup> + · · ·. Thus the answer is the product of these:

[原题](dm-8-4.md#b272)

<a id="b62"></a>

(x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + · · · )(x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup>)(1 + x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup>)(x + x<sup>2</sup> + x<sup>3</sup> + · · · )

<a id="b63"></a>

We can use algebra to rewrite this in closed form as x<sup>5</sup>(1 + x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup>)<sup>2</sup>/(1 − x)<sup>2</sup>.

<a id="b64"></a>

<strong>b)</strong> We want the coefficient of x<sup>7</sup> in this series, which is the same as the coefficient of x<sup>2</sup> in the series for

<a id="b65"></a>

$$
\frac{(1+x+x^2+x^3+x^4)^2}{(1-x)^2}=\frac{1+2x+3x^2+\text{higher order terms}}{(1-x)^2}.
$$

<a id="b66"></a>

Since the coefficient of x<sup>n</sup> in 1/(1 − x)<sup>2</sup> is n + 1, our answer is 1 · 3 + 2 · 2 + 3 · 1 = 10.

<a id="b67"></a>

<strong>26. a)</strong> Following Example 12, the generating function is

[原题](dm-8-4.md#b279)

<a id="b68"></a>

$$
\begin{aligned}&(1+x^2+x^4+x^6+\cdots)(1+x^7+x^{14}+x^{21}+\cdots)(1+x^{13}+x^{26}+x^{39}+\cdots)(1+x^{32}+x^{64}+x^{96}+\cdots)\\&\qquad=1/\big((1-x^2)(1-x^7)(1-x^{13})(1-x^{32})\big)\\&\qquad=1+x^2+x^4+x^6+x^7+x^8+x^9+x^{10}+x^{11}+x^{12}+2x^{13}+\cdots+12x^{49}+\cdots.\end{aligned}
$$

<a id="b69"></a>

The coefficient of x<sup>r</sup> is the number of ways to paste postage of r cents on an envelope, assuming the order does not matter.

<a id="b70"></a>

<strong>b)</strong> Again using Example 12 as a model, the generating function is

<a id="b71"></a>

$$
\begin{aligned}\sum_{n=0}^{\infty}\left(x^2+x^7+x^{13}+x^{32}\right)^n&=1/\big(1-(x^2+x^7+x^{13}+x^{32})\big)\\&=1+x^2+x^4+x^6+x^7+x^8+2x^9+x^{10}+3x^{11}+x^{12}+5x^{13}+\cdots+3901x^{49}+\cdots.\end{aligned}
$$

<a id="b72"></a>

The coefficient of x<sup>r</sup> is the number of ways to make postage of r cents when the order is relevant.

<a id="b73"></a>

<strong>c)</strong> 12

<a id="b74"></a>

<strong>d)</strong> 3901

<a id="b75"></a>

<strong>28. a)</strong> On each roll, we can get a total of one pip, two pips,..., six pips. So the generating function for each roll is x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + x<sup>6</sup>. The exponent on x gives the number of pips. If we want to achieve a total of k pips in n rolls, then we need the coefficient of x<sup>k</sup> in (x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + x<sup>6</sup>)<sup>n</sup>. Since n is free to vary here, we must add these generating functions for all possible values of n. Therefore the generating function for this problem is $\sum _{n=0}^\infty (x+x^2+x^3+x^4+x^5+x^6)^n$. By the formula for summing a geometric series, this is the same as 1/(1 − (x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + x<sup>6</sup>)) = 1/(1 − x − x<sup>2</sup> − x<sup>3</sup> − x<sup>4</sup> − x<sup>5</sup> − x<sup>6</sup>).

[原题](dm-8-4.md#b287)

<a id="b76"></a>

<strong>b)</strong> We seek the coefficient of x<sup>8</sup> in the power series for our answer to part (a). The best way to get the answer is probably asking <em>Maple</em> or another computer algebra package to find this power series, which it will probably do using calculus. If we do so, the answer turns out to be 125 (the series starts out 1 + x + 2x<sup>2</sup> + 4x<sup>3</sup> + 8x<sup>4</sup> + 16x<sup>5</sup> + 32x<sup>6</sup> + 63x<sup>7</sup> + 125x<sup>8</sup> + 248x<sup>9</sup>).

<a id="b77"></a>

<strong>30.</strong> In each case, the generating function for the choice of pennies is 1 + x + x<sup>2</sup> + · · · = 1/(1 − x) or some portion of this to account for restrictions on the number of pennies used. Similarly, the generating function for the choice of nickels is 1 + x<sup>5</sup> + x<sup>10</sup> + · · · = 1/(1−x<sup>5</sup>) (or some portion); and similarly for the dimes and quarters. For each part we will write down the generating function (a product of the generating functions for each coin) and then invoke a computer algebra system to get the answer.

[原题](dm-8-4.md#b294)

<a id="b78"></a>

<strong>a)</strong> The generating function for the pennies is 1 + x + x<sup>2</sup> + · · · + x<sup>10</sup> = (1 − x<sup>11</sup>)/(1 − x). Thus our entire generating function is

<a id="b79"></a>

$$
\frac{1-x^{11}}{1-x}\cdot\frac1{1-x^5}\cdot\frac1{1-x^{10}}\cdot\frac1{1-x^{25}}.
$$

<a id="b80"></a>

<em>Maple</em> says that the coefficient of x<sup>100</sup> in this is 79.

<a id="b81"></a>

<strong>b)</strong> This is just like part (a), except that now the generating function is

<a id="b82"></a>

$$
\frac{1-x^{11}}{1-x}\cdot\frac{1-(x^5)^{11}}{1-x^5}\cdot\frac1{1-x^{10}}\cdot\frac1{1-x^{25}}.
$$

<a id="b83"></a>

This time <em>Maple</em> reports that the answer is 58.

<a id="b84"></a>

<strong>c)</strong> This problem can be solved by using a generating function with two variables, one for the number of coins (say y) and one for the values (say x). Then the generating function for nickels, for instance, is

<a id="b85"></a>

$$
1+x^5y+x^{10}y^2+\cdots=\frac1{1-x^5y}.
$$

<a id="b86"></a>

We multiply the four generating functions together, for the four different denominations, and get a function of x and y. Then we ask <em>Maple</em> to expand this as a power series and get the coefficient of x<sup>100</sup>. This coefficient is a polynomial in y. We ask <em>Maple</em> to extract and simplify this polynomial and it turns out to be y<sup>4</sup> + y<sup>6</sup> + 2y<sup>7</sup> + 2y<sup>8</sup> + 2y<sup>9</sup> + 4y<sup>10</sup> plus higher order terms that we don’t want, since we need the number of coins (which is what the exponent on y tells us) to be less than 11. Since the total of these coefficients is 12, the answer is 12, which can be confirmed by brute force enumeration.

<a id="b87"></a>

<strong>32. a)</strong> Multiplication distributes over addition, even when we are talking about infinite sums, so the generating function is just 2G(x).

[原题](dm-8-4.md#b302)

<a id="b88"></a>

<strong>b)</strong> What used to be the coefficient of x<sup>0</sup> is now the coefficient of x<sup>1</sup>, and similarly for the other terms. The way that happened is that the whole series got multiplied by x. Therefore the generating function for this series is xG(x). In symbols,

<a id="b89"></a>

a<sub>0</sub>x + a<sub>1</sub>x<sup>2</sup> + a<sub>2</sub>x<sup>3</sup> + · · · = x(a<sub>0</sub> + a<sub>1</sub>x + a<sub>2</sub>x<sup>2</sup> + · · · ) = xG(x) .

<a id="b90"></a>

<strong>c)</strong> The terms involving a<sub>0</sub> and a<sub>1</sub> are missing; G(x) − a<sub>0</sub> − a<sub>1</sub>x = a<sub>2</sub>x<sup>2</sup> + a<sub>3</sub>x<sup>3</sup> + · · ·. Here, however, we want a<sub>2</sub> to be the coefficient of x<sup>4</sup>, not x<sup>2</sup> (and similarly for the other powers), so we must throw in an extra factor. Thus the answer is x<sup>2</sup>(G(x) − a<sub>0</sub> − a<sub>1</sub>x).

<a id="b91"></a>

<strong>d)</strong> This is just like part (c), except that we slide the powers down. Thus the answer is (G(x) − a<sub>0</sub> − a<sub>1</sub>x)/x<sup>2</sup>.

<a id="b92"></a>

<strong>e)</strong> Following the hint, we differentiate $G(x)=\sum _{n=0}^\infty a_nx^n$ to obtain $G'(x)=\sum _{n=0}^\infty n\,a_n x^{n-1}$. By a change of variable this becomes $\sum _{n=0}^\infty (n+1)a_{n+1}x^n=a_1+2a_2x+3a_3 x^2+\cdots$, which is the generating function for precisely the sequence we are given. Thus G<sup>′</sup>(x) is the generating function for this sequence.

<a id="b93"></a>

<strong>f)</strong> If we look at Theorem 1, it is not hard to see that the sequence shown here is precisely the coefficients of G(x) · G(x).

<a id="b94"></a>

<strong>34.</strong> This problem is like Example 16. First let $G(x)=\sum _{k=0}^\infty a_k x^k$. Then $xG(x)=\sum _{k=0}^\infty a_k x^{k+1}=\sum _{k=1}^\infty a_{k-1}x^k$ (by changing the name of the variable from k to k + 1). Thus

[原题](dm-8-4.md#b316)

<a id="b95"></a>

$$
G(x)-7xG(x)=\sum_{k=0}^{\infty} a_k x^k-\sum_{k=1}^{\infty} 7a_{k-1}x^k=a_0+\sum_{k=1}^{\infty}(a_k-7a_{k-1})x^k=a_0+0=5,
$$

<a id="b96"></a>

because of the given recurrence relation and initial condition. Thus G(x)(1 − 7x) = 5, so G(x) = 5/(1 − 7x). From Table 1 we know then that a<sub>k</sub> = 5 · 7<sup>k</sup>.

<a id="b97"></a>

<strong>36.</strong> Let $G(x)=\sum _{k=0}^\infty a_k x^k$. Then $xG(x)=\sum _{k=0}^\infty a_k x^{k+1}=\sum _{k=1}^\infty a_{k-1}x^k$ (by changing the name of the variable from k to k + 1). Thus

[原题](dm-8-4.md#b318)

<a id="b98"></a>

$$
\begin{aligned}G(x)-3xG(x)&=\sum_{k=0}^{\infty} a_k x^k-\sum_{k=1}^{\infty} 3a_{k-1}x^k=a_0+\sum_{k=1}^{\infty}(a_k-3a_{k-1})x^k=1+\sum_{k=1}^{\infty}4^{k-1}x^k\\&=1+x\sum_{k=1}^{\infty}4^{k-1}x^{k-1}=1+x\sum_{k=0}^{\infty}4^k x^k=1+x\cdot\frac1{1-4x}=\frac{1-3x}{1-4x}.\end{aligned}
$$

<a id="b99"></a>

Thus G(x)(1 − 3x) = (1 − 3x)/(1 − 4x), so G(x) = 1/(1 − 4x). Therefore a<sub>k</sub> = 4<sup>k</sup>, from Table 1.

<a id="b100"></a>

<strong>38.</strong> Let $G(x)=\sum _{k=0}^\infty a_k x^k$. Then $xG(x)=\sum _{k=0}^\infty a_k x^{k+1}=\sum _{k=1}^\infty a_{k-1}x^k$ (by changing the name of the variable from k to k + 1), and $x^2G(x)=\sum _{k=0}^\infty a_kx^{k+2}=\sum _{k=2}^\infty a_{k-2}x^k$. Thus

[原题](dm-8-4.md#b320)

<a id="b101"></a>

$$
\begin{aligned}G(x)-xG(x)-2x^2G(x)&=\sum_{k=0}^{\infty} a_k x^k-\sum_{k=1}^{\infty} a_{k-1}x^k-\sum_{k=2}^{\infty} 2a_{k-2}x^k=a_0+a_1x-a_0x+\sum_{k=2}^{\infty} 2^k\cdot x^k\\&=4+8x+\frac1{1-2x}-1-2x=\frac{4-12x^2}{1-2x},\end{aligned}
$$

<a id="b102"></a>

because of the given recurrence relation, the initial conditions, Table 1, and algebra. Since the left-hand side of this equation factors as G(x)(1 − 2x)(1 + x), we have G(x) = (4 − 12x<sup>2</sup>)/((1 + x)(1 − 2x)<sup>2</sup>). At this point we must use partial fractions to break up the denominator. Setting

<a id="b103"></a>

$$
\frac{4-12x^2}{(1+x)(1-2x)^2}=\frac A{1+x}+\frac B{1-2x}+\frac C{(1-2x)^2},
$$

<a id="b104"></a>

multiplying through by the common denominator, and equating coefficients, we find that A = −8/9, B = 38/9, and C = 2/3. Thus

<a id="b105"></a>

$$
G(x)=\frac{-8/9}{1+x}+\frac{38/9}{1-2x}+\frac{2/3}{(1-2x)^2}=\sum_{k=0}^{\infty}\left(-\frac89(-1)^k+\frac{38}9\cdot2^k+\frac23(k+1)2^k\right)x^k
$$

<a id="b106"></a>

(from Table 1). Therefore a<sub>k</sub> = (−8/9)(−1)<sup>k</sup> + (38/9)2<sup>k</sup> + (2/3)(k + 1)2<sup>k</sup>. Incidentally, it would be wise to check our answers, either with a computer algebra package, or by computing the next term of the sequence from both the recurrence and the formula (here a<sub>2</sub> = 24 both ways).

<a id="b107"></a>

<strong>40.</strong> Let $G(x)=\sum _{k=0}^\infty a_k x^k$. Then $xG(x)=\sum _{k=0}^\infty a_k x^{k+1}=\sum _{k=1}^\infty a_{k-1}x^k$ (by changing the name of the variable from k to k + 1), and similarly $x^2G(x)=\sum _{k=0}^\infty a_kx^{k+2}=\sum _{k=2}^\infty a_{k-2}x^k$. Thus

[原题](dm-8-4.md#b322)

<a id="b108"></a>

$$
\begin{aligned}G(x)-2xG(x)-3x^2G(x)&=\sum_{k=0}^{\infty} a_k x^k-\sum_{k=1}^{\infty}2a_{k-1}x^k-\sum_{k=2}^{\infty}3a_{k-2}x^k=a_0+a_1x-2a_0x+\sum_{k=2}^{\infty}(4^k+6)\cdot x^k\\&=20+20x+\frac1{1-4x}+\frac6{1-x}-7-10x=13+10x+\frac1{1-4x}+\frac6{1-x}\\&=\frac{20-80x+2x^2+40x^3}{(1-4x)(1-x)},\end{aligned}
$$

<a id="b109"></a>

because of the given recurrence relation, the initial conditions, and Table 1. Since the left-hand side of this equation factors as G(x)(1 − 3x)(1 + x), we know that

<a id="b110"></a>

$$
G(x)=\frac{20-80x+2x^2+40x^3}{(1-4x)(1-x)(1+x)(1-3x)}.
$$

<a id="b111"></a>

At this point we must use partial fractions to break up the denominator. Setting this last expression equal to

<a id="b112"></a>

$$
\frac A{1-4x}+\frac B{1-x}+\frac C{1+x}+\frac D{1-3x},
$$

<a id="b113"></a>

multiplying through by the common denominator, and equating coefficients, we find that A = 16/5, B = −3/2, C = 31/20, and D = 67/4. Thus

<a id="b114"></a>

$$
G(x)=\frac{16/5}{1-4x}+\frac{-3/2}{1-x}+\frac{31/20}{1+x}+\frac{67/4}{1-3x}=\sum_{k=0}^{\infty}\left(\frac{16}5\cdot4^k-\frac32+\frac{31}{20}(-1)^k+\frac{67}4\cdot3^k\right)x^k
$$

<a id="b115"></a>

(from Table 1). Therefore a<sub>k</sub> = (16/5)4<sup>k</sup> − (3/2) + (31/20)(−1)<sup>k</sup> + (67/4)3<sup>k</sup>. We check our answer by computing the next term of the sequence from both the recurrence and the formula (here a<sub>2</sub> = 202 both ways). Alternatively, we ask <em>Maple</em> for the solution:

<a id="b116"></a>

```
rsolve({a(k)=2*a(k-1)+3*a(k-2)+4^k+6,a(0)=20,a(1)=60},a(k));
```

<a id="b117"></a>

<strong>42. a)</strong> By definition,

[原题](dm-8-4.md#b324)

<a id="b118"></a>

$$
\begin{aligned}\binom{-1/2}{n}&=\frac{(-1/2)(-3/2)(-5/2)\cdots(-(2n-1)/2)}{n!}\\&=(-1)^n\frac{1\cdot3\cdot5\cdots(2n-1)}{2^n\,n!}\\&=(-1)^n\frac{1\cdot3\cdot5\cdots(2n-1)}{2^n\,n!}\cdot\frac{2\cdot4\cdot6\cdot(2n)}{2^n\,n!}\\&=(-1)^n\frac{(2n)!}{n!\,n!\,4^n}\\&=(-1)^n\binom{2n}{n}\frac1{4^n}=\binom{2n}{n}\frac1{(-4)^n}\end{aligned}
$$

> 校注　第 42 题 (a) 第三行的偶数乘积漏了省略号，应为 2 · 4 · 6 ··· (2n) = 2ⁿn!，这样乘入的分数才等于 1。

<a id="b119"></a>

<strong>b)</strong> By the extended binomial theorem (Theorem 2), with −4x in place of x and u = −1/2, we have

<a id="b120"></a>

$$
(1-4x)^{-1/2}=\sum_{n=0}^{\infty}\binom{-1/2}{n}(-4x)^n=\sum_{n=0}^{\infty}\frac{\binom{2n}{n}}{(-4)^n}(-4x)^n=\sum_{n=0}^{\infty}\binom{2n}{n}x^n.
$$

<a id="b121"></a>

<strong>44.</strong> First we note, as the hint suggests, that (1 + x)<sup>n</sup> = (1 + x)(1 + x)<sup>n−1</sup> = (1 + x)<sup>n−1</sup> + x(1 + x)<sup>n−1</sup>. Expanding both sides of this equality using the binomial theorem, we have

[原题](dm-8-4.md#b335)

<a id="b122"></a>

$$
\begin{aligned}\sum_{r=0}^n C(n,r)x^r&=\sum_{r=0}^{n-1}C(n-1,r)x^r+\sum_{r=0}^{n-1}C(n-1,r)x^{r+1}\\&=\sum_{r=0}^{n-1}C(n-1,r)x^r+\sum_{r=1}^n C(n-1,r-1)x^r.\end{aligned}
$$

<a id="b123"></a>

Thus

<a id="b124"></a>

$$
1+\left(\sum_{r=1}^{n-1}C(n,r)x^r\right)+x^n=1+\left(\sum_{r=1}^{n-1}(C(n-1,r)+C(n-1,r-1))x^r\right)+x^n.
$$

<a id="b125"></a>

Comparing these two expressions, coefficient by coefficient, we see that C(n, r) must equal C(n−1, r) + C(n− 1, r − 1) for 1 ≤ r ≤ n − 1, as desired.

<a id="b126"></a>

<strong>46.</strong> Let $G(x)=\sum _{n=0}^\infty a_nx^n$ be the generating function for the sequence {a<sub>n</sub>}, where a<sub>n</sub> = 1<sup>2</sup> + 2<sup>2</sup> + 3<sup>2</sup> + · · · + n<sup>2</sup>.

[原题](dm-8-4.md#b337)

<a id="b127"></a>

<strong>a)</strong> We use the method of generating functions to solve the recurrence relation and initial condition that our sequence satisfies: a<sub>n</sub> = a<sub>n−1</sub> + n<sup>2</sup> with a<sub>0</sub> = 0 (as in, for example, Exercise 36):

<a id="b128"></a>

$$
G(x)-xG(x)=\sum_{n=0}^{\infty} a_n x^n-\sum_{n=1}^{\infty} a_{n-1}x^n=\sum_{n=0}^{\infty} n^2 x^n.
$$

<a id="b129"></a>

By Exercise 39, the generating function for {n<sup>2</sup>} is

<a id="b130"></a>

$$
\frac2{(1-x)^3}-\frac3{(1-x)^2}+\frac1{1-x}=\frac{x^2+x}{(1-x)^3},
$$

<a id="b131"></a>

so (1 − x)G(x) = (x<sup>2</sup> + x)/(1 − x)<sup>3</sup>. Dividing both sides by 1 − x gives the desired expression for G(x).

<a id="b132"></a>

<strong>b)</strong> We split the generating function we found for $G(x)=\sum _{n=0}^\infty a_nx^n$ into two pieces and use Table 1:

<a id="b133"></a>

$$
\begin{aligned}\frac{x^2}{(1-x)^4}+\frac{x}{(1-x)^4}&=\sum_{n=0}^{\infty} C(n+3,3)x^{n+2}+\sum_{n=0}^{\infty} C(n+3,3)x^{n+1}\\&=\sum_{n=0}^{\infty} C(n+1,3)x^n+\sum_{n=0}^{\infty} C(n+2,3)x^n\\&=\sum_{n=0}^{\infty}\frac{(n+1)n(n-1)+(n+2)(n+1)n}6x^n\\&=\sum_{n=0}^{\infty}\frac{n(n+1)(2n+1)}6x^n,\end{aligned}
$$

<a id="b134"></a>

as desired. (Note that we did not need to change the limits of summation in line 3 since C(1, 3) = C(2, 3) = 0.)

<a id="b135"></a>

<strong>48.</strong> We will make heavy use of the identity $\displaystyle e^x=\sum _{n=0}^\infty \frac1{n!}x^n$.

> 校注　第 48 题 a) 中间一式的求和号前多印了一个 2。取 x = 0，两端的值均为 1，按原式中间项则为 2。

[原题](dm-8-4.md#b349)

<a id="b136"></a>

<strong>a)</strong> $\displaystyle\sum _{n=0}^\infty \frac{(-2)^n}{n!}x^n=2\sum _{n=0}^\infty \frac1{n!}(-2x)^n=e^{-2x}$

<a id="b137"></a>

<strong>b)</strong> $\displaystyle\sum _{n=0}^\infty \frac{-1}{n!}x^n=-\sum _{n=0}^\infty \frac1{n!}x^n=-e^x$

<a id="b138"></a>

<strong>c)</strong> $\displaystyle\sum _{n=0}^\infty \frac n{n!}x^n=\sum _{n=1}^\infty \frac{x^n}{(n-1)!}=x\sum _{n=0}^\infty \frac{x^n}{n!}=xe^x$, by a change of variable. (This could also be done using calculus.)

<a id="b139"></a>

<strong>d)</strong> This generating function can be obtained either with calculus or without. To do it without calculus, write $\displaystyle\sum _{n=0}^\infty n(n-1)\frac{x^n}{n!}=\sum _{n=2}^\infty \frac{x^n}{(n-2)!}=x^2\sum _{n=0}^\infty \frac{x^n}{n!}=x^2e^x$, by a change of variable. To do it with calculus, start with $\displaystyle e^x=\sum _{n=0}^\infty \frac{x^n}{n!}$ and differentiate both sides twice to obtain $\displaystyle e^x=\sum _{n=0}^\infty \frac{n(n-1)}{n!}x^{n-2}=\frac1{x^2}\sum _{n=0}^\infty n(n-1)\frac{x^n}{n!}$. Therefore $\displaystyle \sum _{n=0}^\infty n(n-1)\frac{x^n}{n!}=x^2e^x$.

<a id="b140"></a>

<strong>e)</strong> This generating function can be obtained either with calculus or without. To do it without calculus, write

<a id="b141"></a>

$$
\sum_{n=0}^{\infty}\frac1{(n+1)(n+2)}\cdot\frac{x^n}{n!}=\sum_{n=0}^{\infty}\frac{x^n}{(n+2)!}=\frac1{x^2}\sum_{n=0}^{\infty}\frac{x^{n+2}}{(n+2)!}=\frac1{x^2}\sum_{n=2}^{\infty}\frac{x^n}{n!}=\frac1{x^2}(e^x-x-1).
$$

<a id="b142"></a>

To do it with calculus, integrate $\displaystyle e^s=\sum _{n=0}^\infty \frac{s^n}{n!}$ from 0 to t to obtain

<a id="b143"></a>

$$
e^t-1=\sum_{n=0}^{\infty}\frac{t^{n+1}}{n+1}\cdot\frac1{n!}.
$$

<a id="b144"></a>

Then differentiate again, from 0 to x, to obtain

<a id="b145"></a>

$$
e^x-x-1=\sum_{n=0}^{\infty}\frac{x^{n+2}}{(n+2)(n+1)n!}=x^2\sum_{n=0}^{\infty}\frac{x^n}{(n+2)(n+1)n!}.
$$

<a id="b146"></a>

Thus $\displaystyle \sum _{n=0}^\infty \frac1{(n+1)(n+2)}\cdot \frac{x^n}{n!}=(e^x-x-1)/x^2$.

<a id="b147"></a>

<strong>50.</strong> In many of these cases, it’s a matter of plugging the exponent of e into the generating function for e<sup>x</sup>. We let a<sub>n</sub> denote the n<sup>th</sup> term of the sequence whose generating function is given.

[原题](dm-8-4.md#b363)

<a id="b148"></a>

<strong>a)</strong> The generating function is $\displaystyle e^{3x}=\sum _{n=0}^\infty \frac{(3x)^n}{n!}=\sum _{n=0}^\infty 3^n\frac{x^n}{n!}$, so the sequence is a<sub>n</sub> = 3<sup>n</sup>.

<a id="b149"></a>

<strong>b)</strong> The generating function is $\displaystyle 2e^{-3x+1}=(2e)e^{-3x}=2e\sum _{n=0}^\infty \frac{(-3x)^n}{n!}=\sum _{n=0}^\infty (2e(-3)^n)\frac{x^n}{n!}$, so the sequence is a<sub>n</sub> = 2e(−3)<sup>n</sup>.

<a id="b150"></a>

<strong>c)</strong> The generating function is $\displaystyle e^{4x}+e^{-4x}=\sum _{n=0}^\infty \frac{(4x)^n}{n!}+\sum _{n=0}^\infty \frac{(-4x)^n}{n!}=\sum _{n=0}^\infty (4^n+(-4)^n)\frac{x^n}{n!}$, so the sequence is a<sub>n</sub> = 4<sup>n</sup> + (−4)<sup>n</sup>.

<a id="b151"></a>

<strong>d)</strong> The sequence whose exponential generating function is e<sup>3x</sup> is clearly {3<sup>n</sup>}, as in part (a). Since

<a id="b152"></a>

$$
1+2x=\frac1{0!}x^0+\frac2{1!}x^1+\sum_{n=2}^{\infty}\frac0{n!}x^n,
$$

<a id="b153"></a>

we know that a<sub>n</sub> = 3<sup>n</sup> for n ≥ 2, with a<sub>1</sub> = 3<sup>1</sup> + 2 = 5 and a<sub>0</sub> = 3<sup>0</sup> + 1 = 2.

<a id="b154"></a>

<strong>e)</strong> We know that

<a id="b155"></a>

$$
\frac1{1+x}=\sum_{n=0}^{\infty}(-1)^n x^n=\sum_{n=0}^{\infty}\frac{(-1)^n n!}{n!}x^n,
$$

<a id="b156"></a>

so the sequence for which 1/(1 + x) is the exponential generating function is {(−1)<sup>n</sup>n!}. Combining this with the rest of the function (where the generating function is just {1}), we have a<sub>n</sub> = 1 − (−1)<sup>n</sup>n!.

<a id="b157"></a>

<strong>f)</strong> Note that

<a id="b158"></a>

$$
xe^x=\sum_{n=0}^{\infty} x\cdot\frac{x^n}{n!}=\sum_{n=0}^{\infty}\frac{x^{n+1}}{n!}=\sum_{n=1}^{\infty}\frac{x^n}{(n-1)!}=\sum_{n=1}^{\infty} n\cdot\frac{x^n}{n!}=\sum_{n=0}^{\infty} n\cdot\frac{x^n}{n!}.
$$

<a id="b159"></a>

(We changed variable in the middle.) Therefore a<sub>n</sub> = n, as in Exercise 48c.

<a id="b160"></a>

<strong>g)</strong> First we note that

<a id="b161"></a>

$$
\begin{aligned}e^{x^3}=\sum_{n=0}^{\infty}\frac{(x^3)^n}{n!}&=1+\frac{x^3}{1!}+\frac{x^6}{2!}+\frac{x^9}{3!}+\cdots\\&=\frac{x^0}{0!}\cdot\frac{0!}{0!}+\frac{x^3}{3!}\cdot\frac{3!}{1!}+\frac{x^6}{6!}\cdot\frac{6!}{2!}+\frac{x^9}{9!}\cdot\frac{9!}{3!}+\cdots.\end{aligned}
$$

<a id="b162"></a>

Therefore we see that a<sub>n</sub> = 0 if n is not a multiple of 3, and a<sub>n</sub> = n!/(n/3)! if n is a multiple of 3.

<a id="b163"></a>

<strong>52. a)</strong> Since all 4<sup>n</sup> base-four strings of length n fall into one of the four categories counted by a<sub>n</sub>, b<sub>n</sub>, c<sub>n</sub>, and d<sub>n</sub>, obviously d<sub>n</sub> = 4<sup>n</sup> − a<sub>n</sub> − b<sub>n</sub> − c<sub>n</sub>. Next let’s see how a string of various types of length n + 1 can be obtained from a string of length n by adding one digit. To get a string of length n + 1 with an even number of 0s and an even number of 1s, we can take a string of length n with these same parities and append a 2 or a 3 (thus there are 2a<sub>n</sub> such strings of this type), or we can take a string of length n with an even number of 0s and an odd number of 1s and append a 1 (thus there are b<sub>n</sub> such strings of this type), or we can take a string of length n with an odd number of 0s and an even number of 1s and append a 0 (thus there are c<sub>n</sub> such strings of this type). Therefore we have a<sub>n+1</sub> = 2a<sub>n</sub> + b<sub>n</sub> + c<sub>n</sub>. In the same way we find that b<sub>n+1</sub> = 2b<sub>n</sub> + a<sub>n</sub> + d<sub>n</sub>, which equals b<sub>n</sub> − c<sub>n</sub> + 4<sup>n</sup> after substituting the identity with which we began this solution. Similarly, c<sub>n+1</sub> = 2c<sub>n</sub> + a<sub>n</sub> + d<sub>n</sub> = c<sub>n</sub> − b<sub>n</sub> + 4<sup>n</sup>.

[原题](dm-8-4.md#b375)

<a id="b164"></a>

<strong>b)</strong> The strings of length 1 are 0, 1, 2, and 3. So clearly a<sub>1</sub> = 2, b<sub>1</sub> = c<sub>1</sub> = 1, and d<sub>1</sub> = 0. (Note that 0 is an even number.) In fact we can also say that a<sub>0</sub> = 1 (the empty string) and b<sub>0</sub> = c<sub>0</sub> = d<sub>0</sub> = 0.

<a id="b165"></a>

<strong>c)</strong> We apply the recurrences from part (a) twice:

<a id="b166"></a>

|   |   |
| --- | --- |
| a<sub>2</sub> = 2 · 2 + 1 + 1 = 6 | a<sub>3</sub> = 2 · 6 + 4 + 4 = 20 |
| b<sub>2</sub> = 1 − 1 + 4 = 4 | b<sub>3</sub> = 4 + 16 − 4 = 16 |
| c<sub>2</sub> = 1 − 1 + 4 = 4 | c<sub>3</sub> = 4 + 16 − 4 = 16 |
| d<sub>2</sub> = 16 − 6 − 4 − 4 = 2 | d<sub>3</sub> = 64 − 20 − 16 − 16 = 12 |

<a id="b167"></a>

<strong>d)</strong> Before proceeding as the problem asks, we note a shortcut. By symmetry, b<sub>n</sub> must be the same as c<sub>n</sub>. Substituting this into our recurrences, we find immediately that b<sub>n</sub> = c<sub>n</sub> = 4<sup>n−1</sup> for n ≥ 1. Therefore a<sub>n</sub> = 2a<sub>n−1</sub> + 2 · 4<sup>n−2</sup>. This recurrence with the initial condition a<sub>1</sub> = 2 can easily be solved by the methods of either this section or [Section 8.2](dm-8-2.md) to give a<sub>n</sub> = 2<sup>n−1</sup> + 4<sup>n−1</sup>. But let’s proceed as instructed.

<a id="b168"></a>

Let A(x), B(x), and C(x) be the desired generating functions. Then $xA(x)=\sum _{n=0}^\infty a_n x^{n+1}=$ $\sum _{n=1}^\infty a_{n-1}x^n$ and similarly for B and C, so we have

<a id="b169"></a>

$$
A(x)-xB(x)-xC(x)-2xA(x)=\sum_{n=0}^{\infty} a_n x^n-\sum_{n=1}^{\infty} b_{n-1}x^n-\sum_{n=1}^{\infty} c_{n-1}x^n-\sum_{n=1}^{\infty}2a_{n-1}x^n=a_0=1.
$$

<a id="b170"></a>

Similarly,

<a id="b171"></a>

$$
\begin{aligned}B(x)-xB(x)+xC(x)&=\sum_{n=0}^{\infty} b_n x^n-\sum_{n=1}^{\infty} b_{n-1}x^n+\sum_{n=1}^{\infty} c_{n-1}x^n\\&=b_0+\sum_{n=1}^{\infty}4^{n-1}x^n=0+x\sum_{n=0}^{\infty}4^n x^n=\frac{x}{1-4x}.\end{aligned}
$$

<a id="b172"></a>

Obviously C satisfies the same equation. Therefore our system of three equations (suppressing the arguments on A, B, and C ) is

<a id="b173"></a>

$$
\begin{aligned}(1-2x)A-xB-xC&=1\\(1-x)B+xC&=\frac{x}{1-4x}\\xB+(1-x)C&=\frac{x}{1-4x}.\end{aligned}
$$

<a id="b174"></a>

<strong>e)</strong> Subtracting the third equation in part (d) from the second shows that B = C, and then plugging that back into the second equation immediately gives

<a id="b175"></a>

$$
B(x)=C(x)=\frac{x}{1-4x}.
$$

<a id="b176"></a>

Plugging these into the first equation yields

<a id="b177"></a>

$$
(1-2x)A-2x\cdot\frac{x}{1-4x}=1,
$$

<a id="b178"></a>

and solving for A gives us

<a id="b179"></a>

$$
A(x)=\frac{1-4x+2x^2}{(1-2x)(1-4x)}.
$$

<a id="b180"></a>

Now that we know the generating functions, we can recover the coefficients. For B and C (using Table 1) we immediately get a coefficient of 4<sup>n−1</sup> for all n ≥ 1, with b<sub>0</sub> = c<sub>0</sub> = 0. We rewrite A(x) using partial fractions as

<a id="b181"></a>

$$
A(x)=\frac14+\frac{1/2}{1-2x}+\frac{1/4}{1-4x},
$$

<a id="b182"></a>

so we have $a_n=\frac12\cdot 2^n+\frac14\cdot 4^n=2^{n-1}+4^{n-1}$ for n ≥ 1, with $a_0=\frac14+\frac12+\frac14=1$.

<a id="b183"></a>

<strong>54.</strong> To form a partition of n using only odd-sized parts, we must choose some 1s, some 3s, some 5s, and so on. The generating function for choosing 1s is

[原题](dm-8-4.md#b383)

<a id="b184"></a>

$$
1+x+x^2+x^3+\cdots=\frac1{1-x}
$$

<a id="b185"></a>

(the exponent gives the number so obtained). Similarly, the generating function for choosing 3s is

<a id="b186"></a>

$$
1+x^3+x^6+x^9+\cdots=\frac1{1-x^3}
$$

<a id="b187"></a>

(again the exponent gives the number so obtained). The other choices have analogous generating functions. Therefore the generating function for the entire problem, so that the coefficient of x<sup>n</sup> will give p<sub>o</sub>(n), the number of partitions of n into odd-sized part, is the infinite product

<a id="b188"></a>

$$
\frac1{1-x}\cdot\frac1{1-x^3}\cdot\frac1{1-x^5}\cdots.
$$

<a id="b189"></a>

<strong>56.</strong> We need to carefully organize our work so as not to miss any of the partitions. We start with largest-sized parts first in all cases. For n = 1, we have 1 = 1 as the only partition of either type, and so p<sub>o</sub>(1) = p<sub>d</sub>(1) = 1. For n = 2, we have 2 = 2 as the only partition into distinct parts, and 2 = 1 + 1 as the only partition into odd parts, so p<sub>o</sub>(1) = p<sub>d</sub>(1) = 1. For n = 3, we have 3 = 3 and 3 = 2 + 1 as the only partitions into distinct parts, and 3 = 3 and 3 = 1 + 1 + 1 as the only partitions into odd parts, so p<sub>o</sub>(1) = p<sub>d</sub>(1) = 2. For n = 4, we have 4 = 4 and 4 = 3 + 1 as the only partitions into distinct parts, and 4 = 3 + 1 and 4 = 1 + 1 + 1 + 1 as the only partitions into odd parts, so p<sub>o</sub>(1) = p<sub>d</sub>(1) = 2. For n = 5, we have 5 = 5, 5 = 4 + 1, and 5 = 3 + 2 as the only partitions into distinct parts, and 5 = 5, 5 = 3 + 1 + 1, and 5 = 1 + 1 + 1 + 1 + 1 as the only partitions into odd parts, so p<sub>o</sub>(1) = p<sub>d</sub>(1) = 3. For n = 6, we have 6 = 6, 6 = 5 + 1, 6 = 4 + 2, and 6 = 3 + 2 + 1 as the only partitions into distinct parts, and 6 = 5 + 1, 6 = 3 + 3, 6 = 3 + 1 + 1 + 1, and 6 = 1 + 1 + 1 + 1 + 1 + 1 as the only partitions into odd parts, so p<sub>o</sub>(1) = p<sub>d</sub>(1) = 4. For n = 7, we have 7 = 7, 7 = 6 + 1, 7 = 5 + 2, 7 = 4 + 3, and 7 = 4 + 2 + 1 as the only partitions into distinct parts, and 7 = 7, 7 = 5 + 1 + 1, 7 = 3 + 3 + 1, 7 = 3 + 1 + 1 + 1 + 1, and 7 = 1 + 1 + 1 + 1 + 1 + 1 + 1 as the only partitions into odd parts, so p<sub>o</sub>(1) = p<sub>d</sub>(1) = 5. Finally, for n = 8, we have 8 = 8, 8 = 7 + 1, 8 = 6 + 2, 8 = 5 + 3, 8 = 5 + 2 + 1, and 8 = 4 + 3 + 1 as the only partitions into distinct parts, and 8 = 7 + 1, 8 = 5 + 3 8 = 5 + 1 + 1 + 1, 8 = 3 + 3 + 1 + 1, 8 = 3 + 1 + 1 + 1 + 1 + 1, and 8 = 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 as the only partitions into odd parts, so p<sub>o</sub>(1) = p<sub>d</sub>(1) = 6. As we will prove in Exercise 57, it is no coincidence that these numbers all agree.

[原题](dm-8-4.md#b385)

<a id="b190"></a>

<strong>58.</strong> This is a very difficult problem. A solution can be found in <em>The Theory of Partitions</em> by George Andrews (Addison-Wesley, 1976), [Chapter 6](dm-6-intro.md).

[原题](dm-8-4.md#b387)

<a id="b191"></a>

<strong>60. a)</strong> In order to have the first success on the n<sup>th</sup> trial, where n ≥ 1, we must have n − 1 failures followed by a success. Therefore p(X = n) = q<sup>n−1</sup>p, where p is the probability of success and q = 1 − p is the probability of failure. Therefore the probability generating function is

[原题](dm-8-4.md#b394)

<a id="b192"></a>

$$
G(x)=\sum_{n=1}^{\infty} q^{n-1}px^n=px\sum_{n=1}^{\infty}(qx)^{n-1}=px\sum_{n=0}^{\infty}(qx)^n=\frac{px}{1-qx}.
$$

<a id="b193"></a>

<strong>b)</strong> By Exercise 59, E(X) is the derivative of G(x) at x = 1. Here we have

<a id="b194"></a>

$$
G'(x)=\frac p{(1-qx)^2},\quad\text{so}\quad G'(1)=\frac p{(1-q)^2}=\frac p{p^2}=\frac1p.
$$

<a id="b195"></a>

From the same exercise, we know that the variance is G<sup>′′</sup>(1) + G<sup>′</sup>(1) − G<sup>′</sup>(1)<sup>2</sup>; so we compute:

<a id="b196"></a>

$$
G''(x)=\frac{2pq}{(1-qx)^3},\quad\text{so}\quad G''(1)=\frac{2pq}{(1-q)^3}=\frac{2pq}{p^3}=\frac{2q}{p^2},
$$

<a id="b197"></a>

and therefore

<a id="b198"></a>

$$
V(X)=G''(1)+G'(1)-G'(1)^2=\frac{2q}{p^2}+\frac1p-\frac1{p^2}=\frac q{p^2}.
$$

<a id="b199"></a>

<strong>62.</strong> We start with the definition and then use the fact that the only way for the sum of two nonnegative integers to be k is for one of them to be i and the other to be k − i, for some i between 0 and k, inclusive. We then invoke independence, and finally the definition of multiplication of infinite series:

[原题](dm-8-4.md#b400)

<a id="b200"></a>

$$
\begin{aligned}G_{X+Y}(x)&=\sum_{k=0}^{\infty} p(X+Y=k)x^k\\&=\sum_{k=0}^{\infty}\left(\sum_{i=0}^k p(X=i\text{ and }Y=k-i)\right)x^k\\&=\sum_{k=0}^{\infty}\left(\sum_{i=0}^k p(X=i)\cdot p(Y=k-i)\right)x^k\\&=G_X(x)\cdot G_Y(x)\end{aligned}
$$
