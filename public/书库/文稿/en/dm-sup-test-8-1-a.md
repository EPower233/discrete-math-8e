# Chapter 8 · Test 1 Solutions

原版第 31 页 · [中文](../zh/dm-sup-test-8-1-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-8-1-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> We have f(n) = 6f(n − 1) whenever n is a positive integer where f(n) is the number of fruit flies after n weeks, with f(0) = 12.

[原题](dm-sup-test-8-1-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> By iteration we find that a<sub>n</sub> = 3a<sub>n−1</sub> = 3(3a<sub>n−2</sub>) = 3<sup>2</sup>a<sub>n−2</sub> = · · · = 3<sup>n</sup>a<sub>0</sub> = 2 · 3<sup>n</sup>. This can be verified using mathematical induction.

[原题](dm-sup-test-8-1-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> The characteristic equation is r<sup>2</sup> − 7r + 6 = (r − 1)(r − 6) = 0. The characteristic roots are r = 1 and r = 6. The solutions are of the form a<sub>n</sub> = c<sub>1</sub> · 1<sup>n</sup> + c<sub>2</sub> · 6<sup>n</sup> = c<sub>1</sub> + c<sub>2</sub> · 6<sup>n</sup>. Since a<sub>0</sub> = −1 and a<sub>1</sub> = 4 we have c<sub>1</sub> + c<sub>2</sub> = −1 and c<sub>1</sub> + 6c<sub>2</sub> = 4. Subtracting the first equation from the second gives 5c<sub>2</sub> = 5, so c<sub>2</sub> = 1. This implies that c<sub>1</sub> + 1 = −1, so c<sub>1</sub> = −2. Hence the solution is a<sub>n</sub> = −2 + 6<sup>n</sup>.

[原题](dm-sup-test-8-1-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> Using the recurrence relation repeatedly, and simplifying when possible, we find that f(81) = 2 · f(27) + 5 = 2·(2·f(9) + 5) + 5 = 4·f(9) + 15 = 4·(2·f(3) + 5) + 15 = 8·f(3) + 35 = 8·(2·f(1) + 5) + 35 = 16·f(1) + 75 = 16 · 7 + 75 = 187.

[原题](dm-sup-test-8-1-q.md#b3)

<a id="b4"></a>

<strong>5.</strong> By the principle of inclusion–exclusion |A∪B∪C| = |A| + |B| + |C|−|A∩B|−|A∩C|−|B∩C| + |A∩B∩C|. Hence 175 = 100 + 100 + 100 − 60 − 50 − 40 + |A ∩ B ∩ C|. Therefore |A ∩ B ∩ C| = 175 − 150 = 25.

[原题](dm-sup-test-8-1-q.md#b4)

<a id="b5"></a>

<strong>6.</strong> The number of positive integers not exceeding 1000 that are not divisible by either 4 or 6 equals 1000 − ⌊1000/4⌋ − ⌊1000/6⌋ + ⌊1000/12⌋ = 1000 − 250 − 166 + 83 = 667. Here we used the fact that the integers divisible by both 4 and 6 are those divisible by 12.

[原题](dm-sup-test-8-1-q.md#b5)

<a id="b6"></a>

<strong>7.</strong> There are 4<sup>6</sup> − C(4, 3)3<sup>6</sup> + C(4, 2)2<sup>6</sup> − C(4, 1)1<sup>6</sup> = 4096 − 4 · 729 + 6 · 64 − 4 = 1560 onto functions.

[原题](dm-sup-test-8-1-q.md#b6)

<a id="b7"></a>

<strong>8.</strong> The derangements of {1, 2, 3, 4} are the permutations of these four integers that leave no integer in its original position. These are 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, and 4321.

[原题](dm-sup-test-8-1-q.md#b7)

<a id="b8"></a>

<strong>9.</strong> We know that the generating function for the sequence 1, 2, 3, 4, . . . is $\displaystyle \frac1{(1-x)^2}$. Therefore the generating function for the sequence 0, 2, 3, 4, . . . is this function with the constant term omitted, i.e., $\displaystyle \frac1{(1-x)^2}-1$. It follows that the generating function for the given sequence is this last function divided by x, namely $\displaystyle \left(\frac1{(1-x)^2}-1\right)/x$. This can also be written as $\displaystyle \frac{2-x}{(1-x)^2}$.

[原题](dm-sup-test-8-1-q.md#b8)
