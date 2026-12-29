# 第 7 章 · 测验 1 解答

原版第 27 页 · [English](../en/dm-sup-test-7-1-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-7-1-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> 抛五次硬币有 2<sup>5</sup> 种可能的结果。硬币恰有四次正面朝上的方法数，就是从五次抛掷中选出四次的方法数，共有 C(5, 4) = 5 种。因此，抛五次硬币恰有四次正面朝上的概率为 5/2<sup>5</sup> = 5/32。

[原题](dm-sup-test-7-1-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> 这个整数有 99 种选择。只有 11、22、33、…、99 存在重复的数字。其余 90 个整数的各位数字都互不相同。因此答案为 90/99。

[原题](dm-sup-test-7-1-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> 第一张牌标有数字的概率为 36/52，因为共有 4 · 9 = 36 张牌标有数字。这时牌堆中还剩 51 张牌，其中 3 张的数字与第一张牌相同。因此最终答案为 (36/52)(3/51) = 36/884。

[原题](dm-sup-test-7-1-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> 设 X<sub>r</sub> 和 X<sub>b</sub> 分别为表示两枚骰子点数的随机变量。所求的是 E(X<sub>r</sub> + 3X<sub>b</sub>)。由于两枚骰子都是均匀的，故 E(X<sub>r</sub>) = E(X<sub>b</sub>) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5。由期望的线性性可得 E(X<sub>r</sub> + 3X<sub>b</sub>) = 3.5 + 3 · 3.5 = 14。

[原题](dm-sup-test-7-1-q.md#b3)

<a id="b4"></a>

<strong>5.</strong> 设 U 是选中装有 6 个红球的罐子这一事件，则 $p(U)=p(\overline{U})=1/2$。设 R 是抽到红球这一事件。根据两个罐子中的球数可知，p(R | U) = 6/9 且 $p(R\mid\overline{U})=5/13$。因此由贝叶斯定理，

[原题](dm-sup-test-7-1-q.md#b4)

<a id="b5"></a>

$$
p(U\mid R)=\frac{p(R\mid U)p(U)}{p(R\mid U)p(U)+p(R\mid\overline{U})p(\overline{U})}=\frac{\left(\frac{6}{9}\right)\left(\frac{1}{2}\right)}{\left(\frac{6}{9}\right)\left(\frac{1}{2}\right)+\left(\frac{5}{13}\right)\left(\frac{1}{2}\right)}=\frac{26}{41}.
$$
