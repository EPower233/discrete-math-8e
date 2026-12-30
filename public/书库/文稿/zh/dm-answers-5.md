# 第 5 章 · 答案

原版第 1019–1032 页 · [English](../en/dm-answers-5.md) · [目录](../目录.md)

<a id="b0"></a>

## [第 5.1 节](dm-5-1.md)

<a id="b1"></a>

<strong>1.</strong> 令 <em>P</em>(<em>n</em>) 为陈述“列车在第 <em>n</em> 站停车”。基础步骤 已知 <em>P</em>(1) 为真。归纳步骤 已知对每个 <em>n</em> ≥ 1，<em>P</em>(<em>n</em>) 都蕴含 <em>P</em>(<em>n</em> + 1)。因此，由数学归纳法原理，对所有正整数 <em>n</em>，<em>P</em>(<em>n</em>) 都为真。

[原题](dm-5-1.md#b257)

<a id="b2"></a>

<strong>3.</strong> a) 1<sup>2</sup> = 1⋅2⋅3∕6<br>b) (a) 中给出的 <em>P</em>(1) 的两边都等于 1。c) 1<sup>2</sup> +2<sup>2</sup> +⋯+<em>k</em><sup>2</sup> = <em>k</em>(<em>k</em>+1)(2<em>k</em>+ 1)∕6<br>d) 要对每个 <em>k</em> ≥ 1 证明 <em>P</em>(<em>k</em>) 蕴含 <em>P</em>(<em>k</em> + 1)。换句话说，要说明在归纳假设［见 (c)］成立的前提下可以证明 1<sup>2</sup>+2<sup>2</sup>+⋯+<em>k</em><sup>2</sup>+(<em>k</em>+1)<sup>2</sup> = (<em>k</em>+1)(<em>k</em>+2)(2<em>k</em>+3)∕6。e) (1<sup>2</sup> + 2<sup>2</sup> + ⋯ + <em>k</em><sup>2</sup>) + (<em>k</em> + 1)<sup>2</sup> = \[<em>k</em>(<em>k</em> + 1)(2<em>k</em> + 1)∕6\] + (<em>k</em> + 1)<sup>2</sup> = \[(<em>k</em> + 1)∕6\]\[<em>k</em>(2<em>k</em> + 1) + 6(<em>k</em> + 1)\] = \[(<em>k</em> + 1)∕6\](2<em>k</em><sup>2</sup> + 7<em>k</em> + 6) = \[(<em>k</em> + 1)∕6\](<em>k</em> + 2)(2<em>k</em> + 3) = (<em>k</em> + 1)(<em>k</em> + 2)(2<em>k</em> + 3)∕6<br>f) 我们已经完成基础步骤和归纳步骤，所以由数学归纳法原理，对每个正整数 <em>n</em>，该陈述都成立。

[原题](dm-5-1.md#b259)

<a id="b3"></a>

<strong>5.</strong> 令 <em>P</em>(<em>n</em>) 为“1<sup>2</sup> +3<sup>2</sup> +⋯+(2<em>n</em>+1)<sup>2</sup> = (<em>n</em> + 1)(2<em>n</em> + 1)(2<em>n</em> + 3)∕3”。基础步骤 <em>P</em>(0) 为真，因为 1<sup>2</sup> = 1 = (0+1)(2⋅0+1)(2⋅0+3)∕3。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真。于是 1<sup>2</sup> +3<sup>2</sup> +⋯+(2<em>k</em>+1)<sup>2</sup> +\[2(<em>k</em>+1)+1\]<sup>2</sup> = (<em>k</em> + 1)(2<em>k</em> + 1)(2<em>k</em> + 3)∕3 + (2<em>k</em> + 3)<sup>2</sup> = (2<em>k</em> + 3)\[(<em>k</em> + 1)(2<em>k</em> + 1)∕3 + (2<em>k</em> + 3)\] = (2<em>k</em> + 3)(2<em>k</em><sup>2</sup> + 9<em>k</em> + 10)∕3 = (2<em>k</em> + 3)(2<em>k</em> + 5)(<em>k</em> + 2)∕3 = \[(<em>k</em> + 1) + 1\]\[2(<em>k</em> + 1) + 1\]\[2(<em>k</em> + 1) + 3\]∕3。

[原题](dm-5-1.md#b273)

<a id="b4"></a>

<strong>7.</strong> 令 <em>P</em>(<em>n</em>) 为“$\sum^{n}_{j=0}3\cdot5^{j}=3(5^{n+1}-1)/4$”。基础步骤 <em>P</em>(0) 为真，因为 $\sum^{0}_{j=0}3\cdot5^{j}=3=3(5^{1}-1)/4$。归纳步骤 假设 $\sum^{k}_{j=0}3\cdot5^{j}=3(5^{k+1}-1)/4$。于是 $\sum\nolimits_{j=0}^{k+1}3\cdot5^j=(\sum\nolimits_{j=0}^k3\cdot5^j)+3\cdot5^{k+1}=3(5^{k+1}-1)/4+3\cdot5^{k+1}=$ 3(5<sup><em>k</em></sup><sup>+1</sup> + 4 ⋅ 5<sup><em>k</em></sup><sup>+1</sup> − 1)∕4 = 3(5<sup><em>k</em></sup><sup>+2</sup> − 1)∕4。

[原题](dm-5-1.md#b275)

<a id="b5"></a>

<strong>9.</strong> a) 2 + 4 + 6 + ⋯ + 2<em>n</em> = <em>n</em>(<em>n</em> + 1)<br>b) 基础步骤 2 = 1 ⋅ (1 + 1) 成立。归纳步骤 假设 2 + 4 + 6 + ⋯ + 2<em>k</em> = <em>k</em>(<em>k</em> + 1)。于是 (2 + 4 + 6+⋯+ 2<em>k</em>) + 2(<em>k</em> + 1) = <em>k</em>(<em>k</em> + 1) + 2(<em>k</em> + 1) = (<em>k</em> + 1)(<em>k</em> + 2)。

[原题](dm-5-1.md#b277)

<a id="b6"></a>

<strong>11.</strong> a) $\sum^{n}_{j=1}1/2^{j}=(2^{n}-1)/2^{n}$ b) 基础步骤 <em>P</em>(1) 为真，因为 $\frac{1}{2}=(2^{1}-1)/2^{1}$。归纳步骤 假设 $\sum^{k}_{j=1}1/2^{j}=(2^{k}-1)/2^{k}$。于是 $\sum^{k+1}_{j=1}\frac{1}{2^{j}}$ = $(\sum\nolimits_{j=1}^k\frac{1}{2^j})+\frac{1}{2^{k+1}}=\frac{2^k-1}{2^k}+\frac{1}{2^{k+1}}=\frac{2^{k+1}-2+1}{2^{k+1}}=\frac{2^{k+1}-1}{2^{k+1}}$。

[原题](dm-5-1.md#b283)

<a id="b7"></a>

<strong>13.</strong> 设 <em>P</em>(<em>n</em>) 为“1<sup>2</sup>−2<sup>2</sup>+3<sup>2</sup>−⋯+(−1)<sup><em>n</em></sup><sup>−1</sup><em>n</em><sup>2</sup> = (−1)<sup><em>n</em></sup><sup>−1</sup><em>n</em>(<em>n</em>+1)∕2”。基础步骤：因为 1<sup>2</sup> = 1 = (−1)<sup>0</sup>1<sup>2</sup>，所以 <em>P</em>(1) 为真。归纳步骤：假设 <em>P</em>(<em>k</em>) 为真。则 1<sup>2</sup> −2<sup>2</sup> +3<sup>2</sup> −⋯+(−1)<sup><em>k</em></sup><sup>−1</sup><em>k</em><sup>2</sup> + (−1)<sup><em>k</em></sup>(<em>k</em> + 1)<sup>2</sup> = (−1)<sup><em>k</em></sup><sup>−1</sup><em>k</em>(<em>k</em> + 1)∕2 + (−1)<sup><em>k</em></sup>(<em>k</em> + 1)<sup>2</sup> = (−1)<sup><em>k</em></sup>(<em>k</em> + 1)\[−<em>k</em>∕2 + (<em>k</em> + 1)\] = (−1)<sup><em>k</em></sup>(<em>k</em> + 1)\[(<em>k</em>∕2) + 1\] = (−1)<sup><em>k</em></sup>(<em>k</em> + 1)(<em>k</em> + 2)∕2。

[原题](dm-5-1.md#b290)

<a id="b8"></a>

<strong>15.</strong> 令 <em>P</em>(<em>n</em>) 为“1 ⋅ 2 + 2 ⋅ 3 + ⋯ + <em>n</em>(<em>n</em> + 1) = <em>n</em>(<em>n</em> + 1)(<em>n</em> + 2)∕3”。基础步骤 <em>P</em>(1) 为真，因为 1 ⋅ 2 = 2 = 1(1 + 1)(1 + 2)∕3。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真。于是 1 ⋅ 2 + 2 ⋅ 3 + ⋯ + <em>k</em>(<em>k</em> + 1) + (<em>k</em> + 1)(<em>k</em> + 2) = \[<em>k</em>(<em>k</em>+1)(<em>k</em>+2)∕3\]+(<em>k</em>+1)(<em>k</em>+2) = (<em>k</em>+1)(<em>k</em>+2)\[(<em>k</em>∕3)+1\] = (<em>k</em> + 1)(<em>k</em> + 2)(<em>k</em> + 3)∕3。

[原题](dm-5-1.md#b292)

<a id="b9"></a>

<strong>17.</strong> 令 <em>P</em>(<em>n</em>) 为陈述“1<sup>4</sup> +2<sup>4</sup> +3<sup>4</sup> +⋯ + <em>n</em><sup>4</sup> = <em>n</em>(<em>n</em>+1)(2<em>n</em>+1)(3<em>n</em><sup>2</sup> +3<em>n</em>−1)∕30”。<em>P</em>(1) 为真，因为 1 ⋅ 2 ⋅ 3 ⋅ 5∕30 = 1。假设 <em>P</em>(<em>k</em>) 为真。于是 (1<sup>4</sup> +2<sup>4</sup> +3<sup>4</sup> +⋯+<em>k</em><sup>4</sup>)+(<em>k</em>+1)<sup>4</sup> = <em>k</em>(<em>k</em>+1)(2<em>k</em>+1)(3<em>k</em><sup>2</sup> + 3<em>k</em> − 1)∕30 + (<em>k</em> + 1)<sup>4</sup> = \[(<em>k</em> + 1)∕30\]\[<em>k</em>(2<em>k</em> + 1)(3<em>k</em><sup>2</sup> + 3<em>k</em> − 1) + 30(<em>k</em>+1)<sup>3</sup>\] = \[(<em>k</em>+1)∕30\](6<em>k</em><sup>4</sup> +39<em>k</em><sup>3</sup> +91<em>k</em><sup>2</sup> +89<em>k</em>+30) = \[(<em>k</em>+ 1)∕30\](<em>k</em>+2)(2<em>k</em>+3)\[3(<em>k</em>+1)<sup>2</sup>+3(<em>k</em>+1)−1\]。这说明 <em>P</em>(<em>k</em> +1) 为真。

[原题](dm-5-1.md#b294)

<a id="b10"></a>

<strong>19.</strong> a) $1+\frac{1}{4}<2-\frac{1}{2}$<br>b) 这成立，因为 5∕4 小于 6∕4。c) $1+\frac14+\cdots+\frac{1}{k^2}<2-\frac1k$<br>d) 要对每个 <em>k</em> ≥ 2 证明 <em>P</em>(<em>k</em>) 蕴含 <em>P</em>(<em>k</em> + 1)。换句话说，我们要说明在归纳假设［见 (c)］成立的前提下可以证明 $1+\frac14+\cdots+\frac{1}{k^2}+\frac{1}{(k+1)^2}<2-\frac1{k+1}$。e) $1+\frac{1}{4}+\cdots+$ $\frac{1}{k^2}+\frac1{(k+1)^2}<2-\frac1k+\frac1{(k+1)^2}=2-\left[\frac1k-\frac{1}{(k+1)^2}\right]=2-\left[\frac{k^2+2k+1-k}{k(k+1)^2}\right]=$ $2-\frac{k^2+k}{k(k+1)^2}-\frac1{k(k+1)^2}=2-\frac1{k+1}-\frac1{k(k+1)^2}<2-\frac1{k+1}$<br>f) 我们已经完成基础步骤和归纳步骤，所以由数学归纳法原理，对每个大于 1 的整数 <em>n</em>，该陈述都成立。

[原题](dm-5-1.md#b303)

<a id="b11"></a>

<strong>21.</strong> 令 <em>P</em>(<em>n</em>) 为“2<sup><em>n</em></sup> <em>&gt; n</em><sup>2</sup>”。基础步骤 <em>P</em>(5) 为真，因为 2<sup>5</sup> = 32 <em>&gt;</em> 25 = 5<sup>2</sup>。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真，即 2<sup><em>k</em></sup> <em>&gt; k</em><sup>2</sup>。于是 2<sup><em>k</em></sup><sup>+1</sup> = 2 ⋅ 2<sup><em>k</em></sup> <em>&gt; k</em><sup>2</sup> + <em>k</em><sup>2</sup> <em>&gt; k</em><sup>2</sup> + 4<em>k</em> ≥ <em>k</em><sup>2</sup> + 2<em>k</em> + 1 = (<em>k</em> + 1)<sup>2</sup>，因为 <em>k &gt;</em> 4。

[原题](dm-5-1.md#b313)

<a id="b12"></a>

<strong>23.</strong> 通过观察可知，<em>n</em> = 0, 1, 2, 3 时不等式 2<em>n</em> + 3 ≤ 2<sup><em>n</em></sup> 不成立。令 <em>P</em>(<em>n</em>) 为命题“此不等式对正整数 <em>n</em> 成立”。基础情形 <em>P</em>(4) 为真，因为 2 ⋅ 4 + 3 = 11 ≤ 16 = 2<sup>4</sup>。在归纳步骤中，假设 <em>P</em>(<em>k</em>) 为真。则由归纳假设得 2(<em>k</em> + 1) + 3 = (2<em>k</em> + 3) + 2 <em>&lt;</em> 2<sup><em>k</em></sup> + 2。又有 <em>k</em> ≥ 1, 2<sup><em>k</em></sup> + 2 ≤ 2<sup><em>k</em></sup> + 2<sup><em>k</em></sup> = 2<sup><em>k</em></sup><sup>+1</sup>。这说明 <em>P</em>(<em>k</em>+1) 为真。

[原题](dm-5-1.md#b315)

<a id="b13"></a>

<strong>25.</strong> 设 <em>P</em>(<em>n</em>) 表示“1+<em>nh</em> ≤ (1+<em>h</em>)<sup><em>n</em></sup><em>, h &gt;</em> −1”。基础步骤。由于 1 + 0 ⋅ <em>h</em> = 1 ≤ 1 = (1 + <em>h</em>)<sup>0</sup>，故 <em>P</em>(0) 为真。归纳步骤。假设 1 + <em>kh</em> ≤ (1 + <em>h</em>)<sup><em>k</em></sup>。于是，由于 (1 + <em>h</em>) <em>&gt;</em> 0, (1 + <em>h</em>)<sup><em>k</em></sup><sup>+1</sup> = (1 + <em>h</em>)(1 + <em>h</em>)<sup><em>k</em></sup> ≥ (1 + <em>h</em>)(1 + <em>kh</em>) = 1 + (<em>k</em> + 1)<em>h</em> + <em>kh</em><sup>2</sup> ≥ 1 + (<em>k</em> + 1)<em>h</em>。

[原题](dm-5-1.md#b317)

<a id="b14"></a>

<strong>27.</strong> 设 <em>P</em>(<em>n</em>) 表示“$1/\sqrt1+1/\sqrt2+1/\sqrt3+\cdots+1/\sqrt n>2$ $\Big(\sqrt{n+1}-1\Big)$”。基础步骤。由于 1 <em>&gt;</em> 2 $\Big(\sqrt{2}-1\Big)$，故 <em>P</em>(1) 为真。归纳步骤。假设 <em>P</em>(<em>k</em>) 为真。则 $1+1/\sqrt{2}+\cdots+$ $1/\sqrt{k}+1/\sqrt{k+1}>2$ $\Big(\sqrt{k+1}-1\Big)$ $+1/\sqrt{k+1}$。只要证明 2 $\Big(\sqrt{k+1}-1\Big)$ $+1/\sqrt{k+1}>2$ $\Big(\sqrt{k+2}-1\Big)$，就能推出 <em>P</em>(<em>k</em> + 1) 为真。该不等式等价于 2 $\Big(\sqrt{k+2}-\sqrt{k+1}\Big)$ <em>&lt;</em> $1/\sqrt{k+1}$，后者又等价于 2 $\left(\sqrt{k+2}-\sqrt{k+1}\right)\left(\sqrt{k+2}+\sqrt{k+1}\right)$ <em>&lt;</em> $\sqrt{k+1}/\sqrt{k+1}+\sqrt{k+2}/\sqrt{k+1}$。这又等价于 $2<1+\sqrt{k+2}/\sqrt{k+1}$，而它显然成立。

[原题](dm-5-1.md#b319)

<a id="b15"></a>

<strong>29.</strong> 设 <em>P</em>(<em>n</em>) 表示“$H_{2^{n}}$ ≤ 1 + <em>n</em>”。基础步骤。由于 $H_{2^{0}}$ = <em>H</em><sub>1</sub> = 1 ≤ 1 + 0，故 <em>P</em>(0) 为真。归纳步骤。假设 $H_{2^{k}}$ ≤ 1 + <em>k</em>。则 $H_{2^{k+1}}$ = $H_{2^{k}}+\sum^{2^{k+1}}_{j=2^{k}+1}\frac{1}{j}$ ≤ $1+k+2^k\left(\frac1{2^{k+1}}\right)<1+k+1=1+(k+1)$。

[原题](dm-5-1.md#b323)

<a id="b16"></a>

<strong>31.</strong> 基础步骤。1<sup>2</sup> + 1 = 2 能被 2 整除。归纳步骤。作归纳假设，设 <em>k</em><sup>2</sup> + <em>k</em> 能被 2 整除。于是 (<em>k</em> + 1)<sup>2</sup> + (<em>k</em> + 1) = <em>k</em><sup>2</sup> + 2<em>k</em> + 1 + <em>k</em> + 1 = (<em>k</em><sup>2</sup> + <em>k</em>) + 2(<em>k</em> + 1)，这是 2 的一个倍数（由归纳假设）与 2 的另一个倍数（由定义）之和，因而能被 2 整除。

[原题](dm-5-1.md#b327)

<a id="b17"></a>

<strong>33.</strong> 设 <em>P</em>(<em>n</em>) 表示“<em>n</em><sup>5</sup> − <em>n</em> 能被 5 整除”。基础步骤。由于 0<sup>5</sup> − 0 = 0 能被 5 整除，故 <em>P</em>(0) 为真。归纳步骤。假设 <em>P</em>(<em>k</em>) 为真，即 <em>k</em><sup>5</sup> − 5 能被 5 整除。则 (<em>k</em>+1)<sup>5</sup> −(<em>k</em>+1) = (<em>k</em><sup>5</sup> +5<em>k</em><sup>4</sup> +10<em>k</em><sup>3</sup> +10<em>k</em><sup>2</sup> +5<em>k</em>+1)−(<em>k</em>+1) = (<em>k</em><sup>5</sup> − <em>k</em>) + 5(<em>k</em><sup>4</sup> + 2<em>k</em><sup>3</sup> + 2<em>k</em><sup>2</sup> + <em>k</em>) 也能被 5 整除，因为和式中的两项都能被 5 整除。

[原题](dm-5-1.md#b329)

<a id="b18"></a>

<strong>35.</strong> 设 <em>P</em>(<em>n</em>) 表示命题“(2<em>n</em> − 1)<sup>2</sup> − 1 能被 8 整除”。由于 8 ∣ 0，故基础情形 <em>P</em>(1) 为真。现假设 <em>P</em>(<em>k</em>) 为真。于是有 \[(2(<em>k</em> + 1) − 1\]<sup>2</sup> − 1 = \[(2<em>k</em> − 1)<sup>2</sup> − 1\] + 8<em>k, P</em>(<em>k</em> + 1) 为真，因为等式右边两项都能被 8 整除。这就证明了对所有正整数 <em>n</em>，<em>P</em>(<em>n</em>) 均为真，所以只要 <em>m</em> 是奇正整数，<em>m</em><sup>2</sup> −1 就能被 8 整除。

[原题](dm-5-1.md#b331)

<a id="b19"></a>

<strong>37.</strong> 基础步骤。11<sup>1+1</sup> + 12<sup>2⋅1−1</sup> = 121 + 12 = 133。归纳步骤。作归纳假设，设 11<sup><em>n</em></sup><sup>+1</sup> + 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> 能被 133 整除。则 11<sup>(</sup><sup><em>n</em></sup><sup>+1)+1</sup> + 12<sup>2(</sup><sup><em>n</em></sup><sup>+1)−1</sup> = 11 ⋅ 11<sup><em>n</em></sup><sup>+1</sup> + 144 ⋅ 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 11 ⋅ 11<sup><em>n</em></sup><sup>+1</sup> + (11 + 133) ⋅ 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 11(11<sup><em>n</em></sup><sup>+1</sup> + 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>) + 133 ⋅ 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>。由归纳假设，括号内的表达式能被 133 整除，而第二项显然能被 133 整除，故整个式子能被 133 整除，得证。

[原题](dm-5-1.md#b333)

<a id="b20"></a>

<strong>39.</strong> 基础步骤。<em>A</em><sub>1</sub> <em>⊆ B</em><sub>1</sub> 蕴含 $\bigcap^{1}_{j=1}A_{j}\subseteq\bigcap^{1}_{j=1}B_{j}$ 是重言式。归纳步骤。作如下归纳假设。若对 <em>j</em> = 1, 2, … <em>, k</em> 均有 <em>A</em><sub><em>j</em></sub> <em>⊆ B</em><sub><em>j</em></sub>，则 $\bigcap^{k}_{j=1}A_{j}\subseteq\bigcap^{k}_{j=1}B_{j}$。我们要证明，若对 <em>j</em> = 1, 2, … <em>, k</em> + 1 均有 <em>A</em><sub><em>j</em></sub> <em>⊆ B</em><sub><em>j</em></sub>，则 $\bigcap^{k+1}_{j=1}A_{j}\subseteq\bigcap^{k+1}_{j=1}B_{j}$。设 <em>x</em> 是 $\bigcap^{k+1}_{j=1}A_{j}=(\bigcap^{k}_{j=1}A_{j})\cap A_{k+1}$ 的任意一个元素。由于 $x\in\bigcap^{k}_{j=1}A_{j}$，由归纳假设知 $x\in\bigcap^{k}_{j=1}B_{j}$。又因为 <em>x</em> ∈ <em>A</em><sub><em>k</em></sub><sub>+1</sub>，由已知条件 <em>A</em><sub><em>k</em></sub><sub>+1</sub> ⊆ <em>B</em><sub><em>k</em></sub><sub>+1</sub> 可知 <em>x</em> ∈ <em>B</em><sub><em>k</em></sub><sub>+1</sub>。因此 $x\in\left(\bigcap\nolimits_{j=1}^k B_j\right)\cap B_{k+1}=\bigcap\nolimits_{j=1}^{k+1}B_j$。

[原题](dm-5-1.md#b337)

<a id="b21"></a>

<strong>41.</strong> 设 <em>P</em>(<em>n</em>) 表示“(<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ ⋯ ∪ <em>A</em><sub><em>n</em></sub>) ∩ <em>B</em> = (<em>A</em><sub>1</sub> ∩ <em>B</em>) ∪ (<em>A</em><sub>2</sub> ∩ <em>B</em>) ∪ ⋯ ∪ (<em>A</em><sub><em>n</em></sub> ∩ <em>B</em>)”。基础步骤。<em>P</em>(1) 显然为真。归纳步骤。假设 <em>P</em>(<em>k</em>) 为真。则 (<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ ⋯ ∪ <em>A</em><sub><em>k</em></sub> ∪ <em>A</em><sub><em>k</em></sub><sub>+1</sub>) ∩ <em>B</em> = \[(<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ ⋯ ∪ <em>A</em><sub><em>k</em></sub>) ∪ <em>A</em><sub><em>k</em></sub><sub>+1</sub>\] ∩ <em>B</em> = \[(<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ ⋯ ∪ <em>A</em><sub><em>k</em></sub>) ∩ <em>B</em>\] ∪ (<em>A</em><sub><em>k</em></sub><sub>+1</sub>∩<em>B</em>) = \[(<em>A</em><sub>1</sub>∩<em>B</em>)∪(<em>A</em><sub>2</sub>∩<em>B</em>) ∪⋯∪(<em>A</em><sub><em>k</em></sub> ∩ <em>B</em>)\] ∪ (<em>A</em><sub><em>k</em></sub><sub>+1</sub> ∩ <em>B</em>) = (<em>A</em><sub>1</sub> ∩ <em>B</em>) ∪ (<em>A</em><sub>2</sub> ∩ <em>B</em>) ∪ ⋯ ∪ (<em>A</em><sub><em>k</em></sub> ∩ <em>B</em>) ∪ (<em>A</em><sub><em>k</em></sub><sub>+1</sub> ∩ <em>B</em>)。

[原题](dm-5-1.md#b341)

<a id="b22"></a>

<strong>43.</strong> 设 <em>P</em>(<em>n</em>) 表示“$\overline{\bigcup^{n}_{k=1}A_{k}}=\bigcap^{n}_{k=1}\,\overline{A_{k}}$”。基础步骤。<em>P</em>(1) 显然为真。归纳步骤。假设 <em>P</em>(<em>k</em>) 为真。则 $\overline{\bigcup^{k+1}_{j=1}A_{j}}$ = $\overline{\Big(\bigcup^{k}_{j=1}A_{j}\Big)\cup A_{k+1}}$ = $\overline{\Big(\bigcup^{k}_{j=1}A_{j}\Big)}\cap\overline{A_{k+1}}$ = $\left(\bigcap\nolimits_{j=1}^k\overline{A_j}\right)\cap\overline{A_{k+1}}=\bigcap\nolimits_{j=1}^{k+1}\overline{A_j}$。

[原题](dm-5-1.md#b345)

<a id="b23"></a>

<strong>45.</strong> 设 <em>P</em>(<em>n</em>) 表示“含 <em>n</em> 个元素的集合有 <em>n</em>(<em>n</em> − 1)∕2 个二元子集”。基础情形 <em>P</em>(2) 为真，因为含两个元素的集合只有一个二元子集，即它本身，且 2(2 − 1)∕2 = 1。现假设 <em>P</em>(<em>k</em>) 为真。设 <em>S</em> 是含 <em>k</em> + 1 个元素的集合。从 <em>S</em> 中选取一个元素 <em>a</em>，令 <em>T</em> = <em>S</em> − {<em>a</em>}。<em>S</em> 的二元子集或者含 <em>a</em>，或者不含。那些不含 <em>a</em> 的子集就是 <em>T</em> 的二元子集，由归纳假设，这样的子集有 <em>k</em>(<em>k</em> − 1)∕2 个。<em>S</em> 中含 <em>a</em> 的二元子集有 <em>k</em> 个，因为每个这样的子集都由 <em>a</em> 和 <em>T</em> 的 <em>k</em> 个元素中的一个组成。因此，<em>S</em> 共有 <em>k</em>(<em>k</em> − 1)∕2 + <em>k</em> = (<em>k</em> + 1)<em>k</em>∕2 个二元子集。归纳证明完毕。

[原题](dm-5-1.md#b349)

<a id="b24"></a>

<strong>47.</strong> 必要时将各位置重新排序，使得 <em>x</em><sub>1</sub> ≤ <em>x</em><sub>2</sub> ≤ <em>x</em><sub>3</sub> ≤ ⋯ ≤ <em>x</em><sub><em>d</em></sub>。将第一座塔建在位置 <em>t</em><sub>1</sub> = <em>x</em><sub>1</sub> + 1。假设第 <em>k</em> 座塔已建在位置 <em>t</em><sub><em>k</em></sub>。接着将第 <em>k</em> + 1 座塔建在位置 <em>t</em><sub><em>k</em></sub><sub>+1</sub> = <em>x</em> + 1，其中 <em>x</em> 是大于 <em>t</em><sub><em>k</em></sub> + 1 的最小的 <em>x</em><sub><em>i</em></sub>。

[原题](dm-5-1.md#b352)

<a id="b25"></a>

<strong>49.</strong> 当 <em>n</em> + 1 = 2 时，这两个集合没有公共元素。事实上，条件语句 <em>P</em>(1) → <em>P</em>(2) 为假。

[原题](dm-5-1.md#b355)

<a id="b26"></a>

<strong>51.</strong> 错在对 max(<em>x</em> − 1<em>, y</em> − 1) 应用了归纳假设，因为尽管 <em>x</em> 和 <em>y</em> 都是正整数，<em>x</em> − 1 和 <em>y</em> − 1 却未必都是正整数（其中一个或两个都可能为 0）。

[原题](dm-5-1.md#b362)

<a id="b27"></a>

<strong>53.</strong> 在基础步骤 (<em>n</em> = 2) 中，第一个人把蛋糕切成她认为各占整块蛋糕 1∕2 的两份，第二个人选取他认为至少占整块蛋糕 1∕2 的一份（至少有一份必定符合这一条件）。在归纳步骤中，假设共有 <em>k</em> + 1 个人。由归纳假设，可以认为前 <em>k</em> 个人已经分好了蛋糕，每个人都确信自己至少分到了整块蛋糕的 1∕<em>k</em>。现在，每个人将自己分得的那份等分成 <em>k</em> + 1 小块。最后一个人可以从前 <em>k</em> 个人的每份蛋糕中各选一小块。这样做之后，前 <em>k</em> 个人中的每一个都确信自己还剩下整块蛋糕的 (1∕<em>k</em>)(<em>k</em>∕(<em>k</em>+1)) = 1∕(<em>k</em>+1)。为了说明最后一个人也会满意，假设他认为第 <em>i</em> 个人 (1 ≤ <em>i</em> ≤ <em>k</em>) 分得的是整块蛋糕的 <em>p</em><sub><em>i</em></sub>，其中 $\sum^{k}_{i=1}p_{i}=1$。从每个人的那份中选出他认为最大的一小块，他就确信自己至少分到了整块蛋糕的 $\sum\nolimits_{i=1}^k p_i/(k+1)=(1/(k+1))\sum\nolimits_{i=1}^k p_i=1/(k+1)$。

[原题](dm-5-1.md#b367)

<a id="b28"></a>

<strong>55.</strong> 用 (<em>i, j</em>) 表示第 <em>i</em> 行第 <em>j</em> 列的方格，对 <em>i</em> + <em>j</em> 进行归纳，证明马可以到达每一个方格。基础步骤。当 <em>i</em> + <em>j</em> ≤ 2 时，共有六种基础情形。马一开始就在 (0, 0)，因此用空的走法序列即可到达该格。要到达 (1, 0)，马可以这样走，(0, 0) → (2, 1) → (0, 2) → (1, 0)。同理，要到达 (0, 1)，马可以这样走，(0, 0) → (1, 2) → (2, 0) → (0, 1)。注意，在此过程中马已到过 (2, 0) 和 (0, 2)。最后一种基础情形的走法为 (0, 0) → (1, 2) → (2, 0) → (0, 1) → (2, 2) → (0, 3) → (1, 1)。归纳步骤。作归纳假设，设马可以到达满足 <em>i</em> + <em>j</em> = <em>k</em> 的任意方格 (<em>i, j</em>)，其中 <em>k</em> 是大于 1 的整数。我们必须说明，当 <em>i</em> + <em>j</em> = <em>k</em> + 1 时，马怎样才能到达每一个方格 (<em>i, j</em>)。因为 <em>k</em> + 1 ≥ 3，所以 <em>i</em> 和 <em>j</em> 中至少有一个不小于 2。若 <em>i</em> ≥ 2，由于 <em>i</em>−2+<em>j</em>+1 = <em>i</em>+<em>j</em>−1 = <em>k</em>，根据归纳假设，存在一种走法可以到达 (<em>i</em>−2<em>, j</em>+1)，从那里再走一步即可到达 (<em>i, j</em>)。若 <em>j</em> ≥ 2，情形类似。

[原题](dm-5-1.md#b369)

<a id="b29"></a>

<strong>57.</strong> 基础步骤。基础情形 <em>n</em> = 0 和 <em>n</em> = 1 均成立，因为 <em>x</em><sup>0</sup> 的导数为 0，而 <em>x</em><sup>1</sup> = <em>x</em> 的导数为 1。归纳步骤。利用乘积求导法则、归纳假设和基础步骤，可得 $\frac{d}{dx}x^{k+1}=\frac{d}{dx}(x\cdot x^{k})=$ $x\cdot\frac{d}{dx}x^k+x^k\frac{d}{dx}x=x\cdot kx^{k-1}+x^k\cdot1=kx^k+x^k=(k+1)x^k$。

[原题](dm-5-1.md#b375)

<a id="b30"></a>

<strong>59.</strong> 基础步骤。当 <em>k</em> = 0, 1 ≡ 1 (mod <em>m</em>)。归纳步骤。假设 <em>a</em> ≡ <em>b</em> (mod <em>m</em>) 且 <em>a</em><sup><em>k</em></sup> ≡ <em>b</em><sup><em>k</em></sup> (mod <em>m</em>)，须证明 <em>a</em><sup><em>k</em></sup><sup>+1</sup> ≡ <em>b</em><sup><em>k</em></sup><sup>+1</sup> (mod <em>m</em>)。由[第 4.1 节](dm-4-1.md)[定理 5](dm-4-1.md#b60)，<em>a</em> ⋅ <em>a</em><sup><em>k</em></sup> ≡ <em>b</em> ⋅ <em>b</em><sup><em>k</em></sup> (mod <em>m</em>)，按定义即 <em>a</em><sup><em>k</em></sup><sup>+1</sup> ≡ <em>b</em><sup><em>k</em></sup><sup>+1</sup> (mod <em>m</em>)。

[原题](dm-5-1.md#b377)

<a id="b31"></a>

<strong>61.</strong> 设 <em>P</em>(<em>n</em>) 表示“\[(<em>p</em><sub>1</sub> → <em>p</em><sub>2</sub>) ∧ (<em>p</em><sub>2</sub> → <em>p</em><sub>3</sub>) ∧ ⋯ ∧ (<em>p</em><sub><em>n</em></sub><sub>−1</sub> → <em>p</em><sub><em>n</em></sub>)\] → \[(<em>p</em><sub>1</sub> ∧ ⋯ ∧ <em>p</em><sub><em>n</em></sub><sub>−1</sub>) → <em>p</em><sub><em>n</em></sub>\]”。基础步骤。由于 (<em>p</em><sub>1</sub> → <em>p</em><sub>2</sub>) → (<em>p</em><sub>1</sub> → <em>p</em><sub>2</sub>) 是永真式，故 <em>P</em>(2) 为真。归纳步骤。假设 <em>P</em>(<em>k</em>) 为真。为证明 \[(<em>p</em><sub>1</sub> → <em>p</em><sub>2</sub>) ∧ ⋯ ∧ (<em>p</em><sub><em>k</em></sub><sub>−1</sub> → <em>p</em><sub><em>k</em></sub>) ∧ (<em>p</em><sub><em>k</em></sub> → <em>p</em><sub><em>k</em></sub><sub>+1</sub>)\] → \[(<em>p</em><sub>1</sub> ∧⋯∧<em>p</em><sub><em>k</em></sub><sub>−1</sub> ∧<em>p</em><sub><em>k</em></sub>) → <em>p</em><sub><em>k</em></sub><sub>+1</sub>\] 是永真式，假设这个条件语句的前件为真。由于前件和 <em>P</em>(<em>k</em>) 均为真，可得 (<em>p</em><sub>1</sub> ∧ ⋯ ∧ <em>p</em><sub><em>k</em></sub><sub>−1</sub>) → <em>p</em><sub><em>k</em></sub> 为真。由于此式为真，且 <em>p</em><sub><em>k</em></sub> → <em>p</em><sub><em>k</em></sub><sub>+1</sub> 也为真（它是所作假设的一部分），由假言三段论可得 (<em>p</em><sub>1</sub> ∧⋯∧<em>p</em><sub><em>k</em></sub><sub>−1</sub>) → <em>p</em><sub><em>k</em></sub><sub>+1</sub> 为真。由此可推出较弱的陈述 (<em>p</em><sub>1</sub> ∧ ⋯ ∧ <em>p</em><sub><em>k</em></sub><sub>−1</sub> ∧ <em>p</em><sub><em>k</em></sub>) → <em>p</em><sub><em>k</em></sub><sub>+1</sub>。

[原题](dm-5-1.md#b379)

<a id="b32"></a>

<strong>63.</strong> 我们先证明 <em>n</em> 是 2 的幂时的结论，即 <em>n</em> = 2<sup><em>k</em></sup>，<em>k</em> = 1, 2, …。设 <em>P</em>(<em>k</em>) 表示陈述 <em>A</em> ≥ <em>G</em>，其中 <em>A</em> 和 <em>G</em> 分别是 <em>n</em> = 2<sup><em>k</em></sup> 个正实数的算术平均值和几何平均值。基础步骤。<em>k</em> = 1 且 <em>n</em> = 2<sup>1</sup> = 2。注意 $(\sqrt{a_{1}}-\sqrt{a_{2}})^{2}\geq0$。展开得 $a_{1}-2\sqrt{a_{1}a_{2}}+a_{2}\geq0$，即 (<em>a</em><sub>1</sub> + <em>a</em><sub>2</sub>)∕2 ≥ (<em>a</em><sub>1</sub><em>a</em><sub>2</sub>)<sup>1∕2</sup>。归纳步骤。假设 <em>P</em>(<em>k</em>) 为真，其中 <em>n</em> = 2<sup><em>k</em></sup>。我们要证明 <em>P</em>(<em>k</em> + 1) 为真。由 2<sup><em>k</em></sup><sup>+1</sup> = 2<em>n</em> 可知，(<em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + ⋯ + <em>a</em><sub>2</sub><sub><em>n</em></sub>)∕(2<em>n</em>) = \[(<em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + ⋯ + <em>a</em><sub><em>n</em></sub>)∕<em>n</em> + (<em>a</em><sub><em>n</em></sub><sub>+1</sub> + <em>a</em><sub><em>n</em></sub><sub>+2</sub> + ⋯ + <em>a</em><sub>2</sub><sub><em>n</em></sub>)∕<em>n</em>\]∕2，同理，(<em>a</em><sub>1</sub><em>a</em><sub>2</sub> ⋯ <em>a</em><sub>2</sub><sub><em>n</em></sub>)<sup>1∕(2</sup><sup><em>n</em></sup><sup>)</sup> = \[(<em>a</em><sub>1</sub> ⋯ <em>a</em><sub><em>n</em></sub>)<sup>1∕</sup><sup><em>n</em></sup>(<em>a</em><sub><em>n</em></sub><sub>+1</sub> ⋯ <em>a</em><sub>2</sub><sub><em>n</em></sub>)<sup>1∕</sup><sup><em>n</em></sup>\]<sup>1∕2</sup>。为简化记号，用 <em>A</em>(<em>x, y,</em> … ) 和 <em>G</em>(<em>x, y,</em> … ) 分别表示 <em>x, y,</em> … 的算术平均值和几何平均值。此外，若 <em>x</em> ≤ <em>x</em><sup>′</sup>、<em>y</em> ≤ <em>y</em><sup>′</sup>，依此类推，则 <em>A</em>(<em>x, y,</em> … ) ≤ <em>A</em>(<em>x</em><sup>′</sup><em>, y</em><sup>′</sup>, … ) 且 <em>G</em>(<em>x, y,</em> … ) ≤ <em>G</em>(<em>x</em><sup>′</sup><em>, y</em><sup>′</sup>, … )。因此 <em>A</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>) = <em>A</em>(<em>A</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>), <em>A</em>(<em>a</em><sub><em>n</em></sub><sub>+1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>)) ≥ <em>A</em>(<em>G</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>)，<em>G</em>(<em>a</em><sub><em>n</em></sub><sub>+1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>)) ≥ <em>G</em>(<em>G</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>), <em>G</em>(<em>a</em><sub><em>n</em></sub><sub>+1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>)) = <em>G</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>)。至此，2 的幂的情形得证。现假设 <em>n</em> 不是 2 的幂，令 <em>m</em> 为比它大的最小的 2 的幂，并令 <em>a</em><sub><em>n</em></sub><sub>+1</sub>, … <em>, a</em><sub><em>m</em></sub> 均等于 <em>A</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>) = $\overline{a}$。由于 <em>m</em> 是 2 的幂，有 $[(a_1a_2\cdots a_n)\overline a^{m-n}]^{1/m}\le A(a_1,\ldots,a_m)$。又因为 $A(a_{1},\ldots,a_{m})=\overline{a}$，可得 $(a_{1}\cdots a_{n})^{1/m}\,\overline{a}^{1-n/m}\leq\overline{a}^{n/m}$。两边同取 (<em>m</em>∕<em>n</em>) 次幂，得 <em>G</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>) ≤ <em>A</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>)。

[原题](dm-5-1.md#b382)

<a id="b33"></a>

<strong>65.</strong> 基础步骤。当 <em>n</em> = 1 时，左边就是 $\frac{1}{1}$，其值为 1。当 <em>n</em> = 2 时，有三个非空子集 {1}, {2} 和 {1, 2}，所以左边为 $\frac11+\frac12+\frac1{1\cdot2}=2$。归纳步骤。假设该陈述对 <em>k</em> 成立。前 <em>k</em> + 1 个正整数构成的集合有许多非空子集，但可分成三类，即在前 <em>k</em> 个正整数构成的集合的非空子集中加入 <em>k</em> + 1 所得的集合、前 <em>k</em> 个正整数构成的集合的非空子集，以及单独的 {<em>k</em> + 1}。由归纳假设，第一类对应的和为 <em>k</em>。对于第二类，可从和式的每一项中提取公因子 1∕(<em>k</em> + 1)，由归纳假设，余下的和恰为 <em>k</em>，所以这部分的和为 <em>k</em>∕(<em>k</em> + 1)。最后，第三类只给出 1∕(<em>k</em> + 1)。因此总和为 <em>k</em>+<em>k</em>∕(<em>k</em>+1)+1∕(<em>k</em>+1) = <em>k</em>+1。

[原题](dm-5-1.md#b388)

<a id="b34"></a>

<strong>67.</strong> 基础步骤。若 <em>A</em><sub>1</sub> <em>⊆ A</em><sub>2</sub>，则 <em>A</em><sub>1</sub> 满足条件，即它是该集族中每个集合的子集。否则 <em>A</em><sub>2</sub> <em>⊆ A</em><sub>1</sub>，故 <em>A</em><sub>2</sub> 满足条件。归纳步骤。作归纳假设，设这个条件语句对 <em>k</em> 个集合成立。现给定满足题设条件的 <em>k</em> + 1 个集合。由归纳假设，必存在某个 <em>i</em> ≤ <em>k</em> 所对应的集合 <em>A</em><sub><em>i</em></sub>，使得对 1 ≤ <em>j</em> ≤ <em>k</em> 均有 <em>A</em><sub><em>i</em></sub> <em>⊆ A</em><sub><em>j</em></sub>。若 <em>A</em><sub><em>i</em></sub> <em>⊆ A</em><sub><em>k</em></sub><sub>+1</sub>，证明即告完成。否则可知 <em>A</em><sub><em>k</em></sub><sub>+1</sub> <em>⊆ A</em><sub><em>i</em></sub>，这表明 <em>A</em><sub><em>k</em></sub><sub>+1</sub> 满足所要求的条件，即对 1 ≤ <em>j</em> ≤ <em>k</em> + 1，它都是 <em>A</em><sub><em>j</em></sub> 的子集。

[原题](dm-5-1.md#b394)

<a id="b35"></a>

<strong>69.</strong>

$$
G(1) = 0, G(2) = 1, G(3) = 3, G(4) = 4
$$

[原题](dm-5-1.md#b397)

<a id="b36"></a>

<strong>71.</strong> 为说明通话 2<em>n</em> − 4 次足以使所有人互通全部闲闻，选出 1、2、3、4 号这四人组成中心委员会。委员会以外的每个人给一名委员打电话。至此，委员会全体成员合起来已知道所有丑闻。接着，委员之间依次按 1-2、3-4、1-3、2-4 的顺序通话，互通消息。此时每名委员都已知道所有丑闻。最后，委员会以外的每个人再给一名委员打电话，此时所有人都知道了所有丑闻。［通话总次数为 (<em>n</em>−4)+4+(<em>n</em>−4) = 2<em>n</em>−4。］要证明少于 2<em>n</em> − 4 次通话就无法做到这一点，困难得多。详见 Sandra M. Hedetniemi、Stephen T. Hedetniemi 和 Arthur L. Liestman 的《通信网络中闲闻传播与广播问题综述》，Networks 18（1988），第 4 期，第 319–349 页。

[原题](dm-5-1.md#b399)

<a id="b37"></a>

<strong>73.</strong> 用数学归纳法证明。基础步骤 (<em>n</em> = 2) 由重言式即得。当 <em>n</em> = 3 时，设三个区间为 (<em>a, b</em>), (<em>c, d</em>) 和 (<em>e, f</em> )，不失一般性，可假设 <em>a</em> ≤ <em>c</em> ≤ <em>e</em>。因为 (<em>a, b</em>) ∩ (<em>e, f</em> ) ≠ ∅，必有 <em>e &lt; b</em>。同理，<em>e &lt; d</em>。由此可知，<em>e</em> 与 <em>b</em>、<em>d</em> 中较小者的中点属于所有这三个区间。现进行归纳步骤。假设只要 <em>k</em> 个区间两两有非空交集，就必有一点属于所有这些区间。现给定两两有非空交集的区间 <em>I</em><sub>1</sub><em>, I</em><sub>2</sub>, … <em>, I</em><sub><em>k</em></sub><sub>+1</sub>。对从 1 到 <em>k</em> 的每个 <em>i</em>，令 <em>J</em><sub><em>i</em></sub> = <em>I</em><sub><em>i</em></sub>∩<em>I</em><sub><em>k</em></sub><sub>+1</sub>。我们断言，集族 <em>J</em><sub>1</sub><em>, J</em><sub>2</sub>, … <em>, J</em><sub><em>k</em></sub> 满足归纳假设，即对任意选取的下标 <em>i</em><sub>1</sub> 和 <em>i</em><sub>2</sub>，均有 $J_{i_{1}}\cap J_{i_{2}}\ne\emptyset$。将上面已证的 <em>n</em> = 3 情形应用于集合 $I_{i_{1}},I_{i_{2}}$ 和 <em>I</em><sub><em>k</em></sub><sub>+1</sub>，即得此结论。现在可用归纳假设推出，所有集合 <em>J</em><sub><em>i</em></sub>（<em>i</em> = 1, 2, … <em>, k</em>）都有一个公共的数，这个数必然属于所有集合 <em>I</em><sub><em>i</em></sub>（<em>i</em> = 1, 2, … <em>, k</em> + 1）的交集。

[原题](dm-5-1.md#b401)

<a id="b38"></a>

<strong>75.</strong> a) 基础步骤为 $\sum^{1}_{j=1}j/(j+1)!<1$，因为左边等于 1∕2，所以成立。从 $\sum^{k}_{j=1}j/(j+1)!<1$ 推不出 $\sum^{k+1}_{j=1}j/(j+1)!<1$，因为 $\sum^{k}_{j=1}j/(j+1)!$ 与 1 的差距可能比新加上的一项 (<em>k</em> + 1)∕(<em>k</em> + 2)! 还小。b) 基础步骤为真命题 1∕2! ≤ 1 − 1∕2!。由归纳假设 <em>P</em>(<em>k</em>)，即 $\sum^{k}_{j=1}j/(j+1)!\leq1-1/(k+1)!$，得 $\sum\nolimits_{j=1}^{k+1}j/(j+1)!=\sum\nolimits_{j=1}^{k}j/(j+1)!+(k+1)/(k+2)!\le$ 1 − 1∕(<em>k</em> + 1)! + (<em>k</em> + 1)∕(<em>k</em> + 2)! = 1 − (<em>k</em> + 2)∕(<em>k</em> + 2)! + (<em>k</em> + 1)∕(<em>k</em> + 2)! = 1 − 1∕(<em>k</em> + 2)!，这就是 <em>P</em>(<em>k</em> + 1)。

[原题](dm-5-1.md#b404)

<a id="b39"></a>

<strong>77.</strong> 让大家两两结对。每对搭档站得很近，不同对的间距各不相同，且每对都远离其他人。这样每个人都会向自己的搭档扔馅饼，因而人人都会被击中。

[原题](dm-5-1.md#b418)

<a id="b40"></a>

<strong>79.</strong>

[原题](dm-5-1.md#b420)

<a id="b41"></a>

![Solution · PDF 1022](../../assets/dm/p1022-fig01.svg)

<a id="b42"></a>

<strong>81.</strong> 令 <em>P</em>(<em>n</em>) 表示命题“任意去掉一个 1 × 1 × 1 小立方体的 2<sup><em>n</em></sup> × 2<sup><em>n</em></sup> × 2<sup><em>n</em></sup> 立体棋盘，都可以用若干个各去掉一个 1 × 1 × 1 小立方体的 2 × 2 × 2 立方体铺满”。基础步骤 <em>P</em>(1) 成立，因为一块铺砖就与待铺的立体完全重合。现假设 <em>P</em>(<em>k</em>) 成立。考虑一个去掉了一个 1 × 1 × 1 小立方体的 2<sup><em>k</em></sup><sup>+1</sup> × 2<sup><em>k</em></sup><sup>+1</sup> × 2<sup><em>k</em></sup><sup>+1</sup> 立方体。用经过中心且平行于各面的平面把它分成八块。缺失的 1 × 1 × 1 小立方体位于其中一块。现在将一块铺砖的中心放在原立体的中心，使铺砖缺失的 1 × 1 × 1 小立方体与原立体缺失的 1 × 1 × 1 小立方体位于同一卦限内。这样就剩下八个 2<sup><em>k</em></sup> × 2<sup><em>k</em></sup> × 2<sup><em>k</em></sup> 立方体，每个都缺少一个 1 × 1 × 1 小立方体。由归纳假设，这八个立体都能用铺砖填满。将这些铺法合在一起就得到所求的铺法。

[原题](dm-5-1.md#b426)

<a id="b43"></a>

<strong>83.</strong>

[原题](dm-5-1.md#b428)

<a id="b44"></a>

![Solution · PDF 1023](../../assets/dm/p1023-fig01.svg)

<a id="b45"></a>

<strong>85.</strong> 令 <em>Q</em>(<em>n</em>) 为 <em>P</em>(<em>n</em> + <em>b</em> − 1)。说 <em>P</em>(<em>n</em>) 对 <em>n</em> = <em>b, b</em> + 1<em>, b</em> + 2, … 成立，等价于说 <em>Q</em>(<em>m</em>) 对所有正整数 <em>m</em> 成立。已知 <em>P</em>(<em>b</em>) 为真（即 <em>Q</em>(1) 为真），且对所有 <em>k</em> ≥ <em>b</em> 都有 <em>P</em>(<em>k</em>) → <em>P</em>(<em>k</em> + 1) \[即 <em>Q</em>(<em>m</em>) → <em>Q</em>(<em>m</em> + 1) 适用于所有正整数 <em>m</em>\]。因此由数学归纳原理，<em>Q</em>(<em>m</em>) 对所有正整数 <em>m</em> 成立。

[原题](dm-5-1.md#b430)

<a id="b46"></a>

## [第 5.2 节](dm-5-2.md)

<a id="b47"></a>

<strong>1.</strong> 基础步骤。已知我们能跑一英里，故 <em>P</em>(1) 为真。归纳步骤。作归纳假设，设从 1 到 <em>k</em> 的任意英里数我们都能跑完。需证明我们能跑 <em>k</em> + 1 英里。若 <em>k</em> = 1，题目已说明我们能跑两英里。若 <em>k &gt;</em> 1，由归纳假设知我们能跑 <em>k</em> − 1 英里，因而能跑 (<em>k</em> − 1) + 2 = <em>k</em> + 1 英里。

[原题](dm-5-2.md#b94)

<a id="b48"></a>

<strong>3.</strong> a) <em>P</em>(8) 为真，因为用一张 3 美分和一张 5 美分的邮票就能凑出 8 美分的邮资。<em>P</em>(9) 为真，因为用三张 3 美分的邮票就能凑出 9 美分的邮资。<em>P</em>(10) 为真，因为用两张 5 美分的邮票就能凑出 10 美分的邮资。b) 假定 <em>k</em> ≥ 10，所述命题为“对所有满足 8 ≤ <em>j</em> ≤ <em>k</em> 的 <em>j</em>，只用 3 美分和 5 美分的邮票就能凑出 <em>j</em> 美分的邮资”。c) 在归纳假设下，只用 3 美分和 5 美分的邮票就能凑出 <em>k</em> + 1 美分的邮资。d) 因为 <em>k</em> ≥ 10，所以 <em>P</em>(<em>k</em> − 2) 为真，即能凑出 <em>k</em>−2 美分的邮资。在信封上再贴一张 3 美分的邮票，就凑出了 <em>k</em> + 1 美分的邮资。e) 基础步骤和归纳步骤均已完成，由强归纳原理，该命题对每个大于或等于 8 的整数 <em>n</em> 都成立。

[原题](dm-5-2.md#b96)

<a id="b49"></a>

<strong>5.</strong> a) 4、8、11、12、15、16、19、20、22、23、24、26、27、28 以及所有大于或等于 30 的数。b) 令 <em>P</em>(<em>n</em>) 表示命题“只用 4 美分和 11 美分的邮票就能凑出 <em>n</em> 美分的邮资”。要证明对所有 <em>n</em> ≥ 30，<em>P</em>(<em>n</em>) 都为真。基础步骤有 30 = 11 + 11 + 4 + 4。假设能凑出 <em>k</em> 美分的邮资（归纳假设），下面说明如何凑出 <em>k</em> + 1 美分的邮资。如果凑成 <em>k</em> 美分的邮票中有一张 11 美分的邮票，就用三张 4 美分的邮票替换它。否则，<em>k</em> 美分全是用 4 美分的邮票凑成的。因为 <em>k</em> ≥ 30，所以至少用了八张 4 美分的邮票。

[原题](dm-5-2.md#b108)

<a id="b50"></a>

用三张 11 美分的邮票替换八张 4 美分的邮票，就凑出了 <em>k</em> + 1 美分的邮资。c) <em>P</em>(<em>n</em>) 与 (b) 中相同。要证 <em>P</em>(<em>n</em>) 对所有 <em>n</em> ≥ 30 成立，先在基础步骤中验证 30 = 11+11+4+4, 31 = 11+4+4+4+4+4，32 = 4+4+4+4+4+4+4+4，33 = 11+11+11。在归纳步骤中，作归纳假设，设 <em>P</em>(<em>j</em>) 对所有满足 30 ≤ <em>j</em> ≤ <em>k</em> 的 <em>j</em> 成立，其中 <em>k</em> 是任意大于或等于 33 的整数。要证 <em>P</em>(<em>k</em> + 1) 为真。因为 <em>k</em>−3 ≥ 30，所以 <em>P</em>(<em>k</em>−3) 为真，即能凑出 <em>k</em>−3 美分的邮资。在信封上再贴一张 4 美分的邮票，就凑出了 <em>k</em> + 1 美分的邮资。在这个证明中，归纳假设是对从 30 到 <em>k</em>（含两端）的所有 <em>j</em>，<em>P</em>(<em>j</em>) 都为真，而不只是 <em>P</em>(30) 为真。

<a id="b51"></a>

<strong>7.</strong> 以整美元计，除 1 美元和 3 美元外，其他所有正整数金额都能凑出。令 <em>P</em>(<em>n</em>) 表示命题“只用 2 美元和 5 美元的纸币就能凑出 <em>n</em> 美元”。要证明 <em>P</em>(<em>n</em>) 对所有 <em>n</em> ≥ 5 成立。（显然凑不出 1 美元和 3 美元，但能凑出 2 美元和 4 美元。）在基础步骤中，注意 5 = 5 且 6 = 2+2+2。作归纳假设，设 <em>P</em>(<em>j</em>) 对所有满足 5 ≤ <em>j</em> ≤ <em>k</em> 的 <em>j</em> 成立，其中 <em>k</em> 是任意大于或等于 6 的整数。要证 <em>P</em>(<em>k</em> +1) 为真。因为 <em>k</em> − 1 ≥ 5，所以 <em>P</em>(<em>k</em> − 1) 为真，即能凑出 <em>k</em> − 1 美元。再加一张 2 美元的纸币，就凑出了 <em>k</em> + 1 美元。

[原题](dm-5-2.md#b114)

<a id="b52"></a>

<strong>9.</strong> 令 <em>P</em>(<em>n</em>) 表示命题“不存在正整数 <em>b</em> 使 $\sqrt{2}=n/b$”。基础步骤。<em>P</em>(1) 为真，因为对所有正整数 <em>b</em> 都有 $\sqrt{2}>1\geq1/b$。归纳步骤。假设 <em>P</em>(<em>j</em>) 对所有 <em>j</em> ≤ <em>k</em> 成立，其中 <em>k</em> 是任意正整数。用反证法证明 <em>P</em>(<em>k</em> +1) 为真。假设存在正整数 <em>b</em> 使 $\sqrt{2}=(k+1)/b$。则 2<em>b</em><sup>2</sup> = (<em>k</em> + 1)<sup>2</sup>，所以 (<em>k</em> + 1)<sup>2</sup> 是偶数，因而 <em>k</em> + 1 是偶数。于是可写成 <em>k</em> + 1 = 2<em>t</em>，其中 <em>t</em> 为正整数，故 2<em>b</em><sup>2</sup> = 4<em>t</em><sup>2</sup>，<em>b</em><sup>2</sup> = 2<em>t</em><sup>2</sup>。同理，<em>b</em> 是偶数，所以 <em>b</em> = 2<em>s</em>，其中 <em>s</em> 是正整数。于是 $\sqrt{2}=(k+1)/b=(2t)/(2s)=t/s$。但 <em>t</em> ≤ <em>k</em>，这与归纳假设矛盾，归纳步骤证毕。

[原题](dm-5-2.md#b116)

<a id="b53"></a>

<strong>11.</strong> 基础步骤。共有四种基本情形。若 <em>n</em> = 1 = 4 ⋅ 0 + 1，显然后手获胜。若有两根、三根或四根火柴（<em>n</em> = 4⋅0+2, <em>n</em> = 4⋅0+3 或 <em>n</em> = 4⋅1），先手只要取走除一根外的所有火柴就能获胜。归纳步骤。作强归纳假设，设在火柴数不超过 <em>k</em> 的游戏中，若 <em>k</em> ≡ 0, 2 或 3 (mod 4)，则先手有必胜策略，若 <em>k</em> ≡ 1 (mod 4)，则后手有必胜策略。现设有 <em>k</em> + 1 根火柴，其中 <em>k</em> ≥ 4。若 <em>k</em> + 1 ≡ 0 (mod 4)，先手可取走三根火柴，给对方留下 <em>k</em> − 2 根。因为 <em>k</em> − 2 ≡ 1 (mod 4)，由归纳假设，在这个新局面中后手（即原游戏的先手）有必胜策略。同理，若 <em>k</em> + 1 ≡ 2 (mod 4)，先手可取走一根火柴，若 <em>k</em> + 1 ≡ 3 (mod 4)，先手可取走两根火柴。最后，若 <em>k</em> + 1 ≡ 1 (mod 4)，先手必定给对方留下 <em>k</em>, <em>k</em> − 1 或 <em>k</em> − 2 根火柴。因为 <em>k</em> ≡ 0 (mod 4), <em>k</em> − 1 ≡ 3 (mod 4) 且 <em>k</em>−2 ≡ 2 (mod 4)，由归纳假设，在这个新局面中先手（即原游戏的后手）有必胜策略。

[原题](dm-5-2.md#b118)

<a id="b54"></a>

<strong>13.</strong> 令 <em>P</em>(<em>n</em>) 表示命题“拼好一幅有 <em>n</em> 块的拼图恰需 <em>n</em> − 1 步”。显然 <em>P</em>(1) 为真。假设 <em>P</em>(<em>j</em>) 对所有 <em>j</em> ≤ <em>k</em> 成立，考虑一幅有 <em>k</em> + 1 块的拼图。最后一步必定是把两大块拼在一起，这两大块分别由 <em>j</em> 和 <em>k</em> + 1 − <em>j</em> 块组成，其中整数 <em>j</em> 满足 1 ≤ <em>j</em> ≤ <em>k</em>。由归纳假设，拼成其中一大块用了 <em>j</em> − 1 步，拼成另一大块用了 <em>k</em> + 1 − <em>j</em> − 1 = <em>k</em> − <em>j</em> 步。因此总共需要 1+(<em>j</em>−1)+(<em>k</em> −<em>j</em>) = <em>k</em> 步，故 <em>P</em>(<em>k</em> +1) 为真。

[原题](dm-5-2.md#b120)

<a id="b55"></a>

<strong>15.</strong> 设吃饼干游戏的棋盘有 <em>n</em> 行 <em>n</em> 列。我们断言，先手第一步只留下最上面一行和最左边一列，就能确保获胜。令 <em>P</em>(<em>n</em>) 表示命题“如果一名玩家给对方留下的局面是只剩最上面一行的 <em>n</em> 块饼干和最左边一列的 <em>n</em> 块饼干，那么这名玩家就有必胜策略”。用强归纳法证明 ∀<em>nP</em>(<em>n</em>)。显然 <em>P</em>(1) 为真，因为对方第一次行动时就不得不取走有毒的饼干。固定 <em>k</em> ≥ 1，假设对所有 <em>j</em> ≤ <em>k</em>，<em>P</em>( <em>j</em>) 都为真。我们断言 <em>P</em>(<em>k</em>+1) 为真。现在轮到对方行动。若她取走有毒的饼干，游戏就此结束，她输了。否则，设她取走最上面一行第 <em>j</em> 列或最左边一列第 <em>j</em> 行的饼干，其中 <em>j</em> 满足 2 ≤ <em>j</em> ≤ <em>k</em> + 1。在这两种情况下，先手分别取走最左边一列第 <em>j</em> 行或最上面一行第 <em>j</em> 列的饼干。这样留给对方的就是 <em>P</em>(<em>j</em> − 1) 所述的局面，由归纳假设，先手能获胜。

[原题](dm-5-2.md#b122)

<a id="b56"></a>

<strong>17.</strong> 令 <em>P</em>(<em>n</em>) 表示命题“对一个有 <em>n</em> 条边的简单多边形作三角剖分，所得三角形中至少有两个各有两条边位于多边形的边界上”。下面证明 ∀<em>n</em> ≥ 4 <em>P</em>(<em>n</em>)。当 <em>n</em> = 4 时命题成立，因为剖分只用了一条对角线，所得两个三角形都满足要求。固定 <em>k</em> ≥ 4，假设 <em>P</em>(<em>j</em>) 对所有满足 4 ≤ <em>j</em> ≤ <em>k</em> 的 <em>j</em> 成立。考虑一个有 <em>k</em>+1 条边的多边形及其某个三角剖分。任选剖分中的一条对角线。先设这条对角线将多边形分成一个三角形和一个有 <em>k</em> 条边的多边形。此时该三角形有两条边位于原多边形的边界上。此外，由归纳假设，这个 <em>k</em> 边形中有两个三角形各有两条边位于该 <em>k</em> 边形的边界上，其中至多有一个三角形不满足有两条边位于原多边形边界上的条件。另一种可能情况是，这条对角线将多边形分成两个多边形，边数分别为 <em>j</em> 和 <em>k</em> + 3 − <em>j</em>，其中 <em>j</em> 满足 4 ≤ <em>j</em> ≤ <em>k</em> − 1。由归纳假设，这两个多边形中各有两个三角形各有两条边位于所在多边形的边界上，而每一对三角形中至多有一个不满足有两条边位于原多边形边界上的条件。

[原题](dm-5-2.md#b124)

<a id="b57"></a>

<strong>19.</strong> 令 <em>P</em>(<em>n</em>) 表示命题“顶点全为格点的简单 <em>n</em> 边形的面积等于 <em>I</em>(<em>P</em>) + <em>B</em>(<em>P</em>)∕2 − 1”。要证明 <em>P</em>(<em>n</em>) 对所有 <em>n</em> ≥ 3 成立。先证明一个可加性引理。若 <em>P</em> 是顶点全为格点的简单多边形，一条对角线将它分成多边形 <em>P</em><sub>1</sub> 和 <em>P</em><sub>2</sub>，则 <em>I</em>(<em>P</em>) + <em>B</em>(<em>P</em>)∕2 − 1 = \[<em>I</em>(<em>P</em><sub>1</sub>) + <em>B</em>(<em>P</em><sub>1</sub>)∕2 − 1\] + \[<em>I</em>(<em>P</em><sub>2</sub>) + <em>B</em>(<em>P</em><sub>2</sub>)∕2 − 1\]。为证明这一点，设对角线上除端点外有 <em>k</em> 个格点，则 <em>I</em>(<em>P</em>) = <em>I</em>(<em>P</em><sub>1</sub>) + <em>I</em>(<em>P</em><sub>2</sub>) + <em>k</em> 且 <em>B</em>(<em>P</em>) = <em>B</em>(<em>P</em><sub>1</sub>) + <em>B</em>(<em>P</em><sub>2</sub>) − 2<em>k</em> − 2，稍作代数运算即得结论。

[原题](dm-5-2.md#b126)

<a id="b58"></a>

这特别说明，若皮克公式能正确给出 <em>P</em><sub>1</sub> 和 <em>P</em><sub>2</sub> 的面积，则也必能正确给出 <em>P</em> 的面积，因为它的面积是 <em>P</em><sub>1</sub> 与 <em>P</em><sub>2</sub> 的面积之和。同理，若皮克公式能正确给出 <em>P</em> 及其中一个 <em>P</em><sub><em>i</em></sub> 的面积，则也必能正确给出另一个 <em>P</em><sub><em>i</em></sub> 的面积。接下来对各边平行于坐标轴的矩形证明定理。这样的矩形的顶点必为 (<em>a, b</em>), (<em>a, c</em>), (<em>d, b</em>) 和 (<em>d, c</em>)，其中 <em>a</em>, <em>b</em>, <em>c</em> 和 <em>d</em> 都是整数，且 <em>b &lt; c</em>，<em>a &lt; d</em>。矩形的面积为 (<em>c</em> − <em>b</em>)(<em>d</em> − <em>a</em>)。此外，<em>B</em> = 2(<em>c</em> − <em>b</em> + <em>d</em> − <em>a</em>) 且 <em>I</em> = (<em>c</em>−<em>b</em>−1)(<em>d</em> −<em>a</em>−1) = (<em>c</em>−<em>b</em>)(<em>d</em> −<em>a</em>)−(<em>c</em>−<em>b</em>)−(<em>d</em> −<em>a</em>)+1。因此 <em>I</em>+<em>B</em>∕2−1 = (<em>c</em>−<em>b</em>)(<em>d</em>−<em>a</em>)−(<em>c</em>−<em>b</em>)−(<em>d</em>−<em>a</em>)+1+(<em>c</em>− <em>b</em> + <em>d</em> − <em>a</em>) − 1 = (<em>c</em> − <em>b</em>)(<em>d</em> − <em>a</em>)，正是所求的面积。再考虑两条直角边平行于坐标轴的直角三角形。这个三角形是刚才所考虑的矩形的一半，皮克公式对该矩形成立，故由可加性引理可知，公式对该三角形也成立。（两个三角形的 <em>B</em> 值相同，<em>I</em> 值也相同，因此若皮克公式给出的结果偏小或偏大，则对矩形也会给出相应的错误结果。）接下来，任取一个顶点全为格点且不属于上述类型的三角形，把它放入一个尽可能小的矩形中。 这种情形有几种可能，但无论哪一种（有一种情况下还需多添一条边），这个矩形都被分成了给定的三角形以及两个或三个直角三角形，后者的直角边平行于坐标轴。再次利用可加性引理可知，皮克公式给出了所给三角形的正确面积。这就完成了 <em>P</em>(3) 的证明，即强归纳法证明中的基础步骤。对于归纳步骤，给定任意一个多边形，用正文中的引理 1 将它分成两个多边形。由上述可加性引理和归纳假设可知，皮克公式给出了这个多边形的正确面积。

<a id="b59"></a>

<strong>21.</strong> a) 左图中 ∠abp 最小，但 $\overline{bp}$ 不是内对角线。b) 右图中 $\overline{bd}$ 不是内对角线。c) 右图中 $\overline{bd}$ 不是内对角线。

[原题](dm-5-2.md#b128)

<a id="b60"></a>

<strong>23.</strong> a) 在证明归纳步骤时，我们要在每个子多边形中找出一个至少有两条边与外部相邻的三角形。但在两个子多边形中，能保证存在的三角形都可能恰好以那条对角线为边（它是相应子多边形边界的一部分）。这样就不能保证有任何一个三角形与原多边形的边界相接。b) 在练习 17 中，我们证明了更强的命题 ∀<em>n</em> ≥ 4 <em>T</em>(<em>n</em>)。

[原题](dm-5-2.md#b137)

<a id="b61"></a>

<strong>25.</strong> a) 这里的归纳步骤只能让我们得出 <em>P</em>(3), <em>P</em>(5), … 都为真，对于 <em>P</em>(2), <em>P</em>(4), … 则得不出任何结论。b) 由强归纳法可知，对所有正整数 <em>n</em>，<em>P</em>(<em>n</em>) 都为真。c) 这里的归纳步骤能让我们得出 <em>P</em>(2), <em>P</em>(4), <em>P</em>(8), <em>P</em>(16)，… 都为真，但当 <em>n</em> 不是 2 的幂时，对 <em>P</em>(<em>n</em>) 得不出任何结论。d) 这就是数学归纳法，可以得出对所有正整数 <em>n</em>，<em>P</em>(<em>n</em>) 都为真。

[原题](dm-5-2.md#b141)

<a id="b62"></a>

<strong>27.</strong> 为用反证法，假设存在一个正整数 <em>n</em> 使 <em>P</em>(<em>n</em>) 不成立。设 <em>m</em> 是大于 <em>n</em> 且使 <em>P</em>(<em>m</em>) 为真的最小正整数。因为有无穷多个 <em>m</em> 的值使 <em>P</em>(<em>m</em>) 为真，所以这样的 <em>m</em> 一定存在。但已知 <em>P</em>(<em>m</em>) → <em>P</em>(<em>m</em> − 1)，因此 <em>P</em>(<em>m</em> − 1) 也为真。于是 <em>m</em> − 1 不可能大于 <em>n</em>，所以 <em>m</em> − 1 = <em>n</em>，而 <em>P</em>(<em>n</em>) 实际上为真。这个矛盾表明，对所有 <em>n</em>，<em>P</em>(<em>n</em>) 都为真。

[原题](dm-5-2.md#b151)

<a id="b63"></a>

<strong>29.</strong> 错误出在从基础情形 <em>n</em> = 0 推到下一个情形 <em>n</em> = 1 这一步，因为无法把 1 写成两个更小的自然数之和。

[原题](dm-5-2.md#b153)

<a id="b64"></a>

<strong>31.</strong> 假设良序原理成立。设 <em>P</em>(1) 为真，并且对每个正整数 <em>n</em>，条件命题 \[<em>P</em>(1) ∧ <em>P</em>(2) ∧ ⋯ ∧ <em>P</em>(<em>n</em>)\] → <em>P</em>(<em>n</em> + 1) 都为真。设 <em>S</em> 为使 <em>P</em>(<em>n</em>) 为假的所有正整数 <em>n</em> 组成的集合。我们将证明 <em>S</em> = ∅。假设 <em>S</em> ≠ ∅。由良序原理可知，<em>S</em> 中存在最小整数 <em>m</em>。因为 <em>P</em>(1) 为真，所以 <em>m</em> 不可能为 1。由于 <em>n</em> = <em>m</em> 是使 <em>P</em>(<em>n</em>) 为假的最小整数，故 <em>P</em>(1)<em>, P</em>(2), … <em>, P</em>(<em>m</em> − 1) 都为真，且 <em>m</em> − 1 ≥ 1。由于 \[<em>P</em>(1) ∧ <em>P</em>(2) ∧ ⋯ ∧ <em>P</em>(<em>m</em> − 1)\] → <em>P</em>(<em>m</em>) 为真，<em>P</em>(<em>m</em>) 也必定为真，矛盾。故 <em>S</em> = ∅。

[原题](dm-5-2.md#b161)

<a id="b65"></a>

<strong>33.</strong> 每种情况都用反证法，依据的是一个“最小反例”，即使 <em>P</em>(<em>n, k</em>) 不成立且在某种意义下 <em>n</em> 和 <em>k</em> 最小的一组 <em>n</em> 和 <em>k</em> 的值。a) 选择一个使 <em>n</em> + <em>k</em> 尽可能小的反例。<em>n</em> = 1 和 <em>k</em> = 1 不可能同时成立，因为已知 <em>P</em>(1, 1) 为真。因此，<em>n &gt;</em> 1 或 <em>k &gt;</em> 1。在前一种情况下，由反例的选取方式可知 <em>P</em>(<em>n</em> − 1<em>, k</em>) 为真。但由归纳步骤可得 <em>P</em>(<em>n, k</em>) 必为真，矛盾。后一种情况类似。因此，存在反例的假设必定是错误的，<em>P</em>(<em>n, k</em>) 在所有情况下都为真。b) 选择一个使 <em>n</em> 尽可能小的反例。由于已知对所有 <em>k</em>，<em>P</em>(1<em>, k</em>) 都为真，所以不可能有 <em>n</em> = 1。因此 <em>n &gt;</em> 1。由反例的选取方式可知 <em>P</em>(<em>n</em> − 1<em>, k</em>) 为真。但由归纳步骤可得 <em>P</em>(<em>n, k</em>) 必为真，矛盾。c) 选择一个使 <em>k</em> 尽可能小的反例。由于已知对所有 <em>n</em>，<em>P</em>(<em>n,</em> 1) 都为真，所以不可能有 <em>k</em> = 1。因此 <em>k &gt;</em> 1。由反例的选取方式可知 <em>P</em>(<em>n, k</em> − 1) 为真。但由归纳步骤可得 <em>P</em>(<em>n, k</em>) 必为真，矛盾。

[原题](dm-5-2.md#b165)

<a id="b66"></a>

<strong>35.</strong> 设 <em>P</em>(<em>n</em>) 为如下命题：若 <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub> 是 <em>n</em> 个互不相同的实数，则无论怎样在乘积中加括号，求这些数的乘积都要用 <em>n</em> − 1 次乘法。我们用强归纳法证明 <em>P</em>(<em>n</em>) 为真。基础情形 <em>P</em>(1) 为真，因为求只有一个因子的乘积 <em>x</em><sub>1</sub> 需要做 1−1 = 0 次乘法。假设对 1 ≤ <em>k</em> ≤ <em>n</em>，<em>P</em>(<em>k</em>) 为真。求 <em>n</em> + 1 个互不相同的实数 <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub><em>, x</em><sub><em>n</em></sub><sub>+1</sub> 的乘积时，最后一次乘法一定是把前 <em>k</em> 个数的乘积与后 <em>n</em> + 1 − <em>k</em> 个数的乘积相乘，其中 <em>k</em> 为某个整数。由归纳假设可知，无论怎样加括号，求其中 <em>k</em> 个数的乘积都要用 <em>k</em> − 1 次乘法，求其余 <em>n</em> + 1 − <em>k</em> 个数的乘积都要用 <em>n</em> − <em>k</em> 次乘法。由于求全部 <em>n</em> + 1 个数的乘积还需要做一次乘法，所以用到的乘法总次数等于 (<em>k</em> − 1) + (<em>n</em> − <em>k</em>) + 1 = <em>n</em>。因此，

[原题](dm-5-2.md#b170)

<a id="b67"></a>

<em>P</em>(<em>n</em> + 1) 为真。

<a id="b68"></a>

<strong>37.</strong> 假设 <em>a</em> = <em>dq</em> + <em>r</em> = <em>dq</em><sup>′</sup> + <em>r</em><sup>′</sup>，且 0 ≤ <em>r &lt; d</em>、0 ≤ <em>r</em><sup>′</sup> <em>&lt; d</em>。于是 <em>d</em>(<em>q</em> − <em>q</em><sup>′</sup>) = <em>r</em><sup>′</sup> − <em>r</em>。由此可知 <em>d</em> 整除 <em>r</em><sup>′</sup> − <em>r</em>。由于 −<em>d &lt; r</em><sup>′</sup> − <em>r &lt; d</em>，故 <em>r</em><sup>′</sup> − <em>r</em> = 0。因此 <em>r</em><sup>′</sup> = <em>r</em>，从而 <em>q</em> = <em>q</em><sup>′</sup>。

[原题](dm-5-2.md#b177)

<a id="b69"></a>

<strong>39.</strong> 这是由自指引起的悖论。答案是“否”。英语单词的数目有限，因此由不超过 15 个单词组成的串只有有限个。这样能描述的正整数也只有有限个，无法涵盖所有正整数。

[原题](dm-5-2.md#b179)

<a id="b70"></a>

<strong>41.</strong> 假设良序原理不成立。设 <em>S</em> 是一个没有最小元素的非负整数的非空集合。设 <em>P</em>(<em>n</em>) 为命题“对 <em>i</em> = 0, 1, … <em>, n</em>，有 <em>i</em> ∉ <em>S</em>”。<em>P</em>(0) 为真，因为若 0 ∈ <em>S</em>，则 <em>S</em> 就有最小元素，即 0。现在假设 <em>P</em>(<em>n</em>) 为真。于是 0 ∉ <em>S,</em> 1 ∉ <em>S,</em> … <em>, n</em> ∉ <em>S</em>。此时 <em>n</em> + 1 不可能属于 <em>S</em>，否则它就是该集合的最小元素。因此 <em>P</em>(<em>n</em> + 1) 为真。由数学归纳原理可知，对所有非负整数 <em>n</em>，都有 <em>n</em> ∉ <em>S</em>。于是 <em>S</em> = ∅，矛盾。

[原题](dm-5-2.md#b181)

<a id="b71"></a>

<strong>43.</strong> 强归纳法蕴含数学归纳原理，因为一旦证明了 <em>P</em>(<em>k</em>) → <em>P</em>(<em>k</em> + 1) 为真，也就证明了 \[<em>P</em>(1) ∧ ⋯ ∧ <em>P</em>(<em>k</em>)\] → <em>P</em>(<em>k</em> + 1) 为真。根据练习 41，数学归纳原理蕴含良序原理。因此，把强归纳法作为公理，就可以证明良序原理。

[原题](dm-5-2.md#b183)

<a id="b72"></a>

## [第 5.3 节](dm-5-3.md)

<a id="b73"></a>

<strong>1.</strong> <strong>a)</strong> <em>f</em> (1) = 3, <em>f</em> (2) = 5, <em>f</em> (3) = 7, <em>f</em> (4) = 9 <strong>b)</strong> <em>f</em> (1) = 3, <em>f</em> (2) = 9, <em>f</em> (3) = 27, <em>f</em> (4) = 81 <strong>c)</strong> <em>f</em> (1) = 2, <em>f</em> (2) = 4, <em>f</em> (3) = 16, <em>f</em> (4) = 65,536 <strong>d)</strong> <em>f</em> (1) = 3, <em>f</em> (2) = 13, <em>f</em> (3) = 183, <em>f</em> (4) = 33,673

[原题](dm-5-3.md#b172)

<a id="b74"></a>

<strong>3.</strong> <strong>a)</strong>

$$
f (2) = -1, f (3) = 5, f (4) = 2, f (5) = 17
$$

<strong>b)</strong>

$$
f (2) = -4, f (3) = 32, f (4) = -4096, f (5) = 536, 870, 912
$$

<strong>c)</strong>

$$
f (2) = 8, f (3) = 176, f (4) = 92, 672, f (5) = 25, 764, 174, 848
$$

<strong>d)</strong>

$$
f(2)=-\tfrac12,f(3)=-4,f(4)=\tfrac18,f(5)=-32
$$

[原题](dm-5-3.md#b182)

<a id="b75"></a>

<strong>5.</strong> a) 不成立。b) <em>f</em> (<em>n</em>) = 1 − <em>n</em>。基础步骤：<em>f</em> (0) = 1 = 1 − 0。归纳步骤：若 <em>f</em> (<em>k</em>) = 1−<em>k</em>，则 <em>f</em> (<em>k</em> +1) = <em>f</em> (<em>k</em>)−1 = 1−<em>k</em> −1 = 1− (<em>k</em> + 1)。c) 当 <em>n &gt;</em> 0 时，<em>f</em> (<em>n</em>) = 4 − <em>n</em>，且 <em>f</em> (0) = 2。基础步骤：<em>f</em> (0) = 2 且 <em>f</em> (1) = 3 = 4 − 1。归纳步骤（<em>k</em> ≥ 1）：<em>f</em> (<em>k</em> + 1) = <em>f</em> (<em>k</em>) − 1 = (4 − <em>k</em>) − 1 = 4 − (<em>k</em> + 1)。d) <em>f</em> (<em>n</em>) = 2<sup>⌊(<em>n</em>+1)∕2⌋</sup>。基础步骤：<em>f</em> (0) = 1 = 2<sup>⌊(0+1)∕2⌋</sup> 且 <em>f</em>(1) = 2 = 2<sup>⌊(1+1)∕2⌋</sup>。归纳步骤（<em>k</em> ≥ 1）：<em>f</em>(<em>k</em> + 1) = 2<em>f</em>(<em>k</em> − 1) = 2 ⋅ 2<sup>⌊<em>k</em>∕2⌋</sup> = 2<sup>⌊<em>k</em>∕2⌋+1</sup> = 2<sup>⌊((<em>k</em>+1)+1)∕2⌋</sup>。e) <em>f</em> (<em>n</em>) = 3<sup><em>n</em></sup>。基础步骤：显然。归纳步骤：当 <em>n</em> 为奇数时，<em>f</em> (<em>n</em>) = 3<em>f</em> (<em>n</em> − 1) = 3 ⋅ 3<sup><em>n</em></sup><sup>−1</sup> = 3<sup><em>n</em></sup>。当 <em>n &gt;</em> 1 为偶数时，<em>f</em> (<em>n</em>) = 9<em>f</em> (<em>n</em> − 2) = 9 ⋅ 3<sup><em>n</em></sup><sup>−2</sup> = 3<sup><em>n</em></sup>。

[原题](dm-5-3.md#b192)

<a id="b76"></a>

<strong>7.</strong> 正确答案有很多种。下面给出一些较简单的答案。a) 当 <em>n</em> ≥ 1 时，<em>a</em><sub><em>n</em></sub><sub>+1</sub> = <em>a</em><sub><em>n</em></sub> +6，且 <em>a</em><sub>1</sub> = 6。b) 当 <em>n</em> ≥ 1 时，<em>a</em><sub><em>n</em></sub><sub>+1</sub> = <em>a</em><sub><em>n</em></sub> +2，且 <em>a</em><sub>1</sub> = 3。c) 当 <em>n</em> ≥ 1 时，<em>a</em><sub><em>n</em></sub><sub>+1</sub> = 10<em>a</em><sub><em>n</em></sub>，且 <em>a</em><sub>1</sub> = 10。d) 当 <em>n</em> ≥ 1 时，<em>a</em><sub><em>n</em></sub><sub>+1</sub> = <em>a</em><sub><em>n</em></sub>，且 <em>a</em><sub>1</sub> = 5。

[原题](dm-5-3.md#b204)

<a id="b77"></a>

<strong>9.</strong> <em>F</em>(0) = 0<em>, F</em>(<em>n</em>) = <em>F</em>(<em>n</em> − 1) + <em>n</em>，其中 <em>n</em> ≥ 1

[原题](dm-5-3.md#b214)

<a id="b78"></a>

<strong>11.</strong>

$$
P_{m}(0) = 0, P_{m}(n + 1) = P_{m}(n) + m
$$

[原题](dm-5-3.md#b216)

<a id="b79"></a>

<strong>13.</strong> 设 <em>P</em>(<em>n</em>) 为“<em>f</em><sub>1</sub> + <em>f</em><sub>3</sub> + ⋯ + <em>f</em><sub>2</sub><sub><em>n</em></sub><sub>−1</sub> = <em>f</em><sub>2</sub><sub><em>n</em></sub>”。基础步骤：<em>P</em>(1) 为真，因为 <em>f</em><sub>1</sub> = 1 = <em>f</em><sub>2</sub>。归纳步骤：假设 <em>P</em>(<em>k</em>) 为真。则 <em>f</em><sub>1</sub> +<em>f</em><sub>3</sub> + ⋯ + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>−1</sub> +<em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub>2</sub><sub><em>k</em></sub> +<em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+2</sub> +<em>f</em><sub>2(</sub><sub><em>k</em></sub><sub>+1)</sub>。

[原题](dm-5-3.md#b219)

<a id="b80"></a>

<strong>15.</strong> 基础步骤：$f_{0}f_{1}+f_{1}f_{2}=0\cdot1+1\cdot1=1^{2}=f^{2}_{2}$。归纳步骤：假设 $f_0f_1+f_1f_2+\cdots+f_{2k-1}f_{2k}=f_{2k}^2$。则 <em>f</em><sub>0</sub><em>f</em><sub>1</sub> + <em>f</em><sub>1</sub><em>f</em><sub>2</sub> + ⋯ + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>−1</sub><em>f</em><sub>2</sub><sub><em>k</em></sub> + <em>f</em><sub>2</sub><sub><em>k</em></sub><em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub> + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+2</sub> = $f^{2}_{2k}+f_{2k}f_{2k+1}+f_{2k+1}f_{2k+2}$ = <em>f</em><sub>2</sub><sub><em>k</em></sub>(<em>f</em><sub>2</sub><sub><em>k</em></sub> + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub>) + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+2</sub> = $f_{2k}f_{2k+2}+f_{2k+1}f_{2k+2}=(f_{2k}+f_{2k+1})f_{2k+2}=f_{2k+2}^2$。

[原题](dm-5-3.md#b221)

<a id="b81"></a>

<strong>17.</strong> 用欧几里得算法求 gcd(<em>f</em><sub><em>n</em></sub><sub>+1</sub><em>, f</em><sub><em>n</em></sub>) 时，若 <em>n</em> = 0，则需要 0 次除法，若 <em>n</em> = 1，则需要 1 次除法，若 <em>n</em> ≥ 2，则需要 <em>n</em> − 1 次除法。对于 <em>n</em> ≥ 2 的情形，用数学归纳法证明这一结果。当 <em>n</em> = 2 时，一次除法就可得 gcd(<em>f</em><sub>3</sub><em>, f</em><sub>2</sub>) = gcd(2, 1) = gcd(1, 0) = 1。现在假设求 gcd(<em>f</em><sub><em>k</em></sub><sub>+1</sub><em>, f</em><sub><em>k</em></sub>) 要用 <em>k</em>−1 次除法。要求 gcd(<em>f</em><sub><em>k</em></sub><sub>+2</sub><em>, f</em><sub><em>k</em></sub><sub>+1</sub>)，先用 <em>f</em><sub><em>k</em></sub><sub>+2</sub> 除以 <em>f</em><sub><em>k</em></sub><sub>+1</sub>，得到 <em>f</em><sub><em>k</em></sub><sub>+2</sub> = 1 ⋅ <em>f</em><sub><em>k</em></sub><sub>+1</sub> + <em>f</em><sub><em>k</em></sub>。做完一次除法后，有 gcd(<em>f</em><sub><em>k</em></sub><sub>+2</sub><em>, f</em><sub><em>k</em></sub><sub>+1</sub>) = gcd(<em>f</em><sub><em>k</em></sub><sub>+1</sub><em>, f</em><sub><em>k</em></sub>)。由归纳假设可知，还恰好需要 <em>k</em> − 1 次除法。这就表明求 gcd(<em>f</em><sub><em>k</em></sub><sub>+2</sub><em>, f</em><sub><em>k</em></sub><sub>+1</sub>) 需要 <em>k</em> 次除法，归纳证明完成。

[原题](dm-5-3.md#b223)

<a id="b82"></a>

<strong>19.</strong> |<em>A</em>| = −1。因此 |<em>A</em><sup><em>n</em></sup>| = (−1)<sup><em>n</em></sup>，从而 $f_{n+1}f_{n-1}-f^{2}_{n}=(-1)^{n}$。

[原题](dm-5-3.md#b229)

<a id="b83"></a>

<strong>21.</strong> a) 用归纳法证明。基础步骤：当 <em>n</em> = 1, max(−<em>a</em><sub>1</sub>) = −<em>a</em><sub>1</sub> = − min(<em>a</em><sub>1</sub>)。当 <em>n</em> = 2 时，分两种情况。若 <em>a</em><sub>2</sub> ≥ <em>a</em><sub>1</sub>，则 −<em>a</em><sub>1</sub> ≥ −<em>a</em><sub>2</sub>，故 max(−<em>a</em><sub>1</sub>, −<em>a</em><sub>2</sub>) = −<em>a</em><sub>1</sub> = − min(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>)。若 <em>a</em><sub>2</sub> <em>&lt;</em> <em>a</em><sub>1</sub>，则 −<em>a</em><sub>1</sub> <em>&lt;</em> −<em>a</em><sub>2</sub>，故 max(−<em>a</em><sub>1</sub>, −<em>a</em><sub>2</sub>) = −<em>a</em><sub>2</sub> = − min(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>)。归纳步骤：假设结论对满足 <em>k</em> ≥ 2 的 <em>k</em> 成立。则 max(−<em>a</em><sub>1</sub>, −<em>a</em><sub>2</sub>, … , −<em>a</em><sub><em>k</em></sub>, −<em>a</em><sub><em>k</em></sub><sub>+1</sub>) = max(max(−<em>a</em><sub>1</sub>, … , −<em>a</em><sub><em>k</em></sub>), −<em>a</em><sub><em>k</em></sub><sub>+1</sub>) = max(− min(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>k</em></sub>), −<em>a</em><sub><em>k</em></sub><sub>+1</sub>) = − min(min(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>k</em></sub>), <em>a</em><sub><em>k</em></sub><sub>+1</sub>) = − min(<em>a</em><sub>1</sub>, …, <em>a</em><sub><em>k</em></sub><sub>+1</sub>)。b) 用数学归纳法证明。基础步骤：当 <em>n</em> = 1 时，结论就是恒等式 <em>a</em><sub>1</sub>+<em>b</em><sub>1</sub> = <em>a</em><sub>1</sub> +<em>b</em><sub>1</sub>。当 <em>n</em> = 2 时，先考虑 <em>a</em><sub>1</sub> + <em>b</em><sub>1</sub> ≥ <em>a</em><sub>2</sub> + <em>b</em><sub>2</sub> 的情形。此时 max(<em>a</em><sub>1</sub> + <em>b</em><sub>1</sub><em>, a</em><sub>2</sub>+<em>b</em><sub>2</sub>) = <em>a</em><sub>1</sub>+<em>b</em><sub>1</sub>。还要注意 <em>a</em><sub>1</sub> ≤ max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>) 且 <em>b</em><sub>1</sub> ≤ max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>)，故 <em>a</em><sub>1</sub>+<em>b</em><sub>1</sub> ≤ max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>)+max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>)。因此 max(<em>a</em><sub>1</sub> + <em>b</em><sub>1</sub><em>, a</em><sub>2</sub> + <em>b</em><sub>2</sub>) = <em>a</em><sub>1</sub> + <em>b</em><sub>1</sub> ≤ max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>) + max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>)。<em>a</em><sub>1</sub> + <em>b</em><sub>1</sub> <em>&lt;</em> <em>a</em><sub>2</sub> + <em>b</em><sub>2</sub> 的情形类似。归纳步骤：假设结论对 <em>k</em> 成立。则 max(<em>a</em><sub>1</sub> + <em>b</em><sub>1</sub><em>, a</em><sub>2</sub> + <em>b</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub> + <em>b</em><sub><em>k</em></sub><em>, a</em><sub><em>k</em></sub><sub>+1</sub> + <em>b</em><sub><em>k</em></sub><sub>+1</sub>) = max(max(<em>a</em><sub>1</sub> + <em>b</em><sub>1</sub><em>, a</em><sub>2</sub> + <em>b</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub> + <em>b</em><sub><em>k</em></sub>), <em>a</em><sub><em>k</em></sub><sub>+1</sub> + <em>b</em><sub><em>k</em></sub><sub>+1</sub>) ≤ max(max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub>) + max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>k</em></sub>), <em>a</em><sub><em>k</em></sub><sub>+1</sub> + <em>b</em><sub><em>k</em></sub><sub>+1</sub>) ≤ max(max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub>), <em>a</em><sub><em>k</em></sub><sub>+1</sub>) + max(max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>k</em></sub>)<em>, b</em><sub><em>k</em></sub><sub>+1</sub>) = max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub><em>, a</em><sub><em>k</em></sub><sub>+1</sub>) + max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>k</em></sub><em>, b</em><sub><em>k</em></sub><sub>+1</sub>)。c) 与 (b) 部分类似，但把所有“max”替换成“min”，并将每个不等号反向。

[原题](dm-5-3.md#b231)

<a id="b84"></a>

<strong>23.</strong> 5 ∈ <em>S</em>，且若 <em>x, y</em> ∈ <em>S</em>，则 <em>x</em> + <em>y</em> ∈ <em>S</em>。

[原题](dm-5-3.md#b236)

<a id="b85"></a>

<strong>25.</strong> a) 0 ∈ <em>S</em>，且若 <em>x</em> ∈ <em>S</em>，则 <em>x</em> + 2 ∈ <em>S</em> 和 <em>x</em> − 2 ∈ <em>S</em>。b) 2 ∈ <em>S</em>，且若 <em>x</em> ∈ <em>S</em>，则 <em>x</em>+3 ∈ <em>S</em>。c) 1 ∈ <em>S,</em> 2 ∈ <em>S,</em> 3 ∈ <em>S,</em> 4 ∈ <em>S</em>，且若 <em>x</em> ∈ <em>S</em>，则 <em>x</em> + 5 ∈ <em>S</em>。

[原题](dm-5-3.md#b241)

<a id="b86"></a>

<strong>27.</strong> a) 基础步骤：5 ≡ 5 (mod 10)。归纳步骤：若 <em>n</em> ≡ 5 (mod 10)，则 3<em>n</em> ≡ 3 ⋅ 5 = 15 ≡ 5 (mod 10) 且 <em>n</em><sup>2</sup> ≡ 5<sup>2</sup> = 25 ≡ 5 (mod 10)。b) 35 ∉ <em>S</em>，因为 35 既不是 3 的倍数，也不是完全平方数。

[原题](dm-5-3.md#b249)

<a id="b87"></a>

<strong>29.</strong> a) (0, 1)，(1, 1)，(2, 1)；(0, 2)，(1, 2)，(2, 2)，(3, 2)，(4, 2)；(0, 3)，(1, 3)，(2, 3)，(3, 3)，(4, 3)，(5, 3)，(6, 3)；(0, 4)，(1, 4)，(2, 4)，(3, 4)，(4, 4)，(5, 4)，(6, 4)，(7, 4)，(8, 4)。b) 设 <em>P</em>(<em>n</em>) 为如下命题：每当 (<em>a, b</em>) ∈ <em>S</em> 是应用 <em>n</em> 次递归步骤得到的，就有 <em>a</em> ≤ 2<em>b</em>。基础步骤：<em>P</em>(0) 为真，因为不应用递归步骤就能得到的 <em>S</em> 中的唯一元素是 (0, 0)，而且确实有 0 ≤ 2 ⋅ 0。归纳步骤：假设每当 (<em>a, b</em>) ∈ <em>S</em> 是应用至多 <em>k</em> 次递归步骤得到的，就有 <em>a</em> ≤ 2<em>b</em>。考虑应用 <em>k</em> + 1 次递归步骤得到的一个元素。因为最后一次递归步骤作用的元素 (<em>a, b</em>) 必定是用更少次递归步骤得到的，所以 <em>a</em> ≤ 2<em>b</em>。分别把 0 ≤ 2、1 ≤ 2 和 2 ≤ 2 加到这个不等式上，就得到所要的 <em>a</em> ≤ 2(<em>b</em> + 1)、<em>a</em> + 1 ≤ 2(<em>b</em> + 1) 和 <em>a</em> + 2 ≤ 2(<em>b</em> + 1)。c) 对基础步骤结论成立，因为 0 ≤ 0。若结论对 (<em>a, b</em>) 成立，则对从 (<em>a, b</em>) 应用递归步骤得到的元素也成立，因为把 0 ≤ 2, 1 ≤ 2 和 2 ≤ 2 分别加到 <em>a</em> ≤ 2<em>b</em> 上，就得到 <em>a</em> ≤ 2(<em>b</em> + 1), <em>a</em> + 1 ≤ 2(<em>b</em> + 1) 和 <em>a</em> + 2 ≤ 2(<em>b</em> + 1)。

[原题](dm-5-3.md#b258)

<a id="b88"></a>

<strong>31.</strong> a) 如下定义 <em>S</em>：(1, 1) ∈ <em>S</em>，若 (<em>a, b</em>) ∈ <em>S</em>，则 (<em>a</em> + 2<em>, b</em>) ∈ <em>S</em>, (<em>a, b</em> + 2) ∈ <em>S</em> 且 (<em>a</em> + 1<em>, b</em> + 1) ∈ <em>S</em>。放入 <em>S</em> 中的所有元素都满足条件，因为 (1, 1) 的两个坐标之和是偶数，并且若 (<em>a, b</em>) 的两个坐标之和是偶数，则 (<em>a</em> + 2<em>, b</em>), (<em>a, b</em> + 2) 和 (<em>a</em> + 1<em>, b</em> + 1) 的两个坐标之和也都是偶数。反过来，我们对坐标之和用归纳法证明，若 <em>a</em> + <em>b</em> 为偶数，则 (<em>a, b</em>) ∈ <em>S</em>。若坐标之和是 2，则 (<em>a, b</em>) = (1, 1)，而基础步骤已把 (<em>a, b</em>) 放入 <em>S</em> 中。否则，坐标之和至少为 4，并且 (<em>a</em>−2<em>, b</em>), (<em>a, b</em>−2) 和 (<em>a</em>−1<em>, b</em>−1) 中至少有一个的两个坐标均为正整数，且坐标之和是小于 <em>a</em> + <em>b</em> 的偶数，因此这个有序对必定在 <em>S</em> 中。再用一次递归步骤就得到 (<em>a, b</em>) ∈ <em>S</em>。b) 如下定义 <em>S</em>：(1, 1)、(1, 2) 和 (2, 1) 属于 <em>S</em>，若 (<em>a, b</em>) ∈ <em>S</em>，则 (<em>a</em> + 2<em>, b</em>) 和 (<em>a, b</em> + 2) 都属于 <em>S</em>。为了证明这个定义是正确的，首先注意到 (1, 1)、(1, 2) 和 (2, 1) 都至少有一个奇数坐标，若 (<em>a, b</em>) 有一个奇数坐标，则 (<em>a</em> + 2<em>, b</em>) 和 (<em>a, b</em>+2) 也都至少有一个奇数坐标。反过来，我们对坐标之和用归纳法证明，若 (<em>a, b</em>) 至少有一个奇数坐标，则 (<em>a, b</em>) ∈ <em>S</em>。若 (<em>a, b</em>) = (1, 1)、(<em>a, b</em>) = (1, 2) 或 (<em>a, b</em>) = (2, 1)，则基础步骤已把 (<em>a, b</em>) 放入 <em>S</em> 中。否则，<em>a</em> 和 <em>b</em> 中至少有一个不小于 3，因而 (<em>a</em> − 2<em>, b</em>) 和 (<em>a, b</em> − 2) 中至少有一个的两个坐标都是正整数，且坐标之和小于 <em>a</em> + <em>b</em>，因此这个有序对必定属于 <em>S</em>。 于是应用一次递归步骤便得 (<em>a, b</em>) ∈ <em>S</em>。c) (1, 6) ∈ <em>S</em> 且 (2, 3) ∈ <em>S</em>，若 (<em>a, b</em>) ∈ <em>S</em>，则 (<em>a</em> + 2<em>, b</em>) ∈ <em>S</em> 且 (<em>a, b</em> + 6) ∈ <em>S</em>。为证明此定义可行，首先注意到 (1, 6) 和 (2, 3) 满足条件，而且若 (<em>a, b</em>) 满足条件，则 (<em>a</em> + 2<em>, b</em>) 和 (<em>a, b</em> + 6) 也满足条件。反过来，对坐标之和使用归纳法，证明若 (<em>a, b</em>) 满足条件，则 (<em>a, b</em>) ∈ <em>S</em>。坐标之和为 5 或 7 的点只有以下三个：(1, 6) 由基础步骤放入 <em>S</em>, (2, 3) 由基础步骤放入 <em>S</em>，还有 (4, 3) = (2 + 2, 3)，它由一次递归定义的应用放入 <em>S</em>。若坐标之和大于 7，则或者 <em>a</em> ≥ 3，或者 <em>a</em> ≤ 2 且 <em>b</em> ≥ 9。这时 (<em>a</em> − 2<em>, b</em>) 和 (<em>a, b</em> − 6) 中至少有一个点的两个坐标都是正整数，其和小于 <em>a</em> + <em>b</em>，且该点满足属于 <em>S</em> 的条件。于是应用一次递归步骤便得 (<em>a, b</em>) ∈ <em>S</em>。

[原题](dm-5-3.md#b267)

<a id="b89"></a>

<strong>33.</strong> 若 <em>x</em> 是集合或表示集合的变量，则 <em>x</em> 是合式公式。若 <em>x</em> 和 <em>y</em> 是合式公式，则 $\overline{x},(x\cup y),(x\cap y)$ 和 (<em>x</em>−<em>y</em>) 也是合式公式。

[原题](dm-5-3.md#b272)

<a id="b90"></a>

<strong>35.</strong> a) 若 <em>x</em> ∈ <em>D</em> = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}，则 <em>m</em>(<em>x</em>) = <em>x</em>。若 <em>s</em> = <em>tx</em>，其中 <em>t</em> ∈ <em>D</em><sup>∗</sup> 且 <em>x</em> ∈ <em>D</em>，则 <em>m</em>(<em>s</em>) = min(<em>m</em>(<em>s</em>)<em>, x</em>)。b) 设 <em>t</em> = <em>wx</em>，其中 <em>w</em> ∈ <em>D</em><sup>∗</sup> 且 <em>x</em> ∈ <em>D</em>。若 <em>w</em> = 𝜆，则由 <em>m</em> 定义中的递归步骤和基础步骤可得 <em>m</em>(<em>st</em>) = <em>m</em>(<em>sx</em>) = min(<em>m</em>(<em>s</em>)<em>, x</em>) = min(<em>m</em>(<em>s</em>)<em>, m</em>(<em>x</em>))。否则，根据 <em>m</em> 的定义，有 <em>m</em>(<em>st</em>) = <em>m</em>((<em>sw</em>)<em>x</em>) = min(<em>m</em>(<em>sw</em>)<em>, x</em>)。由结构归纳法的归纳假设，有 <em>m</em>(<em>sw</em>) = min(<em>m</em>(<em>s</em>)<em>, m</em>(<em>w</em>))，所以根据 min 的含义，<em>m</em>(<em>st</em>) = min(min(<em>m</em>(<em>s</em>)<em>, m</em>(<em>w</em>))<em>, x</em>) = min(<em>m</em>(<em>s</em>), min(<em>m</em>(<em>w</em>)<em>, x</em>))。但由 <em>m</em> 定义中的递归步骤可知 min(<em>m</em>(<em>w</em>)<em>, x</em>) = <em>m</em>(<em>wx</em>) = <em>m</em>(<em>t</em>)。因此，<em>m</em>(<em>st</em>) = min(<em>m</em>(<em>s</em>)<em>, m</em>(<em>t</em>))。

> 校注　第 5.3 节第 35 题 (a) 的递归式右边误用了原串 s。对非空前缀 t 和数字 x，正确的递归步骤为 m(tx) = min(m(t), x)。若 t 为空串，则直接用基础步骤 m(x) = x。

[原题](dm-5-3.md#b275)

<a id="b91"></a>

<strong>37.</strong> 𝜆<sup><em>R</em></sup> = 𝜆，且当 <em>x</em> ∈ Σ、<em>u</em> ∈ Σ<sup>∗</sup> 时有 (<em>ux</em>)<sup><em>R</em></sup> = <em>xu</em><sup><em>R</em></sup>。

[原题](dm-5-3.md#b282)

<a id="b92"></a>

<strong>39.</strong> <em>w</em><sup>0</sup> = 𝜆 且 <em>w</em><sup><em>n</em></sup><sup>+1</sup> = <em>ww</em><sup><em>n</em></sup>。

[原题](dm-5-3.md#b284)

<a id="b93"></a>

<strong>41.</strong> 当字符串由 <em>n</em> 个 0 后接 <em>n</em> 个 1 组成时，其中 <em>n</em> 为某个非负整数

[原题](dm-5-3.md#b286)

<a id="b94"></a>

<strong>43.</strong> 设 <em>P</em>(<em>i</em>) 为“<em>l</em>(<em>w</em><sup><em>i</em></sup>) = <em>i</em> ⋅ <em>l</em>(<em>w</em>)”。因为 <em>l</em>(<em>w</em><sup>0</sup>) = 0 = 0 ⋅ <em>l</em>(<em>w</em>)，所以 <em>P</em>(0) 为真。假设 <em>P</em>(<em>i</em>) 为真。则 <em>l</em>(<em>w</em><sup><em>i</em></sup><sup>+1</sup>) = <em>l</em>(<em>ww</em><sup><em>i</em></sup>) = <em>l</em>(<em>w</em>) + <em>l</em>(<em>w</em><sup><em>i</em></sup>) = <em>l</em>(<em>w</em>) + <em>i</em> ⋅ <em>l</em>(<em>w</em>) = (<em>i</em> + 1) ⋅ <em>l</em>(<em>w</em>)。

[原题](dm-5-3.md#b290)

<a id="b95"></a>

<strong>45.</strong> 基础步骤：对于仅由根这一个顶点构成的严格二叉树，结论成立，因为 <em>n</em>(<em>T</em>) = 1，<em>h</em>(<em>T</em>) = 0，且 1 ≥ 2 ⋅ 0 + 1。归纳步骤：假设 <em>n</em>(<em>T</em><sub>1</sub>) ≥ 2<em>h</em>(<em>T</em><sub>1</sub>) + 1 且 <em>n</em>(<em>T</em><sub>2</sub>) ≥ 2<em>h</em>(<em>T</em><sub>2</sub>) + 1。由 <em>n</em>(<em>T</em>) 和 <em>h</em>(<em>T</em>) 的递归定义，有 <em>n</em>(<em>T</em>) = 1 + <em>n</em>(<em>T</em><sub>1</sub>) + <em>n</em>(<em>T</em><sub>2</sub>) 和 <em>h</em>(<em>T</em>) = 1 + max(<em>h</em>(<em>T</em><sub>1</sub>)<em>, h</em>(<em>T</em><sub>2</sub>))。因此，<em>n</em>(<em>T</em>) = 1 + <em>n</em>(<em>T</em><sub>1</sub>) + <em>n</em>(<em>T</em><sub>2</sub>) ≥ 1 + 2<em>h</em>(<em>T</em><sub>1</sub>) + 1 + 2<em>h</em>(<em>T</em><sub>2</sub>) + 1 ≥ 1 + 2 ⋅ max(<em>h</em>(<em>T</em><sub>1</sub>)<em>, h</em>(<em>T</em><sub>2</sub>)) + 2 = 1 + 2(max(<em>h</em>(<em>T</em><sub>1</sub>)<em>, h</em>(<em>T</em><sub>2</sub>)) + 1) = 1 + 2<em>h</em>(<em>T</em>)。

[原题](dm-5-3.md#b292)

<a id="b96"></a>

<strong>47.</strong> 基础步骤：<em>a</em><sub>0</sub><sub>,</sub><sub>0</sub> = 0 = 0 + 0。归纳步骤：假设在 <strong>N</strong>×<strong>N</strong> 的字典序下，只要 (<em>m</em><sup>′</sup><em>, n</em><sup>′</sup>) 小于 (<em>m, n</em>)，就有 $a_{m^{\prime},n^{\prime}}=m^{\prime}+n^{\prime}$。若 <em>n</em> = 0，则 <em>a</em><sub><em>m,n</em></sub> = <em>a</em><sub><em>m</em></sub><sub>−1</sub><sub><em>,n</em></sub>+1 = <em>m</em>−1+<em>n</em>+1 = <em>m</em>+<em>n</em>。若 <em>n &gt;</em> 0，则 <em>a</em><sub><em>m,n</em></sub> = <em>a</em><sub><em>m,n</em></sub><sub>−1</sub> +1 = <em>m</em>+<em>n</em>−1+1 = <em>m</em>+<em>n</em>。

[原题](dm-5-3.md#b297)

<a id="b97"></a>

<strong>49.</strong> a) <em>P</em><sub><em>m,m</em></sub> = <em>P</em><sub><em>m</em></sub>，因为大于 <em>m</em> 的数不能用于 <em>m</em> 的拆分。b) 因为 1 只有一种拆分方式，即 1 = 1，所以 <em>P</em><sub>1</sub><sub><em>,n</em></sub> = 1。因为把 <em>m</em> 拆成若干个 1 的和只有一种方式，所以 <em>P</em><sub><em>m,</em></sub><sub>1</sub> = 1。当 <em>n &gt; m</em> 时，<em>P</em><sub><em>m,n</em></sub> = <em>P</em><sub><em>m,m</em></sub>，因为不能使用大于 <em>m</em> 的数。又有 <em>P</em><sub><em>m,m</em></sub> = 1 + <em>P</em><sub><em>m,m</em></sub><sub>−1</sub>，因为允许在拆分中使用 <em>m</em> 时，就会多出一种拆分，即 <em>m</em> = <em>m</em>。若 <em>m &gt; n</em>，则 <em>P</em><sub><em>m,n</em></sub> = <em>P</em><sub><em>m,n</em></sub><sub>−1</sub> + <em>P</em><sub><em>m</em></sub><sub>−</sub><sub><em>n,n</em></sub>，因为把 <em>m</em> 拆成若干个不大于 <em>n</em> 的整数之和时，要么没有使用 <em>n</em>，因而计入 <em>P</em><sub><em>m,n</em></sub><sub>−1</sub>，要么使用了一个 <em>n</em> 和 <em>m</em> − <em>n</em> 的一种拆分，因而计入 <em>P</em><sub><em>m</em></sub><sub>−</sub><sub><em>n,n</em></sub>。c) <em>P</em><sub>5</sub> = 7<em>, P</em><sub>6</sub> = 11

[原题](dm-5-3.md#b301)

<a id="b98"></a>

<strong>51.</strong> 设 <em>P</em>(<em>n</em>) 为“<em>A</em>(<em>n,</em> 2) = 4”。基础步骤：因为 <em>A</em>(1, 2) = <em>A</em>(0<em>, A</em>(1, 1)) = <em>A</em>(0, 2) = 2 ⋅ 2 = 4，所以 <em>P</em>(1) 为真。归纳步骤：假设 <em>P</em>(<em>n</em>) 为真，即 <em>A</em>(<em>n,</em> 2) = 4。则 <em>A</em>(<em>n</em> + 1, 2) = <em>A</em>(<em>n, A</em>(<em>n</em> + 1, 1)) = <em>A</em>(<em>n,</em> 2) = 4。

[原题](dm-5-3.md#b314)

<a id="b99"></a>

<strong>53.</strong> <strong>a)</strong> 16 <strong>b)</strong> 65,536

[原题](dm-5-3.md#b316)

<a id="b100"></a>

<strong>55.</strong> 用双重归纳法证明更强的命题：当 <em>k &gt; l</em> 时，<em>A</em>(<em>m, k</em>) <em>&gt;</em> <em>A</em>(<em>m, l</em>)。基础步骤：当 <em>m</em> = 0 时命题成立，因为由 <em>k &gt; l</em> 可推出 <em>A</em>(0<em>, k</em>) = 2<em>k &gt;</em> 2<em>l</em> = <em>A</em>(0<em>, l</em>)。归纳步骤：假设对所有满足 <em>x &gt; y</em> 的非负整数 <em>x</em> 和 <em>y</em>，都有 <em>A</em>(<em>m, x</em>) <em>&gt; A</em>(<em>m, y</em>)。下面证明由此可推出若 <em>k &gt; l</em> 则 <em>A</em>(<em>m</em> + 1<em>, k</em>) <em>&gt; A</em>(<em>m</em> + 1<em>, l</em>)。基础步骤：当 <em>l</em> = 0 且 <em>k &gt;</em> 0, <em>A</em>(<em>m</em> + 1<em>, l</em>) = 0，此时有 <em>A</em>(<em>m</em> + 1<em>, k</em>) = 2 或 <em>A</em>(<em>m</em> + 1<em>, k</em>) = <em>A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em> − 1))。若 <em>m</em> = 0，后一个式子等于 2<em>A</em>(1<em>, k</em> − 1) = 2<sup><em>k</em></sup>。若 <em>m &gt;</em> 0，由归纳假设可知它大于 0。无论哪种情形，都有 <em>A</em>(<em>m</em> + 1<em>, k</em>) <em>&gt;</em> 0，事实上还有 <em>A</em>(<em>m</em> + 1<em>, k</em>) ≥ 2。若 <em>l</em> = 1 且 <em>k &gt;</em> 1，则 <em>A</em>(<em>m</em> + 1<em>, l</em>) = 2 且 <em>A</em>(<em>m</em> + 1<em>, k</em>) = <em>A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em> − 1))，其中 <em>A</em>(<em>m</em> + 1<em>, k</em> − 1) ≥ 2。因此，由归纳假设，<em>A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em> − 1)) ≥ <em>A</em>(<em>m,</em> 2) <em>&gt; A</em>(<em>m,</em> 1) = 2。归纳步骤：假设对所有 <em>r &gt; s, s</em> = 0, 1, … <em>, l</em> 都有 <em>A</em>(<em>m</em> + 1<em>, r</em>) <em>&gt; A</em>(<em>m</em> + 1<em>, s</em>)。于是，若 <em>k</em> + 1 <em>&gt; l</em> + 1，则 <em>A</em>(<em>m</em> + 1<em>, k</em> + 1) = <em>A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em>)) <em>&gt; A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em>)) = <em>A</em>(<em>m</em>+1<em>, l</em>+1)。

[原题](dm-5-3.md#b319)

<a id="b101"></a>

<strong>57.</strong> 由练习 56 可得 <em>A</em>(<em>i, j</em>) ≥ <em>A</em>(<em>i</em> − 1<em>, j</em>) ≥ ⋯ ≥ <em>A</em>(0<em>, j</em>) = 2<em>j</em> ≥ <em>j</em>。

[原题](dm-5-3.md#b321)

<a id="b102"></a>

<strong>59.</strong> 设 <em>P</em>(<em>n</em>) 为“<em>F</em>(<em>n</em>) 有良好定义”。因为已指定 <em>F</em>(0)，所以 <em>P</em>(0) 为真。假设对所有 <em>k &lt; n</em>，<em>P</em>(<em>k</em>) 都为真。则 <em>F</em>(<em>n</em>) 在 <em>n</em> 处有良好定义，因为 <em>F</em>(<em>n</em>) 由 <em>F</em>(0)<em>, F</em>(1), … <em>, F</em>(<em>n</em>−1) 给出。因此，对所有整数 <em>n</em>，<em>P</em>(<em>n</em>) 都为真。

[原题](dm-5-3.md#b323)

<a id="b103"></a>

<strong>61.</strong> a) <em>F</em>(1) 的值不唯一。b) 因为 <em>F</em>(0) 未定义，所以 <em>F</em>(2) 未定义。c) <em>F</em>(3) 的值不唯一，且由于 $F(\frac{4}{3})$ 没有意义，<em>F</em>(4) 未定义。d) <em>F</em>(1) 的定义有歧义，因为第二条和第三条似乎都适用。e) 无法计算 <em>F</em>(2)，因为尝试计算 <em>F</em>(2) 会得到 <em>F</em>(2) = 1+<em>F</em>(<em>F</em>(1)) = 1+<em>F</em>(2)。

[原题](dm-5-3.md#b330)

<a id="b104"></a>

<strong>63.</strong> <strong>a)</strong> 1 <strong>b)</strong> 2 <strong>c)</strong> 3 <strong>d)</strong> 3 <strong>e)</strong> 4 <strong>f)</strong> 4 <strong>g)</strong> 5

[原题](dm-5-3.md#b344)

<a id="b105"></a>

<strong>65.</strong>

$$
f^{\ast}_{0}(n)=\left\lceil \frac{n}{a}\right\rceil
$$

[原题](dm-5-3.md#b355)

<a id="b106"></a>

<strong>67.</strong> 当 $n\geq2,f^{\ast}_{2}(1)=0$ 时，$f^{\ast}_{2}(n)=$ ⌈log log <em>n</em>⌉

[原题](dm-5-3.md#b357)

<a id="b107"></a>

## [第 5.4 节](dm-5-4.md)

<a id="b108"></a>

<strong>1.</strong> 首先利用递归步骤写出 5! = 5 ⋅ 4!。然后反复使用递归步骤，写出 4! = 4 ⋅ 3!、3! = 3 ⋅ 2!, 2! = 2 ⋅ 1! 和 1! = 1 ⋅ 0!。代入 0! = 1，逐步回代，可得 1! = 1 ⋅ 1 = 1, 2! = 2 ⋅ 1! = 2 ⋅ 1 = 2, 3! = 3 ⋅ 2! = 3 ⋅ 2 = 6、4! = 4⋅3! = 4⋅6 = 24 和 5! = 5⋅4! = 5⋅24 = 120。

[原题](dm-5-4.md#b117)

<a id="b109"></a>

<strong>3.</strong> 对这个输入，算法执行 else 子句，得到 $\gcd(8, 13) = \gcd(13 \mathbin{\mathbf{mod}} 8, 8) = \gcd(5, 8)$。再次执行该子句，得到 $\gcd(5, 8) = \gcd(8 \mathbin{\mathbf{mod}} 5, 5) = \gcd(3, 5)$，然后依次得到 $\gcd(3, 5) = \gcd(5 \mathbin{\mathbf{mod}} 3, 3) = \gcd(2, 3)$ 和 $\gcd(2, 3) = \gcd(3 \mathbin{\mathbf{mod}} 2, 2) = \gcd(1, 2)$，再执行一次，得到 $\gcd(1, 2) = \gcd(2 \mathbin{\mathbf{mod}} 1, 1) = \gcd(0, 1)$。最后，为求 gcd(0, 1)，在 <em>a</em> = 0 时执行第一步，得到 gcd(0, 1) = 1。于是，算法求得 gcd(8, 13) = 1。

[原题](dm-5-4.md#b119)

<a id="b110"></a>

<strong>5.</strong> 首先，因为 <em>n</em> = 11 是奇数，执行 else 子句得到 $\mathit{mpower}(3, 11, 5) = (\mathit{mpower} (3, 5, 5)^{2} \mathbin{\mathbf{mod}} 5 \cdot  3 \mathbin{\mathbf{mod}} 5) \mathbin{\mathbf{mod}} 5$。接着再次执行 else 子句，得到 $\mathit{mpower}(3, 5, 5) = (\mathit{mpower} (3, 2, 5)^{2} \mathbin{\mathbf{mod}} 5 \cdot  3 \mathbin{\mathbf{mod}} 5) \mathbin{\mathbf{mod}} 5$。然后执行 else if 子句，得到 $\mathit{mpower}(3, 2, 5) = \mathit{mpower} (3, 1, 5)^{2} \mathbin{\mathbf{mod}} 5$。再次执行 else 子句，得到 $\mathit{mpower}(3, 1, 5) = (\mathit{mpower} (3, 0, 5)^{2} \mathbin{\mathbf{mod}} 5 \cdot  3 \mathbin{\mathbf{mod}} 5) \mathbin{\mathbf{mod}} 5$。最后执行 if 子句，得到 $\mathit{mpower}(3, 0, 5) = 1$。逐步回代，可得 $\mathit{mpower}(3, 1, 5) = (1^{2} \mathbin{\mathbf{mod}} 5 \cdot  3 \mathbin{\mathbf{mod}} 5) \mathbin{\mathbf{mod}} 5 = 3$，$\mathit{mpower} (3, 2, 5) = 3^{2} \mathbin{\mathbf{mod}} 5 = 4$，$\mathit{mpower}(3, 5, 5) = (4^{2} \mathbin{\mathbf{mod}} 5\cdot 3 \mathbin{\mathbf{mod}} 5) \mathbin{\mathbf{mod}} 5 = 3$，最后得到 $\mathit{mpower}(3, 11, 5) = (3^{2} \mathbin{\mathbf{mod}} 5 \cdot  3 \mathbin{\mathbf{mod}} 5) \mathbin{\mathbf{mod}} 5 = 2$。由此得出 $3^{11} \mathbin{\mathbf{mod}} 5 = 2$。

[原题](dm-5-4.md#b121)

<a id="b111"></a>

<strong>7.</strong>

[原题](dm-5-4.md#b123)

<a id="b112"></a>

```
procedure mult(n: positive integer, x: integer)
if n = 1 then return x
else return x + mult (n − 1, x)
```

<a id="b113"></a>

<strong>9.</strong>

[原题](dm-5-4.md#b125)

<a id="b114"></a>

```
procedure sum of odds(n: positive integer)
if n = 1 then return 1
else return sum of odds (n − 1) + 2n − 1
```

<a id="b115"></a>

<strong>11.</strong>

[原题](dm-5-4.md#b127)

<a id="b116"></a>

```
procedure smallest(a₁, … , a_{n}: integers)
if n = 1 then return a₁
else return
  min(smallest (a₁, … , a_{n}_{−1}), a_{n})
```

<a id="b117"></a>

<strong>13.</strong>

[原题](dm-5-4.md#b129)

<a id="b118"></a>

```
procedure modfactorial(n, m: positive integers)
if n = 1 then return 1
else return
  (n ⋅ modfactorial(n − 1, m)) mod m
```

<a id="b119"></a>

```

```

<a id="b120"></a>

<strong>15.</strong>

[原题](dm-5-4.md#b131)

<a id="b121"></a>

```
procedure gcd(a, b: nonnegative integers)
\{a<b assumed to hold\}
if a = 0 then return b
else if a = b − a then return a
else if a < b − a then return gcd(a, b − a)
else return gcd(b − a, a)
```

<a id="b122"></a>

<strong>17.</strong>

[原题](dm-5-4.md#b133)

<a id="b123"></a>

```
procedure multiply(x, y: nonnegative integers)
if y = 0 then return 0
else if y is even then
     return 2 ⋅ multiply (x, y∕2)
else return 2 ⋅ multiply (x, (y−1)∕2) + x
```

<a id="b124"></a>

<strong>19.</strong> 对 <em>a</em> 使用强归纳法。基础步骤：若 <em>a</em> = 0，则已知对所有 <em>b &gt;</em> 0 都有 gcd(0<em>, b</em>) = <em>b</em>，if 子句恰好给出这一结果。归纳步骤：固定 <em>k &gt;</em> 0，作出归纳假设，即当第一个参数取小于 <em>k</em> 的任意值时，算法都能正确运行。考虑输入为 (<em>k, b</em>) 的情形，其中 <em>k &lt; b</em>。因为 <em>k &gt;</em> 0，所以执行 else 子句，所得答案就是算法对输入 $(b \mathbin{\mathbf{mod}} k, k)$ 的输出。由于 $b \mathbin{\mathbf{mod}} k < k$，这对输入有效。由归纳假设，输出确为 $\gcd(b \mathbin{\mathbf{mod}} k, k)$，根据[第 4.3 节](dm-4-3.md)[引理 1](dm-4-3.md#b145)，这等于 gcd(<em>k, b</em>)。

[原题](dm-5-4.md#b135)

<a id="b125"></a>

<strong>21.</strong> 若 <em>n</em> = 1，则 <em>nx</em> = <em>x</em>，算法正确地返回 <em>x</em>。假设算法能正确算出 <em>kx</em>。为计算 (<em>k</em> + 1)<em>x</em>，算法先递归地计算 <em>k</em> + 1 − 1 = <em>k</em> 与 <em>x</em> 的乘积，再加上 <em>x</em>。由归纳假设，乘积的计算是正确的，所以返回的答案为 <em>kx</em> + <em>x</em> = (<em>k</em> + 1)<em>x</em>，结果正确。

[原题](dm-5-4.md#b137)

<a id="b126"></a>

<strong>23.</strong>

[原题](dm-5-4.md#b139)

<a id="b127"></a>

```
procedure square(n: nonnegative integer)
if n = 0 then return 0
else return square (n − 1) + 2(n − 1) + 1
```

<a id="b128"></a>

设 <em>P</em>(<em>n</em>) 为命题“该算法能正确算出 <em>n</em><sup>2</sup>”。由于 0<sup>2</sup> = 0，输入为 0 时算法能正确运行（执行 if 子句）。假设输入为 <em>k</em> 时算法能正确运行。则当输入为 <em>k</em> + 1 时，算法的输出是输入为 <em>k</em> 时的输出加上 2(<em>k</em> + 1 − 1) + 1（由 else 子句可知）。由归纳假设，输入为 <em>k</em> 时输出为 <em>k</em><sup>2</sup>，所以输入为 <em>k</em> + 1 时输出为 <em>k</em><sup>2</sup> + 2(<em>k</em> + 1 − 1) + 1 = <em>k</em><sup>2</sup> + 2<em>k</em> + 1 = (<em>k</em> + 1)<sup>2</sup>，符合要求。

<a id="b129"></a>

<strong>25.</strong> 分别为 <em>n</em> 次和 2<sup><em>n</em></sup> 次乘法

[原题](dm-5-4.md#b141)

<a id="b130"></a>

<strong>27.</strong> 分别为 <em>O</em>(log <em>n</em>) 和 <em>n</em>

[原题](dm-5-4.md#b143)

<a id="b131"></a>

<strong>29.</strong>

[原题](dm-5-4.md#b145)

<a id="b132"></a>

```
procedure a(n: nonnegative integer)
if n = 0 then return 1
else if n = 1 then return 2
else return a(n − 1) ⋅ a(n − 2)
```

<a id="b133"></a>

<strong>31.</strong> 迭代算法

[原题](dm-5-4.md#b147)

<a id="b134"></a>

<strong>33.</strong>

[原题](dm-5-4.md#b149)

<a id="b135"></a>

```
procedure iterative(n: nonnegative integer)
if n = 0 then z := 1
else if n = 1 then z := 2
else
  x := 1
  y := 2
  z := 3
  for i := 1 to n − 2
   w := x + y + z
```

<a id="b136"></a>

```
x := y
   y := z
   z := w
return z\{z is the nth term of the sequence\}
```

<a id="b137"></a>

<strong>35.</strong> 先给出递归过程，再给出迭代过程。

[原题](dm-5-4.md#b151)

<a id="b138"></a>

```
procedure r(n: nonnegative integer)
if n < 3 then return 2n + 1
else return r(n − 1) ⋅ (r(n − 2))² ⋅ (r(n − 3))³
```

<a id="b139"></a>

```
procedure i(n: nonnegative integer)
if n = 0 then z := 1
else if n = 1 then z := 3
else
  x := 1
  y := 3
  z := 5
  for i := 1 to n − 2
   w := z ⋅ y² ⋅ x³
   x := y
   y := z
   z := w
return z\{z is the nth term of the sequence\}
```

<a id="b140"></a>

迭代版本的效率更高。

<a id="b141"></a>

<strong>37.</strong>

[原题](dm-5-4.md#b153)

<a id="b142"></a>

```
procedure reverse(w: bit string)
n := length(w)
if n ≤ 1 then return w
else return
  substr(w, n, n)reverse (substr (w, 1, n − 1))
{substr(w, a, b) is the substring of w consisting of
   the symbols in the ath through bth positions}
```

<a id="b143"></a>

<strong>39.</strong> 该过程正确地给出 𝜆 的反转串 𝜆（基础步骤）。由于一个串的反转串由它的最后一个字符接上前 <em>n</em> − 1 个字符组成的串的反转串而成（见[第 5.3 节](dm-5-3.md)[练习 37](dm-5-3.md#b282)），由归纳假设可知，当 <em>n &gt;</em> 0 时，算法也能正确运行。

[原题](dm-5-4.md#b155)

<a id="b144"></a>

<strong>41.</strong> 该算法实现了[第 5.1 节](dm-5-1.md)[例 14](dm-5-1.md#b233) 的思路。若 <em>n</em> = 1（基础步骤），则放置一个直角三连块，使其缺口正对 2 × 2 棋盘上缺少的那一格。若 <em>n &gt;</em> 1，则把棋盘分成四个大小均为 2<sup><em>n</em></sup><sup>−1</sup> ×2<sup><em>n</em></sup><sup>−1</sup> 的小棋盘，确定缺格在哪个小棋盘上，在大棋盘中央放置一个直角三连块，使其缺口位于有缺格的小棋盘内（见[第 5.1 节](dm-5-1.md)[图 7](dm-5-1.md#b244)），然后递归调用算法四次，对每个 2<sup><em>n</em></sup><sup>−1</sup> × 2<sup><em>n</em></sup><sup>−1</sup> 的小棋盘各调用一次。每个小棋盘都恰好缺一格（这一格或者原本就缺少，或者已被中央的三连块覆盖）。

[原题](dm-5-4.md#b157)

<a id="b145"></a>

<strong>43.</strong>

[原题](dm-5-4.md#b159)

<a id="b146"></a>

```
procedure A(m, n: nonnegative integers)
if m = 0 then return 2n
else if n = 0 then return 0
else if n = 1 then return 2
else return A(m − 1, A(m, n − 1))
```

<a id="b147"></a>

<strong>45.</strong>

[原题](dm-5-4.md#b161)

<a id="b148"></a>

![Solution · PDF 1029](../../assets/dm/p1029-fig01.svg)

<a id="b149"></a>

<strong>47.</strong> 令两个列表分别为 1, 2, … <em>, m</em> − 1<em>, m</em> + <em>n</em> − 1 和 <em>m, m</em> + 1, … <em>, m</em> + <em>n</em> − 2<em>, m</em> + <em>n</em>。

[原题](dm-5-4.md#b166)

<a id="b150"></a>

<strong>49.</strong> 若 <em>n</em> = 1，则算法不做任何操作，这是正确的，因为只有一个元素的列表已经有序。假设从 <em>n</em> = 1 到 <em>n</em> = <em>k</em>，算法都能正确运行。若 <em>n</em> = <em>k</em> + 1，则将列表分成 <em>L</em><sub>1</sub> 和 <em>L</em><sub>2</sub> 两个子列表。由归纳假设，mergesort 能正确地对每个子列表排序。此外，merge 能正确地将两个有序列表合并成一个有序列表，因为每次比较都会把 <em>L</em><sub>1</sub> ∪<em>L</em><sub>2</sub> 中尚未放入 <em>L</em> 的最小元素放入其中。

[原题](dm-5-4.md#b172)

<a id="b151"></a>

<strong>51.</strong>

$$
O(n)
$$

[原题](dm-5-4.md#b175)

<a id="b152"></a>

<strong>53.</strong> 6

[原题](dm-5-4.md#b177)

<a id="b153"></a>

<strong>55.</strong>

$$
O(n^{2})
$$

[原题](dm-5-4.md#b179)

<a id="b154"></a>

## [第 5.5 节](dm-5-5.md)

<a id="b155"></a>

<strong>1.</strong> 假设 <em>x</em> = 0。该程序段先将值 1 赋给 <em>y</em>，再将值 <em>x</em> + <em>y</em> = 0 + 1 = 1 赋给 <em>z</em>。

[原题](dm-5-5.md#b71)

<a id="b156"></a>

<strong>3.</strong> 假设 <em>y</em> = 3。该程序段先将值 2 赋给 <em>x</em>，再将值 <em>x</em> + <em>y</em> = 2 + 3 = 5 赋给 <em>z</em>。由于 <em>y</em> = 3 <em>&gt;</em> 0，接着又将值 <em>z</em> + 1 = 5 + 1 = 6 赋给 <em>z</em>。

[原题](dm-5-5.md#b73)

<a id="b157"></a>

<strong>5.</strong>

[原题](dm-5-5.md#b75)

<a id="b158"></a>

$$
\quad \begin{array}{l}(p\land \text{条件}1)\{S_1\}q\\(p\land\neg \text{条件}1\land \text{条件}2)\{S_2\}q\\\quad\vdots\\(p\land\neg \text{条件}1\land\neg \text{条件}2\\\qquad\qquad\cdots\land\neg \text{条件}(n-1))\{S_n\}q\\\hline\mathllap{\therefore\,}p\{\textbf{若}\ \text{条件}1\ \textbf{则}\ S_1;\\\quad\textbf{否则若}\ \text{条件}2\ \textbf{则}\ S_2;\ldots;\ \textbf{否则}\ S_n\}q\end{array}
$$

<a id="b159"></a>

<strong>7.</strong> 下面证明 <em>p</em> =“power = <em>x</em><sup><em>i</em></sup><sup>−1</sup> 且 <em>i</em> ≤ <em>n</em> + 1”是循环不变式。注意，<em>p</em> 最初为真，因为循环开始前 <em>i</em> = 1 且 power = 1 = <em>x</em><sup>0</sup> = <em>x</em><sup>1−1</sup>。接下来必须证明，若某次执行循环体后 <em>p</em> 为真且 <em>i</em> ≤ <em>n</em>，则再执行一次后 <em>p</em> 仍为真。循环体将 <em>i</em> 加 1。因此，由于本次执行前 <em>i</em> ≤ <em>n</em>，执行后就有 <em>i</em> ≤ <em>n</em> + 1。循环体还将 power⋅<em>x</em> 赋给 power。由归纳假设可知，赋给 power 的值为 <em>x</em><sup><em>i</em></sup><sup>−1</sup> ⋅ <em>x</em> = <em>x</em><sup><em>i</em></sup>。因此，<em>p</em> 仍为真。此外，循环执行 <em>n</em> 次后终止，此时 <em>i</em> = <em>n</em> + 1，因为在进入循环之前，<em>i</em> 被赋值为 1，此后每次循环加 1，循环在 <em>i &gt; n</em> 时终止。所以，循环终止时 power = <em>x</em><sup><em>n</em></sup>，符合要求。

[原题](dm-5-5.md#b78)

<a id="b160"></a>

<strong>9.</strong> 设 <em>p</em> 为“<em>m</em> 和 <em>n</em> 都是整数”。若条件 <em>n &lt;</em> 0 为真，则执行 <em>S</em><sub>1</sub> 后有 <em>a</em> = −<em>n</em> = |<em>n</em>|。若条件 <em>n &lt;</em> 0 为假，则执行 <em>S</em><sub>1</sub> 后有 <em>a</em> = <em>n</em> = |<em>n</em>|。因此，<em>p</em>{<em>S</em><sub>1</sub>}<em>q</em> 为真，其中 <em>q</em> 为 <em>p</em> ∧ (<em>a</em> = |<em>n</em>|)。由于 <em>S</em><sub>2</sub> 将 0 赋给 <em>k</em> 和 <em>x</em>，显然 <em>q</em>{<em>S</em><sub>2</sub>}<em>r</em> 为真，其中 <em>r</em> 为 <em>q</em> ∧ (<em>k</em> = 0) ∧ (<em>x</em> = 0)。假设 <em>r</em> 为真。设 <em>P</em>(<em>k</em>) 为“<em>x</em> = <em>mk</em> 且 <em>k</em> ≤ <em>a</em>”。可以证明 <em>P</em>(<em>k</em>) 是 <em>S</em><sub>3</sub> 中循环的循环不变式。因为进入循环前 <em>x</em> = 0 = <em>m</em> ⋅ 0 且 0 ≤ <em>a</em>，所以 <em>P</em>(0) 为真。现在假设 <em>P</em>(<em>k</em>) 为真且 <em>k &lt; a</em>。则 <em>P</em>(<em>k</em> + 1) 为真，因为赋给 <em>x</em> 的值为 <em>x</em> + <em>m</em> = <em>mk</em> + <em>m</em> = <em>m</em>(<em>k</em> + 1)。当 <em>k</em> = <em>a</em> 时循环终止，此时 <em>x</em> = <em>ma</em>。因此，<em>r</em>{<em>S</em><sub>3</sub>}<em>s</em> 为真，其中 <em>s</em> 为“<em>a</em> = |<em>n</em>| 且 <em>x</em> = <em>ma</em>”。现在假设 <em>s</em> 为真。若 <em>n &lt;</em> 0，则 <em>a</em> = −<em>n</em>，所以 <em>x</em> = −<em>mn</em>。此时 <em>S</em><sub>4</sub> 将 −<em>x</em> = <em>mn</em> 赋给 product。若 <em>n &gt;</em> 0，则 <em>x</em> = <em>ma</em> = <em>mn</em>，所以 <em>S</em><sub>4</sub> 将 <em>mn</em> 赋给 product。因此，<em>s</em>{<em>S</em><sub>4</sub>}<em>t</em> 为真。

[原题](dm-5-5.md#b80)

<a id="b161"></a>

<strong>11.</strong> 假设初始断言 <em>p</em> 为真。由于 <em>p</em>{<em>S</em>}<em>q</em><sub>0</sub> 为真，程序段 <em>S</em> 执行后 <em>q</em><sub>0</sub> 为真。又因为 <em>q</em><sub>0</sub> → <em>q</em><sub>1</sub> 为真，可知 <em>S</em> 执行后 <em>q</em><sub>1</sub> 也为真。因此 <em>p</em>{<em>S</em>}<em>q</em><sub>1</sub> 为真。

[原题](dm-5-5.md#b82)

<a id="b162"></a>

<strong>13.</strong> 我们用命题 <em>p</em>，即“gcd(<em>a, b</em>) = gcd(<em>x, y</em>) 且 <em>y</em> ≥ 0”，作为循环不变式。注意，进入循环前 <em>p</em> 为真，因为由初始断言可知，此时 <em>x</em> = <em>a</em>, <em>y</em> = <em>b</em>，且 <em>y</em> 是正整数。现在假设 <em>p</em> 为真且 <em>y &gt;</em> 0，则循环会再执行一次。在循环体内，<em>x</em> 和 <em>y</em> 分别被替换为 <em>y</em> 和 <em>x</em> <strong>mod</strong> <em>y</em>。由[第 4.3 节](dm-4-3.md)[引理 1](dm-4-3.md#b145)，gcd(<em>x, y</em>) = gcd(<em>y, x</em> <strong>mod</strong> <em>y</em>)。因此，执行循环体后 gcd(<em>x, y</em>) 的值与执行前相同。此外，由于 <em>y</em> 是余数，它至少为 0。因此 <em>p</em> 仍为真，故它是循环不变式。再者，若循环终止，则 <em>y</em> = 0。此时有 gcd(<em>x, y</em>) = <em>x</em>，即最终断言成立。因此，程序输出的 <em>x</em> 正是正确计算出的 gcd(<em>a, b</em>)。最后，可以证明循环必定终止，因为每次迭代都使 <em>y</em> 的值至少减少 1。因此循环至多迭代 <em>b</em> 次。

[原题](dm-5-5.md#b84)

<a id="b163"></a>

## 补充练习

<a id="b164"></a>

<strong>1.</strong> 设 <em>P</em>(<em>n</em>) 表示这个等式成立。基础步骤 <em>P</em>(1) 断言 2∕3 = 1 − (1∕3<sup>1</sup>)，这是真的。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真。则由归纳假设得 2∕3 + 2∕9 + 2∕27 + ⋯ + 2∕3<sup><em>n</em></sup> + 2∕3<sup><em>n</em></sup><sup>+1</sup> = 1 − 1∕3<sup><em>n</em></sup> + 2∕3<sup><em>n</em></sup><sup>+1</sup>，而这又等于 1 − 1∕3<sup><em>n</em></sup><sup>+1</sup>，正如所要证明的。

> 校注　第 5 章补充练习 1 的归纳假设写作 P(k)，后面的等式却沿用 n。应统一下标。若采用 P(k)，就把前 k 项的和写成 1 − 1/3ᵏ，再加上第 k + 1 项 2/3ᵏ⁺¹。

[原题](dm-5-review.md#b53)

<a id="b165"></a>

<strong>3.</strong> 设 <em>P</em>(<em>n</em>) 为“1⋅1+2⋅2+⋯+<em>n</em>⋅2<sup><em>n</em></sup><sup>−1</sup> = (<em>n</em>−1)2<sup><em>n</em></sup> +1”。基础步骤 由于 1⋅1 = 1 = (1−1)2<sup>1</sup> +1，<em>P</em>(1) 为真。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真。则 1⋅1+2⋅2+⋯+<em>k</em> ⋅2<sup><em>k</em></sup><sup>−1</sup> +(<em>k</em> +1)⋅2<sup><em>k</em></sup> = (<em>k</em> − 1)2<sup><em>k</em></sup> + 1 + (<em>k</em> + 1)2<sup><em>k</em></sup> = 2<em>k</em> ⋅ 2<sup><em>k</em></sup> + 1 = \[(<em>k</em> + 1) − 1\]2<sup><em>k</em></sup><sup>+1</sup> + 1。

[原题](dm-5-review.md#b55)

<a id="b166"></a>

<strong>5.</strong> 设 <em>P</em>(<em>n</em>) 为“1∕(1⋅4)+⋯+1∕\[(3<em>n</em>−2)(3<em>n</em>+1)\] = <em>n</em>∕(3<em>n</em>+1)”。基础步骤 由于 1∕(1 ⋅ 4) = 1∕4，<em>P</em>(1) 为真。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真。则 1∕(1 ⋅ 4) + ⋯ + 1∕\[(3<em>k</em> − 2)(3<em>k</em> + 1)\] + 1∕\[(3<em>k</em> + 1)(3<em>k</em> + 4)\] = <em>k</em>∕(3<em>k</em> + 1) +1∕\[(3<em>k</em> + 1)(3<em>k</em> + 4)\] = \[<em>k</em>(3<em>k</em> + 4) + 1\]∕\[(3<em>k</em> + 1)(3<em>k</em> + 4)\] = \[(3<em>k</em> + 1)(<em>k</em> + 1)\]∕\[(3<em>k</em> + 1)(3<em>k</em> + 4)\] = (<em>k</em> + 1)∕(3<em>k</em> + 4)。

[原题](dm-5-review.md#b59)

<a id="b167"></a>

<strong>7.</strong> 设 <em>P</em>(<em>n</em>) 为“2<sup><em>n</em></sup> <em>&gt; n</em><sup>3</sup>”。基础步骤 由于 1024 <em>&gt;</em> 1000，<em>P</em>(10) 为真。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真。则 (<em>k</em> + 1)<sup>3</sup> = <em>k</em><sup>3</sup> + 3<em>k</em><sup>2</sup> + 3<em>k</em> + 1 ≤ <em>k</em><sup>3</sup> + 9<em>k</em><sup>2</sup> ≤ <em>k</em><sup>3</sup> + <em>k</em><sup>3</sup> = 2<em>k</em><sup>3</sup> <em>&lt;</em> 2 ⋅ 2<sup><em>k</em></sup> = 2<sup><em>k</em></sup><sup>+1</sup>。

[原题](dm-5-review.md#b63)

<a id="b168"></a>

<strong>9.</strong> 设 <em>P</em>(<em>n</em>) 为“<em>a</em> − <em>b</em> 是 <em>a</em><sup><em>n</em></sup> − <em>b</em><sup><em>n</em></sup> 的因子”。基础步骤 <em>P</em>(1) 显然为真。假设 <em>P</em>(<em>k</em>) 为真。则 <em>a</em><sup><em>k</em></sup><sup>+1</sup> − <em>b</em><sup><em>k</em></sup><sup>+1</sup> = <em>a</em><sup><em>k</em></sup><sup>+1</sup> − <em>ab</em><sup><em>k</em></sup> + <em>ab</em><sup><em>k</em></sup> − <em>b</em><sup><em>k</em></sup><sup>+1</sup> = <em>a</em>(<em>a</em><sup><em>k</em></sup> − <em>b</em><sup><em>k</em></sup>) + <em>b</em><sup><em>k</em></sup>(<em>a</em> − <em>b</em>)。由于 <em>a</em> − <em>b</em> 是 <em>a</em><sup><em>k</em></sup> − <em>b</em><sup><em>k</em></sup> 的因子，且 <em>a</em> − <em>b</em> 是 <em>a</em> − <em>b</em> 的因子，故 <em>a</em> − <em>b</em> 是 <em>a</em><sup><em>k</em></sup><sup>+1</sup> − <em>b</em><sup><em>k</em></sup><sup>+1</sup> 的因子。

[原题](dm-5-review.md#b65)

<a id="b169"></a>

<strong>11.</strong> 基础步骤 取 <em>n</em> = 1, 6<sup><em>n</em></sup><sup>+1</sup> + 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 36 + 7 = 43。归纳步骤 作归纳假设，设 43 整除 6<sup><em>n</em></sup><sup>+1</sup> +7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>。要证明 43 整除 6<sup><em>n</em></sup><sup>+2</sup> +7<sup>2</sup><sup><em>n</em></sup><sup>+1</sup>。有 6<sup><em>n</em></sup><sup>+2</sup> + 7<sup>2</sup><sup><em>n</em></sup><sup>+1</sup> = 6 ⋅ 6<sup><em>n</em></sup><sup>+1</sup> + 49 ⋅ 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 6 ⋅ 6<sup><em>n</em></sup><sup>+1</sup> + 6 ⋅ 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> + 43 ⋅ 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 6(6<sup><em>n</em></sup><sup>+1</sup> + 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>) + 43 ⋅ 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>。由归纳假设，第一项能被 43 整除，而第二项也能被 43 整除，所以它们的和能被 43 整除。

[原题](dm-5-review.md#b67)

<a id="b170"></a>

<strong>13.</strong> 设 <em>P</em>(<em>n</em>) 为“<em>a</em>+(<em>a</em>+<em>d</em>)+⋯+(<em>a</em>+<em>nd</em>) = (<em>n</em>+1)(2<em>a</em>+<em>nd</em>)∕2”。基础步骤 由于 <em>a</em> + (<em>a</em> + <em>d</em>) = 2<em>a</em> + <em>d</em> = 2(2<em>a</em> + <em>d</em>)∕2，<em>P</em>(1) 为真。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真。则 <em>a</em> + (<em>a</em> + <em>d</em>) + ⋯ + (<em>a</em> + <em>kd</em>) + \[<em>a</em> + (<em>k</em> + 1)<em>d</em>\] = ($k+1)(2a+kd)/2+a+(k+1)d=\frac12(2ak+2a+k^2d+$ $kd+2a+2kd+2d)=\frac12(2ak+4a+k^2d+3kd+2d)=\frac12(k+$ 2)\[2<em>a</em> + (<em>k</em> + 1)<em>d</em>\]。

[原题](dm-5-review.md#b69)

<a id="b171"></a>

<strong>15.</strong> 基础步骤 当 <em>n</em> = 1 时等式成立，因为 5∕6 = 10∕12。归纳步骤 假设等式在 <em>n</em> = <em>k</em> 时成立，考虑 <em>n</em> = <em>k</em>+1 的情形。则 $\sum^{k+1}_{i=1}\frac{i+4}{i(i+1)(i+2)}=$ $\sum\nolimits_{i=1}^{k}\frac{i+4}{i(i+1)(i+2)}+\frac{k+5}{(k+1)(k+2)(k+3)}=\frac{k(3k+7)}{2(k+1)(k+2)}+\frac{k+5}{(k+1)(k+2)(k+3)}$（由归纳假设）$=\frac1{(k+1)(k+2)}\cdot\left(\frac{k(3k+7)}2+\frac{k+5}{k+3}\right)=$ $\frac1{2(k+1)(k+2)(k+3)}\cdot[k(3k+7)(k+3)+2(k+5)]=\frac1{2(k+1)(k+2)(k+3)}\cdot$ $(3k^3+16k^2+23k+10)=\frac1{2(k+1)(k+2)(k+3)}\cdot(3k+10)(k+1)^2=$ $\frac1{2(k+2)(k+3)}\cdot(3k+10)(k+1)=\frac{(k+1)(3(k+1)+7)}{2((k+1)+1)((k+1)+2)}$，正如所要证明的。

[原题](dm-5-review.md#b74)

<a id="b172"></a>

<strong>17.</strong> 基础步骤 当 <em>n</em> = 1 时，命题成立，因为由乘积求导法则，<em>g</em>(<em>x</em>) = <em>xe</em><sup><em>x</em></sup> 的导数为 <em>x</em> ⋅ <em>e</em><sup><em>x</em></sup> + <em>e</em><sup><em>x</em></sup> = (<em>x</em> + 1)<em>e</em><sup><em>x</em></sup>。归纳步骤 假设命题在 <em>n</em> = <em>k</em> 时成立，即第 <em>k</em> 阶导数为 <em>g</em><sup>(</sup><sup><em>k</em></sup><sup>)</sup> = (<em>x</em> + <em>k</em>)<em>e</em><sup><em>x</em></sup>。利用乘积求导法则再求一次导数，得到第 (<em>k</em> + 1) 阶导数 <em>g</em><sup>(</sup><sup><em>k</em></sup><sup>+1)</sup> = (<em>x</em> + <em>k</em>)<em>e</em><sup><em>x</em></sup> + <em>e</em><sup><em>x</em></sup> = \[<em>x</em> + (<em>k</em> + 1)\]<em>e</em><sup><em>x</em></sup>，正如所要证明的。

[原题](dm-5-review.md#b77)

<a id="b173"></a>

<strong>19.</strong> 我们用强归纳法证明，当 <em>n</em> ≡ 0 (mod 3) 时 <em>f</em><sub><em>n</em></sub> 为偶数，否则为奇数。基础步骤 结论成立，因为 <em>f</em><sub>0</sub> = 0 是偶数，<em>f</em><sub>1</sub> = 1 是奇数。归纳步骤 假设对所有满足 <em>j</em> ≤ <em>k</em> 的下标，当 <em>j</em> ≡ 0 (mod 3) 时 <em>f</em><sub><em>j</em></sub> 为偶数，否则为奇数。现在假设 <em>k</em> + 1 ≡ 0 (mod 3)。由于 <em>f</em><sub><em>k</em></sub> 和 <em>f</em><sub><em>k</em></sub><sub>−1</sub> 均为奇数，故 <em>f</em><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>k</em></sub> + <em>f</em><sub><em>k</em></sub><sub>−1</sub> 为偶数。若 <em>k</em> + 1 ≡ 1 (mod 3)，则 <em>f</em><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>k</em></sub> + <em>f</em><sub><em>k</em></sub><sub>−1</sub> 为奇数，因为 <em>f</em><sub><em>k</em></sub> 是偶数，<em>f</em><sub><em>k</em></sub><sub>−1</sub> 是奇数。最后，若 <em>k</em> + 1 ≡ 2 (mod 3)，则 <em>f</em><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>k</em></sub> + <em>f</em><sub><em>k</em></sub><sub>−1</sub> 为奇数，因为 <em>f</em><sub><em>k</em></sub> 是奇数，<em>f</em><sub><em>k</em></sub><sub>−1</sub> 是偶数。

[原题](dm-5-review.md#b79)

<a id="b174"></a>

<strong>21.</strong> 设 <em>P</em>(<em>n</em>) 为命题“对每个非负整数 <em>k</em> 都有 <em>f</em><sub><em>k</em></sub><em>f</em><sub><em>n</em></sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>n</em></sub><sub>+1</sub> = <em>f</em><sub><em>n</em></sub><sub>+</sub><sub><em>k</em></sub><sub>+1</sub>”。基础步骤 要证明 <em>P</em>(0) 和 <em>P</em>(1) 都成立。由于 <em>f</em><sub><em>k</em></sub><em>f</em><sub>0</sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub>1</sub> = <em>f</em><sub><em>k</em></sub><sub>+1</sub> ⋅ 0 + <em>f</em><sub><em>k</em></sub><sub>+1</sub> ⋅ 1 = <em>f</em><sub>1</sub>，<em>P</em>(0) 为真。又因为 <em>f</em><sub><em>k</em></sub><em>f</em><sub>1</sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub>2</sub> = <em>f</em><sub><em>k</em></sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>k</em></sub><sub>+2</sub>，所以 <em>P</em>(1) 为真。归纳步骤 现在假设 <em>P</em>(<em>j</em>) 成立。则由归纳假设和斐波那契数的递归定义可得 <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>j</em></sub><sub>+1</sub> + <em>f</em><sub><em>k</em></sub><sub>+2</sub><em>f</em><sub><em>j</em></sub><sub>+2</sub> = <em>f</em><sub><em>k</em></sub>(<em>f</em><sub><em>j</em></sub><sub>−1</sub> + <em>f</em><sub><em>j</em></sub>) + <em>f</em><sub><em>k</em></sub><sub>+1</sub>(<em>f</em><sub><em>j</em></sub> + <em>f</em><sub><em>j</em></sub><sub>+1</sub>) = (<em>f</em><sub><em>k</em></sub><em>f</em><sub><em>j</em></sub><sub>−1</sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>j</em></sub>) + (<em>f</em><sub><em>k</em></sub><em>f</em><sub><em>j</em></sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>j</em></sub><sub>+1</sub>) = <em>f</em><sub><em>j</em></sub><sub>−1+</sub><sub><em>k</em></sub><sub>+1</sub> + <em>f</em><sub><em>j</em></sub><sub>+</sub><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>j</em></sub><sub>+</sub><sub><em>k</em></sub><sub>+2</sub>。这就表明 <em>P</em>(<em>j</em> + 1) 为真。

> 校注　第 5 章补充练习 21 中，验证 P(0) 的等式应为 fₖf₀ + fₖ₊₁f₁ = fₖ·0 + fₖ₊₁·1 = fₖ₊₁。归纳步骤首式的左边应为 fₖfⱼ₊₁ + fₖ₊₁fⱼ₊₂。右边分成的两组分别用到 P(j − 1) 和 P(j)，因此须同时假设这两式成立。

[原题](dm-5-review.md#b81)

<a id="b175"></a>

<strong>23.</strong> 设 <em>P</em>(<em>n</em>) 为命题 $l^{2}_{0}+l^{2}_{1}+\cdots+l^{2}_{n}=l_{n}l_{n+1}+2$。基础步骤 <em>P</em>(0) 和 <em>P</em>(1) 均成立，因为 $l^{2}_{0}=2^{2}=2\cdot1+2=l_{0}l_{1}+2$ 且 $l^{2}_{0}+l^{2}_{1}$ = 2<sup>2</sup> + 1<sup>2</sup> = 1 ⋅ 3 + 2 = <em>l</em><sub>1</sub><em>l</em><sub>3</sub> + 2。归纳步骤 假设 <em>P</em>(<em>k</em>) 成立。则由归纳假设有 $l_0^2+l_1^2+\cdots+l_k^2+l_{k+1}^2=l_kl_{k+1}+2+l_{k+1}^2=$ <em>l</em><sub><em>k</em></sub><sub>+1</sub>(<em>l</em><sub><em>k</em></sub> +<em>l</em><sub><em>k</em></sub><sub>+1</sub>)+2 = <em>l</em><sub><em>k</em></sub><sub>+1</sub><em>l</em><sub><em>k</em></sub><sub>+2</sub> +2。这就表明 <em>P</em>(<em>k</em>+1) 成立。

> 校注　第 23 题验证 P(1) 时，末项应为 l₁l₂ + 2。由卢卡斯数的递推式，l₂ = 3，l₃ = 4。

[原题](dm-5-review.md#b84)

<a id="b176"></a>

<strong>25.</strong> 设 <em>P</em>(<em>n</em>) 表示该恒等式对整数 <em>n</em> 成立。基础步骤 <em>P</em>(1) 显然为真。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真。则 cos((<em>k</em> + 1)<em>x</em>) + <em>i</em> sin((<em>k</em> + 1)<em>x</em>) = cos(<em>kx</em> + <em>x</em>) + <em>i</em> sin(<em>kx</em> + <em>x</em>) = cos <em>kx</em> cos <em>x</em> − sin <em>kx</em> sin <em>x</em> + <em>i</em>(sin <em>kx</em> cos <em>x</em> + cos <em>kx</em> sin <em>x</em>) = cos <em>x</em>(cos <em>kx</em> + <em>i</em> sin <em>kx</em>)(cos <em>x</em> + <em>i</em> sin <em>x</em>) = (cos <em>x</em>+<em>i</em> sin <em>x</em>)<sup><em>k</em></sup>(cos <em>x</em>+<em>i</em> sin <em>x</em>) = (cos <em>x</em>+<em>i</em> sin <em>x</em>)<sup><em>k</em></sup><sup>+1</sup>。由此得 <em>P</em>(<em>k</em>+1) 为真。

> 校注　第 25 题展开三角函数后，两个括号前多印了一个 cos x。合并同类项可直接得到 (cos kx + i sin kx)(cos x + i sin x)。

[原题](dm-5-review.md#b86)

<a id="b177"></a>

<strong>27.</strong> 将右边改写为 2<sup><em>n</em></sup><sup>+1</sup>(<em>n</em><sup>2</sup> −2<em>n</em>+3)−6。当 <em>n</em> = 1 时，有 2 = 4⋅2−6。假设等式在 <em>n</em> = <em>k</em> 时成立，考虑 <em>n</em> = <em>k</em> + 1 的情形。则 $\sum\nolimits_{j=1}^{k+1}j^2 2^j=\sum\nolimits_{j=1}^{k}j^2 2^j+(k+1)^2 2^{k+1}=2^{k+1}(k^2-$ 2<em>k</em> + 3) − 6 + (<em>k</em><sup>2</sup> + 2<em>k</em> + 1)2<sup><em>k</em></sup><sup>+1</sup>（由归纳假设）= 2<sup><em>k</em></sup><sup>+1</sup>(2<em>k</em><sup>2</sup> + 4) − 6 = 2<sup><em>k</em></sup><sup>+2</sup>(<em>k</em><sup>2</sup> + 2) − 6 = 2<sup><em>k</em></sup><sup>+2</sup>\[(<em>k</em> + 1)<sup>2</sup> − 2(<em>k</em> + 1) + 3\] − 6。

[原题](dm-5-review.md#b88)

<a id="b178"></a>

<strong>29.</strong> 设 <em>P</em>(<em>n</em>) 表示这个等式成立。基础步骤 在 <em>P</em>(2) 中，两边都化简为 1∕3。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真。则由归纳假设有 $\sum\nolimits_{j=1}^{k+1}1/(j^2-1)=\left(\sum\nolimits_{j=1}^{k}1/(j^2-1)\right)+1/[(k+$ 1)<sup>2</sup> − 1\] = (<em>k</em> − 1)(3<em>k</em> + 2)∕\[4<em>k</em>(<em>k</em> + 1)\] + 1∕\[(<em>k</em> + 1)<sup>2</sup> − 1\]。化简得 (<em>k</em> − 1)(3<em>k</em> + 2)∕\[4<em>k</em>(<em>k</em>+1)\]+1∕(<em>k</em><sup>2</sup> +2<em>k</em>) = (3<em>k</em><sup>3</sup> +5<em>k</em><sup>2</sup>)∕\[4<em>k</em>(<em>k</em>+1)(<em>k</em>+2)\] = {\[(<em>k</em> +1)−1\]\[3(<em>k</em> +1)+2\]}∕\[4(<em>k</em> +1)(<em>k</em> +2)\]，这正是 <em>P</em>(<em>k</em> + 1) 所断言的。

> 校注　第 5 章补充练习 29 归纳步骤中的两个求和下限均应为 j = 2，与题干一致。若从 j = 1 开始，第一项的分母 j² − 1 就为 0。

[原题](dm-5-review.md#b93)

<a id="b179"></a>

<strong>31.</strong> 设 <em>P</em>(<em>n</em>) 为断言“至少需要 <em>n</em> + 1 条直线才能覆盖给定三角形区域内的所有格点”。基础步骤 <em>P</em>(0) 为真，因为至少需要一条直线才能覆盖 (0, 0) 这一个点。归纳步骤 作归纳假设，设至少需要 <em>k</em> +1 条直线才能覆盖满足 <em>x</em> ≥ 0, <em>y</em> ≥ 0 和 <em>x</em> + <em>y</em> ≤ <em>k</em> 的格点。考虑由 <em>x</em> ≥ 0, <em>y</em> ≥ 0 和 <em>x</em> + <em>y</em> ≤ <em>k</em> + 1 确定的三角形格点集。用反证法，假设 <em>k</em> + 1 条直线能覆盖这个集合。那么这些直线必须覆盖直线 <em>x</em> + <em>y</em> = <em>k</em> + 1 上的 <em>k</em> + 2 个点。但是，只有直线 <em>x</em> + <em>y</em> = <em>k</em> + 1 本身能覆盖其中一个以上的点，因为两条不同的直线至多相交于一点。根据归纳假设，要覆盖三角形内不在这条直线上的格点，需要 <em>k</em> + 1 条直线，而其中每条直线至多只能覆盖这条直线上的一个点，因而至少有一个点未被覆盖。所以，假设 <em>k</em> + 1 条直线能覆盖较大的格点集是错误的。证毕。

[原题](dm-5-review.md#b96)

<a id="b180"></a>

<strong>33.</strong> 设 <em>P</em>(<em>n</em>) 为 <strong>B</strong><sup><em>k</em></sup> = <strong>MA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup>。基础步骤 这是已知条件的一部分。归纳步骤 设归纳假设成立。则 <strong>B</strong><sup><em>k</em></sup><sup>+1</sup> = <strong>BB</strong><sup><em>k</em></sup> = <strong>MAM</strong><sup>−1</sup><strong>B</strong><sup><em>k</em></sup> = <strong>MAM</strong><sup>−1</sup><strong>MA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup>（由归纳假设）= <strong>MAIA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup> = <strong>MAA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup> = <strong>MA</strong><sup><em>k</em></sup><sup>+1</sup><strong>M</strong><sup>−1</sup>。

> 校注　第 5 章补充练习 33 中，n 是矩阵的阶数，归纳变量是指数 k。开头应写成“设 P(k) 为 Bᵏ = MAᵏM⁻¹”，与后面从 k 到 k + 1 的推导一致。

[原题](dm-5-review.md#b100)

<a id="b181"></a>

<strong>35.</strong> 我们用数学归纳法证明一个更强的命题。对每个 <em>n</em> ≥ 3，都能将 <em>n</em>! 写成它的 <em>n</em> 个不同正因子的和，其中一个因子是 1。也就是说，可以写成 <em>n</em>! = <em>a</em><sub>1</sub> +<em>a</em><sub>2</sub> +⋯+<em>a</em><sub><em>n</em></sub>，其中每个 <em>a</em><sub><em>i</em></sub> 都是 <em>n</em>! 的因子，各因子按严格递减的顺序排列，且 <em>a</em><sub><em>n</em></sub> = 1。基础步骤 3! = 3 + 2 + 1。归纳步骤 假设能将 <em>k</em>! 写成所要求的和式，设为 <em>k</em>! = <em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + ⋯ + <em>a</em><sub><em>k</em></sub>，其中每个 <em>a</em><sub><em>i</em></sub> 都是 <em>n</em>! 的因子，各因子按严格递减的顺序排列，且 <em>a</em><sub><em>n</em></sub> = 1。考虑 (<em>k</em> + 1)!。我们有 (<em>k</em> + 1)! = (<em>k</em> + 1)<em>k</em>! = (<em>k</em> + 1)(<em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + ⋯ + <em>a</em><sub><em>k</em></sub>) = (<em>k</em> + 1)<em>a</em><sub>1</sub> + (<em>k</em> + 1)<em>a</em><sub>2</sub> + ⋯ + (<em>k</em> + 1)<em>a</em><sub><em>k</em></sub> = (<em>k</em> + 1)<em>a</em><sub>1</sub> + (<em>k</em> + 1)<em>a</em><sub>2</sub> + ⋯ + <em>k</em> ⋅ <em>a</em><sub><em>k</em></sub> + <em>a</em><sub><em>k</em></sub>。由于每个 <em>a</em><sub><em>i</em></sub> 都是 <em>k</em>! 的因子，故每个 (<em>k</em> + 1)<em>a</em><sub><em>i</em></sub> 都是 (<em>k</em> + 1)! 的因子。此外，<em>k</em> ⋅ <em>a</em><sub><em>k</em></sub> = <em>k</em>，它是 (<em>k</em> + 1)! 的因子，而 <em>a</em><sub><em>k</em></sub> = 1，所以新和式的最后一项仍为 1。（还要注意，各项仍按严格递减的顺序排列。）这样就把 (<em>k</em> + 1)! 写成了所要求的形式。

> 校注　第 5 章补充练习 35 的归纳假设中，写出 k! = a₁ + ⋯ + aₖ 后，应要求每个 aᵢ 都是 k! 的因子且 aₖ = 1。原页在这两处仍写 n! 和 aₙ。

[原题](dm-5-review.md#b102)

<a id="b182"></a>

<strong>37.</strong> 当 <em>n</em> = 1 时，命题空真。假设命题在 <em>n</em> = <em>k</em> 时成立。考虑 <em>k</em> + 1 个人排成一队，队首是女性，队尾是男性。若第 <em>k</em> 个人是女性，则她就站在队尾那名男性的正前方。若第 <em>k</em> 个人是男性，则队伍中的前 <em>k</em> 个人满足对前 <em>k</em> 个人应用归纳假设的条件，因此仍可断定，队伍中某处有一名女性站在一名男性的正前方。

[原题](dm-5-review.md#b106)

<a id="b183"></a>

<strong>39.</strong> 基础步骤 当 <em>n</em> = 1 时只有一个圆，把圆内涂成蓝色、圆外涂成红色即可满足条件。归纳步骤 作归纳假设，设有 <em>k</em> 个圆时可用两种颜色给各区域着色，使有公共边界的区域颜色都不同。考虑有 <em>k</em> + 1 个圆的情形。去掉其中一个圆，得到含 <em>k</em> 个圆的图形，利用归纳假设按要求着色。然后把去掉的圆放回原处，将圆内每个区域的颜色换成另一种。所得图形满足条件。事实上，若两个区域有公共边界，则有两种情形。若公共边界是新放回的圆的一部分，那么两侧的区域原属同一区域，现在圆内部分与圆外部分的颜色不同。若公共边界不在新放回的圆上，那么这两个区域的颜色也不同，因为在放回这个圆之前它们的颜色就不同。

[原题](dm-5-review.md#b108)

<a id="b184"></a>

<strong>41.</strong> 若 <em>n</em> = 1，则等式为 1 ⋅ 1 = 1 ⋅ 2∕2，这显然成立。假设等式对 <em>n</em> 成立，考虑 <em>n</em>+1 的情形。则 $\sum\nolimits_{j=1}^{n+1}(2j-1)\left(\sum\nolimits_{k=j}^{n+1}\frac1k\right)=\sum\nolimits_{j=1}^{n}(2j-1)$ $\left(\sum\nolimits_{k=j}^{n+1}\frac1k\right)+[2(n+1)-1]\cdot\frac1{n+1}=\sum\nolimits_{j=1}^{n}(2j-1)\Bigl(\frac1{n+1}+$ $\sum\nolimits_{k=j}^n\frac1k\Bigr)+\frac{2n+1}{n+1}=\left(\frac1{n+1}\sum\nolimits_{j=1}^n(2j-1)\right)+\Bigl(\sum\nolimits_{j=1}^n(2j-1)$ $\sum\nolimits_{k=j}^n\frac1k\Bigr)+\frac{2n+1}{n+1}=\left(\frac1{n+1}\cdot n^2\right)+\frac{n(n+1)}2+\frac{2n+1}{n+1}$（由归纳假设）$=\frac{2n^2+n(n+1)^2+(4n+2)}{2(n+1)}=\frac{2(n+1)^2+n(n+1)^2}{2(n+1)}=\frac{(n+1)(n+2)}2$。

[原题](dm-5-review.md#b110)

<a id="b185"></a>

<strong>43.</strong> 设 <em>T</em>(<em>n</em>) 表示由 2 的幂塔构成的序列模 <em>n</em> 后最终为常数。我们用强归纳法证明，对所有正整数 <em>n</em>，<em>T</em>(<em>n</em>) 都为真。基础步骤 当 <em>n</em> = 1（以及 <em>n</em> = 2）时，2 的幂塔序列模 <em>n</em> 后得到全为 0 的序列。归纳步骤 设 <em>k</em> 为满足 <em>k</em> ≥ 2 的整数。假设对 1 ≤ <em>j</em> ≤ <em>k</em> − 1 有 <em>T</em>(<em>j</em>) 为真。在归纳步骤的证明中，用 <em>a</em><sub><em>r</em></sub> 表示该序列模 <em>n</em> 后的第 <em>r</em> 项。先假设 <em>k</em> 是偶数。令 <em>k</em> = 2<sup><em>s</em></sup><em>q</em>，其中 <em>s</em> ≥ 1，且 <em>q &lt; k</em> 为奇数。当 <em>j</em> 充分大时，<em>a</em><sub><em>j</em></sub><sub>−2</sub> ≥ <em>s</em>，而对这样的 $j,a_j=2^{2^{a_{j-2}}}$ 是 2<sup><em>s</em></sup> 的倍数。于是对充分大的 <em>j</em>, <em>a</em><sub><em>j</em></sub> ≡ 0 (mod 2<sup><em>s</em></sup>)。因此对充分大的 <em>i</em>，2<sup><em>s</em></sup> 整除 <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub>。由归纳假设，<em>T</em>(<em>q</em>) 为真，所以序列 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub><em>, a</em><sub>3</sub>, … 模 <em>q</em> 后最终为常数。这意味着对充分大的 <em>i</em>, <em>q</em> 整除 <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub>。由于 gcd(<em>q,</em> 2<sup><em>s</em></sup>) = 1，而且对充分大的 <em>i</em>，<em>q</em> 和 2<sup><em>s</em></sup> 都整除 <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub>, <em>k</em> = 2<sup><em>s</em></sup><em>q</em> 也就对充分大的 <em>i</em> 整除 <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub>。因此对充分大的 <em>i</em>, <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub> ≡ 0 (mod <em>k</em>)。这说明该序列模 <em>k</em> 后最终为常数。最后，假设 <em>k</em> 为奇数。则 gcd(2<em>, k</em>) = 1，根据欧拉定理（见初等数论教材，如 \[Ro10\]）可知 2<sup>𝜙</sup><sup>(</sup><sup><em>k</em></sup><sup>)</sup> ≡ 1 (mod <em>k</em>)。令 <em>r</em> = 𝜙(<em>k</em>)。由于 <em>r &lt; k</em>，由归纳假设 <em>T</em>(<em>r</em>) 可知，序列 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub><em>, a</em><sub>3</sub>, … 模 <em>r</em> 后最终为常数，设此常数为 <em>c</em>。 因此对充分大的 <em>i</em>，存在某个整数 <em>t</em><sub><em>i</em></sub>, <em>a</em><sub><em>i</em></sub> = <em>t</em><sub><em>i</em></sub><em>r</em> + <em>c</em>。于是 $a_{i+1}=2^{a_i}=2^{t_ir+c}=(2^r)^{t_i}2^c\equiv2^c\pmod{k}$。这表明 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … 模 <em>k</em> 后最终为常数。

> 校注　第 5 章补充练习 43 中，aᵣ 应表示取模前的第 r 个幂塔。后文使用 aⱼ = 2^(2^aⱼ₋₂) 和 aⱼ₋₂ 随 j 增大而超过任意给定的 s。若像原页所写，先把各项对 n 取模，余数便不超过 n − 1，无法使用这两条性质。

[原题](dm-5-review.md#b113)

<a id="b186"></a>

<strong>45.</strong> <strong>a)</strong> 92 <strong>b)</strong> 91 <strong>c)</strong> 91 <strong>d)</strong> 91 <strong>e)</strong> 91 <strong>f)</strong> 91

[原题](dm-5-review.md#b120)

<a id="b187"></a>

<strong>47.</strong> 基础步骤有误，因为对所列的和式而言，<em>n</em> ≠ 1。

[原题](dm-5-review.md#b128)

<a id="b188"></a>

<strong>49.</strong> 设 <em>P</em>(<em>n</em>) 为“若 <em>n</em> 个圆中任意两个圆都有两个公共点，但没有三个圆有公共点，则这些圆把平面分成 <em>n</em><sup>2</sup>−<em>n</em>+2 个区域”。基础步骤 <em>P</em>(1) 为真，因为一个圆把平面分成 2 = 1<sup>2</sup> −1+2 个区域。归纳步骤 假设 <em>P</em>(<em>k</em>) 为真，即具有所述性质的 <em>k</em> 个圆把平面分成 <em>k</em><sup>2</sup> − <em>k</em> + 2 个区域。现在添上第 (<em>k</em>+1) 个圆。这个圆与原来的 <em>k</em> 个圆各交于两点，因此这些交点把新圆分成 2<em>k</em> 段弧，每段弧都把一个原有区域分成两部分。于是共有 2<em>k</em> 个区域被分割，故区域数比原来多了 2<em>k</em> 个。因此，满足所述性质的 <em>k</em> + 1 个圆把平面分成 <em>k</em><sup>2</sup> −<em>k</em>+2+2<em>k</em> = (<em>k</em><sup>2</sup>+ 2<em>k</em>+1)−(<em>k</em>+1)+2 = (<em>k</em>+1)<sup>2</sup>−(<em>k</em>+1)+2 个区域。

[原题](dm-5-review.md#b138)

<a id="b189"></a>

<strong>51.</strong> 假设 $\sqrt{2}$ 是有理数。则 $\sqrt{2}=a/b$，其中 <em>a</em> 和 <em>b</em> 均为正整数。由此可知，集合 $S=\{n\sqrt{2}\mid n\in\mathbf{N}\}\cap\mathbf{N}$ 是非空的正整数集，因为 $b\sqrt{2}=a$ 属于 <em>S</em>。令 <em>t</em> 为 <em>S</em> 的最小元素。根据良序性，这样的元素存在。于是对某个整数 <em>s</em> 有 $t=s\sqrt{2}$。我们有 $t-s=s\sqrt{2}-s=s(\sqrt{2}-1)$，而由于 $\sqrt{2}>1$，<em>t</em> − <em>s</em> 为正整数。因此 <em>t</em> − <em>s</em> 属于 <em>S</em>。这就产生了矛盾，因为 $t-s=s\sqrt{2}-s<s$。故 $\sqrt{2}$ 是无理数。

[原题](dm-5-review.md#b140)

<a id="b190"></a>

<strong>53.</strong> a) 令 <em>d</em> = gcd(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub>)。则 <em>d</em> 是每个 <em>a</em><sub><em>i</em></sub> 的因子，所以也必是 gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>) 的因子。因此，<em>d</em> 是 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−2</sub> 和 gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>) 的公因子。为证明它是这些数的最大公因数，设 <em>c</em> 是它们的一个公因子。则对 <em>i</em> = 1, 2, … <em>, n</em> − 2，<em>c</em> 是 <em>a</em><sub><em>i</em></sub> 的因子，也是 gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>) 的因子，因而它是 <em>a</em><sub><em>n</em></sub><sub>−1</sub> 和 <em>a</em><sub><em>n</em></sub> 的因子。于是 <em>c</em> 是 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−1</sub> 和 <em>a</em><sub><em>n</em></sub> 的公因子。因此，它是 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub> 的最大公因数 <em>d</em> 的因子。由此可知 <em>d</em> 就是所求的最大公因数。b) 若 <em>n</em> = 2，则应用欧几里得算法。否则，先对 <em>a</em><sub><em>n</em></sub><sub>−1</sub> 和 <em>a</em><sub><em>n</em></sub> 应用欧几里得算法，得到 <em>d</em> = gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>)，再对 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−2</sub><em>, d</em> 递归地应用本算法。

[原题](dm-5-review.md#b146)

<a id="b191"></a>

<strong>55.</strong> <em>f</em> (<em>n</em>) = <em>n</em><sup>2</sup>。令 <em>P</em>(<em>n</em>) 为“<em>f</em> (<em>n</em>) = <em>n</em><sup>2</sup>”。基础步骤 <em>P</em>(1) 为真，因为由 <em>f</em> 的定义可得 <em>f</em> (1) = 1 = 1<sup>2</sup>。归纳步骤 假设 <em>f</em> (<em>n</em>) = <em>n</em><sup>2</sup>。于是 <em>f</em> (<em>n</em> + 1) = <em>f</em> ((<em>n</em> + 1) − 1) + 2(<em>n</em> + 1) − 1 = <em>f</em> (<em>n</em>) + 2<em>n</em> + 1 = <em>n</em><sup>2</sup> + 2<em>n</em> + 1 = (<em>n</em> + 1)<sup>2</sup>。

[原题](dm-5-review.md#b149)

<a id="b192"></a>

<strong>57.</strong> a) 𝜆, 0, 1, 00, 01, 11, 000, 001, 011, 111, 0000, 0001, 0011, 0111, 1111, 00000, 00001, 00011, 00111, 01111, 11111 b) <em>S</em> = {𝛼𝛽 ∣ 𝛼 是由 <em>m</em> 个 0 组成的串，𝛽 是由 <em>n</em> 个 1 组成的串，<em>m</em> ≥ 0<em>, n</em> ≥ 0}

[原题](dm-5-review.md#b151)

<a id="b193"></a>

<strong>59.</strong> 对 𝜆 应用第一个递归步骤，得到 () ∈ <em>B</em>。对这个串应用第二个递归步骤，得到 ()() ∈ <em>B</em>。再对所得的串应用第一个递归步骤，得到 (()()) ∈ <em>B</em>。根据练习 62，(())) 不属于 <em>B</em>，因为左括号的个数与右括号的个数不相等。

[原题](dm-5-review.md#b161)

<a id="b194"></a>

<strong>61.</strong>

$$
\lambda , (), (()), ()()
$$

[原题](dm-5-review.md#b163)

<a id="b195"></a>

<strong>63.</strong> <strong>a)</strong> 0 <strong>b)</strong> −2 <strong>c)</strong> 2 <strong>d)</strong> 0

[原题](dm-5-review.md#b167)

<a id="b196"></a>

<strong>65.</strong>

[原题](dm-5-review.md#b173)

<a id="b197"></a>

```
procedure generate(n: nonnegative integer)
if n is odd then
     S := S(n − 1) {the S constructed by generate(n − 1)}
     T := T(n − 1) {the T constructed by generate(n − 1)}
else if n = 0 then
     S := ∅
     T := {𝜆}
else
    S^{′} := S(n − 2) {the S constructed by generate(n − 2)}
    T^{′} := T(n − 2) {the T constructed by generate(n − 2)}
    T := T^{′} ∪ {(x)|x ∈ T^{′} ∪ S^{′} ∧ length(x) = n − 2}
    S := S^{′} ∪ {xy|x ∈ T^{′} ∧ y ∈ T^{′} ∪ S^{′} ∧ length(xy) = n}
{T ∪ S is the set of balanced strings of length at most n}
```

<a id="b198"></a>

<strong>67.</strong> 若初始时 <em>x</em> ≤ <em>y</em>，则不执行 <em>x</em>:= <em>y</em>，所以终止断言 <em>x</em> ≤ <em>y</em> 为真。若初始时 <em>x &gt; y</em>，则执行 <em>x</em>:= <em>y</em>，所以终止断言 <em>x</em> ≤ <em>y</em> 仍为真。

[原题](dm-5-review.md#b175)

<a id="b199"></a>

<strong>69.</strong>

[原题](dm-5-review.md#b177)

<a id="b200"></a>

```
procedure zerocount(a₁, a₂, … , a_{n}: list of integers)
if n = 1 then
  if a₁ = 0 then return 1
  else return 0
 else
  if a_{n} = 0 then return zerocount (a₁, a₂, … , a_{n}_{−1}) + 1
  else return zerocount (a₁, a₂, … , a_{n}_{−1})
```

<a id="b201"></a>

<strong>71.</strong> 我们将证明 <em>a</em>(<em>n</em>) 是自然数且 <em>a</em>(<em>n</em>) ≤ <em>n</em>。对基础情形 <em>n</em> = 0，结论成立，因为 <em>a</em>(0) = 0。现在假设 <em>a</em>(<em>n</em> − 1) 是自然数且 <em>a</em>(<em>n</em> − 1) ≤ <em>n</em> − 1。那么 <em>a</em>(<em>a</em>(<em>n</em> − 1)) 就是把 <em>a</em> 作用于一个不大于 <em>n</em> − 1 的自然数所得的值。因此，<em>a</em>(<em>a</em>(<em>n</em> − 1)) 也是一个不大于 <em>n</em> − 1 的自然数。所以，<em>n</em> − <em>a</em>(<em>a</em>(<em>n</em> − 1)) 是从 <em>n</em> 中减去一个不大于 <em>n</em> − 1 的自然数所得的差，这个差是一个不大于 <em>n</em> 的自然数。

[原题](dm-5-review.md#b180)

<a id="b202"></a>

<strong>73.</strong> 由练习 72, <em>a</em>(<em>n</em>) = ⌊(<em>n</em> + 1)𝜇⌋，且 <em>a</em>(<em>n</em> − 1) = ⌊<em>n𝜇</em>⌋。因为 <em>𝜇 &lt;</em> 1，所以这两个值相等或相差 1。先假设 <em>𝜇n</em> − ⌊<em>𝜇n</em>⌋ <em>&lt;</em> 1 − 𝜇。这等价于 𝜇(<em>n</em>+1) <em>&lt;</em> 1+⌊<em>𝜇n</em>⌋。若此式成立，则 ⌊𝜇(<em>n</em>+1)⌋ = ⌊<em>𝜇n</em>⌋。另一方面，若 <em>𝜇n</em>−⌊<em>𝜇n</em>⌋ ≥ 1−𝜇，则 𝜇(<em>n</em>+1) ≥ 1+⌊<em>𝜇n</em>⌋，所以 ⌊𝜇(<em>n</em>+1)⌋ = ⌊<em>𝜇n</em>⌋+1，得证。

[原题](dm-5-review.md#b182)

<a id="b203"></a>

<strong>75.</strong> <em>f</em> (0) = 1, <em>m</em>(0) = 0; <em>f</em> (1) = 1, <em>m</em>(1) = 0; <em>f</em> (2) = 2, <em>m</em>(2) = 1; <em>f</em> (3) = 2, <em>m</em>(3) = 2; <em>f</em> (4) = 3, <em>m</em>(4) = 2; <em>f</em> (5) = 3, <em>m</em>(5) = 3; <em>f</em> (6) = 4, <em>m</em>(6) = 4; <em>f</em> (7) = 5, <em>m</em>(7) = 4; <em>f</em> (8) = 5, <em>m</em>(8) = 5; <em>f</em> (9) = 6, <em>m</em>(9) = 6

[原题](dm-5-review.md#b187)

<a id="b204"></a>

<strong>77.</strong> <em>n</em> 最后一次出现的位置编号，正好等于 1、2、… , <em>n</em> 出现的总次数。由于 <em>a</em><sub><em>k</em></sub> 是 <em>k</em> 出现的次数，所以这个编号就是 $\sum^{n}_{k=1}a_{k}$，得证。由于 <em>f</em> (<em>n</em>) 是序列前 <em>n</em> 项的和，<em>f</em> (<em>f</em> (<em>n</em>)) 就是序列前 <em>f</em> (<em>n</em>) 项的和。又因为第 <em>f</em> (<em>n</em>) 项是最后一个值为 <em>n</em> 的项，所以这个和就是序列中所有值不超过 <em>n</em> 的项之和。由于序列中有 <em>a</em><sub><em>k</em></sub> 项的值为 <em>k</em>，这个和就是 $\sum^{n}_{k=1}k\cdot a_{k}$，得证。

[原题](dm-5-review.md#b190)
