# Chapter 5 · Test 2 Solutions

原版第 21 页 · [中文](../zh/dm-sup-test-5-2-a.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>1.</strong> The error is that no basis step has been done.

[原题](dm-sup-test-5-2-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> The basis step holds since $\displaystyle \sum_{j=1}^1(2j+1)=3=3\cdot1^2$. For the inductive step assume that $\displaystyle \sum_{j=k}^{2k-1}(2j+1)=3k^2$.

[原题](dm-sup-test-5-2-q.md#b1)

<a id="b2"></a>

It follows that <math><msubsup><mo>∑</mo><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">=</mo><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow><mrow><mn>2</mn><mo stretchy="false">(</mo><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msubsup><mo stretchy="false">(</mo><mn>2</mn><mi>j</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">=</mo><mi>k</mi></mrow><mrow><mn>2</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msubsup><mo stretchy="false">(</mo><mn>2</mn><mi>j</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">−</mo><mo stretchy="false">(</mo><mn>2</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><mn>4</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><mn>4</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>3</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><msup><mi>k</mi><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">+</mo><mn>6</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>3</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><mo stretchy="false">(</mo><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><msup><mo stretchy="false">)</mo><mn>2</mn></msup></math>. This completes the proof.

<a id="b3"></a>

<strong>3.</strong> The basis step follows since one line divides the plane into 2 · 1 parts. For the inductive step assume that k lines passing through a point divide the plane into 2k parts. Suppose that we have k + 1 lines. If we take k of these lines, by the inductive hypothesis they divide the plane into 2k parts. Adding the (k + 1)<sup>st</sup> line splits exactly two of these parts in two. Hence these k + 1 concurrent lines split the plane into 2k + 2 = 2 · (k + 1) parts. This completes the proof.

[原题](dm-sup-test-5-2-q.md#b2)

<a id="b4"></a>

<strong>4.</strong> Let P(n) be the proposition that a<sub>n</sub> ≤ 3<sup>n</sup>. The proof uses strong induction. The basis step follows since a<sub>1</sub> = 2 ≤ 3 = 3<sup>1</sup>, and a<sub>2</sub> = 9 ≤ 9 = 3<sup>2</sup>. For the inductive step assume that P(j) is true for 1 ≤ j ≤ k. Then a<sub>j</sub> ≤ 3<sup>j</sup> for 1 ≤ j ≤ k. Hence a<sub>k+1</sub> = 2a<sub>k</sub> + 3a<sub>k−1</sub> ≤ 2 · 3<sup>k</sup> + 3 · 3<sup>k−1</sup> = 2 · 3<sup>k</sup> + 3<sup>k</sup> = 3 · 3<sup>k</sup> = 3<sup>k+1</sup>. This shows that P(k + 1) is also true, and our proof is complete.

[原题](dm-sup-test-5-2-q.md#b3)

<a id="b5"></a>

<strong>5.</strong> We can use the following recursive procedure.

[原题](dm-sup-test-5-2-q.md#b4)

<a id="b6"></a>

```
procedure x(n : nonnegative integer)
if n = 0 then return 3
else return x(n − 1) · x(n − 1)
```
