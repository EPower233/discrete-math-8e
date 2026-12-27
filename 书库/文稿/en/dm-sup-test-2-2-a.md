# Chapter 2 · Test 2 Solutions

原版第 9 页 · [中文](../zh/dm-sup-test-2-2-a.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>1.</strong> We see that <math><mi>A</mi><mo lspace=".1em" rspace=".1em">−</mo><mo stretchy="false">(</mo><mi>B</mi><mo lspace=".1em" rspace=".1em">∩</mo><mi>C</mi><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mi>A</mi><mo lspace=".1em" rspace=".1em">∩</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mrow><mi>B</mi><mo lspace=".1em" rspace=".1em">∩</mo><mi>C</mi></mrow></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mi>A</mi><mo lspace=".1em" rspace=".1em">∩</mo><mo stretchy="false">(</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mi>B</mi></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover><mo lspace=".1em" rspace=".1em">∪</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mi>C</mi></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mi>A</mi><mo lspace=".1em" rspace=".1em">∩</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mi>B</mi></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">∪</mo><mo stretchy="false">(</mo><mi>A</mi><mo lspace=".1em" rspace=".1em">∩</mo><mover accent="true"><mrow style="padding-inline:.055em"><mrow style="border-block-start:.062em solid currentColor;padding-block-start:.125em"><mi>C</mi></mrow></mrow><mo stretchy="false" style="opacity:0;font-size:.01em">¯</mo></mover><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">(</mo><mi>A</mi><mo lspace=".1em" rspace=".1em">−</mo><mi>B</mi><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">∪</mo><mo stretchy="false">(</mo><mi>A</mi><mo lspace=".1em" rspace=".1em">−</mo><mi>C</mi><mo stretchy="false">)</mo></math>. These equalities follow from the definition of the difference of two sets, De Morgan’s law, the distributive law for intersection over union, and the definition of the difference of two sets, respectively.

[原题](dm-sup-test-2-2-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> Note that f(0) = 2⌊0/2⌋ = 0 and f(1) = 2⌊1/2⌋ = 0. Hence f is not one-to-one. Note that f(n) is even for every integer n. Hence f is not onto.

[原题](dm-sup-test-2-2-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> The function f(n) = 2n + 3 is a one-to-one correspondence from the set of positive integers to the set of odd positive integers greater than 3. Hence this set is countable.

[原题](dm-sup-test-2-2-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> We have

[原题](dm-sup-test-2-2-q.md#b3)

<a id="b4"></a>

$$
\sum_{j=1}^{100}2j+5=2\sum_{j=1}^{100}j+\sum_{j=1}^{100}5=2\cdot\frac{100\cdot101}{2}+100\cdot5=10600
$$

<a id="b5"></a>

and

<a id="b6"></a>

$$
\sum_{j=5}^{100}3^j=\sum_{j=0}^{100}3^j-\sum_{j=0}^4 3^j=\frac{3^{101}}{3-1}-\frac{3^5}{3-1}=\frac{3^{101}-3^5}{2}.
$$

<a id="b7"></a>

<strong>5.</strong> This is false. Counterexamples are easy to find. For instance, let <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="19-009-004" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math> and <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="19-009-005" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">B</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>. Then <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="19-009-006" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mi mathvariant="normal" style="font-weight:bold;font-style:italic">B</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math> while <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="19-009-007" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">B</mi><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>.

[原题](dm-sup-test-2-2-q.md#b4)
