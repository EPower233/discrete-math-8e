# 附录 1 · 实数与正整数的公理

原版第 967–972 页 · [English](../en/dm-app-1.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 附录 A 实数和正整数的公理](../../references/dm.pdf#page=833)

<a id="b0"></a>

本书假定实数集和正整数集满足一组明确的公理。本附录将列出这些公理，并举例说明如何利用它们推导出正文中同样未经证明就使用的一些基本事实。

<a id="b1"></a>

## A1.1 实数公理

<a id="b2"></a>

实数的标准公理包括域公理（或称代数公理）和序公理。前者规定基本算术运算的规则，后者规定实数序关系的性质。

<a id="b3"></a>

### 域公理

<a id="b4"></a>

先从域公理讲起。按照惯例，用 <em>x</em> + <em>y</em> 和 <em>x</em> ⋅ <em>y</em> 分别表示两个实数 <em>x</em> 和 <em>y</em> 的和与积。（注意，<em>x</em> 和 <em>y</em> 的积常常记为 <em>xy</em>，省去表示乘法的点。正文采用这种简写，本附录则不采用。）此外，按照惯例，除非使用括号，否则先乘后加。这些陈述虽然是公理，但通常也称为定律或法则。头两条公理告诉我们，两个实数相加或相乘，结果仍是实数，这就是封闭律。

<a id="b5"></a>

<sup>▶</sup> 加法封闭律 对任意实数 <em>x</em> 和 <em>y</em>, <em>x</em> + <em>y</em> 都是实数。

<a id="b6"></a>

<sup>▶</sup> 乘法封闭律 对任意实数 <em>x</em> 和 <em>y</em>, <em>x</em> ⋅ <em>y</em> 都是实数。

<a id="b7"></a>

接下来的两条公理告诉我们，三个实数相加或相乘时，无论先做哪一步运算，结果都相同。这就是结合律。

<a id="b8"></a>

<sup>▶</sup> 加法结合律 对任意实数 <em>x</em>, <em>y</em> 和 <em>z</em>, (<em>x</em> + <em>y</em>) + <em>z</em> = <em>x</em> + (<em>y</em> + <em>z</em>).

<a id="b9"></a>



<a id="b10"></a>

<sup>▶</sup> 乘法结合律 对任意实数 <em>x</em>, <em>y</em> 和 <em>z</em>, (<em>x</em> ⋅ <em>y</em>) ⋅ <em>z</em> = <em>x</em> ⋅ (<em>y</em> ⋅ <em>z</em>).

<a id="b11"></a>



<a id="b12"></a>

另两条代数公理告诉我们，两个数相加或相乘时，两个数的次序不影响结果。这就是交换律。

<a id="b13"></a>

<sup>▶</sup> 加法交换律 对任意实数 <em>x</em> 和 <em>y</em>, <em>x</em> + <em>y</em> = <em>y</em> + <em>x</em>。

<a id="b14"></a>

<sup>▶</sup> 乘法交换律 对任意实数 <em>x</em> 和 <em>y</em>, <em>x</em> ⋅ <em>y</em> = <em>y</em> ⋅ <em>x</em>。

<a id="b15"></a>

接下来的两条公理告诉我们，0 和 1 分别是实数集的加法单位元和乘法单位元。也就是说，一个实数加上 0 或乘以 1，其值不变。这些定律称为恒等律。

<a id="b16"></a>

<sup>▶</sup> 加法恒等律 对任意实数 <em>x</em>, <em>x</em> + 0 = 0 + <em>x</em> = <em>x</em>。

<a id="b17"></a>

<sup>▶</sup> 乘法恒等律 对任意实数 <em>x</em>, <em>x</em> ⋅ 1 = 1 ⋅ <em>x</em> = <em>x</em>。

<a id="b18"></a>

下面这条公理虽然看似显然，却也是必需的。

<a id="b19"></a>

<sup>▶</sup> 单位元公理 加法单位元 0 与乘法单位元 1 不同，即 0 ≠ 1。

<a id="b20"></a>

还有两条公理告诉我们，对每个实数，都有一个实数与它相加得 0；对每个非零实数，都有一个实数与它相乘得 1。这就是逆元律。

<a id="b21"></a>

<sup>▶</sup> 加法逆元律 对任意实数 <em>x</em>，都存在实数 −<em>x</em>（称为 <em>x</em> 的加法逆元），使得 <em>x</em> + (−<em>x</em>) = (−<em>x</em>) + <em>x</em> = 0。

<a id="b22"></a>

<sup>▶</sup> 乘法逆元律 对任意非零实数 <em>x</em>，都存在实数 1∕<em>x</em>（称为 <em>x</em> 的乘法逆元），使得 <em>x</em> ⋅ (1∕<em>x</em>) = (1∕<em>x</em>) ⋅ <em>x</em> = 1。

<a id="b23"></a>

实数的最后一组代数公理是分配律，它们告诉我们乘法对加法有分配性。也就是说，先把两个实数相加再乘以第三个实数，与先把这两个实数分别乘以第三个实数再把两个积相加，所得结果相同。

<a id="b24"></a>

<sup>▶</sup> 分配律 对任意实数 <em>x</em>, <em>y</em> 和 <em>z</em>, <em>x</em> ⋅ (<em>y</em> + <em>z</em>) = <em>x</em> ⋅ <em>y</em> + <em>x</em> ⋅ <em>z</em>，且

<a id="b25"></a>

(<em>x</em> + <em>y</em>) ⋅ <em>z</em> = <em>x</em> ⋅ <em>z</em> + <em>y</em> ⋅ <em>z</em>.

<a id="b26"></a>

### 序公理

<a id="b27"></a>

接下来陈述实数的序公理，它们规定了实数集上的“大于”关系（记为 <em>&gt;</em>）的性质。当 <em>x</em> 大于 <em>y</em> 时，记为 <em>x &gt; y</em>（也写作 <em>y &lt; x</em>）；当 <em>x &gt; y</em> 或 <em>x</em> = <em>y</em> 时，记为 <em>x</em> ≥ <em>y</em>（也写作 <em>y</em> ≤ <em>x</em>）。第一条序公理告诉我们，给定两个实数，以下三种可能恰有一种成立：两数相等，第一个数大于第二个数，或第二个数大于第一个数。这条法则称为三歧律。

<a id="b28"></a>

<sup>▶</sup> 三歧律 对任意实数 <em>x</em> 和 <em>y</em>，<em>x</em> = <em>y</em>, <em>x &gt; y</em> 和 <em>y &gt; x</em> 中恰有一种情况成立。

<a id="b29"></a>



<a id="b30"></a>

接下来的一条公理称为传递律，它告诉我们，若第一个数大于第二个数，且第二个数大于第三个数，则第一个数大于第三个数。

<a id="b31"></a>

<sup>▶</sup> 传递律 对任意实数 <em>x</em>, <em>y</em> 和 <em>z</em>，若 <em>x &gt; y</em> 且 <em>y &gt; z</em>，则 <em>x &gt; z</em>。

<a id="b32"></a>

还有两条相容律，它们告诉我们，在大于关系的两边加上同一个数，大于关系保持不变；在大于关系的两边乘以同一个正实数（即满足 <em>x &gt;</em> 0 的实数 <em>x</em>），大于关系也保持不变。

<a id="b33"></a>

<sup>▶</sup> 加法相容律 对任意实数 <em>x, y</em> 和 <em>z</em>，若 <em>x &gt; y</em>，则 <em>x</em> + <em>z &gt; y</em> + <em>z</em>。

<a id="b34"></a>

<sup>▶</sup> 乘法相容律 对任意实数 <em>x, y</em> 和 <em>z</em>，若 <em>x &gt; y</em> 且 <em>z &gt;</em> 0，

<a id="b35"></a>

则 <em>x</em> ⋅ <em>z &gt; y</em> ⋅ <em>z</em>。

<a id="b36"></a>

请读者证明（见[习题 15](dm-app-1.md#b97)），对任意实数 <em>x</em>, <em>y</em> 和 <em>z</em>，若 <em>x &gt; y</em> 且 <em>z &lt;</em> 0，则 <em>x</em> ⋅ <em>z &lt; y</em> ⋅ <em>z</em>。也就是说，不等式两边同乘一个负实数，不等号的方向反转。

<a id="b37"></a>

实数集的最后一条公理是完备性公理。陈述这条公理之前，需要先给出几个定义。首先，给定实数的非空集合 <em>A</em>，若对每个实数 <em>a</em> ∈ <em>A</em>, <em>b</em> ≥ <em>a</em>，则称实数 <em>b</em> 是 <em>A</em> 的一个上界。若 <em>s</em> 是 <em>A</em> 的一个上界，且只要 <em>t</em> 是 <em>A</em> 的上界就有 <em>s</em> ≤ <em>t</em>，则称实数 <em>s</em> 是 <em>A</em> 的最小上界。

<a id="b38"></a>

<sup>▶</sup> 完备性 每个有上界的非空实数集合都有最小上界。

<a id="b39"></a>

## A1.2 用公理证明基本事实

<a id="b40"></a>

利用上面列出的公理，可以证明许多经常不加说明就使用的性质。下面举例说明如何用公理证明一些结论，其他各种性质的证明留作习题。虽然要证明的结论看似十分明显，但要只用上面陈述的公理来证明它们，可能颇有难度。

<a id="b41"></a>

> <strong>定理 1</strong> 实数的加法单位元 0 是唯一的。

<a id="b42"></a>

证明：为证明实数的加法单位元 0 是唯一的，假设 0<sup>′</sup> 也是实数的加法单位元。这意味着对任意实数 <em>x</em> 都有 0<sup>′</sup> + <em>x</em> = <em>x</em> + 0<sup>′</sup> = <em>x</em>。由加法恒等律可得 0 + 0<sup>′</sup> = 0<sup>′</sup>。又因为 0<sup>′</sup> 是加法单位元，所以 0 + 0<sup>′</sup> = 0。于是 0 = 0<sup>′</sup>，因为两者都等于 0 + 0<sup>′</sup>。这就说明 0 是实数唯一的加法单位元。

<a id="b43"></a>

> <strong>定理 2</strong> 实数 <em>x</em> 的加法逆元是唯一的。

<a id="b44"></a>

证明：设 <em>x</em> 是实数。假设 <em>y</em> 和 <em>z</em> 都是 <em>x</em> 的加法逆元。则

<a id="b45"></a>

<em>y</em> = 0 + <em>y</em> 由加法恒等律

<a id="b46"></a>

= (<em>z</em> + <em>x</em>) + <em>y</em> 因为 <em>z</em> 是 <em>x</em> 的加法逆元

<a id="b47"></a>

= <em>z</em> + (<em>x</em> + <em>y</em>) 由加法结合律

<a id="b48"></a>

= <em>z</em> + 0 因为 <em>y</em> 是 <em>x</em> 的加法逆元

<a id="b49"></a>

= <em>z</em> 由加法恒等律。

<a id="b50"></a>

由此可得 <em>y</em> = <em>z</em>。

<a id="b51"></a>

[定理 1](dm-app-1.md#b41) 和[定理 2](dm-app-1.md#b43) 告诉我们，加法单位元和加法逆元都是唯一的。[定理 3](dm-app-1.md#b52) 和[定理 4](dm-app-1.md#b53) 告诉我们，乘法单位元以及非零实数的乘法逆元也都是唯一的。证明留作习题。

<a id="b52"></a>

> <strong>定理 3</strong> 实数的乘法单位元 1 是唯一的。

<a id="b53"></a>

> <strong>定理 4</strong> 非零实数 <em>x</em> 的乘法逆元是唯一的。

<a id="b54"></a>

> <strong>定理 5</strong> 对任意实数 <em>x</em>, <em>x</em> ⋅ 0 = 0。

<a id="b55"></a>

证明：设 <em>x</em> 是实数。由加法逆元律，存在实数 <em>y</em> 是 <em>x</em> ⋅ 0 的加法逆元，故 <em>x</em> ⋅ 0 + <em>y</em> = 0。由加法恒等律得 0 + 0 = 0。利用分配律，可知 <em>x</em> ⋅ 0 = <em>x</em> ⋅ (0 + 0) = <em>x</em> ⋅ 0 + <em>x</em> ⋅ 0。因此

<a id="b56"></a>

0 = <em>x</em> ⋅ 0 + <em>y</em> = (<em>x</em> ⋅ 0 + <em>x</em> ⋅ 0) + <em>y</em><em>.</em>

<a id="b57"></a>

接着，利用加法结合律和 <em>x</em> ⋅ 0 + <em>y</em> = 0 这一事实，可得

<a id="b58"></a>

(<em>x</em> ⋅ 0 + <em>x</em> ⋅ 0) + <em>y</em> = <em>x</em> ⋅ 0 + (<em>x</em> ⋅ 0 + <em>y</em>) = <em>x</em> ⋅ 0 + 0<em>.</em>

<a id="b59"></a>

最后，由加法恒等律可知 <em>x</em> ⋅ 0 + 0 = <em>x</em> ⋅ 0。因此，<em>x</em> ⋅ 0 = 0。

<a id="b60"></a>

> <strong>定理 6</strong> 对任意实数 <em>x</em> 和 <em>y</em>，若 <em>x</em> ⋅ <em>y</em> = 0，则 <em>x</em> = 0 或 <em>y</em> = 0。

<a id="b61"></a>

证明：设 <em>x</em> 和 <em>y</em> 是实数，且 <em>x</em> ⋅ <em>y</em> = 0。若 <em>x</em> ≠ 0，则由乘法逆元律，<em>x</em> 有乘法逆元 1∕<em>x</em>，满足 <em>x</em> ⋅ (1∕<em>x</em>) = (1∕<em>x</em>) ⋅ <em>x</em> = 1。由于 <em>x</em> ⋅ <em>y</em> = 0，由[定理 5](dm-app-1.md#b54) 得 (1∕<em>x</em>) ⋅ (<em>x</em> ⋅ <em>y</em>) = (1∕<em>x</em>) ⋅ 0 = 0。利用乘法结合律，有 ((1∕<em>x</em>) ⋅ <em>x</em>) ⋅ <em>y</em> = 0。这意味着 1 ⋅ <em>y</em> = 0。由乘法恒等律可知 1 ⋅ <em>y</em> = <em>y</em>，故 <em>y</em> = 0。因此，<em>x</em> = 0 或 <em>y</em> = 0。

<a id="b62"></a>

> <strong>定理 7</strong> 实数集中的乘法单位元 1 大于加法单位元 0。

<a id="b63"></a>

证明：由三歧律，0 = 1, 0 <em>&gt;</em> 1 或 1 <em>&gt;</em> 0。由单位元公理可知 0 ≠ 1。

<a id="b64"></a>

现在假设 0 <em>&gt;</em> 1。我们将证明这一假设导致矛盾。由加法逆元律，1 有加法逆元 −1，满足 1 + (−1) = 0。由加法相容律可知 0 + (−1) <em>&gt;</em> 1 + (−1) = 0；由加法恒等律可知 0 + (−1) = −1。因此，−1 <em>&gt;</em> 0，再由乘法相容律可得 (−1) ⋅ (−1) <em>&gt;</em> (−1) ⋅ 0。根据[定理 5](dm-app-1.md#b54)，最后这个不等式的右边为 0。由分配律，(−1) ⋅ (−1) + (−1) ⋅ 1 = (−1) ⋅ (−1 + 1) = (−1) ⋅ 0 = 0。因此，最后这个不等式的左边 (−1) ⋅ (−1) 是 −1 唯一的加法逆元，所以左边等于 1。于是该不等式变为 1 <em>&gt;</em> 0，而我们已假设 0 <em>&gt;</em> 1，这与三歧律矛盾。

<a id="b65"></a>

既然 0 ≠ 1，且 0 <em>&gt;</em> 1 不可能成立，根据三歧律，就可断定 1 <em>&gt;</em> 0。

<a id="b66"></a>

![ARCHIMEDES (287 B.C.E.–212 B.C.E.)](../../assets/dmfig/p0970-photo01.png)

<a id="b67"></a>

> © Hulton-Deutsch/Hulton-Deutsch Collection/Corbis via Getty Images

<a id="b68"></a>

> 阿基米德（公元前 287 年—公元前 212 年） 阿基米德是古代最伟大的科学家和数学家之一。他出生于西西里岛上的希腊城邦叙拉古，父亲菲迪亚斯是一位天文学家。阿基米德在埃及的亚历山大城接受教育，学成后返回叙拉古，在那里度过余生。人们对他的个人生活知之甚少，甚至不知道他是否结过婚或有过子女。公元前 212 年，罗马人攻陷叙拉古，阿基米德被一名罗马士兵杀害。阿基米德在几何学上有许多重要发现。他提出了计算曲线下方面积的方法，直到两千年后，人们才在建立积分学的过程中重新发现他的思想。阿基米德还提出了一种表示大整数的方法，这些大整数用希腊人通常的方法无法表示。他发现了计算球体和其他立体体积的方法，还算出了 𝜋 的近似值。阿基米德也是一位卓有成就的工程师和发明家。他发明的提水装置如今称为阿基米德螺旋泵，至今仍在使用。他最著名的发现也许是浮力原理，即浸在液体中的物体所减轻的重量等于它排开的液体的重量。 据一些史书记载，阿基米德可算得上早期的裸奔者。他做出这一发现时，赤身跑过叙拉古的街道，高喊“Eureka”（意为“我找到了”）。他还因在第二次布匿战争期间巧用机械抵御围攻叙拉古的罗马军队达数年之久而闻名。

<a id="b69"></a>

下一个定理告诉我们，对每个实数，都有一个整数大于这个实数（这里所说的整数包括 0、任意多个 1 的和以及这些和的加法逆元）。这一结果归功于古希腊数学家阿基米德，在欧几里得《几何原本》第 5 卷中也能找到。

<a id="b70"></a>

> <strong>定理 8</strong> 阿基米德性质 对每个实数 <em>x</em>，都存在整数 <em>n</em>，使得 <em>n &gt; x</em>。

<a id="b71"></a>

证明：假设有一个实数 <em>x</em>，使得对每个整数 <em>n</em> 都有 <em>n</em> ≤ <em>x</em>。那么 <em>x</em> 是整数集的一个上界。由完备性可知，整数集有最小上界 <em>M</em>。由于 <em>M</em> − 1 <em>&lt; M</em>，且 <em>M</em> 是整数集的最小上界，所以 <em>M</em> − 1 不是整数集的上界。这意味着存在整数 <em>n</em>，使得 <em>n &gt; M</em> − 1。于是 <em>n</em> + 1 <em>&gt; M</em>，这与 <em>M</em> 是整数集的上界相矛盾。

<a id="b72"></a>

## A1.3 正整数集公理

<a id="b73"></a>

下面列出的公理规定，正整数集是整数集中满足 4 条关键性质的子集。本书假定这些公理成立。

<a id="b74"></a>

<sup>▶</sup> 公理 1 数 1 是正整数。

<a id="b75"></a>

<sup>▶</sup> 公理 2 若 <em>n</em> 是正整数，则 <em>n</em> 的后继 <em>n</em> + 1 也是正整数。

<a id="b76"></a>

<sup>▶</sup> 公理 3 除 1 以外的每个正整数都是某个正整数的后继。

<a id="b77"></a>

<sup>▶</sup> 公理 4 良序性 正整数集的每个非空子集都有最小元。

<a id="b78"></a>

[第 5.1 节](dm-5-1.md)和[第 5.2 节](dm-5-2.md)说明了良序原理与数学归纳原理等价。

<a id="b79"></a>

<sup>▶</sup> 数学归纳公理 若 <em>S</em> 是由正整数组成的集合，满足 1 ∈ <em>S</em>，且对所有正整数 <em>n</em>，只要 <em>n</em> ∈ <em>S</em> 就有 <em>n</em> + 1 ∈ <em>S</em>，则 <em>S</em> 就是全体正整数的集合。

<a id="b80"></a>

大多数数学家把实数系看作已经存在的数系，其中的实数满足本附录列出的公理。不过，19 世纪的数学家发展出了一些从更基本的数集出发构造实数集的方法。（有些本科高年级数学课程会研究构造实数的过程。例如，文献 \[Mo91\] 就对此有所论述。）这一过程的第一步是用公理 1～3 加上良序性或数学归纳公理来构造正整数集。然后定义正整数的加法和乘法运算。 完成这一步后，可以利用正整数对的等价类构造整数集，其中 (<em>a, b</em>) ∼ (<em>c, d</em>) 当且仅当 <em>a</em> + <em>d</em> = <em>b</em> + <em>c</em>。利用这些正整数对还可以定义整数的加法和乘法（见[练习 21](dm-app-1.md#b104)）。（等价关系和等价类在[第 9 章](dm-9-intro.md)讨论。）接着，可以利用第二个整数不为零的整数对的等价类构造有理数集，其中 (<em>a, b</em>) ≈ (<em>c, d</em>) 当且仅当 <em>a</em> ⋅ <em>d</em> = <em>b</em> ⋅ <em>c</em>。利用这些整数对可以定义有理数的加法和乘法（见[练习 22](dm-app-1.md#b105)）。然后，利用无穷序列就能从有理数集构造出实数集。感兴趣的读者不妨仔细阅读这一构造过程各个步骤中的诸多细节，一定会有所收获。

<a id="b81"></a>

## 练习

<a id="b82"></a>

解答下列练习时，证明中只可使用本附录中的公理和定理。

<a id="b83"></a>

<strong>1.</strong> 证明[定理 3](dm-app-1.md#b52)，即实数的乘法单位元是唯一的。

[答案](dm-answers-a.md#b1)

<a id="b84"></a>

<strong>2.</strong> 证明[定理 4](dm-app-1.md#b53)，即对每个非零实数 <em>x</em>，<em>x</em> 的乘法逆元是唯一的。

[题解](dm-sup-a-1.md#b0)

<a id="b85"></a>

<strong>3.</strong> 证明，对任意实数 <em>x</em> 和 <em>y</em>, (−<em>x</em>) ⋅ <em>y</em> = <em>x</em> ⋅ (−<em>y</em>) = −(<em>x</em> ⋅ <em>y</em>)。

[答案](dm-answers-a.md#b2)

<a id="b86"></a>

<strong>4.</strong> 证明，对任意实数 <em>x</em> 和 <em>y</em>, −(<em>x</em> + <em>y</em>) = (−<em>x</em>) + (−<em>y</em>)。

[题解](dm-sup-a-1.md#b3)

<a id="b87"></a>

<strong>5.</strong> 证明，对任意实数 <em>x</em> 和 <em>y</em>, (−<em>x</em>) ⋅ (−<em>y</em>) = <em>x</em> ⋅ <em>y</em>。

[答案](dm-answers-a.md#b3)

<a id="b88"></a>

<strong>6.</strong> 证明，对任意实数 <em>x</em>, <em>y</em> 和 <em>z</em>，若 <em>x</em> + <em>z</em> = <em>y</em> + <em>z</em>，则 <em>x</em> = <em>y</em>。

[题解](dm-sup-a-1.md#b6)

<a id="b89"></a>

<strong>7.</strong> 证明，对任意实数 <em>x</em>, −(−<em>x</em>) = <em>x</em>。用 <em>x</em> − <em>y</em> = <em>x</em> + (−<em>y</em>) 定义实数 <em>x</em> 与 <em>y</em> 的差 <em>x</em> − <em>y</em>，其中 −<em>y</em> 是 <em>y</em> 的加法逆元。当 <em>y</em> ≠ 0 时，用 <em>x</em>∕<em>y</em> = <em>x</em> ⋅ (1∕<em>y</em>) 定义商 <em>x</em>∕<em>y</em>，其中 1∕<em>y</em> 是 <em>y</em> 的乘法逆元。

[答案](dm-answers-a.md#b4)

<a id="b90"></a>

<strong>8.</strong> 证明，对任意实数 <em>x</em> 和 <em>y</em>, <em>x</em> = <em>y</em> 当且仅当 <em>x</em> − <em>y</em> = 0。

[题解](dm-sup-a-1.md#b7)

<a id="b91"></a>

<strong>9.</strong> 证明，对任意实数 <em>x</em> 和 <em>y,</em> −<em>x</em> − <em>y</em> = −(<em>x</em> + <em>y</em>)。

[答案](dm-answers-a.md#b5)

<a id="b92"></a>

<strong>10.</strong> 证明，对任意非零实数 <em>x</em> 和 <em>y</em>, 1∕(<em>x</em>∕<em>y</em>) = <em>y</em>∕<em>x</em>，其中 1∕(<em>x</em>∕<em>y</em>) 是 <em>x</em>∕<em>y</em> 的乘法逆元。

[题解](dm-sup-a-1.md#b8)

<a id="b93"></a>

<strong>11.</strong> 证明，对任意实数 <em>w</em>, <em>x</em>, <em>y</em> 和 <em>z</em>，若 <em>x</em> ≠ 0 且 <em>z</em> ≠ 0，则 (<em>w</em>∕<em>x</em>) + (<em>y</em>∕<em>z</em>) = (<em>w</em> ⋅ <em>z</em> + <em>x</em> ⋅ <em>y</em>)∕(<em>x</em> ⋅ <em>z</em>)。

[答案](dm-answers-a.md#b6)

<a id="b94"></a>

<strong>12.</strong> 证明，对每个正实数 <em>x</em>, 1∕<em>x</em> 也是正实数。

[题解](dm-sup-a-1.md#b9)

<a id="b95"></a>

<strong>13.</strong> 证明，对任意正实数 <em>x</em> 和 <em>y</em>, <em>x</em> ⋅ <em>y</em> 也是正实数。

[答案](dm-answers-a.md#b7)

<a id="b96"></a>

<strong>14.</strong> 证明，对任意实数 <em>x</em> 和 <em>y</em>，若 <em>x &gt;</em> 0 且 <em>y &lt;</em> 0，则 <em>x</em> ⋅ <em>y &lt;</em> 0。

[题解](dm-sup-a-1.md#b10)

<a id="b97"></a>

<strong>15.</strong> 证明，对任意实数 <em>x</em>, <em>y</em> 和 <em>z</em>，若 <em>x &gt; y</em> 且 <em>z &lt;</em> 0，则 <em>x</em> ⋅ <em>z &lt; y</em> ⋅ <em>z</em>。

[答案](dm-answers-a.md#b8)

<a id="b98"></a>

<strong>16.</strong> 证明，对每个实数 <em>x</em>, <em>x</em> ≠ 0 当且仅当 <em>x</em><sup>2</sup> <em>&gt;</em> 0。

[题解](dm-sup-a-1.md#b11)

<a id="b99"></a>

<strong>17.</strong> 证明，对任意实数 <em>w</em>, <em>x</em>, <em>y</em> 和 <em>z</em>，若 <em>w &lt; x</em> 且 <em>y &lt; z</em>，则 <em>w</em> + <em>y &lt; x</em> + <em>z</em>。

[答案](dm-answers-a.md#b9)

<a id="b100"></a>

<strong>18.</strong> 证明，对任意正实数 <em>x</em> 和 <em>y</em>，若 <em>x &lt; y</em>，则 1∕<em>x &gt;</em> 1∕<em>y</em>。

[题解](dm-sup-a-1.md#b12)

<a id="b101"></a>

<strong>19.</strong> 证明，对每个正实数 <em>x</em>，都存在正整数 <em>n</em>，使得 <em>n</em> ⋅ <em>x &gt;</em> 1。

[答案](dm-answers-a.md#b10)

<a id="b102"></a>

∗20. 证明，任意两个不同的实数之间都有一个有理数（即形如 <em>x</em>∕<em>y</em> 的数，其中 <em>x</em> 和 <em>y</em> 是整数，且 <em>y</em> ≠ 0）。

[题解](dm-sup-a-1.md#b13)

<a id="b103"></a>

[练习 21](dm-app-1.md#b104) 和 22 涉及正文[第 9 章](dm-9-intro.md)讨论的等价关系的概念。

<a id="b104"></a>

∗21. 在正整数有序对组成的集合上定义关系 ∼ 如下：(<em>w, x</em>) ∼ (<em>y, z</em>) 当且仅当 <em>w</em> + <em>z</em> = <em>x</em> + <em>y</em>。证明运算 \[(<em>w, x</em>)\]<sub>∼</sub> + \[(<em>y, z</em>)\]<sub>∼</sub> = \[(<em>w</em> + <em>y, x</em> + <em>z</em>)\]<sub>∼</sub> 和 \[(<em>w, x</em>)\]<sub>∼</sub> ⋅ \[(<em>y, z</em>)\]<sub>∼</sub> = \[(<em>w</em> ⋅ <em>y</em> + <em>x</em> ⋅ <em>z, x</em> ⋅ <em>y</em> + <em>w</em> ⋅ <em>z</em>)\]<sub>∼</sub> 都是良定义的，即计算结果不依赖于计算时选用的等价类代表元。

[答案](dm-answers-a.md#b11)

<a id="b105"></a>

∗22. 在第二分量非零的整数有序对上定义关系 ≈ 如下：(<em>w, x</em>) ≈ (<em>y, z</em>) 当且仅当 <em>w</em> ⋅ <em>z</em> = <em>x</em> ⋅ <em>y</em>。证明运算 \[(<em>w, x</em>)\]<sub>≈</sub> + \[(<em>y, z</em>)\]<sub>≈</sub> = \[(<em>w</em>⋅<em>z</em> + <em>x</em>⋅<em>y, x</em>⋅<em>z</em>)\]<sub>≈</sub> 和 \[(<em>w, x</em>)\]<sub>≈</sub> ⋅ \[(<em>y, z</em>)\]<sub>≈</sub> = \[(<em>w</em>⋅<em>y, x</em> ⋅ <em>z</em>)\]<sub>≈</sub> 都是良定义的，即计算结果不依赖于计算时选用的等价类代表元。

[题解](dm-sup-a-1.md#b14)
