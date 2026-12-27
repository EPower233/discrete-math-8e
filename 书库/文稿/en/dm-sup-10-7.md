# 10.7 Planar Graphs

原版第 26–27 页 · [中文](../zh/dm-sup-10-7.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> For convenience we label the vertices a, b, c, d, e, starting with the vertex in the lower left corner and proceeding clockwise around the outside of the figure as drawn in the exercise. If we move vertex d down, then the crossings can be avoided.

[原题](dm-10-7.md#b96)

<a id="b1"></a>

![Diagram · 10.7 Planar Graphs · p. 26](../../assets/dm-sup/14-026-001.svg)

<a id="b2"></a>

<strong>4.</strong> For convenience we label the vertices a, b, c, d, e, starting with the vertex in the lower left corner and proceeding clockwise around the outside of the figure as drawn in the exercise. If we move vertex b far to the right, and squeeze vertices d and e in a little, then we can avoid crossings.

[原题](dm-10-7.md#b100)

<a id="b3"></a>

![Diagram · 10.7 Planar Graphs · p. 26](../../assets/dm-sup/14-026-002.svg)

<a id="b4"></a>

<strong>6.</strong> This graph is easily untangled and drawn in the following planar representation.

[原题](dm-10-7.md#b105)

<a id="b5"></a>

![Diagram · 10.7 Planar Graphs · p. 26](../../assets/dm-sup/14-026-003.svg)

<a id="b6"></a>

<strong>8.</strong> If one has access to software such as <em>The Geometer’s Sketchpad</em>, then this problem can be solved by drawing the graph and moving the points around, trying to find a planar drawing. If we are unable to find one, then we look for a reason why—either a subgraph homeomorphic to K<sub>5</sub> or one homeomorphic to K<sub>3,3</sub> (always try the latter first). In this case we find that there is in fact an actual copy of K<sub>3,3</sub>, with vertices a, c, and e in one set and b, d, and f in the other.

[原题](dm-10-7.md#b109)

<a id="b7"></a>

<strong>10.</strong> The argument is similar to the argument when v<sub>3</sub> is inside region R<sub>2</sub>. In the case at hand the edges between v<sub>3</sub> and v<sub>4</sub> and between v<sub>3</sub> and v<sub>5</sub> separate R<sub>1</sub> into two subregions, R<sub>11</sub> (bounded by v<sub>1</sub>, v<sub>4</sub>, v<sub>3</sub>, and v<sub>5</sub>) and R<sub>12</sub> (bounded by v<sub>2</sub>, v<sub>4</sub>, v<sub>3</sub>, and v<sub>5</sub>). Now again there is no way to place vertex v<sub>6</sub> without forcing a crossing. If v<sub>6</sub> is in R<sub>2</sub>, then there is no way to draw the edge {v<sub>3</sub>, v<sub>6</sub>} without crossing another edge. If v<sub>6</sub> is in R<sub>11</sub>, then the edge between v<sub>2</sub> and v<sub>6</sub> cannot be drawn; whereas if v<sub>6</sub> is in R<sub>12</sub>, then the edge between v<sub>1</sub> and v<sub>6</sub> cannot be drawn.

[原题](dm-10-7.md#b113)

<a id="b8"></a>

<strong>12.</strong> Euler’s formula says that v − e + r = 2. We are given v = 8, and from the fact that the sum of the degrees equals twice the number of edges, we deduce that e = (3·8)/2 = 12. Therefore r = 2−v + e = 2−8 + 12 = 6.

[原题](dm-10-7.md#b115)

<a id="b9"></a>

<strong>14.</strong> Euler’s formula says that v − e + r = 2. We are given e = 30 and r = 20. Therefore v = 2 − r + e = 2 − 20 + 30 = 12.

[原题](dm-10-7.md#b117)

<a id="b10"></a>

<strong>16.</strong> A bipartite simple graph has no simple circuits of length three. Therefore the inequality follows from Corollary 3.

[原题](dm-10-7.md#b119)

<a id="b11"></a>

<strong>18.</strong> If we add k −1 edges, we can make the graph connected, create no new regions, and still avoid edge crossings. (We just add an edge from one vertex in one component, incident to the unbounded region, to one vertex in each of the other components.) For this new graph, Euler’s formula tells us that v − (e + k − 1) + r = 2. This simplifies algebraically to r = e − v + k + 1.

[原题](dm-10-7.md#b121)

<a id="b12"></a>

<strong>20.</strong> This graph is not homeomorphic to K<sub>3,3</sub>, since by rerouting the edge between a and h we see that it is planar.

[原题](dm-10-7.md#b128)

<a id="b13"></a>

<strong>22.</strong> Replace each vertex of degree two and its incident edges by a single edge. Then the result is K<sub>3,3</sub>: the parts are {a, e, i} and {c, g, k}. Therefore this graph is homeomorphic to K<sub>3,3</sub>.

[原题](dm-10-7.md#b132)

<a id="b14"></a>

<strong>24.</strong> This graph is nonplanar. If we delete the five curved edges outside the big pentagon, then the graph is homeomorphic to K<sub>5</sub>. We can see this by replacing each vertex of degree 2 and its two edges by one edge.

[原题](dm-10-7.md#b137)

<a id="b15"></a>

<strong>26.</strong> If we follow the proof in Example 3, we see how to construct a planar representation of all of K<sub>3,3</sub> except for one edge. In particular, if we place vertex v<sub>6</sub> inside region R<sub>22</sub> of Figure 7(b), then we can draw edges from v<sub>6</sub> to v<sub>2</sub> and v<sub>3</sub> with no crossings, and to v<sub>1</sub> with only one crossing. Furthermore, since K<sub>3,3</sub> is not planar, its crossing number cannot be 0. Hence its crossing number is 1.

[原题](dm-10-7.md#b142)

<a id="b16"></a>

<strong>28.</strong> First note that the Petersen graph with one edge removed is not planar; indeed, by Example 9, the Petersen graph with three mutually adjacent edges removed is not planar. Therefore the crossing number must be greater than 1. (If it were only 1, then removing the edge that crossed would give a planar drawing of the Petersen graph minus one edge.) The following figure shows a drawing with only two crossings. (This drawing was obtained by a little trial and error.) Therefore the crossing number must be 2. (In this figure, the vertices are labeled as in Figure 14(a).)

[原题](dm-10-7.md#b150)

<a id="b17"></a>

![Diagram · 10.7 Planar Graphs · p. 27](../../assets/dm-sup/14-027-001.svg)

<a id="b18"></a>

<strong>30.</strong> Since by Exercise 26 we know how to embed all but one edge of K<sub>3,3</sub> in one plane with no crossings, we can embed all of K<sub>3,3</sub> in two planes with no crossings simply by drawing the last edge in the second plane.

[原题](dm-10-7.md#b153)

<a id="b19"></a>

<strong>32.</strong> By Corollary 1 to Euler’s formula, we know that in one plane we can draw without crossing at most 3v − 6 edges from a graph with v vertices. Therefore if a graph has v vertices and e edges, then it will require at least e/(3v −6) planes in order to draw all the edges without crossing. Since the thickness is a whole number, it must be greater than or equal to the smallest integer at least this large, i.e., ⌈e/(3v − 6)⌉.

[原题](dm-10-7.md#b155)

<a id="b20"></a>

<strong>34.</strong> This is essentially the same as Exercise 32, using Corollary 3 in place of Corollary 1.

[原题](dm-10-7.md#b157)

<a id="b21"></a>

<strong>36.</strong> As in the solution to Exercise 37, we represent the torus by a rectangle. The figure below shows how K<sub>5</sub> is embedded without crossings. (The reader might try to embed K<sub>6</sub> or K<sub>7</sub> on a torus.)

[原题](dm-10-7.md#b159)

<a id="b22"></a>

![Diagram · 10.7 Planar Graphs · p. 27](../../assets/dm-sup/14-027-002.svg)
