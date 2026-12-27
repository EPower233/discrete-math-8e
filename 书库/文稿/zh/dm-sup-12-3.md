# 12.3 逻辑门

原版第 6–8 页 · [English](../en/dm-sup-12-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 与门的输入为 x̅ 和 y̅。然后将输出送入反相器。因此最终输出为 $\overline{(\overline{x}\,\overline{y})}$。注意，有一种更简单的方法可以构造与该电路等价的电路，即实现 x + y。

[原题](dm-12-3.md#b55)

<a id="b1"></a>

<strong>4.</strong> 本题与前三道练习类似。输出为 $\overline{(\overline{x}yz)}(\overline{x}+y+\overline{z})$。

[原题](dm-12-3.md#b59)

<a id="b2"></a>

<strong>6.</strong> 完全按照表达式的构造方式来构造这些电路。例如在 (b) 部分中，用一个与门将反相器的输出（反相器接在一个或门之后，该或门的输入为 x 和 y) 与 x 组合起来。

[原题](dm-12-3.md#b63)

<a id="b3"></a>

![Diagram · 12.3 Logic Gates · p. 6](../../assets/dm-sup/16-006-005.svg)

<a id="b4"></a>

<strong>8.</strong> 类比例 3 中有三个开关的情形，写出希望电路实现的表达式 w x y z + w x y̅ z̅ + w x̅ y z̅ + w x̅ y̅ z + w̅ x y z̅ + w̅ x y̅ z + w̅ x̅ y z + w̅ x̅ y̅ z̅。该电路有 32 个输入，每四个一组用与门组合起来，必要时使用反相器，以产生对应于该表达式中八个最小项的输出。用一个大的或门将这些输出组合起来。电路如下图所示，为便于在页面上展示，已将图旋转。

[原题](dm-12-3.md#b69)

<a id="b5"></a>

![Diagram · 12.3 Logic Gates · p. 6](../../assets/dm-sup/16-006-007.svg)

<a id="b6"></a>

<strong>10.</strong> 首先必须确定输出应该是什么。设 x 和 y 是输入位，要计算 x − y。有两个输出，即差位 z 和借位 b。需要借位时，借位为 1，这只在 x = 0 且 y = 1 时发生。因此 b = x̅ y。当 x = 1 且 y = 0 或 x = 0 且 y = 1 时，差位为 1，而在 x = y 时，差位为 0。因此有 z = x̅ y + x y̅，这与 b + x y̅ 相同。于是可以画出下图所示的半减器。仿照图 8，将电路表示为有两个输入和两个输出的形式。

[原题](dm-12-3.md#b71)

<a id="b7"></a>

![Diagram · 12.3 Logic Gates · p. 7](../../assets/dm-sup/16-007-004.svg)

<a id="b8"></a>

<strong>12.</strong> 需要将半减器和全减器组合起来，其方法与把半加器和全加器组合成二进制数加法电路的方法大致相同。结果的第一位 (z<sub>0</sub>) 是两个输入的第一位 (x<sub>0</sub> 和 y<sub>0</sub>) 的差位，用半减器求得。然后将半减器输出的借位 (b<sub>0</sub>) 作为确定结果第二位的全减器的借位输入，依此类推。注意，最后的借位 b<sub>3</sub> 必为 0，且不使用。

[原题](dm-12-3.md#b73)

<a id="b9"></a>

![Diagram · 12.3 Logic Gates · p. 7](../../assets/dm-sup/16-007-005.svg)

<a id="b10"></a>

<strong>14.</strong> 设乘积为 (s<sub>3</sub>s<sub>2</sub>s<sub>1</sub>s<sub>0</sub>)<sub>2</sub>。需要写出其中每一位的布尔表达式。显然 s<sub>0</sub> = x<sub>0</sub> y<sub>0</sub>。若两个积 x<sub>0</sub> y<sub>1</sub> 和 x<sub>1</sub> y<sub>0</sub> 中恰好有一个为 1，则位 s<sub>1</sub> 为 1。因此有 $s_1=(x_0y_1+x_1y_0)\overline{(x_0 x_1 y_0 y_1)}$。类似的分析将表明 s<sub>2</sub> = x<sub>1</sub> y<sub>1</sub> (x̅<sub>0</sub> + y̅<sub>0</sub>) 且 s<sub>3</sub> = x<sub>0</sub> x<sub>1</sub> y<sub>0</sub> y<sub>1</sub>。所求电路中每一位都有一个相应的电路。

[原题](dm-12-3.md#b75)

<a id="b11"></a>

![Diagram · 12.3 Logic Gates · p. 7](../../assets/dm-sup/16-007-008.svg)

<a id="b12"></a>

<strong>16.</strong> 这里的答案与练习 15 的答案对偶。注意，通常用符号 ↓ 表示或非运算。

[原题](dm-12-3.md#b83)

<a id="b13"></a>

<strong>a)</strong> 该电路与练习 15a 的电路相同，只是用或非门替换与非门，因为 x̅ = x | x = x ↓ x。

<a id="b14"></a>

![Diagram · 12.3 Logic Gates · p. 8](../../assets/dm-sup/16-008-002.svg)

<a id="b15"></a>

<strong>b)</strong> 由于 x + y = (x ↓ y) ↓ (x ↓ y)，答案如图所示。

<a id="b16"></a>

![Diagram · 12.3 Logic Gates · p. 8](../../assets/dm-sup/16-008-003.svg)

<a id="b17"></a>

<strong>c)</strong> 由于 xy = (x ↓ x) ↓ (y ↓ y)，答案如图所示。

<a id="b18"></a>

![Diagram · 12.3 Logic Gates · p. 8](../../assets/dm-sup/16-008-004.svg)

<a id="b19"></a>

<strong>d)</strong> 用表示式 <math><mi>x</mi><mo lspace=".1em" rspace=".1em">⊕</mo><mi>y</mi></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">+</mo><mi>y</mi><mo stretchy="false">)</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mrow><mo stretchy="false">(</mo><mi>x</mi><mi>y</mi><mo stretchy="false">)</mo></mrow></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mrow><mo stretchy="false">(</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mrow><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">+</mo><mi>y</mi><mo stretchy="false">)</mo></mrow></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover><mo lspace=".1em" rspace=".1em">+</mo><mi>x</mi><mi>y</mi><mo stretchy="false">)</mo></mrow></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">↓</mo><mi>y</mi><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">↓</mo><mo stretchy="false">(</mo><mi>x</mi><mi>y</mi><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">↓</mo><mi>y</mi><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">↓</mo></math> <math><mo stretchy="false">(</mo><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">↓</mo><mi>x</mi><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">↓</mo></math> (y ↓ y))，得到下面的电路。

<a id="b20"></a>

![Diagram · 12.3 Logic Gates · p. 8](../../assets/dm-sup/16-008-006.svg)

<a id="b21"></a>

<strong>18.</strong> 已知半加器中的和位为 s = x ⊕ y = x y̅ + x̅ y。练习 16d 的答案恰好给出了用或非门构造的这个门，所以它给出了这部分答案。此外，半加器中的进位为 c = xy。练习 16c 的答案恰好给出了用或非门构造的这个门，所以它给出了这部分答案。

[原题](dm-12-3.md#b85)

<a id="b22"></a>

<strong>20. a)</strong> 初始输入的深度为 0。因此三个与门的深度都为 1，它们的输出的深度也都为 1。于是或门的深度为 2，这就是电路的深度。

[原题](dm-12-3.md#b89)

<a id="b23"></a>

<strong>b)</strong> 图 6 上方的与门和两个反相器的深度均为 1，所以下方的与门的深度为 2。因此或门各输入的深度为 1 或 2，故或门的深度为 3（比这些深度的最大值大一），这就是电路的深度。

<a id="b24"></a>

<strong>c)</strong> 各门的深度中最大的是最后一个与门的深度 3，因为为它提供输入的反相器的深度为 2。因此电路的深度为 3。

<a id="b25"></a>

<strong>d)</strong> 这里需要小心，因为半加器的和输出的深度为 3，而进位输出的深度为 1。因而这个全加器上方的半加器的和输出的深度为 6，进位输出的深度为 4。进位输出再经过一个门，使或门的总深度达到 5，但由于右上角的输出，电路的深度为 6。
