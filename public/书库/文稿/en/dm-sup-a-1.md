# Appendix 1 · Axioms for the Real Numbers and the Positive Integers

原版第 1–2 页 · [中文](../zh/dm-sup-a-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> This proof is similar to the proof of Theorem 2, that the additive inverse of each real number is unique. In fact, we can just mimic that proof, changing addition to multiplication and 0 to 1 throughout. Let x be a nonzero real number. Suppose that y and z are both multiplicative inverses of x. Then

[原题](dm-app-1.md#b84)

<a id="b1"></a>

|   |   |
| --- | --- |
| y = 1 · y | (by the multiplicative identity law) |
| = (z · x) · y | (because z is a multiplicative inverse of x) |
| = z · (x · y) | (by the associative law for multiplication) |
| = z · 1 | (because y is a multiplicative inverse of x) |
| = z | (by the multiplicative identity law). |

<a id="b2"></a>

It follows that y = z.

<a id="b3"></a>

<strong>4.</strong> To show that a number equals −(x + y), the additive inverse of x + y, it suffices to show that this number plus x + y equals 0, because Theorem 2 guarantees that additive inverses are unique. We have

[原题](dm-app-1.md#b86)

<a id="b4"></a>

|   |   |
| --- | --- |
| ((−x) + (−y)) + (x + y) = ((−y) + (−x)) + (x + y) | (by the commutative law) |
| = (−y) + ((−x) + (x + y)) | (by the associative law) |
| = (−y) + ((−x) + x) + y) | (by the associative law) |
| = (−y) + (0 + y) | (by the additive inverse law) |
| = (−y) + y | (by the additive identity law) |
| = 0 | (by the additive inverse law), |

<a id="b5"></a>

as desired.

<a id="b6"></a>

<strong>6.</strong> If x + z = y + z, then adding the additive inverse of z to both sides gives another equality. But (x + z) + (−z) = x + (z + (−z)) = x + 0 = x by the associative, inverse, and identity laws, and similarly for the right-hand side. Thus x = y.

[原题](dm-app-1.md#b88)

<a id="b7"></a>

<strong>8.</strong> If x = y, then by definition x − y = x + (−y) = x + (−x). But this equals 0 by the additive inverse law. Conversely, if x − y = x + (−y) = 0, then x is the additive inverse of −y (additive inverses are unique by Theorem 2). Thus x = −(−y). But by Exercise 7, −(−y) = y, so we have proved that x = y.

[原题](dm-app-1.md#b90)

<a id="b8"></a>

<strong>10.</strong> Since multiplicative inverses are unique (Theorem 4), it suffices to show that (y/x) · (x/y) = 1, that is, (y·(1/x))·(x·(1/y)) = 1. Applying the associative law twice gives us (y·(1/x))·(x·(1/y)) = y·(((1/x)·x)·(1/y)), which equals y · (1 · (1/y)) = y · (1/y) = 1, as desired.

[原题](dm-app-1.md#b92)

<a id="b9"></a>

<strong>12.</strong> If 1/x were equal to 0, then we would have 1 = (1/x)·x = 0·x = 0 (by Theorem 5), contradicting the axiom that 0 ≠ 1. If 1/x were less than 0, then we could multiply both sides by the positive number x (by the multiplicative compatibility law) to get 1 &lt; 0·x = 0 (by Theorem 5), which we saw in the proof of Theorem 7 cannot be true. Therefore by the trichotomy law, 1/x &gt; 0.

[原题](dm-app-1.md#b94)

<a id="b10"></a>

<strong>14.</strong> This follows immediately from the multiplicative compatibility law (and the commutative law and Theorem 5), by multiplying both sides of 0 &gt; y by x.

[原题](dm-app-1.md#b96)

<a id="b11"></a>

<strong>16.</strong> If x = 0, then x<sup>2</sup> = 0 by Theorem 5. (Note that x<sup>2</sup> is just a shorthand notation for x · x.) This proves the “if” part by contraposition, since if x<sup>2</sup> = 0, then x<sup>2</sup> is not greater than 0 (by trichotomy). For the “only if” part, it follows from the multiplicative compatibility law that if x &gt; 0 then x · x &gt; 0, and it follows from Exercise 15 that if x &lt; 0 then x · x &gt; 0. By trichotomy these are the only two cases that need to be considered.

[原题](dm-app-1.md#b98)

<a id="b12"></a>

<strong>18.</strong> By Exercise 12, if x and y are positive, so are 1/x and 1/y. Therefore we can use the multiplicative compatibility law to multiply both sides of x &lt; y by 1/x and then by 1/y, and after some simplifications (using the commutative, associative, inverse, and identity laws) we reach 1/y &lt; 1/x, as desired.

[原题](dm-app-1.md#b100)

<a id="b13"></a>

<strong>20.</strong> Call the numbers a and b, with a &lt; b. If a is negative and b is positive, then 0 is the desired real number. If a &lt; b &lt; 0, then if we can find a rational number c between −b and −a, then the rational number −c will be between a and b. Therefore we can restrict our attention to the case in which a and b are positive. Notice that b − a is a positive real number. By Exercise 19 we can find an integer n such that n · (b − a) &gt; 1, which is equivalent to n· b &gt; n· a + 1. Now look at the set of natural numbers that are greater than n· a. By the Archimedean property, this set is nonempty, and so by the well-ordering property there is a least positive integer m such that m &gt; n · a. We claim that m &lt; n · b. If not, then we have m ≥ n · b &gt; n · a + 1, so m − 1 &gt; n · a, contradicting the choice of m (because m − 1 is positive). Therefore we have proved that n · a &lt; m &lt; n · b, from which it follows that a &lt; m/n &lt; b, and m/n is our desired rational number.

[原题](dm-app-1.md#b102)

<a id="b14"></a>

<strong>22.</strong> The proof practically writes itself if we just use the definitions. First note that the restriction that the second entry is nonzero is preserved by these operations, because if x ≠ 0 and z ≠ 0, then by Theorem 6 we know that x · z ≠ 0. We want to show that if (w, x) ≈ (w<sup>′</sup>, x<sup>′</sup>) and (y, z) ≈ (y<sup>′</sup>, z<sup>′</sup>), then (w · z + x · y, x · z) ≈ (w<sup>′</sup> · z<sup>′</sup> + x<sup>′</sup> · y<sup>′</sup>, x<sup>′</sup> · z<sup>′</sup>) and that (w · y, x · z) ≈ (w<sup>′</sup> · y<sup>′</sup>, x<sup>′</sup> · z<sup>′</sup>). Thus we are given that w · x<sup>′</sup> = x · w<sup>′</sup> and that y · z<sup>′</sup> = z · y<sup>′</sup>, and we want to show that (w · z + x · y) · (x<sup>′</sup> · z<sup>′</sup>) = (x · z) · (w<sup>′</sup> · z<sup>′</sup> + x<sup>′</sup> · y<sup>′</sup>) and that (w · y) · (x<sup>′</sup> · z<sup>′</sup>) = (x · z) · (w<sup>′</sup> · y<sup>′</sup>). For the second of the desired conclusions, multiply together the two given equations, and we get the desired equality (applying the associative and commutative laws). For the first, if we multiply out the two sides (i.e., use the distributive law), then we see that the expression on the right is obtained from the expression on the left by making the substitutions implied by the given equations (again applying the associative and commutative laws as needed).

[原题](dm-app-1.md#b105)
