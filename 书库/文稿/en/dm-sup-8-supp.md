# Supplementary Exercises for Chapter 8

原版第 31–34 页 · [中文](../zh/dm-sup-8-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> Let a<sub>n</sub> be the amount that remains after n hours. Then a<sub>n</sub> = 0.99a<sub>n−1</sub>.

[原题](dm-8-review.md#b63)

<a id="b1"></a>

<strong>b)</strong> By iteration we find the solution a<sub>n</sub> = (0.99)<sup>n</sup>a<sub>0</sub>, where a<sub>0</sub> is the original amount of the isotope.

<a id="b2"></a>

<strong>4. a)</strong> Let B<sub>n</sub> be the number of bacteria after n hours. The initial conditions are B<sub>0</sub> = 100 and B<sub>1</sub> = 300. Thereafter, B<sub>n</sub> = B<sub>n−1</sub> + 2B<sub>n−1</sub> − B<sub>n−2</sub> = 3B<sub>n−1</sub> − B<sub>n−2</sub>.

[原题](dm-8-review.md#b73)

<a id="b3"></a>

<strong>b)</strong> The characteristic equation is r<sup>2</sup>−3r + 1 = 0, which has roots $(3\pm \sqrt 5)/2$. Therefore the general solution is $B_n=\alpha _1((3+\sqrt 5)/2)^n+\alpha _2((3-\sqrt 5)/2)^n$. Plugging in the initial conditions we determine that $\alpha _1=50+30\sqrt 5$ and $\alpha _2=50-30\sqrt 5$. Therefore the solution is $B_n=(50+30\sqrt 5)((3+\sqrt 5)/2)^n+(50-30\sqrt 5)((3-\sqrt 5)/2)^n$.

<a id="b4"></a>

<strong>c)</strong> Plugging in small values of n, we find that B<sub>9</sub> = 676,500 and B<sub>10</sub> = 1,771,100. Therefore the colony will contain more than one million bacteria after 10 hours.

<a id="b5"></a>

<strong>6.</strong> We can put any of the stamps on first, leaving a problem with a smaller number of cents to solve. Thus the recurrence relation is a<sub>n</sub> = a<sub>n−4</sub> + a<sub>n−6</sub> + a<sub>n−10</sub>. We need 10 initial conditions, and it is easy to see that a<sub>0</sub> = 1, a<sub>1</sub> = a<sub>2</sub> = a<sub>3</sub> = a<sub>5</sub> = a<sub>7</sub> = a<sub>9</sub> = 0, and a<sub>4</sub> = a<sub>6</sub> = a<sub>8</sub> = 1.

[原题](dm-8-review.md#b81)

<a id="b6"></a>

<strong>8.</strong> If we add the equations, we obtain a<sub>n</sub> + b<sub>n</sub> = 2a<sub>n−1</sub>, which means that b<sub>n</sub> = 2a<sub>n−1</sub> −a<sub>n</sub>. If we now substitute this back into the first equation, we have a<sub>n</sub> = a<sub>n−1</sub> + (2a<sub>n−2</sub> − a<sub>n−1</sub>) = 2a<sub>n−2</sub>. The initial conditions are a<sub>0</sub> = 1 (given) and a<sub>1</sub> = 3 (follows from the first recurrence relation and the given initial conditions). We can solve this using the characteristic equation r<sup>2</sup> −2 = 0, but a simpler approach, that avoids irrational numbers, is as follows. It is clear that a<sub>2n</sub> = 2<sup>n</sup>a<sub>0</sub> = 2<sup>n</sup>, and a<sub>2n+1</sub> = 2<sup>n</sup>a<sub>1</sub> = 3 · 2<sup>n</sup>. This is a nice explicit formula, which is all that “solution” really means. We also need a formula for b<sub>n</sub>, of course. From b<sub>n</sub> = 2a<sub>n−1</sub> − a<sub>n</sub> (obtained above), we have b<sub>2n</sub> = 3 · 2<sup>n</sup> − 2<sup>n</sup> = 2<sup>n+1</sup>, and b<sub>2n+1</sub> = 2 · 2<sup>n</sup> − 3 · 2<sup>n</sup> = −2<sup>n</sup>.

[原题](dm-8-review.md#b87)

<a id="b7"></a>

<strong>10.</strong> Following the hint, we let b<sub>n</sub> = log a<sub>n</sub>. Then the recurrence relation becomes b<sub>n</sub> = 3b<sub>n−1</sub> + 2b<sub>n−2</sub>, with initial conditions b<sub>0</sub> = b<sub>1</sub> = 1. This is solved in the usual manner. The characteristic equation is r<sup>2</sup> − 3r − 2 = 0, which gives roots $(3\pm \sqrt {17})/2$. Plugging the initial conditions into the general solution and doing some messy algebra gives

[原题](dm-8-review.md#b90)

<a id="b8"></a>

$$
b_n=\frac{17-\sqrt{17}}{34}\left(\frac{3+\sqrt{17}}2\right)^n+\frac{17+\sqrt{17}}{34}\left(\frac{3-\sqrt{17}}2\right)^n.
$$

<a id="b9"></a>

The solution to the original problem is then $a_n=2^{b_n}$.

<a id="b10"></a>

<strong>12.</strong> The characteristic equation is r<sup>3</sup> −3r<sup>2</sup> + 3r −1 = 0. This factors as (r −1)<sup>3</sup> = 0, so there is only one root, 1, and its multiplicity is 3. Therefore the general solution is a<sub>n</sub> = α<sub>1</sub> + α<sub>2</sub>n + α<sub>3</sub>n<sup>2</sup>. Plugging in the initial conditions gives us 2 = α<sub>1</sub>, 2 = α<sub>1</sub> + α<sub>2</sub> + α<sub>3</sub>, and 4 = α<sub>1</sub> + 2α<sub>2</sub> + 4α<sub>3</sub>. Solving yields α<sub>1</sub> = 2, α<sub>2</sub> = −1, and α<sub>3</sub> = 1. Therefore the solution is a<sub>n</sub> = 2 − n + n<sup>2</sup>.

[原题](dm-8-review.md#b92)

<a id="b11"></a>

<strong>14.</strong> The success of this algorithm relies heavily on the fact that the weights are integers. The time complexity is nW. If the weights are real numbers (or, what effectively amounts to the same thing, W is prohibitively large), then no efficient algorithm is known for solving the knapsack problem. Indeed, the problem is NP-complete.

[原题](dm-8-review.md#b94)

<a id="b12"></a>

<strong>a)</strong> In this case the weight of item j by itself exceeds w, so no subset of the first j items whose total weight does not exceed w can contain item j. Therefore the maximum total weight not exceeding w among the first j items is achieved by a subset of the first j − 1 items, and M(j − 1, w) is that maximum.

<a id="b13"></a>

<strong>b)</strong> The maximum total weight not exceeding w among the first j items either is achieved by using item j or is achieved without using item j. In the latter case, that maximum is the same as the maximum total weight not exceeding w among the first j − 1 items, namely M(j − 1, w). In the latter case, the maximum weight that a subset of the first j − 1 items can contribute is M(j − 1, w − w<sub>j</sub>), so M(j, w) = w<sub>j</sub> + M(j − 1, w − w<sub>j</sub>) in this case.

<a id="b14"></a>

<strong>c)</strong> Without loss of generality, we can assume that each w<sub>j</sub> ≤ W; overweight items cannot contribute to the desired subset, so they can be discarded before we start. We need to compute M(j, w) for all 1 ≤ j ≤ n and all 0 ≤ w ≤ W. To initialize, we set M(1, w) = w<sub>1</sub> for w<sub>1</sub> ≤ w ≤ W, set M(1, w) = 0 for 0 ≤ w &lt; w<sub>1</sub>, and set M(j, 0) = 0 for 1 ≤ j ≤ n. We then loop through j = 2, 3, . . . , n, and for each j loop through w = 1, 2, . . . , W, computing the values of M(j, w) according to the rules given in parts (a) and (b).

<a id="b15"></a>

<strong>d)</strong> The maximum total weight is given by M(n, W). By the way the algorithm works, that value is either M(n − 1, W) or it is w<sub>n</sub> + M(n − 1, W − w<sub>n</sub>). By computing those two quantities, we can determine which it is; in the former case we know that item n is not in the optimal subset, and we can proceed with this same calculation by looking at M(n − 1, W), whereas in the latter case we know that item n is in the optimal subset and we can proceed with this same calculation by looking at M(n − 1, W − w<sub>n</sub>).

<a id="b16"></a>

<strong>16.</strong> The initial conditions L(i, 0) = L(0, j) = 0 are trivial. That L(i, j) = L(i − 1, j − 1) + 1 when the last symbols match follows immediately from Exercise 15a. That L(i, j) = max(L(i, j − 1), L(i − 1, j)) when the last symbols do not match follows immediately from Exercise 15b.

[原题](dm-8-review.md#b103)

<a id="b17"></a>

<strong>18.</strong> The length of the longest common subsequence is given by L(m, n). If a<sub>m</sub> = b<sub>n</sub> then we know that the longest common subsequence ends with that symbol, and the first L(m, n) − 1 symbols can then be found by proceeding with this same calculation by looking at L(m − 1, n − 1). Otherwise we compare L(m, n − 1) and L(m − 1, n) and proceed with this same calculation at the location in the table at which the larger value is located (that value will be the same as L(m, n)).

[原题](dm-8-review.md#b105)

<a id="b18"></a>

<strong>20.</strong> We use the result of [Exercise 31](dm-8-3.md#b167) in [Section 8.3](dm-8-3.md), with a = 3, b = 5, c = 2, and d = 4. Thus the solution is $f(n)=625n^4/311-314n^{\log_5 3}/311$.

[原题](dm-8-review.md#b107)

<a id="b19"></a>

<strong>22.</strong> The algorithm compares the largest elements of the two halves (this is one comparison), and then it compares the smaller largest element with the second largest element of the other half (one more comparison). This is sufficient to determine the largest and second largest elements of the list. (If the list has only one element in it, then the second largest element is declared to be −∞.) Let f(n) be the number of comparisons used by this algorithm on a list of size n. The list is split into two lists, of size ⌊n/2⌋ and ⌈n/2⌉, respectively. Thus our recurrence relation is f(n) = f(⌊n/2⌋) + f(⌈n/2⌉) + 2, with initial condition f(1) = 0. (This algorithm could be made slightly more efficient by having the base cases be n = 2 and n = 3, rather than n = 1.)

[原题](dm-8-review.md#b109)

<a id="b20"></a>

<strong>24. a)</strong> That a<sub>m</sub> is greater than a<sub>m−1</sub> and greater than a<sub>m+1</sub> follows immediately from the definition given. Note that it might happen that a<sub>m</sub> = a<sub>1</sub> or a<sub>m</sub> = a<sub>n</sub>, in which case half of the condition is satisfied vacuously. Furthermore, because the terms strictly increase up to a<sub>m</sub> and strictly decrease afterwards, there cannot be two terms satisfying this condition.

[原题](dm-8-review.md#b111)

<a id="b21"></a>

<strong>b)</strong> If m were less than or equal to i, then the condition a<sub>i</sub> &lt; a<sub>i+1</sub> would violate the fact that the terms in the sequence must decrease once a<sub>m</sub> is encountered.

<a id="b22"></a>

<strong>c)</strong> If m were greater than i, then the condition a<sub>i</sub> &gt; a<sub>i+1</sub> would violate the fact that the terms in the sequence must increase until a<sub>m</sub> is encountered.

<a id="b23"></a>

<strong>d)</strong> The algorithm is similar to binary search. Suppose we have narrowed the search down to a<sub>i</sub>, a<sub>i+1</sub>, . . . , a<sub>j</sub>, where initially i = 1 and j = n. If j − i = 1, then a<sub>m</sub> = a<sub>i</sub>; and if j − i = 2, then a<sub>m</sub> is the larger of a<sub>i</sub> and a<sub>j</sub>. Otherwise, we look at the middle term in that sequence, a<sub>k</sub>, where k = ⌊(i + j)/2⌋. By part (b), if a<sub>k−1</sub> &lt; a<sub>k</sub>, then we know that a<sub>m</sub> must be in a<sub>k</sub>, a<sub>k+1</sub>, . . . , a<sub>j</sub>, so we can replace i by k and iterate. By part (c), if a<sub>k</sub> &gt; a<sub>k+1</sub>, then we know that a<sub>m</sub> must be in a<sub>i</sub>, a<sub>i+1</sub>, . . . , a<sub>k</sub>, so we can replace j by k and iterate. (And if we wish, we could declare that a<sub>m</sub> = a<sub>k</sub> if both of these conditions are met.) The algorithm could also be written recursively.

<a id="b24"></a>

<strong>26. a)</strong>

$$
\Delta a_{n} = 3 - 3 = 0
$$

<strong>b)</strong>

$$
\Delta a_{n} = 4(n + 1) + 7 - (4n + 7) = 4
$$

[原题](dm-8-review.md#b118)

<a id="b25"></a>

<strong>c)</strong>

$$
\Delta a_n=((n+1)^2+(n+1)+1)-(n^2+n+1)=2n+2
$$

<a id="b26"></a>

<strong>28.</strong> We prove something a bit stronger. If a<sub>n</sub> = P(n) is a polynomial of degree at most d, then ∆a<sub>n</sub> is a polynomial of degree at most d − 1. To see this, let P(n) = c<sub>d</sub>n<sup>d</sup> + (lower order terms). Then

[原题](dm-8-review.md#b125)

<a id="b27"></a>

∆P(n) = c<sub>d</sub>(n + 1)<sup>d</sup> + (lower order terms) − c<sub>d</sub>n<sup>d</sup> + (lower order terms)<br>= c<sub>d</sub>n<sup>d</sup> + (lower order terms) − c<sub>d</sub>n<sup>d</sup> + (lower order terms)<br>= (lower order terms).

<a id="b28"></a>

If we apply this result d + 1 times, then we get that ∆<sup>d+1</sup>a<sub>n</sub> has degree at most −1, i.e., is identically 0.

<a id="b29"></a>

<strong>30.</strong> Since it is valid to use the commutative, associative, and distributive laws for absolutely convergent infinite series, we simply write

[原题](dm-8-review.md#b128)

<a id="b30"></a>

$$
(cF+dG)(x)=cF(x)+dG(x)=c\sum_{k=0}^\infty a_k x^k+d\sum_{k=0}^\infty b_k x^k=\sum_{k=0}^\infty(ca_k+db_k)x^k.
$$

<a id="b31"></a>

<strong>32.</strong>

$$
14 + 18 - 22 = 10
$$

[原题](dm-8-review.md#b134)

<a id="b32"></a>

<strong>34.</strong> If the queries are correct, then by inclusion–exclusion the number of students who are freshmen and have not taken courses in either subject must equal 2175 − 1675 − 1074 − 444 + 607 + 350 + 201 − 143 = −3. Since a negative number here is not possible, we conclude that the responses cannot all be accurate.

[原题](dm-8-review.md#b136)

<a id="b33"></a>

<strong>36.</strong> There will be C(7, i) terms involving combinations of i of the sets at a time. Therefore the answer is C(7, 1) + C(7, 2) + C(7, 3) + C(7, 4) + C(7, 5) = 119.

[原题](dm-8-review.md#b138)

<a id="b34"></a>

<strong>38.</strong> For a more compact notation, let us write 1,000,000 as M.

[原题](dm-8-review.md#b140)

<a id="b35"></a>

<strong>a)</strong>

$$
\left\lfloor \frac{M}{2}\right\rfloor + \left\lfloor \frac{M}{3}\right\rfloor + \left\lfloor \frac{M}{5}\right\rfloor - \left\lfloor \frac{M}{2 \cdot 3}\right\rfloor - \left\lfloor \frac{M}{2 \cdot 5}\right\rfloor - \left\lfloor \frac{M}{3 \cdot 5}\right\rfloor + \left\lfloor \frac{M}{2 \cdot 3 \cdot 5}\right\rfloor = 733{,}334
$$

<a id="b36"></a>

<strong>b)</strong>

$$
M -\left\lfloor \frac{M}{7}\right\rfloor -\left\lfloor \frac{M}{11}\right\rfloor -\left\lfloor \frac{M}{13}\right\rfloor + \left\lfloor \frac{M}{7\cdot 11}\right\rfloor + \left\lfloor \frac{M}{7\cdot 13}\right\rfloor + \left\lfloor \frac{M}{11\cdot 13}\right\rfloor -\left\lfloor \frac{M}{7\cdot 11\cdot 13}\right\rfloor = 719{,}281
$$

<a id="b37"></a>

<strong>c)</strong> This is asking for numbers divisible by 3 but not by 21. Since the set of numbers divisible by 21 is a subset of the set of numbers divisible by 3, this is simply ⌊M/3⌋ − ⌊M/21⌋ = 285,714.

<a id="b38"></a>

<strong>40.</strong> After the assignments of the hardest and easiest job have been made, there are 4 different jobs to assign to 3 different employees. No restrictions are stated, so we assume that there are none. Therefore we are just looking for the number of functions from a set with 4 elements to a set with 3 elements, and there are 3<sup>4</sup> = 81 such functions. (If we impose the restriction that every employee must get at least one job, then it is a little harder. In particular, we must rule out all the assignments in which the jobs go only to the two employees that already have jobs. There are 2<sup>4</sup> = 16 such assignments, so the answer would be 81 − 16 = 65 in this case.)

[原题](dm-8-review.md#b150)

<a id="b39"></a>

<strong>42.</strong> We will count the number of bit strings that do contain four consecutive 1’s. Bits 1 through 4 could be 1’s, or bits 2 through 5, or bits 3 through 6, and in each case there are 4 strings meeting those conditions (since the other two bits are free). This gives a total of 12. However we overcounted, since there are ways in which more than one of these can happen. There are 2 strings in which bits 1 through 4 and bits 2 through 5 are 1’s, 2 strings in which bits 2 through 5 and bits 3 through 6 are 1’s, and 1 string in which bits 1 through 4 and bits 3 through 6 are 1’s. Finally, there is 1 string in which all three substrings are 1’s. Thus the number of bit strings with 4 consecutive 1’s is 12 − 2 − 2 − 1 + 1 = 8. Therefore the answer to the exercise is 2<sup>6</sup> − 8 = 56.

[原题](dm-8-review.md#b152)
