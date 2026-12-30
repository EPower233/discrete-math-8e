# 第 12 章 · 测验 2 解答

原版第 49 页 · [English](../en/dm-sup-test-12-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-12-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> 当 x 取值 1 时，x + x y + x y z = 1 + 1 · y + 1 · y z = 1 = x。当 x 取值 0 时，x + x y + x y z = 0 + 0 · y + 0 · y z = 0 + 0 + 0 = 0 = x。因此对于布尔变元 x, y 和 z 的所有取值，该恒等式都成立。

[原题](dm-sup-test-12-2-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> 所求的积之和展开式取值 1 当且仅当 x = y = 1 且 z = 0，或 x = z = 1 且 y = 0，或 y = z = 1 且 x = 0。因此这个积之和展开式为 x y z̅ + x y̅ z + x̅ y z。

[原题](dm-sup-test-12-2-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> 运算符集合 {+, ·} 不具有功能完备性。无法用这两个运算符得到 x̅。要看出这一点，注意 x + x = x 且 x · x = x。因此，凡是只涉及 x 和这个集合中的运算符的表达式，都将等于 x，绝不会等于 x̅。

[原题](dm-sup-test-12-2-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> 用 x, y 和 z 分别表示委员会中三个人的投票情况，投赞成票时相应变元取值 1，投反对票时取值 0。电路应当输出 1 当且仅当这三个变元的值不全相同。函数 $f(x,y,z)=\overline{(x\,y\,z+\overline{x}\,\overline{y}\,\overline{z})}$ 给出这样的输出。因此可以使用下面的电路。

[原题](dm-sup-test-12-2-q.md#b3)

<a id="b4"></a>

![Diagram · Chapter 12 · Test 2 Solutions · p. 49](../../assets/dm-sup/19-049-005.svg)

<a id="b5"></a>

<strong>5.</strong> 构造如下卡诺图。

[原题](dm-sup-test-12-2-q.md#b4)

<a id="b6"></a>

同一字母表示同一组。

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ | 1<sup>B</sup> |   | 1<sup>A</sup> | 1<sup>AB</sup> |
| $\overline{x}$ | 1<sup>B</sup> |   | 1<sup>A</sup> | 1<sup>AB</sup> |

<a id="b7"></a>

由此得到展开式 y̅ + z。
