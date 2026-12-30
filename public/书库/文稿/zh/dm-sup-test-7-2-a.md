# 第 7 章 · 测验 2 解答

原版第 29 页 · [English](../en/dm-sup-test-7-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-7-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> (a) 一个人按正确顺序选对全部六个数字的概率为 1/10<sup>6</sup>。

[原题](dm-sup-test-7-2-q.md#b0)

<a id="b1"></a>

(b) 一个人恰好选对五个数字的方法数，等于选出一个出错位置的方法数（即 6），乘以在该位置选一个错误数字的方法数（即 9），再乘以选出其余数字的方法数（即 1）。所以恰好选对五个数字共有 54 种方法。所求概率为 54/10<sup>6</sup>。

<a id="b2"></a>

<strong>2.</strong> 这类似于生日问题，只是可能的首字母三元组有 26<sup>3</sup> = 17,576 个。因此答案为

[原题](dm-sup-test-7-2-q.md#b3)

<a id="b3"></a>

$$
1-\frac{17575}{17576}\cdot\frac{17574}{17576}\cdots\frac{17377}{17576}.
$$

<a id="b4"></a>

实际算得的结果约为 68%。

<a id="b5"></a>

<strong>3.</strong> 期望为 $\displaystyle \frac16\cdot1+\frac26\cdot2+\frac36\cdot3=\frac{14}6$。为求方差，计算 E(X<sup>2</sup>)−E(X)<sup>2</sup>，其中 X 为纸条上的数值。由 $\displaystyle E(X^2)=\frac16\cdot1+\frac26\cdot4+\frac36\cdot9=\frac{36}6=6$ 可得 $\displaystyle V(X)=6-\left(\frac{14}6\right)^2=\frac59$。

[原题](dm-sup-test-7-2-q.md#b4)

<a id="b6"></a>

<strong>4.</strong> 设 D 是此人患病这一事件，P 是此人检测结果呈阳性这一事件。已知 p(D) = 0.01, p(P | D) = 0.95，且 p(P | D̅) = 0.02。所求的是 p(D | P)。利用贝叶斯定理可得

[原题](dm-sup-test-7-2-q.md#b5)

<a id="b7"></a>

$$
p(D\mid P)=\frac{p(P\mid D)p(D)}{p(P\mid D)p(D)+p(P\mid\overline D)p(\overline D)}=\frac{(0.95)(0.01)}{(0.95)(0.01)+(0.02)(0.99)}\approx0.324
$$

<a id="b8"></a>

<strong>5.</strong> (a) 我们有一半的概率选中第一个罐子，此时两个球都是红球的概率为 (6/9)(5/8) = 5/12。还有一半的概率选中第二个罐子，此时两个球都是红球的概率为 (5/13)(4/12) = 5/39。因此答案为

[原题](dm-sup-test-7-2-q.md#b6)

<a id="b9"></a>

$$
\frac12\cdot\frac5{12}+\frac12\cdot\frac5{39}=\frac{85}{312}.
$$

<a id="b10"></a>

(b) 设 F 是第一个球为红球这一事件，S 是第二个球为红球这一事件。所求的是 p(S | F)，根据定义，它等于 p(S ∩ F)/p(F)。在 (a) 部分中我们求得 p(S ∩ F) = 85/312。通过更简单的计算可知

<a id="b11"></a>

$$
p(F)=\frac12\cdot\frac69+\frac12\cdot\frac58=\frac{31}{48}.
$$

<a id="b12"></a>

因此答案为

<a id="b13"></a>

$$
\frac{\frac{85}{312}}{\frac{31}{48}}=\frac{170}{403}.
$$
