# 第 5 章复习与项目

原版第 422–428 页 · [English](../en/dm-5-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 5 章　关键术语和结论、复习题](../../references/dm.pdf#page=365)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

序列：定义域为整数集的某个子集的函数

<a id="b3"></a>

等比数列：形如 <em>a</em>, <em>ar</em>, <em>ar</em><sup>2</sup>, … 的序列，其中 <em>a</em> 和 <em>r</em> 为实数

<a id="b4"></a>

等差数列：形如 <em>a</em>, <em>a</em> + <em>d</em>，<em>a</em> + 2<em>d,</em> … 的序列，其中 <em>a</em> 和 <em>d</em> 为实数

<a id="b5"></a>

数学归纳原理：若 <em>P</em>(1) 为真且 ∀<em>k</em>\[<em>P</em>(<em>k</em>) → <em>P</em>(<em>k</em> + 1)\] 为真，则语句 ∀<em>n P</em>(<em>n</em>) 为真。

<a id="b6"></a>

<strong>基础步骤：</strong> 用数学归纳法证明 ∀<em>nP</em>(<em>n</em>) 时对 <em>P</em>(1) 所作的证明

<a id="b7"></a>

<strong>归纳步骤：</strong> 用数学归纳法证明 ∀<em>nP</em>(<em>n</em>) 时，对 <em>P</em>(<em>k</em>) → <em>P</em>(<em>k</em> + 1) 对所有正整数 <em>k</em> 均成立所作的证明

<a id="b8"></a>

强归纳法：若 <em>P</em>(1) 为真且 ∀<em>k</em>\[(<em>P</em>(1) ∧ ⋯ ∧ <em>P</em>(<em>k</em>)) → <em>P</em>(<em>k</em> + 1)\] 为真，则语句 ∀<em>nP</em>(<em>n</em>) 为真。

<a id="b9"></a>

良序原理：每个非空的非负整数集都有一个最小元素。

<a id="b10"></a>

函数的递归定义：指定一组初始值和一条规则来定义函数，该规则用函数在较小整数处的值求出它在某个整数处的值

<a id="b11"></a>

集合的递归定义：指定集合中的一组初始元素和一条由集合中的已有元素得到其他元素的规则来定义集合

<a id="b12"></a>

结构归纳法：证明有关递归定义的集合的结果的一种方法

<a id="b13"></a>

递归算法：将问题化为输入规模更小的同类问题来求解的算法

<a id="b14"></a>

归并排序：将表一分为二，分别对所得的两个表排序，再将结果归并成一个有序表的排序算法

<a id="b15"></a>

迭代：在循环中反复执行某些操作的过程

<a id="b16"></a>

程序正确性：验证一个过程是否总能产生正确的结果

<a id="b17"></a>

<strong>循环不变式：</strong> 在每次执行循环体时都保持为真的性质

<a id="b18"></a>

初始断言：指明程序输入值所具有的性质的语句

<a id="b19"></a>

最终断言：指明程序正确运行时输出值应具有的性质的语句

<a id="b20"></a>

## 复习题

<a id="b21"></a>

<strong>1. a)</strong> 能否利用数学归纳原理找出序列前 <em>n</em> 项的求和公式？

<a id="b22"></a>

<strong>b)</strong> 能否利用数学归纳原理判定一个给定的序列前 <em>n</em> 项的求和公式是否正确？

<a id="b23"></a>

<strong>c)</strong> 求前 <em>n</em> 个正偶数之和的公式，并用数学归纳法证明它。

<a id="b24"></a>

<strong>2. a)</strong> 对哪些正整数 <em>n</em>，有 11<em>n</em> + 17 ≤ 2<sup><em>n</em></sup>？

<a id="b25"></a>

<strong>b)</strong> 用数学归纳法证明你在 (a) 中提出的猜想。

<a id="b26"></a>

<strong>3. a)</strong> 只用 5 美分和 9 美分的邮票能凑出哪些邮资？

<a id="b27"></a>

<strong>b)</strong> 用数学归纳法证明你提出的猜想。

<a id="b28"></a>

<strong>c)</strong> 用强归纳法证明你提出的猜想。

<a id="b29"></a>

<strong>d)</strong> 找出一个不同于 (b) 和 (c) 所给证明的方法来证明你的猜想。

<a id="b30"></a>

<strong>4.</strong> 举出两个不同的使用强归纳法的证明实例。

<a id="b31"></a>

<strong>5. a)</strong> 叙述正整数集的良序原理。

<a id="b32"></a>

<strong>b)</strong> 用这一原理证明每个大于 1 的正整数都可以写成素数的乘积。

<a id="b33"></a>

<strong>6. a)</strong> 若给定 <em>f</em> (1) 以及从 <em>f</em> (<em>n</em> − 1) 求 <em>f</em> (<em>n</em>) 的规则，就递归地定义了一个从正整数集到实数集的函数 <em>f</em>。解释为什么这个函数定义良好。

<a id="b34"></a>

<strong>b)</strong> 给出函数 <em>f</em> (<em>n</em>) = (<em>n</em> + 1)! 的递归定义。

<a id="b35"></a>

<strong>7. a)</strong> 给出斐波那契数的递归定义。

<a id="b36"></a>

<strong>b)</strong> 证明只要 <em>n</em> ≥ 3，就有 <em>f</em><sub><em>n</em></sub> <em>&gt; 𝛼</em><sup><em>n</em></sup><sup>−2</sup>，其中 <em>f</em><sub><em>n</em></sub> 是斐波那契数列的第 <em>n</em> 项，且 𝛼 = (1 + $\sqrt{5})/2$。

<a id="b37"></a>

<strong>8. a)</strong> 若给定 <em>a</em><sub>1</sub> 和 <em>a</em><sub>2</sub>，以及在 <em>n</em> = 3, 4, 5, … 时由 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−1</sub> 求 <em>a</em><sub><em>n</em></sub> 的规则，就递归地定义了序列 <em>a</em><sub><em>n</em></sub>。解释为什么这个序列定义良好。

<a id="b38"></a>

<strong>b)</strong> 若 <em>a</em><sub>1</sub> = 1, <em>a</em><sub>2</sub> = 2，且当 <em>n</em> = 3, 4, 5, … 时 <em>a</em><sub><em>n</em></sub> = <em>a</em><sub><em>n</em></sub><sub>−1</sub> + <em>a</em><sub><em>n</em></sub><sub>−2</sub> + ⋯ + <em>a</em><sub>1</sub>，求 <em>a</em><sub><em>n</em></sub> 的值。

<a id="b39"></a>

<strong>9.</strong> 针对不同的元素集与运算符集，举两个例子说明怎样递归地定义合式公式。

<a id="b40"></a>

<strong>10. a)</strong> 给出字符串长度的递归定义。

<a id="b41"></a>

<strong>b)</strong> 利用 (a) 中的递归定义和结构归纳法证明 <em>l</em>(<em>xy</em>) = <em>l</em>(<em>x</em>) + <em>l</em>(<em>y</em>)。

<a id="b42"></a>

<strong>11. a)</strong> 什么是递归算法？

<a id="b43"></a>

<strong>b)</strong> 描述一个计算序列中 <em>n</em> 个数之和的递归算法。

<a id="b44"></a>

<strong>12.</strong> 描述一个计算两个正整数的最大公约数的递归算法。

<a id="b45"></a>

<strong>13. a)</strong> 描述归并排序算法。

<a id="b46"></a>

<strong>b)</strong> 用归并排序算法把表 4, 10, 1, 5, 3, 8, 7, 2, 6, 9 按递增顺序排列。

<a id="b47"></a>

<strong>c)</strong> 给出归并排序所需比较次数的大 <em>O</em> 估计。

<a id="b48"></a>

<strong>14. a)</strong> 测试计算机程序对某些输入值是否产生正确的输出，能否验证程序总能产生正确的输出？

<a id="b49"></a>

<strong>b)</strong> 证明计算机程序相对于某个初始断言和某个最终断言是部分正确的，能否验证程序总能产生正确的输出？如果不能，还需要什么？

<a id="b50"></a>

<strong>15.</strong> 可以用哪些方法说明一个很长的计算机程序相对于某个初始断言和某个最终断言是部分正确的？

<a id="b51"></a>

<strong>16.</strong> 什么是循环不变式？怎样使用循环不变式？

<a id="b52"></a>

## 补充练习

<a id="b53"></a>

<strong>1.</strong> 用数学归纳法证明：当 <em>n</em> 为正整数时，$\tfrac23+\tfrac29+\tfrac2{27}+$ $\cdots+\frac{2}{3^{n}}=1-\frac{1}{3^{n}}$。

[答案](dm-answers-5.md#b164)

<a id="b54"></a>

<strong>2.</strong> 用数学归纳法证明：当 <em>n</em> 为正整数时，1<sup>3</sup> + 3<sup>3</sup> + 5<sup>3</sup> + ⋯ + (2<em>n</em> + 1)<sup>3</sup> = (<em>n</em> + 1)<sup>2</sup>(2<em>n</em><sup>2</sup> + 4<em>n</em> + 1)。

[题解](dm-sup-5-supp.md#b0)

<a id="b55"></a>

<strong>3.</strong> 用数学归纳法证明：当 <em>n</em> 为正整数时，1 ⋅ 2<sup>0</sup> + 2 ⋅ 2<sup>1</sup> + 3 ⋅ 2<sup>2</sup> + ⋯ + <em>n</em> ⋅ 2<sup><em>n</em></sup><sup>−1</sup> = (<em>n</em> − 1) ⋅ 2<sup><em>n</em></sup> + 1。

[答案](dm-answers-5.md#b165)

<a id="b56"></a>

<strong>4.</strong> 用数学归纳法证明

[题解](dm-sup-5-supp.md#b2)

<a id="b57"></a>

$\displaystyle\frac1{1\cdot3}+\frac1{3\cdot5}+\cdots+\frac1{(2n-1)(2n+1)}=\frac n{2n+1}$

<a id="b58"></a>

其中 <em>n</em> 为正整数。

<a id="b59"></a>

<strong>5.</strong> 证明

[答案](dm-answers-5.md#b166)

<a id="b60"></a>

$\displaystyle\frac1{1\cdot4}+\frac1{4\cdot7}+\cdots+\frac1{(3n-2)(3n+1)}=\frac n{3n+1}$

<a id="b61"></a>

其中 <em>n</em> 为正整数。

<a id="b62"></a>

<strong>6.</strong> 用数学归纳法证明：当 <em>n</em> 是大于 4 的整数时，2<sup><em>n</em></sup> <em>&gt; n</em><sup>2</sup> + <em>n</em>。

[题解](dm-sup-5-supp.md#b5)

<a id="b63"></a>

<strong>7.</strong> 用数学归纳法证明：当 <em>n</em> 是大于 9 的整数时，2<sup><em>n</em></sup> <em>&gt; n</em><sup>3</sup>。

[答案](dm-answers-5.md#b167)

<a id="b64"></a>

<strong>8.</strong> 找出一个整数 <em>N</em>，使得当 <em>n</em> 是大于 <em>N</em> 的整数时，2<sup><em>n</em></sup> <em>&gt; n</em><sup>4</sup>。用数学归纳法证明你的结果正确。

[题解](dm-sup-5-supp.md#b6)

<a id="b65"></a>

<strong>9.</strong> 用数学归纳法证明：当 <em>n</em> 为正整数时，<em>a</em> − <em>b</em> 是 <em>a</em><sup><em>n</em></sup> − <em>b</em><sup><em>n</em></sup> 的因子。

[答案](dm-answers-5.md#b168)

<a id="b66"></a>

<strong>10.</strong> 用数学归纳法证明：当 <em>n</em> 为非负整数时，9 整除 <em>n</em><sup>3</sup> + (<em>n</em> + 1)<sup>3</sup> + (<em>n</em> + 2)<sup>3</sup>。

[题解](dm-sup-5-supp.md#b7)

<a id="b67"></a>

<strong>11.</strong> 用数学归纳法证明：对每个正整数 <em>n</em>，43 整除 6<sup><em>n</em></sup><sup>+1</sup> + 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>。

[答案](dm-answers-5.md#b169)

<a id="b68"></a>

<strong>12.</strong> 用数学归纳法证明：对每个正整数 <em>n</em>，64 整除 3<sup>2</sup><sup><em>n</em></sup><sup>+2</sup> + 56<em>n</em> + 55。

[题解](dm-sup-5-supp.md#b8)

<a id="b69"></a>

<strong>13.</strong> 用数学归纳法证明下列等差数列求和公式。

[答案](dm-answers-5.md#b170)

<a id="b70"></a>

<em>a</em> + (<em>a</em> + <em>d</em>) + ⋯ + (<em>a</em> + <em>nd</em>) = (<em>n</em> + 1)(2<em>a</em> + <em>nd</em>)∕2

<a id="b71"></a>

<strong>14.</strong> 假设对 <em>j</em> = 1, 2, … <em>, n</em>，有 <em>a</em><sub><em>j</em></sub> ≡ <em>b</em><sub><em>j</em></sub> (mod <em>m</em>)。用数学归纳法证明

[题解](dm-sup-5-supp.md#b9)

<a id="b72"></a>

<strong>a)</strong> $\sum\limits^{n}_{j=1} a_{j}\equiv\sum\limits^{n}_{j=1} b_{j}\pmod{m}$.

<a id="b73"></a>

<strong>b)</strong> $\prod\limits^{n}_{j=1} a_{j}\equiv\prod\limits^{n}_{j=1} b_{j}\pmod{m}$.

<a id="b74"></a>

<strong>15.</strong> 证明若 <em>n</em> 是正整数，则

[答案](dm-answers-5.md#b171)

<a id="b75"></a>

$\displaystyle\sum_{k=1}^n\frac{k+4}{k(k+1)(k+2)}=\frac{n(3n+7)}{2(n+1)(n+2)}$<em>.</em>

<a id="b76"></a>

<strong>16.</strong> 对哪些正整数 <em>n</em>，有 <em>n</em> + 6 <em>&lt;</em> (<em>n</em><sup>2</sup> − 8<em>n</em>)∕16？用数学归纳法证明你的答案。

[题解](dm-sup-5-supp.md#b10)

<a id="b77"></a>

<strong>17.</strong> （需要微积分知识）假设 <em>f</em> (<em>x</em>) = <em>e</em><sup><em>x</em></sup>，<em>g</em>(<em>x</em>) = <em>xe</em><sup><em>x</em></sup>。用数学归纳法，结合乘积求导法则和 <em>f</em><sup>′</sup>(<em>x</em>) = <em>e</em><sup><em>x</em></sup> 这一事实，证明当 <em>n</em> 为正整数时，<em>g</em><sup>(</sup><sup><em>n</em></sup><sup>)</sup>(<em>x</em>) = (<em>x</em> + <em>n</em>)<em>e</em><sup><em>x</em></sup>。

[答案](dm-answers-5.md#b172)

<a id="b78"></a>

<strong>18.</strong> （需要微积分知识）假设 <em>f</em> (<em>x</em>) = <em>e</em><sup><em>x</em></sup>，<em>g</em>(<em>x</em>) = <em>e</em><sup><em>cx</em></sup>，其中 <em>c</em> 是常数。用数学归纳法，结合链式法则和 <em>f</em><sup>′</sup>(<em>x</em>) = <em>e</em><sup><em>x</em></sup> 这一事实，证明当 <em>n</em> 为正整数时，<em>g</em><sup>(</sup><sup><em>n</em></sup><sup>)</sup> = <em>c</em><sup><em>n</em></sup><em>e</em><sup><em>cx</em></sup>。

[题解](dm-sup-5-supp.md#b13)

<a id="b79"></a>

∗19. 就哪些斐波那契数是偶数提出一个猜想，并用某种形式的数学归纳法证明你的猜想。

[答案](dm-answers-5.md#b173)

<a id="b80"></a>

∗20. 确定哪些斐波那契数能被 3 整除。用某种形式的数学归纳法证明你的猜想。

[题解](dm-sup-5-supp.md#b14)

<a id="b81"></a>

∗21. 证明：对所有非负整数 <em>n</em> 和 <em>k</em>，都有 <em>f</em><sub><em>k</em></sub><em>f</em><sub><em>n</em></sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>n</em></sub><sub>+1</sub> = <em>f</em><sub><em>n</em></sub><sub>+</sub><sub><em>k</em></sub><sub>+1</sub>，其中 <em>f</em><sub><em>i</em></sub> 表示第 <em>i</em> 个斐波那契数。

[答案](dm-answers-5.md#b174)

<a id="b82"></a>

回顾[第 2.4 节](dm-2-4.md)[例 15](dm-2-4.md#b94)，卢卡斯数列定义为 <em>l</em><sub>0</sub> = 2, <em>l</em><sub>1</sub> = 1，且对 <em>n</em> = 2, 3, 4, … 有 <em>l</em><sub><em>n</em></sub> = <em>l</em><sub><em>n</em></sub><sub>−1</sub> + <em>l</em><sub><em>n</em></sub><sub>−2</sub>。

<a id="b83"></a>

<strong>22.</strong> 证明：当 <em>n</em> 为正整数时，<em>f</em><sub><em>n</em></sub> + <em>f</em><sub><em>n</em></sub><sub>+2</sub> = <em>l</em><sub><em>n</em></sub><sub>+1</sub>，其中 <em>f</em><sub><em>i</em></sub> 和 <em>l</em><sub><em>i</em></sub> 分别是第 <em>i</em> 个斐波那契数和第 <em>i</em> 个卢卡斯数。

[题解](dm-sup-5-supp.md#b17)

<a id="b84"></a>

<strong>23.</strong> 证明：当 <em>n</em> 为非负整数时，$l^{2}_{0}+l^{2}_{1}+\cdots+l^{2}_{n}=l_{n}l_{n+1}+2$，其中 <em>l</em><sub><em>i</em></sub> 是第 <em>i</em> 个卢卡斯数。

[答案](dm-answers-5.md#b175)

<a id="b85"></a>

∗24. 用数学归纳法证明任意 <em>n</em> 个连续正整数的乘积能被 <em>n</em>! 整除。［提示：使用恒等式 <em>m</em>(<em>m</em> + 1) ⋯ (<em>m</em> + <em>n</em> − 1)∕<em>n</em>! = (<em>m</em> − 1)<em>m</em>(<em>m</em> + 1) ⋯ (<em>m</em> + <em>n</em> − 2)∕<em>n</em>! + <em>m</em>(<em>m</em>+ 1) ⋯ (<em>m</em> + <em>n</em> − 2)∕(<em>n</em> − 1)!。］

[题解](dm-sup-5-supp.md#b18)

<a id="b86"></a>

<strong>25.</strong> 用数学归纳法证明：当 <em>n</em> 为正整数时，(cos <em>x</em> + <em>i</em> sin <em>x</em>)<sup><em>n</em></sup> = cos <em>nx</em> + <em>i</em> sin <em>nx</em>。（这里 <em>i</em> 是 −1 的平方根。）［提示：使用恒等式 cos(<em>a</em> + <em>b</em>) = cos <em>a</em> cos <em>b</em> − sin <em>a</em> sin <em>b</em> 和 sin(<em>a</em> + <em>b</em>) = sin <em>a</em> cos <em>b</em> + cos <em>a</em> sin <em>b</em>。］

[答案](dm-answers-5.md#b176)

<a id="b87"></a>

∗26. 用数学归纳法证明：当 <em>n</em> 为正整数且 sin(<em>x</em>∕2) ≠ 0 时，$\sum^{n}_{j=1}\cos jx=$ cos\[(<em>n</em> + 1)<em>x</em>∕2\] sin(<em>nx</em>∕2)∕ sin(<em>x</em>∕2)。

[题解](dm-sup-5-supp.md#b25)

<a id="b88"></a>

<strong>27.</strong> 用数学归纳法证明：对每个正整数 <em>n</em>，都有 $\sum^{n}_{j=1}j^{2}2^{j}=$ <em>n</em><sup>2</sup>2<sup><em>n</em></sup><sup>+1</sup> − <em>n</em>2<sup><em>n</em></sup><sup>+2</sup> + 3 ⋅ 2<sup><em>n</em></sup><sup>+1</sup> − 6。

[答案](dm-answers-5.md#b177)

<a id="b89"></a>

<strong>28.</strong> （需要微积分知识）假设序列 <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub>, … 由 <em>x</em><sub>1</sub> = 0 和 $x_{n+1}=\sqrt{x_{n}+6}$ 递归定义。

[题解](dm-sup-5-supp.md#b37)

<a id="b90"></a>

<strong>a)</strong> 用数学归纳法证明 <em>x</em><sub>1</sub> <em>&lt; x</em><sub>2</sub> <em>&lt;</em> ⋯ <em>&lt; x</em><sub><em>n</em></sub> <em>&lt;</em> ⋯，即序列 {<em>x</em><sub><em>n</em></sub>} 单调递增。

<a id="b91"></a>

<strong>b)</strong> 用数学归纳法证明：对 <em>n</em> = 1, 2, …，有 <em>x</em><sub><em>n</em></sub> <em>&lt;</em> 3。

<a id="b92"></a>

<strong>c)</strong> 证明 lim<sub><em>n</em></sub><sub>→∞</sub> <em>x</em><sub><em>n</em></sub> = 3。

<a id="b93"></a>

<strong>29.</strong> 证明：若 <em>n</em> 是满足 <em>n</em> ≥ 2 的正整数，则

[答案](dm-answers-5.md#b178)

<a id="b94"></a>

$\displaystyle\sum_{j=2}^n\frac1{j^2-1}=\frac{(n-1)(3n+2)}{4n(n+1)}$ <em>.</em>

<a id="b95"></a>

<strong>30.</strong> 用数学归纳法证明[第 4.2 节](dm-4-2.md)的[定理 1](dm-4-2.md#b6)，即证明：若 <em>b</em> 是满足 <em>b &gt;</em> 1 的整数，<em>n</em> 是正整数，则 <em>n</em> 可以唯一地表示成 <em>n</em> = <em>a</em><sub><em>k</em></sub><em>b</em><sup><em>k</em></sup> + <em>a</em><sub><em>k</em></sub><sub>−1</sub><em>b</em><sup><em>k</em></sup><sup>−1</sup> + ⋯ + <em>a</em><sub>1</sub><em>b</em> + <em>a</em><sub>0</sub> 的形式。

[题解](dm-sup-5-supp.md#b41)

<a id="b96"></a>

∗31. 平面上的格点是指 <em>x</em> 和 <em>y</em> 均为整数的点 (<em>x, y</em>)。用数学归纳法证明：要使满足 <em>x</em> ≥ 0, <em>y</em> ≥ 0 且 <em>x</em> + <em>y</em> ≤ <em>n</em> 的每个格点 (<em>x, y</em>) 都落在某条所画直线上，至少需要画 <em>n</em> + 1 条直线。

[答案](dm-answers-5.md#b179)

<a id="b97"></a>

<strong>32.</strong> （需要微积分知识）用数学归纳法和乘积求导法则证明：如果 <em>n</em> 是正整数，<em>f</em><sub>1</sub>(<em>x</em>)<em>, f</em><sub>2</sub>(<em>x</em>), … <em>, f</em><sub><em>n</em></sub>(<em>x</em>) 都是可微函数，那么

[题解](dm-sup-5-supp.md#b49)

<a id="b98"></a>

$\displaystyle\frac{(f_1(x)f_2(x)\cdots f_n(x))'}{f_1(x)f_2(x)\cdots f_n(x)}$

<a id="b99"></a>

$\displaystyle{}=\frac{f_1'(x)}{f_1(x)}+\frac{f_2'(x)}{f_2(x)}+\cdots+\frac{f_n'(x)}{f_n(x)}$ <em>.</em>

<a id="b100"></a>

<strong>33.</strong> （需要[第 2.6 节](dm-2-6.md)的知识）假设 <strong>B</strong> = MAM<sup>−1</sup>，其中 <strong>A</strong> 和 <strong>B</strong> 是 <em>n</em> × <em>n</em> 矩阵，且 <strong>M</strong> 可逆。证明：对所有正整数 <em>k</em>，都有 <strong>B</strong><sup><em>k</em></sup> = <strong>MA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup>。（参阅[第 2.6 节](dm-2-6.md)正文及该节[练习 18](dm-2-6.md#b132) 前的说明。）

[答案](dm-answers-5.md#b180)

<a id="b101"></a>

<strong>34.</strong> 用数学归纳法证明：在平面上画若干条直线，只需两种颜色就可以给所形成的各个区域着色，使得有公共边的两个区域颜色不同。

[题解](dm-sup-5-supp.md#b54)

<a id="b102"></a>

<strong>35.</strong> 证明：当 <em>n</em> ≥ 3 时，<em>n</em>! 可以表示为它的 <em>n</em> 个不同正约数之和。［提示：加强归纳命题。先尝试用数学归纳法证明这个结果。通过分析证明在哪一步遇到困难，找出一个更强而又容易用数学归纳法证明的语句。］

[答案](dm-answers-5.md#b181)

<a id="b103"></a>

∗36. 用数学归纳法证明：若 <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub> 是正实数，且 <em>n</em> ≥ 2，则

[题解](dm-sup-5-supp.md#b55)

<a id="b104"></a>

$\displaystyle\left(x_1+\frac1{x_1}\right)\left(x_2+\frac1{x_2}\right)\cdots\left(x_n+\frac1{x_n}\right)\ge$

<a id="b105"></a>

$\displaystyle\left(x_1+\frac1{x_2}\right)\left(x_2+\frac1{x_3}\right)\cdots\left(x_{n-1}+\frac1{x_n}\right)\left(x_n+\frac1{x_1}\right)$

<a id="b106"></a>

<strong>37.</strong> 用数学归纳法证明：如果 <em>n</em> 个人排成一队，其中 <em>n</em> 为正整数，且队首是女性，队尾是男性，那么队中一定有一位女性紧挨着排在一位男性的前面。

[答案](dm-answers-5.md#b182)

<a id="b107"></a>

∗38. 假设一个国家中每两个城市之间都有一条直达的单行道，方向为从其中一个城市通往另一个城市。用数学归纳法证明，存在这样一个城市，从其他每个城市出发，都可以直接到达它，或只经过一个其他城市到达它。

[题解](dm-sup-5-supp.md#b66)

<a id="b108"></a>

<strong>39.</strong> 用数学归纳法证明：当 <em>n</em> 个圆把平面分成若干区域时，可以用两种颜色给这些区域着色，使有公共边界的区域颜色不同。

[答案](dm-answers-5.md#b183)

<a id="b109"></a>

∗40. 假设环形跑道上有一组汽车，它们的燃油总量足够一辆车跑完一圈。用数学归纳法证明，其中至少有一辆汽车能够在绕跑道行驶时从其他汽车取得燃油，从而跑完一圈。

[题解](dm-sup-5-supp.md#b67)

<a id="b110"></a>

<strong>41.</strong> 证明若 <em>n</em> 是正整数，则

[答案](dm-answers-5.md#b184)

<a id="b111"></a>

$\displaystyle\sum_{j=1}^n(2j-1)\left(\sum_{k=j}^n1/k\right)=n(n+1)/2$<em>.</em>

<a id="b112"></a>

<strong>42.</strong> 用数学归纳法证明：若 <em>a</em>, <em>b</em> 和 <em>c</em> 是直角三角形的三边长，其中 <em>c</em> 是斜边长，则对所有满足 <em>n</em> ≥ 3 的整数 <em>n</em>，都有 <em>a</em><sup><em>n</em></sup> + <em>b</em><sup><em>n</em></sup> <em>&lt; c</em><sup><em>n</em></sup>。

[题解](dm-sup-5-supp.md#b68)

<a id="b113"></a>

∗43. 用数学归纳法证明：若 <em>n</em> 为正整数，则序列 $2\bmod n,2^{2}\bmod n,2^{2^{2}}\bmod n$，$2^{2^{2^{2}}}\bmod n,\ldots$ 最终为常数（即从有限项之后开始，所有项都相同）。

[答案](dm-answers-5.md#b185)

<a id="b114"></a>

<strong>44.</strong> 单位分数又称埃及分数，是形如 1∕<em>n</em> 的分数，其中 <em>n</em> 是正整数。本题将用强归纳法说明，可以用一个贪心算法把每个满足 0 <em>&lt; p</em>∕<em>q &lt;</em> 1 的有理数 <em>p</em>∕<em>q</em> 表示为互不相同的单位分数之和。算法每一步都找出最小的正整数 <em>n</em>，使得把 1∕<em>n</em> 加到当前的和上仍不超过 <em>p</em>∕<em>q</em>。例如，要表示 5∕7，先取 1∕2 作为和的第一项。由于 5∕7 − 1∕2 = 3∕14，接着把 1∕5 加到和上，因为 5 是满足 1∕<em>k &lt;</em> 3∕14 的最小正整数 <em>k</em>。由于 3∕14 − 1∕5 = 1∕70，算法终止，得到 5∕7 = 1∕2 + 1∕5 + 1∕70。设 <em>T</em>(<em>p</em>) 为语句“对所有满足 0 <em>&lt; p</em>∕<em>q &lt;</em> 1 的有理数 <em>p</em>∕<em>q</em>，这个算法都会终止”。我们将证明 <em>T</em>(<em>p</em>) 对所有正整数 <em>p</em> 都成立，从而证明算法总会终止。

[题解](dm-sup-5-supp.md#b74)

<a id="b115"></a>

<strong>a)</strong> 证明基础步骤 <em>T</em>(1) 成立。

<a id="b116"></a>

<strong>b)</strong> 假设对满足 <em>k &lt; p</em> 的正整数 <em>k</em>，<em>T</em>(<em>k</em>) 成立。也就是说，假设对于所有满足 1 ≤ <em>k &lt; p</em> 的有理数 <em>k</em>∕<em>r</em>，算法都终止。证明：如果从 <em>p</em>∕<em>q</em> 开始，且算法第一步选中了分数 1∕<em>n</em>，那么 <em>p</em>∕<em>q</em> = <em>p</em><sup>′</sup>∕<em>q</em><sup>′</sup> + 1∕<em>n</em>，其中 <em>p</em><sup>′</sup> = <em>np</em> − <em>q</em> 且 <em>q</em><sup>′</sup> = <em>nq</em>。先考虑 <em>p</em>∕<em>q</em> = 1∕<em>n</em> 的情形，再利用归纳假设证明贪心算法从 <em>p</em><sup>′</sup>∕<em>q</em><sup>′</sup> 开始时会终止，从而完成归纳步骤。

<a id="b117"></a>

麦卡锡 91 函数（由人工智能的奠基人之一约翰·麦卡锡定义）用如下规则定义：

<a id="b118"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;font-size:clamp(.9em,4.25vw,1em)"><mstyle displaystyle="true"><mrow><mi>M</mi><mo>(</mo><mi>n</mi><mo>)</mo><mo lspace=".16em" rspace=".16em">=</mo></mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">{</mo><mtable><mtr><mtd style="text-align:left;padding:0.2em 0.31em"><mi>n</mi><mo lspace=".16em" rspace=".16em">−</mo><mn>10</mn></mtd><mtd style="text-align:left;padding:0.2em 0.31em"><mtext style="font-family:Cambria,SimSun,serif">若</mtext><mspace width="0.26em"></mspace><mi>n</mi><mo lspace=".16em" rspace=".16em">&gt;</mo><mn>100</mn></mtd></mtr><mtr><mtd style="text-align:left;padding:0.2em 0.31em"><mi>M</mi><mo>(</mo><mi>M</mi><mo>(</mo><mi>n</mi><mo lspace=".16em" rspace=".16em">+</mo><mn>11</mn><mo>)</mo><mo>)</mo></mtd><mtd style="text-align:left;padding:0.2em 0.31em"><mtext style="font-family:Cambria,SimSun,serif">若</mtext><mspace width="0.26em"></mspace><mi>n</mi><mo lspace=".16em" rspace=".16em">≤</mo><mn>100</mn></mtd></mtr></mtable></mrow></mstyle></math>

<a id="b119"></a>

对所有正整数 <em>n</em> 都成立。

<a id="b120"></a>

<strong>45.</strong> 反复使用 <em>M</em>(<em>n</em>) 的定义规则，求

[答案](dm-answers-5.md#b186)

<a id="b121"></a>

<strong>a)</strong> <em>M</em>(102).

<a id="b122"></a>

<strong>b)</strong> <em>M</em>(101).

<a id="b123"></a>

<strong>c)</strong> <em>M</em>(99).

<a id="b124"></a>

<strong>d)</strong> <em>M</em>(97).

<a id="b125"></a>

<strong>e)</strong> <em>M</em>(87).

<a id="b126"></a>

<strong>f)</strong> <em>M</em>(76).

<a id="b127"></a>

∗∗46. 证明函数 <em>M</em>(<em>n</em>) 是从正整数集到正整数集的良定义函数。\[提示：证明对所有满足 <em>n</em> ≤ 101 的正整数 <em>n</em> 都有 <em>M</em>(<em>n</em>) = 91。\]

[题解](dm-sup-5-supp.md#b76)

<a id="b128"></a>

<strong>47.</strong> 下面这个证明声称

[答案](dm-answers-5.md#b187)

<a id="b129"></a>

$\displaystyle\frac1{1\cdot2}+\frac1{2\cdot3}+\cdots+\frac1{(n-1)n}=\frac32-\frac1n$ 对任意正整数 <em>n</em> 都成立。这个证明正确吗？说明理由。

<a id="b130"></a>

基础步骤：当 <em>n</em> = 1 时，结论成立，因为

<a id="b131"></a>

$\displaystyle\frac1{1\cdot2}=\frac32-\frac11$<em>.</em>

<a id="b132"></a>

归纳步骤：假设结论对 <em>n</em> 成立。那么

<a id="b133"></a>

$\displaystyle\frac1{1\cdot2}+\frac1{2\cdot3}+\cdots+\frac1{(n-1)n}+\frac1{n(n+1)}$

<a id="b134"></a>

$\displaystyle{}=\frac32-\frac1n+\left(\frac1n-\frac1{n+1}\right)$

<a id="b135"></a>

$=\dfrac{3}{2}-\dfrac{1}{n+1}$<em>.</em>

<a id="b136"></a>

因此，如果结论对 <em>n</em> 成立，就对 <em>n</em> + 1 成立。证明完毕。

<a id="b137"></a>

<strong>48.</strong> 设 <em>A</em><sub>1</sub><em>, A</em><sub>2</sub>, … <em>, A</em><sub><em>n</em></sub> 是一族集合。设 <em>R</em><sub>2</sub> = <em>A</em><sub>1</sub> <em>⊕ A</em><sub>2</sub>，并且当 <em>k</em> = 3, 4, … <em>, n</em> 时有 <em>R</em><sub><em>k</em></sub> = <em>R</em><sub><em>k</em></sub><sub>−1</sub> <em>⊕ A</em><sub><em>k</em></sub>。用数学归纳法证明：<em>x</em> ∈ <em>R</em><sub><em>n</em></sub> 当且仅当 <em>x</em> 属于集合 <em>A</em><sub>1</sub><em>, A</em><sub>2</sub>, … <em>, A</em><sub><em>n</em></sub> 中的奇数个集合。（回顾一下，<em>S ⊕ T</em> 是集合 <em>S</em> 和 <em>T</em> 的对称差，其定义见[第 2.2 节](dm-2-2.md)[练习 38](dm-2-2.md#b280) 前的说明。）

[题解](dm-sup-5-supp.md#b85)

<a id="b138"></a>

∗49. 证明：若任意两个圆恰交于两点，且任意三个圆都没有公共点，则 <em>n</em> 个圆将平面分成 <em>n</em><sup>2</sup> − <em>n</em> + 2 个区域。

[答案](dm-answers-5.md#b188)

<a id="b139"></a>

∗50. 证明：若 <em>n</em> 个平面中任意三个恰有一个公共点，且任意四个都没有公共点，则这些平面将三维空间分成 (<em>n</em><sup>3</sup> + 5<em>n</em> + 6)∕6 个区域。

[题解](dm-sup-5-supp.md#b86)

<a id="b140"></a>

∗51. 利用良序性证明 $\sqrt{2}$ 是无理数。\[提示：假设 $\sqrt{2}$ 是有理数。证明形如 $b\sqrt{2}$ 的正整数的集合有最小元素 <em>a</em>。然后证明 $a\sqrt{2}-a$ 是一个更小的、具有这种形式的正整数。\]

[答案](dm-answers-5.md#b189)

<a id="b141"></a>

<strong>52.</strong> 若一个集合的每个非空子集都有最小元素，就称这个集合是良序的。判断下列各集合是否为良序集。

[题解](dm-sup-5-supp.md#b88)

<a id="b142"></a>

<strong>a)</strong> 整数集

<a id="b143"></a>

<strong>b)</strong> 大于 −100 的整数的集合

<a id="b144"></a>

<strong>c)</strong> 正有理数集

<a id="b145"></a>

<strong>d)</strong> 分母小于 100 的正有理数的集合

<a id="b146"></a>

<strong>53. a)</strong> 证明：若 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub> 都是正整数，则 gcd(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>) = gcd(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−2</sub>, gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>))。

[答案](dm-answers-5.md#b190)

<a id="b147"></a>

<strong>b)</strong> 利用 (a) 的结果，结合欧几里得算法，设计一个递归算法求由 <em>n</em> 个正整数组成的集合的最大公因数。

<a id="b148"></a>

∗54. 描述一个递归算法，将 <em>n</em> 个正整数的最大公因数写成这些整数的线性组合。

[题解](dm-sup-5-supp.md#b92)

<a id="b149"></a>

<strong>55.</strong> 若 <em>f</em> (1) = 1，且当 <em>n</em> ≥ 2 时 <em>f</em> (<em>n</em>) = <em>f</em> (<em>n</em> − 1) + 2<em>n</em> − 1，求 <em>f</em> (<em>n</em>) 的显式公式。用数学归纳法证明所得结果。

[答案](dm-answers-5.md#b191)

<a id="b150"></a>

∗∗56. 给出所有 0 的个数是 1 的个数两倍的比特串组成的集合的递归定义。

[题解](dm-sup-5-supp.md#b98)

<a id="b151"></a>

<strong>57.</strong> 设 <em>S</em> 是按以下规则递归定义的比特串集合：𝜆 ∈ <em>S</em>，且若 <em>x</em> ∈ <em>S</em> 则 0<em>x</em> ∈ <em>S</em>, <em>x</em>1 ∈ <em>S</em>，其中 𝜆 为空串。

[答案](dm-answers-5.md#b192)

<a id="b152"></a>

<strong>a)</strong> 找出 <em>S</em> 中所有长度不超过五的串。

<a id="b153"></a>

<strong>b)</strong> 明确描述 <em>S</em> 中的元素。

<a id="b154"></a>

<strong>58.</strong> 设 <em>S</em> 是按如下规则递归定义的串的集合：abc ∈ <em>S</em>、bac ∈ <em>S</em> 且 acb ∈ <em>S</em>，其中 <em>a</em>, <em>b</em> 和 <em>c</em> 是固定的字母；对所有 <em>x</em> ∈ <em>S</em>，都有 abcx ∈ <em>S</em>、abxc ∈ <em>S</em>、axbc ∈ <em>S</em> 和 xabc ∈ <em>S</em>，其中 <em>x</em> 是表示字母串的变量。

[题解](dm-sup-5-supp.md#b99)

<a id="b155"></a>

<strong>a)</strong> 找出 <em>S</em> 中所有长度不超过八的元素。

<a id="b156"></a>

<strong>b)</strong> 证明 <em>S</em> 中每个元素的长度都能被三整除。

<a id="b157"></a>

![JOHN MCCARTHY (1927–2011)](../../assets/dm/p0426-photo01.png)

<a id="b158"></a>

> © Matthew Naythons/The LIFE Images Collection/Getty Images

<a id="b159"></a>

> 约翰·麦卡锡（1927–2011） 约翰·麦卡锡出生于波士顿，在波士顿和洛杉矶长大。他本科和研究生阶段都主修数学，1948 年获得加州理工学院理学学士学位，1951 年获得普林斯顿大学博士学位。从普林斯顿大学毕业后，麦卡锡曾在普林斯顿大学、斯坦福大学、达特茅斯学院和麻省理工学院任职。1962 年至 1994 年，他任职于斯坦福大学，后来成为该校荣休教授。在斯坦福大学，他担任人工智能实验室主任、工程学院冠名讲席教授和胡佛研究所高级研究员。麦卡锡是人工智能研究的先驱，“人工智能”这个术语就是他在 1955 年创造的。他研究过计算机表现出智能行为所需的推理和信息方面的问题。麦卡锡是最早设计分时计算机系统的计算机科学家之一。他开发了使用符号表达式进行计算的程序设计语言 LISP。在运用逻辑验证计算机程序正确性方面，他发挥了重要作用。麦卡锡还研究过计算机技术对社会的影响。 晚年，他研究了人和计算机如何通过假定某种情境中不存在复杂因素来作出猜想的问题。麦卡锡主张人类进步可以持续下去，对人类的未来持乐观态度。晚年他还创作了科幻小说。他最后的一些研究探讨了这样一种可能性：世界是某种更高力量编写的计算机程序。麦卡锡获得的奖项包括美国计算机学会图灵奖、国际人工智能会议杰出研究奖、京都奖和美国国家科学奖章。

<a id="b160"></a>

所有平衡括号串组成的集合 <em>B</em> 递归定义如下：𝜆 ∈ <em>B</em>，其中 𝜆 是空串；若 <em>x, y</em> ∈ <em>B</em>，则 (<em>x</em>) ∈ <em>B</em> 且 <em>xy</em> ∈ <em>B</em>。

<a id="b161"></a>

<strong>59.</strong> 证明 (( )( )) 是平衡括号串，而 (( ))) 不是平衡括号串。

[答案](dm-answers-5.md#b193)

<a id="b162"></a>

<strong>60.</strong> 找出恰有六个符号的所有平衡括号串。

[题解](dm-sup-5-supp.md#b101)

<a id="b163"></a>

<strong>61.</strong> 找出至多有四个符号的所有平衡括号串。

[答案](dm-answers-5.md#b194)

<a id="b164"></a>

<strong>62.</strong> 用归纳法证明：若 <em>x</em> 是平衡括号串，则 <em>x</em> 中左括号的个数等于右括号的个数。

[题解](dm-sup-5-supp.md#b102)

<a id="b165"></a>

在括号串的集合上定义函数 <em>N</em> 如下：

<a id="b166"></a>

<em>N</em>(𝜆) = 0<em>, N</em>(( ) = 1<em>, N</em>( )) = −1，<em>N</em>(<em>uv</em>) = <em>N</em>(<em>u</em>) + <em>N</em>(<em>v</em>)，其中 𝜆 是空串，<em>u</em> 和 <em>v</em> 是串。可以证明 <em>N</em> 是良定义的。

<a id="b167"></a>

<strong>63.</strong> 求

[答案](dm-answers-5.md#b195)

<a id="b168"></a>

<strong>a)</strong> <em>N</em>(( ))<em>.</em>

<a id="b169"></a>

<strong>b)</strong> <em>N</em>( )))( ))(( )<em>.</em>

<a id="b170"></a>

<strong>c)</strong> <em>N</em>((( )(( ))<em>.</em>

<a id="b171"></a>

<strong>d)</strong> <em>N</em>( )((( )))(( )))<em>.</em>

<a id="b172"></a>

∗∗64. 证明：括号串 <em>w</em> 平衡当且仅当 <em>N</em>(<em>w</em>) = 0，且只要 <em>u</em> 是 <em>w</em> 的前缀，即 <em>w</em> = <em>uv</em>，就有 <em>N</em>(<em>u</em>) ≥ 0。

[题解](dm-sup-5-supp.md#b103)

<a id="b173"></a>

∗65. 给出一个递归算法，找出至多包含 <em>n</em> 个符号的所有平衡括号串。

[答案](dm-answers-5.md#b196)

<a id="b174"></a>

<strong>66.</strong> 设 <em>a</em> 和 <em>b</em> 是不全为零的非负整数。根据下列事实，给出求 gcd(<em>a, b</em>) 的递归算法：当 <em>a &gt; b</em> 时 gcd(<em>a, b</em>) = gcd(<em>b, a</em>)；gcd(0<em>, b</em>) = <em>b</em>, gcd(<em>a, b</em>) = 2 gcd(<em>a</em>∕2<em>, b</em>∕2)（若 <em>a</em> 和 <em>b</em> 都是偶数）；若 <em>a</em> 是偶数且 <em>b</em> 是奇数，则 gcd(<em>a, b</em>) = gcd(<em>a</em>∕2<em>, b</em>)；此外，gcd(<em>a, b</em>) = gcd(<em>a, b</em> − <em>a</em>)。

[题解](dm-sup-5-supp.md#b105)

<a id="b175"></a>

<strong>67.</strong> 验证程序段 if <em>x &gt; y</em> then <em>x</em>:= <em>y</em> 关于初始断言 <strong>T</strong> 和最终断言 <em>x</em> ≤ <em>y</em> 的正确性。

[答案](dm-answers-5.md#b198)

<a id="b176"></a>

∗68. 建立一条验证递归程序的推理规则，并用它验证[第 5.4 节](dm-5-4.md)[算法 1](dm-5-4.md#b10) 给出的计算阶乘的递归算法。

[题解](dm-sup-5-supp.md#b107)

<a id="b177"></a>

<strong>69.</strong> 设计一个递归算法，统计整数 0 在整数列表中出现的次数。

[答案](dm-answers-5.md#b199)

<a id="b178"></a>

习题 70～77 涉及一些由简单的递推关系或规则生成的特殊数列，通常称为自生成数列。其中习题 70～75 涉及数列 {<em>a</em>(<em>n</em>)}，其定义为当 <em>n</em> ≥ 1 时 <em>a</em>(<em>n</em>) = <em>n</em> − <em>a</em>(<em>a</em>(<em>n</em> − 1))，且 <em>a</em>(0) = 0。（这个数列以及习题 74 和 75 中的数列都出自道格拉斯·霍夫施塔特引人入胜的著作《哥德尔、艾舍尔、巴赫》\[Ho99\]。）

<a id="b179"></a>

<strong>70.</strong> 求本题前的说明中定义的序列 {<em>a</em>(<em>n</em>)} 的前 10 项。

[题解](dm-sup-5-supp.md#b108)

<a id="b180"></a>

∗71. 证明这个序列是良定义的，即证明对所有非负整数 <em>n</em>，<em>a</em>(<em>n</em>) 都有唯一确定的值。

[答案](dm-answers-5.md#b201)

<a id="b181"></a>

∗∗72. 证明 <em>a</em>(<em>n</em>) = ⌊(<em>n</em> + 1)𝜇⌋，其中 $\mu=(-1+\sqrt{5})/2$。\[提示：先证明对所有 <em>n &gt;</em> 0 都有 (<em>𝜇n</em> − ⌊<em>𝜇n</em>⌋) + (𝜇<sup>2</sup><em>n</em> − ⌊𝜇<sup>2</sup><em>n</em>⌋) = 1。再分别考虑 0 ≤ <em>𝛼 &lt;</em> 1 − 𝜇 和 1 − <em>𝜇 &lt; 𝛼 &lt;</em> 1 两种情形，证明对所有满足 0 ≤ <em>𝛼 &lt;</em> 1 且 𝛼 ≠ 1 − 𝜇 的实数 𝛼 都有 ⌊(1 + 𝜇)(1 − 𝛼)⌋ + ⌊𝛼 + 𝜇⌋ = 1。\]

[题解](dm-sup-5-supp.md#b110)

<a id="b182"></a>

∗73. 利用练习 72 中的公式证明：若 <em>𝜇n</em> − ⌊<em>𝜇n</em>⌋ <em>&lt;</em> 1 − 𝜇，则 <em>a</em>(<em>n</em>) = <em>a</em>(<em>n</em> − 1)，否则 <em>a</em>(<em>n</em>) = <em>a</em>(<em>n</em> − 1) + 1。

[答案](dm-answers-5.md#b202)

<a id="b183"></a>

<strong>74.</strong> 求下列各自生成序列的前 10 项：

[题解](dm-sup-5-supp.md#b112)

<a id="b184"></a>

<strong>a)</strong> <em>a</em>(<em>n</em>) = <em>n</em> − <em>a</em>(<em>a</em>(<em>a</em>(<em>n</em> − 1)))，其中 <em>n</em> ≥ 1, <em>a</em>(0) = 0

<a id="b185"></a>

<strong>b)</strong> <em>a</em>(<em>n</em>) = <em>n</em> − <em>a</em>(<em>a</em>(<em>a</em>(<em>a</em>(<em>n</em> − 1))))，其中 <em>n</em> ≥ 1, <em>a</em>(0) = 0

<a id="b186"></a>

<strong>c)</strong> 当 <em>n</em> ≥ 3 时 <em>a</em>(<em>n</em>) = <em>a</em>(<em>n</em> − <em>a</em>(<em>n</em> − 1)) + <em>a</em>(<em>n</em> − <em>a</em>(<em>n</em> − 2))，且 <em>a</em>(1) = 1 和 <em>a</em>(2) = 1

<a id="b187"></a>

<strong>75.</strong> 序列 <em>m</em>(<em>n</em>) 和 <em>f</em> (<em>n</em>) 由下面一对相互交织的递推关系定义：<em>m</em>(<em>n</em>) = <em>n</em> − <em>f</em> (<em>m</em>(<em>n</em> − 1)), <em>f</em> (<em>n</em>) = <em>n</em> − <em>m</em>(<em>f</em> (<em>n</em> − 1))，其中 <em>n</em> ≥ 1, <em>f</em> (0) = 1 且 <em>m</em>(0) = 0。求这两个序列各自的前 10 项。

[答案](dm-answers-5.md#b203)

<a id="b188"></a>

戈隆布自生成序列是唯一具有下述性质的非递减正整数序列 <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, <em>a</em><sub>3</sub>, …：对每个正整数 <em>k</em>，序列中 <em>k</em> 恰好出现 <em>a</em><sub><em>k</em></sub> 次。

<a id="b189"></a>

<strong>76.</strong> 求戈隆布自生成序列的前 20 项。

[题解](dm-sup-5-supp.md#b119)

<a id="b190"></a>

∗77. 设 <em>a</em><sub><em>m</em></sub> 是戈隆布自生成序列的第 <em>m</em> 项。证明：若 <em>f</em> (<em>n</em>) 是满足 <em>a</em><sub><em>m</em></sub> = <em>n</em> 的最大整数 <em>m</em>，则 $f(n)=\sum^{n}_{k=1}a_{k}$ 且 $f(f(n))=\sum^{n}_{k=1}ka_{k}$。

[答案](dm-answers-5.md#b204)

<a id="b191"></a>

## 上机项目

<a id="b192"></a>

> 按下列输入和输出要求编写程序。

<a id="b193"></a>

∗∗1. 给定一个缺少一格的 2<sup><em>n</em></sup> × 2<sup><em>n</em></sup> 棋盘，构造一种用直角三连块铺满这个棋盘的铺法。

<a id="b194"></a>

∗∗2. 生成所有至多含 <em>n</em> 个符号、涉及变量 <em>x</em>, <em>y</em> 和 <em>z</em> 及运算符 {+, ∗, ∕, −} 的表达式的合式公式。

<a id="b195"></a>

∗∗3. 生成所有至多含 <em>n</em> 个符号的命题合式公式，其中每个符号是 <strong>T</strong>, <strong>F</strong> 之一、命题变量 <em>p</em> 和 <em>q</em> 之一，或 {¬, ∨, ∧, →, ↔} 中的一个运算符。

<a id="b196"></a>

<strong>4.</strong> 给定一个串，求它的逆串。

<a id="b197"></a>

<strong>5.</strong> 给定实数 <em>a</em> 和非负整数 <em>n</em>，用递归法求 <em>a</em><sup><em>n</em></sup>。

<a id="b198"></a>

<strong>6.</strong> 给定实数 <em>a</em> 和非负整数 <em>n</em>，用递归法求 $a^{2^{n}}$。

<a id="b199"></a>

∗7. 给定实数 <em>a</em> 和非负整数 <em>n</em>，利用 <em>n</em> 的二进制展开式和计算 $a^{2^{k}}$ 的递归算法求 <em>a</em><sup><em>n</em></sup>。

<a id="b200"></a>

<strong>8.</strong> 给定两个不全为零的整数，用递归法求它们的最大公因数。

<a id="b201"></a>

<strong>9.</strong> 给定一个整数列表和一个元素 <em>x</em>，用递归实现的线性搜索确定 <em>x</em> 在列表中的位置。

<a id="b202"></a>

<strong>10.</strong> 给定一个整数列表和一个元素 <em>x</em>，用递归实现的二分搜索确定 <em>x</em> 在列表中的位置。

<a id="b203"></a>

<strong>11.</strong> 给定非负整数 <em>n</em>，用迭代法求第 <em>n</em> 个斐波那契数。

<a id="b204"></a>

<strong>12.</strong> 给定非负整数 <em>n</em>，用递归法求第 <em>n</em> 个斐波那契数。

<a id="b205"></a>

<strong>13.</strong> 给定一个正整数，求这个整数的拆分数。（见[第 5.3 节](dm-5-3.md)[练习 49](dm-5-3.md#b301)。）

<a id="b206"></a>

<strong>14.</strong> 给定正整数 <em>m</em> 和 <em>n</em>，求 <em>A</em>(<em>m, n</em>)，即阿克曼函数在有序对 (<em>m, n</em>) 处的值。（见[第 5.3 节](dm-5-3.md)[练习 50](dm-5-3.md#b309) 前的说明。）

<a id="b207"></a>

<strong>15.</strong> 给定一个整数列表，用归并排序法将这些整数排序。

<a id="b208"></a>

## 计算与探索

<a id="b209"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b210"></a>

<strong>1.</strong> 当 <em>n</em>! 的十进制位数少于 100 位和少于 1000 位时，<em>n</em> 的最大值分别是多少？

<a id="b211"></a>

<strong>2.</strong> 确定哪些斐波那契数能被 5 整除，哪些能被 7 整除，哪些能被 11 整除。证明你的猜想是正确的。

<a id="b212"></a>

<strong>3.</strong> 用直角三格骨牌铺满各种缺去一格的 16 × 16, 32 × 32 和 64 × 64 棋盘。

<a id="b213"></a>

<strong>4.</strong> 探究哪些 <em>m</em> × <em>n</em> 棋盘可以用直角三格骨牌完全铺满。你能提出一个回答这一问题的猜想吗？

<a id="b214"></a>

∗∗5. 实现一个算法，判断一个点在简单多边形的内部还是外部。

<a id="b215"></a>

∗∗6. 实现一个对简单多边形作三角剖分的算法。

<a id="b216"></a>

<strong>7.</strong> 阿克曼函数的哪些值足够小，能够由你计算出来？

<a id="b217"></a>

<strong>8.</strong> 比较用递归法和迭代法计算斐波那契数所需的运算次数或时间。

<a id="b218"></a>

## 写作项目

<a id="b219"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b220"></a>

<strong>1.</strong> 介绍数学归纳法的起源。最早使用这一方法的是哪些人？他们把它用在了哪些问题上？

<a id="b221"></a>

<strong>2.</strong> 说明如何证明简单多边形的若尔当曲线定理，并描述一种判断一个点在简单多边形内部还是外部的算法。

<a id="b222"></a>

<strong>3.</strong> 介绍简单多边形的三角剖分在计算几何中一些关键算法里的应用。

<a id="b223"></a>

<strong>4.</strong> 介绍斐波那契数在生物科学和物理科学中的多种应用。

<a id="b224"></a>

<strong>5.</strong> 讨论阿克曼函数在递归定义理论中以及在集合并运算算法的复杂度分析中的应用。

<a id="b225"></a>

<strong>6.</strong> 给出克努特上箭头记号的递归定义，并举多种例子说明其用法，其中应包括如何用它表示阿克曼函数的值（该函数见 5.3 节[习题 50](dm-5-3.md#b309) 前的说明）。

<a id="b226"></a>

<strong>7.</strong> 讨论几种用于证明程序正确性的方法，并将它们与[第 5.5 节](dm-5-5.md)介绍的霍尔方法进行比较。

<a id="b227"></a>

<strong>8.</strong> 说明如何推广程序正确性的思想和概念，用以证明操作系统是安全的。
