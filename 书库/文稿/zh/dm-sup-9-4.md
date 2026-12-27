# 9.4 关系的闭包

原版第 12–15 页 · [English](../en/dm-sup-9-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 将所有有序对 (x, x) 加入给定关系后，就得到整个 <strong>Z</strong> × <strong>Z</strong>，换言之，得到了恒成立的关系。

[原题](dm-9-4.md#b116)

<a id="b1"></a>

<strong>4.</strong> 要构成自反闭包，只需在每个尚无自环的顶点上加一个自环。

[原题](dm-9-4.md#b118)

<a id="b2"></a>

<strong>6.</strong> 在给定的有向图中，给所有尚无自环的顶点添上自环，就得到自反闭包。

[原题](dm-9-4.md#b122)

<a id="b3"></a>

![Diagram · 9.4 Closures of Relations · p. 12](../../assets/dm-sup/13-012-001.svg)

<a id="b4"></a>

<strong>8.</strong> 要画出对称闭包的有向图，只需在给定有向图中每当缺少从 x 到 y 的边却已有从 y 到 x 的边时，补上所缺的边。

[原题](dm-9-4.md#b126)

<a id="b5"></a>

<strong>10.</strong> 例 2 中求得对称闭包为“不等于”关系。现在如果再使这个关系具有自反性，就会得到恒成立的关系。

[原题](dm-9-4.md#b128)

<a id="b6"></a>

<strong>12.</strong> 根据定义，<strong>M</strong><sub>R</sub>∨<strong>I</strong><sub>n</sub> 除了主对角线上全是 1 外，与 <strong>M</strong><sub>R</sub> 完全相同。这一定表示 R 的自反闭包，因为该闭包只是在 R 的基础上补入了所有原先不存在的有序对 (x, x)。

[原题](dm-9-4.md#b130)

<a id="b7"></a>

<strong>14.</strong> 假设闭包 C 存在。必须证明，C 是所有具有性质 <strong>P</strong> 且包含 R 的关系 S 的交集 I。显然 I ⊆ C，因为 C 是参与求交的集合之一。反过来，根据闭包的定义，C 是每个具有性质 <strong>P</strong> 且包含 R 的关系 S 的子集，因此 C 包含在它们的交集中。

[原题](dm-9-4.md#b132)

<a id="b8"></a>

<strong>16.</strong> 各小题中，序列是一条路径当且仅当从序列中每个有后继的顶点到其后继顶点都有一条边。

[原题](dm-9-4.md#b134)

<a id="b9"></a>

<strong>a)</strong> 这是一条路径。b) 这不是路径（没有边从 e 到 c)。c) 这是一条路径。

<a id="b10"></a>

<strong>d)</strong> 这不是路径（没有边从 d 到 a)。e) 这是一条路径。

<a id="b11"></a>

<strong>f)</strong> 这不是路径（缺少自环的顶点是 b)。

<a id="b12"></a>

<strong>18.</strong> 用[第 10 章](dm-10-intro.md)的术语来说，这个有向图是强连通的，所以从任何一个顶点到其他每个顶点都有路径。

[原题](dm-9-4.md#b143)

<a id="b13"></a>

<strong>a)</strong> 一条路径为 a, b。b) 一条路径为 b, e, a。c) 一条路径为 b, c, b，还有一条更短的路径，就是 b。

<a id="b14"></a>

<strong>d)</strong> 一条路径为 a, b, e。e) 一条路径为 b, e, d。f) 一条路径为 c, e, d。

<a id="b15"></a>

<strong>g)</strong> 一条路径为 d, e, d。另一条是从 d 到它自身的长度为 0 的路径。

<a id="b16"></a>

<strong>h)</strong> 一条路径为 e, a。另一条为 e, a, b, e, a, b, e, a, b, e, a。i) 一条路径为 e, a, b, c。

<a id="b17"></a>

<strong>20. a)</strong> 有序对 (a, b) 属于 R<sup>2</sup> 当且仅当存在一座城市 c，使得既有从 a 到 c 的直达航班，又有从 c 到 b 的直达航班。换句话说，可以从 a 飞往 b，途中按计划在某座中间城市停留一次（可能需要换乘飞机）。

[原题](dm-9-4.md#b160)

<a id="b18"></a>

<strong>b)</strong> 有序对 (a, b) 属于 R<sup>3</sup> 当且仅当存在城市 c 和 d，使得从 a 到 c、从 c 到 d、从 d 到 b 都有直达航班。换言之，就是说可以乘飞机从 a 到 b，途中按计划在中间城市停靠两次（并且可能在其中一处或两处换乘飞机）。

<a id="b19"></a>

<strong>c)</strong> 有序对 (a, b) 属于 R<sup>∗</sup> 当且仅当可以乘飞机从 a 到 b。

<a id="b20"></a>

<strong>22.</strong> 由于 R ⊆ R<sup>∗</sup>，显然若 ∆ ⊆ R，则 ∆ ⊆ R<sup>∗</sup>。

[原题](dm-9-4.md#b168)

<a id="b21"></a>

<strong>24.</strong> R<sup>2</sup> 当然可能包含某些形如 (a, a) 的有序对。例如，令 R = {(1, 2), (2, 1)}。

[原题](dm-9-4.md#b170)

<a id="b22"></a>

<strong>26. a)</strong> 下面列出所涉及的各个矩阵。首先，

[原题](dm-9-4.md#b176)

<a id="b23"></a>

$$
\boldsymbol{A}=\begin{bmatrix}0&0&1&0&0\\0&0&0&1&0\\1&0&0&0&0\\0&1&0&0&0\\0&0&0&1&0\end{bmatrix},\quad \boldsymbol{A}^{[2]}\begin{bmatrix}1&0&0&0&0\\0&1&0&0&0\\0&0&1&0&0\\0&0&0&1&0\\0&1&0&0&0\end{bmatrix},\;\text{和}\quad \boldsymbol{A}^{[3]}=\begin{bmatrix}0&0&1&0&0\\0&0&0&1&0\\1&0&0&0&0\\0&1&0&0&0\\0&0&0&1&0\end{bmatrix}=\boldsymbol{A}.
$$

<a id="b24"></a>

可得 <strong>A</strong><sup>\[4\]</sup> = <strong>A</strong><sup>\[2\]</sup> 和 <strong>A</strong><sup>\[5\]</sup> = <strong>A</strong><sup>\[3\]</sup>。因此答案 <strong>B</strong>，即所有 <strong>A</strong> 矩阵的交，为 <strong>A</strong> ∨ <strong>A</strong><sup>\[2\]</sup>，也就是

> 校注　第 26 题 (a) 中，A 的二次布尔幂与第二个矩阵之间漏了等号。求传递闭包时须对各次布尔幂逐项取逻辑或，故本句的 meet（交）应为 join（并），与式中的 ∨ 一致。

<a id="b25"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="13-013-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b26"></a>

<strong>b)</strong> 对于本小题和其余各小题，只列出计算过程中出现的矩阵。

<a id="b27"></a>

$$
\begin{array}{l}\boldsymbol{A}=\begin{bmatrix}0&0&0&0&0\\0&0&1&0&1\\0&0&0&0&1\\1&0&0&0&0\\0&1&1&0&0\end{bmatrix}\quad \boldsymbol{A}^{[2]}=\begin{bmatrix}0&0&0&0&0\\0&1&1&0&1\\0&1&1&0&0\\0&0&0&0&0\\0&0&1&0&1\end{bmatrix}\quad \boldsymbol{A}^{[3]}=\begin{bmatrix}0&0&0&0&0\\0&1&1&0&1\\0&0&1&0&1\\0&0&0&0&0\\0&1&1&0&1\end{bmatrix}\\[2.95em]\boldsymbol{A}^{[4]}=\begin{bmatrix}0&0&0&0&0\\0&1&1&0&1\\0&1&1&0&1\\0&0&0&0&0\\0&1&1&0&1\end{bmatrix}=\boldsymbol{A}^{[5]}\quad \quad \boldsymbol{B}=\begin{bmatrix}0&0&0&0&0\\0&1&1&0&1\\0&1&1&0&1\\1&0&0&0&0\\0&1&1&0&1\end{bmatrix}\end{array}
$$

<a id="b28"></a>

<strong>c)</strong>

<a id="b29"></a>

$$
\begin{array}{l}\boldsymbol{A}=\begin{bmatrix}0&1&1&0&1\\1&0&1&0&0\\1&1&0&0&0\\1&0&0&0&0\\0&0&0&1&0\end{bmatrix}\quad \boldsymbol{A}^{[2]}=\begin{bmatrix}1&1&1&1&0\\1&1&1&0&1\\1&1&1&0&1\\0&1&1&0&1\\1&0&0&0&0\end{bmatrix}\quad \boldsymbol{A}^{[3]}=\begin{bmatrix}1&1&1&0&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&0\\0&1&1&0&1\end{bmatrix}\\[2.95em]\boldsymbol{A}^{[4]}=\begin{bmatrix}1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&0&1\\1&1&1&1&0\end{bmatrix}\quad \boldsymbol{A}^{[5]}=\begin{bmatrix}1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&0&1\end{bmatrix}\quad \boldsymbol{B}=\begin{bmatrix}1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\end{bmatrix}\end{array}
$$

<a id="b30"></a>

<strong>d)</strong>

<a id="b31"></a>

$$
\begin{array}{l}\boldsymbol{A}=\begin{bmatrix}0&0&0&0&1\\1&0&0&1&0\\0&0&0&1&0\\1&0&1&0&0\\1&1&1&0&1\end{bmatrix}\quad \boldsymbol{A}^{[2]}=\begin{bmatrix}1&1&1&0&1\\1&0&1&0&1\\1&0&1&0&0\\0&0&0&1&1\\1&1&1&1&1\end{bmatrix}\quad \boldsymbol{A}^{[3]}=\begin{bmatrix}1&1&1&1&1\\1&1&1&1&1\\0&0&0&1&1\\1&1&1&0&1\\1&1&1&1&1\end{bmatrix}\\[2.95em]\boldsymbol{A}^{[4]}=\begin{bmatrix}1&1&1&1&1\\1&1&1&1&1\\1&1&1&0&1\\1&1&1&1&1\\1&1&1&1&1\end{bmatrix}\quad \boldsymbol{A}^{[5]}=\begin{bmatrix}1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\end{bmatrix}=\boldsymbol{B}\end{array}
$$

<a id="b32"></a>

<strong>28.</strong> 对 i = 0, 1, 2, 3, 4, 5 计算矩阵 <strong>W</strong><sub>i</sub>，最后得到的 <strong>W</strong><sub>5</sub> 就是答案。

[原题](dm-9-4.md#b182)

<a id="b33"></a>

<strong>a)</strong>

<a id="b34"></a>

$$
\begin{array}{l}\boldsymbol{W}_0=\begin{bmatrix}0&0&1&0&0\\0&0&0&1&0\\1&0&0&0&0\\0&1&0&0&0\\0&0&0&1&0\end{bmatrix}\quad \boldsymbol{W}_1=\begin{bmatrix}0&0&1&0&0\\0&0&0&1&0\\1&0&1&0&0\\0&1&0&0&0\\0&0&0&1&0\end{bmatrix}\quad \boldsymbol{W}_2=\begin{bmatrix}0&0&1&0&0\\0&0&0&1&0\\1&0&1&0&0\\0&1&0&1&0\\0&0&0&1&0\end{bmatrix}\\[2.95em]\boldsymbol{W}_3=\begin{bmatrix}1&0&1&0&0\\0&0&0&1&0\\1&0&1&0&0\\0&1&0&1&0\\0&0&0&1&0\end{bmatrix}\quad \boldsymbol{W}_4=\begin{bmatrix}1&0&1&0&0\\0&1&0&1&0\\1&0&1&0&0\\0&1&0&1&0\\0&1&0&1&0\end{bmatrix}=\boldsymbol{W}_5\end{array}
$$

<a id="b35"></a>

<strong>b)</strong>

<a id="b36"></a>

$$
\begin{array}{l}\boldsymbol{W}_0=\begin{bmatrix}0&0&0&0&0\\0&0&1&0&1\\0&0&0&0&1\\1&0&0&0&0\\0&1&1&0&0\end{bmatrix}=\boldsymbol{W}_1\quad \boldsymbol{W}_2=\begin{bmatrix}0&0&0&0&0\\0&0&1&0&1\\0&0&0&0&1\\1&0&0&0&0\\0&1&1&0&1\end{bmatrix}=\boldsymbol{W}_3=\boldsymbol{W}_4\\[2.95em]\boldsymbol{W}_5=\begin{bmatrix}0&0&0&0&0\\0&1&1&0&1\\0&1&1&0&1\\1&0&0&0&0\\0&1&1&0&1\end{bmatrix}\end{array}
$$

<a id="b37"></a>

<strong>c)</strong>

<a id="b38"></a>

$$
\begin{array}{l}\boldsymbol{W}_0=\begin{bmatrix}0&1&1&0&1\\1&0&1&0&0\\1&1&0&0&0\\1&0&0&0&0\\0&0&0&1&0\end{bmatrix}\quad \boldsymbol{W}_1=\begin{bmatrix}0&1&1&0&1\\1&1&1&0&1\\1&1&1&0&1\\1&1&1&0&1\\0&0&0&1&0\end{bmatrix}\quad \boldsymbol{W}_2=\begin{bmatrix}1&1&1&0&1\\1&1&1&0&1\\1&1&1&0&1\\1&1&1&0&1\\0&0&0&1&0\end{bmatrix}=\boldsymbol{W}_3\\[2.95em]\boldsymbol{W}_4=\begin{bmatrix}1&1&1&0&1\\1&1&1&0&1\\1&1&1&0&1\\1&1&1&0&1\\1&1&1&1&1\end{bmatrix}\quad \boldsymbol{W}_5=\begin{bmatrix}1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\end{bmatrix}\end{array}
$$

<a id="b39"></a>

<strong>d)</strong>

<a id="b40"></a>

$$
\begin{array}{l}\boldsymbol{W}_0=\begin{bmatrix}0&0&0&0&1\\1&0&0&1&0\\0&0&0&1&0\\1&0&1&0&0\\1&1&1&0&1\end{bmatrix}\quad \boldsymbol{W}_1=\begin{bmatrix}0&0&0&0&1\\1&0&0&1&1\\0&0&0&1&0\\1&0&1&0&1\\1&1&1&0&1\end{bmatrix}\quad \boldsymbol{W}_2=\begin{bmatrix}0&0&0&0&1\\1&0&0&1&1\\0&0&0&1&0\\1&0&1&0&1\\1&1&1&1&1\end{bmatrix}\\[2.95em]\boldsymbol{W}_3=\begin{bmatrix}0&0&0&0&1\\1&0&0&1&1\\0&0&0&1&0\\1&0&1&1&1\\1&1&1&1&1\end{bmatrix}\quad \boldsymbol{W}_4=\begin{bmatrix}0&0&0&0&1\\1&0&1&1&1\\1&0&1&1&1\\1&0&1&1&1\\1&1&1&1&1\end{bmatrix}\quad \boldsymbol{W}_5=\begin{bmatrix}1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\end{bmatrix}\end{array}
$$

<a id="b41"></a>

<strong>30.</strong> 设 m 是从 a 到 b 的最短路径的长度，设 a = x<sub>0</sub>, x<sub>1</sub>, . . . , x<sub>m−1</sub>, x<sub>m</sub> = b 是这样一条路径。若 m &gt; n − 1，则 m ≥ n，所以 m + 1 ≥ n + 1。这意味着顶点 x<sub>0</sub>, x<sub>1</sub>, x<sub>2</sub>，. . . , x<sub>m</sub> 并非两两不同。因此存在满足 0 ≤ i &lt; j ≤ m 的某些 i 和 j，使得 x<sub>i</sub> = x<sub>j</sub>（但不能同时有 i = 0 和 j = m，因为 a ≠ b)。于是可以删去从 x<sub>i</sub> 到 x<sub>j</sub> 的回路，剩下的就是一条从 a 到 b 的更短路径，即 x<sub>0</sub>, . . . , x<sub>i</sub>, x<sub>j+1</sub>, . . . , x<sub>m</sub>。这与 m 的选取矛盾。因此 m ≤ n − 1，符合要求。

[原题](dm-9-4.md#b187)

<a id="b42"></a>

<strong>32.</strong> Warshall 算法判断路径是否存在。若改为记录路径的长度，就能得到所需信息。因此对算法 2 作如下改动。第一，初始化 <strong>W</strong> 时，不直接取 <strong>M</strong><sub>R</sub>，而取将 <strong>M</strong><sub>R</sub> 中每个 0 都替换为 ∞ 后得到的矩阵。第二，将计算步骤改为 w<sub>ij</sub> := min(w<sub>ij</sub>, w<sub>ik</sub> + w<sub>kj</sub>)。

[原题](dm-9-4.md#b189)

<a id="b43"></a>

<strong>34.</strong> 只需确保所有形如 (x, x) 的有序对都包含在内。一个简便办法是在最后令 <strong>W</strong> := <strong>W</strong> ∨ <strong>I</strong><sub>n</sub>，把它们添加进去。

[原题](dm-9-4.md#b191)

<a id="b44"></a>

<strong>36.</strong> 考虑 R = {(a, b), (c, b)}。R 的传递闭包仍是 R。该传递闭包的自反闭包为 {(a, a), (a, b), (b, b), (c, b), (c, c)}。再取其对称闭包，得到

[原题](dm-9-4.md#b195)

<a id="b45"></a>

{(a, a), (a, b), (b, a), (b, b), (b, c), (c, b), (c, c)} .

<a id="b46"></a>

这个关系不是传递的，因为它既包含 (a, b) 又包含 (b, c)，却不包含 (a, c)。
