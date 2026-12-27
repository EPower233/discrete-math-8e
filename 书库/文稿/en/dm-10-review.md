# Chapter 10 review and projects

原版第 795–803 页 · [中文](../zh/dm-10-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 10 章　关键术语和结论、复习题](../../references/dm.pdf#page=679)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>undirected edge:</strong> an edge associated to a set {<em>u, v</em>}, where <em>u</em> and <em>v</em> are vertices

<a id="b3"></a>

<strong>directed edge:</strong> an edge associated to an ordered pair (<em>u, v</em>), where <em>u</em> and <em>v</em> are vertices

<a id="b4"></a>

<strong>multiple edges:</strong> distinct edges connecting the same vertices

<a id="b5"></a>

<strong>multiple directed edges:</strong> distinct directed edges associated with the same ordered pair (<em>u,v</em>)<em>,</em>where <em>u</em> and <em>v</em> are vertices

<a id="b6"></a>

<strong>loop:</strong> an edge connecting a vertex with itself

<a id="b7"></a>

<strong>undirected graph:</strong> a set of vertices and a set of undirected edges each of which is associated with a set of one or two of these vertices

<a id="b8"></a>

<strong>simple graph:</strong> an undirected graph with no multiple edges or loops

<a id="b9"></a>

<strong>multigraph:</strong> an undirected graph that may contain multiple edges but no loops

<a id="b10"></a>

<strong>pseudograph:</strong> an undirected graph that may contain multiple edges and loops

<a id="b11"></a>

<strong>directed graph:</strong> a set of vertices together with a set of directed edges each of which is associated with an ordered pair of vertices

<a id="b12"></a>

<strong>directed multigraph:</strong> a graph with directed edges that may contain multiple directed edges

<a id="b13"></a>

<strong>simple directed graph:</strong> a directed graph without loops or multiple directed edges

<a id="b14"></a>

<strong>adjacent:</strong> two vertices are adjacent if there is an edge between them

<a id="b15"></a>

<strong>incident:</strong> an edge is incident with a vertex if the vertex is an endpoint of that edge

<a id="b16"></a>

<strong>𝐝𝐞𝐠</strong> <strong><em>v</em></strong> <strong>(degree of the vertex</strong> <strong><em>v</em></strong> <strong>in an undirected graph):</strong> the number of edges incident with <em>v</em> with loops counted twice

<a id="b17"></a>

<strong>𝐝𝐞𝐠</strong><sup><strong>−</strong></sup><strong>(</strong><strong><em>v</em></strong><strong>) (the in-degree of the vertex</strong> <strong><em>v</em></strong> <strong>in a graph with di</strong><strong>rected edges):</strong> the number of edges with <em>v</em> as their terminal vertex

<a id="b18"></a>

<strong>𝐝𝐞𝐠</strong><sup><strong>+</strong></sup> <strong>(</strong><strong><em>v</em></strong><strong>) (the out-degree of the vertex</strong> <strong><em>v</em></strong> <strong>in a graph with di</strong><strong>rected edges):</strong> the number of edges with <em>v</em> as their initial vertex

<a id="b19"></a>

<strong>underlying undirected graph of a graph with directed</strong> <strong>edges:</strong> the undirected graph obtained by ignoring the directions of the edges

<a id="b20"></a>

<strong><em>K</em></strong><sub><strong><em>n</em></strong></sub> <strong>(complete graph on</strong> <strong><em>n</em></strong> <strong>vertices):</strong> the undirected graph with <em>n</em> vertices where each pair of vertices is connected by an edge

<a id="b21"></a>

<strong>bipartite graph:</strong> a graph with vertex set that can be partitioned into subsets <em>V</em><sub>1</sub> and <em>V</em><sub>2</sub> so that each edge connects a vertex in <em>V</em><sub>1</sub> and a vertex in <em>V</em><sub>2</sub>. The pair (<em>V</em><sub>1</sub><em>, V</em><sub>2</sub>) is called a <strong>bipar</strong><strong>tition</strong> of <em>V</em>.

<a id="b22"></a>

<strong><em>K</em></strong><sub><strong><em>m,n</em></strong></sub> <strong>(complete bipartite graph):</strong> the graph with vertex set partitioned into a subset of <em>m</em> elements and a subset of <em>n</em> elements with two vertices connected by an edge if and only if one is in the first subset and the other is in the second subset

<a id="b23"></a>

<strong><em>C</em></strong><sub><strong><em>n</em></strong></sub> <strong>(cycle of size</strong> <strong><em>n</em></strong><strong>),</strong> <strong><em>n</em></strong> <strong>≥</strong> <strong>3:</strong> the graph with <em>n</em> vertices <em>v</em><sub>1</sub><em>, v</em><sub>2</sub>, … <em>, v</em><sub><em>n</em></sub> and edges {<em>v</em><sub>1</sub><em>, v</em><sub>2</sub>}, {<em>v</em><sub>2</sub><em>, v</em><sub>3</sub>}, … , {<em>v</em><sub><em>n</em></sub><sub>−1</sub><em>, v</em><sub><em>n</em></sub>}, {<em>v</em><sub><em>n</em></sub><em>, v</em><sub>1</sub>}

<a id="b24"></a>

<strong><em>W</em></strong><sub><strong><em>n</em></strong></sub> <strong>(wheel of size</strong> <strong><em>n</em></strong><strong>),</strong> <strong><em>n</em></strong> <strong>≥</strong> <strong>3:</strong> the graph obtained from <em>C</em><sub><em>n</em></sub> by adding a vertex and edges from this vertex to the original vertices in <em>C</em><sub><em>n</em></sub>

<a id="b25"></a>

<strong><em>Q</em></strong><sub><strong><em>n</em></strong></sub> <strong>(</strong><strong><em>n</em></strong><strong>-cube),</strong> <strong><em>n</em></strong> <strong>≥</strong> <strong>1:</strong> the graph that has the 2<sup><em>n</em></sup> bit strings of length <em>n</em> as its vertices and edges connecting every pair of bit strings that differ by exactly one bit

<a id="b26"></a>

<strong>matching in a graph</strong> <strong><em>G</em></strong><strong>:</strong> a set of edges such that no two edges have a common endpoint

<a id="b27"></a>

<strong>complete matching</strong> <strong><em>M</em></strong> <strong>from</strong> <strong><em>V</em></strong><sub><strong>1</strong></sub> <strong>to</strong> <strong><em>V</em></strong><sub><strong>2</strong></sub><strong>:</strong> a matching such that every vertex in <em>V</em><sub>1</sub> is an endpoint of an edge in <em>M</em>

<a id="b28"></a>

<strong>maximum matching:</strong> a matching containing the most edges among all matchings in a graph

<a id="b29"></a>

<strong>isolated vertex:</strong> a vertex of degree zero

<a id="b30"></a>

<strong>pendant vertex:</strong> a vertex of degree one

<a id="b31"></a>

<strong>regular graph:</strong> a graph where all vertices have the same degree

<a id="b32"></a>

<strong>subgraph of a graph</strong> <strong><em>G</em></strong> <strong>= (</strong><strong><em>V, E</em></strong><strong>):</strong> a graph (<em>W, F</em>), where <em>W</em> is a subset of <em>V</em> and <em>F</em> is a subset of <em>E</em>

<a id="b33"></a>

<strong><em>G</em></strong><sub><strong>1</strong></sub> <strong>∪</strong> <strong><em>G</em></strong><sub><strong>2</strong></sub> <strong>(union of</strong> <strong><em>G</em></strong><sub><strong>1</strong></sub> <strong>and</strong> <strong><em>G</em></strong><sub><strong>2</strong></sub><strong>):</strong> the graph (<em>V</em><sub>1</sub> ∪ <em>V</em><sub>2</sub><em>, E</em><sub>1</sub> ∪ <em>E</em><sub>2</sub>), where <em>G</em><sub>1</sub> = (<em>V</em><sub>1</sub><em>, E</em><sub>1</sub>) and <em>G</em><sub>2</sub> = (<em>V</em><sub>2</sub><em>, E</em><sub>2</sub>)

<a id="b34"></a>

<strong>adjacency matrix:</strong> a matrix representing a graph using the adjacency of vertices

<a id="b35"></a>

<strong>incidence matrix:</strong> a matrix representing a graph using the incidence of edges and vertices

<a id="b36"></a>

<strong>isomorphic simple graphs:</strong> the simple graphs <em>G</em><sub>1</sub> = (<em>V</em><sub>1</sub><em>, E</em><sub>1</sub>) and <em>G</em><sub>2</sub> = (<em>V</em><sub>2</sub><em>, E</em><sub>2</sub>) are isomorphic if there exists a one-to-one correspondence <em>f</em> from <em>V</em><sub>1</sub> to <em>V</em><sub>2</sub> such that {<em>f</em> (<em>v</em><sub>1</sub>)<em>, f</em> (<em>v</em><sub>2</sub>)} ∈ <em>E</em><sub>2</sub> if and only if {<em>v</em><sub>1</sub><em>, v</em><sub>2</sub>} ∈ <em>E</em><sub>1</sub> for all <em>v</em><sub>1</sub> and <em>v</em><sub>2</sub> in <em>V</em><sub>1</sub>

<a id="b37"></a>

<strong>invariant for graph isomorphism:</strong> a property that isomorphic graphs either both have or both do not have

<a id="b38"></a>

<strong>path from</strong> <strong><em>u</em></strong> <strong>to</strong> <strong><em>v</em></strong> <strong>in an undirected graph:</strong> a sequence of edges <em>e</em><sub>1</sub><em>, e</em><sub>2</sub>, … <em>, e</em><sub><em>n</em></sub>, where <em>e</em><sub><em>i</em></sub> is associated to {<em>x</em><sub><em>i</em></sub><em>, x</em><sub><em>i</em></sub><sub>+1</sub>} for <em>i</em> = 0, 1, … <em>, n</em>, where <em>x</em><sub>0</sub> = <em>u</em> and <em>x</em><sub><em>n</em></sub><sub>+1</sub> = <em>v</em>

<a id="b39"></a>

<strong>path from</strong> <strong><em>u</em></strong> <strong>to</strong> <strong><em>v</em></strong> <strong>in a graph with directed edges:</strong> a sequence of edges <em>e</em><sub>1</sub><em>, e</em><sub>2</sub>, … <em>, e</em><sub><em>n</em></sub>, where <em>e</em><sub><em>i</em></sub> is associated to (<em>x</em><sub><em>i</em></sub><em>, x</em><sub><em>i</em></sub><sub>+1</sub>) for <em>i</em> = 0, 1, … <em>, n</em>, where <em>x</em><sub>0</sub> = <em>u</em> and <em>x</em><sub><em>n</em></sub><sub>+1</sub> = <em>v</em>

<a id="b40"></a>

<strong>simple path:</strong> a path that does not contain an edge more than once

<a id="b41"></a>

<strong>circuit:</strong> a path of length <em>n</em> ≥ 1 that begins and ends at the same vertex

<a id="b42"></a>

<strong>connected graph:</strong> an undirected graph with the property that there is a path between every pair of vertices

<a id="b43"></a>

<strong>cut vertex of</strong> <strong><em>G</em></strong><strong>:</strong> a vertex <em>v</em> such that <em>G</em> − <em>v</em> is disconnected

<a id="b44"></a>

<strong>cut edge of</strong> <strong><em>G</em></strong><strong>:</strong> an edge <em>e</em> such that <em>G</em> − <em>e</em> is disconnected

<a id="b45"></a>

<strong>nonseparable graph:</strong> a graph without a cut vertex

<a id="b46"></a>

<strong>vertex cut of</strong> <strong><em>G</em></strong><strong>:</strong> a subset <em>V</em><sup>′</sup> of the set of vertices of <em>G</em> such that <em>G</em> − <em>V</em><sup>′</sup> is disconnected

<a id="b47"></a>

<strong>𝜿</strong><strong>(</strong><strong><em>G</em></strong><strong>) (the vertex connectivity of</strong> <strong><em>G</em></strong><strong>):</strong> the size of a smallest vertex cut of <em>G</em>

<a id="b48"></a>

<strong><em>k</em></strong><strong>-connected graph:</strong> a graph that has a vertex connectivity no smaller than <em>k</em>

<a id="b49"></a>

<strong>edge cut of</strong> <strong><em>G</em></strong><strong>:</strong> a set of edges <em>E</em><sup>′</sup> of <em>G</em> such that <em>G</em> − <em>E</em><sup>′</sup> is disconnected

<a id="b50"></a>

<strong>𝝀</strong><strong>(</strong><strong><em>G</em></strong><strong>) (the edge connectivity of</strong> <strong><em>G</em></strong><strong>):</strong> the size of a smallest edge cut of <em>G</em>

<a id="b51"></a>

<strong>connected component of a graph</strong> <strong><em>G</em></strong><strong>:</strong> a maximal connected subgraph of <em>G</em>

<a id="b52"></a>

<strong>strongly connected directed graph:</strong> a directed graph with the property that there is a directed path from every vertex to every vertex

<a id="b53"></a>

<strong>strongly connected component of a directed graph</strong> <strong><em>G</em></strong><strong>:</strong> a maximal strongly connected subgraph of <em>G</em>

<a id="b54"></a>

<strong>Euler path:</strong> a path that contains every edge of a graph exactly once

<a id="b55"></a>

<strong>Euler circuit:</strong> a circuit that contains every edge of a graph exactly once

<a id="b56"></a>

<strong>Hamilton path:</strong> a path in a graph that passes through each vertex exactly once

<a id="b57"></a>

<strong>Hamilton circuit:</strong> a circuit in a graph that passes through each vertex exactly once

<a id="b58"></a>

<strong>weighted graph:</strong> a graph with numbers assigned to its edges

<a id="b59"></a>

<strong>shortest-path problem:</strong> the problem of determining the path in a weighted graph such that the sum of the weights of the edges in this path is a minimum over all paths between specified vertices

<a id="b60"></a>

<strong>traveling salesperson problem:</strong> the problem that asks for the circuit of shortest total length that visits every vertex of a weghted graph exactly once

<a id="b61"></a>

<strong>planar graph:</strong> a graph that can be drawn in the plane with no crossings

<a id="b62"></a>

<strong>regions of a representation of a planar graph:</strong> the regions the plane is divided into by the planar representation of the graph

<a id="b63"></a>

<strong>elementary subdivision:</strong> the removal of an edge {<em>u, v</em>} of an undirected graph and the addition of a new vertex <em>w</em> together with edges {<em>u, w</em>} and {<em>w, v</em>}

<a id="b64"></a>

<strong>homeomorphic:</strong> two undirected graphs are homeomorphic if they can be obtained from the same graph by a sequence of elementary subdivisions

<a id="b65"></a>

<strong>graph coloring:</strong> an assignment of colors to the vertices of a graph so that no two adjacent vertices have the same color

<a id="b66"></a>

<strong>chromatic number:</strong> the minimum number of colors needed in a coloring of a graph

<a id="b67"></a>

<strong>RESULTS</strong>

<a id="b68"></a>

<strong>The handshaking theorem:</strong> If <em>G</em> = (<em>V, E</em>) be an undirected graph with <em>m</em> edges, then $2m=\sum_{v\in V}\deg(v)$.

<a id="b69"></a>

<strong>Hall’s marriage theorem:</strong> The bipartite graph <em>G</em> = (<em>V, E</em>) with bipartition (<em>V</em><sub>1</sub><em>, V</em><sub>2</sub>) has a complete matching from <em>V</em><sub>1</sub> to <em>V</em><sub>2</sub> if and only if |<em>N</em>(<em>A</em>)| ≥ |<em>A</em>| for all subsets <em>A</em> of <em>V</em><sub>1</sub>.

<a id="b70"></a>

There is an Euler circuit in a connected multigraph if and only if every vertex has even degree.

<a id="b71"></a>

There is an Euler path in a connected multigraph if and only if at most two vertices have odd degree.

<a id="b72"></a>

<strong>Dijkstra’s algorithm:</strong> a procedure for finding a shortest path between two vertices in a weighted graph (see [Section 10.6](dm-10-6.md))

<a id="b73"></a>

<strong>Euler’s formula:</strong> <em>r</em> = <em>e</em> − <em>v</em> + 2 where <em>r</em>, <em>e</em>, and <em>v</em> are the number of regions of a planar representation, the number of edges, and the number of vertices, respectively, of a connected planar graph

<a id="b74"></a>

<strong>Kuratowski’s theorem:</strong> A graph is nonplanar if and only if it contains a subgraph homeomorphic to <em>K</em><sub>3</sub><sub>,</sub><sub>3</sub> or <em>K</em><sub>5</sub>. (Proof beyond the scope of this book.)

<a id="b75"></a>

<strong>The four color theorem:</strong> Every planar graph can be colored using no more than four colors. (Proof far beyond the scope of this book!)

<a id="b76"></a>

## Review Questions

<a id="b77"></a>

<strong>1. a)</strong> Define a simple graph, a multigraph, a pseudograph, a directed graph, and a directed multigraph.

<a id="b78"></a>

<strong>b)</strong> Use an example to show how each of the types of graph in part (a) can be used in modeling. For example, explain how to model different aspects of a computer network or airline routes.

<a id="b79"></a>

<strong>2.</strong> Give at least four examples of how graphs are used in modeling.

<a id="b80"></a>

<strong>3.</strong> What is the relationship between the sum of the degrees of the vertices in an undirected graph and the number of edges in this graph? Explain why this relationship holds.

<a id="b81"></a>

<strong>4.</strong> Why must there be an even number of vertices of odd degree in an undirected graph?

<a id="b82"></a>

<strong>5.</strong> What is the relationship between the sum of the in-degrees and the sum of the out-degrees of the vertices in a directed graph? Explain why this relationship holds.

<a id="b83"></a>

<strong>6.</strong> Describe the following families of graphs.

<a id="b84"></a>

<strong>a)</strong> <em>K</em><sub><em>n</em></sub>, the complete graph on <em>n</em> vertices

<a id="b85"></a>

<strong>b)</strong> <em>K</em><sub><em>m,n</em></sub>, the complete bipartite graph on <em>m</em> and <em>n</em> vertices

<a id="b86"></a>

<strong>c)</strong> <em>C</em><sub><em>n</em></sub>, the cycle with <em>n</em> vertices

<a id="b87"></a>

<strong>d)</strong> <em>W</em><sub><em>n</em></sub>, the wheel of size <em>n</em>

<a id="b88"></a>

<strong>e)</strong> <em>Q</em><sub><em>n</em></sub>, the <em>n</em>-cube

<a id="b89"></a>

<strong>7.</strong> How many vertices and how many edges are there in each of the graphs in the families in Question 6?

<a id="b90"></a>

<strong>8. a)</strong> What is a bipartite graph?

<a id="b91"></a>

<strong>b)</strong> Which of the graphs <em>K</em><sub><em>n</em></sub>, <em>C</em><sub><em>n</em></sub>, and <em>W</em><sub><em>n</em></sub> are bipartite?

<a id="b92"></a>

<strong>c)</strong> How can you determine whether an undirected graph is bipartite?

<a id="b93"></a>

<strong>9. a)</strong> Describe three different methods that can be used to represent a graph.

<a id="b94"></a>

<strong>b)</strong> Draw a simple graph with at least five vertices and eight edges. Illustrate how it can be represented using the methods you described in part (a).

<a id="b95"></a>

<strong>10. a)</strong> What does it mean for two simple graphs to be isomorphic?

<a id="b96"></a>

<strong>b)</strong> What is meant by an invariant with respect to isomorphism for simple graphs? Give at least five examples of such invariants.

<a id="b97"></a>

<strong>c)</strong> Give an example of two graphs that have the same numbers of vertices, edges, and degrees of vertices, but that are not isomorphic.

<a id="b98"></a>

<strong>d)</strong> Is a set of invariants known that can be used to efficiently determine whether two simple graphs are isomorphic?

<a id="b99"></a>

<strong>11. a)</strong> What does it mean for a graph to be connected?

<a id="b100"></a>

<strong>b)</strong> What are the connected components of a graph?

<a id="b101"></a>

<strong>12. a)</strong> Explain how an adjacency matrix can be used to represent a graph.

<a id="b102"></a>

<strong>b)</strong> How can adjacency matrices be used to determine whether a function from the vertex set of a graph <em>G</em> to the vertex set of a graph <em>H</em> is an isomorphism?

<a id="b103"></a>

<strong>c)</strong> How can the adjacency matrix of a graph be used to determine the number of paths of length <em>r</em>, where <em>r</em> is a positive integer, between two vertices of a graph?

<a id="b104"></a>

<strong>13. a)</strong> Define an Euler circuit and an Euler path in an undirected graph.

<a id="b105"></a>

<strong>b)</strong> Describe the famous Königsberg bridge problem and explain how to rephrase it in terms of an Euler circuit.

<a id="b106"></a>

<strong>c)</strong> How can it be determined whether an undirected graph has an Euler path?

<a id="b107"></a>

<strong>d)</strong> How can it be determined whether an undirected graph has an Euler circuit?

<a id="b108"></a>

<strong>14. a)</strong> Define a Hamilton circuit in a simple graph.

<a id="b109"></a>

<strong>b)</strong> Give some properties of a simple graph that imply that it does not have a Hamilton circuit.

<a id="b110"></a>

<strong>15.</strong> Give examples of at least two problems that can be solved by finding the shortest path in a weighted graph.

<a id="b111"></a>

<strong>16. a)</strong> Describe Dijkstra’s algorithm for finding the shortest path in a weighted graph between two vertices.

<a id="b112"></a>

<strong>b)</strong> Draw a weighted graph with at least 10 vertices and 20 edges. Use Dijkstra’s algorithm to find the shortest path between two vertices of your choice in the graph.

<a id="b113"></a>

<strong>17. a)</strong> What does it mean for a graph to be planar?

<a id="b114"></a>

<strong>b)</strong> Give an example of a nonplanar graph.

<a id="b115"></a>

<strong>18. a)</strong> What is Euler’s formula for connected planar graphs?

<a id="b116"></a>

<strong>b)</strong> How can Euler’s formula for planar graphs be used to show that a simple graph is nonplanar?

<a id="b117"></a>

<strong>19.</strong> State Kuratowski’s theorem on the planarity of graphs and explain how it characterizes which graphs are planar.

<a id="b118"></a>

<strong>20. a)</strong> Define the chromatic number of a graph.

<a id="b119"></a>

<strong>b)</strong> What is the chromatic number of the graph <em>K</em><sub><em>n</em></sub> when <em>n</em> is a positive integer?

<a id="b120"></a>

<strong>c)</strong> What is the chromatic number of the graph <em>C</em><sub><em>n</em></sub> when <em>n</em> is an integer greater than 2?

<a id="b121"></a>

<strong>d)</strong> What is the chromatic number of the graph <em>K</em><sub><em>m,n</em></sub> when <em>m</em> and <em>n</em> are positive integers?

<a id="b122"></a>

<strong>21.</strong> State the four color theorem. Are there graphs that cannot be colored with four colors?

<a id="b123"></a>

<strong>22.</strong> Explain how graph coloring can be used in modeling. Use at least two different examples.

<a id="b124"></a>

## Supplementary Exercises

<a id="b125"></a>

<strong>1.</strong> How many edges does a 50-regular graph with 100 vertices have?

[答案](dm-answers-10.md#b279)

<a id="b126"></a>

<strong>2.</strong> How many nonisomorphic subgraphs does <em>K</em><sub>3</sub> have?

[题解](dm-sup-10-supp.md#b0)

<a id="b127"></a>

In Exercises 3–5 determine whether two given graphs are isomorphic.

<a id="b128"></a>

<strong>3.</strong>

[答案](dm-answers-10.md#b280)

<a id="b129"></a>

![Exercise 3 · PDF 797](../../assets/dm/p0797-fig01.svg)

<a id="b130"></a>

<strong>4.</strong>

[题解](dm-sup-10-supp.md#b1)

<a id="b131"></a>

![Exercise 4 · PDF 797](../../assets/dm/p0797-fig02.svg)

<a id="b132"></a>

<strong>∗5.</strong>

[答案](dm-answers-10.md#b281)

<a id="b133"></a>

![Exercise 5 · PDF 798](../../assets/dm/p0798-fig01.svg)

<a id="b134"></a>

The <strong>complete</strong> <strong><em>m</em></strong><strong>-partite graph</strong> $K_{n_{1},n_{2},\ldots,n_{m}}$ has vertices partitioned into <em>m</em> subsets of <em>n</em><sub>1</sub><em>, n</em><sub>2</sub>, … <em>, n</em><sub><em>m</em></sub> elements each, and vertices are adjacent if and only if they are in different subsets in the partition.

<a id="b135"></a>

<strong>6.</strong> Draw these graphs.

[题解](dm-sup-10-supp.md#b2)

<a id="b136"></a>

<strong>a)</strong> <em>K</em><sub>1</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>3</sub>

<a id="b137"></a>

<strong>b)</strong> <em>K</em><sub>2</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>2</sub>

<a id="b138"></a>

<strong>c)</strong> <em>K</em><sub>1</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>3</sub>

<a id="b139"></a>

<strong>∗7.</strong> How many vertices and how many edges does the complete <em>m</em>-partite graph $K_{n_{1},n_{2},\ldots,n_{m}}$ have?

[答案](dm-answers-10.md#b282)

<a id="b140"></a>

<strong>8.</strong> Prove or disprove that there are always two vertices of the same degree in a finite multigraph having at least two vertices.

[题解](dm-sup-10-supp.md#b4)

<a id="b141"></a>

<strong>9.</strong> Let <em>G</em> = (<em>V, E</em>) be an undirected graph and let <em>A ⊆ V</em> and <em>B ⊆ V</em>. Show that

[答案](dm-answers-10.md#b283)

<a id="b142"></a>

<strong>a)</strong> <em>N</em>(<em>A</em> ∪ <em>B</em>) = <em>N</em>(<em>A</em>) ∪ <em>N</em>(<em>B</em>).

<a id="b143"></a>

<strong>b)</strong> <em>N</em>(<em>A</em> ∩ <em>B</em>) <em>⊆ N</em>(<em>A</em>) ∩ <em>N</em>(<em>B</em>), and give an example where <em>N</em>(<em>A</em> ∩ <em>B</em>) ≠ <em>N</em>(<em>A</em>) ∩ <em>N</em>(<em>B</em>).

<a id="b144"></a>

<strong>10.</strong> Let <em>G</em> = (<em>V, E</em>) be an undirected graph. Show that

[题解](dm-sup-10-supp.md#b6)

<a id="b145"></a>

<strong>a)</strong> |<em>N</em>(<em>v</em>)| ≤ deg(<em>v</em>) for all <em>v</em> ∈ <em>V</em>.

<a id="b146"></a>

<strong>b)</strong> |<em>N</em>(<em>v</em>)| = deg <em>v</em> for all <em>v</em> ∈ <em>V</em> if and only if <em>G</em> is a simple graph.

<a id="b147"></a>

Suppose that <em>S</em><sub>1</sub><em>, S</em><sub>2</sub>, … <em>, S</em><sub><em>n</em></sub> is a collection of subsets of a set <em>S</em> where <em>n</em> is a positive integer. A <strong>system of distinct</strong> <strong>representatives (SDR)</strong> for this family is an ordered <em>n</em>-tuple (<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub>) with the property that <em>a</em><sub><em>i</em></sub> ∈ <em>S</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, … <em>, n</em> and <em>a</em><sub><em>i</em></sub> ≠ <em>a</em><sub><em>j</em></sub> for all <em>i</em> ≠ <em>j</em>.

<a id="b148"></a>

<strong>11.</strong> Find a SDR for the sets <em>S</em><sub>1</sub> = {<em>a, c, m, e</em>}, <em>S</em><sub>2</sub> = {<em>m, a, c, e</em>}, <em>S</em><sub>3</sub> = {<em>a, p, e, x</em>}, <em>S</em><sub>4</sub> = {<em>x, e, n, a</em>}, <em>S</em><sub>5</sub> = {<em>n, a, m, e</em>}, and <em>S</em><sub>6</sub> = {<em>e, x, a, m</em>}.

[答案](dm-answers-10.md#b284)

<a id="b149"></a>

<strong>12.</strong> Use Hall’s marriage theorem to show that a collection of finite subsets <em>S</em><sub>1</sub><em>, S</em><sub>2</sub>, … <em>, S</em><sub><em>n</em></sub> of a set <em>S</em> has a SDR (<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub>) if and only if $|\bigcup_{i\in I}S_{i}|\geq |I|$ for all subsets <em>I</em> of {1, 2, … <em>, n</em>}.

[题解](dm-sup-10-supp.md#b8)

<a id="b150"></a>

<strong>13. a)</strong> Use Exercise 12 to show that the collection of sets <em>S</em><sub>1</sub> = {<em>a, b, c</em>}, <em>S</em><sub>2</sub> = {<em>b, c, d</em>}, <em>S</em><sub>3</sub> = {<em>a, b, d</em>}, <em>S</em><sub>4</sub> = {<em>b, c, d</em>} has a SDR without finding one explicitly.

[答案](dm-answers-10.md#b285)

<a id="b151"></a>

<strong>b)</strong> Find a SDR for the family of four sets in part (a).

<a id="b152"></a>

<strong>14.</strong> Use Exercise 12 to show that collection of sets <em>S</em><sub>1</sub> = {<em>a, b, c</em>}, <em>S</em><sub>2</sub> = {<em>a, c</em>}, <em>S</em><sub>3</sub> = {<em>c, d, e</em>}, <em>S</em><sub>4</sub> = {<em>b, c</em>}, <em>S</em><sub>5</sub> = {<em>d, e, f</em> }, <em>S</em><sub>6</sub> = {<em>a, c, e</em>}, and <em>S</em><sub>7</sub> = {<em>a, b</em>} does not have a SDR.

[题解](dm-sup-10-supp.md#b9)

<a id="b153"></a>

The <strong>clustering coefficient</strong> <em>C</em>(<em>G</em>) of a simple graph <em>G</em> is the probability that if <em>u</em> and <em>v</em> are neighbors and <em>v</em> and <em>w</em> are neighbors, then <em>u</em> and <em>w</em> are neighbors, where <em>u</em>, <em>v</em>, and <em>w</em> are distinct vertices of <em>G</em>.

<a id="b154"></a>

<strong>15.</strong> We say that three vertices <em>u</em>, <em>v</em>, and <em>w</em> of a simple graph <em>G</em> form a triangle if there are edges connecting all three pairs of these vertices. Find a formula for <em>C</em>(<em>G</em>) in terms of the number of triangles in <em>G</em> and the number of paths of length two in the graph. \[<em>Hint:</em> Count each triangle in the graph once for each order of three vertices that form it.\]

[答案](dm-answers-10.md#b286)

<a id="b155"></a>

<strong>16.</strong> Find the clustering coefficient of each of the graphs in [Exercise 20](dm-10-2.md#b196) of [Section 10.2](dm-10-2.md).

[题解](dm-sup-10-supp.md#b10)

<a id="b156"></a>

<strong>17.</strong> Explain what the clustering coefficient measures in each of these graphs.

[答案](dm-answers-10.md#b287)

<a id="b157"></a>

<strong>a)</strong> the Hollywood graph

<a id="b158"></a>

<strong>b)</strong> the graph of Facebook friends

<a id="b159"></a>

<strong>c)</strong> the academic collaboration graph for researchers in graph theory

<a id="b160"></a>

<strong>d)</strong> the protein interaction graph for a human cell

<a id="b161"></a>

<strong>e)</strong> the graph representing the routers and communications links that make up the worldwide Internet

<a id="b162"></a>

<strong>18.</strong> For each of the graphs in Exercise 17, explain whether you would expect its clustering coefficient to be closer to 0<em>.</em>01 or to 0<em>.</em>10 and why you expect this.

[题解](dm-sup-10-supp.md#b16)

<a id="b163"></a>

A <strong>clique</strong> in a simple undirected graph is a complete subgraph that is not contained in any larger complete subgraph. In Exercises 19–21 find all cliques in the graph shown.

<a id="b164"></a>

<strong>19.</strong>

[答案](dm-answers-10.md#b288)

<a id="b165"></a>

![Exercise 19 · PDF 798](../../assets/dm/p0798-fig02.svg)

<a id="b166"></a>

<strong>20.</strong>

[题解](dm-sup-10-supp.md#b21)

<a id="b167"></a>

![Exercise 20 · PDF 798](../../assets/dm/p0798-fig03.svg)

<a id="b168"></a>

<strong>21.</strong>

[答案](dm-answers-10.md#b289)

<a id="b169"></a>

![Exercise 21 · PDF 799](../../assets/dm/p0799-fig01.svg)

<a id="b170"></a>

A <strong>dominating set</strong> of vertices in a simple graph is a set of vertices such that every other vertex is adjacent to at least one vertex of this set. A dominating set with the least number of vertices is called a <strong>minimum dominating set</strong>. In Exercises 22–24 find a minimum dominating set for the given graph.

<a id="b171"></a>

<strong>22.</strong>

[题解](dm-sup-10-supp.md#b22)

<a id="b172"></a>

![Exercise 22 · PDF 799](../../assets/dm/p0799-fig02.svg)

<a id="b173"></a>

<strong>23.</strong>

[答案](dm-answers-10.md#b290)

<a id="b174"></a>

![Exercise 23 · PDF 799](../../assets/dm/p0799-fig03.svg)

<a id="b175"></a>

<strong>24.</strong>

[题解](dm-sup-10-supp.md#b23)

<a id="b176"></a>

![Exercise 24 · PDF 799](../../assets/dm/p0799-fig04.svg)

<a id="b177"></a>

A simple graph can be used to determine the minimum number of queens on a chessboard that control the entire chessboard. An <em>n</em> × <em>n</em> chessboard has <em>n</em><sup>2</sup> squares in an <em>n</em> × <em>n</em> configuration. A queen in a given position controls all squares in the same row, the same column, and on the two diagonals containing this square, as illustrated. The appropriate simple graph has <em>n</em><sup>2</sup> vertices, one for each square, and two vertices are adjacent if a queen in the square represented by one of the vertices controls the square represented by the other vertex.

<a id="b178"></a>

![Figure · PDF 799](../../assets/dm/p0799-fig05.svg)

<a id="b179"></a>

<strong>25.</strong> Construct the simple graph representing the <em>n</em> × <em>n</em> chessboard with edges representing the control of squares by queens for

[答案](dm-answers-10.md#b291)

<a id="b180"></a>

<strong>a)</strong> <em>n</em> = 3.

<a id="b181"></a>

<strong>b)</strong> <em>n</em> = 4.

<a id="b182"></a>

<strong>26.</strong> Explain how the concept of a minimum dominating set applies to the problem of determining the minimum number of queens controlling an <em>n</em> × <em>n</em> chessboard.

[题解](dm-sup-10-supp.md#b24)

<a id="b183"></a>

<strong>∗∗27.</strong> Find the minimum number of queens controlling an <em>n</em> × <em>n</em> chessboard for

[答案](dm-answers-10.md#b293)

<a id="b184"></a>

<strong>a)</strong> <em>n</em> = 3.

<a id="b185"></a>

<strong>b)</strong> <em>n</em> = 4.

<a id="b186"></a>

<strong>c)</strong> <em>n</em> = 5.

<a id="b187"></a>

<strong>28.</strong> Suppose that <em>G</em><sub>1</sub> and <em>H</em><sub>1</sub> are isomorphic and that <em>G</em><sub>2</sub> and <em>H</em><sub>2</sub> are isomorphic. Prove or disprove that <em>G</em><sub>1</sub> ∪ <em>G</em><sub>2</sub> and <em>H</em><sub>1</sub> ∪ <em>H</em><sub>2</sub> are isomorphic.

[题解](dm-sup-10-supp.md#b25)

<a id="b188"></a>

<strong>29.</strong> Show that each of these properties is an invariant that isomorphic simple graphs either both have or both do not have.

[答案](dm-answers-10.md#b294)

<a id="b189"></a>

<strong>a)</strong> connectedness

<a id="b190"></a>

<strong>b)</strong> the existence of a Hamilton circuit

<a id="b191"></a>

<strong>c)</strong> the existence of an Euler circuit

<a id="b192"></a>

<strong>d)</strong> having crossing number <em>C</em>

<a id="b193"></a>

<strong>e)</strong> having <em>n</em> isolated vertices

<a id="b194"></a>

<strong>f)</strong> being bipartite

<a id="b195"></a>

<strong>30.</strong> How can the adjacency matrix of $\overline{G}$ be found from the adjacency matrix of <em>G</em>, where <em>G</em> is a simple graph?

[题解](dm-sup-10-supp.md#b26)

<a id="b196"></a>

<strong>31.</strong> How many nonisomorphic connected bipartite simple graphs are there with four vertices?

[答案](dm-answers-10.md#b296)

<a id="b197"></a>

<strong>∗32.</strong> How many nonisomorphic simple connected graphs with five vertices are there

[题解](dm-sup-10-supp.md#b27)

<a id="b198"></a>

<strong>a)</strong> with no vertex of degree more than two?

<a id="b199"></a>

<strong>b)</strong> with chromatic number equal to four?

<a id="b200"></a>

<strong>c)</strong> that are nonplanar?

<a id="b201"></a>

A directed graph is <strong>self-converse</strong> if it is isomorphic to its converse.

<a id="b202"></a>

<strong>33.</strong> Determine whether the following graphs are self-converse.

[答案](dm-answers-10.md#b297)

<a id="b203"></a>

<strong>a)</strong>

<a id="b204"></a>

![Figure · PDF 799](../../assets/dm/p0799-fig06.svg)

<a id="b205"></a>

<strong>b)</strong>

<a id="b206"></a>

![Figure · PDF 799](../../assets/dm/p0799-fig07.svg)

<a id="b207"></a>

<strong>34.</strong> Show that if the directed graph <em>G</em> is self-converse and <em>H</em> is a directed graph isomorphic to <em>G</em>, then <em>H</em> is also self-converse.

[题解](dm-sup-10-supp.md#b30)

<a id="b208"></a>

An <strong>orientation</strong> of an undirected simple graph is an assignment of directions to its edges such that the resulting directed graph is strongly connected. When an orientation of an undirected graph exists, this graph is called <strong>orientable</strong>. In Exercises 35–37 determine whether the given simple graph is orientable.

<a id="b209"></a>

<strong>35.</strong>

[答案](dm-answers-10.md#b298)

<a id="b210"></a>

![Exercise 35 · PDF 800](../../assets/dm/p0800-fig01.svg)

<a id="b211"></a>

<strong>36.</strong>

[题解](dm-sup-10-supp.md#b31)

<a id="b212"></a>

![Exercise 36 · PDF 800](../../assets/dm/p0800-fig02.svg)

<a id="b213"></a>

<strong>37.</strong>

[答案](dm-answers-10.md#b299)

<a id="b214"></a>

![Exercise 37 · PDF 800](../../assets/dm/p0800-fig03.svg)

<a id="b215"></a>

<strong>38.</strong> Because traffic is growing heavy in the central part of a city, traffic engineers are planning to change all the streets, which are currently two-way, into one-way streets. Explain how to model this problem.

[题解](dm-sup-10-supp.md#b32)

<a id="b216"></a>

<strong>∗39.</strong> Show that a graph is not orientable if it has a cut edge.

[答案](dm-answers-10.md#b300)

<a id="b217"></a>

A <strong>tournament</strong> is a simple directed graph such that if <em>u</em> and <em>v</em> are distinct vertices in the graph, exactly one of (<em>u, v</em>) and (<em>v, u</em>) is an edge of the graph.

<a id="b218"></a>

<strong>40.</strong> How many different tournaments are there with <em>n</em> vertices?

[题解](dm-sup-10-supp.md#b33)

<a id="b219"></a>

<strong>41.</strong> What is the sum of the in-degree and out-degree of a vertex in a tournament?

[答案](dm-answers-10.md#b301)

<a id="b220"></a>

<strong>∗42.</strong> Show that every tournament has a Hamilton path.

[题解](dm-sup-10-supp.md#b34)

<a id="b221"></a>

<strong>43.</strong> Given two chickens in a flock, one of them is dominant. This defines the <strong>pecking order</strong> of the flock. How can a tournament be used to model pecking order?

[答案](dm-answers-10.md#b302)

<a id="b222"></a>

<strong>44.</strong> Suppose that a connected graph <em>G</em> has <em>n</em> vertices and vertex connectivity 𝜅(<em>G</em>) = <em>k</em>. Show that <em>G</em> must have at least ⌈<em>kn</em>∕2⌉ edges.

[题解](dm-sup-10-supp.md#b35)

<a id="b223"></a>

A connected graph <em>G</em> = (<em>V, E</em>) with <em>n</em> vertices and <em>m</em> edges is said to have <strong>optimal connectivity</strong> if 𝜅(<em>G</em>) = 𝜆(<em>G</em>) = min<sub><em>v</em></sub><sub>∈</sub><sub><em>V</em></sub> deg <em>v</em> = 2<em>m</em>∕<em>n</em>.

<a id="b224"></a>

<strong>45.</strong> Show that a connected graph with optimal connectivity must be regular.

[答案](dm-answers-10.md#b303)

<a id="b225"></a>

<strong>46.</strong> Show these graphs have optimal connectivity.

[题解](dm-sup-10-supp.md#b36)

<a id="b226"></a>

<strong>a)</strong> <em>C</em><sub><em>n</em></sub> for <em>n</em> ≥ 3

<a id="b227"></a>

<strong>b)</strong> <em>K</em><sub><em>n</em></sub> for <em>n</em> ≥ 3

<a id="b228"></a>

<strong>c)</strong> <em>K</em><sub><em>r,r</em></sub> for <em>r</em> ≥ 2

<a id="b229"></a>

<strong>∗47.</strong> Find the two nonisomorphic simple graphs with six vertices and nine edges that have optimal connectivity.

[答案](dm-answers-10.md#b304)

<a id="b230"></a>

<strong>48.</strong> Suppose that <em>G</em> is a connected multigraph with 2<em>k</em> vertices of odd degree. Show that there exist <em>k</em> subgraphs that have <em>G</em> as their union, where each of these subgraphs has an Euler path and where no two of these subgraphs have an edge in common. \[<em>Hint:</em> Add <em>k</em> edges to the graph connecting pairs of vertices of odd degree and use an Euler circuit in this larger graph.\]

[题解](dm-sup-10-supp.md#b40)

<a id="b231"></a>

In Exercises 49 and 50 we consider a puzzle posed by Petković in \[Pe09\] (based on a problem in \[AvCh80\]). Suppose that King Arthur has gathered his 2<em>n</em> knights of the Round Table for an important council. Every two knights are either friends or enemies, and each knight has no more than <em>n</em> − 1 enemies among the other 2<em>n</em> − 1 knights. The puzzle asks whether King Arthur can seat his knights around the Round Table so that each knight has two friends for his neighbors.

<a id="b232"></a>

<strong>49. a)</strong> Show that the puzzle can be reduced to determining whether there is a Hamilton circuit in the graph in which each knight is represented by a vertex and two knights are connected in the graph if they are friends.

[答案](dm-answers-10.md#b305)

<a id="b233"></a>

<strong>b)</strong> Answer the question posed in the puzzle. \[<em>Hint:</em> Use Dirac’s theorem.\]

<a id="b234"></a>

<strong>50.</strong> Suppose that are eight knights Alynore, Bedivere, Degore, Gareth, Kay, Lancelot, Perceval, and Tristan. Their lists of enemies are A (D, G, P), B (K, P, T), D (A, G, L), G (A, D, T), K (B, L, P), L (D, K, T), P (A, B, K), T (B, G, L), where we have represented each knight by the first letter of his name and shown the list of enemies of that knight following this first letter. Draw the graph representing these eight knights and their friends and find a seating arrangement where each knight sits next to two friends.

[题解](dm-sup-10-supp.md#b41)

<a id="b235"></a>

<strong>∗51.</strong> Let <em>G</em> be a simple graph with <em>n</em> vertices. The <strong>bandwidth</strong> of <em>G</em>, denoted by <em>B</em>(<em>G</em>), is the minimum, over all permutations <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub> of the vertices of <em>G</em>, of max{|<em>i</em> − <em>j</em>| <em>a</em><sub><em>i</em></sub> and <em>a</em><sub><em>j</em></sub> are adjacent}. That is, the bandwidth is the minimum over all listings of the vertices of the maximum difference in the indices assigned to adjacent vertices. Find the bandwidths of these graphs.

[答案](dm-answers-10.md#b306)

<a id="b236"></a>

<strong>a)</strong> <em>K</em><sub>5</sub>

<a id="b237"></a>

<strong>b)</strong> <em>K</em><sub>1</sub><sub>,</sub><sub>3</sub>

<a id="b238"></a>

<strong>c)</strong> <em>K</em><sub>2</sub><sub>,</sub><sub>3</sub>

<a id="b239"></a>

<strong>d)</strong> <em>K</em><sub>3</sub><sub>,</sub><sub>3</sub>

<a id="b240"></a>

<strong>e)</strong> <em>Q</em><sub>3</sub>

<a id="b241"></a>

<strong>f)</strong> <em>C</em><sub>5</sub>

<a id="b242"></a>

<strong>∗52.</strong> The <strong>distance</strong> between two distinct vertices <em>v</em><sub>1</sub> and <em>v</em><sub>2</sub> of a connected simple graph is the length (number of edges) of the shortest path between <em>v</em><sub>1</sub> and <em>v</em><sub>2</sub>. The <strong>radius</strong> of a graph is the minimum over all vertices <em>v</em> of the maximum distance from <em>v</em> to another vertex. The <strong>diameter</strong> of a graph is the maximum distance between two distinct vertices. Find the radius and diameter of

[题解](dm-sup-10-supp.md#b43)

<a id="b243"></a>

<strong>a)</strong> <em>K</em><sub>6</sub>.

<a id="b244"></a>

<strong>b)</strong> <em>K</em><sub>4</sub><sub>,</sub><sub>5</sub>.

<a id="b245"></a>

<strong>c)</strong> <em>Q</em><sub>3</sub>.

<a id="b246"></a>

<strong>d)</strong> <em>C</em><sub>6</sub>.

<a id="b247"></a>

<strong>∗53. a)</strong> Show that if the diameter of the simple graph <em>G</em> is at least four, then the diameter of its complement $\overline{G}$ is no more than two.

[答案](dm-answers-10.md#b307)

<a id="b248"></a>

<strong>b)</strong> Show that if the diameter of the simple graph <em>G</em> is at least three, then the diameter of its complement $\overline{G}$ is no more than three.

<a id="b249"></a>

<strong>∗54.</strong> Suppose that a multigraph has 2<em>m</em> vertices of odd degree. Show that any circuit that contains every edge of the graph must contain at least <em>m</em> edges more than once.

[题解](dm-sup-10-supp.md#b47)

<a id="b250"></a>

<strong>55.</strong> Find the second shortest path between the vertices <em>a</em> and <em>z</em> in [Figure 3](dm-10-6.md#b15) of [Section 10.6](dm-10-6.md).

[答案](dm-answers-10.md#b308)

<a id="b251"></a>

<strong>56.</strong> Devise an algorithm for finding the second shortest path between two vertices in a simple connected weighted graph.

[题解](dm-sup-10-supp.md#b48)

<a id="b252"></a>

<strong>57.</strong> Find the shortest path between the vertices <em>a</em> and <em>z</em> that passes through the vertex <em>f</em> in the weighted graph in [Exercise 3](dm-10-6.md#b72) in [Section 10.6](dm-10-6.md).

[答案](dm-answers-10.md#b309)

<a id="b253"></a>

<strong>58.</strong> Devise an algorithm for finding the shortest path between two vertices in a simple connected weighted graph that passes through a specified third vertex.

[题解](dm-sup-10-supp.md#b49)

<a id="b254"></a>

<strong>∗59.</strong> Show that if <em>G</em> is a simple graph with at least 11 vertices, then either <em>G</em> or $\overline{G}$, the complement of <em>G</em>, is nonplanar.

[答案](dm-answers-10.md#b310)

<a id="b255"></a>

A set of vertices in a graph is called <strong>independent</strong> if no two vertices in the set are adjacent. The <strong>independence number</strong> of a graph is the maximum number of vertices in an independent set of vertices for the graph.

<a id="b256"></a>

<strong>∗60.</strong> What is the independence number of

[题解](dm-sup-10-supp.md#b50)

<a id="b257"></a>

<strong>a)</strong> <em>K</em><sub><em>n</em></sub>?

<a id="b258"></a>

<strong>b)</strong> <em>C</em><sub><em>n</em></sub>?

<a id="b259"></a>

<strong>c)</strong> <em>Q</em><sub><em>n</em></sub>?

<a id="b260"></a>

<strong>d)</strong> <em>K</em><sub><em>m,n</em></sub>?

<a id="b261"></a>

<strong>61.</strong> Show that the number of vertices in a simple graph is less than or equal to the product of the independence number and the chromatic number of the graph.

[答案](dm-answers-10.md#b311)

<a id="b262"></a>

<strong>62.</strong> Show that the chromatic number of a graph is less than or equal to <em>n</em> − <em>i</em> + 1, where <em>n</em> is the number of vertices in the graph and <em>i</em> is the independence number of this graph.

[题解](dm-sup-10-supp.md#b54)

<a id="b263"></a>

<strong>63.</strong> Suppose that to generate a random simple graph with <em>n</em> vertices we first choose a real number <em>p</em> with 0 ≤ <em>p</em> ≤ 1. For each of the <em>C</em>(<em>n,</em> 2) pairs of distinct vertices we generate a random number <em>x</em> between 0 and 1. If 0 ≤ <em>x</em> ≤ <em>p</em>, we connect these two vertices with an edge; otherwise these vertices are not connected.

[答案](dm-answers-10.md#b312)

<a id="b264"></a>

<strong>a)</strong> What is the probability that a graph with <em>m</em> edges where 0 ≤ <em>m</em> ≤ <em>C</em>(<em>n,</em> 2) is generated?

<a id="b265"></a>

<strong>b)</strong> What is the expected number of edges in a randomly generated graph with <em>n</em> vertices if each edge is included with probability <em>p</em>?

<a id="b266"></a>

<strong>c)</strong> Show that if <em>p</em> = 1∕2 then every simple graph with <em>n</em> vertices is equally likely to be generated.

<a id="b267"></a>

A property retained whenever additional edges are added to a simple graph (without adding vertices) is called <strong>monotone</strong> <strong>increasing</strong>, and a property that is retained whenever edges are removed from a simple graph (without removing vertices) is called <strong>monotone decreasing</strong>.

<a id="b268"></a>

<strong>64.</strong> For each of these properties, determine whether it is monotone increasing and determine whether it is monotone decreasing.

[题解](dm-sup-10-supp.md#b55)

<a id="b269"></a>

<strong>a)</strong> The graph <em>G</em> is connected.

<a id="b270"></a>

<strong>b)</strong> The graph <em>G</em> is not connected.

<a id="b271"></a>

<strong>c)</strong> The graph <em>G</em> has an Euler circuit.

<a id="b272"></a>

<strong>d)</strong> The graph <em>G</em> has a Hamilton circuit.

<a id="b273"></a>

<strong>e)</strong> The graph <em>G</em> is planar.

<a id="b274"></a>

<strong>f)</strong> The graph <em>G</em> has chromatic number four.

<a id="b275"></a>

<strong>g)</strong> The graph <em>G</em> has radius three.

<a id="b276"></a>

<strong>h)</strong> The graph <em>G</em> has diameter three.

<a id="b277"></a>

<strong>65.</strong> Show that the graph property <em>P</em> is monotone increasing if and only if the graph property <em>Q</em> is monotone decreasing where <em>Q</em> is the property of not having property <em>P</em>.

[答案](dm-answers-10.md#b313)

<a id="b278"></a>

<strong>∗∗66.</strong> Suppose that <em>P</em> is a monotone increasing property of simple graphs. Show that the probability a random graph with <em>n</em> vertices has property <em>P</em> is a monotonic nondecreasing function of <em>p</em>, the probability an edge is chosen to be in the graph.

[题解](dm-sup-10-supp.md#b63)

<a id="b279"></a>

## Computer Projects

<a id="b280"></a>

> <strong>Write programs with these input and output.</strong>

<a id="b281"></a>

<strong>1.</strong> Given the vertex pairs associated to the edges of an undirected graph, find the degree of each vertex.

<a id="b282"></a>

<strong>2.</strong> Given the ordered pairs of vertices associated to the edges of a directed graph, determine the in-degree and out-degree of each vertex.

<a id="b283"></a>

<strong>3.</strong> Given the list of edges of a simple graph, determine whether the graph is bipartite.

<a id="b284"></a>

<strong>4.</strong> Given the vertex pairs associated to the edges of a graph, construct an adjacency matrix for the graph. (Produce

<a id="b285"></a>

a version that works when loops, multiple edges, or directed edges are present.)

<a id="b286"></a>

<strong>5.</strong> Given an adjacency matrix of a graph, list the edges of this graph and give the number of times each edge appears.

<a id="b287"></a>

<strong>6.</strong> Given the vertex pairs associated to the edges of an undirected graph and the number of times each edge appears, construct an incidence matrix for the graph.

<a id="b288"></a>

<strong>7.</strong> Given an incidence matrix of an undirected graph, list its edges and give the number of times each edge appears.

<a id="b289"></a>

<strong>8.</strong> Given a positive integer <em>n</em>, generate a simple graph with <em>n</em> vertices by producing an adjacency matrix for the graph so that all simple graphs with <em>n</em> vertices are equally likely to be generated.

<a id="b290"></a>

<strong>9.</strong> Given a positive integer <em>n</em>, generate a simple directed graph with <em>n</em> vertices by producing an adjacency matrix for the graph so that all simple directed graphs with <em>n</em> vertices are equally likely to be generated.

<a id="b291"></a>

<strong>10.</strong> Given the lists of edges of two simple graphs with no more than six vertices, determine whether the graphs are isomorphic.

<a id="b292"></a>

<strong>11.</strong> Given an adjacency matrix of a graph and a positive integer <em>n</em>, find the number of paths of length <em>n</em> between two vertices. (Produce a version that works for directed and undirected graphs.)

<a id="b293"></a>

<strong>∗12.</strong> Given the list of edges of a simple graph, determine whether it is connected and find the number of connected components if it is not connected.

<a id="b294"></a>

<strong>13.</strong> Given the vertex pairs associated to the edges of a multigraph, determine whether it has an Euler circuit and, if not, whether it has an Euler path. Construct an Euler path or circuit if it exists.

<a id="b295"></a>

<strong>∗14.</strong> Given the ordered pairs of vertices associated to the edges of a directed multigraph, construct an Euler path or Euler circuit, if such a path or circuit exists.

<a id="b296"></a>

<strong>∗∗15.</strong> Given the list of edges of a simple graph, produce a Hamilton circuit, or determine that the graph does not have such a circuit.

<a id="b297"></a>

<strong>∗∗16.</strong> Given the list of edges of a simple graph, produce a Hamilton path, or determine that the graph does not have such a path.

<a id="b298"></a>

<strong>17.</strong> Given the list of edges and weights of these edges of a weighted connected simple graph and two vertices in this graph, find the length of a shortest path between them using Dijkstra’s algorithm. Also, find a shortest path.

<a id="b299"></a>

<strong>18.</strong> Given the list of edges of an undirected graph, find a coloring of this graph using the algorithm given in the exercise set of [Section 10.8](dm-10-8.md).

<a id="b300"></a>

<strong>19.</strong> Given a list of students and the courses that they are enrolled in, construct a schedule of final exams.

<a id="b301"></a>

<strong>20.</strong> Given the distances between pairs of television stations and the minimum allowable distance between stations, assign frequencies to these stations.

<a id="b302"></a>

## Computations and Explorations

<a id="b303"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b304"></a>

<strong>1.</strong> Display all simple graphs with four vertices.

<a id="b305"></a>

<strong>2.</strong> Display a full set of nonisomorphic simple graphs with six vertices.

<a id="b306"></a>

<strong>3.</strong> Display a full set of nonisomorphic directed graphs with four vertices.

<a id="b307"></a>

<strong>4.</strong> Generate at random 10 different simple graphs each with 20 vertices so that each such graph is equally likely to be generated.

<a id="b308"></a>

<strong>5.</strong> Construct a Gray code where the code words are bit strings of length six.

<a id="b309"></a>

<strong>6.</strong> Construct knight’s tours on chessboards of various sizes.

<a id="b310"></a>

<strong>7.</strong> Determine whether each of the graphs you generated in Exercise 4 of this set is planar. If you can, determine the thickness of each of the graphs that are not planar.

<a id="b311"></a>

<strong>8.</strong> Determine whether each of the graphs you generated in Exercise 4 of this set is connected. If a graph is not connected, determine the number of connected components of the graph.

<a id="b312"></a>

<strong>9.</strong> Generate at random simple graphs with 10 vertices. Stop when you have constructed one with an Euler circuit. Display an Euler circuit in this graph.

<a id="b313"></a>

<strong>10.</strong> Generate at random simple graphs with 10 vertices. Stop when you have constructed one with a Hamilton circuit. Display a Hamilton circuit in this graph.

<a id="b314"></a>

<strong>11.</strong> Find the chromatic number of each of the graphs you generated in Exercise 4 of this set.

<a id="b315"></a>

<strong>∗∗12.</strong> Find the shortest path a traveling salesperson can take to visit each of the capitals of the 50 states in the United States, traveling by air between cities in a straight line.

<a id="b316"></a>

<strong>∗13.</strong> Estimate the probability that a randomly generated simple graph with <em>n</em> vertices is connected for each positive integer <em>n</em> not exceeding ten by generating a set of random simple graphs and determining whether each is connected.

<a id="b317"></a>

<strong>∗∗14.</strong> Work on the problem of determining whether the crossing number of <em>K</em><sub>7</sub><sub>,</sub><sub>7</sub> is 77, 79, or 81. It is known that it equals one of these three values.

<a id="b318"></a>

## Writing Projects

<a id="b319"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b320"></a>

<strong>1.</strong> Describe the origins and development of graph theory prior to the year 1900.

<a id="b321"></a>

<strong>2.</strong> Discuss the applications of graph theory to the study of ecosystems.

<a id="b322"></a>

<strong>3.</strong> Discuss the applications of graph theory to sociology and psychology.

<a id="b323"></a>

<strong>4.</strong> Discuss what can be learned by investigating the properties of the web graph.

<a id="b324"></a>

<strong>5.</strong> Explain what community structure is in a graph representing a network, such as a social network, a computer network, an information network, or a biological network. Define what a community in such a graph is, and explain what communities represent in graphs representing the types of networks listed.

<a id="b325"></a>

<strong>6.</strong> Describe some of the algorithms used to detect communities in graphs representing networks of the types listed in Question 5.

<a id="b326"></a>

<strong>7.</strong> Describe algorithms for drawing a graph on paper or on a display given the vertices and edges of the graph. What considerations arise in drawing a graph so that it has the best appearance for understanding its properties?

<a id="b327"></a>

<strong>8.</strong> Explain how graph theory can help uncover networks of criminals or terrorists by studying relevant social and communication networks.

<a id="b328"></a>

<strong>9.</strong> What are some of the capabilities that a software tool for inputting, displaying, and manipulating graphs should have? Which of these capabilities do available tools have?

<a id="b329"></a>

<strong>10.</strong> Describe some of the algorithms available for determining whether two graphs are isomorphic and the computational complexity of these algorithms. What is the most efficient such algorithm currently known?

<a id="b330"></a>

<strong>11.</strong> What is the subgraph isomorphism problem and what are some of its important applications, including those to chemistry, bioinformatics, electronic circuit design, and computer vision?

<a id="b331"></a>

<strong>12.</strong> Explain what the area of graph mining, an important area of data mining, is and describe some of the basic techniques used in graph mining.

<a id="b332"></a>

<strong>13.</strong> Describe how Euler paths can be used to help determine DNA sequences.

<a id="b333"></a>

<strong>14.</strong> Define <em>de Bruijn sequences</em> and discuss how they arise in applications. Explain how de Bruijn sequences can be constructed using Euler circuits.

<a id="b334"></a>

<strong>15.</strong> Describe the <em>Chinese postman problem</em> and explain how to solve this problem.

<a id="b335"></a>

<strong>16.</strong> Describe some of the different conditions that imply that a graph has a Hamilton circuit.

<a id="b336"></a>

<strong>17.</strong> Describe some of the strategies and algorithms used to solve the traveling salesperson problem.

<a id="b337"></a>

<strong>18.</strong> Describe several different algorithms for determining whether a graph is planar. What is the computational complexity of each of these algorithms?

<a id="b338"></a>

<strong>19.</strong> In modeling, very large scale integration (VLSI) graphs are sometimes embedded in a book, with the vertices on the spine and the edges on pages. Define the <em>book num</em><em>ber</em> of a graph and find the book number of various graphs including <em>K</em><sub><em>n</em></sub> for <em>n</em> = 3, 4, 5, and 6.

<a id="b339"></a>

<strong>20.</strong> Discuss the history of the four color theorem.

<a id="b340"></a>

<strong>21.</strong> Describe the role computers played in the proof of the four color theorem. How can we be sure that a proof that relies on a computer is correct?

<a id="b341"></a>

<strong>22.</strong> Describe and compare several different algorithms for coloring a graph, in terms of whether they produce a coloring with the least number of colors possible and in terms of their complexity.

<a id="b342"></a>

<strong>23.</strong> Explain how graph multicolorings can be used in a variety of different models.

<a id="b343"></a>

<strong>24.</strong> Describe some of the applications of edge colorings.

<a id="b344"></a>

<strong>25.</strong> Explain how the theory of random graphs can be used in nonconstructive existence proofs of graphs with certain properties.
