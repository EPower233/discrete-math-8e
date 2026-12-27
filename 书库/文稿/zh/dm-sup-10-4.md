# 10.4 连通性

原版第 14–20 页 · [English](../en/dm-sup-10-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 这是一条长度为 4 的路径，但不是回路，因为终点与起点是不同的顶点。由于没有重复的边，它是简单路径。

[原题](dm-10-4.md#b123)

<a id="b1"></a>

<strong>b)</strong> 这是一条长度为 4 的路径，也是一条回路。由于有一条边使用了不止一次，它不是简单路径。

<a id="b2"></a>

<strong>c)</strong> 这不是路径，因为没有从 d 到 b 的边。

<a id="b3"></a>

<strong>d)</strong> 这不是路径，因为没有从 b 到 d 的边。

<a id="b4"></a>

<strong>4.</strong> 这个图是连通的，很容易看出，从任何一个顶点到其他每个顶点都有路径。

[原题](dm-10-4.md#b132)

<a id="b5"></a>

<strong>6.</strong> 练习 3 中的图有三个分量，分别是形如 ∧ 的部分、形如 ∨ 的部分和孤立顶点。练习 4 中的图连通，只有一个分量。练习 5 中的图有两个分量，各为一个三角形。

[原题](dm-10-4.md#b136)

<a id="b6"></a>

<strong>8.</strong> 合作图的一个连通分量代表一个具有如下性质的极大人员集合。对于其中任意两个人，都能找到一系列合作成果，将一个人联系到另一个人。这里“极大”是说，再加入任何其他人都会破坏这一性质。

[原题](dm-10-4.md#b138)

<a id="b7"></a>

<strong>10.</strong> 若一名演员到凯文·贝肯之间存在路径，这名演员就与贝肯位于同一个连通分量中。这意味着这名演员曾与某人合演过一部电影，那个人又曾与另一人合演过一部电影，……，直至某人曾与凯文·贝肯合演过电影。这个分量包括凯文·贝肯本人、所有与凯文·贝肯合演过电影的演员、所有与这些人合演过电影的演员，依此类推。

[原题](dm-10-4.md#b140)

<a id="b8"></a>

<strong>12. a)</strong> 注意，没有从 f 到 a 的路径，所以这个图不是强连通的。但它的基础无向图显然连通，所以这个图是弱连通的。

[原题](dm-10-4.md#b143)

<a id="b9"></a>

<strong>b)</strong> 注意，沿序列 a, b, c, d, e, f, a 可以从任意顶点到达其他每个顶点，所以这个图是强连通的。

<a id="b10"></a>

<strong>c)</strong> 基础无向图显然不连通（其中一个分量就是那个三角形），所以这个图既不是强连通的，也不是弱连通的。

<a id="b11"></a>

<strong>14. a)</strong> 圈 baeb 保证这三个顶点位于同一个强连通分量中。由于不存在从 c 到其他任何顶点的路径，也不存在从其他任何顶点到 d 的路径，这两个顶点各自单独构成一个强连通分量。因此强连通分量为 {a, b, e}, {c} 和 {d}。

[原题](dm-10-4.md#b151)

<a id="b12"></a>

<strong>b)</strong> 圈 cdec 保证这三个顶点位于同一个强连通分量中。顶点 a, b 和 f 各自单独构成一个强连通分量，因为对于其中任一顶点，都找不到能与它通过路径互相到达的其他顶点。因此强连通分量为 {a}, {b} {c, d, e} 和 {f}。

<a id="b13"></a>

<strong>c)</strong> 圈 $abcdfghia$ 保证这八个顶点位于同一个强连通分量中。由于不存在从 e 到其他任何顶点的路径，这个顶点单独构成一个强连通分量。因此强连通分量为 {a, b, c, d, f, g, h, i} 和 {e}。

<a id="b14"></a>

<strong>16.</strong> 已知条件意味着存在从 u 到 v 的路径、从 v 到 u 的路径、从 v 到 w 的路径以及从 w 到 v 的路径。连接第一条和第三条路径，得到一条从 u 到 w 的路径，连接第四条和第二条路径，得到一条从 w 到 u 的路径。因此 u 和 w 相互可达。

[原题](dm-10-4.md#b156)

<a id="b15"></a>

<strong>18.</strong> 设给定的有向路径为 a, b, c, . . . , z。由于 z 和 a 在同一个强连通分量中，所以存在一条从 z 到 a 的有向路径。将这条路径接在给定路径之后，就得到一条回路。沿这条回路走，就能从原路径上的任一顶点到达该路径上的任一其他顶点。

[原题](dm-10-4.md#b158)

<a id="b16"></a>

<strong>20.</strong> 图 G 中有一条简单闭路径，恰好包含所有度为 3 的顶点，即 u<sub>1</sub>u<sub>2</sub>u<sub>6</sub>u<sub>5</sub>u<sub>1</sub>。图 H 中没有恰好包含所有度为 3 的顶点的简单闭路径。因此两个图不同构。

[原题](dm-10-4.md#b164)

<a id="b17"></a>

<strong>22.</strong> 注意到每个图中都有两个顶点不在任何长度为 4 的圈上。因此尝试构造一个同构映射，将这些顶点配对，例如 u<sub>1</sub> ↔ v<sub>2</sub> 和 u<sub>8</sub> ↔ v<sub>6</sub>。现在 u<sub>1</sub> 与 u<sub>2</sub> 和 u<sub>3</sub> 相邻，v<sub>2</sub> 与 v<sub>1</sub> 和 v<sub>3</sub> 相邻，所以尝试令 u<sub>2</sub> ↔ v<sub>1</sub> 和 u<sub>3</sub> ↔ v<sub>3</sub>。接着，由于 u<sub>4</sub> 是与 u<sub>3</sub> 相邻的另一个顶点，v<sub>4</sub> 是与 v<sub>3</sub> 相邻的另一个顶点（而我们已将以下两个顶点配对，即 u<sub>3</sub> 和 v<sub>3</sub>)，所以必须有 u<sub>4</sub> ↔ v<sub>4</sub>。沿用类似的思路，令 u<sub>5</sub> ↔ v<sub>8</sub>, u<sub>6</sub> ↔ v<sub>7</sub> 以及 u<sub>7</sub> ↔ v<sub>5</sub>，就完成了这个双射的构造。由此得到唯一可能的同构映射后，再验证 G 的 12 条边与 H 的 12 条边恰好一一对应，就证明了两个图同构。

[原题](dm-10-4.md#b168)

<a id="b18"></a>

<strong>24. a)</strong> 相邻顶点分属不同的部分，所以它们之间的每条路径的长度都必须是奇数。因此不存在长度为 2 的路径。

[原题](dm-10-4.md#b172)

<a id="b19"></a>

<strong>b)</strong> 从一个部分选一个顶点作为路径的第二个顶点，再从另一个部分选一个顶点作为路径的第三个顶点，就确定了一条长度为 3 的路径（第一个和第四个顶点是给定的两个相邻顶点）。因此有 3 · 3 = 9 条路径。

<a id="b20"></a>

<strong>c)</strong> 与 (a) 小题一样，答案为 0。

<a id="b21"></a>

<strong>d)</strong> 与 (b) 小题类似，因此答案为 3<sup>4</sup> = 81。

<a id="b22"></a>

<strong>26.</strong> 最好的方法大概是写出这个图的邻接矩阵，再计算它的幂。该矩阵为

[原题](dm-10-4.md#b174)

<a id="b23"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-016-001" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b24"></a>

<strong>a)</strong> 要求长度为 2 的路径数，需要考察 <strong>A</strong><sup>2</sup>，即

<a id="b25"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-016-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>4</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>4</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>3</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b26"></a>

由于第 (3, 4) 个元素为 0，所以不存在长度为 2 的路径。

<a id="b27"></a>

<strong>b)</strong> 算得 <strong>A</strong><sup>3</sup> 的第 (3, 4) 个元素为 8，所以长度为 3 的路径有 8 条。

<a id="b28"></a>

<strong>c)</strong> 算得 <strong>A</strong><sup>4</sup> 的第 (3, 4) 个元素为 10，所以长度为 4 的路径有 10 条。

<a id="b29"></a>

<strong>d)</strong> 算得 <strong>A</strong><sup>5</sup> 的第 (3, 4) 个元素为 73，所以长度为 5 的路径有 73 条。

<a id="b30"></a>

<strong>e)</strong> 算得 <strong>A</strong><sup>6</sup> 的第 (3, 4) 个元素为 160，所以长度为 6 的路径有 160 条。

<a id="b31"></a>

<strong>f)</strong> 算得 <strong>A</strong><sup>7</sup> 的第 (3, 4) 个元素为 739，所以长度为 7 的路径有 739 条。

<a id="b32"></a>

<strong>28.</strong> 对 n 用数学归纳法证明。n = 1 时结论显然成立。现在假定归纳假设成立，并设 G 是有 n + 1 个顶点、边数少于 n 的连通图，其中 n ≥ 1。由于 G 的顶点度数之和等于边数的 2 倍，故度数之和小于 2n，而后者又小于 2(n + 1)。所以必有某个顶点的度数小于 2。由于 G 连通，这个顶点并非孤立顶点，故其度数必为 1。删去这个顶点及其关联的边。所得的图显然仍然连通，且有 n 个顶点，边数少于 n − 1，这与归纳假设矛盾。因此命题对 G 成立，证毕。

[原题](dm-10-4.md#b188)

<a id="b33"></a>

<strong>30.</strong> 设 v 是一个度数为奇数的顶点，H 是 G 中包含 v 的分量。由于 H 本身也是一个图，它有偶数个度数为奇数的顶点。特别地，H 中还有另一个度数为奇数的顶点 w。由连通性的定义，存在一条从 v 到 w 的路径。

[原题](dm-10-4.md#b190)

<a id="b34"></a>

<strong>32.</strong> 割点为顶点 c 和 d。删去其中任何一个，所得的图都有两个分量。删去其他任一顶点都不会使图不连通。

[原题](dm-10-4.md#b194)

<a id="b35"></a>

<strong>34.</strong> 练习 31 中的图没有割边，删去任一条边后图仍然连通。再看练习 32, {c, d} 是唯一的割边。练习 33 中的图有好几条割边，即 {a, b}, {b, c}, {c, d}, {c, e}, {e, i} 和 {h, i}。

[原题](dm-10-4.md#b198)

<a id="b36"></a>

<strong>36.</strong> 首先证明，若 c 是割点，则存在顶点 u 和 v，使得它们之间的每条路径都经过 c。由于删去 c 会增加分量数，G 中必有两个顶点在删去 c 后分属不同的分量。于是这两个顶点之间的每条路径都必须经过 c。反过来，若 u 和 v 满足上述条件，则在删去 c 后的图中，它们必分属不同的分量。因此，删去 c 后至少得到两个分量，故 c 是割点。

[原题](dm-10-4.md#b200)

<a id="b37"></a>

<strong>38.</strong> 先假设 e = {u, v} 是割边。每条包含 e 的回路中，除了边 e 本身外，还必须有一条从 u 到 v 的路径。由于从图中删去 e 后就不存在这样的路径，因此每条这样的路径都必须包含 e。这样，e 在回路中出现了两次，故这条回路不是简单回路。反过来，假设 e 不是割边，则在删去 e 后的图中，u 和 v 仍在同一个分量中。因此在删边后的图中存在一条从 u 到 v 的简单路径 P。沿 P 再经过 e 所得的回路就是一条包含 e 的简单回路。

[原题](dm-10-4.md#b202)

<a id="b38"></a>

<strong>40.</strong> 在[第 10.2 节](dm-10-2.md)[练习 7](dm-10-2.md#b180) 的有向图中，从 b 到其他三个顶点都各有一条路径，所以 {b} 是一个顶点基（而且是最小顶点基）。容易看出，{c} 和 {d} 也是顶点基，但 a 不属于任何顶点基。在练习 8 的有向图中，从 b 到 a 和 c 都有路径。另一方面，显然每个顶点基都必须包含 d。因此 {b, d} 是一个最小顶点基，{a, d} 和 {c, d} 也是。练习 9 的有向图的每个顶点基都必须包含顶点 e，因为没有边进入该顶点。另一方面，从其余任何一个顶点都能到达其余各点，所以 e 与另外四个顶点中的任意一个都能组成一个顶点基。

[原题](dm-10-4.md#b209)

<a id="b39"></a>

<strong>42.</strong> 根据图的定义，G<sub>1</sub> 和 G<sub>2</sub> 均非空。若二者没有公共顶点，则显然不可能有从 v<sub>1</sub> ∈ G<sub>1</sub> 到 v<sub>2</sub> ∈ G<sub>2</sub> 的路径。这样一来，G 就不连通，与假设矛盾。

[原题](dm-10-4.md#b211)

<a id="b40"></a>

<strong>44.</strong> 先推导提示中给出的不等式。我们断言，在约束条件 $\sum n_i=n$ 下，当某个 n<sub>i</sub> 尽可能大，即等于 n − k + 1，而其余的 n<sub>i</sub>（共 k − 1 个）都等于 1 时，$\sum n_i^2$ 取得最大值。为证明这一断言，反设有两个 n<sub>i</sub> 分别为 a 和 b，且 a ≥ b ≥ 2。若将 a 换成 a + 1，把 b 换成 b − 1，则约束条件仍然成立，而平方和的变化量为 (a + 1)<sup>2</sup> + (b−1)<sup>2</sup> −a<sup>2</sup> −b<sup>2</sup> = 2(a−b) + 2 ≥ 2。因此，只有各个 n<sub>i</sub> 的取值如断言所述时，才可能取得最大值。由于各个 n<sub>i</sub> 的取值组合只有有限多种，我们给出的安排必定能使平方和取得最大值。所以 $\sum n_i^2\le (n-k+1)^2+(k-1)\cdot 1^2=n^2-(k-1)(2n-k)$，得证。

[原题](dm-10-4.md#b214)

<a id="b41"></a>

现在由练习 43 可知，给定图的边数不超过 $\sum C(n_i,2)=\sum (n_i^2+n_i)/2=$ $\bigl((\sum n_i^2)+n\bigr)/2.$ 利用上面得到的不等式，可知这个量不超过 (n<sup>2</sup> − (k − 1)(2n − k) + n)/2，稍作代数运算便可看出它等于 (n − k)(n − k + 1)/2。总之，当一个分量尽可能大而其余分量都是孤立顶点时，图的边数最多。

> 校注　第 44 题中，C(nᵢ, 2) 应展开为 (nᵢ² − nᵢ)/2。随后求和及代入上界时，两处 +n 均应为 −n，才能得到末尾的 (n − k)(n − k + 1)/2。

<a id="b42"></a>

<strong>46.</strong> 在这些条件下，矩阵具有分块结构，所有的 1 都集中在沿主对角线排列的若干小方块内，各方块大小可以不同。这是因为不同分量之间没有边相连。其结构如图所示。只有这些小子矩阵内才会出现 1（当然，这些方块中的元素并不全是 1）。

[原题](dm-10-4.md#b218)

<a id="b43"></a>

$$
\begin{bmatrix}\vphantom{\Biggl[}\Bigl[\qquad\Bigr]&&&&&\\&[\,]&&&{\Huge 0}&\\&&\vphantom{\Biggl[}\Bigl[\qquad\Bigr]&&&\\&&&[\,]&&\\&{\Huge 0}&&&\ddots&\\&&&&&\vphantom{\Biggl[}\Bigl[\qquad\Bigr]\end{bmatrix}
$$

<a id="b44"></a>

<strong>48. a)</strong> 从 C<sub>n</sub> 中删去任一顶点，剩下的图都是连通图，即一条有 n − 1 个顶点的路径。

[原题](dm-10-4.md#b224)

<a id="b45"></a>

<strong>b)</strong> 如果删去中心顶点，所得的图是一个圈，因而是连通的。如果删去 W<sub>n</sub> 的圈上的一个顶点，所得的图也连通，因为圈上余下的每个顶点都与中心顶点相连。

<a id="b46"></a>

<strong>c)</strong> 删去某个顶点后，在一部分中取顶点 v，在另一部分中取顶点 w（由于 m 和 n 都大于 1，这样的顶点一定存在）。于是 v 与 w 之间有一条边，其他每个顶点都通过一条边与 v 或 w 相连，故所得的图连通。

<a id="b47"></a>

<strong>d)</strong> 可以根据 n 维立方体的递归定义（见[第 10.2 节](dm-10-2.md)[例 8](dm-10-2.md#b52)）使用数学归纳法。基础步骤考虑 Q<sub>2</sub>，它就是 C<sub>4</sub>，而我们已在 (a) 部分论证了它没有割点。假定归纳假设成立。设 G 是从 Q<sub>k+1</sub> 中删去一个顶点得到的图。于是 G 由以下几部分组成：一个 Q<sub>k</sub> 的副本，它显然连通；一个删去了一个顶点的 Q<sub>k</sub> 的副本，由归纳假设知它也连通；以及至少一条连接这两个子图的边。因此 G 连通。

<a id="b48"></a>

<strong>50. a)</strong> 删去顶点 b 后剩下两个分量，所以 κ(G) = 1。删去一条边不会使图不连通，但删去边 ab 和 eb 就会使图不连通，所以 λ(G) = 2。最小度显然为 2。因此，只有 κ(G) &lt; λ(G) 是严格不等式。

[原题](dm-10-4.md#b230)

<a id="b49"></a>

<strong>b)</strong> 删去顶点 c 后剩下两个分量，所以 κ(G) = 1。不难看出，删去两条边不会使图不连通，但删去三条边，例如与顶点 a 关联的三条边，就会使图不连通。因此 λ(G) = 3。由于最小度也为 3，只有 κ(G) &lt; λ(G) 是严格不等式。

<a id="b50"></a>

<strong>c)</strong> 容易看出，只删去一个顶点或一条边不会使这个图不连通，但删去顶点 a 和 k，或删去边 ab 和 kl，就会使图不连通。因此 κ(G) = λ(G) = 2。由于最小度为 3，只有不等式 λ(G) &lt; min<sub>v∈V</sub> deg(v) 是严格不等式。

<a id="b51"></a>

<strong>d)</strong> 稍加推敲就能看出，κ(G) = λ(G) = min<sub>v∈V</sub> deg(v) = 4，所以这些不等式都不是严格不等式。

<a id="b52"></a>

<strong>52. a)</strong> 参见前面的讨论，由例 7, κ(K<sub>n</sub>) = n − 1。反过来，若 G 是有 n 个顶点且不同于 K<sub>n</sub> 的图，设 u 和 v 是 G 的两个不相邻顶点。删去除 u 和 v 以外的 n − 2 个顶点就会使 G 不连通，所以 κ(G) &lt; n − 1。

[原题](dm-10-4.md#b233)

<a id="b53"></a>

<strong>b)</strong> 由于 $\kappa (K_n)\le \lambda (K_n)\le \min_{v\in K_n}$ deg(v)（见例 9 后面的讨论），且两端的量都等于 n − 1，故 λ(K<sub>n</sub>) = n − 1。反过来，如果 G 不是 K<sub>n</sub>，则其最小度小于 n − 1，所以其边连通度也小于 n − 1。

<a id="b54"></a>

<strong>54.</strong> 下面给出一个例子。

[原题](dm-10-4.md#b237)

<a id="b55"></a>

![Diagram · 10.4 Connectivity · p. 18](../../assets/dm-sup/14-018-002.svg)

<a id="b56"></a>

<strong>56.</strong> 最短路径的长度就是使得从 v 到 w 至少存在一条长度为 l 的路径的最小 l。因此，我们可以依次计算 <strong>A</strong><sup>1</sup>, <strong>A</strong><sup>2</sup>, <strong>A</strong><sup>3</sup>, . . .，直到找到第一个使 <strong>A</strong><sup>l</sup> 的第 (i, j) 个元素不为 0 的 l，从而求出最短路径的长度。这里 v 是第 i 个顶点，w 是第 j 个顶点。

[原题](dm-10-4.md#b239)

<a id="b57"></a>

<strong>58.</strong> 先写出这个图的邻接矩阵，即

[原题](dm-10-4.md#b241)

<a id="b58"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-018-003" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b59"></a>

然后计算 <strong>A</strong><sup>2</sup> 和 <strong>A</strong><sup>3</sup>，查看各自的第 (1, 3) 个元素，发现这两个元素分别为 0 和 1。根据练习 57 中的推理，可知最短路径的长度为 3。

<a id="b60"></a>

<strong>60.</strong> 假设 f 是图 G 到图 H 的一个同构。若 G 有一条长度为 k 的简单回路，例如 u<sub>1</sub>, u<sub>2</sub>, . . . , u<sub>k</sub>, u<sub>1</sub>，则我们断言 f(u<sub>1</sub>), f(u<sub>2</sub>), . . . , f(u<sub>k</sub>), f(u<sub>1</sub>) 是 H 中的一条简单回路。它当然是一条回路，因为 G 中的每条边 u<sub>i</sub>u<sub>i+1</sub>（以及 u<sub>k</sub>u<sub>1</sub>) 都对应于 H 中的一条边 f(u<sub>i</sub>)f(u<sub>i+1</sub>)（以及 f(u<sub>k</sub>)f(u<sub>1</sub>))。此外，由于 G 中这条回路上的边互不重复，利用 f 映射到 H 后也不会有重复的边。

[原题](dm-10-4.md#b243)

<a id="b61"></a>

<strong>62.</strong> G 的邻接矩阵如下：

[原题](dm-10-4.md#b245)

<a id="b62"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-019-001" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b63"></a>

计算 <strong>A</strong><sup>2</sup> 和 <strong>A</strong><sup>3</sup>，得到

<a id="b64"></a>

$$
\boldsymbol{A}^2=\begin{bmatrix}2&1&1&1&0&1&0\\1&2&1&1&0&1&0\\1&1&4&1&1&1&1\\1&1&1&3&0&1&1\\0&0&1&0&1&1&0\\1&1&1&1&1&3&0\\0&0&1&1&0&0&1\end{bmatrix}\quad \text{和}\quad \boldsymbol{A}^3=\begin{bmatrix}2&3&5&2&1&2&1\\3&2&5&2&1&2&1\\5&5&4&6&1&6&1\\2&2&6&2&3&5&1\\1&1&1&3&0&1&1\\2&2&6&5&1&2&3\\1&1&1&1&1&3&0\end{bmatrix}.
$$

<a id="b65"></a>

<strong>A</strong><sup>3</sup> 中所有非对角元素都已经不为零，因此这个图中任意两个不同顶点之间都有一条长度为 3 的路径。所以图 G 连通。

<a id="b66"></a>

另一方面，H 的邻接矩阵如下：

<a id="b67"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-019-003" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b68"></a>

从 <strong>A</strong><sup>2</sup> 一直算到 <strong>A</strong><sup>5</sup>，得到下列矩阵：

<a id="b69"></a>

$$
\begin{array}{l}\boldsymbol{A}^2=\begin{bmatrix}2&0&0&0&0&0\\0&1&1&0&0&0\\0&1&1&0&0&0\\0&0&0&2&1&1\\0&0&0&1&2&1\\0&0&0&1&1&2\end{bmatrix}\quad \quad \boldsymbol{A}^3=\begin{bmatrix}0&2&2&0&0&0\\2&0&0&0&0&0\\2&0&0&0&0&0\\0&0&0&2&3&3\\0&0&0&3&2&3\\0&0&0&3&3&2\end{bmatrix}\\[3.6em]\boldsymbol{A}^4=\begin{bmatrix}4&0&0&0&0&0\\0&2&2&0&0&0\\0&2&2&0&0&0\\0&0&0&6&5&5\\0&0&0&5&6&5\\0&0&0&5&5&6\end{bmatrix}\quad \quad \boldsymbol{A}^5=\begin{bmatrix}0&4&4&0&0&0\\4&0&0&0&0&0\\4&0&0&0&0&0\\0&0&0&10&11&11\\0&0&0&11&10&11\\0&0&0&11&11&10\end{bmatrix}\end{array}
$$

<a id="b70"></a>

计算和 <strong>A</strong> + <strong>A</strong><sup>2</sup> + <strong>A</strong><sup>3</sup> + <strong>A</strong><sup>4</sup> + <strong>A</strong><sup>5</sup>，得到

<a id="b71"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-019-005" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>6</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>7</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>7</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.342em 0.330em 0.747em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>7</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.342em 0.330em 0.747em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>7</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.342em 0.330em 0.747em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>20</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>21</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>21</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>21</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>20</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>21</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>21</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>21</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>20</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b72"></a>

位置 (1, 4) 上的元素为 0，说明从顶点 a 到顶点 d 没有长度不超过 5 的路径。由于这个图只有六个顶点，可知从 a 到 d 根本没有路径。因此，和矩阵中有一个非对角元素为 0，便说明这个图不连通。

<a id="b73"></a>

<strong>64. a)</strong> 为了有条理地列举各个状态，我们按左岸的人、动物和物品的总数从多到少排列。允许的状态为 (FWGC, ∅), (FWG, C), (FWC, G), (FGC, W), (FG, WC), (WC, FG) (C, FWG)、(G, FWC), (W, FGC) 和 (∅, FWGC)。注意，例如 (GC, FW) 和 (WGC, F) 都是规则所不允许的。

[原题](dm-10-4.md#b247)

<a id="b74"></a>

<strong>b)</strong> 所得的图如图所示。注意，船上除了农夫以外只能再装一样东西，所以状态之间的转移受到很大限制。

<a id="b75"></a>

![Diagram · 10.4 Connectivity · p. 20](../../assets/dm-sup/14-020-001.svg)

<a id="b76"></a>

<strong>c)</strong> 图中的路径对应于解法中的各步操作。

<a id="b77"></a>

<strong>d)</strong> 从图中很容易看出，有两条从 (FWGC, ∅) 到 (∅, FWGC) 的简单路径。一条是 (FWGC, ∅), (WC, FG), (FWC, G), (W, FGC), (FWG, C), (G, FWC), (FG, WC), (∅, FWGC)，另一条是 (FWGC, ∅), (WC, FG), (FWC, G), (C, FWG), (FGC, W), (G, FWC), (FG, WC), (∅, FWGC)。

<a id="b78"></a>

<strong>e)</strong> 两种解法的费用都是 4 美元。

<a id="b79"></a>

<strong>66.</strong> 用有序对 (a, b) 表示 3 加仑的壶里装有 a 加仑水、5 加仑的壶里装有 b 加仑水，则初始状态为 (0, 0)。我们可以进行下列操作：把空壶或未装满的壶装满（例如可以从 (0, 3) 转到 (3, 3))；把一个壶倒空；或者将一个壶里的水部分或全部倒入另一个壶，直到前一个壶倒空或后一个壶装满为止。沿下面这条有向路径就能简单地解开这道谜题：(0, 0) → (3, 0) → (0, 3) → (3, 3) → (1, 5)。

[原题](dm-10-4.md#b254)
