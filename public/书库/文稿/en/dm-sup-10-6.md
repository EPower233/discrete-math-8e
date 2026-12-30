# 10.6 Shortest-Path Problems

原版第 24–25 页 · [中文](../zh/dm-sup-10-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> In the solution to Exercise 5 we find a shortest path. Its length is 7.

[原题](dm-10-6.md#b70)

<a id="b1"></a>

<strong>4.</strong> In the solution to Exercise 5 we find a shortest path. Its length is 16.

[原题](dm-10-6.md#b74)

<a id="b2"></a>

<strong>6.</strong> The solution to this problem is given in the solution to Exercise 7, where the paths themselves are found.

[原题](dm-10-6.md#b77)

<a id="b3"></a>

<strong>8.</strong> In theory, we can use Dijkstra’s algorithm. In practice with graphs of this size and shape, we can tell by observation what the conceivable answers will be and find the one that produces the minimum total length by inspection.

[原题](dm-10-6.md#b83)

<a id="b4"></a>

<strong>a)</strong> The direct path is the shortest. <strong>b)</strong> The path via Chicago only is the shortest.

<a id="b5"></a>

<strong>c)</strong> The path via Atlanta and Chicago is the shortest.

<a id="b6"></a>

<strong>d)</strong> The path via Atlanta, Chicago and Denver is the shortest.

<a id="b7"></a>

<strong>10.</strong> The comments for Exercise 8 apply.

[原题](dm-10-6.md#b89)

<a id="b8"></a>

<strong>a)</strong> The direct flight is the cheapest. <strong>b)</strong> The path via New York is the cheapest.

<a id="b9"></a>

<strong>c)</strong> The path via New York and Chicago is the cheapest. <strong>d)</strong> The path via New York is the cheapest.

<a id="b10"></a>

<strong>12.</strong> The comments for Exercise 8 apply.

[原题](dm-10-6.md#b95)

<a id="b11"></a>

<strong>a)</strong> The path through Chicago is the fastest. <strong>b)</strong> The path via Chicago is the fastest.

<a id="b12"></a>

<strong>c)</strong> The path via Denver (or the path via Los Angeles) is the fastest.

<a id="b13"></a>

<strong>d)</strong> The path via Dallas (or the path via Chicago) is the fastest.

<a id="b14"></a>

<strong>14.</strong> Here we simply assign the weight of 1 to each edge.

[原题](dm-10-6.md#b97)

<a id="b15"></a>

<strong>16.</strong> We need to keep track of the vertex from which a shortest path known so far comes, as well as the length of that path. Thus we add an array P to the algorithm, where P(v) is the previous vertex in the best known path to v. We modify Algorithm 1 so that when L is updated by the statement L(v) := L(u) + w(u, v), we also set P(v) := u. Once the <strong>while</strong> loop has terminated, we can obtain a shortest path from a to z <em>in</em> <em>reverse</em> by starting with z and following the pointers in P. Thus the path in reverse is z, P(z), P(P(z)), . . . , P(P(· · · P(z) · · · )) = a.

[原题](dm-10-6.md#b99)

<a id="b16"></a>

<strong>18.</strong> The shortest path need not be unique. For example, we could have a graph with vertices a, b, c, and d, with edges {a, b} of weight 3, {b, c} of weight 7, {a, d} of weight 4, and {d, c} of weight 6. There are two shortest paths from a to c.

[原题](dm-10-6.md#b104)

<a id="b17"></a>

<strong>20.</strong> We give an ad hoc analysis. Recall that a simple path cannot use any edge more than once. Furthermore, since the path must use an odd number of edges incident to a and an odd number of edges incident to z, the path must omit at least two edges, one at each end. The best we could hope for, then, in trying for a path of maximum length, is that the path leaves out the shortest such edges—{a, c} and {e, z}. If the path leaves out these two edges, then it must also leave out one more edge incident to c, since the path must use an even number of the three remaining edges incident to c. The best we could hope for is that the path omits the two aforementioned edges and edge {b, c}. Since 2 + 1 &lt; 4, this is better than the other possibility, namely omitting edge {a, b} instead of edge {a, c}. Finally, we find a simple path omitting only these three edges, namely a, b, d, c, e, d, z, with length 35, and thus we conclude that it is a longest simple path from a to z.

[原题](dm-10-6.md#b106)

<a id="b18"></a>

A similar argument shows that the longest simple path from c to z is c, a, b, d, c, e, d, z.

<a id="b19"></a>

<strong>22.</strong> It follows by induction on i that after the i<sup>th</sup> pass through the triply nested <strong>for</strong> loop in the pseudocode, d(v<sub>j</sub>, v<sub>k</sub>) gives, for each j and k, the shortest distance between v<sub>j</sub> and v<sub>k</sub> using only intermediate vertices v<sub>m</sub> for m ≤ i. Therefore after the final path, we have obtained the shortest distance.

[原题](dm-10-6.md#b109)

<a id="b20"></a>

<strong>24.</strong> Consider the graph with vertices a, b, and z, where the weight of {a, z} is 2, the weight of {a, b} is 3, and the weight of {b, z} is −2. Then Dijkstra’s algorithm will decide that L(z) = 2 and stop, whereas the path a, b, z is shorter (has length 1).

[原题](dm-10-6.md#b111)

<a id="b21"></a>

<strong>26.</strong> The following table shows the twelve different Hamilton circuits and their weights:

[原题](dm-10-6.md#b116)

<a id="b22"></a>

| Circuit | Weight |
| --- | --- |
| a-b-c-d-e-a | 3 + 10 + 6 + 1 + 7 = 27 |
| a-b-c-e-d-a | 3 + 10 + 5 + 1 + 4 = 23 |
| a-b-d-c-e-a | 3 + 9 + 6 + 5 + 7 = 30 |
| a-b-d-e-c-a | 3 + 9 + 1 + 5 + 8 = 26 |
| a-b-e-c-d-a | 3 + 2 + 5 + 6 + 4 = 20 |
| a-b-e-d-c-a | 3 + 2 + 1 + 6 + 8 = 20 |
| a-c-b-d-e-a | 8 + 10 + 9 + 1 + 7 = 35 |
| a-c-b-e-d-a | 8 + 10 + 2 + 1 + 4 = 25 |
| a-c-d-b-e-a | 8 + 6 + 9 + 2 + 7 = 32 |
| a-c-e-b-d-a | 8 + 5 + 2 + 9 + 4 = 28 |
| a-d-b-c-e-a | 4 + 9 + 10 + 5 + 7 = 35 |
| a-d-c-b-e-a | 4 + 6 + 10 + 2 + 7 = 29 |

<a id="b23"></a>

Thus we see that the circuits a-b-e-c-d-a and a-b-e-d-c-a (or the same circuits starting at some other point but traversing the vertices in the same or exactly opposite order) are the ones with minimum total weight.

<a id="b24"></a>

<strong>28.</strong> The following table shows the twelve different Hamilton circuits and their weights, where we abbreviate the cities with the beginning letter of their name, except that New Orleans is O:

[原题](dm-10-6.md#b120)

<a id="b25"></a>

| Circuit | Weight |
| --- | --- |
| S-B-N-O-P-S | 409 + 109 + 229 + 309 + 119 = 1175 |
| S-B-N-P-O-S | 409 + 109 + 319 + 309 + 429 = 1575 |
| S-B-O-N-P-S | 409 + 239 + 229 + 319 + 119 = 1315 |
| S-B-O-P-N-S | 409 + 239 + 309 + 319 + 389 = 1665 |
| S-B-P-N-O-S | 409 + 379 + 319 + 229 + 429 = 1765 |
| S-B-P-O-N-S | 409 + 379 + 309 + 229 + 389 = 1715 |
| S-N-B-O-P-S | 389 + 109 + 239 + 309 + 119 = 1165 |
| S-N-B-P-O-S | 389 + 109 + 379 + 309 + 429 = 1615 |
| S-N-O-B-P-S | 389 + 229 + 239 + 379 + 119 = 1355 |
| S-N-P-B-O-S | 389 + 319 + 379 + 239 + 429 = 1755 |
| S-O-B-N-P-S | 429 + 239 + 109 + 319 + 119 = 1215 |
| S-O-N-B-P-S | 429 + 229 + 109 + 379 + 119 = 1265 |

<a id="b26"></a>

As a check of our arithmetic, we can compute the total weight (price) of all the trips (it comes to 17,580) and check that it is equal to 6 times the sum of the weights (which here is 2930), since each edge appears in six paths (and sure enough, 17,580 = 6 · 2930). We see that the circuit S -N -B -O-P -S (or the same circuit starting at some other point but traversing the vertices in the same or exactly opposite order) is the one with minimum total weight, 1165.

<a id="b27"></a>

<strong>30.</strong> We follow the hint. Let G be our original weighted graph, and construct a new graph G<sup>′</sup> as follows. The vertices and edges of G<sup>′</sup> are the same as the vertices and edges of G. For each pair of vertices u and v in G, use an algorithm such as Dijkstra’s algorithm to find a shortest path (i.e., one of minimum total weight) between u and v. Record this path in a table, and assign to the edge {u, v} in G<sup>′</sup> the weight of this path. It is now clear that finding the circuit of minimum total weight in G<sup>′</sup> that visits each vertex exactly once is equivalent to finding the circuit of minimum total weight in G that visits each vertex at least once.

[原题](dm-10-6.md#b123)
