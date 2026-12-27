# 2.6 矩阵

原版第 26–28 页 · [English](../en/dm-sup-2-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 只需将对应元素逐一相加。

[原题](dm-2-6.md#b92)

<a id="b1"></a>

<strong>a)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-026-701" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.439em 0.330em 0.844em"><mn>9</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>4</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>1</mn></mrow></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>5</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>3</mn></mrow></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b2"></a>

<strong>b)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-026-702" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>4</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>9</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>10</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>4</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>5</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>4</mn></mtd><mtd style="text-align:center;padding:0.330em 0.342em 0.330em 0.747em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b3"></a>

<strong>4.</strong> 矩阵 <strong>A</strong> 与 <strong>B</strong> 相乘时，要计算乘积 <strong>AB</strong> 的第 (i, j) 个元素，就将 <strong>A</strong> 第 i 行的每个元素与 <strong>B</strong> 第 j 列的对应元素相乘，再把各乘积相加，即 $\sum _{k=1}^n a_{ik}b_{kj}$。当然，只有当 <strong>A</strong> 的列数等于 <strong>B</strong> 的行数（在这里的公式中记为 n）时，才能这样做。

[原题](dm-2-6.md#b99)

<a id="b4"></a>

<strong>a)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-026-703" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>1</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.439em 0.330em 0.844em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.439em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>1</mn></mrow></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.439em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>2</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.439em 0.330em 0.844em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b5"></a>

<strong>b)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-026-704" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.439em"><mn>4</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>1</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>7</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>6</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>7</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>5</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>8</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>5</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.439em"><mn>4</mn></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>7</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>3</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b6"></a>

<strong>c)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-026-705" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,5.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 1.120em 0.330em 0.715em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>3</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>4</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>1</mn></mrow></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.843em 0.330em 0.438em"><mn>24</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>7</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.843em 0.330em 0.843em"><mn>20</mn></mtd><mtd style="text-align:center;padding:0.330em 0.843em 0.330em 0.843em"><mn>29</mn></mtd><mtd style="text-align:center;padding:0.330em 0.439em 0.330em 0.844em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>10</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>4</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>17</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>24</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>3</mn></mrow></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b7"></a>

<strong>6.</strong> 首先注意，要使矩阵的维数符合题意，<strong>A</strong> 必须是一个 3×3 矩阵。若采用通常的记法，将 <strong>A</strong> 记为 \[a<sub>ij</sub>\]，那么只需按矩阵乘法的含义展开左边，就会发现给定等式实际上是关于 9 个未知数 a<sub>ij</sub> 的 9 个方程。

[原题](dm-2-6.md#b106)

<a id="b8"></a>

1 · a<sub>11</sub> + 3 · a<sub>21</sub> + 2 · a<sub>31</sub> = 7<br>1 · a<sub>12</sub> + 3 · a<sub>22</sub> + 2 · a<sub>32</sub> = 1<br>1 · a<sub>13</sub> + 3 · a<sub>23</sub> + 2 · a<sub>33</sub> = 3<br>2 · a<sub>11</sub> + 1 · a<sub>21</sub> + 1 · a<sub>31</sub> = 1<br>2 · a<sub>12</sub> + 1 · a<sub>22</sub> + 1 · a<sub>32</sub> = 0<br>2 · a<sub>13</sub> + 1 · a<sub>23</sub> + 1 · a<sub>33</sub> = 3<br>4 · a<sub>11</sub> + 0 · a<sub>21</sub> + 3 · a<sub>31</sub> = −1<br>4 · a<sub>12</sub> + 0 · a<sub>22</sub> + 3 · a<sub>32</sub> = −3<br>4 · a<sub>13</sub> + 0 · a<sub>23</sub> + 3 · a<sub>33</sub> = 7

<a id="b9"></a>

这其实没有看起来那么难，因为每个变量只出现在三个方程中。例如，第 1、4、7 个方程组成了关于三个变量 a<sub>11</sub>, a<sub>21</sub> 和 a<sub>31</sub> 的三元方程组。用标准的代数方法求解，得到 a<sub>11</sub> = −1, a<sub>21</sub> = 2 和 a<sub>31</sub> = 1。类似地，还可得到 a<sub>12</sub> = 0, a<sub>22</sub> = 1 和 a<sub>32</sub> = −1，以及 a<sub>13</sub> = 1, a<sub>23</sub> = 0 和 a<sub>33</sub> = 1。因此答案为

<a id="b10"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-027-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>1</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.439em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.844em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.844em 0.330em 0.439em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mrow><mo lspace="0em" rspace="0em">−</mo><mn>1</mn></mrow></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b11"></a>

可以做一次矩阵乘法来验算，确认结果就是题给等式的右边。

<a id="b12"></a>

<strong>8.</strong> 由于 <strong>A</strong> + <strong>B</strong> 的元素为 a<sub>ij</sub> + b<sub>ij</sub>，<strong>B</strong> + <strong>A</strong> 的元素为 b<sub>ij</sub> + a<sub>ij</sub>，根据实数加法的交换律可得 <strong>A</strong> + <strong>B</strong> = <strong>B</strong> + <strong>A</strong>。

[原题](dm-2-6.md#b109)

<a id="b13"></a>

<strong>10. a)</strong> 这个乘积是一个 3 × 5 矩阵。

[原题](dm-2-6.md#b111)

<a id="b14"></a>

<strong>b)</strong> 这个乘积没有定义，因为 <strong>B</strong> 的列数不等于 <strong>A</strong> 的行数。

<a id="b15"></a>

<strong>c)</strong> 这个乘积是一个 3 × 4 矩阵。

<a id="b16"></a>

<strong>d)</strong> 这个乘积没有定义，因为 <strong>C</strong> 的列数不等于 <strong>A</strong> 的行数。

<a id="b17"></a>

<strong>e)</strong> 这个乘积没有定义，因为 <strong>B</strong> 的列数不等于 <strong>C</strong> 的行数。

<a id="b18"></a>

<strong>f)</strong> 这个乘积是一个 4 × 5 矩阵。

<a id="b19"></a>

<strong>12.</strong> 我们使用矩阵加法和乘法的定义。这里所有求和的范围都是从 1 到 k。

[原题](dm-2-6.md#b119)

<a id="b20"></a>

<strong>a)</strong> <math><mo stretchy="false">(</mo><mi mathvariant="bold-italic">A</mi><mo lspace=".1em" rspace=".1em">+</mo><mi mathvariant="bold-italic">B</mi><mo stretchy="false">)</mo><mi mathvariant="bold-italic">C</mi></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">[</mo><mo>∑</mo><mo stretchy="false">(</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>q</mi></mrow></msub><mo lspace=".1em" rspace=".1em">+</mo><msub><mi>b</mi><mrow><mi>i</mi><mi>q</mi></mrow></msub><mo stretchy="false">)</mo><msub><mi>c</mi><mrow><mi>q</mi><mi>j</mi></mrow></msub><mo stretchy="false">]</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">[</mo><mo>∑</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>q</mi></mrow></msub><msub><mi>c</mi><mrow><mi>q</mi><mi>j</mi></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo>∑</mo><msub><mi>b</mi><mrow><mi>i</mi><mi>q</mi></mrow></msub><msub><mi>c</mi><mrow><mi>q</mi><mi>j</mi></mrow></msub><mo stretchy="false">]</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mi mathvariant="bold-italic">A</mi><mi mathvariant="bold-italic">C</mi><mo lspace=".1em" rspace=".1em">+</mo><mi mathvariant="bold-italic">B</mi><mi mathvariant="bold-italic">C</mi></math>

<a id="b21"></a>

<strong>b)</strong> <math><mi mathvariant="bold-italic">C</mi><mo stretchy="false">(</mo><mi mathvariant="bold-italic">A</mi><mo lspace=".1em" rspace=".1em">+</mo><mi mathvariant="bold-italic">B</mi><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">[</mo><mo>∑</mo><msub><mi>c</mi><mrow><mi>i</mi><mi>q</mi></mrow></msub><mo stretchy="false">(</mo><msub><mi>a</mi><mrow><mi>q</mi><mi>j</mi></mrow></msub><mo lspace=".1em" rspace=".1em">+</mo><msub><mi>b</mi><mrow><mi>q</mi><mi>j</mi></mrow></msub><mo stretchy="false">)</mo><mo stretchy="false">]</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mo stretchy="false">[</mo><mo>∑</mo><msub><mi>c</mi><mrow><mi>i</mi><mi>q</mi></mrow></msub><msub><mi>a</mi><mrow><mi>q</mi><mi>j</mi></mrow></msub></math> <math><mo lspace=".1em" rspace=".1em">+</mo><mo>∑</mo><msub><mi>c</mi><mrow><mi>i</mi><mi>q</mi></mrow></msub><msub><mi>b</mi><mrow><mi>q</mi><mi>j</mi></mrow></msub><mo stretchy="false">]</mo></math> <math><mo lspace=".1em" rspace=".1em">=</mo><mi mathvariant="bold-italic">C</mi><mi mathvariant="bold-italic">A</mi><mo lspace=".1em" rspace=".1em">+</mo><mi mathvariant="bold-italic">C</mi><mi mathvariant="bold-italic">B</mi></math>

<a id="b22"></a>

<strong>14.</strong> 设 <strong>A</strong> 和 <strong>B</strong> 为两个 n × n 对角矩阵。设 <strong>C</strong> = \[c<sub>ij</sub>\] 为乘积 <strong>AB</strong>。根据矩阵乘法的定义，$c_{ij}=\sum a_{iq}b_{qj}$。该表达式中，除 q = i 外，所有的 a<sub>iq</sub> 都为 0，因此 c<sub>ij</sub> = a<sub>ii</sub>b<sub>ij</sub>。但除非 i = j，否则 b<sub>ij</sub> = 0，所以 <strong>C</strong> 中只有对角元素 c<sub>ii</sub> = a<sub>ii</sub>b<sub>ii</sub> 可能非零。

[原题](dm-2-6.md#b123)

<a id="b23"></a>

<strong>16.</strong> (<strong>A</strong><sup>t</sup>)<sup>t</sup> 的第 (i, j) 个元素就是 <strong>A</strong><sup>t</sup> 的第 (j, i) 个元素，也就是 <strong>A</strong> 的第 (i, j) 个元素。

[原题](dm-2-6.md#b127)

<a id="b24"></a>

<strong>18.</strong> 需要按两种次序将这两个矩阵相乘，检查两个乘积是否都为 <strong>I</strong><sub>3</sub>。计算结果确实如此。

[原题](dm-2-6.md#b132)

<a id="b25"></a>

<strong>20. a)</strong> 注意到 ad − bc = −5，利用练习 19 就能立即写出逆矩阵

[原题](dm-2-6.md#b140)

<a id="b26"></a>

$$
\begin{bmatrix}-3/5&2/5\\1/5&1/5\end{bmatrix}.
$$

<a id="b27"></a>

<strong>b)</strong> 相乘得到 <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-028-001" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><msup><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mn>2</mn></msup><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.342em 0.330em 0.747em"><mn>4</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>11</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>，再相乘得到 <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-028-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><msup><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mn>3</mn></msup><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>18</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>9</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>37</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>。

<a id="b28"></a>

<strong>c)</strong> 相乘得到 $(\boldsymbol{A}^{-1})^2=\begin{bmatrix}11/25&-4/25\\-2/25&3/25\end{bmatrix}$，再相乘得到 $(\boldsymbol{A}^{-1})^3=\begin{bmatrix}-37/125&18/125\\9/125&-1/125\end{bmatrix}$。

<a id="b29"></a>

<strong>d)</strong> 对 (b) 小题的答案应用练习 19 中求逆矩阵的方法，就得到 (c) 小题的答案。因此 (<strong>A</strong><sup>3</sup>)<sup>−1</sup> = (<strong>A</strong><sup>−1</sup>)<sup>3</sup>。

<a id="b30"></a>

<strong>22.</strong> 一个矩阵是对称矩阵当且仅当它等于自己的转置。因此，我们来计算 <strong>AA</strong><sup>t</sup> 的转置，看看能否得到原矩阵。先用练习 17b，再用练习 16，可得 $(\boldsymbol{A}\boldsymbol{A}^t)^t=\bigl((\boldsymbol{A}^t)^t\bigr)\boldsymbol{A}^t=\boldsymbol{A}\boldsymbol{A}^t$，符合要求。

[原题](dm-2-6.md#b147)

<a id="b31"></a>

<strong>24. a)</strong> 只需注意，按题中对 <strong>A</strong>, <strong>X</strong> 和 <strong>B</strong> 的定义，将矩阵乘法按定义展开，恰好得到所给的方程组。

[原题](dm-2-6.md#b149)

<a id="b32"></a>

<strong>b)</strong> 给定的方程组就是矩阵方程 <strong>AX</strong> = <strong>B</strong>。若 <strong>A</strong> 可逆，逆矩阵为 <strong>A</strong><sup>−1</sup>，则可在方程两边同时左乘 <strong>A</strong><sup>−1</sup>，得到 <strong>A</strong><sup>−1</sup><strong>AX</strong> = <strong>A</strong><sup>−1</sup><strong>B</strong>。不过，根据逆矩阵的定义，左边可化简为 <strong>IX</strong>，也就是 <strong>X</strong>。因此给定方程组等价于方程组 <strong>X</strong> = <strong>A</strong><sup>−1</sup><strong>B</strong>，这显然就完全确定了 <strong>X</strong>（从而确定了所有 x<sub>i</sub> 的值）。

<a id="b33"></a>

<strong>26.</strong> 按定义计算即可。

[原题](dm-2-6.md#b158)

<a id="b34"></a>

<strong>a)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-028-701" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b35"></a>

<strong>b)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-028-702" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b36"></a>

<strong>c)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-028-703" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b37"></a>

<strong>28.</strong> 根据定义得到 <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="06-028-007" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>。

[原题](dm-2-6.md#b170)

<a id="b38"></a>

<strong>30. a)</strong> <strong>A</strong> ∨ <strong>A</strong> = \[a<sub>ij</sub> ∨ a<sub>ij</sub>\] = \[a<sub>ij</sub>\] = <strong>A</strong> <strong>b)</strong> <strong>A</strong> ∧ <strong>A</strong> = \[a<sub>ij</sub> ∧ a<sub>ij</sub>\] = \[a<sub>ij</sub>\] = <strong>A</strong>

[原题](dm-2-6.md#b178)

<a id="b39"></a>

<strong>32. a)</strong> (<strong>A</strong> ∨ <strong>B</strong>) ∨ <strong>C</strong> = \[(a<sub>ij</sub> ∨ b<sub>ij</sub>) ∨ c<sub>ij</sub>\] = \[a<sub>ij</sub> ∨ (b<sub>ij</sub> ∨ c<sub>ij</sub>)\] = <strong>A</strong> ∨ (<strong>B</strong> ∨ <strong>C</strong>)

[原题](dm-2-6.md#b184)

<a id="b40"></a>

<strong>b)</strong> 与 (a) 小题完全相同，只需将 ∨ 换成 ∧。

<a id="b41"></a>

<strong>34.</strong> 由于 <strong>I</strong> 的第 i 行除了第 (i, i) 个位置为 1 外，其余元素均为 0，所以有 <strong>I</strong> ⊙ <strong>A</strong> = \[(0 ∧ a<sub>1j</sub>) ∨ · · · ∨ (1 ∧ a<sub>ij</sub>) ∨ · · · ∨ (0 ∧ a<sub>nj</sub>)\] = \[a<sub>ij</sub>\] = <strong>A</strong>。同理，由于 <strong>I</strong> 的第 j 列除了第 (j, j) 个位置为 1 外，其余元素均为 0，所以有 <strong>A</strong> ⊙ <strong>I</strong> = \[(a<sub>i1</sub> ∧ 0) ∨ · · · ∨ (a<sub>ij</sub> ∧ 1) ∨ · · · ∨ (a<sub>in</sub> ∧ 0)\] = \[a<sub>ij</sub>\] = <strong>A</strong>。

[原题](dm-2-6.md#b190)
