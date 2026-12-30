# 11.1 Introduction to Trees

原版第 1–4 页 · [中文](../zh/dm-sup-11-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> This is a tree since it is connected and has no simple circuits.

[原题](dm-11-1.md#b110)

<a id="b1"></a>

<strong>b)</strong> This is a tree since it is connected and has no simple circuits.

<a id="b2"></a>

<strong>c)</strong> This is not a tree, since it is not connected.

<a id="b3"></a>

<strong>d)</strong> This is a tree since it is connected and has no simple circuits.

<a id="b4"></a>

<strong>e)</strong> This is not a tree, since it has a simple circuit.

<a id="b5"></a>

<strong>f)</strong> This is a tree since it is connected and has no simple circuits.

<a id="b6"></a>

<strong>4. a)</strong> Vertex a is the root, since it is drawn at the top.

[原题](dm-11-1.md#b122)

<a id="b7"></a>

<strong>b)</strong> The internal vertices are the vertices with children, namely a, b, d, e, g, h, i, and o.

<a id="b8"></a>

<strong>c)</strong> The leaves are the vertices without children, namely c, f , j, k, l, m, n, p, q, r, and s.

<a id="b9"></a>

<strong>d)</strong> The children of j are the vertices adjacent to j and below j. There are no such vertices, so there are no children.

<a id="b10"></a>

<strong>e)</strong> The parent of h is the vertex adjacent to h and above h, namely d.

<a id="b11"></a>

<strong>f)</strong> Vertex o has only one sibling, namely p, which is the other child of o’s parent, i.

<a id="b12"></a>

<strong>g)</strong> The ancestors of m are all the vertices on the unique simple path from m back to the root, namely g, b, and a.

<a id="b13"></a>

<strong>h)</strong> The descendants of b are all the vertices that have b as an ancestor, namely e, f , g, j, k, l, and m.

<a id="b14"></a>

<strong>6.</strong> This is not a full m-ary tree for any m. It is an m-ary tree for all m ≥ 3, since each vertex has at most 3 children, but since some vertices have 3 children, while others have 1 or 2, it is not full for any m.

[原题](dm-11-1.md#b125)

<a id="b15"></a>

<strong>8.</strong> We can easily determine the levels from the drawing. The root a is at level 0. The vertices in the row below a are at level 1, namely b, c, and d. The vertices below that, namely e through i (in alphabetical order), are at level 2. Similarly j through p are at level 3, and q, r, and s are at level 4.

[原题](dm-11-1.md#b127)

<a id="b16"></a>

<strong>10.</strong> We describe the answers, rather than actually drawing pictures.

[原题](dm-11-1.md#b132)

<a id="b17"></a>

<strong>a)</strong> The subtree rooted at a is the entire tree, since a is the root.

<a id="b18"></a>

<strong>b)</strong> The subtree rooted at c consists of just the vertex c.

<a id="b19"></a>

<strong>c)</strong> The subtree rooted at e consists of e, j, and k, and the edges ej and ek.

<a id="b20"></a>

<strong>12.</strong> We find the answer by carefully enumerating these trees, i.e., drawing a full set of nonisomorphic trees. One way to organize this work so as to avoid leaving any trees out or counting the same tree (up to isomorphism) more than once is to list the trees by the length of their longest simple path (or longest simple path from the root in the case of rooted trees).

[原题](dm-11-1.md#b138)

<a id="b21"></a>

<strong>a)</strong> There are two trees with four vertices, namely K<sub>1,3</sub> and the simple path of length 3. See the first two trees below.

<a id="b22"></a>

<strong>b)</strong> The longest path from the root can have length 1, 2 or 3. There is only one tree with longest path of length 1 (the other three vertices are at level 1), and only one with longest path of length 3. If the longest path has length 2, then the fourth vertex (after using three vertices to draw this path) can be “attached” to either the root or the vertex at level 1, giving us two nonisomorphic trees. Thus there are a total of four nonisomorphic rooted trees on 4 vertices, as shown below.

<a id="b23"></a>

![Diagram · 11.1 Introduction to Trees · p. 2](../../assets/dm-sup/15-002-001.svg)

<a id="b24"></a>

<strong>14.</strong> There are two things to prove. First suppose that T is a tree. By definition it is connected, so we need to show that the deletion of any of its edges produces a graph that is not connected. Let {x, y} be an edge of T, and note that x ≠ y. Now T with {x, y} deleted has no path from x to y, since there was only one simple path from x to y in T, and the edge itself was it. (We use Theorem 1 here, as well as the fact that if there is a path from a vertex u to another vertex v, then there is a simple path from u to v by [Theorem 1](dm-10-4.md#b30) in [Section 10.4](dm-10-4.md).) Therefore the graph with {x, y} deleted is not connected.

[原题](dm-11-1.md#b142)

<a id="b25"></a>

Conversely, suppose that a simple connected graph T satisfies the condition that the removal of any edge will disconnect it. We must show that T is a tree. If not, then T has a simple circuit, say x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>r</sub>, x<sub>1</sub>. If we delete edge {x<sub>r</sub>, x<sub>1</sub>} from T, then the graph will remain connected, since wherever the deleted edge was used in forming paths between vertices we can instead use the rest of the circuit: x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>r</sub> or its reverse, depending on which direction we need to go. This is a contradiction to the condition. Therefore our assumption was wrong, and T is a tree.

<a id="b26"></a>

<strong>16.</strong> If both m and n are at least 2, then clearly there is a simple circuit of length 4 in K<sub>m,n</sub>. On the other hand, K<sub>m,1</sub> is clearly a tree (as is K<sub>1,n</sub>). Thus we conclude that K<sub>m,n</sub> is a tree if and only if m = 1 or n = 1.

[原题](dm-11-1.md#b146)

<a id="b27"></a>

<strong>18.</strong> By Theorem 4(<em>ii</em>), the answer is mi + 1 = 5 · 100 + 1 = 501.

[原题](dm-11-1.md#b148)

<a id="b28"></a>

<strong>20.</strong> By Theorem 4(<em>i</em>), the answer is \[(m − 1)n + 1\]/m = (2 · 100 + 1)/3 = 67.

[原题](dm-11-1.md#b150)

<a id="b29"></a>

<strong>22.</strong> The model here is a full 5-ary tree. We are told that there are 10,000 internal vertices (these represent the people who send out the letter). By Theorem 4(<em>ii</em>) we see that n = mi + 1 = 5 · 10000 + 1 = 50,001. Everyone but the root receives the letter, so we conclude that 50,000 people receive the letter. There are 50001 − 10000 = 40,001 leaves in the tree, so that is the number of people who receive the letter but do not send it out.

[原题](dm-11-1.md#b152)

<a id="b30"></a>

<strong>24.</strong> Such a tree does exist. By Theorem 4(<em>iii</em>), we note that such a tree must have i = 75/(m−1) internal vertices. This has to be a whole number, so m−1 must divide 75. This is possible, for example, if m = 6, so let us try it. A complete 6-ary tree (see preamble to Exercise 27) of height 2 would have 36 leaves. We therefore need to add 40 leaves. This can be accomplished by changing 8 vertices at level 2 to internal vertices; each such change adds 5 leaves to the tree (6 new leaves at level 3, less the one leaf at level 5 that has been changed to an internal vertex). We will not show a picture of this tree, but just summarize its appearance. The root has 6 children, each of which has 6 children, giving 36 vertices at level 2. Of these, 28 are leaves, and each of the remaining 8 vertices at level 2 has 6 children, living at level 3, for a total of 48 leaves at level 3. The total number of leaves is therefore 28 + 48 = 76, as desired.

> 校注　原页括号内把原有树叶写成了第 5 层的树叶。这里将第 2 层的一片树叶改成内部顶点，再增加第 3 层的 6 片树叶，净增 5 片。

[原题](dm-11-1.md#b154)

<a id="b31"></a>

<strong>26.</strong> By Theorem 4(<em>iii</em>), we note that such a tree must have i = 80/(m − 1) internal vertices. This has to be a whole number, so m − 1 must divide 80. By enumerating the divisors of 80, we see that m can equal 2, 3, 5, 6, 9, 11, 17, 21, 41, or 81. Some of these are incompatible with the height requirements, however.

[原题](dm-11-1.md#b156)

<a id="b32"></a>

<strong>a)</strong> Since the height is 4, we cannot have m = 2, since that will give us at most 1 + 2 + 4 + 8 + 16 = 31 vertices. Any of the larger values of m shown above, up to 21, allows us to form a tree with 81 leaves and height 4. In each case we could get m<sup>4</sup> leaves if we made all vertices at levels smaller than 4 internal; and we can get as few as 4(m − 1) + 1 leaves by putting only one internal vertex at each such level. We can get 81 leaves in the former case by taking m = 3; on the other hand, if m &gt; 21, then we would be forced to have more than 81 leaves. Therefore the bounds on m are 3 ≤ m ≤ 21 (with m also restricted to being in the list above).

<a id="b33"></a>

<strong>b)</strong> If T must be balanced, then the smallest possible number of leaves is obtained when level 3 has only one internal vertex and m<sup>3</sup> − 1 leaves, giving a total of m<sup>3</sup> − 1 + m leaves in T. Again, the maximum number of leaves will be m<sup>4</sup>. With these restriction, we see that m = 5 is already too big, since this would require at least 5<sup>3</sup> − 1 + 5 = 129 leaves. Therefore the only possibility is m = 3.

<a id="b34"></a>

<strong>28.</strong> This tree has 1 vertex at level 0, m vertices at level 1, m<sup>2</sup> vertices at level 2, . . . , m<sup>h</sup> vertices at level h. Therefore it has

[原题](dm-11-1.md#b161)

<a id="b35"></a>

$$
1+m+m^2+\cdots+m^h=\frac{m^{h+1}-1}{m-1}
$$

<a id="b36"></a>

vertices in all. The vertices at level h are the only leaves, so it has m<sup>h</sup> leaves.

<a id="b37"></a>

<strong>30.</strong> (We assume m ≥ 2.) First we delete all the vertices at level h; there is at least one such vertex, and they are all leaves. The result must be a complete m-ary tree of height h − 1. By the result of Exercise 28, this tree has m<sup>h−1</sup> leaves. In the original tree, then, there are more than this many leaves, since every internal vertex at level h − 1 (which counts as a leaf in our reduced tree) spawns at least two leaves at level h.

[原题](dm-11-1.md#b165)

<a id="b38"></a>

<strong>32.</strong> The root of the tree represents the entire book. The vertices at level 1 represent the chapters—each chapter is a chapter of (read “child of”) the book. The vertices at level 2 represent the sections (the parent of each such vertex is the chapter in which the section resides). Similarly the vertices at level 3 are the subsections.

[原题](dm-11-1.md#b167)

<a id="b39"></a>

<strong>34. a)</strong> The parent of a vertex is that vertex’s boss.

[原题](dm-11-1.md#b172)

<a id="b40"></a>

<strong>b)</strong> The child of a vertex is an immediate subordinate of that vertex (one he or she directly supervises).

<a id="b41"></a>

<strong>c)</strong> The sibling of a vertex is a coworker with the same boss.

<a id="b42"></a>

<strong>d)</strong> The ancestors of a vertex are that vertex’s boss, his/her boss’s boss, etc.

<a id="b43"></a>

<strong>e)</strong> The descendants of a vertex are all the people that that vertex ultimately supervises (directly or indirectly).

<a id="b44"></a>

<strong>f)</strong> The level of a vertex is the number of levels away from the top of the organization that vertex is.

<a id="b45"></a>

<strong>g)</strong> The height of the tree is the depth of the structure.

<a id="b46"></a>

<strong>36. a)</strong> We simply add one more row to the tree in Figure 12, obtaining the following tree.

[原题](dm-11-1.md#b181)

<a id="b47"></a>

![Diagram · 11.1 Introduction to Trees · p. 3](../../assets/dm-sup/15-003-002.svg)

<a id="b48"></a>

<strong>b)</strong> During the first step we use the bottom row of the network to add x<sub>1</sub> + x<sub>2</sub>, x<sub>3</sub> + x<sub>4</sub>, x<sub>5</sub> + x<sub>6</sub>, . . ., x<sub>15</sub> + x<sub>16</sub>. During the second step we use the next row up to add the results of the computations from the first step, namely (x<sub>1</sub> + x<sub>2</sub>) + (x<sub>3</sub> + x<sub>4</sub>), (x<sub>5</sub> + x<sub>6</sub>) + (x<sub>7</sub> + x<sub>8</sub>), . . . , (x<sub>13</sub> + x<sub>14</sub>) + (x<sub>15</sub> + x<sub>16</sub>). The third step uses the sums obtained in the second, and the two processors in the second row of the tree perform (x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub>) + (x<sub>5</sub> + x<sub>6</sub> + x<sub>7</sub> + x<sub>8</sub>) and (x<sub>9</sub> + x<sub>10</sub> + x<sub>11</sub> + x<sub>12</sub>) + (x<sub>13</sub> + x<sub>14</sub> + x<sub>15</sub> + x<sub>16</sub>). Finally, during the fourth step the root processor adds these two quantities to obtain the desired sum.

<a id="b49"></a>

<strong>38.</strong> For n = 3, there is only one tree to consider, the one that is a simple path of length 2. There are 3 choices for the label to put in the middle of the path, and once that choice is made, the labeled tree is determined up to isomorphism. Therefore there are 3 labeled trees with 3 vertices.

[原题](dm-11-1.md#b184)

<a id="b50"></a>

For n = 4, there are two structures the tree might have. If it is a simple path with length 3, then there are 12 different labelings; this follows from the fact that there are P(4, 4) = 4! = 24 permutations of the integers from 1 to 4, but a permutation and its reverse lead to the same labeled tree. If the tree structure is K<sub>1,3</sub>, then the only choice is which label to put on the vertex that is adjacent to the other three, so there are 4 such trees. Thus in all there are 16 labeled trees with 4 vertices.

<a id="b51"></a>

In fact it is a theorem that the number of labeled trees with n vertices is n<sup>n−2</sup> for all n ≥ 2.

<a id="b52"></a>

<strong>40.</strong> The eccentricity of vertex e is 3, and it is the only vertex with eccentricity this small. Therefore e is the only center.

[原题](dm-11-1.md#b188)

<a id="b53"></a>

<strong>42.</strong> Since the height of a tree is the maximum distance from the root to another vertex, this is clear from the definition of center.

[原题](dm-11-1.md#b192)

<a id="b54"></a>

<strong>44.</strong> We choose a root and color it red. Then we color all the vertices at odd levels blue and all the vertices at even levels red.

[原题](dm-11-1.md#b194)

<a id="b55"></a>

<strong>46.</strong> The number of vertices in the tree T<sub>n</sub> satisfies the recurrence relation v<sub>n</sub> = v<sub>n−1</sub> + v<sub>n−2</sub> + 1 (the “+1” is for the root), with v<sub>1</sub> = v<sub>2</sub> = 1. Thus the sequence begins 1, 1, 3, 5, 9, 15, 25, . . .. It is easy to prove by induction that v<sub>n</sub> = 2f<sub>n</sub> − 1, where f<sub>n</sub> is the n<sup>th</sup> Fibonacci number. The number of leaves satisfies the recurrence relation l<sub>n</sub> = l<sub>n−1</sub> + l<sub>n−2</sub>, with l<sub>1</sub> = l<sub>2</sub> = 1, so l<sub>n</sub> = f<sub>n</sub>. Since i<sub>n</sub> = v<sub>n</sub> − l<sub>n</sub>, we have i<sub>n</sub> = f<sub>n</sub> − 1. Finally, it is clear that the height of the tree T<sub>n</sub> is one more than the height of the tree T<sub>n−1</sub> for n ≥ 3, with the height of T<sub>2</sub> being 0. Therefore the height of T<sub>n</sub> is n − 2 for all n ≥ 2 (and of course the height of T<sub>1</sub> is 0).

[原题](dm-11-1.md#b197)

<a id="b56"></a>

<strong>48.</strong> Let T be a tree with n vertices, having height h. If there are any internal vertices in T at levels less than h − 1 that do not have two children, take a leaf at level h and move it to be such a missing child. This only lowers the average depth of a leaf in this tree, and since we are trying to prove a lower bound on the average depth, it suffices to prove the bound for the resulting tree. Repeat this process until there are no more internal vertices of this type. As a result, all the leaves are now at levels h − 1 and h. Now delete all vertices at level h. This changes the number of vertices by at most (one more than) a factor of two and so has no effect on a big-Omega estimate (it changes log n by at most 1). Now the tree is complete, and by Exercise 28 it has 2<sup>h−1</sup> leaves, all at depth h − 1, where now n = 2<sup>h</sup> − 1. The desired estimate follows.

[原题](dm-11-1.md#b200)
