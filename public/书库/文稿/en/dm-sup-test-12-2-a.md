# Chapter 12 · Test 2 Solutions

原版第 49 页 · [中文](../zh/dm-sup-test-12-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-12-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> When x has the value 1, then x + x y + x y z = 1 + 1 · y + 1 · y z = 1 = x. When x has the value 0, then x + x y + x y z = 0 + 0 · y + 0 · y z = 0 + 0 + 0 = 0 = x. Hence this identity holds for all values of the Boolean variables x, y, and z.

[原题](dm-sup-test-12-2-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> We want the sum-of-products expansion that has the value 1 if and only if x = y = 1 and z = 0, or x = z = 1 and y = 0, or y = z = 1 and x = 0. Hence, this sum-of-products expansion is x y z̅ + x y̅ z + x̅ y z.

[原题](dm-sup-test-12-2-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> The set of operators {+, ·} is not functionally complete. There is no way to obtain x̅ from these two operators. To see this, note that x + x = x and x · x = x. Therefore every expression involving x and the operators in this set will be equal to x, never x̅.

[原题](dm-sup-test-12-2-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> Let x, y, and z represent the votes of the three people on the committee with a variable taking the value 1 if the vote is affirmative and the value 0 if the vote is negative. The circuit should produce an output of 1 if and only if not all three of the variables have the same value. The function $f(x,y,z)=\overline{(x\,y\,z+\overline{x}\,\overline{y}\,\overline{z})}$ gives this output. Hence we can use the following circuit.

[原题](dm-sup-test-12-2-q.md#b3)

<a id="b4"></a>

![Diagram · Chapter 12 · Test 2 Solutions · p. 49](../../assets/dm-sup/19-049-005.svg)

<a id="b5"></a>

<strong>5.</strong> We construct the following K-map.

[原题](dm-sup-test-12-2-q.md#b4)

<a id="b6"></a>

Matching letters identify a group.

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ | 1<sup>B</sup> |   | 1<sup>A</sup> | 1<sup>AB</sup> |
| $\overline{x}$ | 1<sup>B</sup> |   | 1<sup>A</sup> | 1<sup>AB</sup> |

<a id="b7"></a>

This gives us the expansion y̅ + z.
