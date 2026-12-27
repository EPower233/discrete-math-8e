# 第 10 章复习与项目

原版第 795–803 页 · [English](../en/dm-10-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 10 章　关键术语和结论、复习题](../../references/dm.pdf#page=679)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

无向边：与集合 {<em>u, v</em>} 对应的边，其中 <em>u</em> 和 <em>v</em> 为顶点

<a id="b3"></a>

有向边：与有序对 (<em>u, v</em>) 对应的边，其中 <em>u</em> 和 <em>v</em> 为顶点

<a id="b4"></a>

重边：连接相同顶点的不同边

<a id="b5"></a>

有向重边：与同一有序对 (<em>u,v</em>) 对应的不同有向边，其中 <em>u</em> 和 <em>v</em> 为顶点

<a id="b6"></a>

自环：连接一个顶点与其自身的边

<a id="b7"></a>

无向图：一个顶点集和一个无向边集，其中每条边都对应于由这些顶点中的一个或两个组成的集合

<a id="b8"></a>

简单图：没有重边或自环的无向图

<a id="b9"></a>

多重图：可以有重边但没有自环的无向图

<a id="b10"></a>

伪图：可以有重边和自环的无向图

<a id="b11"></a>

有向图：一个顶点集和一个有向边集，其中每条边都对应于一个顶点有序对

<a id="b12"></a>

有向多重图：允许有向重边的带有向边的图

<a id="b13"></a>

简单有向图：没有自环或有向重边的有向图

<a id="b14"></a>

相邻：若两个顶点之间有边相连，就称它们相邻

<a id="b15"></a>

关联：若一个顶点是某条边的端点，就称这条边与该顶点关联

<a id="b16"></a>

𝐝𝐞𝐠 <strong><em>v</em></strong>（无向图中顶点 <strong><em>v</em></strong> 的度）：与 <em>v</em> 关联的边数，其中自环计两次

<a id="b17"></a>

𝐝𝐞𝐠<sup><strong>−</strong></sup><strong>(</strong><strong><em>v</em></strong>)（有向边图中顶点 <strong><em>v</em></strong> 的入度）：以 <em>v</em> 为终点的边数

<a id="b18"></a>

𝐝𝐞𝐠<sup><strong>+</strong></sup> <strong>(</strong><strong><em>v</em></strong>)（有向边图中顶点 <strong><em>v</em></strong> 的出度）：以 <em>v</em> 为起点的边数

<a id="b19"></a>

含有向边的图的底层无向图：忽略边的方向后得到的无向图

<a id="b20"></a>

<strong><em>K</em></strong><sub><strong><em>n</em></strong></sub>（有 <strong><em>n</em></strong> 个顶点的完全图）：有 <em>n</em> 个顶点且每一对顶点之间都有一条边相连的无向图

<a id="b21"></a>

二分图：顶点集能划分成两个子集 <em>V</em><sub>1</sub> 和 <em>V</em><sub>2</sub>，且每条边都连接 <em>V</em><sub>1</sub> 中一个顶点和 <em>V</em><sub>2</sub> 中一个顶点的图。有序对 (<em>V</em><sub>1</sub><em>, V</em><sub>2</sub>) 称为 <em>V</em> 的一个二部划分。

<a id="b22"></a>

<strong><em>K</em></strong><sub><strong><em>m,n</em></strong></sub>（完全二分图）：顶点集划分为含 <em>m</em> 个元素和含 <em>n</em> 个元素的两个子集的图，其中两个顶点之间有边相连当且仅当一个顶点在第一个子集中，另一个顶点在第二个子集中

<a id="b23"></a>

<strong><em>C</em></strong><sub><strong><em>n</em></strong></sub>（大小为 <strong><em>n</em></strong> 的圈图），<strong><em>n</em></strong> <strong>≥</strong> 3：由 <em>n</em> 个顶点 <em>v</em><sub>1</sub><em>, v</em><sub>2</sub>, … <em>, v</em><sub><em>n</em></sub> 以及边 {<em>v</em><sub>1</sub><em>, v</em><sub>2</sub>}, {<em>v</em><sub>2</sub><em>, v</em><sub>3</sub>}, … , {<em>v</em><sub><em>n</em></sub><sub>−1</sub><em>, v</em><sub><em>n</em></sub>}、{<em>v</em><sub><em>n</em></sub><em>, v</em><sub>1</sub>} 组成的图

<a id="b24"></a>

<strong><em>W</em></strong><sub><strong><em>n</em></strong></sub>（大小为 <strong><em>n</em></strong> 的轮图），<strong><em>n</em></strong> <strong>≥</strong> 3：在 <em>C</em><sub><em>n</em></sub> 中增加一个顶点，再从该顶点向 <em>C</em><sub><em>n</em></sub> 中原有的每个顶点各添加一条边得到的图

<a id="b25"></a>

<strong><em>Q</em></strong><sub><strong><em>n</em></strong></sub> <strong>(</strong><strong><em>n</em></strong> 立方体)，<strong><em>n</em></strong> <strong>≥</strong> 1：以长度为 <em>n</em> 的 2<sup><em>n</em></sup> 个比特串为顶点，并在恰有一个比特位不同的每一对比特串之间连一条边得到的图

<a id="b26"></a>

图 <strong><em>G</em></strong> 中的匹配：任意两条边都没有公共端点的边集

<a id="b27"></a>

从 <strong><em>V</em></strong><sub><strong>1</strong></sub> 到 <strong><em>V</em></strong><sub><strong>2</strong></sub> 的完全匹配 <strong><em>M</em></strong>：使 <em>V</em><sub>1</sub> 中每个顶点都是 <em>M</em> 中某条边的端点的匹配

<a id="b28"></a>

最大匹配：在图的所有匹配中含边数最多的匹配

<a id="b29"></a>

孤立顶点：度为 0 的顶点

<a id="b30"></a>

悬挂顶点：度为 1 的顶点

<a id="b31"></a>

正则图：所有顶点的度都相同的图

<a id="b32"></a>

图 <strong><em>G</em></strong> <strong>= (</strong><strong><em>V, E</em></strong>) 的子图：图 (<em>W, F</em>)，其中 <em>W</em> 是 <em>V</em> 的子集，<em>F</em> 是 <em>E</em> 的子集

<a id="b33"></a>

<strong><em>G</em></strong><sub><strong>1</strong></sub> <strong>∪</strong> <strong><em>G</em></strong><sub><strong>2</strong></sub>（<strong><em>G</em></strong><sub><strong>1</strong></sub> 与 <strong><em>G</em></strong><sub><strong>2</strong></sub> 的并）：图 (<em>V</em><sub>1</sub> ∪ <em>V</em><sub>2</sub><em>, E</em><sub>1</sub> ∪ <em>E</em><sub>2</sub>)，其中 <em>G</em><sub>1</sub> = (<em>V</em><sub>1</sub><em>, E</em><sub>1</sub>) 且 <em>G</em><sub>2</sub> = (<em>V</em><sub>2</sub><em>, E</em><sub>2</sub>)

<a id="b34"></a>

邻接矩阵：利用顶点之间的邻接关系表示图的矩阵

<a id="b35"></a>

关联矩阵：利用边与顶点之间的关联关系表示图的矩阵

<a id="b36"></a>

同构的简单图：若存在从 <em>V</em><sub>1</sub> 到 <em>V</em><sub>2</sub> 的一一对应 <em>f</em>，使得对 <em>V</em><sub>1</sub> 中任意 <em>v</em><sub>1</sub> 和 <em>v</em><sub>2</sub>，{<em>f</em> (<em>v</em><sub>1</sub>)<em>, f</em> (<em>v</em><sub>2</sub>)} ∈ <em>E</em><sub>2</sub> 当且仅当 {<em>v</em><sub>1</sub><em>, v</em><sub>2</sub>} ∈ <em>E</em><sub>1</sub>，就称简单图 <em>G</em><sub>1</sub> = (<em>V</em><sub>1</sub><em>, E</em><sub>1</sub>) 和 <em>G</em><sub>2</sub> = (<em>V</em><sub>2</sub><em>, E</em><sub>2</sub>) 同构

<a id="b37"></a>

图同构不变量：两个同构的图要么都具有、要么都不具有的性质

<a id="b38"></a>

无向图中从 <strong><em>u</em></strong> 到 <strong><em>v</em></strong> 的路径：边的序列 <em>e</em><sub>1</sub><em>, e</em><sub>2</sub>, … <em>, e</em><sub><em>n</em></sub>，其中对 <em>i</em> = 0, 1, … <em>, n</em>，<em>e</em><sub><em>i</em></sub> 与 {<em>x</em><sub><em>i</em></sub><em>, x</em><sub><em>i</em></sub><sub>+1</sub>} 关联，且 <em>x</em><sub>0</sub> = <em>u</em>、<em>x</em><sub><em>n</em></sub><sub>+1</sub> = <em>v</em>

<a id="b39"></a>

含有向边的图中从 <strong><em>u</em></strong> 到 <strong><em>v</em></strong> 的路径：边的序列 <em>e</em><sub>1</sub><em>, e</em><sub>2</sub>, … <em>, e</em><sub><em>n</em></sub>，其中对 <em>i</em> = 0, 1, … <em>, n</em>，<em>e</em><sub><em>i</em></sub> 与 (<em>x</em><sub><em>i</em></sub><em>, x</em><sub><em>i</em></sub><sub>+1</sub>) 关联，且 <em>x</em><sub>0</sub> = <em>u</em>、<em>x</em><sub><em>n</em></sub><sub>+1</sub> = <em>v</em>

<a id="b40"></a>

简单路径：每条边至多出现一次的路径

<a id="b41"></a>

回路：起点和终点为同一顶点、长度为 <em>n</em> ≥ 1 的路径

<a id="b42"></a>

连通图：每对顶点之间都有路径的无向图

<a id="b43"></a>

<strong><em>G</em></strong> 的割点：使 <em>G</em> − <em>v</em> 不连通的顶点 <em>v</em>

<a id="b44"></a>

<strong><em>G</em></strong> 的割边：使 <em>G</em> − <em>e</em> 不连通的边 <em>e</em>

<a id="b45"></a>

不可分图：没有割点的图

<a id="b46"></a>

<strong><em>G</em></strong> 的点割集：<em>G</em> 的顶点集的一个子集 <em>V</em><sup>′</sup>，使得 <em>G</em> − <em>V</em><sup>′</sup> 不连通

<a id="b47"></a>

<strong>𝜿</strong><strong>(</strong><strong><em>G</em></strong>)（<strong><em>G</em></strong> 的顶点连通度）：<em>G</em> 的最小点割集的大小

<a id="b48"></a>

<strong><em>k</em></strong> 连通图：顶点连通度不小于 <em>k</em> 的图

<a id="b49"></a>

<strong><em>G</em></strong> 的边割集：<em>G</em> 的一个边集 <em>E</em><sup>′</sup>，使得 <em>G</em> − <em>E</em><sup>′</sup> 不连通

<a id="b50"></a>

<strong>𝝀</strong><strong>(</strong><strong><em>G</em></strong>)（<strong><em>G</em></strong> 的边连通度）：<em>G</em> 的最小边割集的大小

<a id="b51"></a>

图 <strong><em>G</em></strong> 的连通分量：<em>G</em> 的极大连通子图

<a id="b52"></a>

强连通有向图：从任意顶点到任意顶点都有有向路径的有向图

<a id="b53"></a>

有向图 <strong><em>G</em></strong> 的强连通分量：<em>G</em> 的极大强连通子图

<a id="b54"></a>

欧拉路径：恰好经过图中每条边一次的路径

<a id="b55"></a>

欧拉回路：恰好经过图中每条边一次的回路

<a id="b56"></a>

哈密顿路径：恰好经过图中每个顶点一次的路径

<a id="b57"></a>

哈密顿回路：恰好经过图中每个顶点一次的回路

<a id="b58"></a>

带权图：每条边都赋有一个数值的图

<a id="b59"></a>

最短路径问题：在带权图中给定两个顶点之间的所有路径中，找出各边权值之和最小的路径的问题

<a id="b60"></a>

旅行商问题：求恰好访问带权图中每个顶点一次且总长度最短的回路的问题

<a id="b61"></a>

平面图：能在平面上画出且各边互不交叉的图

<a id="b62"></a>

平面图的一种表示的区域：图的这种平面表示将平面分成的各个区域

<a id="b63"></a>

初等细分：删去无向图中的一条边 {<em>u, v</em>}，加入一个新顶点 <em>w</em> 以及边 {<em>u, w</em>} 和 {<em>w, v</em>}

<a id="b64"></a>

同胚：若两个无向图都可以从同一个图经过一系列初等细分得到，就称它们同胚

<a id="b65"></a>

图着色：给图的各个顶点指定颜色，使任意两个相邻顶点的颜色都不同

<a id="b66"></a>

色数：给图着色所需的最少颜色数

<a id="b67"></a>

结果

<a id="b68"></a>

握手定理：若 <em>G</em> = (<em>V, E</em>) 是有 <em>m</em> 条边的无向图，则 $2m=\sum_{v\in V}\deg(v)$。

<a id="b69"></a>

霍尔婚姻定理：具有二部划分 (<em>V</em><sub>1</sub><em>, V</em><sub>2</sub>) 的二分图 <em>G</em> = (<em>V, E</em>) 存在从 <em>V</em><sub>1</sub> 到 <em>V</em><sub>2</sub> 的完全匹配，当且仅当对 <em>V</em><sub>1</sub> 的所有子集 <em>A</em> 都有 |<em>N</em>(<em>A</em>)| ≥ |<em>A</em>|。

<a id="b70"></a>

连通多重图中存在欧拉回路当且仅当每个顶点的度都是偶数。

<a id="b71"></a>

连通多重图中存在欧拉路径当且仅当至多有两个顶点的度为奇数。

<a id="b72"></a>

Dijkstra 算法：在带权图中寻找两个顶点之间最短路径的过程（见[第 10.6 节](dm-10-6.md)）

<a id="b73"></a>

欧拉公式：<em>r</em> = <em>e</em> − <em>v</em> + 2，其中 <em>r</em>, <em>e</em> 和 <em>v</em> 分别为连通平面图的平面表示的区域数、边数和顶点数

<a id="b74"></a>

库拉托夫斯基定理：一个图是非平面图当且仅当它含有与 <em>K</em><sub>3</sub><sub>,</sub><sub>3</sub> 或 <em>K</em><sub>5</sub> 同胚的子图。（证明超出了本书的范围。）

<a id="b75"></a>

四色定理：每个平面图都可以用不超过 4 种颜色着色。（证明远远超出了本书的范围！）

<a id="b76"></a>

## 复习题

<a id="b77"></a>

<strong>1. a)</strong> 给出简单图、多重图、伪图、有向图和有向多重图的定义。

<a id="b78"></a>

<strong>b)</strong> 对 (a) 中的每种图，举例说明如何用它建模。例如，说明如何为计算机网络或航空线路的不同方面建模。

<a id="b79"></a>

<strong>2.</strong> 至少举 4 个例子说明如何用图建模。

<a id="b80"></a>

<strong>3.</strong> 无向图中所有顶点的度数之和与图中的边数有什么关系？解释这一关系为什么成立。

<a id="b81"></a>

<strong>4.</strong> 为什么无向图中度为奇数的顶点必有偶数个？

<a id="b82"></a>

<strong>5.</strong> 有向图中所有顶点的入度之和与出度之和有什么关系？解释这一关系为什么成立。

<a id="b83"></a>

<strong>6.</strong> 描述下列各类图。

<a id="b84"></a>

<strong>a)</strong> <em>K</em><sub><em>n</em></sub>，有 <em>n</em> 个顶点的完全图

<a id="b85"></a>

<strong>b)</strong> <em>K</em><sub><em>m,n</em></sub>，两个顶点子集分别有 <em>m</em> 个和 <em>n</em> 个顶点的完全二分图

<a id="b86"></a>

<strong>c)</strong> <em>C</em><sub><em>n</em></sub>，有 <em>n</em> 个顶点的圈图

<a id="b87"></a>

<strong>d)</strong> <em>W</em><sub><em>n</em></sub>，大小为 <em>n</em> 的轮图

<a id="b88"></a>

<strong>e)</strong> <em>Q</em><sub><em>n</em></sub>，<em>n</em> 立方体

<a id="b89"></a>

<strong>7.</strong> 问题 6 所列各类图中的每个图有多少个顶点、多少条边？

<a id="b90"></a>

<strong>8. a)</strong> 什么是二分图？

<a id="b91"></a>

<strong>b)</strong> 在 <em>K</em><sub><em>n</em></sub>, <em>C</em><sub><em>n</em></sub> 和 <em>W</em><sub><em>n</em></sub> 中，哪些图是二分图？

<a id="b92"></a>

<strong>c)</strong> 如何判断一个无向图是否为二分图？

<a id="b93"></a>

<strong>9. a)</strong> 叙述表示图的 3 种不同方法。

<a id="b94"></a>

<strong>b)</strong> 画一个至少有 5 个顶点和 8 条边的简单图。说明如何用 (a) 中所述的各种方法来表示它。

<a id="b95"></a>

<strong>10. a)</strong> 两个简单图同构是什么意思？

<a id="b96"></a>

<strong>b)</strong> 什么是简单图的同构不变量？至少举出 5 个这样的不变量。

<a id="b97"></a>

<strong>c)</strong> 举出两个图的例子，使它们的顶点数、边数和各顶点的度都相同，但它们不同构。

<a id="b98"></a>

<strong>d)</strong> 目前是否已知有一组不变量，可以用来高效地判断两个简单图是否同构？

<a id="b99"></a>

<strong>11. a)</strong> 一个图是连通的是什么意思？

<a id="b100"></a>

<strong>b)</strong> 什么是图的连通分量？

<a id="b101"></a>

<strong>12. a)</strong> 说明如何用邻接矩阵表示图。

<a id="b102"></a>

<strong>b)</strong> 如何利用邻接矩阵判断从图 <em>G</em> 的顶点集到图 <em>H</em> 的顶点集的函数是否为同构映射？

<a id="b103"></a>

<strong>c)</strong> 如何利用图的邻接矩阵确定图中两个顶点之间长度为 <em>r</em> 的路径数，其中 <em>r</em> 为正整数？

<a id="b104"></a>

<strong>13. a)</strong> 给出无向图中欧拉回路和欧拉路径的定义。

<a id="b105"></a>

<strong>b)</strong> 叙述著名的哥尼斯堡七桥问题，并说明如何用欧拉回路重新表述它。

<a id="b106"></a>

<strong>c)</strong> 如何判断一个无向图是否有欧拉路径？

<a id="b107"></a>

<strong>d)</strong> 如何判断一个无向图是否有欧拉回路？

<a id="b108"></a>

<strong>14. a)</strong> 给出简单图中哈密顿回路的定义。

<a id="b109"></a>

<strong>b)</strong> 列出简单图的若干性质，使得由这些性质能推出该图没有哈密顿回路。

<a id="b110"></a>

<strong>15.</strong> 举出至少两个可以通过求带权图中的最短路径来解决的问题。

<a id="b111"></a>

<strong>16. a)</strong> 描述在加权图中求两个顶点之间最短路径的 Dijkstra 算法。

<a id="b112"></a>

<strong>b)</strong> 画出一个至少有 10 个顶点和 20 条边的加权图。在图中任选两个顶点，用 Dijkstra 算法求它们之间的最短路径。

<a id="b113"></a>

<strong>17. a)</strong> 一个图是平面图是什么意思？

<a id="b114"></a>

<strong>b)</strong> 举出一个非平面图的例子。

<a id="b115"></a>

<strong>18. a)</strong> 连通平面图的欧拉公式是什么？

<a id="b116"></a>

<strong>b)</strong> 怎样利用平面图的欧拉公式证明一个简单图是非平面图？

<a id="b117"></a>

<strong>19.</strong> 陈述关于图的平面性的库拉托夫斯基定理，并说明该定理如何刻画平面图。

<a id="b118"></a>

<strong>20. a)</strong> 给出图的色数的定义。

<a id="b119"></a>

<strong>b)</strong> 若 <em>n</em> 是正整数，图 <em>K</em><sub><em>n</em></sub> 的色数是多少？

<a id="b120"></a>

<strong>c)</strong> 若 <em>n</em> 是大于 2 的整数，图 <em>C</em><sub><em>n</em></sub> 的色数是多少？

<a id="b121"></a>

<strong>d)</strong> 若 <em>m</em> 和 <em>n</em> 是正整数，图 <em>K</em><sub><em>m,n</em></sub> 的色数是多少？

<a id="b122"></a>

<strong>21.</strong> 陈述四色定理。是否存在不能用 4 种颜色着色的图？

<a id="b123"></a>

<strong>22.</strong> 说明如何利用图着色建模。至少举出两个不同的例子。

<a id="b124"></a>

## 补充练习

<a id="b125"></a>

<strong>1.</strong> 一个有 100 个顶点的 50-正则图有多少条边？

[答案](dm-answers-10.md#b279)

<a id="b126"></a>

<strong>2.</strong> <em>K</em><sub>3</sub> 有多少个互不同构的子图？

[题解](dm-sup-10-supp.md#b0)

<a id="b127"></a>

在习题 3～5 中，判断给定的两个图是否同构。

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

完全 <strong><em>m</em></strong> 部图 $K_{n_{1},n_{2},\ldots,n_{m}}$ 的顶点集划分为 <em>m</em> 个子集，各子集的元素个数分别为 <em>n</em><sub>1</sub><em>, n</em><sub>2</sub>, … <em>, n</em><sub><em>m</em></sub>。两个顶点相邻当且仅当它们属于该划分中的不同子集。

<a id="b135"></a>

<strong>6.</strong> 画出下列各图。

[题解](dm-sup-10-supp.md#b2)

<a id="b136"></a>

<strong>a)</strong> <em>K</em><sub>1</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>3</sub>

<a id="b137"></a>

<strong>b)</strong> <em>K</em><sub>2</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>2</sub>

<a id="b138"></a>

<strong>c)</strong> <em>K</em><sub>1</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>3</sub>

<a id="b139"></a>

∗7. 完全 <em>m</em> 部图 $K_{n_{1},n_{2},\ldots,n_{m}}$ 有多少个顶点、多少条边？

[答案](dm-answers-10.md#b282)

<a id="b140"></a>

<strong>8.</strong> 证明或反驳以下断言：至少有两个顶点的有限多重图中总有两个顶点的度相同。

[题解](dm-sup-10-supp.md#b4)

<a id="b141"></a>

<strong>9.</strong> 设 <em>G</em> = (<em>V, E</em>) 是无向图，且 <em>A ⊆ V</em>，<em>B ⊆ V</em>。证明

[答案](dm-answers-10.md#b283)

<a id="b142"></a>

<strong>a)</strong> <em>N</em>(<em>A</em> ∪ <em>B</em>) = <em>N</em>(<em>A</em>) ∪ <em>N</em>(<em>B</em>).

<a id="b143"></a>

<strong>b)</strong> <em>N</em>(<em>A</em> ∩ <em>B</em>) <em>⊆ N</em>(<em>A</em>) ∩ <em>N</em>(<em>B</em>)，并举出一个满足 <em>N</em>(<em>A</em> ∩ <em>B</em>) ≠ <em>N</em>(<em>A</em>) ∩ <em>N</em>(<em>B</em>) 的例子。

<a id="b144"></a>

<strong>10.</strong> 设 <em>G</em> = (<em>V, E</em>) 是无向图。证明

[题解](dm-sup-10-supp.md#b6)

<a id="b145"></a>

<strong>a)</strong> 对所有 <em>v</em> ∈ <em>V</em>，均有 |<em>N</em>(<em>v</em>)| ≤ deg(<em>v</em>)。

<a id="b146"></a>

<strong>b)</strong> 对所有 <em>v</em> ∈ <em>V</em> 均有 |<em>N</em>(<em>v</em>)| = deg <em>v</em>，当且仅当 <em>G</em> 是简单图。

<a id="b147"></a>

设 <em>S</em><sub>1</sub><em>, S</em><sub>2</sub>, … <em>, S</em><sub><em>n</em></sub> 是集合 <em>S</em> 的一个子集族，其中 <em>n</em> 为正整数。这个子集族的一个相异代表系（SDR）是满足下列条件的有序 <em>n</em> 元组 (<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub>)：对 <em>i</em> = 1, 2, … <em>, n</em> 有 <em>a</em><sub><em>i</em></sub> ∈ <em>S</em><sub><em>i</em></sub>，且对所有 <em>i</em> ≠ <em>j</em> 均有 <em>a</em><sub><em>i</em></sub> ≠ <em>a</em><sub><em>j</em></sub>。

<a id="b148"></a>

<strong>11.</strong> 求集合 <em>S</em><sub>1</sub> = {<em>a, c, m, e</em>}、<em>S</em><sub>2</sub> = {<em>m, a, c, e</em>}、<em>S</em><sub>3</sub> = {<em>a, p, e, x</em>}、<em>S</em><sub>4</sub> = {<em>x, e, n, a</em>}、<em>S</em><sub>5</sub> = {<em>n, a, m, e</em>} 和 <em>S</em><sub>6</sub> = {<em>e, x, a, m</em>} 的一个相异代表系。

[答案](dm-answers-10.md#b284)

<a id="b149"></a>

<strong>12.</strong> 用霍尔婚姻定理证明，集合 <em>S</em> 的有限子集族 <em>S</em><sub>1</sub><em>, S</em><sub>2</sub>, … <em>, S</em><sub><em>n</em></sub> 存在相异代表系 (<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub>)，当且仅当对 {1, 2, … <em>, n</em>} 的所有子集 <em>I</em> 均有 $|\bigcup_{i\in I}S_{i}|\geq |I|$。

[题解](dm-sup-10-supp.md#b8)

<a id="b150"></a>

<strong>13. a)</strong> 利用习题 12 证明，集合族 <em>S</em><sub>1</sub> = {<em>a, b, c</em>}, <em>S</em><sub>2</sub> = {<em>b, c, d</em>}, <em>S</em><sub>3</sub> = {<em>a, b, d</em>}, <em>S</em><sub>4</sub> = {<em>b, c, d</em>} 存在相异代表系，无须具体求出一个代表系。

[答案](dm-answers-10.md#b285)

<a id="b151"></a>

<strong>b)</strong> 为 (a) 中由 4 个集合组成的集合族求一个相异代表系。

<a id="b152"></a>

<strong>14.</strong> 利用习题 12 证明，集合族 <em>S</em><sub>1</sub> = {<em>a, b, c</em>}, <em>S</em><sub>2</sub> = {<em>a, c</em>}, <em>S</em><sub>3</sub> = {<em>c, d, e</em>}, <em>S</em><sub>4</sub> = {<em>b, c</em>}, <em>S</em><sub>5</sub> = {<em>d, e, f</em> }, <em>S</em><sub>6</sub> = {<em>a, c, e</em>} 和 <em>S</em><sub>7</sub> = {<em>a, b</em>} 不存在相异代表系。

[题解](dm-sup-10-supp.md#b9)

<a id="b153"></a>

设 <em>u</em>, <em>v</em> 和 <em>w</em> 是简单图 <em>G</em> 的三个不同顶点。简单图 <em>G</em> 的聚类系数 <em>C</em>(<em>G</em>) 是在已知 <em>u</em> 与 <em>v</em> 相邻且 <em>v</em> 与 <em>w</em> 相邻的条件下，<em>u</em> 与 <em>w</em> 相邻的概率。

<a id="b154"></a>

<strong>15.</strong> 若简单图 <em>G</em> 的三个顶点 <em>u</em>, <em>v</em> 和 <em>w</em> 两两之间都有边相连，就称它们构成一个三角形。用 <em>G</em> 中三角形的个数和长度为 2 的路径条数表示 <em>C</em>(<em>G</em>)，求出相应的公式。\[提示：对每个三角形，按构成它的三个顶点的每一种排列顺序各计数一次。\]

[答案](dm-answers-10.md#b286)

<a id="b155"></a>

<strong>16.</strong> 求 10.2 节[习题 20](dm-10-2.md#b196) 中各图的聚类系数。

[题解](dm-sup-10-supp.md#b10)

<a id="b156"></a>

<strong>17.</strong> 说明聚类系数在下列各图中衡量的是什么。

[答案](dm-answers-10.md#b287)

<a id="b157"></a>

<strong>a)</strong> 好莱坞图

<a id="b158"></a>

<strong>b)</strong> Facebook 好友图

<a id="b159"></a>

<strong>c)</strong> 图论研究者的学术合作图

<a id="b160"></a>

<strong>d)</strong> 人体细胞中的蛋白质相互作用图

<a id="b161"></a>

<strong>e)</strong> 表示构成全球互联网的路由器和通信链路的图

<a id="b162"></a>

<strong>18.</strong> 对习题 17 中的每个图，说明你预计其聚类系数更接近 0.01 还是 0.10，并解释原因。

[题解](dm-sup-10-supp.md#b16)

<a id="b163"></a>

简单无向图中的团是一个不包含于任何更大的完全子图中的完全子图。在习题 19～21 中，找出所示图中的所有团。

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

简单图中的支配集是这样一个顶点集合：集合之外的每个顶点都与集合中的至少一个顶点相邻。所含顶点最少的支配集称为最小支配集。在习题 22～24 中，找出给定图的一个最小支配集。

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

用简单图可以确定控制整个国际象棋棋盘所需的最少皇后数。一个 <em>n</em> × <em>n</em> 棋盘有 <em>n</em><sup>2</sup> 个方格，按 <em>n</em> × <em>n</em> 排列。如图所示，放在某个方格上的皇后能控制与它同行、同列以及在经过该格的两条对角线上的所有方格。相应的简单图有 <em>n</em><sup>2</sup> 个顶点，每个方格对应一个顶点。如果放在一个顶点所代表的方格上的皇后能控制另一个顶点所代表的方格，这两个顶点就相邻。

<a id="b178"></a>

![Figure · PDF 799](../../assets/dm/p0799-fig05.svg)

<a id="b179"></a>

<strong>25.</strong> 对下列各值，构造表示 <em>n</em> × <em>n</em> 棋盘的简单图，其中边表示皇后对方格的控制关系。

[答案](dm-answers-10.md#b291)

<a id="b180"></a>

<strong>a)</strong> <em>n</em> = 3.

<a id="b181"></a>

<strong>b)</strong> <em>n</em> = 4.

<a id="b182"></a>

<strong>26.</strong> 说明如何利用最小支配集的概念，确定控制整个 <em>n</em> × <em>n</em> 棋盘所需的最少皇后数。

[题解](dm-sup-10-supp.md#b24)

<a id="b183"></a>

∗∗27. 对下列各值，求控制整个 <em>n</em> × <em>n</em> 棋盘所需的最少皇后数。

[答案](dm-answers-10.md#b293)

<a id="b184"></a>

<strong>a)</strong> <em>n</em> = 3.

<a id="b185"></a>

<strong>b)</strong> <em>n</em> = 4.

<a id="b186"></a>

<strong>c)</strong> <em>n</em> = 5.

<a id="b187"></a>

<strong>28.</strong> 假设 <em>G</em><sub>1</sub> 与 <em>H</em><sub>1</sub> 同构，<em>G</em><sub>2</sub> 与 <em>H</em><sub>2</sub> 同构。证明或反驳：<em>G</em><sub>1</sub> ∪ <em>G</em><sub>2</sub> 与 <em>H</em><sub>1</sub> ∪ <em>H</em><sub>2</sub> 同构。

[题解](dm-sup-10-supp.md#b25)

<a id="b188"></a>

<strong>29.</strong> 证明，下列各性质都是同构不变量，即两个同构的简单图要么都具有该性质，要么都不具有该性质。

[答案](dm-answers-10.md#b294)

<a id="b189"></a>

<strong>a)</strong> 连通性

<a id="b190"></a>

<strong>b)</strong> 存在哈密顿回路

<a id="b191"></a>

<strong>c)</strong> 存在欧拉回路

<a id="b192"></a>

<strong>d)</strong> 交叉数为 <em>C</em>

<a id="b193"></a>

<strong>e)</strong> 有 <em>n</em> 个孤立顶点

<a id="b194"></a>

<strong>f)</strong> 是二分图

<a id="b195"></a>

<strong>30.</strong> 设 <em>G</em> 为简单图。如何由 <em>G</em> 的邻接矩阵求出 $\overline{G}$ 的邻接矩阵？

[题解](dm-sup-10-supp.md#b26)

<a id="b196"></a>

<strong>31.</strong> 有 4 个顶点的互不同构的连通简单二分图有多少个？

[答案](dm-answers-10.md#b296)

<a id="b197"></a>

∗32. 满足下列条件的有 5 个顶点的互不同构的简单连通图各有多少个？

[题解](dm-sup-10-supp.md#b27)

<a id="b198"></a>

<strong>a)</strong> 没有度大于 2 的顶点。

<a id="b199"></a>

<strong>b)</strong> 色数等于 4。

<a id="b200"></a>

<strong>c)</strong> 是非平面图。

<a id="b201"></a>

若一个有向图与其反向图同构，就称它是自反向的。

<a id="b202"></a>

<strong>33.</strong> 判断下列各图是否为自反向图。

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

<strong>34.</strong> 证明，若有向图 <em>G</em> 是自反向图，<em>H</em> 是与 <em>G</em> 同构的有向图，则 <em>H</em> 也是自反向图。

[题解](dm-sup-10-supp.md#b30)

<a id="b208"></a>

无向简单图的一个定向是给图的每条边指定方向，使所得的有向图强连通。若一个无向图存在这样的定向，就称它是可定向的。在习题 35～37 中，判断给定的简单图是否可定向。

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

<strong>38.</strong> 由于某城市中心区的交通日益拥挤，交通工程师计划将目前全是双向的街道全部改成单行道。说明如何为这一问题建模。

[题解](dm-sup-10-supp.md#b32)

<a id="b216"></a>

∗39. 证明，若一个图有割边，则它不可定向。

[答案](dm-answers-10.md#b300)

<a id="b217"></a>

竞赛图是满足以下条件的简单有向图：若 <em>u</em> 和 <em>v</em> 是图中两个不同的顶点，则 (<em>u, v</em>) 和 (<em>v, u</em>) 中恰有一个是图中的边。

<a id="b218"></a>

<strong>40.</strong> 有 <em>n</em> 个顶点的不同竞赛图有多少个？

[题解](dm-sup-10-supp.md#b33)

<a id="b219"></a>

<strong>41.</strong> 竞赛图中一个顶点的入度和出度之和是多少？

[答案](dm-answers-10.md#b301)

<a id="b220"></a>

∗42. 证明，每个竞赛图都有哈密顿路径。

[题解](dm-sup-10-supp.md#b34)

<a id="b221"></a>

<strong>43.</strong> 鸡群中任取两只鸡，其中一只总占支配地位。这就确定了鸡群的啄序。如何用竞赛图为啄序建模？

[答案](dm-answers-10.md#b302)

<a id="b222"></a>

<strong>44.</strong> 设连通图 <em>G</em> 有 <em>n</em> 个顶点，点连通度为 𝜅(<em>G</em>) = <em>k</em>。证明，<em>G</em> 至少有 ⌈<em>kn</em>∕2⌉ 条边。

[题解](dm-sup-10-supp.md#b35)

<a id="b223"></a>

设连通图 <em>G</em> = (<em>V, E</em>) 有 <em>n</em> 个顶点和 <em>m</em> 条边。若 𝜅(<em>G</em>) = 𝜆(<em>G</em>) = min<sub><em>v</em></sub><sub>∈</sub><sub><em>V</em></sub> deg <em>v</em> = 2<em>m</em>∕<em>n</em>，就称它具有最优连通性。

<a id="b224"></a>

<strong>45.</strong> 证明，具有最优连通性的连通图必定是正则图。

[答案](dm-answers-10.md#b303)

<a id="b225"></a>

<strong>46.</strong> 证明，下列各图都具有最优连通性。

[题解](dm-sup-10-supp.md#b36)

<a id="b226"></a>

<strong>a)</strong> <em>C</em><sub><em>n</em></sub>，其中 <em>n</em> ≥ 3

<a id="b227"></a>

<strong>b)</strong> <em>K</em><sub><em>n</em></sub>，其中 <em>n</em> ≥ 3

<a id="b228"></a>

<strong>c)</strong> <em>K</em><sub><em>r,r</em></sub>，其中 <em>r</em> ≥ 2

<a id="b229"></a>

∗47. 找出两个互不同构、具有最优连通性且有 6 个顶点和 9 条边的简单图。

[答案](dm-answers-10.md#b304)

<a id="b230"></a>

<strong>48.</strong> 设 <em>G</em> 是有 2<em>k</em> 个奇数度顶点的连通多重图。证明，存在 <em>k</em> 个子图，它们的并为 <em>G</em>，每个子图都有一条欧拉路径，且任意两个子图都没有公共边。\[提示：给图添加 <em>k</em> 条边，将奇数度顶点两两连接起来，再利用扩大后的图中的一条欧拉回路。\]

[题解](dm-sup-10-supp.md#b40)

<a id="b231"></a>

习题 49 和 50 讨论彼得科维奇在 \[Pe09\] 中提出的一道谜题（取材于 \[AvCh80\] 中的一道题）。假设亚瑟王召集手下 2<em>n</em> 名圆桌骑士举行一次重要会议。任意两名骑士不是朋友就是敌人，每名骑士在其余 2<em>n</em> − 1 名骑士中至多有 <em>n</em> − 1 个敌人。问题是，亚瑟王能否安排骑士们围坐在圆桌旁，使每名骑士两边都坐着自己的朋友？

<a id="b232"></a>

<strong>49. a)</strong> 用一个顶点表示每名骑士，若两名骑士是朋友，就在相应顶点之间连一条边。证明，这道谜题可以化为判断所得图中是否存在哈密顿回路的问题。

[答案](dm-answers-10.md#b305)

<a id="b233"></a>

<strong>b)</strong> 回答谜题提出的问题。\[提示：利用狄拉克定理。\]

<a id="b234"></a>

<strong>50.</strong> 设有 8 名骑士，分别是阿利诺尔、贝迪维尔、德戈尔、加雷斯、凯、兰斯洛特、珀西瓦尔和特里斯坦。他们的敌人名单为 A (D, G, P)、B (K, P, T)、D (A, G, L)、G (A, D, T)、K (B, L, P)、L (D, K, T)、P (A, B, K)、T (B, G, L)。这里用每名骑士英文名字的首字母表示他本人，后面的括号中列出他的敌人。画出表示这 8 名骑士及其朋友关系的图，并找出一种座位安排，使每名骑士都与两位朋友相邻而坐。

[题解](dm-sup-10-supp.md#b41)

<a id="b235"></a>

∗51. 设 <em>G</em> 是有 <em>n</em> 个顶点的简单图。<em>G</em> 的带宽记为 <em>B</em>(<em>G</em>)，定义为在 <em>G</em> 的顶点的所有排列 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub> 中，max{|<em>i</em> − <em>j</em>| <em>a</em><sub><em>i</em></sub> 和 <em>a</em><sub><em>j</em></sub> 相邻} 的最小值。也就是说，对每一种顶点排列，先求相邻顶点下标之差的绝对值的最大值，再对所有排列取最小值，所得的就是带宽。求下列各图的带宽。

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

∗52. 连通简单图中两个不同顶点 <em>v</em><sub>1</sub> 和 <em>v</em><sub>2</sub> 之间的距离是 <em>v</em><sub>1</sub> 和 <em>v</em><sub>2</sub> 之间最短路径的长度（边数）。对每个顶点 <em>v</em>，求从 <em>v</em> 到其他顶点的最大距离，再对所有顶点取最小值，所得的就是图的半径。图的直径是两个不同顶点之间的最大距离。求下列各图的半径和直径。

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

∗53. a) 证明，若简单图 <em>G</em> 的直径至少为 4，则其补图 $\overline{G}$ 的直径至多为 2。

[答案](dm-answers-10.md#b307)

<a id="b248"></a>

<strong>b)</strong> 证明：如果简单图 <em>G</em> 的直径至少为 3，则其补图 $\overline{G}$ 的直径至多为 3。

<a id="b249"></a>

∗54. 假设一个多重图有 2<em>m</em> 个奇数度顶点。证明：任何包含该图所有边的回路，都至少有 <em>m</em> 条边被经过不止一次。

[题解](dm-sup-10-supp.md#b47)

<a id="b250"></a>

<strong>55.</strong> 求[第 10.6 节](dm-10-6.md)[图 3](dm-10-6.md#b15) 中顶点 <em>a</em> 和 <em>z</em> 之间的次短路径。

[答案](dm-answers-10.md#b308)

<a id="b251"></a>

<strong>56.</strong> 设计一个算法，求简单连通带权图中两个顶点之间的次短路径。

[题解](dm-sup-10-supp.md#b48)

<a id="b252"></a>

<strong>57.</strong> 在[第 10.6 节](dm-10-6.md)[习题 3](dm-10-6.md#b72) 的带权图中，求顶点 <em>a</em> 和 <em>z</em> 之间经过顶点 <em>f</em> 的最短路径。

[答案](dm-answers-10.md#b309)

<a id="b253"></a>

<strong>58.</strong> 设计一个算法，求简单连通带权图中两个顶点之间经过指定的第 3 个顶点的最短路径。

[题解](dm-sup-10-supp.md#b49)

<a id="b254"></a>

∗59. 证明：若 <em>G</em> 是至少有 11 个顶点的简单图，则 <em>G</em> 和 <em>G</em> 的补图 $\overline{G}$ 中至少有一个是非平面图。

[答案](dm-answers-10.md#b310)

<a id="b255"></a>

若图中一个顶点集合内任意两个顶点都不相邻，则称该集合为独立集。图的独立数是该图的独立集所含顶点数的最大值。

<a id="b256"></a>

∗60. 下列各图的独立数是多少？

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

<strong>61.</strong> 证明简单图的顶点数小于或等于该图的独立数与色数之积。

[答案](dm-answers-10.md#b311)

<a id="b262"></a>

<strong>62.</strong> 证明图的色数小于或等于 <em>n</em> − <em>i</em> + 1，其中 <em>n</em> 为图的顶点数，<em>i</em> 为图的独立数。

[题解](dm-sup-10-supp.md#b54)

<a id="b263"></a>

<strong>63.</strong> 假设按下述方式生成一个有 <em>n</em> 个顶点的随机简单图。先选取一个满足 0 ≤ <em>p</em> ≤ 1 的实数 <em>p</em>。对于由不同顶点组成的 <em>C</em>(<em>n,</em> 2) 个顶点对中的每一对，生成一个介于 0 和 1 之间的随机数 <em>x</em>。若 0 ≤ <em>x</em> ≤ <em>p</em>，就用一条边连接这两个顶点，否则不连接。

[答案](dm-answers-10.md#b312)

<a id="b264"></a>

<strong>a)</strong> 生成一个有 <em>m</em> 条边的图的概率是多少？其中 0 ≤ <em>m</em> ≤ <em>C</em>(<em>n,</em> 2)。

<a id="b265"></a>

<strong>b)</strong> 若每条边以概率 <em>p</em> 被选入图中，则随机生成的有 <em>n</em> 个顶点的图的边数的期望值是多少？

<a id="b266"></a>

<strong>c)</strong> 证明：若 <em>p</em> = 1∕2，则所有有 <em>n</em> 个顶点的简单图被生成的可能性都相同。

<a id="b267"></a>

如果在简单图中任意添加边（不添加顶点）后，图的某种性质仍然保持，就称这种性质是单调递增的。如果在简单图中任意删去边（不删去顶点）后，图的某种性质仍然保持，就称这种性质是单调递减的。

<a id="b268"></a>

<strong>64.</strong> 对于下列每种性质，分别判断它是否单调递增、是否单调递减。

[题解](dm-sup-10-supp.md#b55)

<a id="b269"></a>

<strong>a)</strong> 图 <em>G</em> 是连通的。

<a id="b270"></a>

<strong>b)</strong> 图 <em>G</em> 不连通。

<a id="b271"></a>

<strong>c)</strong> 图 <em>G</em> 有欧拉回路。

<a id="b272"></a>

<strong>d)</strong> 图 <em>G</em> 有哈密顿回路。

<a id="b273"></a>

<strong>e)</strong> 图 <em>G</em> 是平面图。

<a id="b274"></a>

<strong>f)</strong> 图 <em>G</em> 的色数为 4。

<a id="b275"></a>

<strong>g)</strong> 图 <em>G</em> 的半径为 3。

<a id="b276"></a>

<strong>h)</strong> 图 <em>G</em> 的直径为 3。

<a id="b277"></a>

<strong>65.</strong> 证明图的性质 <em>P</em> 单调递增，当且仅当图的性质 <em>Q</em> 单调递减，其中 <em>Q</em> 是指不具有性质 <em>P</em>。

[答案](dm-answers-10.md#b313)

<a id="b278"></a>

∗∗66. 假设 <em>P</em> 是简单图的一种单调递增性质。证明有 <em>n</em> 个顶点的随机图具有性质 <em>P</em> 的概率是 <em>p</em> 的单调不减函数，这里该变量表示一条边被选入图中的概率。

[题解](dm-sup-10-supp.md#b63)

<a id="b279"></a>

## 上机项目

<a id="b280"></a>

> 按下列输入和输出要求编写程序。

<a id="b281"></a>

<strong>1.</strong> 给定无向图各条边对应的顶点对，求每个顶点的度。

<a id="b282"></a>

<strong>2.</strong> 给定有向图各条边对应的顶点有序对，求每个顶点的入度和出度。

<a id="b283"></a>

<strong>3.</strong> 给定简单图的边列表，判断这个图是否为二分图。

<a id="b284"></a>

<strong>4.</strong> 给定图中各条边对应的顶点对，构造该图的邻接矩阵。（编写一个

<a id="b285"></a>

在有环、重边或有向边时也能使用的版本。）

<a id="b286"></a>

<strong>5.</strong> 给定图的邻接矩阵，列出这个图的各条边，并给出每条边出现的次数。

<a id="b287"></a>

<strong>6.</strong> 给定无向图各条边对应的顶点对和每条边出现的次数，构造这个图的关联矩阵。

<a id="b288"></a>

<strong>7.</strong> 给定无向图的关联矩阵，列出它的各条边，并给出每条边出现的次数。

<a id="b289"></a>

<strong>8.</strong> 给定正整数 <em>n</em>，通过构造邻接矩阵生成一个有 <em>n</em> 个顶点的简单图，使所有有 <em>n</em> 个顶点的简单图被生成的可能性相同。

<a id="b290"></a>

<strong>9.</strong> 给定正整数 <em>n</em>，通过构造邻接矩阵生成一个有 <em>n</em> 个顶点的简单有向图，使所有有 <em>n</em> 个顶点的简单有向图被生成的可能性相同。

<a id="b291"></a>

<strong>10.</strong> 给定两个顶点数均不超过 6 的简单图的边列表，判断这两个图是否同构。

<a id="b292"></a>

<strong>11.</strong> 给定图的邻接矩阵和正整数 <em>n</em>，求两个顶点之间长度为 <em>n</em> 的路径数。（编写一个对有向图和无向图都适用的版本。）

<a id="b293"></a>

∗12. 给定简单图的边列表，判断它是否连通，若不连通，求它的连通分量数。

<a id="b294"></a>

<strong>13.</strong> 给定多重图各条边对应的顶点对，判断它是否有欧拉回路，若没有，判断它是否有欧拉路径。若存在欧拉路径或欧拉回路，构造一条。

<a id="b295"></a>

∗14. 给定有向多重图各条边对应的顶点有序对，构造一条欧拉路径或欧拉回路（若存在）。

<a id="b296"></a>

∗∗15. 给定简单图的边列表，构造一条哈密顿回路，或判定该图不存在这样的回路。

<a id="b297"></a>

∗∗16. 给定简单图的边列表，构造一条哈密顿路径，或判定该图不存在这样的路径。

<a id="b298"></a>

<strong>17.</strong> 给定带权连通简单图的边列表、这些边的权值以及图中的两个顶点，用 Dijkstra 算法求这两个顶点之间最短路径的长度，并找出一条最短路径。

<a id="b299"></a>

<strong>18.</strong> 给定无向图的边列表，利用[第 10.8 节](dm-10-8.md)习题中给出的算法找出该图的一种着色。

<a id="b300"></a>

<strong>19.</strong> 给定学生名单及他们选修的课程，编排一份期末考试时间表。

<a id="b301"></a>

<strong>20.</strong> 给定各对电视台之间的距离以及电视台之间允许的最小距离，为这些电视台分配频率。

<a id="b302"></a>

## 计算与探索

<a id="b303"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b304"></a>

<strong>1.</strong> 画出所有有 4 个顶点的简单图。

<a id="b305"></a>

<strong>2.</strong> 画出一组完整的、两两不同构的 6 个顶点的简单图。

<a id="b306"></a>

<strong>3.</strong> 画出一组完整的、两两不同构的 4 个顶点的有向图。

<a id="b307"></a>

<strong>4.</strong> 随机生成 10 个不同的简单图，每个图有 20 个顶点，且每个这样的图被生成的可能性相同。

<a id="b308"></a>

<strong>5.</strong> 构造一种码字为长度为 6 的比特串的格雷码。

<a id="b309"></a>

<strong>6.</strong> 在各种大小的棋盘上构造骑士周游路线。

<a id="b310"></a>

<strong>7.</strong> 判断你在本组习题第 4 题中生成的各个图是否为平面图。若有可能，对其中每个非平面图求出其厚度。

<a id="b311"></a>

<strong>8.</strong> 判断你在本组习题第 4 题中生成的各个图是否连通。若某个图不连通，求其连通分量数。

<a id="b312"></a>

<strong>9.</strong> 随机生成有 10 个顶点的简单图，直到构造出一个有欧拉回路的图为止。给出这个图中的一条欧拉回路。

<a id="b313"></a>

<strong>10.</strong> 随机生成有 10 个顶点的简单图，直到构造出一个有哈密顿回路的图为止。给出这个图中的一条哈密顿回路。

<a id="b314"></a>

<strong>11.</strong> 求你在本组习题第 4 题中生成的各个图的色数。

<a id="b315"></a>

∗∗12. 一名旅行商要访问美国 50 个州的每一个州府，在城市之间乘飞机沿直线飞行。求他可以采用的最短路径。

<a id="b316"></a>

∗13. 对每个不超过 10 的正整数 <em>n</em>，生成一组随机简单图并判断每个图是否连通，以此估计随机生成的有 <em>n</em> 个顶点的简单图是连通图的概率。

<a id="b317"></a>

∗∗14. 研究 <em>K</em><sub>7</sub><sub>,</sub><sub>7</sub> 的交叉数究竟是 77、79 还是 81。已知它等于这 3 个数中的一个。

<a id="b318"></a>

## 写作项目

<a id="b319"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b320"></a>

<strong>1.</strong> 介绍图论的起源及其在 1900 年以前的发展。

<a id="b321"></a>

<strong>2.</strong> 讨论图论在生态系统研究中的应用。

<a id="b322"></a>

<strong>3.</strong> 讨论图论在社会学和心理学中的应用。

<a id="b323"></a>

<strong>4.</strong> 讨论通过研究万维网图的性质可以获得哪些认识。

<a id="b324"></a>

<strong>5.</strong> 解释表示网络（如社交网络、计算机网络、信息网络或生物网络）的图中的社群结构是什么。定义这类图中的社群，并说明在表示上述各类网络的图中，社群分别代表什么。

<a id="b325"></a>

<strong>6.</strong> 介绍几种用于检测第 5 题所列各类网络对应的图中社群的算法。

<a id="b326"></a>

<strong>7.</strong> 介绍给定图的顶点和边后，在纸上或显示屏上画出这个图的算法。为了使图的画法最有利于理解其性质，画图时需要考虑哪些因素？

<a id="b327"></a>

<strong>8.</strong> 说明如何借助图论，通过研究相关的社交网络和通信网络来揭示犯罪分子或恐怖分子的关系网。

<a id="b328"></a>

<strong>9.</strong> 用于输入、显示和操作图的软件工具应具备哪些功能？现有工具具备其中哪些功能？

<a id="b329"></a>

<strong>10.</strong> 介绍一些判断两个图是否同构的现有算法及其计算复杂度。目前已知效率最高的这类算法是什么？

<a id="b330"></a>

<strong>11.</strong> 什么是子图同构问题？它有哪些重要应用，包括在化学、生物信息学、电子电路设计和计算机视觉中的应用？

<a id="b331"></a>

<strong>12.</strong> 图挖掘是数据挖掘的一个重要领域。解释什么是图挖掘，并介绍图挖掘采用的一些基本技术。

<a id="b332"></a>

<strong>13.</strong> 描述如何利用欧拉路径帮助确定 DNA 序列。

<a id="b333"></a>

<strong>14.</strong> 定义德布鲁因序列，并讨论它们如何出现在应用中。说明如何利用欧拉回路构造德布鲁因序列。

<a id="b334"></a>

<strong>15.</strong> 描述中国邮递员问题，并说明如何解决这一问题。

<a id="b335"></a>

<strong>16.</strong> 介绍几种能保证图中存在哈密顿回路的不同条件。

<a id="b336"></a>

<strong>17.</strong> 介绍一些解决旅行商问题的策略和算法。

<a id="b337"></a>

<strong>18.</strong> 介绍几种判断一个图是否为平面图的不同算法。各算法的计算复杂度是多少？

<a id="b338"></a>

<strong>19.</strong> 在为超大规模集成电路（VLSI）建模时，有时把图嵌入一本书中，让顶点位于书脊上，边位于书页上。给出图的书厚度的定义，并求多种图的书厚度，包括 <em>n</em> = 3, 4, 5 和 6 时的 <em>K</em><sub><em>n</em></sub>。

<a id="b339"></a>

<strong>20.</strong> 讨论四色定理的历史。

<a id="b340"></a>

<strong>21.</strong> 说明计算机在四色定理的证明中发挥了什么作用。我们怎样才能确信依靠计算机得出的证明是正确的？

<a id="b341"></a>

<strong>22.</strong> 描述几种不同的图着色算法，并从两个方面比较这些算法，即它们能否得到所用颜色数最少的着色，以及它们的复杂度如何。

<a id="b342"></a>

<strong>23.</strong> 说明怎样在各种不同的模型中使用图的多重着色。

<a id="b343"></a>

<strong>24.</strong> 举例说明边着色的应用。

<a id="b344"></a>

<strong>25.</strong> 说明怎样运用随机图理论，以非构造性方法证明具有某些性质的图的存在性。
