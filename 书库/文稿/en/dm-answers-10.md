# Chapter 10 · Answers

原版第 1049–1060 页 · [中文](../zh/dm-answers-10.md) · [目录](../目录.md)

<a id="b0"></a>

## [Section 10.1](dm-10-1.md)

<a id="b1"></a>

<strong>1.</strong>

[原题](dm-10-1.md#b93)

<a id="b2"></a>

![Solution · PDF 1049](../../assets/dm/p1049-fig01.svg)

<a id="b3"></a>

<strong>3.</strong> Simple graph

[原题](dm-10-1.md#b104)

<a id="b4"></a>

<strong>5.</strong> Pseudograph

[原题](dm-10-1.md#b108)

<a id="b5"></a>

<strong>7.</strong> Directed graph

[原题](dm-10-1.md#b112)

<a id="b6"></a>

<strong>9.</strong> Directed multigraph

[原题](dm-10-1.md#b116)

<a id="b7"></a>

<strong>11.</strong> If <em>uRv</em>, then there is an edge associated with {<em>u, v</em>}. But {<em>u, v</em>} = {<em>v, u</em>}, so this edge is associated with {<em>v, u</em>} and therefore <em>vRu</em>. Thus, by definition, <em>R</em> is a symmetric relation. A simple graph does not allow loops; therefore, <em>uRu</em> never holds, and so by definition <em>R</em> is irreflexive.

[原题](dm-10-1.md#b119)

<a id="b8"></a>

<strong>13.</strong>

[原题](dm-10-1.md#b121)

<a id="b9"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig01.svg)

<a id="b10"></a>

<strong>15.</strong>

[原题](dm-10-1.md#b126)

<a id="b11"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig02.svg)

<a id="b12"></a>

<strong>17.</strong>

[原题](dm-10-1.md#b128)

<a id="b13"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig03.svg)

<a id="b14"></a>

<strong>19.</strong>

[原题](dm-10-1.md#b130)

<a id="b15"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig04.svg)

<a id="b16"></a>

<strong>21.</strong>

[原题](dm-10-1.md#b132)

<a id="b17"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig05.svg)

<a id="b18"></a>

<strong>23.</strong>

[原题](dm-10-1.md#b134)

<a id="b19"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig06.svg)

<a id="b20"></a>

<strong>25.</strong> We find the telephone numbers in the call graph for February that are not present in the call graph for January and vice versa. For each number we find, we make a list of the numbers they called or were called by using the edges in the call graph. We examine these lists to find new telephone numbers in February that had similar calling patterns to defunct telephone numbers in January.

[原题](dm-10-1.md#b136)

<a id="b21"></a>

<strong>27.</strong> We use the graph model that has e-mail addresses as vertices and for each message sent, an edge from the e-mail address of the sender to the e-mail address of the recipient. For each e-mail address, we can make a list of other addresses they sent messages to and a list of other addresses from which they received messages. If two e-mail addresses had almost the same pattern, we conclude that these addresses might have belonged to the same person who had recently changed his or her e-mail address.

[原题](dm-10-1.md#b139)

<a id="b22"></a>

<strong>29.</strong> Let <em>V</em> be the set of people at the party. Let <em>E</em> be the set of ordered pairs (<em>u, v</em>) in <em>V</em> × <em>V</em> such that <em>u</em> knows <em>v</em>’s name. The edges are directed, but multiple edges are not allowed. Literally, there is a loop at each vertex, but for simplicity, the model could omit the loops.

[原题](dm-10-1.md#b141)

<a id="b23"></a>

<strong>31.</strong> Vertices are the courses; edges are directed; edge <em>uv</em> means that course <em>u</em> is prerequisite for course <em>v</em>; courses without prerequisites are vertices with in-degree 0; courses that are not prerequisite for any other courses are vertices with out-degree 0.

[原题](dm-10-1.md#b143)

<a id="b24"></a>

<strong>33.</strong> Let the set of vertices be a set of people, and two vertices are joined by an edge if the two people were ever married. Ignoring complications, this graph has the property that there are two types of vertices (men and women), and every edge joins vertices of opposite types.

[原题](dm-10-1.md#b145)

<a id="b25"></a>

<strong>35.</strong>

[原题](dm-10-1.md#b147)

<a id="b26"></a>

![Solution · PDF 1051](../../assets/dm/p1051-fig01.svg)

<a id="b27"></a>

<strong>37.</strong> Represent people in the group by vertices. Put a directed edge into the graph for every pair of vertices. Label the edge from the vertex representing <em>A</em> to the vertex representing <em>B</em> with a + (plus) if <em>A</em> likes <em>B</em>, a − (minus) if <em>A</em> dislikes <em>B</em>, and a 0 if <em>A</em> is neutral about <em>B</em>.

[原题](dm-10-1.md#b149)

<a id="b28"></a>

## [Section 10.2](dm-10-2.md)

<a id="b29"></a>

<strong>1.</strong> <em>v</em> = 6; <em>e</em> = 6; deg(<em>a</em>) = 2, deg(<em>b</em>) = 4, deg(<em>c</em>) = 1, deg(<em>d</em>) = 0, deg(<em>e</em>) = 2, deg(<em>f</em> ) = 3; <em>c</em> is pendant; <em>d</em> is isolated.

[原题](dm-10-2.md#b170)

<a id="b30"></a>

<strong>3.</strong> <em>v</em> = 9; <em>e</em> = 12; deg(<em>a</em>) = 3, deg(<em>b</em>) = 2, deg(<em>c</em>) = 4, deg(<em>d</em>) = 0, deg(<em>e</em>) = 6, deg(<em>f</em> ) = 0; deg(<em>g</em>) = 4; deg(<em>h</em>) = 2; deg(<em>i</em>) = 3; <em>d</em> and <em>f</em> are isolated.

[原题](dm-10-2.md#b174)

<a id="b31"></a>

<strong>5.</strong> No

[原题](dm-10-2.md#b177)

<a id="b32"></a>

<strong>7.</strong> <em>v</em> = 4; <em>e</em> = 7; deg<sup>−</sup>(<em>a</em>) = 3, deg<sup>−</sup>(<em>b</em>) = 1, deg<sup>−</sup>(<em>c</em>) = 2, deg<sup>−</sup>(<em>d</em>) = 1, deg<sup>+</sup>(<em>a</em>) = 1, deg<sup>+</sup>(<em>b</em>) = 2, deg<sup>+</sup>(<em>c</em>) = 1, deg<sup>+</sup>(<em>d</em>) = 3

[原题](dm-10-2.md#b180)

<a id="b33"></a>

<strong>9.</strong> 5 vertices, 13 edges; deg<sup>−</sup>(<em>a</em>) = 6, deg<sup>+</sup>(<em>a</em>) = 1, deg<sup>−</sup>(<em>b</em>) = 1, deg<sup>+</sup>(<em>b</em>) = 5, deg<sup>−</sup>(<em>c</em>) = 2, deg<sup>+</sup>(<em>c</em>) = 5, deg<sup>−</sup>(<em>d</em>) = 4, deg<sup>+</sup>(<em>d</em>) = 2, deg<sup>−</sup>(<em>e</em>) = 0, deg<sup>+</sup>(<em>e</em>) = 0

[原题](dm-10-2.md#b184)

<a id="b34"></a>

<strong>11.</strong>

[原题](dm-10-2.md#b187)

<a id="b35"></a>

![Solution · PDF 1051](../../assets/dm/p1051-fig02.svg)

<a id="b36"></a>

<strong>13.</strong> The number of coauthors that person has; that person’s coauthors; a person who has no coauthors; a person who has only one coauthor

[原题](dm-10-2.md#b189)

<a id="b37"></a>

<strong>15.</strong> In the directed graph deg<sup>−</sup>(<em>v</em>) = number of calls <em>v</em> received, deg<sup>+</sup>(<em>v</em>) = number of calls <em>v</em> made; in the undirected graph, deg(<em>v</em>) is the number of calls either made or received by <em>v</em>.

[原题](dm-10-2.md#b191)

<a id="b38"></a>

<strong>17.</strong> (deg<sup>+</sup>(<em>v</em>), deg<sup>−</sup>(<em>v</em>)) is the win–loss record of <em>v</em>.

[原题](dm-10-2.md#b193)

<a id="b39"></a>

<strong>19.</strong> In the undirected graph model in which the vertices are people in the group and two vertices are adjacent if those two people are friends, the degree of a vertex is the number of friends in the group that person has. By Exercise 18, there are two vertices with the same degree, which means that there are two people in the group with the same number of friends in the group.

[原题](dm-10-2.md#b195)

<a id="b40"></a>

<strong>21.</strong> Bipartite

[原题](dm-10-2.md#b204)

<a id="b41"></a>

<strong>23.</strong> Not bipartite

[原题](dm-10-2.md#b208)

<a id="b42"></a>

<strong>25.</strong> Not bipartite

[原题](dm-10-2.md#b212)

<a id="b43"></a>

<strong>27.</strong> <strong>a)</strong> Parts {<em>h, s, n, w</em>} and {<em>P, Q, R, S</em>}, <em>E</em> = {{<em>P, n</em>}, {<em>P, w</em>}, {<em>Q, s</em>}, {<em>Q, n</em>}, {<em>R, n</em>}, {<em>R, w</em>}, {<em>S, h</em>}, {<em>S, s</em>}}<br><strong>b)</strong> There is.<br><strong>c)</strong> {<em>Pw, Qs, Rn, Sh</em>} among others

[原题](dm-10-2.md#b219)

<a id="b44"></a>

<strong>29.</strong> Only Barry is willing to marry Uma and Xia.

[原题](dm-10-2.md#b227)

<a id="b45"></a>

<strong>31.</strong> Model this with an undirected bipartite graph, with an edge between a man and a woman if they are willing to marry each other. By

[原题](dm-10-2.md#b233)

<a id="b46"></a>

Hall’s theorem, it is enough to show that for every set <em>S</em> of women, the set <em>N</em>(<em>S</em>) of men willing to marry them has cardinality at least |<em>S</em>|. Let <em>m</em> be the number of edges between <em>S</em> and <em>N</em>(<em>S</em>). Since every vertex in <em>S</em> has degree <em>k</em>, it follows that <em>m</em> = <em>k</em>|<em>S</em>|. Because these edges are incident to <em>N</em>(<em>S</em>), it follows that <em>m</em> ≤ <em>k</em>|<em>N</em>(<em>S</em>)|. Therefore, <em>k</em>|<em>S</em>| ≤ <em>k</em>|<em>N</em>(<em>S</em>)|, so |<em>N</em>(<em>S</em>)| ≥ |<em>S</em>|.

<a id="b47"></a>

<strong>33.</strong> Model this with the bipartite graph where <em>V</em><sub>1</sub> = {(<em>p, i</em>) ∣ <em>p</em> is a winner and <em>i</em> = 1, 2} is the set in which each prize winner is represented twice, <em>V</em><sub>2</sub> is the set of prizes, and an edge represents a player wanting a prize. For any subset <em>A</em> of <em>V</em><sub>1</sub>, <em>N</em>(<em>A</em>) = <em>V</em><sub>2</sub>, since every winner wants all of the 2<em>m</em> prizes. So |<em>N</em>(<em>A</em>)| = 2<em>m</em> = |<em>V</em><sub>1</sub>| ≥ |<em>A</em>| and Hall’s theorem applies.

[原题](dm-10-2.md#b235)

<a id="b48"></a>

<strong>35.</strong> <strong>a)</strong> ({<em>a, b, c, f</em> }, {{<em>a, b</em>}, {<em>a, f</em> }, {<em>b, c</em>}, {<em>b, f</em> }}) <strong>b)</strong> ({<em>a, x, c, f</em> }, {{<em>a, x</em>}, {<em>c, x</em>}, {<em>e, x</em>}})

[原题](dm-10-2.md#b237)

<a id="b49"></a>

<strong>37.</strong> <strong>a)</strong> <em>n</em> vertices, <em>n</em>(<em>n</em> − 1)∕2 edges<br><strong>b)</strong> <em>n</em> vertices, <em>n</em> edges<br><strong>c)</strong> <em>n</em> + 1 vertices, 2<em>n</em> edges<br><strong>d)</strong> <em>m</em>+<em>n</em> vertices, <em>mn</em> edges<br><strong>e)</strong> 2<sup><em>n</em></sup> vertices, <em>n</em>2<sup><em>n</em></sup><sup>−1</sup> edges

[原题](dm-10-2.md#b241)

<a id="b50"></a>

<strong>39.</strong> <strong>a)</strong> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3 <strong>b)</strong> 2<em>,</em> 2<em>,</em> 2<em>,</em> 2 <strong>c)</strong> 4<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3 <strong>d)</strong> 3<em>,</em> 3<em>,</em> 2<em>,</em> 2<em>,</em> 2 <strong>e)</strong> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3

[原题](dm-10-2.md#b249)

<a id="b51"></a>

<strong>41.</strong> Each of the <em>n</em> vertices is adjacent to each of the other <em>n</em> − 1 vertices, so the degree sequence is <em>n</em> − 1<em>, n</em> − 1, … <em>, n</em> − 1 (<em>n</em> terms).

[原题](dm-10-2.md#b256)

<a id="b52"></a>

<strong>43.</strong> 7

[原题](dm-10-2.md#b258)

<a id="b53"></a>

![Solution · PDF 1051](../../assets/dmfig/p1051-fig03.svg)

<a id="b54"></a>

<strong>45.</strong>

[原题](dm-10-2.md#b268)

<a id="b55"></a>

<strong>a)</strong> Yes ![Solution · PDF 1051](../../assets/dm-verified/p1051-fig04-a.svg)<br><strong>b)</strong> No <strong>c)</strong> No <strong>d)</strong> No<br><strong>e)</strong> Yes ![Solution · PDF 1051](../../assets/dm-verified/p1051-fig04-e.svg)<br><strong>f)</strong> No

<a id="b56"></a>

<strong>47.</strong> First, suppose that <em>d</em><sub>1</sub><em>, d</em><sub>2</sub>, … <em>, d</em><sub><em>n</em></sub> is graphic. We must show that the sequence whose terms are <em>d</em><sub>2</sub> −1, <em>d</em><sub>3</sub> −1,..., $d_{d_{1}+1}-1,d_{d_{1}+2},d_{d_{1}+3}$,..., <em>d</em><sub><em>n</em></sub> is graphic once it is put into nonincreasing order. In Exercise 46 it is proved that if the original sequence is graphic, then in fact there is a graph having this degree sequence in which the vertex of degree <em>d</em><sub>1</sub> is adjacent to the vertices of degrees <em>d</em><sub>2</sub>, <em>d</em><sub>3</sub>,..., $d_{d_{1}+1}$. Remove from this graph the vertex of highest degree (<em>d</em><sub>1</sub>). The resulting graph has the desired degree sequence. Conversely, suppose that <em>d</em><sub>1</sub>, <em>d</em><sub>2</sub>,..., <em>d</em><sub><em>n</em></sub> is a nonincreasing sequence such that the sequence <em>d</em><sub>2</sub> − 1, <em>d</em><sub>3</sub> − 1,..., $d_{d_{1}+1}-1,d_{d_{1}+2},d_{d_{1}+3}$,..., <em>d</em><sub><em>n</em></sub> is graphic once it is put into nonincreasing order. Take a graph with this latter degree sequence, where vertex <em>v</em><sub><em>i</em></sub> has degree <em>d</em><sub><em>i</em></sub> − 1 for 2 ≤ <em>i</em> ≤ <em>d</em><sub>1</sub> + 1 and vertex <em>v</em><sub><em>i</em></sub> has degree <em>d</em><sub><em>i</em></sub> for <em>d</em><sub>1</sub> + 2 ≤ <em>i</em> ≤ <em>n</em>. Adjoin one new vertex (call it <em>v</em><sub>1</sub>), and put in an edge from <em>v</em><sub>1</sub> to each of the vertices <em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>,..., $v_{d_{1}+1}$. The resulting graph has degree sequence <em>d</em><sub>1</sub>, <em>d</em><sub>2</sub>,..., <em>d</em><sub><em>n</em></sub>.

[原题](dm-10-2.md#b276)

<a id="b57"></a>

<strong>49.</strong> Let <em>d</em><sub>1</sub>, <em>d</em><sub>2</sub>,..., <em>d</em><sub><em>n</em></sub> be a nonincreasing sequence of nonnegative integers with an even sum. Construct a graph as follows: Take vertices <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>,..., <em>v</em><sub><em>n</em></sub> and put ⌊<em>d</em><sub><em>i</em></sub>∕2⌋ loops at vertex <em>v</em><sub><em>i</em></sub>, for <em>i</em> = 1, 2, … <em>, n</em>. For each <em>i</em>, vertex <em>v</em><sub><em>i</em></sub> now has degree either <em>d</em><sub><em>i</em></sub> or <em>d</em><sub><em>i</em></sub> − 1. Because the original sum was even, the number of vertices for which deg(<em>v</em><sub><em>i</em></sub>) = <em>d</em><sub><em>i</em></sub> − 1 is even. Pair them up arbitrarily, and put in an edge joining the vertices in each pair.

[原题](dm-10-2.md#b278)

<a id="b58"></a>

<strong>51.</strong> 17

[原题](dm-10-2.md#b280)

<a id="b59"></a>

<strong>53.</strong>

[原题](dm-10-2.md#b282)

<a id="b60"></a>

![Solution · PDF 1052](../../assets/dm/p1052-fig01.svg)

<a id="b61"></a>

<strong>55.</strong> <strong>a)</strong> For all <em>n</em> ≥ 1 <strong>b)</strong> For all <em>n</em> ≥ 3 <strong>c)</strong> For <em>n</em> = 3 <strong>d)</strong> For all <em>n</em> ≥ 0

[原题](dm-10-2.md#b288)

<a id="b62"></a>

<strong>57.</strong> 5

[原题](dm-10-2.md#b294)

<a id="b63"></a>

<strong>59.</strong>

[原题](dm-10-2.md#b298)

<a id="b64"></a>

![Solution · PDF 1052](../../assets/dm/p1052-fig02.svg)

<a id="b65"></a>

<strong>61.</strong> <strong>a)</strong> The graph with <em>n</em> vertices and no edges <strong>b)</strong> The disjoint union of <em>K</em><sub><em>m</em></sub> and <em>K</em><sub><em>n</em></sub> <strong>c)</strong> The graph with vertices {<em>v</em><sub>1</sub>, … <em>, v</em><sub><em>n</em></sub>} with an edge between <em>v</em><sub><em>i</em></sub> and <em>v</em><sub><em>j</em></sub> unless <em>i</em> ≡ <em>j</em> ± 1 (mod <em>n</em>) <strong>d)</strong> The graph whose vertices are represented by bit strings of length <em>n</em> with an edge between two vertices if the associated bit strings differ in more than one bit

[原题](dm-10-2.md#b302)

<a id="b66"></a>

<strong>63.</strong> <em>v</em>(<em>v</em> − 1)∕2 − <em>e</em>

[原题](dm-10-2.md#b308)

<a id="b67"></a>

<strong>65.</strong> <em>n</em>−1−<em>d</em><sub><em>n</em></sub>, <em>n</em>−1−<em>d</em><sub><em>n</em></sub><sub>−1</sub>,..., <em>n</em>−1−<em>d</em><sub>2</sub>, <em>n</em>−1−<em>d</em><sub>1</sub>

[原题](dm-10-2.md#b310)

<a id="b68"></a>

<strong>67.</strong> The union of <em>G</em> and $\overline{G}$ contains an edge between each pair of the <em>n</em> vertices. Hence, this union is <em>K</em><sub><em>n</em></sub>.

[原题](dm-10-2.md#b312)

<a id="b69"></a>

<strong>69.</strong> Exercise 7:

[原题](dm-10-2.md#b315)

<a id="b70"></a>

![Solution · PDF 1052](../../assets/dm-verified/p1052-fig03-seven.svg)

<a id="b71"></a>

Exercise 8: Exercise 9:

<a id="b72"></a>

![Solution · PDF 1052](../../assets/dm/p1052-fig04.svg)

<a id="b73"></a>

<strong>71.</strong> A directed graph <em>G</em> = (<em>V, E</em>) is its own converse if and only if it satisfies the condition (<em>u, v</em>) ∈ <em>E</em> if and only if (<em>v, u</em>) ∈ <em>E</em>. But this is precisely the condition that the associated relation must satisfy to be symmetric.

[原题](dm-10-2.md#b317)

<a id="b74"></a>

<strong>73.</strong>

[原题](dm-10-2.md#b319)

<a id="b75"></a>

![Solution · PDF 1052](../../assets/dm/p1052-fig05.svg)

<a id="b76"></a>

<strong>75.</strong> We can connect <em>P</em>(<em>i, j</em>) and <em>P</em>(<em>k, l</em>) by using |<em>i</em> − <em>k</em>| hops to connect <em>P</em>(<em>i, j</em>) and <em>P</em>(<em>k, j</em>) and |<em>j</em>−<em>l</em>| hops to connect <em>P</em>(<em>k, j</em>) and <em>P</em>(<em>k, l</em>). Hence, the total number of hops required to connect <em>P</em>(<em>i, j</em>) and <em>P</em>(<em>k, l</em>) does not exceed |<em>i</em> − <em>k</em>| + |<em>j</em> − <em>l</em>|. This is less than or equal to <em>m</em> + <em>m</em> = 2<em>m</em>, which is <em>O</em>(<em>m</em>).

[原题](dm-10-2.md#b321)

<a id="b77"></a>

## [Section 10.3](dm-10-3.md)

<a id="b78"></a>

<strong>1.</strong>

[原题](dm-10-3.md#b106)

<a id="b79"></a>

| <strong><em>Vertex</em></strong> | <strong><em>Adjacent</em></strong> <strong><em>Vertices</em></strong> |
| --- | --- |
| <em>a</em> | <em>b, c, d</em> |
| <em>b</em> | <em>a, d</em> |
| <em>c</em> | <em>a, d</em> |
| <em>d</em> | <em>a, b, c</em> |

<a id="b80"></a>

<strong>3.</strong>

[原题](dm-10-3.md#b110)

<a id="b81"></a>

| <strong><em>Vertex</em></strong> | <strong><em>Terminal</em></strong> <strong><em>Vertices</em></strong> |
| --- | --- |
| <em>a</em> | <em>a, b, c, d</em> |
| <em>b</em> | <em>d</em> |
| <em>c</em> | <em>a, b</em> |
| <em>d</em> | <em>b, c, d</em> |

<a id="b82"></a>

<strong>5.</strong>

[原题](dm-10-3.md#b114)

<a id="b83"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1052-eq01" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.065em 0.248em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.065em 0.248em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.065em 0.248em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.065em 0.248em 0.572em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b84"></a>

<strong>7.</strong>

[原题](dm-10-3.md#b116)

<a id="b85"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1052-eq02" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b86"></a>

<strong>9.</strong>

[原题](dm-10-3.md#b118)

<a id="b87"></a>

$$
\begin{array}{ll}\textbf{a)}\enspace \begin{bmatrix}0&1&1&1\\1&0&1&1\\1&1&0&1\\1&1&1&0\end{bmatrix}&\\[-7pt]&\\\textbf{b)}\enspace \begin{bmatrix}0&1&1&1&1\\1&0&0&0&0\\1&0&0&0&0\\1&0&0&0&0\\1&0&0&0&0\end{bmatrix}&\textbf{c)}\enspace \begin{bmatrix}0&0&1&1&1\\0&0&1&1&1\\1&1&0&0&0\\1&1&0&0&0\\1&1&0&0&0\end{bmatrix}\\[-7pt]&\\\textbf{d)}\enspace \begin{bmatrix}0&1&0&1\\1&0&1&0\\0&1&0&1\\1&0&1&0\end{bmatrix}&\textbf{e)}\enspace \begin{bmatrix}0&1&0&1&1\\1&0&1&0&1\\0&1&0&1&1\\1&0&1&0&1\\1&1&1&1&0\end{bmatrix}\end{array}
$$

<a id="b88"></a>

$$
\textbf{f)}\enspace \begin{bmatrix}0&1&1&0&1&0&0&0\\1&0&0&1&0&1&0&0\\1&0&0&1&0&0&1&0\\0&1&1&0&0&0&0&1\\1&0&0&0&0&1&1&0\\0&1&0&0&1&0&0&1\\0&0&1&0&1&0&0&1\\0&0&0&1&0&1&1&0\end{bmatrix}
$$

<a id="b89"></a>

<strong>11.</strong>

[原题](dm-10-3.md#b128)

<a id="b90"></a>

![Solution · PDF 1053](../../assets/dm/p1053-fig01.svg)

<a id="b91"></a>

<strong>13.</strong>

[原题](dm-10-3.md#b133)

<a id="b92"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq02" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b93"></a>

<strong>15.</strong>

[原题](dm-10-3.md#b137)

<a id="b94"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq03" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b95"></a>

<strong>17.</strong>

[原题](dm-10-3.md#b142)

<a id="b96"></a>

![Solution · PDF 1053](../../assets/dm/p1053-fig02.svg)

<a id="b97"></a>

<strong>19.</strong>

[原题](dm-10-3.md#b147)

<a id="b98"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq04" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b99"></a>

<strong>21.</strong>

[原题](dm-10-3.md#b151)

<a id="b100"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq05" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b101"></a>

<strong>23.</strong>

[原题](dm-10-3.md#b156)

<a id="b102"></a>

![Solution · PDF 1053](../../assets/dm/p1053-fig03.svg)

<a id="b103"></a>

<strong>25.</strong> <strong>a)</strong> 3∕7 <strong>b)</strong> 5∕24 <strong>c)</strong> 19∕36

[原题](dm-10-3.md#b163)

<a id="b104"></a>

<strong>27.</strong> <strong>a)</strong> dense <strong>b)</strong> sparse <strong>c)</strong> dense <strong>d)</strong> sparse <strong>e)</strong> sparse <strong>f)</strong> sparse

[原题](dm-10-3.md#b171)

<a id="b105"></a>

<strong>29.</strong> Yes

[原题](dm-10-3.md#b183)

<a id="b106"></a>

<strong>31.</strong>

[原题](dm-10-3.md#b185)

<a id="b107"></a>

Exercise 13: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq06-13" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math><br>Exercise 14: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq06-14" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,5.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math><br>Exercise 15: $\begin{bmatrix}1&1&1&1&0&0&0&0&0&0\\0&0&0&0&1&1&1&1&0&0\\0&1&1&0&0&1&0&0&1&0\\0&0&0&1&0&0&1&1&0&1\end{bmatrix}$

<a id="b108"></a>

<strong>33.</strong> deg(<em>v</em>) − number of loops at <em>v</em>; deg<sup>−</sup>(<em>v</em>)

[原题](dm-10-3.md#b187)

<a id="b109"></a>

<strong>35.</strong> 2 if <em>e</em> is not a loop, 1 if <em>e</em> is a loop

[原题](dm-10-3.md#b189)

<a id="b110"></a>

<strong>37.</strong>

[原题](dm-10-3.md#b196)

<a id="b111"></a>

$$
\textbf{a)}\enspace \begin{bmatrix}1&1&\cdots&1&0&\cdots&0\\1&0&\cdots&0&1&\cdots&0\\0&1&\cdots&0&1&\cdots&0\\\vdots&\vdots&{}&\vdots&\vdots&{}&\vdots\\0&0&\cdots&0&0&\cdots&1\\0&0&\cdots&1&0&\cdots&1\end{bmatrix}
$$

<a id="b112"></a>

<strong>b)</strong> $\begin{bmatrix}1&0&\cdots&0&1\\1&1&\cdots&0&0\\0&1&\cdots&0&0\\\vdots&\vdots&&\vdots&\vdots\\0&0&\cdots&1&0\\0&0&\cdots&1&1\end{bmatrix}$<br><strong>c)</strong> $\begin{bmatrix}0&0&\cdots&0&1&1&\cdots&1\\&&&&1&0&\cdots&0\\&&\mathbf B&&0&1&\cdots&0\\&&&&\vdots&\vdots&&\vdots\\&&&&0&0&\cdots&1\end{bmatrix}$<br>where <strong>B</strong> is the answer to (b)<br><strong>d)</strong> $\begin{bmatrix}1&1&\cdots&1&0&\cdots&0\\0&0&\cdots&0&1&\cdots&0\\\vdots&\vdots&&\vdots&\vdots&&\vdots\\0&0&\cdots&0&0&\cdots&1\\1&0&\cdots&0&1&\cdots&0\\0&1&\cdots&0&0&\cdots&1\\\vdots&\vdots&&\vdots&\vdots&&\vdots\\0&0&\cdots&1&0&\cdots&0\end{bmatrix}$

<a id="b113"></a>

<strong>39.</strong> Isomorphic

[原题](dm-10-3.md#b200)

<a id="b114"></a>

<strong>41.</strong> Isomorphic

[原题](dm-10-3.md#b204)

<a id="b115"></a>

<strong>43.</strong> Isomorphic

[原题](dm-10-3.md#b208)

<a id="b116"></a>

<strong>45.</strong> Not isomorphic

[原题](dm-10-3.md#b212)

<a id="b117"></a>

<strong>47.</strong> Isomorphic

[原题](dm-10-3.md#b216)

<a id="b118"></a>

<strong>49.</strong> <em>G</em> is isomorphic to itself by the identity function, so isomorphism is reflexive. Suppose that <em>G</em> is isomorphic to <em>H</em>. Then there exists a one-to-one correspondence <em>f</em> from <em>G</em> to <em>H</em> that preserves adjacency and nonadjacency. It follows that <em>f</em><sup>−1</sup> is a one-to-one correspondence from <em>H</em> to <em>G</em> that preserves adjacency and nonadjacency. Hence, isomorphism is symmetric. If <em>G</em> is isomorphic to <em>H</em> and <em>H</em> is isomorphic to <em>K</em>, then there are one-to-one correspondences <em>f</em> and <em>g</em> from <em>G</em> to <em>H</em> and from <em>H</em> to <em>K</em> that preserve adjacency and nonadjacency. It follows that <em>g</em> ◦ <em>f</em> is a one-to-one correspondence from <em>G</em> to <em>K</em> that preserves adjacency and nonadjacency. Hence, isomorphism is transitive.

[原题](dm-10-3.md#b220)

<a id="b119"></a>

<strong>51.</strong> All zeros

[原题](dm-10-3.md#b222)

<a id="b120"></a>

<strong>53.</strong> Label the vertices in order so that all of the vertices in the first set of the partition of the vertex set come first. Because no edges join vertices in the same set of the partition, the matrix has the desired form.

[原题](dm-10-3.md#b224)

<a id="b121"></a>

<strong>55.</strong> <em>C</em><sub>5</sub>

[原题](dm-10-3.md#b230)

<a id="b122"></a>

<strong>57.</strong> <em>n</em> = 5 only

[原题](dm-10-3.md#b232)

<a id="b123"></a>

<strong>59.</strong> 4

[原题](dm-10-3.md#b237)

<a id="b124"></a>

<strong>61.</strong> 2

[原题](dm-10-3.md#b239)

<a id="b125"></a>

<strong>63.</strong> <strong>a)</strong> Yes <strong>b)</strong> No <strong>c)</strong> No

[原题](dm-10-3.md#b241)

<a id="b126"></a>

<strong>65.</strong> <em>G</em> = (<em>V</em><sub>1</sub><em>, E</em><sub>1</sub>) is isomorphic to <em>H</em> = (<em>V</em><sub>2</sub><em>, E</em><sub>2</sub>) if and only if there exist functions <em>f</em> from <em>V</em><sub>1</sub> to <em>V</em><sub>2</sub> and <em>g</em> from <em>E</em><sub>1</sub> to <em>E</em><sub>2</sub> such that each is a one-to-one correspondence and for every edge <em>e</em> in <em>E</em><sub>1</sub> the endpoints of <em>g</em>(<em>e</em>) are <em>f</em> (<em>v</em>) and <em>f</em> (<em>w</em>) where <em>v</em> and <em>w</em> are the endpoints of <em>e</em>.

[原题](dm-10-3.md#b248)

<a id="b127"></a>

<strong>67.</strong> Yes

[原题](dm-10-3.md#b251)

<a id="b128"></a>

<strong>69.</strong> Yes

[原题](dm-10-3.md#b255)

<a id="b129"></a>

<strong>71.</strong> If <em>f</em> is an isomorphism from a directed graph <em>G</em> to a directed graph <em>H</em>, then <em>f</em> is also an isomorphism from <em>G</em><sup><em>conv</em></sup> to <em>H</em><sup><em>conv</em></sup>. To see this note that (<em>u, v</em>) is an edge of <em>G</em><sup><em>conv</em></sup> if and only if (<em>v, u</em>) is an edge of <em>G</em> if and only if (<em>f</em> (<em>v</em>)<em>, f</em> (<em>u</em>)) is an edge of <em>H</em> if and only if (<em>f</em> (<em>u</em>)<em>, f</em> (<em>v</em>)) is an edge of <em>H</em><sup><em>conv</em></sup>.

[原题](dm-10-3.md#b259)

<a id="b130"></a>

<strong>73.</strong> Many answers are possible; for example, <em>C</em><sub>6</sub> and <em>C</em><sub>3</sub> ∪ <em>C</em><sub>3</sub>.

[原题](dm-10-3.md#b261)

<a id="b131"></a>

<strong>75.</strong> The product is \[<em>a</em><sub><em>ij</em></sub>\] where <em>a</em><sub><em>ij</em></sub> is the number of edges from <em>v</em><sub><em>i</em></sub> to <em>v</em><sub><em>j</em></sub> when <em>i</em> ≠ <em>j</em> and <em>a</em><sub><em>ii</em></sub> is the number of edges incident to <em>v</em><sub><em>i</em></sub>.

[原题](dm-10-3.md#b266)

<a id="b132"></a>

<strong>77.</strong> The graphs in Exercise 45 are a devil’s pair.

[原题](dm-10-3.md#b272)

<a id="b133"></a>

## [Section 10.4](dm-10-4.md)

<a id="b134"></a>

<strong>1.</strong> <strong>a)</strong> Path of length 4; not a circuit; not simple <strong>b)</strong> Not a path <strong>c)</strong> Not a path <strong>d)</strong> Simple circuit of length 5

[原题](dm-10-4.md#b117)

<a id="b135"></a>

<strong>3.</strong> No

[原题](dm-10-4.md#b130)

<a id="b136"></a>

<strong>5.</strong> No

[原题](dm-10-4.md#b134)

<a id="b137"></a>

<strong>7.</strong> Maximal sets of people with the property that for any two of them, we can find a string of acquaintances that takes us from one to the other

[原题](dm-10-4.md#b137)

<a id="b138"></a>

<strong>9.</strong> If a person has Erdős number <em>n</em>, then there is a path of length <em>n</em> from that person to Erdős in the collaboration graph, so by definition, that means that that person is in the same component as Erdős. If a person is in the same component as Erdős, then there is a path from that person to Erdős, and the length of the shortest such path is that person’s Erdős number.

[原题](dm-10-4.md#b139)

<a id="b139"></a>

<strong>11.</strong> <strong>a)</strong> Weakly connected <strong>b)</strong> Weakly connected <strong>c)</strong> Not strongly or weakly connected

[原题](dm-10-4.md#b141)

<a id="b140"></a>

<strong>13.</strong> The maximal sets of phone numbers for which it is possible to find directed paths between every two different numbers in the set

[原题](dm-10-4.md#b150)

<a id="b141"></a>

<strong>15.</strong> <strong>a)</strong> {<em>a, b, f</em> }, {<em>c, d, e</em>} <strong>b)</strong> {<em>a, b, c, d, e, h</em>}, {<em>f</em> }, {<em>g</em>} <strong>c)</strong> {<em>a, b, d, e, f, g, h, i</em>}, {<em>c</em>}

[原题](dm-10-4.md#b153)

<a id="b142"></a>

<strong>17.</strong> Suppose the strong components of <em>u</em> and <em>v</em> are not disjoint, say with vertex <em>w</em> in both. Suppose <em>x</em> is a vertex in the strong component of <em>u</em>. Then <em>x</em> is also in the strong component of <em>v</em>, because there is a path from <em>x</em> to <em>v</em> (namely the path from <em>x</em> to <em>u</em> followed by the path from <em>u</em> to <em>w</em> followed by the path from <em>w</em> to <em>v</em>) and vice versa. Thus, <em>x</em> is in the strong component of <em>v</em>. This shows that the strong component of <em>u</em> is a subgraph of the strong component of <em>v</em>, and equality follows by symmetry.

[原题](dm-10-4.md#b157)

<a id="b143"></a>

<strong>19.</strong> <strong>a)</strong> 2 <strong>b)</strong> 7 <strong>c)</strong> 20 <strong>d)</strong> 61

[原题](dm-10-4.md#b159)

<a id="b144"></a>

<strong>21.</strong> Not isomorphic (<em>G</em> has a triangle; <em>H</em> does not)

[原题](dm-10-4.md#b166)

<a id="b145"></a>

<strong>23.</strong> Isomorphic (the path <em>u</em><sub>1</sub><em>, u</em><sub>2</sub><em>, u</em><sub>7</sub><em>, u</em><sub>6</sub><em>, u</em><sub>5</sub><em>, u</em><sub>4</sub><em>, u</em><sub>3</sub><em>, u</em><sub>8</sub><em>, u</em><sub>1</sub> corresponds to the path <em>v</em><sub>1</sub><em>, v</em><sub>2</sub><em>, v</em><sub>3</sub><em>, v</em><sub>4</sub><em>, v</em><sub>5</sub><em>, v</em><sub>8</sub><em>, v</em><sub>7</sub><em>, v</em><sub>6</sub><em>, v</em><sub>1</sub>)

[原题](dm-10-4.md#b170)

<a id="b146"></a>

<strong>25.</strong> <strong>a)</strong> 3 <strong>b)</strong> 0 <strong>c)</strong> 27 <strong>d)</strong> 0

[原题](dm-10-4.md#b173)

<a id="b147"></a>

<strong>27.</strong> <strong>a)</strong> 1 <strong>b)</strong> 0 <strong>c)</strong> 2 <strong>d)</strong> 1 <strong>e)</strong> 5 <strong>f)</strong> 3

[原题](dm-10-4.md#b181)

<a id="b148"></a>

<strong>29.</strong> <em>R</em> is reflexive by definition. Assume that (<em>u, v</em>) ∈ <em>R</em>; then there is a path from <em>u</em> to <em>v</em>. Then (<em>v, u</em>) ∈ <em>R</em> because there is a path from <em>v</em> to <em>u</em>, namely, the path from <em>u</em> to <em>v</em> traversed backward. Assume that (<em>u, v</em>) ∈ <em>R</em> and (<em>v, w</em>) ∈ <em>R</em>; then there are paths from <em>u</em> to <em>v</em> and from <em>v</em> to <em>w</em>. Putting these two paths together gives a path from <em>u</em> to <em>w</em>. Hence, (<em>u, w</em>) ∈ <em>R</em>. It follows that <em>R</em> is transitive.

[原题](dm-10-4.md#b189)

<a id="b149"></a>

<strong>31.</strong> <em>c</em>

[原题](dm-10-4.md#b192)

<a id="b150"></a>

<strong>33.</strong> <em>b, c, e, i</em>

[原题](dm-10-4.md#b196)

<a id="b151"></a>

<strong>35.</strong> If a vertex is pendant it is clearly not a cut vertex. So an endpoint of a cut edge that is a cut vertex is not pendant. Removal of a cut edge produces a graph with more connected components than in the original graph. If an endpoint of a cut edge is not pendant, the connected component it is in after the removal of the cut edge contains more than just this vertex. Consequently, removal of that vertex and all edges incident to it, including the original cut edge, produces a graph with more connected components than were in the original graph. Hence, an endpoint of a cut edge that is not pendant is a cut vertex.

[原题](dm-10-4.md#b199)

<a id="b152"></a>

<strong>37.</strong> Assume there exists a connected graph <em>G</em> with at most one vertex that is not a cut vertex. Define the distance between the vertices <em>u</em> and <em>v</em>, denoted by <em>d</em>(<em>u, v</em>), to be the length of the shortest path between <em>u</em> and <em>v</em> in <em>G</em>. Let <em>s</em> and <em>t</em> be vertices in <em>G</em> such that <em>d</em>(<em>s, t</em>) is a maximum. Either <em>s</em> or <em>t</em> (or both) is a cut vertex, so without loss of generality suppose that <em>s</em> is a cut vertex. Let <em>w</em> belong to the connected component that does not contain <em>t</em> of the graph obtained by deleting <em>s</em> and all edges incident to <em>s</em> from <em>G</em>. Because every path from <em>w</em> to <em>t</em> contains <em>s</em>, <em>d</em>(<em>w, t</em>) <em>&gt; d</em>(<em>s, t</em>), which is a contradiction.

[原题](dm-10-4.md#b201)

<a id="b153"></a>

<strong>39.</strong> <strong>a)</strong> Denver– Chicago, Boston–New York <strong>b)</strong> Seattle–Portland, Portland– San Francisco, Salt Lake City–Denver, New York–Boston, Boston–Burlington, Boston–Bangor

[原题](dm-10-4.md#b203)

<a id="b154"></a>

<strong>41.</strong> A minimal set of people who collectively influence everyone (directly or indirectly); {Deborah}

[原题](dm-10-4.md#b210)

<a id="b155"></a>

<strong>43.</strong> An edge cannot connect two vertices in different connected components. Because there are at most <em>C</em>(<em>n</em><sub><em>i</em></sub>, 2) edges in the connected component with <em>n</em><sub><em>i</em></sub> vertices, it follows that there are at most $\sum^{k}_{i=1}C(n_{i},2)$ edges in the graph.

[原题](dm-10-4.md#b212)

<a id="b156"></a>

<strong>45.</strong> Suppose that <em>G</em> is not connected. Then it has a component of <em>k</em> vertices for some <em>k</em>, 1 ≤ <em>k</em> ≤ <em>n</em> − 1. The most edges <em>G</em> could have is <em>C</em>(<em>k,</em> 2) + <em>C</em>(<em>n</em> − <em>k,</em> 2) = \[<em>k</em>(<em>k</em> − 1) + (<em>n</em> − <em>k</em>)(<em>n</em> − <em>k</em> − 1)\]∕2 = <em>k</em><sup>2</sup> − <em>nk</em> + (<em>n</em><sup>2</sup> − <em>n</em>)∕2. This quadratic function of <em>f</em> is minimized at <em>k</em> = <em>n</em>∕2 and maximized at <em>k</em> = 1 or <em>k</em> = <em>n</em> − 1. Hence, if <em>G</em> is not connected, the number of edges does not exceed the value of this function at 1 and at <em>n</em> − 1, namely, (<em>n</em> − 1)(<em>n</em> − 2)∕2.

[原题](dm-10-4.md#b217)

<a id="b157"></a>

<strong>47.</strong> <strong>a)</strong> 1 <strong>b)</strong> 2 <strong>c)</strong> 6 <strong>d)</strong> 21

[原题](dm-10-4.md#b219)

<a id="b158"></a>

<strong>49.</strong> <strong>a)</strong> Removing an edge from a cycle leaves a path, which is still connected. <strong>b)</strong> Removing an edge from the cycle portion of the wheel leaves that portion still connected and the central vertex still connected to it as well. Removing a spoke leaves the cycle intact and the central vertex still connected to it as well. <strong>c)</strong> Any four vertices, two from each part of the bipartition, are connected by a 4-cycle; removing one edge does not disconnect them. <strong>d)</strong> Deleting the edge joining (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 0<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … <em>, b</em><sub><em>n</em></sub>) and (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 1<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … <em>, b</em><sub><em>n</em></sub>) does not disconnect the graph because these two vertices are still joined via the path (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 0<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … , 0), (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 0<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … , 1), (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 1<em>,</em> <em>b</em><sub><em>i</em></sub><sub>+1</sub>, … , 1), (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 1<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … , 0) if <em>n &lt;</em> 2 and <em>b</em><sub><em>n</em></sub> = 0, and similarly in the other three cases.

[原题](dm-10-4.md#b229)

<a id="b159"></a>

<strong>51.</strong> If <em>G</em> is complete, then removing vertices one by one leaves a complete graph at each step, so we never get a disconnected graph. Conversely, if edge <em>uv</em> is missing from <em>G</em>, then removing all the vertices except <em>u</em> and <em>v</em> creates a disconnected graph.

[原题](dm-10-4.md#b232)

<a id="b160"></a>

<strong>53.</strong> Both equal min(<em>m, n</em>).

[原题](dm-10-4.md#b236)

<a id="b161"></a>

<strong>55.</strong> Let <em>G</em> be a graph with <em>n</em> vertices; then 𝜅(<em>G</em>) ≤ <em>n</em> − 1. Let <em>C</em> be a smallest edge cut, leaving a nonempty proper subset <em>S</em> of the vertices of <em>G</em> disconnected from the complementary set <em>S</em><sup>′</sup> = <em>V</em> − <em>S</em>. If <em>xy</em> is an edge of <em>G</em> for every <em>x</em> ∈ <em>S</em> and <em>y</em> ∈ <em>S</em><sup>′</sup>, then the size of <em>C</em> is |<em>S</em>||<em>S</em><sup>′</sup>|, which is at least <em>n</em> − 1, so 𝜅(<em>G</em>) ≤ 𝜆(<em>G</em>). Otherwise, let <em>x</em> ∈ <em>S</em> and <em>y</em> ∈ <em>S</em><sup>′</sup> be nonadjacent vertices. Let <em>T</em> consist of all neighbors of <em>x</em> in <em>S</em><sup>′</sup> together with all vertices of <em>S</em> − {<em>x</em>} with neighbors in <em>S</em><sup>′</sup>. Then <em>T</em> is a vertex cut, because it separates <em>x</em> and <em>y</em>. Now look at the edges from <em>x</em> to <em>T</em> ∩ <em>S</em><sup>′</sup> and one edge from each vertex of <em>T</em> ∩ <em>S</em> to <em>S</em><sup>′</sup>; this gives us |<em>T</em>| distinct edges that lie in <em>C</em>, so 𝜆(<em>G</em>) = |<em>C</em>| ≥ |<em>T</em>| ≥ 𝜅(<em>G</em>).

[原题](dm-10-4.md#b238)

<a id="b162"></a>

<strong>57.</strong> 2

[原题](dm-10-4.md#b240)

<a id="b163"></a>

<strong>59.</strong> Let the simple paths <em>P</em><sub>1</sub> and <em>P</em><sub>2</sub> be <em>u</em> = <em>x</em><sub>0</sub><em>, x</em><sub>1</sub>, … <em>, x</em><sub><em>n</em></sub> = <em>v</em> and <em>u</em> = <em>y</em><sub>0</sub><em>, y</em><sub>1</sub>, … <em>, y</em><sub><em>m</em></sub> = <em>v</em>, respectively. The paths thus start out at the same vertex. Since the paths do not contain the same set of edges, they must diverge eventually. If they diverge only after one of them has ended, then the rest of the other path is a simple circuit from <em>v</em> to <em>v</em>. Otherwise we can suppose that <em>x</em><sub>0</sub> = <em>y</em><sub>0</sub>, <em>x</em><sub>1</sub> = <em>y</em><sub>1</sub>, ..., <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>i</em></sub>, but <em>x</em><sub><em>i</em></sub><sub>+1</sub> ≠ <em>y</em><sub><em>i</em></sub><sub>+1</sub>. To form our simple circuit, we follow the path <em>y</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub><sub>+1</sub>, <em>y</em><sub><em>i</em></sub><sub>+2</sub>, and so on, until it once again first encounters a vertex on <em>P</em><sub>1</sub> (possibly as early as <em>y</em><sub><em>i</em></sub><sub>+1</sub>, no later than <em>y</em><sub><em>m</em></sub>). Once we are back on <em>P</em><sub>1</sub>, we follow it along—forwards or backwards, as necessary—to return to <em>x</em><sub><em>i</em></sub>. Since <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>i</em></sub>, this certainly forms a circuit. It must be a simple circuit, since no edge among the <em>x</em><sub><em>k</em></sub>s or the <em>y</em><sub><em>l</em></sub>s can be repeated (<em>P</em><sub>1</sub> and <em>P</em><sub>2</sub> are simple by hypothesis) and no edge among the <em>x</em><sub><em>k</em></sub>s can equal one of the edges <em>y</em><sub><em>l</em></sub> that we used, since we abandoned <em>P</em><sub>2</sub> for <em>P</em><sub>1</sub> as soon as we hit <em>P</em><sub>1</sub>.

[原题](dm-10-4.md#b242)

<a id="b164"></a>

<strong>61.</strong> The graph <em>G</em> is connected if and only if every off-diagonal entry of <strong>A</strong> + <strong>A</strong><sup>2</sup> + <strong>A</strong><sup>3</sup> + ⋯ + <strong>A</strong><sup><em>n</em></sup><sup>−1</sup> is positive, where <strong>A</strong> is the adjacency matrix of <em>G</em>.

[原题](dm-10-4.md#b244)

<a id="b165"></a>

<strong>63.</strong> If the graph is bipartite, say with parts <em>A</em> and <em>B</em>, then the vertices in every path must alternately lie in <em>A</em> and <em>B</em>. Therefore, a path that starts in <em>A</em>, say, will end in <em>B</em> after an odd number of steps and in <em>A</em> after an even number of steps. Because a circuit ends at the same vertex where it starts, the length must be even. Conversely, suppose that all circuits have even length; we must show that the graph is bipartite. We can assume that the graph is connected, because if it is not, then we can just work on one component at a time. Let <em>v</em> be a vertex of the graph, and let <em>A</em> be the set of all vertices to which there is a path of odd length starting at <em>v</em>, and let <em>B</em> be the set of all vertices to which there is a path of even length starting at <em>v</em>. Because the component is connected, every vertex lies in <em>A</em> or <em>B</em>. No vertex can lie in both <em>A</em> and <em>B</em>, because if one did, then following the odd-length path from <em>v</em> to that vertex and then back along the even-length path from that vertex to <em>v</em> would produce an odd circuit, contrary to the hypothesis. Thus, the set of vertices has been partitioned into two sets. To show that every edge has endpoints in different parts, suppose that <em>xy</em> is an edge, where <em>x</em> ∈ <em>A</em>. Then the odd-length path from <em>v</em> to <em>x</em> followed by <em>xy</em> produces an even-length path from <em>v</em> to <em>y</em>, so <em>y</em> ∈ <em>B</em>. (Similarly, if <em>x</em> ∈ <em>B</em>.)

[原题](dm-10-4.md#b246)

<a id="b166"></a>

<strong>65.</strong> (<em>H</em><sub>1</sub><em>W</em><sub>1</sub><em>H</em><sub>2</sub><em>W</em><sub>2</sub>⟨boat⟩, ∅) → (<em>H</em><sub>2</sub><em>W</em><sub>2</sub><em>, H</em><sub>1</sub><em>W</em><sub>1</sub>⟨boat⟩) → (<em>H</em><sub>1</sub><em>H</em><sub>2</sub><em>W</em><sub>2</sub>⟨boat⟩<em>, W</em><sub>1</sub>) → (<em>W</em><sub>2</sub><em>, H</em><sub>1</sub><em>W</em><sub>1</sub><em>H</em><sub>2</sub>⟨boat⟩) → (<em>H</em><sub>2</sub><em>W</em><sub>2</sub>⟨boat⟩<em>, H</em><sub>1</sub><em>W</em><sub>1</sub>) → (∅<em>, H</em><sub>1</sub><em>W</em><sub>1</sub><em>H</em><sub>2</sub><em>W</em><sub>2</sub>⟨boat⟩)

[原题](dm-10-4.md#b253)

<a id="b167"></a>

## [Section 10.5](dm-10-5.md)

<a id="b168"></a>

<strong>1.</strong> Neither

[原题](dm-10-5.md#b115)

<a id="b169"></a>

<strong>3.</strong> No Euler circuit; <em>a, e, c, e, b, e, d, b, a, c, d</em>

[原题](dm-10-5.md#b119)

<a id="b170"></a>

<strong>5.</strong> <em>a, b, c, d, c, e, d, b, e, a, e, a</em>

[原题](dm-10-5.md#b123)

<a id="b171"></a>

<strong>7.</strong> <em>a, i, h, g, d, e, f, g, c, e, h, d</em><em>,</em> <em>c, a, b, i, c, b, h, a</em>

[原题](dm-10-5.md#b127)

<a id="b172"></a>

<strong>9.</strong> No, <em>A</em> still has odd degree.

[原题](dm-10-5.md#b131)

<a id="b173"></a>

<strong>11.</strong> When the graph in which vertices represent intersections and edges streets has an Euler path

[原题](dm-10-5.md#b134)

<a id="b174"></a>

<strong>13.</strong> Yes

[原题](dm-10-5.md#b137)

<a id="b175"></a>

<strong>15.</strong> No

[原题](dm-10-5.md#b141)

<a id="b176"></a>

<strong>17.</strong> If there is an Euler path, then as we follow it each vertex except the starting and ending vertices must have equal in-degree and out-degree, because whenever we come to a vertex along an edge, we leave it along another edge. The starting vertex must have out-degree 1 larger than its in-degree, because we use one edge leading out of this vertex and whenever we visit it again we use one edge leading into it and one leaving it. Similarly, the ending vertex must have in-degree 1 greater than its out-degree. Because the Euler path with directions erased produces a path between any two vertices, in the underlying undirected graph, the graph is weakly connected. Conversely, suppose the graph meets the degree conditions stated. If we add one more edge from the vertex of deficient out-degree to the vertex of deficient in-degree, then the graph has every vertex with equal in-degree and out-degree. Because the graph is still weakly connected, by Exercise 16 this new graph has an Euler circuit. Now delete the added edge to obtain the Euler path.

[原题](dm-10-5.md#b144)

<a id="b177"></a>

<strong>19.</strong> Neither

[原题](dm-10-5.md#b148)

<a id="b178"></a>

<strong>21.</strong> No Euler circuit; <em>a, d, e, d, b, a, e, c, e, b, c, b, e</em>

[原题](dm-10-5.md#b152)

<a id="b179"></a>

<strong>23.</strong> Neither

[原题](dm-10-5.md#b156)

<a id="b180"></a>

<strong>25.</strong> Follow the same procedure as Algorithm 1, taking care to follow the directions of edges.

[原题](dm-10-5.md#b159)

<a id="b181"></a>

<strong>27.</strong> <strong>a)</strong> <em>n</em> = 2 <strong>b)</strong> None <strong>c)</strong> None <strong>d)</strong> <em>n</em> = 1

[原题](dm-10-5.md#b165)

<a id="b182"></a>

<strong>29.</strong> Exercise 1:1 time; Exercises 2–7: 0 times

[原题](dm-10-5.md#b169)

<a id="b183"></a>

<strong>31.</strong> <em>a, b, c, d, e, a</em> is a Hamilton circuit.

[原题](dm-10-5.md#b173)

<a id="b184"></a>

<strong>33.</strong> No Hamilton circuit exists, because once a purported circuit has reached <em>e</em> it would have nowhere to go.

[原题](dm-10-5.md#b177)

<a id="b185"></a>

<strong>35.</strong> No Hamilton circuit exists, because every edge in the graph is incident to a vertex of degree 2 and therefore must be in the circuit.

[原题](dm-10-5.md#b181)

<a id="b186"></a>

<strong>37.</strong> <em>a, b</em><em>,</em> <em>c, f, d, e</em> is a Hamilton path.

[原题](dm-10-5.md#b185)

<a id="b187"></a>

<strong>39.</strong> <em>f, e, d, a, b, c</em> is a Hamilton path.

[原题](dm-10-5.md#b187)

<a id="b188"></a>

<strong>41.</strong> No Hamilton path exists. There are eight vertices of degree 2, and only two of them can be end vertices of a path. For each of the other six, their two incident edges must be in the path. It is not hard to see that if there is to be a Hamilton path, exactly one of the inside corner vertices must be an end, and that this is impossible.

[原题](dm-10-5.md#b189)

<a id="b189"></a>

<strong>43.</strong> <em>a, b, c, f, i, h</em><em>,</em> <em>g, d, e</em> is a Hamilton path.

[原题](dm-10-5.md#b191)

<a id="b190"></a>

<strong>45.</strong> <em>m</em> = <em>n</em> ≥ 2

[原题](dm-10-5.md#b193)

<a id="b191"></a>

<strong>47.</strong> <strong>a)</strong> (i) No, (ii) No, (iii) Yes <strong>b)</strong> (i) No, (ii) No, (iii) Yes <strong>c)</strong> (i) Yes, (ii) Yes, (iii) Yes <strong>d)</strong> (i) Yes, (ii) Yes, (iii) Yes

[原题](dm-10-5.md#b196)

<a id="b192"></a>

<strong>49.</strong> The result is trivial for <em>n</em> = 1: code is 0, 1. Assume we have a Gray code of order <em>n</em>. Let <em>c</em><sub>1</sub>, … <em>, c</em><sub><em>k</em></sub><em>, k</em> = 2<sup><em>n</em></sup> be such a code. Then 0<em>c</em><sub>1</sub>, … , 0<em>c</em><sub><em>k</em></sub>, 1<em>c</em><sub><em>k</em></sub>, … , 1<em>c</em><sub>1</sub> is a Gray code of order <em>n</em> + 1.

[原题](dm-10-5.md#b199)

<a id="b193"></a>

<strong>51.</strong>

[原题](dm-10-5.md#b202)

<a id="b194"></a>

```
procedure Fleury(G = (V, E): connected multigraph
  with the degrees of all vertices even, V = {v₁, … , v_{n}})
v := v₁
circuit := v
H := G
 while H has edges
   e := first edge with endpoint v in H (with respect to
   listing of V) such that e is not a cut edge of H, if
   one exists, and simply the first edge in H with
   endpoint v otherwise
   w := other endpoint of e
   circuit := circuit with e, w added
   v := w
   H := H − e
 return circuit {circuit is an Euler circuit}
```

<a id="b195"></a>

<strong>53.</strong> If <em>G</em> has an Euler circuit, then it also has an Euler path. If not, add an edge between the two vertices of odd degree and apply the algorithm to get an Euler circuit. Then delete the new edge.

[原题](dm-10-5.md#b204)

<a id="b196"></a>

<strong>55.</strong> Suppose <em>G</em> = (<em>V, E</em>) is a bipartite graph with <em>V</em> = <em>V</em><sub>1</sub> ∪ <em>V</em><sub>2</sub>, where <em>V</em><sub>1</sub> ∩ <em>V</em><sub>2</sub> = ∅ and no edge connects a vertex in <em>V</em><sub>1</sub> and a vertex in <em>V</em><sub>2</sub>. Suppose that <em>G</em> has a Hamilton circuit. Such a circuit must be of the form <em>a</em><sub>1</sub><em>, b</em><sub>1</sub><em>, a</em><sub>2</sub><em>, b</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub><em>, b</em><sub><em>k</em></sub><em>, a</em><sub>1</sub>, where <em>a</em><sub><em>i</em></sub> ∈ <em>V</em><sub>1</sub> and <em>b</em><sub><em>i</em></sub> ∈ <em>V</em><sub>2</sub> for <em>i</em> = 1, 2, … <em>, k</em>. Because the Hamilton circuit visits each vertex exactly once, except for <em>v</em><sub>1</sub>, where it begins and ends, the number of vertices in the graph equals 2<em>k</em>, an even number. Hence, a bipartite graph with an odd number of vertices cannot have a Hamilton circuit.

> 校注　第 10.5 节第 55 题把二分图的条件写反了。每条边都连接 V₁ 中的一个顶点和 V₂ 中的一个顶点，因而回路上的顶点交替属于这两个集合。回路首尾重复的顶点按所列序列应为 a₁，原页写作 v₁。

[原题](dm-10-5.md#b206)

<a id="b197"></a>

<strong>57.</strong>

[原题](dm-10-5.md#b211)

<a id="b198"></a>

![Solution · PDF 1056](../../assets/dm/p1056-fig01.svg)

<a id="b199"></a>

<strong>59.</strong> We represent the squares of a 3 × 4 chessboard as follows:

[原题](dm-10-5.md#b214)

<a id="b200"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 1 | 2 | 3 | 4 |
| 5 | 6 | 7 | 8 |
| 9 | 10 | 11 | 12 |

<a id="b201"></a>

A knight’s tour can be made by following the moves 8, 10, 1, 7, 9, 2, 11, 5, 3, 12, 6, 4.

<a id="b202"></a>

<strong>61.</strong> We represent the squares of a 4 × 4 chessboard as follows:

[原题](dm-10-5.md#b216)

<a id="b203"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 1 | 2 | 3 | 4 |
| 5 | 6 | 7 | 8 |
| 9 | 10 | 11 | 12 |
| 13 | 14 | 15 | 16 |

<a id="b204"></a>

There are only two moves from each of the four corner squares. If we include all the edges 1–10, 1–7, 16–10, and 16– 7, a circuit is completed too soon, so at least one of these edges must be missing. Without loss of generality, assume the path starts 1–10, 10–16, 16–7. Now the only moves from square 3 are to squares 5, 10, and 12, and square 10 already has two incident edges. Therefore, 3–5 and 3–12 must be in the Hamilton circuit. Similarly, edges 8–2 and 8–15 must be in the circuit. Now the only moves from square 9 are to squares 2, 7, and 15. If there were edges from square 9 to both squares 2 and 15, a circuit would be completed too soon. Therefore, the edge 9–7 must be in the circuit giving square 7 its full complement of edges. But now square 14 is forced to be joined to squares 5 and 12, completing a circuit too soon (5–14–12–3–5). This contradiction shows that there is no knight’s tour on the 4 × 4 board.

<a id="b205"></a>

<strong>63.</strong> Because there are <em>mn</em> squares on an <em>m</em>×<em>n</em> board, if both <em>m</em> and <em>n</em> are odd, there are an odd number of squares. Because by Exercise 62 the corresponding graph is bipartite, by Exercise 55 it has no Hamilton circuit. Hence, there is no reentrant knight’s tour.

[原题](dm-10-5.md#b218)

<a id="b206"></a>

<strong>65.</strong> <strong>a)</strong> If <em>G</em> does not have a Hamilton circuit, continue as long as possible adding missing edges one at a time in such a way that we do not obtain a graph with a Hamilton circuit. This cannot go on forever, because once we’ve formed the complete graph by adding all missing edges, there is a Hamilton circuit. Whenever the process stops, we have obtained a (necessarily noncomplete) graph <em>H</em> with the desired property. <strong>b)</strong> Add one more edge to <em>H</em>. This produces a Hamilton circuit, which uses the added edge. The path consisting of this circuit with the added edge omitted is a Hamilton path in <em>H</em>. <strong>c)</strong> Clearly <em>v</em><sub>1</sub> and <em>v</em><sub><em>n</em></sub> are not adjacent in <em>H</em>, because <em>H</em> has no Hamilton circuit. Therefore, they are not adjacent in <em>G</em>. But the hypothesis was that the sum of the degrees of vertices not adjacent in <em>G</em> was at least <em>n</em>. This inequality can be rewritten as <em>n</em> − deg(<em>v</em><sub><em>n</em></sub>) ≤ deg(<em>v</em><sub>1</sub>). But <em>n</em> − deg(<em>v</em><sub><em>n</em></sub>) is just the number of vertices not adjacent to <em>v</em><sub><em>n</em></sub>. <strong>d)</strong> Because there is no vertex following <em>v</em><sub><em>n</em></sub> in the Hamilton path, <em>v</em><sub><em>n</em></sub> is not in <em>S</em>. Each one of the deg(<em>v</em><sub>1</sub>) vertices adjacent to <em>v</em><sub>1</sub> gives rise to an element of <em>S</em>, so <em>S</em> contains deg(<em>v</em><sub>1</sub>) vertices. <strong>e)</strong> By part (c) there are at most deg(<em>v</em><sub>1</sub>)−1 vertices other than <em>v</em><sub><em>n</em></sub> not adjacent to <em>v</em><sub><em>n</em></sub>, and by part (d) there are deg(<em>v</em><sub>1</sub>) vertices in <em>S</em>, none of which is <em>v</em><sub><em>n</em></sub>. Therefore, at least one vertex of <em>S</em> is adjacent to <em>v</em><sub><em>n</em></sub>. By definition, if <em>v</em><sub><em>k</em></sub> is this vertex, then <em>H</em> contains edges <em>v</em><sub><em>k</em></sub><em>v</em><sub><em>n</em></sub> and <em>v</em><sub>1</sub><em>v</em><sub><em>k</em></sub><sub>+1</sub>, where 1 <em>&lt; k &lt; n</em> − 1. <strong>f)</strong> Now <em>v</em><sub>1</sub><em>, v</em><sub>2</sub>, … <em>, v</em><sub><em>k</em></sub><sub>−1</sub><em>, v</em><sub><em>k</em></sub><em>, v</em><sub><em>n</em></sub><em>, v</em><sub><em>n</em></sub><sub>−1</sub>, … <em>, v</em><sub><em>k</em></sub><sub>+1</sub><em>, v</em><sub>1</sub> is a Hamilton circuit in <em>H</em>, contradicting the construction of <em>H</em>. Therefore, our assumption that <em>G</em> did not originally have a Hamilton circuit is wrong, and our proof by contradiction is complete.

[原题](dm-10-5.md#b220)

<a id="b207"></a>

<strong>67.</strong> Assume that there is a Hamilton circuit <em>H</em>. First assume that edge <em>aj</em> ∉ <em>H</em>. Then <em>ab</em>, <em>ai</em>, <em>jk</em>, and <em>jl</em> are forced to be in <em>H</em>, which means that <em>kl</em> ∉ <em>H</em>, and then <em>gk</em> and <em>dl</em> are in <em>H</em>. If <em>ch</em> were not in <em>H</em>, then <em>bc</em>, <em>cd</em>, <em>gh</em>, and <em>hi</em> would all have to be in <em>H</em>, completing a circuit without all the vertices. It follows that <em>ch</em> ∈ <em>H</em>. A circuit would be completed too soon if either both <em>bc</em> and <em>cd</em> were in <em>H</em>, or both <em>gh</em> and <em>hi</em> were in <em>H</em>, so by symmetry WOLOG assume that <em>cd</em> ∈ <em>H</em> and <em>hi</em> ∈ <em>H</em> and the other two edges are not. This then forces <em>bf</em> ∈ <em>H</em> and <em>fg</em> ∈ <em>H</em>, and we have completed a circuit without vertex <em>e</em>. Going back to the beginning, we now know that <em>aj</em> ∈ <em>H</em>. Because of the 120<sup>◦</sup> rotational symmetry of the figure, it then follows that <em>dl</em> and <em>gk</em> are in <em>H</em> as well. It is clearly now impossible to include all three of the vertices <em>i</em>, <em>j</em>, and <em>k</em> in the Hamilton circuit, and our proof by contradiction is complete.

[原题](dm-10-5.md#b233)

<a id="b208"></a>

## [Section 10.6](dm-10-6.md)

<a id="b209"></a>

<strong>1.</strong> <strong>a)</strong> Vertices are the stops, edges join adjacent stops, weights are the times required to travel between adjacent stops. <strong>b)</strong> Same as part (a), except weights are distances between adjacent stops. <strong>c)</strong> Same as part (a), except weights are fares between stops.

[原题](dm-10-6.md#b65)

<a id="b210"></a>

<strong>3.</strong> 16

[原题](dm-10-6.md#b72)

<a id="b211"></a>

<strong>5.</strong> Exercise 2: <em>a, b, e, d, z</em>; Exercise 3: <em>a, c</em><em>,</em> <em>d, e, g, z</em>; Exercise 4: <em>a, b, e, h, l, m, p, s, z</em>

[原题](dm-10-6.md#b76)

<a id="b212"></a>

<strong>7.</strong> <strong>a)</strong> <em>a, c, d</em> <strong>b)</strong> <em>a, c</em><em>,</em> <em>d, f</em> <strong>c)</strong> <em>c, d, f</em> <strong>e)</strong> <em>b, d, e, g, z</em>

[原题](dm-10-6.md#b82)

<a id="b213"></a>

<strong>9.</strong> <strong>a)</strong> Direct <strong>b)</strong> Via New York <strong>c)</strong> Via Atlanta and Chicago <strong>d)</strong> Via New York

[原题](dm-10-6.md#b88)

<a id="b214"></a>

<strong>11.</strong> <strong>a)</strong> Via Chicago <strong>b)</strong> Via Chicago <strong>c)</strong> Via Los Angeles <strong>d)</strong> Via Chicago

[原题](dm-10-6.md#b90)

<a id="b215"></a>

<strong>13.</strong> <strong>a)</strong> Via Chicago <strong>b)</strong> Via Chicago <strong>c)</strong> Via Los Angeles <strong>d)</strong> Via Chicago

[原题](dm-10-6.md#b96)

<a id="b216"></a>

<strong>15.</strong> Do not stop the algorithm when <em>z</em> is added to the set <em>S</em>.

[原题](dm-10-6.md#b98)

<a id="b217"></a>

<strong>17.</strong> <strong>a)</strong> Via Woodbridge, via Woodbridge and Camden <strong>b)</strong> Via Woodbridge, via Woodbridge and Camden

[原题](dm-10-6.md#b100)

<a id="b218"></a>

<strong>19.</strong> For instance, sightseeing tours, street cleaning

[原题](dm-10-6.md#b105)

<a id="b219"></a>

<strong>21.</strong>

[原题](dm-10-6.md#b108)

<a id="b220"></a>

|   | <strong><em>a</em></strong> | <strong><em>b</em></strong> | <strong><em>c</em></strong> | <strong><em>d</em></strong> | <strong><em>e</em></strong> | <strong><em>z</em></strong> |
| --- | --- | --- | --- | --- | --- | --- |
| <strong><em>a</em></strong> | 4 | 3 | 2 | 8 | 10 | 13 |
| <strong><em>b</em></strong> | 3 | 2 | 1 | 5 | 7 | 10 |
| <strong><em>c</em></strong> | 2 | 1 | 2 | 6 | 8 | 11 |
| <strong><em>d</em></strong> | 8 | 5 | 6 | 4 | 2 | 5 |
| <strong><em>e</em></strong> | 10 | 7 | 8 | 2 | 4 | 3 |
| <strong><em>z</em></strong> | 13 | 10 | 11 | 5 | 3 | 6 |

<a id="b221"></a>

<strong>23.</strong> <em>O</em>(<em>n</em><sup>3</sup>)

[原题](dm-10-6.md#b110)

<a id="b222"></a>

<strong>25.</strong> <em>a</em><em>–</em><em>c</em><em>–</em><em>b</em><em>–</em><em>d</em><em>–</em><em>a</em> (or the same circuit starting at some other point and/or traversing the vertices in reverse order)

[原题](dm-10-6.md#b114)

<a id="b223"></a>

<strong>27.</strong> San Francisco–Denver–Detroit–New York–Los Angeles–San Francisco (or the same circuit starting at some other point and/or traversing the vertices in reverse order)

[原题](dm-10-6.md#b118)

<a id="b224"></a>

<strong>29.</strong> Consider this graph:

[原题](dm-10-6.md#b122)

<a id="b225"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig01.svg)

<a id="b226"></a>

The circuit <em>a</em><em>-</em><em>b</em><em>-</em><em>a</em><em>-</em><em>c</em><em>-</em><em>a</em> visits each vertex at least once (and the vertex <em>a</em> twice) and has total weight 6. Every Hamilton circuit has total weight 103.

<a id="b227"></a>

<strong>31.</strong> Let <em>v</em><sub>1</sub><em>, v</em><sub>2</sub>, … <em>, v</em><sub><em>n</em></sub> be a topological ordering of the vertices of the given directed acyclic graph. Let <em>w</em>(<em>i, j</em>) be the weight of edge <em>v</em><sub><em>i</em></sub><em>v</em><sub><em>j</em></sub>. Iteratively define <em>P</em>(<em>i</em>) with the intent that it will be the weight of a longest path ending at <em>v</em><sub><em>i</em></sub> and <em>C</em>(<em>i</em>) with the intent that it will be the vertex preceding <em>v</em><sub><em>i</em></sub> in some longest path: For <em>i</em> from 1 to <em>n</em>, let <em>P</em>(<em>i</em>) be the maximum of <em>P</em>( <em>j</em>) + <em>w</em>( <em>j, i</em>) over all <em>j &lt; i</em> such that <em>v</em><sub><em>j</em></sub><em>v</em><sub><em>i</em></sub> is an edge in the directed graph (and if such a <em>j</em> exists let <em>C</em>(<em>i</em>) be a value of <em>j</em> for which this maximum is achieved) and let <em>P</em>(<em>i</em>) = 0 if there are no such values of <em>j</em>. At the conclusion of this loop, a longest path can be found by choosing <em>i</em> that maximizes <em>P</em>(<em>i</em>) and following the <em>C</em> links back to the start of the path.

[原题](dm-10-6.md#b124)

<a id="b228"></a>

## [Section 10.7](dm-10-7.md)

<a id="b229"></a>

<strong>1.</strong> Yes

[原题](dm-10-7.md#b94)

<a id="b230"></a>

<strong>3.</strong>

[原题](dm-10-7.md#b98)

<a id="b231"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig02.svg)

<a id="b232"></a>

<strong>5.</strong> No

[原题](dm-10-7.md#b103)

<a id="b233"></a>

<strong>7.</strong> Yes

[原题](dm-10-7.md#b107)

<a id="b234"></a>

![Solution · PDF 1057](../../assets/dm-verified/p1057-fig03-yes.svg)

<a id="b235"></a>

<strong>9.</strong> No

[原题](dm-10-7.md#b111)

<a id="b236"></a>

<strong>11.</strong> A triangle is formed by the planar representation of the subgraph of <em>K</em><sub>5</sub> consisting of the edges connecting <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, and <em>v</em><sub>3</sub>. The vertex <em>v</em><sub>4</sub> must be placed either within the triangle or outside of it. We will consider only the case when <em>v</em><sub>4</sub> is inside the triangle; the other case is similar. Drawing the three edges from <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, and <em>v</em><sub>3</sub> to <em>v</em><sub>4</sub> forms four regions. No matter which of these four regions <em>v</em><sub>5</sub> is in, it is possible to join it to only three, and not all four, of the other vertices.

[原题](dm-10-7.md#b114)

<a id="b237"></a>

<strong>13.</strong> 8

[原题](dm-10-7.md#b116)

<a id="b238"></a>

<strong>15.</strong> Because there are no loops or multiple edges and no simple circuits of length 3, and the degree of the unbounded region is at least 4, each region has degree at least 4. Thus, 2<em>e</em> ≥ 4<em>r</em>, or <em>r</em> ≤ <em>e</em>∕2. But <em>r</em> = <em>e</em> − <em>v</em> + 2, so we have <em>e</em> − <em>v</em> + 2 ≤ <em>e</em>∕2, which implies that <em>e</em> ≤ 2<em>v</em> − 4.

[原题](dm-10-7.md#b118)

<a id="b239"></a>

<strong>17.</strong> As in the argument in the proof of Corollary 1, we have 2<em>e</em> ≥ 5<em>r</em> and <em>r</em> = <em>e</em> − <em>v</em> + 2. Thus, <em>e</em> − <em>v</em> + 2 ≤ 2<em>e</em>/5, which implies that <em>e</em> ≤ (5∕3)<em>v</em> − (10∕3).

[原题](dm-10-7.md#b120)

<a id="b240"></a>

<strong>19.</strong> Only (a) and (c)

[原题](dm-10-7.md#b122)

<a id="b241"></a>

<strong>21.</strong> Not homeomorphic to <em>K</em><sub>3</sub><sub>,</sub><sub>3</sub>

[原题](dm-10-7.md#b130)

<a id="b242"></a>

<strong>23.</strong> Planar

[原题](dm-10-7.md#b135)

<a id="b243"></a>

<strong>25.</strong> Nonplanar

[原题](dm-10-7.md#b139)

<a id="b244"></a>

<strong>27.</strong> <strong>a)</strong> 1 <strong>b)</strong> 3 <strong>c)</strong> 9 <strong>d)</strong> 2 <strong>e)</strong> 4 <strong>f)</strong> 16

[原题](dm-10-7.md#b143)

<a id="b245"></a>

<strong>29.</strong> Draw <em>K</em><sub><em>m,n</em></sub> as described in the hint. The number of crossings is four times the number in the first quadrant. The vertices on the <em>x</em>-axis to the right of the origin are (1, 0), (2, 0), … , (<em>m</em>∕2, 0) and the vertices on the <em>y</em>-axis above the origin are (0, 1), (0, 2), … , (0<em>, n</em>∕2). We obtain all crossings by choosing any two numbers <em>a</em> and <em>b</em> with 1 ≤ <em>a</em> <em>&lt;</em> <em>b</em> ≤ <em>m</em>∕2 and two numbers <em>r</em> and <em>s</em> with 1 ≤ <em>r &lt; s</em> ≤ <em>n</em>∕2; we get exactly one crossing in the graph between the edge connecting (<em>a,</em> 0) and (0<em>, s</em>) and the edge connecting (<em>b,</em> 0) and (0<em>, r</em>). Hence, the number of crossings in the first quadrant is $C\Big(\frac{m}{2},2\Big)\cdot C\Big(\frac{n}{2},2\Big)$ = $\frac{(m/2)(m/2-1)}2\ \cdot\ \frac{(n/2)(n/2-1)}2$ . Hence, the total number of crossings is 4 ⋅ <em>mn</em>(<em>m</em> − 2)(<em>n</em> − 2)∕64 = <em>mn</em>(<em>m</em> − 2)(<em>n</em> − 2)∕16.

[原题](dm-10-7.md#b151)

<a id="b246"></a>

<strong>31.</strong> <strong>a)</strong> 2 <strong>b)</strong> 2 <strong>c)</strong> 2 <strong>d)</strong> 2 <strong>e)</strong> 2 <strong>f)</strong> 2

[原题](dm-10-7.md#b154)

<a id="b247"></a>

<strong>33.</strong> The formula is valid for <em>n</em> ≤ 4. If <em>n &gt;</em> 4, by Exercise 32 the thickness of <em>K</em><sub><em>n</em></sub> is at least $C(n,2)/(3n-6)=(n+1+\frac2{n-2})/6$ rounded up. Because this quantity is never an integer, it equals ⌊(<em>n</em> + 7)∕6⌋.

[原题](dm-10-7.md#b156)

<a id="b248"></a>

<strong>35.</strong> This follows from Exercise 34 because <em>K</em><sub><em>m,n</em></sub> has <em>mn</em> edges and <em>m</em> + <em>n</em> vertices and has no triangles because it is bipartite.

[原题](dm-10-7.md#b158)

<a id="b249"></a>

<strong>37.</strong>

[原题](dm-10-7.md#b160)

<a id="b250"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig04.svg)

<a id="b251"></a>

## [Section 10.8](dm-10-8.md)

<a id="b252"></a>

<strong>1.</strong> Four colors

[原题](dm-10-8.md#b64)

<a id="b253"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig05.svg)

<a id="b254"></a>

<strong>3.</strong> Three colors

[原题](dm-10-8.md#b68)

<a id="b255"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig06.svg)

<a id="b256"></a>

<strong>5.</strong> 3

[原题](dm-10-8.md#b73)

<a id="b257"></a>

<strong>7.</strong> 3

[原题](dm-10-8.md#b77)

<a id="b258"></a>

<strong>9.</strong> 2

[原题](dm-10-8.md#b81)

<a id="b259"></a>

<strong>11.</strong> 3

[原题](dm-10-8.md#b85)

<a id="b260"></a>

<strong>13.</strong> Graphs with no edges

[原题](dm-10-8.md#b88)

<a id="b261"></a>

<strong>15.</strong> 3 if <em>n</em> is even, 4 if <em>n</em> is odd

[原题](dm-10-8.md#b90)

<a id="b262"></a>

<strong>17.</strong> Period 1: Math 115, Math 185; period 2: Math 116, CS 473; period 3: Math 195, CS 101; period 4: CS 102; period 5: CS 273

[原题](dm-10-8.md#b92)

<a id="b263"></a>

<strong>19.</strong> 5

[原题](dm-10-8.md#b95)

<a id="b264"></a>

<strong>21.</strong> Exercise 5: 3 Exercise 6: 6 Exercise 7: 3 Exercise 8: 4 Exercise 9: 3 Exercise 10: 6 Exercise 11: 4

[原题](dm-10-8.md#b98)

<a id="b265"></a>

<strong>23.</strong> <strong>a)</strong> 2 if <em>n</em> is even, 3 if <em>n</em> is odd <strong>b)</strong> <em>n</em>

[原题](dm-10-8.md#b100)

<a id="b266"></a>

<strong>25.</strong> Two edges that have the same color share no endpoints. Therefore, if more than <em>n</em>∕2 edges were colored the same, the graph would have more than 2(<em>n</em>∕2) = <em>n</em> vertices.

[原题](dm-10-8.md#b104)

<a id="b267"></a>

<strong>27.</strong> 5

[原题](dm-10-8.md#b106)

<a id="b268"></a>

<strong>29.</strong> Color 1: <em>e, f, d</em>; color 2: <em>c, a, i, g</em>; color 3: <em>h, b, j</em>

[原题](dm-10-8.md#b109)

<a id="b269"></a>

<strong>31.</strong> Color <em>C</em><sub>6</sub>

[原题](dm-10-8.md#b112)

<a id="b270"></a>

<strong>33.</strong> Four colors are needed to color <em>W</em><sub><em>n</em></sub> when <em>n</em> is an odd integer greater than 1, because three colors are needed for the rim (see Example 4), and the center vertex, being adjacent to all the rim vertices, will require a fourth color. To see that the graph obtained from <em>W</em><sub><em>n</em></sub> by deleting one edge can be colored with three colors, consider two cases. If we remove a rim edge, then we can color the rim with two colors, by starting at an endpoint of the removed edge and using the colors alternately around the portion of the rim that remains. The third color is then assigned to the center vertex. If we remove a spoke edge, then we can color the rim by assigning color #1 to the rim endpoint of the removed edge and colors #2 and #3 alternately to the remaining vertices on the rim, and then assign color #1 to the center.

[原题](dm-10-8.md#b115)

<a id="b271"></a>

<strong>35.</strong> Suppose that <em>G</em> is chromatically <em>k</em>-critical but has a vertex <em>v</em> of degree <em>k</em> − 2 or less. Remove from <em>G</em> one of the edges incident to <em>v</em>. By definition of “<em>k</em>-critical,” the resulting graph can be colored with <em>k</em> − 1 colors. Now restore the missing edge and use this coloring for all vertices except <em>v</em>. Because we had a proper coloring of the smaller graph, no two adjacent vertices have the same color. Furthermore, <em>v</em> has at most <em>k</em>−2 neighbors, so we can color <em>v</em> with an unused color to obtain a proper (<em>k</em>−1)-coloring of <em>G</em>. This contradicts the fact that <em>G</em> has chromatic number <em>k</em>. Therefore, our assumption was wrong, and every vertex of <em>G</em> must have degree at least <em>k</em> − 1.

[原题](dm-10-8.md#b117)

<a id="b272"></a>

<strong>37.</strong> <strong>a)</strong> 6 <strong>b)</strong> 7 <strong>c)</strong> 9 <strong>d)</strong> 11

[原题](dm-10-8.md#b129)

<a id="b273"></a>

<strong>39.</strong> Represent frequencies by colors and zones by vertices. Join two vertices with an edge if the zones these vertices represent interfere with one another. Then a <em>k</em>-tuple coloring is precisely an assignment of frequencies that avoids interference.

[原题](dm-10-8.md#b135)

<a id="b274"></a>

<strong>41.</strong> We use induction on the number of vertices of the graph. Every graph with five or fewer vertices can be colored with five or fewer colors, because each vertex can get a different color. That takes care of the basis case(s). So we assume that all graphs with <em>k</em> vertices can be 5-colored and consider a graph <em>G</em> with <em>k</em> + 1 vertices. By [Corollary 2](dm-10-7.md#b52) in [Section 10.7](dm-10-7.md), <em>G</em> has a vertex <em>v</em> with degree at most 5. Remove <em>v</em> to form the graph <em>G</em><sup>′</sup>. Because <em>G</em><sup>′</sup> has only <em>k</em> vertices, we 5-color it by the inductive hypothesis. If the neighbors of <em>v</em> do not use all five colors, then we can 5-color <em>G</em> by assigning to <em>v</em> a color not used by any of its neighbors. The difficulty arises if <em>v</em> has five neighbors, and each has a different color in the 5-coloring of <em>G</em><sup>′</sup>. Suppose that the neighbors of <em>v</em>, when considered in clockwise order around <em>v</em>, are <em>a</em>, <em>b</em>, <em>c</em>, <em>m</em>, and <em>p</em>. (This order is determined by the clockwise order of the curves representing the edges incident to <em>v</em>.) Suppose that the colors of the neighbors are azure, blue, chartreuse, magenta, and purple, respectively. Consider the azure-chartreuse subgraph (i.e., the vertices in <em>G</em> colored azure or chartreuse and all the edges between them). If <em>a</em> and <em>c</em> are not in the same component of this graph, then in the component containing <em>a</em> we can interchange these two colors (make the azure vertices chartreuse and vice versa), and <em>G</em><sup>′</sup> will still be properly colored. That makes <em>a</em> chartreuse, so we can now color <em>v</em> azure, and <em>G</em> has been properly colored. If <em>a</em> and <em>c</em> are in the same component, then there is a path of vertices alternately colored azure and chartreuse joining <em>a</em> and <em>c</em>. This path together with edges <em>av</em> and <em>vc</em> divides the plane into two regions, with <em>b</em> in one of them and <em>m</em> in the other. If we now interchange blue and magenta on all the vertices in the same region as <em>b</em>, we will still have a proper coloring of <em>G</em><sup>′</sup>, but now blue is available for <em>v</em>. In this case, too, we have found a proper coloring of <em>G</em>. This completes the inductive step, and the theorem is proved.

[原题](dm-10-8.md#b137)

<a id="b275"></a>

<strong>43.</strong> We follow the hint. Because the measures of the interior angles of a pentagon total 540<sup>◦</sup>, there cannot be as many as three interior angles of measure more than 180<sup>◦</sup> (reflex angles). If there are no reflex angles, then the pentagon is convex, and a guard placed at any vertex can see all points. If there is one reflex angle, then the pentagon must look essentially like figure (a) below, and a guard at vertex <em>v</em> can see all points. If there are two reflex angles, then they can be adjacent or nonadjacent (figures (b) and (c)); in either case, a guard at vertex <em>v</em> can see all points. \[In figure (c), choose the reflex vertex closer to the bottom side.\] Thus, for all pentagons, one guard suffices, so <em>g</em>(5) = 1.

[原题](dm-10-8.md#b140)

<a id="b276"></a>

![Solution · PDF 1058](../../assets/dm/p1058-fig01.svg)

<a id="b277"></a>

<strong>45.</strong> The figure suggested in the hint (generalized to have <em>k</em> prongs for any <em>k</em> ≥ 1) has 3<em>k</em> vertices. The sets of locations from which the tips of different prongs are visible are disjoint. Therefore, a separate guard is needed for each of the <em>k</em> prongs, so at least <em>k</em> guards are needed. This shows that <em>g</em>(3<em>k</em>) ≥ <em>k</em> = ⌊3<em>k</em>∕3⌋. If <em>n</em> = 3<em>k</em> + <em>i</em>, where 0 ≤ <em>i</em> ≤ 2, then <em>g</em>(<em>n</em>) ≥ <em>g</em>(3<em>k</em>) ≥ <em>k</em> = ⌊<em>n</em>∕3⌋.

[原题](dm-10-8.md#b142)

<a id="b278"></a>

## Supplementary Exercises

<a id="b279"></a>

<strong>1.</strong> 2500

[原题](dm-10-review.md#b125)

<a id="b280"></a>

<strong>3.</strong> Yes

[原题](dm-10-review.md#b128)

<a id="b281"></a>

<strong>5.</strong> Yes

[原题](dm-10-review.md#b132)

<a id="b282"></a>

<strong>7.</strong> $\sum^{m}_{i=1}n_{i}$ vertices, $\sum_{t<j}n_{i}n_{j}$ edges

[原题](dm-10-review.md#b139)

<a id="b283"></a>

<strong>9.</strong> <strong>a)</strong> If <em>x</em> ∈ <em>N</em>(<em>A</em> ∪ <em>B</em>), then <em>x</em> is adjacent to some vertex <em>v</em> ∈ <em>A</em> ∪ <em>B</em>. WOLOG suppose <em>v</em> ∈ <em>A</em>; then <em>x</em> ∈ <em>N</em>(<em>A</em>) and therefore also in <em>N</em>(<em>A</em>)∪<em>N</em>(<em>B</em>). Conversely, if <em>x</em> ∈ <em>N</em>(<em>A</em>)∪<em>N</em>(<em>B</em>), then WOLOG suppose <em>x</em> ∈ <em>N</em>(<em>A</em>). Thus, <em>x</em> is adjacent to some vertex <em>v</em> ∈ <em>A ⊆ A</em> ∪ <em>B</em>, so <em>x</em> ∈ <em>N</em>(<em>A</em> ∪ <em>B</em>). <strong>b)</strong> If <em>x</em> ∈ <em>N</em>(<em>A</em> ∩ <em>B</em>), then <em>x</em> is adjacent to some vertex <em>v</em> ∈ <em>A</em> ∩ <em>B</em>. Since both <em>v</em> ∈ <em>A</em> and <em>v</em> ∈ <em>B</em>, it follows that <em>x</em> ∈ <em>N</em>(<em>A</em>) and <em>x</em> ∈ <em>N</em>(<em>B</em>), whence <em>x</em> ∈ <em>N</em>(<em>A</em>) ∩ <em>N</em>(<em>B</em>). For the counterexample, let <em>G</em> = ({<em>u, v, w</em>}, {{<em>u, v</em>}, {<em>v, w</em>}}), <em>A</em> = {<em>u</em>}, and <em>B</em> = {<em>w</em>}.

[原题](dm-10-review.md#b141)

<a id="b284"></a>

<strong>11.</strong> (<em>c, a, p, x, n, m</em>) and many others

[原题](dm-10-review.md#b148)

<a id="b285"></a>

<strong>13.</strong> (<em>c, d, a, b</em>) and many others

[原题](dm-10-review.md#b150)

<a id="b286"></a>

<strong>15.</strong> 6 times the number of triangles divided by the number of paths of length 2

[原题](dm-10-review.md#b154)

<a id="b287"></a>

<strong>17.</strong> <strong>a)</strong> The probability that two actors each of whom has appeared in a film with a randomly chosen actor have appeared in a film together <strong>b)</strong> The probability that two of a randomly chosen person’s Facebook friends are themselves Facebook friends <strong>c)</strong> The probability that two of a randomly chosen person’s coauthors are themselves coauthors <strong>d)</strong> The probability that two proteins that each interact with a randomly chosen protein interact with each other <strong>e)</strong> The probability that two routers each of which has a communications link to a randomly chosen router are themselves linked

[原题](dm-10-review.md#b156)

<a id="b288"></a>

<strong>19.</strong> Complete subgraphs containing the following sets of vertices: {<em>b, c, e, f</em> }, {<em>a, b, g</em>}, {<em>a, d, g</em>}, {<em>d, e, g</em>}, {<em>b, e, g</em>}

[原题](dm-10-review.md#b164)

<a id="b289"></a>

<strong>21.</strong> Complete subgraphs containing the following sets of vertices: {<em>b, c, d, j, k</em>}, {<em>a, b, j, k</em>}, {<em>e, f, g, i</em>}, {<em>a, b, i</em>}, {<em>a, i, j</em>}, {<em>b, d, e</em>}, {<em>b, e, i</em>}, {<em>b, i, j</em>}, {<em>g, h, i</em>}, {<em>h, i, j</em>}

[原题](dm-10-review.md#b168)

<a id="b290"></a>

<strong>23.</strong> {<em>c, d</em>} is a minimum dominating set.

[原题](dm-10-review.md#b173)

<a id="b291"></a>

<strong>25.</strong>

[原题](dm-10-review.md#b179)

<a id="b292"></a>

![Solution · PDF 1059](../../assets/dm/p1059-fig01.svg)

<a id="b293"></a>

<strong>27.</strong> <strong>a)</strong> 1 <strong>b)</strong> 2 <strong>c)</strong> 3

[原题](dm-10-review.md#b183)

<a id="b294"></a>

<strong>29.</strong> <strong>a)</strong> A path from <em>u</em> to <em>v</em> in a graph <em>G</em> induces a path from <em>f</em> (<em>u</em>) to <em>f</em> (<em>v</em>) in an isomorphic graph <em>H</em>. <strong>b)</strong> Suppose <em>f</em> is an isomorphism from <em>G</em> to <em>H</em>. If <em>v</em><sub>0</sub><em>, v</em><sub>1</sub>, … <em>,</em> <em>v</em><sub><em>n</em></sub><em>, v</em><sub>0</sub> is a Hamilton circuit in <em>G</em>, then <em>f</em> (<em>v</em><sub>0</sub>)<em>, f</em> (<em>v</em><sub>1</sub>), … <em>, f</em> (<em>v</em><sub><em>n</em></sub>)<em>,</em> <em>f</em> (<em>v</em><sub>0</sub>) must be a Hamilton circuit in <em>H</em> because it is still a circuit and <em>f</em> (<em>v</em><sub><em>i</em></sub>) ≠ <em>f</em> (<em>v</em><sub><em>j</em></sub>) for 0 ≤ <em>i &lt; j</em> ≤ <em>n</em>. <strong>c)</strong> Suppose <em>f</em> is an isomorphism from <em>G</em> to <em>H</em>. If <em>v</em><sub>0</sub><em>, v</em><sub>1</sub>, … <em>, v</em><sub><em>n</em></sub><em>, v</em><sub>0</sub> is an Euler circuit in <em>G</em>, then <em>f</em> (<em>v</em><sub>0</sub>)<em>, f</em> (<em>v</em><sub>1</sub>), … <em>, f</em> (<em>v</em><sub><em>n</em></sub>)<em>, f</em> (<em>v</em><sub>0</sub>) must be an Euler circuit in <em>H</em> because it is a circuit that contains each edge exactly once. <strong>d)</strong> Two isomorphic graphs must have the same crossing number because they can be drawn exactly the same way in the plane. <strong>e)</strong> Suppose <em>f</em> is an isomorphism from <em>G</em> to <em>H</em>. Then <em>v</em> is isolated in <em>G</em> if and only if <em>f</em> (<em>v</em>) is isolated in <em>H</em>. Hence, the graphs must have the same number of isolated vertices. <strong>f)</strong> Suppose <em>f</em> is an isomorphism from <em>G</em> to <em>H</em>. If <em>G</em> is bipartite, then the vertex set of <em>G</em> can be partitioned into

[原题](dm-10-review.md#b188)

<a id="b295"></a>

<em>V</em><sub>1</sub> and <em>V</em><sub>2</sub> with no edge connecting vertices within <em>V</em><sub>1</sub> or vertices within <em>V</em><sub>2</sub>. Then the vertex set of <em>H</em> can be partitioned into <em>f</em> (<em>V</em><sub>1</sub>) and <em>f</em> (<em>V</em><sub>2</sub>) with no edge connecting vertices within <em>f</em> (<em>V</em><sub>1</sub>) or vertices within <em>f</em> (<em>V</em><sub>2</sub>).

<a id="b296"></a>

<strong>31.</strong> 3

[原题](dm-10-review.md#b196)

<a id="b297"></a>

<strong>33.</strong> <strong>a)</strong> Yes <strong>b)</strong> No

[原题](dm-10-review.md#b202)

<a id="b298"></a>

<strong>35.</strong> No

[原题](dm-10-review.md#b209)

<a id="b299"></a>

<strong>37.</strong> Yes

[原题](dm-10-review.md#b213)

<a id="b300"></a>

<strong>39.</strong> If <em>e</em> is a cut edge with endpoints <em>u</em> and <em>v</em>, then if we direct <em>e</em> from <em>u</em> to <em>v</em>, there will be no path in the directed graph from <em>v</em> to <em>u</em>, or else <em>e</em> would not have been a cut edge. Similar reasoning works if we direct <em>e</em> from <em>v</em> to <em>u</em>.

[原题](dm-10-review.md#b216)

<a id="b301"></a>

<strong>41.</strong> <em>n</em> − 1

[原题](dm-10-review.md#b219)

<a id="b302"></a>

<strong>43.</strong> Let the vertices represent the chickens. We include the edge (<em>u, v</em>) in the graph if and only if chicken <em>u</em> dominates chicken <em>v</em>.

[原题](dm-10-review.md#b221)

<a id="b303"></a>

<strong>45.</strong> By the handshaking theorem, the average vertex degree is 2<em>m</em>∕<em>n</em>, which equals the minimum degree; it follows that all the vertex degrees are equal.

[原题](dm-10-review.md#b224)

<a id="b304"></a>

<strong>47.</strong> <em>K</em><sub>3</sub><sub>,</sub><sub>3</sub> and the skeleton of a triangular prism

[原题](dm-10-review.md#b229)

<a id="b305"></a>

<strong>49.</strong> <strong>a)</strong> A Hamilton circuit in the graph exactly corresponds to a seating of the knights at the Round Table such that adjacent knights are friends. <strong>b)</strong> The degree of each vertex in this graph is at least 2<em>n</em>−1−(<em>n</em>−1) = <em>n</em> ≥ (2<em>n</em>∕2), so by Dirac’s theorem, this graph has a Hamilton circuit. <strong>c)</strong> <em>a, b, d, f, g, z</em>

[原题](dm-10-review.md#b232)

<a id="b306"></a>

<strong>51.</strong> <strong>a)</strong> 4 <strong>b)</strong> 2 <strong>c)</strong> 3 <strong>d)</strong> 4 <strong>e)</strong> 4 <strong>f)</strong> 2

[原题](dm-10-review.md#b235)

<a id="b307"></a>

<strong>53.</strong> <strong>a)</strong> Suppose that <em>G</em> = (<em>V, E</em>). Let <em>a, b</em> ∈ <em>V</em>. We must show that the distance between <em>a</em> and <em>b</em> in $\overline{G}$ is at most 2. If {<em>a, b</em>} ∉ <em>E</em> this distance is 1, so assume {<em>a, b</em>} ∈ <em>E</em>. Because the diameter of <em>G</em> is greater than 3, there are vertices <em>u</em> and <em>v</em> such that the distance in <em>G</em> between <em>u</em> and <em>v</em> is greater than 3. Either <em>u</em> or <em>v</em>, or both, is not in the set {<em>a, b</em>}. Assume that <em>u</em> is different from both <em>a</em> and <em>b</em>. Either {<em>a, u</em>} or {<em>b, u</em>} belongs to <em>E</em>; otherwise <em>a, u, b</em> would be a path in $\overline{G}$ of length 2. So, without loss of generality, assume {<em>a, u</em>} ∈ <em>E</em>. Thus, <em>v</em> cannot be <em>a</em> or <em>b</em>, and by the same reasoning either {<em>a, v</em>} ∈ <em>E</em> or {<em>b, v</em>} ∈ <em>E</em>. In either case, this gives a path of length less than or equal to 3 from <em>u</em> to <em>v</em> in <em>G</em>, a contradiction. <strong>b)</strong> Suppose <em>G</em> = (<em>V, E</em>). Let <em>a, b</em> ∈ <em>V</em>. We must show that the distance between <em>a</em> and <em>b</em> in $\overline{G}$ does not exceed 3. If {<em>a, b</em>} ∉ <em>E</em>, the result follows, so assume that {<em>a, b</em>} ∈ <em>E</em>. Because the diameter of <em>G</em> is greater than or equal to 3, there exist vertices <em>u</em> and <em>v</em> such that the distance in <em>G</em> between <em>u</em> and <em>v</em> is greater than or equal to 3. Either <em>u</em> or <em>v</em>, or both, is not in the set {<em>a, b</em>}. Assume <em>u</em> is different from both <em>a</em> and <em>b</em>. Either {<em>a, u</em>} ∈ <em>E</em> or {<em>b, u</em>} ∈ <em>E</em>; otherwise <em>a, u, b</em> is a path of length 2 in $\overline{G}$. So, without loss of generality, assume {<em>a, u</em>} ∈ <em>E</em>. Thus, <em>v</em> is different from <em>a</em> and from <em>b</em>. If {<em>a, v</em>} ∈ <em>E</em>, then <em>u, a, v</em> is a path of length 2 in <em>G</em>, so {<em>a, v</em>} ∉ <em>E</em> and thus {<em>b, v</em>} ∈ <em>E</em> (or else there would be a path <em>a, v, b</em> of length 2 in $\overline{G}$). Hence, {<em>u, b</em>} ∉ <em>E</em>; otherwise <em>u, b, v</em> is a path of length 2 in <em>G</em>. Thus, <em>a, v, u, b</em> is a path of length 3 in $\overline{G}$, as desired.

[原题](dm-10-review.md#b247)

<a id="b308"></a>

<strong>55.</strong> <em>a, b, e, z</em>

[原题](dm-10-review.md#b250)

<a id="b309"></a>

<strong>57.</strong> <em>a, c, d, f, g, z</em>

[原题](dm-10-review.md#b252)

<a id="b310"></a>

<strong>59.</strong> If <em>G</em> is planar, then because <em>e</em> ≤ 3<em>v</em> − 6, <em>G</em> has at most 27 edges. (If <em>G</em> is not connected it has even fewer edges.) Similarly, $\overline{G}$ has at most 27 edges. But the union of <em>G</em> and $\overline{G}$ is <em>K</em><sub>11</sub>, which has 55 edges, and 55 <em>&gt;</em> 27 + 27.

[原题](dm-10-review.md#b254)

<a id="b311"></a>

<strong>61.</strong> Suppose that <em>G</em> is colored with <em>k</em> colors and has independence number <em>i</em>. Because each color class must be an independent set, each color class has no more than <em>i</em> elements. Thus, there are at most <em>ki</em> vertices.

[原题](dm-10-review.md#b261)

<a id="b312"></a>

<strong>63.</strong> <strong>a)</strong> <em>C</em>(<em>n, m</em>)<em>p</em><sup><em>m</em></sup>(1 − <em>p</em>)<sup><em>n</em></sup><sup>−</sup><sup><em>m</em></sup> <strong>b)</strong> <em>np</em> <strong>c)</strong> To generate a labeled graph <em>G</em>, as we apply the process to pairs of vertices, the random number <em>x</em> chosen must be less than or equal to 1∕2 when <em>G</em> has an edge between that pair of vertices and greater than 1∕2 when <em>G</em> has no edge there. Hence, the probability of making the correct choice is 1∕2 for each edge and 1∕2<sup><em>C</em></sup><sup>(</sup><sup><em>n,</em></sup><sup>2)</sup> overall. Hence, all labeled graphs are equally likely.

> 校注　第 10 章补充练习 63 的 (a)、(b) 把顶点数当成了可能的边数。按题设，独立试验次数为 N = C(n, 2)，故 (a) 中恰有 m 条边的概率为 C(N, m) pᵐ (1 − p)ᴺ⁻ᵐ，(b) 中边数的期望为 Np。

[原题](dm-10-review.md#b263)

<a id="b313"></a>

<strong>65.</strong> Suppose <em>P</em> is monotone increasing. If the property of not having <em>P</em> were not retained whenever edges are removed from a simple graph, there would be a simple graph <em>G</em> not having <em>P</em> and another simple graph <em>G</em><sup>′</sup> with the same vertices but with some of the edges of <em>G</em> missing that has <em>P</em>. But <em>P</em> is monotone increasing, so because <em>G</em><sup>′</sup> has <em>P</em>, so does <em>G</em> obtained by adding edges to <em>G</em><sup>′</sup>. This is a contradiction. The proof of the converse is similar.

[原题](dm-10-review.md#b277)
