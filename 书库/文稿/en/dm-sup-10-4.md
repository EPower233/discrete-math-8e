# 10.4 Connectivity

原版第 14–20 页 · [中文](../zh/dm-sup-10-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> This is a path of length 4, but it is not a circuit, since it ends at a vertex other than the one at which it began. It is simple, since no edges are repeated.

[原题](dm-10-4.md#b123)

<a id="b1"></a>

<strong>b)</strong> This is a path of length 4, which is a circuit. It is not simple, since it uses an edge more than once.

<a id="b2"></a>

<strong>c)</strong> This is not a path, since there is no edge from d to b.

<a id="b3"></a>

<strong>d)</strong> This is not a path, since there is no edge from b to d.

<a id="b4"></a>

<strong>4.</strong> This graph is connected—it is easy to see that there is a path from every vertex to every other vertex.

[原题](dm-10-4.md#b132)

<a id="b5"></a>

<strong>6.</strong> The graph in Exercise 3 has three components: the piece that looks like a ∧, the piece that looks like a ∨, and the isolated vertex. The graph in Exercise 4 is connected, with just one component. The graph in Exercise 5 has two components, each a triangle.

[原题](dm-10-4.md#b136)

<a id="b6"></a>

<strong>8.</strong> A connected component of a collaboration graph represent a maximal set of people with the property that for any two of them, we can find a string of joint works that takes us from one to the other. The word “maximal” here implies that nobody else can be added to this set of people without destroying this property.

[原题](dm-10-4.md#b138)

<a id="b7"></a>

<strong>10.</strong> An actor is in the same connected component as Kevin Bacon if there is a path from that person to Bacon. This means that the actor was in a movie with someone who was in a movie with someone who... who was in a movie with Kevin Bacon. This includes Kevin Bacon, all actors who appeared in a movie with Kevin Bacon, all actors who appeared in movies with those people, and so on.

[原题](dm-10-4.md#b140)

<a id="b8"></a>

<strong>12. a)</strong> Notice that there is no path from f to a, so the graph is not strongly connected. However, the underlying undirected graph is clearly connected, so this graph is weakly connected.

[原题](dm-10-4.md#b143)

<a id="b9"></a>

<strong>b)</strong> Notice that the sequence a, b, c, d, e, f, a provides a path from every vertex to every other vertex, so this graph is strongly connected.

<a id="b10"></a>

<strong>c)</strong> The underlying undirected graph is clearly not connected (one component consists of the triangle), so this graph is neither strongly nor weakly connected.

<a id="b11"></a>

<strong>14. a)</strong> The cycle baeb guarantees that these three vertices are in one strongly connected component. Since there is no path from c to any other vertex, and there is no path from any other vertex to d, these two vertices are in strong components by themselves. Therefore the strongly connected components are {a, b, e}, {c}, and {d}.

[原题](dm-10-4.md#b151)

<a id="b12"></a>

<strong>b)</strong> The cycle cdec guarantees that these three vertices are in one strongly connected component. The vertices a, b, and f are in strong components by themselves, since there are no paths both to and from each of these to every other vertex. Therefore the strongly connected components are {a}, {b} {c, d, e}, and {f}.

<a id="b13"></a>

<strong>c)</strong> The cycle $abcdfghia$ guarantees that these eight vertices are in one strongly connected component. Since there is no path from e to any other vertex, this vertex is in a strong component by itself. Therefore the strongly connected components are {a, b, c, d, f, g, h, i} and {e}.

<a id="b14"></a>

<strong>16.</strong> The given conditions imply that there is a path from u to v, a path from v to u, a path from v to w, and a path from w to v. Concatenating the first and third of these paths gives a path from u to w, and concatenating the fourth and second of these paths gives a path from w to u. Therefore u and w are mutually reachable.

[原题](dm-10-4.md#b156)

<a id="b15"></a>

<strong>18.</strong> Let a, b, c, . . . , z be the directed path. Since z and a are in the same strongly connected component, there is a directed path from z to a. This path appended to the given path gives us a circuit. We can reach any vertex on the original path from any other vertex on that path by going around this circuit.

[原题](dm-10-4.md#b158)

<a id="b16"></a>

<strong>20.</strong> The graph G has a simple closed path containing exactly the vertices of degree 3, namely u<sub>1</sub>u<sub>2</sub>u<sub>6</sub>u<sub>5</sub>u<sub>1</sub>. The graph H has no simple closed path containing exactly the vertices of degree 3. Therefore the two graphs are not isomorphic.

[原题](dm-10-4.md#b164)

<a id="b17"></a>

<strong>22.</strong> We notice that there are two vertices in each graph that are not in cycles of size 4. So let us try to construct an isomorphism that matches them, say u<sub>1</sub> ↔ v<sub>2</sub> and u<sub>8</sub> ↔ v<sub>6</sub>. Now u<sub>1</sub> is adjacent to u<sub>2</sub> and u<sub>3</sub>, and v<sub>2</sub> is adjacent to v<sub>1</sub> and v<sub>3</sub>, so we try u<sub>2</sub> ↔ v<sub>1</sub> and u<sub>3</sub> ↔ v<sub>3</sub>. Then since u<sub>4</sub> is the other vertex adjacent to u<sub>3</sub> and v<sub>4</sub> is the other vertex adjacent to v<sub>3</sub> (and we already matched u<sub>3</sub> and v<sub>3</sub>), we must have u<sub>4</sub> ↔ v<sub>4</sub>. Proceeding along similar lines, we then complete the bijection with u<sub>5</sub> ↔ v<sub>8</sub>, u<sub>6</sub> ↔ v<sub>7</sub>, and u<sub>7</sub> ↔ v<sub>5</sub>. Having thus been led to the only possible isomorphism, we check that the 12 edges of G exactly correspond to the 12 edges of H, and we have proved that the two graphs are isomorphic.

[原题](dm-10-4.md#b168)

<a id="b18"></a>

<strong>24. a)</strong> Adjacent vertices are in different parts, so every path between them must have odd length. Therefore there are no paths of length 2.

[原题](dm-10-4.md#b172)

<a id="b19"></a>

<strong>b)</strong> A path of length 3 is specified by choosing a vertex in one part for the second vertex in the path and a vertex in the other part for the third vertex in the path (the first and fourth vertices are the given adjacent vertices). Therefore there are 3 · 3 = 9 paths.

<a id="b20"></a>

<strong>c)</strong> As in part (a), the answer is 0.

<a id="b21"></a>

<strong>d)</strong> This is similar to part (b); therefore the answer is 3<sup>4</sup> = 81.

<a id="b22"></a>

<strong>26.</strong> Probably the best way to do this is to write down the adjacency matrix for this graph and then compute its powers. The matrix is

[原题](dm-10-4.md#b174)

<a id="b23"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-016-001" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b24"></a>

<strong>a)</strong> To find the number of paths of length 2, we need to look at <strong>A</strong><sup>2</sup>, which is

<a id="b25"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-016-002" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>4</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>4</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>2</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>3</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b26"></a>

Since the (3, 4)<sup>th</sup> entry is 0, so there are no paths of length 2.

<a id="b27"></a>

<strong>b)</strong> The (3, 4)<sup>th</sup> entry of <strong>A</strong><sup>3</sup> turns out to be 8, so there are 8 paths of length 3.

<a id="b28"></a>

<strong>c)</strong> The (3, 4)<sup>th</sup> entry of <strong>A</strong><sup>4</sup> turns out to be 10, so there are 10 paths of length 4.

<a id="b29"></a>

<strong>d)</strong> The (3, 4)<sup>th</sup> entry of <strong>A</strong><sup>5</sup> turns out to be 73, so there are 73 paths of length 5.

<a id="b30"></a>

<strong>e)</strong> The (3, 4)<sup>th</sup> entry of <strong>A</strong><sup>6</sup> turns out to be 160, so there are 160 paths of length 6.

<a id="b31"></a>

<strong>f)</strong> The (3, 4)<sup>th</sup> entry of <strong>A</strong><sup>7</sup> turns out to be 739, so there are 739 paths of length 7.

<a id="b32"></a>

<strong>28.</strong> We show this by induction on n. For n = 1 there is nothing to prove. Now assume the inductive hypothesis, and let G be a connected graph with n + 1 vertices and fewer than n edges, where n ≥ 1. Since the sum of the degrees of the vertices of G is equal to 2 times the number of edges, we know that the sum of the degrees is less than 2n, which is less than 2(n + 1). Therefore some vertex has degree less than 2. Since G is connected, this vertex is not isolated, so it must have degree 1. Remove this vertex and its edge. Clearly the result is still connected, and it has n vertices and fewer than n − 1 edges, contradicting the inductive hypothesis. Therefore the statement holds for G, and the proof is complete.

[原题](dm-10-4.md#b188)

<a id="b33"></a>

<strong>30.</strong> Let v be a vertex of odd degree, and let H be the component of G containing v. Then H is a graph itself, so it has an even number of vertices of odd degree. In particular, there is another vertex w in H with odd degree. By definition of connectivity, there is a path from v to w.

[原题](dm-10-4.md#b190)

<a id="b34"></a>

<strong>32.</strong> Vertices c and d are the cut vertices. The removal of either one creates a graph with two components. The removal of any other vertex does not disconnect the graph.

[原题](dm-10-4.md#b194)

<a id="b35"></a>

<strong>34.</strong> The graph in Exercise 31 has no cut edges; any edge can be removed, and the result is still connected. For the graph in Exercise 32, {c, d} is the only cut edge. There are several cut edges for the graph in Exercise 33: {a, b}, {b, c}, {c, d}, {c, e}, {e, i}, and {h, i}.

[原题](dm-10-4.md#b198)

<a id="b36"></a>

<strong>36.</strong> First we show that if c is a cut vertex, then there exist vertices u and v such that every path between them passes through c. Since the removal of c increases the number of components, there must be two vertices in G that are in different components after the removal of c. Then every path between these two vertices has to pass through c. Conversely, if u and v are as specified, then they must be in different components of the graph with c removed. Therefore the removal of c resulted in at least two components, so c is a cut vertex.

[原题](dm-10-4.md#b200)

<a id="b37"></a>

<strong>38.</strong> First suppose that e = {u, v} is a cut edge. Every circuit containing e must contain a path from u to v in addition to just the edge e. Since there are no such paths if e is removed from the graph, every such path must contain e. Thus e appears twice in the circuit, so the circuit is not simple. Conversely, suppose that e is not a cut edge. Then in the graph with e deleted u and v are still in the same component. Therefore there is a simple path P from u to v in this deleted graph. The circuit consisting of P followed by e is a simple circuit containing e.

[原题](dm-10-4.md#b202)

<a id="b38"></a>

<strong>40.</strong> In the directed graph in [Exercise 7](dm-10-2.md#b180) of [Section 10.2](dm-10-2.md), there is a path from b to each of the other three vertices, so {b} is a vertex basis (and a smallest one). It is easy to see that {c} and {d} are also vertex bases, but a is not in any vertex basis. For the directed graph in Exercise 8, there is a path from b to each of a and c; on the other hand, d must clearly be in every vertex basis. Thus {b, d} is a smallest vertex basis. So are {a, d} and {c, d}. Every vertex basis for the directed graph in Exercise 9 must contain vertex e, since it has no incoming edges. On the other hand, from any other vertex we can reach all the other vertices, so e together with any one of the other four vertices will form a vertex basis.

[原题](dm-10-4.md#b209)

<a id="b39"></a>

<strong>42.</strong> By definition of graph, both G<sub>1</sub> and G<sub>2</sub> are nonempty. If they have no common vertex, then there clearly can be no paths from v<sub>1</sub> ∈ G<sub>1</sub> to v<sub>2</sub> ∈ G<sub>2</sub>. In that case G would not be connected, contradicting the hypothesis.

[原题](dm-10-4.md#b211)

<a id="b40"></a>

<strong>44.</strong> First we obtain the inequality given in the hint. We claim that the maximum value of $\sum n_i^2$, subject to the constraint that $\sum n_i=n$, is obtained when one of the n<sub>i</sub>’s is as large as possible, namely n − k + 1, and the remaining n<sub>i</sub>’s (there are k − 1 of them) are all equal to 1. To justify this claim, suppose instead that two of the n<sub>i</sub>’s were a and b, with a ≥ b ≥ 2. If we replace a by a + 1 and b by b − 1, then the constraint is still satisfied, and the sum of the squares has changed by (a + 1)<sup>2</sup> + (b−1)<sup>2</sup> −a<sup>2</sup> −b<sup>2</sup> = 2(a−b) + 2 ≥ 2. Therefore the maximum cannot be attained unless the n<sub>i</sub>’s are as we claimed. Since there are only a finite number of possibilities for the distribution of the n<sub>i</sub>’s, the arrangement we give must in fact yield the maximum. Therefore $\sum n_i^2\le (n-k+1)^2+(k-1)\cdot 1^2=n^2-(k-1)(2n-k)$, as desired.

[原题](dm-10-4.md#b214)

<a id="b41"></a>

Now by Exercise 43, the number of edges of the given graph does not exceed $\sum C(n_i,2)=\sum (n_i^2+n_i)/2=$ $\bigl((\sum n_i^2)+n\bigr)/2.$ Applying the inequality obtained above, we see that this does not exceed (n<sup>2</sup> − (k − 1)(2n − k) + n)/2, which after a little algebra is seen to equal (n − k)(n − k + 1)/2. The upshot of all this is that the most edges are obtained if there is one component as large as possible, with all the other components consisting of isolated vertices.

> 校注　第 44 题中，C(nᵢ, 2) 应展开为 (nᵢ² − nᵢ)/2。随后求和及代入上界时，两处 +n 均应为 −n，才能得到末尾的 (n − k)(n − k + 1)/2。

<a id="b42"></a>

<strong>46.</strong> Under these conditions, the matrix has a block structure, with all the 1’s confined to small squares (of various sizes) along the main diagonal. The reason for this is that there are no edges between different components. See the picture for a schematic view. The only 1’s occur inside the small submatrices (but not all the entries in these squares are 1’s, of course).

[原题](dm-10-4.md#b218)

<a id="b43"></a>

$$
\begin{bmatrix}\vphantom{\Biggl[}\Bigl[\qquad\Bigr]&&&&&\\&[\,]&&&{\Huge 0}&\\&&\vphantom{\Biggl[}\Bigl[\qquad\Bigr]&&&\\&&&[\,]&&\\&{\Huge 0}&&&\ddots&\\&&&&&\vphantom{\Biggl[}\Bigl[\qquad\Bigr]\end{bmatrix}
$$

<a id="b44"></a>

<strong>48. a)</strong> If any vertex is removed from C<sub>n</sub>, the graph that remains is a connected graph, namely a path with n − 1 vertices.

[原题](dm-10-4.md#b224)

<a id="b45"></a>

<strong>b)</strong> If the central vertex is removed, the resulting graph is a cycle, which is connected. If a vertex on the cycle of W<sub>n</sub> is removed, the resulting graph is connected because every remaining vertex on the cycle is joined to the central vertex.

<a id="b46"></a>

<strong>c)</strong> Let v be a vertex in one part and w a vertex in the other part, after some vertex has been removed (these exists because m and n are both greater than 1). Then v and w are joined by an edge, and every other vertex is joined by an edge to either v or w, giving us a connected graph.

<a id="b47"></a>

<strong>d)</strong> We can use mathematical induction, based on the recursive definition of the n-cubes (see [Example 8](dm-10-2.md#b52) in [Section 10.2](dm-10-2.md)). The basis step is Q<sub>2</sub>, which is the same as C<sub>4</sub>, and we argued in part (a) that it has no cut vertex. Assume the inductive hypothesis. Let G be Q<sub>k+1</sub> with a vertex removed. Then G consists of a copy of Q<sub>k</sub>, which is certainly connected, a copy of Q<sub>k</sub> with a vertex removed, which is connected by the inductive hypothesis, and at least one edge joining those two subgraphs; therefore G is connected.

<a id="b48"></a>

<strong>50. a)</strong> Removing vertex b leaves two components, so κ(G) = 1. Removing one edge does not disconnect the graph, but removing edges ab and eb do disconnect the graph, so λ(G) = 2. The minimum degree is clearly 2. Thus only κ(G) &lt; λ(G) is strict.

[原题](dm-10-4.md#b230)

<a id="b49"></a>

<strong>b)</strong> Removing vertex c leaves two components, so κ(G) = 1. It is not hard to see that removing two edges does not disconnect the graph, but removing the three edges incident to vertex a, for example, does. Therefore λ(G) = 3. Since the minimum degree is also 3, only κ(G) &lt; λ(G) is a strict inequality.

<a id="b50"></a>

<strong>c)</strong> It is easy to see that removing only one vertex or one edge does not disconnect this graph, but removing vertices a and k, or removing edges ab and kl, does. Therefore κ(G) = λ(G) = 2. Since the minimum degree is 3, only the inequality λ(G) &lt; min<sub>v∈V</sub> deg(v) is strict.

<a id="b51"></a>

<strong>d)</strong> With a little effort we see that κ(G) = λ(G) = min<sub>v∈V</sub> deg(v) = 4, so none of the inequalities is strict.

<a id="b52"></a>

<strong>52. a)</strong> According to the discussion following Example 7, κ(K<sub>n</sub>) = n − 1. Conversely, if G is a graph with n vertices other than K<sub>n</sub>, let u and v be two nonadjacent vertices of G. Then removing the n − 2 vertices other than u and v disconnects G, so κ(G) &lt; n − 1.

[原题](dm-10-4.md#b233)

<a id="b53"></a>

<strong>b)</strong> Since $\kappa (K_n)\le \lambda (K_n)\le \min_{v\in K_n}$ deg(v) (see the discussion following Example 9) and the outside quantities are both n − 1, it follows that λ(K<sub>n</sub>) = n − 1. Conversely, if G is not K<sub>n</sub>, then its minimum degree is less than n − 1, so it edge connectivity is also less than n − 1.

<a id="b54"></a>

<strong>54.</strong> Here is one example.

[原题](dm-10-4.md#b237)

<a id="b55"></a>

![Diagram · 10.4 Connectivity · p. 18](../../assets/dm-sup/14-018-002.svg)

<a id="b56"></a>

<strong>56.</strong> The length of a shortest path is the smallest l such that there is at least one path of length l from v to w. Therefore we can find the length by computing successively <strong>A</strong><sup>1</sup>, <strong>A</strong><sup>2</sup>, <strong>A</strong><sup>3</sup>, . . ., until we find the first l such that the (i, j)<sup>th</sup> entry of <strong>A</strong><sup>l</sup> is not 0, where v is the i<sup>th</sup> vertex and w is the j<sup>th</sup>.

[原题](dm-10-4.md#b239)

<a id="b57"></a>

<strong>58.</strong> First we write down the adjacency matrix for this graph, namely

[原题](dm-10-4.md#b241)

<a id="b58"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-018-003" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b59"></a>

Then we compute <strong>A</strong><sup>2</sup> and <strong>A</strong><sup>3</sup>, and look at the (1, 3)<sup>th</sup> entry of each. We find that these entries are 0 and 1, respectively. By the reasoning given in Exercise 57, we conclude that a shortest path has length 3.

<a id="b60"></a>

<strong>60.</strong> Suppose that f is an isomorphism from graph G to graph H. If G has a simple circuit of length k, say u<sub>1</sub>, u<sub>2</sub>, . . . , u<sub>k</sub>, u<sub>1</sub>, then we claim that f(u<sub>1</sub>), f(u<sub>2</sub>), . . . , f(u<sub>k</sub>), f(u<sub>1</sub>) is a simple circuit in H. Certainly this is a circuit, since each edge u<sub>i</sub>u<sub>i+1</sub> (and u<sub>k</sub>u<sub>1</sub>) in G corresponds to an edge f(u<sub>i</sub>)f(u<sub>i+1</sub>) (and f(u<sub>k</sub>)f(u<sub>1</sub>)) in H. Furthermore, since no edge was repeated in this circuit in G, no edge will be repeated when we use f to move over to H.

[原题](dm-10-4.md#b243)

<a id="b61"></a>

<strong>62.</strong> The adjacency matrix of G is as follows:

[原题](dm-10-4.md#b245)

<a id="b62"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-019-001" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b63"></a>

We compute <strong>A</strong><sup>2</sup> and <strong>A</strong><sup>3</sup>, obtaining

<a id="b64"></a>

$$
\boldsymbol{A}^2=\begin{bmatrix}2&1&1&1&0&1&0\\1&2&1&1&0&1&0\\1&1&4&1&1&1&1\\1&1&1&3&0&1&1\\0&0&1&0&1&1&0\\1&1&1&1&1&3&0\\0&0&1&1&0&0&1\end{bmatrix}\quad \text{and}\quad \boldsymbol{A}^3=\begin{bmatrix}2&3&5&2&1&2&1\\3&2&5&2&1&2&1\\5&5&4&6&1&6&1\\2&2&6&2&3&5&1\\1&1&1&3&0&1&1\\2&2&6&5&1&2&3\\1&1&1&1&1&3&0\end{bmatrix}.
$$

<a id="b65"></a>

Already every off-diagonal entry in <strong>A</strong><sup>3</sup> is nonzero, so we know that there is a path of length 3 between every pair of distinct vertices in this graph. Therefore the graph G is connected.

<a id="b66"></a>

On the other hand, the adjacency matrix of H is as follows:

<a id="b67"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-019-003" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mi mathvariant="normal" style="font-weight:bold;font-style:italic">A</mi><mo>=</mo><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>1</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b68"></a>

We compute <strong>A</strong><sup>2</sup> through <strong>A</strong><sup>5</sup>, obtaining the following matrices:

<a id="b69"></a>

$$
\begin{array}{l}\boldsymbol{A}^2=\begin{bmatrix}2&0&0&0&0&0\\0&1&1&0&0&0\\0&1&1&0&0&0\\0&0&0&2&1&1\\0&0&0&1&2&1\\0&0&0&1&1&2\end{bmatrix}\quad \quad \boldsymbol{A}^3=\begin{bmatrix}0&2&2&0&0&0\\2&0&0&0&0&0\\2&0&0&0&0&0\\0&0&0&2&3&3\\0&0&0&3&2&3\\0&0&0&3&3&2\end{bmatrix}\\[3.6em]\boldsymbol{A}^4=\begin{bmatrix}4&0&0&0&0&0\\0&2&2&0&0&0\\0&2&2&0&0&0\\0&0&0&6&5&5\\0&0&0&5&6&5\\0&0&0&5&5&6\end{bmatrix}\quad \quad \boldsymbol{A}^5=\begin{bmatrix}0&4&4&0&0&0\\4&0&0&0&0&0\\4&0&0&0&0&0\\0&0&0&10&11&11\\0&0&0&11&10&11\\0&0&0&11&11&10\end{bmatrix}\end{array}
$$

<a id="b70"></a>

If we compute the sum <strong>A</strong> + <strong>A</strong><sup>2</sup> + <strong>A</strong><sup>3</sup> + <strong>A</strong><sup>4</sup> + <strong>A</strong><sup>5</sup> we obtain

<a id="b71"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="14-019-005" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,6.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>6</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>7</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>7</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.342em 0.330em 0.747em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>7</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.342em 0.330em 0.747em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>7</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>3</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.747em 0.330em 0.747em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.342em 0.330em 0.747em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>20</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>21</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>21</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>21</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>20</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>21</mn></mtd></mtr><mtr><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.065em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>0</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>21</mn></mtd><mtd style="text-align:center;padding:0.330em 0.470em 0.330em 0.470em"><mn>21</mn></mtd><mtd style="text-align:center;padding:0.330em 0.065em 0.330em 0.470em"><mn>20</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow><mo stretchy="false">.</mo></mrow></math>

<a id="b72"></a>

There is a 0 in the (1, 4) position, telling us that there is no path of length at most 5 from vertex a to vertex d. Since the graph only has six vertices, this tells us that there is no path at all from a to d. Thus the fact that there was a 0 as an off-diagonal entry in the sum told us that the graph was not connected.

<a id="b73"></a>

<strong>64. a)</strong> To proceed systematically, we list the states in order of decreasing population on the left shore. The allowable states are then (FWGC, ∅), (FWG, C), (FWC, G), (FGC, W), (FG, WC), (WC, FG) (C, FWG), (G, FWC), (W, FGC), and (∅, FWGC). Notice that, for example, (GC, FW) and (WGC, F) are not allowed by the rules.

[原题](dm-10-4.md#b247)

<a id="b74"></a>

<strong>b)</strong> The graph is as shown here. Notice that the boat can carry only the farmer and one other object, so the transitions are rather restricted.

<a id="b75"></a>

![Diagram · 10.4 Connectivity · p. 20](../../assets/dm-sup/14-020-001.svg)

<a id="b76"></a>

<strong>c)</strong> The path in the graph corresponds to the moves in the solution.

<a id="b77"></a>

<strong>d)</strong> There are two simple paths from (FWGC, ∅) to (∅, FWGC) that can be easily seen in the graph. One is (FWGC, ∅), (WC, FG), (FWC, G), (W, FGC), (FWG, C), (G, FWC), (FG, WC), (∅, FWGC). The other is (FWGC, ∅), (WC, FG), (FWC, G), (C, FWG), (FGC, W), (G, FWC), (FG, WC), (∅, FWGC).

<a id="b78"></a>

<strong>e)</strong> Both solutions cost $4.

<a id="b79"></a>

<strong>66.</strong> If we use the ordered pair (a, b) to indicate that the three-gallon jug has a gallons in it and the five-gallon jug has b gallons in it, then we start with (0, 0) and can do the following things: fill a jug that is empty or partially empty (so that, for example, we can go from (0, 3) to (3, 3)); empty a jug; or transfer some or all of the contents of a jug to the other jug, as long as we either completely empty the donor jug or completely fill the receiving jug. A simple solution to the puzzle uses this directed path: (0, 0) → (3, 0) → (0, 3) → (3, 3) → (1, 5).

[原题](dm-10-4.md#b254)
