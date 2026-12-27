# 10.3 图的表示与图同构

原版第 9–14 页 · [English](../en/dm-sup-10-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 本题与练习 1 类似。所得的表如下。

[原题](dm-10-3.md#b108)

<a id="b1"></a>

| 顶点 | 相邻顶点 |
| --- | --- |
| a | b, d |
| b | a, d, e |
| c | d, e |
| d | a, b, c |
| e | b, c |

<a id="b2"></a>

<strong>4.</strong> 本题与练习 3 类似。所得的表如下。

[原题](dm-10-3.md#b112)

<a id="b3"></a>

| 起点 | 终点 |
| --- | --- |
| a | b, d |
| b | a, c, d, e |
| c | b, c |
| d | a, e |
| e | c, e |

<a id="b4"></a>

<strong>6.</strong> 本题与练习 5 类似。假定顶点按字母顺序排列。

[原题](dm-10-3.md#b115)

<a id="b5"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-009-001" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b6"></a>

<strong>8.</strong> 本题与练习 7 类似。

[原题](dm-10-3.md#b117)

<a id="b7"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-009-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b8"></a>

<strong>10.</strong> 该图有三个顶点，由于矩阵对称，所以它是无向图。

[原题](dm-10-3.md#b126)

<a id="b9"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 9](../../assets/dm-sup/14-009-003.svg)

<a id="b10"></a>

<strong>12.</strong> 由于矩阵不对称，所以该图是有向图。

[原题](dm-10-3.md#b130)

<a id="b11"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 9](../../assets/dm-sup/14-009-004.svg)

<a id="b12"></a>

<strong>14.</strong> 本题与练习 13 类似。

[原题](dm-10-3.md#b135)

<a id="b13"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-009-005" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>3</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b14"></a>

<strong>16.</strong> 由于出现了大于 1 的数，所以该图中需要有多重边。

[原题](dm-10-3.md#b140)

<a id="b15"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 10](../../assets/dm-sup/14-010-001.svg)

<a id="b16"></a>

<strong>18.</strong> 本题与练习 16 类似。

[原题](dm-10-3.md#b144)

<a id="b17"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 10](../../assets/dm-sup/14-010-002.svg)

<a id="b18"></a>

<strong>20.</strong> 本题与练习 19 类似。

[原题](dm-10-3.md#b149)

<a id="b19"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-010-003" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b20"></a>

<strong>22. a)</strong> 这个矩阵是对称的，所以可以把该图看成无向图。由于没有大于 1 的元素，所以没有平行边。

[原题](dm-10-3.md#b154)

<a id="b21"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 10](../../assets/dm-sup/14-010-004.svg)

<a id="b22"></a>

<strong>24.</strong> 这是有向多重图的邻接矩阵，因为该矩阵不对称，而且含有大于 1 的元素。

[原题](dm-10-3.md#b158)

<a id="b23"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 10](../../assets/dm-sup/14-010-005.svg)

<a id="b24"></a>

<strong>26. a)</strong> 有 6 个顶点和 5 条边，所以密度为 $\frac{2\cdot 5}{6\cdot 5}=\frac13$。

[原题](dm-10-3.md#b167)

<a id="b25"></a>

<strong>b)</strong> 有 16 个顶点和 24 条边，所以密度为 $\frac{2\cdot 24}{16\cdot 15}=\frac15$。

<a id="b26"></a>

<strong>c)</strong> 有 8 个顶点和 12 条边，所以密度为 $\frac{2\cdot 12}{8\cdot 7}=\frac37$。

<a id="b27"></a>

<strong>28.</strong> 要回答这些问题，需要了解顶点数与边数的相对大小，才能判断这类图的稠密程度。

[原题](dm-10-3.md#b178)

<a id="b28"></a>

<strong>a)</strong> 顶点的平均度约为 4，所以 |E| 约为 2|V |，且 $\frac{2|E|}{|V|(|V|-1)}\approx \frac{4|V|}{|V|(|V|-1)}=\frac4{|V|-1}$。取极限时这个值为 0，因此可知该图是稀疏图。

<a id="b29"></a>

<strong>b)</strong> 除非城市极其庞大，否则与给定建筑物相距两英里以内的建筑物会占全市建筑物的相当大一部分，所以边数会占 |V |<sup>2</sup> 的相当大一部分，该图是稠密图。

<a id="b30"></a>

<strong>c)</strong> 该图是稀疏图，因为每个顶点都只有很少几个邻点。

<a id="b31"></a>

<strong>d)</strong> 虽然有数十亿个顶点，但每个顶点至多只与几千个其他顶点相邻，所以该图是稀疏图。

<a id="b32"></a>

<strong>30.</strong> 每一列表示一条边，列中的两个 1 分别位于该边的两个端点所对应的行。

[原题](dm-10-3.md#b184)

<a id="b33"></a>

<strong>练习 1</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-011-701" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b34"></a>

<strong>练习 2</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-011-702" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b35"></a>

<strong>32.</strong> 对无向图而言，第 i 行的元素之和等于相应列的元素之和，即与顶点 i 关联的边数，也就是 i 的度减去 i 处的自环数（因为计算度时每个自环都算 2 次）。

[原题](dm-10-3.md#b186)

<a id="b36"></a>

对有向图而言，答案与练习 33 的答案对偶。第 i 行的元素之和等于以 i 为起点的边数，即 i 的出度。

<a id="b37"></a>

<strong>34.</strong> 关联矩阵第 i 行的元素之和等于与顶点 i 关联的边数，因为每一条这样的边都对应于第 i 行中元素为 1 的一列。

[原题](dm-10-3.md#b188)

<a id="b38"></a>

<strong>36. a)</strong> 这就是主对角线上全为 0、其余位置全为 1 的矩阵，即

[原题](dm-10-3.md#b190)

<a id="b39"></a>

$$
\begin{bmatrix}0&1&1&\ldots&1\\1&0&1&\ldots&1\\1&1&0&\ldots&1\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&1&1&\ldots&0\end{bmatrix}.
$$

<a id="b40"></a>

<strong>b)</strong> 给顶点加上标号，使得沿圈依次经过 v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>n</sub>, v<sub>1</sub>。于是矩阵中紧挨主对角线上下两侧的两条对角线上以及位置 (1, n) 和 (n, 1) 处的元素均为 1，其余元素均为 0，得到

<a id="b41"></a>

$$
\begin{bmatrix}0&1&0&\ldots&0&1\\1&0&1&\ldots&0&0\\0&1&0&\ldots&0&0\\\vdots&\vdots&\vdots&\ddots&\vdots&\vdots\\0&0&0&\ldots&0&1\\1&0&0&\ldots&1&0\end{bmatrix}
$$

<a id="b42"></a>

<strong>c)</strong> 这个矩阵与 (b) 部分的答案相同，只是要为轮图中心的顶点增加一行和一列。在这里给出的矩阵中，它们是最后一行和最后一列，即

<a id="b43"></a>

$$
\begin{bmatrix}0&1&0&\ldots&0&1&1\\1&0&1&\ldots&0&0&1\\0&1&0&\ldots&0&0&1\\\vdots&\vdots&\vdots&\ddots&\vdots&\vdots&\vdots\\0&0&0&\ldots&0&1&1\\1&0&0&\ldots&1&0&1\\1&1&1&\ldots&1&1&0\end{bmatrix}
$$

<a id="b44"></a>

<strong>d)</strong> 由于前 m 个顶点中的每一个都不与前 m 个顶点中的任何一个相邻，却与最后 n 个顶点中的每一个都相邻，反过来也一样，所以这个矩阵可分成四块，如下所示。

<a id="b45"></a>

$$
\begin{bmatrix}0&\ldots&0&1&\ldots&1\\\vdots&\ddots&\vdots&\vdots&\ddots&\vdots\\0&\ldots&0&1&\ldots&1\\1&\ldots&1&0&\ldots&0\\\vdots&\ddots&\vdots&\vdots&\ddots&\vdots\\1&\ldots&1&0&\ldots&0\end{bmatrix}
$$

<a id="b46"></a>

<strong>e)</strong> 显式写出这些矩阵并不方便。下面给出递归定义。设 <strong>Q</strong><sub>n</sub> 为图 Q<sub>n</sub> 的邻接矩阵。则

<a id="b47"></a>

$$
\mathbf{Q}_1=\begin{bmatrix}0&1\\1&0\end{bmatrix}
$$

<a id="b48"></a>

以及

<a id="b49"></a>

$$
\mathbf{Q}_{n+1}=\begin{bmatrix}\mathbf{Q}_n&\boldsymbol{I}_n\\\boldsymbol{I}_n&\mathbf{Q}_n\end{bmatrix},
$$

<a id="b50"></a>

其中 <strong>I</strong><sub>n</sub> 是单位矩阵（因为在 (n + 1) 维立方体中，两个 n 维立方体的对应顶点之间都有边相连）。

<a id="b51"></a>

<strong>38.</strong> 这两个图同构，因为它们都是含五个顶点的路径。一个同构为 f(u<sub>1</sub>) = v<sub>1</sub>, f(u<sub>2</sub>) = v<sub>2</sub>, f(u<sub>3</sub>) = v<sub>4</sub>, f(u<sub>4</sub>) = v<sub>5</sub> 和 f(u<sub>5</sub>) = v<sub>3</sub>。

[原题](dm-10-3.md#b198)

<a id="b52"></a>

<strong>40.</strong> 这两个图不同构。第二个图有一个度为 4 的顶点，而第一个图没有。

[原题](dm-10-3.md#b202)

<a id="b53"></a>

<strong>42.</strong> 这两个图同构。每个图都由一个 K<sub>4</sub> 和第五个顶点组成，这个顶点与 K<sub>4</sub> 中的两个顶点相邻。可以给出许多同构，其中一个为 f(u<sub>1</sub>) = v<sub>1</sub>, f(u<sub>2</sub>) = v<sub>3</sub>, f(u<sub>3</sub>) = v<sub>2</sub>, f(u<sub>4</sub>) = v<sub>5</sub> 和 f(u<sub>5</sub>) = v<sub>4</sub>。

[原题](dm-10-3.md#b206)

<a id="b54"></a>

<strong>44.</strong> 这两个图不同构，因为它们的顶点的度不相同（右图有一个度为 4 的顶点，而左图没有）。

[原题](dm-10-3.md#b210)

<a id="b55"></a>

<strong>46.</strong> 这两个图不同构。在第一个图中，度为 4 的顶点相邻。第二个图却不具备这一性质。

[原题](dm-10-3.md#b214)

<a id="b56"></a>

<strong>48.</strong> 要证明这两个图不同构，最简单的办法是考察它们的补图。左图的补图由两个 4 圈组成。右图的补图是一个 8 圈。由于两个补图不同构，所以原来的两个图也不同构。

[原题](dm-10-3.md#b218)

<a id="b57"></a>

<strong>50.</strong> 由定义即可得出这一结论，因为一条边属于 G̅ 当且仅当它不属于 G，这当且仅当相应的边不属于 H，又当且仅当相应的边属于 $\overline H$。

[原题](dm-10-3.md#b221)

<a id="b58"></a>

<strong>52.</strong> 孤立顶点没有与之关联的边，所以这一行的元素全为 0。

[原题](dm-10-3.md#b223)

<a id="b59"></a>

<strong>54.</strong> 补图由边 {a, c}, {c, d} 和 {d, b} 组成。显然，它与原图同构（将 d 映到 a, a 映到 c, b 映到 d，并将 c 映到 b)。

[原题](dm-10-3.md#b228)

<a id="b60"></a>

<strong>56.</strong> 若 G 自补，则 G 的边数必定等于 G̅ 的边数。但这两个数之和为 n(n − 1)/2，其中 n 为 G 的顶点数，因为两个图的并为 K<sub>n</sub>。因此 G 的边数必为 n(n−1)/4。由于这个数必须是整数，考察四种情形可知，n 模 4 可与 0 或 1 同余，却不能与 2 或 3 同余。

[原题](dm-10-3.md#b231)

<a id="b61"></a>

<strong>58.</strong> 对于“满足……条件的两两不同构的图有多少个”这类问题，罗纳德·C. 里德和罗宾·J. 威尔逊合著的《图谱》（克拉伦登出版社，2005 年）是很好的参考资料。

[原题](dm-10-3.md#b233)

<a id="b62"></a>

<strong>a)</strong> 只有两个含 2 个顶点的图，一个没有边，另一个有一条边。

<a id="b63"></a>

<strong>b)</strong> 有三个顶点的图可以含 0、1、2 或 3 条边。在同构意义下，每种边数都只对应一个图。因此答案为 4。

<a id="b64"></a>

<strong>c)</strong> 这里考虑有 4 个顶点的图。没有边的图有 1 个，只有一条边的图也有 1 个（在同构意义下）。若有两条边，则这两条边可以相邻，也可以不相邻，有 2 种可能。若有三条边，则这些边可以构成三角形、星形或路径，有 3 种可能。由于有四条、五条或六条边的图分别是有两条、一条或零条边的图的补图，所以同构类的个数必定分别与前面这些情形相同。因此答案为 1 + 1 + 2 + 3 + 2 + 1 + 1 = 11。

<a id="b65"></a>

<strong>60.</strong> 这样的图有 9 个。先看含圈的图。含四边圈的图只有 1 个。含三角形的图有 2 个，因为第四条边可以与三角形的顶点关联，也可以不关联。若没有圈，则所有边可能都在同一个连通分量中（见[第 10.4 节](dm-10-4.md)），这时有 3 种可能（长度为四的路径、在长度为三的路径的某个中间顶点上再接一条边，以及星形图）。否则有两个分量，此时必定是两条长度为二的路径，或一条长度为三的路径加一条单独的边，或一个三条边的星形图加一条单独的边（这种情况也有 3 种可能）。

[原题](dm-10-3.md#b238)

<a id="b66"></a>

<strong>62.</strong> 这样的图有两个，即 C<sub>7</sub> 以及 C<sub>3</sub> 和 C<sub>4</sub> 的不交并。任选一个顶点标为 1，再将它的邻点标为 2 和 3。若顶点 2 和 3 相邻，则 {1, 2, 3} 构成一个三角形，即 C<sub>3</sub>。其余四个顶点中不能包含三角形，否则就会留下一个度为 0 的顶点，所以它们必须构成一个正方形，即 C<sub>4</sub>。若顶点 2 和 3 不相邻，则令顶点 4 为顶点 2 的另一个邻点。若顶点 3 也与顶点 4 相邻，就又得到了一个正方形，因此我们令顶点 5 为顶点 3 的另一个邻点。这样，为使所有顶点的度都为 2，顶点 6 和 7 必须彼此相邻，并分别与顶点 4 和 5 相邻，从而构成圈 C<sub>7</sub>。

[原题](dm-10-3.md#b240)

<a id="b67"></a>

<strong>64. a)</strong> 这两个图都是 K<sub>3</sub>，所以它们同构。

[原题](dm-10-3.md#b245)

<a id="b68"></a>

<strong>b)</strong> 这两个都是有 4 个顶点和 5 条边的简单图。在同构意义下，这样的图只有一个（它的补图只有一条边），所以这两个图必定同构。

<a id="b69"></a>

<strong>66.</strong> 只需稍微修改简单图同构的定义。若存在双射 f : V<sub>1</sub> → V<sub>2</sub>，使得对任意两个顶点 a 和 b，只要二者都属于 V<sub>1</sub>, (a, b) ∈ E<sub>1</sub> 当且仅当 (f(a), f(b)) ∈ E<sub>2</sub>，就称有向图 G<sub>1</sub> = (V<sub>1</sub>, E<sub>1</sub>) 和 G<sub>2</sub> = (V<sub>2</sub>, E<sub>2</sub>) 同构。

[原题](dm-10-3.md#b249)

<a id="b70"></a>

<strong>68.</strong> 这两个图不同构。第一个图中，唯一的入度为 0 (u<sub>1</sub>) 的顶点到唯一的出度为 0 (u<sub>2</sub>) 的顶点之间没有有向边，而第二个图中有这样一条边，即 v<sub>3</sub>v<sub>4</sub>。

[原题](dm-10-3.md#b253)

<a id="b71"></a>

<strong>70.</strong> 我们断言，这两个有向图同构。为找出一个同构映射，先注意第一个有向图中的顶点 u<sub>1</sub>, u<sub>2</sub> 和 u<sub>3</sub> 彼此独立（即它们之间没有边相连），u<sub>4</sub>, u<sub>5</sub> 和 u<sub>6</sub> 也彼此独立。因此，这两组顶点必须以某种次序分别对应于第二个有向图中类似的两组顶点，即 v<sub>1</sub>, v<sub>3</sub> 和 v<sub>5</sub> 这一组以及 v<sub>2</sub>, v<sub>4</sub> 和 v<sub>6</sub> 这一组。此外，在这两组以 u 标记的顶点中，只有 u<sub>3</sub> 具有所在组中仅它一个顶点的出度为 2 这一性质，所以它必须对应于另一个有向图中具有类似性质的顶点 v<sub>6</sub>。同理，u<sub>4</sub> 必须对应于 v<sub>5</sub>。现在观察各条边的指向，很容易看出，同构映射（若存在）还必须将 u<sub>1</sub> 与 v<sub>2</sub>、u<sub>2</sub> 与 v<sub>4</sub>、u<sub>5</sub> 与 v<sub>1</sub>、u<sub>6</sub> 与 v<sub>3</sub> 分别配对。最后很容易验证，这的确给出了一个同构映射。第一幅有向图中存在某条有向边，当且仅当第二幅有向图中存在相应的有向边。

[原题](dm-10-3.md#b257)

<a id="b72"></a>

<strong>72.</strong> 为证明二部性是图的同构不变量，需要证明，若 G 是二部图，且 G 与 H 通过某个函数 f 同构，则 H 也是二部图。设 V<sub>1</sub> 和 V<sub>2</sub> 是 G 的两个部分。我们断言，f(V<sub>1</sub>)（即 V<sub>1</sub> 中各顶点在 f 下的像所成的集合）和 f(V<sub>2</sub>)（即 V<sub>2</sub> 中各顶点在 f 下的像所成的集合）构成 H 的一个二部划分。事实上，由于 f 必须保持不相邻这一性质，而 V<sub>1</sub> 中任意两个顶点都不相邻，所以 f(V<sub>1</sub>) 中任意两个顶点都不相邻。对于 V<sub>2</sub> 也可作同样的论证。

[原题](dm-10-3.md#b260)

<a id="b73"></a>

<strong>74. a)</strong> 有 2 个顶点的两两不同构的有向图有 10 个。为说明这一点，先考虑两个顶点之间没有边的图。根据自环的个数为零、一个或两个，这样的图有 3 个。同理，两个顶点各有一条边指向对方的图有 3 个。最后，两个顶点之间恰有一条边的图有 4 个，因为此时两个顶点可以区分，而每个顶点都可以有自环或没有自环。

[原题](dm-10-3.md#b262)

<a id="b74"></a>

<strong>b)</strong> 详细讨论有 3 个顶点的有向图的个数会很冗长，这里只给出答案，即 104。弗兰克·哈拉里的《图论》（艾迪生–韦斯利出版社，1969 年）的附录中有一些对本题（以及 (c) 小题）有帮助的图。

<a id="b75"></a>

<strong>c)</strong> 答案为 3069。

<a id="b76"></a>

<strong>76.</strong> 答案当然取决于具体的存储方式，不过这里给出的朴素答案至少作为近似值是正确的。

[原题](dm-10-3.md#b267)

<a id="b77"></a>

<strong>a)</strong> 每个顶点需要一个邻接表，每个表需要某种名称或表头，这需要 n 个存储单元。此外，每条边会出现两次，即在它的两个端点的表中各出现一次，这需要 2m 个存储单元。因此总共需要 n + 2m 个存储单元。

<a id="b78"></a>

<strong>b)</strong> 邻接矩阵是一个 n × n 矩阵，所以需要 n<sup>2</sup> 比特的存储空间。

<a id="b79"></a>

<strong>c)</strong> 关联矩阵是一个 n × m 矩阵，所以需要 nm 比特的存储空间。

<a id="b80"></a>

<strong>78.</strong> 假定已给出两个图的邻接矩阵。这样就能在常数时间内检查给定的两个顶点是否相邻。对 V<sub>1</sub> 中每一对顶点 u 和 v，检查是否满足以下条件，即 u 和 v 在 G<sub>1</sub> 中相邻当且仅当 f(u) 和 f(v) 在 G<sub>2</sub> 中相邻。每对顶点需要做 O(1) 次比较，而有 n 个顶点的图共有 O(n<sup>2</sup>) 对顶点。

[原题](dm-10-3.md#b273)
