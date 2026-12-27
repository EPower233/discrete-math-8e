# Chapter 11 · Answers

原版第 1060–1069 页 · [中文](../zh/dm-answers-11.md) · [目录](../目录.md)

<a id="b0"></a>

## [Section 11.1](dm-11-1.md)

<a id="b1"></a>

<strong>1.</strong> (a), (c), (e)

[原题](dm-11-1.md#b108)

<a id="b2"></a>

<strong>3.</strong> <strong>a)</strong> <em>a</em> <strong>b)</strong> <em>a</em>, <em>b</em>, <em>c</em>, <em>d</em>, <em>f</em> , <em>h</em>, <em>j</em>, <em>q</em>, <em>t</em> <strong>c)</strong> <em>e</em>, <em>g</em>, <em>i</em>, <em>k</em>, <em>l</em>, <em>m</em>, <em>n</em>, <em>o</em>, <em>p</em>, <em>r</em>, <em>s</em>, <em>u</em> <strong>d)</strong> <em>q</em>, <em>r</em> <strong>e)</strong> <em>c</em> <strong>f)</strong> <em>p</em> <strong>g)</strong> <em>f</em> , <em>b</em>, <em>a</em> <strong>h)</strong> <em>e</em>, <em>f</em> , <em>l</em>, <em>m</em>, <em>n</em>

[原题](dm-11-1.md#b112)

<a id="b3"></a>

<strong>5.</strong> No

[原题](dm-11-1.md#b124)

<a id="b4"></a>

<strong>7.</strong> Level 0: <em>a</em>; level 1: <em>b</em>, <em>c</em>, <em>d</em>; level 2: <em>e</em> through <em>k</em> (in alphabetical order); level 3: <em>l</em> through <em>r</em>; level 4: <em>s</em>, <em>t</em>; level 5: <em>u</em>

[原题](dm-11-1.md#b126)

<a id="b5"></a>

<strong>9.</strong> <strong>a)</strong> The entire tree <strong>b)</strong> <em>c</em>, <em>g</em>, <em>h</em>, <em>o</em>, <em>p</em> and the four edges <em>cg</em>, <em>ch</em>, <em>ho</em>, <em>hp</em> <strong>c)</strong> <em>e</em> alone

[原题](dm-11-1.md#b128)

<a id="b6"></a>

<strong>11.</strong> <strong>a)</strong> 1 <strong>b)</strong> 2

[原题](dm-11-1.md#b136)

<a id="b7"></a>

<strong>13.</strong> <strong>a)</strong> 3 <strong>b)</strong> 9

[原题](dm-11-1.md#b140)

<a id="b8"></a>

<strong>15.</strong> <strong>a)</strong> The “only if” part is Theorem 2 and the definition of a tree. Suppose <em>G</em> is a connected simple graph with <em>n</em> vertices and <em>n</em> − 1 edges. If <em>G</em> is not a tree, it contains, by Exercise 14, an edge whose removal produces a graph <em>G</em><sup>′</sup>, which is still connected. If <em>G</em><sup>′</sup> is not a tree, remove an edge to produce a connected graph <em>G</em><sup>′′</sup>. Repeat this procedure until the result is a tree. This requires at most <em>n</em>−1 steps because there are only <em>n</em>−1 edges. By Theorem 2, the resulting graph has <em>n</em> − 1 edges because it has <em>n</em> vertices. It follows that no edges were deleted, so <em>G</em> was already a tree. <strong>b)</strong> Suppose that <em>G</em> is a tree. By part (a), <em>G</em> has <em>n</em> − 1 edges, and by definition, <em>G</em> has no simple circuits. Conversely, suppose that <em>G</em> has no simple circuits and has <em>n</em> − 1 edges. Let <em>c</em> equal the number of components of <em>G</em>, each of which is necessarily a tree, say with <em>n</em><sub><em>i</em></sub> vertices, where $\sum^{c}_{i=1}n_{i}=n$. By part (a), the total number of edges in <em>G</em> is $\sum^{c}_{i=1}(n_{i}-1)=n-c$. Since we are given that this equals <em>n</em>−1, it follows that <em>c</em> = 1, i.e., <em>G</em> is connected and therefore satisfies the definition of a tree.

[原题](dm-11-1.md#b143)

<a id="b9"></a>

<strong>17.</strong> 9999

[原题](dm-11-1.md#b147)

<a id="b10"></a>

<strong>19.</strong> 2000

[原题](dm-11-1.md#b149)

<a id="b11"></a>

<strong>21.</strong> 999

[原题](dm-11-1.md#b151)

<a id="b12"></a>

<strong>23.</strong> 1,000,000 dollars

[原题](dm-11-1.md#b153)

<a id="b13"></a>

<strong>25.</strong> No such tree exists by Theorem 4 because it is impossible for <em>m</em> = 2 or <em>m</em> = 84.

[原题](dm-11-1.md#b155)

<a id="b14"></a>

<strong>27.</strong>

[原题](dm-11-1.md#b160)

<a id="b15"></a>

![Solution · PDF 1060](../../assets/dm/p1060-fig01.svg)

<a id="b16"></a>

<strong>29.</strong> <strong>a)</strong> By Theorem 3 it follows that <em>n</em> = <em>mi</em> + 1. Because <em>i</em>+<em>l</em> = <em>n</em>, we have <em>l</em> = <em>n</em>−<em>i</em>, so <em>l</em> = (<em>mi</em>+1)−<em>i</em> = (<em>m</em>−1)<em>i</em>+1. <strong>b)</strong> We have <em>n</em> = <em>mi</em> + 1 and <em>i</em> + <em>l</em> = <em>n</em>. Hence, <em>i</em> = <em>n</em> − <em>l</em>. It follows that <em>n</em> = <em>m</em>(<em>n</em>−<em>l</em>)+1. Solving for <em>n</em> gives <em>n</em> = (<em>ml</em>−1)∕(<em>m</em>−1). From <em>i</em> = <em>n</em>−<em>l</em> we obtain <em>i</em> = \[(<em>ml</em>−1)∕(<em>m</em>−1)\]−<em>l</em> = (<em>l</em>−1)∕(<em>m</em>−1).

[原题](dm-11-1.md#b162)

<a id="b17"></a>

<strong>31.</strong> <em>n</em> − <em>t</em>

[原题](dm-11-1.md#b166)

<a id="b18"></a>

<strong>33.</strong> <strong>a)</strong> 1 <strong>b)</strong> 3 <strong>c)</strong> 5

[原题](dm-11-1.md#b168)

<a id="b19"></a>

<strong>35.</strong> <strong>a)</strong> The parent directory <strong>b)</strong> A subdirectory or contained file <strong>c)</strong> A subdirectory or contained file in the same parent directory <strong>d)</strong> All directories in the path name <strong>e)</strong> All subdirectories and files continued in the directory or a subdirectory of this directory, and so on <strong>f)</strong> The length of the path to this directory or file <strong>g)</strong> The depth of the system, i.e., the length of the longest path

[原题](dm-11-1.md#b180)

<a id="b20"></a>

<strong>37.</strong> Let <em>n</em> = 2<sup><em>k</em></sup>, where <em>k</em> is a positive integer. If <em>k</em> = 1, there is nothing to prove because we can add two numbers with <em>n</em> − 1 = 1 processor in log 2 = 1 step. Assume we can add <em>n</em> = 2<sup><em>k</em></sup> numbers in log <em>n</em> steps using a tree-connected network of <em>n</em> − 1 processors. Let <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub>2</sub><sub><em>n</em></sub> be 2<em>n</em> = 2<sup><em>k</em></sup><sup>+1</sup> numbers that we wish to add. The tree-connected network of 2<em>n</em> − 1 processors consists of the tree-connected network of <em>n</em> − 1 processors together with two new processors as children of each leaf. In one step we can use the leaves of the larger network to find <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub><em>, x</em><sub>3</sub> + <em>x</em><sub>4</sub>, … <em>, x</em><sub>2</sub><sub><em>n</em></sub><sub>−1</sub> + <em>x</em><sub>2</sub><sub><em>n</em></sub>, giving us <em>n</em> numbers, which, by the inductive hypothesis, we can add in log <em>n</em> steps using the rest of the network. Because we have used log <em>n</em> + 1 steps and log(2<em>n</em>) = log 2 + log <em>n</em> = 1 + log <em>n</em>, this completes the proof.

[原题](dm-11-1.md#b183)

<a id="b21"></a>

<strong>39.</strong> <em>c</em> only

[原题](dm-11-1.md#b186)

<a id="b22"></a>

<strong>41.</strong> <em>c</em> and <em>h</em>

[原题](dm-11-1.md#b190)

<a id="b23"></a>

<strong>43.</strong> Suppose a tree <em>T</em> has at least two centers. Let <em>u</em> and <em>v</em> be distinct centers, both with eccentricity <em>e</em>, with <em>u</em> and <em>v</em> not adjacent. Because <em>T</em> is connected, there is a simple path <em>P</em> from <em>u</em> to <em>v</em>. Let <em>c</em> be any other vertex on this path. Because the eccentricity of <em>c</em> is at least <em>e</em>, there is a vertex <em>w</em> such that the unique simple path from <em>c</em> to <em>w</em> has length at least <em>e</em>. Clearly, this path cannot contain both <em>u</em> and <em>v</em> or else there would be a simple circuit. In fact, this path from <em>c</em> to <em>w</em> leaves <em>P</em> and does not return to <em>P</em> once it, possibly, follows part of <em>P</em> toward either <em>u</em> or <em>v</em>. Without loss of generality, assume this path does not follow <em>P</em> toward <em>u</em>. Then the path from <em>u</em> to <em>c</em> to <em>w</em> is simple and of length more than <em>e</em>, a contradiction. Hence, <em>u</em> and <em>v</em> are adjacent. Now because any two centers are adjacent, if there were more than two centers, <em>T</em> would contain <em>K</em><sub>3</sub>, a simple circuit, as a subgraph, which is a contradiction.

[原题](dm-11-1.md#b193)

<a id="b24"></a>

<strong>45.</strong>

[原题](dm-11-1.md#b196)

<a id="b25"></a>

![Solution · PDF 1061](../../assets/dm/p1061-fig01.svg)

<a id="b26"></a>

<strong>47.</strong> The statement is that <em>every</em> tree with <em>n</em> vertices has a path of length <em>n</em> − 1, and it was shown only that there exists a tree with <em>n</em> vertices having a path of length <em>n</em> − 1.

[原题](dm-11-1.md#b198)

<a id="b27"></a>

## [Section 11.2](dm-11-2.md)

<a id="b28"></a>

<strong>1.</strong>

[原题](dm-11-2.md#b104)

<a id="b29"></a>

![Solution · PDF 1061](../../assets/dm/p1061-fig02.svg)

<a id="b30"></a>

<strong>3.</strong> <strong>a)</strong> 3 <strong>b)</strong> 1 <strong>c)</strong> 4 <strong>d)</strong> 5

[原题](dm-11-2.md#b106)

<a id="b31"></a>

<strong>5.</strong>

[原题](dm-11-2.md#b116)

<a id="b32"></a>

![Solution · PDF 1061](../../assets/dm/p1061-fig03.svg)

<a id="b33"></a>

<strong>7.</strong> At least ⌈log<sub>3</sub> 4⌉ = 2 weighings are needed, because there are only four outcomes (because it is not required to determine whether the coin is lighter or heavier). In fact, two weighings suffice. Begin by weighing coin 1 against coin 2. If they balance, weigh coin 1 against coin 3. If coin 1 and coin 3 are the same weight, coin 4 is the counterfeit coin, and if they are not the same weight, then coin 3 is the counterfeit coin. If coin 1 and coin 2 are not the same weight, again weigh coin 1 against coin 3. If they balance, coin 2 is the counterfeit coin; if they do not balance, coin 1 is the counterfeit coin.

[原题](dm-11-2.md#b118)

<a id="b34"></a>

<strong>9.</strong> At least

[原题](dm-11-2.md#b120)

<a id="b35"></a>

⌈log<sub>3</sub> 13⌉ = 3 weighings are needed. In fact, three weighings suffice. Start by putting coins 1, 2, and 3 on the left-hand side of the balance and coins 4, 5, and 6 on the right-hand side. If equal, apply Example 3 to coins 1, 2, 7, 8, 9, 10, 11, and 12. If unequal, apply Example 3 to 1, 2, 3, 4, 5, 6, 7, and 8.

> 校注　第 11.2 节第 9 题给出 12 枚硬币，其中一枚较轻。假币的位置有 12 种，因此按位置数计算的称量次数下界应为 ⌈log₃ 12⌉。原页写作 ⌈log₃ 13⌉，两式的值都是 3。

<a id="b36"></a>

<strong>11.</strong> The least number is five. Call the elements <em>a</em>, <em>b</em>, <em>c</em>, and <em>d</em>. First compare <em>a</em> and <em>b</em>; then compare <em>c</em> and <em>d</em>. Without loss of generality, assume that <em>a &lt; b</em> and <em>c &lt; d</em>. Next compare <em>a</em> and <em>c</em>. Whichever is smaller is the smallest element of the set. Again without loss of generality, suppose <em>a &lt; c</em>. Finally, compare <em>b</em> with both <em>c</em> and <em>d</em> to completely determine the ordering.

[原题](dm-11-2.md#b122)

<a id="b37"></a>

<strong>13.</strong> The first two steps are shown in the text. After 22 has been identified as the second largest element, we replace the leaf 22 by −∞ in the tree and recalculate the winner in the path from the leaf where 22 used to be up to the root. Next, we see that 17 is the third largest element, so we repeat the process: replace the leaf 17 by −∞ and recalculate. Next, we see that 14 is the fourth largest element, so we repeat the process: replace the leaf 14 by −∞ and recalculate. Next, we see that 11 is the fifth largest element, so we repeat the process: replace the leaf 11 by −∞ and recalculate. The process continues in this manner. We determine that 9 is the sixth largest element, 8 is the seventh largest element, and 3 is the eighth largest element. The trees produced in all steps, except the second to last, are shown here.

[原题](dm-11-2.md#b126)

<a id="b38"></a>

![Solution · PDF 1061](../../assets/dm/p1061-fig04.svg)

<a id="b39"></a>

![Solution · PDF 1062](../../assets/dm/p1062-fig01.svg)

<a id="b40"></a>

<strong>15.</strong> The value of a vertex is the list element currently there, and the label is the name (i.e., location) of the leaf responsible for that value.

[原题](dm-11-2.md#b128)

<a id="b41"></a>

```
procedure tournament sort(a₁, … , a_{n})
k := ⌈log n⌉
build a binary tree of height k
for i := 1 to n
  set the value of the ith leaf to be a_{i} and its label to
   be itself
for i := n + 1 to 2^{k}
  set the value of the ith leaf to be −∞ and its label to
   be itself
for i := k − 1 downto 0
  for each vertex v at level i
   set the value of v to the larger of the values of its
       children and its label to be the label of the child
       with the larger value
for i := 1 to n
  c_{i} := value at the root
  let v be the label of the root
  set the value of v to be −∞
   while the label at the root is still v
     v := parent(v)
     set the value of v to the larger of the values of its
       children and its label to be the label of the child
       with the larger value
{c₁, … , c_{n} is the list in nonincreasing order}
```

<a id="b42"></a>

<strong>17.</strong> <em>k</em> − 1, where <em>n</em> = 2<sup><em>k</em></sup>

[原题](dm-11-2.md#b130)

<a id="b43"></a>

<strong>19.</strong> <strong>a)</strong> Yes <strong>b)</strong> No <strong>c)</strong> Yes <strong>d)</strong> Yes

[原题](dm-11-2.md#b132)

<a id="b44"></a>

<strong>21.</strong> <em>a</em>: 000, <em>e</em>: 001, <em>i</em>: 01, <em>k</em>: 1100, <em>o</em>: 1101, <em>p</em>: 11110, <em>u</em>: 11111

[原题](dm-11-2.md#b141)

<a id="b45"></a>

<strong>23.</strong> a: 11; b: 101; c: 100; d: 01; e: 00; 2.25 bits (Note: This coding depends on how ties are broken, but the average number of bits is always the same.)

[原题](dm-11-2.md#b148)

<a id="b46"></a>

<strong>25.</strong> There are four possible answers in all, the one shown here and three more obtained from this one by swapping t and v and/or swapping u and w.

[原题](dm-11-2.md#b150)

<a id="b47"></a>

![Solution · PDF 1062](../../assets/dm/p1062-fig02.svg)

<a id="b48"></a>

<strong>27.</strong> A:0001; B:101001; C:11001; D:00000; E:100; F:001100; G:001101; H:0101; I:0100; J:110100101; K:1101000; L:00001; M:10101; N:0110; O:0010; P:101000; Q:1101001000; R:1011; S:0111; T:111; U:00111; V:110101; W:11000; X:11010011; Y:11011; Z:1101001001

[原题](dm-11-2.md#b153)

<a id="b49"></a>

<strong>29.</strong> A:2; E:1; N:010; R:011; T:02; Z:00

[原题](dm-11-2.md#b157)

<a id="b50"></a>

<strong>31.</strong> <em>n</em>

[原题](dm-11-2.md#b162)

<a id="b51"></a>

<strong>33.</strong> Because the tree is rather large, we have indicated in some places to “see text.” Refer to Figure 9; the subtree rooted at these square or circle vertices is exactly the same as the corresponding subtree in Figure 9. First player wins.

[原题](dm-11-2.md#b164)

<a id="b52"></a>

![Solution · PDF 1062](../../assets/dm/p1062-fig03.svg)

<a id="b53"></a>

<strong>35.</strong> <strong>a)</strong> $1 <strong>b)</strong> $3 <strong>c)</strong> −$3

[原题](dm-11-2.md#b166)

<a id="b54"></a>

<strong>37.</strong> See the figures shown next. <strong>a)</strong> 0 <strong>b)</strong> 0 <strong>c)</strong> 1 <strong>d)</strong> This position cannot have occurred in a game; this picture is impossible.

[原题](dm-11-2.md#b171)

<a id="b55"></a>

![Solution · PDF 1062](../../assets/dm/p1062-fig04.svg)

<a id="b56"></a>

![Solution · PDF 1063](../../assets/dm/p1063-fig01.svg)

<a id="b57"></a>

<strong>39.</strong> Proof by strong induction: <em>Basis step:</em> When there are <em>n</em> = 2 stones in each pile, if first player takes two stones from a pile, then second player takes one stone from the remaining pile and wins. If first player takes one stone from a pile, then second player takes two stones from the other pile and wins. <em>Inductive step:</em> Assume inductive hypothesis that second player can always win if the game starts with two piles of <em>j</em> stones for all 2 ≤ <em>j</em> ≤ <em>k</em>, where <em>k</em> ≥ 2, and consider a game with two piles containing <em>k</em> + 1 stones each. If first player takes all the stones from one of the piles, then second player takes all but one stone from the remaining pile and wins. If first player takes all but one stone from one of the piles, then second player takes all the stones from the other pile and wins. Otherwise first player leaves <em>j</em> stones in one pile, where 2 ≤ <em>j</em> ≤ <em>k</em>, and <em>k</em> + 1 stones in the other pile. Second player takes the same number of stones from the larger pile, also leaving <em>j</em> stones there. At this point the game consists of two piles of <em>j</em> stones each. By the inductive hypothesis, the second player in that game, who is also the second player in our actual game, can win, and the proof by strong induction is complete.

[原题](dm-11-2.md#b185)

<a id="b58"></a>

<strong>41.</strong> 7; 49

[原题](dm-11-2.md#b187)

<a id="b59"></a>

<strong>43.</strong> Value of tree is 1. Note: The second and third trees are the subtrees of the two children of the root in the first tree whose subtrees are not shown because of space limitations. They should be thought of as spliced into the first picture.

[原题](dm-11-2.md#b193)

<a id="b60"></a>

![Solution · PDF 1063](../../assets/dm/p1063-fig02.svg)

<a id="b61"></a>

## [Section 11.3](dm-11-3.md)

<a id="b62"></a>

<strong>1.</strong>

[原题](dm-11-3.md#b106)

<a id="b63"></a>

![Solution · PDF 1063](../../assets/dm/p1063-fig03.svg)

**Data from the figure**

| Order | Vertex |
| --- | --- |
| 1 | 0 |
| 2 | 1 |
| 3 | 1.1 |
| 4 | 1.2 |
| 5 | 2 |
| 6 | 3 |

<a id="b64"></a>

<strong>3.</strong>

[原题](dm-11-3.md#b110)

<a id="b65"></a>

![Solution · PDF 1063](../../assets/dm/p1063-fig04.svg)

**Data from the figure**

| Order | Vertex |
| --- | --- |
| 1 | 0 |
| 2 | 1 |
| 3 | 1.1 |
| 4 | 1.2 |
| 5 | 1.2.1 |
| 6 | 1.2.1.1 |
| 7 | 1.2.1.2 |
| 8 | 1.2.2 |
| 9 | 1.2.3 |
| 10 | 1.2.3.1 |
| 11 | 1.2.3.2 |
| 12 | 1.2.3.2.1 |
| 13 | 1.2.3.2.2 |
| 14 | 1.2.3.3 |
| 15 | 2 |
| 16 | 2.1 |

<a id="b66"></a>

<strong>5.</strong> No

[原题](dm-11-3.md#b118)

<a id="b67"></a>

<strong>7.</strong> <em>a, b, d, e, f, g, c</em>

[原题](dm-11-3.md#b124)

<a id="b68"></a>

<strong>9.</strong> <em>a, b, e, k, l, m, f, g, n, r</em><em>,</em> <em>s, c, d, h, o, i, j, p, q</em>

[原题](dm-11-3.md#b128)

<a id="b69"></a>

<strong>11.</strong> <em>d, b, i, e, m, j, n, o, a, f, c, g, k</em><em>,</em> <em>h, p, l</em>

[原题](dm-11-3.md#b131)

<a id="b70"></a>

<strong>13.</strong> <em>d, f, g, e, b, c, a</em>

[原题](dm-11-3.md#b133)

<a id="b71"></a>

<strong>15.</strong> <em>k, l, m, e, f, r, s, n, g, b</em><em>,</em> <em>c, o, h, i, p, q, j, d, a</em>

[原题](dm-11-3.md#b135)

<a id="b72"></a>

<strong>17.</strong>

[原题](dm-11-3.md#b140)

<a id="b73"></a>

![Solution · PDF 1064](../../assets/dm/p1064-fig01.svg)

<a id="b74"></a>

<strong>b)</strong> ++<em>x</em> ∗ <em>xy</em>∕<em>xy</em>, +<em>x</em>∕+ ∗ <em>xyxy</em> <strong>c)</strong> <em>xxy</em> ∗ +<em>xy</em>∕+, <em>xxy</em> ∗ <em>x</em>+<em>y</em>∕+ <strong>d)</strong> ((<em>x</em> + (<em>x</em> ∗ <em>y</em>)) + (<em>x</em>∕<em>y</em>)), (<em>x</em> + (((<em>x</em> ∗ <em>y</em>) + <em>x</em>)∕<em>y</em>))

<a id="b75"></a>

<strong>19.</strong>

[原题](dm-11-3.md#b148)

<a id="b76"></a>

![Solution · PDF 1064](../../assets/dm/p1064-fig02.svg)

**Data from the figure**

| Part | Expression |
| --- | --- |
| b) | $-\;\cap\; A\,B\;\cup\;A\;-\;B\,A$ |
| c) | $A\,B\;\cap\;A\,B\,A\;-\;\cup\;-$ |
| d) | $((A\cap B)-(A\cup(B-A)))$ |

<a id="b77"></a>

<strong>21.</strong> 14

[原题](dm-11-3.md#b153)

<a id="b78"></a>

<strong>23.</strong> <strong>a)</strong> 1 <strong>b)</strong> 1 <strong>c)</strong> 4 <strong>d)</strong> 2205

[原题](dm-11-3.md#b158)

<a id="b79"></a>

<strong>25.</strong>

[原题](dm-11-3.md#b167)

<a id="b80"></a>

![Solution · PDF 1064](../../assets/dm/p1064-fig03.svg)

<a id="b81"></a>

<strong>27.</strong> Use mathematical induction. The result is trivial for a list with one element. Assume the result is true for a list with <em>n</em> elements. For the inductive step, start at the end. Find the sequence of vertices at the end of the list starting with the last leaf, ending with the root, each vertex being the last child of the one following it. Remove this leaf and apply the inductive hypothesis.

[原题](dm-11-3.md#b169)

<a id="b82"></a>

<strong>29.</strong> <em>c, d, b, f, g, h, e, a</em> in each case

[原题](dm-11-3.md#b172)

<a id="b83"></a>

<strong>31.</strong> Proof by mathematical induction. Let <em>S</em>(<em>X</em>) and <em>O</em>(<em>X</em>) represent the number of symbols and number of operators in the well-formed formula <em>X</em>, respectively. The statement is true for well-formed formulae of length 1, because they have 1 symbol and 0 operators. Assume the statement is true for all well-formed formulae of length less than <em>n</em>. A well-formed formula of length <em>n</em> must be of the form ∗<em>XY</em>, where ∗ is an operator and <em>X</em> and <em>Y</em> are well-formed formulae of length less than <em>n</em>. Then by the inductive hypothesis <em>S</em>(∗<em>XY</em>) = <em>S</em>(<em>X</em>) + <em>S</em>(<em>Y</em>) = \[<em>O</em>(<em>X</em>) + 1\] + \[<em>O</em>(<em>Y</em>) + 1\] = <em>O</em>(<em>X</em>) + <em>O</em>(<em>Y</em>) + 2. Because <em>O</em>(∗<em>XY</em>) = 1 + <em>O</em>(<em>X</em>) + <em>O</em>(<em>Y</em>), it follows that <em>S</em>(∗<em>XY</em>) = <em>O</em>(∗<em>XY</em>) + 1.

[原题](dm-11-3.md#b180)

<a id="b84"></a>

<strong>33.</strong> <em>x y</em> + <em>z x</em> ◦ + <em>x</em> ◦, <em>xyz</em> + + <em>yx</em>++, <em>xyxy</em>◦◦<em>xy</em>◦◦<em>z</em>◦+, <em>xz</em>×<em>, zz</em>+◦, <em>yyyy</em>◦◦◦, <em>zx</em>+<em>yz</em>+◦, for instance

[原题](dm-11-3.md#b182)

<a id="b85"></a>

## [Section 11.4](dm-11-4.md)

<a id="b86"></a>

<strong>1.</strong> <em>m</em> − <em>n</em> + 1

[原题](dm-11-4.md#b98)

<a id="b87"></a>

<strong>3.</strong>

[原题](dm-11-4.md#b102)

<a id="b88"></a>

![Solution · PDF 1064](../../assets/dm/p1064-fig04.svg)

<a id="b89"></a>

<strong>5.</strong>

[原题](dm-11-4.md#b106)

<a id="b90"></a>

![Solution · PDF 1064](../../assets/dm/p1064-fig05.svg)

<a id="b91"></a>

<strong>7.</strong>

[原题](dm-11-4.md#b110)

<a id="b92"></a>

![Solution · PDF 1064](../../assets/dm/p1064-fig06.svg)

<a id="b93"></a>

<strong>9.</strong>

[原题](dm-11-4.md#b120)

<a id="b94"></a>

![Solution · PDF 1065](../../assets/dm/p1065-fig01.svg)

<a id="b95"></a>

<strong>11.</strong> <strong>a)</strong> 3 <strong>b)</strong> 16 <strong>c)</strong> 4 <strong>d)</strong> 5

[原题](dm-11-4.md#b124)

<a id="b96"></a>

<strong>13.</strong>

[原题](dm-11-4.md#b134)

<a id="b97"></a>

![Solution · PDF 1065](../../assets/dm/p1065-fig02.svg)

<a id="b98"></a>

<strong>15.</strong>

[原题](dm-11-4.md#b138)

<a id="b99"></a>

![Solution · PDF 1065](../../assets/dm/p1065-fig03.svg)

<a id="b100"></a>

<strong>17.</strong> <strong>a)</strong> A path of length 6 <strong>b)</strong> A path of length 5 <strong>c)</strong> A path of length 6 <strong>d)</strong> Depends on order chosen to visit the vertices; may be a path of length 7

[原题](dm-11-4.md#b141)

<a id="b101"></a>

<strong>19.</strong> With breadth-first search, the initial vertex is the middle vertex, and the <em>n</em> spokes are added to the tree as this vertex is processed. Thus, the resulting tree is <em>K</em><sub>1</sub><sub><em>,n</em></sub>. With depth-first search, we start at the vertex in the middle of the wheel and visit a neighbor—one of the vertices on the rim. From there we move to an adjacent vertex on the rim, and so on all the way around until we have reached every vertex. Thus, the resulting spanning tree is a path of length <em>n</em>.

[原题](dm-11-4.md#b147)

<a id="b102"></a>

<strong>21.</strong> With breadth-first search, we fan out from a vertex of degree <em>m</em> to all the vertices of degree <em>n</em> as the first step. Next, a vertex of degree <em>n</em> is processed, and the edges from it to all the remaining vertices of degree <em>m</em> are added. The result is a <em>K</em><sub>1</sub><sub><em>,n</em></sub><sub>−1</sub> and a <em>K</em><sub>1</sub><sub><em>,m</em></sub><sub>−1</sub> with their centers joined by an edge. With depth-first search, we travel back and forth from one partite set to the other until we can go no further. If <em>m</em> = <em>n</em> or <em>m</em> = <em>n</em> − 1, then we get a path of length <em>m</em> + <em>n</em> − 1. Otherwise, the path ends while some vertices in the larger partite set have not been visited, so we back up one link in the path to a vertex <em>v</em> and then successively visit the remaining vertices in that set from <em>v</em>. The result is a path with extra pendant edges coming out of one end of the path.

[原题](dm-11-4.md#b149)

<a id="b103"></a>

<strong>23.</strong> A possible set of flights to discontinue are: Boston–New York, Detroit–Boston, Boston–Washington, New York–Washington, New York– Chicago, Atlanta–Washington, Atlanta–Dallas, Atlanta–Los Angeles, Atlanta–St. Louis, St. Louis–Dallas, St. Louis– Detroit, St. Louis–Denver, Dallas–San Diego, Dallas–Los Angeles, Dallas–San Francisco, San Diego–Los Angeles, Los Angeles–San Francisco, San Francisco–Seattle.

[原题](dm-11-4.md#b151)

<a id="b104"></a>

<strong>25.</strong> Proof by induction on the length of the path: If the path has length 0, then the result is trivial. If the length is 1, then <em>u</em> is adjacent to <em>v</em>, so <em>u</em> is at level 1 in the breadth-first spanning tree. Assume that the result is true for paths of length <em>l</em>. If the length of a path is <em>l</em> + 1, let <em>u</em><sup>′</sup> be the next-to-last vertex in a shortest path from <em>v</em> to <em>u</em>. By the inductive hypothesis, <em>u</em><sup>′</sup> is at level <em>l</em> in the breadth-first spanning tree. If <em>u</em> were at a level not exceeding <em>l</em>, then clearly the length of the shortest path from <em>v</em> to <em>u</em> would also not exceed <em>l</em>. So <em>u</em> has not been added to the breadth-first spanning tree yet after the vertices of level <em>l</em> have been added. Because <em>u</em> is adjacent to <em>u</em><sup>′</sup>, it will be added at level <em>l</em> + 1 (although the edge connecting <em>u</em><sup>′</sup> and <em>u</em> is not necessarily added).

[原题](dm-11-4.md#b154)

<a id="b105"></a>

<strong>27.</strong> <strong>a)</strong> No solution

[原题](dm-11-4.md#b156)

<a id="b106"></a>

b)

|   |   |   |   |   |
| --- | --- | --- | --- | --- |
| ♕ |   |   |   |   |
|   |   |   | ♕ |   |
|   | ♕ |   |   |   |
|   |   |   |   | ♕ |
|   |   | ♕ |   |   |



c)

|   |   |   |   |   |   |
| --- | --- | --- | --- | --- | --- |
|   |   |   | ♕ |   |   |
| ♕ |   |   |   |   |   |
|   |   |   |   | ♕ |   |
|   | ♕ |   |   |   |   |
|   |   |   |   |   | ♕ |
|   |   | ♕ |   |   |   |

<a id="b107"></a>

<strong>29.</strong> Start at a vertex and proceed along a path without repeating vertices as long as possible, allowing the return to the start after all vertices have been visited. When it is impossible to continue along a path, backtrack and try another extension of the current path.

[原题](dm-11-4.md#b164)

<a id="b108"></a>

<strong>31.</strong> Take the union of the spanning trees of the connected components of <em>G</em>. They are disjoint, so the result is a forest.

[原题](dm-11-4.md#b169)

<a id="b109"></a>

<strong>33.</strong> <em>m</em> − <em>n</em> + <em>c</em>

[原题](dm-11-4.md#b171)

<a id="b110"></a>

<strong>35.</strong> Assume that we wish to find the length of a shortest path from <em>v</em><sub>1</sub> to every other vertex of <em>G</em> using Algorithm 2. In line 2 of that algorithm, add <em>L</em>(<em>v</em><sub>1</sub>) := 0, and add the following as a third step in the <strong>then</strong> clause at the end: <em>L</em>(<em>w</em>) := 1 + <em>L</em>(<em>v</em>).

[原题](dm-11-4.md#b173)

<a id="b111"></a>

<strong>37.</strong> Add an instruction to the BFS algorithm to mark each vertex as it is encountered. When BFS terminates we have found (all the vertices of) one component of the graph. Repeat, starting at an unmarked vertex, and continue in this way until all vertices have been marked.

[原题](dm-11-4.md#b175)

<a id="b112"></a>

<strong>39.</strong> Trees

[原题](dm-11-4.md#b177)

<a id="b113"></a>

<strong>41.</strong> Use depth-first search on each component.

[原题](dm-11-4.md#b179)

<a id="b114"></a>

<strong>43.</strong> If an edge <em>uv</em> is not followed while we are processing vertex <em>u</em> during the depth-first search process, then it must be the case that the vertex <em>v</em> had already been visited. There are two cases. If vertex <em>v</em> was visited after we started processing <em>u</em>, then, because we are not finished processing <em>u</em> yet, <em>v</em> must appear in the subtree rooted at <em>u</em> (and hence, must be a descendant of <em>u</em>). On the other hand, if the processing of <em>v</em> had already begun before we started processing <em>u</em>, then why wasn’t this edge followed at that time? It must be that we had not finished processing <em>v</em>, in other words, that we are still forming the subtree rooted at <em>v</em>, so <em>u</em> is a descendant of <em>v</em>, and hence, <em>v</em> is an ancestor of <em>u</em>.

[原题](dm-11-4.md#b181)

<a id="b115"></a>

<strong>45.</strong> Certainly these two procedures produce the identical spanning trees if the graph we are working with is a tree itself, because in this case there is only one spanning tree (the whole graph). This is the only case in which that happens, however. If the original graph has any other edges, then by Exercise 43 they must be back edges and hence, join a vertex to an ancestor or descendant, whereas by Exercise 34, they must connect vertices at the same level or at levels that differ by 1. Clearly these two possibilities are mutually exclusive. Therefore, there can be no edges other than tree edges if the two spanning trees are to be the same.

[原题](dm-11-4.md#b183)

<a id="b116"></a>

<strong>47.</strong> Because the edges not in the spanning tree are not followed in the process, we can ignore them. Thus, we can assume that the graph was a rooted tree to begin with. The basis step is trivial (there is only one vertex), so we assume the inductive hypothesis that breadth-first search applied to trees with <em>n</em> vertices have their vertices visited in order of their level in the tree and consider a tree <em>T</em> with <em>n</em> + 1 vertices. The last vertex to be visited during breadth-first search of this tree, say <em>v</em>, is the one that was added last to the list of vertices waiting to be processed. It was added when its parent, say <em>u</em>, was being processed. We must show that <em>v</em> is at the lowest (bottom-most, i.e., numerically greatest) level of the tree. Suppose not; say vertex <em>x</em>, whose parent is vertex <em>w</em>, is at a lower level. Then <em>w</em> is at a lower level than <em>u</em>. Clearly <em>v</em> must be a leaf, because any child of <em>v</em> could not have been seen before <em>v</em> is seen. Consider the tree <em>T</em><sup>′</sup> obtained from <em>T</em> by deleting <em>v</em>. By the inductive hypothesis, the vertices in <em>T</em><sup>′</sup> must be processed in order of their level in <em>T</em><sup>′</sup> (which is the same as their level in <em>T</em>, and the absence of <em>v</em> in <em>T</em><sup>′</sup> has no effect on the rest of the algorithm). Therefore, <em>u</em> must have been processed before <em>w</em>, and therefore <em>v</em> would have joined the waiting list before <em>x</em> did, a contradiction. Therefore, <em>v</em> is at the bottom-most level of the tree, and the proof is complete.

[原题](dm-11-4.md#b185)

<a id="b117"></a>

<strong>49.</strong> We modify the pseudocode given in Algorithm 2 by initializing <em>m</em> to be 0 at the beginning of the algorithm, and adding the statements “<em>m</em> := <em>m</em> + 1” and “assign <em>m</em> to vertex <em>v</em>” after the statement that removes vertex <em>v</em> from <em>L</em>.

[原题](dm-11-4.md#b187)

<a id="b118"></a>

<strong>51.</strong> If a directed edge <em>uv</em> is not followed while we are processing its tail <em>u</em> during the depth-first search process, then it must be the case that its head <em>v</em> had already been visited. There are three cases. If vertex <em>v</em> was visited after we started processing <em>u</em>, then, because we are not finished processing <em>u</em> yet, <em>v</em> must appear in the subtree rooted at <em>u</em> (and hence, must be a descendant of <em>u</em>), so we have a forward edge. Otherwise, the processing of <em>v</em> must have already begun before we started processing <em>u</em>. If it had not yet finished (i.e., we are still forming the subtree rooted at <em>v</em>), then <em>u</em> is a descendant of <em>v</em>, and hence, <em>v</em> is an ancestor of <em>u</em> (we have a back edge). Finally, if the processing of <em>v</em> had already finished, then by definition we have a cross edge.

[原题](dm-11-4.md#b189)

<a id="b119"></a>

<strong>53.</strong> Let <em>T</em> be the spanning tree constructed in Figure 3 and <em>T</em><sub>1</sub>, <em>T</em><sub>2</sub>, <em>T</em><sub>3</sub>, and <em>T</em><sub>4</sub> the spanning trees in Figure 4. Denote by <em>d</em>(<em>T</em><sup>′</sup><em>, T</em><sup>′′</sup>) the distance between <em>T</em><sup>′</sup> and <em>T</em><sup>′′</sup>. Then <em>d</em>(<em>T, T</em><sub>1</sub>) = 6, <em>d</em>(<em>T, T</em><sub>2</sub>) = 4, <em>d</em>(<em>T, T</em><sub>3</sub>) = 4, <em>d</em>(<em>T, T</em><sub>4</sub>) = 2, <em>d</em>(<em>T</em><sub>1</sub><em>, T</em><sub>2</sub>) = 4, <em>d</em>(<em>T</em><sub>1</sub><em>, T</em><sub>3</sub>) = 4, <em>d</em>(<em>T</em><sub>1</sub><em>, T</em><sub>4</sub>) = 6, <em>d</em>(<em>T</em><sub>2</sub><em>, T</em><sub>3</sub>) = 4, <em>d</em>(<em>T</em><sub>2</sub><em>, T</em><sub>4</sub>) = 2, and <em>d</em>(<em>T</em><sub>3</sub><em>, T</em><sub>4</sub>) = 4.

[原题](dm-11-4.md#b192)

<a id="b120"></a>

<strong>55.</strong> Suppose <em>e</em><sub>1</sub> = {<em>u, v</em>} is as specified. Then <em>T</em><sub>2</sub> ∪ {<em>e</em><sub>1</sub>} contains a simple circuit <em>C</em> containing <em>e</em><sub>1</sub>. The graph <em>T</em><sub>1</sub> − {<em>e</em><sub>1</sub>} has two connected components; the endpoints of <em>e</em><sub>1</sub> are in different components. Travel <em>C</em> from <em>u</em> in the direction opposite to <em>e</em><sub>1</sub> until you come to the first vertex in the same component as <em>v</em>. The edge just crossed is <em>e</em><sub>2</sub>. Clearly, <em>T</em><sub>2</sub> ∪ {<em>e</em><sub>1</sub>} − {<em>e</em><sub>2</sub>} is a tree, because <em>e</em><sub>2</sub> was on <em>C</em>. Also <em>T</em><sub>1</sub> − {<em>e</em><sub>1</sub>} ∪ {<em>e</em><sub>2</sub>} is a tree, because <em>e</em><sub>2</sub> reunited the two components.

[原题](dm-11-4.md#b194)

<a id="b121"></a>

<strong>57.</strong> Exercise 18: Exercise 19: Exercise 20:

[原题](dm-11-4.md#b197)

<a id="b122"></a>

![Solution · PDF 1066](../../assets/dm-verified/p1066-fig01-top.svg)<br>Exercise 21: ![Solution · PDF 1066](../../assets/dm-verified/p1066-fig01-21.svg)<br>Exercise 22: ![Solution · PDF 1066](../../assets/dm-verified/p1066-fig01-22.svg)<br>Exercise 23: ![Solution · PDF 1066](../../assets/dm-verified/p1066-fig01-23.svg)

<a id="b123"></a>

<strong>59.</strong> First construct an Euler circuit in the directed graph. Then delete from this circuit every edge that goes to a vertex previously visited.

[原题](dm-11-4.md#b199)

<a id="b124"></a>

<strong>61.</strong> According to Exercise 60, a directed graph contains a circuit if and only if there are any back edges. We can detect back edges as follows. Add a marker on each vertex <em>v</em> to indicate what its status is: not yet seen (the initial situation), seen (i.e., put into <em>T</em>) but not yet finished (i.e., <em>visit</em>(<em>v</em>) has not yet terminated), or finished (i.e., <em>visit</em>(<em>v</em>) has terminated). A few extra lines in Algorithm 1 will accomplish this bookkeeping. Then to determine whether a directed graph has a circuit, we just have to check when looking at edge <em>uv</em> whether the status of <em>v</em> is “seen.” If that ever happens, then we know there is a circuit; if not, then there is no circuit.

[原题](dm-11-4.md#b201)

<a id="b125"></a>

## [Section 11.5](dm-11-5.md)

<a id="b126"></a>

<strong>1.</strong> Deep Springs–Oasis, Oasis–Dyer, Oasis–Silver Peak, Silver Peak–Goldfield, Lida–Gold Point, Gold Point–Beatty, Lida–Goldfield, Goldfield–Tonopah, Tonopah–Manhattan, Tonopah–Warm Springs

[原题](dm-11-5.md#b46)

<a id="b127"></a>

<strong>3.</strong> {<em>e, f</em> }, {<em>c, f</em> }, {<em>e, h</em>}, {<em>h, i</em>}, {<em>b, c</em>}, {<em>b, d</em>}, {<em>a, d</em>}, {<em>g, h</em>}

[原题](dm-11-5.md#b51)

<a id="b128"></a>

<strong>5.</strong>

[原题](dm-11-5.md#b55)

<a id="b129"></a>

![Solution · PDF 1067](../../assets/dm/p1067-fig01.svg)

<a id="b130"></a>

<strong>7.</strong> {<em>e, f</em> }, {<em>a, d</em>}, {<em>h, i</em>}, {<em>b, d</em>}, {<em>c, f</em> }, {<em>e, h</em>}, {<em>b, c</em>}, {<em>g, h</em>}

[原题](dm-11-5.md#b57)

<a id="b131"></a>

<strong>9.</strong>

[原题](dm-11-5.md#b59)

<a id="b132"></a>

![Solution · PDF 1067](../../assets/dm/p1067-fig02.svg)

<a id="b133"></a>

<strong>11.</strong> Instead of choosing minimum-weight edges at each stage, choose maximum-weight edges at each stage with the same properties.

[原题](dm-11-5.md#b62)

<a id="b134"></a>

<strong>13.</strong>

[原题](dm-11-5.md#b64)

<a id="b135"></a>

![Solution · PDF 1067](../../assets/dm/p1067-fig03.svg)

<a id="b136"></a>

<strong>15.</strong>

[原题](dm-11-5.md#b66)

<a id="b137"></a>

![Solution · PDF 1067](../../assets/dm/p1067-fig04.svg)

<a id="b138"></a>

<strong>17.</strong> First find a minimum spanning tree <em>T</em> of the graph <em>G</em> with <em>n</em> edges. Then for <em>i</em> = 1 to <em>n</em> − 1, delete only the <em>i</em>th edge of <em>T</em> from <em>G</em> and find a minimum spanning tree of the remaining graph. Pick the one of these <em>n</em>−1 trees with the shortest length.

> 校注　第 11.5 节第 17 题把 n 写成了图 G 的边数。后文枚举生成树 T 的 n − 1 条边，故 n 应指 G 的顶点数。若删去某条边后图不再连通，这一次便没有候选生成树。

[原题](dm-11-5.md#b68)

<a id="b139"></a>

<strong>19.</strong> If all edges have different weights, then a contradiction is obtained in the proof that Prim’s algorithm works when an edge <em>e</em><sub><em>k</em></sub><sub>+1</sub> is added to <em>T</em> and an edge <em>e</em> is deleted, instead of possibly producing another spanning tree.

[原题](dm-11-5.md#b70)

<a id="b140"></a>

<strong>21.</strong>

[原题](dm-11-5.md#b72)

<a id="b141"></a>

![Solution · PDF 1067](../../assets/dm/p1067-fig05.svg)

<a id="b142"></a>

<strong>23.</strong> Same as Kruskal’s algorithm, except start with <em>T</em> := this set of edges and iterate from <em>i</em> = 1 to <em>i</em> = <em>n</em> − 1 − <em>s</em>, where <em>s</em> is the number of edges you start with.

[原题](dm-11-5.md#b74)

<a id="b143"></a>

<strong>25.</strong>

[原题](dm-11-5.md#b77)

<a id="b144"></a>

![Solution · PDF 1067](../../assets/dm/p1067-fig06.svg)

<a id="b145"></a>

<strong>27.</strong> By Exercise 24, at each stage of Sollin’s algorithm a forest results. Hence, after <em>n</em> − 1 edges are chosen, a tree results. It remains to show that this tree is a minimum spanning tree. Let <em>T</em> be a minimum spanning tree with as many edges in common with Sollin’s tree <em>S</em> as possible. If <em>T</em> ≠ <em>S</em>, then there is an edge <em>e</em> ∈ <em>S</em> − <em>T</em> added at some stage in the algorithm, where prior to that stage all edges in <em>S</em> are also in <em>T</em>. <em>T</em> ∪{<em>e</em>} contains a unique simple circuit. Find an edge <em>e</em><sup>′</sup> ∈ <em>S</em> − <em>T</em> and an edge <em>e</em><sup>′′</sup> ∈ <em>T</em> − <em>S</em> on this circuit and “adjacent” when viewing the trees of this stage as “supervertices.” Then by the algorithm, <em>w</em>(<em>e</em><sup>′</sup>) ≤ <em>w</em>(<em>e</em><sup>′′</sup>). So replace <em>T</em> by <em>T</em> − {<em>e</em><sup>′′</sup>} ∪ {<em>e</em><sup>′</sup>} to produce a minimum spanning tree closer to <em>S</em> than <em>T</em> was.

[原题](dm-11-5.md#b81)

<a id="b146"></a>

<strong>29.</strong> Each of the <em>r</em> trees is joined to at least one other tree by a new edge. Hence, there are at most <em>r</em>∕2 trees in the result (each new tree contains two or more old trees). To accomplish this, we need to add <em>r</em> − (<em>r</em>∕2) = <em>r</em>∕2 edges. Because the number of edges added is integral, it is at least ⌈<em>r</em>∕2⌉.

[原题](dm-11-5.md#b83)

<a id="b147"></a>

<strong>31.</strong> If <em>k</em> ≥ log <em>n</em>, then <em>n</em>∕2<sup><em>k</em></sup> ≤ 1, so ⌈<em>n</em>∕2<sup><em>k</em></sup>⌉ = 1, so by Exercise 30 the algorithm is finished after at most log <em>n</em> iterations.

[原题](dm-11-5.md#b85)

<a id="b148"></a>

<strong>33.</strong> Suppose that a minimum spanning tree <em>T</em> contains edge <em>e</em> = <em>uv</em> that is the maximum weight edge in simple circuit <em>C</em>. Delete <em>e</em> from <em>T</em>. This creates a forest with two components, one containing <em>u</em> and the other containing <em>v</em>. Follow the edges of the path <em>C</em>−<em>e</em>, starting at <em>u</em>. At some point this path must jump from the component of <em>T</em>−<em>e</em> containing <em>u</em> to the component of <em>T</em>−<em>e</em> containing <em>v</em>, say using edge <em>f</em> . This edge cannot be in <em>T</em>, because <em>e</em> can be the only edge of <em>T</em> joining the two components (otherwise there would be a simple circuit in <em>T</em>). Because <em>e</em> is the edge of greatest weight in <em>C</em>, the weight of <em>f</em> is smaller. The tree formed by replacing <em>e</em> by <em>f</em> in <em>T</em> therefore has smaller weight, a contradiction.

[原题](dm-11-5.md#b87)

<a id="b149"></a>

<strong>35.</strong> The reverse-delete algorithm must terminate and produce a spanning tree, because the algorithm never disconnects the graph and upon termination there can be no more simple circuits. The edge deleted at each stage of the algorithm must have been the edge of maximum weight in whatever circuits it was a part of. Therefore, by Exercise 33 it cannot be in any minimum spanning tree. Since only edges that could not have been in any minimum spanning tree have been deleted, the result must be a minimum spanning tree.

[原题](dm-11-5.md#b90)

<a id="b150"></a>

## Supplementary Exercises

<a id="b151"></a>

<strong>1.</strong> Suppose <em>T</em> is a tree. Then clearly <em>T</em> has no simple circuits. If we add an edge <em>e</em> connecting two nonadjacent vertices <em>u</em> and <em>v</em>, then obviously a simple circuit is formed, because when <em>e</em> is added to <em>T</em> the resulting graph has too many edges to be a tree. The only simple circuit formed is made up of the edge <em>e</em> together with the unique path in <em>T</em> from <em>v</em> to <em>u</em>. Suppose <em>T</em> satisfies the given conditions. All that is needed is to show that <em>T</em> is connected, because there are no simple circuits in the graph. Assume that <em>T</em> is not connected. Then let <em>u</em> and <em>v</em> be in separate connected components. Adding <em>e</em> = {<em>u, v</em>} does not satisfy the conditions.

[原题](dm-11-review.md#b89)

<a id="b152"></a>

<strong>3.</strong> Suppose that a tree <em>T</em> has <em>n</em> vertices of degrees <em>d</em><sub>1</sub><em>, d</em><sub>2</sub>, … <em>, d</em><sub><em>n</em></sub>, respectively. Because $2e=\sum^{n}_{i=1}d_{i}$ and <em>e</em> = <em>n</em> − 1, we have $2(n-1)=\sum^{n}_{i=1}d_{i}$. Because each <em>d</em><sub><em>i</em></sub> ≥ 1, it follows that $2(n-1)=n+\sum^{n}_{i=1}(d_{i}-1)$, or that $n-2=\sum^{n}_{i=1}(d_{i}-1)$. Hence, at most <em>n</em> − 2 of the terms of this sum can be 1 or more. Hence, at least two of them are 0. It follows that <em>d</em><sub><em>i</em></sub> = 1 for at least two values of <em>i</em>.

[原题](dm-11-review.md#b91)

<a id="b153"></a>

<strong>5.</strong> 2<em>n</em> − 2

[原题](dm-11-review.md#b93)

<a id="b154"></a>

<strong>7.</strong> A tree has no circuits, so it cannot have a subgraph homeomorphic to <em>K</em><sub>3</sub><sub>,</sub><sub>3</sub> or <em>K</em><sub>5</sub>.

[原题](dm-11-review.md#b95)

<a id="b155"></a>

<strong>9.</strong> Color each connected component separately. For each of these connected components, first root the tree, then color all vertices at even levels red and all vertices at odd levels blue.

[原题](dm-11-review.md#b97)

<a id="b156"></a>

<strong>11.</strong> Upper bound: <em>k</em><sup><em>h</em></sup>; lower bound: 2 ⌈<em>k</em> ∕ 2 ⌉<sup><em>h</em></sup><sup>−1</sup>

[原题](dm-11-review.md#b100)

<a id="b157"></a>

<strong>13.</strong>

[原题](dm-11-review.md#b105)

<a id="b158"></a>

![Solution · PDF 1068](../../assets/dm/p1068-fig01.svg)

<a id="b159"></a>

<strong>15.</strong> Because <em>B</em><sub><em>k</em></sub><sub>+1</sub> is formed from two copies of <em>B</em><sub><em>k</em></sub>, one shifted down one level, the height increases by 1 as <em>k</em> increases by 1. Because <em>B</em><sub>0</sub> had height 0, it follows by induction that <em>B</em><sub><em>k</em></sub> has height <em>k</em>.

[原题](dm-11-review.md#b107)

<a id="b160"></a>

<strong>17.</strong> Because the root of <em>B</em><sub><em>k</em></sub><sub>+1</sub> is the root of <em>B</em><sub><em>k</em></sub> with one additional child (namely the root of the other <em>B</em><sub><em>k</em></sub>), the degree of the root increases by 1 as <em>k</em> increases by 1. Because <em>B</em><sub>0</sub> had a root with degree 0, it follows by induction that <em>B</em><sub><em>k</em></sub> has a root with degree <em>k</em>.

[原题](dm-11-review.md#b109)

<a id="b161"></a>

<strong>19.</strong>

[原题](dm-11-review.md#b112)

<a id="b162"></a>

![Solution · PDF 1068](../../assets/dm/p1068-fig02.svg)

<a id="b163"></a>

<strong>21.</strong> Use mathematical induction. The result is trivial for <em>k</em> = 0. Suppose it is true for <em>k</em>−1. <em>T</em><sub><em>k</em></sub><sub>−1</sub> is the parent tree for <em>T</em>. By induction, the child tree for <em>T</em> can be obtained from <em>T</em><sub>0</sub>, … <em>, T</em><sub><em>k</em></sub><sub>−2</sub> in the manner stated. The final connection of <em>r</em><sub><em>k</em></sub><sub>−2</sub> to <em>r</em><sub><em>k</em></sub><sub>−1</sub> is as stated in the definition of <em>S</em><sub><em>k</em></sub>-tree.

[原题](dm-11-review.md#b114)

<a id="b164"></a>

<strong>23.</strong>

[原题](dm-11-review.md#b117)

<a id="b165"></a>

```
procedure level(T: ordered rooted tree with root r)
queue := sequence consisting of just the root r
while queue contains at least one term
  v := first vertex in queue
  list v
  remove v from queue and put children of v onto
   the end of queue
```

<a id="b166"></a>

<strong>25.</strong> Build the tree by inserting a root for the address 0, and then inserting a subtree for each vertex labeled <em>i</em>, for <em>i</em> a positive integer, built up from subtrees for each vertex labeled <em>i</em><em>.</em><em>j</em> for <em>j</em> a positive integer, and so on.

[原题](dm-11-review.md#b119)

<a id="b167"></a>

<strong>27.</strong> <strong>a)</strong> Yes <strong>b)</strong> No <strong>c)</strong> Yes

[原题](dm-11-review.md#b123)

<a id="b168"></a>

<strong>29.</strong> The resulting graph has no edge that is in more than one simple circuit of the type described. Hence, it is a cactus.

[原题](dm-11-review.md#b126)

<a id="b169"></a>

<strong>31.</strong>

[原题](dm-11-review.md#b129)

<a id="b170"></a>

![Solution · PDF 1068](../../assets/dm/p1068-fig03.svg)

<a id="b171"></a>

<strong>33.</strong>

[原题](dm-11-review.md#b133)

<a id="b172"></a>

![Solution · PDF 1068](../../assets/dm/p1068-fig04.svg)

<a id="b173"></a>

<strong>35.</strong>

[原题](dm-11-review.md#b136)

<a id="b174"></a>

![Solution · PDF 1068](../../assets/dm/p1068-fig05.svg)

<a id="b175"></a>

<strong>37.</strong> 6

[原题](dm-11-review.md#b140)

<a id="b176"></a>

<strong>39.</strong> <strong>a)</strong> 0 for 00, 11 for 01, 100 for 10, 101 for 11 (exact coding depends on how ties were broken, but all versions are equivalent); 0<em>.</em>645<em>n</em> for string of length <em>n</em> <strong>b)</strong> 0 for 000, 100 for 001, 101 for 010, 110 for 100, 11100 for 011, 11101 for 101, 11110 for 110, 11111 for 111 (exact coding depends on how ties were broken, but all versions are equivalent); 0<em>.</em>$532\overline{6}n$ for string of length <em>n</em>

[原题](dm-11-review.md#b143)

<a id="b177"></a>

<strong>41.</strong> Let <em>G</em><sup>′</sup> be the graph obtained by deleting from <em>G</em> the vertex <em>v</em> and all edges incident to <em>v</em>. A minimum spanning tree of <em>G</em> can be obtained by taking an edge of minimal weight incident to <em>v</em> together with a minimum spanning tree of <em>G</em><sup>′</sup>.

[原题](dm-11-review.md#b147)

<a id="b178"></a>

<strong>43.</strong> Suppose that edge <em>e</em> is the edge of least weight incident to vertex <em>v</em>, and suppose that <em>T</em> is a spanning tree that does not include <em>e</em>. Add <em>e</em> to <em>T</em>, and delete from the simple circuit formed thereby the other edge of the circuit that contains <em>v</em>. The result will be a spanning tree of strictly smaller weight (because the deleted edge has weight greater than the weight of <em>e</em>). This is a contradiction, so <em>T</em> must include <em>e</em>.

[原题](dm-11-review.md#b149)

<a id="b179"></a>

<strong>45.</strong> Because paths in trees are unique, an arborescence <em>T</em> of a directed graph <em>G</em> is just a subgraph of <em>G</em> that is a tree rooted at <em>r</em>, containing all the vertices of <em>G</em>, with all the edges directed away from the root. Thus, the in-degree of each vertex other than <em>r</em> is 1. For the converse, it is enough to show that for each <em>v</em> ∈ <em>V</em> there is a unique directed path from <em>r</em> to <em>v</em>. Because the in-degree of each vertex other than <em>r</em> is 1, we can follow the edges of <em>T</em> backwards from <em>v</em>. This path can never return to a previously visited vertex, because that would create a simple circuit. Therefore, the path must eventually stop, and it can stop only at <em>r</em>, whose in-degree is not necessarily 1. Following this path forward gives the path from <em>r</em> to <em>v</em> required by the definition of arborescence.

[原题](dm-11-review.md#b154)

<a id="b180"></a>

<strong>47.</strong> <strong>a)</strong> Run the breadth-first search algorithm, starting from <em>v</em> and respecting the directions of the edges, marking each vertex encountered as reachable. <strong>b)</strong> Running breadth-first search on <em>G</em><sup><em>conv</em></sup>, again starting at <em>v</em>, respecting the directions of the edges, and marking each vertex encountered, will identify all the vertices from which <em>v</em> is reachable. <strong>c)</strong> Choose a vertex <em>v</em><sub>1</sub> and using parts (a) and (b) find the strong component containing <em>v</em><sub>1</sub>, namely all vertices <em>w</em> such that <em>w</em> is reachable from <em>v</em><sub>1</sub> and <em>v</em><sub>1</sub> is reachable from <em>w</em>. Then choose another vertex <em>v</em><sub>2</sub> not yet in a strong component and find the strong component of <em>v</em><sub>2</sub>. Repeat until all vertices have been included. The correctness of this algorithm follows from the definition of strong component and [Exercise 17](dm-10-4.md#b157) in [Section 10.4](dm-10-4.md).

[原题](dm-11-review.md#b156)
