# 第 7 章复习与项目

原版第 544–550 页 · [English](../en/dm-7-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 7 章　关键术语和结论、复习题](../../references/dm.pdf#page=466)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

样本空间：一项试验的所有可能结果组成的集合

<a id="b3"></a>

事件：一项试验的样本空间的一个子集

<a id="b4"></a>

事件的概率（拉普拉斯定义）：使该事件发生的结果数除以所有可能的结果数

<a id="b5"></a>

概率分布：定义在样本空间 <em>S</em> 的所有结果组成的集合上的函数 <em>p</em>，它对 <em>i</em> = 1, 2, … <em>, n</em> 满足 0 ≤ <em>p</em>(<em>x</em><sub><em>i</em></sub>) ≤ 1，且满足 $\sum^{n}_{i=1}p(x_{i})=1$，其中 <em>x</em><sub>1</sub>, … <em>, x</em><sub><em>n</em></sub> 为各个可能的结果

<a id="b6"></a>

事件 <strong><em>E</em></strong> 的概率：<em>E</em> 中各结果的概率之和

<a id="b7"></a>

<strong><em>p</em></strong><strong>(</strong><strong><em>E</em></strong><strong>∣</strong><strong><em>F</em></strong>)（给定 <strong><em>F</em></strong> 时 <strong><em>E</em></strong> 的条件概率）：比值 <em>p</em>(<em>E</em> ∩ <em>F</em>)∕<em>p</em>(<em>F</em>)

<a id="b8"></a>

独立事件：满足 <em>p</em>(<em>E</em> ∩ <em>F</em>) = <em>p</em>(<em>E</em>)<em>p</em>(<em>F</em>) 的事件 <em>E</em> 和 <em>F</em>

<a id="b9"></a>

两两独立的事件：对于所有满足 1 ≤ <em>j &lt; k</em> ≤ <em>n</em> 的整数对 <em>i</em> 和 <em>j</em>，均有 <em>p</em>(<em>E</em><sub><em>i</em></sub> ∩ <em>E</em><sub><em>j</em></sub>) = <em>p</em>(<em>E</em><sub><em>i</em></sub>)<em>p</em>(<em>E</em><sub><em>j</em></sub>) 的事件 <em>E</em><sub>1</sub><em>, E</em><sub>2</sub>, … <em>, E</em><sub><em>n</em></sub>

> 校注　定义中事件的下标是 i 和 j，末尾的 1 ≤ j &lt; k ≤ n 应为 1 ≤ i &lt; j ≤ n。

<a id="b10"></a>

相互独立的事件：只要 <em>i</em><sub><em>j</em></sub><em>, j</em> = 1, 2, … <em>, m</em> 是满足 1 ≤ <em>i</em><sub>1</sub> <em>&lt; i</em><sub>2</sub> <em>&lt;</em> ⋯ <em>&lt;</em> <em>i</em><sub><em>m</em></sub> ≤ <em>n</em> 且 <em>m</em> ≥ 2 的整数，就有 $p(E_{i_1}\cap E_{i_2}\cap\cdots\cap E_{i_m})=p(E_{i_1})p(E_{i_2})\cdots p(E_{i_m})$ 的事件 <em>E</em><sub>1</sub><em>, E</em><sub>2</sub>, … <em>, E</em><sub><em>n</em></sub>

<a id="b11"></a>

随机变量：给试验的每个可能结果赋予一个实数的函数

<a id="b12"></a>

随机变量 <strong><em>X</em></strong> 的分布：对所有 <em>r</em> ∈ <em>X</em>(<em>S</em>)，由有序对 (<em>r, p</em>(<em>X</em> = <em>r</em>)) 组成的集合

<a id="b13"></a>

均匀分布：给有限集合的各个元素赋予相等的概率

<a id="b14"></a>

随机变量的期望值：以各结果的概率为权重，对随机变量的取值求得的加权平均值，即 <em>E</em>(<em>X</em>) = $\sum_{s\in S}p(s)X(s)$

<a id="b15"></a>

几何分布：随机变量 <em>X</em> 的一种分布，其中存在满足 0 ≤ <em>p</em> ≤ 1 的实数 <em>p</em>，使得对 <em>k</em> = 1, 2, … 均有 <em>p</em>(<em>X</em> = <em>k</em>) = (1 − <em>p</em>)<sup><em>k</em></sup><sup>−1</sup><em>p</em>

> 校注　与第 7.4 节定义 2 一样，这里的参数范围应为 0 &lt; p ≤ 1。取 p = 0 时，所列概率之和为 0。

<a id="b16"></a>

独立随机变量：对任意实数 <em>r</em><sub>1</sub> 和 <em>r</em><sub>2</sub> 均有 <em>p</em>(<em>X</em> = <em>r</em><sub>1</sub> 且 <em>Y</em> = <em>r</em><sub>2</sub>) = <em>p</em>(<em>X</em> = <em>r</em><sub>1</sub>)<em>p</em>(<em>Y</em> = <em>r</em><sub>2</sub>) 的随机变量 <em>X</em> 和 <em>Y</em>

<a id="b17"></a>

随机变量 <strong><em>X</em></strong> 的方差：<em>X</em> 的取值与其期望值 <em>E</em>(<em>X</em>) 之差的平方的加权平均值，权重为各结果的概率，即 $V(X)=\textstyle\sum_{s\in S}(X(s)-E(X))^2p(s)$

<a id="b18"></a>

随机变量 <strong><em>X</em></strong> 的标准差：<em>X</em> 的方差的平方根，即 $\sigma(X)=\sqrt{V(X)}$

<a id="b19"></a>

伯努利试验：只有两种可能结果的试验

<a id="b20"></a>

概率算法（或蒙特卡罗算法）：在一个或多个步骤中进行随机选择的算法

<a id="b21"></a>

概率方法：证明集合中存在具有某些性质的对象的一种方法，具体做法是给各对象赋予概率，并证明对象具有这些性质的概率为正

<a id="b22"></a>

结果

<a id="b23"></a>

进行 <em>n</em> 次独立伯努利试验，恰好成功 <em>k</em> 次的概率等于 <em>C</em>(<em>n, k</em>)<em>p</em><sup><em>k</em></sup><em>q</em><sup><em>n</em></sup><sup>−</sup><sup><em>k</em></sup>，其中 <em>p</em> 为成功的概率，<em>q</em> = 1 − <em>p</em> 为失败的概率。

<a id="b24"></a>

贝叶斯定理：若 <em>E</em> 和 <em>F</em> 为样本空间 <em>S</em> 中的事件，且 <em>p</em>(<em>E</em>) ≠ 0、<em>p</em>(<em>F</em>) ≠ 0，则

<a id="b25"></a>

$p(F\mid E)=\dfrac{p(E\mid F)p(F)}{p(E\mid F)p(F)+p(E\mid\overline F)p(\overline F)}$<em>.</em>

<a id="b26"></a>

$E(X)=\sum_{r\in X(S)}p(X=r)r$.

<a id="b27"></a>

期望的线性性：若 <em>X</em><sub>1</sub>, <em>X</em><sub>2</sub>, … <em>, X</em><sub><em>n</em></sub> 是随机变量，则 <em>E</em>(<em>X</em><sub>1</sub> + <em>X</em><sub>2</sub> + ⋯ + <em>X</em><sub><em>n</em></sub>) = <em>E</em>(<em>X</em><sub>1</sub>) + <em>E</em>(<em>X</em><sub>2</sub>) + ⋯ + <em>E</em>(<em>X</em><sub><em>n</em></sub>)。

<a id="b28"></a>

若 <em>X</em> 和 <em>Y</em> 为相互独立的随机变量，则 <em>E</em>(<em>XY</em>) = <em>E</em>(<em>X</em>)<em>E</em>(<em>Y</em>)。

<a id="b29"></a>

比耶奈梅公式：若 <em>X</em><sub>1</sub><em>, X</em><sub>2</sub>, … <em>, X</em><sub><em>n</em></sub> 为相互独立的随机变量，则 <em>V</em>(<em>X</em><sub>1</sub> + <em>X</em><sub>2</sub> + ⋯ + <em>X</em><sub><em>n</em></sub>) = <em>V</em>(<em>X</em><sub>1</sub>) + <em>V</em>(<em>X</em><sub>2</sub>) + ⋯ + <em>V</em>(<em>X</em><sub><em>n</em></sub>)。

<a id="b30"></a>

切比雪夫不等式：<em>p</em>(|<em>X</em>(<em>s</em>) − <em>E</em>(<em>X</em>)| ≥ <em>r</em>) ≤ <em>V</em>(<em>X</em>)∕<em>r</em><sup>2</sup>，其中 <em>X</em> 是概率函数为 <em>p</em> 的随机变量，<em>r</em> 是正实数。

<a id="b31"></a>

## 复习题

<a id="b32"></a>

<strong>1. a)</strong> 在所有结果等可能出现的情形下，给出事件概率的定义。

<a id="b33"></a>

<strong>b)</strong> 某种彩票从前 50 个正整数中选出 6 个不同的中奖号码，你选中这 6 个中奖号码的概率是多少？

<a id="b34"></a>

<strong>2. a)</strong> 赋予有限样本空间中各个结果的概率应满足什么条件？

<a id="b35"></a>

<strong>b)</strong> 若正面出现的频率是反面的 3 倍，应给正面朝上和反面朝上这两种结果分别赋予多大的概率？

<a id="b36"></a>

<strong>3. a)</strong> 定义给定事件 <em>F</em> 时事件 <em>E</em> 的条件概率。

<a id="b37"></a>

<strong>b)</strong> 设 <em>E</em> 为掷一枚骰子时出现偶数点的事件，<em>F</em> 为掷出 1、2 或 3 点的事件。给定 <em>E</em> 时 <em>F</em> 的概率是多少？

<a id="b38"></a>

<strong>4. a)</strong> 在什么条件下，两个事件 <em>E</em> 和 <em>F</em> 相互独立？

<a id="b39"></a>

<strong>b)</strong> 设 <em>E</em> 为掷一枚均匀的骰子时出现偶数点的事件，<em>F</em> 为掷出 5 或 6 点的事件。<em>E</em> 和 <em>F</em> 是否相互独立？

<a id="b40"></a>

<strong>5. a)</strong> 什么是随机变量？

<a id="b41"></a>

<strong>b)</strong> 掷两枚骰子，随机变量 <em>X</em> 取两枚骰子的点数中的较大者。这个随机变量有哪些可能的取值？

<a id="b42"></a>

<strong>6. a)</strong> 给出随机变量 <em>X</em> 的期望值的定义。

<a id="b43"></a>

<strong>b)</strong> 掷两枚骰子，随机变量 <em>X</em> 取两枚骰子的点数中的较大者。这个随机变量的期望值是多少？

<a id="b44"></a>

<strong>7. a)</strong> 对于一个只有有限多个可能输入值的算法，说明如何把它的平均情况计算复杂度解释为一个期望值。

<a id="b45"></a>

<strong>b)</strong> 若待查找元素在列表中的概率为 1∕3，且它等于列表中 <em>n</em> 个元素中任意一个的可能性相同，则线性查找算法的平均情况计算复杂度是多少？

<a id="b46"></a>

<strong>8. a)</strong> 什么是伯努利试验？

<a id="b47"></a>

<strong>b)</strong> <em>n</em> 次独立伯努利试验中成功 <em>k</em> 次的概率是多少？

<a id="b48"></a>

<strong>c)</strong> <em>n</em> 次独立伯努利试验中成功次数的期望值是多少？

<a id="b49"></a>

<strong>9. a)</strong> 随机变量的期望具有线性性是什么意思？

<a id="b50"></a>

<strong>b)</strong> 当帽子寄存处的服务员随机发还帽子时，如何利用期望的线性性求拿到自己帽子的人数的期望值？

<a id="b51"></a>

<strong>10. a)</strong> 若允许有很小的出错概率，如何利用概率来解决判定问题？

<a id="b52"></a>

<strong>b)</strong> 若愿意接受很小的出错概率，如何快速判定一个正整数是否为素数？

<a id="b53"></a>

<strong>11.</strong> 叙述贝叶斯定理。设 <em>E</em> 和 <em>F</em> 是样本空间 <em>S</em> 中的事件，若 $p(E\mid F)=1/3,p(E\mid\overline{F})=1/4$ 且 <em>p</em>(<em>F</em>) = 2∕3，利用该定理求 <em>p</em>(<em>F</em> ∣ <em>E</em>)。

<a id="b54"></a>

<strong>12. a)</strong> 说一个随机变量服从参数为 <em>p</em> 的几何分布是什么意思？

<a id="b55"></a>

<strong>b)</strong> 参数为 <em>p</em> 的几何分布的均值是多少？

<a id="b56"></a>

<strong>13. a)</strong> 什么是随机变量的方差？

<a id="b57"></a>

<strong>b)</strong> 成功概率为 <em>p</em> 的伯努利试验的方差是多少？

<a id="b58"></a>

<strong>14. a)</strong> <em>n</em> 个相互独立的随机变量之和的方差是多少？

<a id="b59"></a>

<strong>b)</strong> 进行 <em>n</em> 次独立伯努利试验，每次成功的概率为 <em>p</em>，成功次数的方差是多少？

<a id="b60"></a>

<strong>15.</strong> 关于随机变量偏离其均值的幅度超过某一给定值的概率，切比雪夫不等式告诉了我们什么？

<a id="b61"></a>

## 补充练习

<a id="b62"></a>

<strong>1.</strong> 某种彩票的每个中奖号码都是 1 到 40（含两端）之间的整数。选出的中奖号码为 6 个连续整数的概率是多少？

[答案](dm-answers-7.md#b91)

<a id="b63"></a>

<strong>2.</strong> 2012 年，“超级百万”彩票的规则是，彩民从 1 到 56（含两端）中选出 5 个不同的整数，再从 1 到 46 中选出第 6 个整数，它可以与前 5 个数中的一个相同。若所选的前 5 个号码与开出的前 5 个号码相符，且第 6 个号码也与开出的第 6 个号码相符，彩民就中头奖。

[题解](dm-sup-7-supp.md#b0)

<a id="b64"></a>

<strong>a)</strong> 彩民中头奖的概率是多少？

<a id="b65"></a>

<strong>b)</strong> 彩民猜中开出的前 5 个号码但未猜中第 6 个号码，从而赢得 250,000 美元的概率是多少？

<a id="b66"></a>

<strong>c)</strong> 彩民恰好猜中前 5 个号码中的 3 个且猜中第 6 个号码，或猜中前 5 个号码中的 4 个但未猜中第 6 个号码，从而赢得 150 美元的概率是多少？

<a id="b67"></a>

<strong>d)</strong> 若猜中前 5 个号码中的至少 3 个或猜中最后一个号码就能获奖，彩民获奖的概率是多少？

<a id="b68"></a>

<strong>3.</strong> 2012 年，“强力球”彩票的规则是，彩民从 1 到 59（含两端）中选出 5 个不同的整数，再从 1 到 39 中选出第 6 个整数，它可以与前 5 个数中的一个相同。若所选的前 5 个号码与开出的前 5 个号码相符，且第 6 个号码也与开出的第 6 个号码相符，彩民就中头奖。

[答案](dm-answers-7.md#b92)

<a id="b69"></a>

<strong>a)</strong> 彩民中头奖的概率是多少？

<a id="b70"></a>

<strong>b)</strong> 彩民猜中开出的前 5 个号码但未猜中第 6 个号码，从而赢得 200,000 美元的概率是多少？

<a id="b71"></a>

<strong>c)</strong> 彩民恰好猜中前 5 个号码中的 3 个且猜中第 6 个号码，或猜中前 5 个号码中的 4 个但未猜中第 6 个号码，从而赢得 100 美元的概率是多少？

<a id="b72"></a>

<strong>d)</strong> 若猜中前 5 个号码中的至少 3 个或猜中最后一个号码就能获奖，彩民获奖的概率是多少？

<a id="b73"></a>

<strong>4.</strong> 一手 13 张牌中没有对子的概率是多少？

[题解](dm-sup-7-supp.md#b7)

<a id="b74"></a>

<strong>5.</strong> 一手 13 张的桥牌出现下列各情形的概率是多少？

[答案](dm-answers-7.md#b93)

<a id="b75"></a>

<strong>a)</strong> 13 张全是红桃。

<a id="b76"></a>

<strong>b)</strong> 13 张牌花色相同。

<a id="b77"></a>

<strong>c)</strong> 7 张黑桃，6 张梅花。

<a id="b78"></a>

<strong>d)</strong> 一种花色有 7 张，另一种花色有 6 张。

<a id="b79"></a>

<strong>e)</strong> 4 张方块，6 张红桃，2 张黑桃，1 张梅花。

<a id="b80"></a>

<strong>f)</strong> 4 种花色分别有 4 张、6 张、2 张和 1 张。

<a id="b81"></a>

<strong>6.</strong> 一手 7 张的扑克牌出现下列各情形的概率是多少？

[题解](dm-sup-7-supp.md#b8)

<a id="b82"></a>

<strong>a)</strong> 一种点数有 4 张，另一种点数有 3 张。

<a id="b83"></a>

<strong>b)</strong> 一种点数有 3 张，另两种不同的点数各有 1 对。

<a id="b84"></a>

<strong>c)</strong> 3 种不同的点数各有 1 对，第四种点数有 1 张。

<a id="b85"></a>

<strong>d)</strong> 两种不同的点数各有 1 对，第三、第四、第五种点数各有 1 张。

<a id="b86"></a>

<strong>e)</strong> 7 张牌点数各不相同。

<a id="b87"></a>

<strong>f)</strong> 7 张牌构成同花。

<a id="b88"></a>

<strong>g)</strong> 7 张牌构成顺子。

<a id="b89"></a>

<strong>h)</strong> 7 张牌构成同花顺。

<a id="b90"></a>

八面体骰子有 8 个面，分别标有 1 到 8。

<a id="b91"></a>

<strong>7. a)</strong> 掷一枚均匀的八面体骰子，出现的点数的期望值是多少？

[答案](dm-answers-7.md#b94)

<a id="b92"></a>

<strong>b)</strong> 掷一枚均匀的八面体骰子，出现的点数的方差是多少？

<a id="b93"></a>

十二面体骰子有 12 个面，分别标有 1 到 12。

<a id="b94"></a>

<strong>8. a)</strong> 掷一枚均匀的十二面体骰子，出现的点数的期望值是多少？

[题解](dm-sup-7-supp.md#b17)

<a id="b95"></a>

<strong>b)</strong> 掷一枚均匀的十二面体骰子，出现的点数的方差是多少？

<a id="b96"></a>

<strong>9.</strong> 假设掷一对均匀的八面体骰子。

[答案](dm-answers-7.md#b95)

<a id="b97"></a>

<strong>a)</strong> 掷出的点数之和的期望值是多少？

<a id="b98"></a>

<strong>b)</strong> 掷出的点数之和的方差是多少？

<a id="b99"></a>

<strong>10.</strong> 假设掷一对均匀的十二面体骰子。

[题解](dm-sup-7-supp.md#b19)

<a id="b100"></a>

<strong>a)</strong> 掷出的点数之和的期望值是多少？

<a id="b101"></a>

<strong>b)</strong> 掷出的点数之和的方差是多少？

<a id="b102"></a>

<strong>11.</strong> 假设同时掷一枚均匀的标准骰子（正方体）和一枚均匀的八面体骰子。

[答案](dm-answers-7.md#b96)

<a id="b103"></a>

<strong>a)</strong> 掷出的点数之和的期望值是多少？

<a id="b104"></a>

<strong>b)</strong> 掷出的点数之和的方差是多少？

<a id="b105"></a>

<strong>12.</strong> 假设同时掷一枚均匀的八面体骰子和一枚均匀的十二面体骰子。

[题解](dm-sup-7-supp.md#b21)

<a id="b106"></a>

<strong>a)</strong> 掷出的点数之和的期望值是多少？

<a id="b107"></a>

<strong>b)</strong> 掷出的点数之和的方差是多少？

<a id="b108"></a>

<strong>13.</strong> 假设 <em>n</em> 个人（<em>n</em> ≥ 3）玩“找出与众不同者”的游戏，决定下一轮茶点由谁买单。<em>n</em> 个人各拿一枚均匀的硬币，同时抛出。若只有一枚硬币与其余硬币朝上的面不同，就由抛出这枚硬币的人买单。否则，大家就重新抛硬币，直到恰有一枚硬币与其他所有硬币朝上的面不同为止。

[答案](dm-answers-7.md#b97)

<a id="b109"></a>

<strong>a)</strong> 只抛一轮硬币就能选出与众不同者的概率是多少？

<a id="b110"></a>

<strong>b)</strong> 恰好在第 <em>k</em> 轮抛硬币时选出与众不同者的概率是多少？

<a id="b111"></a>

<strong>c)</strong> 从 <em>n</em> 人中选出与众不同者，所需抛硬币轮数的期望值是多少？

<a id="b112"></a>

<strong>14.</strong> 设 <em>p</em> 和 <em>q</em> 是素数，且 <em>n</em> = <em>pq</em>。随机选取一个小于 <em>n</em> 的正整数，它既不能被 <em>p</em> 整除也不能被 <em>q</em> 整除的概率是多少？

[题解](dm-sup-7-supp.md#b23)

<a id="b113"></a>

∗15. 设 <em>m</em> 和 <em>n</em> 是正整数。随机选取一个小于 <em>mn</em> 的正整数，它既不能被 <em>m</em> 整除也不能被 <em>n</em> 整除的概率是多少？

[答案](dm-answers-7.md#b98)

<a id="b114"></a>

<strong>16.</strong> 设 <em>E</em><sub>1</sub><em>, E</em><sub>2</sub>, … <em>, E</em><sub><em>n</em></sub> 是 <em>n</em> 个事件，对 <em>i</em> = 1, 2, … <em>, n</em> 都有 <em>p</em>(<em>E</em><sub><em>i</em></sub>) <em>&gt;</em> 0。证明

[题解](dm-sup-7-supp.md#b24)

<a id="b115"></a>

<em>p</em>(<em>E</em><sub>1</sub> ∩ <em>E</em><sub>2</sub> ∩ ⋯ ∩ <em>E</em><sub><em>n</em></sub>) = <em>p</em>(<em>E</em><sub>1</sub>)<em>p</em>(<em>E</em><sub>2</sub> ∣ <em>E</em><sub>1</sub>)<em>p</em>(<em>E</em><sub>3</sub> ∣ <em>E</em><sub>1</sub> ∩ <em>E</em><sub>2</sub>) ⋯ <em>p</em>(<em>E</em><sub><em>n</em></sub> ∣ <em>E</em><sub>1</sub> ∩ <em>E</em><sub>2</sub> ∩ ⋯ ∩ <em>E</em><sub><em>n</em></sub><sub>−1</sub>)<em>.</em>

<a id="b116"></a>

<strong>17.</strong> 盒子里有 3 张卡片。一张两面都是黑色，一张两面都是红色，第三张一面黑色、一面红色。随机抽出一张卡片，只观察其中一面。

[答案](dm-answers-7.md#b100)

<a id="b117"></a>

<strong>a)</strong> 若观察到的一面是黑色，另一面也是黑色的概率是多少？

<a id="b118"></a>

<strong>b)</strong> 另一面的颜色与观察到的这一面相同的概率是多少？

<a id="b119"></a>

<strong>18.</strong> 抛一枚均匀的硬币 <em>n</em> 次，正面和反面出现次数相同的概率是多少？

[题解](dm-sup-7-supp.md#b26)

<a id="b120"></a>

<strong>19.</strong> 随机选取一个长度为 10 的比特串，它是回文串的概率是多少？

[答案](dm-answers-7.md#b101)

<a id="b121"></a>

<strong>20.</strong> 随机选取一个长度为 11 的比特串，它是回文串的概率是多少？

[题解](dm-sup-7-supp.md#b27)

<a id="b122"></a>

<strong>21.</strong> 考虑下面的游戏。一人反复抛一枚硬币，直到出现正面为止。若第 <em>n</em> 次抛掷时首次出现正面，此人便得到 2<sup><em>n</em></sup> 美元。

[答案](dm-answers-7.md#b102)

<a id="b123"></a>

<strong>a)</strong> 设随机变量 <em>X</em> 等于此人赢得的金额。证明 <em>X</em> 的期望值不存在（即为无穷大）。证明，理性的赌徒，即只要参与游戏的费用不超过预期收益就愿意付费参与的人，应当愿意为参加这个游戏下注任意金额。（这称为圣彼得堡悖论，英文为 <strong>St</strong>. Petersburg paradox。你认为为什么称它为悖论？）

<a id="b124"></a>

<strong>b)</strong> 假设在第 <em>n</em> 次抛掷时首次出现正面且 <em>n &lt;</em> 8，此人就得到 2<sup><em>n</em></sup> 美元；若第 8 次或更晚才首次出现正面，就得到 2<sup>8</sup> = 256 美元。此人赢得的金额的期望值是多少？一个人应当愿意付多少钱来玩这个游戏？

<a id="b125"></a>

<strong>22.</strong> 设把 <em>n</em> 个球投入 <em>b</em> 个箱子，每个球落入任一箱子的可能性相同，且各次投掷相互独立。

[题解](dm-sup-7-supp.md#b28)

<a id="b126"></a>

<strong>a)</strong> 求某个特定的球落入指定箱子的概率。

<a id="b127"></a>

<strong>b)</strong> 落入某个指定箱子的球数的期望值是多少？

<a id="b128"></a>

<strong>c)</strong> 要使某个指定箱子里有球，所需投球次数的期望值是多少？∗d) 要使每个箱子里都有球，所需投球次数的期望值是多少？\[提示：设已有 <em>i</em> − 1 个箱子里有球后，使第 <em>i</em> 个箱子也有球还需投球 <em>X</em><sub><em>i</em></sub> 次。求 <em>E</em>(<em>X</em><sub><em>i</em></sub>)，并利用期望的线性性质。\]

<a id="b129"></a>

<strong>23.</strong> 设 <em>A</em> 和 <em>B</em> 是两个事件，其概率分别为 <em>p</em>(<em>A</em>) = 3∕4 和 <em>p</em>(<em>B</em>) = 1∕3。

[答案](dm-answers-7.md#b103)

<a id="b130"></a>

<strong>a)</strong> <em>p</em>(<em>A</em> ∩ <em>B</em>) 最大可以是多少？最小可以是多少？举例说明 <em>p</em>(<em>A</em> ∩ <em>B</em>) 可以取到这两个极值。

<a id="b131"></a>

<strong>b)</strong> <em>p</em>(<em>A</em> ∪ <em>B</em>) 最大可以是多少？最小可以是多少？举例说明 <em>p</em>(<em>A</em> ∪ <em>B</em>) 可以取到这两个极值。

<a id="b132"></a>

<strong>24.</strong> 设 <em>A</em> 和 <em>B</em> 是两个事件，其概率分别为 <em>p</em>(<em>A</em>) = 2∕3 和 <em>p</em>(<em>B</em>) = 1∕2。

[题解](dm-sup-7-supp.md#b32)

<a id="b133"></a>

<strong>a)</strong> <em>p</em>(<em>A</em> ∩ <em>B</em>) 最大可以是多少？最小可以是多少？举例说明 <em>p</em>(<em>A</em> ∩ <em>B</em>) 可以取到这两个极值。

<a id="b134"></a>

<strong>b)</strong> <em>p</em>(<em>A</em> ∪ <em>B</em>) 最大可以是多少？最小可以是多少？举例说明 <em>p</em>(<em>A</em> ∪ <em>B</em>) 可以取到这两个极值。

<a id="b135"></a>

<strong>25.</strong> 回顾 7.2 节[定义 5](dm-7-2.md#b96)，若对任意满足 1 ≤ <em>i</em><sub>1</sub> <em>&lt; i</em><sub>2</sub> <em>&lt;</em> ⋯ <em>&lt;</em> <em>i</em><sub><em>m</em></sub> ≤ <em>n</em> 且 <em>m</em> ≥ 2 的整数 <em>i</em><sub><em>j</em></sub><em>, j</em> = 1, 2, … <em>, m</em>，都有 $p(E_{i_1}\cap E_{i_2}\cap\cdots\cap E_{i_m})=p(E_{i_1})p(E_{i_2})\cdots p(E_{i_m})$，则称事件 <em>E</em><sub>1</sub><em>, E</em><sub>2</sub>, … <em>, E</em><sub><em>n</em></sub> 相互独立。

[答案](dm-answers-7.md#b105)

<a id="b136"></a>

<strong>a)</strong> 写出三个事件 <em>E</em><sub>1</sub><em>, E</em><sub>2</sub> 和 <em>E</em><sub>3</sub> 相互独立所需满足的条件。

<a id="b137"></a>

<strong>b)</strong> 抛一枚均匀的硬币 3 次。设 <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub> 和 <em>E</em><sub>3</sub> 分别是第一次出现正面、第二次出现反面和第三次出现反面的事件。<em>E</em><sub>1</sub>, <em>E</em><sub>2</sub> 和 <em>E</em><sub>3</sub> 是否相互独立？

<a id="b138"></a>

<strong>c)</strong> 抛一枚均匀的硬币 3 次。设 <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub> 和 <em>E</em><sub>3</sub> 分别是第一次出现正面、第三次出现正面和出现偶数次正面的事件。<em>E</em><sub>1</sub>、<em>E</em><sub>2</sub> 和 <em>E</em><sub>3</sub> 是否两两独立？是否相互独立？

<a id="b139"></a>

<strong>d)</strong> 抛一枚均匀的硬币 3 次。设 <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub> 和 <em>E</em><sub>3</sub> 分别是第一次出现正面、第三次出现正面以及第一次和第三次中恰有一次出现正面的事件。<em>E</em><sub>1</sub>, <em>E</em><sub>2</sub> 和 <em>E</em><sub>3</sub> 是否两两独立？是否相互独立？

<a id="b140"></a>

<strong>e)</strong> 要证明 <em>n</em> 个事件相互独立，必须检验多少个条件？

<a id="b141"></a>

<strong>26.</strong> 设 <em>A</em> 和 <em>B</em> 是样本空间 <em>S</em> 中的事件，且 <em>p</em>(<em>A</em>) ≠ 0，<em>p</em>(<em>B</em>) ≠ 0。证明，若 <em>p</em>(<em>B</em> ∣ <em>A</em>) <em>&lt; p</em>(<em>B</em>)，则 <em>p</em>(<em>A</em> ∣ <em>B</em>) <em>&lt; p</em>(<em>A</em>)。

[题解](dm-sup-7-supp.md#b34)

<a id="b142"></a>

习题 27 讨论两个孩子问题。1959 年，马丁·加德纳在《科学美国人》的“数学游戏”专栏中介绍了这个问题。谜题的一种说法是：“我们在街上遇到史密斯先生，他正带着一个小孩散步。他介绍说，这个孩子是他的儿子，又告诉我们他有两个孩子。他的另一个孩子也是儿子的概率是多少？”我们将给出两个合理的答案，说明这道谜题的表述存在歧义，会导致悖论，并介绍如何消除歧义。

<a id="b143"></a>

∗27. a) 用两种不同的方法解这道谜题。先从另一个孩子的性别的概率入手回答问题。然后换一种方法，考虑有两个孩子的家庭的 4 种不同情形，求出所问的概率。

[答案](dm-answers-7.md#b106)

<a id="b144"></a>

<strong>b)</strong> 证明，若还知道史密斯先生是从两个孩子中随机选出一个陪自己散步的，那么谜题的答案就没有歧义了。

<a id="b145"></a>

<strong>c)</strong> 这道谜题还有一种变式：“遇见史密斯先生时，他告诉我们他有两个孩子，其中至少有一个儿子。他的另一个孩子也是儿子的概率是多少？”解答这道变式题，并说明它为什么没有歧义。

<a id="b146"></a>

<strong>28.</strong> 2010 年，谜题设计者加里·福希提出了这样一个问题：“史密斯先生有两个孩子，其中一个是星期二出生的儿子。他有两个儿子的概率是多少？”证明，这道谜题有两个不同的答案，取决于史密斯先生是因为儿子出生在星期二才特别提到他，还是随机选了一个孩子，说出这个孩子的性别和出生在星期几。\[提示：对第一种情况，列举另一个孩子的性别和出生在星期几的所有等可能情形。先考虑年长的孩子是星期二出生的男孩的情况，再考虑年长的孩子并非星期二出生的男孩的情况。\]

[题解](dm-sup-7-supp.md#b35)

<a id="b147"></a>

<strong>29.</strong> 设 <em>X</em> 是样本空间 <em>S</em> 上的随机变量。证明，对任意实数 <em>a</em> 和 <em>b</em>，都有 <em>V</em>(<em>aX</em> + <em>b</em>) = <em>a</em><sup>2</sup><em>V</em>(<em>X</em>)。

[答案](dm-answers-7.md#b107)

<a id="b148"></a>

<strong>30.</strong> 用切比雪夫不等式证明，当帽子寄存处的工作人员随机发还帽子时，无论有多少人寄存帽子，有超过 10 个人拿回自己帽子的概率都不超过 1∕100。\[提示：利用 7.4 节[例 6](dm-7-4.md#b62) 和[习题 43](dm-7-4.md#b301)。\]

[题解](dm-sup-7-supp.md#b36)

<a id="b149"></a>

<strong>31.</strong> 假设事件 <em>E</em><sub><em>j</em></sub>, <em>j</em> = 1, 2, … <em>, m</em> 中至少有一个一定会发生，且至多有两个会发生。证明，若对 <em>j</em> = 1, 2, … <em>, m</em> 有 <em>p</em>(<em>E</em><sub><em>j</em></sub>) = <em>q</em>，且对 1 ≤ <em>j &lt; k</em> ≤ <em>m</em> 有 <em>p</em>(<em>E</em><sub><em>j</em></sub> ∩ <em>E</em><sub><em>k</em></sub>) = <em>r</em>，则 <em>q</em> ≥ 1∕<em>m</em> 且 <em>r</em> ≤ 2∕<em>m</em>。

[答案](dm-answers-7.md#b108)

<a id="b150"></a>

<strong>32.</strong> 证明，若 <em>m</em> 是正整数，进行一系列独立的伯努利试验，每次成功的概率为 <em>p</em>，则第 <em>m</em> 次成功发生在第 (<em>m</em> + <em>n</em>) 次试验的概率为 $\binom{n+m-1}{n}q^{n}p^{m}$。

[题解](dm-sup-7-supp.md#b37)

<a id="b151"></a>

<strong>33.</strong> 购买某种产品可以获赠收藏卡，卡片共有 <em>n</em> 种。假设每次购买这种产品，获得任一种卡片的可能性都相同。设随机变量 <em>X</em> 等于要使每种卡片都至少得到一张所需购买的产品件数。对 <em>j</em> = 0, 1, … <em>, n</em> − 1，设随机变量 <em>X</em><sub><em>j</em></sub> 等于已集齐 <em>j</em> 种不同的卡片后，直到获得一种新卡片为止还需购买的产品件数。

[答案](dm-answers-7.md#b109)

<a id="b152"></a>

<strong>a)</strong> 证明 $X=\sum^{n-1}_{j=0}X_{j}$。

<a id="b153"></a>

<strong>b)</strong> 证明，已集齐 <em>j</em> 种不同的卡片后，下次购买产品获赠的卡片属于新品种的概率为 (<em>n</em> − <em>j</em>)∕<em>n</em>。

<a id="b154"></a>

<strong>c)</strong> 证明 <em>X</em><sub><em>j</em></sub> 服从参数为 (<em>n</em> − <em>j</em>)∕<em>n</em> 的几何分布。

<a id="b155"></a>

<strong>d)</strong> 利用 (a) 和 (c) 的结果证明 $E(X)=n\sum^{n}_{j=1}1/j$。

<a id="b156"></a>

<strong>e)</strong> 若共有 50 种不同的卡片，利用近似式 $\sum^{n}_{j=1}1/j\approx\ln n+\gamma$ 求每种卡片都得到一张所需购买的产品件数的期望值，其中 𝛾 = 0.57721 … 为欧拉常数。

<a id="b157"></a>

<strong>34.</strong> 最大可满足性问题要求为合取范式表示的复合命题中的变量指派真值，使得尽可能多的子句为真。（合取范式将复合命题表示为若干子句的合取，其中每个子句是两个或更多变量或其否定的析取。）例如，在下式中，

[题解](dm-sup-7-supp.md#b38)

<a id="b158"></a>

(<em>p</em> ∨ <em>q</em>) ∧ (<em>p</em> ∨ ¬<em>q</em>) ∧ (¬<em>p</em> ∨ <em>r</em>) ∧ (¬<em>p</em> ∨ ¬<em>r</em>)

<a id="b159"></a>

可以给 <em>p</em>, <em>q</em> 和 <em>r</em> 指派真值，使 3 个子句为真，但无法使 4 个子句都为真。我们将说明，利用概率方法可以为通过给变量指派真值所能使之为真的子句数给出一个下界。

<a id="b160"></a>

<strong>a)</strong> 假设一个用合取范式表示的复合命题含有 <em>n</em> 个变量。若通过抛硬币为每个变量随机选择一个真值，出现正面就赋值为真，出现反面就赋值为假，那么给这 <em>n</em> 个变量指派真值的每种可能方案的概率是多少？

<a id="b161"></a>

<strong>b)</strong> 假设每个子句恰好是两个不同变量或其否定的析取。按 (a) 中的方法随机指派真值时，某个给定子句为真的概率是多少？

<a id="b162"></a>

<strong>c)</strong> 假设复合命题中有 <em>D</em> 个子句。给变量随机指派真值时，为真的子句数的期望值是多少？

<a id="b163"></a>

<strong>d)</strong> 利用 (c) 的结果证明，对于每个用合取范式表示的复合命题，都存在一种给变量指派真值的方法，使至少 3/4 的子句为真。

<a id="b164"></a>

<strong>35.</strong> 将一副标准扑克牌的 52 张牌分发给 4 名玩家，每人手里都有一张 A 的概率是多少？

[答案](dm-answers-7.md#b110)

<a id="b165"></a>

∗36. 下面的方法能生成一个含 <em>n</em> 项的序列的随机排列。首先，交换第 <em>n</em> 项与第 <em>r</em>(<em>n</em>) 项，其中 <em>r</em>(<em>n</em>) 是随机选取的满足 1 ≤ <em>r</em>(<em>n</em>) ≤ <em>n</em> 的整数。接着，将所得序列中的第 (<em>n</em> − 1) 项与第 <em>r</em>(<em>n</em> − 1) 项交换，其中 <em>r</em>(<em>n</em> − 1) 是随机选取的满足 1 ≤ <em>r</em>(<em>n</em> − 1) ≤ <em>n</em> − 1 的整数。继续这个过程，直到 <em>j</em> = <em>n</em>。在第 <em>j</em> 步，将所得序列中的第 (<em>n</em> − <em>j</em> + 1) 项与第 <em>r</em>(<em>n</em> − <em>j</em> + 1) 项交换，其中 <em>r</em>(<em>n</em> − <em>j</em> + 1) 是随机选取的满足 1 ≤ <em>r</em>(<em>n</em> − <em>j</em> + 1) ≤ <em>n</em> − <em>j</em> + 1 的整数。证明采用这一方法时，序列各项的 <em>n</em>! 个不同排列被生成的可能性都相同。［提示：使用数学归纳法，假设对于含 <em>n</em> − 1 项的序列，这一过程生成这 <em>n</em> − 1 项的每个排列的概率都是 1∕(<em>n</em> − 1)!。］

[题解](dm-sup-7-supp.md#b42)

<a id="b166"></a>

## 上机项目

<a id="b167"></a>

> 按下列输入和输出要求编写程序。

<a id="b168"></a>

<strong>1.</strong> 给定满足 0 ≤ <em>p</em> ≤ 1 的实数 <em>p</em>，生成服从成功概率为 <em>p</em> 的伯努利分布的随机数。

<a id="b169"></a>

<strong>2.</strong> 给定正整数 <em>n</em>，生成集合 {1, 2, 3, … <em>, n</em>} 的一个随机排列。（见补充练习中的[练习 36](dm-7-review.md#b165)。）

<a id="b170"></a>

<strong>3.</strong> 给定正整数 <em>m</em> 和 <em>n</em>，生成前 <em>n</em> 个正整数的 <em>m</em> 个随机排列。求出每个排列中的逆序对数，并确定这些排列的平均逆序对数。

<a id="b171"></a>

<strong>4.</strong> 给定正整数 <em>n</em>，模拟连续抛一枚不均匀的硬币 <em>n</em> 次的过程，确定出现正面的次数，其中每次出现正面的概率为 <em>p</em>。显示累计结果。

<a id="b172"></a>

<strong>5.</strong> 给定正整数 <em>n</em> 和 <em>m</em>，生成前 <em>n</em> 个正整数的 <em>m</em> 个随机排列。用插入排序对每个排列进行排序，并统计所用的比较次数。求这 <em>m</em> 个排列所用的平均比较次数。

<a id="b173"></a>

<strong>6.</strong> 给定正整数 <em>n</em> 和 <em>m</em>，生成前 <em>n</em> 个正整数的 <em>m</em> 个随机排列。用冒泡排序的一个变体对每个排列进行排序，并统计所用的比较次数。这个变体一旦完成一趟没有发生任何交换的扫描就终止。求这 <em>m</em> 个排列所用的平均比较次数。

<a id="b174"></a>

<strong>7.</strong> 给定正整数 <em>m</em>，模拟收集购买产品时获赠的卡片的过程，求出集齐一整套 <em>m</em> 种不同的收藏卡所需购买的产品件数。（见补充练习 [33](dm-7-review.md#b151)。）

<a id="b175"></a>

<strong>8.</strong> 给定正整数 <em>m</em> 和 <em>n</em>，模拟放置 <em>n</em> 个键的过程，其中键为 <em>k</em> 的记录放在位置 <em>h</em>(<em>k</em>) = <em>k</em> <strong>mod</strong> <em>m</em>，并确定是否至少发生了一次冲突。

<a id="b176"></a>

<strong>9.</strong> 给定正整数 <em>n</em>，求从集合 {1, 2, … <em>, n</em>} 中选出的 6 个整数恰好是彩票开奖时由机械装置选出的那 6 个整数的概率。

<a id="b177"></a>

<strong>10.</strong> 反复模拟蒙提·霍尔三门问题（[第 7.1 节](dm-7-1.md)[例 10](dm-7-1.md#b72)）中的试验，计算采用各种策略获胜的概率。

<a id="b178"></a>

<strong>11.</strong> 给定一个单词表以及其中各词在垃圾邮件和非垃圾邮件中出现的经验概率，确定一封新邮件是垃圾邮件的概率。

<a id="b179"></a>

## 计算与探索

<a id="b180"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b181"></a>

<strong>1.</strong> 求五张牌扑克中各类牌型出现的概率，并按概率大小给各种牌型排序。

<a id="b182"></a>

<strong>2.</strong> 找出一些条件，使花 1 美元购买一张新泽西州“选 6”彩票所得奖金的期望值超过 1 美元。要中奖，必须从 1 到 49（含两端）的正整数中选中开出的 6 个号码，顺序不限。奖金由所有中奖彩票的持有人平分。务必考虑开奖前奖池中的奖金总额和购买彩票的人数。

<a id="b183"></a>

<strong>3.</strong> 检验大量随机选取的整数对，估计随机选取的两个整数互素的概率。查找给出该概率的定理，将你的结果与正确的概率进行比较。

<a id="b184"></a>

<strong>4.</strong> 要使一群人中至少有两人的生日在一年中的同一天的概率分别达到或超过 70%、80%、90%、95%、98% 和 99%，各需要多少人？

<a id="b185"></a>

<strong>5.</strong> 随机选取由前 100 个正整数组成的集合的 100 个排列，列成一张表。（见补充练习中的[练习 36](dm-7-review.md#b165)。）

<a id="b186"></a>

<strong>6.</strong> 给定一批已经逐一判定是否为垃圾邮件的电子邮件，根据某些特定单词在这些邮件中的出现情况，开发一个贝叶斯过滤器。

<a id="b187"></a>

<strong>7.</strong> 对 <em>n</em> 个人模拟找出抛硬币结果与众不同者的过程（见补充练习中的[练习 13](dm-7-review.md#b108)），其中 3 ≤ <em>n</em> ≤ 10。对 <em>n</em> 的每个取值进行大量试验，根据结果估计找出这个人所需抛掷次数的期望值。你的结果与[第 7.2 节](dm-7-2.md)[练习 29](dm-7-2.md#b256) 的结果一致吗？改变问题的条件，假设恰好有一个人使用不均匀的硬币，其出现正面的概率为 <em>p</em> ≠ 0.5。

<a id="b188"></a>

<strong>8.</strong> 给定正整数 <em>n</em>，模拟帽子寄存员随机把帽子发还给顾客的过程。确定有多少人领回了自己的帽子。

<a id="b189"></a>

## 写作项目

<a id="b190"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b191"></a>

<strong>1.</strong> 叙述概率论的起源及其早期应用，包括卡尔达诺、帕斯卡和拉普拉斯对概率论的应用。

<a id="b192"></a>

<strong>2.</strong> 叙述玩轮盘赌时可以采用的不同下注方式。在美式轮盘赌中，轮盘上有 0 和 00 两个号码，求每种下注方式的获胜概率。哪种下注方式对你最有利？哪种最不利？

<a id="b193"></a>

<strong>3.</strong> 讨论在赌场与庄家玩二十一点时获胜的概率。与庄家对赌的玩家有没有制胜策略？

<a id="b194"></a>

<strong>4.</strong> 研究花旗骰游戏，讨论掷骰者获胜的概率以及这种游戏离公平游戏有多近。

<a id="b195"></a>

<strong>5.</strong> 讨论开发有效的垃圾邮件过滤器所涉及的问题，以及垃圾邮件发送者与试图过滤掉垃圾邮件的人之间这场较量的现状。

<a id="b196"></a>

<strong>6.</strong> 讨论牛顿–佩皮斯问题的历史及其解法。这个问题问的是，以下哪种情况最有可能发生：掷 6 枚骰子，至少有 1 枚出现 6 点，掷 12 枚骰子，至少有 2 枚出现 6 点，还是掷 18 枚骰子，至少有 3 枚出现 6 点？

<a id="b197"></a>

<strong>7.</strong> 说明埃尔德什和雷尼最初是如何使用概率方法的，并介绍这种方法的其他一些应用。

<a id="b198"></a>

<strong>8.</strong> 讨论不同类型的概率算法，并为每种类型举几个例子。
