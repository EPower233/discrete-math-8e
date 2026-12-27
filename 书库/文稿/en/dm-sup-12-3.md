# 12.3 Logic Gates

原版第 6–8 页 · [中文](../zh/dm-sup-12-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> The inputs to the AND gate are x̅ and y̅. The output is then passed through the inverter. Therefore the final output is $\overline{(\overline{x}\,\overline{y})}$. Note that there is a simpler way to form a circuit equivalent to this one, namely x + y.

[原题](dm-12-3.md#b55)

<a id="b1"></a>

<strong>4.</strong> This is similar to the previous three exercises. The output is $\overline{(\overline{x}yz)}(\overline{x}+y+\overline{z})$.

[原题](dm-12-3.md#b59)

<a id="b2"></a>

<strong>6.</strong> We build these circuits up exactly as the expressions are built up. In part (b), for example, we use an AND gate to join the outputs of the inverter (which was applied to the output of the OR gate applied to x and y) and x.

[原题](dm-12-3.md#b63)

<a id="b3"></a>

![Diagram · 12.3 Logic Gates · p. 6](../../assets/dm-sup/16-006-005.svg)

<a id="b4"></a>

<strong>8.</strong> In analogy to the situation with three switches in Example 3, we write down the expression we want the circuit to implement: w x y z + w x y̅ z̅ + w x̅ y z̅ + w x̅ y̅ z + w̅ x y z̅ + w̅ x y̅ z + w̅ x̅ y z + w̅ x̅ y̅ z̅. The circuit will have 32 inputs, combined by AND gates in groups of four, with inverters where necessary, to produce outputs corresponding to the eight minterms in this expression. These outputs are combined with one big OR gate. The circuit is shown below, with the picture rotated for ease of display on the page.

[原题](dm-12-3.md#b69)

<a id="b5"></a>

![Diagram · 12.3 Logic Gates · p. 6](../../assets/dm-sup/16-006-007.svg)

<a id="b6"></a>

<strong>10.</strong> First we must determine what the outputs are to be. Let x and y be the input bits, where we want to compute x − y. There are two outputs: the difference bit z and the borrow bit b. The borrow will be 1 if a borrow is necessary, which happens only when x = 0 and y = 1. Thus b = x̅ y. The difference bit will be 1 when x = 1 and y = 0, and when x = 0 and y = 1; and it will be 0 in the cases in which x = y. Therefore we have z = x̅ y + x y̅, which is the same as b + x y̅. Thus we can draw the half subtractor as shown below. In analogy with Figure 8, we represent the circuit with two inputs and two outputs.

[原题](dm-12-3.md#b71)

<a id="b7"></a>

![Diagram · 12.3 Logic Gates · p. 7](../../assets/dm-sup/16-007-004.svg)

<a id="b8"></a>

<strong>12.</strong> We need to combine half subtractors and full subtractors in much the same way that half adders and full adders were combined to produce a circuit to add binary numbers. The first bit of the answer (z<sub>0</sub>) is the difference bit between the first two bits of the input (x<sub>0</sub> and y<sub>0</sub>), obtained using the half subtractor. The borrow bit output from the half subtractor (b<sub>0</sub>) is then the borrow bit input to the full subtractor for determining the second bit of the answer, and so on. Note that the final borrow b<sub>3</sub> must be 0 and is not used.

[原题](dm-12-3.md#b73)

<a id="b9"></a>

![Diagram · 12.3 Logic Gates · p. 7](../../assets/dm-sup/16-007-005.svg)

<a id="b10"></a>

<strong>14.</strong> Let (s<sub>3</sub>s<sub>2</sub>s<sub>1</sub>s<sub>0</sub>)<sub>2</sub> be the product. We need to write down Boolean expressions for each of these bits. Clearly s<sub>0</sub> = x<sub>0</sub> y<sub>0</sub>. The bit s<sub>1</sub> is a 1 if one, but not both, of the products x<sub>0</sub> y<sub>1</sub> and x<sub>1</sub> y<sub>0</sub> are 1. Therefore we have $s_1=(x_0y_1+x_1y_0)\overline{(x_0 x_1 y_0 y_1)}$. A similar analysis will show that s<sub>2</sub> = x<sub>1</sub> y<sub>1</sub> (x̅<sub>0</sub> + y̅<sub>0</sub>), and that s<sub>3</sub> = x<sub>0</sub> x<sub>1</sub> y<sub>0</sub> y<sub>1</sub>. The circuit we want has one circuit for each of these bits.

[原题](dm-12-3.md#b75)

<a id="b11"></a>

![Diagram · 12.3 Logic Gates · p. 7](../../assets/dm-sup/16-007-008.svg)

<a id="b12"></a>

<strong>16.</strong> The answers here are duals to the answers for Exercise 15. Note that the usual symbol ↓ represents the <em>NOR</em> operation.

[原题](dm-12-3.md#b83)

<a id="b13"></a>

<strong>a)</strong> The circuit is the same as in Exercise 15a, with a NOR gate in place of a NAND gate, since x̅ = x | x = x ↓ x.

<a id="b14"></a>

![Diagram · 12.3 Logic Gates · p. 8](../../assets/dm-sup/16-008-002.svg)

<a id="b15"></a>

<strong>b)</strong> Since x + y = (x ↓ y) ↓ (x ↓ y), the answer is as shown.

<a id="b16"></a>

![Diagram · 12.3 Logic Gates · p. 8](../../assets/dm-sup/16-008-003.svg)

<a id="b17"></a>

<strong>c)</strong> Since xy = (x ↓ x) ↓ (y ↓ y), the answer is as shown.

<a id="b18"></a>

![Diagram · 12.3 Logic Gates · p. 8](../../assets/dm-sup/16-008-004.svg)

<a id="b19"></a>

<strong>d)</strong> We use the representation <math><mi>x</mi><mo lspace=".1em" rspace=".1em">⊕</mo><mi>y</mi></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">+</mo><mi>y</mi><mo stretchy="false">)</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mrow><mo stretchy="false">(</mo><mi>x</mi><mi>y</mi><mo stretchy="false">)</mo></mrow></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mrow><mo stretchy="false">(</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mrow><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">+</mo><mi>y</mi><mo stretchy="false">)</mo></mrow></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover><mo lspace=".1em" rspace=".1em">+</mo><mi>x</mi><mi>y</mi><mo stretchy="false">)</mo></mrow></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">↓</mo><mi>y</mi><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">↓</mo><mo stretchy="false">(</mo><mi>x</mi><mi>y</mi><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">↓</mo><mi>y</mi><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">↓</mo></math> <math><mo stretchy="false">(</mo><mo stretchy="false">(</mo><mi>x</mi><mo lspace=".1em" rspace=".1em">↓</mo><mi>x</mi><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">↓</mo></math> (y ↓ y)), obtaining the following circuit.

<a id="b20"></a>

![Diagram · 12.3 Logic Gates · p. 8](../../assets/dm-sup/16-008-006.svg)

<a id="b21"></a>

<strong>18.</strong> We know that the sum bit in the half adder is s = x ⊕ y = x y̅ + x̅ y. The answer to Exercise 16d shows precisely this gate constructed from NOR gates, so it gives us this part of the answer. Also, the carry bit in the half adder is c = xy. The answer to Exercise 16c shows precisely this gate constructed from NOR gates, so it gives us this part of the answer.

[原题](dm-12-3.md#b85)

<a id="b22"></a>

<strong>20. a)</strong> The initial inputs have depth 0. Therefore the three AND gates all have depth 1, as do their outputs. Therefore the OR gate has depth 2, which is the depth of the circuit.

[原题](dm-12-3.md#b89)

<a id="b23"></a>

<strong>b)</strong> The AND gate at the top of Figure 6 and the two inverters have depth 1, so the AND gate at the bottom has depth 2. Therefore the inputs to the OR gate have depth 1 or 2, so its depth is 3 (one more than the maximum of these), which is the depth of the circuit.

<a id="b24"></a>

<strong>c)</strong> The maximum of the depths of the gates is 3, for the final AND gate, since the inverter feeding it has depth 2. Therefore the depth of the circuit is 3.

<a id="b25"></a>

<strong>d)</strong> We have to be careful here, since the outputs of the half-adder are 3 for the sum but 1 for the carry. So the depth of the half adder at the top of this full adder is 6 for its sum output and 4 for its carry output. The carry output goes through one more gate, giving a total depth of 5 for the OR gate, but the depth of the circuit is 6, because of the output at the upper right.
