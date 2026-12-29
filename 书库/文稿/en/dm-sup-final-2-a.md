# Final Exam 2 Solutions

原版第 58–59 页 · [中文](../zh/dm-sup-final-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-final-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> This set equality can be proved in several different ways. One method is to use set identities already known to hold. We find that $\overline{(A-B)}=\overline{(A\cap\overline B)}=\overline A\cup\overline{(\overline B)}=\overline A\cup B$, where we have used De Morgan’s laws and the double complementation law.

[原题](dm-sup-final-2-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> Suppose that a is an odd integer. Then a = 2k + 1. We have a<sup>4</sup> = (2k + 1)<sup>4</sup> = 16k<sup>4</sup> + 32k<sup>3</sup> + 24k<sup>2</sup> + 8k + 1 = 16(k<sup>4</sup> + 2k<sup>3</sup>) + 8k(3k + 1) + 1. If k is even then 8k = 16l where k = 2l, so a<sup>4</sup> = 16N + 1, where N is an integer. If k is odd then 3k + 1 = 3(2l + 1) + 1 = 6l + 4 = 2m, where m = 3l + 2, so again a<sup>4</sup> = 16N + 1, where N is an integer. It follows that a ≡ 1 (mod 16) whenever a is an odd integer.

[原题](dm-sup-final-2-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> The basis step is completed by noting that postage of 6 cents can be formed using two 3-cent stamps. Now assume that postage of n cents can be formed, where n is a positive integer greater than or equal to 6. If a 3-cent stamp was used to form n cents postage, replace this stamp with a 4-cent stamp to obtain postage of n + 1 cents. Otherwise, if only 4-cent stamps were used, then at least two of them were used, so replace two 4-cent stamps with three 3-cent stamps to obtain postage of n + 1 cents.

[原题](dm-sup-final-2-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> The number of bit strings of length 10 with at least eight 1’s in them equals the number with exactly eight 1’s plus the number with exactly nine 1’s plus the number with exactly ten 1’s. There are C(10, 8) = 10!/(2!8!) = 45 such strings with exactly eight 1’s, C(10, 9) = 10 such strings with exactly nine 1’s, and C(10, 10) = 1 such string with exactly ten 1’s. Hence there are 45 + 10 + 1 = 56 bit strings of length 10 containing at least eight 1’s.

[原题](dm-sup-final-2-q.md#b3)

<a id="b4"></a>

<strong>5.</strong> (a) There are 3<sup>4</sup> = 81 functions from a set with four elements to a set with three elements.

[原题](dm-sup-final-2-q.md#b4)

<a id="b5"></a>

(b) There are no one-to-one functions from a set with four elements to a set with three elements since 4 &gt; 3.

<a id="b6"></a>

(c) There are 3<sup>4</sup> − C(3, 2)2<sup>4</sup> + C(3, 1)1<sup>4</sup> = 81 − 48 + 3 = 36 onto functions from a set with four elements to a set with three elements.

<a id="b7"></a>

<strong>6.</strong> A symmetric relation is determined by specifying whether (i, j) and (j, i) belong to this relation for the pairs with i ≠ j, and whether (i, i) belongs to the relation for all elements i in the set. Since there are eight elements in the set, there are C(8, 2) = 28 pairs (i, j) and (j, i) with i ≠ j, and eight elements i. Hence there are 2<sup>28+8</sup> = 2<sup>36</sup> symmetric relations on a set with eight elements.

[原题](dm-sup-final-2-q.md#b7)

<a id="b8"></a>

<strong>7.</strong> (a) Let a be an integer. Then a ≡ a (mod m) since m | a − a. It follows that R is reflexive. Now suppose that (a, b) ∈ R. Then a ≡ b (mod m) or a ≡ −b (mod m). It is easy to see that b ≡ a (mod m) or b ≡ −a (mod m). Hence (b, a) ∈ R. It follows that R is symmetric. Now assume that (a, b) ∈ R and (b, c) ∈ R. Then a ≡ b (mod m) or a ≡ −b (mod m), and b ≡ c (mod m) or b ≡ −c (mod m). We can easily see that each of the four combinations leads to a ≡ c (mod m) or a ≡ −c (mod m). Hence (a, c) ∈ R, and R is transitive.

[原题](dm-sup-final-2-q.md#b8)

<a id="b9"></a>

(b) Let m = 4. The equivalence classes of R are \[0\]<sub>R</sub> = { a ∈ <strong>Z</strong> | a ≡ 0 (mod 4) } = {. . . , −8, −4, 0, 4, 8, . . .}, \[1\]<sub>R</sub> = { a ∈ <strong>Z</strong> | a ≡ ±1 (mod 4) } = {. . . , −5, −3, −1, 1, 3, 5, . . .}, and \[2\]<sub>R</sub> = { a ∈ <strong>Z</strong> | a ≡ 2 (mod 4) } = {. . . , −6, −2, 2, 6, . . .}.

<a id="b10"></a>

<strong>8.</strong> (a) The graph K<sub>2,5</sub> has two vertices of degree 5 and five vertices of degree 2. Hence it has an Euler path and no Euler circuit.

[原题](dm-sup-final-2-q.md#b10)

<a id="b11"></a>

(b) There is no Hamilton path in this graph since any path containing all five vertices of degree 2 must visit some of the vertices of degree 5 more than once.

<a id="b12"></a>

<strong>9.</strong> There are two nonisomorphic unrooted trees with four vertices, as shown.

[原题](dm-sup-final-2-q.md#b12)

<a id="b13"></a>

![Diagram · Final Exam 2 Solutions · p. 58](../../assets/dm-sup/19-058-004.svg)

<a id="b14"></a>

<strong>10.</strong> We construct the following binary search tree.

[原题](dm-sup-final-2-q.md#b13)

<a id="b15"></a>

![Diagram · Final Exam 2 Solutions · p. 59](../../assets/dm-sup/19-059-001.svg)

<a id="b16"></a>

<strong>11.</strong> The Boolean function x + y + z has the value 1 unless x = y = z = 0, so it has the value 1 for the other seven combinations of the values of these variable. Hence the sum-of-products expansion is f(x, y, z) = x y z + x y z̅ + x y̅ z + x y̅ z̅ + x̅ y z + x̅ y z̅ + x̅ y̅ z.

[原题](dm-sup-final-2-q.md#b14)

<a id="b17"></a>

<strong>12.</strong> (a) The strings in this set are those that begin with an arbitrary number of 0’s followed by two consecutive 1’s, followed by an arbitrary bit string.

[原题](dm-sup-final-2-q.md#b15)

<a id="b18"></a>

(b) The following nondeterministic finite-state automaton recognizes this set.

<a id="b19"></a>

![Diagram · Final Exam 2 Solutions · p. 59](../../assets/dm-sup/19-059-003.svg)

<a id="b20"></a>

<strong>13.</strong> The number of tosses follows a geometric distribution with parameter p = 1/3.

[原题](dm-sup-final-2-q.md#b17)

<a id="b21"></a>

(a) The tack must land point up four times in a row and then point down, and the probability of this is (2/3)<sup>4</sup>(1/3) = 16/243.

<a id="b22"></a>

(b) The expected number of tosses in a geometric distribution is 1/p = 3.
