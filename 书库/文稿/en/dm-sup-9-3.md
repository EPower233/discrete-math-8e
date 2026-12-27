# 9.3 Representing Relations

原版第 9–11 页 · [中文](../zh/dm-sup-9-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> In each case we use a 4 × 4 matrix, putting a 1 in position (i, j) if the pair (i, j) is in the relation and a 0 in position (i, j) if the pair (i, j) is not in the relation.

[原题](dm-9-3.md#b80)

<a id="b1"></a>

<strong>a)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="13-009-701" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b2"></a>

<strong>b)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="13-009-702" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b3"></a>

<strong>c)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="13-009-703" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b4"></a>

<strong>d)</strong> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="13-009-704" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b5"></a>

<strong>4. a)</strong> Since the (1, 1)<sup>th</sup> entry is a 1, (1, 1) is in the relation. Since (1, 3)<sup>th</sup> entry is a 0, (1, 3) is not in the relation. Continuing in this manner, we see that the relation contains (1, 1), (1, 2), (1, 4), (2, 1), (2, 3), (3, 2), (3, 3), (3, 4), (4, 1), (4, 3), and (4, 4).

[原题](dm-9-3.md#b90)

<a id="b6"></a>

<strong>b)</strong> (1, 1), (1, 2), (1, 3), (2, 2), (3, 3), (3, 4), (4, 1), and (1, 4)

<a id="b7"></a>

<strong>c)</strong> (1, 2), (1, 4), (2, 1), (2, 3), (3, 2), (3, 4), (4, 1), and (4, 3)

<a id="b8"></a>

<strong>6.</strong> An asymmetric relation (see the preamble to [Exercise 18](dm-9-1.md#b167) in [Section 9.1](dm-9-1.md)) is one for which (a, b) ∈ R and (b, a) ∈ R can never hold simultaneously, even if a = b. In the matrix, this means that there are no 1’s on the main diagonal (position m<sub>ii</sub> for some i), and there is no pair of 1’s symmetrically placed around the main diagonal (i.e., we cannot have m<sub>ij</sub> = m<sub>ji</sub> = 1 for any values of i and j).

[原题](dm-9-3.md#b96)

<a id="b9"></a>

<strong>8.</strong> For reflexivity we want all 1’s on the main diagonal; for irreflexivity we want all 0’s on the main diagonal; for symmetry, we want the matrix to be symmetric about the main diagonal (equivalently, the matrix equals its transpose); for antisymmetry we want there never to be two 1’s symmetrically placed about the main diagonal (equivalently, the meet of the matrix and its transpose has no 1’s off the main diagonal); and for transitivity we want the Boolean square of the matrix (the Boolean product of the matrix and itself) to be “less than or equal to” the original matrix in the sense that there is a 1 in the original matrix at every location where there is a 1 in the Boolean square.

[原题](dm-9-3.md#b98)

<a id="b10"></a>

<strong>a)</strong> Since some 1’s and some 0’s on the main diagonal, this relation is neither reflexive nor irreflexive. Since the matrix is symmetric, the relation is symmetric. The relation is not antisymmetric—look at positions (1, 2) and (2, 1). Finally, the relation is not transitive; for example, the 1’s in positions (1, 2) and (2, 3) would require a 1 in position (1, 3) if the relation were to be transitive.

<a id="b11"></a>

<strong>b)</strong> Since there are all 1’s on the main diagonal, this relation is reflexive and not irreflexive. Since the matrix is not symmetric, the relation is not symmetric (look at positions (1, 2) and (2, 1), for example). The relation is antisymmetric since there are never two 1’s symmetrically placed with respect to the main diagonal. Finally, the Boolean square of this matrix is not itself (look at position (1, 4) in the square), so the relation is not transitive.

<a id="b12"></a>

<strong>c)</strong> Since there are all 0’s on the main diagonal, this relation is not reflexive but is irreflexive. Since the matrix is symmetric, the relation is symmetric. The relation is not antisymmetric—look at positions (1, 2) and (2, 1), for example. Finally, the Boolean square of this matrix has a 1 in position (1, 1), so the relation is not transitive.

<a id="b13"></a>

<strong>10.</strong> Note that the total number of entries in the matrix is 1000<sup>2</sup> = 1,000,000.

[原题](dm-9-3.md#b105)

<a id="b14"></a>

<strong>a)</strong> There is a 1 in the matrix for each pair of distinct positive integers not exceeding 1000, namely in position (a, b) where a ≤ b, as well as 1’s along the diagonal. Thus the answer is the number of subsets of size 2 from a set of 1000 elements, plus 1000, i.e., C(1000, 2) + 1000 = 499500 + 1000 = 500,500.

<a id="b15"></a>

<strong>b)</strong> There two 1’s in each row of the matrix except the first and last rows, in which there is one 1. Therefore the answer is 998 · 2 + 2 = 1998.

<a id="b16"></a>

<strong>c)</strong> There is a 1 in the matrix at each entry just above and to the left of the “anti-diagonal” (i.e., in positions (1, 999), (2, 998), . . . , (999, 1). Therefore the answer is 999.

<a id="b17"></a>

<strong>d)</strong> There is a 1 in the matrix at each entry on or above (to the left of) the “anti-diagonal.” This is the same number of 1’s as in part (a), so the answer is again 500,500.

<a id="b18"></a>

<strong>e)</strong> The condition is trivially true (since 1 ≤ a ≤ 1000), so all 1,000,000 entries are 1.

<a id="b19"></a>

<strong>12.</strong> We take the transpose of the matrix, since we want the (i, j)<sup>th</sup> entry of the matrix for R<sup>−1</sup> to be 1 if and only if the (j, i)<sup>th</sup> entry of R is 1.

[原题](dm-9-3.md#b112)

<a id="b20"></a>

<strong>14. a)</strong> The matrix for the union is formed by taking the join: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="13-010-001" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>.

[原题](dm-9-3.md#b119)

<a id="b21"></a>

<strong>b)</strong> The matrix for the intersection is formed by taking the meet: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="13-010-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>.

<a id="b22"></a>

<strong>c)</strong> The matrix is the Boolean product $\boldsymbol M_{R_1}\odot \boldsymbol M_{R_2}=\begin{bmatrix}0&1&1\\1&1&1\\0&1&0\end{bmatrix}$.

<a id="b23"></a>

<strong>d)</strong> The matrix is the Boolean product $\boldsymbol M_{R_1}\odot \boldsymbol M_{R_1}=\begin{bmatrix}1&1&1\\1&1&1\\0&1&0\end{bmatrix}$.

<a id="b24"></a>

<strong>e)</strong> The matrix is the entrywise <em>XOR</em>: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="13-010-005" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>.

<a id="b25"></a>

<strong>16.</strong> Since the matrix for R<sup>−1</sup> is just the transpose of the matrix for R (see Exercise 12), the entries are the same collection of 0’s and 1’s, so there are k nonzero entries in $\mathbf M_{R^{-1}}$ as well.

[原题](dm-9-3.md#b133)

<a id="b26"></a>

<strong>18.</strong> We draw the directed graphs, in each case with the vertex set being {1, 2, 3} and an edge from i to j whenever (i, j) is in the relation.

[原题](dm-9-3.md#b135)

<a id="b27"></a>

![Diagram · 9.3 Representing Relations · p. 10](../../assets/dm-sup/13-010-007.svg)

<a id="b28"></a>

<strong>20.</strong> In each case we draw a directed graph on three vertices with an edge from a to b for each pair (a, b) in the relation, i.e., whenever there is a 1 in position (a, b) in the matrix. In part (a), for instance, we need an edge from 1 to itself since there is a 1 in position (1, 1) in the matrix, and an edge from 1 to 3, but no edge from 1 to 2.

[原题](dm-9-3.md#b137)

<a id="b29"></a>

![Diagram · 9.3 Representing Relations · p. 10](../../assets/dm-sup/13-010-008.svg)

<a id="b30"></a>

<strong>22.</strong> We draw the directed graph with the vertex set being {a, b, c, d} and an edge from i to j whenever (i, j) is in the relation.

[原题](dm-9-3.md#b139)

<a id="b31"></a>

![Diagram · 9.3 Representing Relations · p. 10](../../assets/dm-sup/13-010-009.svg)

<a id="b32"></a>

<strong>24.</strong> We list all the pairs (x, y) for which there is an edge from x to y in the directed graph:

[原题](dm-9-3.md#b143)

<a id="b33"></a>

$$
\bigl\{(a,a),(a,c),(b,a),(b,b),(b,c),(c,c)\bigr\}.
$$

<a id="b34"></a>

<strong>26.</strong> We list all the pairs (x, y) for which there is an edge from x to y in the directed graph:

[原题](dm-9-3.md#b147)

<a id="b35"></a>

$$
\bigl\{(a,a),(a,b),(b,a),(b,b),(c,a),(c,c),(c,d),(d,d)\bigr\}.
$$

<a id="b36"></a>

<strong>28.</strong> We list all the pairs (x, y) for which there is an edge from x to y in the directed graph:

[原题](dm-9-3.md#b151)

<a id="b37"></a>

$$
\bigl\{(a,a),(a,b),(b,a),(b,b),(c,c),(c,d),(d,c),(d,d)\bigr\}.
$$

<a id="b38"></a>

<strong>30.</strong> Clearly R is irreflexive if and only if there are no loops in the directed graph for R.

[原题](dm-9-3.md#b154)

<a id="b39"></a>

<strong>32.</strong> Recall that the relation is reflexive if there is a loop at each vertex; irreflexive if there are no loops at all; symmetric if edges appear only in <strong>antiparallel</strong> pairs (edges from one vertex to a second vertex and from the second back to the first); antisymmetric if there is no pair of antiparallel edges; asymmetric if is both antisymmetric and irreflexive; and transitive if all paths of length 2 (a pair of edges (x, y) and (y, z)) are accompanied by the corresponding path of length 1 (the edge (x, z)). The relation drawn in Exercise 26 is reflexive but not irreflexive since there are loops at each vertex. It is not symmetric, since, for instance, the edge (c, a) is present but not the edge (a, c). It is not antisymmetric, since both edges (a, b) and (b, a) are present. So it is not asymmetric either. It is not transitive, since the path (c, a), (a, b) from c to b is not accompanied by the edge (c, b). The relation drawn in Exercise 27 is neither reflexive nor irreflexive since there are some loops but not a loop at each vertex. It is symmetric, since the edges appear in antiparallel pairs. It is not antisymmetric, since, for instance, both edges (a, b) and (b, a) are present. So it is not asymmetric either. It is not transitive, since edges (c, a) and (a, c) are present, but not (c, c). The relation drawn in Exercise 28 is reflexive and not irreflexive since there are loops at all vertices. It is symmetric but not antisymmetric or asymmetric. It is transitive; the only nontrivial paths of length 2 have the necessary loop shortcuts.

[原题](dm-9-3.md#b156)

<a id="b40"></a>

<strong>34.</strong> For each pair (a, b) of vertices (including the pairs (a, a) in which the two vertices are the same), if there is an edge from a to b, then erase it, and if there is no edge from a to b, put add it in.

[原题](dm-9-3.md#b158)

<a id="b41"></a>

<strong>36.</strong> We assume that the two relations are on the same set. For the union, we simply take the union of the directed graphs, i.e., take the directed graph on the same vertices and put in an edge from i to j whenever there is an edge from i to j in either of them. For intersection, we simply take the intersection of the directed graphs, i.e., take the directed graph on the same vertices and put in an edge from i to j whenever there are edges from i to j in both of them. For symmetric difference, we simply take the symmetric difference of the directed graphs, i.e., take the directed graph on the same vertices and put in an edge from i to j whenever there is an edge from i to j in one, but not both, of them. Similarly, to form the difference, we take the difference of the directed graphs, i.e., take the directed graph on the same vertices and put in an edge from i to j whenever there is an edge from i to j in the first but not the second. To form the directed graph for the composition S ◦ R of relations R and S, we draw a directed graph on the same set of vertices and put in an edge from i to j whenever there is a vertex k such that there is an edge from i to k in R, and an edge from k to j in S.

[原题](dm-9-3.md#b160)
