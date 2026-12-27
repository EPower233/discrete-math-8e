# 9.4 Closures of Relations

原版第 12–15 页 · [中文](../zh/dm-sup-9-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> When we add all the pairs (x, x) to the given relation we have all of <strong>Z</strong> × <strong>Z</strong>; in other words, we have the relation that always holds.

[原题](dm-9-4.md#b116)

<a id="b1"></a>

<strong>4.</strong> To form the reflexive closure, we simply need to add a loop at each vertex that does not already have one.

[原题](dm-9-4.md#b118)

<a id="b2"></a>

<strong>6.</strong> We form the reflexive closure by taking the given directed graph and appending loops at all vertices at which there are not already loops.

[原题](dm-9-4.md#b122)

<a id="b3"></a>

![Diagram · 9.4 Closures of Relations · p. 12](../../assets/dm-sup/13-012-001.svg)

<a id="b4"></a>

<strong>8.</strong> To form the digraph of the symmetric closure, we simply need to add an edge from x to y whenever this edge is not already in the directed graph but the edge from y to x is.

[原题](dm-9-4.md#b126)

<a id="b5"></a>

<strong>10.</strong> The symmetric closure was found in Example 2 to be the “is not equal to” relation. If we now make this relation reflexive as well, we will have the relation that always holds.

[原题](dm-9-4.md#b128)

<a id="b6"></a>

<strong>12.</strong> <strong>M</strong><sub>R</sub>∨<strong>I</strong><sub>n</sub> is by definition the same as <strong>M</strong><sub>R</sub> except that it has all 1’s on the main diagonal. This must represent the reflexive closure of R, since this closure is the same as R except for the addition of all the pairs (x, x) that were not already present.

[原题](dm-9-4.md#b130)

<a id="b7"></a>

<strong>14.</strong> Suppose that the closure C exists. We must show that C is the intersection I of all the relations S that have property <strong>P</strong> and contain R. Certainly I ⊆ C, since C is one of the sets in the intersection. Conversely, by definition of closure, C is a subset of every relation S that has property <strong>P</strong> and contains R; therefore C is contained in their intersection.

[原题](dm-9-4.md#b132)

<a id="b8"></a>

<strong>16.</strong> In each case, the sequence is a path if and only if there is an edge from each vertex in the sequence to the vertex following it.

[原题](dm-9-4.md#b134)

<a id="b9"></a>

<strong>a)</strong> This is a path. <strong>b)</strong> This is not a path (there is no edge from e to c). <strong>c)</strong> This is a path.

<a id="b10"></a>

<strong>d)</strong> This is not a path (there is no edge from d to a). <strong>e)</strong> This is a path.

<a id="b11"></a>

<strong>f)</strong> This is not a path (there is no loop at b).

<a id="b12"></a>

<strong>18.</strong> In the language of [Chapter 10](dm-10-intro.md), this digraph is strongly connected, so there will be a path from every vertex to every other vertex.

[原题](dm-9-4.md#b143)

<a id="b13"></a>

<strong>a)</strong> One path is a, b. <strong>b)</strong> One path is b, e, a. <strong>c)</strong> One path is b, c, b; a shorter one is just b.

<a id="b14"></a>

<strong>d)</strong> One path is a, b, e. <strong>e)</strong> One path is b, e, d. <strong>f)</strong> One path is c, e, d.

<a id="b15"></a>

<strong>g)</strong> One path is d, e, d. Another is the path of length 0 from d to itself.

<a id="b16"></a>

<strong>h)</strong> One path is e, a. Another is e, a, b, e, a, b, e, a, b, e, a. <strong>i)</strong> One path is e, a, b, c.

<a id="b17"></a>

<strong>20. a)</strong> The pair (a, b) is in R<sup>2</sup> precisely when there is a city c such that there is a direct flight from a to c and a direct flight from c to b—in other words, when it is possible to fly from a to b with a scheduled stop (and possibly a plane change) in some intermediate city.

[原题](dm-9-4.md#b160)

<a id="b18"></a>

<strong>b)</strong> The pair (a, b) is in R<sup>3</sup> precisely when there are cities c and d such that there is a direct flight from a to c, a direct flight from c to d, and a direct flight from d to b—in other words, when it is possible to fly from a to b with two scheduled stops (and possibly a plane change at one or both) in intermediate cities.

<a id="b19"></a>

<strong>c)</strong> The pair (a, b) is in R<sup>∗</sup> precisely when it is possible to fly from a to b.

<a id="b20"></a>

<strong>22.</strong> Since R ⊆ R<sup>∗</sup>, clearly if ∆ ⊆ R, then ∆ ⊆ R<sup>∗</sup>.

[原题](dm-9-4.md#b168)

<a id="b21"></a>

<strong>24.</strong> It is certainly possibly for R<sup>2</sup> to contain some pairs (a, a). For example, let R = {(1, 2), (2, 1)}.

[原题](dm-9-4.md#b170)

<a id="b22"></a>

<strong>26. a)</strong> We show the various matrices that are involved. First,

[原题](dm-9-4.md#b176)

<a id="b23"></a>

$$
\boldsymbol{A}=\begin{bmatrix}0&0&1&0&0\\0&0&0&1&0\\1&0&0&0&0\\0&1&0&0&0\\0&0&0&1&0\end{bmatrix},\quad \boldsymbol{A}^{[2]}\begin{bmatrix}1&0&0&0&0\\0&1&0&0&0\\0&0&1&0&0\\0&0&0&1&0\\0&1&0&0&0\end{bmatrix},\;\text{and}\quad \boldsymbol{A}^{[3]}=\begin{bmatrix}0&0&1&0&0\\0&0&0&1&0\\1&0&0&0&0\\0&1&0&0&0\\0&0&0&1&0\end{bmatrix}=\boldsymbol{A}.
$$

<a id="b24"></a>

It follows that <strong>A</strong><sup>\[4\]</sup> = <strong>A</strong><sup>\[2\]</sup> and <strong>A</strong><sup>\[5\]</sup> = <strong>A</strong><sup>\[3\]</sup>. Therefore the answer <strong>B</strong>, the meet of all the <strong>A</strong>’s, is <strong>A</strong> ∨ <strong>A</strong><sup>\[2\]</sup>, namely

> 校注　第 26 题 (a) 中，A 的二次布尔幂与第二个矩阵之间漏了等号。求传递闭包时须对各次布尔幂逐项取逻辑或，故本句的 meet（交）应为 join（并），与式中的 ∨ 一致。

<a id="b25"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="13-013-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b26"></a>

<strong>b)</strong> For this and the remaining parts we just exhibit the matrices that arise.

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

<strong>28.</strong> We compute the matrices <strong>W</strong><sub>i</sub> for i = 0, 1, 2, 3, 4, 5, and then <strong>W</strong><sub>5</sub> is the answer.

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

<strong>30.</strong> Let m be the length of the shortest path from a to b, and let a = x<sub>0</sub>, x<sub>1</sub>, . . . , x<sub>m−1</sub>, x<sub>m</sub> = b be such a path. If m &gt; n − 1, then m ≥ n, so m + 1 ≥ n + 1, which means that not all of the vertices x<sub>0</sub>, x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>m</sub> are distinct. Thus x<sub>i</sub> = x<sub>j</sub> for some i and j with 0 ≤ i &lt; j ≤ m (but not both i = 0 and j = m, since a ≠ b). We can then excise the circuit from x<sub>i</sub> to x<sub>j</sub>, leaving a shorter path from a to b, namely x<sub>0</sub>, . . . , x<sub>i</sub>, x<sub>j+1</sub>, . . . , x<sub>m</sub>. This contradicts the choice of m. Therefore m ≤ n − 1, as desired.

[原题](dm-9-4.md#b187)

<a id="b42"></a>

<strong>32.</strong> Warshall’s algorithm determines the existence of paths. If instead we keep track of the lengths of paths, then we can get the desired information. Thus we make the following changes in Algorithm 2. First, instead of initializing <strong>W</strong> to be <strong>M</strong><sub>R</sub>, we initialize it to be <strong>M</strong><sub>R</sub> with each 0 replaced by ∞. Second, the computational step becomes w<sub>ij</sub> := min(w<sub>ij</sub>, w<sub>ik</sub> + w<sub>kj</sub>).

[原题](dm-9-4.md#b189)

<a id="b43"></a>

<strong>34.</strong> All we need to do is make sure that all the pairs (x, x) are included. An easy way to accomplish this is to add them at the end, by setting <strong>W</strong> := <strong>W</strong> ∨ <strong>I</strong><sub>n</sub>.

[原题](dm-9-4.md#b191)

<a id="b44"></a>

<strong>36.</strong> Consider R = {(a, b), (c, b)}. The transitive closure of R is again R. The reflexive closure of the transitive closure is {(a, a), (a, b), (b, b), (c, b), (c, c)}. The symmetric closure of that is

[原题](dm-9-4.md#b195)

<a id="b45"></a>

{(a, a), (a, b), (b, a), (b, b), (b, c), (c, b), (c, c)} .

<a id="b46"></a>

This is not transitive because it contains both (a, b) and (b, c), but not (a, c).
