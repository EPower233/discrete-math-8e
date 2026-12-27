# 第 5 章 · 测验 2 解答

原版第 21 页 · [English](../en/dm-sup-test-5-2-a.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>1.</strong> 错误在于没有完成基础步骤。

[原题](dm-sup-test-5-2-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> 由于 $\displaystyle \sum_{j=1}^1(2j+1)=3=3\cdot1^2$，基础步骤成立。在归纳步骤中，假设 $\displaystyle \sum_{j=k}^{2k-1}(2j+1)=3k^2$。

[原题](dm-sup-test-5-2-q.md#b1)

<a id="b2"></a>

由此得 <math><msubsup><mo>∑</mo><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">=</mo><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn></mrow><mrow><mn>2</mn><mo stretchy="false">(</mo><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msubsup><mo stretchy="false">(</mo><mn>2</mn><mi>j</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo lspace=".1em" rspace=".1em">=</mo><mi>k</mi></mrow><mrow><mn>2</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></mrow></msubsup><mo stretchy="false">(</mo><mn>2</mn><mi>j</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">−</mo><mo stretchy="false">(</mo><mn>2</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><mn>4</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo stretchy="false">(</mo><mn>4</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>3</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><msup><mi>k</mi><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">+</mo><mn>6</mn><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>3</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><mo stretchy="false">(</mo><mi>k</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><msup><mo stretchy="false">)</mo><mn>2</mn></msup></math>。证明完毕。

<a id="b3"></a>

<strong>3.</strong> 由于一条直线将平面分成 2 · 1 个部分，基础步骤成立。在归纳步骤中，假设通过同一点的 k 条直线将平面分成 2k 个部分。现设有 k + 1 条直线。取其中的 k 条，由归纳假设知它们将平面分成 2k 个部分。加上第 (k + 1) 条直线，恰好把其中两个部分各分成两半。因此这 k + 1 条共点直线把平面分成 2k + 2 = 2 · (k + 1) 个部分。证明完毕。

[原题](dm-sup-test-5-2-q.md#b2)

<a id="b4"></a>

<strong>4.</strong> 设 P(n) 为命题 a<sub>n</sub> ≤ 3<sup>n</sup>。用强归纳法证明。由于 a<sub>1</sub> = 2 ≤ 3 = 3<sup>1</sup> 且 a<sub>2</sub> = 9 ≤ 9 = 3<sup>2</sup>，基础步骤成立。在归纳步骤中，假设对 1 ≤ j ≤ k，P(j) 为真。则对 1 ≤ j ≤ k 有 a<sub>j</sub> ≤ 3<sup>j</sup>。因此 a<sub>k+1</sub> = 2a<sub>k</sub> + 3a<sub>k−1</sub> ≤ 2 · 3<sup>k</sup> + 3 · 3<sup>k−1</sup> = 2 · 3<sup>k</sup> + 3<sup>k</sup> = 3 · 3<sup>k</sup> = 3<sup>k+1</sup>。这表明 P(k + 1) 也为真，证明完毕。

[原题](dm-sup-test-5-2-q.md#b3)

<a id="b5"></a>

<strong>5.</strong> 可以使用下面的递归过程。

[原题](dm-sup-test-5-2-q.md#b4)

<a id="b6"></a>

```
procedure x(n : nonnegative integer)
if n = 0 then return 3
else return x(n − 1) · x(n − 1)
```
