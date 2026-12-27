# 10.3 Representing Graphs and Graph Isomorphism

原版第 9–14 页 · [中文](../zh/dm-sup-10-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> This is similar to Exercise 1. The list is as follows.

[原题](dm-10-3.md#b108)

<a id="b1"></a>

| Vertex | Adjacent vertices |
| --- | --- |
| a | b, d |
| b | a, d, e |
| c | d, e |
| d | a, b, c |
| e | b, c |

<a id="b2"></a>

<strong>4.</strong> This is similar to Exercise 3. The list is as follows.

[原题](dm-10-3.md#b112)

<a id="b3"></a>

| Initial vertex | Terminal vertices |
| --- | --- |
| a | b, d |
| b | a, c, d, e |
| c | b, c |
| d | a, e |
| e | c, e |

<a id="b4"></a>

<strong>6.</strong> This is similar to Exercise 5. The vertices are assumed to be listed in alphabetical order.

[原题](dm-10-3.md#b115)

<a id="b5"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-009-001" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b6"></a>

<strong>8.</strong> This is similar to Exercise 7.

[原题](dm-10-3.md#b117)

<a id="b7"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-009-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b8"></a>

<strong>10.</strong> This graph has three vertices and is undirected, since the matrix is symmetric.

[原题](dm-10-3.md#b126)

<a id="b9"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 9](../../assets/dm-sup/14-009-003.svg)

<a id="b10"></a>

<strong>12.</strong> This graph is directed, since the matrix is not symmetric.

[原题](dm-10-3.md#b130)

<a id="b11"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 9](../../assets/dm-sup/14-009-004.svg)

<a id="b12"></a>

<strong>14.</strong> This is similar to Exercise 13.

[原题](dm-10-3.md#b135)

<a id="b13"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-009-005" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>3</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b14"></a>

<strong>16.</strong> Because of the numbers larger than 1, we need multiple edges in this graph.

[原题](dm-10-3.md#b140)

<a id="b15"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 10](../../assets/dm-sup/14-010-001.svg)

<a id="b16"></a>

<strong>18.</strong> This is similar to Exercise 16.

[原题](dm-10-3.md#b144)

<a id="b17"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 10](../../assets/dm-sup/14-010-002.svg)

<a id="b18"></a>

<strong>20.</strong> This is similar to Exercise 19.

[原题](dm-10-3.md#b149)

<a id="b19"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-010-003" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b20"></a>

<strong>22. a)</strong> This matrix is symmetric, so we can take the graph to be undirected. No parallel edges are present, since no entries exceed 1.

[原题](dm-10-3.md#b154)

<a id="b21"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 10](../../assets/dm-sup/14-010-004.svg)

<a id="b22"></a>

<strong>24.</strong> This is the adjacency matrix of a directed multigraph, because the matrix is not symmetric and it contains entries greater than 1.

[原题](dm-10-3.md#b158)

<a id="b23"></a>

![Diagram · 10.3 Representing Graphs and Graph Isomorphism · p. 10](../../assets/dm-sup/14-010-005.svg)

<a id="b24"></a>

<strong>26. a)</strong> There are 6 vertices and 5 edges, so the density is $\frac{2\cdot 5}{6\cdot 5}=\frac13$.

[原题](dm-10-3.md#b167)

<a id="b25"></a>

<strong>b)</strong> There are 16 vertices and 24 edges, so the density is $\frac{2\cdot 24}{16\cdot 15}=\frac15$.

<a id="b26"></a>

<strong>c)</strong> There are 8 vertices and 12 edges, so the density is $\frac{2\cdot 12}{8\cdot 7}=\frac37$.

<a id="b27"></a>

<strong>28.</strong> To answer these questions, we need to understand the relative numbers of vertices and edges in order to make conclusions about the density of such graphs.

[原题](dm-10-3.md#b178)

<a id="b28"></a>

<strong>a)</strong> The average degree of a vertex is about 4, so |E| is about 2|V | and $\frac{2|E|}{|V|(|V|-1)}\approx \frac{4|V|}{|V|(|V|-1)}=\frac4{|V|-1}$. In the limit, this is 0 and so we conclude that the graph is sparse.

<a id="b29"></a>

<strong>b)</strong> Unless the city is really huge, the number of buildings within two miles of a given building will be a significant fraction of all the buildings in the city, so the number of edges will be a significant fraction of |V |<sup>2</sup>; the graph is dense.

<a id="b30"></a>

<strong>c)</strong> The graph is sparse, because each vertex has only a few neighbors.

<a id="b31"></a>

<strong>d)</strong> There are billions of vertices, but each vertex is adjacent to only a few thousand other vertices at most, so the graph is sparse.

<a id="b32"></a>

<strong>30.</strong> Each column represents an edge; the two 1’s in the column are in the rows for the endpoints of the edge.

[原题](dm-10-3.md#b184)

<a id="b33"></a>

<strong>Exercise 1</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-011-701" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b34"></a>

<strong>Exercise 2</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-011-702" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b35"></a>

<strong>32.</strong> For an undirected graph, the sum of the entries in the i<sup>th</sup> row is the same as the corresponding column sum, namely the number of edges incident to the vertex i, which is the same as the degree of i minus the number of loops at i (since each loop contributes 2 toward the degree count).

[原题](dm-10-3.md#b186)

<a id="b36"></a>

For a directed graph, the answer is dual to the answer for Exercise 33. The sum of the entries in the i<sup>th</sup> row is the number of edges that have i as their initial vertex, i.e., the out-degree of i.

<a id="b37"></a>

<strong>34.</strong> The sum of the entries in the i<sup>th</sup> row of the incidence matrix is the number of edges incident to vertex i, since there is one column with a 1 in row i for each such edge.

[原题](dm-10-3.md#b188)

<a id="b38"></a>

<strong>36. a)</strong> This is just the matrix that has 0’s on the main diagonal and 1’s elsewhere, namely

[原题](dm-10-3.md#b190)

<a id="b39"></a>

$$
\begin{bmatrix}0&1&1&\ldots&1\\1&0&1&\ldots&1\\1&1&0&\ldots&1\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&1&1&\ldots&0\end{bmatrix}.
$$

<a id="b40"></a>

<strong>b)</strong> We label the vertices so that the cycle goes v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>n</sub>, v<sub>1</sub>. Then the matrix has 1’s on the diagonals just above and below the main diagonal and in positions (1, n) and (n, 1), and 0’s elsewhere:

<a id="b41"></a>

$$
\begin{bmatrix}0&1&0&\ldots&0&1\\1&0&1&\ldots&0&0\\0&1&0&\ldots&0&0\\\vdots&\vdots&\vdots&\ddots&\vdots&\vdots\\0&0&0&\ldots&0&1\\1&0&0&\ldots&1&0\end{bmatrix}
$$

<a id="b42"></a>

<strong>c)</strong> This matrix is the same as the answer in part (b), except that we add one row and column for the vertex in the middle of the wheel; in our matrix it is the last row and column:

<a id="b43"></a>

$$
\begin{bmatrix}0&1&0&\ldots&0&1&1\\1&0&1&\ldots&0&0&1\\0&1&0&\ldots&0&0&1\\\vdots&\vdots&\vdots&\ddots&\vdots&\vdots&\vdots\\0&0&0&\ldots&0&1&1\\1&0&0&\ldots&1&0&1\\1&1&1&\ldots&1&1&0\end{bmatrix}
$$

<a id="b44"></a>

<strong>d)</strong> Since the first m vertices are adjacent to none of the first m vertices but all of the last n, and vice versa, this matrix splits up into four pieces:

<a id="b45"></a>

$$
\begin{bmatrix}0&\ldots&0&1&\ldots&1\\\vdots&\ddots&\vdots&\vdots&\ddots&\vdots\\0&\ldots&0&1&\ldots&1\\1&\ldots&1&0&\ldots&0\\\vdots&\ddots&\vdots&\vdots&\ddots&\vdots\\1&\ldots&1&0&\ldots&0\end{bmatrix}
$$

<a id="b46"></a>

<strong>e)</strong> It is not convenient to show these matrices explicitly. Instead, we will give a recursive definition. Let <strong>Q</strong><sub>n</sub> be the adjacency matrix for the graph Q<sub>n</sub>. Then

<a id="b47"></a>

$$
\mathbf{Q}_1=\begin{bmatrix}0&1\\1&0\end{bmatrix}
$$

<a id="b48"></a>

and

<a id="b49"></a>

$$
\mathbf{Q}_{n+1}=\begin{bmatrix}\mathbf{Q}_n&\boldsymbol{I}_n\\\boldsymbol{I}_n&\mathbf{Q}_n\end{bmatrix},
$$

<a id="b50"></a>

where <strong>I</strong><sub>n</sub> is the identity matrix (since the corresponding vertices of the two n-cubes are joined by edges in the (n + 1)-cube).

<a id="b51"></a>

<strong>38.</strong> These graphs are isomorphic, since each is a path with five vertices. One isomorphism is f(u<sub>1</sub>) = v<sub>1</sub>, f(u<sub>2</sub>) = v<sub>2</sub>, f(u<sub>3</sub>) = v<sub>4</sub>, f(u<sub>4</sub>) = v<sub>5</sub>, and f(u<sub>5</sub>) = v<sub>3</sub>.

[原题](dm-10-3.md#b198)

<a id="b52"></a>

<strong>40.</strong> These graphs are not isomorphic. The second has a vertex of degree 4, whereas the first does not.

[原题](dm-10-3.md#b202)

<a id="b53"></a>

<strong>42.</strong> These two graphs are isomorphic. Each consists of a K<sub>4</sub> with a fifth vertex adjacent to two of the vertices in the K<sub>4</sub>. Many isomorphisms are possible. One is f(u<sub>1</sub>) = v<sub>1</sub>, f(u<sub>2</sub>) = v<sub>3</sub>, f(u<sub>3</sub>) = v<sub>2</sub>, f(u<sub>4</sub>) = v<sub>5</sub>, and f(u<sub>5</sub>) = v<sub>4</sub>.

[原题](dm-10-3.md#b206)

<a id="b54"></a>

<strong>44.</strong> These graphs are not isomorphic—the degrees of the vertices are not the same (the graph on the right has a vertex of degree 4, which the graph on the left lacks).

[原题](dm-10-3.md#b210)

<a id="b55"></a>

<strong>46.</strong> These graphs are not isomorphic. In the first graph the vertices of degree 4 are adjacent. This is not true of the second graph.

[原题](dm-10-3.md#b214)

<a id="b56"></a>

<strong>48.</strong> The easiest way to show that these graphs are not isomorphic is to look at their complements. The complement of the graph on the left consists of two 4-cycles. The complement of the graph on the right is an 8-cycle. Since the complements are not isomorphic, the graphs are also not isomorphic.

[原题](dm-10-3.md#b218)

<a id="b57"></a>

<strong>50.</strong> This is immediate from the definition, since an edge is in G̅ if and only if it is not in G, if and only if the corresponding edge is not in H, if and only if the corresponding edge is in $\overline H$.

[原题](dm-10-3.md#b221)

<a id="b58"></a>

<strong>52.</strong> An isolated vertex has no incident edges, so the row consists of all 0’s.

[原题](dm-10-3.md#b223)

<a id="b59"></a>

<strong>54.</strong> The complementary graph consists of edges {a, c}, {c, d}, and {d, b}; it is clearly isomorphic to the original graph (send d to a, a to c, b to d, and c to b).

[原题](dm-10-3.md#b228)

<a id="b60"></a>

<strong>56.</strong> If G is self-complementary, then the number of edges of G must equal the number of edges of G̅. But the sum of these two numbers is n(n − 1)/2, where n is the number of vertices of G, since the union of the two graphs is K<sub>n</sub>. Therefore the number of edges of G must be n(n−1)/4. Since this number must be an integer, a look at the four cases shows that n may be congruent to either 0 or 1, but not congruent to either 2 or 3, modulo 4.

[原题](dm-10-3.md#b231)

<a id="b61"></a>

<strong>58.</strong> An excellent resource for questions of the form “how many nonisomorphic graphs are there with...?” is Ronald C. Read and Robin J. Wilson, <em>An Atlas of Graphs</em> (Clarendon Press, 2005).

[原题](dm-10-3.md#b233)

<a id="b62"></a>

<strong>a)</strong> There are just two graphs with 2 vertices—the one with no edges, and the one with one edge.

<a id="b63"></a>

<strong>b)</strong> A graph with three vertices can contain 0, 1, 2, or 3 edges. There is only one graph for each number of edges, up to isomorphism. Therefore the answer is 4.

<a id="b64"></a>

<strong>c)</strong> Here we look at graphs with 4 vertices. There is 1 graph with no edges, and 1 (up to isomorphism) with a single edge. If there are two edges, then these edges may or may not be adjacent, giving us 2 possibilities. If there are three edges, then the edges may form a triangle, a star, or a path, giving us 3 possibilities. Since graphs with four, five, or six edges are just complements of graphs with two, one, or no edges (respectively), the number of isomorphism classes must be the same as for these earlier cases. Thus our answer is 1 + 1 + 2 + 3 + 2 + 1 + 1 = 11.

<a id="b65"></a>

<strong>60.</strong> There are 9 such graphs. Let us first look at the graphs that have a cycle in them. There is only 1 with a 4-cycle. There are 2 with a triangle, since the fourth edge can either be incident to the triangle or not. If there are no cycles, then the edges may all be in one connected component (see [Section 10.4](dm-10-4.md)), in which case there are 3 possibilities (a path of length four, a path of length three with an edge incident to one of the middle vertices on the path, and a star). Otherwise, there are two components, which are necessarily either two paths of length two, a path of length three plus a single edge, or a star with three edges plus a single edge (3 possibilities in this case as well).

[原题](dm-10-3.md#b238)

<a id="b66"></a>

<strong>62.</strong> There are two such graphs, C<sub>7</sub> and the disjoint union of C<sub>3</sub> and C<sub>4</sub>. Select a vertex and label it 1. Then label its neighbors 2 and 3. If vertices 2 and 3 are adjacent, then {1, 2, 3} is a triangle, C<sub>3</sub>. The other four vertices cannot contain a triangle, as that would leave one vertex with degree 0, and so they must form a square, C<sub>4</sub>. If vertices 2 and 3 are not adjacent, then let vertex 4 be the other neighbor of vertex 2. If vertex 3 is also adjacent to vertex 4, then we have a square again, so we let vertex 5 be the neighbor of vertex 3. Then, in order to have all vertices with degree 2, vertices 6 and 7 must be adjacent to each other and to vertices 4 and 5, completing the cycle C<sub>7</sub>.

[原题](dm-10-3.md#b240)

<a id="b67"></a>

<strong>64. a)</strong> These graphs are both K<sub>3</sub>, so they are isomorphic.

[原题](dm-10-3.md#b245)

<a id="b68"></a>

<strong>b)</strong> These are both simple graphs with 4 vertices and 5 edges. Up to isomorphism there is only one such graph (its complement is a single edge), so the graphs have to be isomorphic.

<a id="b69"></a>

<strong>66.</strong> We need only modify the definition of isomorphism of simple graphs slightly. The directed graphs G<sub>1</sub> = (V<sub>1</sub>, E<sub>1</sub>) and G<sub>2</sub> = (V<sub>2</sub>, E<sub>2</sub>) are isomorphic if there is a one-to-one and onto function f : V<sub>1</sub> → V<sub>2</sub> such that for all pairs of vertices a and b in V<sub>1</sub>, (a, b) ∈ E<sub>1</sub> if and only if (f(a), f(b)) ∈ E<sub>2</sub>.

[原题](dm-10-3.md#b249)

<a id="b70"></a>

<strong>68.</strong> These two graphs are not isomorphic. In the first there is no edge from the unique vertex of in-degree 0 (u<sub>1</sub>) to the unique vertex of out-degree 0 (u<sub>2</sub>), whereas in the second graph there is such an edge, namely v<sub>3</sub>v<sub>4</sub>.

[原题](dm-10-3.md#b253)

<a id="b71"></a>

<strong>70.</strong> We claim that the digraphs are isomorphic. To discover an isomorphism, we first note that vertices u<sub>1</sub>, u<sub>2</sub>, and u<sub>3</sub> in the first digraph are independent (i.e., have no edges joining them), as are u<sub>4</sub>, u<sub>5</sub>, and u<sub>6</sub>. Therefore these two groups of vertices will have to correspond to similar groups in the second digraph, namely v<sub>1</sub>, v<sub>3</sub>, and v<sub>5</sub>, and v<sub>2</sub>, v<sub>4</sub>, and v<sub>6</sub>, in some order. Furthermore, u<sub>3</sub> is the only vertex among one of these groups of u’s to be the only one in the group with out-degree 2, so it must correspond to v<sub>6</sub>, the vertex with the similar property in the other digraph; and in the same manner, u<sub>4</sub> must correspond to v<sub>5</sub>. Now it is an easy matter, by looking at where the edges lead, to see that the isomorphism (if there is one) must also pair up u<sub>1</sub> with v<sub>2</sub>; u<sub>2</sub> with v<sub>4</sub>; u<sub>5</sub> with v<sub>1</sub>; and u<sub>6</sub> with v<sub>3</sub>. Finally, we easily verify that this indeed gives an isomorphism—each directed edge in the first digraph is present precisely when the corresponding directed edge is present in the second digraph.

[原题](dm-10-3.md#b257)

<a id="b72"></a>

<strong>72.</strong> To show that the property that a graph is bipartite is an isomorphic invariant, we need to show that if G is bipartite and G is isomorphic to H, say via the function f, then H is bipartite. Let V<sub>1</sub> and V<sub>2</sub> be the partite sets for G. Then we claim that f(V<sub>1</sub>)—the images under f of the vertices in V<sub>1</sub> —and f(V<sub>2</sub>)—the images under f of the vertices in V<sub>2</sub> —form a bipartition for H. Indeed, since f must preserve the property of not being adjacent, since no two vertices in V<sub>1</sub> are adjacent, no two vertices in f(V<sub>1</sub>) are adjacent, and similarly for V<sub>2</sub>.

[原题](dm-10-3.md#b260)

<a id="b73"></a>

<strong>74. a)</strong> There are 10 nonisomorphic directed graphs with 2 vertices. To see this, first consider graphs that have no edges from one vertex to the other. There are 3 such graphs, depending on whether they have no, one, or two loops. Similarly there are 3 in which there is an edge from each vertex to the other. Finally, there are 4 graphs that have exactly one edge between the vertices, because now the vertices are distinguished, and there can be or fail to be a loop at each vertex.

[原题](dm-10-3.md#b262)

<a id="b74"></a>

<strong>b)</strong> A detailed discussion of the number of directed graphs with 3 vertices would be rather long, so we will just give the answer, namely 104. There are some useful pictures relevant to this problem (and part (c) as well) in the appendix to <em>Graph Theory</em> by Frank Harary (Addison-Wesley, 1969).

<a id="b75"></a>

<strong>c)</strong> The answer is 3069.

<a id="b76"></a>

<strong>76.</strong> The answers depend on exactly how the storage is done, of course, but we will give naive answers that are at least correct as approximations.

[原题](dm-10-3.md#b267)

<a id="b77"></a>

<strong>a)</strong> We need one adjacency list for each vertex, and the list needs some sort of name or header; this requires n storage locations. In addition, each edge will appear twice, once in the list of each of its endpoints; this will require 2m storage locations. Therefore we need n + 2m locations in all.

<a id="b78"></a>

<strong>b)</strong> The adjacency matrix is a n × n matrix, so it requires n<sup>2</sup> bits of storage.

<a id="b79"></a>

<strong>c)</strong> The incidence matrix is a n × m matrix, so it requires nm bits of storage.

<a id="b80"></a>

<strong>78.</strong> Assume the adjacency matrices of the two graphs are given. This will enable us to check whether a given pair of vertices are adjacent in constant time. For each pair of vertices u and v in V<sub>1</sub>, check that u and v are adjacent in G<sub>1</sub> if and only if f(u) and f(v) are adjacent in G<sub>2</sub>. This takes O(1) comparisons for each pair, and there are O(n<sup>2</sup>) pairs for a graph with n vertices.

[原题](dm-10-3.md#b273)
