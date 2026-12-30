# Supplementary Exercises for Chapter 10

原版第 32–37 页 · [中文](../zh/dm-sup-10-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> A graph must be nonempty, so the subgraph can have 1, 2, or 3 vertices. If it has 1 vertex, then it has no edges, so there is clearly just one possibility, K<sub>1</sub>. If the subgraph has 2 vertices, then it can have no edges or the one edge joining these two vertices; this gives 2 subgraphs. Finally, if all three vertices are in the subgraph, then the graph can contain no edges, one edge (and we get isomorphic graphs, no matter which edge is used), two edges (ditto), or all three edges. This gives 4 different subgraphs with 3 vertices. Therefore the answer is 1 + 2 + 4 = 7.

[原题](dm-10-review.md#b126)

<a id="b1"></a>

<strong>4.</strong> Each vertex in the first graph has degree 4. This statement is not true for the second graph. Therefore the graphs cannot be isomorphic. (In fact, the number of edges is different.)

[原题](dm-10-review.md#b130)

<a id="b2"></a>

<strong>6.</strong> We draw these graphs by putting the points in each part close together in clumps, and joining all vertices in different clumps.

[原题](dm-10-review.md#b135)

<a id="b3"></a>

![Diagram · Supplementary Exercises for Chapter 10 · p. 32](../../assets/dm-sup/14-032-001.svg)

<a id="b4"></a>

<strong>8. a)</strong> The statement is true, and we can prove it using the pigeonhole principle. Suppose that the graph has n vertices. The degrees have to be numbers from 0 to n − 1, inclusive, a total of n possibilities. Now if there is a vertex of degree n − 1, then it is adjacent to every other vertex, and hence there can be no vertex of degree 0. Thus not all n of the possible degrees can be used. Therefore by the pigeonhole principle, some degree must occur twice.

[原题](dm-10-review.md#b140)

<a id="b5"></a>

<strong>b)</strong> The statement is false for multigraphs. As a simple example, let the multigraph have three vertices a, b, and c. Let there be one edge between a and b, and two edges between b and c. Then it is easy to see that the degrees of the vertices are 1, 3, and 2.

<a id="b6"></a>

<strong>10. a)</strong> Every vertex adjacent to v has one or more edges joining it to v, so there are at least as many edges (which is what deg(v) counts) as neighbors (which is what |N(v)| counts). Note that loops are not a problem here, because each loop at v contributes 2 to deg(v) and all the loops combined contribute only 1 to |N(v)|.

[原题](dm-10-review.md#b144)

<a id="b7"></a>

<strong>b)</strong> If G is a simple graph, then there are no loops and no parallel edges (multiple edges connecting the same pair of vertices). This means that for each v there is a one-to-one correspondence between the edges incident to v (which is what deg(v) counts) and the vertices adjacent to v (which is what |N(v)| counts): Edge vw corresponds to vertex w.

<a id="b8"></a>

<strong>12.</strong> Set up a bipartite graph model for the SDR problem. The vertices in V<sub>1</sub> are S<sub>1</sub>, S<sub>2</sub>, . . . , S<sub>n</sub>, and the vertices in V<sub>2</sub> are the elements of S. There is an edge between S<sub>i</sub> and each element of S<sub>i</sub>. An SDR is then a complete matching from V<sub>1</sub> to V<sub>2</sub>. The condition $\bigl|\bigcup _{i\in I}S_i\bigr|\ge |I|$ is exactly the condition in Hall’s marriage theorem.

[原题](dm-10-review.md#b149)

<a id="b9"></a>

<strong>14.</strong> Let I = {1, 2, 4, 7}. Then $\bigl|\bigcup _{i\in I}S_i\bigr|=|\{a,b,c\}|=3$, but |I| = 4, violating the necessary (and sufficient) condition given in Exercise 12.

[原题](dm-10-review.md#b152)

<a id="b10"></a>

<strong>16. a)</strong> Since every pair of neighbors of any given vertex are adjacent, the desired probability is 1. Another way to see this, using the formula from Exercise 15, is that the number of triangles in K<sub>7</sub> is C(7, 3) = 35, the number of paths of length 2 in K<sub>7</sub> is P(7, 3) = 210, and 6 · 35/210 = 1.

[原题](dm-10-review.md#b155)

<a id="b11"></a>

<strong>b)</strong> There are no triangles in K<sub>1,8</sub>, so the probability is 0.

<a id="b12"></a>

<strong>c)</strong> There are no triangles in K<sub>4,4</sub>, so the probability is 0.

<a id="b13"></a>

<strong>d)</strong> There are no triangles in C<sub>7</sub>, so the probability is 0.

<a id="b14"></a>

<strong>e)</strong> We use the result from Exercise 15, more generally computing the clustering coefficient of W<sub>n</sub>. There are n triangles in W<sub>n</sub>. Paths of length 2 can go around the cycle (n · 2 of this type), can start with an edge of the cycle and then go to the center (n · 2 of this type), start at a vertex on the cycle, go to the center, and come out along another spoke (n · (n − 1) of this type), or start at the center (n · 2 of this type). This gives a total of n<sup>2</sup> + 5n paths of length 2. Therefore the clustering coefficient is 6n/(n<sup>2</sup> + 5n) = 6/(n + 5). For n = 7 the numerical value is 1/2.

<a id="b15"></a>

<strong>f)</strong> There are no triangles in Q<sub>4</sub>, so the probability is 0.

<a id="b16"></a>

<strong>18. a)</strong> One would expect this to be rather large, since all the actors appearing together in a movie form very large complete subgraphs. One of the first studies of this phenomenon, reported in Duncan J. Watts and Steven H. Strogatz, “Collective dynamics of ‘small-world’ networks,” <em>Nature</em> <strong>393</strong> (1998) 440–442, using a somewhat different definition of clustering coefficient, found a value of 0.79. Another study (M. E. J. Newman, “The structure and function of complex networks,” <em>SIAM Review</em> <strong>45</strong> (2003) 167–256) found the clustering coefficient of the Hollywood graph to be 0.20.

[原题](dm-10-review.md#b162)

<a id="b17"></a>

<strong>b)</strong> It reasonable to expect that the likelihood that two people who are Facebook friends of the same person are also Facebook friends is reasonably large. That is, it is reasonable to expect that this likelihood is not close to zero. In fact, one study found that it is approximately 0.16—about one out of six pairs of your Facebook friends are also Facebook friends.

<a id="b18"></a>

<strong>c)</strong> The probability that two people who have each written a paper with a third person have written a paper with each other should not be close to zero. Two people who have written papers with the same third person may even have been co-authors with this third person on the same paper. If not, they may work on the same research problems and know each other (maybe they are at the same institution), because they have a common co-author, and also may be doing active research at the same time, all making it more likely than it would be otherwise that they have been co-authors. According to the Erdős Number Project website (`www.oakland.edu/enp`), for the entire mathematics collaboration graph, this value is 0.14. Restricting this to graph theory researchers would probably increase the value.

<a id="b19"></a>

<strong>d)</strong> One would need some specialized knowledge of biology to have an informed opinion about this graph. Research shows that the protein interaction graph for a human cell has a large number of nodes, each representing a different protein, and the likelihood that two proteins that each interact with a third protein interact themselves is quite small. However, the clustering coefficient for the subgraph representing a particular functional module in the cell is generally larger. One paper on the web shows values ranging from 0.01 to 0.43, depending on the data used.

<a id="b20"></a>

<strong>e)</strong> One might expect this to be low, because routers that are linked to a common third router would not need to be linked to each other for efficient communication. According to M. E. J. Newman, <em>Networks, An</em> <em>Introduction</em> (Oxford University Press, 2010), the clustering coefficient of the Internet (at the autonomous system level) has been found to be about 0.01. In this book the author mentions that clustering coefficients for technology and biological networks are often small, as opposed to social networks, where these coefficients are often reasonably large. In particular, the latter are around 0.1 or larger and the former are around 0.01 or smaller.

<a id="b21"></a>

<strong>20.</strong> Some staring at the graph convinces us that there are no K<sub>6</sub>’s. There is one K<sub>5</sub>, namely the clique ceghi. There are two K<sub>4</sub>’s not contained in this K<sub>5</sub>, which therefore are cliques: abce, and cdeg. All the K<sub>3</sub>’s not contained in any of the cliques listed so far are also cliques. We find only aef and efg. All the edges are in at least one of the cliques listed so far (and there are no isolated vertices), so we are done.

[原题](dm-10-review.md#b166)

<a id="b22"></a>

<strong>22.</strong> Since e is adjacent to every other vertex, the (unique) minimum dominating set is {e}.

[原题](dm-10-review.md#b171)

<a id="b23"></a>

<strong>24.</strong> It is easy to check that the set {c, e, j, l} is dominating. We must show that no set with only three vertices is dominating. Suppose that there were such a set. First suppose that the vertex f is to be included. Then at least two more vertices are needed to take care of vertices a and i, unless vertex e is chosen. If vertex e is not chosen, therefore, the dominating set must have more than three vertices, since no pair of vertices covering a and i can cover d, for instance. On the other hand, if e is chosen, then since no single vertex covers c and l, again at least four vertices are required. Thus we may assume that f (and by symmetry g as well) is not in the dominating set with only three elements. This means that we need to find three vertices from the 10-cycle a, b, c, d, h, l, k, j, i, e, a that cover all ten of these vertices. This is impossible, since each vertex covers only three, and 3 · 3 &lt; 10. Therefore we conclude that there is no dominating set with only three vertices.

[原题](dm-10-review.md#b175)

<a id="b24"></a>

<strong>26.</strong> If G is the graph representing the n × n chessboard, then a minimum dominating set for G corresponds exactly to a set of squares on which we may place the minimum number of queens to control the board.

[原题](dm-10-review.md#b182)

<a id="b25"></a>

<strong>28.</strong> This isomorphism need not hold. For the simplest counterexample, let G<sub>1</sub>, G<sub>2</sub>, and H<sub>1</sub> each be the graph consisting of the single vertex v, and let H<sub>2</sub> be the graph consisting of the single vertex w. Then of course G<sub>1</sub> and H<sub>1</sub> are isomorphic, as are G<sub>2</sub> and H<sub>2</sub>. But G<sub>1</sub> ∪ G<sub>2</sub> is a graph with one vertex, and H<sub>1</sub> ∪ H<sub>2</sub> is a graph with two vertices.

[原题](dm-10-review.md#b187)

<a id="b26"></a>

<strong>30.</strong> Since a 1 in the adjacency matrix indicates the presence of an edge and a 0 the absence of an edge, to obtain the adjacency matrix for G̅ we change each 1 in the adjacency matrix for G to a 0, and we change each 0 not on the main diagonal to a 1 (we do not want to introduce loops).

[原题](dm-10-review.md#b195)

<a id="b27"></a>

<strong>32. a)</strong> If no degree is greater than 2, then the graph must consist either of the 5-cycle or a path with no vertices repeated. Therefore there are just two graphs.

[原题](dm-10-review.md#b197)

<a id="b28"></a>

<strong>b)</strong> Certainly every graph besides K<sub>5</sub> that contains K<sub>4</sub> as a subgraph will have chromatic number 4. There are 3 such graphs, since the vertex not in “the” K<sub>4</sub> can be adjacent to one, two or three of the other four vertices. A little further trial and error will convince one that there are no other graphs meeting these conditions, so the answer is 3.

<a id="b29"></a>

<strong>c)</strong> Since every proper subgraph of K<sub>5</sub> is planar, there is only one such graph, namely K<sub>5</sub>.

<a id="b30"></a>

<strong>34.</strong> This follows from the transitivity of the “is isomorphic to” relation and [Exercise 71](dm-10-3.md#b259) in [Section 10.3](dm-10-3.md). If G is self-converse, then G is isomorphic to G<sup>c</sup>. Since H is isomorphic to G, H<sup>c</sup> is also isomorphic to G<sup>c</sup>. Stringing together these isomorphisms, we see that H is isomorphic to H<sup>c</sup>, as desired.

[原题](dm-10-review.md#b207)

<a id="b31"></a>

<strong>36.</strong> This graph is not orientable because of the cut edge {c, d}, exactly as in Exercise 35.

[原题](dm-10-review.md#b211)

<a id="b32"></a>

<strong>38.</strong> Since we need the city to be strongly connected, we need to find an orientation of the undirected graph representing the city’s streets, where the edges represent streets and the vertices represent intersections.

[原题](dm-10-review.md#b215)

<a id="b33"></a>

<strong>40.</strong> There are C(n, 2) = n(n − 1)/2 edges in a tournament. We must decide how to orient each one, and there are 2 ways to do this for each edge. Therefore the answer is 2<sup>n(n−1)/2</sup>. Note that we have not answered the question of how many nonisomorphic tournaments there are—that is much harder.

[原题](dm-10-review.md#b218)

<a id="b34"></a>

<strong>42.</strong> We proceed by induction on n, the number of vertices in the tournament. The base case is n = 2, and the single edge is the Hamilton path. Now let G be a tournament with n + 1 vertices. Delete one vertex, say v, and find (by the inductive hypothesis) a Hamilton path v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>n</sub> in the tournament that remains. Now if (v<sub>n</sub>, v) is an edge of G, then we have the Hamilton path v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>n</sub>, v; similarly if (v, v<sub>1</sub>) is an edge of G, then we have the Hamilton path v, v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>n</sub>. Otherwise, there must exist a smallest i such that (v<sub>i</sub>, v) and (v, v<sub>i+1</sub>) are edges of G. We can then splice v into the previous path to obtain the Hamilton path v<sub>1</sub>, v<sub>2</sub>, . . . , v<sub>i</sub>, v, v<sub>i+1</sub>, . . . , v<sub>n</sub>.

[原题](dm-10-review.md#b220)

<a id="b35"></a>

<strong>44.</strong> Because κ(G) is less than or equal to the minimum degree of the vertices, we know that the minimum degree here is at least k. This means that the sum of the degrees is at least kn, so the number of edges, by the handshaking theorem, is at least kn/2. Since this value must be an integer, it is at least ⌈kn/2⌉.

[原题](dm-10-review.md#b222)

<a id="b36"></a>

<strong>46.</strong> The usual notation for the minimum degree of the vertices of a graph G is δ(G).

[原题](dm-10-review.md#b225)

<a id="b37"></a>

<strong>a)</strong>

$$
\kappa (C_{n}) = \lambda (C_{n}) = \delta (C_{n}) = 2
$$

<a id="b38"></a>

<strong>b)</strong>

$$
\kappa (K_{n}) = \lambda (K_{n}) = \delta (K_{n}) = n - 1
$$

<a id="b39"></a>

<strong>c)</strong> κ(K<sub>r,r</sub>) = λ(K<sub>r,r</sub>) = δ(K<sub>r,r</sub>) = r (See [Exercise 53](dm-10-4.md#b236) in [Section 10.4](dm-10-4.md).)

<a id="b40"></a>

<strong>48.</strong> We follow the hint, arbitrarily pairing the vertices of odd degree and adding an extra edge joining the vertices in each pair. The resulting multigraph has all vertices of even degree, and so it has an Euler circuit. If we delete the new edges, then this circuit is split into k paths. Since no two of the added edges were adjacent, each path is nonempty. The edges and vertices in each of these paths constitute a subgraph, and these subgraphs constitute the desired collection.

[原题](dm-10-review.md#b230)

<a id="b41"></a>

<strong>50.</strong> Dirac’s theorem guarantees that this friendship graph, in which each vertex has degree 4, will have a Hamilton circuit.

[原题](dm-10-review.md#b234)

<a id="b42"></a>

![Diagram · Supplementary Exercises for Chapter 10 · p. 35](../../assets/dm-sup/14-035-001.svg)

<a id="b43"></a>

<strong>52. a)</strong> The diameter is clearly 1, since the maximum distance between two vertices is 1. The radius is also 1, with any vertex serving as the center.

[原题](dm-10-review.md#b242)

<a id="b44"></a>

<strong>b)</strong> The diameter is clearly 2, since vertices in the same part are not adjacent, but no pair of vertices are at a distance greater than 2. Similarly, the radius is 2, with any vertex serving as the center.

<a id="b45"></a>

<strong>c)</strong> Vertices at diagonally opposite corners of the cube are a distance 3 from each other, and this is the worst case, so the diameter is 3. By symmetry we can take any vertex as the center, so it is clear that the radius is also 3.

<a id="b46"></a>

<strong>d)</strong> Vertices at opposite corners of the hexagon are a distance 3 from each other, and this is the worst case, so the diameter is 3. By symmetry we can take any vertex as the center, so it is clear that the radius is also 3. (Despite the appearances in this exercise, it is not always the case that the radius equals the diameter; for example, K<sub>1,n</sub> has radius 1 and diameter 2.)

<a id="b47"></a>

<strong>54.</strong> Suppose that we follow the given circuit through the multigraph, but instead of using edges more than once, we put in a new parallel edge whenever needed. The result is an Euler circuit through a larger multigraph. If we added new parallel edges in only m−1 or fewer places in this process, then we have modified at most 2(m−1) vertex degrees. This means that there are at least 2m−2(m−1) = 2 vertices of odd degree remaining, which is impossible in a multigraph with an Euler circuit. Therefore we must have added new edges in at least m places, which means the circuit must have used at least m edges more than once.

[原题](dm-10-review.md#b249)

<a id="b48"></a>

<strong>56.</strong> We assume that only simple paths are of interest here. There may be no such path, so no such algorithm is possible. If we want an algorithm that looks for such a path and either finds one or determines that none exists, we can proceed as follows. First we use Dijkstra’s algorithm (or some other algorithm) to find a shortest path from a to z (the given vertices). Then for each edge e in that path (one at a time), we delete e from the graph and find a shortest path between a and z in the graph that remains, or determine that no such path exists (again using, say, Dijkstra’s algorithm). The second shortest path from a to z is a path of minimum length among all the paths so found, or does not exist if no such paths are found.

[原题](dm-10-review.md#b251)

<a id="b49"></a>

<strong>58.</strong> If we want a shortest path from a to z that passes through m, then clearly we need to find a shortest path from a to m and a shortest path from m to z, and then concatenate them. Each of these paths can be found using Dijkstra’s algorithm.

[原题](dm-10-review.md#b253)

<a id="b50"></a>

<strong>60. a)</strong> No two vertices are not adjacent, so the independence number is 1.

[原题](dm-10-review.md#b256)

<a id="b51"></a>

<strong>b)</strong> If n is even, then we can take every other vertex as our independent set, so the independence number is n/2. If n is odd, then this does not quite work, but clearly we can take every other vertex except for one vertex. In this case the independence number is (n − 1)/2. We can state this answer succinctly as ⌊n/2⌋.

<a id="b52"></a>

<strong>c)</strong> Since Q<sub>n</sub> is a bipartite graph with 2<sup>n−1</sup> vertices in each part, the independence number is at least 2<sup>n−1</sup> (take one of the parts as the independent set). We prove that there can be no more than this many independent vertices by induction on n. It is trivial for n = 1. Assume the inductive hypothesis, and suppose that there are more than 2<sup>n</sup> independent vertices in Q<sub>n+1</sub>. Recall that Q<sub>n+1</sub> contains two copies of Q<sub>n</sub> in it (with each pair of corresponding points joined by an edge). By the pigeonhole principle, at least one of these Q<sub>n</sub>’s must contain more than 2<sup>n</sup>/2 = 2<sup>n−1</sup> independent vertices. This contradicts the inductive hypothesis. Thus Q<sub>n+1</sub> has only 2<sup>n</sup> independent vertices, as desired.

<a id="b53"></a>

<strong>d)</strong> The independence number is clearly the larger of m and n; the independent set to take is the part with this number of vertices.

<a id="b54"></a>

<strong>62.</strong> In order to prove this statement it is sufficient to find a coloring with n − i + 1 colors. We color the graph as follows. Let S be an independent set with i vertices. Color each vertex of S with color n − i + 1. Color each of the other n − i vertices a different color.

[原题](dm-10-review.md#b262)

<a id="b55"></a>

<strong>64. a)</strong> Obviously adding edges can only help in making the graph connected, so this property is monotone increasing. It is not monotone decreasing, because by removing edges one can disconnect a connected graph.

[原题](dm-10-review.md#b268)

<a id="b56"></a>

<strong>b)</strong> This is dual to part (a); the property is monotone decreasing. To see this, note that removing edges from a nonconnected graph cannot possibly make it connected, while adding edges certainly can.

<a id="b57"></a>

<strong>c)</strong> This property is neither monotone increasing nor monotone decreasing. We need to provide examples to verify this. Consider the graph C<sub>4</sub>, a square. It has an Euler circuit. However, if we add one edge or remove one edge, then the resulting graph will no longer have an Euler circuit.

<a id="b58"></a>

<strong>d)</strong> This property is monotone increasing (since the extra edges do not interfere with the Hamilton circuit already there) but not monotone decreasing (e.g., start with a cycle).

<a id="b59"></a>

<strong>e)</strong> This property is monotone decreasing. If a graph can be drawn in the plane, then clearly each of its subgraphs can also be drawn in the plane (just get out your eraser!). The property is not monotone increasing; for example, adding the missing edge to the complete graph on five vertices minus an edge changes the graph from being planar to being nonplanar.

<a id="b60"></a>

<strong>f)</strong> This property is neither monotone increasing nor monotone decreasing. It is easy to find examples in which adding edges increases the chromatic number and removing them decreases it (e.g., start with C<sub>5</sub>).

<a id="b61"></a>

<strong>g)</strong> As in part (f), adding edges can easily decrease the radius and removing them can easily increase it, so this property is neither monotone increasing nor monotone decreasing. For example, C<sub>7</sub> has radius three, but adding enough edges to make K<sub>7</sub> reduces the radius to 1, and removing enough edges to disconnect the graph renders the radius infinite.

<a id="b62"></a>

<strong>h)</strong> As in part (g), this is neither monotone increasing nor monotone decreasing.

<a id="b63"></a>

<strong>66.</strong> Suppose that G is a graph on n vertices randomly generated using edge probability p, and G<sup>′</sup> is a graph on n vertices randomly generated using edge probability p<sup>′</sup>, where p &lt; p<sup>′</sup>. Recall that this means that for G we go through all pairs of vertices and independently put an edge between them with probability p; and similarly for G<sup>′</sup>. We must show that G is no more likely to have property P than G<sup>′</sup> is. To see this, we will imagine a different way of forming G. First we generate a random graph G<sup>′</sup> using edge probability p<sup>′</sup>; then we go through the edges that are present, and independently erase each of them with probability 1 − (p/p<sup>′</sup>). Clearly, for an edge to end up in G, it must first get generated and then not get erased, which has probability p<sup>′</sup> · (p/p<sup>′</sup>) = p; therefore this is a valid way to generate G. Now whenever G has property P, then so does G<sup>′</sup>, since P is monotone increasing. Thus the probability that G has property P is no greater than the probability that G<sup>′</sup> does; in fact it will usually be less, since once a G<sup>′</sup> having property P is generated, it is possible that it will lose the property as edges are erased.

[原题](dm-10-review.md#b278)
