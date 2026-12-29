# Chapter 11 · Trees

原版第 34–37 页 · [中文](../zh/dm-sup-teaching-11.md) · [目录](../目录.md)

[教材](dm-11-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> Trees have a tremendous variety of applications. They are used extensively throughout computer science to build data structures, to perform encoding, to study formal languages, and in searching and sorting. This chapter introduces the terminology used to describe trees, their basic properties, and some of their important applications.

<a id="b1"></a>

In [Section 11.1](dm-11-1.md) we cover basic terminology and establish relationships between the number of vertices of different types and the number of edges in trees. In [Section 11.2](dm-11-2.md) we introduce applications of trees to decision problems, to coding, to binary searching, and to studying games. We introduce tree traversal algorithms in [Section 11.3](dm-11-3.md); these are used extensively when compilers evaluate expressions. We discuss various ways to construct spanning trees, such as breadth-first searching and backtracking, and give applications of backtracking for solving a variety of problems in [Section 11.4](dm-11-4.md). Finally, in [Section 11.5](dm-11-5.md) we give algorithms for constructing minimum spanning trees. I recommend covering [Section 11.1](dm-11-1.md) in all courses. Cover the other sections that interest you as time permits.

<a id="b2"></a>

### 11.1 Introduction to Trees

[教材](dm-11-1.md#b0)

<a id="b3"></a>

<strong>Goals:</strong> To introduce the concept of a tree, to present basic terminology for trees, and to develop relationships among the number of vertices of different kinds and the number of edges in trees.

<a id="b4"></a>

<strong>Prerequisites:</strong> Chapters 1–3 and [Sections 4.1](dm-4-1.md), [4.3](dm-4-3.md), [5.1](dm-5-1.md)–[5.4](dm-5-4.md), [6.1](dm-6-1.md), and [10.1](dm-10-1.md)–[10.4](dm-10-4.md).

<a id="b5"></a>

<strong>Advice:</strong> A large amount of terminology is presented in this section, but almost all the terms are self-explanatory. We begin by defining unrooted trees; then we define rooted trees and show how an unrooted tree can be rooted by choosing any vertex as the root. You should show how additional structure can be placed on a rooted tree by ordering the children of each internal vertex. This is a good place to tell students that in many applications of binary trees each vertex except the root is specified to be either a right child or a left child (we will need this when discussing binary search trees). Go over one or two uses of trees in modeling, such as those discussed in Examples 5, 6, 7, and 8. These involve chemistry, business, and computer science.

<a id="b6"></a>

The relationships between the numbers of vertices, internal vertices, and leaves of a full m-ary tree are straightforward. Explain that the equalities n = mi + 1 and n = l + i can be used to solve for each of n, l, and i in terms of the other two. Students sometimes find the application of these equations difficult. It helps to go carefully through Example 9, which describes one such application to chain letters, emphasizing how the model is set up. Be sure to cover Theorem 5 and Corollary 1; they will be needed in our study of the complexity of sorting algorithms.

<a id="b7"></a>

<strong>Exercises:</strong> I recommend Exercises 11–13, which ask how many nonisomorphic rooted trees there are with particular numbers of vertices. This is a question whose solution involves synthesizing different concepts, such as the definition of a rooted tree, the concept of isomorphism, and the usefulness of invariants. Exercise 48, which establishes a big-Omega estimate for the average depth of a leaf in a binary tree with n vertices, is needed later in the chapter when trees are used to study the complexity of sorting.

<a id="b8"></a>

### 11.2 Applications of Trees

[教材](dm-11-2.md#b0)

<a id="b9"></a>

<strong>Goals:</strong> To introduce several applications of trees, including binary search trees, decision trees, prefix codes, and game trees.

<a id="b10"></a>

<strong>Prerequisites:</strong> [Section 11.1](dm-11-1.md) and its prerequisites.

<a id="b11"></a>

<strong>Advice:</strong> We introduce four applications of trees in this section. We begin with binary search trees. Explain the algorithm for locating and adding items to a binary search tree with some examples, such as that given in the text. Go over the complexity analysis for this algorithm; mention that there are procedures for balancing binary search trees to make this algorithm as efficient as possible.

<a id="b12"></a>

Decision trees are introduced here. Example 3, which shows how to use a decision tree to find a counterfeit coin, gives a good preview of how such trees are used. We show how to use decision trees to study the complexity of sorting algorithms; we provide big-Omega estimates for the worst-case and average-case complexity of sorting algorithms based on binary comparisons.

<a id="b13"></a>

Next, we introduce the use of binary trees to represent prefix codes. Because students sometimes have trouble with the concept of a prefix code, go over the definition and examples carefully. We introduce Huffman coding for producing optimal prefix codes, a key technique of data compression. Example 5 illustrates how to use this algorithm.

<a id="b14"></a>

Finally, we show how trees can be used to study games. We introduce the minmax strategy and illustrate how nim and tic-tac-toe are analyzed using game trees.

<a id="b15"></a>

<strong>Exercises:</strong> Exercises 6–10 deal with finding a counterfeit coin among a set of coins, where it may not be known whether the counterfeit coin is lighter or heavier than the genuine coins. The tournament sort, which uses ordered binary trees, is studied in Exercises 13–18. Exercise 26 illustrates that there can be more than one Huffman code for the same set of symbols and frequencies, depending on how ties are broken. Exercise 27 asks for the construction of a Huffman code for the letters of English using their frequencies in typical English text. Exercise 31 develops a connection between the Fibonacci numbers and Huffman coding. Games trees are used to study nim and tic-tac-toe in Exercises 33–43.

<a id="b16"></a>

### 11.3 Tree Traversal

[教材](dm-11-3.md#b0)

<a id="b17"></a>

<strong>Goals:</strong> To introduce tree traversal algorithms and prefix and postfix notation.

<a id="b18"></a>

<strong>Prerequisites:</strong> Chapters 1–3, 5.1–5.4, and 11.1–11.2.

<a id="b19"></a>

<strong>Advice:</strong> Tree traversal is used extensively in computer science. In this section we present different traversal algorithms. First, I recommend performing these traversal algorithms directly from the recursive definitions, as illustrated in Examples 2, 3, and 4. Then explain how these traversals can be quickly performed by drawing a curve around the tree and listing vertices by how many times they are passed (see Figure 9). Show how expression trees are constructed. Define the infix, prefix, and postfix form of an expression, obtained by traversing this expression tree.

<a id="b20"></a>

<strong>Exercises:</strong> Exercises 26–27 ask for proofs that expressions in postfix and prefix notation are well-defined. Well-formed formulae in prefix notation are introduced in the preamble to Exercise 30 and are studied in Exercises 30–31.

<a id="b21"></a>

### 11.4 Spanning Trees

[教材](dm-11-4.md#b0)

<a id="b22"></a>

<strong>Goals:</strong> To introduce the concept of a spanning tree, to give algorithms for constructing such trees, and to show how to solve problems using backtracking.

<a id="b23"></a>

<strong>Prerequisites:</strong> Chapters 1–3, 5.1–5.4, and 11.1–11.2.

<a id="b24"></a>

<strong>Advice:</strong> Explain that a simple graph may have many different spanning trees, as is demonstrated in Example 1. Show how to produce spanning trees by removing edges that form circuits. Then show students how to use breadth-first and depth-first searches to produce spanning trees. Define the notion of tree edges and back edges in spanning trees constructed using depth-first search; these concepts are illustrated in Example 4. Give an example to show how backtracking, an important algorithmic paradigm, can be used to solve a problem such as coloring a graph, placing n queens on a chessboard so that no queen can attack another, and finding elements of a subset having a specified sum, covered in Examples 6, 7, and 8, respectively. Introduce the notion of depth-first search in directed graphs and introduce the application of depth-first and breadth-first searching by web spiders (Example 10).

<a id="b25"></a>

<strong>Exercises:</strong> Exercise 30 gives another application of backtracking—the solution of mazes. Spanning forests are introduced in Exercises 31–33. You may want to cover rooted spanning trees; they are introduced in Exercises 57–59. The classification of the edges of a directed graph relative to a spanning tree constructed via depth-first search is introduced in Exercise 51.

<a id="b26"></a>

### 11.5 Minimum Spanning Trees

[教材](dm-11-5.md#b0)

<a id="b27"></a>

<strong>Goals:</strong> To study minimum spanning trees and produce algorithms for generating them.

<a id="b28"></a>

<strong>Prerequisites:</strong> [Section 11.4](dm-11-4.md) and its prerequisites.

<a id="b29"></a>

<strong>Advice:</strong> The construction of minimum spanning trees is required for many applications, so algorithms for their construction have been studied extensively. We present the two best known such algorithms: Prim’s algorithm and Kruskal’s algorithm. It is useful to go over both of them to illustrate that the same problem can be solved in different ways. Proving that Prim’s algorithm produces a spanning tree is rather subtle, so explain the proof slowly.

<a id="b30"></a>

<strong>Exercises:</strong> Exercises 11–15 are concerned with maximum spanning trees. Working through variants of Kruskal’s algorithm and Prim’s algorithm for maximum spanning trees helps students understand these algorithms. You may be interested in having students work through the development of Sollin’s algorithm given in Exercises 24–31; this is an example of an algorithm designed for parallel processing. The reverse-delete algorithm for constructing minimum spanning trees (invented by Kruskal) is introduced in the preamble to Exercise 34 and is the subject of Exercises 34 and 35.
