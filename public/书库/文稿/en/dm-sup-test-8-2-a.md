# Chapter 8 · Test 2 Solutions

原版第 33 页 · [中文](../zh/dm-sup-test-8-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-8-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> (a) Let a<sub>n</sub> be the number of ways to climb n stairs. Suppose that n ≥ 4. Then a<sub>n</sub> = a<sub>n−2</sub> + a<sub>n−3</sub>, since n stairs can be climbed by going up n − 2 stairs followed by a step of 2 stairs or by going up n − 3 stairs followed by a step of 3 stairs.

[原题](dm-sup-test-8-2-q.md#b0)

<a id="b1"></a>

(b) We see that a<sub>1</sub> = 0, a<sub>2</sub> = 1, and a<sub>3</sub> = 1.

<a id="b2"></a>

(c) Note that a<sub>4</sub> = a<sub>2</sub> + a<sub>1</sub> = 1 + 0 = 1, a<sub>5</sub> = a<sub>3</sub> + a<sub>2</sub> = 1 + 1 = 2, a<sub>6</sub> = a<sub>4</sub> + a<sub>3</sub> = 1 + 1 = 2, a<sub>7</sub> = a<sub>5</sub> + a<sub>4</sub> = 2 + 1 = 3, and a<sub>8</sub> = a<sub>6</sub> + a<sub>5</sub> = 2 + 2 = 4.

<a id="b3"></a>

<strong>2.</strong> The characteristic equation of this linear homogeneous recurrence relation is r<sup>2</sup> −8r −9 = (r −9)(r + 1) = 0. The characteristic roots are r = 9 and r = −1. Hence the solutions are of the form a<sub>n</sub> = c<sub>1</sub> · 9<sup>n</sup> + c<sub>2</sub>(−1)<sup>n</sup>, where c<sub>1</sub> and c<sub>2</sub> are constants. Since a<sub>0</sub> = 3 and a<sub>1</sub> = 7 we have 3 = c<sub>1</sub> + c<sub>2</sub> and 7 = 9c<sub>1</sub> − c<sub>2</sub>. Adding these equations gives 10 = 10c<sub>1</sub>, so c<sub>1</sub> = 1. Substituting this value of c<sub>1</sub> into the first equation gives c<sub>2</sub> = 2. Hence the solution is given by a<sub>n</sub> = 9<sup>n</sup> + 2(−1)<sup>n</sup>.

[原题](dm-sup-test-8-2-q.md#b3)

<a id="b4"></a>

<strong>3.</strong> We have

$$
f(64)=3f(16)+\frac{64^2}{8}=3f(16)+512=3\left(3f(4)+\frac{16^2}{8}\right)+512=9f(4)+608=9\left(3f(1)+\frac{4^2}{8}\right)+608=27f(1)+626=27\cdot2+626=680.
$$

[原题](dm-sup-test-8-2-q.md#b4)

<a id="b5"></a>

<strong>4.</strong> By the principle of inclusion–exclusion, the number of positive integers not exceeding 1000 that are divisible by 4, 6, or 9 equals ⌊1000/4⌋ + ⌊1000/6⌋ + ⌊1000/9⌋ − ⌊1000/12⌋ − ⌊1000/36⌋ − ⌊1000/18⌋ + ⌊1000/36⌋ = 250 + 166 + 111 − 83 − 27 − 55 + 27 = 389. Hence there are 1000 − 389 = 611 positive integers not exceeding 1000 that are not divisible by either 4, 6, or 9.

[原题](dm-sup-test-8-2-q.md#b5)

<a id="b6"></a>

<strong>5.</strong> The number of ways to assign six jobs to four employees so that every employee is assigned at least one job equals the number of onto functions from a set with six elements to a set with four elements. This equals 4<sup>6</sup> − C(4, 3)3<sup>6</sup> + C(4, 2)2<sup>6</sup> − C(4, 1)1<sup>6</sup> = 4096 − 2916 + 384 − 4 = 1560.

[原题](dm-sup-test-8-2-q.md#b6)

<a id="b7"></a>

<strong>6.</strong> The number of permutations of 12345 that leave 3 but no other integer fixed equals the number of derangements of 4 integers, namely 1, 2, 4, and 5. This equals D<sub>4</sub> = 4!(1 − 1/1! + 1/2! − 1/3! + 1/4!) = 24(1 − 1 + 1/2 − 1/6 + 1/24) = 9.

[原题](dm-sup-test-8-2-q.md#b7)

<a id="b8"></a>

<strong>7.</strong> Let G(x) be the generating function for the sequence {a<sub>k</sub>}, i.e., $\displaystyle G(x)=\sum_{k=0}^\infty a_kx^k$. Then xG(x) = $\displaystyle \sum_{k=0}^\infty a_kx^{k+1}=\sum_{k=1}^\infty a_{k-1}x^k$. It follows that $\displaystyle G(x)-5xG(x)=\sum_{k=0}^\infty a_kx^k-5\sum_{k=1}^\infty a_{k-1}x^k=a_0+\sum_{k=1}^\infty(a_k-5a_{k-1})x^k=$ 3, because of the given recurrence relation and initial condition. Thus G(x)−5xG(x) = (1−5x)G(x) = 3, so G(x) = 3/(1−5x). It follows from an identity in [Table 1](dm-8-4.md#b73) of [Section 8.4](dm-8-4.md) that $\displaystyle G(x)=3\sum_{k=0}^\infty5^kx^k$. Consequently a<sub>k</sub> = 3 · 5<sup>k</sup>.

[原题](dm-sup-test-8-2-q.md#b8)
