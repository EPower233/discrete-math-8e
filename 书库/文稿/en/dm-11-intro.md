# Chapter 11 overview

原版第 805 页 · [中文](../zh/dm-11-intro.md) · [目录](../目录.md)

[样卷 1](dm-sup-test-11-1-q.md#b0) · [样卷 2](dm-sup-test-11-2-q.md#b0) · [题库](dm-sup-bank-11-q.md#b0) · [教学建议](dm-sup-teaching-11.md#b0)

参校 · 中文第 8 版 · 第 11 章　树 · 第 689 页

<a id="b0"></a>

Aconnected graph that contains no simple circuits is called a tree. Trees were used as long ago as 1857, when the English mathematician Arthur Cayley used them to count certain types of chemical compounds. Since that time, trees have been employed to solve problems in a wide variety of disciplines, as the examples in this chapter will show.

<a id="b1"></a>

Trees are particularly useful in computer science, where they are employed in a wide range of algorithms. For instance, trees are used to construct efficient algorithms for locating items in a list. They can be used in algorithms, such as Huffman coding, that construct efficient codes saving costs in data transmission and storage. Trees can be used to study games such as checkers and chess and can help determine winning strategies for playing these games. Trees can be used to model procedures carried out using a sequence of decisions. Constructing these models can help determine the computational complexity of algorithms based on a sequence of decisions, such as sorting algorithms.

<a id="b2"></a>

Procedures for building trees containing every vertex of a graph, including depth-first search and breadth-first search, can be used to systematically explore the vertices of a graph. Exploring the vertices of a graph via depth-first search, also known as backtracking, allows for the systematic search for solutions to a wide variety of problems, such as determining how eight queens can be placed on a chessboard so that no queen can attack another.

<a id="b3"></a>

We can assign weights to the edges of a tree to model many problems. For example, using weighted trees we can develop algorithms to construct networks containing the least expensive set of telephone lines linking different network nodes.
