# 8.6 Applications of Inclusion–Exclusion

原版第 30–31 页 · [中文](../zh/dm-sup-8-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 1000 − 450 − 622 − 30 + 111 + 14 + 18 − 9 = 32

[原题](dm-8-6.md#b100)

<a id="b1"></a>

<strong>4.</strong> C(4 + 17−1, 17)−C(4 + 13−1, 13)−C(4 + 12−1, 12)−C(4 + 11−1, 11)−C(4 + 8−1, 8) + C(4 + 8−1, 8) + C(4 + 7 − 1, 7) + C(4 + 4 − 1, 4) + C(4 + 6 − 1, 6) + C(4 + 3 − 1, 3) + C(4 + 2 − 1, 2) − C(4 + 2 − 1, 2) = 20

[原题](dm-8-6.md#b102)

<a id="b2"></a>

<strong>6.</strong> Square-free numbers are those not divisible by the square of a prime. We count them as follows: 99−⌊99/2<sup>2</sup>⌋− ⌊99/3<sup>2</sup>⌋ − ⌊99/5<sup>2</sup>⌋ − ⌊99/7<sup>2</sup>⌋ + ⌊99/(2<sup>2</sup>3<sup>2</sup>)⌋ = 61.

[原题](dm-8-6.md#b104)

<a id="b3"></a>

<strong>8.</strong> 5<sup>7</sup> − C(5, 1)4<sup>7</sup> + C(5, 2)3<sup>7</sup> − C(5, 3)2<sup>7</sup> + C(5, 4)1<sup>7</sup> = 16,800

[原题](dm-8-6.md#b106)

<a id="b4"></a>

<strong>10.</strong> This problem is asking for the number of onto functions from a set with 8 elements (the balls) to a set with 3 elements (the urns). Therefore the answer is 3<sup>8</sup> − C(3, 1)2<sup>8</sup> + C(3, 2)1<sup>8</sup> = 5796.

[原题](dm-8-6.md#b108)

<a id="b5"></a>

<strong>12.</strong> 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321

[原题](dm-8-6.md#b110)

<a id="b6"></a>

<strong>14.</strong> We use Theorem 2 with n = 10, which gives us

[原题](dm-8-6.md#b112)

<a id="b7"></a>

$$
\frac{D_{10}}{10!}=1-\frac1{1!}+\frac1{2!}-\cdots+\frac1{10!}=\frac{1334961}{3628800}=\frac{16481}{44800}\approx0.3678794643,
$$

<a id="b8"></a>

which is almost exactly e<sup>−1</sup> ≈ 0.3678794412 . . ..

<a id="b9"></a>

<strong>16.</strong> There are n! ways to make the first assignment. We can think of this first seating as assigning student n to a chair we will label n. Then the next seating must be a derangement with respect to this numbering, so there are D<sub>n</sub> second seatings possible. Therefore the answer is n!D<sub>n</sub>.

[原题](dm-8-6.md#b119)

<a id="b10"></a>

<strong>18.</strong> In a derangement of the numbers from 1 to n, the number 1 cannot go first, so let k ≠ 1 be the number that goes first. There are n − 1 choices for k. Now there are two ways to get a derangement with k first. One way is to have 1 in the k<sup>th</sup> position. If we do this, then there are exactly D<sub>n−2</sub> ways to derange the rest of the numbers. On the other hand, if 1 does not go into the k<sup>th</sup> position, then think of the number 1 as being temporarily relabeled k. A derangement is completed in this case by finding a derangement of the numbers 2 through n in positions 2 through n, so there are D<sub>n−1</sub> of them. Combining all this, by the product rule and the sum rule, we obtain the desired recurrence relation. The initial conditions are D<sub>0</sub> = 1 and D<sub>1</sub> = 0.

[原题](dm-8-6.md#b121)

<a id="b11"></a>

<strong>20.</strong> We apply iteration to the formula D<sub>n</sub> = nD<sub>n−1</sub> + (−1)<sup>n</sup>, obtaining

[原题](dm-8-6.md#b127)

<a id="b12"></a>

$$
\begin{aligned}D_n&=n\big((n-1)D_{n-2}+(-1)^{n-1}\big)+(-1)^n\\&=n(n-1)D_{n-2}+n(-1)^{n-1}+(-1)^n\\&=n(n-1)\big((n-2)D_{n-3}+(-1)^{n-2}\big)+n(-1)^{n-1}+(-1)^n\\&=n(n-1)(n-2)D_{n-3}+n(n-1)(-1)^{n-2}+n(-1)^{n-1}+(-1)^n\\&\quad\vdots\\&=n(n-1)\cdots2D_1+n(n-1)\cdots3-n(n-1)\cdots4+\cdots+n(-1)^{n-1}+(-1)^n\\&=n(n-1)\cdots3-n(n-1)\cdots4+\cdots+n(-1)^{n-1}+(-1)^n,\end{aligned}
$$

<a id="b13"></a>

which yields the formula in Theorem 2 after factoring out n!.

<a id="b14"></a>

<strong>22.</strong> The numbers not relatively prime to pq are the ones that have p and/or q as a factor. Thus we have

[原题](dm-8-6.md#b129)

<a id="b15"></a>

$$
\phi(pq)=pq-\frac{pq}{p}-\frac{pq}{q}+\frac{pq}{pq}=pq-q-p+1=(p-1)(q-1).
$$

<a id="b16"></a>

<strong>24.</strong> The left-hand side of course counts the number of permutations of the set of integers from 1 to n. The right-hand side counts it, too, by a two-step process: first decide how many and which elements are to be fixed (this can be done in C(n, k) ways, for each of k = 0, 1, . . . , n), and in each case derange the remaining elements (which can be done in D<sub>n−k</sub> ways).

[原题](dm-8-6.md#b132)

<a id="b17"></a>

<strong>26.</strong> This permutation starts with 4, 5, 6 in some order (3! = 6 ways to choose this), followed by 1, 2, 3 in some order (3! = 6 ways to decide this). Therefore the answer is 6 · 6 = 36.

[原题](dm-8-6.md#b136)
