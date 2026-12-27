# 10.2 Graph Terminology and Special Types of Graphs

原版第 3–8 页 · [中文](../zh/dm-sup-10-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> In this pseudograph there are 5 vertices and 13 edges. The degree of vertex a is 6, since in addition to the 4 nonloops incident to a, there is a loop contributing 2 to the degree. The degrees of the other vertices are deg(b) = 6, deg(c) = 6, deg(d) = 5, and deg(e) = 3. There are no pendant or isolated vertices in this pseudograph.

[原题](dm-10-2.md#b172)

<a id="b1"></a>

<strong>4.</strong> For the graph in Exercise 1, the sum is 2 + 4 + 1 + 0 + 2 + 3 = 12 = 2·6; there are 6 edges. For the pseudograph in Exercise 2, the sum is 6 + 6 + 6 + 5 + 3 = 26 = 2·13; there are 13 edges. For the pseudograph in Exercise 3, the sum is 3 + 2 + 4 + 0 + 6 + 0 + 4 + 2 + 3 = 24 = 2 · 12; there are 12 edges.

[原题](dm-10-2.md#b176)

<a id="b2"></a>

<strong>6.</strong> Model this problem by letting the vertices of a graph be the people at the party, with an edge between two people if they shake hands. Then the degree of each vertex is the number of people the person that vertex represents shakes hands with. By Theorem 1, the sum of the degrees is even (it is 2e).

[原题](dm-10-2.md#b178)

<a id="b3"></a>

<strong>8.</strong> In this directed multigraph there are 4 vertices and 8 edges. The degrees are deg<sup>−</sup>(a) = 2, deg<sup>+</sup>(a) = 2, deg<sup>−</sup>(b) = 3, deg<sup>+</sup>(b) = 4, deg<sup>−</sup>(c) = 2, deg<sup>+</sup>(c) = 1, deg<sup>−</sup>(d) = 1, and deg<sup>+</sup>(d) = 1.

[原题](dm-10-2.md#b182)

<a id="b4"></a>

<strong>10.</strong> For Exercise 7 the sum of the in-degrees is 3 + 1 + 2 + 1 = 7, and the sum of the out-degrees is 1 + 2 + 1 + 3 = 7; there are 7 edges. For Exercise 8 the sum of the in-degrees is 2 + 3 + 2 + 1 = 8, and the sum of the out-degrees is 2 + 4 + 1 + 1 = 8; there are 8 edges. For Exercise 9 the sum of the in-degrees is 6 + 1 + 2 + 4 + 0 = 13, and the sum of the out-degrees is 1 + 5 + 5 + 2 + 0 = 13; there are 13 edges.

[原题](dm-10-2.md#b186)

<a id="b5"></a>

<strong>12.</strong> Since there is an edge from a person to each of his or her acquaintances, the degree of v is the number of people v knows. An isolated vertex would be a person who knows no one, and a pendant vertex would be a person who knows just one other person (it is doubtful that there are many, if any, isolated or pendant vertices). If the average degree is 1000, then the average person knows 1000 other people.

[原题](dm-10-2.md#b188)

<a id="b6"></a>

<strong>14.</strong> Since there is an edge from a person to each of the other actors with whom that person has appeared in a movie, the degree of v is the number of other actors with whom that person has appeared. The neighborhood of v is the <em>set</em> of actors with whom v as appeared. An isolated vertex would be a person who has appeared only in movies in which he or she was the only actor, and a pendant vertex would be a person who has appeared with only one other actor in any movie (it is doubtful that there are many, if any, isolated or pendant vertices).

[原题](dm-10-2.md#b190)

<a id="b7"></a>

<strong>16.</strong> Since there is an edge from a page to each page that it links to, the outdegree of a vertex is the number of links on that page, and the in-degree of a vertex is the number of other pages that have a link to it.

[原题](dm-10-2.md#b192)

<a id="b8"></a>

<strong>18.</strong> This is essentially the same as [Exercise 42](dm-6-2.md#b120) in [Section 6.2](dm-6-2.md), where the graph models the “know each other” relation on the people at the party. See the solution given for that exercise. The number of people a person knows is the degree of the corresponding vertex in the graph.

[原题](dm-10-2.md#b194)

<a id="b9"></a>

<strong>20. a)</strong> This graph has 7 vertices, with an edge joining each pair of distinct vertices.

[原题](dm-10-2.md#b196)

<a id="b10"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 4](../../assets/dm-sup/14-004-001.svg)

<a id="b11"></a>

<strong>b)</strong> This graph is the complete bipartite graph on parts of size 1 and 8; we have put the part of size 1 in the middle.

<a id="b12"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 4](../../assets/dm-sup/14-004-002.svg)

<a id="b13"></a>

<strong>c)</strong> This is the complete bipartite graph with 4 vertices in each part.

<a id="b14"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 4](../../assets/dm-sup/14-004-003.svg)

<a id="b15"></a>

<strong>d)</strong> This is the 7-cycle.

<a id="b16"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 4](../../assets/dm-sup/14-004-004.svg)

<a id="b17"></a>

<strong>e)</strong> The 7-wheel is the 7-cycle with an extra vertex joined to the other 7 vertices. Warning: Some texts call this W<sub>8</sub>, to have the consistent notation that the subscript in the name of a graph should be the number of vertices in that graph.

<a id="b18"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 4](../../assets/dm-sup/14-004-005.svg)

<a id="b19"></a>

<strong>f)</strong> We take two copies of Q<sub>3</sub> and join corresponding vertices.

<a id="b20"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 4](../../assets/dm-sup/14-004-006.svg)

<a id="b21"></a>

<strong>22.</strong> This graph is bipartite, with bipartition {a, c} and {b, d, e}. In fact this is the complete bipartite graph K<sub>2,3</sub>. If this graph were missing the edge between a and d, then it would still be bipartite on the same sets, but not a complete bipartite graph.

[原题](dm-10-2.md#b206)

<a id="b22"></a>

<strong>24.</strong> This is the complete bipartite graph K<sub>2,4</sub>. The vertices in the part of size 2 are c and f, and the vertices in the part of size 4 are a, b, d, and e.

[原题](dm-10-2.md#b210)

<a id="b23"></a>

<strong>26. a)</strong> By the definition given in the text, K<sub>1</sub> does not have enough vertices to be bipartite (the sets in a partition have to be nonempty). Clearly K<sub>2</sub> is bipartite. There is a triangle in K<sub>n</sub> for n &gt; 2, so those complete graphs are not bipartite.

[原题](dm-10-2.md#b214)

<a id="b24"></a>

<strong>b)</strong> First we need n ≥ 3 for C<sub>n</sub> to be defined. If n is even, then C<sub>n</sub> is bipartite, since we can take one part to be every other vertex. If n is odd, then C<sub>n</sub> is not bipartite.

<a id="b25"></a>

<strong>c)</strong> Every wheel contains triangles, so no W<sub>n</sub> is bipartite.

<a id="b26"></a>

<strong>d)</strong> Q<sub>n</sub> is bipartite for all n ≥ 1, since we can divide the vertices into these two classes: those bit strings with an odd number of 1’s, and those bit strings with an even number of 1’s.

<a id="b27"></a>

<strong>28. a)</strong> Following the lead in Example 14, we construct a bipartite graph in which the vertex set consists of two subsets—one for the employees and one for the jobs. Let V<sub>1</sub> = {Zamora, Agraharam, Smith, Chou, Macintyre}, and let V<sub>2</sub> = {planning, publicity, sales, marketing, development, industry relations}. Then the vertex set for our graph is V = V<sub>1</sub> ∪ V<sub>2</sub>. Given the list of capabilities in the exercise, we must include precisely the following edges in our graph: {Zamora, planning}, {Zamora, sales}, {Zamora, marketing}, {Zamora, industry relations}, {Agraharam, planning}, {Agraharam, development}, {Smith, publicity}, {Smith, sales}, {Smith, industry relations}, {Chou, planning}, {Chou, sales}, {Chou, industry relations}, {Macintyre, planning}, {Macintyre, publicity}, {Macintyre, sales}, {Macintyre, industry relations}.

[原题](dm-10-2.md#b223)

<a id="b28"></a>

<strong>b)</strong> Many assignments are possible. If we take it as an implicit assumption that there will be no more than one employee assigned to the same job, then we want a maximum matching for this graph. So we look for five edges in this graph that share no endpoints. A little trial and error gives us, for example, {Zamora, planning}, {Agraharam, development}, {Smith, publicity}, {Chou, sales}, {Macintyre, industry relations}. We assign the employees to the jobs given in this matching.

<a id="b29"></a>

<strong>c)</strong> This is a complete matching from the set of employees to the set of jobs, but not the other way around. It is a maximum matching; because there were only five employees, no matching could have more than five edges.

<a id="b30"></a>

<strong>30. a)</strong> The partite sets are the set of women ({Anna, Barbara, Carol, Diane, Elizabeth}) and the set of men ({Jason, Kevin, Larry, Matt, Nick, Oscar}). We will use first letters for convenience. The given information tells us to have edges AJ , AL, AM , BK , BL, CJ , CN , CO, DJ , DL, DN , DO, EJ, and EM in our graph. We do not put an edge between a woman and a man she is not willing to marry.

[原题](dm-10-2.md#b228)

<a id="b31"></a>

<strong>b)</strong> By trial and error we easily find a matching (it’s not unique), such as AL, BK , CJ , DN, and EM.

<a id="b32"></a>

<strong>c)</strong> This is a complete matching from the women to the men (as well as from the men to the women). A complete matching is always a maximum matching.

<a id="b33"></a>

<strong>32.</strong> We model the tournament as a bipartite graph with the vertices partitioned into the set D of days on which the tournament is held and the set P of players. An edge connects a player with a day when that player plays a match on that day. Since the tournament is round-robin, every player plays on every day, so the graph is the complete bipartite graph K<sub>2n−1,2n</sub>. If A is any subset of days, then |A| ≤ |D| = 2n − 1, and since the graph is complete, N(A) = P, so |N(A)| = |P| = 2n ≥ 2n − 1 ≥ |A|. Thus, Hall’s theorem implies that there is a complete matching.

[原题](dm-10-2.md#b234)

<a id="b34"></a>

<strong>34.</strong> Let $d=\max_{A\subseteq V_1}$ def(A), and fix A to be a subset of V<sub>1</sub> that achieves this maximum. Thus d = |A|−|N(A)|. First we show that no matching in G can touch more than |V<sub>1</sub>| − d vertices of V<sub>1</sub> (or, equivalently, that no matching in G can have more than |V<sub>1</sub>| − d edges). At most |N(A)| edges of such a matching can have endpoints in A, and at most |V<sub>1</sub>| − |A| can have endpoints in V<sub>1</sub> − A, so the total number of such edges is at most |N(A)| + |V<sub>1</sub>| − |A| = |V<sub>1</sub>| − d. It remains to show that we can find a matching in G touching (at least) |V<sub>1</sub>|−d vertices of V<sub>1</sub> (i.e., a matching in G with |V<sub>1</sub>|−d edges). Following the hint, construct a larger graph G<sup>′</sup> by adding d new vertices to V<sub>2</sub> and joining all of them to all the vertices of V<sub>1</sub>. Then the condition in Hall’s theorem holds in G<sup>′</sup>, so G<sup>′</sup> has a matching that touches all the vertices of V<sub>1</sub>. At most d of these edges do not lie in G, and so the edges of this matching that do lie in G form a matching in G with at least |V<sub>1</sub>| − d edges.

[原题](dm-10-2.md#b236)

<a id="b35"></a>

<strong>36.</strong> Since all the vertices in the subgraph are adjacent in K<sub>n</sub>, they are adjacent in the subgraph, i.e., the subgraph is complete.

[原题](dm-10-2.md#b240)

<a id="b36"></a>

<strong>38.</strong> We just have to count the number of edges at each vertex, and then arrange these counts in nonincreasing order. For Exercise 21, we have 4, 1, 1, 1, 1. For Exercise 22, we have 3, 3, 2, 2, 2. For Exercise 23, we have 4, 3, 3, 2, 2, 2. For Exercise 24, we have 4, 4, 2, 2, 2, 2. For Exercise 25, we have 3, 3, 3, 3, 2, 2.

[原题](dm-10-2.md#b248)

<a id="b37"></a>

<strong>40.</strong> Assume that m ≥ n. Then each of the n vertices in one part has degree m, and each of the m vertices in other part has degree n. Thus the degree sequence is m, m, . . . , m, n, n, . . . , n, where the sequence contains n copies of m and m copies of n. We put the m’s first because we assumed that m ≥ n. If n ≥ m, then of course we would put the m copies of n first. If m = n, this would mean a total of 2n copies of n.

[原题](dm-10-2.md#b255)

<a id="b38"></a>

<strong>42.</strong> The 4-wheel (see Figure 5) with one edge along the rim deleted is such a graph. It has (4 + 3 + 3 + 2 + 2)/2 = 7 edges.

[原题](dm-10-2.md#b257)

<a id="b39"></a>

<strong>44. a)</strong> Since the number of odd-degree vertices has to be even, no graph exists with these degrees. Another reason no such graph exists is that the vertex of degree 0 would have to be isolated but the vertex of degree 5 would have to be adjacent to every other vertex, and these two statements are contradictory.

[原题](dm-10-2.md#b260)

<a id="b40"></a>

<strong>b)</strong> Since the number of odd-degree vertices has to be even, no graph exists with these degrees. Another reason no such graph exists is that the degree of a vertex in a simple graph is at most 1 less than the number of vertices.

<a id="b41"></a>

<strong>c)</strong> A 6-cycle is such a graph. (See picture below.)

<a id="b42"></a>

<strong>d)</strong> Since the number of odd-degree vertices has to be even, no graph exists with these degrees.

<a id="b43"></a>

<strong>e)</strong> A 6-cycle with one of its diagonals added is such a graph. (See picture below.)

<a id="b44"></a>

<strong>f)</strong> A graph consisting of three edges with no common vertices is such a graph. (See picture below.)

<a id="b45"></a>

<strong>g)</strong> The 5-wheel is such a graph. (See picture below.)

<a id="b46"></a>

<strong>h)</strong> Each of the vertices of degree 5 is adjacent to all the other vertices. Thus there can be no vertex of degree 1. So no such graph exists.

<a id="b47"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 6](../../assets/dm-sup/14-006-001.svg)

<a id="b48"></a>

<strong>46.</strong> Since isolated vertices play no essential role, we can assume that d<sub>n</sub> &gt; 0. The sequence is graphic, so there is some simple graph G such that the degrees of the vertices are d<sub>1</sub>, d<sub>2</sub>, . . . , d<sub>n</sub>. Without loss of generality, we can label the vertices of our graph so that d(v<sub>i</sub>) = d<sub>i</sub>. Among all such graphs, choose G to be one in which v<sub>1</sub> is adjacent to as many of $v_2,\ v_3,\ \ldots,\ v_{d_1+1}$ as possible. (The worst case might be that v<sub>1</sub> is not adjacent to any of these vertices.) If v<sub>1</sub> is adjacent to all of them, then we are done. We will show that if there is a vertex among $v_2,\ v_3,\ \ldots,\ v_{d_1+1}$ that v<sub>1</sub> is not adjacent to, then we can find another graph with d(v<sub>i</sub>) = d<sub>i</sub> and having v<sub>1</sub> adjacent to one more of the vertices $v_2,\ v_3,\ \ldots,\ v_{d_1+1}$ than is true for G. This is a contradiction to the choice of G, and hence we will have shown that G satisfies the desired condition.

[原题](dm-10-2.md#b275)

<a id="b49"></a>

Under this assumption, then, let u be a vertex among $v_2,\ v_3,\ \ldots,\ v_{d_1+1}$ that v<sub>1</sub> is not adjacent to, and let w be a vertex not among $v_2,\ v_3,\ \ldots,\ v_{d_1+1}$ that v<sub>1</sub> is adjacent to; such a vertex w has to exist because d(v<sub>1</sub>) = d<sub>1</sub>. Because the degree sequence is listed in nonincreasing order, we have d(u) ≥ d(w). Consider all the vertices that are adjacent to u. It cannot be the case that w is adjacent to each of them, because then w would have a higher degree than u (because w is adjacent to v<sub>1</sub> as well, but u is not). Therefore there is some vertex x such that edge ux is present but edge xw is not present. Note also that edge v<sub>1</sub>w is present but edge v<sub>1</sub>u is not present. Now construct the graph G<sup>′</sup> to be the same as G except that edges ux and v<sub>1</sub>w are removed and edges xw and v<sub>1</sub>u are added. The degrees of all vertices are unchanged, but this graph has v<sub>1</sub> adjacent to more of the vertices among $v_2,\ v_3,\ \ldots,\ v_{d_1+1}$ than is the case in G. That gives the desired contradiction, and our proof is complete.

<a id="b50"></a>

<strong>48.</strong> Given a sequence d<sub>1</sub>, d<sub>2</sub>, . . . , d<sub>n</sub>, if n = 2, then the sequence is graphic if and only if d<sub>1</sub> = d<sub>2</sub> = 1 (the graph consists of one edge)—this is one base case. Otherwise, if n &lt; d<sub>1</sub> + 1, then the sequence is not graphic—this is the other base case. Otherwise (this is the recursive step), form a new sequence by deleting d<sub>1</sub>, subtracting 1 from each of $d_2,\ d_3,\ \ldots,\ d_{d_1+1}$, deleting all 0’s, and rearranging the terms into nonincreasing order. The original sequence is graphic if and only if the resulting sequence (with n − 1 terms) is graphic.

[原题](dm-10-2.md#b277)

<a id="b51"></a>

<strong>50.</strong> We list the subgraphs: the subgraph consisting of K<sub>2</sub> itself, the subgraph consisting of two vertices and no edges, and two subgraphs with 1 vertex each. Therefore the answer is 4.

[原题](dm-10-2.md#b279)

<a id="b52"></a>

<strong>52.</strong> We need to count this in an organized manner. First note that W<sub>3</sub> is the same as K<sub>4</sub>, and it will be easier if we think of it as K<sub>4</sub>. We will count the subgraphs in terms of the number of vertices they contain. There are clearly just 4 subgraphs consisting of just one vertex. If a subgraph is to have two vertices, then there are C(4, 2) = 6 ways to choose the vertices, and then 2 ways in each case to decide whether or not to include the edge joining them. This gives us 6 · 2 = 12 subgraphs with two vertices. If a subgraph is to have three vertices, then there are C(4, 3) = 4 ways to choose the vertices, and then 2<sup>3</sup> = 8 ways in each case to decide whether or not to include each of the edges joining pairs of them. This gives us 4 · 8 = 32 subgraphs with three vertices. Finally, there are the subgraphs containing all four vertices. Here there are 2<sup>6</sup> = 64 ways to decide which edges to include. Thus our answer is 4 + 12 + 32 + 64 = 112.

[原题](dm-10-2.md#b281)

<a id="b53"></a>

<strong>54. a)</strong> We want to show that 2e ≥ vm. We know from Theorem 1 that 2e is the sum of the degrees of the vertices. This certainly cannot be less than the sum of m for each vertex, since each degree is no less than m.

[原题](dm-10-2.md#b284)

<a id="b54"></a>

<strong>b)</strong> We want to show that 2e ≤ vM. We know from Theorem 1 that 2e is the sum of the degrees of the vertices. This certainly cannot exceed the sum of M for each vertex, since each degree is no greater than M.

<a id="b55"></a>

<strong>56.</strong> Since the vertices in one part have degree m, and vertices in the other part have degree n, we conclude that K<sub>m,n</sub> is regular if and only if m = n.

[原题](dm-10-2.md#b293)

<a id="b56"></a>

<strong>58.</strong> We draw the answer by superimposing the graphs (keeping the positions of the vertices the same).

[原题](dm-10-2.md#b296)

<a id="b57"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 7](../../assets/dm-sup/14-007-003.svg)

<a id="b58"></a>

<strong>60.</strong> The union is shown here. The only common vertex is a, so we have reoriented the drawing so that the pieces will not overlap.

[原题](dm-10-2.md#b300)

<a id="b59"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 7](../../assets/dm-sup/14-007-004.svg)

<a id="b60"></a>

<strong>62.</strong> The given information tells us that G∪G̅ has 28 edges. However, G∪G̅ is the complete graph on the number of vertices n that G has. Since this graph has n(n − 1)/2 edges, we want to solve n(n − 1)/2 = 28. Thus n = 8.

[原题](dm-10-2.md#b307)

<a id="b61"></a>

<strong>64.</strong> Following the ideas given in the solution to Exercise 63, we see that the degree sequence is obtained by subtracting each of these numbers from 4 (the number of vertices) and reversing the order. We obtain 2, 2, 1, 1, 0.

[原题](dm-10-2.md#b309)

<a id="b62"></a>

<strong>66.</strong> Suppose the parts are of sizes k and v − k. Then the maximum number of edges the graph may have is k(v − k) (an edge between each pair of vertices in different parts). By algebra or calculus, we know that the function f(k) = k(v − k) achieves its maximum when k = v/2, giving f(k) = v<sup>2</sup>/4. Thus there are at most v<sup>2</sup>/4 edges.

[原题](dm-10-2.md#b311)

<a id="b63"></a>

<strong>68.</strong> We start by coloring any vertex red. Then we color all the vertices adjacent to this vertex blue. Then we color all the vertices adjacent to blue vertices red, then color all the vertices adjacent to red vertices blue, and so on. If we ever are in the position of trying to color a vertex with the color opposite to the color it already has, then we stop and know that the graph is not bipartite. If the process terminates (successfully) before all the vertices have been colored, then we color some uncolored vertex red (it will necessarily not be adjacent to any vertices we have already colored) and begin the process again. Eventually we will have either colored all the vertices (producing the bipartition) or stopped and decided that the graph is not bipartite.

[原题](dm-10-2.md#b313)

<a id="b64"></a>

<strong>70.</strong> Obviously (G<sup>c</sup>)<sup>c</sup> and G have the same vertex set, so we need only show that they have the same directed edges. But this is clear, since an edge (u, v) is in (G<sup>c</sup>)<sup>c</sup> if and only if the edge (v, u) is in G<sup>c</sup> if and only if the edge (u, v) is in G.

[原题](dm-10-2.md#b316)

<a id="b65"></a>

<strong>72.</strong> Let |V<sub>1</sub>| = n<sub>1</sub> and |V<sub>2</sub>| = n<sub>2</sub>. Then the number of endpoints of edges in V<sub>1</sub> is n · n<sub>1</sub>, and the number of endpoints of edges in V<sub>2</sub> is n·n<sub>2</sub>. Since every edge must have one endpoint in each part, these two expressions must be equal, and it follows (because n ≠ 0) that n<sub>1</sub> = n<sub>2</sub>, as desired.

[原题](dm-10-2.md#b318)

<a id="b66"></a>

<strong>74.</strong> In addition to the connections shown in Figure 13, we need to make connections between P(i, 3) and P(i, 0) for each i, and between P(3, j) and P(0, j) for each j. The complete network is shown here. We can imagine this drawn on a torus.

[原题](dm-10-2.md#b320)

<a id="b67"></a>

![Diagram · 10.2 Graph Terminology and Special Types of Graphs · p. 8](../../assets/dm-sup/14-008-004.svg)
