# Supplementary Exercises for Chapter 11

原版第 20–24 页 · [中文](../zh/dm-sup-11-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> There are 20 such trees. We can organize our count by the height of the tree. There is just 1 rooted tree on 6 vertices with height 5. If the height is 4 (so that there is a path from the root containing 5 vertices), then there are 4 choices as to where to attach the sixth vertex. If the height is 3, fix a path of length three from the root. Two more vertices need to be added. If they are both attached directly to the original path, then there are C(3 + 2 − 1, 2) = 6 ways to attach them (since there are three possible points of attachment). On the other hand if they form a path of length 2 from their point of attachment, then there are 2 choices. Next suppose the height is 2. If there are not two disjoint paths of length 2 from the root, then there are 4 ways that the other 3 vertices can be attached to a given path of length 2 from the root (0, 1, 2, or 3 of them can be attached to the root). If there are two disjoint paths, then there are 2 choices for the sixth vertex. Finally, there is 1 tree of height 1. Thus we have 1 + 4 + 6 + 2 + 4 + 2 + 1 = 20 trees in all.

[原题](dm-11-review.md#b90)

<a id="b1"></a>

<strong>4.</strong> We know that the sum of the degrees must be 2(n − 1). The n − 1 pendant vertices account for n − 1 in this sum, so the degree of the other vertex must be n − 1. This vertex is one part of K<sub>1,n−1</sub>, therefore, and the pendant vertices are the other part.

[原题](dm-11-review.md#b92)

<a id="b2"></a>

<strong>6.</strong> We prove this by induction on n. The problem is trivial if n ≤ 2, so assume that the inductive hypothesis holds and let n ≥ 3. First note that at least one of the positive integers d<sub>i</sub> must equal 1, since the sum of n numbers each greater than or equal to 2 is greater than or equal to 2n. Without loss of generality assume that d<sub>n</sub> = 1. Now it is impossible for all the remaining d<sub>i</sub>’s to equal 1, since 2n−2 &gt; n (we are assuming that n &gt; 2); without loss of generality assume that d<sub>1</sub> &gt; 1. Now apply the inductive hypothesis to the sequence d<sub>1</sub> − 1, d<sub>2</sub>, d<sub>3</sub>, . . . , d<sub>n−1</sub>. There is a tree with these degrees. Add an edge from the vertex with degree d<sub>1</sub> − 1 to a new vertex, and we have the desired tree with degrees d<sub>1</sub>, d<sub>2</sub>, . . . , d<sub>n</sub>.

[原题](dm-11-review.md#b94)

<a id="b3"></a>

<strong>8.</strong> We consider the tree as a rooted tree. One part is the set of vertices at even-numbered levels, and the other part is the set of vertices at odd-numbered levels.

[原题](dm-11-review.md#b96)

<a id="b4"></a>

<strong>10.</strong> The following pictures show some B-trees with the desired height and degree. The root must have either 2 or 3 children, and the other internal vertices must have between 2 and 4 children, inclusive. Note that our first example is a complete binary tree.

[原题](dm-11-review.md#b99)

<a id="b5"></a>

![Diagram · Supplementary Exercises for Chapter 11 · p. 21](../../assets/dm-sup/15-021-001.svg)

<a id="b6"></a>

<strong>12.</strong> The lower bound for the height of a B-tree of degree k with n leaves comes from the upper bound for the number of leaves in a B-tree of degree k with height h, obtained in Exercise 11. Since there we found that n ≤ k<sup>h</sup>, we have h ≥ log<sub>k</sub> n. The upper bound for the height of a B-tree of degree k with n leaves comes from the lower bound for the number of leaves in a B-tree of degree k with height h, obtained in Exercise 11. Since there we found that n ≥ 2⌈k/2⌉<sup>h−1</sup>, we have h ≤ 1 + log<sub>⌈k/2⌉</sub>(n/2).

[原题](dm-11-review.md#b101)

<a id="b7"></a>

<strong>14.</strong> Since B<sub>k+1</sub> is formed from two copies of B<sub>k</sub>, the number of vertices doubles as k increases by 1. Since B<sub>0</sub> had 1 = 2<sup>0</sup> vertices, it follows by induction that B<sub>k</sub> has 2<sup>k</sup> vertices.

[原题](dm-11-review.md#b106)

<a id="b8"></a>

<strong>16.</strong> Looking at the pictures for B<sub>k</sub> leads one to conjecture that the number of vertices at depth j is C(k, j). For example, in B<sub>4</sub> the number of vertices at the various levels form the sequence 1, 4, 6, 4, 1, which are exactly C(4, 0), C(4, 1), C(4, 2), C(4, 3), C(4, 4). To prove this by mathematical induction (the basis step being trivial), note that by the way B<sub>k+1</sub> is constructed, the number of vertices at level j + 1 in B<sub>k+1</sub> is the sum of the number of vertices at level j + 1 in B<sub>k</sub> and the number of vertices at level j in B<sub>k</sub>. By the inductive hypothesis this is C(k, j + 1) + C(k, j), which equals C(k + 1, j + 1) as desired, by Pascal’s identity. This holds for j = k as well, and at the 0<sup>th</sup> level, too, there is clearly just one vertex.

[原题](dm-11-review.md#b108)

<a id="b9"></a>

<strong>18.</strong> Our inductive hypothesis is that the root and the left-most child of the root of B<sub>k</sub> have degree k and every other vertex has degree less than k. This is certainly true for B<sub>0</sub> and B<sub>1</sub>. Consider B<sub>k+1</sub>. By Exercise 17, its root has degree k + 1, as desired. The left-most child of the root is the root of a B<sub>k</sub>, which had degree k, and we have added one edge to connect it to the root of B<sub>k+1</sub>, so its degree is now k + 1, as desired. Every other vertex of B<sub>k+1</sub> has the same degree it had in B<sub>k</sub>, which was at most k by the inductive hypothesis, and our proof is complete.

[原题](dm-11-review.md#b110)

<a id="b10"></a>

<strong>20.</strong> That an S<sub>k</sub>-tree has 2<sup>k</sup> vertices is clear by induction, since an S<sub>k</sub>-tree has twice as many vertices as an S<sub>k−1</sub>-tree and an S<sub>0</sub>-tree has 2<sup>0</sup> = 1 vertex. Also by induction we see that there is a unique vertex at level k, since there was a unique vertex at level k − 1 in the S<sub>k−1</sub>-tree whose root was made a child of the root of the other S<sub>k−1</sub>-tree in the construction of the S<sub>k</sub>-tree.

[原题](dm-11-review.md#b113)

<a id="b11"></a>

<strong>22.</strong> The level order in each case is the alphabetical order in which the vertices are labeled.

[原题](dm-11-review.md#b116)

<a id="b12"></a>

<strong>24.</strong> Given the set of universal addresses, we need to check two things. First we need to be sure that no address in our list is the address of an internal vertex. This we can accomplish by checking that no address in our list is a prefix of another address in our list. (Also of course, if the list contains 0, then it must contain no other addresses.) Second we need to make sure that all the internal vertices have a leaf as a descendant. To check this, for each address a<sub>1</sub>.a<sub>2</sub>. · · · .a<sub>r</sub> in the list, and for each i from 1 to r, inclusive, and for each b with 1 ≤ b &lt; a<sub>i</sub>, we check that there is an address in the list with prefix a<sub>1</sub>.a<sub>2</sub>. · · · .a<sub>i−1</sub>.b.

[原题](dm-11-review.md#b118)

<a id="b13"></a>

<strong>26.</strong> We assume that the graph in question is connected. (If it is not, then the statement is vacuously true.) If we remove all the edges of a cut set, the resulting graph cannot still be connected. If the resulting graph contained all the edges of a spanning tree, then it would be connected. Therefore there must be at least one edge of the spanning tree in the cut set.

[原题](dm-11-review.md#b121)

<a id="b14"></a>

<strong>28.</strong> A tree is necessarily a cactus, since no edge is in any simple circuit at all.

[原题](dm-11-review.md#b125)

<a id="b15"></a>

<strong>30.</strong> Suppose G is not a cactus; we will show that G contains a very simple circuit with an even number of edges (see the solution to Exercise 27 for the definition of “very simple circuit”). Suppose instead, then, that every very simple circuit of G contains an odd number of edges. Since G is not a cactus, we can find an edge e = {u, v} that is in two different very simple circuits. By simplifying the second circuit if necessary, we can assume that the situation is as pictured here, where x might be u and y might be v. Since the circuits u, P<sub>3</sub>, x, P<sub>1</sub>, y, P<sub>4</sub>, v, e, u and u, P<sub>3</sub>, x, P<sub>2</sub>, y, P<sub>4</sub>, v, e, u are both odd, the paths P<sub>1</sub> and P<sub>2</sub> have to have the same parity. Therefore the very simple circuit consisting of P<sub>1</sub> followed by P<sub>2</sub> backwards has even length, as desired.

[原题](dm-11-review.md#b127)

<a id="b16"></a>

![Diagram · Supplementary Exercises for Chapter 11 · p. 22](../../assets/dm-sup/15-022-001.svg)

<a id="b17"></a>

<strong>32.</strong> The only spanning tree here is the graph itself, and vertex i has degree greater than 3. Thus there is no degree-constrained spanning tree where each vertex has degree less than or equal to 3.

[原题](dm-11-review.md#b131)

<a id="b18"></a>

<strong>34.</strong> Such a tree must be a path (since it is connected and has no vertices of degree greater than 2), and since it includes every vertex in the graph, it is a Hamilton path.

[原题](dm-11-review.md#b135)

<a id="b19"></a>

<strong>36.</strong> The graphs in the first three parts are caterpillars, since every vertex is either in the horizontal path of length 3 or adjacent to a vertex in this path. In part (d) it is clear that there is no path that can serve as the “spine” of the caterpillar.

[原题](dm-11-review.md#b139)

<a id="b20"></a>

<strong>38. a)</strong> We can gracefully label the vertices in the path in the following manner. Suppose there are n vertices. We label every other vertex, starting with the first, with the numbers 1, 2, . . . , ⌈n/2⌉; we number the remaining vertices, in the same order, with n, n−1, . . . , ⌈n/2⌉ + 1. For example, if n = 7, then the vertices are labeled 1, 7, 2, 6, 3, 5, 4. The successive differences are then easily seen to be n − 1, n − 2, . . . , 2, 1, as desired.

[原题](dm-11-review.md#b141)

<a id="b21"></a>

<strong>b)</strong> We extend the idea in the solution to part (a), allowing for labeling the “feet” as well as the “spine” of the caterpillar. We can assume that the first and last vertices in the spine have no feet. First we label the vertex at the beginning of the spine 1, and, as above, label the vertex adjacent to it n. If there are some feet at this vertex, then we label them 2, 3, . . . , k (where the number of feet there is k − 1). Then we label the next vertex on the spine with the smallest available number—either 2 or k + 1 (if there were feet that needed labeling). If this vertex has feet, then we label them n − 1, n − 2, and so on. The largest available number is then used for the label of the next vertex on the spine. We continue in this manner until we have labeled the entire caterpillar. It is clear that the labeling is graceful. See the example below.

<a id="b22"></a>

![Diagram · Supplementary Exercises for Chapter 11 · p. 23](../../assets/dm-sup/15-023-001.svg)

<a id="b23"></a>

<strong>40.</strong> By [Exercise 52](dm-11-4.md#b190) in [Section 11.4](dm-11-4.md), we can number the vertices while doing depth-first search in order of their finishing. It follows from the solution given there that this order corresponds to postorder in the spanning tree. We claim that the opposite order of these numbers gives a topological sort of the vertices in the graph. We must show that there is no directed edge uv such that u’s number in this process is less than v’s number (prior to reversing the order). Clearly this is true if uv is a tree edge, since the numbers of all of a vertex’s descendants are less than the number of that vertex. By [Exercise 60](dm-11-4.md#b200) in [Section 11.4](dm-11-4.md), there are no back edges in our acyclic digraph. By [Exercise 51](dm-11-4.md#b189) in [Section 11.4](dm-11-4.md), if uv is a forward edge, then it connects a vertex to a descendant, so the number of u exceeds the number of v, and that is consistent with our given partial order. And if uv is a cross edge, then v is in a previously visited subtree, so the number on v is less than the number on u, again consistent with the given partial order.

[原题](dm-11-review.md#b146)

<a id="b24"></a>

<strong>42.</strong> We form a graph whose vertices are the allowable positions of the people and boat. Each vertex, then, contains the information as to which of the six people and the boat are on, say, the near bank (the remaining people and/or boat are on the far bank). If we label the people X, Y, Z, x, y, z (the husbands in upper case letters and the wives in the corresponding lower case letters) and the boat B, then the initial position is XY ZxyzB and the desired final position is the empty set. Two vertices are joined by an edge if it is possible to obtain one position from the other with one legal boat ride (where “legal” means of course that the rules of the puzzle are not violated—that no man is left alone with a woman other than his wife, and that the boat crosses the river only with one or two people in it). For example, the vertex Y Zyz is adjacent to the vertex XY ZxyzB, since the married couple Xx can travel to the opposite bank in the boat. Our task is to find a path in this graph from the initial position to the desired final position. Dijkstra’s algorithm could be used to find such a path. The graph is too large to draw here, but with this notation (and arrows for readability), one path is XY ZxyzB → Y Zyz → Y ZxyzB → Y Zy → Y ZyzB → Zz → ZyzB → Z → ZzB → ∅.

[原题](dm-11-review.md#b148)

<a id="b25"></a>

<strong>44.</strong> We assume that what is being asked for here is not “a minimum spanning tree of the graph that also happens to satisfy the degree constraint” but rather “a tree of minimum weight among all spanning trees that satisfy the degree constraint.”

[原题](dm-11-review.md#b150)

<a id="b26"></a>

<strong>a)</strong> Since b is a cut vertex we must include at least one of the two edges {b, c} and {b, d}, and one of the other three edges incident to b. Thus the best we can do is to include edges {b, c} and {a, b}. It is then easy to see that the unique minimum spanning tree with degrees constrained to be at most 2 consists of these two edges, together with {c, d}, {a, f}, and {e, f}.

<a id="b27"></a>

<strong>b)</strong> Obviously we must include edge {a, b}. We cannot include edge {b, g}, because this would force some vertex to have degree greater than 2 in the spanning tree. For a similar reason we cannot include edge {b, d}. A little more thought shows that the minimum spanning tree under these constraints consists of edge {a, b}, together with edges {b, c}, {c, d}, {d, g}, {f, g}, and {e, f}.

<a id="b28"></a>

<strong>46.</strong> The “only if” direction is immediate from the definition of arborescence. To prove the “if” direction, perform a directed depth-first search on G starting at vertex r. Because there is a directed path from r to every v ∈ V, this search will eventually visit every vertex in G and thereby produce a spanning tree of the underlying undirected graph. The directed paths in this tree are the desired paths in the arborescence.

[原题](dm-11-review.md#b155)
