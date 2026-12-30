# Supplementary Exercises for Chapter 12

原版第 15–16 页 · [中文](../zh/dm-sup-12-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> If z = 0, then the equation is the true statement 0 = 0, independent of x and y. Hence the answer is no.

[原题](dm-12-review.md#b61)

<a id="b1"></a>

<strong>b)</strong> This is dual to part (a), so the answer is again no (take z = 1 this time).

<a id="b2"></a>

<strong>c)</strong> Here the answer is yes. If we take this equation and take the exclusive <em>OR</em> of both sides with z, then, since z ⊕ z = 0 and s ⊕ 0 = s for all s, the equation reduces to x = y.

<a id="b3"></a>

<strong>d)</strong> If we take z = 1, then both sides equal 0, so the answer is no.

<a id="b4"></a>

<strong>e)</strong> This is dual to part (d), so again the answer is no.

<a id="b5"></a>

<strong>4.</strong> A simple example is the function F(x, y, z) = x. Indeed $\overline{F(\overline{x},\overline{y},\overline{z})}=\overline{\overline{x}}=x=F(x,y,z)$.

[原题](dm-12-review.md#b74)

<a id="b6"></a>

<strong>6. a)</strong> Since x + y is certainly 1 whenever x = 1, we see that F ≤ G. Clearly the reverse relationship does not hold, since we could have x = 0 and y = 1.

[原题](dm-12-review.md#b77)

<a id="b7"></a>

<strong>b)</strong> If G(x, y) = 1, then necessarily x = y = 1, whence F(x, y) = 1 + 1 = 1. Thus G ≤ F. It is not true that F ≤ G, since we can take x = 1 and y = 0.

<a id="b8"></a>

<strong>c)</strong> Neither F ≤ G nor G ≤ F holds. For the first, take x = y = 0, and for the second take x = y = 1.

<a id="b9"></a>

<strong>8.</strong> First suppose that F + G ≤ H. We must show that F ≤ H and G ≤ H. By symmetry it is enough to show that F ≤ H. So suppose that F(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1. Then clearly (F + G)(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1 as well. Now since we are given F + G ≤ H, we conclude that H(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1, as desired.

[原题](dm-12-review.md#b84)

<a id="b10"></a>

For the converse, assume that F ≤ H and G ≤ H. We want to show that F + G ≤ H. Suppose that (F + G)(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1. This means that either F(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1 or G(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1. In either case, by the assumption we conclude that H(x<sub>1</sub>, . . . , x<sub>n</sub>) = 1, and the proof is complete.

<a id="b11"></a>

<strong>10.</strong> The picture is the 4-cube.

[原题](dm-12-review.md#b86)

<a id="b12"></a>

![Diagram · Supplementary Exercises for Chapter 12 · p. 15](../../assets/dm-sup/16-015-002.svg)

<a id="b13"></a>

<strong>12.</strong> From the definition, it is obvious that the value is 1 if and only if either x and y are both 1 or x and y are both 0. This is exactly what x y + x̅ y̅ says, so the identity holds.

[原题](dm-12-review.md#b92)

<a id="b14"></a>

<strong>14. a)</strong> This is clear from looking at the definition in the two cases x = 0 and x = 1.

[原题](dm-12-review.md#b94)

<a id="b15"></a>

<strong>b)</strong> This is clear from looking at the definition in the two cases x = 0 and x = 1.

<a id="b16"></a>

<strong>c)</strong> This is clear from the symmetry of the definition.

<a id="b17"></a>

<strong>16.</strong> It is not functionally complete. Every expression involving just x and the operator must have the value 1 when x = 1; thus we cannot achieve x̅ with just this operator.

[原题](dm-12-review.md#b99)

<a id="b18"></a>

<strong>18. a)</strong> The first XOR gate has input x̅ and y, so its output is x̅ ⊕ y. Thus the output of the entire circuit is (x̅ ⊕ y) ⊕ x. Note that by the properties of ⊕, this simplifies to 1 ⊕ y = y̅.

[原题](dm-12-review.md#b107)

<a id="b19"></a>

<strong>b)</strong> This is similar to part (a). The answer is ((x ⊕ y) ⊕ (x̅ ⊕ z)) ⊕ (y̅ ⊕ z̅), which simplifies to 1.

<a id="b20"></a>

<strong>20.</strong> We use four AND gates, the outputs of which are joined by an OR gate.

[原题](dm-12-review.md#b113)

<a id="b21"></a>

![Diagram · Supplementary Exercises for Chapter 12 · p. 16](../../assets/dm-sup/16-016-002.svg)

<a id="b22"></a>

<strong>22.</strong> In each case we need to give the weights and the threshold.

[原题](dm-12-review.md#b118)

<a id="b23"></a>

<strong>a)</strong> Let the weight on x be −1, and let the threshold be −1/2. If x = 1, then the value is −1, which is not greater than the threshold; if x = 0, then the value is 0, which is greater than the threshold. Thus the value is greater than the threshold if and only if x̅ = 1.

<a id="b24"></a>

<strong>b)</strong> We can take the weights on x and y to be 1 each, and the threshold to be 1/2. Then the weighted sum is greater than the threshold if and only if x = 1 or y = 1, as desired.

<a id="b25"></a>

<strong>c)</strong> We can take the weights on x and y to be 1 each, and the threshold to be 3/2. Then the weighted sum is greater than the threshold if and only if x = y = 1, as desired.

<a id="b26"></a>

<strong>d)</strong> We can take the weights on x and y to be −1 each, and the threshold to be −3/2. Then the weighted sum is greater than the threshold if and only if x = 0 or y = 0, as desired.

<a id="b27"></a>

<strong>e)</strong> We can take the weights on x and y to be −1 each, and the threshold to be −1/2. Then the weighted sum is greater than the threshold if and only if x = y = 0, as desired.

<a id="b28"></a>

<strong>f)</strong> In this case we can take the weight on x to be 2, and the weights on y and z to be 1 each. The threshold is 3/2. In order for the weighted sum to be greater than the threshold, we need either x = 1 or y = z = 1, which is precisely what we need for x + yz to have the value 1.

<a id="b29"></a>

<strong>g)</strong> This is similar to part (f). Take the weights on w, x, y, and z to be 2, 1, 1, and 2, respectively, and the threshold to be 3/2.

<a id="b30"></a>

<strong>h)</strong> Note that the function is equivalent to xz(w + y̅). Thus we want weights and a threshold that requires x and z to be 1 in order to get past the threshold, but in addition requires either w = 1 or y = 0. A little thought will convince one that letting the weights on x and z be 1, the weight on w be 1/2, and the weight on y be −1/2 will do the job, if the threshold is 9/4.

<a id="b31"></a>

<strong>24.</strong> We prove this by contradiction, assuming that this is a threshold function. Suppose that the weights on w, x, y, and z are a, b, c, and d, respectively, and let the threshold be T. Since w = x = 1 and y = z = 0 gives a value of 1, we need a + b ≥ T. Similarly we need c + d ≥ T. On the other hand, since w = y = 1 and x = z = 0 gives a value of 0, we need a + c &lt; T. Similarly we need b + d &lt; T. Adding the first two inequalities shows that a + b + c + d ≥ 2T; adding the last two shows that a + b + c + d &lt; 2T. This contradiction tells us that wx + yz is not a threshold function.

[原题](dm-12-review.md#b128)
