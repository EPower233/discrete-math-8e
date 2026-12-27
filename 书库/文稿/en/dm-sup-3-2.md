# 3.2 The Growth of Functions

原版第 8–13 页 · [中文](../zh/dm-sup-3-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> Note that the choices of C and k are not unique.

[原题](dm-3-2.md#b185)

<a id="b1"></a>

<strong>a)</strong> Yes, since 17x + 11 ≤ 17x + x = 18x ≤ 18x<sup>2</sup> for all x &gt; 11. The witnesses are C = 18 and k = 11.

<a id="b2"></a>

<strong>b)</strong> Yes, since x<sup>2</sup> + 1000 ≤ x<sup>2</sup> + x<sup>2</sup> = 2x<sup>2</sup> for all $x>\sqrt {1000}$. The witnesses are C = 2 and $k=\sqrt {1000}$.

<a id="b3"></a>

<strong>c)</strong> Yes, since x log x ≤ x · x = x<sup>2</sup> for all x in the domain of the function. (The fact that log x &lt; x for all x follows from the fact that x &lt; 2<sup>x</sup> for all x, which can be seen by looking at the graphs of these two functions.) The witnesses are C = 1 and k = 0.

<a id="b4"></a>

<strong>d)</strong> No. If there were a constant C such that x<sup>4</sup>/2 ≤ Cx<sup>2</sup> for sufficiently large x, then we would have C ≥ x<sup>2</sup>/2. This is clearly impossible for a constant to satisfy.

<a id="b5"></a>

<strong>e)</strong> No. If 2<sup>x</sup> were O(x<sup>2</sup>), then the fraction 2<sup>x</sup>/x<sup>2</sup> would have to be bounded above by some constant C. It can be shown that in fact 2<sup>x</sup> &gt; x<sup>3</sup> for all x ≥ 10 (using mathematical induction—see [Section 5.1](dm-5-1.md)—or calculus), so 2<sup>x</sup>/x<sup>2</sup> ≥ x<sup>3</sup>/x<sup>2</sup> = x for large x, which is certainly not less than or equal to C.

<a id="b6"></a>

<strong>f)</strong> Yes, since ⌊x⌋⌈x⌉ ≤ x(x + 1) ≤ x · 2x = 2x<sup>2</sup> for all x &gt; 1. The witnesses are C = 2 and k = 1.

<a id="b7"></a>

<strong>4.</strong> If x &gt; 5, then 2<sup>x</sup> + 17 ≤ 2<sup>x</sup> + 2<sup>x</sup> = 2 · 2<sup>x</sup> ≤ 2 · 3<sup>x</sup>. This shows that 2<sup>x</sup> + 17 is O(3<sup>x</sup>) (the witnesses are C = 2 and k = 5).

[原题](dm-3-2.md#b193)

<a id="b8"></a>

<strong>6.</strong> We can use the following inequalities, valid for all x &gt; 1 (note that making the denominator of a fraction smaller makes the fraction larger).

[原题](dm-3-2.md#b195)

<a id="b9"></a>

$$
\frac{x^3+2x}{2x+1}\le\frac{x^3+2x^3}{2x}=\frac32x^2
$$

<a id="b10"></a>

This proves the desired statement, with witnesses k = 1 and C = 3/2.

<a id="b11"></a>

<strong>8. a)</strong> Since x<sup>3</sup> log x is not O(x<sup>3</sup>) (because the log x factor grows without bound as x increases), n = 3 is too small. On the other hand, certainly log x grows more slowly than x, so 2x<sup>2</sup> + x<sup>3</sup> log x ≤ 2x<sup>4</sup> + x<sup>4</sup> = 3x<sup>4</sup>. Therefore n = 4 is the answer, with C = 3 and k = 0.

[原题](dm-3-2.md#b201)

<a id="b12"></a>

<strong>b)</strong> The (log x)<sup>4</sup> is insignificant compared to the x<sup>5</sup> term, so the answer is n = 5. Formally we can take C = 4 and k = 1 as witnesses.

<a id="b13"></a>

<strong>c)</strong> For large x, this fraction is fairly close to 1. (This can be seen by dividing numerator and denominator by x<sup>4</sup>.) Therefore we can take n = 0; in other words, this function is O(x<sup>0</sup>) = O(1). Note that n = −1 will not do, since a number close to 1 is not less than a constant times n<sup>−1</sup> for large n. Formally we can write f(x) ≤ 3x<sup>4</sup>/x<sup>4</sup> = 3 for all x &gt; 1, so witnesses are C = 3 and k = 1.

<a id="b14"></a>

<strong>d)</strong> This is similar to the previous part, but this time n = −1 will do, since for large x, f(x) ≈ 1/x. Formally we can write f(x) ≤ 6x<sup>3</sup>/x<sup>3</sup> = 6 for all x &gt; 1, so witnesses are C = 6 and k = 1.

<a id="b15"></a>

<strong>10.</strong> Since x<sup>3</sup> ≤ x<sup>4</sup> for all x &gt; 1, we know that x<sup>3</sup> is O(x<sup>4</sup>) (witnesses C = 1 and k = 1). On the other hand, if x<sup>4</sup> ≤ Cx<sup>3</sup>, then (dividing by x<sup>3</sup>) x ≤ C. Since this latter condition cannot hold for all large x, no matter what the value of the constant C, we conclude that x<sup>4</sup> is not O(x<sup>3</sup>).

[原题](dm-3-2.md#b207)

<a id="b16"></a>

<strong>12.</strong> We showed that x log x is O(x<sup>2</sup>) in Exercise 2c. To show that x<sup>2</sup> is not O(x log x) it is enough to show that x<sup>2</sup>/(x log x) is unbounded. This is the same as showing that x/ log x is unbounded. First let us note that $\log x<\sqrt x$ for all x &gt; 16. This can be seen by looking at the graphs of these functions, or by calculus. Therefore the fraction x/ log x is greater than $x/\sqrt x=\sqrt x$ for all x &gt; 16, and this clearly is not bounded.

[原题](dm-3-2.md#b209)

<a id="b17"></a>

<strong>14. a)</strong> No, by an argument similar to Exercise 10.

[原题](dm-3-2.md#b211)

<a id="b18"></a>

<strong>b)</strong> Yes, since x<sup>3</sup> ≤ x<sup>3</sup> for all x (witnesses C = 1, k = 0).

<a id="b19"></a>

<strong>c)</strong> Yes, since x<sup>3</sup> ≤ x<sup>2</sup> + x<sup>3</sup> for all x (witnesses C = 1, k = 0).

<a id="b20"></a>

<strong>d)</strong> Yes, since x<sup>3</sup> ≤ x<sup>2</sup> + x<sup>4</sup> for all x (witnesses C = 1, k = 0).

<a id="b21"></a>

<strong>e)</strong> Yes, since x<sup>3</sup> ≤ 2<sup>x</sup> ≤ 3<sup>x</sup> for all x &gt; 10 (see Exercise 2e). Thus we have witnesses C = 1 and k = 10.

<a id="b22"></a>

<strong>f)</strong> Yes, since x<sup>3</sup> ≤ 2 · (x<sup>3</sup>/2) for all x (witnesses C = 2, k = 0).

<a id="b23"></a>

<strong>16.</strong> The given information says that |f(x)| ≤ C|x| for all x &gt; k, where C and k are particular constants. Let k<sup>′</sup> be the larger of k and 1. Then since |x| ≤ |x<sup>2</sup>| for all x &gt; 1, we have |f(x)| ≤ C|x<sup>2</sup>| for all x &gt; k<sup>′</sup>, as desired.

[原题](dm-3-2.md#b219)

<a id="b24"></a>

<strong>18.</strong> 1<sup>k</sup> + 2<sup>k</sup> + · · · + n<sup>k</sup> ≤ n<sup>k</sup> + n<sup>k</sup> + · · · + n<sup>k</sup> = n · n<sup>k</sup> = n<sup>k+1</sup>

[原题](dm-3-2.md#b221)

<a id="b25"></a>

<strong>20.</strong> They both are. For the first we have log(n + 1) &lt; log(2n) = log n + log 2 &lt; 2 log n for n &gt; 2. For the second one we have log(n<sup>2</sup> + 1) &lt; log(2n<sup>2</sup>) = 2 log n + log 2 &lt; 3 log n for n &gt; 2.

[原题](dm-3-2.md#b223)

<a id="b26"></a>

<strong>22.</strong> The ordering is straightforward when we remember that exponential functions grow faster than polynomial functions, that factorial functions grow faster still, and that logarithmic functions grow very slowly. The order is $(\log n)^3,\ \sqrt n\log n,\ n^{99}+n^{98},\ n^{100},\ 1.5^n,\ 10^n,\ (n!)^2$.

[原题](dm-3-2.md#b225)

<a id="b27"></a>

<strong>24.</strong> The first algorithm uses fewer operations because n<sup>2</sup>2<sup>n</sup> is O(n!) but n! is not O(n<sup>2</sup>2<sup>n</sup>). In fact, the second function overtakes the first function for good at n = 8, when 8<sup>2</sup> · 2<sup>8</sup> = 16,384 and 8! = 40,320.

[原题](dm-3-2.md#b227)

<a id="b28"></a>

<strong>26.</strong> The approach in these problems is to pick out the most rapidly growing term in each sum and discard the rest (including the multiplicative constants).

[原题](dm-3-2.md#b232)

<a id="b29"></a>

<strong>a)</strong> This is O(n<sup>3</sup> · log n + log n · n<sup>3</sup>), which is the same as O(n<sup>3</sup> · log n).

<a id="b30"></a>

<strong>b)</strong> Since 2<sup>n</sup> dominates n<sup>2</sup>, and 3<sup>n</sup> dominates n<sup>3</sup>, this is O(2<sup>n</sup> · 3<sup>n</sup>) = O(6<sup>n</sup>).

<a id="b31"></a>

<strong>c)</strong> The dominant terms in the two factors are n<sup>n</sup> and n!, respectively. Therefore this is O(n<sup>n</sup>n!).

<a id="b32"></a>

<strong>28.</strong> We can use the following rule of thumb to determine what simple big-Theta function to use: throw away all the lower order terms (those that don’t grow as fast as other terms) and all constant coefficients.

[原题](dm-3-2.md#b240)

<a id="b33"></a>

<strong>a)</strong> This function is Θ(1), so it is not Θ(x), since 1 (or 10) grows more slowly than x. To be precise, x is not O(10). For the same reason, this function is not Ω(x).

<a id="b34"></a>

<strong>b)</strong> This function is Θ(x); we can ignore the “ + 7” since it is a lower order term, and we can ignore the coefficient. Of course, since f(x) is Θ(x), it is also Ω(x).

<a id="b35"></a>

<strong>c)</strong> This function grows faster than x. Therefore f(x) is not Θ(x) but it is Ω(x).

<a id="b36"></a>

<strong>d)</strong> This function grows more slowly than x. Therefore f(x) is not Θ(x) or Ω(x).

<a id="b37"></a>

<strong>e)</strong> This function has values that are, for all practical purposes, equal to x (certainly ⌊x⌋ is always between x/2 and x, for x &gt; 2), so it is Θ(x) and therefore also Ω(x).

<a id="b38"></a>

<strong>f)</strong> As in part (e) this function has values that are, for all practical purposes, equal to x/2, so it is Θ(x) and therefore also Ω(x).

<a id="b39"></a>

<strong>30. a)</strong> This follows from the fact that for all x &gt; 7, x ≤ 3x + 7 ≤ 4x.

[原题](dm-3-2.md#b242)

<a id="b40"></a>

<strong>b)</strong> For large x, clearly x<sup>2</sup> ≤ 2x<sup>2</sup> + x − 7. On the other hand, for x ≥ 1 we have 2x<sup>2</sup> + x − 7 ≤ 3x<sup>2</sup>.

<a id="b41"></a>

<strong>c)</strong> For x &gt; 2 we certainly have $\lfloor x+\frac12\rfloor \le 2x$ and also $x\le 2\lfloor x+\frac12\rfloor$.

<a id="b42"></a>

<strong>d)</strong> For x &gt; 2, log(x<sup>2</sup> + 1) ≤ log(2x<sup>2</sup>) = 1 + 2 log x ≤ 3 log x (recall that log means log<sub>2</sub>). On the other hand, since x &lt; x<sup>2</sup> + 1 for all positive x, we have log x ≤ log(x<sup>2</sup> + 1).

<a id="b43"></a>

<strong>e)</strong> This follows from the fact that log<sub>10</sub> x = C(log<sub>2</sub> x), where C = 1/ log<sub>2</sub> 10.

<a id="b44"></a>

<strong>32.</strong> We just need to look at the definitions. To say that f(x) is O(g(x)) means that there are constants C and k such that |f(x)| ≤ C|g(x)| for all x &gt; k. Note that without loss of generality we may take C and k to be positive. To say that g(x) is Ω(f(x)) is to say that there are positive constants C<sup>′</sup> and k<sup>′</sup> such that |g(x)| ≥ C<sup>′</sup>|f(x)| for all x &gt; k. These are saying exactly the same thing if we set C<sup>′</sup> = 1/C and k<sup>′</sup> = k.

[原题](dm-3-2.md#b249)

<a id="b45"></a>

<strong>34. a)</strong> By Exercise 31 we have to show that 3x<sup>2</sup> + x + 1 is O(3x<sup>2</sup>) and that 3x<sup>2</sup> is O(3x<sup>2</sup> + x + 1). The latter is trivial, since 3x<sup>2</sup> ≤ 3x<sup>2</sup> + x + 1 for x &gt; 0. The former is almost as trivial, since 3x<sup>2</sup> + x + 1 ≤ 3x<sup>2</sup> + 3x<sup>2</sup> = 2·3x<sup>2</sup> for all x &gt; 1. What we have shown is that 1·3x<sup>2</sup> ≤ 3x<sup>2</sup> + x + 1 ≤ 2·3x<sup>2</sup> for all x &gt; 1; in other words, k = 1, C<sub>1</sub> = 1, and C<sub>2</sub> = 2 in Exercise 33.

[原题](dm-3-2.md#b251)

<a id="b46"></a>

<strong>b)</strong> The following picture shows that graph of 3x<sup>2</sup> + x + 1 falls in the shaded region between the graph of 3x<sup>2</sup> and the graph of 2 · 3x<sup>2</sup> for all x &gt; 1.

<a id="b47"></a>

![Diagram · 3.2 The Growth of Functions · p. 10](../../assets/dm-sup/07-010-003.svg)

<a id="b48"></a>

<strong>36.</strong> Looking at the definition, we see that to say that f(x) is Ω(1) means that |f(x)| ≥ C when x &gt; k, for some positive constants k and C. In other words, f(x) keeps at least a certain distance away from 0 for large enough x. For example, 1/x is not Ω(1), since it gets arbitrary close to 0; but (x − 2)(x − 10) is Ω(1), since f(x) ≥ 9 for x &gt; 11.

[原题](dm-3-2.md#b254)

<a id="b49"></a>

<strong>38.</strong> The n<sup>th</sup> odd positive integer is 2n−1. Thus each of the first n odd positive integers is at most 2n. Therefore their product is at most (2n)<sup>n</sup>, so one answer is $O\bigl((2n)^n\bigr)$. Of course other answers are possible as well.

[原题](dm-3-2.md#b256)

<a id="b50"></a>

<strong>40.</strong> This follows from the fact that log<sub>b</sub> x and log<sub>a</sub> x are the same except for a multiplicative constant, namely d = log<sub>b</sub> a. Thus if f(x) ≤ C log<sub>b</sub> x, then f(x) ≤ Cd log<sub>a</sub> x.

[原题](dm-3-2.md#b258)

<a id="b51"></a>

<strong>42.</strong> This does not follow. Let f(x) = 2x and g(x) = x. Then f(x) is O(g(x)). Now 2<sup>f(x)</sup> = 2<sup>2x</sup> = 4<sup>x</sup>, and 2<sup>g(x)</sup> = 2<sup>x</sup>, and 4<sup>x</sup> is not O(2<sup>x</sup>). Indeed, 4<sup>x</sup>/2<sup>x</sup> = 2<sup>x</sup>, so the ratio grows without bound as x grows—it is not bounded by a constant.

[原题](dm-3-2.md#b260)

<a id="b52"></a>

<strong>44.</strong> The definition of “f(x) is Θ(g(x))” is that f(x) is both O(g(x)) and Ω(g(x)). That means that there are positive constants C<sub>1</sub>, k<sub>1</sub>, C<sub>2</sub>, and k<sub>2</sub> such that |f(x)| ≤ C<sub>2</sub>|g(x)| for all x &gt; k<sub>2</sub> and |f(x)| ≥ C<sub>1</sub>|g(x)| for all x &gt; k<sub>1</sub>. Similarly, we have that there are positive constants $C'_1,\ k'_1,\ C'_2$, and $k'_2$ such that $|g(x)|\le C'_2|h(x)|$ for all $x>k'_2$ and $|g(x)|\ge C'_1|h(x)|$ for all $x>k'_1$. We can combine these inequalities to obtain |f(x)| ≤ $C_2 C'_2|h(x)|$ for all $x>\max(k_2,k'_2)$ and $|f(x)|\ge C_1 C'_1|h(x)|$ for all $x>\max(k_1,k'_1)$. This means that f(x) is Θ(h(x)).

[原题](dm-3-2.md#b262)

<a id="b53"></a>

<strong>46.</strong> The definitions tell us that there are positive constants C<sub>1</sub>, k<sub>1</sub>, C<sub>2</sub>, and k<sub>2</sub> such that |f<sub>1</sub>(x)| ≤ C<sub>2</sub>|g<sub>1</sub>(x)| for all x &gt; k<sub>2</sub> and |f<sub>1</sub>(x)| ≥ C<sub>1</sub>|g<sub>1</sub>(x)| for all x &gt; k<sub>1</sub>, and that there are positive constants $C'_1,\ k'_1,\ C'_2$, and $k'_2$ such that $|f_2(x)|\le C'_2|g_2(x)|$ for all $x>k'_2$ and $|f_2(x)|\ge C'_1|g_2(x)|$ for all $x>k'_1$. We can multiply these inequalities to obtain $|f_1(x)f_2(x)|\le C_2 C'_2|g_1(x)g_2(x)|$ for all $x>\max(k_2,k'_2)$ and |f<sub>1</sub>(x)f<sub>2</sub>(x)| ≥ $C_1 C'_1|g_1(x)g_2(x)|$ for all $x>\max(k_1,k'_1)$. This means that f<sub>1</sub>(x)f<sub>2</sub>(x) is Θ(g<sub>1</sub>(x)g<sub>2</sub>(x)).

[原题](dm-3-2.md#b264)

<a id="b54"></a>

<strong>48.</strong> Typically C will be less than 1. From some point onward to the right (x &gt; k), the graph of f(x) must be above the graph of g(x) after the latter has been scaled down by the factor C. Note that f(x) does not have to be larger than g(x) itself.

[原题](dm-3-2.md#b266)

<a id="b55"></a>

![Diagram · 3.2 The Growth of Functions · p. 11](../../assets/dm-sup/07-011-022.svg)

<a id="b56"></a>

<strong>50.</strong> We need to show inequalities both ways. First, we show that |f(x)| ≤ Cx<sup>n</sup> for all x ≥ 1, as follows, noting that x<sup>i</sup> ≤ x<sup>n</sup> for such values of x whenever i &lt; n. We have the following inequalities, where M is the largest of the absolute values of the coefficients and C is M(n + 1):

[原题](dm-3-2.md#b268)

<a id="b57"></a>

|f(x)| = |a<sub>n</sub>x<sup>n</sup> + a<sub>n−1</sub>x<sup>n−1</sup> + · · · + a<sub>1</sub>x + a<sub>0</sub>|<br>≤ |a<sub>n</sub>|x<sup>n</sup> + |a<sub>n−1</sub>|x<sup>n−1</sup> + · · · + |a<sub>1</sub>|x + |a<sub>0</sub>|<br>≤ |a<sub>n</sub>|x<sup>n</sup> + |a<sub>n−1</sub>|x<sup>n</sup> + · · · + |a<sub>1</sub>|x<sup>n</sup> + |a<sub>0</sub>|x<sup>n</sup><br>≤ Mx<sup>n</sup> + Mx<sup>n</sup> + · · · + Mx<sup>n</sup> + Mx<sup>n</sup> = Cx<sup>n</sup>

<a id="b58"></a>

For the other direction, which is a little messier, let k be chosen larger than 1 and larger than 2nm/|a<sub>n</sub>|, where m is the largest of the absolute values of the a<sub>i</sub>’s for i &lt; n. Then each a<sub>n−i</sub>/x<sup>i</sup> will be smaller than |a<sub>n</sub>|/2n in absolute value for all x &gt; k. Now we have for all x &gt; k,

<a id="b59"></a>

$$
\begin{aligned}|f(x)|&=|a_n x^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0|\\&=x^n\left|a_n+\frac{a_{n-1}}x+\cdots+\frac{a_1}{x^{n-1}}+\frac{a_0}{x^n}\right|\\&\ge x^n\,|a_n/2|,\end{aligned}
$$

<a id="b60"></a>

as desired.

<a id="b61"></a>

<strong>52.</strong> We just make the analogous change in the definition of big-Omega that was made in the definition of big-<em>O</em>: there exist positive constants C , k<sub>1</sub>, and k<sub>2</sub> such that |f(x, y)| ≥ C|g(x, y)| for all x &gt; k<sub>1</sub> and y &gt; k<sub>2</sub>.

[原题](dm-3-2.md#b271)

<a id="b62"></a>

<strong>54.</strong> For all values of x and y greater than 1, each term of the given expression is greater than x<sup>3</sup>y<sup>3</sup>, so the entire expression is greater than x<sup>3</sup>y<sup>3</sup>. In other words, we take C = k<sub>1</sub> = k<sub>2</sub> = 1 in the definition given in the solution of Exercise 52.

[原题](dm-3-2.md#b273)

<a id="b63"></a>

<strong>56.</strong> For all positive values of x and y, we know that ⌈xy⌉ ≥ xy by definition (since the ceiling function value cannot be less than the argument). Thus ⌈xy⌉ is Ω(xy) from the definition, taking C = 1 and k<sub>1</sub> = k<sub>2</sub> = 0. In fact, ⌈xy⌉ is also O(xy) (and therefore Θ(xy)); this is easy to see since ⌈xy⌉ ≤ (x + 1)(y + 1) ≤ (2x)(2y) = 4xy for all x and y greater than 1.

[原题](dm-3-2.md#b275)

<a id="b64"></a>

<strong>58.</strong> It suffices to show that

[原题](dm-3-2.md#b277)

<a id="b65"></a>

$$
\lim_{n\to\infty}\frac{(\log_b n)^c}{n^d}=0,
$$

<a id="b66"></a>

where we think of n as a continuous variable. Because both numerator and denominator approach ∞, we apply L’Hôpital’s rule and evaluate

<a id="b67"></a>

$$
\lim_{n\to\infty}\frac{c(\log_b n)^{c-1}}{d\cdot n^d\cdot\ln b}.
$$

<a id="b68"></a>

At this point, if c ≤ 1, then the limit is 0. Otherwise we again have an expression of type ∞/∞, so we apply L’Hôpital’s rule once more, obtaining

<a id="b69"></a>

$$
\lim_{n\to\infty}\frac{c(c-1)(\log_b n)^{c-2}}{d^2\cdot n^d\cdot(\ln b)^2}.
$$

<a id="b70"></a>

If c ≤ 2, then the limit is 0; if not, we repeat. Eventually the exponent on log<sub>b</sub> n becomes nonpositive and we conclude that the limit is 0, as desired.

<a id="b71"></a>

<strong>60.</strong> If suffices to look at lim<sub>n→∞</sub> b<sup>n</sup>/c<sup>n</sup> = (b/c)<sup>n</sup> and lim<sub>n→∞</sub> c<sup>n</sup>/b<sup>n</sup> = (c/b)<sup>n</sup>. Because c &gt; b &gt; 1, we have 0 &lt; b/c &lt; 1 and c/b &gt; 1, so the former limit is clearly 0 and the latter limit is clearly ∞.

[原题](dm-3-2.md#b279)

<a id="b72"></a>

<strong>62.</strong> This is false. The ratio (2n)!/n! is greater than n + 1, which approaches ∞ as n → ∞. Therefore (2n)! cannot be bounded by a constant times n!.

[原题](dm-3-2.md#b281)

<a id="b73"></a>

<strong>64. a)</strong> Under the hypotheses,

[原题](dm-3-2.md#b289)

<a id="b74"></a>

$$
\lim_{x\to\infty}\frac{cf(x)}{g(x)}=c\lim_{x\to\infty}\frac{f(x)}{g(x)}=c\cdot0=0.
$$

<a id="b75"></a>

<strong>b)</strong> Under the hypotheses,

<a id="b76"></a>

$$
\lim_{x\to\infty}\frac{f_1(x)+f_2(x)}{g(x)}=\lim_{x\to\infty}\frac{f_1(x)}{g(x)}+\lim_{x\to\infty}\frac{f_2(x)}{g(x)}=0+0=0.
$$

<a id="b77"></a>

<strong>66.</strong> The behaviors of f and g alone are not really at issue; what is important is whether f(x)/g(x) approaches 0 as x → ∞. Thus, as shown in the picture, it might happen that the graphs of f and g rise, but g increases enough more rapidly than f so that the ratio gets small. In the picture, we see that f(x)/g(x) is asymptotic to the x-axis.

[原题](dm-3-2.md#b293)

<a id="b78"></a>

![Diagram · 3.2 The Growth of Functions · p. 13](../../assets/dm-sup/07-013-001.svg)

<a id="b79"></a>

<strong>68.</strong> No. Let f(x) = x and g(x) = x<sup>2</sup>. Then clearly f(x) is o(g(x)), but the ratio of the logs of the absolute values is the constant 2, and 2 does not approach 0. Therefore it is not the case in this example that log |f(x)| is o(log |g(x)|).

> 校注　判断 log |f(x)| 是否为 o(log |g(x)|) 时，应取前者除以后者。这里的比值为 1/2，原页的 2 是其倒数。两者都不趋于 0，因此反例仍成立。

[原题](dm-3-2.md#b295)

<a id="b80"></a>

<strong>70.</strong> This follows from the fact that the limit of f(x)/g(x) is 0 in this case, as can be most easily seen by dividing numerator and denominator by x<sup>n</sup> (the numerator then is bounded and the absolute value of the denominator grows without bound as x → ∞).

[原题](dm-3-2.md#b299)

<a id="b81"></a>

<strong>72.</strong> Since f(x) = 1/x is a decreasing function which has the value 1/x at x = j, it is clear that 1/j &lt; 1/x throughout the interval from j − 1 to j. Summing over all the intervals for j = 2, 3, . . . , n, and noting that the definite integral is the area under the curve, we obtain the inequality in the hint. Therefore

[原题](dm-3-2.md#b301)

<a id="b82"></a>

$$
H_n=1+\sum_{j=2}^{n}\frac1j<1+\int_1^n\frac1x\,dx=1+\ln n=1+C\log n\le2C\log n
$$

<a id="b83"></a>

for n &gt; 2, where C = log e.

<a id="b84"></a>

<strong>74.</strong> By Example 6, log n! is O(n log n). By Exercise 71, n log n is O(log n!). Thus by Exercise 31, log n! is Θ(n log n).

[原题](dm-3-2.md#b307)

<a id="b85"></a>

<strong>76.</strong> In each case we need to evaluate the limit of f(x)/g(x) as x → ∞. If it equals 1, then f and g are asymptotic; otherwise (including the case in which the limit does not exist) they are not. Most of these are straightforward applications of algebra, elementary notions about limits, or L’Hôpital’s rule.

[原题](dm-3-2.md#b310)

<a id="b86"></a>

<strong>a)</strong> $\displaystyle\lim_{x\to \infty }\frac{x^2+3x+7}{x^2+10}=\lim_{x\to \infty }\frac{1+3/x+7/x^2}{1+10/x^2}=1$, so f and g are asymptotic.

<a id="b87"></a>

<strong>b)</strong> $\displaystyle\lim_{x\to \infty }\frac{x^2\log x}{x^3}=\lim_{x\to \infty }\frac{\log x}x=\lim_{x\to \infty }\frac1{x\cdot \ln2}=0$ (we used L’Hôpital’s rule for the last equivalence), so f and g are not asymptotic.

<a id="b88"></a>

<strong>c)</strong> Here f(x) is dominated by its leading term, x<sup>4</sup>, and g(x) is a polynomial of degree 4, so the ratio approaches 1, the ratio of the leading coefficients, as in part (a). Therefore f and g are asymptotic.

<a id="b89"></a>

<strong>d)</strong> Here f and g are polynomials of degree 12, so the ratio approaches 1, the ratio of the leading coefficients, as in part (a). Therefore f and g are asymptotic.
