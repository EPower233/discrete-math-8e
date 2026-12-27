# 6.4 Binomial Coefficients

原版第 13–16 页 · [中文](../zh/dm-sup-6-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> When (x + y)<sup>5</sup> = (x + y)(x + y)(x + y)(x + y)(x + y) is expanded, all products of a term in the first sum, a term in the second sum, a term in the third sum, a term in the fourth sum, and a term in the fifth sum are added. Terms of the form x<sup>5</sup>, x<sup>4</sup>y, x<sup>3</sup>y<sup>2</sup>, x<sup>2</sup>y<sup>3</sup>, xy<sup>4</sup> and y<sup>5</sup> arise. To obtain a term of the form x<sup>5</sup>, an x must be chosen in each of the sums, and this can be done in only one way. Thus, the x<sup>5</sup> term in the product has a coefficient of 1. (We can think of this coefficient as $\binom55$.) To obtain a term of the form x<sup>4</sup>y, an x must be chosen in four of the five sums (and consequently a y in the other sum). Hence, the number of such terms is the number of 4-combinations of five objects, namely $\binom54=5$. Similarly, the number of terms of the form x<sup>3</sup>y<sup>2</sup> is the number of ways to pick three of the five sums to obtain x’s (and consequently take a y from each of the other two factors). This can be done in $\binom53=10$ ways. By the same reasoning there are $\binom52=10$ ways to obtain the x<sup>2</sup>y<sup>3</sup> terms, $\binom51=5$ ways to obtain the xy<sup>4</sup> terms, and only one way (which we can think of as $\binom50)$ to obtain a y<sup>5</sup> term. Consequently, the product is x<sup>5</sup> + 5x<sup>4</sup>y + 10x<sup>3</sup>y<sup>2</sup> + 10x<sup>2</sup>y<sup>3</sup> + 5xy<sup>4</sup> + y<sup>5</sup>.

[原题](dm-6-4.md#b102)

<a id="b1"></a>

<strong>b)</strong> This is explained in Example 2. The expansion is $\binom50 x^5+\binom51 x^4y+\binom52 x^3y^2+\binom53 x^2y^3+\binom54 xy^4+\binom55 y^5=$ x<sup>5</sup> + 5x<sup>4</sup>y + 10x<sup>3</sup>y<sup>2</sup> + 10x<sup>2</sup>y<sup>3</sup> + 5xy<sup>4</sup> + y<sup>5</sup>. Note that it does not matter whether we think of the bottom of the binomial coefficient expression as corresponding to the exponent on x, as we did in part (a), or the exponent on y, as we do here.

<a id="b2"></a>

<strong>4.</strong> $\binom{13}8=1287$

[原题](dm-6-4.md#b106)

<a id="b3"></a>

<strong>6.</strong> $\binom{11}7 1^4=330$

[原题](dm-6-4.md#b108)

<a id="b4"></a>

<strong>8.</strong> $\binom{17}9 3^8 2^9=24310\cdot 6561\cdot 512=81{,}662{,}929{,}920$

[原题](dm-6-4.md#b110)

<a id="b5"></a>

<strong>10.</strong> <math style="padding-block:.18em"><mo stretchy="false">(</mo><mn>3</mn><mi>x</mi><mo lspace=".1em" rspace=".1em">−</mo><msup><mi>y</mi><mn>2</mn></msup><msup><mo stretchy="false">)</mo><mn>4</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn></mrow><mn>4</mn></msubsup><mrow><mo>(</mo><mfrac linethickness="0"><mrow><mn>4</mn></mrow><mrow><mi>j</mi></mrow></mfrac><mo>)</mo></mrow><mo stretchy="false">(</mo><mn>3</mn><mi>x</mi><msup><mo stretchy="false">)</mo><mrow><mn>4</mn><mo lspace=".1em" rspace=".1em">−</mo><mi>j</mi></mrow></msup></math> <math style="padding-block:.18em"><mo stretchy="false">(</mo><mo lspace=".1em" rspace=".1em">−</mo><msup><mi>y</mi><mn>2</mn></msup><msup><mo stretchy="false">)</mo><mi>j</mi></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">=</mo><mn>81</mn><msup><mi>x</mi><mn>4</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mn>108</mn><msup><mi>x</mi><mn>3</mn></msup><msup><mi>y</mi><mn>2</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">+</mo><mn>54</mn><msup><mi>x</mi><mn>2</mn></msup><msup><mi>y</mi><mn>4</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mn>12</mn><mi>x</mi><msup><mi>y</mi><mn>6</mn></msup></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">+</mo><msup><mi>y</mi><mn>8</mn></msup></math>

[原题](dm-6-4.md#b112)

<a id="b6"></a>

<strong>12.</strong> By the binomial theorem, $(5x^2+2y^3)^6=\sum _{j=0}^6\binom6j(5x^2)^{6-j}(2y^3)^j=\sum _{j=0}^6\binom6j 5^{6-j}x^{12-2j}2^jy^{3j}$. So j = b/3.

[原题](dm-6-4.md#b114)

<a id="b7"></a>

<strong>a)</strong> $\binom63(5x^2)^{6-3}(2y^3)^3=20{,}000$

<a id="b8"></a>

<strong>b)</strong> $\binom65(5x^2)^{6-5}(2y^3)^5=960$

<a id="b9"></a>

<strong>c)</strong> If the exponent of y is 12, then j = 4 and the exponent on x is 12 − 2 · 4 = 4. Thus the coefficient of x<sup>3</sup>y<sup>12</sup> is 0.

<a id="b10"></a>

<strong>d)</strong> $\binom60(5x^2)^{6-0}(2y^3)^0=15{,}625$

<a id="b11"></a>

<strong>e)</strong> If the exponent of y is 9, then j = 3 and the exponent on x is 12−2·3 = 6. Thus the coefficient of x<sup>8</sup>y<sup>9</sup> is 0.

<a id="b12"></a>

<strong>14.</strong> By the binomial theorem, the typical term in this expansion is $\binom{100}j x^{100-j}(1/x)^j$, which can be rewritten as $\binom{100}j x^{100-2j}$. As j runs from 0 to 100, the exponent runs from 100 down to −100 in decrements of 2. If we let k denote the exponent, then solving k = 100 − 2j for j we obtain j = (100 − k)/2. Thus the values of k for which x<sup>k</sup> appears in this expansion are −100, −98, . . . , −2, 0, 2, 4, . . . , 100, and for such values of k the coefficient is $\binom{100}{(100-k)/2}$.

[原题](dm-6-4.md#b126)

<a id="b13"></a>

<strong>16.</strong> We just add adjacent numbers in this row to obtain the next row (starting and ending with 1, of course):

[原题](dm-6-4.md#b128)

<a id="b14"></a>

1 11 55 165 330 462 462 330 165 55 11 1

<a id="b15"></a>

<strong>18.</strong> Using the factorial formulae for computing binomial coefficients, we see that $\binom n{k-1}=\frac{k}{n-k+1}\binom nk$. If k ≤ n/2, then $\frac{k}{n-k+1}<1$, so the “less than” signs are correct. Similarly, if k &gt; n/2, then $\frac{k}{n-k+1}>1$, so the “greater than” signs are correct. The middle equality is [Corollary 2](dm-6-3.md#b69) in [Section 6.3](dm-6-3.md), since ⌊n/2⌋ + ⌈n/2⌉ = n. The equalities at the ends are clear.

[原题](dm-6-4.md#b132)

<a id="b16"></a>

<strong>20. a)</strong> By Exercise 18, we know that $\binom n{\lfloor n/2\rfloor }$ is the largest of the n − 1 binomial coefficients $\binom n1$ through $\binom n{n-1}$. Therefore it is at least as large as their average, which is (2<sup>n</sup> − 2)/(n − 1). But since 2n ≤ 2<sup>n</sup> for n ≥ 2, it follows that (2<sup>n</sup> − 2)/(n − 1) ≥ 2<sup>n</sup>/n, and the proof is complete.

[原题](dm-6-4.md#b135)

<a id="b17"></a>

<strong>b)</strong> This follows from part (a) by replacing n with 2n when n ≥ 2, and it is immediate when n = 1.

<a id="b18"></a>

<strong>22.</strong> The numeral 11 in base b represents the number b + 1. Therefore the fourth power of this number is b<sup>4</sup> + 4b<sup>3</sup> + 6b<sup>2</sup> + 4b + 1, where the binomial coefficients can be read from Pascal’s triangle. As long as b ≥ 7, these coefficients are single digit numbers in base b, so this is the meaning of the numeral (14641)<sub>b</sub>. In short, the numeral formed by concatenating the symbols in the fourth row of Pascal’s triangle is the answer.

[原题](dm-6-4.md#b139)

<a id="b19"></a>

<strong>24.</strong> It is easy to see that both sides equal

[原题](dm-6-4.md#b141)

<a id="b20"></a>

$$
\frac{(n-1)!n!(n+1)!}{(k-1)!k!(k+1)!(n-k-1)!(n-k)!(n-k+1)!}.
$$

<a id="b21"></a>

<strong>26. a)</strong> Suppose that we have a set with n elements, and we wish to choose a subset A with k elements and another, disjoint, subset with r − k elements. The left-hand side gives us the number of ways to do this, namely the product of the number of ways to choose the r elements that are to go into one or the other of the subsets and the number of ways to choose which of <em>these</em> elements are to go into the first of the subsets. The right-hand side gives us the number of ways to do this as well, namely the product of the number of ways to choose the first subset and the number of ways to choose the second subset from the elements that remain.

[原题](dm-6-4.md#b147)

<a id="b22"></a>

<strong>b)</strong> On the one hand,

<a id="b23"></a>

$$
\binom nr\binom rk=\frac{n!}{r!(n-r)!}\cdot\frac{r!}{k!(r-k)!}=\frac{n!}{k!(n-r)!(r-k)!},
$$

<a id="b24"></a>

and on the other hand

<a id="b25"></a>

$$
\binom nk\binom{n-k}{r-k}=\frac{n!}{k!(n-k)!}\cdot\frac{(n-k)!}{(r-k)!(n-r)!}=\frac{n!}{k!(n-r)!(r-k)!}.
$$

<a id="b26"></a>

<strong>28.</strong> We know that

[原题](dm-6-4.md#b153)

<a id="b27"></a>

$$
\binom pk=\frac{p!}{k!(p-k)!}.
$$

<a id="b28"></a>

Clearly p divides the numerator. On the other hand, p cannot divide the denominator, since the prime factorizations of these factorials contains only numbers less than p. Therefore the factor p does not cancel when this fraction is reduced to lowest terms (i.e., to a whole number), so p divides $\binom pk$.

<a id="b29"></a>

<strong>30.</strong> First, use Exercise 29 to rewrite the right-hand side of this identity as $\binom{2n}{n+1}$. We give a combinatorial proof, showing that both sides count the number of ways to choose from collection of n men and n women, a subset that has one more man than woman. For the left-hand side, we note that this subset must have k men and k − 1 women for some k between 1 and n, inclusive. For the (modified) right-hand side, choose any set of n + 1 people from this collection of n men and n women; the desired subset is the set of men chosen and the women left behind.

[原题](dm-6-4.md#b156)

<a id="b30"></a>

<strong>32. a)</strong> To choose 2 people from a set of n men and n women, we can either choose 2 men $(\binom n2$ ways to do so) or 2 women $(\binom n2$ ways to do so) or one of each sex (n · n ways to do so). Therefore the right-hand side counts the number of ways to do this (by the sum rule). The left-hand side counts the same thing, since we are simply choosing 2 people from 2n people.

[原题](dm-6-4.md#b163)

<a id="b31"></a>

<strong>b)</strong>

<a id="b32"></a>

$$
2\binom n2+n^2=n(n-1)+n^2=2n^2-n=n(2n-1)=2n(2n-1)/2=\binom{2n}2
$$

<a id="b33"></a>

<strong>34.</strong> We follow the hint. The number of ways to choose this committee is the number of ways to choose the chairman from among the n mathematicians (n ways) times the number of ways to choose the other n − 1 members of the committee from among the other 2n − 1 professors. This gives us $n\binom{2n-1}{n-1}$, the expression on the right-hand side. On the other hand, for each k from 1 to n, we can have our committee consist of k mathematicians and n − k computer scientists. There are $\binom nk$ ways to choose the mathematicians, k ways to choose the chairman from among these, and $\binom n{n-k}$ ways to choose the computer scientists. Since this last quantity equals $\binom nk$, we obtain the expression on the left-hand side of the identity.

[原题](dm-6-4.md#b167)

<a id="b34"></a>

<strong>36.</strong> For n = 0 we want

[原题](dm-6-4.md#b169)

<a id="b35"></a>

$$
(x+y)^0=\sum_{j=0}^0\binom0j x^{0-j}y^j=\binom00 x^0 y^0,
$$

<a id="b36"></a>

which is true, since 1 = 1. Assume the inductive hypothesis. Then we have

<a id="b37"></a>

$$
\begin{aligned}(x+y)^{n+1}&=(x+y)\sum_{j=0}^n\binom nj x^{n-j}y^j\\&=\sum_{j=0}^n\binom nj x^{n+1-j}y^j+\sum_{j=0}^n\binom nj x^{n-j}y^{j+1}\\&=\sum_{k=0}^n\binom nk x^{n+1-k}y^k+\sum_{k=1}^{n+1}\binom n{k-1}x^{n+1-k}y^k\\&=\binom n0 x^{n+1}+\left(\sum_{k=1}^n\Big[\binom nk+\binom n{k-1}\Big]x^{n+1-k}y^k\right)+\binom nn y^{n+1}\\&=x^{n+1}+\sum_{k=1}^n\binom{n+1}k x^{n+1-k}y^k+y^{n+1}\\&=\sum_{k=0}^{n+1}\binom{n+1}k x^{n+1-k}y^k,\end{aligned}
$$

<a id="b38"></a>

as desired. The key point was the use of Pascal’s identity to simplify the expression in brackets in the fourth line of this calculation.

<a id="b39"></a>

<strong>38.</strong> By Exercise 37 there are $\binom{n-k+k}k=\binom nk$ paths from (0, 0) to (n − k, k) and $\binom{k+n-k}{n-k}=\binom n{n-k}$ paths from (0, 0) to (k, n − k). By symmetry, these two quantities must be the same (flip the picture around the 45<sup>◦</sup> line).

[原题](dm-6-4.md#b174)

<a id="b40"></a>

<strong>40.</strong> A path ending up at (n + 1 − k, k) must have made its last step either upward or to the right. If the last step was made upward, then it came from (n + 1 − k, k − 1); if it was made to the right, then it came from (n − k, k). The path cannot have passed through both of these points. Therefore the number of paths to (n + 1−k, k) is the sum of the number of paths to (n + 1−k, k−1) and the number of paths to (n−k, k). By Exercise 37 this tells us that $\binom{n+1-k+k}k=\binom{n+1-k+k-1}{k-1}+\binom{n-k+k}k$, which simplifies to $\binom{n+1}k=\binom n{k-1}+\binom nk$, Pascal’s identity.

[原题](dm-6-4.md#b176)

<a id="b41"></a>

<strong>42.</strong> We follow the hint, first noting that we can start the summation with k = 1, since the term with k = 0 is 0. The left-hand side counts the number of ways to choose a subset as described in the hint by breaking it down by the number of elements in the subset; note that there are k ways to choose each of the distinguished elements if the subset has size k. For the right-hand side, first note that n(n + 1)2<sup>n−2</sup> = n(n − 1 + 2)2<sup>n−2</sup> = n(n − 1)2<sup>n−2</sup> + n2<sup>n−1</sup>. The first term counts the number of ways to make this choice if the two distinguished elements are different (choose them, then choose any subset of the remaining elements to be the rest of the subset). The second term counts the number of ways to make this choice if the two distinguished elements are the same (choose it, then choose any subset of the remaining elements to be the rest of the subset). Note that this works even if n = 1.

[原题](dm-6-4.md#b178)
