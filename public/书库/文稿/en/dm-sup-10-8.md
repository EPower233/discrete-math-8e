# 10.8 Graph Coloring

原版第 28–31 页 · [中文](../zh/dm-sup-10-8.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We construct the dual as in Exercise 1.

[原题](dm-10-8.md#b66)

<a id="b1"></a>

![Diagram · 10.8 Graph Coloring · p. 28](../../assets/dm-sup/14-028-001.svg)

<a id="b2"></a>

As in Exercise 1, the number of colors needed to color this map is the same as the number of colors needed to color the dual graph. Clearly two colors are necessary and sufficient: one for vertices (regions) A and C, and the other for B and D.

<a id="b3"></a>

<strong>4.</strong> We construct the dual as in Exercise 1.

[原题](dm-10-8.md#b70)

<a id="b4"></a>

![Diagram · 10.8 Graph Coloring · p. 28](../../assets/dm-sup/14-028-002.svg)

<a id="b5"></a>

As in Exercise 1, the number of colors needed to color this map is the same as the number of colors needed to color the dual graph. Clearly two colors are necessary and sufficient: one for vertices (regions) A, C, and D, and the other for B, E, and F.

<a id="b6"></a>

<strong>6.</strong> Since there is a triangle, at least 3 colors are needed. To show that 3 colors suffice, notice that we can color the vertices around the outside alternately using red and blue, and color vertex g green.

[原题](dm-10-8.md#b75)

<a id="b7"></a>

<strong>8.</strong> Since there is a triangle, at least 3 colors are needed. The coloring in which b and c are blue, a and f are red, and d and e are green shows that 3 colors suffice.

[原题](dm-10-8.md#b79)

<a id="b8"></a>

<strong>10.</strong> Since vertices b, c, h, and i form a K<sub>4</sub>, at least 4 colors are required. A coloring using only 4 colors (and we can get this by trial and error, without much difficulty) is to let a and c be red; b, d, and f, blue; g and i, green; and e and h, yellow.

[原题](dm-10-8.md#b83)

<a id="b9"></a>

<strong>12.</strong> In Exercise 5 the chromatic number is 3, but if we remove vertex a, then the chromatic number will fall to 2. In Exercise 6 the chromatic number is 3, but if we remove vertex g, then the chromatic number will fall to 2. In Exercise 7 the chromatic number is 3, but if we remove vertex b, then the chromatic number will fall to 2. In Exercise 8 the chromatic number was shown to be 3. Even if we remove a vertex, at least one of the two triangles ace and $bdf$ must remain, since they share no vertices. Therefore the smaller graph will still have chromatic number 3. In Exercise 9 the chromatic number is 2. Obviously it is not possible to reduce it to 1 by removing one vertex, since at least one edge will remain. In Exercise 10 the chromatic number was shown to be 4, and a coloring was provided. If we remove vertex h and recolor vertex e red, then we can eliminate color yellow from that solution. Therefore we will have reduced the chromatic number to 3. Finally, the graph in Exercise 11 will still have a triangle, no matter what vertex is removed, so we cannot lower its chromatic number below 3 by removing a vertex.

[原题](dm-10-8.md#b87)

<a id="b10"></a>

<strong>14.</strong> Since the map is planar, we know that four colors suffice. That four colors are necessary can be seen by looking at Kentucky. It is surrounded by Tennessee, Missouri, Illinois, Indiana, Ohio, West Virginia, and Virginia; furthermore the states in this list form a C<sub>7</sub>, each one adjacent to the next. Therefore at least three colors are needed to color these seven states (see Exercise 16), and then a fourth is necessary for Kentucky.

[原题](dm-10-8.md#b89)

<a id="b11"></a>

<strong>16.</strong> Let the circuit be v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>n</sub>, v<sub>1</sub>, where n is odd. Suppose that two colors (red and blue) sufficed to color the graph containing this circuit. Without loss of generality let the color of v<sub>1</sub> be red. Then v<sub>2</sub> must be blue, v<sub>3</sub> must be red, and so on, until finally v<sub>n</sub> must be red (since n is odd). But this is a contradiction, since v<sub>n</sub> is adjacent to v<sub>1</sub>. Therefore at least three colors are needed.

[原题](dm-10-8.md#b91)

<a id="b12"></a>

<strong>18.</strong> We draw the graph in which two vertices (representing locations) are adjacent if the locations are within 150 miles of each other.

[原题](dm-10-8.md#b93)

<a id="b13"></a>

![Diagram · 10.8 Graph Coloring · p. 29](../../assets/dm-sup/14-029-001.svg)

<a id="b14"></a>

Clearly three colors are necessary and sufficient to color this graph, say red for vertices 4, 2, and 6; blue for 3 and 5; and yellow for 1. Thus three channels are necessary and sufficient.

<a id="b15"></a>

<strong>20.</strong> We let the vertices of a graph be the animals, and we draw an edge between two vertices if the animals they represent cannot be in the same habitat because of their eating habits. A coloring of this graph gives an assignment of habitats (the colors are the habitats).

[原题](dm-10-8.md#b96)

<a id="b16"></a>

<strong>22.</strong> We model the circuit board with a graph: The n vertices correspond to the n devices, with an edge between each pair of devices connected by a wire. Then coloring the edges corresponds to coloring the wires, and the given requirement about the colors of the wires is exactly the requirement for an edge coloring. Therefore the number of colors needed for the wires is the edge chromatic number of the graph.

[原题](dm-10-8.md#b99)

<a id="b17"></a>

<strong>24.</strong> If there is a vertex with degree d, then there are d edges incident with a common vertex. Thus in any edge coloring each of those edges must get a different color, so we need at least d colors.

[原题](dm-10-8.md#b103)

<a id="b18"></a>

<strong>26.</strong> This is really a problem about scheduling a round-robin tournament. Let the vertices of K<sub>n</sub> be v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>n</sub>. These are the players in the tournament. We join two vertices with an edge of color i if those two players meet in round i of the tournament. First suppose that n is even. Place v<sub>n</sub> in the center of a circle, with the remaining vertices evenly spaced on the circle, as shown here for n = 8. The first round of the tournament uses edges v<sub>n</sub>v<sub>1</sub>, v<sub>2</sub>v<sub>n−1</sub>, v<sub>3</sub>v<sub>n−2</sub>, . . . , v<sub>n/2</sub>v<sub>(n/2)+1</sub>; these edges, shown in the diagram, get color 1.

[原题](dm-10-8.md#b105)

<a id="b19"></a>

![Diagram · 10.8 Graph Coloring · p. 29](../../assets/dm-sup/14-029-002.svg)

<a id="b20"></a>

For the second round, rotate this picture by an angle of 360/(n − 1) degrees clockwise. Thus in round 2, the matchings are v<sub>n</sub>v<sub>2</sub>, v<sub>1</sub>v<sub>3</sub>, v<sub>4</sub>v<sub>n−1</sub>, v<sub>5</sub>v<sub>n−2</sub>, . . ., and so on. Continue in this manner for n − 1 rounds in all. It is not hard to see that every edge of K<sub>n</sub> appears in exactly one of these matchings. (Indeed, the edges other than the radial edge join vertices whose indexes differ by 1, 2, . . . , (n−2)/2 modulo n−1.) Therefore the edge chromatic number of K<sub>n</sub> when n is even is n − 1. (We cannot do better than this because we can have at most n/2 edges of each color and need (n − 1)n/2 edges in all.)

<a id="b21"></a>

For n odd (other than the trivial case n = 1), we can have at most (n − 1)/2 edges of each color, and so we will need at least n colors. We can accomplish this in the same manner by creating a fictitious (n + 1)<sup>st</sup> player and using the procedure for n even. (Playing against player n + 1 means having a bye during that round of the tournament.) Thus the edge chromatic number of K<sub>n</sub> when n is odd is n.

<a id="b22"></a>

<strong>28.</strong> Since each of the n vertices in this subgraph must have a different color, the chromatic number must be at least n.

[原题](dm-10-8.md#b107)

<a id="b23"></a>

<strong>30.</strong> Our pseudocode is as follows. The comments should explain how it implements the algorithm.

[原题](dm-10-8.md#b111)

<a id="b24"></a>

```
procedure coloring(G : simple graph)
{assume that the vertices are labeled 1, 2,..., n so that deg(1) ≥ deg(2) ≥ · · · ≥ deg(n)}
for i := 1 to n
    c(i) := 0 {originally no vertices are colored}
count := 0 {no vertices colored yet}
color := 1 {try the first color}
while count < n {there are still vertices to be colored}
    for i := 1 to n {try to color vertex i with color color }
        if c(i) = 0 {vertex i is not yet colored} then
            c(i) := color {assume we can do it until we find out otherwise}
            for j := 1 to n
                if {i, j} is an edge and c(j) = color
                    then c(i) := 0 {we found out otherwise}
            if c(i) = color
                then count := count + 1 {the new coloring of i worked}
    color := color + 1 {we have to go on to the next color}
{the coloring is complete}
```

<a id="b25"></a>

<strong>32.</strong> We know that the chromatic number of an odd cycle is 3 (see Example 4). If we remove one edge, then we get a path, which clearly can be colored with two colors. This shows that the cycle is chromatically 3-critical.

[原题](dm-10-8.md#b114)

<a id="b26"></a>

<strong>34.</strong> Although the chromatic number of W<sub>4</sub> is 3, if we remove one edge then the graph still contains a triangle, so its chromatic number remains 3. Therefore W<sub>4</sub> is not chromatically 3-critical.

[原题](dm-10-8.md#b116)

<a id="b27"></a>

<strong>36.</strong> First let us prove some general results. In a complete graph, each vertex is adjacent to every other vertex, so each vertex must get its own set of k different colors. Therefore if there are n vertices, kn colors are clearly necessary and sufficient. Thus χ<sub>k</sub>(K<sub>n</sub>) = kn. In a bipartite graph, every vertex in one part can get the same set of k colors, and every vertex in the other part can get the same set of k colors (a disjoint set from the colors assigned to the vertices in the first part). Therefore 2k colors are sufficient, and clearly 2k colors are required if there is at least one edge. Let us now look at the specific graphs.

[原题](dm-10-8.md#b120)

<a id="b28"></a>

<strong>a)</strong> For this complete graph situation we have k = 2 and n = 3, so 2·3 = 6 colors are necessary and sufficient.

<a id="b29"></a>

<strong>b)</strong> As in part (a), the answer is kn, which here is 2 · 4 = 8.

<a id="b30"></a>

<strong>c)</strong> Call the vertex in the middle of the wheel m, and call the vertices around the rim, in order, a, b, c, and d. Since m, a, and b form a triangle, we need at least 6 colors. Assign colors 1 and 2 to m, 3 and 4 to a, and 5 and 6 to b. Then we can also assign 3 and 4 to c, and 5 and 6 to d, completing a 2-tuple coloring with 6 colors. Therefore χ<sub>2</sub>(W<sub>4</sub>) = 6.

<a id="b31"></a>

<strong>d)</strong> First we show that 4 colors are not sufficient. If we had only colors 1 through 4, then as we went around the cycle we would have to assign, say, 1 and 2 to the first vertex, 3 and 4 to the second, 1 and 2 to the third, and 3 and 4 to the fourth. This gives us no colors for the final vertex. To see that 5 colors are sufficient, we simply give the coloring: In order around the cycle the colors are {1, 2}, {3, 4}, {1, 5}, {2, 4}, and {3, 5}. Therefore χ<sub>2</sub>(C<sub>5</sub>) = 5.

<a id="b32"></a>

<strong>e)</strong> By our general result on bipartite graphs, the answer is 2k = 2 · 2 = 4.

<a id="b33"></a>

<strong>f)</strong> By our general result on complete graphs, the answer is kn = 3 · 5 = 15.

<a id="b34"></a>

<strong>g)</strong> We claim that the answer is 8. To see that eight colors suffice, we can color the vertices as follows in order around the cycle: {1, 2, 3}, {4, 5, 6}, {1, 2, 7}, {3, 6, 8}, and {4, 5, 7}. Showing that seven colors are not sufficient is harder. Assume that a coloring with seven colors exists. Without loss of generality, color the first vertex {1, 2, 3} and color the second vertex {4, 5, 6}. If the third vertex is colored {1, 2, 3}, then the fourth and fifth vertices would need to use six colors different from 1, 2, and 3, for a total of nine colors. Therefore without loss of generality, assume that the third vertex is colored {1, 2, 7}. But now the other two vertices cannot have colors 1 or 2, and they must have six different colors, so eight colors would be required in all. This is a contradiction, so there is in fact no coloring with just seven colors.

<a id="b35"></a>

<strong>h)</strong> By our general result on bipartite graphs, the answer is 2k = 2 · 3 = 6.

<a id="b36"></a>

<strong>38.</strong> As we observed in the solution to Exercise 36, the answer is 2k if G has at least one edge (and it is clearly k if G has no edges, since every vertex can get the same colors).

[原题](dm-10-8.md#b134)

<a id="b37"></a>

<strong>40.</strong> We use induction on the number of vertices of the graph. Every graph with six or fewer vertices can be colored with six or fewer colors, since each vertex can get a different color. That takes care of the basis case(s). So we assume that all graphs with k vertices can be 6-colored and consider a graph G with k + 1 vertices. By [Corollary 2](dm-10-7.md#b52) in Section 10.7, G has a vertex v with degree at most 5. Remove v to form the graph G<sup>′</sup>. Since G<sup>′</sup> has only k vertices, we 6-color it by the inductive hypothesis. Now we can 6-color G by assigning to v a color not used by any of its five or fewer neighbors. This completes the inductive step, and the theorem is proved.

[原题](dm-10-8.md#b136)

<a id="b38"></a>

<strong>42.</strong> Clearly any convex polygon can be guarded by one guard, because every vertex sees all points on or inside the polygon. This takes care of triangles and convex quadrilaterals (n = 3 and some of n = 4). It is also clear that for a nonconvex quadrilateral, a guard placed at the vertex with the reflex angle can see all points on or inside the polygon. This completes the proof that g(3) = g(4) = 1.

[原题](dm-10-8.md#b139)

<a id="b39"></a>

<strong>44.</strong> By [Lemma 1](dm-5-2.md#b69) in [Section 5.2](dm-5-2.md) every hexagon has an interior diagonal, which will divide the hexagon into two polygons, each with fewer than six sides (either two quadrilaterals or one triangle and one pentagon). By Exercises 42 and 43, one guard suffices for each, so g(6) ≤ 2. By Exercise 45, we also know that g(6) ≥ 2. Therefore g(6) = 2.

[原题](dm-10-8.md#b141)

<a id="b40"></a>

<strong>46.</strong> By [Theorem 1](dm-5-2.md#b67) in [Section 5.2](dm-5-2.md), we can triangulate the polygon. We claim that it is possible to color the vertices of the triangulated polygon using three colors so that no two adjacent vertices have the same color. We prove this by induction. The basis step (n = 3) is trivial. Assume the inductive hypothesis that every triangulated polygon with k vertices can be 3-colored, and consider a triangulated polygon with k + 1 vertices. By [Exercise 23](dm-5-2.md#b137) in [Section 5.2](dm-5-2.md), one of the triangles in the triangulation has two sides that were sides of the original polygon. If we remove those two sides and their common vertex, the result is a triangulated polygon with k vertices. By the inductive hypothesis, we can 3-color its vertices. Now put the removed edges and vertex back. The vertex is adjacent to only two other vertices, so we can extend the coloring to it by assigning it the color not used by those vertices. This completes the proof of our claim. Now some color must be used no more than n/3 times; if not, then every color would be used more than n/3 times, and that would account for more than 3 · n/3 = n vertices. (This argument is in the spirit of the pigeonhole principle.) Say that red is the color used least in our coloring. Then there are at most n/3 vertices colored red, and since this is an integer, there are at most ⌊n/3⌋ vertices colored red. Put guards at all these vertices. Since each triangle must have its vertices colored with three different colors, there is a guard who can see all points on or in the interior of each triangle in the triangulation. But this is all the points on or in the interior of the polygon, and our proof is complete. Combining this with Exercise 45, we have proved that g(n) = ⌊n/3⌋.

[原题](dm-10-8.md#b144)
