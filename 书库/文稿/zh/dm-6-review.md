# 第 6 章复习与项目

原版第 485–491 页 · [English](../en/dm-6-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 6 章　关键术语和结论、复习题](../../references/dm.pdf#page=419)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

组合数学：研究物体排列方式的学科

<a id="b3"></a>

枚举：计算物体排列方式的数目

<a id="b4"></a>

树形图：由根、从根引出的分支以及从某些分支的端点引出的其他分支组成的图

<a id="b5"></a>

排列：集合中元素的一种有序安排

<a id="b6"></a>

<strong><em>r</em></strong>-排列：集合中 <em>r</em> 个元素的一种有序安排

<a id="b7"></a>

<strong><em>P</em></strong><strong>(</strong><strong><em>n,r</em></strong>)：含 <em>n</em> 个元素的集合的 <em>r</em>-排列数

<a id="b8"></a>

<strong><em>r</em></strong>-组合：从集合中选取 <em>r</em> 个元素的一种无序选取方式

<a id="b9"></a>

<strong><em>C</em></strong><strong>(</strong><strong><em>n,r</em></strong>)：含 <em>n</em> 个元素的集合的 <em>r</em>-组合数

<a id="b10"></a>

二项式系数 $\boldsymbol{\dbinom{n}{r}}$：也就是 <em>r</em>-组合数，

<a id="b11"></a>

其中集合含有 <em>n</em> 个元素

<a id="b12"></a>

组合证明：用计数论证代替代数运算来证明一个结论的方法

<a id="b13"></a>

帕斯卡三角形：二项式系数的一种表示法，三角形的第 <em>i</em> 行包含 $\binom{i}{j}$，其中 <em>j</em> = 0, 1, 2, … <em>, i</em>

<a id="b14"></a>

<strong><em>S</em></strong><strong>(</strong><strong><em>n, j</em></strong>)：第二类斯特林数，表示把 <em>n</em> 个可区分的物体放入 <em>j</em> 个不可区分的盒子且每盒非空的放法数

<a id="b15"></a>

结果

<a id="b16"></a>

计数的乘法法则：若一个过程由两项任务组成，则完成这个过程的方法数等于完成第一项任务的方法数乘以完成第一项任务后再完成第二项任务的方法数。

<a id="b17"></a>

集合的乘法法则：若干有限集的笛卡儿积的元素个数等于各集合的元素个数之积。

<a id="b18"></a>

计数的加法法则：若完成一项任务的方法分为互斥的两类，则完成这项任务的方法数等于这两类方法数之和。

<a id="b19"></a>

集合的加法法则：两两不交的有限集的并集的元素个数等于各集合的元素个数之和。

<a id="b20"></a>

计数的减法法则或集合的容斥原理：若完成一项任务的方法分为两类，分别有 <em>n</em><sub>1</sub> 种和 <em>n</em><sub>2</sub> 种，则完成这项任务的方法数等于 <em>n</em><sub>1</sub> + <em>n</em><sub>2</sub> 减去两类方法中共有的方法数。

<a id="b21"></a>

集合的减法法则或容斥原理：两个集合的并集的元素个数等于这两个集合的元素个数之和减去它们的交集的元素个数。

<a id="b22"></a>

计数的除法法则：若完成一项任务所采用的过程有 <em>n</em> 种执行方式，且对于完成任务的每种方法 <em>w</em>，这 <em>n</em> 种执行方式中恰有 <em>d</em> 种对应于方法 <em>w</em>，则完成这项任务有 <em>n</em>∕<em>d</em> 种方法。

<a id="b23"></a>

集合的除法法则：设有限集 <em>A</em> 是 <em>n</em> 个两两不交的子集的并集，每个子集有 <em>d</em> 个元素，则 <em>n</em> = |<em>A</em>|∕<em>d</em>。

<a id="b24"></a>

鸽巢原理：把多于 <em>k</em> 个物体放进 <em>k</em> 个盒子，必有一个盒子里有不止一个物体。

<a id="b25"></a>

广义鸽巢原理：把 <em>N</em> 个物体放进 <em>k</em> 个盒子，必有一个盒子里至少有 ⌈<em>N</em>∕<em>k</em>⌉ 个物体。

<a id="b26"></a>

$P(n,r)=\dfrac{n!}{(n-r)!}$

<a id="b27"></a>

$C(n,r)=\dbinom{n}{r}=\dfrac{n!}{r!(n-r)!}$

<a id="b28"></a>

帕斯卡恒等式：$\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$

<a id="b29"></a>

二项式定理：$(x+y)^{n}=\sum^{n}_{k=0}\binom{n}{k}x^{n-k}y^{k}$

<a id="b30"></a>

允许重复时，含 <em>n</em> 个元素的集合共有 <em>n</em><sup><em>r</em></sup> <em>r</em>-排列。

<a id="b31"></a>

允许重复时，含 <em>n</em> 个元素的集合共有 <em>C</em>(<em>n</em> + <em>r</em> − 1<em>, r</em>) <em>r</em>-组合。

<a id="b32"></a>

<em>n</em> 个物体分为 <em>k</em> 类，其中第 <em>i</em> 类有 <em>n</em><sub><em>i</em></sub> 个不可区分的物体（<em>i</em> = 1, 2, 3, … <em>, k</em>），则共有 <em>n</em>!∕(<em>n</em><sub>1</sub>! <em>n</em><sub>2</sub>! ⋯ <em>n</em><sub><em>k</em></sub>!) 个排列。

<a id="b33"></a>

生成集合 {1, 2, … <em>, n</em>} 的排列的算法

<a id="b34"></a>

## 复习题

<a id="b35"></a>

<strong>1.</strong> 说明如何用加法法则和乘法法则求长度不超过 10 的比特串的个数。

<a id="b36"></a>

<strong>2.</strong> 说明如何求长度不超过 10 且至少含有一个 0 的比特串的个数。

<a id="b37"></a>

<strong>3. a)</strong> 如何用乘法法则求从含 <em>m</em> 个元素的集合到含 <em>n</em> 个元素的集合的函数个数？

<a id="b38"></a>

<strong>b)</strong> 从含 5 个元素的集合到含 10 个元素的集合有多少个函数？

<a id="b39"></a>

<strong>c)</strong> 如何用乘法法则求从含 <em>m</em> 个元素的集合到含 <em>n</em> 个元素的集合的单射个数？

<a id="b40"></a>

<strong>d)</strong> 从含 5 个元素的集合到含 10 个元素的集合有多少个单射？

<a id="b41"></a>

<strong>e)</strong> 从含 5 个元素的集合到含 10 个元素的集合有多少个满射？

<a id="b42"></a>

<strong>4.</strong> 两支球队进行系列赛，先赢 4 场的球队获胜。如何求这种系列赛可能出现的结果数？

<a id="b43"></a>

<strong>5.</strong> 如何求以 101 开头或以 010 结尾的长度为 10 的比特串的个数？

<a id="b44"></a>

<strong>6. a)</strong> 叙述鸽巢原理。

<a id="b45"></a>

<strong>b)</strong> 说明如何用鸽巢原理证明，在任意 11 个整数中，至少有 2 个数的末位数字相同。

<a id="b46"></a>

<strong>7. a)</strong> 叙述广义鸽巢原理。

<a id="b47"></a>

<strong>b)</strong> 说明如何用广义鸽巢原理证明，在任意 91 个整数中，至少有 10 个数的末位数字相同。

<a id="b48"></a>

<strong>8. a)</strong> 含有 <em>n</em> 个元素的集合的 <em>r</em> 组合与 <em>r</em> 排列有什么区别？

<a id="b49"></a>

<strong>b)</strong> 推导一个等式，表明含有 <em>n</em> 个元素的集合的 <em>r</em> 组合数与 <em>r</em> 排列数之间的关系。

<a id="b50"></a>

<strong>c)</strong> 从一个有 25 名学生的班级中选出 6 人担任委员会成员，有多少种方法？

<a id="b51"></a>

<strong>d)</strong> 从一个有 25 名学生的班级中选出 6 人分别担任委员会的 6 个不同的领导职务，有多少种方法？

<a id="b52"></a>

<strong>9. a)</strong> 什么是帕斯卡三角形？

<a id="b53"></a>

<strong>b)</strong> 如何从帕斯卡三角形的上一行得到下一行？

<a id="b54"></a>

<strong>10.</strong> 什么是恒等式的组合证明？这种证明与代数证明有何不同？

<a id="b55"></a>

<strong>11.</strong> 说明如何用组合论证证明帕斯卡恒等式。

<a id="b56"></a>

<strong>12. a)</strong> 叙述二项式定理。

<a id="b57"></a>

<strong>b)</strong> 说明如何用组合论证证明二项式定理。

<a id="b58"></a>

<strong>c)</strong> 求 (2<em>x</em> + 5<em>y</em>)<sup>201</sup> 的展开式中 <em>x</em><sup>100</sup><em>y</em><sup>101</sup> 的系数。

<a id="b59"></a>

<strong>13. a)</strong> 说明在允许重复且不考虑顺序时，如何推导从 <em>n</em> 个物体中选取 <em>r</em> 个物体的方法数公式。

<a id="b60"></a>

<strong>b)</strong> 从 5 类不同的物体中选取一打物体，同类物体不可区分，有多少种选法？

<a id="b61"></a>

<strong>c)</strong> 若第 1 类物体至少要选 3 个，从这 5 类物体中选取一打物体有多少种选法？

<a id="b62"></a>

<strong>d)</strong> 若第 1 类物体至多能选 4 个，从这 5 类物体中选取一打物体有多少种选法？

<a id="b63"></a>

<strong>e)</strong> 若第 1 类物体至少要选 2 个，而第 2 类物体至多能选 3 个，从这 5 类物体中选取一打物体有多少种选法？

<a id="b64"></a>

<strong>14. a)</strong> 设 <em>n</em> 和 <em>r</em> 为正整数。解释为什么方程 <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + ⋯ + <em>x</em><sub><em>n</em></sub> = <em>r</em>

<a id="b65"></a>

（其中对 <em>i</em> = 1, 2, 3, … <em>, n</em>，<em>x</em><sub><em>i</em></sub> 均为非负整数）的解的个数等于含有 <em>n</em> 个元素的集合的 <em>r</em> 组合数。

> 校注　复习题 14(a) 漏了“允许重复”。每个 xᵢ 表示第 i 个元素入选的次数，可以大于 1，因此这里指的是允许重复的 r 组合。

<a id="b66"></a>

<strong>b)</strong> 方程 <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + <em>x</em><sub>3</sub> + <em>x</em><sub>4</sub> = 17 有多少个非负整数解？

<a id="b67"></a>

<strong>c)</strong> 第 (b) 问中的方程有多少个正整数解？

<a id="b68"></a>

<strong>15. a)</strong> 推导分属 <em>k</em> 个不同类别的 <em>n</em> 个物体的排列数公式，其中第 1 类有 <em>n</em><sub>1</sub> 个不可区分的物体，第 2 类有 <em>n</em><sub>2</sub> 个不可区分的物体，…，第 <em>k</em> 类有 <em>n</em><sub><em>k</em></sub> 个不可区分的物体。

<a id="b69"></a>

<strong>b)</strong> 单词 INDISCREETNESS 中的字母有多少种排列方法？

<a id="b70"></a>

<strong>16.</strong> 描述一种算法，生成由最小的 <em>n</em> 个正整数组成的集合的所有排列。

<a id="b71"></a>

<strong>17. a)</strong> 从一副标准的 52 张扑克牌中给 6 位玩家每人发 5 张牌，有多少种发法？

<a id="b72"></a>

<strong>b)</strong> 将 <em>n</em> 个可区分的物体分配到 <em>k</em> 个可区分的盒子中，使得第 <em>i</em> 个盒子中放入 <em>n</em><sub><em>i</em></sub> 个物体，有多少种分配方法？

<a id="b73"></a>

<strong>18.</strong> 描述一种算法，生成由最小的 <em>n</em> 个正整数组成的集合的所有组合。

<a id="b74"></a>

## 补充练习

<a id="b75"></a>

<strong>1.</strong> 在下列情形下，从 10 个不同的物品中选出 6 个物品各有多少种方法？

[答案](dm-answers-6.md#b167)

<a id="b76"></a>

<strong>a)</strong> 选取时考虑顺序，且不允许重复。

<a id="b77"></a>

<strong>b)</strong> 选取时考虑顺序，且允许重复。

<a id="b78"></a>

<strong>c)</strong> 选取时不考虑顺序，且不允许重复。

<a id="b79"></a>

<strong>d)</strong> 选取时不考虑顺序，且允许重复。

<a id="b80"></a>

<strong>2.</strong> 在下列情形下，从 6 个不同的物品中选出 10 个物品各有多少种方法？

[题解](dm-sup-6-supp.md#b0)

<a id="b81"></a>

<strong>a)</strong> 选取时考虑顺序，且不允许重复。

<a id="b82"></a>

<strong>b)</strong> 选取时考虑顺序，且允许重复。

<a id="b83"></a>

<strong>c)</strong> 选取时不考虑顺序，且不允许重复。

<a id="b84"></a>

<strong>d)</strong> 选取时不考虑顺序，且允许重复。

<a id="b85"></a>

<strong>3.</strong> 一份试卷有 100 道判断题。如果可以留空不答，学生共有多少种不同的答题方式？

[答案](dm-answers-6.md#b168)

<a id="b86"></a>

<strong>4.</strong> 长度为 10 的串中，有多少个以 000 开头或以 1111 结尾？

[题解](dm-sup-6-supp.md#b3)

<a id="b87"></a>

<strong>5.</strong> 在字母表 {<em>a, b, c</em>} 上长度为 10 的比特串中，有多少个恰含 3 个 <em>a</em> 或恰含 4 个 <em>b</em>？

> 校注　补充练习 5 给出的字母表 {a, b, c} 含有三个字符，题中的“比特串”应读作“字符串”。

[答案](dm-answers-6.md#b169)

<a id="b88"></a>

<strong>6.</strong> 某校园电话系统的内线电话号码由 5 位数字组成，首位数字不能为 0。这个系统可以分配多少个不同的号码？

[题解](dm-sup-6-supp.md#b4)

<a id="b89"></a>

<strong>7.</strong> 一家冰淇淋店有 28 种口味的冰淇淋、8 种不同的酱汁和 12 种配料。

[答案](dm-answers-6.md#b170)

<a id="b90"></a>

<strong>a)</strong> 一份冰淇淋有 3 球，每种口味可以重复选取，不考虑各球的顺序。这样的冰淇淋有多少种不同的搭配？

<a id="b91"></a>

<strong>b)</strong> 若一份小杯圣代含有 1 球冰淇淋、1 种酱汁和 1 种配料，共有多少种不同的小杯圣代？

<a id="b92"></a>

<strong>c)</strong> 一份大杯圣代含有 3 球冰淇淋、2 种酱汁和 3 种配料。冰淇淋的口味可以重复，不考虑各球的顺序。每种酱汁只能用一次，不考虑酱汁的顺序。每种配料也只能用一次，不考虑配料的顺序。共有多少种不同的大杯圣代？

<a id="b93"></a>

<strong>8.</strong> 小于 1000 的正整数中，有多少个

[题解](dm-sup-6-supp.md#b5)

<a id="b94"></a>

<strong>a)</strong> 恰有 3 位十进制数字？

<a id="b95"></a>

<strong>b)</strong> 十进制位数为奇数？

<a id="b96"></a>

<strong>c)</strong> 至少有一位十进制数字为 9？

<a id="b97"></a>

<strong>d)</strong> 十进制数字中没有奇数？

<a id="b98"></a>

<strong>e)</strong> 有连续两位十进制数字都是 5？

<a id="b99"></a>

<strong>f)</strong> 是回文数（即顺读和倒读都一样的数）？

<a id="b100"></a>

<strong>9.</strong> 用十进制记法写出从 1 到 1000 的所有数时，下列各个数字分别用了多少次？

[答案](dm-answers-6.md#b171)

<a id="b101"></a>

<strong>a)</strong> 0

<a id="b102"></a>

<strong>b)</strong> 1

<a id="b103"></a>

<strong>c)</strong> 2

<a id="b104"></a>

<strong>d)</strong> 9

<a id="b105"></a>

<strong>10.</strong> 黄道十二宫共有 12 个星座。至少需要多少人，才能保证其中至少有 6 人的星座相同？

[题解](dm-sup-6-supp.md#b11)

<a id="b106"></a>

<strong>11.</strong> 一家幸运饼干公司制作了 213 种不同的签语。一名学生在一家餐馆用餐，该餐馆使用这家公司的签语，每位顾客在餐后都会得到一块幸运饼干。这名学生在该餐馆最多可以用餐多少次而没有 4 次得到相同的签语？

[答案](dm-answers-6.md#b172)

<a id="b107"></a>

<strong>12.</strong> 至少需要多少人，才能保证其中至少有 2 人出生的月份相同，且出生在一周中的同一天（年份可以不同）？

[题解](dm-sup-6-supp.md#b12)

<a id="b108"></a>

<strong>13.</strong> 证明：任给一个由 10 个不超过 50 的正整数组成的集合，其中至少存在 2 个不同的五元子集，它们的元素之和相同。

[答案](dm-answers-6.md#b173)

<a id="b109"></a>

<strong>14.</strong> 每包棒球卡中有 20 张卡片。如果共有 550 种不同的卡片，至少要买多少包才能保证其中有 2 张完全相同的卡片？

[题解](dm-sup-6-supp.md#b13)

<a id="b110"></a>

<strong>15. a)</strong> 从一副标准的 52 张扑克牌中至少要选多少张，才能保证选到 4 张 A 中的至少 2 张？

[答案](dm-answers-6.md#b174)

<a id="b111"></a>

<strong>b)</strong> 从一副标准的 52 张扑克牌中至少要选多少张，才能保证选到 4 张 A 中的至少 2 张，且至少选到 13 种点数中的 2 种？

<a id="b112"></a>

<strong>c)</strong> 从一副标准的 52 张扑克牌中至少要选多少张，才能保证至少有 2 张牌的点数相同？

<a id="b113"></a>

<strong>d)</strong> 从一副标准的 52 张扑克牌中至少要选多少张，才能保证有 2 种不同的点数各至少选到 2 张？

<a id="b114"></a>

∗16. 证明：在任意一个由 <em>n</em> + 1 个不超过 2<em>n</em> 的正整数组成的集合中，必有 2 个数互素。

[题解](dm-sup-6-supp.md#b14)

<a id="b115"></a>

∗17. 证明：在含有 <em>m</em> 个整数的序列中，存在一段由一个或多个连续项组成的子序列，其和能被 <em>m</em> 整除。

[答案](dm-answers-6.md#b175)

<a id="b116"></a>

<strong>18.</strong> 证明：在边长为 2 的正方形内部任取 5 个点，其中至少有 2 个点的距离不超过 $\sqrt{2}$。

[题解](dm-sup-6-supp.md#b15)

<a id="b117"></a>

<strong>19.</strong> 证明：有理数的十进制展开从某一位起必然循环。

[答案](dm-answers-6.md#b176)

<a id="b118"></a>

<strong>20.</strong> 一种计算机蠕虫通过带有该蠕虫的电子邮件感染一台个人计算机后，就会向它在这台计算机的电子邮箱中找到的 100 个电子邮件地址各发送一份自身的副本。在带有蠕虫的邮件被转发 5 次所需的时间内，最初的这台计算机最多能使多少台不同的计算机受到感染？

[题解](dm-sup-6-supp.md#b16)

<a id="b119"></a>

<strong>21.</strong> 在下列情形下，从 20 种甜甜圈中选出一打各有多少种方法？

[答案](dm-answers-6.md#b177)

<a id="b120"></a>

<strong>a)</strong> 所选甜甜圈的品种两两不同。

<a id="b121"></a>

<strong>b)</strong> 所有甜甜圈的品种都相同。

<a id="b122"></a>

<strong>c)</strong> 没有任何限制。

<a id="b123"></a>

<strong>d)</strong> 选出的一打甜甜圈至少包含 2 个品种。

<a id="b124"></a>

<strong>e)</strong> 必须至少选 6 个蓝莓馅甜甜圈。

<a id="b125"></a>

<strong>f)</strong> 至多可选 6 个蓝莓馅甜甜圈。

<a id="b126"></a>

<strong>22.</strong> 在下列条件下求 <em>n</em>。

[题解](dm-sup-6-supp.md#b17)

<a id="b127"></a>

<strong>a)</strong> <em>P</em>(<em>n,</em> 2) = 110.

<a id="b128"></a>

<strong>b)</strong> <em>P</em>(<em>n, n</em>) = 5040.

<a id="b129"></a>

<strong>c)</strong> <em>P</em>(<em>n,</em> 4) = 12<em>P</em>(<em>n,</em> 2).

<a id="b130"></a>

<strong>23.</strong> 在下列条件下求 <em>n</em>。

[答案](dm-answers-6.md#b178)

<a id="b131"></a>

<strong>a)</strong> <em>C</em>(<em>n,</em> 2) = 45.

<a id="b132"></a>

<strong>b)</strong> <em>C</em>(<em>n,</em> 3) = <em>P</em>(<em>n,</em> 2).

<a id="b133"></a>

<strong>c)</strong> <em>C</em>(<em>n,</em> 5) = <em>C</em>(<em>n,</em> 2).

<a id="b134"></a>

<strong>24.</strong> 证明：若 <em>n</em> 和 <em>r</em> 为非负整数且 <em>n</em> ≥ <em>r</em>，则 <em>P</em>(<em>n</em> + 1<em>, r</em>) = <em>P</em>(<em>n, r</em>)(<em>n</em> + 1)∕(<em>n</em> + 1 − <em>r</em>)。

[题解](dm-sup-6-supp.md#b20)

<a id="b135"></a>

∗25. 假设 <em>S</em> 是含有 <em>n</em> 个元素的集合。满足下列条件的有序对 (<em>A, B</em>) 有多少个：<em>A</em> 和 <em>B</em> 都是 <em>S</em> 的子集，且 <em>A ⊆ B</em>？\[提示：证明 <em>S</em> 的每个元素都属于 <em>A</em>, <em>B</em> − <em>A</em> 或 <em>S</em> − <em>B</em>。\]

[答案](dm-answers-6.md#b179)

<a id="b136"></a>

<strong>26.</strong> 在一个集合的含偶数个元素的子集与含奇数个元素的子集之间建立对应，给出[第 6.4 节](dm-6-4.md)[推论 2](dm-6-4.md#b41) 的组合证明。\[提示：取该集合中的一个元素 <em>a</em>。若子集中还没有 <em>a</em>，就将它加入，若已经有了，就将它去掉，以此建立对应。\]

[题解](dm-sup-6-supp.md#b21)

<a id="b137"></a>

<strong>27.</strong> 设 <em>n</em> 和 <em>r</em> 是满足 1 ≤ <em>r &lt; n</em> 的整数。证明

[答案](dm-answers-6.md#b180)

<a id="b138"></a>

<em>C</em>(<em>n, r</em> − 1) = <em>C</em>(<em>n</em> + 2<em>, r</em> + 1) − 2<em>C</em>(<em>n</em> + 1<em>, r</em> + 1) + <em>C</em>(<em>n, r</em> + 1)<em>.</em>

<a id="b139"></a>

<strong>28.</strong> 用数学归纳法证明，只要 <em>n</em> 是大于 1 的整数，就有 $\sum^{n}_{j=2}C(j,2)=$ <em>C</em>(<em>n</em> + 1, 3)。

[题解](dm-sup-6-supp.md#b22)

<a id="b140"></a>

<strong>29.</strong> 证明：若 <em>n</em> 是整数，则

[答案](dm-answers-6.md#b181)

<a id="b141"></a>

$\sum\limits^{n}_{k=0}3^{k}\dbinom{n}{k}=4^{n}$<em>.</em>

<a id="b142"></a>

<strong>30.</strong> 证明：若 <em>n</em> 是满足 <em>n</em> ≥ 2 的整数，则 $\sum^{n-1}_{i=1}\sum^{n}_{j=i+1}1=\binom{n}{2}$。

[题解](dm-sup-6-supp.md#b25)

<a id="b143"></a>

<strong>31.</strong> 证明，若 <em>n</em> 是满足 <em>n</em> ≥ 3 的整数，则 $\textstyle\sum_{i=1}^{n-2}\sum_{j=i+1}^{n-1}\sum_{k=j+1}^n1=\binom n3$。

[答案](dm-answers-6.md#b182)

<a id="b144"></a>

<strong>32.</strong> 本题将推导前 <em>n</em> 个正整数的平方和公式。我们将用两种方法计算三元组 (<em>i, j, k</em>) 的个数，其中 <em>i</em>, <em>j</em> 和 <em>k</em> 是满足 0 ≤ <em>i &lt; k</em>, 0 ≤ <em>j &lt; k</em> 和 1 ≤ <em>k</em> ≤ <em>n</em> 的整数。

[题解](dm-sup-6-supp.md#b26)

<a id="b145"></a>

<strong>a)</strong> 证明，当 <em>k</em> 固定时，这样的三元组有 <em>k</em><sup>2</sup> 个。由此推出这样的三元组共有 $\sum^{n}_{k=1}k^{2}$ 个。

<a id="b146"></a>

<strong>b)</strong> 证明，满足 0 ≤ <em>i &lt; j &lt; k</em> 的这类三元组和满足 0 ≤ <em>j &lt; i &lt; k</em> 的这类三元组各有 <em>C</em>(<em>n</em> + 1, 3) 个。

<a id="b147"></a>

<strong>c)</strong> 证明，满足 0 ≤ <em>i</em> = <em>j &lt;</em> <em>k</em> 的这类三元组有 <em>C</em>(<em>n</em> + 1, 2) 个。

<a id="b148"></a>

<strong>d)</strong> 综合 (a)、(b) 和 (c) 的结果，推出

<a id="b149"></a>

$\displaystyle\sum_{k=1}^n k^2=2C(n+1,3)+C(n+1,2)$

<a id="b150"></a>

= <em>n</em>(<em>n</em> + 1)(2<em>n</em> + 1)∕6<em>.</em>

<a id="b151"></a>

∗33. 在长度为 <em>n</em>（<em>n</em> ≥ 4）的比特串中，01 恰好出现两次的有多少个？

[答案](dm-answers-6.md#b183)

<a id="b152"></a>

<strong>34.</strong> 设 <em>S</em> 是一个集合，<em>A</em><sub>1</sub><em>, A</em><sub>2</sub>, … <em>, A</em><sub><em>n</em></sub> 是它的一族子集，每个子集含 <em>d</em> 个元素，其中 <em>d</em> ≥ 2。若能给 <em>S</em> 的每个元素涂上两种不同颜色中的一种，使每个子集 <em>A</em><sub><em>i</em></sub> 都含有这两种颜色的元素，就称这个子集族是 2-可着色的。设 <em>m</em>(<em>d</em>) 是满足下述条件的最大整数：只要集合族中的集合少于 <em>m</em>(<em>d</em>) 个，且每个集合都含 <em>d</em> 个元素，那么这个集合族就是 2-可着色的。

[题解](dm-sup-6-supp.md#b30)

<a id="b153"></a>

<strong>a)</strong> 设集合 <em>S</em> 有 2<em>d</em> − 1 个元素。证明，由它的所有 <em>d</em> 元子集组成的集合族不是 2-可着色的。

<a id="b154"></a>

<strong>b)</strong> 证明 <em>m</em>(2) = 3。∗∗c) 证明 <em>m</em>(3) = 7。\[提示：证明集合族 {1, 3, 5}, {1, 2, 6}, {1, 4, 7}, {2, 3, 4}, {2, 5, 7}、{3, 6, 7}, {4, 5, 6} 不是 2-可着色的。再证明，由 6 个三元集组成的任何集合族都是 2-可着色的。\]

<a id="b155"></a>

<strong>35.</strong> 一位教授为离散数学考试编写了 20 道单选题，每题的备选答案为 <em>a</em>, <em>b</em>, <em>c</em> 或 <em>d</em>。若答案为 <em>a</em>, <em>b</em>, <em>c</em> 和 <em>d</em> 的题目分别有 8、3、4 和 5 道，且题目可任意排序，则标准答案表可能有多少种？

[答案](dm-answers-6.md#b184)

<a id="b156"></a>

<strong>36.</strong> 8 个人围坐在一张圆桌旁，若一种坐法经旋转可得到另一种坐法就视二者相同，共有多少种不同的坐法？

[题解](dm-sup-6-supp.md#b33)

<a id="b157"></a>

<strong>37.</strong> 把 24 名学生分配给 5 名指导教师，有多少种分配方法？

[答案](dm-answers-6.md#b185)

<a id="b158"></a>

<strong>38.</strong> 一蒲式耳苹果中有 20 个蛇果、20 个麦金托什苹果和 20 个青苹，同一品种的苹果不可区分。从中选出一打苹果，要求每种至少选 3 个，有多少种选法？

[题解](dm-sup-6-supp.md#b34)

<a id="b159"></a>

<strong>39.</strong> 方程 <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + <em>x</em><sub>3</sub> = 17 有多少个解？其中 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub> 和 <em>x</em><sub>3</sub> 是满足下列条件的非负整数。

[答案](dm-answers-6.md#b186)

<a id="b160"></a>

<strong>a)</strong> <em>x</em><sub>1</sub> <em>&gt;</em> 1, <em>x</em><sub>2</sub> <em>&gt;</em> 2，且 <em>x</em><sub>3</sub> <em>&gt;</em> 3。

<a id="b161"></a>

<strong>b)</strong> <em>x</em><sub>1</sub> <em>&lt;</em> 6 且 <em>x</em><sub>3</sub> <em>&gt;</em> 5。

<a id="b162"></a>

<strong>c)</strong> <em>x</em><sub>1</sub> <em>&lt;</em> 4, <em>x</em><sub>2</sub> <em>&lt;</em> 3，且 <em>x</em><sub>3</sub> <em>&gt;</em> 5。

<a id="b163"></a>

<strong>40. a)</strong> 用完单词 PEPPERCORN 中的全部字母，能组成多少个不同的字符串？

[题解](dm-sup-6-supp.md#b35)

<a id="b164"></a>

<strong>b)</strong> 其中有多少个字符串以字母 <em>P</em> 开头并以该字母结尾？

<a id="b165"></a>

<strong>c)</strong> 其中有多少个字符串的 3 个字母 <em>P</em> 连在一起？

<a id="b166"></a>

<strong>41.</strong> 一个含 10 个元素的集合有多少个子集满足下列条件？

[答案](dm-answers-6.md#b187)

<a id="b167"></a>

<strong>a)</strong> 元素少于 5 个。

<a id="b168"></a>

<strong>b)</strong> 元素多于 7 个。

<a id="b169"></a>

<strong>c)</strong> 元素个数为奇数。

<a id="b170"></a>

<strong>42.</strong> 一起肇事逃逸事故的目击者告诉警方，肇事车辆的车牌号由 3 个字母后接 3 个数字组成，以字母 AS 开头，且同时含有数字 1 和 2。有多少个不同的车牌号符合这一描述？

[题解](dm-sup-6-supp.md#b38)

<a id="b171"></a>

<strong>43.</strong> 将 <em>n</em> 个相同的物体放入 <em>m</em> 个不同的容器，每个容器都不空，有多少种放法？

[答案](dm-answers-6.md#b188)

<a id="b172"></a>

<strong>44.</strong> 让 6 名男生和 8 名女生坐在一排椅子上，使任意两名男生都不相邻，有多少种坐法？

[题解](dm-sup-6-supp.md#b39)

<a id="b173"></a>

<strong>45.</strong> 在下列情况下，将 6 个物体放入 5 个盒子，各有多少种放法？

[答案](dm-answers-6.md#b189)

<a id="b174"></a>

<strong>a)</strong> 物体和盒子都有标号。

<a id="b175"></a>

<strong>b)</strong> 物体有标号，盒子没有标号。

<a id="b176"></a>

<strong>c)</strong> 物体没有标号，盒子有标号。

<a id="b177"></a>

<strong>d)</strong> 物体和盒子都没有标号。

<a id="b178"></a>

<strong>46.</strong> 在下列情况下，将 5 个物体放入 6 个盒子，各有多少种放法？

[题解](dm-sup-6-supp.md#b40)

<a id="b179"></a>

<strong>a)</strong> 物体和盒子都有标号。

<a id="b180"></a>

<strong>b)</strong> 物体有标号，盒子没有标号。

<a id="b181"></a>

<strong>c)</strong> 物体没有标号，盒子有标号。

<a id="b182"></a>

<strong>d)</strong> 物体和盒子都没有标号。

<a id="b183"></a>

设 <em>k</em> 和 <em>n</em> 是满足 1 ≤ <em>k</em> ≤ <em>n</em> 的整数。无符号第一类斯特林数 <em>c</em>(<em>n, k</em>) 等于让 <em>n</em> 个人围坐在 <em>k</em> 张圆桌旁且每桌至少坐 1 人的坐法数。对于围坐在同一张圆桌旁的 <em>m</em> 个人，若两种坐法中每个人左边和右边的邻座都分别相同，就视这两种坐法为同一种。

<a id="b184"></a>

<strong>47.</strong> 求下列无符号第一类斯特林数。

[答案](dm-answers-6.md#b190)

<a id="b185"></a>

<strong>a)</strong> <em>c</em>(3, 2)

<a id="b186"></a>

<strong>b)</strong> <em>c</em>(4, 2)

<a id="b187"></a>

<strong>c)</strong> <em>c</em>(4, 3)

<a id="b188"></a>

<strong>d)</strong> <em>c</em>(5, 4)

<a id="b189"></a>

<strong>48.</strong> 证明，若 <em>n</em> 是正整数，则 $\sum^{n}_{j=1}c(n,j)=n!$。

[题解](dm-sup-6-supp.md#b46)

<a id="b190"></a>

<strong>49.</strong> 证明，若 <em>n</em> 是满足 <em>n</em> ≥ 3 的正整数，则 <em>c</em>(<em>n, n</em> − 2) = (3<em>n</em> − 1)<em>C</em>(<em>n,</em> 3)∕4。

[答案](dm-answers-6.md#b191)

<a id="b191"></a>

∗50. 证明，若 <em>n</em> 和 <em>k</em> 是满足 1 ≤ <em>k &lt; n</em> 的整数，则 <em>c</em>(<em>n</em> + 1<em>, k</em>) = <em>c</em>(<em>n, k</em> − 1) + <em>nc</em>(<em>n, k</em>)。

[题解](dm-sup-6-supp.md#b47)

<a id="b192"></a>

<strong>51.</strong> 用组合方法证明，只要 <em>n</em> 是正偶数，2<sup><em>n</em></sup> 就整除 <em>n</em>!。\[提示：用 6.5 节[定理 3](dm-6-5.md#b72) 计算 2<em>n</em> 个物体的排列数，其中物体分为 <em>n</em> 种，每种各有两个不可区分的物体。\]

[答案](dm-answers-6.md#b192)

<a id="b193"></a>

<strong>52.</strong> 有多少个长度为 11 的 RNA 序列由 4 个 A、3 个 C、2 个 U 和 2 个 G 组成，且以 CAA 结尾？

[题解](dm-sup-6-supp.md#b48)

<a id="b194"></a>

习题 53 和 54 取材于 \[RoTe09\] 中的讨论。20 世纪 60 年代的一种 RNA 链测序方法是用酶在特定单元之后切断链。有些酶在每个 G 之后切断 RNA 链，另一些酶则在每个 C 或 U 之后切断链。利用这些酶，有时可以正确确定 RNA 链上所有碱基的顺序。

<a id="b195"></a>

∗53. 设用一种在每个 G 之后切断 RNA 链的酶处理一条含 12 个单元的链，得到片段 G、CCG、AAAG 和 UCCG；用一种在每个 C 或 U 之后切断 RNA 链的酶处理这条链，得到片段 C、C、C、C、GGU 和 GAAAG。能否根据这两组片段确定这条含 12 个单元的完整 RNA 链？若能，这条 RNA 链是什么？

[答案](dm-answers-6.md#b193)

<a id="b196"></a>

∗54. 设用一种在每个 G 之后切断 RNA 链的酶处理一条含 12 个单元的链，得到片段 AC、UG 和 ACG；用一种在每个 C 或 U 之后切断 RNA 链的酶处理这条链，得到片段 U、GAC 和 GAC。能否根据这两组片段确定整条 RNA 链？若能，这条 RNA 链是什么？

> 校注　补充练习 54 中，两组片段的长度之和分别为 2 + 2 + 3 = 7 和 1 + 3 + 3 = 7，均与题干的 12 不符。按所列片段，链长应为 7。

[题解](dm-sup-6-supp.md#b49)

<a id="b197"></a>

<strong>55.</strong> 设计一个算法，生成有限集在允许重复时的所有 <em>r</em>-排列。

[答案](dm-answers-6.md#b194)

<a id="b198"></a>

<strong>56.</strong> 设计一个算法，生成有限集在允许重复时的所有 <em>r</em>-组合。

[题解](dm-sup-6-supp.md#b50)

<a id="b199"></a>

∗57. 证明，若 <em>m</em> 和 <em>n</em> 是满足 <em>m</em> ≥ 3 且 <em>n</em> ≥ 3 的整数，则 <em>R</em>(<em>m, n</em>) ≤ <em>R</em>(<em>m, n</em> − 1) + <em>R</em>(<em>m</em> − 1<em>, n</em>)。

[答案](dm-answers-6.md#b196)

<a id="b200"></a>

∗58. 在 6 个人中，任意两人或为朋友或为敌人。证明其中未必有 3 人两两为友或 4 人两两为敌，从而证明 <em>R</em>(3, 4) ≥ 7。

[题解](dm-sup-6-supp.md#b52)

<a id="b201"></a>

## 上机项目

<a id="b202"></a>

> 按下列输入和输出要求编写程序。

<a id="b203"></a>

<strong>1.</strong> 给定正整数 <em>n</em> 和一个不超过 <em>n</em> 的非负整数，求含 <em>n</em> 个元素的集合的 <em>r</em>-排列数和 <em>r</em>-组合数。

<a id="b204"></a>

<strong>2.</strong> 给定正整数 <em>n</em> 和 <em>r</em>，求含 <em>n</em> 个元素的集合在允许重复时的 <em>r</em>-排列数和 <em>r</em>-组合数。

<a id="b205"></a>

<strong>3.</strong> 给定一个正整数序列，求它的最长递增子序列和最长递减子序列。

<a id="b206"></a>

∗4. 给定方程 <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + ⋯ + <em>x</em><sub><em>n</em></sub> = <em>C</em>，其中 <em>C</em> 是常数，<em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub> 是非负整数，列出所有解。

<a id="b207"></a>

<strong>5.</strong> 给定正整数 <em>n</em>，按字典序列出集合 {1, 2, 3, … <em>, n</em>} 的所有排列。

<a id="b208"></a>

<strong>6.</strong> 给定正整数 <em>n</em> 和不超过 <em>n</em> 的非负整数 <em>r</em>，按字典序列出集合 {1, 2, 3, … <em>, n</em>} 的所有 <em>r</em>-组合。

<a id="b209"></a>

<strong>7.</strong> 给定正整数 <em>n</em> 和不超过 <em>n</em> 的非负整数 <em>r</em>，按字典序列出集合 {1, 2, 3, … <em>, n</em>} 的所有 <em>r</em>-排列。

<a id="b210"></a>

<strong>8.</strong> 给定正整数 <em>n</em>，列出集合 {1, 2, 3, … <em>, n</em>} 的所有组合。

<a id="b211"></a>

<strong>9.</strong> 给定正整数 <em>n</em> 和 <em>r</em>，列出集合 {1, 2, 3, … <em>, n</em>} 在允许重复时的所有 <em>r</em>-排列。

<a id="b212"></a>

<strong>10.</strong> 给定正整数 <em>n</em> 和 <em>r</em>，列出集合 {1, 2, 3, … <em>, n</em>} 在允许重复时的所有 <em>r</em>-组合。

<a id="b213"></a>

## 计算与探索

<a id="b214"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b215"></a>

<strong>1.</strong> 两队进行系列赛，分别采用九局五胜制、十一局六胜制、十三局七胜制和十五局八胜制，先达到规定胜局数的队获胜。求每种赛制下可能的比赛结果数。

<a id="b216"></a>

<strong>2.</strong> 哪些二项式系数是奇数？能否根据数值结果提出一个猜想？

<a id="b217"></a>

<strong>3.</strong> 对尽可能多的正整数 <em>n</em>，验证当 <em>n</em> ≠ 1, 2 或 4 时，<em>C</em>(2<em>n, n</em>) 能被某个素数的平方整除。\[1996 年，安德鲁·格兰维尔和奥利维耶·拉马雷证明了当 <em>n</em> ≠ 1, 2 或 4 时 <em>C</em>(2<em>n, n</em>) 能被某个素数的平方整除，从而解决了保罗·埃尔德什和罗恩·格雷厄姆于 1980 年提出的猜想。\]

<a id="b218"></a>

<strong>4.</strong> 尽可能多地找出小于 200 的奇整数 <em>n</em>，使 <em>C</em>(<em>n,</em> ⌊<em>n</em>∕2⌋) 不能被任何素数的平方整除。根据所得结果提出一个猜想。

<a id="b219"></a>

∗5. 对每个小于 100 的整数，判断 <em>C</em>(2<em>n, n</em>) 是否能被 3 整除。能否根据 <em>n</em> 的三进制展开中的数码提出一个猜想，说明对哪些整数 <em>n</em>，二项式系数 <em>C</em>(2<em>n, n</em>) 能被 3 整除？

<a id="b220"></a>

<strong>6.</strong> 生成含 8 个元素的集合的所有排列。

<a id="b221"></a>

<strong>7.</strong> 生成含 9 个元素的集合的所有 6-排列。

<a id="b222"></a>

<strong>8.</strong> 生成含 8 个元素的集合的所有组合。

<a id="b223"></a>

<strong>9.</strong> 生成含 7 个元素的集合在允许重复时的所有 5-组合。

<a id="b224"></a>

## 写作项目

<a id="b225"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b226"></a>

<strong>1.</strong> 介绍狄利克雷等数学家早期应用鸽巢原理的一些例子。

<a id="b227"></a>

<strong>2.</strong> 讨论如何扩展现行电话号码编号方案，以满足迅速增长的号码需求。（试着找出电信行业提出的一些方案。）对所讨论的每一种新编号方案，说明如何计算它能提供多少个不同的电话号码。

<a id="b228"></a>

<strong>3.</strong> 讨论组合推理在基因测序及相关基因组问题中的重要性。

<a id="b229"></a>

<strong>4.</strong> 本书介绍了许多组合恒等式。查找有关这类恒等式的资料，介绍本书尚未涉及的一些重要组合恒等式。选取其中若干恒等式，给出一些有代表性的证明，包括组合证明。

<a id="b230"></a>

<strong>5.</strong> 介绍统计力学中描述粒子分布的不同模型，包括

<a id="b231"></a>

麦克斯韦–玻尔兹曼统计、玻色–爱因斯坦统计和费米–狄拉克统计。分别说明各模型所用的计数方法。

<a id="b232"></a>

<strong>6.</strong> 定义第一类斯特林数，介绍它们的一些性质和所满足的恒等式。

<a id="b233"></a>

<strong>7.</strong> 介绍第二类斯特林数的一些性质和所满足的恒等式，包括第一类与第二类斯特林数之间的联系。

<a id="b234"></a>

<strong>8.</strong> 介绍有关拉姆齐数的值及其上下界的最新发现。

<a id="b235"></a>

<strong>9.</strong> 除 6.6 节所述的方法外，再介绍几种生成含 <em>n</em> 个元素的集合的所有排列的方法。从计算复杂度方面比较这些算法与 6.6 节正文和习题中介绍的算法。

<a id="b236"></a>

<strong>10.</strong> 至少给出一种生成正整数 <em>n</em> 的所有分拆的方法。（见[第 5.3 节](dm-5-3.md)[练习 49](dm-5-3.md#b301)。）
