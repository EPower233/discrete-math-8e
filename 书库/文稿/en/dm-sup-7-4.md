# 7.4 Expected Value and Variance

原版第 10–14 页 · [中文](../zh/dm-sup-7-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> By Theorem 2 the expected number of successes for n Bernoulli trials is np. In the present problem we have n = 10 and p = 1/2. Therefore the expected number of successes (i.e., appearances of a head) is 10·(1/2) = 5.

[原题](dm-7-4.md#b231)

<a id="b1"></a>

<strong>4.</strong> This is identical to Exercise 2, except that p = 0.6. Thus the expected number of heads is 10 · 0.6 = 6.

[原题](dm-7-4.md#b233)

<a id="b2"></a>

<strong>6.</strong> There are C(50, 6) equally likely possible outcomes when the winning numbers are selected. The probability of winning $10 million is therefore 1/C(50, 6), and the probability of winning $0 is 1 − (1/C(50, 6)). By definition, the expectation is therefore $10,000,000 · 1/C(50, 6) + 0 = $10,000,000/15,890,700 ≈ $0.63.

[原题](dm-7-4.md#b235)

<a id="b3"></a>

<strong>8.</strong> By Theorem 3 we know that the expectation of a sum is the sum of the expectations. In the current exercise we can let X be the random variable giving the value on the first die, let Y be the random variable giving the value on the second die, and let Z be the random variable giving the value on the third die. In order to compute the expectation of X, of Y, and of Z, we can ignore what happens on the dice not under consideration. Looking just at the first die, then, we compute that the expectation of X is

[原题](dm-7-4.md#b237)

<a id="b4"></a>

$$
1\cdot\frac16+2\cdot\frac16+3\cdot\frac16+4\cdot\frac16+5\cdot\frac16+6\cdot\frac16=3.5.
$$

<a id="b5"></a>

Similarly, E(Y ) = 3.5 and E(Z) = 3.5. Therefore E(X + Y + Z) = 3 · 3.5 = 10.5.

<a id="b6"></a>

<strong>10.</strong> There are 6 different outcomes of our experiment. Let the random variable X be the number of times we flip the coin. For i = 1, 2, . . . , 6, we need to compute the probability that X = i. In order for this to happen when i &lt; 6, the first i − 1 flips must contain exactly one tail, and there are i − 1 ways this can happen. Therefore p(X = i) = (i − 1)/2<sup>i</sup>, since there are 2<sup>i</sup> equally likely outcomes of i flips. So we have p(X = 1) = 0, p(X = 2) = 1/4, p(X = 3) = 2/8 = 1/4, p(X = 4) = 3/16, p(X = 5) = 4/32 = 1/8. To compute p(X = 6), we note that this will happen when there is exactly one tail or no tails among the first five flips (probability 5/32 + 1/32 = 6/32 = 3/16). As a check see that 0 + 1/4 + 1/4 + 3/16 + 1/8 + 3/16 = 1. We compute the expected number by summing i times p(X = i), so we get 1·0 + 2·1/4 + 3·1/4 + 4·3/16 + 5·1/8 + 6·3/16 = 3.75.

[原题](dm-7-4.md#b239)

<a id="b7"></a>

<strong>12.</strong> If X is the number of times we roll the die, then X has a geometric distribution with p = 1/6.

[原题](dm-7-4.md#b241)

<a id="b8"></a>

<strong>a)</strong> p(X = n) = (1 − p)<sup>n−1</sup>p = (5/6)<sup>n−1</sup>(1/6) = 5<sup>n−1</sup>/6<sup>n</sup>

<a id="b9"></a>

<strong>b)</strong> 1/(1/6) = 6 by Theorem 4

<a id="b10"></a>

<strong>14.</strong> We are asked to show that $\sum _{k=1}^\infty (1-p)^{k-1}p=\sum _{i=0}^\infty (1-p)^i p=1$. This is a geometric series with initial term p and common ratio 1 − p, which is less than 1 in absolute value. Therefore the sum converges and equals p/(1 − (1 − p)) = 1.

[原题](dm-7-4.md#b245)

<a id="b11"></a>

<strong>16.</strong> We need to show that p(X = i and Y = j) is not always equal to p(X = i)p(Y = j). If we try i = j = 2, then we see that the former is 0 (since the sum of the number of heads and the number of tails has to be 2, the number of flips), whereas the latter is (1/4)(1/4) = 1/16.

[原题](dm-7-4.md#b247)

<a id="b12"></a>

<strong>18.</strong> Note that by the definition of maximum and the fact that X and Y take on only nonnegative values, Z(s) ≤ X(s) + Y (s) for every outcome s. Then

[原题](dm-7-4.md#b249)

<a id="b13"></a>

$$
E(Z)=\sum_{s\in S}p(s)Z(s)\le\sum_{s\in S}p(s)(X(s)+Y(s))=\sum_{s\in S}p(s)X(s)+\sum_{s\in S}p(s)Y(s)=E(X)+E(Y).
$$

<a id="b14"></a>

<strong>20.</strong> We proceed by induction on n. If n = 1 there is nothing to prove, and the case n = 2 is Theorem 5. Assume that the equality holds for n, and consider $E\Bigl(\prod _{i=1}^{n+1}X_i\Bigr)$. Let $Y=\prod _{i=1}^n X_i$. By the inductive hypothesis, $E(Y)=\prod _{i=1}^n E(X_i)$. The fact that all the X<sub>i</sub>’s are mutually independent guarantees that Y and X<sub>n+1</sub> are independent. Therefore by Theorem 5, E(Y X<sub>n+1</sub>) = E(Y )E(X<sub>n+1</sub>). The result follows.

[原题](dm-7-4.md#b251)

<a id="b15"></a>

<strong>22.</strong> This is basically a matter of applying the definitions:

[原题](dm-7-4.md#b255)

<a id="b16"></a>

$$
\begin{aligned}E(X)&=\sum_r r\cdot P(X=r)\\&=\sum_r r\cdot\left(\sum_{j=1}^n P(X=r\cap S_j)\right)\\&=\sum_r r\cdot\left(\sum_{j=1}^n P(X=r\mid S_j)\cdot P(S_j)\right)\end{aligned}
$$

<a id="b17"></a>

$$
\begin{aligned}&=\sum_{j=1}^n\left(\sum_r r\cdot P(X=r\mid S_j)\right)\cdot P(S_j)\\&=\sum_{j=1}^n E(X\mid S_j)\cdot P(S_j)\end{aligned}
$$

<a id="b18"></a>

<strong>24.</strong> By definition of expectation we have $E(I_A)=\sum _{s\in S}p(s)I_A(s)=\sum _{s\in A}p(s)$, since I<sub>A</sub>(s) is 1 when s ∈ A and 0 when s ∉ A. But $\sum _{s\in A}p(s)=p(A)$ by definition.

[原题](dm-7-4.md#b257)

<a id="b19"></a>

<strong>26.</strong> By definition, $E(X)=\sum _{k=1}^\infty k\cdot p(X=k)$. Let us write this out and regroup (such regrouping is valid even if the sum is infinite since all the terms are positive):

[原题](dm-7-4.md#b259)

<a id="b20"></a>

E(X) = p(X = 1) + (p(X = 2) + p(X = 2)) + (p(X = 3) + p(X = 3) + p(X = 3)) + · · ·<br>= (p(X = 1) + p(X = 2) + p(X = 3) + · · · ) + (p(X = 2) + p(X = 3) + · · · ) + (p(X = 3) + · · · ) + · · · .

<a id="b21"></a>

But this is precisely p(A<sub>1</sub>) + p(A<sub>2</sub>) + p(A<sub>3</sub>) + · · ·, as desired.

<a id="b22"></a>

<strong>28.</strong> In Example 18 we saw that the variance of the number of successes in n Bernoulli trials is npq. Here n = 10 and p = 1/6 and q = 5/6. Therefore the variance is 25/18.

[原题](dm-7-4.md#b261)

<a id="b23"></a>

<strong>30.</strong> This is an exercise in algebra, using the definitions and theorems of this section. By Theorem 6 the left-hand side is E(X<sup>2</sup>Y <sup>2</sup>) − E(XY )<sup>2</sup>, which equals E(X<sup>2</sup>)E(Y <sup>2</sup>) − E(X)<sup>2</sup>E(Y )<sup>2</sup> because X and Y are independent. The right-hand side is

[原题](dm-7-4.md#b265)

<a id="b24"></a>

E(X)<sup>2</sup>V (Y ) + V (X)V (Y ) + E(Y )<sup>2</sup>V (X) = V (Y )(E(X)<sup>2</sup> + V (X)) + E(Y )<sup>2</sup>V (X)<br>= (E(Y <sup>2</sup>) − E(Y )<sup>2</sup>)(E(X)<sup>2</sup> + V (X)) + E(Y )<sup>2</sup>V (X)<br>= E(Y <sup>2</sup>)E(X)<sup>2</sup> + E(Y <sup>2</sup>)V (X) − E(Y )<sup>2</sup>E(X)<sup>2</sup><br>= E(Y <sup>2</sup>)E(X)<sup>2</sup> + E(Y <sup>2</sup>)(E(X<sup>2</sup>) − E(X)<sup>2</sup>) − E(Y )<sup>2</sup>E(X)<sup>2</sup><br>= E(Y <sup>2</sup>)E(X<sup>2</sup>) − E(Y )<sup>2</sup>E(X)<sup>2</sup> ,

<a id="b25"></a>

which is the same thing.

<a id="b26"></a>

<strong>32.</strong> A dramatic example is to take Y = −X. Then the sum of the two random variables is identically 0, so the variance is certainly 0; but the sum of the variances is 2V (X), since Y has the same variance as X. For another (more concrete) example, we can take X to be the number of heads when a coin is flipped and Y to be the number of tails. Then by Example 14, V (X) = V (Y ) = 1/4; but clearly X + Y = 1, so V (X + Y ) = 0.

[原题](dm-7-4.md#b267)

<a id="b27"></a>

<strong>34.</strong> All we really need to do is copy the proof of Theorem 7, replacing sums of two events with sums of n events. The algebra gets only slightly messier. We will use summation notation. Note that by the distributive law we have

[原题](dm-7-4.md#b272)

<a id="b28"></a>

$$
\left(\sum_{i=1}^n a_i\right)^2=\sum_{i=1}^n a_i^2+2\sum_{1\le i<j\le n}a_i a_j.
$$

<a id="b29"></a>

From Theorem 6 we have

<a id="b30"></a>

$$
V\left(\sum_{i=1}^n X_i\right)=E\left(\left(\sum_{i=1}^n X_i\right)^2\right)-\left(E\left(\sum_{i=1}^n X_i\right)\right)^2.
$$

<a id="b31"></a>

It follows from algebra and linearity of expectation that

<a id="b32"></a>

$$
\begin{aligned}V\left(\sum_{i=1}^n X_i\right)&=E\left(\sum_{i=1}^n X_i^2+2\sum_{1\le i<j\le n}X_iX_j\right)-\left(\sum_{i=1}^n E(X_i)\right)^2\\&=\sum_{i=1}^n E(X_i^2)+2\sum_{1\le i<j\le n}E(X_iX_j)-\sum_{i=1}^n E(X_i)^2-2\sum_{1\le i<j\le n}E(X_i)E(X_j).\end{aligned}
$$

<a id="b33"></a>

Because the events are pairwise independent, by Theorem 5 we have E(X<sub>i</sub>X<sub>j</sub>) = E(X<sub>i</sub>)E(X<sub>j</sub>). It follows that

<a id="b34"></a>

$$
V\left(\sum_{i=1}^n X_i\right)=\sum_{i=1}^n(E(X_i^2)-E(X_i)^2)=\sum_{i=1}^n V(X_i).
$$

<a id="b35"></a>

<strong>36.</strong> We proceed as in Example 19, applying Chebyshev’s inequality with V (X) = (0.6)(0.4)n = 0.24n by Example 18 and $r=\sqrt n$. We have $p(|X(s)-E(X)|\ge \sqrt n)\le V(X)/r^2=(0.24n)/(\sqrt n)^2=0.24$.

[原题](dm-7-4.md#b274)

<a id="b36"></a>

<strong>38.</strong> It is interesting to note that Markov was Chebyshev’s student in Russia. One caution—the variance is not 1000 cans; it is 1000 square cans (the units for the variance of X are the square of the units for X ). So a measure of how much the number of cans filled per day varies is about the square root of this, or about 31 cans.

[原题](dm-7-4.md#b276)

<a id="b37"></a>

<strong>a)</strong> We have E(X) = 10,000 and we take a = 11,000. Then p(X ≥ 11,000) ≤ 10,000/11,000 = 10/11. This is not a terribly good estimate.

<a id="b38"></a>

<strong>b)</strong> We apply Theorem 8, with r = 1000. The probability that the number of cans filled will differ from the expectation of 10,000 by at least 1000 is at most 1000/1000<sup>2</sup> = 0.001. Therefore the probability is at least 0.999 that the plant will fill between 9,000 and 11,000 cans. This is also not a very good estimate, since if the number of cans filled per day usually differs by only about 31 from the mean of 10,000, it is virtually impossible that the difference would ever be over 30 times this amount—the probability is much, much less than 1 in 1000.

<a id="b39"></a>

<strong>40.</strong> Since

[原题](dm-7-4.md#b282)

<a id="b40"></a>

$$
\sum_{i=1}^n\frac{i}{n(n+1)}=\frac1{n(n+1)}\sum_{i=1}^n i=\frac1{n(n+1)}\frac{n(n+1)}2=\frac12,
$$

<a id="b41"></a>

the probability that the item is not in the list is 1/2. We know (see Example 8) that if the item is not in the list, then 2n + 2 comparisons are needed; and if the item is the i<sup>th</sup> item in the list then 2i + 1 comparisons are needed. Therefore the expected number of comparisons is given by

<a id="b42"></a>

$$
\frac12(2n+2)+\sum_{i=1}^n\frac{i}{n(n+1)}(2i+1).
$$

<a id="b43"></a>

To evaluate the sum, we use not only the fact that $\sum _{i=1}^n i=n(n+1)/2$, but also the fact that $\sum _{i=1}^n i^2=$ n(n + 1)(2n + 1)/6:

<a id="b44"></a>

$$
\begin{aligned}\frac12(2n+2)+\sum_{i=1}^n\frac{i}{n(n+1)}(2i+1)&=n+1+\frac2{n(n+1)}\sum_{i=1}^n i^2+\frac1{n(n+1)}\sum_{i=1}^n i\\&=n+1+\frac2{n(n+1)}\frac{n(n+1)(2n+1)}6+\frac1{n(n+1)}\frac{n(n+1)}2\\&=n+1+\frac{(2n+1)}3+\frac12=\frac{10n+11}6\end{aligned}
$$

<a id="b45"></a>

<strong>42. a)</strong> Each of the n! permutations occurs with probability 1/n!, so clearly E(X) is the average number of comparisons, averaged over all these permutations.

[原题](dm-7-4.md#b294)

<a id="b46"></a>

<strong>b)</strong> The summation considers each unordered pair jk once and contributes a 1 if the j<sup>th</sup> smallest element and the k<sup>th</sup> smallest element are compared (and contributes 0 otherwise). Therefore the summation counts the number of comparisons, which is what X was defined to be. Note that by the way the algorithm works, the element being compared with at each round is put between the two sublists, so it is never compared with any other elements after that round is finished.

<a id="b47"></a>

<strong>c)</strong> Take the expectation of both sides of the equation in part (b). By linearity of expectation we have $E(X)=\sum _{k=2}^n\sum _{j=1}^{n-1} E(I_{j,k})$, and E(I<sub>j,k</sub>) is the stated probability by Theorem 2 (with n = 1).

<a id="b48"></a>

<strong>d)</strong> We prove this by strong induction on n. It is true when n = 2, since in this case the two elements are indeed compared once, and 2/(k − j + 1) = 2/(2 − 1 + 1) = 1. Assume the inductive hypothesis, and consider the first round of quick sort. Suppose that the element in the first position (the element to be compared this round) is the i<sup>th</sup> smallest element. If j &lt; i &lt; k, then the j<sup>th</sup> smallest element gets put into the first sublist and the k<sup>th</sup> smallest element gets put into the second sublist, and so these two elements will never be compared. This happens with probability (k − j − 1)/n in a random permutation. If i = j or i = k, then the j<sup>th</sup> smallest element and the k<sup>th</sup> smallest element will be compared this round. This happens with probability 2/n. If i &lt; j, then both the j<sup>th</sup> smallest element and the k<sup>th</sup> smallest element get put into the second sublist and so by induction the probability that they will be compared later on will be 2/(k − j + 1). Similarly if i &gt; k. The probability that i &lt; j is (j − 1)/n, and the probability that i &gt; k is (n − k)/n. Putting this all together, the probability of the desired comparison is

<a id="b49"></a>

$$
0\cdot\frac{k-j-1}n+1\cdot\frac2n+\frac2{k-j+1}\cdot\left(\frac{j-1}n+\frac{n-k}n\right),
$$

<a id="b50"></a>

which after a little algebra simplifies to 2/(k − j + 1), as desired.

<a id="b51"></a>

<strong>e)</strong> From the previous two parts, we need to prove that

<a id="b52"></a>

$$
\sum_{k=2}^n\sum_{j-1}^{k-1}\frac2{k-j+1}=2(n+1)\sum_{i=2}^n\frac1i-2(n-1).
$$

> 校注　第 42 题 (e) 的内层求和下限 j − 1 应为 j = 1。由 (c) 可知，固定 k 后，j 从 1 取到 k − 1。

<a id="b53"></a>

This can be done, painfully, by induction.

<a id="b54"></a>

<strong>f)</strong> This follows immediately from the previous two parts.

<a id="b55"></a>

<strong>44.</strong> We can prove this by doing some algebra on the definition, using the facts (Theorem 3) that the expectation of a sum (or difference) is the sum (or difference) of the expectations and that the expectation of a constant times a random variable equals that constant times the expectation of the random variable:

[原题](dm-7-4.md#b303)

<a id="b56"></a>

Cov(X, Y ) = E((X − E(X)) · (Y − E(Y ))) = E(XY − Y · E(X) − X · E(Y ) + E(X) · E(Y ))<br>= E(XY ) − E(Y ) · E(X) − E(X) · E(Y ) + E(X) · E(Y ) = E(XY ) − E(X) · E(Y )

<a id="b57"></a>

If X and Y are independent, then by Theorem 5 these last two terms are the same, so their difference is 0.

<a id="b58"></a>

<strong>46.</strong> We can use the result of Exercise 44. It is easy to see that E(X) = 7 and E(Y ) = 7 (see Example 4). To find the expectation of XY, we construct the following table to show the value of 2i(i + j) for the 36 equally-likely outcomes (i is the row label, j the column label):

[原题](dm-7-4.md#b305)

<a id="b59"></a>

|   | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 4 | 6 | 8 | 10 | 12 | 14 |
| 2 | 12 | 16 | 20 | 24 | 28 | 32 |
| 3 | 24 | 30 | 36 | 42 | 48 | 54 |
| 4 | 40 | 48 | 56 | 64 | 72 | 80 |
| 5 | 60 | 70 | 80 | 90 | 100 | 110 |
| 6 | 84 | 96 | 108 | 120 | 132 | 144 |

<a id="b60"></a>

The expected value of XY is therefore the sum of these entries divided by 36, namely 1974/36 = 329/6. Therefore the covariance is 329/6 − 7 · 7 = 35/6 ≈ 5.8.

<a id="b61"></a>

<strong>48.</strong> Let X = X<sub>1</sub> + X<sub>2</sub> + · · · + X<sub>m</sub>, where X<sub>i</sub> = 1 if the i<sup>th</sup> ball falls into the first bin and X<sub>i</sub> = 0 otherwise. Then X is the number of balls that fall into the first bin, so we are being asked to compute E(X). Clearly E(X<sub>i</sub>) = p(X<sub>i</sub> = 1) = 1/n. By linearity of expectation (Theorem 3), the expected number of balls that fall into the first bin is therefore m/n.

[原题](dm-7-4.md#b307)
