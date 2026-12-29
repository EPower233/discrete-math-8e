# Final Exam 1 Solutions

原版第 55–56 页 · [中文](../zh/dm-sup-final-1-a.md) · [目录](../目录.md)

[试卷](dm-sup-final-1-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> Suppose that x ∈ A. Then x ∈ A∪B, so x ∈ A∩(A∪B). Conversely, suppose that x ∈ A∩(A∪B). Then x ∈ A. Hence A ∩ (A ∪ B) = A.

[原题](dm-sup-final-1-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> We find that 2 does not divide 16,575, but 3 does with 16,575/3 = 5525. We see that 3 does not divide 5525, but 5 does with 5525/5 = 1105. We see that 5 divides 1105 with 1105/5 = 221. We see that neither 5, 7, nor 11 divides 221. However, 13 does, with 221/13 = 17. Hence 16,575 = 3 · 5<sup>2</sup> · 13 · 17.

[原题](dm-sup-final-1-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> (a) Suppose that a ≡ b (mod 5). Then 5 | a − b, so there is an integer k such that a − b = 5k. It follows that a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b) = (a + b)5k. Hence a<sup>2</sup> − b<sup>2</sup> = 5l, where l = (a + b)k. It follows that 5 | a<sup>2</sup> − b<sup>2</sup>, so a<sup>2</sup> ≡ b<sup>2</sup> (mod 5).

[原题](dm-sup-final-1-q.md#b2)

<a id="b3"></a>

(b) We see that 1<sup>2</sup> ≡ 4<sup>2</sup> (mod 5), but 1 ≢ 4 (mod 5).

<a id="b4"></a>

<strong>4.</strong> The basis step follows since 1! = 1 = 2<sup>0</sup>. For the inductive hypothesis assume that n! ≥ 2<sup>n−1</sup>. Then (n + 1)! = (n + 1) · n! ≥ (n + 1) · 2<sup>n−1</sup> ≥ 2 · 2<sup>n−1</sup> = 2<sup>n</sup>.

[原题](dm-sup-final-1-q.md#b4)

<a id="b5"></a>

<strong>5.</strong> The basis step is completed by noting that a<sub>1</sub> = 10 and a<sub>2</sub> = 5 are both divisible by 5. For the inductive step assume that a<sub>k</sub> is divisible by 5 for every positive integer k with k &lt; n, where n ≥ 3. It follows that a<sub>n</sub> = 2a<sub>n−1</sub> + 3a<sub>n−2</sub> is divisible by 5, since the sum of two integers divisible by 5 is also divisible by 5.

[原题](dm-sup-final-1-q.md#b5)

<a id="b6"></a>

<strong>6.</strong> The number of bit strings of length 10 with at least one 0 in them is the number of all bits strings of length 10 minus the number of bits strings of length 10 with no 0’s in them. This is 2<sup>10</sup> − 1 = 1024 − 1 = 1023.

[原题](dm-sup-final-1-q.md#b6)

<a id="b7"></a>

<strong>7.</strong> (a) There are 4<sup>3</sup> = 64 functions from a set with three elements to a set with four elements.

[原题](dm-sup-final-1-q.md#b7)

<a id="b8"></a>

(b) There are 4 · 3 · 2 = 24 one-to-one functions from a set with three elements to a set with four elements.

<a id="b9"></a>

(c) There are no onto functions from a set with three elements to a set with four elements.

<a id="b10"></a>

<strong>8.</strong> A push of buttons in the combinations is either the push of one of the five buttons or the simultaneous push of one of C(5, 2) = 10 combinations of two of the five buttons. Hence there are 15 · 15 · 15 = 3375 possible combinations for the door lock.

[原题](dm-sup-final-1-q.md#b10)

<a id="b11"></a>

<strong>9.</strong> Let a<sub>n</sub> denote the number of ways to climb n stairs if stairs can be climbed one, two, or three at a time. Suppose that n is a positive integer, n ≥ 4. A person can climb n stairs by going up n − 1 stairs and then climbing one stair, by going up n − 2 stairs and then climbing two stairs, or by going up n − 3 stairs and then climbing three stairs. Hence a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + a<sub>n−3</sub>. Note that a<sub>1</sub> = 1 since there is only one way to climb one stair, a<sub>2</sub> = 2 since two stairs can be climbed one stair at a time or two stairs at once, and a<sub>3</sub> = 4 since we can climb three stairs by taking stairs one at a time, by going up two stairs followed by one stair, by going up one stair followed by two stairs, or by taking all three stairs at once.

[原题](dm-sup-final-1-q.md#b11)

<a id="b12"></a>

<strong>10.</strong> The number of integers not exceeding 1000 that are not divisible by either 8 or 12 is 1000 minus the number of these integers that are divisible by either 8 or 12. Using the principle of inclusion–exclusion, we see that there are ⌊1000/8⌋ + ⌊1000/12⌋ − ⌊1000/24⌋ = 125 + 83 − 41 = 167 such integers, where we used the fact that the integers divisible by both 8 and 12 are those divisible by lcm(8, 12) = 24. Hence there are 1000 − 167 = 833 positive integers not exceeding 1000 that are not divisible by either 8 or 12.

[原题](dm-sup-final-1-q.md#b12)

<a id="b13"></a>

<strong>11.</strong> (a) Since x − x = 0 is an even integer for every real number x it follows that R is reflexive. If (x, y) ∈ R then x − y is an even integer. It follows that y − x = −(x − y) is also an even integer. Hence R is symmetric. Now suppose that (x, y) ∈ R and (y, z) ∈ R. Then x−y and y −z are even integers. Since x − z = (x − y) + (y − z) and the sum of two even integers is again even, it follows that x − z is also an even integer. This shows that R is transitive. We conclude that R is an equivalence relation.

[原题](dm-sup-final-1-q.md#b13)

<a id="b14"></a>

(b) We have \[1\]<sub>R</sub> = { x | x − 1 is an even integer }. Hence \[1\]<sub>R</sub> = { x | x = 1 + 2k where k is an integer }. In other words, \[1\]<sub>R</sub> is the set of odd integers. Similarly, $[\frac12]_R=\{\,x\mid x-\frac12$ is an even integer }. Hence $[\frac12]_R=\{\,x\mid x=\frac12+2k$ where k is an integer }. This is the set $\{\ldots,-\frac72,-\frac32,\frac12,\frac52,\frac92,\ldots\}$.

<a id="b15"></a>

<strong>12.</strong> (a) The graph K<sub>3,4</sub> has 3 + 4 = 7 vertices and 3 · 4 = 12 edges.

[原题](dm-sup-final-1-q.md#b15)

<a id="b16"></a>

(b) K<sub>3,4</sub> is not planar since it contains a subgraph isomorphic to K<sub>3,3</sub>, which is not planar.

<a id="b17"></a>

(c) K<sub>3,4</sub> has three vertices of degree 4 and four vertices of degree 3. Since there are more than two vertices of odd degree, there is no Euler path in this graph, and therefore also no Euler circuit.

<a id="b18"></a>

(d) The chromatic number of K<sub>3,4</sub> is 2 since this graph is bipartite.

<a id="b19"></a>

<strong>13.</strong> A depth-first spanning tree of K<sub>3,4</sub> is shown on the left and a breadth-first spanning tree of K<sub>3,4</sub> is shown on the right. (Note that the first answer depends on the part of the graph you start in.)

[原题](dm-sup-final-1-q.md#b20)

<a id="b20"></a>

![Diagram · Final Exam 1 Solutions · p. 56](../../assets/dm-sup/19-056-001.svg)

<a id="b21"></a>

<strong>14.</strong> The sum-of-products expansion is f(x, y, z) = x y z + x y̅ z̅ + x̅ y z̅ + x̅ y̅ z.

[原题](dm-sup-final-1-q.md#b23)

<a id="b22"></a>

<strong>15.</strong> The set recognized is the set represented by (<strong>01</strong>)<sup>∗</sup>.

[原题](dm-sup-final-1-q.md#b24)

<a id="b23"></a>

<strong>16.</strong> The number of flips follows a geometric distribution with parameter p = 1/2.

[原题](dm-sup-final-1-q.md#b26)

<a id="b24"></a>

(a) The coin must land heads four times in a row and then tails, and the probability of this is (1/2)<sup>5</sup> = 1/32.

<a id="b25"></a>

(b) The expected number of flips in a geometric distribution is 1/p = 2.
