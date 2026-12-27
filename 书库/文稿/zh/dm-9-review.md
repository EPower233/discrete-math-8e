# 第 9 章复习与项目

原版第 689–695 页 · [English](../en/dm-9-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 9 章　关键术语和结论、复习题](../../references/dm.pdf#page=587)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

从 <strong><em>A</em></strong> 到 <strong><em>B</em></strong> 的二元关系：<em>A</em> × <em>B</em> 的一个子集

<a id="b3"></a>

<strong><em>A</em></strong> 上的关系：从 <em>A</em> 到自身的二元关系（即 <em>A</em> × <em>A</em> 的一个子集）

<a id="b4"></a>

<strong><em>S</em></strong> <strong>◦</strong> <strong><em>R</em></strong>：<em>R</em> 和 <em>S</em> 的复合

<a id="b5"></a>

<strong><em>R</em></strong><sup><strong>−1</strong></sup>：<em>R</em> 的逆关系

<a id="b6"></a>

<strong><em>R</em></strong><sup><strong><em>n</em></strong></sup>：<em>R</em> 的 <em>n</em> 次幂

<a id="b7"></a>

自反性：对于 <em>A</em> 上的关系 <em>R</em>，若对所有 <em>a</em> ∈ <em>A</em> 都有 (<em>a, a</em>) ∈ <em>R</em>，则称该关系是自反的

<a id="b8"></a>

对称性：对于 <em>A</em> 上的关系 <em>R</em>，若只要 (<em>a, b</em>) ∈ <em>R</em> 就有 (<em>b, a</em>) ∈ <em>R</em>，则称该关系是对称的

<a id="b9"></a>

反对称性：对于 <em>A</em> 上的关系 <em>R</em>，若只要 (<em>a, b</em>) ∈ <em>R</em> 且 (<em>b, a</em>) ∈ <em>R</em> 就有 <em>a</em> = <em>b</em>，则称该关系是反对称的

<a id="b10"></a>

传递性：对于 <em>A</em> 上的关系 <em>R</em>，若由 (<em>a, b</em>) ∈ <em>R</em> 且 (<em>b, c</em>) ∈ <em>R</em> 可以推出 (<em>a, c</em>) ∈ <em>R</em>，则称该关系是传递的

<a id="b11"></a>

<strong><em>A</em></strong><sub><strong>1</strong></sub><strong><em>, A</em></strong><sub><strong>2</strong></sub><strong>,</strong> <strong>…</strong> <strong><em>, A</em></strong><sub><strong><em>n</em></strong></sub> 上的 <strong><em>n</em></strong> 元关系：<em>A</em><sub>1</sub>× <em>A</em><sub>2</sub> × ⋯ × <em>A</em><sub><em>n</em></sub> 的一个子集

<a id="b12"></a>

关系数据模型：用 <em>n</em> 元关系表示数据库的模型

<a id="b13"></a>

主键：<em>n</em> 元关系中的一个域，<em>n</em> 元组在该域上的值能唯一确定这个元组

<a id="b14"></a>

复合键：<em>n</em> 元关系中若干个域的笛卡儿积，<em>n</em> 元组在这些域上的值能唯一确定这个元组

<a id="b15"></a>

选择算子：从 <em>n</em> 元关系中选出满足指定条件的 <em>n</em> 元组的函数

<a id="b16"></a>

投影：通过删除字段从 <em>n</em> 元关系得到元数较小的关系的函数

<a id="b17"></a>

连接：将某些字段上取值相同的 <em>n</em> 元关系合并起来的函数

<a id="b18"></a>

项集：由若干项组成的集合

<a id="b19"></a>

项集的计数：作为该项集的超集的事务数

<a id="b20"></a>

频繁项集：出现频率大于或等于支持度阈值的项集

<a id="b21"></a>

项集的支持度：包含该项集的事务所占的比例

<a id="b22"></a>

关联规则：形如 <em>I</em> → <em>J</em> 的蕴含式，其中 <em>I</em> 和 <em>J</em> 是项集

<a id="b23"></a>

关联规则 <strong><em>I</em></strong> <strong>→</strong> <strong><em>J</em></strong> 的支持度：同时包含项集 <em>I</em> 和 <em>J</em> 的事务占全部事务的比例

<a id="b24"></a>

关联规则的置信度：已知 <em>I</em> 是某个事务的子集时，<em>J</em> 也是这个事务的子集的条件概率

<a id="b25"></a>

有向图：由称为顶点的元素组成的集合，以及这些元素的有序对组成的集合，这些有序对称为边

<a id="b26"></a>

环：形如 (<em>a, a</em>) 的边

<a id="b27"></a>

关系 <strong><em>R</em></strong> 关于性质 <strong>P</strong> 的闭包：若存在关系 <em>S</em>，它包含 <em>R</em>，具有性质 <strong>P</strong>，并且包含于任何包含 <em>R</em> 且具有性质 <strong>P</strong> 的关系中，则称其为该闭包

<a id="b28"></a>

有向图中的路径：边的序列 (<em>a, x</em><sub>1</sub>), (<em>x</em><sub>1</sub><em>, x</em><sub>2</sub>), …，(<em>x</em><sub><em>n</em></sub><sub>−2</sub><em>, x</em><sub><em>n</em></sub><sub>−1</sub>), (<em>x</em><sub><em>n</em></sub><sub>−1</sub><em>, b</em>)，其中每条边的终点都是序列中下一条边的起点

<a id="b29"></a>

有向图中的回路（或圈）：起点和终点相同的路径

<a id="b30"></a>

<strong><em>R</em></strong><sup><strong>∗</strong></sup>（连通关系）：由所有满足以下条件的有序对 (<em>a, b</em>) 组成的关系，即存在从 <em>a</em> 到 <em>b</em> 的路径

<a id="b31"></a>

等价关系：具有自反性、对称性和传递性的关系

<a id="b32"></a>

等价：设 <em>R</em> 是等价关系。若 aRb，则称 <em>a</em> 与 <em>b</em> 等价

<a id="b33"></a>

<strong>\[</strong><strong><em>a</em></strong><strong>\]</strong><sub><strong><em>R</em></strong></sub>（<strong><em>a</em></strong> 关于 <strong><em>R</em></strong> 的等价类）：<em>A</em> 中所有与 <em>a</em> 等价的元素组成的集合

<a id="b34"></a>

<strong>\[</strong><strong><em>a</em></strong><strong>\]</strong><sub><strong><em>m</em></strong></sub>（模 <strong><em>m</em></strong> 的同余类）：所有与 <em>a</em> 模 <em>m</em> 同余的整数构成的集合

<a id="b35"></a>

集合 <strong><em>S</em></strong> 的划分：由两两不相交且并集为 <em>S</em> 的非空子集组成的集合

<a id="b36"></a>

偏序关系：具有自反性、反对称性和传递性的关系

<a id="b37"></a>

偏序集 (<strong><em>S, R</em></strong>)：集合 <em>S</em> 与该集合上的偏序关系 <em>R</em> 所组成的有序对

<a id="b38"></a>

可比：若 <em>a</em> ≼ <em>b</em> 或 <em>b</em> ≼ <em>a</em>，则称偏序集 (<em>A,</em> ≼ ) 中的元素 <em>a</em> 和 <em>b</em> 可比

<a id="b39"></a>

不可比：偏序集中的元素不满足可比条件

<a id="b40"></a>

全序（或线性序）：每一对元素都可比的偏序关系

<a id="b41"></a>

全序集（或线性序集）：具有全序（或线性序）关系的偏序集

<a id="b42"></a>

良序集：满足以下条件的偏序集 (<em>S,</em> ≼ )，其中 ≼ 是全序，且 <em>S</em> 的每个非空子集都有最小元

<a id="b43"></a>

字典序：笛卡儿积或字符串集合上的一种偏序关系

<a id="b44"></a>

哈斯图：偏序集的一种图形表示，省去所有环和所有可由传递性得到的边，并用顶点的位置指明边的方向

<a id="b45"></a>

极大元：偏序集中的一个元素，在该偏序集中没有比它更大的元素

<a id="b46"></a>

极小元：偏序集中的一个元素，在该偏序集中没有比它更小的元素

<a id="b47"></a>

最大元：偏序集中的一个元素，它大于该偏序集中的其余每个元素

<a id="b48"></a>

最小元：偏序集中的一个元素，它小于该偏序集中的其余每个元素

<a id="b49"></a>

集合的上界：偏序集中的一个元素，它大于或等于所给子集中的每个元素

<a id="b50"></a>

集合的下界：偏序集中的一个元素，它小于或等于所给子集中的每个元素

<a id="b51"></a>

集合的最小上界：小于该集合的所有其他上界的上界

<a id="b52"></a>

集合的最大下界：大于该集合的所有其他下界的下界

<a id="b53"></a>

格：任意两个元素都有最大下界和最小上界的偏序集

<a id="b54"></a>

与偏序相容的全序：包含给定偏序关系的全序关系

<a id="b55"></a>

拓扑排序：构造一个与给定偏序相容的全序的过程

<a id="b56"></a>

结果

<a id="b57"></a>

集合 <em>A</em> 上的关系 <em>R</em> 的自反闭包等于 <em>R</em> ∪ Δ，其中 Δ = {(<em>a, a</em>) ∣ <em>a</em> ∈ <em>A</em>}。

<a id="b58"></a>

集合 <em>A</em> 上的关系 <em>R</em> 的对称闭包等于 <em>R</em> ∪ <em>R</em><sup>−1</sup>，其中 <em>R</em><sup>−1</sup> = {(<em>b, a</em>) ∣ (<em>a, b</em>) ∈ <em>R</em>}。

<a id="b59"></a>

一个关系的传递闭包等于由该关系得到的连通关系。

<a id="b60"></a>

求关系传递闭包的 Warshall 算法

<a id="b61"></a>

设 <em>R</em> 是等价关系。则下列三个命题等价：(1) <em>a R b</em>；(2) \[<em>a</em>\]<sub><em>R</em></sub> ∩ \[<em>b</em>\]<sub><em>R</em></sub> ≠ ∅；(3) \[<em>a</em>\]<sub><em>R</em></sub> = \[<em>b</em>\]<sub><em>R</em></sub>。

<a id="b62"></a>

集合 <em>A</em> 上一个等价关系的各个等价类构成 <em>A</em> 的一个划分。反过来，从任一划分都可以构造出一个等价关系，使其等价类恰好是这个划分中的各个子集。

<a id="b63"></a>

良序归纳原理

<a id="b64"></a>

拓扑排序算法

<a id="b65"></a>

## 复习题

<a id="b66"></a>

<strong>1. a)</strong> 什么是一个集合上的关系？

<a id="b67"></a>

<strong>b)</strong> 一个含 <em>n</em> 个元素的集合上有多少个关系？

<a id="b68"></a>

<strong>2. a)</strong> 什么是自反关系？

<a id="b69"></a>

<strong>b)</strong> 什么是对称关系？

<a id="b70"></a>

<strong>c)</strong> 什么是反对称关系？

<a id="b71"></a>

<strong>d)</strong> 什么是传递关系？

<a id="b72"></a>

<strong>3.</strong> 对下列每组条件，举出集合 {1, 2, 3, 4} 上一个满足这些条件的关系。

<a id="b73"></a>

<strong>a)</strong> 自反、对称，但不传递。

<a id="b74"></a>

<strong>b)</strong> 不自反，但对称且传递。

<a id="b75"></a>

<strong>c)</strong> 自反、反对称，但不传递。

<a id="b76"></a>

<strong>d)</strong> 自反、对称且传递。

<a id="b77"></a>

<strong>e)</strong> 自反、反对称且传递。

<a id="b78"></a>

<strong>4. a)</strong> 含 <em>n</em> 个元素的集合上有多少个自反关系？

<a id="b79"></a>

<strong>b)</strong> 含 <em>n</em> 个元素的集合上有多少个对称关系？

<a id="b80"></a>

<strong>c)</strong> 含 <em>n</em> 个元素的集合上有多少个反对称关系？

<a id="b81"></a>

<strong>5. a)</strong> 说明如何用 <em>n</em> 元关系表示一所大学的学生信息。

<a id="b82"></a>

<strong>b)</strong> 如何利用包含学生姓名、地址、电话号码、主修专业和平均学分绩点的 5 元关系，构造只含学生姓名、主修专业和平均学分绩点的 3 元关系？

<a id="b83"></a>

<strong>c)</strong> 一个 4 元关系包含学生姓名、地址、电话号码和主修专业，另一个 4 元关系包含学生姓名、学号、主修专业和学分数。如何将二者合并为一个 <em>n</em> 元关系？

<a id="b84"></a>

<strong>6. a)</strong> 说明如何用零一矩阵表示有限集上的关系。

<a id="b85"></a>

<strong>b)</strong> 说明如何根据表示某个关系的零一矩阵，判断该关系是否具有自反性、对称性和反对称性。

<a id="b86"></a>

<strong>7. a)</strong> 说明如何用有向图表示有限集上的关系。

<a id="b87"></a>

<strong>b)</strong> 说明如何根据表示某个关系的有向图，判断该关系是否具有自反性、对称性和反对称性。

<a id="b88"></a>

<strong>8. a)</strong> 给出关系的自反闭包和对称闭包的定义。

<a id="b89"></a>

<strong>b)</strong> 如何构造一个关系的自反闭包？

<a id="b90"></a>

<strong>c)</strong> 如何构造一个关系的对称闭包？

<a id="b91"></a>

<strong>d)</strong> 求集合 {1, 2, 3, 4} 上的关系 {(1, 2), (2, 3), (2, 4), (3, 1)} 的自反闭包和对称闭包。

<a id="b92"></a>

<strong>9. a)</strong> 给出关系的传递闭包的定义。

<a id="b93"></a>

<strong>b)</strong> 把所有满足 (<em>a, b</em>) 和 (<em>b, c</em>) 属于某个关系的有序对 (<em>a, c</em>) 加入该关系，就能得到它的传递闭包吗？

<a id="b94"></a>

<strong>c)</strong> 描述两种求关系的传递闭包的算法。

<a id="b95"></a>

<strong>d)</strong> 求关系 {(1,1), (1,3), (2,1), (2,3), (2,4), (3,2), (3,4), (4,1)} 的传递闭包。

<a id="b96"></a>

<strong>10. a)</strong> 给出等价关系的定义。

<a id="b97"></a>

<strong>b)</strong> 集合 {<em>a, b, c, d</em>} 上哪些关系是同时包含 (<em>a, b</em>) 和 (<em>b, d</em>) 的等价关系？

<a id="b98"></a>

<strong>11. a)</strong> 证明，对任意正整数 <em>m</em>，模 <em>m</em> 同余关系都是等价关系。

<a id="b99"></a>

<strong>b)</strong> 证明，关系 {(<em>a, b</em>) ∣ <em>a</em> ≡ ±<em>b</em> (mod 7)} 是整数集上的等价关系。

<a id="b100"></a>

<strong>12. a)</strong> 什么是等价关系的等价类？

<a id="b101"></a>

<strong>b)</strong> “模 5 同余”关系的等价类有哪些？

<a id="b102"></a>

<strong>c)</strong> 问题 11(b) 中等价关系的等价类有哪些？

<a id="b103"></a>

<strong>13.</strong> 说明一个集合上的等价关系与该集合的划分之间的联系。

<a id="b104"></a>

<strong>14. a)</strong> 给出偏序的定义。

<a id="b105"></a>

<strong>b)</strong> 证明，正整数集上的整除关系是偏序。

<a id="b106"></a>

<strong>15.</strong> 说明如何利用集合 <em>A</em><sub>1</sub> 和 <em>A</em><sub>2</sub> 上的偏序来定义集合 <em>A</em><sub>1</sub> × <em>A</em><sub>2</sub> 上的偏序。

<a id="b107"></a>

<strong>16. a)</strong> 说明如何构造有限集上的偏序的哈斯图。

<a id="b108"></a>

<strong>b)</strong> 画出集合 {2, 3, 5, 9, 12, 15, 18} 上整除关系的哈斯图。

<a id="b109"></a>

<strong>17. a)</strong> 给出偏序集的极大元和最大元的定义。

<a id="b110"></a>

<strong>b)</strong> 举出一个有 3 个极大元的偏序集。

<a id="b111"></a>

<strong>c)</strong> 举出一个有最大元的偏序集。

<a id="b112"></a>

<strong>18. a)</strong> 给出格的定义。

<a id="b113"></a>

<strong>b)</strong> 举出两个各含 5 个元素的偏序集，其中一个是格，另一个不是格。

<a id="b114"></a>

<strong>19. a)</strong> 证明，格的每个有限子集都有最大下界和最小上界。

> 校注　复习题 19(a) 中的“有限子集”应限于非空有限子集，与第 9.6 节练习 45 一致。若取空集，它的最小上界和最大下界分别要求整个格有最小元和最大元，一般的格未必具备这两个元素。

<a id="b115"></a>

<strong>b)</strong> 证明，每个只含有限个元素的格都有最小元和最大元。

<a id="b116"></a>

<strong>20. a)</strong> 给出良序集的定义。

<a id="b117"></a>

<strong>b)</strong> 描述一个算法，用来构造与给定偏序集相容的全序集。

<a id="b118"></a>

<strong>c)</strong> 某项目的各项任务一次只能做一项，每项任务都必须在其他一项或多项任务完成之后才能进行。说明怎样利用 (b) 中的算法为这些任务排序。

<a id="b119"></a>

## 补充练习

<a id="b120"></a>

<strong>1.</strong> 设 <em>S</em> 为所有由英文字母组成的字符串的集合。判断下列各关系具有自反性、反自反性、对称性、反对称性和传递性中的哪些性质。

[答案](dm-answers-9.md#b181)

<a id="b121"></a>

<strong>a)</strong> <em>R</em><sub>1</sub> = {(<em>a, b</em>) ∣ <em>a</em> 和 <em>b</em> 没有共同的字母}

<a id="b122"></a>

<strong>b)</strong> <em>R</em><sub>2</sub> = {(<em>a, b</em>) ∣ <em>a</em> 和 <em>b</em> 的长度不同}

<a id="b123"></a>

<strong>c)</strong> <em>R</em><sub>3</sub> = {(<em>a, b</em>) ∣ <em>a</em> 长于 <em>b</em>}

<a id="b124"></a>

<strong>2.</strong> 在集合 {<em>a, b, c, d</em>} 上构造满足下列各组条件的关系。

[题解](dm-sup-9-supp.md#b0)

<a id="b125"></a>

<strong>a)</strong> 自反、对称，但不传递。

<a id="b126"></a>

<strong>b)</strong> 反自反、对称且传递。

<a id="b127"></a>

<strong>c)</strong> 反自反、反对称，但不传递。

<a id="b128"></a>

<strong>d)</strong> 自反，既不对称也不反对称，且传递。

<a id="b129"></a>

<strong>e)</strong> 自反性、反自反性、对称性、反对称性和传递性都不具备。

<a id="b130"></a>

<strong>3.</strong> 在 <strong>Z</strong> × <strong>Z</strong> 上定义关系 <em>R</em>，规定 (<em>a, b</em>) <em>R</em> (<em>c, d</em>) 当且仅当 <em>a</em> + <em>d</em> = <em>b</em> + <em>c</em>。证明这是一个等价关系。

[答案](dm-answers-9.md#b182)

<a id="b131"></a>

<strong>4.</strong> 证明，反对称关系的子集也是反对称的。

[题解](dm-sup-9-supp.md#b3)

<a id="b132"></a>

<strong>5.</strong> 设 <em>R</em> 为集合 <em>A</em> 上的自反关系。证明 <em>R ⊆ R</em><sup>2</sup>。

[答案](dm-answers-9.md#b183)

<a id="b133"></a>

<strong>6.</strong> 设 <em>R</em><sub>1</sub> 和 <em>R</em><sub>2</sub> 是集合 <em>A</em> 上的自反关系。证明 <em>R</em><sub>1</sub> <em>⊕ R</em><sub>2</sub> 是反自反的。

[题解](dm-sup-9-supp.md#b4)

<a id="b134"></a>

<strong>7.</strong> 设 <em>R</em><sub>1</sub> 和 <em>R</em><sub>2</sub> 是集合 <em>A</em> 上的自反关系。<em>R</em><sub>1</sub> ∩ <em>R</em><sub>2</sub> 也具有自反性吗？<em>R</em><sub>1</sub> ∪ <em>R</em><sub>2</sub> 呢？

[答案](dm-answers-9.md#b184)

<a id="b135"></a>

<strong>8.</strong> 设 <em>R</em> 是集合 <em>A</em> 上的对称关系。$\overline{R}$ 也具有对称性吗？

[题解](dm-sup-9-supp.md#b5)

<a id="b136"></a>

<strong>9.</strong> 设 <em>R</em><sub>1</sub> 和 <em>R</em><sub>2</sub> 是对称关系。<em>R</em><sub>1</sub> ∩ <em>R</em><sub>2</sub> 也具有对称性吗？<em>R</em><sub>1</sub> ∪ <em>R</em><sub>2</sub> 呢？

[答案](dm-answers-9.md#b185)

<a id="b137"></a>

<strong>10.</strong> 若由 aRb 和 bRc 可推出 cRa，则称关系 <em>R</em> 是循环的。证明，<em>R</em> 既自反又循环当且仅当它是等价关系。

[题解](dm-sup-9-supp.md#b6)

<a id="b138"></a>

<strong>11.</strong> 证明，一个 <em>n</em> 元关系的主键，在该关系的任何一个保留此键作为字段的投影中仍是主键。

[答案](dm-answers-9.md#b186)

<a id="b139"></a>

<strong>12.</strong> 将一个 <em>n</em> 元关系与另一个关系连接，得到一个更大的关系，原关系的主键仍是新关系的主键吗？

[题解](dm-sup-9-supp.md#b7)

<a id="b140"></a>

<strong>13.</strong> 证明，一个关系的对称闭包的自反闭包等于它的自反闭包的对称闭包。

[答案](dm-answers-9.md#b187)

<a id="b141"></a>

<strong>14.</strong> 在全体数学家组成的集合上定义关系 <em>R</em>，该关系包含有序对 (<em>a, b</em>) 当且仅当 <em>a</em> 和 <em>b</em> 曾合作撰写并发表过数学论文。

[题解](dm-sup-9-supp.md#b8)

<a id="b142"></a>

<strong>a)</strong> 描述关系 <em>R</em><sup>2</sup>。

<a id="b143"></a>

<strong>b)</strong> 描述关系 <em>R</em><sup>∗</sup>。

<a id="b144"></a>

<strong>c)</strong> 如果一位数学家曾与著述颇丰的匈牙利数学家保罗·埃尔德什合写论文，他的埃尔德什数就是 1；如果他不曾与埃尔德什合写论文，却曾与埃尔德什的合作者合写论文，他的埃尔德什数就是 2；其余依此类推（埃尔德什本人的埃尔德什数为 0）。用 <em>R</em> 中的路径给出埃尔德什数的定义。

<a id="b145"></a>

<strong>15. a)</strong> 举例说明，一个关系的对称闭包的传递闭包未必等于其传递闭包的对称闭包。

[答案](dm-answers-9.md#b188)

<a id="b146"></a>

<strong>b)</strong> 不过，请证明，一个关系的对称闭包的传递闭包必定包含其传递闭包的对称闭包。

<a id="b147"></a>

<strong>16. a)</strong> 设 <em>S</em> 是某个计算机程序的子程序集合。定义关系 <em>R</em>，若子程序 <strong>P</strong> 在执行过程中调用子程序 <strong>Q</strong>，则 <strong>P</strong> <em>R</em> <strong>Q</strong>。描述 <em>R</em> 的传递闭包。

[题解](dm-sup-9-supp.md#b11)

<a id="b148"></a>

<strong>b)</strong> 对哪些子程序 <strong>P</strong>，(<strong>P</strong>, <strong>P</strong>) 属于 <em>R</em> 的传递闭包？

<a id="b149"></a>

<strong>c)</strong> 描述 <em>R</em> 的传递闭包的自反闭包。

<a id="b150"></a>

<strong>17.</strong> 设 <em>R</em> 和 <em>S</em> 是集合 <em>A</em> 上的关系，满足 <em>R ⊆ S</em>，且 <em>R</em> 和 <em>S</em> 关于性质 <strong>P</strong> 的闭包都存在。证明，<em>R</em> 关于 <strong>P</strong> 的闭包是 <em>S</em> 关于 <strong>P</strong> 的闭包的子集。

[答案](dm-answers-9.md#b189)

<a id="b151"></a>

<strong>18.</strong> 证明，两个关系的并的对称闭包等于它们各自的对称闭包的并。

[题解](dm-sup-9-supp.md#b15)

<a id="b152"></a>

∗19. 根据内部顶点的概念设计一个算法，求有向图中两个顶点之间最长路径的长度，或判定这两个顶点之间存在任意长的路径。

[答案](dm-answers-9.md#b190)

<a id="b153"></a>

<strong>20.</strong> 下列哪些关系是全体人组成的集合上的等价关系？

[题解](dm-sup-9-supp.md#b16)

<a id="b154"></a>

<strong>a)</strong> {(<em>x, y</em>) ∣ <em>x</em> 和 <em>y</em> 的星座相同}

<a id="b155"></a>

<strong>b)</strong> {(<em>x, y</em>) ∣ <em>x</em> 和 <em>y</em> 出生于同一年}

<a id="b156"></a>

<strong>c)</strong> {(<em>x, y</em>) ∣ <em>x</em> 和 <em>y</em> 曾到过同一座城市}

<a id="b157"></a>

∗21. 在含 5 个元素的集合上，恰有 3 个不同等价类的等价关系有多少个？

[答案](dm-answers-9.md#b192)

<a id="b158"></a>

<strong>22.</strong> 证明 {(<em>x, y</em>) ∣ <em>x</em> − <em>y</em> ∈ <strong>Q</strong>} 是实数集上的等价关系，其中 <strong>Q</strong> 表示有理数集。$[1],[\frac{1}{2}]$ 和 \[𝜋\] 分别是什么？

[题解](dm-sup-9-supp.md#b19)

<a id="b159"></a>

![PAUL ERDŐS (1913–1996)](../../assets/dm/p0692-photo01.png)

<a id="b160"></a>

> 由乔治·奇切里提供

<a id="b161"></a>

> 保罗·埃尔德什（1913–1996） 保罗·埃尔德什出生于匈牙利布达佩斯，父母都是中学数学教师。他是个神童，3 岁就能心算三位数乘法，4 岁时独自发现了负数。由于母亲不想让他接触传染病，他主要在家中接受教育。17 岁时，埃尔德什进入厄特沃什大学，4 年后毕业，获得数学博士学位。毕业后，他获得博士后研究金，在英国曼彻斯特度过了 4 年。1938 年，由于匈牙利政治形势严峻，犹太人的处境尤其困难，他前往美国。除 1954 年至 1962 年因麦卡锡时代的偏执风气而被禁止入境外，他有很长时间都在美国度过。他也曾在以色列住过相当长一段时间。埃尔德什对组合数学和数论作出了许多重要贡献。他最引以为豪的发现之一是给出了素数定理的初等证明（这里的初等是指没有使用复分析）。素数定理给出了不超过一个给定正整数的素数个数的估计值。他还参与了现代拉姆齐理论的发展。

<a id="b162"></a>

> 埃尔德什走遍世界各地，与其他数学家合作，参加学术会议，访问大学和研究实验室。他居无定所，几乎把全部身心都投入数学，从一位数学家的住处赶往另一位数学家的住处，见面就说：“我的大脑已经开工了。”埃尔德什独自或与人合作撰写了 1500 多篇论文，合作者超过 500 人。他的文章副本由著名的离散数学家罗恩·格雷厄姆保存。格雷厄姆与他有过广泛合作，还帮他料理了许多日常生活中的事务。

<a id="b163"></a>

> 埃尔德什为自己特别感兴趣的问题悬赏征解，奖金从 10 美元到 10,000 美元不等，数额视问题的难度而定。他一共支付了将近 4000 美元的奖金。埃尔德什有自己的一套独特用语，例如用“艾普西隆”指小孩，“老板”指女人，“奴隶”指男人，“被俘”指结婚，“解放”指离婚，“至高法西斯”指上帝，“萨姆”指美国，“乔”指苏联。尽管他对许多事物都很好奇，却把几乎全部精力都集中在数学研究上。他没有业余爱好，也没有全职工作。他终身未婚，看来也一直过着禁欲生活。埃尔德什十分慷慨，把从奖金、奖赏和津贴中得到的大部分钱都捐了出去，用于设立奖学金和资助有意义的事业。他出行时行李极少，也不喜欢拥有太多身外之物。

<a id="b164"></a>

<strong>23.</strong> 设 <em>P</em><sub>1</sub> = {<em>A</em><sub>1</sub><em>, A</em><sub>2</sub>, … <em>, A</em><sub><em>m</em></sub>} 和 <em>P</em><sub>2</sub> = {<em>B</em><sub>1</sub><em>, B</em><sub>2</sub>, … <em>, B</em><sub><em>n</em></sub>} 都是集合 <em>S</em> 的划分。证明所有形如 <em>A</em><sub><em>i</em></sub> ∩ <em>B</em><sub><em>j</em></sub> 的非空子集组成了 <em>S</em> 的一个划分，且这一划分既是 <em>P</em><sub>1</sub> 的细化，也是 <em>P</em><sub>2</sub> 的细化（见[第 9.5 节](dm-9-5.md)[习题 49](dm-9-5.md#b231) 前的说明）。

[答案](dm-answers-9.md#b193)

<a id="b165"></a>

∗24. 证明：对关系 <em>R</em> 先取自反闭包，再取对称闭包，最后取传递闭包，得到的是包含 <em>R</em> 的最小等价关系。

[题解](dm-sup-9-supp.md#b20)

<a id="b166"></a>

<strong>25.</strong> 设 <strong>R</strong>(<em>S</em>) 为集合 <em>S</em> 上的所有关系组成的集合。如下定义 <strong>R</strong>(<em>S</em>) 上的关系 ≼：若 <em>R</em><sub>1</sub> <em>⊆ R</em><sub>2</sub>，则 <em>R</em><sub>1</sub> ≼ <em>R</em><sub>2</sub>，其中 <em>R</em><sub>1</sub> 和 <em>R</em><sub>2</sub> 是 <em>S</em> 上的关系。证明 (<strong>R</strong>(<em>S</em>), ≼ ) 是偏序集。

[答案](dm-answers-9.md#b194)

<a id="b167"></a>

<strong>26.</strong> 设 <strong>P</strong>(<em>S</em>) 为集合 <em>S</em> 的所有划分组成的集合。如下定义 <strong>P</strong>(<em>S</em>) 上的关系 ≼：若 <em>P</em><sub>1</sub> 是 <em>P</em><sub>2</sub> 的一个细化（见[第 9.5 节](dm-9-5.md)[习题 49](dm-9-5.md#b231)），则 <em>P</em><sub>1</sub> ≼ <em>P</em><sub>2</sub>。证明 (<strong>P</strong>(<em>S</em>), ≼ ) 是偏序集。

[题解](dm-sup-9-supp.md#b21)

<a id="b168"></a>

<strong>27.</strong> 假设烹制一顿中餐所需的各项任务由这里的哈斯图表示，给出这些任务的执行顺序，安排做饭的各个步骤。

[答案](dm-answers-9.md#b195)

<a id="b169"></a>

![Figure · PDF 693](../../assets/dm/p0693-fig01.svg)

<a id="b170"></a>

若偏序集的一个子集中任意两个元素都可比，就称这个子集为链。若偏序集的一个子集中任意两个元素都不可比，就称这个子集为反链。

<a id="b171"></a>

<strong>28.</strong> 找出[第 9.6 节](dm-9-6.md)[习题 25](dm-9-6.md#b230)–[27](dm-9-6.md#b234) 所示各哈斯图对应的偏序集中的所有链。

[题解](dm-sup-9-supp.md#b22)

<a id="b172"></a>

<strong>29.</strong> 找出[第 9.6 节](dm-9-6.md)[习题 25](dm-9-6.md#b230)–[27](dm-9-6.md#b234) 所示各哈斯图对应的偏序集中的所有反链。

[答案](dm-answers-9.md#b196)

<a id="b173"></a>

<strong>30.</strong> 在[第 9.6 节](dm-9-6.md)[习题 32](dm-9-6.md#b240) 的哈斯图所对应的偏序集中，找出一条元素个数最多的反链。

[题解](dm-sup-9-supp.md#b25)

<a id="b174"></a>

<strong>31.</strong> 证明：有限偏序集 (<em>S,</em> ≼ ) 中的每条极大链都包含 <em>S</em> 的一个极小元。（极大链是指不包含于任何更大的链中的链。）

[答案](dm-answers-9.md#b197)

<a id="b175"></a>

∗∗32. 证明：每个有限偏序集都可以划分为 <em>k</em> 条链，其中 <em>k</em> 是该偏序集的反链所含元素个数的最大值。

[题解](dm-sup-9-supp.md#b26)

<a id="b176"></a>

∗33. 证明：在任意 <em>mn</em> + 1 个人中，或者可以列出一个由 <em>m</em> + 1 人组成的序列，使序列中除第 1 人外的每个人都是前一人的后代，或者可以找出 <em>n</em> + 1 个人，其中任何人都不是其余 <em>n</em> 人中任何一人的后代。\[提示：利用习题 32。\]

[答案](dm-answers-9.md#b198)

<a id="b177"></a>

假设 (<em>S,</em> ≼ ) 为良基偏序集。良基归纳原理指出，若 ∀<em>x</em>(∀<em>y</em>(<em>y ≺ x</em> → <em>P</em>(<em>y</em>)) → <em>P</em>(<em>x</em>))，则对所有 <em>x</em> ∈ <em>S</em>，<em>P</em>(<em>x</em>) 都为真。

<a id="b178"></a>

<strong>34.</strong> 证明良基归纳原理不需要单独的基础情形。也就是说，若 ∀<em>x</em>(∀<em>y</em>(<em>y ≺ x</em> → <em>P</em>(<em>y</em>)) → <em>P</em>(<em>x</em>))，则对 <em>S</em> 中的所有极小元 <em>u</em>，<em>P</em>(<em>u</em>) 都为真。

[题解](dm-sup-9-supp.md#b27)

<a id="b179"></a>

∗35. 证明良基归纳原理成立。

[答案](dm-answers-9.md#b199)

<a id="b180"></a>

集合 <em>A</em> 上的关系 <em>R</em> 若满足 <em>R</em> 是自反的、传递的，就称其为 <em>A</em> 上的拟序关系。

<a id="b181"></a>

<strong>36.</strong> 设 <em>R</em> 为从 <strong>Z</strong><sup>+</sup> 到 <strong>Z</strong><sup>+</sup> 的所有函数组成的集合上的关系，(<em>f, g</em>) 属于 <em>R</em> 当且仅当 <em>f</em> 为 <em>O</em>(<em>g</em>)。证明 <em>R</em> 是拟序关系。

[题解](dm-sup-9-supp.md#b28)

<a id="b182"></a>

<strong>37.</strong> 设 <em>R</em> 为集合 <em>A</em> 上的拟序关系。证明 <em>R</em> ∩ <em>R</em><sup>−1</sup> 是等价关系。

[答案](dm-answers-9.md#b200)

<a id="b183"></a>

∗38. 设 <em>R</em> 是拟序关系，<em>S</em> 是 <em>R</em> ∩ <em>R</em><sup>−1</sup> 的等价类所组成的集合上的关系，其定义如下：对于 <em>R</em> 的等价类 <em>C</em> 和 <em>D</em>，(<em>C, D</em>) 属于 <em>S</em> 当且仅当存在 <em>C</em> 中的元素 <em>c</em> 和 <em>D</em> 中的元素 <em>d</em>，使得 (<em>c, d</em>) 属于 <em>R</em>。证明 <em>S</em> 是偏序关系。

[题解](dm-sup-9-supp.md#b29)

<a id="b184"></a>

设 <em>L</em> 为格。分别用 <em>x</em> ∧ <em>y</em> = glb(<em>x, y</em>) 和 <em>x</em> ∨ <em>y</em> = lub(<em>x, y</em>) 定义交运算 (∧) 和并运算 (∨)。

<a id="b185"></a>

<strong>39.</strong> 证明对格 <em>L</em> 的任意元素 <em>x</em>, <em>y</em> 和 <em>z</em>，下列性质都成立。

[答案](dm-answers-9.md#b201)

<a id="b186"></a>

<strong>a)</strong> <em>x</em> ∧ <em>y</em> = <em>y</em> ∧ <em>x</em> 和 <em>x</em> ∨ <em>y</em> = <em>y</em> ∨ <em>x</em>（交换律）

<a id="b187"></a>

<strong>b)</strong> (<em>x</em> ∧ <em>y</em>) ∧ <em>z</em> = <em>x</em> ∧ (<em>y</em> ∧ <em>z</em>) 和 (<em>x</em> ∨ <em>y</em>) ∨ <em>z</em> = <em>x</em> ∨ (<em>y</em> ∨ <em>z</em>)（结合律）

<a id="b188"></a>

<strong>c)</strong> <em>x</em> ∧ (<em>x</em> ∨ <em>y</em>) = <em>x</em> 和 <em>x</em> ∨ (<em>x</em> ∧ <em>y</em>) = <em>x</em>（吸收律）

<a id="b189"></a>

<strong>d)</strong> <em>x</em> ∧ <em>x</em> = <em>x</em> 和 <em>x</em> ∨ <em>x</em> = <em>x</em>（幂等律）

<a id="b190"></a>

<strong>40.</strong> 证明：若 <em>x</em> 和 <em>y</em> 是格 <em>L</em> 的元素，则 <em>x</em> ∨ <em>y</em> = <em>y</em> 当且仅当 <em>x</em> ∧ <em>y</em> = <em>x</em>。

[题解](dm-sup-9-supp.md#b31)

<a id="b191"></a>

若格 <em>L</em> 既有上界（记为 1，对所有 <em>x</em> ∈ <em>L</em> 均有 <em>x</em> ≼ 1），又有下界（记为 0，对所有 <em>x</em> ∈ <em>L</em> 均有 0 ≼ <em>x</em>），就称这个格是有界的。

<a id="b192"></a>

<strong>41.</strong> 证明：若 <em>L</em> 是上界为 1、下界为 0 的有界格，则对所有元素 <em>x</em> ∈ <em>L</em>，下列性质都成立。

[答案](dm-answers-9.md#b202)

<a id="b193"></a>

<strong>a)</strong> <em>x</em> ∨ 1 = 1

<a id="b194"></a>

<strong>b)</strong> <em>x</em> ∧ 1 = <em>x</em>

<a id="b195"></a>

<strong>c)</strong> <em>x</em> ∨ 0 = <em>x</em>

<a id="b196"></a>

<strong>d)</strong> <em>x</em> ∧ 0 = 0

<a id="b197"></a>

<strong>42.</strong> 证明每个有限格都是有界的。

[题解](dm-sup-9-supp.md#b32)

<a id="b198"></a>

若对于 <em>L</em> 中的所有 <em>x</em>, <em>y</em> 和 <em>z</em> 都有 <em>x</em> ∨ (<em>y</em> ∧ <em>z</em>) = (<em>x</em> ∨ <em>y</em>) ∧ (<em>x</em> ∨ <em>z</em>) 和 <em>x</em> ∧ (<em>y</em> ∨ <em>z</em>) = (<em>x</em> ∧ <em>y</em>) ∨ (<em>x</em> ∧ <em>z</em>)，就称这个格为分配格。

<a id="b199"></a>

∗43. 举出一个不是分配格的格。

[答案](dm-answers-9.md#b203)

<a id="b200"></a>

<strong>44.</strong> 证明格 (<em>P</em>(<em>S</em>), ⊆) 是分配格，其中 <em>P</em>(<em>S</em>) 为有限集合 <em>S</em> 的幂集。

[题解](dm-sup-9-supp.md#b33)

<a id="b201"></a>

<strong>45.</strong> 格 (<strong>Z</strong><sup>+</sup>, ∣) 是分配格吗？

[答案](dm-answers-9.md#b204)

<a id="b202"></a>

设 <em>L</em> 为上界为 1、下界为 0 的有界格。若元素 <em>b</em> 满足 <em>a</em> ∨ <em>b</em> = 1 和 <em>a</em> ∧ <em>b</em> = 0，就称它为元素 <em>a</em> 的补元。若格中的每个元素都有补元，则称这个格为有补格。

<a id="b203"></a>

<strong>46.</strong> 举出一个有限格的例子，其中至少有一个元素有多个补元，且至少有一个元素没有补元。

[题解](dm-sup-9-supp.md#b34)

<a id="b204"></a>

<strong>47.</strong> 证明格 (<em>P</em>(<em>S</em>), ⊆) 是有补格，其中 <em>P</em>(<em>S</em>) 为有限集合 <em>S</em> 的幂集。

[答案](dm-answers-9.md#b205)

<a id="b205"></a>

∗48. 证明若 <em>L</em> 是有限分配格，则 <em>L</em> 中的每个元素至多有一个补元。

[题解](dm-sup-9-supp.md#b35)

<a id="b206"></a>

[第 1.8 节](dm-1-8.md)[例 12](dm-1-8.md#b82) 中介绍的吃饼干游戏 Chomp 可以推广到任意具有最小元 <em>a</em> 的有限偏序集 (<em>S,</em> ⪯) 上。在这个游戏中，每一步都要在 <em>S</em> 中选出一个元素 <em>x</em>，并从 <em>S</em> 中删去 <em>x</em> 以及所有大于它的元素。被迫选取最小元 <em>a</em> 的玩家输掉游戏。

<a id="b207"></a>

<strong>49.</strong> 证明：[第 1.8 节](dm-1-8.md)[例 12](dm-1-8.md#b82) 所描述的把饼干摆成 <em>m</em> × <em>n</em> 矩形方格阵列的 Chomp 游戏，与偏序集 (<em>S,</em> |) 上的 Chomp 游戏相同，其中 <em>S</em> 是所有能整除 <em>p</em><sup><em>m</em></sup><sup>−1</sup><em>q</em><sup><em>n</em></sup><sup>−1</sup> 的正整数所组成的集合，<em>p</em> 和 <em>q</em> 是不同的素数。

[答案](dm-answers-9.md#b206)

<a id="b208"></a>

<strong>50.</strong> 证明：若 (<em>S,</em> ⪯) 有最大元 <em>b</em>，则该偏序集上的 Chomp 游戏存在必胜策略。\[提示：推广[第 1.8 节](dm-1-8.md)[例 12](dm-1-8.md#b82) 的论证。\]

[题解](dm-sup-9-supp.md#b36)

<a id="b209"></a>

## 上机项目

<a id="b210"></a>

> 按下列输入和输出要求编写程序。

<a id="b211"></a>

<strong>1.</strong> 给定表示有限集合上的一个关系的矩阵，分别判断该关系是否具有自反性和反自反性。

<a id="b212"></a>

<strong>2.</strong> 给定表示有限集合上的一个关系的矩阵，分别判断该关系是否具有对称性和反对称性。

<a id="b213"></a>

<strong>3.</strong> 给定表示有限集合上的一个关系的矩阵，判断该关系是否具有传递性。

<a id="b214"></a>

<strong>4.</strong> 给定正整数 <em>n</em>，列出含 <em>n</em> 个元素的集合上的所有关系。

<a id="b215"></a>

∗5. 给定正整数 <em>n</em>，确定含 <em>n</em> 个元素的集合上的传递关系的个数。

<a id="b216"></a>

∗6. 给定正整数 <em>n</em>，确定含 <em>n</em> 个元素的集合上的等价关系的个数。

<a id="b217"></a>

∗7. 给定正整数 <em>n</em>，列出由最小的 <em>n</em> 个正整数组成的集合上的所有等价关系。

<a id="b218"></a>

<strong>8.</strong> 给定一个 <em>n</em> 元关系，求删去指定字段后该关系的投影。

<a id="b219"></a>

<strong>9.</strong> 给定一个 <em>m</em> 元关系、一个 <em>n</em> 元关系和一组公共字段，求这两个关系关于这些公共字段的连接。

<a id="b220"></a>

<strong>10.</strong> 给定表示有限集合上的一个关系的矩阵，求表示该关系的自反闭包的矩阵。

<a id="b221"></a>

<strong>11.</strong> 给定表示有限集合上的一个关系的矩阵，求表示该关系的对称闭包的矩阵。

<a id="b222"></a>

<strong>12.</strong> 给定表示有限集合上的一个关系的矩阵，通过计算该矩阵的各个布尔幂的并，求表示该关系的传递闭包的矩阵。

<a id="b223"></a>

<strong>13.</strong> 给定表示有限集合上的一个关系的矩阵，利用 Warshall 算法求表示该关系的传递闭包的矩阵。

<a id="b224"></a>

<strong>14.</strong> 给定表示有限集合上的一个关系的矩阵，求表示包含该关系的最小等价关系的矩阵。

<a id="b225"></a>

<strong>15.</strong> 给定有限集合上的一个偏序关系，利用拓扑排序求与之相容的一个全序关系。

<a id="b226"></a>

## 计算与探索

<a id="b227"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b228"></a>

<strong>1.</strong> 列出含 4 个元素的集合上所有不同的关系。

<a id="b229"></a>

<strong>2.</strong> 列出含 6 个元素的集合上所有既自反又对称的不同关系。

<a id="b230"></a>

<strong>3.</strong> 列出含 5 个元素的集合上所有既自反又传递的关系。

<a id="b231"></a>

∗4. 对所有满足 <em>n</em> ≤ 7 的正整数 <em>n</em>，确定含 <em>n</em> 个元素的集合上有多少个传递关系。

<a id="b232"></a>

<strong>5.</strong> 在一个至少含 20 个元素的集合上自选一个关系，求其传递闭包。既可选取与某个交通网络或通信网络中的直接连接相对应的关系，也可使用随机生成的关系。

<a id="b233"></a>

<strong>6.</strong> 对所有不超过 20 的正整数 <em>n</em>，计算含 <em>n</em> 个元素的集合上不同的等价关系的个数。

<a id="b234"></a>

<strong>7.</strong> 列出一个七元集上的所有等价关系。

<a id="b235"></a>

∗8. 列出一个五元集上的所有偏序。

<a id="b236"></a>

∗9. 列出一个五元集上的所有格。

<a id="b237"></a>

## 写作项目

<a id="b238"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b239"></a>

<strong>1.</strong> 讨论模糊关系的概念。模糊关系有哪些用途？

<a id="b240"></a>

<strong>2.</strong> 进一步介绍关系数据库的基本原理，讨论[第 9.2 节](dm-9-2.md)所述内容以外的知识。与其他类型的数据库相比，关系数据库的应用有多广泛？

<a id="b241"></a>

<strong>3.</strong> 说明如何用 Apriori 算法找出频繁项集和强关联规则。

<a id="b242"></a>

<strong>4.</strong> 详细介绍关联规则的一些应用。

<a id="b243"></a>

<strong>5.</strong> 查阅 Warshall 和 Roy 分别提出求传递闭包算法的原始论文（Roy 的论文用法语撰写）。讨论他们的方法。你认为，为什么会有不止一人独立发现我们现在所称的 Warshall 算法？

<a id="b244"></a>

<strong>6.</strong> 说明如何利用等价类，把有理数定义为整数对的等价类，以及如何按照这种思路定义有理数的基本算术运算。（见[第 9.5 节](dm-9-5.md)[练习 40](dm-9-5.md#b182)。）

<a id="b245"></a>

<strong>7.</strong> 说明赫尔穆特·哈斯如何使用我们现在所称的哈斯图。

<a id="b246"></a>

<strong>8.</strong> 介绍计算机操作系统中用来实施信息流策略的一些机制。

<a id="b247"></a>

<strong>9.</strong> 讨论如何使用计划评审技术（PERT）来安排大型复杂项目中的各项任务。PERT 的应用有多广泛？

<a id="b248"></a>

<strong>10.</strong> 讨论如何使用关键路径法（CPM）求完成一个项目所需的最短时间。CPM 的应用有多广泛？

<a id="b249"></a>

<strong>11.</strong> 讨论格中对偶性的概念。说明如何利用对偶性建立新的结论。

<a id="b250"></a>

<strong>12.</strong> 解释什么是模格。介绍模格的一些性质，并说明在研究射影几何时如何会遇到模格。
