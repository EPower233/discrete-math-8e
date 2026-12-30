# 10.1 Graphs and Graph Models

原版第 1–3 页 · [中文](../zh/dm-sup-10-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> A simple graph would be the model here, since there are no parallel edges or loops, and the edges are undirected.

[原题](dm-10-1.md#b99)

<a id="b1"></a>

<strong>b)</strong> A multigraph would, in theory, be needed here, since there may be more than one interstate highway between the same pair of cities.

<a id="b2"></a>

<strong>c)</strong> A pseudograph is needed here, to allow for loops.

<a id="b3"></a>

<strong>4.</strong> This is a multigraph; the edges are undirected, and there are no loops, but there are parallel edges.

[原题](dm-10-1.md#b106)

<a id="b4"></a>

<strong>6.</strong> This is a multigraph; the edges are undirected, and there are no loops, but there are parallel edges.

[原题](dm-10-1.md#b110)

<a id="b5"></a>

<strong>8.</strong> This is a directed multigraph; the edges are directed, and there are parallel edges.

[原题](dm-10-1.md#b114)

<a id="b6"></a>

<strong>10.</strong> The graph in Exercise 3 is simple. The multigraph in Exercise 4 can be made simple by removing one of the edges between a and b, and two of the edges between b and d. The pseudograph in Exercise 5 can be made simple by removing the three loops and one edge in each of the three pairs of parallel edges. The multigraph in Exercise 6 can be made simple by removing one of the edges between a and c, and one of the edges between b and d. The other three are not undirected graphs. (Of course removing any supersets of the answers given here are equally valid answers; in particular, we could remove <em>all</em> the edges in each case.)

[原题](dm-10-1.md#b118)

<a id="b7"></a>

<strong>12.</strong> If u R v, then there is an edge joining vertices u and v, and since the graph is undirected, this is also an edge joining vertices v and u. This means that v R u. Thus the relation is symmetric. The relation is reflexive because the loops guarantee that u R u for each vertex u.

[原题](dm-10-1.md#b120)

<a id="b8"></a>

<strong>14.</strong> Since there are edges from Hawk to Crow, Owl, and Raccoon, the graph is telling us that the hawk competes with these three animals.

[原题](dm-10-1.md#b125)

<a id="b9"></a>

<strong>16.</strong> Each person is represented by a vertex, with an edge between two vertices if and only if the people are acquainted.

[原题](dm-10-1.md#b127)

<a id="b10"></a>

![Diagram · 10.1 Graphs and Graph Models · p. 1](../../assets/dm-sup/14-001-001.svg)

<a id="b11"></a>

<strong>18.</strong> Fred influences Brian, since there is an edge from Fred to Brian. Yvonne and Deborah influence Fred, since there are edges from these vertices to Fred.

[原题](dm-10-1.md#b129)

<a id="b12"></a>

<strong>20.</strong> There are a variety of ways to draw the word graph, but the three categories described in the problem statement—plant, food, or computer company—will determine the overall structure.

[原题](dm-10-1.md#b131)

<a id="b13"></a>

![Diagram · 10.1 Graphs and Graph Models · p. 2](../../assets/dm-sup/14-002-001.svg)

<a id="b14"></a>

<strong>22.</strong> Team 4 beat the vertices to which there are edges from Team 4, namely only Team 3. The other teams—Team 1, Team 2, Team 5, and 6 six—all beat Team 4, since there are edges from them to Team 4.

[原题](dm-10-1.md#b133)

<a id="b15"></a>

<strong>24.</strong> This is a directed multigraph with one edge from a to b for each call made by a to b.

[原题](dm-10-1.md#b135)

<a id="b16"></a>

![Diagram · 10.1 Graphs and Graph Models · p. 2](../../assets/dm-sup/14-002-002.svg)

<a id="b17"></a>

<strong>26.</strong> This is similar to the use of directed graphs to model telephone calls.

[原题](dm-10-1.md#b137)

<a id="b18"></a>

<strong>a)</strong> We can have a vertex for each mailbox or e-mail address in the network, with a directed edge between two vertices if a message is sent from the tail of the edge to the head.

<a id="b19"></a>

<strong>b)</strong> As in part (a) we use a directed edge for each message sent during the week.

<a id="b20"></a>

<strong>28.</strong> Vertices with thousands or millions of edges going out from them could be the senders of such mass mailings. The collection of heads of these edges would be the mailing lists themselves.

[原题](dm-10-1.md#b140)

<a id="b21"></a>

<strong>30.</strong> We make the subway stations the vertices, with an edge from station u to station v if there is a train going from u to v without stopping. It is quite possible that some segments are one-way, so we should use directed edges. (If there are no one-way segments, then we could use undirected edges.) There would be no need for multiple edges, unless we had two kinds of edges, maybe with different colors, to represent local and express trains. In that case, there could be parallel edges of different colors between the same vertices, because both a local and an express train might travel the same segment. There would be no point in having loops, because no passenger would want to travel from a station back to the same station without stopping.

[原题](dm-10-1.md#b142)

<a id="b22"></a>

<strong>32.</strong> A bipartite graph (this terminology is introduced in the next section) works well here. There are two types of vertices—one type representing the critics and one type representing the movies. There is an edge between vertex c (a critic vertex) and vertex m (a movie vertex) if and only if the critic represented by c has positively recommended the movie represented by m. There are no edges between critic vertices and there are no edges between movie vertices.

[原题](dm-10-1.md#b144)

<a id="b23"></a>

<strong>34.</strong> The model says that the statements for which there are edges to S<sub>6</sub> must be executed before S<sub>6</sub>, namely the statements S<sub>1</sub>, S<sub>2</sub>, S<sub>3</sub>, and S<sub>4</sub>.

[原题](dm-10-1.md#b146)

<a id="b24"></a>

<strong>36.</strong> The vertices in the directed graph represent cities. Whenever there is a nonstop flight from city A to city B, we put a directed edge into our directed graph from vertex A to vertex B, and furthermore we label that edge with the flight time. Let us see how to incorporate this into the mathematical definition. Let us call such a thing a directed graph with weighted edges. It is defined to be a triple (V, E, W), where (V, E) is a directed graph (i.e., V is a set of vertices and E is a set of ordered pairs of elements of V ) and W is a function from E to the set of nonnegative real numbers. Here we are simply thinking of W(e) as the weight of edge e, which in this case is the flight time.

[原题](dm-10-1.md#b148)

<a id="b25"></a>

<strong>38.</strong> We can let the vertices represent people; an edge from u to v would indicate that u can send a message to v. We would need a directed multigraph in which the edges have labels, where the label on each edge indicates the form of communication (cell phone audio, text messaging, and so on).

[原题](dm-10-1.md#b150)
