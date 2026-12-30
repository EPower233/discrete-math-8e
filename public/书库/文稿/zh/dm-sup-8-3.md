# 8.3 分治算法与递推关系

原版第 14–17 页 · [English](../en/dm-sup-8-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 这里的递推关系为 f(n) = 2f(n/2) + 2，其中 f(1) = 0，因为只有 1 个元素的集合无须比较。迭代得到 f(2) = 2 · 0 + 2 = 2, f(4) = 2 · 2 + 2 = 6, f(8) = 2 · 6 + 2 = 14，f(16) = 2 · 14 + 2 = 30, f(32) = 2 · 30 + 2 = 62, f(64) = 2 · 62 + 2 = 126 和 f(128) = 2 · 126 + 2 = 254。

[原题](dm-8-3.md#b106)

<a id="b1"></a>

<strong>4.</strong> 在这个算法中，假设 a = (a<sub>2n−1</sub>a<sub>2n−2</sub> . . . a<sub>1</sub>a<sub>0</sub>)<sub>2</sub> 且 b = (b<sub>2n−1</sub>b<sub>2n−2</sub> . . . b<sub>1</sub>b<sub>0</sub>)<sub>2</sub>。

[原题](dm-8-3.md#b108)

<a id="b2"></a>

```
procedure fast multiply(a, b : nonnegative integers)
if a ≤ 1 and b ≤ 1 then return ab
else
    A₁ := ⌊a/2^{n}⌋
    A₀ := a − 2^{n}A₁
    B₁ := ⌊b/2^{n}⌋
    B₀ := b − 2^{n}B₁
    {假设这四个数的长度均为 n，必要时补位}
    x := fast multiply(A₁, B₁)
    answer := (x shifted left 2n places) + (x shifted left n places)
    x := fast multiply(A₀, B₀)
    answer := answer + x + (x shifted left n places)
    if A₁ ≥ A₀ then A₂ := A₁ − A₀ else A₂ := A₀ − A₁
    if B₀ ≥ B₁ then B₂ := B₀ − B₁ else B₂ := B₁ − B₀
    x := fast multiply(A₂, B₂) shifted left n places
    if (A₁ ≥ A₀ ∧ B₀ ≥ B₁) ∨ (A₁ < A₀ ∧ B₀ < B₁) then answer := answer + x
    else answer := answer − x
    return answer
```

<a id="b3"></a>

<strong>6.</strong> 递推关系为 f(n) = 7f(n/2) + 15n<sup>2</sup>/4，初始条件为 f(1) = 1。因此迭代得到 f(2) = 7·1 + 15· 2<sup>2</sup>/4 = 22, f(4) = 7·22 + 15·4<sup>2</sup>/4 = 214, f(8) = 7·214 + 15·8<sup>2</sup>/4 = 1738, f(16) = 7·1738 + 15·16<sup>2</sup>/4 = 13126 和 f(32) = 7 · 13126 + 15 · 32<sup>2</sup>/4 = 95,722。

[原题](dm-8-3.md#b110)

<a id="b4"></a>

<strong>8. a)</strong>

$$
f(2) = 2 \cdot 5 + 3 = 13
$$

<strong>b)</strong>

$$
f(4) = 2 \cdot 13 + 3 = 29, f(8) = 2 \cdot 29 + 3 = 61
$$

[原题](dm-8-3.md#b115)

<a id="b5"></a>

<strong>c)</strong>

$$
f(16) = 2 \cdot 61 + 3 = 125, f(32) = 2 \cdot 125 + 3 = 253, f(64) = 2 \cdot 253 + 3 = 509
$$

<a id="b6"></a>

<strong>d)</strong>

$$
f(128) = 2 \cdot 509 + 3 = 1021, f(256) = 2 \cdot 1021 + 3 = 2045, f(512) = 2 \cdot 2045 + 3 = 4093, f(1024) = 2 \cdot 4093 + 3 = 8189
$$

<a id="b7"></a>

<strong>10.</strong> 由于 n 每多一个因数 2，f 就增加 1，显然 f(2<sup>k</sup>) = k + 1。

[原题](dm-8-3.md#b124)

<a id="b8"></a>

<strong>12.</strong> 定理 1 的证明给出了精确公式 $f(n)=[f(1)+c/(a-1)]n^{\log_b a}-c/(a-1)$，本题中 a = 2, b = 3 且 c = 4。因此答案为 $f(n)=5n^{\log_3 2}-4$。

[原题](dm-8-3.md#b126)

<a id="b9"></a>

<strong>14.</strong> 若只有一支队伍，就无须进行任何一轮比赛，所以基础情形为 R(1) = 0。由于每一轮比赛都将队伍数减半，有 R(n) = 1 + R(n/2)。

[原题](dm-8-3.md#b128)

<a id="b10"></a>

<strong>16.</strong> 当 n = 2<sup>k</sup> 时，这个递推关系的解为 R(2<sup>k</sup>) = k，理由与练习 10 相同。

[原题](dm-8-3.md#b130)

<a id="b11"></a>

<strong>18. a)</strong> 我们的递归算法以一个由 2n 个姓名组成的序列为输入（n 名投票人各提供两个不同的姓名），判断得票最多的两个人是否各自在表中出现了超过 n/2 次，若是，还要确定他们是谁。假设表中每位投票人所投的两个姓名相邻（第一位投票人的选择在位置 1 和 2，第二位的在位置 3 和 4，依此类推）。注意，可能有两名以上候选人的得票数超过 n/2。例如，三位投票人的选择可以是 AB、AC 和 BC，这样三名候选人都符合条件。不过，符合条件的候选人不可能超过三名，因为四个各自都大于 n/2 的数之和大于所投的总票数 2n。若 n = 1，则表中的两人都当选。在递归步骤中，将表尽可能均匀地分为前后两部分，每部分的长度均为偶数。 正如练习 17 的提示所指出的，一个人若在整个表中获得过半数支持（这里指得票超过 n/2），就必定在某一半中获得过半数支持，因为若一名候选人在两部分中得到的支持都不超过该部分投票人数的一半，那么总共得到的支持也不会超过全体投票人数的一半（这实质上就是分配律）。对每一半递归应用算法，得到至多六个姓名（每半至多三个）。再遍历整个表，统计各个姓名出现的次数，以确定是否有人当选以及谁当选。对于长度为 2n 的表，这最多需要额外比较 12n 次。在递归的最外层（即处理整个表时），必须比较仍在竞争中的各位候选人的实际得票数，因为只有前两名能被宣布当选（上面举例说明的三人并列的特殊情形除外）。

[原题](dm-8-3.md#b134)

<a id="b12"></a>

<strong>b)</strong> 在主定理中取 a = 2, b = 2, c = 12 和 d = 1。由于 a = b<sup>d</sup>，可知比较次数为 O(n<sup>d</sup> log n) = O(n log n)。

<a id="b13"></a>

<strong>20. a)</strong> 当 n 为偶数时，为计算 a<sup>n</sup> <strong>mod</strong> m，先递归计算 y := a<sup>n/2</sup> <strong>mod</strong> m，再做一次模乘法，即 y · y。当 n 为奇数时，先递归计算 y := a<sup>(n−1)/2</sup>，再做两次乘法，即 y · y · a。因此，若 f(n) 是最坏情况下所需的乘法次数，则基本上有 f(n) = f(n/2) + 2。

[原题](dm-8-3.md#b139)

<a id="b14"></a>

<strong>b)</strong> 在主定理中取 a = 1, b = 2, c = 2 和 d = 0，可知 f(n) 是 O(n<sup>0</sup> log n) = O(log n)。

<a id="b15"></a>

<strong>22. a)</strong>

$$
f(16) = 2f(4) + 4 = 2(2f(2) + 2) + 4 = 2(2 \cdot 1 + 2) + 4 = 12
$$

[原题](dm-8-3.md#b144)

<a id="b16"></a>

<strong>b)</strong> 令 m = log n，则 n = 2<sup>m</sup>。再令 g(m) = f(2<sup>m</sup>)。由于 $\sqrt {2^m}=(2^m)^{1/2}=2^{m/2}$，递推关系变为 f(2<sup>m</sup>) = 2f(2<sup>m/2</sup>) + m。用 g 改写得 g(m) = 2g(m/2) + m。在定理 2 中取 a = 2, b = 2, c = 1 和 d = 1，可知 g(m) 是 O(m log m)。由于 m = log n，这意味着所给函数是 O(log n · log log n)。

<a id="b17"></a>

<strong>24.</strong> 若要一直执行到基础情形，需要应用算法三次，所以这里只展示最外层的步骤。这些点已经排好序，因此按 x 坐标将它们分为两组。左边一组是表中前四个点（它们的 x 坐标都小于 2.5），右边一组是其余各点，它们的 x 坐标都大于 2.5。因此取竖直分界线为 x = 2.5。现在假设已递归应用算法，求出左边各点之间的最小距离和右边各点之间的最小距离。结果是 $d_L=\sqrt 2$ 和 $d_R=\sqrt 5$，故 $d=\sqrt 2$。达到这个距离的是点 (1, 3) 和 (2, 4)。因此要集中考察从 $x=2.5-\sqrt 2\approx 1.1$ 到 $x=2.5+\sqrt 2\approx 3.9$、宽为 2d 的带状区域。这个区域中只有 (2, 4), (2, 9), (3, 1) 和 (3, 5) 这几个点。自下而上，计算每个点到其上方竖直距离不超过 $d=\sqrt 2\approx 1.4$ 个单位的各点的距离。根据正文中的讨论，带状区域内每个点至多需要做七次这样的计算。本题实际上只需计算一次，即 $\overline{(2,4)(3,5)}$。这个距离仍为 $\sqrt 2$，与先前得到的最小距离相同。所以最小距离为 $\sqrt 2$。

[原题](dm-8-3.md#b154)

<a id="b18"></a>

<strong>26.</strong> 在我们的算法中，d 保存最短距离，也是算法的返回值。假设有一个函数 dist，给定两点 (a, b) 和 (c, d)，就能计算它们之间的欧几里得距离，即 $\sqrt {(a-c)^2+(b-d)^2}$。还假设在调用本程序前已做过一些全局预处理，将各点按 x 坐标的非递减顺序排好，并另生成一个按 y 坐标的非递减顺序排列的点表 P，其中标明各点对应于原表中的哪个点。

[原题](dm-8-3.md#b156)

<a id="b19"></a>

```
procedure closest((x₁, y₁),..., (x_{n}, y_{n}) : points in the plane)
if n = 2 then d := dist((x₁, y₁), (x₂, y₂))
else
    m := (x_{⌊n/2⌋} + x_{⌈n/2⌉})/2
    d_{L} := closest((x₁, y₁),..., (x_{⌊n/2⌋}, y_{⌊n/2⌋}))
    d_{R} := closest((x_{⌈n/2⌉}, y_{⌈n/2⌉}),..., (x_{n}, y_{n}))
    d := min(d_{L}, d_{R})
    form the sublist P^{′} of P consisting of those points whose x-coordinates are within d of m
    for each point (x, y) in P^{′}
        for each point (x^{′}, y^{′}) in P^{′} after (x, y) such that y^{′} − y < d
            if dist((x, y), (x^{′}, y^{′})) < d then d := dist((x, y), (x^{′}, y^{′}))
return d {d 是表中各点之间的最小距离}
```

<a id="b20"></a>

<strong>28. a)</strong> 遵循这里给出的讨论。在每个阶段，都把「x 在集合的这一部分中吗？」这个问题问两遍。如果两次回答一致，就知道回答属实，接下来对已知含有所猜数的那一半递归处理。若两次回答不一致，就第三次提问以确定真相（第一个人不能说两次谎，因此第三次回答必定属实）。一旦发现谎言，每个问题就不必再问两遍，因为以后的回答都必须属实。不过，若在最后一次询问时才出现谎言，就足足问了 2 log n + 1 个问题（最后的 1 是发现谎言时第三次提出的那个问题）。

[原题](dm-8-3.md#b158)

<a id="b21"></a>

<strong>b)</strong> 将集合分为大小（近乎）相同的四部分 A, B, C 和 D。为了确定第一个人所想的数在哪个子集中，提出两个问题：「你的数在 A ∪ B 中吗？」「你的数在 A ∪ C 中吗？」若两次回答都是「是」，则可排除 D，因为已知至少有一次回答属实，故所猜的数在 A ∪ B ∪ C 中。类似地，若两次回答都是「否」，则可排除 A；若先答「是」再答「否」，则可排除 C；若先答「否」再答「是」，则可排除 B。因此，问过两个问题后，问题的规模约为 3n/4（恰好等于此值的情形是 4 | n)。

<a id="b22"></a>

<strong>c)</strong> 由于每一步都将问题归约为一个规模为 3n/4 的问题，所以当 n 能被 4 整除时，提问次数 f(n) 满足 f(n) = f(3n/4) + 2。

<a id="b23"></a>

<strong>d)</strong> 用迭代法求解 (c) 小题中的递推关系。有 f(n) = 2 + f((3/4)n) = 2 + 2 + f((3/4)<sup>2</sup>n) = 2 + 2 + 2 + f((3/4)<sup>3</sup>n) = · · · = 2 + 2 + · · · + 2，其中和式中约有 log<sub>4/3</sub> n 2 相加。注意到 log<sub>4/3</sub> n = log n/ log 4/3 ≈ 2.4 log n，可得 f(n) ≈ 4.8 log n。

<a id="b24"></a>

<strong>e)</strong> 朴素方法更好，所需的提问次数还不到另一种方法的一半。也可以这样看，用第二种方法问四个问题后，集合的大小缩减为原来的 9/16，而用第一种方法只问两个问题，集合就已经更小了 (1/2)。

<a id="b25"></a>

<strong>30.</strong> 第二项显然占主导地位。此外，log<sub>b</sub> n 只是 log n 的常数倍。再利用 f 递增这一事实即得结论。

[原题](dm-8-3.md#b166)

<a id="b26"></a>

<strong>32.</strong> 若 a &lt; b<sup>d</sup>，则 log<sub>b</sub> a &lt; d，所以第一项占主导地位。再利用 f 递增这一事实即得结论。

[原题](dm-8-3.md#b168)

<a id="b27"></a>

<strong>34.</strong> 根据练习 31（注意这里 a = 5, b = 4, c = 6，d = 1)，可得 $f(n)=-24n+25n^{\log_4 5}$。

[原题](dm-8-3.md#b170)

<a id="b28"></a>

<strong>36.</strong> 根据练习 31（注意这里 a = 8, b = 2, c = 1，d = 2)，可得 f(n) = −n<sup>2</sup> + 2n<sup>log8</sup> = −n<sup>2</sup> + 2n<sup>3</sup>。

[原题](dm-8-3.md#b172)
