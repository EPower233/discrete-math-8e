# 第 5 章 · 测验 1 解答

原版第 19 页 · [English](../en/dm-sup-test-5-1-a.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>1.</strong> 由于 $\displaystyle \sum_{j=0}^0(j+1)=0+1=(0+1)(0+2)/2$，基础步骤成立。在归纳步骤中，假设

[原题](dm-sup-test-5-1-q.md#b0)

<a id="b1"></a>

$\displaystyle \sum_{j=0}^k(j+1)=(k+1)(k+2)/2$。由此得

<a id="b2"></a>

$$
\begin{aligned}\sum_{j=0}^{k+1}(j+1)&=\sum_{j=0}^k(j+1)+[(k+1)+1]\\&=(k+1)(k+2)/2+[(k+1)+1]\\&=(k+1)(k+2)/2+(k+2)\\&=(k+2)[(k+1)/2+1]\\&=(k+2)(k+3)/2\\&=[(k+1)+1][(k+1)+2]/2.\end{aligned}
$$

<a id="b3"></a>

这就完成了数学归纳法证明。

<a id="b4"></a>

<strong>2.</strong> 由于 3<sup>7</sup> = 2187 &lt; 5040 = 7!，基础步骤成立。在归纳步骤中，假设 3<sup>k</sup> &lt; k!，其中 k 是大于或等于 7 的正整数。由归纳假设得 3<sup>k+1</sup> = 3 · 3<sup>k</sup> &lt; 3 · k! &lt; (k + 1)k! = (k + 1)!。证明完毕。

[原题](dm-sup-test-5-1-q.md#b1)

<a id="b5"></a>

<strong>3.</strong> 用六张 3 美元纸币可以凑出 18 美元。现在假设可以凑出 n 美元，其中 n ≥ 18。假设至少用了两张 10 美元纸币。则可以用七张 3 美元纸币替换两张 10 美元纸币，凑出 n + 1 美元。否则，若用了零张或一张 10 美元纸币，就至少用了三张 3 美元纸币。于是用一张 10 美元纸币替换三张 3 美元纸币，凑出 n + 1 美元。

[原题](dm-sup-test-5-1-q.md#b2)

<a id="b6"></a>

<strong>4.</strong> 有 <math><msub><mi>a</mi><mn>0</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>2</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mi>a</mi><mn>0</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>2</mn><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mi>a</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>3</mn><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">=</mo><mn>8</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mi>a</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>8</mn><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">=</mo><mn>63</mn></math> 和 <math><msub><mi>a</mi><mn>4</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mi>a</mi><mn>3</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>63</mn><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">=</mo><mn>3968</mn></math>。

[原题](dm-sup-test-5-1-q.md#b3)

<a id="b7"></a>

<strong>5.</strong> 可以用下面的过程递归地计算 na。

[原题](dm-sup-test-5-1-q.md#b4)

<a id="b8"></a>

```
procedure mult(a : real number, n : positive integer)
if n = 1 then return a
else return a + mult(a, n − 1)
```
