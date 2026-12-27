# 5.2 Strong Induction and Well-Ordering

原版第 10–15 页 · [中文](../zh/dm-sup-5-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>Important note about notation for proofs by mathematical induction</strong><strong>:</strong> <em>In performing the inductive step,</em> <em>it really does not matter what letter we use. We see in the text the proof of</em> (∀j ≤k P(j)) → P(k + 1)<em>; but it would</em> <em>be just as valid to prove</em> (∀j ≤n P(j)) → P(n + 1)<em>, since the</em> k <em>in the first case and the</em> n <em>in the second case are</em> <em>just dummy variables. Furthermore, we could also take the inductive hypothesis to be</em> ∀j &lt;n P(j) <em>and then prove</em> P(n)<em>. We will use all three notations in this</em> Guide<em>.</em>

<a id="b1"></a>

<strong>2.</strong> Let P(n) be the statement that the n<sup>th</sup> domino falls. We want to prove that P(n) is true for all positive integers n. For the basis step we note that the given conditions tell us that P(1), P(2), and P(3) are true. For the inductive step, fix k ≥ 3 and assume that P(j) is true for all j ≤ k. We want to show that P(k + 1) is true. Since k ≥ 3, k − 2 is a positive integer less than or equal to k, so by the inductive hypothesis we know that P(k − 2) is true. That is, we know that the (k − 2)<sup>nd</sup> domino falls. We were told that “when a domino falls, the domino three farther down in the arrangement also falls,” so we know that the domino in position (k − 2) + 3 = k + 1 falls. This is P(k + 1).

[原题](dm-5-2.md#b95)

<a id="b2"></a>

Note that we didn’t use strong induction exactly as stated in the text. Instead, we considered all the cases n = 1, n = 2, and n = 3 as part of the basis step. We could have more formally included n = 2 and n = 3 in the inductive step as a special case. Writing our proof this way, the basis step is just to note that the first domino falls, so P(1) is true. For the inductive step, if k = 1 or k = 2, then we are already told that the second and third domino fall, so P(k + 1) is true in those cases. If k &gt; 2, then the inductive hypothesis tells us that the (k − 2)<sup>nd</sup> domino falls, so the domino in position (k − 1) + 2 = k + 1 falls.

<a id="b3"></a>

<strong>4. a)</strong> P(18) is true, because we can form 18 cents of postage with one 4-cent stamp and two 7-cent stamps. P(19) is true, because we can form 19 cents of postage with three 4-cent stamps and one 7-cent stamp. P(20) is true, because we can form 20 cents of postage with five 4-cent stamps. P(21) is true, because we can form 20 cents of postage with three 7-cent stamps.

> 校注　本句验证 P(21)，三张 7 美分邮票共计 21 美分。原页把金额重复印成了上一句的 20 美分。

[原题](dm-5-2.md#b102)

<a id="b4"></a>

<strong>b)</strong> The inductive hypothesis is the statement that using just 4-cent and 7-cent stamps we can form j cents postage for all j with 18 ≤ j ≤ k, where we assume that k ≥ 21.

<a id="b5"></a>

<strong>c)</strong> In the inductive step we must show, assuming the inductive hypothesis, that we can form k + 1 cents postage using just 4-cent and 7-cent stamps.

<a id="b6"></a>

<strong>d)</strong> We want to form k + 1 cents of postage. Since k ≥ 21, we know that P(k − 3) is true, that is, that we can form k −3 cents of postage. Put one more 4-cent stamp on the envelope, and we have formed k + 1 cents of postage, as desired.

<a id="b7"></a>

<strong>e)</strong> We have completed both the basis step and the inductive step, so by the principle of strong induction, the statement is true for every integer n greater than or equal to 18.

<a id="b8"></a>

<strong>6. a)</strong> We can form the following amounts of postage as indicated: 3 = 3, 6 = 3 + 3, 9 = 3 + 3 + 3, 10 = 10, 12 = 3 + 3 + 3 + 3, 13 = 10 + 3, 15 = 3 + 3 + 3 + 3 + 3, 16 = 10 + 3 + 3, 18 = 3 + 3 + 3 + 3 + 3 + 3, 19 = 10 + 3 + 3 + 3, 20 = 10 + 10. By having considered all the combinations, we know that the gaps in this list cannot be filled. We claim that we can form all amounts of postage greater than or equal to 18 cents using just 3-cent and 10-cent stamps.

[原题](dm-5-2.md#b111)

<a id="b9"></a>

<strong>b)</strong> Let P(n) be the statement that we can form n cents of postage using just 3-cent and 10-cent stamps. We want to prove that P(n) is true for all n ≥ 18. The basis step, n = 18, is handled above. Assume that we can form k cents of postage (the inductive hypothesis); we will show how to form k + 1 cents of postage. If the k cents included two 10-cent stamps, then replace them by seven 3-cent stamps (7 · 3 = 2 · 10 + 1). Otherwise, k cents was formed either from just 3-cent stamps, or from one 10-cent stamp and k − 10 cents in 3-cent stamps. Because k ≥ 18, there must be at least three 3-cent stamps involved in either case. Replace three 3-cent stamps by one 10-cent stamp, and we have formed k + 1 cents in postage (10 = 3 · 3 + 1).

<a id="b10"></a>

<strong>c)</strong> P(n) is the same as in part (b). To prove that P(n) is true for all n ≥ 18, we note for the basis step that from part (a), P(n) is true for n = 18, 19, 20. Assume the inductive hypothesis, that P(j) is true for all j with 18 ≤ j ≤ k, where k is a fixed integer greater than or equal to 20. We want to show that P(k + 1) is true. Because k − 2 ≥ 18, we know that P(k − 2) is true, that is, that we can form k − 2 cents of postage. Put one more 3-cent stamp on the envelope, and we have formed k + 1 cents of postage, as desired. In this proof our inductive hypothesis included all values between 18 and k inclusive, and that enabled us to jump back three steps to a value for which we knew how to form the desired postage.

<a id="b11"></a>

<strong>8.</strong> Since both 25 and 40 are multiples of 5, we cannot form any amount that is not a multiple of 5. So let’s determine for which values of n we can form 5n dollars using these gift certificates, the first of which provides 5 copies of $5, and the second of which provides 8 copies. We can achieve the following values of n: 5 = 5, 8 = 8, 10 = 5 + 5, 13 = 8 + 5, 15 = 5 + 5 + 5, 16 = 8 + 8, 18 = 8 + 5 + 5, 20 = 5 + 5 + 5 + 5 + 5, 21 = 8 + 8 + 5, 23 = 8 + 5 + 5 + 5, 24 = 8 + 8 + 8, 25 = 5 + 5 + 5 + 5 + 5, 26 = 8 + 8 + 5 + 5, 28 = 8 + 5 + 5 + 5 + 5, 29 = 8 + 8 + 8 + 5, 30 = 5 + 5 + 5 + 5 + 5 + 5, 31 = 8 + 8 + 5 + 5 + 5, 32 = 8 + 8 + 8 + 8. By having considered all the combinations, we know that the gaps in this list cannot be filled. We claim that we can form total amounts of the form 5n for all n ≥ 28 using these gift certificates. (In other words, $135 is the largest multiple of $5 that we cannot achieve.)

[原题](dm-5-2.md#b115)

<a id="b12"></a>

To prove this by strong induction, let P(n) be the statement that we can form 5n dollars in gift certificates using just 25-dollar and 40-dollar certificates. We want to prove that P(n) is true for all n ≥ 28. From our work above, we know that P(n) is true for n = 28, 29, 30, 31, 32. Assume the inductive hypothesis, that P(j) is true for all j with 28 ≤ j ≤ k, where k is a fixed integer greater than or equal to 32. We want to show that P(k + 1) is true. Because k − 4 ≥ 28, we know that P(k − 4) is true, that is, that we can form 5(k − 4) dollars. Add one more $25-dollar certificate, and we have formed 5(k + 1) dollars, as desired.

<a id="b13"></a>

<strong>10.</strong> We claim that it takes exactly n − 1 breaks to separate a bar (or any connected piece of a bar obtained by horizontal or vertical breaks) into n pieces. We use strong induction. If n = 1, this is trivially true (one piece, no breaks). Assume the strong inductive hypothesis, that the statement is true for breaking into k or fewer pieces, and consider the task of obtaining k + 1 pieces. We must show that it takes exactly k breaks. The process must start with a break, leaving two smaller pieces. We can view the rest of the process as breaking one of these pieces into i + 1 pieces and breaking the other piece into k − i pieces, for some i between 0 and k−1, inclusive. By the inductive hypothesis it will take exactly i breaks to handle the first piece and k−i−1 breaks to handle the second piece. Therefore the total number of breaks will be 1 + i + (k − i − 1) = k, as desired.

[原题](dm-5-2.md#b117)

<a id="b14"></a>

<strong>12.</strong> The basis step is to note that 1 = 2<sup>0</sup>. Notice for subsequent steps that 2 = 2<sup>1</sup>, 3 = 2<sup>1</sup> + 2<sup>0</sup>, 4 = 2<sup>2</sup>, 5 = 2<sup>2</sup> + 2<sup>0</sup>, and so on. Indeed this is simply the representation of a number in binary form (base two). Assume the inductive hypothesis, that every positive integer up to k can be written as a sum of distinct powers of 2. We must show that k + 1 can be written as a sum of distinct powers of 2. If k + 1 is odd, then k is even, so 2<sup>0</sup> was not part of the sum for k. Therefore the sum for k + 1 is the same as the sum for k with the extra term 2<sup>0</sup> added. If k + 1 is even, then (k + 1)/2 is a positive integer, so by the inductive hypothesis (k + 1)/2 can be written as a sum of distinct powers of 2. Increasing each exponent by 1 doubles the value and gives us the desired sum for k + 1.

[原题](dm-5-2.md#b119)

<a id="b15"></a>

<strong>14.</strong> We prove this using strong induction. It is clearly true for n = 1, because no splits are performed, so the sum computed is 0, which equals n(n − 1)/2 when n = 1. Assume the strong inductive hypothesis, and suppose that our first splitting is into piles of i stones and n−i stones, where i is a positive integer less than n. This gives a product i(n − i). The rest of the products will be obtained from splitting the piles thus formed, and so by the inductive hypothesis, the sum of the products will be i(i − 1)/2 + (n − i)(n − i − 1)/2. So we must show that

[原题](dm-5-2.md#b121)

<a id="b16"></a>

$$
i(n-i)+\frac{i(i-1)}2+\frac{(n-i)(n-i-1)}2=\frac{n(n-1)}2
$$

<a id="b17"></a>

no matter what i is. This follows by elementary algebra, and our proof is complete.

<a id="b18"></a>

<strong>16.</strong> We follow the hint to show that there is a winning strategy for the first player in Chomp played on a 2 × n board that starts by removing the rightmost cookie in the bottom row. Note that this leaves a board with n cookies in the top row and n−1 cookies in the bottom row. It suffices to prove by strong induction on n that a player presented with such a board will lose if his opponent plays properly. We do this by showing how the opponent can return the board to this form following any nonfatal move this player might make. The basis step is n = 1, and in that case only the poisoned cookie remains, so the player loses. Assume the inductive hypothesis (that the statement is true for all smaller values of n). If the player chooses a nonpoisoned cookie in the top row, then that leaves another board with two rows of equal length, so again the opponent chooses the rightmost cookie in the bottom row, and we are back to the hopeless situation, for some board with fewer than n cookies in the top row. If the player chooses the cookie in the m<sup>th</sup> column from the left in the bottom row (where necessarily m &lt; n), then the opponent chooses the cookie in the (m + 1)<sup>st</sup> column from the left in the top row, and once again we are back to the hopeless situation, with m cookies in the top row.

[原题](dm-5-2.md#b123)

<a id="b19"></a>

<strong>18.</strong> We prove something slightly stronger: If a convex n-gon whose vertices are labeled consecutively as v<sub>m</sub>, v<sub>m+1</sub>, . . . , v<sub>m+n−1</sub> is triangulated, then the triangles can be numbered from m to m + n−3 so that v<sub>i</sub> is a vertex of triangle i for i = m, m + 1, . . . , m + n−3. (The statement we are asked to prove is the case m = 1.) The basis step is n = 3, and there is nothing to prove. For the inductive step, assume the inductive hypothesis that the statement is true for polygons with fewer than n vertices, and consider any triangulation of a convex n-gon whose vertices are labeled consecutively as v<sub>m</sub>, v<sub>m+1</sub>, . . . , v<sub>m+n−1</sub>. One of the diagonals in the triangulation must have either v<sub>m+n−1</sub> or v<sub>m+n−2</sub> as an endpoint (otherwise, the region containing v<sub>m+n−1</sub> would not be a triangle). So there are two cases. If the triangulation uses diagonal v<sub>k</sub>v<sub>m+n−1</sub>, then we apply the inductive hypothesis to the two polygons formed by this diagonal, renumbering v<sub>m+n−1</sub> as v<sub>k+1</sub> in the polygon that contains v<sub>m</sub>. This gives us the desired numbering of the triangles, with numbers v<sub>m</sub> through v<sub>k−1</sub> in the first polygon and numbers v<sub>k</sub> through v<sub>m+n−3</sub> in the second polygon. If the triangulation uses diagonal v<sub>k</sub>v<sub>m+n−2</sub>, then we apply the inductive hypothesis to the two polygons formed by this diagonal, renumbering v<sub>m+n−2</sub> as v<sub>k+1</sub> and v<sub>m+n−1</sub> as v<sub>k+2</sub> in the polygon that contains v<sub>m+n−1</sub>, and renumbering all the vertices by adding 1 to their indices in the other polygon. This gives us the desired numbering of the triangles, with numbers v<sub>m</sub> through v<sub>k</sub> in the first polygon and numbers v<sub>k+1</sub> through v<sub>m+n−3</sub> in the second polygon. Note that we did not need the convexity of our polygons.

[原题](dm-5-2.md#b125)

<a id="b20"></a>

<strong>20.</strong> The proof takes several pages and can be found in an article titled “Polygons Have Ears” by Gary H. Meisters in <em>The American Mathematical Monthly</em> <strong>82</strong> (1975) 648–651.

[原题](dm-5-2.md#b127)

<a id="b21"></a>

<strong>22.</strong> The basis step for this induction is no problem, because for n = 3, there can be no diagonals and therefore there are two vertices that are not endpoints of the diagonals. (Note, though, that Q(3) is not true.) For n = 4, there can be at most one diagonal, and the two vertices that are not its endpoints satisfy the requirements for both P(4) and Q(4). We look at the inductive steps.

[原题](dm-5-2.md#b134)

<a id="b22"></a>

<strong>a)</strong> The proof would presumably try to go something like this. Given a polygon with its set of nonintersecting diagonals, think of one of those diagonals as splitting the polygon into two polygons, each of which then has a set of nonintersecting diagonals. By the inductive hypothesis, each of the two polygons has at least two vertices that are not endpoints of any of these diagonals. We would hope that these two vertices would be the vertices we want. However, one or both of them in each case might actually be endpoints of that separating diagonal, which is a side, not a diagonal, of the smaller polygons. Therefore we have no guarantee that <em>any</em> of the points we found do what we want them to do in the original polygon.

<a id="b23"></a>

<strong>b)</strong> As in part (a), given a polygon with its set of nonintersecting diagonals, think of one of those diagonals— let’s call it uv—as splitting the polygon into two polygons, each of which then has a set of nonintersecting diagonals. By the inductive hypothesis, each of the two polygons has at least two nonadjacent vertices that are not endpoints of any of these diagonals. Furthermore, the two vertices in each case cannot both be u and v, because u and v are adjacent. Therefore there is a vertex w in one of the smaller polygons and a vertex x in the other that differ from u and v and are not endpoints of any of the diagonals. Clearly w and x do what we want them to do in the original polygon—they are not adjacent and they are not the endpoints of any of the diagonals.

<a id="b24"></a>

<strong>24.</strong> Call a suitee w and a suitor m “possible” for each other if there exists a stable assignment in which m and w are paired. We will prove that if a suitee w rejects a suitor m, then w is impossible for m. Since the suitors propose in their preference order, the desired conclusion follows. The proof is by induction on the round in which the rejection happens. We will let m be Bob and w be Alice in our discussion. If it is the first round, then say that Bob and Ted both propose to Alice (necessarily the first choice of each of them), and Alice rejects Bob because she prefers Ted. There can be no stable assignment in which Bob is paired with Alice, because then Alice and Ted would form an unstable pair (Alice prefers Ted to Bob, and Ted prefers Alice to everyone else so in particular prefers her to his mate). So assume the inductive hypothesis, that every suitor who has been rejected so far is impossible for every suitee who has rejected him. At this point Bob proposes to Alice and Alice rejects him in favor of, say, Ted. The reason that Ted has proposed to Alice is that she is his favorite among everyone who has not already rejected him; but by the inductive hypothesis, all the suitees who have rejected him are impossible for him. But now there can be no stable assignment in which Bob and Alice are paired, because such an assignment would again leave Alice and Ted unhappy—Alice because she prefers Ted to Bob, and Ted because he prefers Alice to the person he ended up with (remember that by the inductive hypothesis, he cannot have ended up with anyone he prefers to Alice). This completes the inductive step.

[原题](dm-5-2.md#b140)

<a id="b25"></a>

For more information, see the seminal article on this topic (“College Admissions and the Stability of Marriage” by David Gale and Lloyd S. Shapley in <em>The American Mathematical Monthly</em> <strong>69</strong> (1962) 9–15) or a definitive book (<em>The Stable Marriage Problem: Structure and Algorithms</em> by Dan Gusfield and Robert W. Irving (MIT Press, 1989)).

<a id="b26"></a>

<strong>26. a)</strong> Clearly these conditions tell us that P(n) is true for the even values of n, namely, 0, 2, 4, 6, 8,.... Also, it is clear that there is no way to be sure that P(n) is true for other values of n.

[原题](dm-5-2.md#b146)

<a id="b27"></a>

<strong>b)</strong> Clearly these conditions tell us that P(n) is true for the values of n that are multiples of 3, namely, 0, 3, 6, 9, 12,.... Also, it is clear that there is no way to be sure that P(n) is true for other values of n.

<a id="b28"></a>

<strong>c)</strong> These conditions are sufficient to prove by induction that P(n) is true for all nonnegative integers n.

<a id="b29"></a>

<strong>d)</strong> We immediately know that P(0), P(2), and P(3) are true, and clearly there is no way to be sure that P(1) is true. Once we have P(2) and P(3), the inductive step P(n) → P(n + 2) gives us the truth of P(n) for all n ≥ 2.

<a id="b30"></a>

<strong>28.</strong> We prove by strong induction on n that P(n) is true for all n ≥ b. The basis step is n = b, which is true by the given conditions. For the inductive step, fix an integer k ≥ b and assume the inductive hypothesis that if P(j) is true for all j with b ≤ j ≤ k, then P(k + 1) is true. There are two cases. If k + 1 ≤ b + j, then P(k + 1) is true by the given conditions. On the other hand, if k + 1 &gt; b + j, then the given conditional statement has its antecedent true by the inductive hypothesis and so again P(k + 1) follows.

[原题](dm-5-2.md#b152)

<a id="b31"></a>

<strong>30.</strong> The flaw comes in the inductive step, where we are implicitly assuming that k ≥ 1 in order to talk about a<sup>k−1</sup> in the denominator (otherwise the exponent is not a nonnegative integer, so we cannot apply the inductive hypothesis). Our basis step was n = 0, so we are not justified in assuming that k ≥ 1 when we try to prove the statement for k + 1 in the inductive step. Indeed, it is precisely at n = 1 that the proposition breaks down.

[原题](dm-5-2.md#b157)

<a id="b32"></a>

<strong>32.</strong> The proof is invalid for k = 4. We cannot increase the postage from 4 cents to 5 cents by either of the replacements indicated, because there is no 3-cent stamp present and there is only one 4-cent stamp present. There is also a minor flaw in the inductive step, because the condition that j ≥ 3 is not mentioned.

[原题](dm-5-2.md#b162)

<a id="b33"></a>

<strong>34.</strong> We use the technique from part (b) of Exercise 33. We are thinking of k as fixed and using induction on n. If n = 1, then the sum contains just one term, which is just k!, and the right-hand side is also k!, so the proposition is true in this case. Next we assume the inductive hypothesis,

[原题](dm-5-2.md#b169)

<a id="b34"></a>

$$
\sum_{j=1}^n j(j+1)(j+2)\cdots(j+k-1)=\frac{n(n+1)(n+2)\cdots(n+k)}{k+1},
$$

<a id="b35"></a>

and prove the statement for n + 1, namely,

<a id="b36"></a>

$$
\sum_{j=1}^{n+1}j(j+1)(j+2)\cdots(j+k-1)=\frac{(n+1)(n+2)\cdots(n+k)(n+k+1)}{k+1}.
$$

<a id="b37"></a>

We have

<a id="b38"></a>

$$
\begin{aligned}\sum_{j=1}^{n+1}j(j+1)(j+2)\cdots(j+k-1)&=\left(\sum_{j=1}^n j(j+1)(j+2)\cdots(j+k-1)\right)+(n+1)(n+2)\cdots(n+k)\\&=\frac{n(n+1)(n+2)\cdots(n+k)}{k+1}+(n+1)(n+2)\cdots(n+k)\\&=(n+1)(n+2)\cdots(n+k)\left(\frac n{k+1}+1\right)\\&=(n+1)(n+2)\cdots(n+k)\cdot\frac{n+k+1}{k+1},\end{aligned}
$$

<a id="b39"></a>

as desired.

<a id="b40"></a>

<strong>36. a)</strong> That S is nonempty is trivial, since letting s = 1 and t = 1 gives a + b, which is certainly a positive integer in S.

[原题](dm-5-2.md#b171)

<a id="b41"></a>

<strong>b)</strong> The well-ordering property asserts that every nonempty set of positive integers has a least element. Since we just showed that S is a nonempty set of positive integers, it has a least element, which we will call c.

<a id="b42"></a>

<strong>c)</strong> If d is a divisor of a and of b, then it is also a divisor of as and bt, and hence of their sum. Since c is such a sum, d is a divisor of c.

<a id="b43"></a>

<strong>d)</strong> This is the hard part. By symmetry it is enough to show one of these, say that c | a. Assume (for a proof by contradiction) that c ∤ a. Then by the division algorithm ([Section 4.1](dm-4-1.md)), we can write a = qc + r, where 0 &lt; r &lt; c. Now c = as + bt (for appropriate choices of s and t), since c ∈ S, so we can compute that r = a−qc = a−q(as + bt) = a(1−qs) + b(−qt). This expresses the positive integer r as a linear combination with integer coefficients of a and b and hence tells us that r ∈ S. But since r &lt; c, this contradicts the choice of c. Therefore our assumption that c ∤ a is wrong, and c | a, as desired.

<a id="b44"></a>

<strong>e)</strong> We claim that the c found in this exercise is the greatest common divisor of a and b. Certainly by part (d) it is a common divisor of a and b. On the other hand, part (c) tells us that every common divisor of a and b is a divisor of (and therefore no greater than) c. Thus c is a greatest common divisor of a and b. Of course the greatest common divisor is unique, since one cannot have two numbers, each of which is greater than the other.

<a id="b45"></a>

<strong>38.</strong> In [Exercise 48](dm-1-8.md#b251) of [Section 1.8](dm-1-8.md), we found a closed path that snakes its way around an 8×8 checkerboard to cover all the squares, and using that we were able to prove that when one black and one white square are removed, the remaining board can be covered with dominoes. The same reasoning works for any size board, so it suffices to show that any board with an even number of squares has such a snaking path. Note that a board with an even number of squares must have either an even number of rows or an even number of columns, so without loss of generality, assume that it has an even number of rows, say 2n rows and m columns. Number the squares in the usual manner, so that the first row contains squares 1 to m from left to right, the second row contains squares m + 1 to 2m from left to right, and so on, with the final row containing squares (2n−1)m + 1 to 2nm from left to right.

[原题](dm-5-2.md#b178)

<a id="b46"></a>

We will prove the stronger statement that any such board contains a path that includes the top row traversed from left to right. The basis step is n = 1, and in that case the path is simply 1, 2, . . . , m, 2m, 2m − 1, . . . , m + 1, 1. Assume the inductive hypothesis and consider a board with 2n + 2 rows. By the inductive hypothesis, the board obtained by deleting the top two rows has a closed path that includes its top row from left to right (i.e., 2m + 1, 2m + 2, . . . , 3m). Replace this subsequence by 2m + 1, m + 1, 1, 2, . . . , m, 2m, 2m − 1, . . . , m + 2, 2m + 2, . . . , 3m, and we have the desired path.

<a id="b47"></a>

<strong>40.</strong> If x &lt; y then y −x is a positive real number, and its reciprocal 1/(y −x) is a positive real number, so we can choose a positive integer A &gt; 1/(y − x). (Technically this is the Archimedean property of the real numbers; see [Appendix 1](dm-app-1.md).) Now look at ⌊x⌋ + (j/A) for positive integers j. Each of these is a rational number. Choose j to be the least positive integer such that this number is greater than x. Such a j exists by the well-ordering property, since clearly if j is large enough, then ⌊x⌋ + (j/A) exceeds x. (Note that j = 0 results in a value not greater than x.) So we have r = ⌊x⌋ + (j/A) &gt; x but ⌊x⌋ + ((j − 1)/A) = r − (1/A) ≤ x. From this last inequality, substituting y − x for 1/A (which only makes the left-hand side smaller) we have r − (y − x) &lt; x, whence r &lt; y, as desired.

[原题](dm-5-2.md#b180)

<a id="b48"></a>

<strong>42.</strong> The strong induction principle clearly implies ordinary induction, for if one has shown that P(k) → P(k + 1), then it automatically follows that \[P(1)∧· · ·∧P(k)\] → P(k + 1); in other words, strong induction can always be invoked whenever ordinary induction is used.

[原题](dm-5-2.md#b182)

<a id="b49"></a>

Conversely, suppose that P(n) is a statement that one can prove using strong induction. Let Q(n) be P(1) ∧ · · · ∧ P(n). Clearly ∀nP(n) is logically equivalent to ∀nQ(n). We show how ∀nQ(n) can be proved using ordinary induction. First, Q(1) is true because Q(1) = P(1) and P(1) is true by the basis step for the proof of ∀nP(n) by strong induction. Now suppose that Q(k) is true, i.e., P(1) ∧ · · · ∧ P(k) is true. By the proof of ∀nP(n) by strong induction it follow that P(k + 1) is true. But Q(k) ∧ P(k + 1) is just Q(k + 1). Thus we have proved ∀nQ(n) by ordinary induction.
