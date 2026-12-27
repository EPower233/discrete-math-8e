# 第 10 章答案

原版第 87–92 页 · [English](../en/dm-sup-bank-10-a.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>1.</strong>

[原题](dm-sup-bank-10-q.md#b0)

<a id="b1"></a>

![Diagram · Answers for Chapter 10 · p. 87](../../assets/dm-sup/23-087-004.svg)

<a id="b2"></a>

<strong>2.</strong> 使用有向图，顶点代表易感染该病的个体。从 u 指向 v 的边表示 u 将疾病传给了 v。入度为 0 的个体或者没有感染，或者通过其他途径感染（例如禽流感可能来自动物）。出度为 0 的个体感染了疾病，但在康复之前没有传染给他人。

[原题](dm-sup-bank-10-q.md#b1)

<a id="b3"></a>

<strong>3.</strong>

[原题](dm-sup-bank-10-q.md#b2)

<a id="b4"></a>

![Diagram · Answers for Chapter 10 · p. 87](../../assets/dm-sup/23-087-005.svg)

<a id="b5"></a>

<strong>4.</strong> 使用有向图，顶点代表各项任务。从 u 指向 v 的边表示必须先完成任务 u 才能开始任务 v。可以随时进行的任务的入度为 0，“收尾”任务的出度为 0。

[原题](dm-sup-bank-10-q.md#b3)

<a id="b6"></a>

<strong>5.</strong> 用顶点表示顾客和库存商品。若 u 购买 v，就画一条连接顾客 u 与商品 v 的边。允许多重边，因为顾客可以购买多件同种商品。注意，这个图是二分图。

[原题](dm-sup-bank-10-q.md#b4)

<a id="b7"></a>

<strong>6.</strong> 顶点集 = {1, 2, 3, 4, 5, 6}，边集 = {{a, b} | 1 ≤ a ≤ 6, 1 ≤ b ≤ 6, a ≠ b }，<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

[原题](dm-sup-bank-10-q.md#b6)

<a id="b8"></a>

<strong>7.</strong> 顶点集 = {1, 2, 3, 4}，边集 = {{1, 2}, {2, 3}, {3, 4}, {4, 1}}，<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-003" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

[原题](dm-sup-bank-10-q.md#b7)

<a id="b9"></a>

<strong>8.</strong> 顶点集 = {1, 2, 3, 4, 5, 6}，边集 = {{1, 2}, {1, 3}, {1, 4}, {1, 5}, {1, 6}, {2, 3}, {3, 4}, {4, 5}, {5, 6}, {6, 2}}，

[原题](dm-sup-bank-10-q.md#b8)

<a id="b10"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-004" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

<a id="b11"></a>

<strong>9.</strong> 顶点集 = {a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>, a<sub>4</sub>, b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>4</sub>, b<sub>5</sub>}，边集 = { {a<sub>i</sub>, b<sub>j</sub>} | i = 1, 2, 3, 4, j = 1, 2, 3, 4, 5 }，

[原题](dm-sup-bank-10-q.md#b9)

<a id="b12"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-005" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,5.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

<a id="b13"></a>

<strong>10.</strong> 顶点集 = {(0, 0, 0), (0, 0, 1), (0, 1, 0), (0, 1, 1), (1, 0, 0), (1, 0, 1), (1, 1, 0), (1, 1, 1)}，边集 = { {(a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>), (b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>)} : |a<sub>1</sub> − b<sub>1</sub>| + |a<sub>2</sub> − b<sub>2</sub>| + |a<sub>3</sub> − b<sub>3</sub>| = 1 }，

[原题](dm-sup-bank-10-q.md#b10)

<a id="b14"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-006" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,5.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

<a id="b15"></a>

第 6–10 题的图如下。

<a id="b16"></a>

![Diagram · Answers for Chapter 10 · p. 88](../../assets/dm-sup/23-088-007.svg)

<a id="b17"></a>

<strong>11.</strong> n(n − 1)/2, n

[原题](dm-sup-bank-10-q.md#b12)

<a id="b18"></a>

<strong>12.</strong> mn, m + n

[原题](dm-sup-bank-10-q.md#b13)

<a id="b19"></a>

<strong>13.</strong> 2n, n + 1

[原题](dm-sup-bank-10-q.md#b14)

<a id="b20"></a>

<strong>14.</strong> n2<sup>n−1</sup>, 2<sup>n</sup>

[原题](dm-sup-bank-10-q.md#b15)

<a id="b21"></a>

<strong>15.</strong> 10

[原题](dm-sup-bank-10-q.md#b16)

<a id="b22"></a>

<strong>16.</strong> 15

[原题](dm-sup-bank-10-q.md#b17)

<a id="b23"></a>

<strong>17.</strong> 40

[原题](dm-sup-bank-10-q.md#b18)

<a id="b24"></a>

<strong>18.</strong> n 为偶数

[原题](dm-sup-bank-10-q.md#b19)

<a id="b25"></a>

<strong>19.</strong> m + n

[原题](dm-sup-bank-10-q.md#b20)

<a id="b26"></a>

<strong>20.</strong> n(n − 1), n

[原题](dm-sup-bank-10-q.md#b21)

<a id="b27"></a>

<strong>21.</strong> n<sup>2</sup> − 2n, 2n

[原题](dm-sup-bank-10-q.md#b22)

<a id="b28"></a>

<strong>22.</strong> 256

[原题](dm-sup-bank-10-q.md#b23)

<a id="b29"></a>

<strong>23.</strong> n + 1, 2n

[原题](dm-sup-bank-10-q.md#b24)

<a id="b30"></a>

<strong>24.</strong> 32, 80

[原题](dm-sup-bank-10-q.md#b25)

<a id="b31"></a>

<strong>25.</strong> 4

[原题](dm-sup-bank-10-q.md#b26)

<a id="b32"></a>

<strong>26.</strong> 4

[原题](dm-sup-bank-10-q.md#b27)

<a id="b33"></a>

<strong>27.</strong> 4

[原题](dm-sup-bank-10-q.md#b28)

<a id="b34"></a>

<strong>28.</strong> n 为奇数

[原题](dm-sup-bank-10-q.md#b29)

<a id="b35"></a>

<strong>29.</strong> n 为偶数

[原题](dm-sup-bank-10-q.md#b30)

<a id="b36"></a>

<strong>30.</strong> 无

[原题](dm-sup-bank-10-q.md#b31)

<a id="b37"></a>

<strong>31.</strong> 36

[原题](dm-sup-bank-10-q.md#b32)

<a id="b38"></a>

<strong>32.</strong> 除 n = 2 外的所有 n

[原题](dm-sup-bank-10-q.md#b33)

<a id="b39"></a>

<strong>33.</strong> 所有 n

[原题](dm-sup-bank-10-q.md#b34)

<a id="b40"></a>

<strong>34.</strong> 除 n = 1 外的所有 n

[原题](dm-sup-bank-10-q.md#b35)

<a id="b41"></a>

<strong>35.</strong> m = n &gt; 1

[原题](dm-sup-bank-10-q.md#b36)

<a id="b42"></a>

<strong>36.</strong> n + 1

[原题](dm-sup-bank-10-q.md#b37)

<a id="b43"></a>

<strong>37.</strong> n 为偶数 (≠ 2)

[原题](dm-sup-bank-10-q.md#b38)

<a id="b44"></a>

<strong>38.</strong> m = n + 1 或 n = m + 1

[原题](dm-sup-bank-10-q.md#b39)

<a id="b45"></a>

<strong>39.</strong> 4

[原题](dm-sup-bank-10-q.md#b40)

<a id="b46"></a>

<strong>40.</strong> 2

[原题](dm-sup-bank-10-q.md#b41)

<a id="b47"></a>

<strong>41.</strong> 所有 n

[原题](dm-sup-bank-10-q.md#b42)

<a id="b48"></a>

<strong>42.</strong> v − e + r = 2

[原题](dm-sup-bank-10-q.md#b43)

<a id="b49"></a>

<strong>43.</strong> 10

[原题](dm-sup-bank-10-q.md#b44)

<a id="b50"></a>

<strong>44.</strong> 12

[原题](dm-sup-bank-10-q.md#b45)

<a id="b51"></a>

<strong>45.</strong> 9

[原题](dm-sup-bank-10-q.md#b46)

<a id="b52"></a>

<strong>46.</strong> 5

[原题](dm-sup-bank-10-q.md#b47)

<a id="b53"></a>

<strong>47.</strong> 2

[原题](dm-sup-bank-10-q.md#b48)

<a id="b54"></a>

<strong>48.</strong> 3

[原题](dm-sup-bank-10-q.md#b49)

<a id="b55"></a>

<strong>49.</strong> 4（若给无界区域也着色）

[原题](dm-sup-bank-10-q.md#b50)

<a id="b56"></a>

<strong>50.</strong> 4

[原题](dm-sup-bank-10-q.md#b51)

<a id="b57"></a>

<strong>51.</strong> n

[原题](dm-sup-bank-10-q.md#b52)

<a id="b58"></a>

<strong>52.</strong> 回路 a, e, c, d, a 和 a, e, b, a 说明这个图强连通。

[原题](dm-sup-bank-10-q.md#b53)

<a id="b59"></a>

<strong>53.</strong> 由于没有通往 d 的路径，该图不强连通，但弱连通。

[原题](dm-sup-bank-10-q.md#b55)

<a id="b60"></a>

<strong>54.</strong> 回路 a, f, b, c, f, b, a 说明这四个顶点位于同一个强连通分量中。没有从 e 到这个强连通分量的路径，也没有从 d 到任何其他顶点的路径。因此强连通分量为 {a, b, c, f}, {d} 和 {e}。

[原题](dm-sup-bank-10-q.md#b57)

<a id="b61"></a>

<strong>55.</strong> 回路 a, b, f, a 说明这三个顶点位于同一个强连通分量中。类似地，回路 c, d, e, c 说明其中三个顶点位于同一个强连通分量中。没有从 {c, d, e} 到 {a, b, f} 的路径。因此强连通分量为 {a, b, f}, {c, d, e}。

[原题](dm-sup-bank-10-q.md#b59)

<a id="b62"></a>

<strong>56.</strong> κ(G) = 2, λ(G) = 2, min<sub>ν∈V</sub> deg(ν) = 2

[原题](dm-sup-bank-10-q.md#b62)

<a id="b63"></a>

<strong>57.</strong> κ(G) = 2, λ(G) = 4, min<sub>ν∈V</sub> deg(ν) = 4

[原题](dm-sup-bank-10-q.md#b64)

<a id="b64"></a>

<strong>58.</strong> κ(G) = 1, λ(G) = 1, min<sub>ν∈V</sub> deg(ν) = 2

[原题](dm-sup-bank-10-q.md#b66)

<a id="b65"></a>

<strong>59.</strong> 不存在。度为奇数的顶点不可能恰有一个。

[原题](dm-sup-bank-10-q.md#b69)

<a id="b66"></a>

<strong>60.</strong> 不存在。这个图中不可能同时有度为 7 的顶点和度为 0 的顶点。

[原题](dm-sup-bank-10-q.md#b70)

<a id="b67"></a>

<strong>61.</strong>

[原题](dm-sup-bank-10-q.md#b71)

<a id="b68"></a>

![Diagram · Answers for Chapter 10 · p. 90](../../assets/dm-sup/23-090-001.svg)

<a id="b69"></a>

<strong>62.</strong> 不存在。不可能有恰含一个度为奇数的顶点的图。

[原题](dm-sup-bank-10-q.md#b72)

<a id="b70"></a>

<strong>63.</strong> 不存在。在有 4 个顶点的简单图中，顶点的度最大为 3。

[原题](dm-sup-bank-10-q.md#b73)

<a id="b71"></a>

<strong>64.</strong>

[原题](dm-sup-bank-10-q.md#b74)

<a id="b72"></a>

![Diagram · Answers for Chapter 10 · p. 90](../../assets/dm-sup/23-090-002.svg)

<a id="b73"></a>

<strong>65.</strong>

[原题](dm-sup-bank-10-q.md#b75)

<a id="b74"></a>

![Diagram · Answers for Chapter 10 · p. 90](../../assets/dm-sup/23-090-003.svg)

<a id="b75"></a>

<strong>66.</strong>

[原题](dm-sup-bank-10-q.md#b76)

<a id="b76"></a>

![Diagram · Answers for Chapter 10 · p. 90](../../assets/dm-sup/23-090-004.svg)

<a id="b77"></a>

<strong>67.</strong> 不存在。在有五个顶点的简单图中，不可能有入度为 5 的顶点。

[原题](dm-sup-bank-10-q.md#b77)

<a id="b78"></a>

<strong>68.</strong> 不存在。各顶点的出度之和必须等于入度之和。

[原题](dm-sup-bank-10-q.md#b78)

<a id="b79"></a>

<strong>69.</strong> 不存在。各顶点的出度之和必须等于入度之和。

[原题](dm-sup-bank-10-q.md#b79)

<a id="b80"></a>

<strong>70.</strong> 不存在。有六个顶点的简单图至多有 15 条边。

[原题](dm-sup-bank-10-q.md#b80)

<a id="b81"></a>

<strong>71.</strong> W<sub>6</sub>

[原题](dm-sup-bank-10-q.md#b81)

<a id="b82"></a>

<strong>72.</strong>

[原题](dm-sup-bank-10-q.md#b82)

<a id="b83"></a>

![Diagram · Answers for Chapter 10 · p. 90](../../assets/dm-sup/23-090-005.svg)

<a id="b84"></a>

<strong>73.</strong> K<sub>1,1</sub>

[原题](dm-sup-bank-10-q.md#b83)

<a id="b85"></a>

<strong>74.</strong> 不存在。每条哈密顿回路都是哈密顿路径。

[原题](dm-sup-bank-10-q.md#b84)

<a id="b86"></a>

<strong>75.</strong> 不存在。该图会有 12 条边，因而 v − e + r = 8 − 12 + 5 = 1，这是不可能的。

[原题](dm-sup-bank-10-q.md#b85)

<a id="b87"></a>

<strong>76.</strong> 不存在。这类图中最大的图 K<sub>4</sub> 也是平面图。

[原题](dm-sup-bank-10-q.md#b86)

<a id="b88"></a>

<strong>77.</strong> C<sub>10</sub>

[原题](dm-sup-bank-10-q.md#b87)

<a id="b89"></a>

<strong>78.</strong> K<sub>6</sub>

[原题](dm-sup-bank-10-q.md#b88)

<a id="b90"></a>

<strong>79.</strong> 从 C<sub>9</sub> 中删去一条边所得的图

[原题](dm-sup-bank-10-q.md#b89)

<a id="b91"></a>

<strong>80.</strong> 不存在。四色定理排除了这种可能。

[原题](dm-sup-bank-10-q.md#b90)

<a id="b92"></a>

<strong>81.</strong> Q<sub>3</sub>

[原题](dm-sup-bank-10-q.md#b91)

<a id="b93"></a>

<strong>82.</strong>

[原题](dm-sup-bank-10-q.md#b92)

<a id="b94"></a>

![Diagram · Answers for Chapter 10 · p. 91](../../assets/dm-sup/23-091-001.svg)

<a id="b95"></a>

<strong>83.</strong> 不存在。任何二分哈密顿图都必须有偶数个顶点。

[原题](dm-sup-bank-10-q.md#b93)

<a id="b96"></a>

<strong>84.</strong> 两图同构，对应关系为 A–7、B–4、C–3、D–6、E–5、F–2、G–1。

[原题](dm-sup-bank-10-q.md#b94)

<a id="b97"></a>

<strong>85.</strong> 两图不同构，因为左图是平面图，而右图与 K<sub>3,3</sub> 同构。

[原题](dm-sup-bank-10-q.md#b96)

<a id="b98"></a>

<strong>86.</strong> 两个有向图同构。将中心顶点标为 4，上方顶点标为 2，左侧顶点标为 1，右侧顶点标为 3 即可。

[原题](dm-sup-bank-10-q.md#b98)

<a id="b99"></a>

<strong>87.</strong> 两图同构。从最上方的顶点开始，按顺时针方向依次将各顶点标为 2, 3, 6, 5, 4, 1 即可。

[原题](dm-sup-bank-10-q.md#b100)

<a id="b100"></a>

<strong>88.</strong> (a) 使用 A<sup>12</sup> 的第 5 行第 3 列的元素。

[原题](dm-sup-bank-10-q.md#b102)

<a id="b101"></a>

(b) 考察 A, A<sup>2</sup>, A<sup>3</sup>, . . . , A<sup>16</sup> 的第 5 行第 3 列的元素。使 A<sup>i</sup> 的第 5 行第 3 列的元素非零的最小正整数 i，就是从 v<sub>5</sub> 到 v<sub>3</sub> 的最短路径长度。若第 5 行第 3 列的元素始终为零，则不存在从 v<sub>5</sub> 到 v<sub>3</sub> 的路径。

<a id="b102"></a>

<strong>89.</strong> (a) 所有 n ≥ 3, n = 3，所有 n ≥ 1，所有 n ≥ 0 (b) m = n

[原题](dm-sup-bank-10-q.md#b105)

<a id="b103"></a>

<strong>90.</strong> $\frac{v(v-1)}2-e$

[原题](dm-sup-bank-10-q.md#b108)

<a id="b104"></a>

<strong>91.</strong>

[原题](dm-sup-bank-10-q.md#b109)

<a id="b105"></a>

![Diagram · Answers for Chapter 10 · p. 91](../../assets/dm-sup/23-091-003.svg)

<a id="b106"></a>

<strong>92.</strong>

[原题](dm-sup-bank-10-q.md#b110)

<a id="b107"></a>

![Diagram · Answers for Chapter 10 · p. 91](../../assets/dm-sup/23-091-004.svg)

<a id="b108"></a>

<strong>93.</strong> (a) 6 (b) 9 (c) 2, 4, 2, 3, 4, 3 (d) 0 (e) 9 (G 有欧拉回路）(f) 1 (g) 3

[原题](dm-sup-bank-10-q.md#b111)

<a id="b109"></a>

<strong>94.</strong> 不存在，因为度为奇数的顶点个数必须是偶数。

[原题](dm-sup-bank-10-q.md#b121)

<a id="b110"></a>

<strong>95.</strong> 这个图是平面图，而 K<sub>3,3</sub> 不是。

[原题](dm-sup-bank-10-q.md#b122)

<a id="b111"></a>

![Diagram · Answers for Chapter 10 · p. 91](../../assets/dm-sup/23-091-005.svg)

<a id="b112"></a>

<strong>96.</strong> 不存在。若 e = 8，则 3v = 2e = 16，这是不可能的。

[原题](dm-sup-bank-10-q.md#b123)

<a id="b113"></a>

<strong>97.</strong> 3

[原题](dm-sup-bank-10-q.md#b124)

<a id="b114"></a>

<strong>98.</strong> 13

[原题](dm-sup-bank-10-q.md#b125)

<a id="b115"></a>

<strong>99.</strong> 819

[原题](dm-sup-bank-10-q.md#b126)

<a id="b116"></a>

<strong>100.</strong> 9

[原题](dm-sup-bank-10-q.md#b127)

<a id="b117"></a>

<strong>101.</strong> 0

[原题](dm-sup-bank-10-q.md#b128)

<a id="b118"></a>

<strong>102.</strong> 81

[原题](dm-sup-bank-10-q.md#b129)

<a id="b119"></a>

<strong>103.</strong> 4 个。电视台 A, B, E 和 F 需要使用不同的频道。电视台 C 和 A 可以分配同一个频道。电视台 D 和 B 可以分配同一个频道。

[原题](dm-sup-bank-10-q.md#b130)

<a id="b120"></a>

<strong>104.</strong> (a) 否。(b) 否。(c) 否。(d) 否。

[原题](dm-sup-bank-10-q.md#b132)

<a id="b121"></a>

<strong>105.</strong> (a) 否。(b) 否。(c) 是。(d) 是。

[原题](dm-sup-bank-10-q.md#b138)

<a id="b122"></a>

<strong>106.</strong> (a) 是。(b) 是。(c) 否。(d) 是。

[原题](dm-sup-bank-10-q.md#b144)

<a id="b123"></a>

<strong>107.</strong> 第一次迭代，已确定的顶点为 a，标号为 a:0, b:3, c:2, d,z:∞。第二次迭代，已确定的顶点为 a, c，标号为 a:0, b:3, c:2, d:8, z:∞。第三次迭代，已确定的顶点为 a, b, c，标号为 a:0, b:3, c:2, d:5, z:11。第四次迭代，已确定的顶点为 a, b, c, d，标号为 a:0, b:3, c:2, d:5, z:9。由于 z 现在成为已确定的顶点，所以最短路径的长度为 9。

[原题](dm-sup-bank-10-q.md#b150)

<a id="b124"></a>

<strong>108.</strong> 第一次迭代，已选定的顶点为 a，标号为 a:0, b:3, c:7, d,e,z:∞。第二次迭代，已选定的顶点为 a, b，标号为 a:0, b:3, c:5, d:9, e,z:∞。第三次迭代，已选定的顶点为 a, b, c，标号为 a:0, b:3, c:5, d:6, e:11, z:∞。第四次迭代，已选定的顶点为 a, b, c, d，标号为 a:0, b:3, c:5, d:6, e:8, z:14。第五次迭代，已选定的顶点为 a, b, c, d, e，标号为 a:0, b:3, c:5, d:6, e:8, z:13。由于此时 z 成为选定的顶点，最短路径的长度为 13。

[原题](dm-sup-bank-10-q.md#b152)

<a id="b125"></a>

<strong>109.</strong> 5。只有 C<sub>4</sub> 和 C<sub>5</sub> 可以同时开会。

[原题](dm-sup-bank-10-q.md#b154)

<a id="b126"></a>

<strong>110.</strong> 这个图不是平面图，因为它与 K<sub>3,3</sub> 同构。

[原题](dm-sup-bank-10-q.md#b155)

<a id="b127"></a>

<strong>111.</strong> 这个图不是平面图。它包含一个与 K<sub>3,3</sub> 同构的子图，该子图以 {1, 3, 5} 和 {2, 4, 6} 作为两个顶点集。

[原题](dm-sup-bank-10-q.md#b157)

<a id="b128"></a>

<strong>112.</strong> 这个图不是平面图。由顶点 b, c, d, e, f 可以在图中找到一个与 K<sub>5</sub> 同胚的子图。

[原题](dm-sup-bank-10-q.md#b159)

<a id="b129"></a>

<strong>113.</strong> 用顶点表示房间，用边表示门。符合要求的走法对应于这个多重图中的一条欧拉回路。由于 B 和 D 的度数为奇数，这样的回路不存在。

[原题](dm-sup-bank-10-q.md#b161)

<a id="b130"></a>

<strong>114.</strong> 顶点色数 = 2，边色数 = 3，区域色数 = 3

[原题](dm-sup-bank-10-q.md#b163)

<a id="b131"></a>

<strong>115.</strong> 顶点色数 = 4，边色数 = 3，区域色数 = 4

[原题](dm-sup-bank-10-q.md#b164)

<a id="b132"></a>

<strong>116.</strong> 顶点色数 = 3，边色数 = 3，区域色数 = 2

[原题](dm-sup-bank-10-q.md#b165)

<a id="b133"></a>

<strong>117.</strong> 顶点色数 = 2，边色数 = 3，区域色数 = 3

[原题](dm-sup-bank-10-q.md#b166)

<a id="b134"></a>

<strong>118.</strong> 顶点色数 = 4，边色数 = 5，区域色数 = 4（假设无界区域也要着色）

[原题](dm-sup-bank-10-q.md#b167)

<a id="b135"></a>

<strong>119.</strong> e<sub>n</sub> = e<sub>n−1</sub> + n − 1

[原题](dm-sup-bank-10-q.md#b168)

<a id="b136"></a>

<strong>120.</strong> v<sub>n</sub> = 2v<sub>n−1</sub>

[原题](dm-sup-bank-10-q.md#b169)

<a id="b137"></a>

<strong>121.</strong> e<sub>n</sub> = 2e<sub>n−1</sub> + 2<sup>n−1</sup>

[原题](dm-sup-bank-10-q.md#b170)

<a id="b138"></a>

<strong>122.</strong> e<sub>n</sub> = e<sub>n−1</sub> + 2

[原题](dm-sup-bank-10-q.md#b171)

<a id="b139"></a>

<strong>123.</strong> A–D–B–C–A（权为 18）

[原题](dm-sup-bank-10-q.md#b172)

<a id="b140"></a>

<strong>124.</strong> A–B–D–C–A（权为 19）

[原题](dm-sup-bank-10-q.md#b174)

<a id="b141"></a>

<strong>125.</strong> (m + 1)(n + 1)

[原题](dm-sup-bank-10-q.md#b178)

<a id="b142"></a>

<strong>126.</strong> n(m + 1) + m(n + 1)

[原题](dm-sup-bank-10-q.md#b179)

<a id="b143"></a>

<strong>127.</strong> mn + 1

[原题](dm-sup-bank-10-q.md#b180)

<a id="b144"></a>

<strong>128.</strong> m = n = 1

[原题](dm-sup-bank-10-q.md#b181)

<a id="b145"></a>

<strong>129.</strong> m = 1, n = 2

[原题](dm-sup-bank-10-q.md#b182)

<a id="b146"></a>

<strong>130.</strong> m 或 n 为奇数

[原题](dm-sup-bank-10-q.md#b183)

<a id="b147"></a>

<strong>131.</strong> m 和 n 均为偶数

[原题](dm-sup-bank-10-q.md#b184)

<a id="b148"></a>

<strong>132.</strong> 2

[原题](dm-sup-bank-10-q.md#b185)

<a id="b149"></a>

<strong>133.</strong> 4

[原题](dm-sup-bank-10-q.md#b186)

<a id="b150"></a>

<strong>134.</strong> 3

[原题](dm-sup-bank-10-q.md#b187)

<a id="b151"></a>

<strong>135.</strong> 3

[原题](dm-sup-bank-10-q.md#b189)

<a id="b152"></a>

<strong>136.</strong> 6

[原题](dm-sup-bank-10-q.md#b191)

<a id="b153"></a>

<strong>137.</strong> 3

[原题](dm-sup-bank-10-q.md#b193)
