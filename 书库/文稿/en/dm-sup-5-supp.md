# Supplementary Exercises for Chapter 5

原版第 26–36 页 · [中文](../zh/dm-sup-5-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> The proposition is true for n = 1, since 1<sup>3</sup> + 3<sup>3</sup> = 28 = 1(1 + 1)<sup>2</sup>(2 · 1<sup>2</sup> + 4 · 1 + 1). Assume the inductive hypothesis. Then

[原题](dm-5-review.md#b54)

<a id="b1"></a>

1<sup>3</sup> + 3<sup>3</sup> + · · · + (2n + 1)<sup>3</sup> + (2n + 3)<sup>3</sup> = (n + 1)<sup>2</sup>(2n<sup>2</sup> + 4n + 1) + (2n + 3)<sup>3</sup><br>= 2n<sup>4</sup> + 8n<sup>3</sup> + 11n<sup>2</sup> + 6n + 1 + 8n<sup>3</sup> + 36n<sup>2</sup> + 54n + 27<br>= 2n<sup>4</sup> + 16n<sup>3</sup> + 47n<sup>2</sup> + 60n + 28<br>= (n + 2)<sup>2</sup>(2n<sup>2</sup> + 8n + 7)<br>= (n + 2)<sup>2</sup>(2(n + 1)<sup>2</sup> + 4(n + 1) + 1) .

<a id="b2"></a>

<strong>4.</strong> Our proof is by induction, it being trivial for n = 1, since 1/3 = 1/3. Under the inductive hypothesis

[原题](dm-5-review.md#b56)

<a id="b3"></a>

$$
\begin{aligned}\frac1{1\cdot3}+\cdots+\frac1{(2n-1)(2n+1)}+\frac1{(2n+1)(2n+3)}&=\frac n{2n+1}+\frac1{(2n+1)(2n+3)}\\&=\frac1{2n+1}\left(n+\frac1{2n+3}\right)\\&=\frac1{2n+1}\left(\frac{2n^2+3n+1}{2n+3}\right)\\&=\frac1{2n+1}\left(\frac{(2n+1)(n+1)}{2n+3}\right)=\frac{n+1}{2n+3},\end{aligned}
$$

<a id="b4"></a>

as desired.

<a id="b5"></a>

<strong>6.</strong> We prove this statement by induction. The base case is n = 5, and indeed 5<sup>2</sup> + 5 = 30 &lt; 32 = 2<sup>5</sup>. Assuming the inductive hypothesis, we have (n + 1)<sup>2</sup> + (n + 1) = n<sup>2</sup> + 3n + 2 &lt; n<sup>2</sup> + 4n &lt; n<sup>2</sup> + n<sup>2</sup> = 2n<sup>2</sup> &lt; 2(n<sup>2</sup> + n), which is less than 2 · 2<sup>n</sup> by the inductive hypothesis, and this equals 2<sup>n+1</sup>, as desired.

[原题](dm-5-review.md#b62)

<a id="b6"></a>

<strong>8.</strong> We can let N = 16. We prove that n<sup>4</sup> &lt; 2<sup>n</sup> for all n &gt; N. The base case is n = 17, when 17<sup>4</sup> = 83521 &lt; 131072 = 2<sup>17</sup>. Assuming the inductive hypothesis, we have (n + 1)<sup>4</sup> = n<sup>4</sup> + 4n<sup>3</sup> + 6n<sup>2</sup> + 4n + 1 &lt; n<sup>4</sup> + 4n<sup>3</sup> + 6n<sup>3</sup> + 4n<sup>3</sup> + 2n<sup>3</sup> = n<sup>4</sup> + 16n<sup>3</sup> &lt; n<sup>4</sup> + n<sup>4</sup> = 2n<sup>4</sup>, which is less than 2·2<sup>n</sup> by the inductive hypothesis, and this equals 2<sup>n+1</sup>, as desired.

[原题](dm-5-review.md#b64)

<a id="b7"></a>

<strong>10.</strong> If n = 0 (base case), then the expression equals 0 + 1 + 8 = 9, which is divisible by 9. Assume that n<sup>3</sup> + (n + 1)<sup>3</sup> + (n + 2)<sup>3</sup> is divisible by 9. We must show that (n + 1)<sup>3</sup> + (n + 2)<sup>3</sup> + (n + 3)<sup>3</sup> is also divisible by 9. The difference of these two expressions is (n + 3)<sup>3</sup> − n<sup>3</sup> = 9n<sup>2</sup> + 27n + 27 = 9(n<sup>2</sup> + 3n + 3), a multiple of 9. Therefore since the first expression is divisible by 9, so is the second.

[原题](dm-5-review.md#b66)

<a id="b8"></a>

<strong>12.</strong> We want to prove that 64 divides 9<sup>n+1</sup> + 56n + 55 for every positive integer n. For n = 1 the expression equals 192 = 64 · 3. Assume the inductive hypothesis that 64 | 9<sup>n+1</sup> + 56n + 55 and consider 9<sup>n+2</sup> + 56(n + 1) + 55. We have 9<sup>n+2</sup> + 56(n + 1) + 55 = 9(9<sup>n+1</sup> + 56n + 55)−8·56n + 56−8·55 = 9(9<sup>n+1</sup> + 56n + 55)−64·7n−6·64. The first term is divisible by 64 by the inductive hypothesis, and the second and third terms are patently divisible by 64, so our proof by mathematical induction is complete.

[原题](dm-5-review.md#b68)

<a id="b9"></a>

<strong>14.</strong> The two parts are nearly identical, so we do only part (a). Part (b) is proved in the same way, substituting multiplication for addition throughout. The basis step is the tautology that if a<sub>1</sub> ≡ b<sub>1</sub> (mod m), then a<sub>1</sub> ≡ b<sub>1</sub> (mod m). Assume the inductive hypothesis. This tells us that $\displaystyle\sum _{j=1}^n a_j\equiv \sum _{j=1}^n b_j\pmod m$. Combining this fact with the fact that a<sub>n+1</sub> ≡ b<sub>n+1</sub> (mod m), we obtain the desired congruence, $\displaystyle\sum _{j=1}^{n+1}a_j\equiv \sum _{j=1}^{n+1}b_j\pmod m$ from [Theorem 5](dm-4-1.md#b60) in [Section 4.1](dm-4-1.md).

[原题](dm-5-review.md#b71)

<a id="b10"></a>

<strong>16.</strong> After some computation we conjecture that n + 6 &lt; (n<sup>2</sup> − 8n)/16 for all n ≥ 28. (We find that it is not true for smaller values of n.) For the basis step we have 28 + 6 = 34 and (28<sup>2</sup> − 8 · 28)/16 = 35, so the statement is true. Assume that the statement is true for n = k. Then since k &gt; 27 we have

[原题](dm-5-review.md#b76)

<a id="b11"></a>

|   |   |
| --- | --- |
| $\frac{(k+1)^2-8(k+1)}{16}=\frac{k^2-8k}{16}+\frac{2k-7}{16}>k+6+\frac{2k-7}{16}$ | by the inductive hypothesis |
| ${}>k+6+\frac{2\cdot27-7}{16}>k+6+2.9>(k+1)+6,$ |   |

<a id="b12"></a>

as desired.

<a id="b13"></a>

<strong>18.</strong> When n = 1, we are looking for the derivative of g(x) = e<sup>cx</sup>, which is ce<sup>cx</sup> by the chain rule, so the statement is true for n = 1. Assume that the statement is true for n = k, that is, the kth derivative is given by g<sup>(k)</sup> = c<sup>k</sup>e<sup>cx</sup>. Differentiating by the chain rule again (and remembering that c<sup>k</sup> is constant) gives us the (k + 1)st derivative: g<sup>(k+1)</sup> = c · c<sup>k</sup>e<sup>cx</sup> = c<sup>k+1</sup>e<sup>cx</sup>, as desired.

[原题](dm-5-review.md#b78)

<a id="b14"></a>

<strong>20.</strong> We look at the first few Fibonacci numbers to see if there is a pattern (all congruences are modulo 3): f<sub>0</sub> = 0, f<sub>1</sub> = 1, f<sub>2</sub> = 1, f<sub>3</sub> = 2, f<sub>4</sub> = 3 ≡ 0, f<sub>5</sub> = 5 ≡ 2, f<sub>6</sub> = 8 ≡ 2, f<sub>7</sub> = 13 ≡ 1, f<sub>8</sub> = 21 ≡ 0, f<sub>9</sub> = 34 ≡ 1. We may not see a pattern yet, but note that f<sub>8</sub> and f<sub>9</sub> are the same, modulo 3, as f<sub>0</sub> and f<sub>1</sub>. Therefore the sequence must continue to repeat from this point, since the recursive definition gives f<sub>n</sub> just in terms of n<sub>n−1</sub> and f<sub>n−2</sub>. In particular, f<sub>10</sub> ≡ f<sub>2</sub> = 1, f<sub>11</sub> ≡ f<sub>3</sub> = 2, and so on. Since the pattern has period 8, we can formulate our conjecture as follows:

[原题](dm-5-review.md#b80)

<a id="b15"></a>

f<sub>n</sub> ≡ 0 (mod 3) if n ≡ 0 or 4 (mod 8)<br>f<sub>n</sub> ≡ 1 (mod 3) if n ≡ 1, 2, or 7 (mod 8)<br>f<sub>n</sub> ≡ 2 (mod 3) if n ≡ 3, 5, or 6 (mod 8)

<a id="b16"></a>

To prove this by mathematical induction is tedious. There are two base cases, n = 0 and n = 1. The conjecture is certainly true in each of them, since 0 ≡ 0 (mod 8) and f<sub>0</sub> ≡ 0 (mod 3), and 1 ≡ 1 (mod 8) and f<sub>0</sub> ≡ 1 (mod 3). So we assume the inductive hypothesis and consider a given n + 1. There are eight cases to consider, depending on the value of (n + 1) <strong>mod</strong> 8. We will carry out one of them; the other seven cases are similar. If n + 1 ≡ 5 (mod 8), for example, then n − 1 and n are congruent to 3 and 4 modulo 8, respectively. By the inductive hypothesis, f<sub>n−1</sub> ≡ 2 (mod 3) and f<sub>n</sub> ≡ 0 (mod 3). Therefore f<sub>n+1</sub>, which is the sum of these two numbers, is equivalent to 2 + 0, or 2, modulo 3, as desired.

<a id="b17"></a>

<strong>22.</strong> There are two base cases: for n = 0 we have f<sub>0</sub> + f<sub>2</sub> = 0 + 1 = 1 = l<sub>1</sub>, and f<sub>1</sub> + f<sub>3</sub> = 1 + 2 = 3 = l<sub>2</sub>, as desired. Assume the inductive hypothesis, that f<sub>k</sub> + f<sub>k+2</sub> = l<sub>k+1</sub> for all k ≤ n (we are using strong induction here). Then f<sub>n+1</sub> + f<sub>n+3</sub> = f<sub>n</sub> + f<sub>n−1</sub> + f<sub>n+2</sub> + f<sub>n+1</sub> = (f<sub>n</sub> + f<sub>n+2</sub>) + (f<sub>n−1</sub> + f<sub>n+1</sub>) = l<sub>n+1</sub> + l<sub>n</sub> by the inductive hypothesis (with k = n and k = n − 1). This last expression equals l<sub>n+2</sub> = l<sub>(n+1)+1</sub>, however, by the definition of the Lucas numbers, as desired.

[原题](dm-5-review.md#b83)

<a id="b18"></a>

<strong>24.</strong> We follow the hint. Starting with the trivial identity

[原题](dm-5-review.md#b85)

<a id="b19"></a>

$$
\frac{m+n-1}n=\frac{m-1}n+1
$$

<a id="b20"></a>

and multiplying both sides by

<a id="b21"></a>

$$
\frac{m(m+1)\cdots(m+n-2)}{(n-1)!},
$$

<a id="b22"></a>

we obtain the identity given in the hint:

<a id="b23"></a>

$$
\frac{m(m+1)\cdots(m+n-1)}{n!}=\frac{(m-1)m(m+1)\cdots(m+n-2)}{n!}+\frac{m(m+1)\cdots(m+n-2)}{(n-1)!}.
$$

<a id="b24"></a>

Now we want to show that the product of any n consecutive positive integers is divisible by n!. We prove this by induction on n. The case n = 1 is clear, since every integer is divisible by 1!. Assume the inductive hypothesis, that the statement is true for n−1. To prove the statement for n, now, we will give a proof using induction on the starting point of the sequence of n consecutive positive integers. Call this starting point m. The basis step, m = 1, is again clear, since the product of the first n positive integers <em>is</em> n!. Assume the inductive hypothesis that the statement is true for m − 1. Note that we have two inductive hypotheses active here: the statement is true for n − 1, and the statement is true also for m − 1 and n. We are trying to prove the statement true for m and n. At this point we simply stare at the identity given above. The first term on the right-hand side is an integer by the inductive hypothesis about m − 1 and n. The second term on the right-hand side is an integer by the inductive hypothesis about n − 1. Therefore the expression is an integer. But the statement that the left-hand side is an integer is precisely what we wanted—that the product of the n positive integers starting with m is divisible by n!.

<a id="b25"></a>

<strong>26.</strong> The algebra gets very messy here, but the ideas are not advanced. We will use the following standard trigonometric identity, which is proved using the standard formulae for the sine and cosine of sums and differences:

[原题](dm-5-review.md#b87)

<a id="b26"></a>

$$
\cos A\sin B=\frac{\sin(A+B)-\sin(A-B)}2
$$

<a id="b27"></a>

The proof of the identity in this exercise is by induction, of course. The basis step (n = 1) is the true statement that

<a id="b28"></a>

$$
\cos x=\frac{\cos x\sin(x/2)}{\sin(x/2)}.
$$

<a id="b29"></a>

Assume the inductive hypothesis:

<a id="b30"></a>

$$
\sum_{j=1}^n\cos jx=\frac{\cos((n+1)x/2)\sin(nx/2)}{\sin(x/2)}
$$

<a id="b31"></a>

Now it is clear that the inductive step is equivalent to showing that adding the (n + 1)<sup>th</sup> term in the sum to the expression on the right-hand side of the last displayed equation yields the same expression with n + 1 substituted for n. In other words, we must show that

<a id="b32"></a>

$$
\cos(n+1)x+\frac{\cos((n+1)x/2)\sin(nx/2)}{\sin(x/2)}=\frac{\cos((n+2)x/2)\sin((n+1)x/2)}{\sin(x/2)},
$$

<a id="b33"></a>

which can be rewritten without fractions as

<a id="b34"></a>

sin(x/2) cos(n + 1)x + cos((n + 1)x/2) sin(nx/2) = cos((n + 2)x/2) sin((n + 1)x/2) .

<a id="b35"></a>

But this follows after a little calculation using the trigonometric identity displayed at the beginning of this solution, since both sides equal

<a id="b36"></a>

$$
\frac{\sin((2n+3)x/2)-\sin(x/2)}2.
$$

<a id="b37"></a>

<strong>28.</strong> We compute a few terms to get a feel for what is going on: $x_1=\sqrt 6\approx 2.45,\ x_2=\sqrt {\sqrt 6+6}\approx 2.91,\ x_3\approx 2.98$, and so on. The values seem to be approaching 3 from below in an increasing manner.

[原题](dm-5-review.md#b89)

<a id="b38"></a>

<strong>a)</strong> Clearly x<sub>0</sub> &lt; x<sub>1</sub>. Assume that x<sub>k−1</sub> &lt; x<sub>k</sub>. Then $x_k=\sqrt {x_{k-1}+6}<\sqrt {x_k+6}=x_{k+1}$, and the inductive step is proved.

<a id="b39"></a>

<strong>b)</strong> Since $\sqrt 6<\sqrt 9=3$, the basis step is proved. Assume that x<sub>k</sub> &lt; 3. Then $x_{k+1}=\sqrt {x_k+6}<\sqrt {3+6}=3$, and the inductive step is proved.

<a id="b40"></a>

<strong>c)</strong> By a result from mathematical analysis, an increasing bounded sequence converges to a limit. If we call this limit L, then we must have $L=\sqrt {L+6}$, by letting n → ∞ in the defining equation. Solving this equation for L yields L = 3. (The root L = −2 is extraneous, since L is positive.)

<a id="b41"></a>

<strong>30.</strong> We first prove that such an expression exists. The basis step will handle all n &lt; b. These cases are clear, because we can take k = 0 and a<sub>0</sub> = n. Assume the inductive hypothesis, that we can express all nonnegative integers less than n in this way, and consider an arbitrary n ≥ b. By the division algorithm ([Theorem 2](dm-4-1.md#b26) in [Section 4.1](dm-4-1.md)), we can write n as q · b + r, where 0 ≤ r &lt; b. By the inductive hypothesis, we can write q as a<sub>k</sub>b<sup>k</sup> + a<sub>k−1</sub>b<sup>k−1</sup> + · · · + a<sub>1</sub>b + a<sub>0</sub>. This means that n = (a<sub>k</sub>b<sup>k</sup> + a<sub>k−1</sub>b<sup>k−1</sup> + · · · + a<sub>1</sub>b + a<sub>0</sub>) · b + r = a<sub>k</sub>b<sup>k+1</sup> + a<sub>k−1</sub>b<sup>k</sup> + · · · + a<sub>1</sub>b<sup>2</sup> + a<sub>0</sub>b + r, and this is in the desired form.

[原题](dm-5-review.md#b95)

<a id="b42"></a>

For uniqueness, suppose that a<sub>k</sub>b<sup>k</sup> + a<sub>k−1</sub>b<sup>k−1</sup> + · · · + a<sub>1</sub>b + a<sub>0</sub> = c<sub>k</sub>b<sup>k</sup> + c<sub>k−1</sub>b<sup>k−1</sup> + · · · + c<sub>1</sub>b + c<sub>0</sub>, where we have added initial terms with zero coefficients if necessary so that each side has the same number of terms; thus we have 0 ≤ a<sub>i</sub> &lt; b and 0 ≤ c<sub>i</sub> &lt; b for all i. Subtracting the second expansion from both sides gives us (a<sub>k</sub> − c<sub>k</sub>)b<sup>k</sup> + (a<sub>k−1</sub> − c<sub>k−1</sub>)b<sup>k−1</sup> + · · · + (a<sub>1</sub> − c<sub>1</sub>)b + (a<sub>0</sub> − c<sub>0</sub>) = 0. If the two expressions are different, then there is a smallest integer j such that a<sub>j</sub> ≠ c<sub>j</sub>; that means that a<sub>i</sub> = c<sub>i</sub> for i = 0, 1, . . . , j − 1. Hence

<a id="b43"></a>

<math><msup><mi>b</mi><mi>j</mi></msup><mo stretchy="false">(</mo><mo stretchy="false">(</mo><msub><mi>a</mi><mi>k</mi></msub><mo lspace=".1em" rspace=".1em">−</mo><msub><mi>c</mi><mi>k</mi></msub><mo stretchy="false">)</mo><msup><mi>b</mi><mrow><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mi>j</mi></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><msub><mi>a</mi><mrow><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">−</mo><msub><mi>c</mi><mrow><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><mo stretchy="false">)</mo><msup><mi>b</mi><mrow><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mi>j</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo>⋯</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><msub><mi>a</mi><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">−</mo><msub><mi>c</mi><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo stretchy="false">)</mo><mi>b</mi></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><msub><mi>a</mi><mi>j</mi></msub><mo lspace=".1em" rspace=".1em">−</mo><msub><mi>c</mi><mi>j</mi></msub><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn><mo>,</mo></math>

<a id="b44"></a>

so

<a id="b45"></a>

(a<sub>k</sub> − c<sub>k</sub>)b<sup>k−j</sup> + (a<sub>k−1</sub> − c<sub>k−1</sub>)b<sup>k−j−1</sup> + · · · + (a<sub>j+1</sub> − c<sub>j+1</sub>)b + (a<sub>j</sub> − c<sub>j</sub>) = 0 .

<a id="b46"></a>

Solving for a<sub>j</sub> − c<sub>j</sub> we have

<a id="b47"></a>

$$
\begin{aligned}a_j-c_j&=(c_k-a_k)b^{k-j}+(c_{k-1}-a_{k-1})b^{k-j-1}+\cdots+(c_{j+1}-a_{j+1})b\\&=b\big((c_k-a_k)b^{k-j-1}+(c_{k-1}-a_{k-1})b^{k-j-2}+\cdots+(c_{j+1}-a_{j+1})\big).\end{aligned}
$$

<a id="b48"></a>

But this means that b divides a<sub>j</sub> − c<sub>j</sub>. Because both a<sub>j</sub> and c<sub>j</sub> are between 0 and b − 1, inclusive, this is possible only if a<sub>j</sub> = b<sub>j</sub>, a contradiction. Thus the expression is unique.

<a id="b49"></a>

<strong>32.</strong> For simplicity we will suppress the arguments (“(x)”) and just write f<sup>′</sup> for the derivative of f. We also assume, of course, that denominators are not zero. If n = 1 there is nothing to prove, and the n = 2 case is just an application of the product rule:

[原题](dm-5-review.md#b97)

<a id="b50"></a>

$$
\frac{(f_1 f_2)'}{f_1 f_2}=\frac{f_1'f_2+f_1f_2'}{f_1f_2}=\frac{f_1'}{f_1}+\frac{f_2'}{f_2}.
$$

<a id="b51"></a>

Assume the inductive hypothesis and consider the situation for n + 1:

<a id="b52"></a>

$$
\begin{aligned}\frac{(f_1f_2\cdots f_n f_{n+1})'}{f_1f_2\cdots f_n f_{n+1}}&=\frac{(f_1f_2\cdots f_n)'f_{n+1}+(f_1f_2\cdots f_n)f_{n+1}'}{(f_1f_2\cdots f_n)f_{n+1}}\\&=\frac{(f_1f_2\cdots f_n)'}{(f_1f_2\cdots f_n)}+\frac{f_{n+1}'}{f_{n+1}}\\&=\frac{f_1'}{f_1}+\frac{f_2'}{f_2}+\cdots+\frac{f_n'}{f_n}+\frac{f_{n+1}'}{f_{n+1}}.\end{aligned}
$$

<a id="b53"></a>

The first line followed from the product rule, the second line was algebra, and the third line followed from the inductive hypothesis.

<a id="b54"></a>

<strong>34.</strong> Call a coloring proper if no two regions that have an edge in common have a common color. For the basis step we can produce a proper coloring if there is only one line by coloring the half of the plane on one side of the line red and the other half blue. Assume that a proper coloring is possible with k lines. If we have k + 1 lines, remove one of the lines, properly color the configuration produced by the remaining lines, and then put the last line back. Reverse all the colors on one side of the last line. The resulting coloring will be proper.

[原题](dm-5-review.md#b101)

<a id="b55"></a>

<strong>36.</strong> It will be convenient to clear fractions by multiplying both sides by the product of all the x<sub>s</sub>’s; this makes the desired inequality

[原题](dm-5-review.md#b103)

<a id="b56"></a>

<math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mi>n</mi><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">≥</mo><mo stretchy="false">(</mo><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mn>2</mn></msub><msub><mi>x</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><msub><mi>x</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mi>n</mi></msub><msub><mi>x</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>.</mo></math>

<a id="b57"></a>

The basis step is

<a id="b58"></a>

$$
(x_1^2+1)(x_2^2+1)\ge(x_1x_2+1)(x_2x_1+1),
$$

<a id="b59"></a>

which after algebraic simplification and factoring becomes (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> ≥ 0 and therefore is correct. For the inductive step, we assume that the inequality is true for n and hope to prove

<a id="b60"></a>

<math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mi>n</mi><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">≥</mo><mo stretchy="false">(</mo><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mn>2</mn></msub><msub><mi>x</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><msub><mi>x</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mi>n</mi></msub><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow></msub><msub><mi>x</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>.</mo></math>

<a id="b61"></a>

Because of the cyclic form of this inequality, we can without loss of generality assume that x<sub>n+1</sub> is the largest (or tied for the largest) of all the given numbers. By the inductive hypothesis we have

<a id="b62"></a>

<math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mi>n</mi><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">≥</mo><mo stretchy="false">(</mo><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mn>2</mn></msub><msub><mi>x</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>⋯</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msub><msub><mi>x</mi><mi>n</mi></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msub><mi>x</mi><mi>n</mi></msub><msub><mi>x</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo stretchy="false">(</mo><msubsup><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>,</mo></math>

<a id="b63"></a>

so it suffices to show that

<a id="b64"></a>

$$
(x_nx_1+1)(x_{n+1}^2+1)\ge(x_nx_{n+1}+1)(x_{n+1}x_1+1).
$$

<a id="b65"></a>

But after algebraic simplification and factoring, this becomes (x<sub>n+1</sub> − x<sub>1</sub>)(x<sub>n+1</sub> − x<sub>n</sub>) ≥ 0, which is true by our assumption that x<sub>n+1</sub> is the largest number in the list.

<a id="b66"></a>

<strong>38.</strong> (It will be helpful for the reader to draw a diagram to help in following this proof.) We use induction on n, the number of cities, the result being trivial if n = 1 or n = 2. Assume the inductive hypothesis and suppose that we have a country with k + 1 cities, labeled c<sub>1</sub> through c<sub>k+1</sub>. Remove c<sub>k+1</sub> and apply the inductive hypothesis to find a city c that can be reached either directly or with one intermediate stop from each of the other cities among c<sub>1</sub> through c<sub>k</sub>. If the one-way road leads from c<sub>k+1</sub> to c, then we are done, so we can assume that the road leads from c to c<sub>k+1</sub>. If there are any one-way roads from c<sub>k+1</sub> to a city with a one-way road to c, then we are also done, so we can assume that each road between c<sub>k+1</sub> and a city with a one-way road to c leads from such a city to c<sub>k+1</sub>. Thus c and all the cities with a one-way road to c have a direct road to c<sub>k+1</sub>. All the remaining cities must have a one-way road from them to a city with a one-way road to c (that was part of the definition of c), and so they have paths of length 2 to c<sub>k+1</sub>, via some such city. Therefore c<sub>k+1</sub> satisfies the conditions of the problem, and the proof is complete.

[原题](dm-5-review.md#b107)

<a id="b67"></a>

<strong>40.</strong> We have to assume from the statement of the problem that all the cars get are equally efficient in terms of miles per gallon. We proceed by induction on n, the number of cars in the group. If n = 1, then the one car has enough fuel to complete the lap. Assume the inductive hypothesis that the statement is true for a group of k cars, and suppose we have a group of k + 1 cars. It helps to think of the cars as stationary, not moving yet. We claim that at least one car c in the group has enough fuel to reach the next car in the group. If this were not so, then the total amount of fuel in all the cars combined would not cover the full lap (think of each car as traveling as far as it can on its own fuel). So now pretend that the car d just ahead of car c is not present, and instead the fuel in that car is in c’s tank. By the inductive hypothesis (we still have the same total amount of fuel), some car in this situation can complete a lap by obtaining fuel from other cars as it travels around the track. Then this same car can complete the lap in the actual situation, because if and when it needs to move from the location of car c to the location of the car d, the amount of fuel it has available without d’s fuel that we are pretending c already has will be sufficient for it to reach d, at which time this extra fuel becomes available (because this car made it to c’s location and car c has enough fuel to reach d’s location).

[原题](dm-5-review.md#b109)

<a id="b68"></a>

<strong>42.</strong> The basis step is n = 3. Because the hypotenuse is the longest side of a right triangle, c &gt; a and c &gt; b. Therefore

[原题](dm-5-review.md#b112)

<a id="b69"></a>

c<sup>3</sup> = c · c<sup>2</sup> = c(a<sup>2</sup> + b<sup>2</sup>) = c · a<sup>2</sup> + c · b<sup>2</sup> &gt; a · a<sup>2</sup> + b · b<sup>2</sup> = a<sup>3</sup> + b<sup>3</sup> .

<a id="b70"></a>

For the inductive step,

<a id="b71"></a>

c<sup>k+1</sup> = c · c<sup>k</sup> &gt; c(a<sup>k</sup> + b<sup>k</sup>) = c · a<sup>k</sup> + c · b<sup>k</sup> &gt; a · a<sup>k</sup> + b · b<sup>k</sup> = a<sup>k+1</sup> + b<sup>k+1</sup> .

<a id="b72"></a>

One can also give a noninductive proof much along the same lines:

<a id="b73"></a>

c<sup>n</sup> = c<sup>2</sup> · c<sup>n−2</sup> = (a<sup>2</sup> + b<sup>2</sup>) · c<sup>n−2</sup> = a<sup>2</sup> · c<sup>n−2</sup> + b<sup>2</sup> · c<sup>n−2</sup> &gt; a<sup>2</sup> · a<sup>n−2</sup> + b<sup>2</sup> · b<sup>n−2</sup> = a<sup>n</sup> + b<sup>n</sup>

<a id="b74"></a>

<strong>44. a)</strong> The basis step is to prove the statement that this algorithm terminates for all fractions of the form 1/q. Since this fraction is already a unit fraction, there is nothing more to prove.

[原题](dm-5-review.md#b114)

<a id="b75"></a>

<strong>b)</strong> For the inductive step, assume that the algorithm terminates for all proper positive fractions with numerators smaller than p, suppose that we are starting with the proper positive fraction p/q, and suppose that the algorithm selects 1/n as the first step in the algorithm. Note that necessarily n &gt; 1. Therefore we can write p/q = p<sup>′</sup>/q<sup>′</sup> + 1/n. If p/q = 1/n, we are done, so assume that p/q &gt; 1/n. By finding a common denominator and subtracting, we see that we can take p<sup>′</sup> = np − q and q<sup>′</sup> = nq. We claim that p<sup>′</sup> &lt; p, which algebraically is easily seen to be equivalent to p/q &lt; 1/(n − 1), and this is true by the choice of n such that 1/n is the largest unit fraction not exceeding p/q. Therefore by the inductive hypothesis we can write p<sup>′</sup>/q<sup>′</sup> as the sum of distinct unit fractions with increasing denominators, and thereby have written p/q as the sum of unit fractions. The only thing left to check is that p<sup>′</sup>/q<sup>′</sup> &lt; 1/n, so that the algorithm will not try to choose 1/n again for p<sup>′</sup>/q<sup>′</sup>. But if this were not the case, then p/q ≥ 2/n, and combining this with the inequality p/q &lt; 1/(n−1) given above, we would have 2/n &lt; 1/(n−1), which would mean that n = 1, a contradiction.

<a id="b76"></a>

<strong>46.</strong> What we really need to show is that the definition “terminates” for every n. It is conceivable that trying to apply the definition gets us into some kind of infinite loop, using the second line; we need to show that this is not the case. We will give a very strange kind of proof by mathematical induction. First, following the hint, we will show that the definition tells us that M(n) = 91 for all positive integers n ≤ 101. We do this by backwards induction, starting with n = 101 and going down toward n = 1. There are 11 base cases: n = 101, 100, 99, . . . , 91. The first line of the definition tells us immediately that M(101) = 101 − 10 = 91. To compute M(100) we have

[原题](dm-5-review.md#b127)

<a id="b77"></a>

M(100) = M(M(100 + 11)) = M(M(111))<br>= M(111 − 10) = M(101) = 91 .

<a id="b78"></a>

The last equality came from the fact that we had already computed M(101). Similarly,

<a id="b79"></a>

M(99) = M(M(99 + 11)) = M(M(110))<br>= M(110 − 10) = M(100) = 91 ,

<a id="b80"></a>

and so on down to

<a id="b81"></a>

M(91) = M(M(91 + 11)) = M(M(102))<br>= M(102 − 10) = M(92) = 91 .

<a id="b82"></a>

In each case the final equality comes from the previously computed value. Now assume the inductive hypothesis, that M(k) = 91 for all k from n + 1 through 101 (i.e., if n + 1 ≤ k ≤ 101); we must prove that M(n) = 91, where n is some fixed positive integer less than 91. To compute M(n), we have

<a id="b83"></a>

M(n) = M(M(n + 11)) = M(91) = 91

<a id="b84"></a>

where the next to last equality comes from the fact that n + 11 is between n + 1 and 101. Thus we have proved that M(n) = 91 for all n ≤ 101. The first line of the definition takes care of values of n greater than 101, so the entire function is well-defined.

<a id="b85"></a>

<strong>48.</strong> We proceed by induction on n. The case n = 2 is just the definition of symmetric difference. Assume that the statement is true for n − 1; we must show that it is true for n. By definition R<sub>n</sub> = R<sub>n−1</sub> ⊕ A<sub>n</sub>. We must show that an element x is in R<sub>n</sub> if and only if it belongs to an odd number of the sets A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n</sub>. The inductive hypothesis tells us that x is in R<sub>n−1</sub> if and only if x belongs to an odd number of the sets A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n−1</sub>. There are four cases. Suppose first that x ∈ R<sub>n−1</sub> and x ∈ A<sub>n</sub>. Then x belongs to an odd number of the sets A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n−1</sub> and therefore belongs to an even number of the sets A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n</sub>; thus x ∉ R<sub>n</sub>, which is correct by the definition of ⊕. Next suppose that x ∈ R<sub>n−1</sub> and x ∉ A<sub>n</sub>. Then x belongs to an odd number of the sets A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n−1</sub> and therefore belongs to an odd number of the sets A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n</sub>; thus x ∈ R<sub>n</sub>, which is again correct by the definition of ⊕. For the third case, suppose that x ∉ R<sub>n−1</sub> and x ∈ A<sub>n</sub>. Then x belongs to an even number of the sets A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n−1</sub> and therefore belongs to an odd number of the sets A<sub>1</sub>, A<sub>2</sub>, . . . , A<sub>n</sub>; thus x ∈ R<sub>n</sub>, which is again correct by the definition of ⊕. The last case (x ∉ R<sub>n−1</sub> and x ∉ A<sub>n</sub>) is similar.

[原题](dm-5-review.md#b137)

<a id="b86"></a>

<strong>50.</strong> This problem is similar to and uses the result of [Exercise 62](dm-5-1.md#b381) in [Section 5.1](dm-5-1.md). The lemma we need is that if there are n planes meeting the stated conditions, then adding one more plane, which intersects the original figure in the manner described, results in the addition of (n<sup>2</sup> + n + 2)/2 new regions. The reason for this is that the pattern formed on the new plane by all the lines of intersection of this plane with the planes already present has, by [Exercise 62](dm-5-1.md#b381) in Section 5.1, (n<sup>2</sup> + n + 2)/2 regions; and each of these two-dimensional regions separates the three-dimensional region through which it passes into two three-dimensional regions. Therefore the proof by induction of the present exercise reduces to noting that one plane separates space into (1<sup>3</sup> + 5·1 + 6)/6 = 2 regions, and verifying the algebraic identity

[原题](dm-5-review.md#b139)

<a id="b87"></a>

$$
\frac{n^3+5n+6}6+\frac{n^2+n+2}2=\frac{(n+1)^3+5(n+1)+6}6.
$$

<a id="b88"></a>

<strong>52. a)</strong> This set is not well ordered, since the set itself has no least element (the negative integers get smaller and smaller).

[原题](dm-5-review.md#b141)

<a id="b89"></a>

<strong>b)</strong> This set is well ordered—the problem inherent in part (a) is not present here because the entire set has −99 as its least element. Every subset also has a least element.

<a id="b90"></a>

<strong>c)</strong> This set is not well ordered. The entire set, for example, has no least element, since the numbers of the form 1/n for n a positive integer get smaller and smaller.

<a id="b91"></a>

<strong>d)</strong> This set is well ordered. The situation is analogous to part (b).

<a id="b92"></a>

<strong>54.</strong> [Example 18](dm-4-3.md#b201) in [Section 4.3](dm-4-3.md) illustrated the generalized Euclidean algorithm for writing the greatest common divisor of two positive integers as a linear combination of these two integers (see also [Theorem 6](dm-4-3.md#b174) and [Example 17](dm-4-3.md#b184) in that section). We can use that algorithm, together with the result of Exercise 53, to solve this problem. For n = 1 there is nothing to do, since a<sub>1</sub> = a<sub>1</sub>, and we already have an algorithm for n = 2. For n &gt; 2, we can write gcd(a<sub>n−1</sub>, a<sub>n</sub>) as a linear combination of a<sub>n−1</sub> and a<sub>n</sub>, say as

[原题](dm-5-review.md#b148)

<a id="b93"></a>

gcd(a<sub>n−1</sub>, a<sub>n</sub>) = c<sub>n−1</sub>a<sub>n−1</sub> + c<sub>n</sub>a<sub>n</sub> .

<a id="b94"></a>

Then we apply the algorithm recursively to the numbers a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n−2</sub>, gcd(a<sub>n−1</sub>, a<sub>n</sub>). This gives us the following equation:

<a id="b95"></a>

gcd(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n−2</sub>, gcd(a<sub>n−1</sub>, a<sub>n</sub>)) = c<sub>1</sub>a<sub>1</sub> + c<sub>2</sub>a<sub>2</sub> + · · · + c<sub>n−2</sub>a<sub>n−2</sub> + Q · gcd(a<sub>n−1</sub>, a<sub>n</sub>)

<a id="b96"></a>

Plugging in from the previous display, we have the desired linear combination:

<a id="b97"></a>

gcd(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>) = gcd(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n−2</sub>, gcd(a<sub>n−1</sub>, a<sub>n</sub>))<br>= c<sub>1</sub>a<sub>1</sub> + c<sub>2</sub>a<sub>2</sub> + · · · + c<sub>n−2</sub>a<sub>n−2</sub> + Q(c<sub>n−1</sub>a<sub>n−1</sub> + c<sub>n</sub>a<sub>n</sub>)<br>= c<sub>1</sub>a<sub>1</sub> + c<sub>2</sub>a<sub>2</sub> + · · · + c<sub>n−2</sub>a<sub>n−2</sub> + Qc<sub>n−1</sub>a<sub>n−1</sub> + Qc<sub>n</sub>a<sub>n</sub>

<a id="b98"></a>

<strong>56.</strong> The following definition works. The empty string is in the set, and if x and y are in the set, then so are xy, 1x00, 00x1, and 0x1y0. One way to see this is to think of graphing, for a string in this set, the quantity (number of 0’s) − 2 · (number of 1’s) as a function of the position in the string. This graph must start and end at the horizontal axis. If it contains another point on the axis, then we can split the string into xy where x and y are both in the set. If the graph stays above the axis, then the string must be of the form 00x1, and if it stays below the axis, then it must be of the form 1x00. The only other case is that in which the graph crosses the axis at a 1 in the string, without landing on the axis. In this case, the string must look like 0x1y0.

[原题](dm-5-review.md#b150)

<a id="b99"></a>

<strong>58. a)</strong> The set contains three strings of length 3, and each of them gives us four more strings of length 6, using the fourth through seventh rules, except that there is a bit of overlap, so that in fact there are only 13 strings in all. The strings are abc, bac, acb, abcabc, ababcc, aabcbc, abcbac, abbacc, abacbc, bacabc, abcacb, aacbbc, and acbabc.

[原题](dm-5-review.md#b154)

<a id="b100"></a>

<strong>b)</strong> We prove this by induction on the length of the string. The basis step is vacuously true, since there are no strings in the set of length 0 (and it is trivially true anyway, since 0 is a multiple of 3). Assume the inductive hypothesis that the statement is true for shorter strings, and let y be a string in S. If y ∈ S by one of the first three rules, then y has length 3. If y ∈ S by one of the last four rules, then the length of y is equal to 3 plus the length of x. By the inductive hypothesis, the length of x is a multiple of 3, so the length of y is also a multiple of 3.

<a id="b101"></a>

<strong>60.</strong> By applying the recursive rules we get the following list: ((())), (()()), ()()(), ()(()), (())().

[原题](dm-5-review.md#b162)

<a id="b102"></a>

<strong>62.</strong> We use induction on the length of the string x of balanced parentheses. If x = λ, then the statement is true since 0 = 0. Otherwise x = (a) or x = ab, where a and b are shorter balanced strings of parentheses. In the first case, the number of parentheses of each type in x is one more than the corresponding number in a, so by the inductive hypothesis these numbers are equal. In the second case, the number of parentheses of each type in x is the sum of the corresponding numbers in a and b, so again by the inductive hypothesis these numbers are equal.

[原题](dm-5-review.md#b164)

<a id="b103"></a>

<strong>64.</strong> We prove the “only if” part by induction on the length of the balanced string w. If w = λ, then there is nothing to prove. If w = (x), then we have by the inductive hypothesis that N(x) = 0 and that N(a) ≥ 0 if a is a prefix of x. Then N(w) = 1 + 0 + (−1) = 0; and N(b) ≥ 1 ≥ 0 if b is a nonempty prefix of w, since b = (a. If w = xy, then we have by the inductive hypothesis that N(x) = N(y) = 0; and N(a) ≥ 0 if a is a prefix of x or y. Then N(w) = 0 + 0 = 0; and N(b) ≥ 0 if b is a prefix of w, since either b is a prefix of x or b = xa where a is a prefix of y.

[原题](dm-5-review.md#b172)

<a id="b104"></a>

We also prove the “if” part by induction on the length of the string w. Suppose that w satisfies the condition. If w = λ, then w ∈ B. Otherwise w must begin with a parenthesis, and it must be a left parenthesis, since otherwise the prefix of length 1 would give us $N\bigl()\bigr)=-1$. Now there are two cases: either w = ab, where N(a) = N(b) = 0 and a ≠ λ ≠ b, or not. If so, then a and b are balanced strings of parentheses by the inductive hypothesis (noting that prefixes of a are prefixes of w, and prefixes of b are a followed by prefixes of w), so w is balanced by the recursive definition of the set of balanced strings. In the other case, N(u) ≥ 1 for all nonempty prefixes u of w, other than w itself. Thus w must end with a right parenthesis to make N(w) = 0. So w = (x), and N(x) = 0. Furthermore N(u) ≥ 0 for every prefix u of x, since if N(u) dipped to −1, then $N\bigl((u\bigr)=0$ and we would be in the first case. Therefore by the inductive hypothesis x is balanced, and so by the definition of balanced strings w is balanced, as desired.

<a id="b105"></a>

<strong>66.</strong> We copy the definition into an algorithm.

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

<strong>68.</strong> To prove that a recursive program is correct, we need to check that it works correctly for the base case, and that it works correctly for the inductive step under the inductive assumption that it works correctly on its recursive call. To apply this rule of inference to [Algorithm 1](dm-5-4.md#b10) in [Section 5.4](dm-5-4.md), we reason as follows. The base case is n = 1. In that case the <strong>then</strong> clause is executed, and not the <strong>else</strong> clause, and so the procedure gives the correct value, namely 1. Now assume that the procedure works correctly for n − 1, and we want to show that it gives the correct value for the input n, where n &gt; 1. In this case, the <strong>else</strong> clause is executed, and not the <strong>then</strong> clause, so the procedure gives us n times whatever the procedure gives for input n − 1. By the inductive hypothesis, we know that this latter value is (n − 1)!. Therefore the procedure gives n · (n − 1)!, which by definition is equal to n!, exactly as we wished.

[原题](dm-5-review.md#b176)

<a id="b108"></a>

<strong>70.</strong> We apply the definition:

[原题](dm-5-review.md#b179)

<a id="b109"></a>

a(0) = 0<br>a(1) = 1 − a(a(0)) = 1 − a(0) = 1 − 0 = 1<br>a(2) = 2 − a(a(1)) = 2 − a(1) = 2 − 1 = 1<br>a(3) = 3 − a(a(2)) = 3 − a(1) = 3 − 1 = 2<br>a(4) = 4 − a(a(3)) = 4 − a(2) = 4 − 1 = 3<br>a(5) = 5 − a(a(4)) = 5 − a(3) = 5 − 2 = 3<br>a(6) = 6 − a(a(5)) = 6 − a(3) = 6 − 2 = 4<br>a(7) = 7 − a(a(6)) = 7 − a(4) = 7 − 3 = 4<br>a(8) = 8 − a(a(7)) = 8 − a(4) = 8 − 3 = 5<br>a(9) = 9 − a(a(8)) = 9 − a(5) = 9 − 3 = 6

<a id="b110"></a>

<strong>72.</strong> We follow the hint. First note that by algebra, µ<sup>2</sup> = 1 − µ, and that µ ≈ 0.618. Therefore we have (µn − ⌊µn⌋) + (µ<sup>2</sup>n − ⌊µ<sup>2</sup>n⌋) = µn − ⌊µn⌋ + (1 − µ)n − ⌊(1 − µ)n⌋ = µn − ⌊µn⌋ + n − µn − ⌊n − µn⌋ = µn−⌊µn⌋+n−µn−n−⌊−µn⌋ = −⌊µn⌋−(−⌈µn⌉) = −⌊µn⌋+⌈µn⌉ = 1, since µn is irrational and therefore not an integer. (We used here some of the properties of the floor and ceiling function from [Table 1](dm-2-3.md#b159) in [Section 2.3](dm-2-3.md).) Next, continuing with the hint, suppose that 0 ≤ α &lt; 1 − µ, and consider ⌊(1 + µ)(1 − α)⌋ + ⌊α + µ⌋. The second floor term is 0, since α &lt; 1−µ. The product (1 + µ)(1−α) is greater than (1 + µ)µ = µ + µ<sup>2</sup> = 1 and less than (1 + 1 − α)(1 − α) &lt; 2 · 1 = 2, so the whole sum equals 1, as desired. For the other case, suppose that 1 − µ &lt; α &lt; 1, and again consider ⌊(1 + µ)(1 − α)⌋ + ⌊α + µ⌋. Here α + µ is between 1 and 2, and (1 + µ)(1 − α) &lt; 1, so again the sum is 1.

[原题](dm-5-review.md#b181)

<a id="b111"></a>

The rest of the proof is pretty messy algebra. Since we already know from Exercise 71 that the function a(n) is well-defined by the recurrence a(n) = n − a(a(n − 1)) for all n ≥ 1 and initial condition a(0) = 0, it suffices to prove that ⌊(n + 1)µ⌋ satisfies these equations. It clearly satisfies the second, since 0 &lt; µ &lt; 1. Thus we must show that ⌊(n + 1)µ⌋ = n − ⌊(⌊nµ⌋ + 1)µ⌋ for all n ≥ 1. Let α = nµ − ⌊nµ⌋; then 0 ≤ α &lt; 1, and α ≠ 1 − µ, since µ is irrational. First consider ⌊(⌊nµ⌋ + 1)µ⌋. It equals ⌊µ(1 + µn − α)⌋ = ⌊µ + µ<sup>2</sup>n − αµ⌋ = ⌊µ + 1 − α + ⌊µ<sup>2</sup>n⌋ − αµ⌋ by the first fact proved above. Since ⌊µ<sup>2</sup>n⌋ is an integer, this equals ⌊µ<sup>2</sup>n⌋ + ⌊µ + 1 − α − αµ⌋ = ⌊µ<sup>2</sup>n⌋ + ⌊(1 + µ)(1 − α)⌋ = µ<sup>2</sup>n − 1 + α + ⌊(1 + µ)(1 − α)⌋. Next consider ⌊(n + 1)µ⌋. It equals ⌊µn + µ⌋ = ⌊⌊µn⌋ + α + µ⌋ = ⌊µn⌋ + ⌊α + µ⌋ = µn − α + ⌊α + µ⌋. Putting these together we have ⌊(⌊nµ⌋ + 1)µ⌋ + ⌊(n + 1)µ⌋ − n = µ<sup>2</sup>n − 1 + α + ⌊(1 + µ)(1 − α)⌋ + µn − α + ⌊α + µ⌋ − n = (µ<sup>2</sup> + µ − 1)n − 1 + ⌊(1 + µ)(1 − α)⌋ + ⌊α + µ⌋, which equals 0 − 1 + 1 = 0 by the definition of µ and the second fact proved above. This is equivalent to what we wanted.

<a id="b112"></a>

<strong>74. a)</strong> We apply the definition:

[原题](dm-5-review.md#b183)

<a id="b113"></a>

a(0) = 0<br>a(1) = 1 − a(a(a(0))) = 1 − a(a(0)) = 1 − a(0) = 1 − 0 = 1<br>a(2) = 2 − a(a(a(1))) = 2 − a(a(1)) = 2 − a(1) = 2 − 1 = 1<br>a(3) = 3 − a(a(a(2))) = 3 − a(a(1)) = 3 − a(1) = 3 − 1 = 2<br>a(4) = 4 − a(a(a(3))) = 4 − a(a(2)) = 4 − a(1) = 4 − 1 = 3<br>a(5) = 5 − a(a(a(4))) = 5 − a(a(3)) = 5 − a(2) = 5 − 1 = 4<br>a(6) = 6 − a(a(a(5))) = 6 − a(a(4)) = 6 − a(3) = 6 − 2 = 4<br>a(7) = 7 − a(a(a(6))) = 7 − a(a(4)) = 7 − a(3) = 7 − 2 = 5<br>a(8) = 8 − a(a(a(7))) = 8 − a(a(5)) = 8 − a(4) = 8 − 3 = 5<br>a(9) = 9 − a(a(a(8))) = 9 − a(a(5)) = 9 − a(4) = 9 − 3 = 6

<a id="b114"></a>

<strong>b)</strong> We apply the definition:

<a id="b115"></a>

a(0) = 0<br>a(1) = 1 − a(a(a(a(0)))) = 1 − a(a(a(0))) = 1 − a(a(0)) = 1 − a(0) = 1 − 0 = 1<br>a(2) = 2 − a(a(a(a(1)))) = 2 − a(a(a(1))) = 2 − a(a(1)) = 2 − a(1) = 2 − 1 = 1<br>a(3) = 3 − a(a(a(a(2)))) = 3 − a(a(a(1))) = 3 − a(a(1)) = 3 − a(1) = 3 − 1 = 2<br>a(4) = 4 − a(a(a(a(3)))) = 4 − a(a(a(2))) = 4 − a(a(1)) = 4 − a(1) = 4 − 1 = 3<br>a(5) = 5 − a(a(a(a(4)))) = 5 − a(a(a(3))) = 5 − a(a(2)) = 5 − a(1) = 5 − 1 = 4<br>a(6) = 6 − a(a(a(a(5)))) = 6 − a(a(a(4))) = 6 − a(a(3)) = 6 − a(2) = 6 − 1 = 5<br>a(7) = 7 − a(a(a(a(6)))) = 7 − a(a(a(5))) = 7 − a(a(4)) = 7 − a(3) = 7 − 2 = 5<br>a(8) = 8 − a(a(a(a(7)))) = 8 − a(a(a(5))) = 8 − a(a(4)) = 8 − a(3) = 8 − 2 = 6<br>a(9) = 9 − a(a(a(a(8)))) = 9 − a(a(a(6))) = 9 − a(a(5)) = 9 − a(4) = 9 − 3 = 6

<a id="b116"></a>

<strong>c)</strong> We apply the definition:

<a id="b117"></a>

a(1) = 1

<a id="b118"></a>

a(2) = 1<br>a(3) = a(3 − a(2)) + a(3 − a(1)) = a(3 − 1) + a(3 − 1) = a(2) + a(2) = 1 + 1 = 2<br>a(4) = a(4 − a(3)) + a(4 − a(2)) = a(4 − 2) + a(4 − 1) = a(2) + a(3) = 1 + 2 = 3<br>a(5) = a(5 − a(4)) + a(5 − a(3)) = a(5 − 3) + a(5 − 2) = a(2) + a(3) = 1 + 2 = 3<br>a(6) = a(6 − a(5)) + a(6 − a(4)) = a(6 − 3) + a(6 − 3) = a(3) + a(3) = 2 + 2 = 4<br>a(7) = a(7 − a(6)) + a(7 − a(5)) = a(7 − 4) + a(7 − 3) = a(3) + a(4) = 2 + 3 = 5<br>a(8) = a(8 − a(7)) + a(8 − a(6)) = a(8 − 5) + a(8 − 4) = a(3) + a(4) = 2 + 3 = 5<br>a(9) = a(9 − a(8)) + a(9 − a(7)) = a(9 − 5) + a(9 − 5) = a(4) + a(4) = 3 + 3 = 6<br>a(10) = a(10 − a(9)) + a(10 − a(8)) = a(10 − 6) + a(10 − 5) = a(4) + a(5) = 3 + 3 = 6

<a id="b119"></a>

<strong>76.</strong> The first term a<sub>1</sub> tells how many 1’s there are. If a<sub>1</sub> ≥ 2, then the sequence would not be nondecreasing, since a 1 would follow this 2. Therefore a<sub>1</sub> = 1. This tells us that there is one 1, so the next term must be at least 2. By the same reasoning as before, a<sub>2</sub> can’t be 3 or larger, so a<sub>2</sub> = 2. This tells us that there are two 2’s, and they must all come together since the sequence is nondecreasing. So a<sub>3</sub> = 2 as well. But now we know that there are two 3’s, and of course they must come next. We continue in this way and obtain the first 20 terms:

[原题](dm-5-review.md#b189)

<a id="b120"></a>

1, 2, 2, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 6, 7, 7, 7, 7, 8
