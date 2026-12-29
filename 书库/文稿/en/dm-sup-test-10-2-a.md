# Chapter 10 · Test 2 Solutions

原版第 41 页 · [中文](../zh/dm-sup-test-10-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-10-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong>

[原题](dm-sup-test-10-2-q.md#b0)

<a id="b1"></a>

![Diagram · Chapter 10 · Test 2 Solutions · p. 41](../../assets/dm-sup/19-041-001.svg)

<a id="b2"></a>

(c) There are at least two reasons why this graph cannot exist. First, the sum of degrees is odd. Second, there can be no vertex of degree 5 in a simple graph with five vertices.

<a id="b3"></a>

<strong>2.</strong> The graph is bipartite. The vertex set can be partitioned into {a, c, e} and {b, d, f}. There are no edges connecting a vertex in one set and a vertex in the other set.

> 校注　原页最后一句把二分图的条件写反了。同一集合内的两个顶点之间没有边，图中每条边的两个端点分别位于两个不同的集合。

[原题](dm-sup-test-10-2-q.md#b4)

<a id="b4"></a>

<strong>3.</strong> These graphs are not isomorphic, since G contains a subgraph isomorphic to K<sub>3</sub> but H does not. (In fact, H is bipartite.)

[原题](dm-sup-test-10-2-q.md#b6)

<a id="b5"></a>

<strong>4.</strong> K<sub>5</sub> has five vertices each of degree 4, so it has an Euler circuit (and an Euler path) since all its vertices have even degree. K<sub>2,3</sub> has two vertices of degree 3 and three vertices of degree 2, so it does not have an Euler circuit, but it does have an Euler path since it has exactly two vertices of odd degree. W<sub>5</sub> has five vertices of degree 3 and one vertex of degree 5, so it has neither an Euler circuit nor an Euler path since it has more than two vertices of odd degree.

[原题](dm-sup-test-10-2-q.md#b8)

<a id="b6"></a>

<strong>5.</strong> K<sub>5</sub> is nonplanar. K<sub>2,3</sub> is planar, as can easily be seen by drawing it with no crossings, or since it has no subgraph homeomorphic to K<sub>3,3</sub> or K<sub>5</sub>. W<sub>5</sub> is planar as is seen from the usual way of drawing it.

[原题](dm-sup-test-10-2-q.md#b9)

<a id="b7"></a>

<strong>6.</strong> The chromatic number of K<sub>5</sub> is 5, since each vertex must be colored differently from all others. K<sub>2,3</sub> has chromatic number 2, since it is a bipartite graph. W<sub>5</sub> has chromatic number 4, since three colors are required to color C<sub>5</sub> and a fourth color must be used for the hub vertex.

[原题](dm-sup-test-10-2-q.md#b10)

<a id="b8"></a>

<strong>7.</strong> First iteration: distinguished vertices: a; labels: a : 0, b : 3, c : 7, d : ∞, e : ∞, z : ∞. Second iteration: distinguished vertices: a, b; labels: a : 0, b : 3, c : 5, d : 9, e : ∞, z : ∞. Third iteration: distinguished vertices: a, b, c; labels: a : 0, b : 3, c : 5, d : 6, e : 11, z : ∞. Fourth iteration: distinguished vertices: a, b, c, d; labels: a : 0, b : 3, c : 5, d : 6, e : 8, z : 14. Fifth iteration: distinguished vertices: a, b, c, d, e; labels: a : 0, b : 3, c : 5, d : 6, e : 8, z : 13. Since at the next iteration z is a distinguished vertex, we conclude that the shortest path has length 13.

[原题](dm-sup-test-10-2-q.md#b11)
