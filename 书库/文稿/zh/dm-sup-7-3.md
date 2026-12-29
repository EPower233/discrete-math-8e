# 7.3 贝叶斯定理

原版第 8–10 页 · [English](../en/dm-sup-7-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 已知 p(E | F) = p(E ∩ F)/p(F)，所以需要求出右边的两个量。题目给出了 p(F) = 3/4。为计算 p(E ∩F)，可以利用 p(E ∩F) = p(E)p(F | E) 这一事实。已知 p(E) = 2/3 且 p(F | E) = 5/8，因此 p(F ∩ E) = (2/3)(5/8) = 5/12。综合起来，有 p(E | F) = (5/12)/(3/4) = 5/9。

[原题](dm-7-3.md#b87)

<a id="b1"></a>

<strong>4.</strong> 设 F 为安选中第二个盒子的事件。于是已知 $p(F)=p(\overline F)=1/2$。设 B 为弗里达抽到橙色球的事件。根据各盒中球的构成，可知 p(B | F) = 5/11（第二个盒子的十一个球中有五个是橙色的）且 $p(B\mid\overline F)=3/7$。题目要求 p(F | B)。应用贝叶斯定理，得到

[原题](dm-7-3.md#b89)

<a id="b2"></a>

$$
p(F\mid B)=\frac{p(B\mid F)p(F)}{p(B\mid F)p(F)+p(B\mid \overline F)p(\overline F)}=\frac{\left(\frac{5}{11}\right)\left(\frac{1}{2}\right)}{\left(\frac{5}{11}\right)\left(\frac{1}{2}\right)+\left(\frac{3}{7}\right)\left(\frac{1}{2}\right)}=\frac{35}{68}
$$

<a id="b3"></a>

<strong>6.</strong> 令 S 为随机选取的一名足球运动员使用类固醇的事件。已知 p(S) = 0.05，因此 p(S̅) = 0.95。令 P 为随机选取的一人类固醇使用检测呈阳性的事件。已知 p(P | S) = 0.98 和 p(P | S̅) = 0.12（这是「假阳性」检测结果）。题目要求 p(S | P)。应用贝叶斯定理：

[原题](dm-7-3.md#b91)

<a id="b4"></a>

$$
p(S\mid P)=\frac{p(P\mid S)p(S)}{p(P\mid S)p(S)+p(P\mid \overline S)p(\overline S)}=\frac{(0.98)(0.05)}{(0.98)(0.05)+(0.12)(0.95)}\approx0.301
$$

<a id="b5"></a>

<strong>8.</strong> 令 D 为随机选取的一人患有这种罕见遗传病的事件。已知 p(D) = 1/10000 = 0.0001，因此 p(D̅) = 0.9999。令 P 为随机选取的一人该病检测呈阳性的事件。已知 p(P | D) = 0.999（「真阳性」）和 p(P | D̅) = 0.0002（「假阳性」）。由此可推出 $p(\overline P\mid D)=0.001$（「假阴性」）和 $p(\overline P\mid\overline D)=0.9998$（「真阴性」）。

[原题](dm-7-3.md#b95)

<a id="b6"></a>

<strong>a)</strong> 题目要求 p(D | P)。应用贝叶斯定理，得到

<a id="b7"></a>

$$
p(D\mid P)=\frac{p(P\mid D)p(D)}{p(P\mid D)p(D)+p(P\mid \overline D)p(\overline D)}=\frac{(0.999)(0.0001)}{(0.999)(0.0001)+(0.0002)(0.9999)}\approx0.333
$$

<a id="b8"></a>

<strong>b)</strong> 题目要求 $p(\overline D\mid\overline P)$。应用贝叶斯定理，得到

<a id="b9"></a>

$$
p(\overline D\mid \overline P)=\frac{p(\overline P\mid \overline D)p(\overline D)}{p(\overline P\mid \overline D)p(\overline D)+p(\overline P\mid D)p(D)}=\frac{(0.9998)(0.9999)}{(0.9998)(0.9999)+(0.001)(0.0001)}\approx1.000
$$

<a id="b10"></a>

（最后这个答案的精确值为 49985001/49985006 ≈ 0.99999989997。）

<a id="b11"></a>

<strong>10.</strong> 令 A 为从诊所里随机选取的一人感染禽流感的事件。已知 p(A) = 0.04，因此 p(A̅) = 0.96。令 P 为随机选取的一人血液检测中禽流感检测结果呈阳性的事件。已知 p(P | A) = 0.97 和 p(P | A̅) = 0.02（「假阳性」）。由此可推出 $p(\overline P\mid A)=0.03$（「假阴性」）和 $p(\overline P\mid\overline A)=0.98$。

[原题](dm-7-3.md#b103)

<a id="b12"></a>

<strong>a)</strong> 题目要求 p(A | P)。应用贝叶斯定理，得到

<a id="b13"></a>

$$
p(A\mid P)=\frac{p(P\mid A)p(A)}{p(P\mid A)p(A)+p(P\mid \overline A)p(\overline A)}=\frac{(0.97)(0.04)}{(0.97)(0.04)+(0.02)(0.96)}\approx0.669
$$

<a id="b14"></a>

<strong>b)</strong> 在 (a) 小题中求出了 p(A | P)。这里要求在检测结果为阳性的条件下，对立事件发生的概率。因此直接得到 p(A̅ | P) = 1 − p(A | P) ≈ 1 − 0.669 = 0.331。

<a id="b15"></a>

<strong>c)</strong> 题目要求 $p(A\mid\overline P)$。应用贝叶斯定理，得到

<a id="b16"></a>

$$
p(A\mid \overline P)=\frac{p(\overline P\mid A)p(A)}{p(\overline P\mid A)p(A)+p(\overline P\mid \overline A)p(\overline A)}=\frac{(0.03)(0.04)}{(0.03)(0.04)+(0.98)(0.96)}\approx0.001
$$

<a id="b17"></a>

<strong>d)</strong> 在 (c) 小题中已求得 $p(A\mid\overline P)$。这里要求的是对立事件的概率（已知检测结果为阴性）。因此直接得到 $p(\overline A\mid\overline P)=1-p(A\mid\overline P)\approx 1-0.001=0.999$。

<a id="b18"></a>

<strong>12.</strong> 设 E 为接收到 0 的事件，F<sub>1</sub> 为发送了 0 的事件，F<sub>2</sub> 为发送了 1 的事件。注意 $F_2=\overline F_1$。题目给出了 p(F<sub>2</sub>) = 1/3, p(F<sub>1</sub>) = 2/3, p(E | F<sub>1</sub>) = 0.9 和 p(E | F<sub>2</sub>) = 0.2。

[原题](dm-7-3.md#b109)

<a id="b19"></a>

<strong>a)</strong>

$$
p(E) = p(E | F_{1})p(F_{1}) + p(E | F_{2})p(F_{2}) = 0.9 \cdot \left(\frac{2}{3}\right) + 0.2 \cdot \left(\frac{1}{3}\right) = \frac{2}{3}.
$$

<a id="b20"></a>

<strong>b)</strong> 应用贝叶斯定理，得到

<a id="b21"></a>

$$
p(F_1\mid E)=\frac{p(E\mid F_1)p(F_1)}{p(E\mid F_1)p(F_1)+p(E\mid F_2)p(F_2)}=\frac{0.9\cdot\left(\frac{2}{3}\right)}{0.9\cdot\left(\frac{2}{3}\right)+0.2\cdot\left(\frac{1}{3}\right)}=\frac{0.6}{\frac{2}{3}}=0.9
$$

<a id="b22"></a>

<strong>14.</strong> 根据广义贝叶斯定理，

[原题](dm-7-3.md#b113)

<a id="b23"></a>

$$
\begin{aligned}p(F_2\mid E)&=\frac{p(E\mid F_2)p(F_2)}{p(E\mid F_1)p(F_1)+p(E\mid F_2)p(F_2)+p(E\mid F_3)p(F_3)}\\&=\frac{\left(\frac{3}{8}\right)\left(\frac{1}{2}\right)}{\left(\frac{2}{7}\right)\left(\frac{1}{6}\right)+\left(\frac{3}{8}\right)\left(\frac{1}{2}\right)+\left(\frac{1}{2}\right)\left(\frac{1}{3}\right)}=\frac7{15}.\end{aligned}
$$

<a id="b24"></a>

<strong>16.</strong> 设 L 为拉梅什迟到的事件，B, C 和 O（取自表示公共汽车的 omnibus）分别表示他骑自行车、乘汽车和乘公共汽车出行的事件。已知 p(L | B) = 0.05, p(L | C) = 0.50 和 p(L | O) = 0.20。题目要求 p(C | L)。

[原题](dm-7-3.md#b119)

<a id="b25"></a>

<strong>a)</strong> 这里假定 p(B) = p(C) = p(O) = 1/3。由广义贝叶斯定理，得到

<a id="b26"></a>

$$
\begin{aligned}p(C\mid L)&=\frac{p(L\mid C)p(C)}{p(L\mid B)p(B)+p(L\mid C)p(C)+p(L\mid O)p(O)}\\&=\frac{(0.50)\left(\frac{1}{3}\right)}{(0.05)\left(\frac{1}{3}\right)+(0.50)\left(\frac{1}{3}\right)+(0.20)\left(\frac{1}{3}\right)}=\frac23.\end{aligned}
$$

<a id="b27"></a>

<strong>b)</strong> 现在假定 p(B) = 0.60, p(C) = 0.30, p(O) = 0.10。由广义贝叶斯定理，得到

<a id="b28"></a>

$$
\begin{aligned}p(C\mid L)&=\frac{p(L\mid C)p(C)}{p(L\mid B)p(B)+p(L\mid C)p(C)+p(L\mid O)p(O)}\\&=\frac{(0.50)(0.30)}{(0.05)(0.60)+(0.50)(0.30)+(0.20)(0.10)}=\frac34.\end{aligned}
$$

<a id="b29"></a>

<strong>18.</strong> 按照例 3 的步骤，先算得 p(exciting) = 40/500 = 0.08 和 q(exciting) = 25/200 = 0.125。再算得

[原题](dm-7-3.md#b125)

<a id="b30"></a>

$$
r(\text{exciting})=\frac{p(\text{exciting})}{p(\text{exciting})+q(\text{exciting})}=\frac{0.08}{0.08+0.125}\approx0.390.
$$

<a id="b31"></a>

由于 r(exciting) 小于阈值 0.9，包含“exciting”的来信不会被拒收。

<a id="b32"></a>

<strong>20. a)</strong> 按照例 3 的步骤计算。在例 4 中已求得 p(undervalued) = 0.1 和 q(undervalued) = 0.025。于是算得

[原题](dm-7-3.md#b127)

<a id="b33"></a>

$$
r(\text{undervalued})=\frac{p(\text{undervalued})}{p(\text{undervalued})+q(\text{undervalued})}=\frac{0.01}{0.01+0.025}\approx0.286.
$$

> 校注　第 20 题 (a) 中，按教材例 4，p(undervalued) = 200/2000 = 0.1。代入应得 0.1/(0.1 + 0.025) = 0.8，仍低于拒收阈值 0.9。

<a id="b34"></a>

由于 r(undervalued) 小于阈值 0.9，包含“undervalued”的来信不会被拒收。

<a id="b35"></a>

<strong>b)</strong> 与 (a) 小题类似，这里 p(stock) = 0.2 且 q(stock) = 0.06。于是算得

<a id="b36"></a>

$$
r(\text{stock})=\frac{p(\text{stock})}{p(\text{stock})+q(\text{stock})}=\frac{0.2}{0.2+0.06}\approx0.769.
$$

<a id="b37"></a>

由于 r(stock) 小于阈值 0.9，包含“stock”的来信不会被拒收。注意，每个事件单独发生都不足以导致拒收，而两个事件同时发生就足以导致拒收（见例 4）。

<a id="b38"></a>

<strong>22. a)</strong> 总共 s + h 封邮件中有 s 封是垃圾邮件，所以 p(S) = s/(s + h)。类似地，p(S̅) = h/(s + h)。

[原题](dm-7-3.md#b132)

<a id="b39"></a>

<strong>b)</strong> 令 W 为收到的邮件中含有单词 w 的事件。已知 p(W | S) = p(w) 和 p(W | S̅) = q(w)。要求的是 p(S | W)。应用贝叶斯定理：

<a id="b40"></a>

$$
p(S\mid W)=\frac{p(W\mid S)p(S)}{p(W\mid S)p(S)+p(W\mid\overline S)p(\overline S)}=\frac{p(w)\frac{s}{(s+h)}}{p(w)\frac{s}{(s+h)}+q(w)\frac{h}{(s+h)}}=\frac{p(w)s}{p(w)s+q(w)h}
$$

<a id="b41"></a>

本节假定 s = h，因此在这个答案中约去这些因子，就得到正文给出的 r(w) 的公式。
