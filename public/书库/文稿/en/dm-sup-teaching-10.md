# Chapter 10 · Graphs

原版第 30–34 页 · [中文](../zh/dm-sup-teaching-10.md) · [目录](../目录.md)

[教材](dm-10-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> This chapter provides an introduction to graph theory and its applications. [Sections 10.1](dm-10-1.md)–[10.4](dm-10-4.md) cover the basics of the subject, including graph terminology, how graphs are represented, isomorphism, and connectivity. The remaining sections cover particular topics that are treated independently. These topics are Euler and Hamilton paths and circuits, shortest-path problems in weighted graphs, planarity, and coloring. Cover any or all of these as time permits.

<a id="b1"></a>

The graph theoretic terminology used in the text is based on one of the most commonly used sets of such terminology. It is consistent and mostly self-explanatory. However, there are many other ways to define the terms used in graph theory. Pay careful attention to the precise definitions given here and warn your students that there is no standard terminology in graph theory.

<a id="b2"></a>

### 10.1 Graphs and Graph Models

[教材](dm-10-1.md#b0)

<a id="b3"></a>

<strong>Goals:</strong> To introduce the notion of a graph and to show how to build graph models and to demonstrate the wide applicability of graph models.

<a id="b4"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Section 9.3](dm-9-3.md).

<a id="b5"></a>

<strong>Advice:</strong> This section introduces the concept a graph. You can quickly cover the basic terminology of graph theory here because students rarely have trouble with it. You may wish to use the modeling of a computer network as motivation.

<a id="b6"></a>

A variety of graph models are introduced. These demonstrate the wide range of subjects to which graph theory can be applied. Stress that when building a graph model, decisions need to be made whether the edges should be directed or undirected, whether loops are needed, and whether multiple edges are required. Cover some or all of Examples 1–15, which involve applications to a diverse range of disciplines. These applications involve social, communication, information, transportation, and biological networks, as well as software design and tournaments. The social networks discussed include friendship graphs, influence graphs, and collaboration graphs (such as the Hollywood graph and academic collaboration graphs). Biological networks include niche overlap graphs and protein interaction graphs. Students in your class may have interests in a variety of other disciplines, so stress that graph theory has applications to almost every (and maybe every) discipline. References listed in the Suggested Readings section of the text will help you direct students to applications in their particular areas of interest.

<a id="b7"></a>

<strong>Exercises:</strong> Intersection graphs are introduced in Exercise 13. Exercises 11 and 12 draw the connection between undirected graphs and relations with certain sets of properties.

<a id="b8"></a>

### 10.2 Graph Terminology and Special Types of Graphs

[教材](dm-10-2.md#b0)

<a id="b9"></a>

<strong>Goals:</strong> To introduce some of the basic terminology of graph theory and some basic results about graphs. To describe some important families of graphs and to introduce the notion of a bipartite graph.

<a id="b10"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 3.1](dm-3-1.md), [6.1](dm-6-1.md)–[6.3](dm-6-3.md), [9.3](dm-9-3.md), [9.5](dm-9-5.md), and [10.1](dm-10-1.md).

<a id="b11"></a>

<strong>Advice:</strong> The material in this section presents no particular difficulties. When showing that the sum of the degrees of the vertices of an undirected graph is even, make the analogy between people shaking hands and vertices being adjacent (that is why this result is called the “handshaking” theorem). Make sure to cover the families of graphs introduced in this section: complete graphs, complete bipartite graphs, cycles, wheels, and cubes. They are used extensively as examples in subsequent sections. Students sometimes have difficulty with the notion of a bipartite graph. When explaining this you might want to use the language of partitions of sets. Theorem 4 shows that a graph is bipartite if and only if it is 2-colorable. This material foreshadows the coverage of graph colorings in [Section 10.8](dm-10-8.md).

<a id="b12"></a>

You may want to cover Example 14, which illustrates how bipartite graphs are used to model matchings. Matchings in bipartite graphs are also covered, including Hall’s marriage theorem which establishes necessary and sufficient conditions for complete matchings in a bipartite graph. You might also want to cover Examples 16 and 17, which show how graphs are used to model local area networks and interconnection networks for parallel computers, respectively.

<a id="b13"></a>

<strong>Exercises:</strong> The notion of the degree sequence of a graph is introduced in the preamble to Exercise 38, and the notion of a graphic sequence is introduced in the preamble to Exercise 44. You may want to assign Exercises 44 and 45, which ask whether certain sequences are graphic, because these exercises involve several concepts covered in the section. You may want to assign Exercises 55–57, which introduce and use the concept of a regular graph (defined in the preamble to Exercise 55).

<a id="b14"></a>

### 10.3 Representing Graphs and Graph Isomorphism

[教材](dm-10-3.md#b0)

<a id="b15"></a>

<strong>Goals:</strong> To show how to represent graphs and to study isomorphism of graphs.

<a id="b16"></a>

<strong>Prerequisites:</strong> [Sections 10.1](dm-10-1.md) and [10.2](dm-10-2.md) and their prerequisites and [Section 2.6](dm-2-6.md).

<a id="b17"></a>

<strong>Advice:</strong> We describe several ways to represent graphs: adjacency lists, adjacency matrices, and incidence matrices. This material is straightforward, although it does require familiarity with matrices. You may want to discuss the circumstances under which each of these different ways to represent graphs is preferable.

<a id="b18"></a>

The last part of this section is devoted to isomorphism of graphs. Stress how invariants of graphs can be used to show that two graphs are not isomorphic, but cannot show that two graphs are isomorphic. It is useful to give students a “shopping list” of invariants to examine: number of vertices, number of edges, degree sequence, and so on. In the text we discuss isomorphism only for simple graphs. We give a nontrivial example of determining whether two graphs are isomorphic in Example 11.

<a id="b19"></a>

<strong>Exercises:</strong> The concept of the density of a graph and what it means for a graph to be sparse or dense is defined in the preamble to Exercise 25; Exercises 25–28 ask students to work with these concepts. Exercises 58–62 are about counting the number of nonisomorphic graphs in particular circumstances. Exercises 38–48 ask students to determine whether pairs of graphs are isomorphic. Be sure to assign a variety of these exercises. You should assign Exercise 66, which asks students to define isomorphism for directed graphs, and then have them do Exercises 67–70, which ask whether pairs of directed graphs are isomorphic.

<a id="b20"></a>

### 10.4 Connectivity

[教材](dm-10-4.md#b0)

<a id="b21"></a>

<strong>Goals:</strong> To introduce the notions of paths and circuits in graphs and to define connectivity of graphs.

<a id="b22"></a>

<strong>Prerequisites:</strong> [Section 10.3](dm-10-3.md) and its prerequisites.

<a id="b23"></a>

<strong>Advice:</strong> The material in this section presents no particular difficulties. Make sure that the definitions of paths, circuits, and simple paths and circuits are clear. (Unfortunately the terminology for the concepts discussed in this section varies in discussions by different authors.) Discuss the meaning of paths in acquaintanceship graphs, and collaboration graphs: see Examples 2 and 3 (which defines Erdős numbers and Bacon numbers).

<a id="b24"></a>

You may want to go into greater depth into how connected a graph is. In particular, define the notions of cut vertices and cut edges. Continue by defining the vertex connectivity of a graph and the notion of k-connectivity. Also, define the edge connectivity of a graph and discuss the inequality between the vertex connectivity, edge connectivity, and minimum degree of a vertex of a graph. If you wish, describe the applications of vertex and edge connectivity to communications and highway networks.

<a id="b25"></a>

Explain the difference between strongly connected and weakly connected directed graphs, because the difference between these concepts is sometimes confusing. Introduce the notions of connected components in undirected graphs and strongly connected components in directed graphs; illustrate these notions with the connected components of the telephone call graph (Example 6) and the strongly connected components of the web graph (Example 12), respectively. You may want to show how paths are used to help determine whether two graphs are isomorphic. This is illustrated in Examples 13 and 14. Go over the proof of Theorem 2, which works for all types of graphs.

<a id="b26"></a>

<strong>Exercises:</strong> You may want to assign Exercises 40–41, which introduce the concept of a vertex basis. Students need to understand the concepts of vertex connectivity and edge connectivity to solve Exercise 54, which asks for a graph with vertex connectivity 1, edge connectivity 2, and in which the minimum degree of vertex is 3. Assign Exercise 59 if you plan to discuss trees, because the result in this exercise is used in [Chapter 11](dm-11-intro.md). Exercises 64–66 illustrate how finding a path in a graph model can solve a puzzle.

<a id="b27"></a>

### 10.5 Euler and Hamilton Paths

[教材](dm-10-5.md#b0)

<a id="b28"></a>

<strong>Goals:</strong> To develop necessary and sufficient conditions for the existence of Euler circuits and paths, to give algorithms for constructing them, and to study Hamilton paths and circuits.

<a id="b29"></a>

<strong>Prerequisites:</strong> [Section 10.4](dm-10-4.md) and its prerequisites and [Chapter 3](dm-3-intro.md).

<a id="b30"></a>

<strong>Advice:</strong> We introduce the famous Königsberg bridges problem here. It is something every mathematics student should see. Algorithm 1 presents one procedure for constructing Euler circuits based on the idea used in the proof that every simple graph with all vertices of even degree has such a circuit. Tell students that the situation for Hamilton paths and circuits is different from that for Euler paths and circuits: there are no known simple necessary and sufficient conditions for their existence. However, you may want to state some sufficient conditions for the existence of Hamilton circuits, such as Theorem 3 (Dirac’s Theorem) and Theorem 4 (Ore’s Theorem). You may wish to introduce the application of Hamilton circuits to Gray codes.

<a id="b31"></a>

<strong>Exercises:</strong> Exercises 16–17 ask for necessary and sufficient conditions for the existence of Euler paths and circuits in directed graphs. Exercises 50–53 develop Fleury’s algorithm for constructing Euler circuits. Exercises 56–64 involve the application of Hamilton paths and circuits to the knight’s tour problem. The proof of Ore’s Theorem is outlined in Exercise 65.

<a id="b32"></a>

### 10.6 Shortest-Path Problems

[教材](dm-10-6.md#b0)

<a id="b33"></a>

<strong>Goals:</strong> To present an algorithm for finding a shortest path in a weighted graph, and to discuss the traveling salesman problem.

<a id="b34"></a>

<strong>Prerequisites:</strong> [Sections 10.1](dm-10-1.md)–[10.4](dm-10-4.md) and their prerequisites.

<a id="b35"></a>

<strong>Advice:</strong> We define weighted graphs in this section and describe one problem involving such graphs, namely the determination of shortest paths. We present Dijkstra’s algorithm for determining shortest paths. Students have a tendency to solve shortest-path problems by inspection. Make sure they work through all steps of the algorithm.

<a id="b36"></a>

The traveling salesman problem is a famous example of a problem for which no known algorithm can produce the optimum solution efficiently. It is worth covering if time permits.

<a id="b37"></a>

<strong>Exercises:</strong> It may help to assign Exercise 4, which is difficult to do by inspection. I recommend that you have students work through some or all of Exercises 21–23, which deal with Floyd’s algorithm for finding a shortest path between all pairs of vertices in a graph. Assigning exercises on the traveling salesman problem (such as Exercise 27) will convince students that the lack of an efficient algorithm for this problem is a serious issue.

<a id="b38"></a>

### 10.7 Planar Graphs

[教材](dm-10-7.md#b0)

<a id="b39"></a>

<strong>Goals:</strong> To introduce the concept of planarity of graphs and to develop tools to decide whether a graph is planar.

<a id="b40"></a>

<strong>Prerequisites:</strong> [Section 10.3](dm-10-3.md) and its prerequisites.

<a id="b41"></a>

<strong>Advice:</strong> The three house–three utility problem provides a good introduction to the concept of planarity; almost everyone finds this puzzle captivating. Sometimes students are confused that a graph can be planar even though the standard way of drawing it has crossings, such as K<sub>4</sub> or K<sub>2,3</sub>. Cover Example 3, which gives an <em>ad hoc</em> proof that K<sub>3,3</sub> is not planar. Students often make the mistake of using Corollary 1, which states that a connected planar simple graph with e edges and v ≥ 3 vertices satisfies e ≤ 3v − 6, to show that graphs are planar. Cover Example 5, which shows that this cannot be done.

<a id="b42"></a>

If you cover Kuratowski’s Theorem, explain how to use it to show that graphs are nonplanar, such as is done in Example 8. Make sure that students understand how difficult it is to use this theorem to show that a graph is planar, however. Mention that planarity of graphs is an important topic for circuit design; this will perk the interest of electrical engineering students.

<a id="b43"></a>

<strong>Exercises:</strong> Exercise 11 asks for a proof that K<sub>5</sub> is nonplanar, which can be constructed in a similar way to the proof given in the text for the nonplanarity of K<sub>3,3</sub>. Exercise 16 asks for a proof that a connected bipartite planar simple graph satisfies e ≤ 2v − 4, where e is the number of edges and v ≥ 3 is the number of vertices. The concepts of the crossing number and the thickness of a graph are introduced in the preambles to Exercises 26 and 30, respectively. These are important concepts for applications of graph theory to VLSI. Exercises 36–37 ask about drawing graphs on a torus without edges crossing.

<a id="b44"></a>

### 10.8 Graph Coloring

[教材](dm-10-8.md#b0)

<a id="b45"></a>

<strong>Goals:</strong> To introduce the concept of the coloring of a graph and give applications of graph colorings.

<a id="b46"></a>

<strong>Prerequisites:</strong> [Section 10.3](dm-10-3.md) and its prerequisites.

<a id="b47"></a>

<strong>Advice:</strong> Make sure students understand the connection between coloring maps and coloring graphs. Because students sometimes try to apply the Four Color Theorem to nonplanar graphs, show them that the chromatic number of a graph can be arbitrarily large by using K<sub>n</sub> as an example. Also, show that bipartite graphs are the graphs with a chromatic number of at most 2. Sometimes students do not immediately see that the chromatic number of K<sub>m,n</sub> is 2. I suggest covering the application of graph coloring to scheduling final exams; because you may cover this section near the end of your term, finals may be near.

<a id="b48"></a>

<strong>Exercises:</strong> You may want to have students study the coloring algorithm described in the preamble to Exercise 29; emphasize that this algorithm may use too many colors, and tell students that no one has found an efficient algorithm that colors graphs using the fewest possible colors. Exercises 40 and 41 ask for proofs of the Six Color Theorem and the Five Color Theorem, respectively. These proofs are considerable easier than the proof of the Four Color Theorem!
