# 第 3 章复习与项目

原版第 268–273 页 · [English](../en/dm-3-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 3 章　关键术语和结论、复习题](../../references/dm.pdf#page=238)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

<strong>算法：</strong> 由执行计算或解决问题的精确指令组成的有限序列

<a id="b3"></a>

查找算法：用于解决在表中定位某个元素的问题

<a id="b4"></a>

线性查找算法：逐个检查表中元素的查找过程

<a id="b5"></a>

二分查找算法：通过反复将表分为两半来查找有序表的过程

<a id="b6"></a>

排序：将表中的元素按规定的次序重新排列

<a id="b7"></a>

字符串查找：给定一个字符串，确定它在一个较长的字符串中出现的所有位置

<a id="b8"></a>

<strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong>) 是 <strong><em>O</em></strong><strong>(</strong><strong><em>g</em></strong><strong>(</strong><strong><em>x</em></strong>))：存在常数 <em>C</em> 和 <em>k</em>，使得对所有满足 <em>x &gt; k</em> 的值，都有 |<em>f</em> (<em>x</em>)| ≤ <em>C</em>|<em>g</em>(<em>x</em>)|

<a id="b9"></a>

关系“<strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong>) 是 <strong><em>O</em></strong><strong>(</strong><strong><em>g</em></strong><strong>(</strong><strong><em>x</em></strong>))”的见证：一对常数 <em>C</em> 和 <em>k</em>，使得只要 <em>x &gt; k</em>，就有 |<em>f</em> (<em>x</em>)| ≤ <em>C</em>|<em>g</em>(<em>x</em>)|

<a id="b10"></a>

<strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong>) 是 <strong>𝛀(</strong><strong><em>g</em></strong><strong>(</strong><strong><em>x</em></strong>))：存在正常数 <em>C</em> 和 <em>k</em>，使得对所有满足 <em>x &gt; k</em> 的值，都有 |<em>f</em> (<em>x</em>)| ≥ <em>C</em>|<em>g</em>(<em>x</em>)|

<a id="b11"></a>

<strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong>) 是 <strong>𝚯(</strong><strong><em>g</em></strong><strong>(</strong><strong><em>x</em></strong>))：<em>f</em> (<em>x</em>) 既是 <em>O</em>(<em>g</em>(<em>x</em>)) 又是 Ω(<em>g</em>(<em>x</em>))

<a id="b12"></a>

时间复杂度：算法解决一个问题所需的时间量

<a id="b13"></a>

空间复杂度：算法解决一个问题所需的计算机内存空间量

<a id="b14"></a>

最坏情况时间复杂度：算法求解给定规模的问题所需的最长时间

<a id="b15"></a>

平均情况时间复杂度：算法求解给定规模的问题所需的平均时间

<a id="b16"></a>

算法设计范式：基于某一特定概念构造算法的一般方法

<a id="b17"></a>

蛮力法：从问题的陈述和定义出发，直接用朴素的方法构造求解算法的算法设计范式

<a id="b18"></a>

贪心算法：每一步都根据某个指定条件作出最佳选择的算法

<a id="b19"></a>

易解问题：存在最坏情况时间复杂度为多项式的算法可以求解的问题

<a id="b20"></a>

难解问题：不存在最坏情况时间复杂度为多项式的算法可以求解的问题

<a id="b21"></a>

可解问题：可以用算法求解的问题

<a id="b22"></a>

不可解问题：没有算法能够求解的问题

<a id="b23"></a>

结果

<a id="b24"></a>

线性查找算法和二分查找算法：（见[第 3.1 节](dm-3-1.md)）

<a id="b25"></a>

冒泡排序：通过多趟扫描进行排序，每趟遇到次序错误的相邻元素就将它们互换

<a id="b26"></a>

插入排序：在第 <em>j</em> 步，将第 <em>j</em> 个元素插入表中正确位置的排序方法，此时表中的前 <em>j</em> − 1 个元素已经排好序

<a id="b27"></a>

线性查找的最坏情况时间复杂度为 <em>O</em>(<em>n</em>)。

<a id="b28"></a>

二分查找的最坏情况时间复杂度为 <em>O</em>(log <em>n</em>)。

<a id="b29"></a>

冒泡排序和插入排序的最坏情况时间复杂度均为 <em>O</em>(<em>n</em><sup>2</sup>)。

<a id="b30"></a>

log <em>n</em>! 是 <em>O</em>(<em>n</em> log <em>n</em>)。

<a id="b31"></a>

如果 <em>f</em><sub>1</sub>(<em>x</em>) 是 <em>O</em>(<em>g</em><sub>1</sub>(<em>x</em>))，<em>f</em><sub>2</sub>(<em>x</em>) 是 <em>O</em>(<em>g</em><sub>2</sub>(<em>x</em>))，那么 ( <em>f</em><sub>1</sub> + <em>f</em><sub>2</sub>)(<em>x</em>) 是 <em>O</em>(max(<em>g</em><sub>1</sub>(<em>x</em>), <em>g</em><sub>2</sub>(<em>x</em>)))，( <em>f</em><sub>1</sub><em>f</em><sub>2</sub>)(<em>x</em>) 是 <em>O</em>((<em>g</em><sub>1</sub><em>g</em><sub>2</sub>(<em>x</em>))。

<a id="b32"></a>

若 <em>a</em><sub>0</sub><em>, a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub> 是满足 <em>a</em><sub><em>n</em></sub> ≠ 0 的实数，则 <em>a</em><sub><em>n</em></sub><em>x</em><sup><em>n</em></sup> + <em>a</em><sub><em>n</em></sub><sub>−1</sub><em>x</em><sup><em>n</em></sup><sup>−1</sup> + ⋯ + <em>a</em><sub>1</sub><em>x</em> + <em>a</em><sub>0</sub> 是 Θ(<em>x</em><sup><em>n</em></sup>)，因而也是 <em>O</em>(<em>n</em>) 和 Ω(<em>n</em>)。

<a id="b33"></a>

## 复习题

<a id="b34"></a>

<strong>1. a)</strong> 给出算法一词的定义。

<a id="b35"></a>

<strong>b)</strong> 描述算法有哪些不同的方法？

<a id="b36"></a>

<strong>c)</strong> 求解某个问题的算法与求解该问题的计算机程序有什么区别？

<a id="b37"></a>

<strong>2. a)</strong> 用英语描述一个在含 <em>n</em> 个整数的表中找出最大整数的算法。

<a id="b38"></a>

<strong>b)</strong> 用伪代码表示这个算法。

<a id="b39"></a>

<strong>c)</strong> 这个算法需要进行多少次比较？

<a id="b40"></a>

<strong>3. a)</strong> 设 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>) 为从正整数集到实数集的函数。叙述“<em>f</em> (<em>n</em>) 是 <em>O</em>(<em>g</em>(<em>n</em>))”的定义。

<a id="b41"></a>

<strong>b)</strong> 直接利用“<em>f</em> (<em>n</em>) 是 <em>O</em>(<em>g</em>(<em>n</em>))”的定义，证明或否证：<em>n</em><sup>2</sup> + 18<em>n</em> + 107 是 <em>O</em>(<em>n</em><sup>3</sup>)。

<a id="b42"></a>

<strong>c)</strong> 直接利用“<em>f</em> (<em>n</em>) 是 <em>O</em>(<em>g</em>(<em>n</em>))”的定义，证明或否证：<em>n</em><sup>3</sup> 是 <em>O</em>(<em>n</em><sup>2</sup> + 18<em>n</em> + 107)。

<a id="b43"></a>

<strong>4.</strong> 将下列函数排成一列，使每个函数都是表中下一个函数的大 <em>O</em>：$(\log n)^{3},n^{3}/1,000,000,\sqrt{n}$，100<em>n</em> + 101, 3<sup><em>n</em></sup>, <em>n</em>!, 2<sup><em>n</em></sup><em>n</em><sup>2</sup>。

<a id="b44"></a>

<strong>5. a)</strong> 如果一个函数是若干不同项之和，每一项又是几个函数的乘积，怎样给出该函数的大 <em>O</em> 估计？

<a id="b45"></a>

<strong>b)</strong> 给出函数 <em>f</em> (<em>n</em>) = (<em>n</em>! + 1)(2<sup><em>n</em></sup> + 1) + (<em>n</em><sup><em>n</em></sup><sup>−2</sup> + 8<em>n</em><sup><em>n</em></sup><sup>−3</sup>)(<em>n</em><sup>3</sup> + 2<sup><em>n</em></sup>) 的大 <em>O</em> 估计。在“<em>f</em> (<em>x</em>) 是 <em>O</em>(<em>g</em>(<em>x</em>))”这一估计中，选取阶尽可能低的简单函数作为 <em>g</em>。

<a id="b46"></a>

<strong>6. a)</strong> 对于在含有 <em>n</em> 个整数的列表中找出最小整数的算法，分别定义其最坏情况、平均情况和最好情况的时间复杂度（以比较次数计）。

<a id="b47"></a>

<strong>b)</strong> 在含有 <em>n</em> 个整数的列表中，某算法把每个整数与迄今找到的最小整数比较，从而找出最小整数。按比较次数计算，该算法在最坏情况、平均情况和最好情况下的时间复杂度分别是多少？

<a id="b48"></a>

<strong>7. a)</strong> 描述在递增排列的整数列表中查找某个整数的线性搜索算法和二分搜索算法。

<a id="b49"></a>

<strong>b)</strong> 比较这两种算法的最坏情况时间复杂度。

<a id="b50"></a>

<strong>c)</strong> 按比较次数衡量，这两种算法中是否有一种总比另一种快？

<a id="b51"></a>

<strong>8. a)</strong> 描述冒泡排序算法。

<a id="b52"></a>

<strong>b)</strong> 用冒泡排序算法对列表 5, 2, 4, 1, 3 排序。

<a id="b53"></a>

<strong>c)</strong> 给出冒泡排序所用比较次数的大 <em>O</em> 估计。

<a id="b54"></a>

<strong>9. a)</strong> 描述插入排序算法。

<a id="b55"></a>

<strong>b)</strong> 用插入排序算法对列表 2, 5, 1, 4, 3 排序。

<a id="b56"></a>

<strong>c)</strong> 给出插入排序所用比较次数的大 <em>O</em> 估计。

<a id="b57"></a>

<strong>10. a)</strong> 解释贪心算法的概念。

<a id="b58"></a>

<strong>b)</strong> 举出一个能产生最优解的贪心算法的例子，并解释它为什么能产生最优解。

<a id="b59"></a>

<strong>c)</strong> 举出一个并非总能产生最优解的贪心算法的例子，并解释它为什么不能总是得到最优解。

<a id="b60"></a>

<strong>11.</strong> 分别给出问题易处理和问题可解的定义。

<a id="b61"></a>

## 补充练习

<a id="b62"></a>

<strong>1. a)</strong> 描述一个确定整数列表中最大数最后一次出现的位置的算法。

[答案](dm-answers-3.md#b132)

<a id="b63"></a>

<strong>b)</strong> 估计所用的比较次数。

<a id="b64"></a>

<strong>2. a)</strong> 描述一个找出整数列表中最大和第二大元素的算法。

[题解](dm-sup-3-supp.md#b0)

<a id="b65"></a>

<strong>b)</strong> 估计所用的比较次数。

<a id="b66"></a>

<strong>3. a)</strong> 给出一个判断比特串中是否有两个连续的 0 的算法。

[答案](dm-answers-3.md#b135)

<a id="b67"></a>

<strong>b)</strong> 这个算法需要进行多少次比较？

<a id="b68"></a>

<strong>4. a)</strong> 假设一个列表中的整数按从大到小的顺序排列，且同一个整数可以重复出现。设计一个算法，找出整数 <em>x</em> 在列表中出现的所有位置。

[题解](dm-sup-3-supp.md#b3)

<a id="b69"></a>

<strong>b)</strong> 估计所用的比较次数。

<a id="b70"></a>

<strong>5. a)</strong> 修改[第 3.1 节](dm-3-1.md)的[算法 1](dm-3-1.md#b21)，利用一个暂定最大值和一个暂定最小值，在依次检查每个元素时更新它们，从而找出含 <em>n</em> 个元素的序列的最大值和最小值。

[答案](dm-answers-3.md#b138)

<a id="b71"></a>

<strong>b)</strong> 用伪代码描述 (a) 中的算法。

<a id="b72"></a>

<strong>c)</strong> 该算法对序列中的元素做了多少次比较？（不计判断是否已到达序列末尾所用的比较。）

<a id="b73"></a>

<strong>6. a)</strong> 用英语详细描述下列算法的步骤：逐对检查相邻的元素，跟踪暂定最大值和暂定最小值，从而找出含 <em>n</em> 个元素的序列的最大值和最小值。如果 <em>n</em> 为奇数，暂定最大值和暂定最小值的初值都应为首项；如果 <em>n</em> 为偶数，则应通过比较头两个元素来确定暂定最小值和暂定最大值。将暂定最大值和暂定最小值分别与当前所检查的一对元素中的较大值和较小值比较，进而更新它们。

[题解](dm-sup-3-supp.md#b6)

<a id="b74"></a>

<strong>b)</strong> 用伪代码表示 (a) 中描述的算法。

<a id="b75"></a>

<strong>c)</strong> 该算法对序列中的元素做了多少次比较？（不计判断是否已到达序列末尾所用的比较。）与练习 5 中算法所用的比较次数相比，结果如何？

<a id="b76"></a>

∗7. 证明：按比较次数计算，找出 <em>n</em> 个元素中最大值和最小值的算法的最坏情况复杂度至少为 ⌈3<em>n</em>∕2⌉ − 2。

[答案](dm-answers-3.md#b142)

<a id="b77"></a>

<strong>8.</strong> 设计一个高效算法，在由 <em>n</em> 个元素组成的序列中找出第二大的元素，并确定该算法的最坏情况复杂度。

[题解](dm-sup-3-supp.md#b10)

<a id="b78"></a>

<strong>9.</strong> 在由 <em>n</em> 个数组成的序列中，任取两项求和。设计一个算法，找出所有彼此相等的和所组成的数对，并确定该算法的最坏情况复杂度。

[答案](dm-answers-3.md#b144)

<a id="b79"></a>

<strong>10.</strong> 设计一个算法，在由 <em>n</em> 个整数组成的序列中找出距离最近的一对整数，并确定该算法的最坏情况复杂度。\[提示：对序列排序。利用排序可在最坏情况时间复杂度 <em>O</em>(<em>n</em> log <em>n</em>) 内完成这一事实。\]

[题解](dm-sup-3-supp.md#b11)

<a id="b80"></a>

摇摆排序（或双向冒泡排序）依次比较相邻的两个元素，若次序不对就交换它们。遍历列表时，交替地从头到尾再从尾到头，直到无须交换为止。

<a id="b81"></a>

<strong>11.</strong> 展示用摇摆排序对列表 3, 5, 1, 4, 6, 2 排序的步骤。

[答案](dm-answers-3.md#b146)

<a id="b82"></a>

<strong>12.</strong> 用伪代码表示摇摆排序。

[题解](dm-sup-3-supp.md#b12)

<a id="b83"></a>

<strong>13.</strong> 证明按所用的比较次数计算，摇摆排序的复杂度为 <em>O</em>(<em>n</em><sup>2</sup>)。

[答案](dm-answers-3.md#b147)

<a id="b84"></a>

<strong>14.</strong> 解释为什么用摇摆排序对接近正确顺序的列表排序效率很高。

[题解](dm-sup-3-supp.md#b14)

<a id="b85"></a>

<strong>15.</strong> 证明 (<em>n</em> log <em>n</em> + <em>n</em><sup>2</sup>)<sup>3</sup> 是 <em>O</em>(<em>n</em><sup>6</sup>)。

[答案](dm-answers-3.md#b148)

<a id="b86"></a>

<strong>16.</strong> 证明 8<em>x</em><sup>3</sup> + 12<em>x</em> + 100 log <em>x</em> 是 <em>O</em>(<em>x</em><sup>3</sup>)。

[题解](dm-sup-3-supp.md#b15)

<a id="b87"></a>

<strong>17.</strong> 给出 (<em>x</em><sup>2</sup> + <em>x</em>(log <em>x</em>)<sup>3</sup>) ⋅ (2<sup><em>x</em></sup> + <em>x</em><sup>3</sup>) 的大 <em>O</em> 估计。

[答案](dm-answers-3.md#b149)

<a id="b88"></a>

<strong>18.</strong> 给出 $\sum^{n}_{j=1}j(j+1)$ 的大 <em>O</em> 估计。

[题解](dm-sup-3-supp.md#b16)

<a id="b89"></a>

∗19. 证明 <em>n</em>! 不是 <em>O</em>(2<sup><em>n</em></sup>)。

[答案](dm-answers-3.md#b150)

<a id="b90"></a>

∗20. 证明 <em>n</em><sup><em>n</em></sup> 不是 <em>O</em>(<em>n</em>!)。

[题解](dm-sup-3-supp.md#b17)

<a id="b91"></a>

<strong>21.</strong> 在下列函数中找出所有同阶的函数对：<em>n</em><sup>2</sup> + (log <em>n</em>)<sup>2</sup>, <em>n</em><sup>2</sup> + <em>n</em>, <em>n</em><sup>2</sup> + log 2<sup><em>n</em></sup> + 1, (<em>n</em> + 1)<sup>3</sup> − (<em>n</em> − 1)<sup>3</sup> 和 (<em>n</em> + log <em>n</em>)<sup>2</sup>。

[答案](dm-answers-3.md#b151)

<a id="b92"></a>

<strong>22.</strong> 在下列函数中找出所有同阶的函数对：<em>n</em><sup>2</sup> + 2<sup><em>n</em></sup>, <em>n</em><sup>2</sup> + 2<sup>100</sup>, <em>n</em><sup>2</sup> + 2<sup>2</sup><sup><em>n</em></sup>, <em>n</em><sup>2</sup> + <em>n</em>!, <em>n</em><sup>2</sup> + 3<sup><em>n</em></sup> 和 (<em>n</em><sup>2</sup> + 1)<sup>2</sup>。

[题解](dm-sup-3-supp.md#b20)

<a id="b93"></a>

<strong>23.</strong> 找出一个满足 <em>n &gt;</em> 2 的整数 <em>n</em>，使得 $n^{2^{100}}<2^{n}$。

[答案](dm-answers-3.md#b152)

<a id="b94"></a>

<strong>24.</strong> 找出一个满足 <em>n &gt;</em> 2 的整数 <em>n</em>，使得 $(\log n)^{2^{100}}<\sqrt{n}$。

[题解](dm-sup-3-supp.md#b21)

<a id="b95"></a>

∗25. 将函数 <em>n</em><sup><em>n</em></sup>, (log <em>n</em>)<sup>2</sup>, <em>n</em><sup>1</sup><sup>.</sup><sup>0001</sup>, (1.0001)<sup><em>n</em></sup>、$2^{\sqrt{\log_{2}n}}$ 和 <em>n</em>(log <em>n</em>)<sup>1001</sup> 排成一个列表，使每个函数都是下一个函数的大 <em>O</em>。\[提示：要确定其中某些函数的相对大小，可以取对数。\]

[答案](dm-answers-3.md#b153)

<a id="b96"></a>

∗26. 将函数 2<sup>100</sup><sup><em>n</em></sup>、$2^{n^{2}}$、2<sup><em>n</em></sup><sup>!</sup>、$2^{2^{n}}$、<em>n</em><sup>log</sup><sup><em>n</em></sup>、<em>n</em> log <em>n</em> log log <em>n</em>, <em>n</em><sup>3∕2</sup>, <em>n</em>(log <em>n</em>)<sup>3∕2</sup> 和 <em>n</em><sup>4∕3</sup>(log <em>n</em>)<sup>2</sup> 排成一个列表，使每个函数都是下一个函数的大 <em>O</em>。\[提示：要确定其中某些函数的相对大小，可以取对数。\]

[题解](dm-sup-3-supp.md#b22)

<a id="b97"></a>

∗27. 举出两个从正整数集到正整数集的递增函数 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>)，使得 <em>f</em> (<em>n</em>) 不是 <em>O</em>(<em>g</em>(<em>n</em>))，且 <em>g</em>(<em>n</em>) 也不是 <em>O</em>( <em>f</em> (<em>n</em>))。

[答案](dm-answers-3.md#b154)

<a id="b98"></a>

<strong>28.</strong> 证明：如果硬币的面值为 <em>c</em><sup>0</sup><em>, c</em><sup>1</sup>, … <em>, c</em><sup><em>k</em></sup>，其中 <em>k</em> 是正整数，<em>c</em> 是满足 <em>c &gt;</em> 1 的正整数，那么贪心算法找零所用的硬币数总是最少的。

[题解](dm-sup-3-supp.md#b24)

<a id="b99"></a>

<strong>29. a)</strong> 用伪代码给出一个蛮力算法，输入由 <em>n</em> 个正整数组成的序列，判断序列中是否存在两个不同的项，其和等于第三项。算法应循环遍历序列中各项构成的所有三元组，检查前两项之和是否等于第三项。

[答案](dm-answers-3.md#b155)

<a id="b100"></a>

<strong>b)</strong> 给出 (a) 中蛮力算法复杂度的大 <em>O</em> 估计。

<a id="b101"></a>

<strong>30. a)</strong> 设计一个效率更高的算法解决练习 29 中的问题。先对输入序列排序，再对每一对项检查它们的差是否在序列中。

[题解](dm-sup-3-supp.md#b25)

<a id="b102"></a>

<strong>b)</strong> 给出这个算法复杂度的大 <em>O</em> 估计。它比练习 29 中的蛮力算法效率更高吗？

<a id="b103"></a>

假设有 <em>s</em> 名男子和 <em>s</em> 名女子，每人都有一份对异性的偏好排序表，如[第 3.1 节](dm-3-1.md)[练习 64](dm-3-1.md#b219) 前的说明所述。如果存在某个稳定匹配，使女子 <em>w</em> 和男子 <em>m</em> 配成一对，就称该女子是该男子的有效伴侣。类似地，如果存在某个稳定匹配，使男子 <em>m</em> 和女子 <em>w</em> 配成一对，就称该男子是该女子的有效伴侣。若在一个匹配中，每名男子都与自己偏好表中排名最高的有效伴侣配对，就称其为男性最优匹配。若每名女子都与自己偏好表中排名最低的有效伴侣配对，就称其为女性最劣匹配。

<a id="b104"></a>

<strong>31.</strong> 设有三名男子 <em>m</em><sub>1</sub>, <em>m</em><sub>2</sub> 和 <em>m</em><sub>3</sub>，以及三名女子 <em>w</em><sub>1</sub>、<em>w</em><sub>2</sub>, <em>w</em><sub>3</sub>。男子对女子的偏好从高到低依次为 <em>m</em><sub>1</sub>：<em>w</em><sub>3</sub>, <em>w</em><sub>1</sub>, <em>w</em><sub>2</sub>；<em>m</em><sub>2</sub>：<em>w</em><sub>3</sub>, <em>w</em><sub>2</sub>, <em>w</em><sub>1</sub>；<em>m</em><sub>3</sub>：<em>w</em><sub>2</sub>, <em>w</em><sub>3</sub>, <em>w</em><sub>1</sub>。女子对男子的偏好从高到低依次为 <em>w</em><sub>1</sub>：<em>m</em><sub>3</sub>, <em>m</em><sub>2</sub>, <em>m</em><sub>1</sub>；<em>w</em><sub>2</sub>：<em>m</em><sub>1</sub>, <em>m</em><sub>3</sub>, <em>m</em><sub>2</sub>；<em>w</em><sub>3</sub>：<em>m</em><sub>3</sub>, <em>m</em><sub>2</sub>, <em>m</em><sub>1</sub>。找出每名男子和每名女子的所有有效伴侣。

[答案](dm-answers-3.md#b158)

<a id="b105"></a>

∗32. 证明[第 3.1 节](dm-3-1.md)[练习 65](dm-3-1.md#b221) 前的说明中给出的延迟接受算法总能产生男性最优且女性最劣的匹配。

[题解](dm-sup-3-supp.md#b27)

<a id="b106"></a>

<strong>33.</strong> 分别给出女性最优匹配和男性最劣匹配的定义。

[答案](dm-answers-3.md#b159)

<a id="b107"></a>

∗34. 证明在延迟接受算法中，若由女性提出配对请求，则得到的匹配是女性最优且男性最劣的。

[题解](dm-sup-3-supp.md#b29)

<a id="b108"></a>

在练习 35 和 36 中，我们考虑[第 3.1 节](dm-3-1.md)[练习 65](dm-3-1.md#b221) 前的说明中所述男女稳定匹配问题的变体。

<a id="b109"></a>

∗35. 本题考虑男女数量可能不同的匹配问题，此时无法让每个人都与一名异性配对。

[答案](dm-answers-3.md#b160)

<a id="b110"></a>

<strong>a)</strong> 扩展[第 3.1 节](dm-3-1.md)[习题 64](dm-3-1.md#b219) 前的说明中给出的稳定匹配定义，使之适用于男女人数不等的情形。要排除一名男子和一名女子相较于各自的现状都更愿意与对方配对的所有情形，包括涉及未配对者的情形。（假设未配对的人都更愿意与一名异性配对，而不愿继续处于未配对状态。）

<a id="b111"></a>

<strong>b)</strong> 修改延迟接受算法，当男女数量不同时，按 (a) 给出的稳定匹配的定义找出稳定匹配。

<a id="b112"></a>

<strong>c)</strong> 证明按 (a) 中的定义，(b) 中的算法产生的所有匹配都是稳定的。

<a id="b113"></a>

∗36. 本题考虑某些男女组合不允许配对的匹配问题。

[题解](dm-sup-3-supp.md#b30)

<a id="b114"></a>

<strong>a)</strong> 扩展稳定匹配的定义，使其涵盖男女数量相同但某些男女组合禁止配对的情形。应排除所有一男一女双方都更愿意与对方配对而不愿维持现状的情形，包括涉及未配对者的情形。

<a id="b115"></a>

<strong>b)</strong> 修改延迟接受算法，在男女数量相同但某些男女组合禁止配对的情形下找出稳定匹配。务必考虑算法结束时仍未配对的人。（假设未配对者更愿意与一名允许配对的异性配对，而不愿继续处于未配对状态。）

<a id="b116"></a>

<strong>c)</strong> 证明按 (a) 中的定义，(b) 中的算法产生的所有匹配都是稳定的。

<a id="b117"></a>

练习 37–40 讨论在单个处理器上调度 <em>n</em> 个作业的问题。要完成作业 <em>j</em>，处理器必须连续运行作业 <em>j</em> 达 <em>t</em><sub><em>j</em></sub> 个时间单位，期间不能中断。每个作业都有一个截止时间 <em>d</em><sub><em>j</em></sub>。若在时刻 <em>s</em><sub><em>j</em></sub> 开始执行作业 <em>j</em>，则它将在时刻 <em>e</em><sub><em>j</em></sub> = <em>s</em><sub><em>j</em></sub> + <em>t</em><sub><em>j</em></sub> 完成。作业的延误时间衡量其完成时间超出截止时间的时长，即作业 <em>j</em> 的延误时间为 max(0<em>, e</em><sub><em>j</em></sub> − <em>d</em><sub><em>j</em></sub>)。我们希望设计一个贪心算法，使这 <em>n</em> 个作业中的最大延误时间最小。

<a id="b118"></a>

<strong>37.</strong> 假设有五个作业，所需时间和截止时间分别为 <em>t</em><sub>1</sub> = 25, <em>d</em><sub>1</sub> = 50、<em>t</em><sub>2</sub> = 15, <em>d</em><sub>2</sub> = 60、<em>t</em><sub>3</sub> = 20, <em>d</em><sub>3</sub> = 60、<em>t</em><sub>4</sub> = 5, <em>d</em><sub>4</sub> = 55、<em>t</em><sub>5</sub> = 10, <em>d</em><sub>5</sub> = 75。从时刻 0 开始，若按作业 3、作业 1、作业 4、作业 2、作业 5 的顺序调度，求所有作业中的最大延迟时间。若调度顺序为作业 5、作业 4、作业 3、作业 1、作业 2，回答同一问题。

[答案](dm-answers-3.md#b161)

<a id="b119"></a>

<strong>38.</strong> 若一个作业所需时间为 <em>t</em>，截止时间为 <em>d</em>，则其松弛时间为 <em>d</em> − <em>t</em>，即截止时间与所需时间之差。举例说明，按松弛时间递增的顺序调度作业，不一定能使最大延迟时间达到最小。

[题解](dm-sup-3-supp.md#b31)

<a id="b120"></a>

<strong>39.</strong> 举例说明，按所需时间递增的顺序调度作业，不一定能使最大延迟时间达到最小。

[答案](dm-answers-3.md#b162)

<a id="b121"></a>

∗40. 证明按截止时间递增的顺序调度作业，总能使作业的最大延迟时间达到最小。\[提示：先说明要使调度最优，必须让各作业之间没有空闲时间，且任何作业都不能排在截止时间比它早的作业之前。\]

[题解](dm-sup-3-supp.md#b32)

<a id="b122"></a>

<strong>41.</strong> 假设有一个总容量为 <em>W</em> 千克的背包，还有 <em>n</em> 件物品，其中第 <em>j</em> 件物品的质量为 <em>w</em><sub><em>j</em></sub>。背包问题要求从这 <em>n</em> 件物品中选出一个子集，使总质量在不超过 <em>W</em> 的前提下尽可能大。

[答案](dm-answers-3.md#b163)

<a id="b123"></a>

<strong>a)</strong> 设计一种求解背包问题的蛮力算法。

<a id="b124"></a>

<strong>b)</strong> 背包容量为 18 千克，现有五件物品，分别是 5 千克的睡袋、8 千克的帐篷、7 千克的食品包、4 千克的一桶水和 11 千克的便携式炉具。求解此时的背包问题。

<a id="b125"></a>

习题 42–46 将研究负载均衡问题。问题的输入是 <em>p</em> 个处理器和 <em>n</em> 个作业，<em>t</em><sub><em>j</em></sub> 为运行作业 <em>j</em> 所需的时间。每个作业都在一台机器上不间断地运行直到完成，每个处理器一次只能运行一个作业。处理器 <em>k</em> 的负载 <em>L</em><sub><em>k</em></sub> 是分配给处理器 <em>k</em> 的所有作业的运行时间之和。总完工时间是所有 <em>p</em> 个处理器中最大的负载。负载均衡问题要求找出一种将作业分配给各处理器的方案，使总完工时间最短。

<a id="b126"></a>

<strong>42.</strong> 假设有三个处理器和五个作业，各作业所需时间为 <em>t</em><sub>1</sub> = 3, <em>t</em><sub>2</sub> = 5, <em>t</em><sub>3</sub> = 4, <em>t</em><sub>4</sub> = 7 和 <em>t</em><sub>5</sub> = 8。找出将这五个作业分配给三个处理器、使总完工时间最短的方案，从而求解这一输入下的负载均衡问题。

[题解](dm-sup-3-supp.md#b33)

<a id="b127"></a>

<strong>43.</strong> 设 <em>L</em><sup>∗</sup> 是将 <em>n</em> 个作业分配给 <em>p</em> 个处理器时的最短总完工时间，其中 <em>t</em><sub><em>j</em></sub> 是运行作业 <em>j</em> 所需的时间。

[答案](dm-answers-3.md#b164)

<a id="b128"></a>

<strong>a)</strong> 证明 <em>L</em><sup>∗</sup> ≥ max<sub><em>j</em></sub><sub>=1</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>…</sub><sub><em>,n</em></sub> <em>t</em><sub><em>j</em></sub>。

<a id="b129"></a>

<strong>b)</strong> 证明 $L^{\ast}\geq\frac{1}{p}\sum^{n}_{j=1}t_{j}$。

<a id="b130"></a>

<strong>44.</strong> 用伪代码写出如下贪心算法：按顺序逐一处理各作业，将每个作业分配给算法执行到该步时负载最小的处理器。

[题解](dm-sup-3-supp.md#b34)

<a id="b131"></a>

<strong>45.</strong> 对习题 42 中给出的输入运行习题 44 中的算法。

[答案](dm-answers-3.md#b165)

<a id="b132"></a>

优化问题的近似算法所给出的解保证接近最优解。更确切地说，假设优化问题要求找出使 <em>F</em>(<em>X</em>) 最小的输入 <em>S</em>，其中 <em>F</em> 是输入 <em>X</em> 的某个函数。若算法总能找出满足 <em>F</em>(<em>T</em>) ≤ <em>cF</em>(<em>S</em>) 的输入 <em>T</em>，其中 <em>c</em> 是固定的正实数，则称该算法为这个问题的 <strong><em>c</em></strong> 近似算法。

<a id="b133"></a>

∗46. 证明习题 44 中的算法是负载均衡问题的 2 近似算法。\[提示：用到习题 43 的两个部分。\]

[题解](dm-sup-3-supp.md#b36)

<a id="b134"></a>

## 上机项目

<a id="b135"></a>

> 编写具有下列输入和输出的程序。

<a id="b136"></a>

<strong>1.</strong> 给定一个含 <em>n</em> 个整数的列表，找出列表中最大的整数。

<a id="b137"></a>

<strong>2.</strong> 给定一个含 <em>n</em> 个整数的列表，找出列表中最大整数首次和末次出现的位置。

<a id="b138"></a>

<strong>3.</strong> 给定一个含 <em>n</em> 个互不相同的整数的列表，用线性查找确定某个整数在列表中的位置。

<a id="b139"></a>

<strong>4.</strong> 给定一个含 <em>n</em> 个互不相同的整数的有序列表，用二分查找确定某个整数在列表中的位置。

<a id="b140"></a>

<strong>5.</strong> 给定一个含 <em>n</em> 个整数的列表，用冒泡排序对它们排序。

<a id="b141"></a>

<strong>6.</strong> 给定一个含 <em>n</em> 个整数的列表，用插入排序对它们排序。

<a id="b142"></a>

<strong>7.</strong> 给定两个字符串，用朴素字符串匹配算法判定较短的串是否在较长的串中出现。

<a id="b143"></a>

<strong>8.</strong> 给定整数 <em>n</em>，用收银员算法求出用 25 美分、10 美分、5 美分和 1 美分的硬币找零 <em>n</em> 美分的方案。

<a id="b144"></a>

<strong>9.</strong> 给定 <em>n</em> 场报告的开始和结束时间，使用适当的贪心算法，在同一个报告厅里安排尽可能多的报告。

<a id="b145"></a>

<strong>10.</strong> 给定一个含 <em>n</em> 个整数的有序列表和其中的一个整数 <em>x</em>，分别求用线性查找和二分查找确定 <em>x</em> 在列表中位置所需的比较次数。

<a id="b146"></a>

<strong>11.</strong> 给定一个整数列表，分别确定用冒泡排序和插入排序对该列表排序所需的比较次数。

<a id="b147"></a>

## 计算与探索

<a id="b148"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b149"></a>

<strong>1.</strong> 我们知道，当 <em>b</em> 和 <em>d</em> 是满足 <em>d</em> ≥ 2 的正数时，<em>n</em><sup><em>b</em></sup> 是 <em>O</em>(<em>d</em><sup><em>n</em></sup>)。对下列各组取值，给出常数 <em>C</em> 和 <em>k</em> 的值，使得只要 <em>x &gt; k</em> 就有 <em>n</em><sup><em>b</em></sup> ≤ <em>Cd</em><sup><em>n</em></sup>。各组取值为 <em>b</em> = 10, <em>d</em> = 2、<em>b</em> = 20, <em>d</em> = 3、<em>b</em> = 1000, <em>d</em> = 7。

<a id="b150"></a>

<strong>2.</strong> 对不同的 <em>n</em> 值，使用收银员算法计算用不同面额的硬币找零的方案，并判定所用硬币数是否最少。能否找出一些条件，保证收银员算法所用的硬币数尽可能少？

<a id="b151"></a>

<strong>3.</strong> 使用能生成整数 1, 2, … <em>, n</em> 的随机排列的生成器，求用冒泡排序、插入排序、二分插入排序和选择排序对这些整数排序各需多少次比较。

<a id="b152"></a>

<strong>4.</strong> 收集实验数据，比较用问题 3 中的各种排序算法对仅有一小部分项次序不对的序列排序时所需的比较次数。

<a id="b153"></a>

∗5. 编写一个程序，给定以随机顺序排列的 1 到 100 各数，用动画演示问题 3 中所有排序算法的执行过程。

<a id="b154"></a>

## 写作项目

<a id="b155"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b156"></a>

<strong>1.</strong> 考察 algorithm（算法）一词的历史，介绍这个词在早期著作中的用法。

<a id="b157"></a>

<strong>2.</strong> 查阅巴赫曼最早引入大 <em>O</em> 记号的原始文献，解释他和其他人怎样使用这一记号。

<a id="b158"></a>

<strong>3.</strong> 解释如何根据各种排序算法的基本原理建立一个分类体系。

<a id="b159"></a>

<strong>4.</strong> 描述基数排序算法。

<a id="b160"></a>

<strong>5.</strong> 介绍几种不同的字符串匹配算法。

<a id="b161"></a>

<strong>6.</strong> 介绍字符串匹配在生物信息学中的几种不同应用。

<a id="b162"></a>

<strong>7.</strong> 描述处理器执行操作的速度随时间推移而变化的历史趋势，并利用这些趋势估计未来 20 年处理器执行操作的速度。

<a id="b163"></a>

<strong>8.</strong> 详细列出各种算法设计范式，并为每种范式举出应用实例。

<a id="b164"></a>

<strong>9.</strong> 解释什么是图灵奖，介绍评选获奖者所用的标准。列举六位历届获奖者并说明他们的获奖原因。

<a id="b165"></a>

<strong>10.</strong> 说明什么是并行算法。解释如何扩展本书所用的伪代码，使其可以描述并行算法。

<a id="b166"></a>

<strong>11.</strong> 解释如何衡量并行算法的复杂度。举例说明这一概念，展示并行算法如何能够比非并行算法运行得更快。

<a id="b167"></a>

<strong>12.</strong> 描述六个不同的 NP 完全问题。

<a id="b168"></a>

<strong>13.</strong> 从众多不同的 NP 完全问题中选出一个，说明如何把它归约为可满足性问题。
