# Chapter 5 · Answers

原版第 1019–1032 页 · [中文](../zh/dm-answers-5.md) · [目录](../目录.md)

<a id="b0"></a>

## [Section 5.1](dm-5-1.md)

<a id="b1"></a>

<strong>1.</strong> Let <em>P</em>(<em>n</em>) be the statement that the train stops at station <em>n</em>. <em>Basis step:</em> We are told that <em>P</em>(1) is true. <em>Inductive step:</em> We are told that <em>P</em>(<em>n</em>) implies <em>P</em>(<em>n</em> + 1) for each <em>n</em> ≥ 1. Therefore, by the principle of mathematical induction, <em>P</em>(<em>n</em>) is true for all positive integers <em>n</em>.

[原题](dm-5-1.md#b257)

<a id="b2"></a>

<strong>3.</strong> <strong>a)</strong> 1<sup>2</sup> = 1⋅2⋅3∕6<br><strong>b)</strong> Both sides of <em>P</em>(1) shown in part (a) equal 1.<br><strong>c)</strong> 1<sup>2</sup> +2<sup>2</sup> +⋯+<em>k</em><sup>2</sup> = <em>k</em>(<em>k</em>+1)(2<em>k</em>+ 1)∕6<br><strong>d)</strong> For each <em>k</em> ≥ 1 that <em>P</em>(<em>k</em>) implies <em>P</em>(<em>k</em> + 1); in other words, that assuming the inductive hypothesis \[see part (c)\] we can show 1<sup>2</sup>+2<sup>2</sup>+⋯+<em>k</em><sup>2</sup>+(<em>k</em>+1)<sup>2</sup> = (<em>k</em>+1)(<em>k</em>+2)(2<em>k</em>+3)∕6<br><strong>e)</strong> (1<sup>2</sup> + 2<sup>2</sup> + ⋯ + <em>k</em><sup>2</sup>) + (<em>k</em> + 1)<sup>2</sup> = \[<em>k</em>(<em>k</em> + 1)(2<em>k</em> + 1)∕6\] + (<em>k</em> + 1)<sup>2</sup> = \[(<em>k</em> + 1)∕6\]\[<em>k</em>(2<em>k</em> + 1) + 6(<em>k</em> + 1)\] = \[(<em>k</em> + 1)∕6\](2<em>k</em><sup>2</sup> + 7<em>k</em> + 6) = \[(<em>k</em> + 1)∕6\](<em>k</em> + 2)(2<em>k</em> + 3) = (<em>k</em> + 1)(<em>k</em> + 2)(2<em>k</em> + 3)∕6<br><strong>f)</strong> We have completed both the basis step and the inductive step, so by the principle of mathematical induction, the statement is true for every positive integer <em>n</em>.

[原题](dm-5-1.md#b259)

<a id="b3"></a>

<strong>5.</strong> Let <em>P</em>(<em>n</em>) be “1<sup>2</sup> +3<sup>2</sup> +⋯+(2<em>n</em>+1)<sup>2</sup> = (<em>n</em> + 1)(2<em>n</em> + 1)(2<em>n</em> + 3)∕3.” <em>Basis step:</em> <em>P</em>(0) is true because 1<sup>2</sup> = 1 = (0+1)(2⋅0+1)(2⋅0+3)∕3. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then 1<sup>2</sup> +3<sup>2</sup> +⋯+(2<em>k</em>+1)<sup>2</sup> +\[2(<em>k</em>+1)+1\]<sup>2</sup> = (<em>k</em> + 1)(2<em>k</em> + 1)(2<em>k</em> + 3)∕3 + (2<em>k</em> + 3)<sup>2</sup> = (2<em>k</em> + 3)\[(<em>k</em> + 1)(2<em>k</em> + 1)∕3 + (2<em>k</em> + 3)\] = (2<em>k</em> + 3)(2<em>k</em><sup>2</sup> + 9<em>k</em> + 10)∕3 = (2<em>k</em> + 3)(2<em>k</em> + 5)(<em>k</em> + 2)∕3 = \[(<em>k</em> + 1) + 1\]\[2(<em>k</em> + 1) + 1\]\[2(<em>k</em> + 1) + 3\]∕3.

[原题](dm-5-1.md#b273)

<a id="b4"></a>

<strong>7.</strong> Let <em>P</em>(<em>n</em>) be “$\sum^{n}_{j=0}3\cdot5^{j}=3(5^{n+1}-1)/4$.” <em>Basis step:</em> <em>P</em>(0) is true because $\sum^{0}_{j=0}3\cdot5^{j}=3=3(5^{1}-1)/4$. <em>In</em><em>ductive step:</em> Assume that $\sum^{k}_{j=0}3\cdot5^{j}=3(5^{k+1}-1)/4$. Then $\sum\nolimits_{j=0}^{k+1}3\cdot5^j=(\sum\nolimits_{j=0}^k3\cdot5^j)+3\cdot5^{k+1}=3(5^{k+1}-1)/4+3\cdot5^{k+1}=$ 3(5<sup><em>k</em></sup><sup>+1</sup> + 4 ⋅ 5<sup><em>k</em></sup><sup>+1</sup> − 1)∕4 = 3(5<sup><em>k</em></sup><sup>+2</sup> − 1)∕4.

[原题](dm-5-1.md#b275)

<a id="b5"></a>

<strong>9.</strong> <strong>a)</strong> 2 + 4 + 6 + ⋯ + 2<em>n</em> = <em>n</em>(<em>n</em> + 1)<br><strong>b)</strong> <em>Basis step:</em> 2 = 1 ⋅ (1 + 1) is true. <em>Inductive step:</em> Assume that 2 + 4 + 6 + ⋯ + 2<em>k</em> = <em>k</em>(<em>k</em> + 1). Then (2 + 4 + 6+⋯+ 2<em>k</em>) + 2(<em>k</em> + 1) = <em>k</em>(<em>k</em> + 1) + 2(<em>k</em> + 1) = (<em>k</em> + 1)(<em>k</em> + 2).

[原题](dm-5-1.md#b277)

<a id="b6"></a>

<strong>11.</strong> <strong>a)</strong> $\sum^{n}_{j=1}1/2^{j}=(2^{n}-1)/2^{n}$ <strong>b)</strong> <em>Basis</em> <em>step:</em> <em>P</em>(1) is true because $\frac{1}{2}=(2^{1}-1)/2^{1}$. <em>Inductive step:</em> Assume that $\sum^{k}_{j=1}1/2^{j}=(2^{k}-1)/2^{k}$. Then $\sum^{k+1}_{j=1}\frac{1}{2^{j}}$ = $(\sum\nolimits_{j=1}^k\frac{1}{2^j})+\frac{1}{2^{k+1}}=\frac{2^k-1}{2^k}+\frac{1}{2^{k+1}}=\frac{2^{k+1}-2+1}{2^{k+1}}=\frac{2^{k+1}-1}{2^{k+1}}$ <em>.</em>

[原题](dm-5-1.md#b283)

<a id="b7"></a>

<strong>13.</strong> Let <em>P</em>(<em>n</em>) be “1<sup>2</sup>−2<sup>2</sup>+3<sup>2</sup>−⋯+(−1)<sup><em>n</em></sup><sup>−1</sup><em>n</em><sup>2</sup> = (−1)<sup><em>n</em></sup><sup>−1</sup><em>n</em>(<em>n</em>+1)∕2.” <em>Basis step:</em> <em>P</em>(1) is true because 1<sup>2</sup> = 1 = (−1)<sup>0</sup>1<sup>2</sup>. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then 1<sup>2</sup> −2<sup>2</sup> +3<sup>2</sup> −⋯+(−1)<sup><em>k</em></sup><sup>−1</sup><em>k</em><sup>2</sup> + (−1)<sup><em>k</em></sup>(<em>k</em> + 1)<sup>2</sup> = (−1)<sup><em>k</em></sup><sup>−1</sup><em>k</em>(<em>k</em> + 1)∕2 + (−1)<sup><em>k</em></sup>(<em>k</em> + 1)<sup>2</sup> = (−1)<sup><em>k</em></sup>(<em>k</em> + 1)\[−<em>k</em>∕2 + (<em>k</em> + 1)\] = (−1)<sup><em>k</em></sup>(<em>k</em> + 1)\[(<em>k</em>∕2) + 1\] = (−1)<sup><em>k</em></sup>(<em>k</em> + 1)(<em>k</em> + 2)∕2.

[原题](dm-5-1.md#b290)

<a id="b8"></a>

<strong>15.</strong> Let <em>P</em>(<em>n</em>) be “1 ⋅ 2 + 2 ⋅ 3 + ⋯ + <em>n</em>(<em>n</em> + 1) = <em>n</em>(<em>n</em> + 1)(<em>n</em> + 2)∕3.” <em>Basis step:</em> <em>P</em>(1) is true because 1 ⋅ 2 = 2 = 1(1 + 1)(1 + 2)∕3. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then 1 ⋅ 2 + 2 ⋅ 3 + ⋯ + <em>k</em>(<em>k</em> + 1) + (<em>k</em> + 1)(<em>k</em> + 2) = \[<em>k</em>(<em>k</em>+1)(<em>k</em>+2)∕3\]+(<em>k</em>+1)(<em>k</em>+2) = (<em>k</em>+1)(<em>k</em>+2)\[(<em>k</em>∕3)+1\] = (<em>k</em> + 1)(<em>k</em> + 2)(<em>k</em> + 3)∕3.

[原题](dm-5-1.md#b292)

<a id="b9"></a>

<strong>17.</strong> Let <em>P</em>(<em>n</em>) be the statement that 1<sup>4</sup> +2<sup>4</sup> +3<sup>4</sup> +⋯ + <em>n</em><sup>4</sup> = <em>n</em>(<em>n</em>+1)(2<em>n</em>+1)(3<em>n</em><sup>2</sup> +3<em>n</em>−1)∕30. <em>P</em>(1) is true because 1 ⋅ 2 ⋅ 3 ⋅ 5∕30 = 1. Assume that <em>P</em>(<em>k</em>) is true. Then (1<sup>4</sup> +2<sup>4</sup> +3<sup>4</sup> +⋯+<em>k</em><sup>4</sup>)+(<em>k</em>+1)<sup>4</sup> = <em>k</em>(<em>k</em>+1)(2<em>k</em>+1)(3<em>k</em><sup>2</sup> + 3<em>k</em> − 1)∕30 + (<em>k</em> + 1)<sup>4</sup> = \[(<em>k</em> + 1)∕30\]\[<em>k</em>(2<em>k</em> + 1)(3<em>k</em><sup>2</sup> + 3<em>k</em> − 1) + 30(<em>k</em>+1)<sup>3</sup>\] = \[(<em>k</em>+1)∕30\](6<em>k</em><sup>4</sup> +39<em>k</em><sup>3</sup> +91<em>k</em><sup>2</sup> +89<em>k</em>+30) = \[(<em>k</em>+ 1)∕30\](<em>k</em>+2)(2<em>k</em>+3)\[3(<em>k</em>+1)<sup>2</sup>+3(<em>k</em>+1)−1\]. This demonstrates that <em>P</em>(<em>k</em> +1) is true.

[原题](dm-5-1.md#b294)

<a id="b10"></a>

<strong>19.</strong> <strong>a)</strong> $1+\frac{1}{4}<2-\frac{1}{2}$<br><strong>b)</strong> This is true because 5∕4 is less than 6∕4.<br><strong>c)</strong> $1+\frac14+\cdots+\frac{1}{k^2}<2-\frac1k$<br><strong>d)</strong> For each <em>k</em> ≥ 2 that <em>P</em>(<em>k</em>) implies <em>P</em>(<em>k</em> + 1); in other words, we want to show that assuming the inductive hypothesis \[see part (c)\] we can show $1+\frac14+\cdots+\frac{1}{k^2}+\frac{1}{(k+1)^2}<2-\frac1{k+1}$<br><strong>e)</strong> $1+\frac{1}{4}+\cdots+$ $\frac{1}{k^2}+\frac1{(k+1)^2}<2-\frac1k+\frac1{(k+1)^2}=2-\left[\frac1k-\frac{1}{(k+1)^2}\right]=2-\left[\frac{k^2+2k+1-k}{k(k+1)^2}\right]=$ $2-\frac{k^2+k}{k(k+1)^2}-\frac1{k(k+1)^2}=2-\frac1{k+1}-\frac1{k(k+1)^2}<2-\frac1{k+1}$<br><strong>f)</strong> We have completed both the basis step and the inductive step, so by the principle of mathematical induction, the statement is true for every integer <em>n</em> greater than 1.

[原题](dm-5-1.md#b303)

<a id="b11"></a>

<strong>21.</strong> Let <em>P</em>(<em>n</em>) be “2<sup><em>n</em></sup> <em>&gt; n</em><sup>2</sup>.” <em>Basis step:</em> <em>P</em>(5) is true because 2<sup>5</sup> = 32 <em>&gt;</em> 25 = 5<sup>2</sup>. <em>In</em><em>ductive step:</em> Assume that <em>P</em>(<em>k</em>) is true, that is, 2<sup><em>k</em></sup> <em>&gt; k</em><sup>2</sup>. Then 2<sup><em>k</em></sup><sup>+1</sup> = 2 ⋅ 2<sup><em>k</em></sup> <em>&gt; k</em><sup>2</sup> + <em>k</em><sup>2</sup> <em>&gt; k</em><sup>2</sup> + 4<em>k</em> ≥ <em>k</em><sup>2</sup> + 2<em>k</em> + 1 = (<em>k</em> + 1)<sup>2</sup> because <em>k &gt;</em> 4.

[原题](dm-5-1.md#b313)

<a id="b12"></a>

<strong>23.</strong> By inspection we find that the inequality 2<em>n</em> + 3 ≤ 2<sup><em>n</em></sup> does not hold for <em>n</em> = 0, 1, 2, 3. Let <em>P</em>(<em>n</em>) be the proposition that this inequality holds for the positive integer <em>n</em>. <em>P</em>(4), the basis case, is true because 2 ⋅ 4 + 3 = 11 ≤ 16 = 2<sup>4</sup>. For the inductive step assume that <em>P</em>(<em>k</em>) is true. Then, by the inductive hypothesis, 2(<em>k</em> + 1) + 3 = (2<em>k</em> + 3) + 2 <em>&lt;</em> 2<sup><em>k</em></sup> + 2. But because <em>k</em> ≥ 1, 2<sup><em>k</em></sup> + 2 ≤ 2<sup><em>k</em></sup> + 2<sup><em>k</em></sup> = 2<sup><em>k</em></sup><sup>+1</sup>. This shows that <em>P</em>(<em>k</em>+1) is true.

[原题](dm-5-1.md#b315)

<a id="b13"></a>

<strong>25.</strong> Let <em>P</em>(<em>n</em>) be “1+<em>nh</em> ≤ (1+<em>h</em>)<sup><em>n</em></sup><em>, h &gt;</em> −1.” <em>Basis step:</em> <em>P</em>(0) is true because 1 + 0 ⋅ <em>h</em> = 1 ≤ 1 = (1 + <em>h</em>)<sup>0</sup>. <em>Inductive step:</em> Assume 1 + <em>kh</em> ≤ (1 + <em>h</em>)<sup><em>k</em></sup>. Then because (1 + <em>h</em>) <em>&gt;</em> 0, (1 + <em>h</em>)<sup><em>k</em></sup><sup>+1</sup> = (1 + <em>h</em>)(1 + <em>h</em>)<sup><em>k</em></sup> ≥ (1 + <em>h</em>)(1 + <em>kh</em>) = 1 + (<em>k</em> + 1)<em>h</em> + <em>kh</em><sup>2</sup> ≥ 1 + (<em>k</em> + 1)<em>h</em>.

[原题](dm-5-1.md#b317)

<a id="b14"></a>

<strong>27.</strong> Let <em>P</em>(<em>n</em>) be “$1/\sqrt1+1/\sqrt2+1/\sqrt3+\cdots+1/\sqrt n>2$ $\Big(\sqrt{n+1}-1\Big)$.” <em>Basis step:</em> <em>P</em>(1) is true because 1 <em>&gt;</em> 2 $\Big(\sqrt{2}-1\Big)$. <em>Induc</em><em>tive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then $1+1/\sqrt{2}+\cdots+$ $1/\sqrt{k}+1/\sqrt{k+1}>2$ $\Big(\sqrt{k+1}-1\Big)$ $+1/\sqrt{k+1}$. If we show that 2 $\Big(\sqrt{k+1}-1\Big)$ $+1/\sqrt{k+1}>2$ $\Big(\sqrt{k+2}-1\Big)$, it follows that <em>P</em>(<em>k</em> + 1) is true. This inequality is equivalent to 2 $\Big(\sqrt{k+2}-\sqrt{k+1}\Big)$ <em>&lt;</em> $1/\sqrt{k+1}$, which is equivalent to 2 $\left(\sqrt{k+2}-\sqrt{k+1}\right)\left(\sqrt{k+2}+\sqrt{k+1}\right)$ <em>&lt;</em> $\sqrt{k+1}/\sqrt{k+1}+\sqrt{k+2}/\sqrt{k+1}$. This is equivalent to $2<1+\sqrt{k+2}/\sqrt{k+1}$, which is clearly true.

[原题](dm-5-1.md#b319)

<a id="b15"></a>

<strong>29.</strong> Let <em>P</em>(<em>n</em>) be “$H_{2^{n}}$ ≤ 1 + <em>n</em>.” <em>Basis step:</em> <em>P</em>(0) is true because $H_{2^{0}}$ = <em>H</em><sub>1</sub> = 1 ≤ 1 + 0. <em>Inductive step:</em> Assume that $H_{2^{k}}$ ≤ 1 + <em>k</em>. Then $H_{2^{k+1}}$ = $H_{2^{k}}+\sum^{2^{k+1}}_{j=2^{k}+1}\frac{1}{j}$ ≤ $1+k+2^k\left(\frac1{2^{k+1}}\right)<1+k+1=1+(k+1)$<em>.</em>

[原题](dm-5-1.md#b323)

<a id="b16"></a>

<strong>31.</strong> <em>Basis</em> <em>step:</em> 1<sup>2</sup> + 1 = 2 is divisible by 2. <em>Inductive step:</em> Assume the inductive hypothesis, that <em>k</em><sup>2</sup> + <em>k</em> is divisible by 2. Then (<em>k</em> + 1)<sup>2</sup> + (<em>k</em> + 1) = <em>k</em><sup>2</sup> + 2<em>k</em> + 1 + <em>k</em> + 1 = (<em>k</em><sup>2</sup> + <em>k</em>) + 2(<em>k</em> + 1), the sum of a multiple of 2 (by the inductive hypothesis) and a multiple of 2 (by definition), hence, divisible by 2.

[原题](dm-5-1.md#b327)

<a id="b17"></a>

<strong>33.</strong> Let <em>P</em>(<em>n</em>) be “<em>n</em><sup>5</sup> − <em>n</em> is divisible by 5.” <em>Basis step:</em> <em>P</em>(0) is true because 0<sup>5</sup> − 0 = 0 is divisible by 5. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true, that is, <em>k</em><sup>5</sup> − 5 is divisible by 5. Then (<em>k</em>+1)<sup>5</sup> −(<em>k</em>+1) = (<em>k</em><sup>5</sup> +5<em>k</em><sup>4</sup> +10<em>k</em><sup>3</sup> +10<em>k</em><sup>2</sup> +5<em>k</em>+1)−(<em>k</em>+1) = (<em>k</em><sup>5</sup> − <em>k</em>) + 5(<em>k</em><sup>4</sup> + 2<em>k</em><sup>3</sup> + 2<em>k</em><sup>2</sup> + <em>k</em>) is also divisible by 5, because both terms in this sum are divisible by 5.

[原题](dm-5-1.md#b329)

<a id="b18"></a>

<strong>35.</strong> Let <em>P</em>(<em>n</em>) be the proposition that (2<em>n</em> − 1)<sup>2</sup> − 1 is divisible by 8. The basis case <em>P</em>(1) is true because 8 ∣ 0. Now assume that <em>P</em>(<em>k</em>) is true. Because \[(2(<em>k</em> + 1) − 1\]<sup>2</sup> − 1 = \[(2<em>k</em> − 1)<sup>2</sup> − 1\] + 8<em>k, P</em>(<em>k</em> + 1) is true because both terms on the right-hand side are divisible by 8. This shows that <em>P</em>(<em>n</em>) is true for all positive integers <em>n</em>, so <em>m</em><sup>2</sup> −1 is divisible by 8 whenever <em>m</em> is an odd positive integer.

[原题](dm-5-1.md#b331)

<a id="b19"></a>

<strong>37.</strong> <em>Basis step:</em> 11<sup>1+1</sup> + 12<sup>2⋅1−1</sup> = 121 + 12 = 133 <em>Inductive</em> <em>step:</em> Assume the inductive hypothesis, that 11<sup><em>n</em></sup><sup>+1</sup> + 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> is divisible by 133. Then 11<sup>(</sup><sup><em>n</em></sup><sup>+1)+1</sup> + 12<sup>2(</sup><sup><em>n</em></sup><sup>+1)−1</sup> = 11 ⋅ 11<sup><em>n</em></sup><sup>+1</sup> + 144 ⋅ 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 11 ⋅ 11<sup><em>n</em></sup><sup>+1</sup> + (11 + 133) ⋅ 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 11(11<sup><em>n</em></sup><sup>+1</sup> + 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>) + 133 ⋅ 12<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>. The expression in parentheses is divisible by 133 by the inductive hypothesis, and obviously the second term is divisible by 133, so the entire quantity is divisible by 133, as desired.

[原题](dm-5-1.md#b333)

<a id="b20"></a>

<strong>39.</strong> <em>Basis step:</em> <em>A</em><sub>1</sub> <em>⊆ B</em><sub>1</sub> tautologically implies that $\bigcap^{1}_{j=1}A_{j}\subseteq\bigcap^{1}_{j=1}B_{j}$. <em>Induc</em><em>tive step:</em> Assume the inductive hypothesis that if <em>A</em><sub><em>j</em></sub> <em>⊆ B</em><sub><em>j</em></sub> for <em>j</em> = 1, 2, … <em>, k</em>, then $\bigcap^{k}_{j=1}A_{j}\subseteq\bigcap^{k}_{j=1}B_{j}$. We want to show that if <em>A</em><sub><em>j</em></sub> <em>⊆ B</em><sub><em>j</em></sub> for <em>j</em> = 1, 2, … <em>, k</em> + 1, then $\bigcap^{k+1}_{j=1}A_{j}\subseteq\bigcap^{k+1}_{j=1}B_{j}$. Let <em>x</em> be an arbitrary element of $\bigcap^{k+1}_{j=1}A_{j}=(\bigcap^{k}_{j=1}A_{j})\cap A_{k+1}$. Because $x\in\bigcap^{k}_{j=1}A_{j}$, we know by the inductive hypothesis that $x\in\bigcap^{k}_{j=1}B_{j}$; because <em>x</em> ∈ <em>A</em><sub><em>k</em></sub><sub>+1</sub>, we know from the given fact that <em>A</em><sub><em>k</em></sub><sub>+1</sub> ⊆ <em>B</em><sub><em>k</em></sub><sub>+1</sub> that <em>x</em> ∈ <em>B</em><sub><em>k</em></sub><sub>+1</sub>. Therefore, $x\in\left(\bigcap\nolimits_{j=1}^k B_j\right)\cap B_{k+1}=\bigcap\nolimits_{j=1}^{k+1}B_j$.

[原题](dm-5-1.md#b337)

<a id="b21"></a>

<strong>41.</strong> Let <em>P</em>(<em>n</em>) be “(<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ ⋯ ∪ <em>A</em><sub><em>n</em></sub>) ∩ <em>B</em> = (<em>A</em><sub>1</sub> ∩ <em>B</em>) ∪ (<em>A</em><sub>2</sub> ∩ <em>B</em>) ∪ ⋯ ∪ (<em>A</em><sub><em>n</em></sub> ∩ <em>B</em>).” <em>Basis step:</em> <em>P</em>(1) is trivially true. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then (<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ ⋯ ∪ <em>A</em><sub><em>k</em></sub> ∪ <em>A</em><sub><em>k</em></sub><sub>+1</sub>) ∩ <em>B</em> = \[(<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ ⋯ ∪ <em>A</em><sub><em>k</em></sub>) ∪ <em>A</em><sub><em>k</em></sub><sub>+1</sub>\] ∩ <em>B</em> = \[(<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ ⋯ ∪ <em>A</em><sub><em>k</em></sub>) ∩ <em>B</em>\] ∪ (<em>A</em><sub><em>k</em></sub><sub>+1</sub>∩<em>B</em>) = \[(<em>A</em><sub>1</sub>∩<em>B</em>)∪(<em>A</em><sub>2</sub>∩<em>B</em>) ∪⋯∪(<em>A</em><sub><em>k</em></sub> ∩ <em>B</em>)\] ∪ (<em>A</em><sub><em>k</em></sub><sub>+1</sub> ∩ <em>B</em>) = (<em>A</em><sub>1</sub> ∩ <em>B</em>) ∪ (<em>A</em><sub>2</sub> ∩ <em>B</em>) ∪ ⋯ ∪ (<em>A</em><sub><em>k</em></sub> ∩ <em>B</em>) ∪ (<em>A</em><sub><em>k</em></sub><sub>+1</sub> ∩ <em>B</em>).

[原题](dm-5-1.md#b341)

<a id="b22"></a>

<strong>43.</strong> Let <em>P</em>(<em>n</em>) be “$\overline{\bigcup^{n}_{k=1}A_{k}}=\bigcap^{n}_{k=1}\,\overline{A_{k}}$.” <em>Basis step:</em> <em>P</em>(1) is trivially true. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then $\overline{\bigcup^{k+1}_{j=1}A_{j}}$ = $\overline{\Big(\bigcup^{k}_{j=1}A_{j}\Big)\cup A_{k+1}}$ = $\overline{\Big(\bigcup^{k}_{j=1}A_{j}\Big)}\cap\overline{A_{k+1}}$ = $\left(\bigcap\nolimits_{j=1}^k\overline{A_j}\right)\cap\overline{A_{k+1}}=\bigcap\nolimits_{j=1}^{k+1}\overline{A_j}$<em>.</em>

[原题](dm-5-1.md#b345)

<a id="b23"></a>

<strong>45.</strong> Let <em>P</em>(<em>n</em>) be the statement that a set with <em>n</em> elements has <em>n</em>(<em>n</em> − 1)∕2 two-element subsets. <em>P</em>(2), the basis case, is true, because a set with two elements has one subset with two elements—namely, itself— and 2(2 − 1)∕2 = 1. Now assume that <em>P</em>(<em>k</em>) is true. Let <em>S</em> be a set with <em>k</em> + 1 elements. Choose an element <em>a</em> in <em>S</em> and let <em>T</em> = <em>S</em> − {<em>a</em>}. A two-element subset of <em>S</em> either contains <em>a</em> or does not. Those subsets not containing <em>a</em> are the subsets of <em>T</em> with two elements; by the inductive hypothesis there are <em>k</em>(<em>k</em> − 1)∕2 of these. There are <em>k</em> subsets of <em>S</em> with two elements that contain <em>a</em>, because such a subset contains <em>a</em> and one of the <em>k</em> elements in <em>T</em>. Hence, there are <em>k</em>(<em>k</em> − 1)∕2 + <em>k</em> = (<em>k</em> + 1)<em>k</em>∕2 two-element subsets of <em>S</em>. This completes the inductive proof.

[原题](dm-5-1.md#b349)

<a id="b24"></a>

<strong>47.</strong> Reorder the locations if necessary so that <em>x</em><sub>1</sub> ≤ <em>x</em><sub>2</sub> ≤ <em>x</em><sub>3</sub> ≤ ⋯ ≤ <em>x</em><sub><em>d</em></sub>. Place the first tower at position <em>t</em><sub>1</sub> = <em>x</em><sub>1</sub> + 1. Assume tower <em>k</em> has been placed at position <em>t</em><sub><em>k</em></sub>. Then place tower <em>k</em> + 1 at position <em>t</em><sub><em>k</em></sub><sub>+1</sub> = <em>x</em> + 1, where <em>x</em> is the smallest <em>x</em><sub><em>i</em></sub> greater than <em>t</em><sub><em>k</em></sub> + 1.

[原题](dm-5-1.md#b352)

<a id="b25"></a>

<strong>49.</strong> The two sets do not overlap if <em>n</em> + 1 = 2. In fact, the conditional statement <em>P</em>(1) → <em>P</em>(2) is false.

[原题](dm-5-1.md#b355)

<a id="b26"></a>

<strong>51.</strong> The mistake is in applying the inductive hypothesis to look at max(<em>x</em> − 1<em>, y</em> − 1), because even though <em>x</em> and <em>y</em> are positive integers, <em>x</em> − 1 and <em>y</em> − 1 need not be (one or both could be 0).

[原题](dm-5-1.md#b362)

<a id="b27"></a>

<strong>53.</strong> For the basis step (<em>n</em> = 2) the first person cuts the cake into two portions that she thinks are each 1∕2 of the cake, and the second person chooses the portion he thinks is at least 1∕2 of the cake (at least one of the pieces must satisfy that condition). For the inductive step, suppose there are <em>k</em> + 1 people. By the inductive hypothesis, we can suppose that the first <em>k</em> people have divided the cake among themselves so that each person is satisfied that he got at least a fraction 1∕<em>k</em> of the cake. Each of them now cuts his or her piece into <em>k</em> + 1 pieces of equal size. The last person gets to choose one piece from each of the first <em>k</em> people’s portions. After this is done, each of the first <em>k</em> people is satisfied that she still has (1∕<em>k</em>)(<em>k</em>∕(<em>k</em>+1)) = 1∕(<em>k</em>+1) of the cake. To see that the last person is satisfied, suppose that he thought that the <em>i</em>th person (1 ≤ <em>i</em> ≤ <em>k</em>) had a portion <em>p</em><sub><em>i</em></sub> of the cake, where $\sum^{k}_{i=1}p_{i}=1$. By choosing what he thinks is the largest piece from each person, he is satisfied that he has at least $\sum\nolimits_{i=1}^k p_i/(k+1)=(1/(k+1))\sum\nolimits_{i=1}^k p_i=1/(k+1)$ of the cake.

[原题](dm-5-1.md#b367)

<a id="b28"></a>

<strong>55.</strong> We use the notation (<em>i, j</em>) to mean the square in row <em>i</em> and column <em>j</em> and use induction on <em>i</em> + <em>j</em> to show that every square can be reached by the knight. <em>Basis step:</em> There are six base cases, for the cases when <em>i</em> + <em>j</em> ≤ 2. The knight is already at (0<em>,</em> 0) to start, so the empty sequence of moves reaches that square. To reach (1<em>,</em> 0), the knight moves (0, 0) → (2, 1) → (0, 2) → (1, 0). Similarly, to reach (0<em>,</em> 1), the knight moves (0, 0) → (1, 2) → (2, 0) → (0, 1). Note that the knight has reached (2<em>,</em> 0) and (0<em>,</em> 2) in the process. For the last basis step there is (0, 0) → (1, 2) → (2, 0) → (0, 1) → (2, 2) → (0, 3) → (1, 1). <em>Inductive step:</em> Assume the inductive hypothesis, that the knight can reach any square (<em>i, j</em>) for which <em>i</em> + <em>j</em> = <em>k</em>, where <em>k</em> is an integer greater than 1. We must show how the knight can reach each square (<em>i, j</em>) when <em>i</em> + <em>j</em> = <em>k</em> + 1. Because <em>k</em> + 1 ≥ 3, at least one of <em>i</em> and <em>j</em> is at least 2. If <em>i</em> ≥ 2, then by the inductive hypothesis, there is a sequence of moves ending at (<em>i</em>−2<em>, j</em>+1), because <em>i</em>−2+<em>j</em>+1 = <em>i</em>+<em>j</em>−1 = <em>k</em>; from there it is just one step to (<em>i, j</em>); similarly, if <em>j</em> ≥ 2.

[原题](dm-5-1.md#b369)

<a id="b29"></a>

<strong>57.</strong> <em>Basis</em> <em>step:</em> The base cases <em>n</em> = 0 and <em>n</em> = 1 are true because the derivative of <em>x</em><sup>0</sup> is 0 and the derivative of <em>x</em><sup>1</sup> = <em>x</em> is 1. <em>Inductive step:</em> Using the product rule, the inductive hypothesis, and the basis step shows that $\frac{d}{dx}x^{k+1}=\frac{d}{dx}(x\cdot x^{k})=$ $x\cdot\frac{d}{dx}x^k+x^k\frac{d}{dx}x=x\cdot kx^{k-1}+x^k\cdot1=kx^k+x^k=(k+1)x^k$.

[原题](dm-5-1.md#b375)

<a id="b30"></a>

<strong>59.</strong> <em>Basis step:</em> For <em>k</em> = 0, 1 ≡ 1 (mod <em>m</em>). <em>Inductive step:</em> Suppose that <em>a</em> ≡ <em>b</em> (mod <em>m</em>) and <em>a</em><sup><em>k</em></sup> ≡ <em>b</em><sup><em>k</em></sup> (mod <em>m</em>); we must show that <em>a</em><sup><em>k</em></sup><sup>+1</sup> ≡ <em>b</em><sup><em>k</em></sup><sup>+1</sup> (mod <em>m</em>). By [Theorem 5](dm-4-1.md#b60) from [Section 4.1](dm-4-1.md), <em>a</em> ⋅ <em>a</em><sup><em>k</em></sup> ≡ <em>b</em> ⋅ <em>b</em><sup><em>k</em></sup> (mod <em>m</em>), which by definition says that <em>a</em><sup><em>k</em></sup><sup>+1</sup> ≡ <em>b</em><sup><em>k</em></sup><sup>+1</sup> (mod <em>m</em>).

[原题](dm-5-1.md#b377)

<a id="b31"></a>

<strong>61.</strong> Let <em>P</em>(<em>n</em>) be “\[(<em>p</em><sub>1</sub> → <em>p</em><sub>2</sub>) ∧ (<em>p</em><sub>2</sub> → <em>p</em><sub>3</sub>) ∧ ⋯ ∧ (<em>p</em><sub><em>n</em></sub><sub>−1</sub> → <em>p</em><sub><em>n</em></sub>)\] → \[(<em>p</em><sub>1</sub> ∧ ⋯ ∧ <em>p</em><sub><em>n</em></sub><sub>−1</sub>) → <em>p</em><sub><em>n</em></sub>\]<em>.</em>” <em>Basis step:</em> <em>P</em>(2) is true because (<em>p</em><sub>1</sub> → <em>p</em><sub>2</sub>) → (<em>p</em><sub>1</sub> → <em>p</em><sub>2</sub>) is a tautology. <em>Inductive step:</em> Assume <em>P</em>(<em>k</em>) is true. To show \[(<em>p</em><sub>1</sub> → <em>p</em><sub>2</sub>) ∧ ⋯ ∧ (<em>p</em><sub><em>k</em></sub><sub>−1</sub> → <em>p</em><sub><em>k</em></sub>) ∧ (<em>p</em><sub><em>k</em></sub> → <em>p</em><sub><em>k</em></sub><sub>+1</sub>)\] → \[(<em>p</em><sub>1</sub> ∧⋯∧<em>p</em><sub><em>k</em></sub><sub>−1</sub> ∧<em>p</em><sub><em>k</em></sub>) → <em>p</em><sub><em>k</em></sub><sub>+1</sub>\] is a tautology, assume that the hypothesis of this conditional statement is true. Because both the hypothesis and <em>P</em>(<em>k</em>) are true, it follows that (<em>p</em><sub>1</sub> ∧ ⋯ ∧ <em>p</em><sub><em>k</em></sub><sub>−1</sub>) → <em>p</em><sub><em>k</em></sub> is true. Because this is true, and because <em>p</em><sub><em>k</em></sub> → <em>p</em><sub><em>k</em></sub><sub>+1</sub> is true (it is part of the assumption) it follows by hypothetical syllogism that (<em>p</em><sub>1</sub> ∧⋯∧<em>p</em><sub><em>k</em></sub><sub>−1</sub>) → <em>p</em><sub><em>k</em></sub><sub>+1</sub> is true. The weaker statement (<em>p</em><sub>1</sub> ∧ ⋯ ∧ <em>p</em><sub><em>k</em></sub><sub>−1</sub> ∧ <em>p</em><sub><em>k</em></sub>) → <em>p</em><sub><em>k</em></sub><sub>+1</sub> follows from this.

[原题](dm-5-1.md#b379)

<a id="b32"></a>

<strong>63.</strong> We will first prove the result when <em>n</em> is a power of 2, that is, if <em>n</em> = 2<sup><em>k</em></sup>, <em>k</em> = 1, 2, … <em>.</em> Let <em>P</em>(<em>k</em>) be the statement <em>A</em> ≥ <em>G</em>, where <em>A</em> and <em>G</em> are the arithmetic and geometric means, respectively, of a set of <em>n</em> = 2<sup><em>k</em></sup> positive real numbers. <em>Basis step:</em> <em>k</em> = 1 and <em>n</em> = 2<sup>1</sup> = 2. Note that $(\sqrt{a_{1}}-\sqrt{a_{2}})^{2}\geq0$. Expanding this shows that $a_{1}-2\sqrt{a_{1}a_{2}}+a_{2}\geq0$, that is, (<em>a</em><sub>1</sub> + <em>a</em><sub>2</sub>)∕2 ≥ (<em>a</em><sub>1</sub><em>a</em><sub>2</sub>)<sup>1∕2</sup>. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true, with <em>n</em> = 2<sup><em>k</em></sup>. We will show that <em>P</em>(<em>k</em> + 1) is true. We have 2<sup><em>k</em></sup><sup>+1</sup> = 2<em>n</em>. Now (<em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + ⋯ + <em>a</em><sub>2</sub><sub><em>n</em></sub>)∕(2<em>n</em>) = \[(<em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + ⋯ + <em>a</em><sub><em>n</em></sub>)∕<em>n</em> + (<em>a</em><sub><em>n</em></sub><sub>+1</sub> + <em>a</em><sub><em>n</em></sub><sub>+2</sub> + ⋯ + <em>a</em><sub>2</sub><sub><em>n</em></sub>)∕<em>n</em>\]∕2 and similarly (<em>a</em><sub>1</sub><em>a</em><sub>2</sub> ⋯ <em>a</em><sub>2</sub><sub><em>n</em></sub>)<sup>1∕(2</sup><sup><em>n</em></sup><sup>)</sup> = \[(<em>a</em><sub>1</sub> ⋯ <em>a</em><sub><em>n</em></sub>)<sup>1∕</sup><sup><em>n</em></sup>(<em>a</em><sub><em>n</em></sub><sub>+1</sub> ⋯ <em>a</em><sub>2</sub><sub><em>n</em></sub>)<sup>1∕</sup><sup><em>n</em></sup>\]<sup>1∕2</sup>. To simplify the notation, let <em>A</em>(<em>x, y,</em> … ) and <em>G</em>(<em>x, y,</em> … ) denote the arithmetic mean and geometric mean of <em>x, y,</em> … <em>,</em> respectively. Also, if <em>x</em> ≤ <em>x</em><sup>′</sup>, <em>y</em> ≤ <em>y</em><sup>′</sup>, and so on, then <em>A</em>(<em>x, y,</em> … ) ≤ <em>A</em>(<em>x</em><sup>′</sup><em>, y</em><sup>′</sup>, … ) and <em>G</em>(<em>x, y,</em> … ) ≤ <em>G</em>(<em>x</em><sup>′</sup><em>, y</em><sup>′</sup>, … ). Hence, <em>A</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>) = <em>A</em>(<em>A</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>), <em>A</em>(<em>a</em><sub><em>n</em></sub><sub>+1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>)) ≥ <em>A</em>(<em>G</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>), <em>G</em>(<em>a</em><sub><em>n</em></sub><sub>+1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>)) ≥ <em>G</em>(<em>G</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>), <em>G</em>(<em>a</em><sub><em>n</em></sub><sub>+1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>)) = <em>G</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub>2</sub><sub><em>n</em></sub>). This finishes the proof for powers of 2. Now if <em>n</em> is not a power of 2, let <em>m</em> be the next higher power of 2, and let <em>a</em><sub><em>n</em></sub><sub>+1</sub>, … <em>, a</em><sub><em>m</em></sub> all equal <em>A</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>) = $\overline{a}$. Then we have $[(a_1a_2\cdots a_n)\overline a^{m-n}]^{1/m}\le A(a_1,\ldots,a_m)$, because <em>m</em> is a power of 2. Because $A(a_{1},\ldots,a_{m})=\overline{a}$, it follows that $(a_{1}\cdots a_{n})^{1/m}\,\overline{a}^{1-n/m}\leq\overline{a}^{n/m}$. Raising both sides to the (<em>m</em>∕<em>n</em>)th power gives <em>G</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>) ≤ <em>A</em>(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub>).

[原题](dm-5-1.md#b382)

<a id="b33"></a>

<strong>65.</strong> <em>Basis step:</em> For <em>n</em> = 1, the left-hand side is just $\frac{1}{1}$ , which is 1. For <em>n</em> = 2, there are three nonempty subsets {1}, {2}, and {1, 2}, so the left-hand side is $\frac11+\frac12+\frac1{1\cdot2}=2$. <em>Inductive step:</em> Assume that the statement is true for <em>k</em>. The set of the first <em>k</em> + 1 positive integers has many nonempty subsets, but they fall into three categories: a nonempty subset of the first <em>k</em> positive integers together with <em>k</em> + 1, a nonempty subset of the first <em>k</em> positive integers, or just {<em>k</em> + 1}. By the inductive hypothesis, the sum of the first category is <em>k</em>. For the second category, we can factor out 1∕(<em>k</em> + 1) from each term of the sum and what remains is just <em>k</em> by the inductive hypothesis, so this part of the sum is <em>k</em>∕(<em>k</em> + 1). Finally, the third category simply yields 1∕(<em>k</em> + 1). Hence, the entire summation is <em>k</em>+<em>k</em>∕(<em>k</em>+1)+1∕(<em>k</em>+1) = <em>k</em>+1.

[原题](dm-5-1.md#b388)

<a id="b34"></a>

<strong>67.</strong> <em>Basis step:</em> If <em>A</em><sub>1</sub> <em>⊆ A</em><sub>2</sub>, then <em>A</em><sub>1</sub> satisfies the condition of being a subset of each set in the collection; otherwise <em>A</em><sub>2</sub> <em>⊆ A</em><sub>1</sub>, so <em>A</em><sub>2</sub> satisfies the condition. <em>Inductive step:</em> Assume the inductive hypothesis, that the conditional statement is true for <em>k</em> sets, and suppose we are given <em>k</em> + 1 sets that satisfy the given conditions. By the inductive hypothesis, there must be a set <em>A</em><sub><em>i</em></sub> for some <em>i</em> ≤ <em>k</em> such that <em>A</em><sub><em>i</em></sub> <em>⊆ A</em><sub><em>j</em></sub> for 1 ≤ <em>j</em> ≤ <em>k</em>. If <em>A</em><sub><em>i</em></sub> <em>⊆ A</em><sub><em>k</em></sub><sub>+1</sub>, then we are done. Otherwise, we know that <em>A</em><sub><em>k</em></sub><sub>+1</sub> <em>⊆ A</em><sub><em>i</em></sub>, and this tells us that <em>A</em><sub><em>k</em></sub><sub>+1</sub> satisfies the condition of being a subset of <em>A</em><sub><em>j</em></sub> for 1 ≤ <em>j</em> ≤ <em>k</em> + 1.

[原题](dm-5-1.md#b394)

<a id="b35"></a>

<strong>69.</strong> <em>G</em>(1) = 0, <em>G</em>(2) = 1, <em>G</em>(3) = 3, <em>G</em>(4) = 4

[原题](dm-5-1.md#b397)

<a id="b36"></a>

<strong>71.</strong> To show that 2<em>n</em> − 4 calls are sufficient to exchange all the gossip, select persons 1, 2, 3, and 4 to be the central committee. Every person outside the central committee calls one person on the central committee. At this point the central committee members <em>as</em> <em>a</em> <em>group</em> know all the scandals. They then exchange information among themselves by making the calls 1-2, 3-4, 1-3, and 2-4 in that order. At this point, <em>every</em> central committee member knows all the scandals. Finally, again every person outside the central committee calls one person on the central committee, at which point everyone knows all the scandals. \[The total number of calls is (<em>n</em>−4)+4+(<em>n</em>−4) = 2<em>n</em>−4.\] That this cannot be done with fewer than 2<em>n</em> − 4 calls is much harder to prove; see Sandra M. Hedetniemi, Stephen T. Hedetniemi, and Arthur L. Liestman, “A survey of gossiping and broadcasting in communication networks,” <em>Networks</em> <strong>18</strong> (1988), no. 4, 319–349, for details.

[原题](dm-5-1.md#b399)

<a id="b37"></a>

<strong>73.</strong> We prove this by mathematical induction. The basis step (<em>n</em> = 2) is true tautologically. For <em>n</em> = 3, suppose that the intervals are (<em>a, b</em>), (<em>c, d</em>), and (<em>e, f</em> ), where without loss of generality we can assume that <em>a</em> ≤ <em>c</em> ≤ <em>e</em>. Because (<em>a, b</em>) ∩ (<em>e, f</em> ) ≠ ∅, we must have <em>e &lt; b</em>; for a similar reason, <em>e &lt; d</em>. It follows that the number halfway between <em>e</em> and the smaller of <em>b</em> and <em>d</em> is common to all three intervals. Now for the inductive step, assume that whenever we have <em>k</em> intervals that have pairwise nonempty intersections then there is a point common to all the intervals, and suppose that we are given intervals <em>I</em><sub>1</sub><em>, I</em><sub>2</sub>, … <em>, I</em><sub><em>k</em></sub><sub>+1</sub> that have pairwise nonempty intersections. For each <em>i</em> from 1 to <em>k</em>, let <em>J</em><sub><em>i</em></sub> = <em>I</em><sub><em>i</em></sub>∩<em>I</em><sub><em>k</em></sub><sub>+1</sub>. We claim that the collection <em>J</em><sub>1</sub><em>, J</em><sub>2</sub>, … <em>, J</em><sub><em>k</em></sub> satisfies the inductive hypothesis, that is, that $J_{i_{1}}\cap J_{i_{2}}\ne\emptyset$ for each choice of subscripts <em>i</em><sub>1</sub> and <em>i</em><sub>2</sub>. This follows from the <em>n</em> = 3 case proved above, using the sets $I_{i_{1}},I_{i_{2}}$ , and <em>I</em><sub><em>k</em></sub><sub>+1</sub>. We can now invoke the inductive hypothesis to conclude that there is a number common to all of the sets <em>J</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, … <em>, k</em>, which perforce is in the intersection of all the sets <em>I</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, … <em>, k</em> + 1.

[原题](dm-5-1.md#b401)

<a id="b38"></a>

<strong>75.</strong> <strong>a)</strong> The basis step is $\sum^{1}_{j=1}j/(j+1)!<1$, which is true because the left-hand side equals 1∕2. It does not follow from $\sum^{k}_{j=1}j/(j+1)!<1$ that $\sum^{k+1}_{j=1}j/(j+1)!<1$ because the amount by which $\sum^{k}_{j=1}j/(j+1)!$ is less than 1 could be less than (<em>k</em> + 1)∕(<em>k</em> + 2)!, the new term being added in. <strong>b)</strong> Basis step is the true statement that 1∕2! ≤ 1 − 1∕2!. Assuming inductive hypothesis <em>P</em>(<em>k</em>) that $\sum^{k}_{j=1}j/(j+1)!\leq1-1/(k+1)!$, it follows that $\sum\nolimits_{j=1}^{k+1}j/(j+1)!=\sum\nolimits_{j=1}^{k}j/(j+1)!+(k+1)/(k+2)!\le$ 1 − 1∕(<em>k</em> + 1)! + (<em>k</em> + 1)∕(<em>k</em> + 2)! = 1 − (<em>k</em> + 2)∕(<em>k</em> + 2)! + (<em>k</em> + 1)∕(<em>k</em> + 2)! = 1 − 1∕(<em>k</em> + 2)!, which is <em>P</em>(<em>k</em> + 1).

[原题](dm-5-1.md#b404)

<a id="b39"></a>

<strong>77.</strong> Pair up the people. Have the people stand at mutually distinct small distances from their partners but far away from everyone else. Then each person throws a pie at his or her partner, so everyone gets hit.

[原题](dm-5-1.md#b418)

<a id="b40"></a>

<strong>79.</strong>

[原题](dm-5-1.md#b420)

<a id="b41"></a>

![Solution · PDF 1022](../../assets/dm/p1022-fig01.svg)

<a id="b42"></a>

<strong>81.</strong> Let <em>P</em>(<em>n</em>) be the statement that every 2<sup><em>n</em></sup> × 2<sup><em>n</em></sup> × 2<sup><em>n</em></sup> checkerboard with a 1 × 1 × 1 cube removed can be covered by tiles that are 2 × 2 × 2 cubes each with a 1 × 1 × 1 cube removed. The basis step, <em>P</em>(1), holds because one tile coincides with the solid to be tiled. Now assume that <em>P</em>(<em>k</em>) holds. Now consider a 2<sup><em>k</em></sup><sup>+1</sup> × 2<sup><em>k</em></sup><sup>+1</sup> × 2<sup><em>k</em></sup><sup>+1</sup> cube with a 1 × 1 × 1 cube removed. Split this object into eight pieces using planes parallel to its faces and running through its center. The missing 1 × 1 × 1 piece occurs in one of these eight pieces. Now position one tile with its center at the center of the large object so that the missing 1 × 1 × 1 cube lies in the octant in which the large object is missing a 1 × 1 × 1 cube. This creates eight 2<sup><em>k</em></sup> × 2<sup><em>k</em></sup> × 2<sup><em>k</em></sup> cubes, each missing a 1 × 1 × 1 cube. By the inductive hypothesis we can fill each of these eight objects with tiles. Putting these tilings together produces the desired tiling.

[原题](dm-5-1.md#b426)

<a id="b43"></a>

<strong>83.</strong>

[原题](dm-5-1.md#b428)

<a id="b44"></a>

![Solution · PDF 1023](../../assets/dm/p1023-fig01.svg)

<a id="b45"></a>

<strong>85.</strong> Let <em>Q</em>(<em>n</em>) be <em>P</em>(<em>n</em> + <em>b</em> − 1). The statement that <em>P</em>(<em>n</em>) is true for <em>n</em> = <em>b, b</em> + 1<em>, b</em> + 2, … is the same as the statement that <em>Q</em>(<em>m</em>) is true for all positive integers <em>m</em>. We are given that <em>P</em>(<em>b</em>) is true \[i.e., that <em>Q</em>(1) is true\], and that <em>P</em>(<em>k</em>) → <em>P</em>(<em>k</em> + 1) for all <em>k</em> ≥ <em>b</em> \[i.e., that <em>Q</em>(<em>m</em>) → <em>Q</em>(<em>m</em> + 1) for all positive integers <em>m</em>\]. Therefore, by the principle of mathematical induction, <em>Q</em>(<em>m</em>) is true for all positive integers <em>m</em>.

[原题](dm-5-1.md#b430)

<a id="b46"></a>

## [Section 5.2](dm-5-2.md)

<a id="b47"></a>

<strong>1.</strong> <em>Basis step:</em> We are told we can run one mile, so <em>P</em>(1) is true. <em>Inductive step:</em> Assume the inductive hypothesis, that we can run any number of miles from 1 to <em>k</em>. We must show that we can run <em>k</em> + 1 miles. If <em>k</em> = 1, then we are already told that we can run two miles. If <em>k &gt;</em> 1, then the inductive hypothesis tells us that we can run <em>k</em> − 1 miles, so we can run (<em>k</em> − 1) + 2 = <em>k</em> + 1 miles.

[原题](dm-5-2.md#b94)

<a id="b48"></a>

<strong>3.</strong> <strong>a)</strong> <em>P</em>(8) is true, because we can form 8 cents of postage with one 3-cent stamp and one 5-cent stamp. <em>P</em>(9) is true, because we can form 9 cents of postage with three 3-cent stamps. <em>P</em>(10) is true, because we can form 10 cents of postage with two 5-cent stamps. <strong>b)</strong> The statement that using just 3-cent and 5-cent stamps we can form <em>j</em> cents postage for all <em>j</em> with 8 ≤ <em>j</em> ≤ <em>k</em>, where we assume that <em>k</em> ≥ 10 <strong>c)</strong> Assuming the inductive hypothesis, we can form <em>k</em> + 1 cents postage using just 3-cent and 5-cent stamps <strong>d)</strong> Because <em>k</em> ≥ 10, we know that <em>P</em>(<em>k</em> − 2) is true, that is, that we can form <em>k</em>−2 cents of postage. Put one more 3-cent stamp on the envelope, and we have formed <em>k</em> + 1 cents of postage. <strong>e)</strong> We have completed both the basis step and the inductive step, so by the principle of strong induction, the statement is true for every integer <em>n</em> greater than or equal to 8.

[原题](dm-5-2.md#b96)

<a id="b49"></a>

<strong>5.</strong> <strong>a)</strong> 4, 8, 11, 12, 15, 16, 19, 20, 22, 23, 24, 26, 27, 28, and all values greater than or equal to 30 <strong>b)</strong> Let <em>P</em>(<em>n</em>) be the statement that we can form <em>n</em> cents of postage using just 4-cent and 11-cent stamps. We want to prove that <em>P</em>(<em>n</em>) is true for all <em>n</em> ≥ 30. For the basis step, 30 = 11 + 11 + 4 + 4. Assume that we can form <em>k</em> cents of postage (the inductive hypothesis); we will show how to form <em>k</em> + 1 cents of postage. If the <em>k</em> cents included an 11-cent stamp, then replace it by three 4-cent stamps. Otherwise, <em>k</em> cents was formed from just 4-cent stamps. Because <em>k</em> ≥ 30, there must be at least eight 4-cent stamps involved.

[原题](dm-5-2.md#b108)

<a id="b50"></a>

Replace eight 4-cent stamps by three 11-cent stamps, and we have formed <em>k</em> + 1 cents in postage. <strong>c)</strong> <em>P</em>(<em>n</em>) is the same as in part (b). To prove that <em>P</em>(<em>n</em>) is true for all <em>n</em> ≥ 30, we check for the basis step that 30 = 11+11+4+4, 31 = 11+4+4+4+4+4, 32 = 4+4+4+4+4+4+4+4, and 33 = 11+11+11. For the inductive step, assume the inductive hypothesis, that <em>P</em>(<em>j</em>) is true for all <em>j</em> with 30 ≤ <em>j</em> ≤ <em>k</em>, where <em>k</em> is an arbitrary integer greater than or equal to 33. We want to show that <em>P</em>(<em>k</em> + 1) is true. Because <em>k</em>−3 ≥ 30, we know that <em>P</em>(<em>k</em>−3) is true, that is, that we can form <em>k</em>−3 cents of postage. Put one more 4-cent stamp on the envelope, and we have formed <em>k</em> + 1 cents of postage. In this proof, our inductive hypothesis was that <em>P</em>(<em>j</em>) was true for all values of <em>j</em> between 30 and <em>k</em> inclusive, rather than just that <em>P</em>(30) was true.

<a id="b51"></a>

<strong>7.</strong> We can form all amounts except $1 and $3. Let <em>P</em>(<em>n</em>) be the statement that we can form <em>n</em> dollars using just 2-dollar and 5-dollar bills. We want to prove that <em>P</em>(<em>n</em>) is true for all <em>n</em> ≥ 5. (It is clear that $1 and $3 cannot be formed and that $2 and $4 can be formed.) For the basis step, note that 5 = 5 and 6 = 2+2+2. Assume the inductive hypothesis, that <em>P</em>(<em>j</em>) is true for all <em>j</em> with 5 ≤ <em>j</em> ≤ <em>k</em>, where <em>k</em> is an arbitrary integer greater than or equal to 6. We want to show that <em>P</em>(<em>k</em> +1) is true. Because <em>k</em> − 1 ≥ 5, we know that <em>P</em>(<em>k</em> − 1) is true, that is, that we can form <em>k</em> − 1 dollars. Add another 2-dollar bill, and we have formed <em>k</em> + 1 dollars.

[原题](dm-5-2.md#b114)

<a id="b52"></a>

<strong>9.</strong> Let <em>P</em>(<em>n</em>) be the statement that there is no positive integer <em>b</em> such that $\sqrt{2}=n/b$. <em>Basis step:</em> <em>P</em>(1) is true because $\sqrt{2}>1\geq1/b$ for all positive integers <em>b</em>. <em>Inductive step:</em> Assume that <em>P</em>(<em>j</em>) is true for all <em>j</em> ≤ <em>k</em>, where <em>k</em> is an arbitrary positive integer; we prove that <em>P</em>(<em>k</em> +1) is true by contradiction. Assume that $\sqrt{2}=(k+1)/b$ for some positive integer <em>b</em>. Then 2<em>b</em><sup>2</sup> = (<em>k</em> + 1)<sup>2</sup>, so (<em>k</em> + 1)<sup>2</sup> is even, and hence, <em>k</em> + 1 is even. So write <em>k</em> + 1 = 2<em>t</em> for some positive integer <em>t</em>, whence 2<em>b</em><sup>2</sup> = 4<em>t</em><sup>2</sup> and <em>b</em><sup>2</sup> = 2<em>t</em><sup>2</sup>. By the same reasoning as before, <em>b</em> is even, so <em>b</em> = 2<em>s</em> for some positive integer <em>s</em>. Then $\sqrt{2}=(k+1)/b=(2t)/(2s)=t/s$. But <em>t</em> ≤ <em>k</em>, so this contradicts the inductive hypothesis, and our proof of the inductive step is complete.

[原题](dm-5-2.md#b116)

<a id="b53"></a>

<strong>11.</strong> <em>Basis step:</em> There are four base cases. If <em>n</em> = 1 = 4 ⋅ 0 + 1, then clearly the second player wins. If there are two, three, or four matches (<em>n</em> = 4⋅0+2, <em>n</em> = 4⋅0+3, or <em>n</em> = 4⋅1), then the first player can win by removing all but one match. <em>Inductive step:</em> Assume the strong inductive hypothesis, that in games with <em>k</em> or fewer matches, the first player can win if <em>k</em> ≡ 0, 2, or 3 (mod 4) and the second player can win if <em>k</em> ≡ 1 (mod 4). Suppose we have a game with <em>k</em> + 1 matches, with <em>k</em> ≥ 4. If <em>k</em> + 1 ≡ 0 (mod 4), then the first player can remove three matches, leaving <em>k</em> − 2 matches for the other player. Because <em>k</em> − 2 ≡ 1 (mod 4), by the inductive hypothesis, this is a game that the second player at that point (who is the first player in our game) can win. Similarly, if <em>k</em> + 1 ≡ 2 (mod 4), then the first player can remove one match; and if <em>k</em> + 1 ≡ 3 (mod 4), then the first player can remove two matches. Finally, if <em>k</em> + 1 ≡ 1 (mod 4), then the first player must leave <em>k</em>, <em>k</em> − 1, or <em>k</em> − 2 matches for the other player. Because <em>k</em> ≡ 0 (mod 4), <em>k</em> − 1 ≡ 3 (mod 4), and <em>k</em>−2 ≡ 2 (mod 4), by the inductive hypothesis, this is a game that the first player at that point (who is the second player in our game) can win.

[原题](dm-5-2.md#b118)

<a id="b54"></a>

<strong>13.</strong> Let <em>P</em>(<em>n</em>) be the statement that exactly <em>n</em> − 1 moves are required to assemble a puzzle with <em>n</em> pieces. Now <em>P</em>(1) is trivially true. Assume that <em>P</em>(<em>j</em>) is true for all <em>j</em> ≤ <em>k</em>, and consider a puzzle with <em>k</em> + 1 pieces. The final move must be the joining of two blocks, of size <em>j</em> and <em>k</em> + 1 − <em>j</em> for some integer <em>j</em> with 1 ≤ <em>j</em> ≤ <em>k</em>. By the inductive hypothesis, it required <em>j</em> − 1 moves to construct the one block, and <em>k</em> + 1 − <em>j</em> − 1 = <em>k</em> − <em>j</em> moves to construct the other. Therefore, 1+(<em>j</em>−1)+(<em>k</em> −<em>j</em>) = <em>k</em> moves are required in all, so <em>P</em>(<em>k</em> +1) is true.

[原题](dm-5-2.md#b120)

<a id="b55"></a>

<strong>15.</strong> Let the Chomp board have <em>n</em> rows and <em>n</em> columns. We claim that the first player can win the game by making the first move to leave just the top row and leftmost column. Let <em>P</em>(<em>n</em>) be the statement that if a player has presented his opponent with a Chomp configuration consisting of just <em>n</em> cookies in the top row and <em>n</em> cookies in the leftmost column, then he can win the game. We will prove ∀<em>nP</em>(<em>n</em>) by strong induction. We know that <em>P</em>(1) is true, because the opponent is forced to take the poisoned cookie at his first turn. Fix <em>k</em> ≥ 1 and assume that <em>P</em>( <em>j</em>) is true for all <em>j</em> ≤ <em>k</em>. We claim that <em>P</em>(<em>k</em>+1) is true. It is the opponent’s turn to move. If she picks the poisoned cookie, then the game is over and she loses. Otherwise, assume she picks the cookie in the top row in column <em>j</em>, or the cookie in the left column in row <em>j</em>, for some <em>j</em> with 2 ≤ <em>j</em> ≤ <em>k</em> + 1. The first player now picks the cookie in the left column in row <em>j</em>, or the cookie in the top row in column <em>j</em>, respectively. This leaves the position covered by <em>P</em>(<em>j</em> − 1) for his opponent, so by the inductive hypothesis, he can win.

[原题](dm-5-2.md#b122)

<a id="b56"></a>

<strong>17.</strong> Let <em>P</em>(<em>n</em>) be the statement that if a simple polygon with <em>n</em> sides is triangulated, then at least two of the triangles in the triangulation have two sides that border the exterior of the polygon. We will prove ∀<em>n</em> ≥ 4 <em>P</em>(<em>n</em>). The statement is true for <em>n</em> = 4, because there is only one diagonal, leaving two triangles with the desired property. Fix <em>k</em> ≥ 4 and assume that <em>P</em>(<em>j</em>) is true for all <em>j</em> with 4 ≤ <em>j</em> ≤ <em>k</em>. Consider a polygon with <em>k</em>+1 sides, and some triangulation of it. Pick one of the diagonals in this triangulation. First suppose that this diagonal divides the polygon into one triangle and one polygon with <em>k</em> sides. Then the triangle has two sides that border the exterior. Furthermore, the <em>k</em>-gon has, by the inductive hypothesis, two triangles that have two sides that border the exterior of that <em>k</em>-gon, and only one of these triangles can fail to be a triangle that has two sides that border the exterior of the original polygon. The only other case is that this diagonal divides the polygon into two polygons with <em>j</em> sides and <em>k</em> + 3 − <em>j</em> sides for some <em>j</em> with 4 ≤ <em>j</em> ≤ <em>k</em> − 1. By the inductive hypothesis, each of these two polygons has two triangles that have two sides that border their exterior, and in each case only one of these triangles can fail to be a triangle that has two sides that border the exterior of the original polygon.

[原题](dm-5-2.md#b124)

<a id="b57"></a>

<strong>19.</strong> Let <em>P</em>(<em>n</em>) be the statement that the area of a simple polygon with <em>n</em> sides and vertices all at lattice points is given by <em>I</em>(<em>P</em>) + <em>B</em>(<em>P</em>)∕2 − 1. We will prove <em>P</em>(<em>n</em>) for all <em>n</em> ≥ 3. We begin with an additivity lemma: If <em>P</em> is a simple polygon with all vertices at lattice points, divided into polygons <em>P</em><sub>1</sub> and <em>P</em><sub>2</sub> by a diagonal, then <em>I</em>(<em>P</em>) + <em>B</em>(<em>P</em>)∕2 − 1 = \[<em>I</em>(<em>P</em><sub>1</sub>) + <em>B</em>(<em>P</em><sub>1</sub>)∕2 − 1\] + \[<em>I</em>(<em>P</em><sub>2</sub>) + <em>B</em>(<em>P</em><sub>2</sub>)∕2 − 1\]. To prove this, suppose there are <em>k</em> lattice points on the diagonal, not counting its endpoints. Then <em>I</em>(<em>P</em>) = <em>I</em>(<em>P</em><sub>1</sub>) + <em>I</em>(<em>P</em><sub>2</sub>) + <em>k</em> and <em>B</em>(<em>P</em>) = <em>B</em>(<em>P</em><sub>1</sub>) + <em>B</em>(<em>P</em><sub>2</sub>) − 2<em>k</em> − 2; and the result follows by simple algebra.

[原题](dm-5-2.md#b126)

<a id="b58"></a>

What this says in particular is that if Pick’s formula gives the correct area for <em>P</em><sub>1</sub> and <em>P</em><sub>2</sub>, then it must give the correct formula for <em>P</em>, whose area is the sum of the areas for <em>P</em><sub>1</sub> and <em>P</em><sub>2</sub>; and similarly if Pick’s formula gives the correct area for <em>P</em> and one of the <em>P</em><sub><em>i</em></sub>’s, then it must give the correct formula for the other <em>P</em><sub><em>i</em></sub>. Next we prove the theorem for rectangles whose sides are parallel to the coordinate axes. Such a rectangle necessarily has vertices at (<em>a, b</em>), (<em>a, c</em>), (<em>d, b</em>), and (<em>d, c</em>), where <em>a</em>, <em>b</em>, <em>c</em>, and <em>d</em> are integers with <em>b &lt; c</em> and <em>a &lt; d</em>. Its area is (<em>c</em> − <em>b</em>)(<em>d</em> − <em>a</em>). Also, <em>B</em> = 2(<em>c</em> − <em>b</em> + <em>d</em> − <em>a</em>) and <em>I</em> = (<em>c</em>−<em>b</em>−1)(<em>d</em> −<em>a</em>−1) = (<em>c</em>−<em>b</em>)(<em>d</em> −<em>a</em>)−(<em>c</em>−<em>b</em>)−(<em>d</em> −<em>a</em>)+1. Therefore, <em>I</em>+<em>B</em>∕2−1 = (<em>c</em>−<em>b</em>)(<em>d</em>−<em>a</em>)−(<em>c</em>−<em>b</em>)−(<em>d</em>−<em>a</em>)+1+(<em>c</em>− <em>b</em> + <em>d</em> − <em>a</em>) − 1 = (<em>c</em> − <em>b</em>)(<em>d</em> − <em>a</em>), which is the desired area. Next consider a right triangle whose legs are parallel to the coordinate axes. This triangle is half a rectangle of the type just considered, for which Pick’s formula holds, so by the additivity lemma, it holds for the triangle as well. (The values of <em>B</em> and <em>I</em> are the same for each of the two triangles, so if Picks’s formula gave an answer that was either too small or too large, then it would give a correspondingly wrong answer for the rectangle.) For the next step, consider an arbitrary triangle with vertices at lattice points that is not of the type already considered. Embed it in as small a rectangle as possible. There are several possible ways this can happen, but in any case (and adding one more edge in one case), the rectangle will have been partitioned into the given triangle and two or three right triangles with sides parallel to the coordinate axes. Again by the additivity lemma, we are guaranteed that Pick’s formula gives the correct area for the given triangle. This completes the proof of <em>P</em>(3), the basis step in our strong induction proof. For the inductive step, given an arbitrary polygon, use Lemma 1 in the text to split it into two polygons. Then by the additivity lemma above and the inductive hypothesis, we know that Pick’s formula gives the correct area for this polygon.

<a id="b59"></a>

<strong>21.</strong> <strong>a)</strong> In the left figure ∠<em>abp</em> is smallest, but $\overline{bp}$ is not an interior diagonal. <strong>b)</strong> In the right figure $\overline{bd}$ is not an interior diagonal. <strong>c)</strong> In the right figure $\overline{bd}$ is not an interior diagonal.

[原题](dm-5-2.md#b128)

<a id="b60"></a>

<strong>23.</strong> <strong>a)</strong> When we try to prove the inductive step and find a triangle in each subpolygon with at least two sides bordering the exterior, it may happen in each case that the triangle we are guaranteed in fact borders the diagonal (which is part of the boundary of that polygon). This leaves us with no triangles guaranteed to touch the boundary of the <em>original</em> polygon. <strong>b)</strong> We proved the stronger statement ∀<em>n</em> ≥ 4 <em>T</em>(<em>n</em>) in Exercise 17.

[原题](dm-5-2.md#b137)

<a id="b61"></a>

<strong>25.</strong> <strong>a)</strong> The inductive step here allows us to conclude that <em>P</em>(3), <em>P</em>(5), … are all true, but we can conclude nothing about <em>P</em>(2), <em>P</em>(4), … <em>.</em> <strong>b)</strong> <em>P</em>(<em>n</em>) is true for all positive integers <em>n</em>, using strong induction. <strong>c)</strong> The inductive step here enables us to conclude that <em>P</em>(2), <em>P</em>(4), <em>P</em>(8), <em>P</em>(16), ...are all true, but we can conclude nothing about <em>P</em>(<em>n</em>) when <em>n</em> is not a power of 2. <strong>d)</strong> This is mathematical induction; we can conclude that <em>P</em>(<em>n</em>) is true for all positive integers <em>n</em>.

[原题](dm-5-2.md#b141)

<a id="b62"></a>

<strong>27.</strong> Suppose, for a proof by contradiction, that there is some positive integer <em>n</em> such that <em>P</em>(<em>n</em>) is not true. Let <em>m</em> be the smallest positive integer greater than <em>n</em> for which <em>P</em>(<em>m</em>) <em>is</em> true; we know that such an <em>m</em> exists because <em>P</em>(<em>m</em>) is true for infinitely many values of <em>m</em>. But we know that <em>P</em>(<em>m</em>) → <em>P</em>(<em>m</em> − 1), so <em>P</em>(<em>m</em> − 1) is also true. Thus, <em>m</em> − 1 cannot be greater than <em>n</em>, so <em>m</em> − 1 = <em>n</em> and <em>P</em>(<em>n</em>) is in fact true. This contradiction shows that <em>P</em>(<em>n</em>) is true for all <em>n</em>.

[原题](dm-5-2.md#b151)

<a id="b63"></a>

<strong>29.</strong> The error is in going from the base case <em>n</em> = 0 to the next case, <em>n</em> = 1; we cannot write 1 as the sum of two smaller natural numbers.

[原题](dm-5-2.md#b153)

<a id="b64"></a>

<strong>31.</strong> Assume that the well-ordering property holds. Suppose that <em>P</em>(1) is true and that the conditional statement \[<em>P</em>(1) ∧ <em>P</em>(2) ∧ ⋯ ∧ <em>P</em>(<em>n</em>)\] → <em>P</em>(<em>n</em> + 1) is true for every positive integer <em>n</em>. Let <em>S</em> be the set of positive integers <em>n</em> for which <em>P</em>(<em>n</em>) is false. We will show <em>S</em> = ∅. Assume that <em>S</em> ≠ ∅. Then by the well-ordering property there is a least integer <em>m</em> in <em>S</em>. We know that <em>m</em> cannot be 1 because <em>P</em>(1) is true. Because <em>n</em> = <em>m</em> is the least integer such that <em>P</em>(<em>n</em>) is false, <em>P</em>(1)<em>, P</em>(2), … <em>, P</em>(<em>m</em> − 1) are true, and <em>m</em> − 1 ≥ 1. Because \[<em>P</em>(1) ∧ <em>P</em>(2) ∧ ⋯ ∧ <em>P</em>(<em>m</em> − 1)\] → <em>P</em>(<em>m</em>) is true, it follows that <em>P</em>(<em>m</em>) must also be true, which is a contradiction. Hence, <em>S</em> = ∅.

[原题](dm-5-2.md#b161)

<a id="b65"></a>

<strong>33.</strong> In each case, give a proof by contradiction based on a “smallest counterexample,” that is, values of <em>n</em> and <em>k</em> such that <em>P</em>(<em>n, k</em>) is not true and <em>n</em> and <em>k</em> are smallest in some sense. <strong>a)</strong> Choose a counterexample with <em>n</em> + <em>k</em> as small as possible. We cannot have <em>n</em> = 1 and <em>k</em> = 1, because we are given that <em>P</em>(1, 1) is true. Therefore, either <em>n &gt;</em> 1 or <em>k &gt;</em> 1. In the former case, by our choice of counterexample, we know that <em>P</em>(<em>n</em> − 1<em>, k</em>) is true. But the inductive step then forces <em>P</em>(<em>n, k</em>) to be true, a contradiction. The latter case is similar. So our supposition that there is a counterexample must be wrong, and <em>P</em>(<em>n, k</em>) is true in all cases. <strong>b)</strong> Choose a counterexample with <em>n</em> as small as possible. We cannot have <em>n</em> = 1, because we are given that <em>P</em>(1<em>, k</em>) is true for all <em>k</em>. Therefore, <em>n &gt;</em> 1. By our choice of counterexample, we know that <em>P</em>(<em>n</em> − 1<em>, k</em>) is true. But the inductive step then forces <em>P</em>(<em>n, k</em>) to be true, a contradiction. <strong>c)</strong> Choose a counterexample with <em>k</em> as small as possible. We cannot have <em>k</em> = 1, because we are given that <em>P</em>(<em>n,</em> 1) is true for all <em>n</em>. Therefore, <em>k &gt;</em> 1. By our choice of counterexample, we know that <em>P</em>(<em>n, k</em> − 1) is true. But the inductive step then forces <em>P</em>(<em>n, k</em>) to be true, a contradiction.

[原题](dm-5-2.md#b165)

<a id="b66"></a>

<strong>35.</strong> Let <em>P</em>(<em>n</em>) be the statement that if <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub> are <em>n</em> distinct real numbers, then <em>n</em> − 1 multiplications are used to find the product of these numbers no matter how parentheses are inserted in the product. We will prove that <em>P</em>(<em>n</em>) is true using strong induction. The basis case <em>P</em>(1) is true because 1−1 = 0 multiplications are required to find the product of <em>x</em><sub>1</sub>, a product with only one factor. Suppose that <em>P</em>(<em>k</em>) is true for 1 ≤ <em>k</em> ≤ <em>n</em>. The last multiplication used to find the product of the <em>n</em> + 1 distinct real numbers <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub><em>, x</em><sub><em>n</em></sub><sub>+1</sub> is a multiplication of the product of the first <em>k</em> of these numbers for some <em>k</em> and the product of the last <em>n</em> + 1 − <em>k</em> of them. By the inductive hypothesis, <em>k</em> − 1 multiplications are used to find the product of <em>k</em> of the numbers, no matter how parentheses were inserted in the product of these numbers, and <em>n</em> − <em>k</em> multiplications are used to find the product of the other <em>n</em> + 1 − <em>k</em> of them, no matter how parentheses were inserted in the product of these numbers. Because one more multiplication is required to find the product of all <em>n</em> + 1 numbers, the total number of multiplications used equals (<em>k</em> − 1) + (<em>n</em> − <em>k</em>) + 1 = <em>n</em>. Hence,

[原题](dm-5-2.md#b170)

<a id="b67"></a>

<em>P</em>(<em>n</em> + 1) is true.

<a id="b68"></a>

<strong>37.</strong> Assume that <em>a</em> = <em>dq</em> + <em>r</em> = <em>dq</em><sup>′</sup> + <em>r</em><sup>′</sup> with 0 ≤ <em>r &lt; d</em> and 0 ≤ <em>r</em><sup>′</sup> <em>&lt; d</em>. Then <em>d</em>(<em>q</em> − <em>q</em><sup>′</sup>) = <em>r</em><sup>′</sup> − <em>r</em>. It follows that <em>d</em> divides <em>r</em><sup>′</sup> − <em>r</em>. Because −<em>d &lt; r</em><sup>′</sup> − <em>r &lt; d</em>, we have <em>r</em><sup>′</sup> − <em>r</em> = 0. Hence, <em>r</em><sup>′</sup> = <em>r</em>. It follows that <em>q</em> = <em>q</em><sup>′</sup>.

[原题](dm-5-2.md#b177)

<a id="b69"></a>

<strong>39.</strong> This is a paradox caused by self-reference. The answer is “no.” There are a finite number of English words, so only a finite number of strings of 15 words or fewer; therefore, only a finite number of positive integers can be so described, not all of them.

[原题](dm-5-2.md#b179)

<a id="b70"></a>

<strong>41.</strong> Suppose that the well-ordering property were false. Let <em>S</em> be a nonempty set of nonnegative integers that has no least element. Let <em>P</em>(<em>n</em>) be the statement “<em>i</em> ∉ <em>S</em> for <em>i</em> = 0, 1, … <em>, n</em>.” <em>P</em>(0) is true because if 0 ∈ <em>S</em> then <em>S</em> has a least element, namely, 0. Now suppose that <em>P</em>(<em>n</em>) is true. Thus, 0 ∉ <em>S,</em> 1 ∉ <em>S,</em> … <em>, n</em> ∉ <em>S</em>. Now, <em>n</em> + 1 cannot be in <em>S</em>, for if it were, it would be its least element. Thus, <em>P</em>(<em>n</em> + 1) is true. So by the principle of mathematical induction, <em>n</em> ∉ <em>S</em> for all nonnegative integers <em>n</em>. Thus, <em>S</em> = ∅, a contradiction.

[原题](dm-5-2.md#b181)

<a id="b71"></a>

<strong>43.</strong> Strong induction implies the principle of mathematical induction, for if one has shown that <em>P</em>(<em>k</em>) → <em>P</em>(<em>k</em> + 1) is true, then one has also shown that \[<em>P</em>(1) ∧ ⋯ ∧ <em>P</em>(<em>k</em>)\] → <em>P</em>(<em>k</em> + 1) is true. By Exercise 41, the principle of mathematical induction implies the well-ordering property. Therefore, by assuming strong induction as an axiom, we can prove the well-ordering property.

[原题](dm-5-2.md#b183)

<a id="b72"></a>

## [Section 5.3](dm-5-3.md)

<a id="b73"></a>

<strong>1.</strong> <strong>a)</strong> <em>f</em> (1) = 3, <em>f</em> (2) = 5, <em>f</em> (3) = 7, <em>f</em> (4) = 9 <strong>b)</strong> <em>f</em> (1) = 3, <em>f</em> (2) = 9, <em>f</em> (3) = 27, <em>f</em> (4) = 81 <strong>c)</strong> <em>f</em> (1) = 2, <em>f</em> (2) = 4, <em>f</em> (3) = 16, <em>f</em> (4) = 65,536 <strong>d)</strong> <em>f</em> (1) = 3, <em>f</em> (2) = 13, <em>f</em> (3) = 183, <em>f</em> (4) = 33,673

[原题](dm-5-3.md#b172)

<a id="b74"></a>

<strong>3.</strong> <strong>a)</strong> <em>f</em> (2) = −1, <em>f</em> (3) = 5, <em>f</em> (4) = 2, <em>f</em> (5) = 17 <strong>b)</strong> <em>f</em> (2) = −4, <em>f</em> (3) = 32, <em>f</em> (4) = −4096, <em>f</em> (5) = 536,870,912 <strong>c)</strong> <em>f</em> (2) = 8, <em>f</em> (3) = 176, <em>f</em> (4) = 92,672, <em>f</em> (5) = 25,764,174,848 <strong>d)</strong> $f(2)=-\tfrac12,f(3)=-4,f(4)=\tfrac18,f(5)=-32$

[原题](dm-5-3.md#b182)

<a id="b75"></a>

<strong>5.</strong> <strong>a)</strong> Not valid <strong>b)</strong> <em>f</em> (<em>n</em>) = 1 − <em>n</em>. <em>Basis step:</em> <em>f</em> (0) = 1 = 1 − 0. <em>Inductive</em> <em>step:</em> if <em>f</em> (<em>k</em>) = 1−<em>k</em>, then <em>f</em> (<em>k</em> +1) = <em>f</em> (<em>k</em>)−1 = 1−<em>k</em> −1 = 1− (<em>k</em> + 1). <strong>c)</strong> <em>f</em> (<em>n</em>) = 4 − <em>n</em> if <em>n &gt;</em> 0, and <em>f</em> (0) = 2. <em>Basis step:</em> <em>f</em> (0) = 2 and <em>f</em> (1) = 3 = 4 − 1. <em>Inductive step</em> (with <em>k</em> ≥ 1): <em>f</em> (<em>k</em> + 1) = <em>f</em> (<em>k</em>) − 1 = (4 − <em>k</em>) − 1 = 4 − (<em>k</em> + 1). <strong>d)</strong> <em>f</em> (<em>n</em>) = 2<sup>⌊(<em>n</em>+1)∕2⌋</sup>. <em>Basis step:</em> <em>f</em> (0) = 1 = 2<sup>⌊(0+1)∕2⌋</sup> and <em>f</em>(1) = 2 = 2<sup>⌊(1+1)∕2⌋</sup>. <em>Inductive step</em> (with <em>k</em> ≥ 1): <em>f</em>(<em>k</em> + 1) = 2<em>f</em>(<em>k</em> − 1) = 2 ⋅ 2<sup>⌊<em>k</em>∕2⌋</sup> = 2<sup>⌊<em>k</em>∕2⌋+1</sup> = 2<sup>⌊((<em>k</em>+1)+1)∕2⌋</sup>. <strong>e)</strong> <em>f</em> (<em>n</em>) = 3<sup><em>n</em></sup>. <em>Basis step:</em> Trivial. <em>Inductive step:</em> For odd <em>n</em>, <em>f</em> (<em>n</em>) = 3<em>f</em> (<em>n</em> − 1) = 3 ⋅ 3<sup><em>n</em></sup><sup>−1</sup> = 3<sup><em>n</em></sup>; and for even <em>n &gt;</em> 1, <em>f</em> (<em>n</em>) = 9<em>f</em> (<em>n</em> − 2) = 9 ⋅ 3<sup><em>n</em></sup><sup>−2</sup> = 3<sup><em>n</em></sup>.

[原题](dm-5-3.md#b192)

<a id="b76"></a>

<strong>7.</strong> There are many possible correct answers. We will supply relatively simple ones. <strong>a)</strong> <em>a</em><sub><em>n</em></sub><sub>+1</sub> = <em>a</em><sub><em>n</em></sub> +6 for <em>n</em> ≥ 1 and <em>a</em><sub>1</sub> = 6 <strong>b)</strong> <em>a</em><sub><em>n</em></sub><sub>+1</sub> = <em>a</em><sub><em>n</em></sub> +2 for <em>n</em> ≥ 1 and <em>a</em><sub>1</sub> = 3 <strong>c)</strong> <em>a</em><sub><em>n</em></sub><sub>+1</sub> = 10<em>a</em><sub><em>n</em></sub> for <em>n</em> ≥ 1 and <em>a</em><sub>1</sub> = 10 <strong>d)</strong> <em>a</em><sub><em>n</em></sub><sub>+1</sub> = <em>a</em><sub><em>n</em></sub> for <em>n</em> ≥ 1 and <em>a</em><sub>1</sub> = 5

[原题](dm-5-3.md#b204)

<a id="b77"></a>

<strong>9.</strong> <em>F</em>(0) = 0<em>, F</em>(<em>n</em>) = <em>F</em>(<em>n</em> − 1) + <em>n</em> for <em>n</em> ≥ 1

[原题](dm-5-3.md#b214)

<a id="b78"></a>

<strong>11.</strong> <em>P</em><sub><em>m</em></sub>(0) = 0<em>, P</em><sub><em>m</em></sub>(<em>n</em> + 1) = <em>P</em><sub><em>m</em></sub>(<em>n</em>) + <em>m</em>

[原题](dm-5-3.md#b216)

<a id="b79"></a>

<strong>13.</strong> Let <em>P</em>(<em>n</em>) be “<em>f</em><sub>1</sub> + <em>f</em><sub>3</sub> + ⋯ + <em>f</em><sub>2</sub><sub><em>n</em></sub><sub>−1</sub> = <em>f</em><sub>2</sub><sub><em>n</em></sub>.” <em>Basis step:</em> <em>P</em>(1) is true because <em>f</em><sub>1</sub> = 1 = <em>f</em><sub>2</sub>. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then <em>f</em><sub>1</sub> +<em>f</em><sub>3</sub> + ⋯ + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>−1</sub> +<em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub>2</sub><sub><em>k</em></sub> +<em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+2</sub> +<em>f</em><sub>2(</sub><sub><em>k</em></sub><sub>+1)</sub>.

[原题](dm-5-3.md#b219)

<a id="b80"></a>

<strong>15.</strong> <em>Basis step:</em> $f_{0}f_{1}+f_{1}f_{2}=0\cdot1+1\cdot1=1^{2}=f^{2}_{2}$ . <em>In</em><em>ductive step:</em> Assume that $f_0f_1+f_1f_2+\cdots+f_{2k-1}f_{2k}=f_{2k}^2$. Then <em>f</em><sub>0</sub><em>f</em><sub>1</sub> + <em>f</em><sub>1</sub><em>f</em><sub>2</sub> + ⋯ + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>−1</sub><em>f</em><sub>2</sub><sub><em>k</em></sub> + <em>f</em><sub>2</sub><sub><em>k</em></sub><em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub> + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+2</sub> = $f^{2}_{2k}+f_{2k}f_{2k+1}+f_{2k+1}f_{2k+2}$ = <em>f</em><sub>2</sub><sub><em>k</em></sub>(<em>f</em><sub>2</sub><sub><em>k</em></sub> + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub>) + <em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub>2</sub><sub><em>k</em></sub><sub>+2</sub> = $f_{2k}f_{2k+2}+f_{2k+1}f_{2k+2}=(f_{2k}+f_{2k+1})f_{2k+2}=f_{2k+2}^2$.

[原题](dm-5-3.md#b221)

<a id="b81"></a>

<strong>17.</strong> The number of divisions used by the Euclidean algorithm to find gcd(<em>f</em><sub><em>n</em></sub><sub>+1</sub><em>, f</em><sub><em>n</em></sub>) is 0 for <em>n</em> = 0, 1 for <em>n</em> = 1, and <em>n</em> − 1 for <em>n</em> ≥ 2. To prove this result for <em>n</em> ≥ 2 we use mathematical induction. For <em>n</em> = 2, one division shows that gcd(<em>f</em><sub>3</sub><em>, f</em><sub>2</sub>) = gcd(2, 1) = gcd(1, 0) = 1. Now assume that <em>k</em>−1 divisions are used to find gcd(<em>f</em><sub><em>k</em></sub><sub>+1</sub><em>, f</em><sub><em>k</em></sub>). To find gcd(<em>f</em><sub><em>k</em></sub><sub>+2</sub><em>, f</em><sub><em>k</em></sub><sub>+1</sub>), first divide <em>f</em><sub><em>k</em></sub><sub>+2</sub> by <em>f</em><sub><em>k</em></sub><sub>+1</sub> to obtain <em>f</em><sub><em>k</em></sub><sub>+2</sub> = 1 ⋅ <em>f</em><sub><em>k</em></sub><sub>+1</sub> + <em>f</em><sub><em>k</em></sub>. After one division we have gcd(<em>f</em><sub><em>k</em></sub><sub>+2</sub><em>, f</em><sub><em>k</em></sub><sub>+1</sub>) = gcd(<em>f</em><sub><em>k</em></sub><sub>+1</sub><em>, f</em><sub><em>k</em></sub>). By the inductive hypothesis it follows that exactly <em>k</em> − 1 more divisions are required. This shows that <em>k</em> divisions are required to find gcd(<em>f</em><sub><em>k</em></sub><sub>+2</sub><em>, f</em><sub><em>k</em></sub><sub>+1</sub>), finishing the inductive proof.

[原题](dm-5-3.md#b223)

<a id="b82"></a>

<strong>19.</strong> |<em>A</em>| = −1. Hence, |<em>A</em><sup><em>n</em></sup>| = (−1)<sup><em>n</em></sup>. It follows that $f_{n+1}f_{n-1}-f^{2}_{n}=(-1)^{n}$.

[原题](dm-5-3.md#b229)

<a id="b83"></a>

<strong>21.</strong> <strong>a)</strong> Proof by induction. <em>Basis step:</em> For <em>n</em> = 1, max(−<em>a</em><sub>1</sub>) = −<em>a</em><sub>1</sub> = − min(<em>a</em><sub>1</sub>). For <em>n</em> = 2, there are two cases. If <em>a</em><sub>2</sub> ≥ <em>a</em><sub>1</sub>, then −<em>a</em><sub>1</sub> ≥ −<em>a</em><sub>2</sub>, so max(−<em>a</em><sub>1</sub>, −<em>a</em><sub>2</sub>) = −<em>a</em><sub>1</sub> = − min(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>). If <em>a</em><sub>2</sub> <em>&lt;</em> <em>a</em><sub>1</sub>, then −<em>a</em><sub>1</sub> <em>&lt;</em> −<em>a</em><sub>2</sub>, so max(−<em>a</em><sub>1</sub>, −<em>a</em><sub>2</sub>) = −<em>a</em><sub>2</sub> = − min(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>). <em>Inductive step:</em> Assume true for <em>k</em> with <em>k</em> ≥ 2. Then max(−<em>a</em><sub>1</sub>, −<em>a</em><sub>2</sub>, … , −<em>a</em><sub><em>k</em></sub>, −<em>a</em><sub><em>k</em></sub><sub>+1</sub>) = max(max(−<em>a</em><sub>1</sub>, … , −<em>a</em><sub><em>k</em></sub>), −<em>a</em><sub><em>k</em></sub><sub>+1</sub>) = max(− min(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>k</em></sub>), −<em>a</em><sub><em>k</em></sub><sub>+1</sub>) = − min(min(<em>a</em><sub>1</sub>, … <em>, a</em><sub><em>k</em></sub>), <em>a</em><sub><em>k</em></sub><sub>+1</sub>) = − min(<em>a</em><sub>1</sub>, … <em>,</em> <em>a</em><sub><em>k</em></sub><sub>+1</sub>). <strong>b)</strong> Proof by mathematical induction. <em>Basis step:</em> For <em>n</em> = 1, the result is the identity <em>a</em><sub>1</sub>+<em>b</em><sub>1</sub> = <em>a</em><sub>1</sub> +<em>b</em><sub>1</sub>. For <em>n</em> = 2, first consider the case in which <em>a</em><sub>1</sub> + <em>b</em><sub>1</sub> ≥ <em>a</em><sub>2</sub> + <em>b</em><sub>2</sub>. Then max(<em>a</em><sub>1</sub> + <em>b</em><sub>1</sub><em>, a</em><sub>2</sub>+<em>b</em><sub>2</sub>) = <em>a</em><sub>1</sub>+<em>b</em><sub>1</sub>. Also note that <em>a</em><sub>1</sub> ≤ max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>) and <em>b</em><sub>1</sub> ≤ max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>), so <em>a</em><sub>1</sub>+<em>b</em><sub>1</sub> ≤ max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>)+max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>). Therefore, max(<em>a</em><sub>1</sub> + <em>b</em><sub>1</sub><em>, a</em><sub>2</sub> + <em>b</em><sub>2</sub>) = <em>a</em><sub>1</sub> + <em>b</em><sub>1</sub> ≤ max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>) + max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>). The case with <em>a</em><sub>1</sub> + <em>b</em><sub>1</sub> <em>&lt;</em> <em>a</em><sub>2</sub> + <em>b</em><sub>2</sub> is similar. <em>In</em><em>ductive step:</em> Assume that the result is true for <em>k</em>. Then max(<em>a</em><sub>1</sub> + <em>b</em><sub>1</sub><em>, a</em><sub>2</sub> + <em>b</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub> + <em>b</em><sub><em>k</em></sub><em>, a</em><sub><em>k</em></sub><sub>+1</sub> + <em>b</em><sub><em>k</em></sub><sub>+1</sub>) = max(max(<em>a</em><sub>1</sub> + <em>b</em><sub>1</sub><em>, a</em><sub>2</sub> + <em>b</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub> + <em>b</em><sub><em>k</em></sub>), <em>a</em><sub><em>k</em></sub><sub>+1</sub> + <em>b</em><sub><em>k</em></sub><sub>+1</sub>) ≤ max(max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub>) + max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>k</em></sub>), <em>a</em><sub><em>k</em></sub><sub>+1</sub> + <em>b</em><sub><em>k</em></sub><sub>+1</sub>) ≤ max(max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub>), <em>a</em><sub><em>k</em></sub><sub>+1</sub>) + max(max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>k</em></sub>)<em>, b</em><sub><em>k</em></sub><sub>+1</sub>) = max(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub><em>, a</em><sub><em>k</em></sub><sub>+1</sub>) + max(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>k</em></sub><em>, b</em><sub><em>k</em></sub><sub>+1</sub>). <strong>c)</strong> Same as part (b), but replace every occurrence of “max” by “min” and invert each inequality.

[原题](dm-5-3.md#b231)

<a id="b84"></a>

<strong>23.</strong> 5 ∈ <em>S</em>, and <em>x</em> + <em>y</em> ∈ <em>S</em> if <em>x, y</em> ∈ <em>S</em><em>.</em>

[原题](dm-5-3.md#b236)

<a id="b85"></a>

<strong>25.</strong> <strong>a)</strong> 0 ∈ <em>S</em>, and if <em>x</em> ∈ <em>S</em>, then <em>x</em> + 2 ∈ <em>S</em> and <em>x</em> − 2 ∈ <em>S</em>. <strong>b)</strong> 2 ∈ <em>S</em>, and if <em>x</em> ∈ <em>S</em>, then <em>x</em>+3 ∈ <em>S</em>. <strong>c)</strong> 1 ∈ <em>S,</em> 2 ∈ <em>S,</em> 3 ∈ <em>S,</em> 4 ∈ <em>S</em>, and if <em>x</em> ∈ <em>S</em>, then <em>x</em> + 5 ∈ <em>S</em>.

[原题](dm-5-3.md#b241)

<a id="b86"></a>

<strong>27.</strong> <strong>a)</strong> <em>Basis step:</em> 5 ≡ 5 (mod 10). <em>Inductive</em> <em>step:</em> If <em>n</em> ≡ 5 (mod 10), then 3<em>n</em> ≡ 3 ⋅ 5 = 15 ≡ 5 (mod 10) and <em>n</em><sup>2</sup> ≡ 5<sup>2</sup> = 25 ≡ 5 (mod 10). <strong>b)</strong> 35 ∉ <em>S</em> because 35 is not a multiple of 3 nor a perfect square.

[原题](dm-5-3.md#b249)

<a id="b87"></a>

<strong>29.</strong> <strong>a)</strong> (0<em>,</em> 1), (1<em>,</em> 1), (2<em>,</em> 1); (0<em>,</em> 2), (1<em>,</em> 2), (2<em>,</em> 2), (3<em>,</em> 2), (4<em>,</em> 2); (0<em>,</em> 3), (1<em>,</em> 3), (2<em>,</em> 3), (3<em>,</em> 3), (4<em>,</em> 3), (5<em>,</em> 3), (6<em>,</em> 3); (0<em>,</em> 4), (1<em>,</em> 4), (2<em>,</em> 4), (3<em>,</em> 4), (4<em>,</em> 4), (5<em>,</em> 4), (6<em>,</em> 4), (7<em>,</em> 4), (8<em>,</em> 4) <strong>b)</strong> Let <em>P</em>(<em>n</em>) be the statement that <em>a</em> ≤ 2<em>b</em> whenever (<em>a, b</em>) ∈ <em>S</em> is obtained by <em>n</em> applications of the recursive step. <em>Basis step:</em> <em>P</em>(0) is true, because the only element of <em>S</em> obtained with no applications of the recursive step is (0<em>,</em> 0), and indeed 0 ≤ 2 ⋅ 0. <em>Inductive step:</em> Assume that <em>a</em> ≤ 2<em>b</em> whenever (<em>a, b</em>) ∈ <em>S</em> is obtained by <em>k</em> or fewer applications of the recursive step, and consider an element obtained with <em>k</em> + 1 applications of the recursive step. Because the final application of the recursive step to an element (<em>a, b</em>) must be applied to an element obtained with fewer applications of the recursive step, we know that <em>a</em> ≤ 2<em>b</em>. Add 0 ≤ 2, 1 ≤ 2, and 2 ≤ 2, respectively, to obtain <em>a</em> ≤ 2(<em>b</em> + 1), <em>a</em> + 1 ≤ 2(<em>b</em> + 1), and <em>a</em> + 2 ≤ 2(<em>b</em> + 1), as desired. <strong>c)</strong> This holds for the basis step, because 0 ≤ 0. If this holds for (<em>a, b</em>), then it also holds for the elements obtained from (<em>a, b</em>) in the recursive step, because adding 0 ≤ 2, 1 ≤ 2, and 2 ≤ 2, respectively, to <em>a</em> ≤ 2<em>b</em> yields <em>a</em> ≤ 2(<em>b</em> + 1), <em>a</em> + 1 ≤ 2(<em>b</em> + 1), and <em>a</em> + 2 ≤ 2(<em>b</em> + 1).

[原题](dm-5-3.md#b258)

<a id="b88"></a>

<strong>31.</strong> <strong>a)</strong> Define <em>S</em> by (1, 1) ∈ <em>S</em>, and if (<em>a, b</em>) ∈ <em>S</em>, then (<em>a</em> + 2<em>, b</em>) ∈ <em>S</em>, (<em>a, b</em> + 2) ∈ <em>S</em>, and (<em>a</em> + 1<em>, b</em> + 1) ∈ <em>S</em>. All elements put in <em>S</em> satisfy the condition, because (1<em>,</em> 1) has an even sum of coordinates, and if (<em>a, b</em>) has an even sum of coordinates, then so do (<em>a</em> + 2<em>, b</em>), (<em>a, b</em> + 2), and (<em>a</em> + 1<em>, b</em> + 1). Conversely, we show by induction on the sum of the coordinates that if <em>a</em> + <em>b</em> is even, then (<em>a, b</em>) ∈ <em>S</em>. If the sum is 2, then (<em>a, b</em>) = (1, 1), and the basis step put (<em>a, b</em>) into <em>S</em>. Otherwise the sum is at least 4, and at least one of (<em>a</em>−2<em>, b</em>), (<em>a, b</em>−2), and (<em>a</em>−1<em>, b</em>−1) must have positive integer coordinates whose sum is an even number smaller than <em>a</em> + <em>b</em>, and therefore must be in <em>S</em>. Then one application of the recursive step shows that (<em>a, b</em>) ∈ <em>S</em>. <strong>b)</strong> Define <em>S</em> by (1<em>,</em> 1), (1<em>,</em> 2), and (2<em>,</em> 1) are in <em>S</em>, and if (<em>a, b</em>) ∈ <em>S</em>, then (<em>a</em> + 2<em>, b</em>) and (<em>a, b</em> + 2) are in <em>S</em>. To prove that our definition works, we note first that (1<em>,</em> 1), (1<em>,</em> 2), and (2<em>,</em> 1) all have an odd coordinate, and if (<em>a, b</em>) has an odd coordinate, then so do (<em>a</em> + 2<em>, b</em>) and (<em>a, b</em>+2). Conversely, we show by induction on the sum of the coordinates that if (<em>a, b</em>) has at least one odd coordinate, then (<em>a, b</em>) ∈ <em>S</em>. If (<em>a, b</em>) = (1, 1) or (<em>a, b</em>) = (1, 2) or (<em>a, b</em>) = (2, 1), then the basis step put (<em>a, b</em>) into <em>S</em>. Otherwise either <em>a</em> or <em>b</em> is at least 3, so at least one of (<em>a</em> − 2<em>, b</em>) and (<em>a, b</em> − 2) must have positive integer coordinates whose sum is smaller than <em>a</em> + <em>b</em>, and therefore must be in <em>S</em>. Then one application of the recursive step shows that (<em>a, b</em>) ∈ <em>S</em>. <strong>c)</strong> (1, 6) ∈ <em>S</em> and (2, 3) ∈ <em>S</em>, and if (<em>a, b</em>) ∈ <em>S</em>, then (<em>a</em> + 2<em>, b</em>) ∈ <em>S</em> and (<em>a, b</em> + 6) ∈ <em>S</em>. To prove that our definition works, we note first that (1<em>,</em> 6) and (2<em>,</em> 3) satisfy the condition, and if (<em>a, b</em>) satisfies the condition, then so do (<em>a</em> + 2<em>, b</em>) and (<em>a, b</em> + 6). Conversely we show by induction on the sum of the coordinates that if (<em>a, b</em>) satisfies the condition, then (<em>a, b</em>) ∈ <em>S</em>. For sums 5 and 7, the only points are (1<em>,</em> 6), which the basis step put into <em>S</em>, (2, 3), which the basis step put into <em>S</em>, and (4, 3) = (2 + 2, 3), which is in <em>S</em> by one application of the recursive definition. For a sum greater than 7, either <em>a</em> ≥ 3, or <em>a</em> ≤ 2 and <em>b</em> ≥ 9, in which case either (<em>a</em> − 2<em>, b</em>) or (<em>a, b</em> − 6) must have positive integer coordinates whose sum is smaller than <em>a</em> + <em>b</em> and satisfy the condition for being in <em>S</em>. Then one application of the recursive step shows that (<em>a, b</em>) ∈ <em>S</em>.

[原题](dm-5-3.md#b267)

<a id="b89"></a>

<strong>33.</strong> If <em>x</em> is a set or a variable representing a set, then <em>x</em> is a well-formed formula. If <em>x</em> and <em>y</em> are well-formed formulae, then so are $\overline{x},(x\cup y),(x\cap y)$, and (<em>x</em>−<em>y</em>).

[原题](dm-5-3.md#b272)

<a id="b90"></a>

<strong>35.</strong> <strong>a)</strong> If <em>x</em> ∈ <em>D</em> = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}, then <em>m</em>(<em>x</em>) = <em>x</em>; if <em>s</em> = <em>tx</em>, where <em>t</em> ∈ <em>D</em><sup>∗</sup> and <em>x</em> ∈ <em>D</em>, then <em>m</em>(<em>s</em>) = min(<em>m</em>(<em>s</em>)<em>, x</em>). <strong>b)</strong> Let <em>t</em> = <em>wx</em>, where <em>w</em> ∈ <em>D</em><sup>∗</sup> and <em>x</em> ∈ <em>D</em>. If <em>w</em> = 𝜆, then <em>m</em>(<em>st</em>) = <em>m</em>(<em>sx</em>) = min(<em>m</em>(<em>s</em>)<em>, x</em>) = min(<em>m</em>(<em>s</em>)<em>, m</em>(<em>x</em>)) by the recursive step and the basis step of the definition of <em>m</em>. Otherwise, <em>m</em>(<em>st</em>) = <em>m</em>((<em>sw</em>)<em>x</em>) = min(<em>m</em>(<em>sw</em>)<em>, x</em>) by the definition of <em>m</em>. Now <em>m</em>(<em>sw</em>) = min(<em>m</em>(<em>s</em>)<em>, m</em>(<em>w</em>)) by the inductive hypothesis of the structural induction, so <em>m</em>(<em>st</em>) = min(min(<em>m</em>(<em>s</em>)<em>, m</em>(<em>w</em>))<em>, x</em>) = min(<em>m</em>(<em>s</em>), min(<em>m</em>(<em>w</em>)<em>, x</em>)) by the meaning of min. But min(<em>m</em>(<em>w</em>)<em>, x</em>) = <em>m</em>(<em>wx</em>) = <em>m</em>(<em>t</em>) by the recursive step of the definition of <em>m</em>. Thus, <em>m</em>(<em>st</em>) = min(<em>m</em>(<em>s</em>)<em>, m</em>(<em>t</em>)).

> 校注　第 5.3 节第 35 题 (a) 的递归式右边误用了原串 s。对非空前缀 t 和数字 x，正确的递归步骤为 m(tx) = min(m(t), x)。若 t 为空串，则直接用基础步骤 m(x) = x。

[原题](dm-5-3.md#b275)

<a id="b91"></a>

<strong>37.</strong> 𝜆<sup><em>R</em></sup> = 𝜆 and (<em>ux</em>)<sup><em>R</em></sup> = <em>xu</em><sup><em>R</em></sup> for <em>x</em> ∈ Σ, <em>u</em> ∈ Σ<sup>∗</sup>.

[原题](dm-5-3.md#b282)

<a id="b92"></a>

<strong>39.</strong> <em>w</em><sup>0</sup> = 𝜆 and <em>w</em><sup><em>n</em></sup><sup>+1</sup> = <em>ww</em><sup><em>n</em></sup>.

[原题](dm-5-3.md#b284)

<a id="b93"></a>

<strong>41.</strong> When the string consists of <em>n</em> 0s followed by <em>n</em> 1s for some nonnegative integer <em>n</em>

[原题](dm-5-3.md#b286)

<a id="b94"></a>

<strong>43.</strong> Let <em>P</em>(<em>i</em>) be “<em>l</em>(<em>w</em><sup><em>i</em></sup>) = <em>i</em> ⋅ <em>l</em>(<em>w</em>).” <em>P</em>(0) is true because <em>l</em>(<em>w</em><sup>0</sup>) = 0 = 0 ⋅ <em>l</em>(<em>w</em>). Assume <em>P</em>(<em>i</em>) is true. Then <em>l</em>(<em>w</em><sup><em>i</em></sup><sup>+1</sup>) = <em>l</em>(<em>ww</em><sup><em>i</em></sup>) = <em>l</em>(<em>w</em>) + <em>l</em>(<em>w</em><sup><em>i</em></sup>) = <em>l</em>(<em>w</em>) + <em>i</em> ⋅ <em>l</em>(<em>w</em>) = (<em>i</em> + 1) ⋅ <em>l</em>(<em>w</em>).

[原题](dm-5-3.md#b290)

<a id="b95"></a>

<strong>45.</strong> <em>Basis step:</em> For the full binary tree consisting of just a root the result is true because <em>n</em>(<em>T</em>) = 1 and <em>h</em>(<em>T</em>) = 0, and 1 ≥ 2 ⋅ 0 + 1. <em>Inductive step:</em> Assume that <em>n</em>(<em>T</em><sub>1</sub>) ≥ 2<em>h</em>(<em>T</em><sub>1</sub>) + 1 and <em>n</em>(<em>T</em><sub>2</sub>) ≥ 2<em>h</em>(<em>T</em><sub>2</sub>) + 1. By the recursive definitions of <em>n</em>(<em>T</em>) and <em>h</em>(<em>T</em>), we have <em>n</em>(<em>T</em>) = 1 + <em>n</em>(<em>T</em><sub>1</sub>) + <em>n</em>(<em>T</em><sub>2</sub>) and <em>h</em>(<em>T</em>) = 1 + max(<em>h</em>(<em>T</em><sub>1</sub>)<em>, h</em>(<em>T</em><sub>2</sub>)). Therefore, <em>n</em>(<em>T</em>) = 1 + <em>n</em>(<em>T</em><sub>1</sub>) + <em>n</em>(<em>T</em><sub>2</sub>) ≥ 1 + 2<em>h</em>(<em>T</em><sub>1</sub>) + 1 + 2<em>h</em>(<em>T</em><sub>2</sub>) + 1 ≥ 1 + 2 ⋅ max(<em>h</em>(<em>T</em><sub>1</sub>)<em>, h</em>(<em>T</em><sub>2</sub>)) + 2 = 1 + 2(max(<em>h</em>(<em>T</em><sub>1</sub>)<em>, h</em>(<em>T</em><sub>2</sub>)) + 1) = 1 + 2<em>h</em>(<em>T</em>).

[原题](dm-5-3.md#b292)

<a id="b96"></a>

<strong>47.</strong> <em>Basis step:</em> <em>a</em><sub>0</sub><sub>,</sub><sub>0</sub> = 0 = 0 + 0. <em>Inductive step:</em> Assume that $a_{m^{\prime},n^{\prime}}=m^{\prime}+n^{\prime}$ whenever (<em>m</em><sup>′</sup><em>, n</em><sup>′</sup>) is less than (<em>m, n</em>) in the lexicographic ordering of <strong>N</strong>×<strong>N</strong>. If <em>n</em> = 0 then <em>a</em><sub><em>m,n</em></sub> = <em>a</em><sub><em>m</em></sub><sub>−1</sub><sub><em>,n</em></sub>+1 = <em>m</em>−1+<em>n</em>+1 = <em>m</em>+<em>n</em>. If <em>n &gt;</em> 0, then <em>a</em><sub><em>m,n</em></sub> = <em>a</em><sub><em>m,n</em></sub><sub>−1</sub> +1 = <em>m</em>+<em>n</em>−1+1 = <em>m</em>+<em>n</em>.

[原题](dm-5-3.md#b297)

<a id="b97"></a>

<strong>49.</strong> <strong>a)</strong> <em>P</em><sub><em>m,m</em></sub> = <em>P</em><sub><em>m</em></sub> because a number exceeding <em>m</em> cannot be used in a partition of <em>m</em>. <strong>b)</strong> Because there is only one way to partition 1, namely, 1 = 1, it follows that <em>P</em><sub>1</sub><sub><em>,n</em></sub> = 1. Because there is only one way to partition <em>m</em> into 1s, <em>P</em><sub><em>m,</em></sub><sub>1</sub> = 1. When <em>n &gt; m</em> it follows that <em>P</em><sub><em>m,n</em></sub> = <em>P</em><sub><em>m,m</em></sub> because a number exceeding <em>m</em> cannot be used. <em>P</em><sub><em>m,m</em></sub> = 1 + <em>P</em><sub><em>m,m</em></sub><sub>−1</sub> because one extra partition, namely, <em>m</em> = <em>m</em>, arises when <em>m</em> is allowed in the partition. <em>P</em><sub><em>m,n</em></sub> = <em>P</em><sub><em>m,n</em></sub><sub>−1</sub> + <em>P</em><sub><em>m</em></sub><sub>−</sub><sub><em>n,n</em></sub> if <em>m &gt; n</em> because a partition of <em>m</em> into integers not exceeding <em>n</em> either does not use any <em>n</em>s and hence, is counted in <em>P</em><sub><em>m,n</em></sub><sub>−1</sub> or else uses an <em>n</em> and a partition of <em>m</em> − <em>n</em>, and hence, is counted in <em>P</em><sub><em>m</em></sub><sub>−</sub><sub><em>n,n</em></sub>. <strong>c)</strong> <em>P</em><sub>5</sub> = 7<em>, P</em><sub>6</sub> = 11

[原题](dm-5-3.md#b301)

<a id="b98"></a>

<strong>51.</strong> Let <em>P</em>(<em>n</em>) be “<em>A</em>(<em>n,</em> 2) = 4.” <em>Basis step:</em> <em>P</em>(1) is true because <em>A</em>(1, 2) = <em>A</em>(0<em>, A</em>(1, 1)) = <em>A</em>(0, 2) = 2 ⋅ 2 = 4. <em>Inductive step:</em> Assume that <em>P</em>(<em>n</em>) is true, that is, <em>A</em>(<em>n,</em> 2) = 4. Then <em>A</em>(<em>n</em> + 1, 2) = <em>A</em>(<em>n, A</em>(<em>n</em> + 1, 1)) = <em>A</em>(<em>n,</em> 2) = 4.

[原题](dm-5-3.md#b314)

<a id="b99"></a>

<strong>53.</strong> <strong>a)</strong> 16 <strong>b)</strong> 65,536

[原题](dm-5-3.md#b316)

<a id="b100"></a>

<strong>55.</strong> Use a double induction argument to prove the stronger statement: <em>A</em>(<em>m, k</em>) <em>&gt;</em> <em>A</em>(<em>m, l</em>) when <em>k &gt; l</em>. <em>Basis step:</em> When <em>m</em> = 0 the statement is true because <em>k &gt; l</em> implies that <em>A</em>(0<em>, k</em>) = 2<em>k &gt;</em> 2<em>l</em> = <em>A</em>(0<em>, l</em>). <em>Inductive step:</em> Assume that <em>A</em>(<em>m, x</em>) <em>&gt; A</em>(<em>m, y</em>) for all nonnegative integers <em>x</em> and <em>y</em> with <em>x &gt; y</em>. We will show that this implies that <em>A</em>(<em>m</em> + 1<em>, k</em>) <em>&gt; A</em>(<em>m</em> + 1<em>, l</em>) if <em>k &gt; l</em>. <em>Basis</em> <em>steps:</em> When <em>l</em> = 0 and <em>k &gt;</em> 0, <em>A</em>(<em>m</em> + 1<em>, l</em>) = 0 and either <em>A</em>(<em>m</em> + 1<em>, k</em>) = 2 or <em>A</em>(<em>m</em> + 1<em>, k</em>) = <em>A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em> − 1)). If <em>m</em> = 0, this is 2<em>A</em>(1<em>, k</em> − 1) = 2<sup><em>k</em></sup>. If <em>m &gt;</em> 0, this is greater than 0 by the inductive hypothesis. In all cases, <em>A</em>(<em>m</em> + 1<em>, k</em>) <em>&gt;</em> 0, and in fact, <em>A</em>(<em>m</em> + 1<em>, k</em>) ≥ 2. If <em>l</em> = 1 and <em>k &gt;</em> 1, then <em>A</em>(<em>m</em> + 1<em>, l</em>) = 2 and <em>A</em>(<em>m</em> + 1<em>, k</em>) = <em>A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em> − 1)), with <em>A</em>(<em>m</em> + 1<em>, k</em> − 1) ≥ 2. Hence, by the inductive hypothesis, <em>A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em> − 1)) ≥ <em>A</em>(<em>m,</em> 2) <em>&gt; A</em>(<em>m,</em> 1) = 2. <em>Inductive step:</em> Assume that <em>A</em>(<em>m</em> + 1<em>, r</em>) <em>&gt; A</em>(<em>m</em> + 1<em>, s</em>) for all <em>r &gt; s, s</em> = 0, 1, … <em>, l</em>. Then if <em>k</em> + 1 <em>&gt; l</em> + 1 it follows that <em>A</em>(<em>m</em> + 1<em>, k</em> + 1) = <em>A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em>)) <em>&gt; A</em>(<em>m, A</em>(<em>m</em> + 1<em>, k</em>)) = <em>A</em>(<em>m</em>+1<em>, l</em>+1).

[原题](dm-5-3.md#b319)

<a id="b101"></a>

<strong>57.</strong> From Exercise 56 it follows that <em>A</em>(<em>i, j</em>) ≥ <em>A</em>(<em>i</em> − 1<em>, j</em>) ≥ ⋯ ≥ <em>A</em>(0<em>, j</em>) = 2<em>j</em> ≥ <em>j</em>.

[原题](dm-5-3.md#b321)

<a id="b102"></a>

<strong>59.</strong> Let <em>P</em>(<em>n</em>) be “<em>F</em>(<em>n</em>) is well defined.” Then <em>P</em>(0) is true because <em>F</em>(0) is specified. Assume that <em>P</em>(<em>k</em>) is true for all <em>k &lt; n</em>. Then <em>F</em>(<em>n</em>) is well defined at <em>n</em> because <em>F</em>(<em>n</em>) is given in terms of <em>F</em>(0)<em>, F</em>(1), … <em>, F</em>(<em>n</em>−1). So <em>P</em>(<em>n</em>) is true for all integers <em>n</em>.

[原题](dm-5-3.md#b323)

<a id="b103"></a>

<strong>61.</strong> <strong>a)</strong> The value of <em>F</em>(1) is ambiguous. <strong>b)</strong> <em>F</em>(2) is not defined because <em>F</em>(0) is not defined. <strong>c)</strong> <em>F</em>(3) is ambiguous and <em>F</em>(4) is not defined because $F(\frac{4}{3})$ makes no sense. <strong>d)</strong> The definition of <em>F</em>(1) is ambiguous because both the second and third clause seem to apply. <strong>e)</strong> <em>F</em>(2) cannot be computed because trying to compute <em>F</em>(2) gives <em>F</em>(2) = 1+<em>F</em>(<em>F</em>(1)) = 1+<em>F</em>(2).

[原题](dm-5-3.md#b330)

<a id="b104"></a>

<strong>63.</strong> <strong>a)</strong> 1 <strong>b)</strong> 2 <strong>c)</strong> 3 <strong>d)</strong> 3 <strong>e)</strong> 4 <strong>f)</strong> 4 <strong>g)</strong> 5

[原题](dm-5-3.md#b344)

<a id="b105"></a>

<strong>65.</strong> $f^{\ast}_{0}(n)=\lceil n/a\rceil$

[原题](dm-5-3.md#b355)

<a id="b106"></a>

<strong>67.</strong> $f^{\ast}_{2}(n)=$ ⌈log log <em>n</em>⌉ for $n\geq2,f^{\ast}_{2}(1)=0$

[原题](dm-5-3.md#b357)

<a id="b107"></a>

## [Section 5.4](dm-5-4.md)

<a id="b108"></a>

<strong>1.</strong> First, we use the recursive step to write 5! = 5 ⋅ 4!. We then use the recursive step repeatedly to write 4! = 4 ⋅ 3!, 3! = 3 ⋅ 2!, 2! = 2 ⋅ 1!, and 1! = 1 ⋅ 0!. Inserting the value of 0! = 1, and working back through the steps, we see that 1! = 1 ⋅ 1 = 1, 2! = 2 ⋅ 1! = 2 ⋅ 1 = 2, 3! = 3 ⋅ 2! = 3 ⋅ 2 = 6, 4! = 4⋅3! = 4⋅6 = 24, and 5! = 5⋅4! = 5⋅24 = 120.

[原题](dm-5-4.md#b117)

<a id="b109"></a>

<strong>3.</strong> With this input, the algorithm uses the <strong>else</strong> clause to find that gcd(8, 13) = gcd(13 <strong>𝐦𝐨𝐝</strong> 8, 8) = gcd(5, 8). It uses this clause again to find that gcd(5, 8) = gcd(8 <strong>𝐦𝐨𝐝</strong> 5, 5) = gcd(3, 5), then to get gcd(3, 5) = gcd(5 <strong>𝐦𝐨𝐝</strong> 3, 3) = gcd(2, 3), then gcd(2, 3) = gcd(3 <strong>𝐦𝐨𝐝</strong> 2, 2) = gcd(1, 2), and once more to get gcd(1, 2) = gcd(2 <strong>𝐦𝐨𝐝</strong> 1, 1) = gcd(0, 1). Finally, to find gcd(0, 1) it uses the first step with <em>a</em> = 0 to find that gcd(0, 1) = 1. Consequently, the algorithm finds that gcd(8, 13) = 1.

[原题](dm-5-4.md#b119)

<a id="b110"></a>

<strong>5.</strong> First, because <em>n</em> = 11 is odd, we use the <strong>else</strong> clause to see that <em>mpower</em>(3<em>,</em> 11<em>,</em> 5) = (<em>mpower</em> (3, 5, 5)<sup>2</sup> <strong>𝐦𝐨𝐝</strong> 5 ⋅ 3 <strong>𝐦𝐨𝐝</strong> 5) <strong>𝐦𝐨𝐝</strong> 5. We next use the <strong>else</strong> clause again to see that <em>mpower</em> (3<em>,</em> 5<em>,</em> 5) = (<em>mpower</em> (3, 2, 5)<sup>2</sup> <strong>𝐦𝐨𝐝</strong> 5 ⋅ 3 <strong>mod</strong> 5) <strong>𝐦𝐨𝐝</strong> 5. Then we use the <strong>else if</strong> clause to see that <em>mpower</em> (3<em>,</em> 2<em>,</em> 5) = <em>mpower</em> (3, 1, 5)<sup>2</sup> <strong>𝐦𝐨𝐝</strong> 5. Using the <strong>else</strong> clause again, we have <em>mpower</em> (3<em>,</em> 1<em>,</em> 5) = (<em>mpower</em> (3, 0, 5)<sup>2</sup> <strong>𝐦𝐨𝐝</strong> 5 ⋅ 3 <strong>𝐦𝐨𝐝</strong> 5) <strong>𝐦𝐨𝐝</strong> 5. Finally, using the <strong>if</strong> clause, we see that <em>mpower</em> (3<em>,</em> 0<em>,</em> 5) = 1. Working backward it follows that <em>mpower</em> (3<em>,</em> 1<em>,</em> 5) = (1<sup>2</sup> <strong>𝐦𝐨𝐝</strong> 5 ⋅ 3 <strong>𝐦𝐨𝐝</strong> 5) <strong>𝐦𝐨𝐝</strong> 5 = 3<em>, mpower</em> (3, 2, 5) = 3<sup>2</sup> <strong>mod</strong> 5 = 4<em>, mpower</em> (3, 5, 5) = (4<sup>2</sup> <strong>𝐦𝐨𝐝</strong> 5⋅3 <strong>𝐦𝐨𝐝</strong> 5) <strong>𝐦𝐨𝐝</strong> 5 = 3, and finally <em>mpower</em> (3, 11, 5) = (3<sup>2</sup> <strong>𝐦𝐨𝐝</strong> 5 ⋅ 3 <strong>𝐦𝐨𝐝</strong> 5) <strong>𝐦𝐨𝐝</strong> 5 = 2. We conclude that 3<sup>11</sup> <strong>𝐦𝐨𝐝</strong> 5 = 2.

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
 assumed to hold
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

<strong>19.</strong> We use strong induction on <em>a</em>. <em>Basis step:</em> If <em>a</em> = 0, we know that gcd(0<em>, b</em>) = <em>b</em> for all <em>b &gt;</em> 0, and that is precisely what the <strong>if</strong> clause does. <em>Inductive step:</em> Fix <em>k &gt;</em> 0, assume the inductive hypothesis—that the algorithm works correctly for all values of its first argument less than <em>k</em>—and consider what happens with input (<em>k, b</em>), where <em>k &lt; b</em>. Because <em>k &gt;</em> 0, the <strong>else</strong> clause is executed, and the answer is whatever the algorithm gives as output for inputs (<em>b</em> <strong>𝐦𝐨𝐝</strong> <em>k, k</em>). Because <em>b</em> <strong>𝐦𝐨𝐝</strong> <em>k &lt; k</em>, the input pair is valid. By our inductive hypothesis, this output is in fact gcd(<em>b</em> <strong>𝐦𝐨𝐝</strong> <em>k, k</em>), which equals gcd(<em>k, b</em>) by [Lemma 1](dm-4-3.md#b145) in [Section 4.3](dm-4-3.md).

[原题](dm-5-4.md#b135)

<a id="b125"></a>

<strong>21.</strong> If <em>n</em> = 1, then <em>nx</em> = <em>x</em>, and the algorithm correctly returns <em>x</em>. Assume that the algorithm correctly computes <em>kx</em>. To compute (<em>k</em> + 1)<em>x</em> it recursively computes the product of <em>k</em> + 1 − 1 = <em>k</em> and <em>x</em>, and then adds <em>x</em>. By the inductive hypothesis, it computes that product correctly, so the answer returned is <em>kx</em> + <em>x</em> = (<em>k</em> + 1)<em>x</em>, which is correct.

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

Let <em>P</em>(<em>n</em>) be the statement that this algorithm correctly computes <em>n</em><sup>2</sup>. Because 0<sup>2</sup> = 0, the algorithm works correctly (using the <strong>if</strong> clause) if the input is 0. Assume that the algorithm works correctly for input <em>k</em>. Then for input <em>k</em> + 1, it gives as output (because of the <strong>else</strong> clause) its output when the input is <em>k</em>, plus 2(<em>k</em> + 1 − 1) + 1. By the inductive hypothesis, its output at <em>k</em> is <em>k</em><sup>2</sup>, so its output at <em>k</em> + 1 is <em>k</em><sup>2</sup> + 2(<em>k</em> + 1 − 1) + 1 = <em>k</em><sup>2</sup> + 2<em>k</em> + 1 = (<em>k</em> + 1)<sup>2</sup>, as desired.

<a id="b129"></a>

<strong>25.</strong> <em>n</em> multiplications versus 2<sup><em>n</em></sup>

[原题](dm-5-4.md#b141)

<a id="b130"></a>

<strong>27.</strong> <em>O</em>(log <em>n</em>) versus <em>n</em>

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

<strong>31.</strong> Iterative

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
return  is the nth term of the sequence
```

<a id="b137"></a>

<strong>35.</strong> We first give a recursive procedure and then an iterative procedure.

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
return  is the nth term of the sequence
```

<a id="b140"></a>

The iterative version is more efficient.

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

<strong>39.</strong> The procedure correctly gives the reversal of 𝜆 as 𝜆 (basis step), and because the reversal of a string consists of its last character followed by the reversal of its first <em>n</em> − 1 characters (see [Exercise 37](dm-5-3.md#b282) in [Section 5.3](dm-5-3.md)), the algorithm behaves correctly when <em>n &gt;</em> 0 by the inductive hypothesis.

[原题](dm-5-4.md#b155)

<a id="b144"></a>

<strong>41.</strong> The algorithm implements the idea of [Example 14](dm-5-1.md#b233) in [Section 5.1](dm-5-1.md). If <em>n</em> = 1 (basis step), place the one right triomino so that its armpit corresponds to the hole in the 2 × 2 board. If <em>n &gt;</em> 1, then divide the board into four boards, each of size 2<sup><em>n</em></sup><sup>−1</sup> ×2<sup><em>n</em></sup><sup>−1</sup>, notice which quarter the hole occurs in, position one right triomino at the center of the board with its armpit in the quarter where the missing square is (see [Figure 7](dm-5-1.md#b244) in [Section 5.1](dm-5-1.md)), and invoke the algorithm recursively four times—once on each of the 2<sup><em>n</em></sup><sup>−1</sup> × 2<sup><em>n</em></sup><sup>−1</sup> boards, each of which has one square missing (either because it was missing to begin with, or because it is covered by the central triomino).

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

<strong>47.</strong> Let the two lists be 1, 2, … <em>, m</em> − 1<em>, m</em> + <em>n</em> − 1 and <em>m, m</em> + 1, … <em>, m</em> + <em>n</em> − 2<em>, m</em> + <em>n</em>, respectively.

[原题](dm-5-4.md#b166)

<a id="b150"></a>

<strong>49.</strong> If <em>n</em> = 1, then the algorithm does nothing, which is correct because a list with one element is already sorted. Assume that the algorithm works correctly for <em>n</em> = 1 through <em>n</em> = <em>k</em>. If <em>n</em> = <em>k</em> + 1, then the list is split into two lists, <em>L</em><sub>1</sub> and <em>L</em><sub>2</sub>. By the inductive hypothesis, <em>mergesort</em> correctly sorts each of these sublists; furthermore, <em>merge</em> correctly merges two sorted lists into one because with each comparison the smallest element in <em>L</em><sub>1</sub> ∪<em>L</em><sub>2</sub> not yet put into <em>L</em> is put there.

[原题](dm-5-4.md#b172)

<a id="b151"></a>

<strong>51.</strong> <em>O</em>(<em>n</em>)

[原题](dm-5-4.md#b175)

<a id="b152"></a>

<strong>53.</strong> 6

[原题](dm-5-4.md#b177)

<a id="b153"></a>

<strong>55.</strong> <em>O</em>(<em>n</em><sup>2</sup>)

[原题](dm-5-4.md#b179)

<a id="b154"></a>

## [Section 5.5](dm-5-5.md)

<a id="b155"></a>

<strong>1.</strong> Suppose that <em>x</em> = 0. The program segment first assigns the value 1 to <em>y</em> and then assigns the value <em>x</em> + <em>y</em> = 0 + 1 = 1 to <em>z</em>.

[原题](dm-5-5.md#b71)

<a id="b156"></a>

<strong>3.</strong> Suppose that <em>y</em> = 3. The program segment assigns the value 2 to <em>x</em> and then assigns the value <em>x</em> + <em>y</em> = 2 + 3 = 5 to <em>z</em>. Because <em>y</em> = 3 <em>&gt;</em> 0 it then assigns the value <em>z</em> + 1 = 5 + 1 = 6 to <em>z</em>.

[原题](dm-5-5.md#b73)

<a id="b157"></a>

<strong>5.</strong>

[原题](dm-5-5.md#b75)

<a id="b158"></a>

$$
\quad \begin{array}{l}(p\land \mathit{condition}1)\{S_1\}q\\(p\land\neg \mathit{condition}1\land \mathit{condition}2)\{S_2\}q\\\quad\vdots\\(p\land\neg \mathit{condition}1\land\neg \mathit{condition}2\\\qquad\qquad\cdots\land\neg \mathit{condition}(n-1))\{S_n\}q\\\hline\mathllap{\therefore\,}p\{\textbf{if}\ \mathit{condition}1\ \textbf{then}\ S_1;\\\quad\textbf{else if}\ \mathit{condition}2\ \textbf{then}\ S_2;\ldots;\ \textbf{else}\ S_n\}q\end{array}
$$

<a id="b159"></a>

<strong>7.</strong> We will show that <em>p</em> = “<em>power</em> = <em>x</em><sup><em>i</em></sup><sup>−1</sup> and <em>i</em> ≤ <em>n</em> + 1” is a loop invariant. Note that <em>p</em> is true initially, because before the loop starts, <em>i</em> = 1 and <em>power</em> = 1 = <em>x</em><sup>0</sup> = <em>x</em><sup>1−1</sup>. Next, we must show that if <em>p</em> is true and <em>i</em> ≤ <em>n</em> after an execution of the loop, then <em>p</em> remains true after one more execution. The loop increments <em>i</em> by 1. Hence, because <em>i</em> ≤ <em>n</em> before this pass, <em>i</em> ≤ <em>n</em> + 1 after this pass. Also the loop assigns <em>power</em>⋅<em>x</em> to <em>power</em>. By the inductive hypothesis we see that <em>power</em> is assigned the value <em>x</em><sup><em>i</em></sup><sup>−1</sup> ⋅ <em>x</em> = <em>x</em><sup><em>i</em></sup>. Hence, <em>p</em> remains true. Furthermore, the loop terminates after <em>n</em> traversals of the loop with <em>i</em> = <em>n</em> + 1 because <em>i</em> is assigned the value 1 prior to entering the loop, is incremented by 1 on each pass, and the loop terminates when <em>i &gt; n</em>. Consequently, at termination <em>power</em> = <em>x</em><sup><em>n</em></sup>, as desired.

[原题](dm-5-5.md#b78)

<a id="b160"></a>

<strong>9.</strong> Suppose that <em>p</em> is “<em>m</em> and <em>n</em> are integers.” Then if the condition <em>n &lt;</em> 0 is true, <em>a</em> = −<em>n</em> = |<em>n</em>| after <em>S</em><sub>1</sub> is executed. If the condition <em>n &lt;</em> 0 is false, then <em>a</em> = <em>n</em> = |<em>n</em>| after <em>S</em><sub>1</sub> is executed. Hence, <em>p</em>{<em>S</em><sub>1</sub>}<em>q</em> is true where <em>q</em> is <em>p</em> ∧ (<em>a</em> = |<em>n</em>|). Because <em>S</em><sub>2</sub> assigns the value 0 to both <em>k</em> and <em>x</em>, it is clear that <em>q</em>{<em>S</em><sub>2</sub>}<em>r</em> is true where <em>r</em> is <em>q</em> ∧ (<em>k</em> = 0) ∧ (<em>x</em> = 0). Suppose that <em>r</em> is true. Let <em>P</em>(<em>k</em>) be “<em>x</em> = <em>mk</em> and <em>k</em> ≤ <em>a</em>.” We can show that <em>P</em>(<em>k</em>) is a loop invariant for the loop in <em>S</em><sub>3</sub>. <em>P</em>(0) is true because before the loop is entered <em>x</em> = 0 = <em>m</em> ⋅ 0 and 0 ≤ <em>a</em>. Now assume <em>P</em>(<em>k</em>) is true and <em>k &lt; a</em>. Then <em>P</em>(<em>k</em> + 1) is true because <em>x</em> is assigned the value <em>x</em> + <em>m</em> = <em>mk</em> + <em>m</em> = <em>m</em>(<em>k</em> + 1). The loop terminates when <em>k</em> = <em>a</em>, and at that point <em>x</em> = <em>ma</em>. Hence, <em>r</em>{<em>S</em><sub>3</sub>}<em>s</em> is true where <em>s</em> is “<em>a</em> = |<em>n</em>| and <em>x</em> = <em>ma</em>.” Now assume that <em>s</em> is true. Then if <em>n &lt;</em> 0 it follows that <em>a</em> = −<em>n</em>, so <em>x</em> = −<em>mn</em>. In this case <em>S</em><sub>4</sub> assigns −<em>x</em> = <em>mn</em> to <em>product</em>. If <em>n &gt;</em> 0 then <em>x</em> = <em>ma</em> = <em>mn</em>, so <em>S</em><sub>4</sub> assigns <em>mn</em> to <em>product</em>. Hence, <em>s</em>{<em>S</em><sub>4</sub>}<em>t</em> is true.

[原题](dm-5-5.md#b80)

<a id="b161"></a>

<strong>11.</strong> Suppose that the initial assertion <em>p</em> is true. Then because <em>p</em>{<em>S</em>}<em>q</em><sub>0</sub> is true, <em>q</em><sub>0</sub> is true after the segment <em>S</em> is executed. Because <em>q</em><sub>0</sub> → <em>q</em><sub>1</sub> is true, it also follows that <em>q</em><sub>1</sub> is true after <em>S</em> is executed. Hence, <em>p</em>{<em>S</em>}<em>q</em><sub>1</sub> is true.

[原题](dm-5-5.md#b82)

<a id="b162"></a>

<strong>13.</strong> We will use the proposition <em>p</em>, “gcd(<em>a, b</em>) = gcd(<em>x, y</em>) and <em>y</em> ≥ 0,” as the loop invariant. Note that <em>p</em> is true before the loop is entered, because at that point <em>x</em> = <em>a</em>, <em>y</em> = <em>b</em>, and <em>y</em> is a positive integer, using the initial assertion. Now assume that <em>p</em> is true and <em>y &gt;</em> 0; then the loop will be executed again. Inside the loop, <em>x</em> and <em>y</em> are replaced by <em>y</em> and <em>x</em> <strong>mod</strong> <em>y</em>, respectively. By [Lemma 1](dm-4-3.md#b145) of [Section 4.3](dm-4-3.md), gcd(<em>x, y</em>) = gcd(<em>y, x</em> <strong>mod</strong> <em>y</em>). Therefore, after execution of the loop, the value of gcd(<em>x, y</em>) is the same as it was before. Moreover, because <em>y</em> is the remainder, it is at least 0. Hence, <em>p</em> remains true, so it is a loop invariant. Furthermore, if the loop terminates, then <em>y</em> = 0. In this case, we have gcd(<em>x, y</em>) = <em>x</em>, the final assertion. Therefore, the program, which gives <em>x</em> as its output, has correctly computed gcd(<em>a, b</em>). Finally, we can prove the loop must terminate, because each iteration causes the value of <em>y</em> to decrease by at least 1. Therefore, the loop can be iterated at most <em>b</em> times.

[原题](dm-5-5.md#b84)

<a id="b163"></a>

## Supplementary Exercises

<a id="b164"></a>

<strong>1.</strong> Let <em>P</em>(<em>n</em>) be the statement that this equation holds. <em>Basis</em> <em>step:</em> <em>P</em>(1) says 2∕3 = 1 − (1∕3<sup>1</sup>), which is true. <em>Inductive</em> <em>step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then 2∕3 + 2∕9 + 2∕27 + ⋯ + 2∕3<sup><em>n</em></sup> + 2∕3<sup><em>n</em></sup><sup>+1</sup> = 1 − 1∕3<sup><em>n</em></sup> + 2∕3<sup><em>n</em></sup><sup>+1</sup> (by the inductive hypothesis), and this equals 1 − 1∕3<sup><em>n</em></sup><sup>+1</sup>, as desired.

> 校注　第 5 章补充练习 1 的归纳假设写作 P(k)，后面的等式却沿用 n。应统一下标。若采用 P(k)，就把前 k 项的和写成 1 − 1/3ᵏ，再加上第 k + 1 项 2/3ᵏ⁺¹。

[原题](dm-5-review.md#b53)

<a id="b165"></a>

<strong>3.</strong> Let <em>P</em>(<em>n</em>) be “1⋅1+2⋅2+⋯+<em>n</em>⋅2<sup><em>n</em></sup><sup>−1</sup> = (<em>n</em>−1)2<sup><em>n</em></sup> +1.” <em>Basis step:</em> <em>P</em>(1) is true because 1⋅1 = 1 = (1−1)2<sup>1</sup> +1. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then 1⋅1+2⋅2+⋯+<em>k</em> ⋅2<sup><em>k</em></sup><sup>−1</sup> +(<em>k</em> +1)⋅2<sup><em>k</em></sup> = (<em>k</em> − 1)2<sup><em>k</em></sup> + 1 + (<em>k</em> + 1)2<sup><em>k</em></sup> = 2<em>k</em> ⋅ 2<sup><em>k</em></sup> + 1 = \[(<em>k</em> + 1) − 1\]2<sup><em>k</em></sup><sup>+1</sup> + 1.

[原题](dm-5-review.md#b55)

<a id="b166"></a>

<strong>5.</strong> Let <em>P</em>(<em>n</em>) be “1∕(1⋅4)+⋯+1∕\[(3<em>n</em>−2)(3<em>n</em>+1)\] = <em>n</em>∕(3<em>n</em>+1).” <em>Basis step:</em> <em>P</em>(1) is true because 1∕(1 ⋅ 4) = 1∕4. <em>Inductive</em> <em>step:</em> Assume <em>P</em>(<em>k</em>) is true. Then 1∕(1 ⋅ 4) + ⋯ + 1∕\[(3<em>k</em> − 2)(3<em>k</em> + 1)\] + 1∕\[(3<em>k</em> + 1)(3<em>k</em> + 4)\] = <em>k</em>∕(3<em>k</em> + 1) +1∕\[(3<em>k</em> + 1)(3<em>k</em> + 4)\] = \[<em>k</em>(3<em>k</em> + 4) + 1\]∕\[(3<em>k</em> + 1)(3<em>k</em> + 4)\] = \[(3<em>k</em> + 1)(<em>k</em> + 1)\]∕\[(3<em>k</em> + 1)(3<em>k</em> + 4)\] = (<em>k</em> + 1)∕(3<em>k</em> + 4).

[原题](dm-5-review.md#b59)

<a id="b167"></a>

<strong>7.</strong> Let <em>P</em>(<em>n</em>) be “2<sup><em>n</em></sup> <em>&gt; n</em><sup>3</sup>.” <em>Basis step:</em> <em>P</em>(10) is true because 1024 <em>&gt;</em> 1000. <em>Inductive step:</em> Assume <em>P</em>(<em>k</em>) is true. Then (<em>k</em> + 1)<sup>3</sup> = <em>k</em><sup>3</sup> + 3<em>k</em><sup>2</sup> + 3<em>k</em> + 1 ≤ <em>k</em><sup>3</sup> + 9<em>k</em><sup>2</sup> ≤ <em>k</em><sup>3</sup> + <em>k</em><sup>3</sup> = 2<em>k</em><sup>3</sup> <em>&lt;</em> 2 ⋅ 2<sup><em>k</em></sup> = 2<sup><em>k</em></sup><sup>+1</sup>.

[原题](dm-5-review.md#b63)

<a id="b168"></a>

<strong>9.</strong> Let <em>P</em>(<em>n</em>) be “<em>a</em> − <em>b</em> is a factor of <em>a</em><sup><em>n</em></sup> − <em>b</em><sup><em>n</em></sup>.” <em>Basis step:</em> <em>P</em>(1) is trivially true. Assume <em>P</em>(<em>k</em>) is true. Then <em>a</em><sup><em>k</em></sup><sup>+1</sup> − <em>b</em><sup><em>k</em></sup><sup>+1</sup> = <em>a</em><sup><em>k</em></sup><sup>+1</sup> − <em>ab</em><sup><em>k</em></sup> + <em>ab</em><sup><em>k</em></sup> − <em>b</em><sup><em>k</em></sup><sup>+1</sup> = <em>a</em>(<em>a</em><sup><em>k</em></sup> − <em>b</em><sup><em>k</em></sup>) + <em>b</em><sup><em>k</em></sup>(<em>a</em> − <em>b</em>). Then because <em>a</em> − <em>b</em> is a factor of <em>a</em><sup><em>k</em></sup> − <em>b</em><sup><em>k</em></sup> and <em>a</em> − <em>b</em> is a factor of <em>a</em> − <em>b</em>, it follows that <em>a</em> − <em>b</em> is a factor of <em>a</em><sup><em>k</em></sup><sup>+1</sup> − <em>b</em><sup><em>k</em></sup><sup>+1</sup>.

[原题](dm-5-review.md#b65)

<a id="b169"></a>

<strong>11.</strong> <em>Basis step:</em> When <em>n</em> = 1, 6<sup><em>n</em></sup><sup>+1</sup> + 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 36 + 7 = 43. <em>Inductive step:</em> Assume the inductive hypothesis, that 43 divides 6<sup><em>n</em></sup><sup>+1</sup> +7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>; we must show that 43 divides 6<sup><em>n</em></sup><sup>+2</sup> +7<sup>2</sup><sup><em>n</em></sup><sup>+1</sup>. We have 6<sup><em>n</em></sup><sup>+2</sup> + 7<sup>2</sup><sup><em>n</em></sup><sup>+1</sup> = 6 ⋅ 6<sup><em>n</em></sup><sup>+1</sup> + 49 ⋅ 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 6 ⋅ 6<sup><em>n</em></sup><sup>+1</sup> + 6 ⋅ 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> + 43 ⋅ 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> = 6(6<sup><em>n</em></sup><sup>+1</sup> + 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>) + 43 ⋅ 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup>. By the inductive hypothesis the first term is divisible by 43, and the second term is divisible by 43; therefore, the sum is divisible by 43.

[原题](dm-5-review.md#b67)

<a id="b170"></a>

<strong>13.</strong> Let <em>P</em>(<em>n</em>) be “<em>a</em>+(<em>a</em>+<em>d</em>)+⋯+(<em>a</em>+<em>nd</em>) = (<em>n</em>+1)(2<em>a</em>+<em>nd</em>)∕2.” <em>Basis step:</em> <em>P</em>(1) is true because <em>a</em> + (<em>a</em> + <em>d</em>) = 2<em>a</em> + <em>d</em> = 2(2<em>a</em> + <em>d</em>)∕2. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then <em>a</em> + (<em>a</em> + <em>d</em>) + ⋯ + (<em>a</em> + <em>kd</em>) + \[<em>a</em> + (<em>k</em> + 1)<em>d</em>\] = ($k+1)(2a+kd)/2+a+(k+1)d=\frac12(2ak+2a+k^2d+$ $kd+2a+2kd+2d)=\frac12(2ak+4a+k^2d+3kd+2d)=\frac12(k+$ 2)\[2<em>a</em> + (<em>k</em> + 1)<em>d</em>\].

[原题](dm-5-review.md#b69)

<a id="b171"></a>

<strong>15.</strong> <em>Basis step:</em> This is true for <em>n</em> = 1 because 5∕6 = 10∕12. <em>Inductive step:</em> Assume that the equation holds for <em>n</em> = <em>k</em>, and consider <em>n</em> = <em>k</em>+1. Then $\sum^{k+1}_{i=1}\frac{i+4}{i(i+1)(i+2)}=$ $\sum\nolimits_{i=1}^{k}\frac{i+4}{i(i+1)(i+2)}+\frac{k+5}{(k+1)(k+2)(k+3)}=\frac{k(3k+7)}{2(k+1)(k+2)}+\frac{k+5}{(k+1)(k+2)(k+3)}$ (by the inductive hypothesis) $=\frac1{(k+1)(k+2)}\cdot\left(\frac{k(3k+7)}2+\frac{k+5}{k+3}\right)=$ $\frac1{2(k+1)(k+2)(k+3)}\cdot[k(3k+7)(k+3)+2(k+5)]=\frac1{2(k+1)(k+2)(k+3)}\cdot$ $(3k^3+16k^2+23k+10)=\frac1{2(k+1)(k+2)(k+3)}\cdot(3k+10)(k+1)^2=$ $\frac1{2(k+2)(k+3)}\cdot(3k+10)(k+1)=\frac{(k+1)(3(k+1)+7)}{2((k+1)+1)((k+1)+2)}$ , as desired.

[原题](dm-5-review.md#b74)

<a id="b172"></a>

<strong>17.</strong> <em>Basis step:</em> The statement is true for <em>n</em> = 1 because the derivative of <em>g</em>(<em>x</em>) = <em>xe</em><sup><em>x</em></sup> is <em>x</em> ⋅ <em>e</em><sup><em>x</em></sup> + <em>e</em><sup><em>x</em></sup> = (<em>x</em> + 1)<em>e</em><sup><em>x</em></sup> by the product rule. <em>Inductive step:</em> Assume that the statement is true for <em>n</em> = <em>k</em>, i.e., the <em>k</em>th derivative is given by <em>g</em><sup>(</sup><sup><em>k</em></sup><sup>)</sup> = (<em>x</em> + <em>k</em>)<em>e</em><sup><em>x</em></sup>. Differentiating by the product rule gives the (<em>k</em> + 1)st derivative: <em>g</em><sup>(</sup><sup><em>k</em></sup><sup>+1)</sup> = (<em>x</em> + <em>k</em>)<em>e</em><sup><em>x</em></sup> + <em>e</em><sup><em>x</em></sup> = \[<em>x</em> + (<em>k</em> + 1)\]<em>e</em><sup><em>x</em></sup>, as desired.

[原题](dm-5-review.md#b77)

<a id="b173"></a>

<strong>19.</strong> We will use strong induction to show that <em>f</em><sub><em>n</em></sub> is even if <em>n</em> ≡ 0 (mod 3) and is odd otherwise. <em>Basis step:</em> This follows because <em>f</em><sub>0</sub> = 0 is even and <em>f</em><sub>1</sub> = 1 is odd. <em>Inductive</em> <em>step:</em> Assume that if <em>j</em> ≤ <em>k</em>, then <em>f</em><sub><em>j</em></sub> is even if <em>j</em> ≡ 0 (mod 3) and is odd otherwise. Now suppose <em>k</em> + 1 ≡ 0 (mod 3). Then <em>f</em><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>k</em></sub> + <em>f</em><sub><em>k</em></sub><sub>−1</sub> is even because <em>f</em><sub><em>k</em></sub> and <em>f</em><sub><em>k</em></sub><sub>−1</sub> are both odd. If <em>k</em> + 1 ≡ 1 (mod 3), then <em>f</em><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>k</em></sub> + <em>f</em><sub><em>k</em></sub><sub>−1</sub> is odd because <em>f</em><sub><em>k</em></sub> is even and <em>f</em><sub><em>k</em></sub><sub>−1</sub> is odd. Finally, if <em>k</em> + 1 ≡ 2 (mod 3), then <em>f</em><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>k</em></sub> + <em>f</em><sub><em>k</em></sub><sub>−1</sub> is odd because <em>f</em><sub><em>k</em></sub> is odd and <em>f</em><sub><em>k</em></sub><sub>−1</sub> is even.

[原题](dm-5-review.md#b79)

<a id="b174"></a>

<strong>21.</strong> Let <em>P</em>(<em>n</em>) be the statement that <em>f</em><sub><em>k</em></sub><em>f</em><sub><em>n</em></sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>n</em></sub><sub>+1</sub> = <em>f</em><sub><em>n</em></sub><sub>+</sub><sub><em>k</em></sub><sub>+1</sub> for every nonnegative integer <em>k</em>. <em>Basis step:</em> This consists of showing that <em>P</em>(0) and <em>P</em>(1) both hold. <em>P</em>(0) is true because <em>f</em><sub><em>k</em></sub><em>f</em><sub>0</sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub>1</sub> = <em>f</em><sub><em>k</em></sub><sub>+1</sub> ⋅ 0 + <em>f</em><sub><em>k</em></sub><sub>+1</sub> ⋅ 1 = <em>f</em><sub>1</sub>. Because <em>f</em><sub><em>k</em></sub><em>f</em><sub>1</sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub>2</sub> = <em>f</em><sub><em>k</em></sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>k</em></sub><sub>+2</sub>, it follows that <em>P</em>(1) is true. <em>Inductive step:</em> Now assume that <em>P</em>(<em>j</em>) holds. Then, by the inductive hypothesis and the recursive definition of the Fibonacci numbers, it follows that <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>j</em></sub><sub>+1</sub> + <em>f</em><sub><em>k</em></sub><sub>+2</sub><em>f</em><sub><em>j</em></sub><sub>+2</sub> = <em>f</em><sub><em>k</em></sub>(<em>f</em><sub><em>j</em></sub><sub>−1</sub> + <em>f</em><sub><em>j</em></sub>) + <em>f</em><sub><em>k</em></sub><sub>+1</sub>(<em>f</em><sub><em>j</em></sub> + <em>f</em><sub><em>j</em></sub><sub>+1</sub>) = (<em>f</em><sub><em>k</em></sub><em>f</em><sub><em>j</em></sub><sub>−1</sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>j</em></sub>) + (<em>f</em><sub><em>k</em></sub><em>f</em><sub><em>j</em></sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>j</em></sub><sub>+1</sub>) = <em>f</em><sub><em>j</em></sub><sub>−1+</sub><sub><em>k</em></sub><sub>+1</sub> + <em>f</em><sub><em>j</em></sub><sub>+</sub><sub><em>k</em></sub><sub>+1</sub> = <em>f</em><sub><em>j</em></sub><sub>+</sub><sub><em>k</em></sub><sub>+2</sub>. This shows that <em>P</em>(<em>j</em> + 1) is true.

> 校注　第 5 章补充练习 21 中，验证 P(0) 的等式应为 fₖf₀ + fₖ₊₁f₁ = fₖ·0 + fₖ₊₁·1 = fₖ₊₁。归纳步骤首式的左边应为 fₖfⱼ₊₁ + fₖ₊₁fⱼ₊₂。右边分成的两组分别用到 P(j − 1) 和 P(j)，因此须同时假设这两式成立。

[原题](dm-5-review.md#b81)

<a id="b175"></a>

<strong>23.</strong> Let <em>P</em>(<em>n</em>) be the statement $l^{2}_{0}+l^{2}_{1}+\cdots+l^{2}_{n}=l_{n}l_{n+1}+2$. <em>Basis step:</em> <em>P</em>(0) and <em>P</em>(1) both hold because $l^{2}_{0}=2^{2}=2\cdot1+2=l_{0}l_{1}+2$ and $l^{2}_{0}+l^{2}_{1}$ = 2<sup>2</sup> + 1<sup>2</sup> = 1 ⋅ 3 + 2 = <em>l</em><sub>1</sub><em>l</em><sub>3</sub> + 2. <em>In</em><em>ductive step:</em> Assume that <em>P</em>(<em>k</em>) holds. Then by the inductive hypothesis $l_0^2+l_1^2+\cdots+l_k^2+l_{k+1}^2=l_kl_{k+1}+2+l_{k+1}^2=$ <em>l</em><sub><em>k</em></sub><sub>+1</sub>(<em>l</em><sub><em>k</em></sub> +<em>l</em><sub><em>k</em></sub><sub>+1</sub>)+2 = <em>l</em><sub><em>k</em></sub><sub>+1</sub><em>l</em><sub><em>k</em></sub><sub>+2</sub> +2. This shows that <em>P</em>(<em>k</em>+1) holds.

> 校注　第 23 题验证 P(1) 时，末项应为 l₁l₂ + 2。由卢卡斯数的递推式，l₂ = 3，l₃ = 4。

[原题](dm-5-review.md#b84)

<a id="b176"></a>

<strong>25.</strong> Let <em>P</em>(<em>n</em>) be the statement that the identity holds for the integer <em>n</em>. <em>Basis step:</em> <em>P</em>(1) is obviously true. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then cos((<em>k</em> + 1)<em>x</em>) + <em>i</em> sin((<em>k</em> + 1)<em>x</em>) = cos(<em>kx</em> + <em>x</em>) + <em>i</em> sin(<em>kx</em> + <em>x</em>) = cos <em>kx</em> cos <em>x</em> − sin <em>kx</em> sin <em>x</em> + <em>i</em>(sin <em>kx</em> cos <em>x</em> + cos <em>kx</em> sin <em>x</em>) = cos <em>x</em>(cos <em>kx</em> + <em>i</em> sin <em>kx</em>)(cos <em>x</em> + <em>i</em> sin <em>x</em>) = (cos <em>x</em>+<em>i</em> sin <em>x</em>)<sup><em>k</em></sup>(cos <em>x</em>+<em>i</em> sin <em>x</em>) = (cos <em>x</em>+<em>i</em> sin <em>x</em>)<sup><em>k</em></sup><sup>+1</sup>. It follows that <em>P</em>(<em>k</em>+1) is true.

> 校注　第 25 题展开三角函数后，两个括号前多印了一个 cos x。合并同类项可直接得到 (cos kx + i sin kx)(cos x + i sin x)。

[原题](dm-5-review.md#b86)

<a id="b177"></a>

<strong>27.</strong> Rewrite the right-hand side as 2<sup><em>n</em></sup><sup>+1</sup>(<em>n</em><sup>2</sup> −2<em>n</em>+3)−6. For <em>n</em> = 1 we have 2 = 4⋅2−6. Assume that the equation holds for <em>n</em> = <em>k</em>, and consider <em>n</em> = <em>k</em> + 1. Then $\sum\nolimits_{j=1}^{k+1}j^2 2^j=\sum\nolimits_{j=1}^{k}j^2 2^j+(k+1)^2 2^{k+1}=2^{k+1}(k^2-$ 2<em>k</em> + 3) − 6 + (<em>k</em><sup>2</sup> + 2<em>k</em> + 1)2<sup><em>k</em></sup><sup>+1</sup> (by the inductive hypothesis) = 2<sup><em>k</em></sup><sup>+1</sup>(2<em>k</em><sup>2</sup> + 4) − 6 = 2<sup><em>k</em></sup><sup>+2</sup>(<em>k</em><sup>2</sup> + 2) − 6 = 2<sup><em>k</em></sup><sup>+2</sup>\[(<em>k</em> + 1)<sup>2</sup> − 2(<em>k</em> + 1) + 3\] − 6<em>.</em>

[原题](dm-5-review.md#b88)

<a id="b178"></a>

<strong>29.</strong> Let <em>P</em>(<em>n</em>) be the statement that this equation holds. <em>Basis step:</em> In <em>P</em>(2) both sides reduce to 1∕3. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true. Then $\sum\nolimits_{j=1}^{k+1}1/(j^2-1)=\left(\sum\nolimits_{j=1}^{k}1/(j^2-1)\right)+1/[(k+$ 1)<sup>2</sup> − 1\] = (<em>k</em> − 1)(3<em>k</em> + 2)∕\[4<em>k</em>(<em>k</em> + 1)\] + 1∕\[(<em>k</em> + 1)<sup>2</sup> − 1\] by the inductive hypothesis. This simplifies to (<em>k</em> − 1)(3<em>k</em> + 2)∕\[4<em>k</em>(<em>k</em>+1)\]+1∕(<em>k</em><sup>2</sup> +2<em>k</em>) = (3<em>k</em><sup>3</sup> +5<em>k</em><sup>2</sup>)∕\[4<em>k</em>(<em>k</em>+1)(<em>k</em>+2)\] = {\[(<em>k</em> +1)−1\]\[3(<em>k</em> +1)+2\]}∕\[4(<em>k</em> +1)(<em>k</em> +2)\], which is exactly what <em>P</em>(<em>k</em> + 1) asserts.

> 校注　第 5 章补充练习 29 归纳步骤中的两个求和下限均应为 j = 2，与题干一致。若从 j = 1 开始，第一项的分母 j² − 1 就为 0。

[原题](dm-5-review.md#b93)

<a id="b179"></a>

<strong>31.</strong> Let <em>P</em>(<em>n</em>) be the assertion that at least <em>n</em> + 1 lines are needed to cover the lattice points in the given triangular region. <em>Basis step:</em> <em>P</em>(0) is true, because we need at least one line to cover the one point at (0<em>,</em> 0). <em>Inductive</em> <em>step:</em> Assume the inductive hypothesis, that at least <em>k</em> +1 lines are needed to cover the lattice points with <em>x</em> ≥ 0, <em>y</em> ≥ 0, and <em>x</em> + <em>y</em> ≤ <em>k</em>. Consider the triangle of lattice points defined by <em>x</em> ≥ 0, <em>y</em> ≥ 0, and <em>x</em> + <em>y</em> ≤ <em>k</em> + 1. By way of contradiction, assume that <em>k</em> + 1 lines could cover this set. Then these lines must cover the <em>k</em> + 2 points on the line <em>x</em> + <em>y</em> = <em>k</em> + 1. But only the line <em>x</em> + <em>y</em> = <em>k</em> + 1 itself can cover more than one of these points, because two distinct lines intersect in at most one point. Therefore, none of the <em>k</em> + 1 lines that are needed (by the inductive hypothesis) to cover the set of lattice points within the triangle but not on this line can cover more than one of the points on this line, and this leaves at least one point uncovered. Therefore, our assumption that <em>k</em> + 1 lines could cover the larger set is wrong, and our proof is complete.

[原题](dm-5-review.md#b96)

<a id="b180"></a>

<strong>33.</strong> Let <em>P</em>(<em>n</em>) be <strong>B</strong><sup><em>k</em></sup> = <strong>MA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup>. <em>Basis step:</em> Part of the given conditions. <em>Inductive step:</em> Assume the inductive hypothesis. Then <strong>B</strong><sup><em>k</em></sup><sup>+1</sup> = <strong>BB</strong><sup><em>k</em></sup> = <strong>MAM</strong><sup>−1</sup><strong>B</strong><sup><em>k</em></sup> = <strong>MAM</strong><sup>−1</sup><strong>MA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup> (by the inductive hypothesis) = <strong>MAIA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup> = <strong>MAA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup> = <strong>MA</strong><sup><em>k</em></sup><sup>+1</sup><strong>M</strong><sup>−1</sup>.

> 校注　第 5 章补充练习 33 中，n 是矩阵的阶数，归纳变量是指数 k。开头应写成“设 P(k) 为 Bᵏ = MAᵏM⁻¹”，与后面从 k 到 k + 1 的推导一致。

[原题](dm-5-review.md#b100)

<a id="b181"></a>

<strong>35.</strong> We prove by mathematical induction the following stronger statement: For every <em>n</em> ≥ 3, we can write <em>n</em>! as the sum of <em>n</em> of its distinct positive divisors, one of which is 1. That is, we can write <em>n</em>! = <em>a</em><sub>1</sub> +<em>a</em><sub>2</sub> +⋯+<em>a</em><sub><em>n</em></sub>, where each <em>a</em><sub><em>i</em></sub> is a divisor of <em>n</em>!, the divisors are listed in strictly decreasing order, and <em>a</em><sub><em>n</em></sub> = 1. <em>Basis step:</em> 3! = 3 + 2 + 1. <em>Inductive step:</em> Assume that we can write <em>k</em>! as a sum of the desired form, say <em>k</em>! = <em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + ⋯ + <em>a</em><sub><em>k</em></sub>, where each <em>a</em><sub><em>i</em></sub> is a divisor of <em>n</em>!, the divisors are listed in strictly decreasing order, and <em>a</em><sub><em>n</em></sub> = 1. Consider (<em>k</em> + 1)!. Then we have (<em>k</em> + 1)! = (<em>k</em> + 1)<em>k</em>! = (<em>k</em> + 1)(<em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + ⋯ + <em>a</em><sub><em>k</em></sub>) = (<em>k</em> + 1)<em>a</em><sub>1</sub> + (<em>k</em> + 1)<em>a</em><sub>2</sub> + ⋯ + (<em>k</em> + 1)<em>a</em><sub><em>k</em></sub> = (<em>k</em> + 1)<em>a</em><sub>1</sub> + (<em>k</em> + 1)<em>a</em><sub>2</sub> + ⋯ + <em>k</em> ⋅ <em>a</em><sub><em>k</em></sub> + <em>a</em><sub><em>k</em></sub>. Because each <em>a</em><sub><em>i</em></sub> was a divisor of <em>k</em>!, each (<em>k</em> + 1)<em>a</em><sub><em>i</em></sub> is a divisor of (<em>k</em> + 1)!. Furthermore, <em>k</em> ⋅ <em>a</em><sub><em>k</em></sub> = <em>k</em>, which is a divisor of (<em>k</em> + 1)!, and <em>a</em><sub><em>k</em></sub> = 1, so the new last summand is again 1. (Notice also that our list of summands is still in strictly decreasing order.) Thus, we have written (<em>k</em> + 1)! in the desired form.

> 校注　第 5 章补充练习 35 的归纳假设中，写出 k! = a₁ + ⋯ + aₖ 后，应要求每个 aᵢ 都是 k! 的因子且 aₖ = 1。原页在这两处仍写 n! 和 aₙ。

[原题](dm-5-review.md#b102)

<a id="b182"></a>

<strong>37.</strong> When <em>n</em> = 1 the statement is vacuously true. Assume that the statement is true for <em>n</em> = <em>k</em>, and consider <em>k</em> + 1 people standing in a line, with a woman first and a man last. If the <em>k</em>th person is a woman, then we have that woman standing in front of the man at the end. If the <em>k</em>th person is a man, then the first <em>k</em> people in line satisfy the conditions of the inductive hypothesis for the first <em>k</em> people in line, so again we can conclude that there is a woman directly in front of a man somewhere in the line.

[原题](dm-5-review.md#b106)

<a id="b183"></a>

<strong>39.</strong> <em>Basis step:</em> When <em>n</em> = 1 there is one circle, and we can color the inside blue and the outside red to satisfy the conditions. <em>Inductive step:</em> Assume the inductive hypothesis that if there are <em>k</em> circles, then the regions can be 2-colored such that no regions with a common boundary have the same color, and consider a situation with <em>k</em> + 1 circles. Remove one of the circles, producing a picture with <em>k</em> circles, and invoke the inductive hypothesis to color it in the prescribed manner. Then replace the removed circle and change the color of every region inside this circle. The resulting figure satisfies the condition, because if two regions have a common boundary, then either that boundary involved the new circle, in which case the regions on either side used to be the same region and now the inside portion is different from the outside, or else the boundary did not involve the new circle, in which case the regions are colored differently because they were colored differently before the new circle was restored.

[原题](dm-5-review.md#b108)

<a id="b184"></a>

<strong>41.</strong> If <em>n</em> = 1 then the equation reads 1 ⋅ 1 = 1 ⋅ 2∕2, which is true. Assume that the equation is true for <em>n</em> and consider it for <em>n</em>+1. Then $\sum\nolimits_{j=1}^{n+1}(2j-1)\left(\sum\nolimits_{k=j}^{n+1}\frac1k\right)=\sum\nolimits_{j=1}^{n}(2j-1)$ $\left(\sum\nolimits_{k=j}^{n+1}\frac1k\right)+[2(n+1)-1]\cdot\frac1{n+1}=\sum\nolimits_{j=1}^{n}(2j-1)\Bigl(\frac1{n+1}+$ $\sum\nolimits_{k=j}^n\frac1k\Bigr)+\frac{2n+1}{n+1}=\left(\frac1{n+1}\sum\nolimits_{j=1}^n(2j-1)\right)+\Bigl(\sum\nolimits_{j=1}^n(2j-1)$ $\sum\nolimits_{k=j}^n\frac1k\Bigr)+\frac{2n+1}{n+1}=\left(\frac1{n+1}\cdot n^2\right)+\frac{n(n+1)}2+\frac{2n+1}{n+1}$ (by the inductive hypothesis) $=\frac{2n^2+n(n+1)^2+(4n+2)}{2(n+1)}=\frac{2(n+1)^2+n(n+1)^2}{2(n+1)}=\frac{(n+1)(n+2)}2$ <em>.</em>

[原题](dm-5-review.md#b110)

<a id="b185"></a>

<strong>43.</strong> Let <em>T</em>(<em>n</em>) be the statement that the sequence of towers of 2 is eventually constant modulo <em>n</em>. We use strong induction to prove that <em>T</em>(<em>n</em>) is true for all positive integers <em>n</em>. <em>Basis step:</em> When <em>n</em> = 1 (and <em>n</em> = 2), the sequence of towers of 2 modulo <em>n</em> is the sequence of all 0s. <em>Inductive step:</em> Suppose that <em>k</em> is an integer with <em>k</em> ≥ 2. Suppose that <em>T</em>(<em>j</em>) is true for 1 ≤ <em>j</em> ≤ <em>k</em> − 1. In the proof of the inductive step we denote the <em>r</em>th term of the sequence modulo <em>n</em> by <em>a</em><sub><em>r</em></sub>. First suppose <em>k</em> is even. Let <em>k</em> = 2<sup><em>s</em></sup><em>q</em> where <em>s</em> ≥ 1 and <em>q &lt; k</em> is odd. When <em>j</em> is large enough, <em>a</em><sub><em>j</em></sub><sub>−2</sub> ≥ <em>s</em>, and for such $j,a_j=2^{2^{a_{j-2}}}$ is a multiple of 2<sup><em>s</em></sup>. It follows that for sufficiently large <em>j</em>, <em>a</em><sub><em>j</em></sub> ≡ 0 (mod 2<sup><em>s</em></sup>). Hence, for large enough <em>i</em>, 2<sup><em>s</em></sup> divides <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub>. By the inductive hypothesis <em>T</em>(<em>q</em>) is true, so the sequence <em>a</em><sub>1</sub><em>, a</em><sub>2</sub><em>, a</em><sub>3</sub>, … is eventually constant modulo <em>q</em>. This implies that for large enough <em>i</em>, <em>q</em> divides <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub>. Because gcd(<em>q,</em> 2<sup><em>s</em></sup>) = 1 and for sufficiently large <em>i</em> both <em>q</em> and 2<sup><em>s</em></sup> divide <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub>, <em>k</em> = 2<sup><em>s</em></sup><em>q</em> divides <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub> for sufficiently large <em>i</em>. Hence, for sufficiently large <em>i</em>, <em>a</em><sub><em>i</em></sub><sub>+1</sub> − <em>a</em><sub><em>i</em></sub> ≡ 0 (mod <em>k</em>). This means that the sequence is eventually constant modulo <em>k</em>. Finally, suppose <em>k</em> is odd. Then gcd(2<em>, k</em>) = 1, so by Euler’s theorem (found in elementary number theory books, such as \[Ro10\]), we know that 2<sup>𝜙</sup><sup>(</sup><sup><em>k</em></sup><sup>)</sup> ≡ 1 (mod <em>k</em>). Let <em>r</em> = 𝜙(<em>k</em>). Because <em>r &lt; k</em>, by the inductive hypothesis <em>T</em>(<em>r</em>), the sequence <em>a</em><sub>1</sub><em>, a</em><sub>2</sub><em>, a</em><sub>3</sub>, … is eventually constant modulo <em>r</em>, say equal to <em>c</em>. Hence, for large enough <em>i</em>, for some integer <em>t</em><sub><em>i</em></sub>, <em>a</em><sub><em>i</em></sub> = <em>t</em><sub><em>i</em></sub><em>r</em> + <em>c</em>. Hence, $a_{i+1}=2^{a_i}=2^{t_ir+c}=(2^r)^{t_i}2^c\equiv2^c\pmod{k}$. This shows that <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … is eventually constant modulo <em>k</em>.

> 校注　第 5 章补充练习 43 中，aᵣ 应表示取模前的第 r 个幂塔。后文使用 aⱼ = 2^(2^aⱼ₋₂) 和 aⱼ₋₂ 随 j 增大而超过任意给定的 s。若像原页所写，先把各项对 n 取模，余数便不超过 n − 1，无法使用这两条性质。

[原题](dm-5-review.md#b113)

<a id="b186"></a>

<strong>45.</strong> <strong>a)</strong> 92 <strong>b)</strong> 91 <strong>c)</strong> 91 <strong>d)</strong> 91 <strong>e)</strong> 91 <strong>f)</strong> 91

[原题](dm-5-review.md#b120)

<a id="b187"></a>

<strong>47.</strong> The basis step is incorrect because <em>n</em> ≠ 1 for the sum shown.

[原题](dm-5-review.md#b128)

<a id="b188"></a>

<strong>49.</strong> Let <em>P</em>(<em>n</em>) be “the plane is divided into <em>n</em><sup>2</sup>−<em>n</em>+2 regions by <em>n</em> circles if every two of these circles have two common points but no three have a common point.” <em>Basis step:</em> <em>P</em>(1) is true because a circle divides the plane into 2 = 1<sup>2</sup> −1+2 regions. <em>Inductive step:</em> Assume that <em>P</em>(<em>k</em>) is true, that is, <em>k</em> circles with the specified properties divide the plane into <em>k</em><sup>2</sup> − <em>k</em> + 2 regions. Suppose that a (<em>k</em>+1)st circle is added. This circle intersects each of the other <em>k</em> circles in two points, so these points of intersection form 2<em>k</em> new arcs, each of which splits an old region. Hence, there are 2<em>k</em> regions split, which shows that there are 2<em>k</em> more regions than there were previously. Hence, <em>k</em> + 1 circles satisfying the specified properties divide the plane into <em>k</em><sup>2</sup> −<em>k</em>+2+2<em>k</em> = (<em>k</em><sup>2</sup>+ 2<em>k</em>+1)−(<em>k</em>+1)+2 = (<em>k</em>+1)<sup>2</sup>−(<em>k</em>+1)+2 regions.

[原题](dm-5-review.md#b138)

<a id="b189"></a>

<strong>51.</strong> Suppose $\sqrt{2}$ were rational. Then $\sqrt{2}=a/b$, where <em>a</em> and <em>b</em> are positive integers. It follows that the set $S=\{n\sqrt{2}\mid n\in\mathbf{N}\}\cap\mathbf{N}$ is a nonempty set of positive integers, because $b\sqrt{2}=a$ belongs to <em>S</em>. Let <em>t</em> be the least element of <em>S</em>, which exists by the well-ordering property. Then $t=s\sqrt{2}$ for some integer <em>s</em>. We have $t-s=s\sqrt{2}-s=s(\sqrt{2}-1)$, so <em>t</em> − <em>s</em> is a positive integer because $\sqrt{2}>1$. Hence, <em>t</em> − <em>s</em> belongs to <em>S</em>. This is a contradiction because $t-s=s\sqrt{2}-s<s$. Hence, $\sqrt{2}$ is irrational.

[原题](dm-5-review.md#b140)

<a id="b190"></a>

<strong>53.</strong> <strong>a)</strong> Let <em>d</em> = gcd(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub>). Then <em>d</em> is a divisor of each <em>a</em><sub><em>i</em></sub> and so must be a divisor of gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>). Hence, <em>d</em> is a common divisor of <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−2</sub>, and gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>). To show that it is the greatest common divisor of these numbers, suppose that <em>c</em> is a common divisor of them. Then <em>c</em> is a divisor of <em>a</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, … <em>, n</em> − 2 and a divisor of gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>), so it is a divisor of <em>a</em><sub><em>n</em></sub><sub>−1</sub> and <em>a</em><sub><em>n</em></sub>. Hence, <em>c</em> is a common divisor of <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−1</sub>, and <em>a</em><sub><em>n</em></sub>. Hence, it is a divisor of <em>d</em>, the greatest common divisor of <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub>. It follows that <em>d</em> is the greatest common divisor, as claimed. <strong>b)</strong> If <em>n</em> = 2, apply the Euclidean algorithm. Otherwise, apply the Euclidean algorithm to <em>a</em><sub><em>n</em></sub><sub>−1</sub> and <em>a</em><sub><em>n</em></sub>, obtaining <em>d</em> = gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>), and then apply the algorithm recursively to <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−2</sub><em>, d</em>.

[原题](dm-5-review.md#b146)

<a id="b191"></a>

<strong>55.</strong> <em>f</em> (<em>n</em>) = <em>n</em><sup>2</sup>. Let <em>P</em>(<em>n</em>) be “<em>f</em> (<em>n</em>) = <em>n</em><sup>2</sup>.” <em>Basis step:</em> <em>P</em>(1) is true because <em>f</em> (1) = 1 = 1<sup>2</sup>, which follows from the definition of <em>f</em> . <em>Inductive step:</em> Assume <em>f</em> (<em>n</em>) = <em>n</em><sup>2</sup>. Then <em>f</em> (<em>n</em> + 1) = <em>f</em> ((<em>n</em> + 1) − 1) + 2(<em>n</em> + 1) − 1 = <em>f</em> (<em>n</em>) + 2<em>n</em> + 1 = <em>n</em><sup>2</sup> + 2<em>n</em> + 1 = (<em>n</em> + 1)<sup>2</sup>.

[原题](dm-5-review.md#b149)

<a id="b192"></a>

<strong>57.</strong> <strong>a)</strong> 𝜆, 0, 1, 00, 01, 11, 000, 001, 011, 111, 0000, 0001, 0011, 0111, 1111, 00000, 00001, 00011, 00111, 01111, 11111 <strong>b)</strong> <em>S</em> = {𝛼𝛽 ∣ 𝛼 is a string of <em>m</em> 0s and 𝛽 is a string of <em>n</em> 1s, <em>m</em> ≥ 0<em>, n</em> ≥ 0}

[原题](dm-5-review.md#b151)

<a id="b193"></a>

<strong>59.</strong> Apply the first recursive step to 𝜆 to get () ∈ <em>B</em>. Apply the second recursive step to this string to get ()() ∈ <em>B</em>. Apply the first recursive step to this string to get (()()) ∈ <em>B</em>. By Exercise 62, (())) is not in <em>B</em> because the number of left parentheses does not equal the number of right parentheses.

[原题](dm-5-review.md#b161)

<a id="b194"></a>

<strong>61.</strong> 𝜆, (), (()), ()()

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

<strong>67.</strong> If <em>x</em> ≤ <em>y</em> initially, then <em>x</em> := <em>y</em> is not executed, so <em>x</em> ≤ <em>y</em> is a true final assertion. If <em>x &gt; y</em> initially, then <em>x</em> := <em>y</em> is executed, so <em>x</em> ≤ <em>y</em> is again a true final assertion.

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

<strong>71.</strong> We will prove that <em>a</em>(<em>n</em>) is a natural number and <em>a</em>(<em>n</em>) ≤ <em>n</em>. This is true for the base case <em>n</em> = 0 because <em>a</em>(0) = 0. Now assume that <em>a</em>(<em>n</em> − 1) is a natural number and <em>a</em>(<em>n</em> − 1) ≤ <em>n</em> − 1. Then <em>a</em>(<em>a</em>(<em>n</em> − 1)) is <em>a</em> applied to a natural number less than or equal to <em>n</em> − 1. Hence, <em>a</em>(<em>a</em>(<em>n</em> − 1)) is also a natural number less than or equal to <em>n</em> − 1. Therefore, <em>n</em> − <em>a</em>(<em>a</em>(<em>n</em> − 1)) is <em>n</em> minus some natural number less than or equal to <em>n</em> − 1, which is a natural number less than or equal to <em>n</em>.

[原题](dm-5-review.md#b180)

<a id="b202"></a>

<strong>73.</strong> From Exercise 72, <em>a</em>(<em>n</em>) = ⌊(<em>n</em> + 1)𝜇⌋ and <em>a</em>(<em>n</em> − 1) = ⌊<em>n𝜇</em>⌋. Because <em>𝜇 &lt;</em> 1, these two values are equal or they differ by 1. First suppose that <em>𝜇n</em> − ⌊<em>𝜇n</em>⌋ <em>&lt;</em> 1 − 𝜇. This is equivalent to 𝜇(<em>n</em>+1) <em>&lt;</em> 1+⌊<em>𝜇n</em>⌋. If this is true, then ⌊𝜇(<em>n</em>+1)⌋ = ⌊<em>𝜇n</em>⌋. On the other hand, if <em>𝜇n</em>−⌊<em>𝜇n</em>⌋ ≥ 1−𝜇, then 𝜇(<em>n</em>+1) ≥ 1+⌊<em>𝜇n</em>⌋, so ⌊𝜇(<em>n</em>+1)⌋ = ⌊<em>𝜇n</em>⌋+1, as desired.

[原题](dm-5-review.md#b182)

<a id="b203"></a>

<strong>75.</strong> <em>f</em> (0) = 1, <em>m</em>(0) = 0; <em>f</em> (1) = 1, <em>m</em>(1) = 0; <em>f</em> (2) = 2, <em>m</em>(2) = 1; <em>f</em> (3) = 2, <em>m</em>(3) = 2; <em>f</em> (4) = 3, <em>m</em>(4) = 2; <em>f</em> (5) = 3, <em>m</em>(5) = 3; <em>f</em> (6) = 4, <em>m</em>(6) = 4; <em>f</em> (7) = 5, <em>m</em>(7) = 4; <em>f</em> (8) = 5, <em>m</em>(8) = 5; <em>f</em> (9) = 6, <em>m</em>(9) = 6

[原题](dm-5-review.md#b187)

<a id="b204"></a>

<strong>77.</strong> The last occurrence of <em>n</em> is in the position for which the total number of 1s, 2s, … , <em>n</em>s all together is that position number. But because <em>a</em><sub><em>k</em></sub> is the number of occurrences of <em>k</em>, this is just $\sum^{n}_{k=1}a_{k}$, as desired. Because <em>f</em> (<em>n</em>) is the sum of the first <em>n</em> terms of the sequence, <em>f</em> (<em>f</em> (<em>n</em>)) is the sum of the first <em>f</em> (<em>n</em>) terms of the sequence. But because <em>f</em> (<em>n</em>) is the last term whose value is <em>n</em>, this means that the sum is the sum of all terms of the sequence whose value is at most <em>n</em>. Because there are <em>a</em><sub><em>k</em></sub> terms of the sequence whose value is <em>k</em>, this sum is $\sum^{n}_{k=1}k\cdot a_{k}$, as desired.

[原题](dm-5-review.md#b190)
