# Chapter 11 review and projects

原版第 865–870 页 · [中文](../zh/dm-11-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 11 章　关键术语和结论、复习题](../../references/dm.pdf#page=740)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>tree:</strong> a connected undirected graph with no simple circuits

<a id="b3"></a>

<strong>forest:</strong> an undirected graph with no simple circuits

<a id="b4"></a>

<strong>rooted tree:</strong> a directed graph with a specified vertex, called the root, such that there is a unique path to every other vertex from this root

<a id="b5"></a>

<strong>subtree:</strong> a subgraph of a tree that is also a tree

<a id="b6"></a>

<strong>parent of</strong> <strong><em>v</em></strong> <strong>in a rooted tree:</strong> the vertex <em>u</em> such that (<em>u, v</em>) is an edge of the rooted tree

<a id="b7"></a>

<strong>child of a vertex</strong> <strong><em>v</em></strong> <strong>in a rooted tree:</strong> any vertex with <em>v</em> as its parent

<a id="b8"></a>

<strong>sibling of a vertex</strong> <strong><em>v</em></strong> <strong>in a rooted tree:</strong> a vertex with the same parent as <em>v</em>

<a id="b9"></a>

<strong>ancestor of a vertex</strong> <strong><em>v</em></strong> <strong>in a rooted tree:</strong> any vertex on the path from the root to <em>v</em>

<a id="b10"></a>

<strong>descendant of a vertex</strong> <strong><em>v</em></strong> <strong>in a rooted tree:</strong> any vertex that has <em>v</em> as an ancestor

<a id="b11"></a>

<strong>internal vertex:</strong> a vertex that has children

<a id="b12"></a>

<strong>leaf:</strong> a vertex with no children

<a id="b13"></a>

<strong>level of a vertex:</strong> the length of the path from the root to this vertex

<a id="b14"></a>

<strong>height of a tree:</strong> the largest level of the vertices of a tree

<a id="b15"></a>

<strong><em>m</em></strong><strong>-ary tree:</strong> a tree with the property that every internal vertex has no more than <em>m</em> children

<a id="b16"></a>

<strong>full</strong> <strong><em>m</em></strong><strong>-ary tree:</strong> a tree with the property that every internal vertex has exactly <em>m</em> children

<a id="b17"></a>

<strong>binary tree:</strong> an <em>m</em>-ary tree with <em>m</em> = 2 (each child may be designated as a left or a right child of its parent)

<a id="b18"></a>

<strong>ordered tree:</strong> a tree in which the children of each internal vertex are linearly ordered

<a id="b19"></a>

<strong>balanced tree:</strong> a tree in which every leaf is at level <em>h</em> or <em>h</em> − 1, where <em>h</em> is the height of the tree

<a id="b20"></a>

<strong>binary search tree:</strong> a binary tree in which the vertices are labeled with items so that a label of a vertex is greater than the labels of all vertices in the left subtree of this vertex and is less than the labels of all vertices in the right subtree of this vertex

<a id="b21"></a>

<strong>decision tree:</strong> a rooted tree where each vertex represents a possible outcome of a decision and the leaves represent the possible solutions of a problem

<a id="b22"></a>

<strong>game tree:</strong> a rooted tree where vertices represent the possible positions of a game as it progresses and edges represent legal moves between these positions

<a id="b23"></a>

<strong>prefix code:</strong> a code that has the property that the code of a character is never a prefix of the code of another character

<a id="b24"></a>

<strong>minmax strategy:</strong> the strategy where the first player and second player move to positions represented by a child with maximum and minimum value, respectively

<a id="b25"></a>

<strong>value of a vertex in a game tree:</strong> for a leaf, the payoff to the first player when the game terminates in the position represented by this leaf; for an internal vertex, the maximum or minimum of the values of its children, for an internal vertex at an even or odd level, respectively

<a id="b26"></a>

<strong>tree traversal:</strong> a listing of the vertices of a tree

<a id="b27"></a>

<strong>preorder traversal:</strong> a listing of the vertices of an ordered rooted tree defined recursively—the root is listed, followed by the first subtree, followed by the other in the order they occur from left to right

<a id="b28"></a>

<strong>inorder traversal:</strong> a listing of the vertices of an ordered rooted tree defined recursively—the first subtree is listed, followed by the root, followed by the other subtrees in the order they occur from left to right

<a id="b29"></a>

<strong>postorder traversal:</strong> a listing of the vertices of an ordered rooted tree defined recursively—the subtrees are listed in the order they occur from left to right, followed by the root

<a id="b30"></a>

<strong>infix notation:</strong> the form of an expression (including a full set of parentheses) obtained from an inorder traversal of the binary tree representing this expression

<a id="b31"></a>

<strong>prefix (or Polish) notation:</strong> the form of an expression obtained from a preorder traversal of the tree representing this expression

<a id="b32"></a>

<strong>postfix (or reverse Polish) notation:</strong> the form of an expression obtained from a postorder traversal of the tree representing this expression

<a id="b33"></a>

<strong>spanning tree:</strong> a tree containing all vertices of a graph

<a id="b34"></a>

<strong>minimum spanning tree:</strong> a spanning tree with smallest possible sum of weights of its edges

<a id="b35"></a>

<strong>RESULTS</strong>

<a id="b36"></a>

A graph is a tree if and only if there is a unique simple path between every pair of its vertices.

<a id="b37"></a>

A tree with <em>n</em> vertices has <em>n</em> − 1 edges.

<a id="b38"></a>

A full <em>m</em>-ary tree with <em>i</em> internal vertices has <em>mi</em> + 1 vertices.

<a id="b39"></a>

The relationships among the numbers of vertices, leaves, and internal vertices in a full <em>m</em>-ary tree (see [Theorem 4](dm-11-1.md#b78) in [Section 11.1](dm-11-1.md))

<a id="b40"></a>

There are at most <em>m</em><sup><em>h</em></sup> leaves in an <em>m</em>-ary tree of height <em>h</em>.

<a id="b41"></a>

If an <em>m</em>-ary tree has <em>l</em> leaves, its height <em>h</em> is at least ⌈log<sub><em>m</em></sub> <em>l</em>⌉. If the tree is also full and balanced, then its height is ⌈log<sub><em>m</em></sub> <em>l</em>⌉.

<a id="b42"></a>

<strong>Huffman coding:</strong> a procedure for constructing an optimal binary code for a set of symbols, given the frequencies of these symbols

<a id="b43"></a>

<strong>depth-first search, or backtracking:</strong> a procedure for constructing a spanning tree by adding edges that form a path until this is not possible, and then moving back up the path until a vertex is found where a new path can be formed

<a id="b44"></a>

<strong>breadth-first search:</strong> a procedure for constructing a spanning tree that successively adds all edges incident to the last set of edges added, unless a simple circuit is formed

<a id="b45"></a>

<strong>Prim’s algorithm:</strong> a procedure for producing a minimum spanning tree in a weighted graph that successively adds edges with minimal weight among all edges incident to a vertex already in the tree so that no edge produces a simple circuit when it is added

<a id="b46"></a>

<strong>Kruskal’s algorithm:</strong> a procedure for producing a minimum spanning tree in a weighted graph that successively adds edges of least weight that are not already in the tree such that no edge produces a simple circuit when it is added

<a id="b47"></a>

## Review Questions

<a id="b48"></a>

<strong>1. a)</strong> Define a tree.

<a id="b49"></a>

<strong>b)</strong> Define a forest.

<a id="b50"></a>

<strong>2.</strong> Can there be two different simple paths between the vertices of a tree?

<a id="b51"></a>

<strong>3.</strong> Give at least three examples of how trees are used in modeling.

<a id="b52"></a>

<strong>4. a)</strong> Define a rooted tree and the root of such a tree.

<a id="b53"></a>

<strong>b)</strong> Define the parent of a vertex and a child of a vertex in a rooted tree.

<a id="b54"></a>

<strong>c)</strong> What are an internal vertex, a leaf, and a subtree in a rooted tree?

<a id="b55"></a>

<strong>d)</strong> Draw a rooted tree with at least 10 vertices, where the degree of each vertex does not exceed 3. Identify the root, the parent of each vertex, the children of each vertex, the internal vertices, and the leaves.

<a id="b56"></a>

<strong>5. a)</strong> How many edges does a tree with <em>n</em> vertices have?

<a id="b57"></a>

<strong>b)</strong> What do you need to know to determine the number of edges in a forest with <em>n</em> vertices?

<a id="b58"></a>

<strong>6. a)</strong> Define a full <em>m</em>-ary tree.

<a id="b59"></a>

<strong>b)</strong> How many vertices does a full <em>m</em>-ary tree have if it has <em>i</em> internal vertices? How many leaves does the tree have?

<a id="b60"></a>

<strong>7. a)</strong> What is the height of a rooted tree?

<a id="b61"></a>

<strong>b)</strong> What is a balanced tree?

<a id="b62"></a>

<strong>c)</strong> How many leaves can an <em>m</em>-ary tree of height <em>h</em> have?

<a id="b63"></a>

<strong>8. a)</strong> What is a binary search tree?

<a id="b64"></a>

<strong>b)</strong> Describe an algorithm for constructing a binary search tree.

<a id="b65"></a>

<strong>c)</strong> Form a binary search tree for the words <em>vireo, warbler,</em> <em>egret, grosbeak, nuthatch</em>, and <em>kingfisher</em>.

<a id="b66"></a>

<strong>9. a)</strong> What is a prefix code?

<a id="b67"></a>

<strong>b)</strong> How can a prefix code be represented by a binary tree?

<a id="b68"></a>

<strong>10. a)</strong> Define preorder, inorder, and postorder tree traversal.

<a id="b69"></a>

<strong>b)</strong> Give an example of preorder, postorder, and inorder traversal of a binary tree of your choice with at least 12 vertices.

<a id="b70"></a>

<strong>11. a)</strong> Explain how to use preorder, inorder, and postorder traversals to find the prefix, infix, and postfix forms of an arithmetic expression.

<a id="b71"></a>

<strong>b)</strong> Draw the ordered rooted tree that represents ((<em>x</em> − 3) + ((<em>x</em>∕4) + (<em>x</em> − <em>y</em>) ↑ 3)).

<a id="b72"></a>

<strong>c)</strong> Find the prefix and postfix forms of the expression in part (b).

<a id="b73"></a>

<strong>12.</strong> Show that the number of comparisons used by a sorting algorithm to sort a list of <em>n</em> elements is at least ⌈log <em>n</em>!⌉.

<a id="b74"></a>

<strong>13. a)</strong> Describe the Huffman coding algorithm for constructing an optimal code for a set of symbols, given the frequency of these symbols.

<a id="b75"></a>

<strong>b)</strong> Use Huffman coding to find an optimal code for these symbols and frequencies: A: 0.2, B: 0.1, C: 0.3, D: 0.4.

<a id="b76"></a>

<strong>14.</strong> Draw the game tree for nim if the starting position consists of two piles with one and four stones, respectively. Who wins the game if both players follow an optimal strategy?

<a id="b77"></a>

<strong>15. a)</strong> What is a spanning tree of a simple graph?

<a id="b78"></a>

<strong>b)</strong> Which simple graphs have spanning trees?

<a id="b79"></a>

<strong>c)</strong> Describe at least two different applications that require that a spanning tree of a simple graph be found.

<a id="b80"></a>

<strong>16. a)</strong> Describe two different algorithms for finding a spanning tree in a simple graph.

<a id="b81"></a>

<strong>b)</strong> Illustrate how the two algorithms you described in part (a) can be used to find the spanning tree of a simple graph, using a graph of your choice with at least eight vertices and 15 edges.

<a id="b82"></a>

<strong>17. a)</strong> Explain how backtracking can be used to determine whether a simple graph can be colored using <em>n</em> colors.

<a id="b83"></a>

<strong>b)</strong> Show, with an example, how backtracking can be used to show that a graph with a chromatic number equal to 4 cannot be colored with three colors, but can be colored with four colors.

<a id="b84"></a>

<strong>18. a)</strong> What is a minimum spanning tree of a connected weighted graph?

<a id="b85"></a>

<strong>b)</strong> Describe at least two different applications that require that a minimum spanning tree of a connected weighted graph be found.

<a id="b86"></a>

<strong>19. a)</strong> Describe Kruskal’s algorithm and Prim’s algorithm for finding minimum spanning trees.

<a id="b87"></a>

<strong>b)</strong> Illustrate how Kruskal’s algorithm and Prim’s algorithm are used to find a minimum spanning tree, using a weighted graph with at least eight vertices and 15 edges.

<a id="b88"></a>

## Supplementary Exercises

<a id="b89"></a>

<strong>∗1.</strong> Show that a simple graph is a tree if and only if it contains no simple circuits and the addition of an edge connecting two nonadjacent vertices produces a new graph that has exactly one simple circuit (where circuits that contain the same edges are not considered different).

[答案](dm-answers-11.md#b151)

<a id="b90"></a>

<strong>∗2.</strong> How many nonisomorphic rooted trees are there with six vertices?

[题解](dm-sup-11-supp.md#b0)

<a id="b91"></a>

<strong>3.</strong> Show that every tree with at least one edge must have at least two pendant vertices.

[答案](dm-answers-11.md#b152)

<a id="b92"></a>

<strong>4.</strong> Show that a tree with <em>n</em> vertices that has <em>n</em> − 1 pendant vertices must be isomorphic to <em>K</em><sub>1</sub><sub><em>,n</em></sub><sub>−1</sub>.

[题解](dm-sup-11-supp.md#b1)

<a id="b93"></a>

<strong>5.</strong> What is the sum of the degrees of the vertices of a tree with <em>n</em> vertices?

[答案](dm-answers-11.md#b153)

<a id="b94"></a>

<strong>∗6.</strong> Suppose that <em>d</em><sub>1</sub><em>, d</em><sub>2</sub>, … <em>, d</em><sub><em>n</em></sub> are <em>n</em> positive integers with sum 2<em>n</em> − 2. Show that there is a tree that has <em>n</em> vertices such that the degrees of these vertices are <em>d</em><sub>1</sub><em>, d</em><sub>2</sub>, … <em>, d</em><sub><em>n</em></sub>.

[题解](dm-sup-11-supp.md#b2)

<a id="b95"></a>

<strong>7.</strong> Show that every tree is a planar graph.

[答案](dm-answers-11.md#b154)

<a id="b96"></a>

<strong>8.</strong> Show that every tree is bipartite.

[题解](dm-sup-11-supp.md#b3)

<a id="b97"></a>

<strong>9.</strong> Show that every forest can be colored using two colors.

[答案](dm-answers-11.md#b155)

<a id="b98"></a>

A <strong>B</strong><strong>-tree of degree</strong> <strong><em>k</em></strong> is a rooted tree such that all its leaves are at the same level, its root has at least two and at most <em>k</em> children unless it is a leaf, and every internal vertex other than the root has at least ⌈<em>k</em>∕2⌉, but no more than <em>k</em>, children. Computer files can be accessed efficiently when B-trees are used to represent them.

<a id="b99"></a>

<strong>10.</strong> Draw three different B-trees of degree 3 with height 4.

[题解](dm-sup-11-supp.md#b4)

<a id="b100"></a>

<strong>∗11.</strong> Give an upper bound and a lower bound for the number of leaves in a B-tree of degree <em>k</em> with height <em>h</em>.

[答案](dm-answers-11.md#b156)

<a id="b101"></a>

<strong>∗12.</strong> Give an upper bound and a lower bound for the height of a B-tree of degree <em>k</em> with <em>n</em> leaves.

[题解](dm-sup-11-supp.md#b6)

<a id="b102"></a>

The <strong>binomial trees</strong> <em>B</em><sub><em>i</em></sub>, <em>i</em> = 0, 1, 2, … <em>,</em> are ordered rooted trees defined recursively:

<a id="b103"></a>

<em>Basis step:</em> The binomial tree <em>B</em><sub>0</sub> is the tree with a single vertex.

<a id="b104"></a>

<em>Recursive step:</em> Let <em>k</em> be a nonnegative integer. To construct the binomial tree <em>B</em><sub><em>k</em></sub><sub>+1</sub>, add a copy of <em>B</em><sub><em>k</em></sub> to a second copy of <em>B</em><sub><em>k</em></sub> by adding an edge that makes the root of the first copy of <em>B</em><sub><em>k</em></sub> the leftmost child of the root of the second copy of <em>B</em><sub><em>k</em></sub>.

<a id="b105"></a>

<strong>13.</strong> Draw <em>B</em><sub><em>k</em></sub> for <em>k</em> = 0, 1, 2, 3, 4.

[答案](dm-answers-11.md#b157)

<a id="b106"></a>

<strong>14.</strong> How many vertices does <em>B</em><sub><em>k</em></sub> have? Prove that your answer is correct.

[题解](dm-sup-11-supp.md#b7)

<a id="b107"></a>

<strong>15.</strong> Find the height of <em>B</em><sub><em>k</em></sub>. Prove that your answer is correct.

[答案](dm-answers-11.md#b159)

<a id="b108"></a>

<strong>16.</strong> How many vertices are there in <em>B</em><sub><em>k</em></sub> at depth <em>j</em>, where 0 ≤ <em>j</em> ≤ <em>k</em>? Justify your answer.

[题解](dm-sup-11-supp.md#b8)

<a id="b109"></a>

<strong>17.</strong> What is the degree of the root of <em>B</em><sub><em>k</em></sub>? Prove that your answer is correct.

[答案](dm-answers-11.md#b160)

<a id="b110"></a>

<strong>18.</strong> Show that the vertex of largest degree in <em>B</em><sub><em>k</em></sub> is the root.

[题解](dm-sup-11-supp.md#b9)

<a id="b111"></a>

A rooted tree <em>T</em> is called an <strong><em>S</em></strong><sub><strong><em>k</em></strong></sub><strong>-tree</strong> if it satisfies this recursive definition. It is an <em>S</em><sub>0</sub>-tree if it has one vertex. For <em>k &gt;</em> 0, <em>T</em> is an <em>S</em><sub><em>k</em></sub>-tree if it can be built from two <em>S</em><sub><em>k</em></sub><sub>−1</sub>-trees by making the root of one the root of the <em>S</em><sub><em>k</em></sub>-tree and making the root of the other the child of the root of the first <em>S</em><sub><em>k</em></sub><sub>−1</sub>-tree.

<a id="b112"></a>

<strong>19.</strong> Draw an <em>S</em><sub><em>k</em></sub>-tree for <em>k</em> = 0, 1, 2, 3, 4.

[答案](dm-answers-11.md#b161)

<a id="b113"></a>

<strong>20.</strong> Show that an <em>S</em><sub><em>k</em></sub>-tree has 2<sup><em>k</em></sup> vertices and a unique vertex at level <em>k</em>. This vertex at level <em>k</em> is called the <strong>handle</strong>.

[题解](dm-sup-11-supp.md#b10)

<a id="b114"></a>

<strong>∗21.</strong> Suppose that <em>T</em> is an <em>S</em><sub><em>k</em></sub>-tree with handle <em>v</em>. Show that <em>T</em> can be obtained from disjoint trees <em>T</em><sub>0</sub><em>, T</em><sub>1</sub>, … <em>, T</em><sub><em>k</em></sub><sub>−1</sub>, with roots <em>r</em><sub>0</sub><em>, r</em><sub>1</sub>, … <em>, r</em><sub><em>k</em></sub><sub>−1</sub>, respectively, where <em>v</em> is not in any of these trees, where <em>T</em><sub><em>i</em></sub> is an <em>S</em><sub><em>i</em></sub>-tree for <em>i</em> = 0, 1, … <em>, k</em> − 1, by connecting <em>v</em> to <em>r</em><sub>0</sub> and <em>r</em><sub><em>i</em></sub> to <em>r</em><sub><em>i</em></sub><sub>+1</sub> for <em>i</em> = 0, 1, … <em>, k</em> − 2.

[答案](dm-answers-11.md#b163)

<a id="b115"></a>

The listing of the vertices of an ordered rooted tree in <strong>level</strong> <strong>order</strong> begins with the root, followed by the vertices at level 1 from left to right, followed by the vertices at level 2 from left to right, and so on.

<a id="b116"></a>

<strong>22.</strong> List the vertices of the ordered rooted trees in [Figures 3](dm-11-3.md#b24) and [9](dm-11-3.md#b52) of [Section 11.3](dm-11-3.md) in level order.

[题解](dm-sup-11-supp.md#b11)

<a id="b117"></a>

<strong>23.</strong> Devise an algorithm for listing the vertices of an ordered rooted tree in level order.

[答案](dm-answers-11.md#b164)

<a id="b118"></a>

<strong>∗24.</strong> Devise an algorithm for determining if a set of universal addresses can be the addresses of the leaves of a rooted tree.

[题解](dm-sup-11-supp.md#b12)

<a id="b119"></a>

<strong>25.</strong> Devise an algorithm for constructing a rooted tree from the universal addresses of its leaves.

[答案](dm-answers-11.md#b166)

<a id="b120"></a>

A <strong>cut set</strong> of a graph is a set of edges such that the removal of these edges produces a subgraph with more connected components than in the original graph, but no proper subset of this set of edges has this property.

<a id="b121"></a>

<strong>26.</strong> Show that a cut set of a graph must have at least one edge in common with any spanning tree of this graph.

[题解](dm-sup-11-supp.md#b13)

<a id="b122"></a>

A <strong>cactus</strong> is a connected graph in which no edge is in more than one simple circuit not passing through any vertex other than its initial vertex more than once or its initial vertex other than at its terminal vertex (where two circuits that contain the same edges are not considered different).

<a id="b123"></a>

<strong>27.</strong> Which of these graphs are cacti?

[答案](dm-answers-11.md#b167)

<a id="b124"></a>

![Diagrams · PDF 868](../../assets/dm/p0868-fig01.svg)

<a id="b125"></a>

<strong>28.</strong> Is a tree necessarily a cactus?

[题解](dm-sup-11-supp.md#b14)

<a id="b126"></a>

<strong>29.</strong> Show that a cactus is formed if we add a circuit containing new edges beginning and ending at a vertex of a tree.

[答案](dm-answers-11.md#b168)

<a id="b127"></a>

<strong>∗30.</strong> Show that if every circuit not passing through any vertex other than its initial vertex more than once in a connected graph contains an odd number of edges, then this graph must be a cactus.

[题解](dm-sup-11-supp.md#b15)

<a id="b128"></a>

A <strong>degree-constrained spanning tree</strong> of a simple graph <em>G</em> is a spanning tree with the property that the degree of a vertex in this tree cannot exceed some specified bound. Degree-constrained spanning trees are useful in models of transportation systems where the number of roads at an intersection is limited, models of communications networks where the number of links entering a node is limited, and so on. In Exercises 31–33 find a degree-constrained spanning tree of the given graph where each vertex has degree less than or equal to 3, or show that such a spanning tree does not exist.

<a id="b129"></a>

<strong>31.</strong>

[答案](dm-answers-11.md#b169)

<a id="b130"></a>

![Exercise 31 · PDF 868](../../assets/dm/p0868-fig02.svg)

<a id="b131"></a>

<strong>32.</strong>

[题解](dm-sup-11-supp.md#b17)

<a id="b132"></a>

![Exercise 32 · PDF 868](../../assets/dm/p0868-fig03.svg)

<a id="b133"></a>

<strong>33.</strong>

[答案](dm-answers-11.md#b171)

<a id="b134"></a>

![Exercise 33 · PDF 868](../../assets/dm/p0868-fig05.svg)

<a id="b135"></a>

<strong>34.</strong> Show that a degree-constrained spanning tree of a simple graph in which each vertex has degree not exceeding 2 consists of a single Hamilton path in the graph.

[题解](dm-sup-11-supp.md#b18)

<a id="b136"></a>

<strong>35.</strong> A tree with <em>n</em> vertices is called <strong>graceful</strong> if its vertices can be labeled with the integers 1, 2, … <em>, n</em> such that the absolute values of the difference of the labels of adjacent vertices are all different. Show that these trees are graceful.

[答案](dm-answers-11.md#b173)

<a id="b137"></a>

![Diagrams · PDF 868](../../assets/dm/p0868-fig04.svg)

<a id="b138"></a>

A <strong>caterpillar</strong> is a tree that contains a simple path such that every vertex not contained in this path is adjacent to a vertex in the path.

<a id="b139"></a>

<strong>36.</strong> Which of the graphs in Exercise 35 are caterpillars?

[题解](dm-sup-11-supp.md#b19)

<a id="b140"></a>

<strong>37.</strong> How many nonisomorphic caterpillars are there with six vertices?

[答案](dm-answers-11.md#b175)

<a id="b141"></a>

<strong>∗∗38. a)</strong> Prove or disprove that all trees whose edges form a single path are graceful.

[题解](dm-sup-11-supp.md#b20)

<a id="b142"></a>

<strong>b)</strong> Prove or disprove that all caterpillars are graceful.

<a id="b143"></a>

<strong>39.</strong> Suppose that in a long bit string the frequency of occurrence of a 0 bit is 0.9 and the frequency of a 1 bit is 0.1 and bits occur independently.

[答案](dm-answers-11.md#b176)

<a id="b144"></a>

<strong>a)</strong> Construct a Huffman code for the four blocks of two bits, 00, 01, 10, and 11. What is the average number of bits required to encode a bit string using this code?

<a id="b145"></a>

<strong>b)</strong> Construct a Huffman code for the eight blocks of three bits. What is the average number of bits required to encode a bit string using this code?

<a id="b146"></a>

<strong>40.</strong> Suppose that <em>G</em> is a directed graph with no circuits. Describe how depth-first search can be used to carry out a topological sort of the vertices of <em>G</em>.

[题解](dm-sup-11-supp.md#b23)

<a id="b147"></a>

<strong>∗41.</strong> Suppose that <em>e</em> is an edge in a weighted graph that is incident to a vertex <em>v</em> such that the weight of <em>e</em> does not exceed the weight of any other edge incident to <em>v</em>. Show that there exists a minimum spanning tree containing this edge.

[答案](dm-answers-11.md#b177)

<a id="b148"></a>

<strong>42.</strong> Three couples arrive at the bank of a river. Each of the wives is jealous and does not trust her husband when he is with one of the other wives (and perhaps with other people), but not with her. How can six people cross to the other side of the river using a boat that can hold no more than two people so that no husband is alone with a woman other than his wife? Use a graph theory model.

[题解](dm-sup-11-supp.md#b24)

<a id="b149"></a>

<strong>∗43.</strong> Show that if no two edges in a weighted graph have the same weight, then the edge with least weight incident to a vertex <em>v</em> is included in every minimum spanning tree.

[答案](dm-answers-11.md#b178)

<a id="b150"></a>

<strong>44.</strong> Find a minimum spanning tree of each of these graphs where the degree of each vertex in the spanning tree does not exceed 2.

[题解](dm-sup-11-supp.md#b25)

<a id="b151"></a>

![Diagrams · PDF 869](../../assets/dm/p0869-fig01.svg)

<a id="b152"></a>

Let <em>G</em> = (<em>V, E</em>) be a directed graph and let <em>r</em> be a vertex in <em>G</em>. An <strong>arborescence</strong> of <em>G</em> rooted at <em>r</em> is a subgraph <em>T</em> = (<em>V, F</em>) of <em>G</em> such that the underlying undirected graph of <em>T</em> is a spanning

<a id="b153"></a>

tree of the underlying undirected graph of <em>G</em> and for every vertex <em>v</em> ∈ <em>V</em> there is a path from <em>r</em> to <em>v</em> in <em>T</em> (with directions taken into account).

<a id="b154"></a>

<strong>45.</strong> Show that a subgraph <em>T</em> = (<em>V, F</em>) of the graph <em>G</em> = (<em>V, E</em>) is an arborescence of <em>G</em> rooted at <em>r</em> if and only if <em>T</em> contains <em>r</em>, <em>T</em> has no simple circuits, and for every vertex <em>v</em> ∈ <em>V</em> other than <em>r</em>, deg<sup>−</sup>(<em>v</em>) = 1 in <em>T</em>.

[答案](dm-answers-11.md#b179)

<a id="b155"></a>

<strong>46.</strong> Show that a directed graph <em>G</em> = (<em>V, E</em>) has an arborescence rooted at the vertex <em>r</em> if and only if for every vertex <em>v</em> ∈ <em>V</em>, there is a directed path from <em>r</em> to <em>v</em>.

[题解](dm-sup-11-supp.md#b28)

<a id="b156"></a>

<strong>47.</strong> In this exercise we will develop an algorithm to find the strong components of a directed graph <em>G</em> = (<em>V, E</em>). Recall that a vertex <em>w</em> ∈ <em>V</em> is <strong>reachable</strong> from a vertex <em>v</em> ∈ <em>V</em> if there is a directed path from <em>v</em> to <em>w</em>.

[答案](dm-answers-11.md#b180)

<a id="b157"></a>

<strong>a)</strong> Explain how to use breadth-first search in the directed graph <em>G</em> to find all the vertices reachable from a vertex <em>v</em> ∈ <em>G</em>.

<a id="b158"></a>

<strong>b)</strong> Explain how to use breadth-first search in <em>G</em><sup><em>conv</em></sup> to find all the vertices from which a vertex <em>v</em> ∈ <em>G</em> is reachable. (Recall that <em>G</em><sup><em>conv</em></sup> is the directed graph obtained from <em>G</em> by reversing the direction of all its edges.)

<a id="b159"></a>

<strong>c)</strong> Explain how to use parts (a) and (b) to construct an algorithm that finds the strong components of a directed graph <em>G</em>, and explain why your algorithm is correct.

<a id="b160"></a>

## Computer Projects

<a id="b161"></a>

> <strong>Write programs with these input and output.</strong>

<a id="b162"></a>

<strong>1.</strong> Given the adjacency matrix of an undirected simple graph, determine whether the graph is a tree.

<a id="b163"></a>

<strong>2.</strong> Given the adjacency matrix of a rooted tree and a vertex in the tree, find the parent, children, ancestors, descendants, and level of this vertex.

<a id="b164"></a>

<strong>3.</strong> Given the list of edges of a rooted tree and a vertex in the tree, find the parent, children, ancestors, descendants, and level of this vertex.

<a id="b165"></a>

<strong>4.</strong> Given a list of items, construct a binary search tree containing these items.

<a id="b166"></a>

<strong>5.</strong> Given a binary search tree and an item, locate or add this item to the binary search tree.

<a id="b167"></a>

<strong>6.</strong> Given the ordered list of edges of an ordered rooted tree, find the universal addresses of its vertices.

<a id="b168"></a>

<strong>7.</strong> Given the ordered list of edges of an ordered rooted tree, list its vertices in preorder, inorder, and postorder.

<a id="b169"></a>

<strong>8.</strong> Given an arithmetic expression in prefix form, find its value.

<a id="b170"></a>

<strong>9.</strong> Given an arithmetic expression in postfix form, find its value.

<a id="b171"></a>

<strong>10.</strong> Given the frequency of symbols, use Huffman coding to find an optimal code for these symbols.

<a id="b172"></a>

<strong>11.</strong> Given an initial position in the game of nim, determine an optimal strategy for the first player.

<a id="b173"></a>

<strong>12.</strong> Given the adjacency matrix of a connected undirected simple graph, find a spanning tree for this graph using depth-first search.

<a id="b174"></a>

<strong>13.</strong> Given the adjacency matrix of a connected undirected simple graph, find a spanning tree for this graph using breadth-first search.

<a id="b175"></a>

<strong>14.</strong> Given a set of positive integers and a positive integer <em>N</em>, use backtracking to find a subset of these integers that have <em>N</em> as their sum.

<a id="b176"></a>

<strong>∗15.</strong> Given the adjacency matrix of an undirected simple graph, use backtracking to color the graph with three colors, if this is possible.

<a id="b177"></a>

<strong>∗16.</strong> Given a positive integer <em>n</em>, solve the <em>n</em>-queens problem using backtracking.

<a id="b178"></a>

<strong>17.</strong> Given the list of edges and their weights of a weighted undirected connected graph, use Prim’s algorithm to find a minimum spanning tree of this graph.

<a id="b179"></a>

<strong>18.</strong> Given the list of edges and their weights of a weighted undirected connected graph, use Kruskal’s algorithm to find a minimum spanning tree of this graph.

<a id="b180"></a>

## Computations and Explorations

<a id="b181"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b182"></a>

<strong>1.</strong> Display all trees with six vertices.

<a id="b183"></a>

<strong>2.</strong> Display a full set of nonisomorphic trees with seven vertices.

<a id="b184"></a>

<strong>∗3.</strong> Construct a Huffman code for the symbols with ASCII codes given the frequency of their occurrence in representative input.

<a id="b185"></a>

<strong>4.</strong> Compute the number of different spanning trees of <em>K</em><sub><em>n</em></sub> for <em>n</em> = 1, 2, 3, 4, 5, 6. Conjecture a formula for the number of such spanning trees whenever <em>n</em> is a positive integer.

<a id="b186"></a>

<strong>5.</strong> Compare the number of comparisons needed to sort lists of <em>n</em> elements for <em>n</em> = 100, 1000, and 10,000 from the set of positive integers less than 1,000,000, where the elements are randomly selected positive integers, using the selection sort, the insertion sort, the merge sort, and the quick sort.

<a id="b187"></a>

<strong>6.</strong> Compute the number of different ways <em>n</em> queens can be arranged on an <em>n</em> × <em>n</em> chessboard so that no two queens can attack each other for all positive integers <em>n</em> not exceeding 10.

<a id="b188"></a>

<strong>∗7.</strong> Find a minimum spanning tree of the graph that connects the capital cities of the 50 states in the United States to each other where the weight of each edge is the distance between the cities.

<a id="b189"></a>

<strong>8.</strong> Draw the complete game tree for a game of checkers on a 4 × 4 board.

<a id="b190"></a>

## Writing Projects

<a id="b191"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b192"></a>

<strong>1.</strong> Explain how Cayley used trees to enumerate the number of certain types of hydrocarbons.

<a id="b193"></a>

<strong>2.</strong> Explain how trees are used to represent ancestral relations in the study of evolution.

<a id="b194"></a>

<strong>3.</strong> Discuss hierarchical cluster trees and how they are used.

<a id="b195"></a>

<strong>4.</strong> Define <em>AVL-trees</em> (sometimes also known as <em>height</em><em>balanced trees</em>). Describe how and why AVL-trees are used in a variety of different algorithms.

<a id="b196"></a>

<strong>5.</strong> Define <em>quad trees</em> and explain how images can be represented using them. Describe how images can be rotated, scaled, and translated by manipulating the corresponding quad tree.

<a id="b197"></a>

<strong>6.</strong> Define a <em>heap</em> and explain how trees can be turned into heaps. Why are heaps useful in sorting?

<a id="b198"></a>

<strong>7.</strong> Describe dynamic algorithms for data compression based on letter frequencies as they change as characters are successively read, such as adaptive Huffman coding.

<a id="b199"></a>

<strong>8.</strong> Explain how <em>alpha-beta pruning</em> can be used to simplify the computation of the value of a game tree.

<a id="b200"></a>

<strong>9.</strong> Describe the techniques used by chess-playing programs such as Deep Blue.

<a id="b201"></a>

<strong>10.</strong> Define the type of graph known as a <em>mesh of trees</em>. Explain how this graph is used in applications to very large system integration and parallel computing.

<a id="b202"></a>

<strong>11.</strong> Discuss the algorithms used in IP multicasting to avoid loops between routers.

<a id="b203"></a>

<strong>12.</strong> Describe an algorithm based on depth-first search for finding the articulation points of a graph.

<a id="b204"></a>

<strong>13.</strong> Describe an algorithm based on depth-first search to find the strongly connected components of a directed graph.

<a id="b205"></a>

<strong>14.</strong> Describe the search techniques used by Googlebot, and other web crawlers and spiders used by different web search engines.

<a id="b206"></a>

<strong>15.</strong> Describe an algorithm for finding the minimum spanning tree of a graph such that the maximum degree of any vertex in the spanning tree does not exceed a fixed constant <em>k</em>.

<a id="b207"></a>

<strong>16.</strong> Compare and contrast some of the most important sorting algorithms in terms of their complexity and when they are used.

<a id="b208"></a>

<strong>17.</strong> Discuss the history and origins of algorithms for constructing minimum spanning trees.

<a id="b209"></a>

<strong>18.</strong> Describe algorithms for producing random trees.
