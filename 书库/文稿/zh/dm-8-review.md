# 第 8 章复习与项目

原版第 616–621 页 · [English](../en/dm-8-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 8 章　关键术语和结论、复习题](../../references/dm.pdf#page=524)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

递推关系：把序列中除若干初始项以外的各项表示为该序列中一个或多个先前项的函数的公式

<a id="b3"></a>

递推关系的初始条件：满足递推关系的序列在该递推关系开始适用之前各项的值

<a id="b4"></a>

动态规划：一种求解最优化问题的算法设计范式，它把问题递归地分解为相互重叠的子问题，再借助递推关系组合各子问题的解

<a id="b5"></a>

常系数线性齐次递推关系：把序列中除初始项以外的各项表示为先前各项的线性组合的递推关系

<a id="b6"></a>

常系数线性齐次递推关系的特征根：与该常系数线性齐次递推关系相伴的多项式的根

<a id="b7"></a>

常系数线性非齐次递推关系：把序列中除初始项以外的各项表示为先前各项的线性组合加上一个仅依赖于下标且不恒为零的函数的递推关系

<a id="b8"></a>

分治算法：把问题分解为固定数目的规模更小、类型相同且互不重叠的子问题，从而递归地求解原问题的算法

<a id="b9"></a>

序列的生成函数：以序列的第 <em>n</em> 项为 <em>x</em><sup><em>n</em></sup> 的系数的形式级数

<a id="b10"></a>

埃拉托斯特尼筛法：找出小于指定正整数的所有素数的过程

<a id="b11"></a>

错排：每个对象都不在原来位置上的一种排列

<a id="b12"></a>

结果

<a id="b13"></a>

两个有限集的并集的元素个数公式：

<a id="b14"></a>

|<em>A</em> ∪ <em>B</em>| = |<em>A</em>| + |<em>B</em>| − |<em>A</em> ∩ <em>B</em>|

<a id="b15"></a>

三个有限集的并集的元素个数公式：

<a id="b16"></a>

|<em>A</em> ∪ <em>B</em> ∪ <em>C</em>| = |<em>A</em>| + |<em>B</em>| + |<em>C</em>| − |<em>A</em> ∩ <em>B</em>| − |<em>A</em> ∩ <em>C</em>| − |<em>B</em> ∩ <em>C</em>| + |<em>A</em> ∩ <em>B</em> ∩ <em>C</em>|

<a id="b17"></a>

容斥原理

<a id="b18"></a>

$\displaystyle|A_1\cup A_2\cup\cdots\cup A_n|=\sum_{1\le i\le n}|A_i|-\sum_{1\le i<j\le n}|A_i\cap A_j|$

<a id="b19"></a>

$+\sum\limits_{1\leq i<j<k\leq n} |A_{i}\cap A_{j}\cap A_{k}|$

<a id="b20"></a>

− ⋯ + (−1)<sup><em>n</em></sup><sup>+1</sup>|<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ ⋯ ∩ <em>A</em><sub><em>n</em></sub>|

<a id="b21"></a>

从一个 <strong><em>m</em></strong> 元集到一个 <strong><em>n</em></strong> 元集的满射函数的个数：

<a id="b22"></a>

<em>n</em><sup><em>m</em></sup> − <em>C</em>(<em>n,</em> 1)(<em>n</em> − 1)<sup><em>m</em></sup> + <em>C</em>(<em>n,</em> 2)(<em>n</em> − 2)<sup><em>m</em></sup> − ⋯ + (−1)<sup><em>n</em></sup><sup>−1</sup><em>C</em>(<em>n, n</em> − 1) ⋅ 1<sup><em>m</em></sup>

<a id="b23"></a>

<strong><em>n</em></strong> 个对象的错排数：

<a id="b24"></a>

$$
D_n=n!\left[1-\frac1{1!}+\frac1{2!}-\cdots+(-1)^n\frac1{n!}\right]
$$

<a id="b25"></a>

## 复习题

<a id="b26"></a>

<strong>1. a)</strong> 什么是递推关系？

<a id="b27"></a>

<strong>b)</strong> 将 1,000,000 美元存入年收益率为 9% 的账户，求 <em>n</em> 年后账户中金额的递推关系。

<a id="b28"></a>

<strong>2.</strong> 说明如何用斐波那契数解决斐波那契的兔子问题。

<a id="b29"></a>

<strong>3. a)</strong> 求解开汉诺塔难题所需步数的递推关系。

<a id="b30"></a>

<strong>b)</strong> 说明如何用迭代法求解这个递推关系。

<a id="b31"></a>

<strong>4. a)</strong> 说明如何求长度为 <em>n</em> 且不含两个连续的 1 的比特串的个数的递推关系。

<a id="b32"></a>

<strong>b)</strong> 叙述另一个计数问题，使其解满足同一个递推关系。

<a id="b33"></a>

<strong>5. a)</strong> 什么是动态规划？采用这一范式的算法如何使用递推关系？

<a id="b34"></a>

<strong>b)</strong> 说明如何利用动态规划从一组候选报告中选出若干场在一个报告厅中安排，使听众总人次达到最大值。

<a id="b35"></a>

<strong>6.</strong> 给出 <em>k</em> 阶线性齐次递推关系的定义。

<a id="b36"></a>

<strong>7. a)</strong> 说明如何求解二阶线性齐次递推关系。

<a id="b37"></a>

<strong>b)</strong> 当 <em>a</em><sub>0</sub> = 3 且 <em>a</em><sub>1</sub> = 15 时，求解递推关系 <em>a</em><sub><em>n</em></sub> = 13<em>a</em><sub><em>n</em></sub><sub>−1</sub> − 22<em>a</em><sub><em>n</em></sub><sub>−2</sub>，其中 <em>n</em> ≥ 2。

<a id="b38"></a>

<strong>c)</strong> 当 <em>a</em><sub>0</sub> = 3 且 <em>a</em><sub>1</sub> = 35 时，求解递推关系 <em>a</em><sub><em>n</em></sub> = 14<em>a</em><sub><em>n</em></sub><sub>−1</sub> − 49<em>a</em><sub><em>n</em></sub><sub>−2</sub>，其中 <em>n</em> ≥ 2。

<a id="b39"></a>

<strong>8. a)</strong> 假设每当 <em>b</em> 整除正整数 <em>n</em> 时，<em>f</em> (<em>n</em>) 都满足分治递推关系 <em>f</em> (<em>n</em>) = <em>af</em> (<em>n</em>∕<em>b</em>) + <em>g</em>(<em>n</em>)。说明如何求 <em>f</em> (<em>b</em><sup><em>k</em></sup>)，其中 <em>k</em> 是正整数。

<a id="b40"></a>

<strong>b)</strong> 若 <em>f</em> (<em>n</em>) = 3<em>f</em> (<em>n</em>∕4) + 5<em>n</em>∕4 且 <em>f</em> (1) = 7，求 <em>f</em> (256)。

<a id="b41"></a>

<strong>9. a)</strong> 推导用二分查找在表中查找一个数所用比较次数的分治递推关系。

<a id="b42"></a>

<strong>b)</strong> 对 (a) 中得到的分治递推关系应用[第 8.3 节](dm-8-3.md)[定理 1](dm-8-3.md#b40)，给出二分查找所用比较次数的大 <em>O</em> 估计。

<a id="b43"></a>

<strong>10. a)</strong> 给出 3 个集合的并集的元素个数公式。

<a id="b44"></a>

<strong>b)</strong> 说明这个公式为什么成立。

<a id="b45"></a>

<strong>c)</strong> 说明如何用 (a) 中的公式求不超过 1000 且能被 6、10 或 15 整除的整数的个数。

<a id="b46"></a>

<strong>d)</strong> 说明如何用 (a) 中的公式求方程 <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + <em>x</em><sub>3</sub> + <em>x</em><sub>4</sub> = 22 满足 <em>x</em><sub>1</sub> <em>&lt;</em> 8, <em>x</em><sub>2</sub> <em>&lt;</em> 6 和 <em>x</em><sub>3</sub> <em>&lt;</em> 5 的非负整数解的个数。

<a id="b47"></a>

<strong>11. a)</strong> 给出 4 个集合的并集的元素个数公式，并说明它为什么成立。

<a id="b48"></a>

<strong>b)</strong> 假设集合 <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, <em>A</em><sub>3</sub> 和 <em>A</em><sub>4</sub> 各含 25 个元素，其中任意两个集合的交集含 5 个元素，任意 3 个集合的交集含 2 个元素，且有 1 个元素同时属于这 4 个集合。它们的并集含有多少个元素？

<a id="b49"></a>

<strong>12. a)</strong> 叙述容斥原理。

<a id="b50"></a>

<strong>b)</strong> 概述这一原理的证明。

<a id="b51"></a>

<strong>13.</strong> 说明如何用容斥原理计算从一个 <em>m</em> 元集到一个 <em>n</em> 元集的满射函数的个数。

<a id="b52"></a>

<strong>14. a)</strong> 把 <em>m</em> 项工作分配给 <em>n</em> 名雇员，使每名雇员至少分到一项工作，如何计算分配方法数？

<a id="b53"></a>

<strong>b)</strong> 把 7 项工作分配给 3 名雇员，使每名雇员至少分到一项工作，有多少种分配方法？

<a id="b54"></a>

<strong>15.</strong> 说明如何用容斥原理计算不超过正整数 <em>n</em> 的素数的个数。

<a id="b55"></a>

<strong>16. a)</strong> 给出错排的定义。

<a id="b56"></a>

<strong>b)</strong> 寄存处工作人员给 <em>n</em> 个人发还帽子，使每个人拿到的都不是自己的帽子。为什么计算这样发还帽子的方法数等同于计算 <em>n</em> 个物体的错排数？

<a id="b57"></a>

<strong>c)</strong> 说明如何计算 <em>n</em> 个物体的错排数。

<a id="b58"></a>

## 补充练习

<a id="b59"></a>

<strong>1.</strong> 10 个人发起一封连锁信，每人把这封信寄给另外 4 个人。每个收到信的人又把信寄给另外 4 个人。

[答案](dm-answers-8.md#b157)

<a id="b60"></a>

<strong>a)</strong> 如果每个人至多收到一封信，求这封连锁信在第 <em>n</em> 轮寄出的信件数的递推关系。

<a id="b61"></a>

<strong>b)</strong> 第 (a) 问中递推关系的初始条件是什么？

<a id="b62"></a>

<strong>c)</strong> 连锁信在第 <em>n</em> 轮寄出多少封？

<a id="b63"></a>

<strong>2.</strong> 一座核反应堆产生了 18 克某种放射性同位素。每小时有 1% 的这种放射性同位素发生衰变。

[题解](dm-sup-8-supp.md#b0)

<a id="b64"></a>

<strong>a)</strong> 建立递推关系，描述这种同位素产生 <em>n</em> 小时后的剩余量。

<a id="b65"></a>

<strong>b)</strong> 第 (a) 问中递推关系的初始条件是什么？

<a id="b66"></a>

<strong>c)</strong> 求解这个递推关系。

<a id="b67"></a>

<strong>3.</strong> 美国政府每小时比上一小时多印制 10,000 张 1 美元纸币、4000 张 5 美元纸币、3000 张 10 美元纸币、2500 张 20 美元纸币和 1000 张 50 美元纸币，印制的 100 美元纸币张数与上一小时相同。最初一小时中，每种面额的纸币各印制了 1000 张。

[答案](dm-answers-8.md#b158)

<a id="b68"></a>

<strong>a)</strong> 建立第 <em>n</em> 小时印制的纸币总金额的递推关系。

<a id="b69"></a>

<strong>b)</strong> 第 (a) 问中递推关系的初始条件是什么？

<a id="b70"></a>

<strong>c)</strong> 求解第 <em>n</em> 小时印制的纸币总金额的递推关系。

<a id="b71"></a>

<strong>d)</strong> 建立前 <em>n</em> 小时印制的纸币总金额的递推关系。

<a id="b72"></a>

<strong>e)</strong> 求解前 <em>n</em> 小时印制的纸币总金额的递推关系。

<a id="b73"></a>

<strong>4.</strong> 设某个菌落中，上一小时存在的每个细菌都会在这一小时产生两个新细菌，所有生存满 2 小时的细菌都会死亡。最初菌落中有 100 个新生细菌。

[题解](dm-sup-8-supp.md#b2)

<a id="b74"></a>

<strong>a)</strong> 建立 <em>n</em> 小时后细菌数的递推关系。

<a id="b75"></a>

<strong>b)</strong> 这个递推关系的解是什么？

<a id="b76"></a>

<strong>c)</strong> 何时菌落中的细菌数会超过 100 万？

<a id="b77"></a>

<strong>5.</strong> 在一条通信信道上用两种不同的信号发送消息。一种信号的传输需要 2 微秒，另一种信号的传输需要 3 微秒。一条消息中，相邻信号之间没有间隔。

[答案](dm-answers-8.md#b159)

<a id="b78"></a>

<strong>a)</strong> 求恰好在 <em>n</em> 微秒内能发送的不同信号串的个数的递推关系。

<a id="b79"></a>

<strong>b)</strong> (a) 中递推关系的初始条件是什么？

<a id="b80"></a>

<strong>c)</strong> 在 12 微秒内能发送多少条不同的消息？

<a id="b81"></a>

<strong>6.</strong> 一家小邮局只有 4 美分、6 美分和 10 美分的邮票。若要考虑邮票的使用顺序，求用这些邮票凑成 <em>n</em> 美分邮资的方法数的递推关系。这个递推关系的初始条件是什么？

[题解](dm-sup-8-supp.md#b5)

<a id="b82"></a>

<strong>7.</strong> 按习题 6 所述的规则凑成下列邮资，各有多少种方法？

[答案](dm-answers-8.md#b160)

<a id="b83"></a>

<strong>a)</strong> 12 美分

<a id="b84"></a>

<strong>b)</strong> 14 美分

<a id="b85"></a>

<strong>c)</strong> 18 美分

<a id="b86"></a>

<strong>d)</strong> 22 美分

<a id="b87"></a>

<strong>8.</strong> 求下列联立递推关系的解：<em>a</em><sub><em>n</em></sub> = <em>a</em><sub><em>n</em></sub><sub>−1</sub> + <em>b</em><sub><em>n</em></sub><sub>−1</sub>，<em>b</em><sub><em>n</em></sub> = <em>a</em><sub><em>n</em></sub><sub>−1</sub> − <em>b</em><sub><em>n</em></sub><sub>−1</sub>

[题解](dm-sup-8-supp.md#b6)

<a id="b88"></a>

其中 <em>a</em><sub>0</sub> = 1 且 <em>b</em><sub>0</sub> = 2。

<a id="b89"></a>

<strong>9.</strong> 若 <em>a</em><sub>0</sub> = 1 且 <em>a</em><sub>1</sub> = 2，求解递推关系 $a_{n}=a^{2}_{n-1}/a_{n-2}$。\[提示：两边取对数，得到数列 log <em>a</em><sub><em>n</em></sub> 的递推关系，其中 <em>n</em> = 0, 1, 2，… \]

[答案](dm-answers-8.md#b161)

<a id="b90"></a>

∗10. 若 <em>a</em><sub>0</sub> = 2 且 <em>a</em><sub>1</sub> = 2，求解递推关系 $a_{n}=a^{3}_{n-1}a^{2}_{n-2}$。（见习题 9 的提示。）

[题解](dm-sup-8-supp.md#b7)

<a id="b91"></a>

<strong>11.</strong> 若 <em>a</em><sub>0</sub> = 2, <em>a</em><sub>1</sub> = 4，<em>a</em><sub>2</sub> = 8，求递推关系 <em>a</em><sub><em>n</em></sub> = 3<em>a</em><sub><em>n</em></sub><sub>−1</sub> − 3<em>a</em><sub><em>n</em></sub><sub>−2</sub> + <em>a</em><sub><em>n</em></sub><sub>−3</sub> + 1 的解。

[答案](dm-answers-8.md#b162)

<a id="b92"></a>

<strong>12.</strong> 若 <em>a</em><sub>0</sub> = 2, <em>a</em><sub>1</sub> = 2，<em>a</em><sub>2</sub> = 4，求递推关系 <em>a</em><sub><em>n</em></sub> = 3<em>a</em><sub><em>n</em></sub><sub>−1</sub> − 3<em>a</em><sub><em>n</em></sub><sub>−2</sub> + <em>a</em><sub><em>n</em></sub><sub>−3</sub> 的解。

[题解](dm-sup-8-supp.md#b10)

<a id="b93"></a>

∗13. 假设在 8.1 节[例 1](dm-8-1.md#b8) 中，每对兔子繁殖两次后就离开小岛。求第 <em>n</em> 个月月中岛上兔子只数的递推关系。

[答案](dm-answers-8.md#b163)

<a id="b94"></a>

∗14. 本题将构造一个动态规划算法来求解以下问题。有 <em>n</em> 件物品，第 <em>i</em> 件物品的重量为正整数 <em>w</em><sub><em>i</em></sub>。要从中选出一个子集 <em>S</em>，使 <em>S</em> 中物品的总重量在不超过给定重量上限 <em>W</em> 的条件下尽可能大。用 <em>M</em>( <em>j, w</em>) 表示在前 <em>j</em> 件物品中选取一个子集，在总重量不超过 <em>w</em> 的限制下能达到的最大总重量。这个问题称为背包问题。

[题解](dm-sup-8-supp.md#b11)

<a id="b95"></a>

<strong>a)</strong> 证明，若 <em>w</em><sub><em>j</em></sub> <em>&gt; w</em>，则 <em>M</em>( <em>j, w</em>) = <em>M</em>( <em>j</em> − 1<em>, w</em>)。

<a id="b96"></a>

<strong>b)</strong> 证明，若 <em>w</em><sub><em>j</em></sub> ≤ <em>w</em>，则 <em>M</em>( <em>j, w</em>) = max(<em>M</em>( <em>j</em> − 1<em>, w</em>)<em>, w</em><sub><em>j</em></sub> + <em>M</em>( <em>j</em> − 1<em>, w</em> − <em>w</em><sub><em>j</em></sub>))。

<a id="b97"></a>

<strong>c)</strong> 利用 (a) 和 (b) 构造一个动态规划算法，求在物品总重量不超过 <em>W</em> 的条件下能达到的最大总重量。算法中每求得一个 <em>M</em>( <em>j, w</em>) 的值就把它存储起来。

<a id="b98"></a>

<strong>d)</strong> 说明如何利用 (c) 中算法算出的 <em>M</em>( <em>j, w</em>) 的值，找出一个总重量不超过 <em>W</em> 且总重量最大的物品子集。

<a id="b99"></a>

在习题 15～18 中，我们将设计一个动态规划算法，求两个序列 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> 和 <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub> 的一个最长公共子序列。这是比较不同生物的 DNA 时的一个重要问题。

<a id="b100"></a>

<strong>15.</strong> 设 <em>c</em><sub>1</sub><em>, c</em><sub>2</sub>, … <em>, c</em><sub><em>p</em></sub> 是序列 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> 和 <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub> 的一个最长公共子序列。

[答案](dm-answers-8.md#b164)

<a id="b101"></a>

<strong>a)</strong> 证明，若 <em>a</em><sub><em>m</em></sub> = <em>b</em><sub><em>n</em></sub>，则 <em>c</em><sub><em>p</em></sub> = <em>a</em><sub><em>m</em></sub> = <em>b</em><sub><em>n</em></sub>，并且当 <em>p &gt;</em> 1 时，<em>c</em><sub>1</sub><em>, c</em><sub>2</sub>, … <em>, c</em><sub><em>p</em></sub><sub>−1</sub> 是 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub><sub>−1</sub> 和 <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub><sub>−1</sub> 的一个最长公共子序列。

<a id="b102"></a>

<strong>b)</strong> 设 <em>a</em><sub><em>m</em></sub> ≠ <em>b</em><sub><em>n</em></sub>。证明，若 <em>c</em><sub><em>p</em></sub> ≠ <em>a</em><sub><em>m</em></sub>，则 <em>c</em><sub>1</sub><em>, c</em><sub>2</sub>, … <em>, c</em><sub><em>p</em></sub> 是 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub><sub>−1</sub> 和 <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub> 的一个最长公共子序列；再证明，若 <em>c</em><sub><em>p</em></sub> ≠ <em>b</em><sub><em>n</em></sub>，则 <em>c</em><sub>1</sub><em>, c</em><sub>2</sub>, … <em>, c</em><sub><em>p</em></sub> 是 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> 和 <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub><sub>−1</sub> 的一个最长公共子序列。

<a id="b103"></a>

<strong>16.</strong> 用 <em>L</em>(<em>i, j</em>) 表示 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>i</em></sub> 和 <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>j</em></sub> 的最长公共子序列的长度，其中 0 ≤ <em>i</em> ≤ <em>m</em>，0 ≤ <em>j</em> ≤ <em>n</em>。利用习题 15 的 (a) 和 (b) 证明，<em>L</em>(<em>i, j</em>) 满足如下递推关系和初始条件：当 <em>i</em> 和 <em>j</em> 均非零且 <em>a</em><sub><em>i</em></sub> = <em>b</em><sub><em>i</em></sub> 时，<em>L</em>(<em>i, j</em>) = <em>L</em>(<em>i</em> − 1<em>, j</em> − 1) + 1；当 <em>i</em> 和 <em>j</em> 均非零且 <em>a</em><sub><em>i</em></sub> ≠ <em>b</em><sub><em>i</em></sub> 时，<em>L</em>(<em>i, j</em>) = max(<em>L</em>(<em>i, j</em> − 1)<em>, L</em>(<em>i</em> − 1<em>, j</em>))；当 <em>i</em> = 0 或 <em>j</em> = 0 时，<em>L</em>(<em>i, j</em>) = 0。

> 校注　练习 16 比较的是两个前缀的末项，分别为 aᵢ 和 bⱼ。两个分支中的 bᵢ 均应改为 bⱼ，即 aᵢ = bⱼ 和 aᵢ ≠ bⱼ。

[题解](dm-sup-8-supp.md#b16)

<a id="b104"></a>

<strong>17.</strong> 利用习题 16 构造一个动态规划算法，计算两个序列 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> 和 <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub> 的最长公共子序列的长度，每求出一个 <em>L</em>(<em>i, j</em>) 的值就把它存储起来。

[答案](dm-answers-8.md#b165)

<a id="b105"></a>

<strong>18.</strong> 利用习题 17 的算法求出的 <em>L</em>(<em>i, j</em>) 的值，设计一个算法，找出序列 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> 和 <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub> 的一个最长公共子序列。

[题解](dm-sup-8-supp.md#b17)

<a id="b106"></a>

<strong>19.</strong> 求递推关系 <em>f</em> (<em>n</em>) = <em>f</em> (<em>n</em>∕2) + <em>n</em><sup>2</sup> 在 <em>n</em> = 2<sup><em>k</em></sup> 时的解，其中 <em>k</em> 是正整数，且 <em>f</em> (1) = 1。

[答案](dm-answers-8.md#b167)

<a id="b107"></a>

<strong>20.</strong> 当 <em>n</em> 能被 5 整除时，有递推关系 <em>f</em> (<em>n</em>) = 3<em>f</em> (<em>n</em>∕5) + 2<em>n</em><sup>4</sup>。求它在 <em>n</em> = 5<sup><em>k</em></sup> 时的解，其中 <em>k</em> 为正整数，且 <em>f</em> (1) = 1。

[题解](dm-sup-8-supp.md#b18)

<a id="b108"></a>

<strong>21.</strong> 若 <em>f</em> 是递增函数，给出习题 20 中 <em>f</em> 的大小的大 <em>O</em> 估计。

[答案](dm-answers-8.md#b168)

<a id="b109"></a>

<strong>22.</strong> 求一个递推关系，描述下列算法所用的比较次数。为递归地求出由 <em>n</em> 个数组成的序列的最大元素和次大元素，每一步都将序列分成两个子序列，使两者项数相等，或一个子序列比另一个多 1 项。当子序列只剩两项时停止。

[题解](dm-sup-8-supp.md#b19)

<a id="b110"></a>

<strong>23.</strong> 给出习题 22 所述算法所用比较次数的大 <em>O</em> 估计。

[答案](dm-answers-8.md#b169)

<a id="b111"></a>

<strong>24.</strong> 序列 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub> 是单峰的，当且仅当存在下标 <em>m</em>, 1 ≤ <em>m</em> ≤ <em>n</em>，使得当 1 ≤ <em>i &lt; m</em> 时 <em>a</em><sub><em>i</em></sub> <em>&lt; a</em><sub><em>i</em></sub><sub>+1</sub>，当 <em>m</em> ≤ <em>i &lt; n</em> 时 <em>a</em><sub><em>i</em></sub> <em>&gt; a</em><sub><em>i</em></sub><sub>+1</sub>。也就是说，序列各项在第 <em>m</em> 项之前严格递增，此后严格递减，因而 <em>a</em><sub><em>m</em></sub> 是最大项。本题中始终用 <em>a</em><sub><em>m</em></sub> 表示单峰序列 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub> 的最大项。

[题解](dm-sup-8-supp.md#b20)

<a id="b112"></a>

<strong>a)</strong> 证明，<em>a</em><sub><em>m</em></sub> 是序列中唯一既大于紧邻它的前一项又大于紧邻它的后一项的项。

<a id="b113"></a>

<strong>b)</strong> 证明，若 <em>a</em><sub><em>i</em></sub> <em>&lt; a</em><sub><em>i</em></sub><sub>+1</sub>，其中 1 ≤ <em>i &lt; n</em>，则 <em>i</em> + 1 ≤ <em>m</em> ≤ <em>n</em>。

<a id="b114"></a>

<strong>c)</strong> 证明，若 <em>a</em><sub><em>i</em></sub> <em>&gt; a</em><sub><em>i</em></sub><sub>+1</sub>，其中 1 ≤ <em>i &lt; n</em>，则 1 ≤ <em>m</em> ≤ <em>i</em>。

<a id="b115"></a>

<strong>d)</strong> 设计一个分治算法来确定下标 <em>m</em>。\[提示：设 <em>i &lt; m &lt; j</em>。利用 (a)、(b) 和 (c) 判断是 ⌊(<em>i</em>+<em>j</em>)∕2⌋ + 1 ≤ <em>m</em> ≤ <em>n</em>, 1 ≤ <em>m</em> ≤ ⌊(<em>i</em>+<em>j</em>)∕2⌋ − 1，还是 <em>m</em> = ⌊(<em>i</em> + <em>j</em>)∕2⌋。\]

<a id="b116"></a>

<strong>25.</strong> 证明，以比较次数计，习题 24 中算法的最坏情况时间复杂度为 <em>O</em>(log <em>n</em>)。

[答案](dm-answers-8.md#b170)

<a id="b117"></a>

设 {<em>a</em><sub><em>n</em></sub>} 是实数数列。递归地定义这一数列的向前差分如下：一阶向前差分为 Δ<em>a</em><sub><em>n</em></sub> = <em>a</em><sub><em>n</em></sub><sub>+1</sub> − <em>a</em><sub><em>n</em></sub>；第（<strong><em>k</em></strong> <strong>+</strong> 1）阶向前差分 Δ<sup><em>k</em></sup><sup>+1</sup><em>a</em><sub><em>n</em></sub> 由 Δ<sup><em>k</em></sup><em>a</em><sub><em>n</em></sub> 按公式 Δ<sup><em>k</em></sup><sup>+1</sup><em>a</em><sub><em>n</em></sub> = Δ<sup><em>k</em></sup><em>a</em><sub><em>n</em></sub><sub>+1</sub> − Δ<sup><em>k</em></sup><em>a</em><sub><em>n</em></sub> 得到。

<a id="b118"></a>

<strong>26.</strong> 求 Δ<em>a</em><sub><em>n</em></sub>，其中

[题解](dm-sup-8-supp.md#b24)

<a id="b119"></a>

<strong>a)</strong> <em>a</em><sub><em>n</em></sub> =3.

<a id="b120"></a>

<strong>b)</strong> <em>a</em><sub><em>n</em></sub> =4<em>n</em>+7. <strong>c)</strong> <em>a</em><sub><em>n</em></sub> =<em>n</em><sup>2</sup> +<em>n</em>+1.

<a id="b121"></a>

<strong>27.</strong> 设 <em>a</em><sub><em>n</em></sub> = 3<em>n</em><sup>3</sup> + <em>n</em> + 2。求 Δ<sup><em>k</em></sup><em>a</em><sub><em>n</em></sub>，其中 <em>k</em> 分别取下列各值。

[答案](dm-answers-8.md#b171)

<a id="b122"></a>

<strong>a)</strong> 2.

<a id="b123"></a>

<strong>b)</strong> 3.

<a id="b124"></a>

<strong>c)</strong> 4.

<a id="b125"></a>

∗28. 设 <em>a</em><sub><em>n</em></sub> = <em>P</em>(<em>n</em>)，其中 <em>P</em> 是 <em>d</em> 次多项式。证明，对所有非负整数 <em>n</em> 都有 Δ<sup><em>d</em></sup><sup>+1</sup><em>a</em><sub><em>n</em></sub> = 0。

[题解](dm-sup-8-supp.md#b26)

<a id="b126"></a>

<strong>29.</strong> 设 {<em>a</em><sub><em>n</em></sub>} 和 {<em>b</em><sub><em>n</em></sub>} 为实数数列。证明

[答案](dm-answers-8.md#b172)

<a id="b127"></a>

Δ(<em>a</em><sub><em>n</em></sub><em>b</em><sub><em>n</em></sub>) = <em>a</em><sub><em>n</em></sub><sub>+1</sub>(Δ<em>b</em><sub><em>n</em></sub>) + <em>b</em><sub><em>n</em></sub>(Δ<em>a</em><sub><em>n</em></sub>)<em>.</em>

<a id="b128"></a>

<strong>30.</strong> 证明，若 <em>F</em>(<em>x</em>) 和 <em>G</em>(<em>x</em>) 分别是数列 {<em>a</em><sub><em>k</em></sub>} 和 {<em>b</em><sub><em>k</em></sub>} 的生成函数，且 <em>c</em> 和 <em>d</em> 为实数，则 (<em>cF</em> + <em>dG</em> )(<em>x</em>) 是数列 {<em>ca</em><sub><em>k</em></sub> + <em>db</em><sub><em>k</em></sub>} 的生成函数。

[题解](dm-sup-8-supp.md#b29)

<a id="b129"></a>

<strong>31.</strong> （需要微积分知识）本题说明如何用生成函数求解下列递推关系

[答案](dm-answers-8.md#b173)

<a id="b130"></a>

(<em>n</em> + 1)<em>a</em><sub><em>n</em></sub><sub>+1</sub> = <em>a</em><sub><em>n</em></sub> + (1∕<em>n</em>!)，其中 <em>n</em> ≥ 0，初始条件为 <em>a</em><sub>0</sub> = 1。

<a id="b131"></a>

<strong>a)</strong> 设 <em>G</em>(<em>x</em>) 为 {<em>a</em><sub><em>n</em></sub>} 的生成函数。证明 <em>G</em><sup>′</sup>(<em>x</em>) = <em>G</em>(<em>x</em>) + <em>e</em><sup><em>x</em></sup> 且 <em>G</em>(0) = 1。

<a id="b132"></a>

<strong>b)</strong> 利用 (a) 证明 (<em>e</em><sup>−</sup><sup><em>x</em></sup><em>G</em>(<em>x</em>))<sup>′</sup> = 1，并推出 <em>G</em>(<em>x</em>) = <em>xe</em><sup><em>x</em></sup> + <em>e</em><sup><em>x</em></sup>。

<a id="b133"></a>

<strong>c)</strong> 利用 (b) 求 <em>a</em><sub><em>n</em></sub> 的闭式。

<a id="b134"></a>

<strong>32.</strong> 某离散数学班第一次考试有 14 名学生得 A，第二次考试有 18 名学生得 A。若两次考试中至少有一次得 A 的学生有 22 名，两次都得 A 的学生有多少名？

[题解](dm-sup-8-supp.md#b31)

<a id="b135"></a>

<strong>33.</strong> 蒙茅斯县有 323 家农场饲养马、牛、羊中的至少一种。若 224 家养马，85 家养牛，57 家养羊，18 家三种动物都养，那么恰好饲养其中两种动物的农场有多少家？

[答案](dm-answers-8.md#b174)

<a id="b136"></a>

<strong>34.</strong> 查询某学院的学籍数据库，得到以下数据。全院有 2175 名学生，其中 1675 人不是新生，1074 人修过微积分，444 人修过离散数学，607 人不是新生且修过微积分，350 人修过微积分和离散数学，201 人不是新生且修过离散数学，143 人不是新生且微积分和离散数学都修过。这些查询结果有可能全部正确吗？

[题解](dm-sup-8-supp.md#b32)

<a id="b137"></a>

<strong>35.</strong> 某大学数学学院的学生主修下列 4 个领域中的一个或多个：应用数学（AM）、纯数学（PM）、运筹学（OR）和计算机科学（CS）。已知各专业的人数（包括同时主修多个专业的学生）如下：主修 AM 的有 23 人，PM 有 17 人，OR 有 44 人，CS 有 63 人；同时主修 AM 和 PM 的有 5 人，AM 和 CS 有 8 人，AM 和 OR 有 4 人，PM 和 CS 有 6 人，PM 和 OR 有 5 人，OR 和 CS 有 14 人；同时主修 PM、OR 和 CS 的有 2 人，AM、OR 和 CS 有 2 人，PM、AM 和 OR 有 1 人，PM、AM 和 CS 有 1 人；四个领域都主修的有 1 人。该学院共有多少名学生？

[答案](dm-answers-8.md#b175)

<a id="b138"></a>

<strong>36.</strong> 若 7 个集合中至多有 5 个集合含有同一个元素，用容斥原理表示这 7 个集合的并集所含元素个数时需要多少项？

[题解](dm-sup-8-supp.md#b33)

<a id="b139"></a>

<strong>37.</strong> 方程 <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + <em>x</em><sub>3</sub> = 20 满足 2 <em>&lt; x</em><sub>1</sub> <em>&lt;</em> 6、6 <em>&lt; x</em><sub>2</sub> <em>&lt;</em> 10 和 0 <em>&lt; x</em><sub>3</sub> <em>&lt;</em> 5 的正整数解有多少个？

[答案](dm-answers-8.md#b176)

<a id="b140"></a>

<strong>38.</strong> 小于 1,000,000 的正整数中，有多少个

[题解](dm-sup-8-supp.md#b34)

<a id="b141"></a>

<strong>a)</strong> 能被 2、3 或 5 整除？

<a id="b142"></a>

<strong>b)</strong> 不能被 7、11 或 13 中的任何一个数整除？

<a id="b143"></a>

<strong>c)</strong> 能被 3 整除但不能被 7 整除？

<a id="b144"></a>

<strong>39.</strong> 小于 200 的正整数中，有多少个

[答案](dm-answers-8.md#b177)

<a id="b145"></a>

<strong>a)</strong> 是某个整数的二次或更高次幂？

<a id="b146"></a>

<strong>b)</strong> 是素数或某个整数的二次或更高次幂？

<a id="b147"></a>

<strong>c)</strong> 不能被任何大于 1 的整数的平方整除？

<a id="b148"></a>

<strong>d)</strong> 不能被任何大于 1 的整数的立方整除？

<a id="b149"></a>

<strong>e)</strong> 不能被 3 个或更多个素数同时整除？

<a id="b150"></a>

∗40. 把 6 项不同的工作分配给 3 名不同的雇员，若把最难的工作分给经验最丰富的雇员，把最容易的工作分给经验最少的雇员，有多少种分配方法？

[题解](dm-sup-8-supp.md#b38)

<a id="b151"></a>

<strong>41.</strong> 帽子寄存处的服务员把帽子随机发还给 <em>n</em> 个人，恰好有 1 个人拿回自己帽子的概率是多少？

[答案](dm-answers-8.md#b178)

<a id="b152"></a>

<strong>42.</strong> 长度为 6 的比特串中，有多少个不含 4 个连续的 1？

[题解](dm-sup-8-supp.md#b39)

<a id="b153"></a>

<strong>43.</strong> 从长度为 6 的比特串中随机选取一个，它至少含有 4 个 1 的概率是多少？

[答案](dm-answers-8.md#b179)

<a id="b154"></a>

## 上机项目

<a id="b155"></a>

> 按下列输入和输出要求编写程序。

<a id="b156"></a>

<strong>1.</strong> 给定一个正整数 <em>n</em>，列出在汉诺塔问题中按规则将 <em>n</em> 个圆盘从一根柱子移到另一根柱子所需的全部步骤。

<a id="b157"></a>

<strong>2.</strong> 给定一个正整数 <em>n</em> 和一个满足 1 ≤ <em>k</em> ≤ <em>n</em> 的整数 <em>k</em>。按照游戏规则，用 4 根柱子把 <em>n</em> 个圆盘从一根柱子移到另一根柱子，列出弗雷姆–斯图尔特算法（见[第 8.1 节](dm-8-1.md)[习题 38](dm-8-1.md#b191) 前的说明）的全部移动步骤。

<a id="b158"></a>

<strong>3.</strong> 给定一个正整数 <em>n</em>，列出所有长度为 <em>n</em> 且不含两个连续的 0 的比特序列。

<a id="b159"></a>

<strong>4.</strong> 给定一个大于 1 的整数 <em>n</em>，写出给 <em>n</em> + 1 个变量的乘积加括号的所有方法。

<a id="b160"></a>

<strong>5.</strong> 给定由 <em>n</em> 场报告组成的集合，以及每场报告的起止时间和参加人数，利用动态规划从中选取一些报告，安排在同一个报告厅举行，使参加总人次最多。

<a id="b161"></a>

<strong>6.</strong> 给定矩阵 <strong>A</strong><sub><strong>1</strong></sub>, <strong>A</strong><sub><strong>2</strong></sub>, … , <strong>A</strong><sub><strong><em>n</em></strong></sub>，其维数分别为 <em>m</em><sub>1</sub> × <em>m</em><sub>2</sub><em>, m</em><sub>2</sub> × <em>m</em><sub>3</sub>, … <em>, m</em><sub><em>n</em></sub> × <em>m</em><sub><em>n</em></sub><sub>+1</sub>，且各矩阵的元素均为整数。按[第 8.1 节](dm-8-1.md)[习题 57](dm-8-1.md#b232) 的思路，利用动态规划求计算 <strong>A</strong><sub><strong>1</strong></sub><strong>A</strong><sub><strong>2</strong></sub> ⋯ <strong>A</strong><sub><strong><em>n</em></strong></sub> 所需的最少整数乘法次数。

<a id="b162"></a>

<strong>7.</strong> 给定递推关系 <em>a</em><sub><em>n</em></sub> = <em>c</em><sub>1</sub><em>a</em><sub><em>n</em></sub><sub>−1</sub> + <em>c</em><sub>2</sub><em>a</em><sub><em>n</em></sub><sub>−2</sub>（其中 <em>c</em><sub>1</sub> 和 <em>c</em><sub>2</sub> 为实数）、初始条件 <em>a</em><sub>0</sub> = <em>C</em><sub>0</sub> 和 <em>a</em><sub>1</sub> = <em>C</em><sub>1</sub> 以及正整数 <em>k</em>，用迭代法求 <em>a</em><sub><em>k</em></sub>。

<a id="b163"></a>

<strong>8.</strong> 给定递推关系 <em>a</em><sub><em>n</em></sub> = <em>c</em><sub>1</sub><em>a</em><sub><em>n</em></sub><sub>−1</sub> + <em>c</em><sub>2</sub><em>a</em><sub><em>n</em></sub><sub>−2</sub> 和初始条件 <em>a</em><sub>0</sub> = <em>C</em><sub>0</sub>、<em>a</em><sub>1</sub> = <em>C</em><sub>1</sub>，求其唯一解。

<a id="b164"></a>

<strong>9.</strong> 给定形如 <em>f</em> (<em>n</em>) = <em>af</em> (<em>n</em>∕<em>b</em>) + <em>c</em> 的递推关系（其中 <em>a</em> 为实数，<em>b</em> 为正整数，<em>c</em> 为实数）以及正整数 <em>k</em>，用迭代法求 <em>f</em> (<em>b</em><sup><em>k</em></sup>)。

<a id="b165"></a>

<strong>10.</strong> 给定 3 个集合的交集的元素个数、每两个集合的交集的元素个数以及每个集合的元素个数，求它们的并集的元素个数。

<a id="b166"></a>

<strong>11.</strong> 给定一个正整数 <em>n</em>，写出计算 <em>n</em> 个集合的并集的元素个数的公式。

<a id="b167"></a>

<strong>12.</strong> 给定正整数 <em>m</em> 和 <em>n</em>，求从含 <em>m</em> 个元素的集合到含 <em>n</em> 个元素的集合的满射个数。

<a id="b168"></a>

<strong>13.</strong> 给定一个正整数 <em>n</em>，列出集合 {1, 2, 3, … <em>, n</em>} 的所有错排。

<a id="b169"></a>

## 计算与探索

<a id="b170"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b171"></a>

<strong>1.</strong> 求 <em>f</em><sub>100</sub>, <em>f</em><sub>500</sub> 和 <em>f</em><sub>1000</sub> 的精确值，其中 <em>f</em><sub><em>n</em></sub> 为第 <em>n</em> 个斐波那契数。

<a id="b172"></a>

<strong>2.</strong> 分别求大于 1,000,000、大于 1,000,000,000 和大于 1,000,000,000,000 的最小斐波那契数。

<a id="b173"></a>

<strong>3.</strong> 尽可能多地找出为素数的斐波那契数。目前尚不清楚这样的数是否有无穷多个。

<a id="b174"></a>

<strong>4.</strong> 写出解决有 10 个圆盘的汉诺塔问题所需的全部移动步骤。

<a id="b175"></a>

<strong>5.</strong> 根据管家谜题的规则，使用 4 根柱子，按弗雷姆–斯图尔特算法把 20 个圆盘从一根柱子移到另一根柱子。写出所需的全部移动步骤。

<a id="b176"></a>

<strong>6.</strong> 对于有 <em>n</em> 个圆盘的管家谜题，证明所需的移动次数不可能少于采用最优 <em>k</em> 值的弗雷姆–斯图尔特算法的移动次数，从而对尽可能多的整数 <em>n</em> 验证弗雷姆猜想。

<a id="b177"></a>

<strong>7.</strong> 对包括 16、64、256 和 1024 在内的不同整数 <em>n</em>，分别用[第 8.3 节](dm-8-3.md)[例 4](dm-8-3.md#b18) 中介绍的快速乘法和标准整数乘法算法（[第 4.2 节](dm-4-2.md)[算法 3](dm-4-2.md#b100)）将两个 <em>n</em> 位二进制整数相乘，计算所需的运算次数。

<a id="b178"></a>

<strong>8.</strong> 对包括 4、16、64 和 128 在内的不同整数 <em>n</em>，分别用[第 8.3 节](dm-8-3.md)[例 5](dm-8-3.md#b30) 中介绍的快速矩阵乘法和标准矩阵乘法算法（[第 3.3 节](dm-3-3.md)[算法 1](dm-3-3.md#b49)）将两个 <em>n</em> × <em>n</em> 矩阵相乘，计算所需的运算次数。

<a id="b179"></a>

<strong>9.</strong> 利用[第 8.6 节](dm-8-6.md)中求不超过 100 的素数个数的方法，求不超过 10,000 的素数的个数。

<a id="b180"></a>

<strong>10.</strong> 列出 {1, 2, 3, 4, 5, 6, 7, 8} 的所有错排。

<a id="b181"></a>

<strong>11.</strong> 对所有不超过 20 的正整数，计算 <em>n</em> 个物体的一个排列为错排的概率，并确定这些概率趋近于 1∕<em>e</em> 的速度有多快。

<a id="b182"></a>

## 写作项目

<a id="b183"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b184"></a>

<strong>1.</strong> 找出斐波那契提出兔子数量建模问题的原始文献。讨论这个问题及斐波那契提出的其他问题，并介绍斐波那契本人的一些情况。

<a id="b185"></a>

<strong>2.</strong> 说明斐波那契数如何出现在各种应用中，例如在叶序（研究植物叶片排列的学问）中、在镜面反射的研究中等。

<a id="b186"></a>

<strong>3.</strong> 描述汉诺塔问题的不同变体，包括使用 3 根以上柱子的变体（如正文和习题中讨论的管家谜题）、圆盘移动方式受限制的变体，以及允许圆盘大小相同的变体。介绍关于解决每种变体所需移动次数的已知结果。

<a id="b187"></a>

<strong>4.</strong> 尽可能多地讨论出现卡特兰数的不同问题。

<a id="b188"></a>

<strong>5.</strong> 讨论理查德·贝尔曼最早应用动态规划的一些问题。

<a id="b189"></a>

<strong>6.</strong> 描述动态规划算法在生物信息学中的作用，包括在 DNA 序列比较、基因比较和 RNA 结构预测中的作用。

<a id="b190"></a>

<strong>7.</strong> 描述动态规划在经济学中的应用，包括如何用它研究最优消费与储蓄。

<a id="b191"></a>

<strong>8.</strong> 说明如何用动态规划解决扔鸡蛋问题，即确定从一栋多层建筑的哪些楼层扔下鸡蛋能保证鸡蛋不破。

<a id="b192"></a>

<strong>9.</strong> 描述安杰伊·佩尔茨找到的乌拉姆问题（见[第 8.3 节](dm-8-3.md)[习题 28](dm-8-3.md#b158)）的解法，其中查找时允许说一次谎。

<a id="b193"></a>

<strong>10.</strong> 讨论乌拉姆问题（见[第 8.3 节](dm-8-3.md)[习题 28](dm-8-3.md#b158)）中查找时允许说多次谎的变体，以及关于这一问题的已知结果。

<a id="b194"></a>

<strong>11.</strong> 定义平面上点集的凸包，并描述求平面点集的凸包的 3 种不同算法，其中包括一种分治算法。

<a id="b195"></a>

<strong>12.</strong> 描述筛法在数论中的应用。利用这些方法已经得出了哪些类型的结果？

<a id="b196"></a>

<strong>13.</strong> 查阅法国古老的配对纸牌游戏 rencontres 的规则。介绍这些规则，并介绍皮埃尔·雷蒙·德·蒙莫尔对 <em>le</em> problème de rencontres（配对问题）的研究。

<a id="b197"></a>

<strong>14.</strong> 描述如何利用指数生成函数解决各种计数问题。

<a id="b198"></a>

<strong>15.</strong> 描述波利亚计数理论，以及可以用这一理论解决的计数问题的类型。

<a id="b199"></a>

<strong>16.</strong> 夫妻入座问题（法语称为 problème des ménages）问的是，安排 <em>n</em> 对夫妇围桌而坐，使男女相间且每对夫妻都不相邻，共有多少种坐法。解释 E. 卢卡斯解决这个问题所用的方法。

<a id="b200"></a>

<strong>17.</strong> 说明如何利用车多项式解决计数问题。
