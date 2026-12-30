# Supplementary Exercises for Chapter 7

原版第 15–18 页 · [中文](../zh/dm-sup-7-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> There are C(56, 5) · C(46, 1) = 175,711,536 possible outcomes of the draw, so that is the denominator for all the fractions giving the desired probabilities.

[原题](dm-7-review.md#b63)

<a id="b1"></a>

<strong>a)</strong> There is only one way to win, so the probability of winning is 1/175,711,536.

<a id="b2"></a>

<strong>b)</strong> There are 45 ways to win in this case (you must not match the sixth ball), so the answer is 45/175,711,536 ≈ 1/3,904,701.

<a id="b3"></a>

<strong>c)</strong> To match three of the first five balls, there are C(5, 3) ways to choose the matching numbers and C(51, 2) ways to choose the non-matching numbers; therefore the numerator for this case is C(5, 3)·C(51, 2). Similarly, matching four of the first five balls but not the sixth ball can be done in C(5, 4)·C(51, 1)·45 ways. Therefore the answer is

<a id="b4"></a>

$$
\frac{C(5,3)\cdot C(51,2)+C(5,4)\cdot C(51,1)\cdot45}{C(56,5)\cdot C(46,1)}=\frac{24{,}225}{175{,}711{,}536}\approx\frac1{7253}.
$$

<a id="b5"></a>

<strong>d)</strong> To not win a prize requires matching zero, one, or two of the first five numbers, and not matching the sixth number. Therefore the answer is

<a id="b6"></a>

$$
1-\frac{(C(5,0)\cdot C(51,5)+C(5,1)\cdot C(51,4)+C(5,2)\cdot C(51,3))\cdot45}{C(59,5)\cdot C(46,1)}=\frac{34{,}961}{1{,}394{,}536}\approx\frac{1}{40}.
$$

> 校注　第 2 题 (d) 的分母印作 C(59, 5)·C(46, 1)。按本题开头列出的样本空间，前五个号码从 56 个号码中选出，分母应为 C(56, 5)·C(46, 1)。据此计算，得原页给出的 34,961/1,394,536。

<a id="b7"></a>

<strong>4.</strong> There are C(52, 13) possible hands. A hand with no pairs must contain exactly one card of each kind. The only choice involved, therefore, is the suit for each of the 13 cards. There are 4 ways to specify the suit, and there are 13 tasks to be performed. Therefore there are 4<sup>13</sup> hands with no pairs. The probability of drawing such a hand is thus 4<sup>13</sup>/C(52, 13) = 67,108,864/635,013,559,600 = 4,194,304/39,688,347,475 ≈ 0.000106.

[原题](dm-7-review.md#b73)

<a id="b8"></a>

<strong>6.</strong> The denominator of each probability is the number of 7-card poker hands, namely C(52, 7) = 133,784,560.

[原题](dm-7-review.md#b81)

<a id="b9"></a>

<strong>a)</strong> The number of such hands is 13 · 12 · 4, since there are 13 ways to choose the kind for the four, then 12 ways to choose another kind for the three, then C(4, 3) = 4 ways to choose which three cards of that second kind to use. Therefore the probability is 624/133,784,560 ≈ 4.7 × 10<sup>−6</sup>.

<a id="b10"></a>

<strong>b)</strong> The number of such hands is 13 · 4 · 66 · 6<sup>2</sup>, since there are 13 ways to choose the kind for the three, C(4, 3) = 4 ways to choose which three cards of that kind to use, then C(12, 2) = 66 ways to choose two more kinds for the pairs, then C(4, 2) = 6 ways to choose which two cards of each of those kinds to use. Therefore the probability is 123,552/133,784,560 ≈ 9.2 × 10<sup>−4</sup>.

<a id="b11"></a>

<strong>c)</strong> The number of such hands is 286 · 6<sup>3</sup> · 10 · 4, since there are C(13, 3) = 286 ways to choose the kinds for the pairs, C(4, 2) = 6 ways to choose which two cards of each of those kinds to use, 10 ways to choose the kind for the singleton, and 4 ways to choose which card of that kind to use. Therefore the probability is 2,471,040/133,784,560 ≈ 0.018.

<a id="b12"></a>

<strong>d)</strong> The number of such hands is 78 · 6<sup>2</sup> · 165 · 4<sup>3</sup>, since there are C(13, 2) = 78 ways to choose the kinds for the pairs, C(4, 2) = 6 ways to choose which two cards of each of those kinds to use, C(11, 3) = 165 ways to choose the kinds for the singletons, and 4 ways to choose which card of each of those kinds to use. Therefore the probability is 29,652,480/133,784,560 ≈ 0.22.

<a id="b13"></a>

<strong>e)</strong> The number of such hands is 1716 · 4<sup>7</sup>, since there are C(13, 7) = 1716 ways to choose the kinds and 4 ways to choose which card of each of kind to use. Therefore the probability is 28,114,944/133,784,560 ≈ 0.21.

<a id="b14"></a>

<strong>f)</strong> The number of such hands is 4·1716, since there are 4 ways to choose the suit for the flush and C(13, 7) = 1716 ways to choose the kinds in that suit. Therefore the probability is 6864/133,784,560 ≈ 5.1 × 10<sup>−5</sup>.

<a id="b15"></a>

<strong>g)</strong> The number of such hands is 8 · 4<sup>7</sup>, since there are 8 ways to choose the kind for the straight to start at (A, 2, 3, 4, 5, 6, 7, or 8) and 4 ways to choose the suit for each kind. Therefore the probability is 131,072/133,784,560 ≈ 9.8 × 10<sup>−4</sup>.

<a id="b16"></a>

<strong>h)</strong> There are only 4 · 8 straight flushes, since the only choice is the suit and the starting kind (see part (g)). Therefore the probability is 32/133,784,560 ≈ 2.4 × 10<sup>−7</sup>.

<a id="b17"></a>

<strong>8. a)</strong> Each of the outcomes 1 through 12 occurs with probability 1/12, so the expectation is (1/12)(1 + 2 + 3 + · · · + 12) = 13/2.

[原题](dm-7-review.md#b94)

<a id="b18"></a>

<strong>b)</strong> We compute V (X) = E(X<sup>2</sup>) − E(X)<sup>2</sup> = (1/12)(1<sup>2</sup> + 2<sup>2</sup> + 3<sup>2</sup> + · · · + 12<sup>2</sup>) − (13/2)<sup>2</sup> = (325/6) − (169/4) = 143/12.

<a id="b19"></a>

<strong>10. a)</strong> Since expected value is linear, the expected value of the sum is the sum of the expected values, each of which is 13/2 by Exercise 8a. Therefore the answer is 13.

[原题](dm-7-review.md#b99)

<a id="b20"></a>

<strong>b)</strong> Since variance is linear for independent random variables, and clearly these variables are independent, the variance of the sum is the sum of the variances, each of which is 143/12 by Exercise 8b. Therefore the answer is 143/6.

<a id="b21"></a>

<strong>12. a)</strong> Since expected value is linear, the expected value of the sum is the sum of the expected values, which are 9/2 by Exercise 7a and 13/2 by Exercise 8a. Therefore the answer is (9/2) + (13/2) = 11.

[原题](dm-7-review.md#b105)

<a id="b22"></a>

<strong>b)</strong> Since variance is linear for independent random variables, and clearly these variables are independent, the variance of the sum is the sum of the variances, which are 21/4 by Exercise 7b and 143/12 by Exercise 8b. Therefore the answer is (21/4) + (143/12) = 103/6.

<a id="b23"></a>

<strong>14.</strong> We need to determine how many positive integers less than n = pq are divisible by either p or q. Certainly the numbers p, 2p, 3p, . . . , (q − 1)p are all divisible by p. This gives q − 1 numbers. Similarly, p − 1 numbers are divisible by q. None of these numbers is divisible by both p and q since lcm(p, q) = pq/ gcd(p, q) = pq/1 = pq = n. Therefore p + q − 2 numbers in this range are divisible by p or q, so the remaining pq − 1 − (p + q − 2) = pq − p − q + 1 = (p − 1)(q − 1) are not. Therefore the probability that a randomly chosen integer in this range is not divisible by either p or q is (p − 1)(q − 1)/(pq − 1).

[原题](dm-7-review.md#b112)

<a id="b24"></a>

<strong>16.</strong> Technically a proof by mathematical induction is required, but we will give a somewhat less formal version. We just apply the definition of conditional probability to the right-hand side and observe that practically everything cancels (each denominator with the numerator of the previous term):

[原题](dm-7-review.md#b114)

<a id="b25"></a>

$$
\begin{aligned}&p(E_1)p(E_2\vert E_1)p(E_3\vert E_1\cap E_2)\cdots p(E_n\vert E_1\cap E_2\cap\cdots\cap E_{n-1})\\&\qquad=p(E_1)\cdot\frac{p(E_1\cap E_2)}{p(E_1)}\cdot\frac{p(E_1\cap E_2\cap E_3)}{p(E_1\cap E_2)}\cdots\frac{p(E_1\cap E_2\cap\cdots\cap E_n)}{p(E_1\cap E_2\cap\cdots\cap E_{n-1})}\\&\qquad=p(E_1\cap E_2\cap\cdots\cap E_n)\end{aligned}
$$

<a id="b26"></a>

<strong>18.</strong> If n is odd, then it is impossible, so the probability is 0. If n is even, then there are C(n, n/2) ways that an equal number of heads and tails can appear (choose the flips that will be heads), and 2<sup>n</sup> outcomes in all, so the probability is C(n, n/2)/2<sup>n</sup>.

[原题](dm-7-review.md#b119)

<a id="b27"></a>

<strong>20.</strong> There are 2<sup>11</sup> bit strings. There are 2<sup>6</sup> palindromic bit strings, since once the first six bits are specified arbitrarily, the remaining five bits are forced. If a bit string is picked at random, then, the probability that it is a palindrome is 2<sup>6</sup>/2<sup>11</sup> = 1/32.

[原题](dm-7-review.md#b121)

<a id="b28"></a>

<strong>22. a)</strong> Since there are b bins, each equally likely to receive the ball, the answer is 1/b.

[原题](dm-7-review.md#b125)

<a id="b29"></a>

<strong>b)</strong> By linearity of expectation, the fact that n balls are tossed, and the answer to part (a), the answer is n/b.

<a id="b30"></a>

<strong>c)</strong> In order for this part to make sense, we ignore n, and assume that the ball supply is unlimited and we keep tossing until the bin contains a ball. The number of tosses then has a geometric distribution with p = 1/b from part (a). The expectation is therefore b.

<a id="b31"></a>

<strong>d)</strong> Again we have to assume that the ball supply is unlimited and we keep tossing until every bin contains at least one ball. The analysis is identical to that of Exercise 33 in this set, with b here playing the role of n there. By the solution given there, the answer is $b\sum _{j=1}^b 1/j$.

<a id="b32"></a>

<strong>24. a)</strong> The intersection of two sets is a subset of each of them, so the largest p(A ∩ B) could be would occur when the smaller is a subset of the larger. In this case, that would mean that we want B ⊆ A, in which case A ∩ B = B, so p(A ∩ B) = p(B) = 1/2. To construct an example, we find a common denominator of the fractions involved, namely 6, and let the sample space consist of 6 equally likely outcomes, say numbered 1 through 6. We let B = {1, 2, 3} and A = {1, 2, 3, 4}. The smallest intersection would occur when A∪B is as large as possible, since p(A∪B) = p(A) + p(B)−p(A∩B). The largest A∪B could ever be is the entire sample space, whose probability is 1, and that certainly can occur here. So we have 1 = (2/3) + (1/2) − p(A ∩ B), which gives p(A∩B) = 1/6. To construct an example, again we find a common denominator of these fractions, namely 6, and let the sample space consist of 6 equally likely outcomes, say numbered 1 through 6. We let A = {1, 2, 3, 4} and B = {4, 5, 6}. Then A ∩ B = {4}, and p(A ∩ B) = 1/6.

[原题](dm-7-review.md#b132)

<a id="b33"></a>

<strong>b)</strong> The largest p(A ∪ B) could ever be is 1, which occurs when A ∪ B is the entire sample space. As we saw in part (a), that is possible here, using the second example above. The union of two sets is a subset of each of them, so the smallest p(A ∪ B) could be would occur when the smaller is a subset of the larger. In this case, that would mean that we want B ⊆ A, in which case A ∪ B = A, so p(A ∪ B) = p(A) = 2/3. This occurs in the first example given above.

<a id="b34"></a>

<strong>26.</strong> From p(B | A) &lt; p(B) it follows that p(A ∩ B)/p(A) &lt; p(B), which is equivalent to p(A ∩ B) &lt; p(A)p(B). Dividing both sides by p(B) and using the fact that then p(A | B) = p(A∩B)/p(B) yields the desired result.

[原题](dm-7-review.md#b141)

<a id="b35"></a>

<strong>28.</strong> For the first interpretation, there are 27 possible situations (out of the 14 · 14 = 196 possible pairings of sex and birthday of the two children) in which Mr. Smith will have a son born on a Tuesday—14 cases in which the older child is a son born on a Tuesday, and 13 cases in which the older child is not a son born on a Tuesday but the younger child is. In 7 of the first cases and 6 of the second cases, Mr. Smith has two sons. Therefore the answer is 13/27. For the second interpretation, assume Mr. Smith randomly chose a child and reported its sex and birthday. Then we know nothing about the other child, so the probability that it is a boy is 1/2 (under the usual assumptions of equal likelihood and independence, which are close to biological truth). Therefore the answer is 1/2.

[原题](dm-7-review.md#b146)

<a id="b36"></a>

<strong>30.</strong> By [Example 6](dm-7-4.md#b62) in [Section 7.4](dm-7-4.md), the expected value of X, the number of people who get their own hat back, is 1. By [Exercise 43](dm-7-4.md#b301) in that section, the variance of X is also 1. If we apply Chebyshev’s inequality ([Theorem 8](dm-7-4.md#b215) in [Section 7.4](dm-7-4.md)) with r = 10, we find that the probability that X is greater than or equal to 11 is at most 1/10<sup>2</sup> = 1/100.

[原题](dm-7-review.md#b148)

<a id="b37"></a>

<strong>32.</strong> In order for the stated outcome to occur, the first m + n trials must result in exactly m successes and n failures, and the (m + n)<sup>th</sup> trial must be a success. There are many ways in which this can occur; specifically, there are C(n + m − 1, n) ways to choose which n of the first n + m − 1 trials are to be the failures. Each particular sequence has probability q<sup>n</sup>p<sup>m</sup> of occurring, since the successes occur with probability p and the failures occur with probability q. The answer follows.

[原题](dm-7-review.md#b150)

<a id="b38"></a>

<strong>34. a)</strong> Clearly each assignment has a probability 1/2<sup>n</sup>.

[原题](dm-7-review.md#b157)

<a id="b39"></a>

<strong>b)</strong> The probability that the random assignment of truth values made the first of the two literals in the clause false is 1/2, and similarly for the second. Since the coin tosses were independent, the probability that both are false is therefore (1/2)(1/2) = 1/4, so the probability that the disjunction is true is 1 − (1/4) = 3/4.

<a id="b40"></a>

<strong>c)</strong> By linearity of expectation, the answer is (3/4)D.

<a id="b41"></a>

<strong>d)</strong> By part (c), averaged over all possible outcomes of the coin flips, 3/4 of the clauses are true. Since the average cannot be greater than all the numbers being averaged, at least 3/4 of the clauses must be true for at least one outcome of the coin tosses.

<a id="b42"></a>

<strong>36.</strong> Rather than following the hint, we will give a direct argument. The protocol given here has n! possible outcomes, each equally likely, because there are n possible choices for r(n), n − 1 possible choices for r(n − 1), and so on. Therefore if we can argue that each outcome gives rise to exactly one permutation, then each permutation will be equally likely. But this is clear. Suppose (a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>, . . . , a<sub>n</sub>) is a permutation of (1, 2, 3, . . . , n). In order for this permutation to be generated by the protocol, it must be the case that r(n) = a<sub>n</sub>, because it is only on round one of the protocol that anything gets moved into the n<sup>th</sup> position. Next, r(n−1) must the unique value that picks out a<sub>n−1</sub> to put in the (n−1)<sup>st</sup> position (this is not necessarily a<sub>n−1</sub>, because it might happen that a<sub>n−1</sub> = n, and n could have been put into one of the other positions as a result of round one). And so on. Thus each permutation corresponds to exactly one sequence of choices of the random numbers.

[原题](dm-7-review.md#b165)
