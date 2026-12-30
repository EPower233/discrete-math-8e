# 11.3 Tree Traversal

原版第 10–14 页 · [中文](../zh/dm-sup-11-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> See the comments for the solution to Exercise 1. The order is 0 &lt; 1 &lt; 1.1 &lt; 1.1.1 &lt; 1.1.1.1 &lt; 1.1.1.2 &lt; 1.1.2 &lt; 1.2 &lt; 2.

[原题](dm-11-3.md#b108)

<a id="b1"></a>

![Diagram · 11.3 Tree Traversal · p. 10](../../assets/supfig/d085.svg)

<a id="b2"></a>

<strong>4. a)</strong> The vertex is at level 5; it is clear that an address (other than 0) of length l gives a vertex at level l.

[原题](dm-11-3.md#b112)

<a id="b3"></a>

<strong>b)</strong> We obtain the address of the parent by deleting the last number in the address of the vertex. Therefore the parent is 3.4.5.2.

<a id="b4"></a>

<strong>c)</strong> Since v is the fourth child, it has at least three siblings.

<a id="b5"></a>

<strong>d)</strong> We know that v’s parent must have at least 1 sibling, its grandparent must have at least 4, its great-grandparent at least 3, and its great-great-grandparent at least 2. Adding to this count the fact that v has 5 ancestors and 3 siblings (and not forgetting to count v itself), we obtain a total of 19 vertices in the tree.

<a id="b6"></a>

<strong>e)</strong> The other addresses are 0 together with all prefixes of v and the all the addresses that can be obtained from v or prefixes of v by making the last number smaller. Thus we have 0, 1, 2, 3, 3.1, 3.2, 3.3, 3.4, 3.4.1, 3.4.2, 3.4.3, 3.4.4, 3.4.5, 3.4.5.1, 3.4.5.2, 3.4.5.2.1, 3.4.5.2.2, and 3.4.5.2.3.

<a id="b7"></a>

<strong>6. a)</strong> The following tree has these addresses for its leaves. We construct it by starting from the beginning of the list and drawing the parts of the tree that are made necessary by the given leaves. First of course there must be a root. Then since the first leaf is labeled 1.1.1, there must be a first child of the root, a first child of this child, and a first child of this latter child, which is then a leaf. Next there must be the second child of the root’s first grandchild (1.1.2), and then a second child of the first child of the root (1.2). We continue in this manner until the entire tree is drawn.

[原题](dm-11-3.md#b119)

<a id="b8"></a>

![Diagram · 11.3 Tree Traversal · p. 11](../../assets/dm-sup/15-011-001.svg)

<a id="b9"></a>

<strong>b)</strong> If there is such a tree, then the address 2.4.1 must occur since the address 2.4.2 does (the parent of 2.4.2.1). The vertex with that address must either be a leaf or have a descendant that is a leaf. The address of any such leaf must begin 2.4.1. Since no such address is in the list, we conclude that the answer to the question is no.

<a id="b10"></a>

<strong>c)</strong> No such tree is possible, since the vertex with address 1.2.2 is not a leaf (it has a child 1.2.2.1 in the list).

<a id="b11"></a>

<strong>8.</strong> See the comments in the solution to Exercise 7 for the procedure. The only difference here is that some vertices have more than two children: after listing such a vertex, we list the vertices of its subtrees, in preorder, from left to right. The answer is a, b, d, e, i, j, m, n, o, c, f, g, h, k, l, p.

[原题](dm-11-3.md#b126)

<a id="b12"></a>

<strong>10.</strong> The left subtree of the root comes first, namely the tree rooted at b. There again the left subtree comes first, so the list begins with d. After that comes b, the root of this subtree, and then the right subtree of b, namely (in order) f , e, and g. Then comes the root of the entire tree and finally its right child. Thus the answer is d, b, f, e, g, a, c.

[原题](dm-11-3.md#b130)

<a id="b13"></a>

<strong>12.</strong> This is similar to Exercise 11. The answer is k, e, l, m, b, f, r, n, s, g, a, c, o, h, d, i, p, j, q.

[原题](dm-11-3.md#b132)

<a id="b14"></a>

<strong>14.</strong> The procedure is the same as in Exercise 13, except that some vertices have more than two children here: before listing such a vertex, we list the vertices of its subtrees, in postorder, from left to right. The answer is d, i, m, n, o, j, e, b, f, g, k, p, l, h, c, a.

[原题](dm-11-3.md#b134)

<a id="b15"></a>

<strong>16. a)</strong> We build the tree from the top down while analyzing the expression by identifying the outermost operation at each stage. The outermost operation in this expression is the final subtraction. Therefore the tree has the symbol − at its root, with the two operands as the subtrees at the root. The right operand is clearly 5, so the right child of the root is 5. The left operand is the result of a multiplication, so the left subtree has ∗ as its root. We continue recursively in this way until the entire tree is constructed.

[原题](dm-11-3.md#b136)

<a id="b16"></a>

![Diagram · 11.3 Tree Traversal · p. 11](../../assets/dm-sup/15-011-002.svg)

<a id="b17"></a>

<strong>b)</strong> We can read off the answer from the picture we have just drawn simply by listing the vertices of the tree in preorder: First list the root, then the left subtree in preorder, then the right subtree in preorder. Therefore the answer is − ∗ ↑ + x 2 3 − y + 3 x 5.

<a id="b18"></a>

<strong>c)</strong> We can read off the answer from the picture we have just drawn simply by listing the vertices of the tree in postorder: x 2 + 3 ↑ y 3 x + − ∗ 5 −.

<a id="b19"></a>

<strong>d)</strong> The infix expression is just the given expression, fully parenthesized: ((((x + 2) ↑ 3) ∗ (y − (3 + x))) − 5). This corresponds to traversing the tree in inorder, putting in a left parenthesis whenever we go down to a left child and putting in a right parenthesis whenever we come up from a right child.

<a id="b20"></a>

<strong>18. a)</strong> This exercise is similar to the previous few exercises. The only difference is that some portions of the tree represent the unary operation of negation (¬). In the first tree, for example, the left subtree represents the expression ¬(p ∧ q), so the root is the negation symbol, and the only child of this root is the tree for the expression p ∧ q.

[原题](dm-11-3.md#b144)

<a id="b21"></a>

![Diagram · 11.3 Tree Traversal · p. 12](../../assets/dm-sup/15-012-001.svg)

<a id="b22"></a>

Since this exercise is similar to previous exercises, we will not go into the details of obtaining the different expressions. The only difference is that negation (¬) is a unary operator; we show it preceding its operand in infix notation, even though it would follow it in an inorder traversal of the expression tree.

<a id="b23"></a>

<strong>b)</strong> ↔ ¬ ∧ p q ∨ ¬ p ¬ q and ∨ ∧ ¬ p ↔ q ¬ p ¬ q

<a id="b24"></a>

<strong>c)</strong> p q ∧ ¬ p ¬ q ¬ ∨ ↔ and p ¬ q p ¬ ↔ ∧ q ¬ ∨

<a id="b25"></a>

<strong>d)</strong> ((¬(p ∧ q)) ↔ ((¬p) ∨ (¬q))) and (((¬p) ∧ (q ↔ (¬p))) ∨ (¬q))

<a id="b26"></a>

<strong>20.</strong> This requires fairly careful counting. Let us work from the outside in. There are four symbols that can be the outermost operation: the first ¬, the ∧, the ↔, and the ∨. Let us first consider the cases in which the first ¬ is the outermost operation, necessarily applied, then, to the rest of the expression. Then there are three possible choices for the outermost operation of the rest: the ∧, the ↔, and the ∨. Let us assume first that it is the ∧. Then there are two choices for the outermost operation of the rest of the expression: the ↔ and the ∨. If it is the ↔, then there are two ways to parenthesize the rest—depending on whether the second ¬ applies to the disjunction or only to the p. Backing up, we next consider the case in which the ∨ is outermost operation among the last seven symbols, rather than the ↔. In this case there are no further choices. We then back up again and assume that the ↔, rather than the ∧, is the second outermost operation. In this case there are two possibilities for completing the parenthesization (involving the second ¬). If the ∨ is the second outermost operation, then again there are two possibilities, depending on whether the ∧ or the ↔ is applied first. Thus in the case in which the outermost operation is the first ¬, we have counted 7 ways to parenthesize the expression:

[原题](dm-11-3.md#b152)

<a id="b27"></a>

$$
(\neg (p \land (q \leftrightarrow (\neg (p \lor (\neg q))))))
$$



$$
(\neg (p \land (q \leftrightarrow ((\neg p) \lor (\neg q)))))
$$



$$
(\neg (p \land ((q \leftrightarrow (\neg p)) \lor (\neg q))))
$$



$$
(\neg ((p \land q) \leftrightarrow (\neg (p \lor (\neg q)))))
$$



$$
(\neg ((p \land q) \leftrightarrow ((\neg p) \lor (\neg q))))
$$



$$
(\neg ((p \land (q \leftrightarrow (\neg p))) \lor (\neg q)))
$$



$$
(\neg (((p \land q) \leftrightarrow (\neg p)) \lor (\neg q)))
$$

<a id="b28"></a>

The other three cases are similar, giving us 3 possibilities if the ∧ is the outermost operation, 4 if the ↔ is, and 5 if the ∨ is. Therefore the answer is 7 + 3 + 4 + 5 = 19.

<a id="b29"></a>

<strong>22.</strong> We work from the beginning of the expression. In part (a) the root of the tree is necessarily the first +. We then use up as much of the rest of the expression as needed to construct the left subtree of the root. The root of this left subtree is the ∗, and its left subtree is as much of the rest of the expression as is needed. We continue in this way, making our way to the subtree consisting of root − and children 5 and 3. Then the 2 must be the right child of the second +, the 1 must be the right child of the ∗, and the 4 must be the right child of the root. The result is shown here.

[原题](dm-11-3.md#b154)

<a id="b30"></a>

![Diagram · 11.3 Tree Traversal · p. 13](../../assets/dm-sup/15-013-001.svg)

<a id="b31"></a>

In infix form we have ((((5 − 3) + 2) ∗ 1) + 4). The other two trees are constructed in a similar manner.

<a id="b32"></a>

![Diagram · 11.3 Tree Traversal · p. 13](../../assets/dm-sup/15-013-002.svg)

<a id="b33"></a>

The infix expressions are therefore ((2 + 3) ↑ (5 − 1)) and ((9/3) ∗ ((2 ∗ 4) + (7 − 6))), respectively.

<a id="b34"></a>

<strong>24.</strong> We exhibit the answers by showing with parentheses the operation that is applied next, working from left to right (it always involves the first occurrence of an operator symbol).

[原题](dm-11-3.md#b163)

<a id="b35"></a>

<strong>a)</strong>

$$
5\;(2\;1\;-)\;-\;3\;1\;4\;+\;+\;\ast\;=\;(5\;1\;-)\;3\;1\;4\;+\;+\;\ast\;=\;4\;3\;(1\;4\;+)\;+\;\ast\;=\;4\;(3\;5\;+)\;\ast\;=\;(4\;8\;\ast )\;=\;32
$$

<a id="b36"></a>

<strong>b)</strong>

$$
(9\;3\;/)\;5\;+\;7\;2\;-\;\ast\;=\;(3\;5\;+)\;7\;2\;-\;\ast\;=\;8\;(7\;2\;-)\;\ast\;=\;(8\;5\;\ast )\;=\;40
$$

<a id="b37"></a>

<strong>c)</strong>

$$
(3\;2\;\ast )\;2\;\uparrow\;5\;3\;-\;8\;4\;/\;\ast\;-\;=\;(6\;2\;\uparrow )\;5\;3\;-\;8\;4\;/\;\ast\;-\;=\;36\;(5\;3\;-)\;8\;4\;/\;\ast\;-\;=\;36\;2\;(8\;4\;/)\;\ast\;-\;=\;36\;(2\;2\;\ast )\;-\;=\;(36\;4\;-)\;=\;32
$$

<a id="b38"></a>

<strong>26.</strong> We prove this by induction on the length of the list. If the list has just one element, then the statement is trivially true. For the inductive step, consider the beginning of the list. There we find a sequence of vertices, starting with the root and ending with the first leaf (we can recognize the first leaf as the first vertex with no children), each vertex in the sequence being the first child of its predecessor in the list. Now remove this leaf, and decrease the child count of its parent by 1. The result is the preorder and child counts of a tree with one fewer vertex. By the inductive hypothesis we can uniquely determine this smaller tree. Then we can uniquely determine where the deleted vertex goes, since it is the first child of its parent (whom we know).

[原题](dm-11-3.md#b168)

<a id="b39"></a>

<strong>28.</strong> It is routine to see that the list is in alphabetical order in each case. In the first tree, vertex b has two children, whereas in the second, vertex b has three children, so the statement in Exercise 26 is not contradicted.

[原题](dm-11-3.md#b170)

<a id="b40"></a>

<strong>30. a)</strong> This is not well-formed by the result in Exercise 31.

[原题](dm-11-3.md#b175)

<a id="b41"></a>

<strong>b)</strong> This is not well-formed by the result in Exercise 31.

<a id="b42"></a>

<strong>c)</strong> This is not well-formed by the result in Exercise 31.

<a id="b43"></a>

<strong>d)</strong> This is well-formed. Each of the two subexpressions ◦xx is well-formed. Therefore the subexpression +◦xx◦xx is well-formed; call it A. Thus the entire expression is ×Ax, so it is well-formed.

<a id="b44"></a>

<strong>32.</strong> The definition is word-for-word the same as that given for prefix expressions, except that “postfix” is substituted for “prefix” throughout, and ∗XY is replaced by XY ∗.

[原题](dm-11-3.md#b181)

<a id="b45"></a>

<strong>34.</strong> We replace the inductive step, that is, step (<em>ii</em>) in the definition in the preamble to Exercise 30, with the statement that if X<sub>1</sub>, X<sub>2</sub>, . . . , X<sub>n</sub> are well-formed formulae and ∗ is an n-ary operator, then ∗X<sub>1</sub>X<sub>2</sub> . . . X<sub>n</sub> is a well-formed formula.

[原题](dm-11-3.md#b183)
