# Answers for Chapter 10

原版第 87–92 页 · [中文](../zh/dm-sup-bank-10-a.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>1.</strong>

[原题](dm-sup-bank-10-q.md#b0)

<a id="b1"></a>

![Diagram · Answers for Chapter 10 · p. 87](../../assets/dm-sup/23-087-004.svg)

<a id="b2"></a>

<strong>2.</strong> Use a directed graph, with the vertices being the individuals susceptible to the disease. An edge from u to v indicates that u infected v. Individuals with in-degree 0 are either not infected, or contracted the disease some other way (in the case of avian flu from animals), individuals with out-degree 0 contracted the disease but did not infect others before they were healed.

[原题](dm-sup-bank-10-q.md#b1)

<a id="b3"></a>

<strong>3.</strong>

[原题](dm-sup-bank-10-q.md#b2)

<a id="b4"></a>

![Diagram · Answers for Chapter 10 · p. 87](../../assets/dm-sup/23-087-005.svg)

<a id="b5"></a>

<strong>4.</strong> Use a directed graph, with the vertices being the tasks. An edge from u to v indicates that task u has to be completed before task v can commence. Tasks that can be done at any time have an in-degree of 0, and the “finishing touches” will have out-degree 0.

[原题](dm-sup-bank-10-q.md#b3)

<a id="b6"></a>

<strong>5.</strong> Use vertices to represent the customers and the items stocked. An edge connecting a customer u to an item v is drawn if u buys v. Multiple edges are allowed, since customers can buy several items of the same kind. Note that the graph is bipartite.

[原题](dm-sup-bank-10-q.md#b4)

<a id="b7"></a>

<strong>6.</strong> Vertices = {1, 2, 3, 4, 5, 6}; Edges = {{a, b} | 1 ≤ a ≤ 6, 1 ≤ b ≤ 6, a ≠ b }; <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

[原题](dm-sup-bank-10-q.md#b6)

<a id="b8"></a>

<strong>7.</strong> Vertices = {1, 2, 3, 4}; Edges = {{1, 2}, {2, 3}, {3, 4}, {4, 1}}; <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-003" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

[原题](dm-sup-bank-10-q.md#b7)

<a id="b9"></a>

<strong>8.</strong> Vertices = {1, 2, 3, 4, 5, 6}; Edges = {{1, 2}, {1, 3}, {1, 4}, {1, 5}, {1, 6}, {2, 3}, {3, 4}, {4, 5}, {5, 6}, {6, 2}};

[原题](dm-sup-bank-10-q.md#b8)

<a id="b10"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-004" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

<a id="b11"></a>

<strong>9.</strong> Vertices = {a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>, a<sub>4</sub>, b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>4</sub>, b<sub>5</sub>}; Edges = { {a<sub>i</sub>, b<sub>j</sub>} | i = 1, 2, 3, 4, j = 1, 2, 3, 4, 5 };

[原题](dm-sup-bank-10-q.md#b9)

<a id="b12"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-005" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,5.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

<a id="b13"></a>

<strong>10.</strong> Vertices = {(0, 0, 0), (0, 0, 1), (0, 1, 0), (0, 1, 1), (1, 0, 0), (1, 0, 1), (1, 1, 0), (1, 1, 1)}; Edges = { {(a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>), (b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>)} : |a<sub>1</sub> − b<sub>1</sub>| + |a<sub>2</sub> − b<sub>2</sub>| + |a<sub>3</sub> − b<sub>3</sub>| = 1 };

[原题](dm-sup-bank-10-q.md#b10)

<a id="b14"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="23-088-006" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,5.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">(</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">)</mo></mrow></mrow></math>

<a id="b15"></a>

Graphs for 6–10:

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

<strong>18.</strong> n even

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

<strong>28.</strong> n odd

[原题](dm-sup-bank-10-q.md#b29)

<a id="b35"></a>

<strong>29.</strong> n even

[原题](dm-sup-bank-10-q.md#b30)

<a id="b36"></a>

<strong>30.</strong> None

[原题](dm-sup-bank-10-q.md#b31)

<a id="b37"></a>

<strong>31.</strong> 36

[原题](dm-sup-bank-10-q.md#b32)

<a id="b38"></a>

<strong>32.</strong> All n except n = 2

[原题](dm-sup-bank-10-q.md#b33)

<a id="b39"></a>

<strong>33.</strong> All n

[原题](dm-sup-bank-10-q.md#b34)

<a id="b40"></a>

<strong>34.</strong> All n except n = 1

[原题](dm-sup-bank-10-q.md#b35)

<a id="b41"></a>

<strong>35.</strong> m = n &gt; 1

[原题](dm-sup-bank-10-q.md#b36)

<a id="b42"></a>

<strong>36.</strong> n + 1

[原题](dm-sup-bank-10-q.md#b37)

<a id="b43"></a>

<strong>37.</strong> n even (≠ 2)

[原题](dm-sup-bank-10-q.md#b38)

<a id="b44"></a>

<strong>38.</strong> m = n + 1 or n = m + 1

[原题](dm-sup-bank-10-q.md#b39)

<a id="b45"></a>

<strong>39.</strong> 4

[原题](dm-sup-bank-10-q.md#b40)

<a id="b46"></a>

<strong>40.</strong> 2

[原题](dm-sup-bank-10-q.md#b41)

<a id="b47"></a>

<strong>41.</strong> All n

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

<strong>49.</strong> 4 (if the infinite region is colored)

[原题](dm-sup-bank-10-q.md#b50)

<a id="b56"></a>

<strong>50.</strong> 4

[原题](dm-sup-bank-10-q.md#b51)

<a id="b57"></a>

<strong>51.</strong> n

[原题](dm-sup-bank-10-q.md#b52)

<a id="b58"></a>

<strong>52.</strong> The circuits a, e, c, d, a and a, e, b, a show that the graph is strongly connected.

[原题](dm-sup-bank-10-q.md#b53)

<a id="b59"></a>

<strong>53.</strong> Since there are no paths to d, the graph is not strongly connected, but is weakly connected.

[原题](dm-sup-bank-10-q.md#b55)

<a id="b60"></a>

<strong>54.</strong> The circuit a, f, b, c, f, b, a shows that these four vertices are in the same strong component. There are no paths from e to this strong component, and no paths from d to any other vertex. Therefore the strongly connected components are {a, b, c, f}, {d}, and {e}.

[原题](dm-sup-bank-10-q.md#b57)

<a id="b61"></a>

<strong>55.</strong> The circuit a, b, f, a shows that these three vertices are in the same strong component. Similarly, the circuit c, d, e, c shows that these three vertices are in the same strong component. There are no paths from {c, d, e} to {a, b, f}. Therefore the strongly connected components are {a, b, f}, {c, d, e}.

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

<strong>59.</strong> None. It is not possible to have one vertex of odd degree.

[原题](dm-sup-bank-10-q.md#b69)

<a id="b66"></a>

<strong>60.</strong> None. It is not possible to have a vertex of degree 7 and a vertex of degree 0 in this graph.

[原题](dm-sup-bank-10-q.md#b70)

<a id="b67"></a>

<strong>61.</strong>

[原题](dm-sup-bank-10-q.md#b71)

<a id="b68"></a>

![Diagram · Answers for Chapter 10 · p. 90](../../assets/dm-sup/23-090-001.svg)

<a id="b69"></a>

<strong>62.</strong> None. It is not possible to have a graph with one vertex of odd degree.

[原题](dm-sup-bank-10-q.md#b72)

<a id="b70"></a>

<strong>63.</strong> None. In a simple graph with 4 vertices, the largest degree a vertex can have is 3.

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

<strong>67.</strong> None. In a simple graph with five vertices, there cannot be a vertex with indegree 5.

[原题](dm-sup-bank-10-q.md#b77)

<a id="b78"></a>

<strong>68.</strong> None. The sum of the outdegrees must equal the sum of the indegrees.

[原题](dm-sup-bank-10-q.md#b78)

<a id="b79"></a>

<strong>69.</strong> None. The sum of the outdegrees must equal the sum of the indegrees.

[原题](dm-sup-bank-10-q.md#b79)

<a id="b80"></a>

<strong>70.</strong> None. The largest number of edges in a simple graph with six vertices is 15.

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

<strong>74.</strong> None. Every Hamilton circuit is a Hamilton path.

[原题](dm-sup-bank-10-q.md#b84)

<a id="b86"></a>

<strong>75.</strong> None. The graph would have 12 edges, and hence v − e + r = 8 − 12 + 5 = 1, which is not possible.

[原题](dm-sup-bank-10-q.md#b85)

<a id="b87"></a>

<strong>76.</strong> None. The largest such graph, K<sub>4</sub>, is planar.

[原题](dm-sup-bank-10-q.md#b86)

<a id="b88"></a>

<strong>77.</strong> C<sub>10</sub>

[原题](dm-sup-bank-10-q.md#b87)

<a id="b89"></a>

<strong>78.</strong> K<sub>6</sub>

[原题](dm-sup-bank-10-q.md#b88)

<a id="b90"></a>

<strong>79.</strong> C<sub>9</sub> with one edge removed

[原题](dm-sup-bank-10-q.md#b89)

<a id="b91"></a>

<strong>80.</strong> None. The 4-color theorem rules this out.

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

<strong>83.</strong> None. Any bipartite Hamilton graph must have an even number of vertices.

[原题](dm-sup-bank-10-q.md#b93)

<a id="b96"></a>

<strong>84.</strong> The graphs are isomorphic: A–7, B–4, C–3, D–6, E–5, F–2, G–1.

[原题](dm-sup-bank-10-q.md#b94)

<a id="b97"></a>

<strong>85.</strong> The graphs are not isomorphic: the graph on the left is planar, but the one on the right is isomorphic to K<sub>3,3</sub>.

[原题](dm-sup-bank-10-q.md#b96)

<a id="b98"></a>

<strong>86.</strong> The digraphs are isomorphic: label the center vertex 4, the top vertex 2, the left vertex 1, the right vertex 3.

[原题](dm-sup-bank-10-q.md#b98)

<a id="b99"></a>

<strong>87.</strong> The graphs are isomorphic: label the graph clockwise from the top with 2, 3, 6, 5, 4, 1.

[原题](dm-sup-bank-10-q.md#b100)

<a id="b100"></a>

<strong>88.</strong> (a) Use the 5,3-entry of A<sup>12</sup>.

[原题](dm-sup-bank-10-q.md#b102)

<a id="b101"></a>

(b) Examine the 5,3-entry of A, A<sup>2</sup>, A<sup>3</sup>, . . . , A<sup>16</sup>. The smallest positive integer i such that the 5,3-entry of A<sup>i</sup> is not zero is the length of a shortest path from v<sub>5</sub> to v<sub>3</sub>. If the 5,3-entry is always zero, there is no path from v<sub>5</sub> to v<sub>3</sub>.

<a id="b102"></a>

<strong>89.</strong> (a) All n ≥ 3, n = 3, all n ≥ 1, all n ≥ 0 (b) m = n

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

<strong>93.</strong> (a) 6 (b) 9 (c) 2, 4, 2, 3, 4, 3 (d) 0 (e) 9 (G has an Euler circuit) (f) 1 (g) 3

[原题](dm-sup-bank-10-q.md#b111)

<a id="b109"></a>

<strong>94.</strong> None, since the number of vertices of odd degree must be even.

[原题](dm-sup-bank-10-q.md#b121)

<a id="b110"></a>

<strong>95.</strong> This graph is planar, whereas K<sub>3,3</sub> is not.

[原题](dm-sup-bank-10-q.md#b122)

<a id="b111"></a>

![Diagram · Answers for Chapter 10 · p. 91](../../assets/dm-sup/23-091-005.svg)

<a id="b112"></a>

<strong>96.</strong> None. If e = 8, then 3v = 2e = 16, which is not possible.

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

<strong>103.</strong> 4. Stations A, B, E, and F require different channels. Stations C and A can be assigned the same channel. Stations D and B can be assigned the same channel.

[原题](dm-sup-bank-10-q.md#b130)

<a id="b120"></a>

<strong>104.</strong> (a) No (b) No (c) No (d) No

[原题](dm-sup-bank-10-q.md#b132)

<a id="b121"></a>

<strong>105.</strong> (a) No (b) No (c) Yes (d) Yes

[原题](dm-sup-bank-10-q.md#b138)

<a id="b122"></a>

<strong>106.</strong> (a) Yes (b) Yes (c) No (d) Yes

[原题](dm-sup-bank-10-q.md#b144)

<a id="b123"></a>

<strong>107.</strong> First iteration: distinguished vertices a; labels a:0, b:3, c:2, d,z:∞; second iteration: distinguished vertices a, c; labels a:0, b:3, c:2, d:8, z:∞; third iteration: distinguished vertices a, b, c, labels a:0, b:3, c:2, d:5, z:11; fourth iteration: distinguished vertices a, b, c, d, labels a:0, b:3, c:2, d:5, z:9. Since z now becomes a distinguished vertex, the length of a shortest path is 9.

[原题](dm-sup-bank-10-q.md#b150)

<a id="b124"></a>

<strong>108.</strong> First iteration: distinguished vertices a; labels a:0, b:3, c:7, d,e,z:∞; second iteration: distinguished vertices a, b; labels a:0, b:3, c:5, d:9, e,z:∞; third iteration: distinguished vertices a, b, c, labels a:0, b:3, c:5, d:6, e:11, z:∞; fourth iteration: distinguished vertices a, b, c, d; labels: a:0, b:3, c:5, d:6, e:8, z:14; fifth iteration: distinguished vertices a, b, c, d, e; labels a:0, b:3, c:5, d:6, e:8, z:13. Since z now becomes a distinguished vertex, the length of a shortest path is 13.

[原题](dm-sup-bank-10-q.md#b152)

<a id="b125"></a>

<strong>109.</strong> 5. Only C<sub>4</sub> and C<sub>5</sub> can meet at the same time.

[原题](dm-sup-bank-10-q.md#b154)

<a id="b126"></a>

<strong>110.</strong> The graph is not planar. The graph is isomorphic to K<sub>3,3</sub>.

[原题](dm-sup-bank-10-q.md#b155)

<a id="b127"></a>

<strong>111.</strong> The graph is not planar. The graph contains a subgraph isomorphic to K<sub>3,3</sub>, using {1, 3, 5} and {2, 4, 6} as the two vertex sets.

[原题](dm-sup-bank-10-q.md#b157)

<a id="b128"></a>

<strong>112.</strong> The graph is not planar. The graph contains a subgraph homeomorphic to K<sub>5</sub>, using vertices b, c, d, e, f.

[原题](dm-sup-bank-10-q.md#b159)

<a id="b129"></a>

<strong>113.</strong> Use vertices for rooms and edges for doorways. A walk would be an Euler circuit in this multigraph, which does not exist since B and D have odd degree.

[原题](dm-sup-bank-10-q.md#b161)

<a id="b130"></a>

<strong>114.</strong> vertex-chromatic number = 2; edge-chromatic number = 3; region-chromatic number = 3

[原题](dm-sup-bank-10-q.md#b163)

<a id="b131"></a>

<strong>115.</strong> vertex-chromatic number = 4; edge-chromatic number = 3; region-chromatic number = 4

[原题](dm-sup-bank-10-q.md#b164)

<a id="b132"></a>

<strong>116.</strong> vertex-chromatic number = 3; edge-chromatic number = 3; region-chromatic number = 2

[原题](dm-sup-bank-10-q.md#b165)

<a id="b133"></a>

<strong>117.</strong> vertex-chromatic number = 2; edge-chromatic number = 3; region-chromatic number = 3

[原题](dm-sup-bank-10-q.md#b166)

<a id="b134"></a>

<strong>118.</strong> vertex-chromatic number = 4; edge-chromatic number = 5; region-chromatic number = 4 (assuming that the infinite region is colored)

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

<strong>123.</strong> A–D–B–C–A (weight 18)

[原题](dm-sup-bank-10-q.md#b172)

<a id="b140"></a>

<strong>124.</strong> A–B–D–C–A (weight 19)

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

<strong>130.</strong> m or n odd

[原题](dm-sup-bank-10-q.md#b183)

<a id="b147"></a>

<strong>131.</strong> m and n even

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
