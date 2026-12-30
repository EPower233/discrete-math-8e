# 11.5 最小生成树

原版第 18–20 页 · [English](../en/dm-sup-11-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 先选权最小的边 {a, b}。在与目前已构造的树关联的边中，权最小的是边 {a, e}，权为 2，所以把它加入树中。接着加入边 {d, e}，再加入边 {c, d}。至此，树已构造完成，总权为 6。

[原题](dm-11-5.md#b49)

<a id="b1"></a>

<strong>4.</strong> 依次加入边 {a, b}, {a, e}, {a, d}, {c, d}, {d, h}, {a, m}, {d, p}, {e, f}, {e, i}, {g, h}、{l, p}, {m, n}, {n, o}, {f, j} 和 {k, l}，总权为 28。

[原题](dm-11-5.md#b53)

<a id="b2"></a>

<strong>6.</strong> 使用克鲁斯卡尔算法时，每一步都加入不会形成简单回路的最短边。因此先选边 {a, b}，再选边 {c, d}（遇到并列时按字母顺序选择），然后选 {a, e} 和 {d, e}。总权为 6。

[原题](dm-11-5.md#b56)

<a id="b3"></a>

<strong>8.</strong> 依次加入边 {a, b}, {a, e}, {c, d}, {d, h}, {a, d}, {a, m}, {d, p}, {e, f}, {e, i}, {g, h}、{l, p}, {m, n}, {n, o}, {f, j} 和 {k, l}，总权为 28。

[原题](dm-11-5.md#b58)

<a id="b4"></a>

<strong>10.</strong> 一种做法是直接对每个分量应用选定的算法。实际操作时，这个说法还不够明确，因为必须先确定各个分量。更具体地说，可以按如下方式实现这些过程。对于普里姆算法，从第一个顶点出发，反复向树中加入与树相接且不会形成简单回路的最短边。当不再有这样的边时，找一个尚未纳入生成森林的顶点，以它为起点生长出一棵新树。重复这一过程，直到不再有新顶点。克鲁斯卡尔算法实现起来更简单。不断选择不会形成简单回路的最短边，直到不再有这样的边。所得结果就是权最小的生成森林。

[原题](dm-11-5.md#b60)

<a id="b5"></a>

<strong>12.</strong> 只需将算法 2 中的“最小”改为“最大”（也把注释中的“最小”改为“最大”），所得算法就能找出一棵最大生成树。

[原题](dm-11-5.md#b63)

<a id="b6"></a>

<strong>14.</strong> 答案唯一。所用的边为 {d, h}, {d, e}, {b, f}, {d, g}, {a, b}, {b, e}, {b, c} 和 {f, i}。

[原题](dm-11-5.md#b65)

<a id="b7"></a>

<strong>16.</strong> 按照练习 17 的解答中概述的步骤进行。回顾一下，最小生成树使用的边是亚特兰大—芝加哥、亚特兰大—纽约、丹佛—旧金山和芝加哥—旧金山。先删去从亚特兰大到芝加哥的边。剩余图的最小生成树的费用为 3900 美元。接着删去从亚特兰大到纽约的边（并将先前删去的边放回去）。此时最小生成树的费用为 3800 美元。然后考察删去从丹佛到旧金山的边后的图，其最小生成树的费用为 4000 美元。最后考察删去从芝加哥到旧金山的边后的图，其最小生成树的费用为 3700 美元。因此最后这棵树就是答案，由亚特兰大—芝加哥、亚特兰大—纽约、丹佛—旧金山和芝加哥—丹佛这几条线路组成。

[原题](dm-11-5.md#b67)

<a id="b8"></a>

<strong>18.</strong> 假设某棵最小生成树中不含任何权最小的边 e，换言之，假设最小生成树 T 只含权大于 e 的权的边。若将 e 加入 T，就得到一个恰有一条简单回路的图，且这条回路包含 e。然后删去回路上的另一条边，就得到一棵权严格小于 T 的权的生成树（因为其他边的权都大于 e 的权）。这与 T 是最小生成树这一事实矛盾。因此 T 中必须含有一条权最小的边。

[原题](dm-11-5.md#b69)

<a id="b9"></a>

<strong>20.</strong> 从纽约到丹佛的链路开始，依次添加不会形成简单回路的最便宜的边，构成一棵生成树。事实上，只需添加最便宜的三条边，即亚特兰大–芝加哥、亚特兰大–纽约和丹佛–旧金山。这样费用为 4000 美元。

[原题](dm-11-5.md#b71)

<a id="b10"></a>

<strong>22.</strong> 算法与 Kruskal 算法相同，只是起初从给定的边集开始，而不从空树开始。（若这些边中已经有简单回路，则无解。）

[原题](dm-11-5.md#b73)

<a id="b11"></a>

<strong>24.</strong> 用反证法证明。假设算法在某一阶段添加边后形成了一条简单回路。该回路中有一些边是在这一阶段添加的，也可能有一些是原来就有的。设 e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>r</sub> 为按遍历回路的次序排列的新边。于是可以将回路看成序列 e<sub>1</sub>, T<sub>1</sub>, e<sub>2</sub>, T<sub>2</sub>, . . . , e<sub>r</sub> , T<sub>r</sub> , e<sub>1</sub>，其中每个 T<sub>i</sub> 都是添加新边之前就存在的树。序列中的每条边都是由包含它的两个端点之一的树选出的。由于序列中的树数和边数相同，所以每棵树一定各选了一条不同的边。然而，设 e 是 {e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>r</sub>} 中最短的边（已按规则打破平局）。那么位于这条边两端的树必然都选了 e 加入树中，矛盾。因此不会出现简单回路。

[原题](dm-11-5.md#b76)

<a id="b12"></a>

<strong>26.</strong> 当然，这个算法实际实现起来比伪代码所显示的更困难。

[原题](dm-11-5.md#b80)

<a id="b13"></a>

```
procedure Sollin(G : simple graph)
initialize the set of trees to be the set of vertices
while |set of trees| > 1 do
    for each tree T_{i} in the set of trees
        e_{i} := the shortest edge from a vertex in T_{i} to a vertex not in T_{i}
    add all the e_{i}’s to the trees already present and
        reorganize the resulting graph into a set of trees
```

<a id="b14"></a>

<strong>28.</strong> 这是练习 29 的特例，其中 r 等于图的顶点数（算法开始时每个顶点自成一棵树），见该题的解答。

[原题](dm-11-5.md#b82)

<a id="b15"></a>

<strong>30.</strong> 如练习 29 的解答所述，算法的每一阶段都将树的数目减少到至多为原来的一半。因此经过 k 个阶段后至多剩下 n/2<sup>k</sup> 棵树。由于树的数目是整数，所以必定小于或等于 ⌊n/2<sup>k</sup>⌋。

[原题](dm-11-5.md#b84)

<a id="b16"></a>

<strong>32.</strong> 设 G 是一个连通带权图。假设 Kruskal 算法依次选出的边为 e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>n−1</sub>，于是包含这些边的树 S 就是该算法构造的树。设 T 是 G 的一棵包含 e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>k</sub> 的最小生成树，并使 k 尽可能大（也可能为 0）。若 k = n − 1，则由于 S = T，证明完成。否则 k &lt; n − 1，此时将找出一棵最小生成树 T<sup>′</sup>，使 k 取更大的值，从而导出矛盾。考虑 T ∪ {e<sub>k+1</sub>}。由于 T 是一棵树，所以这个图有一条简单回路，且该回路必定包含 e<sub>k+1</sub>。这条简单回路中有某条边 e 不属于 S，因为 S 是一棵树。此外，Kruskal 算法在选取 e<sub>k+1</sub> 时也可以选取 e，因为 {e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>k</sub>, e} 中没有简单回路（这些边都属于 T )。因此 e<sub>k+1</sub> 的权小于或等于 e 的权（否则算法会选择 e 而不会选择 e<sub>k+1</sub>)。现在将 e<sub>k+1</sub> 加入 T 并删去 e，将所得的树记为 T<sup>′</sup>。T<sup>′</sup> 的权不可能大于 T 的权。因此 T<sup>′</sup> 也是一棵最小生成树，且包含边 e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>k</sub> , e<sub>k+1</sub>。这与 T 的选取方式矛盾，证明完毕。

[原题](dm-11-5.md#b86)

<a id="b17"></a>

<strong>34.</strong> 这个算法把 G 转化为它的一棵最小生成树。实现时最好先将边按权递减的次序排列。

[原题](dm-11-5.md#b89)

<a id="b18"></a>

```
procedure reverse-delete(G : weighted connected undirected graph with n vertices)
while G has more than n − 1 edges
    e := any edge of largest weight that is in a simple circuit in G
        (i.e., whose removal would not disconnect G)
    G := G with edge e deleted
```
