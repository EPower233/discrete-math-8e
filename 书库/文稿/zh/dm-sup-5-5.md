# 5.5 程序的正确性

原版第 26 页 · [English](../en/dm-sup-5-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 分两种情形。若初始时 x ≥ 0，则不执行任何操作，故结束时 x ≥ 0。若初始时 x &lt; 0，则将 x 设为 0，故结束时 x = 0，从而结束时仍有 x ≥ 0。

[原题](dm-5-5.md#b72)

<a id="b1"></a>

<strong>4.</strong> 分三种情形。若初始时 x &lt; y，则将 min 设为 x，故 (x ≤ y ∧ min = x) 为真。若初始时 x = y，则将 min 设为 y（它等于 x)，故 (x ≤ y ∧ min = x) 仍为真。最后，若初始时 x &gt; y，则将 min 设为 y，故 (x &gt; y ∧ min = y) 为真。因此在所有情形下，析取式 (x ≤ y ∧ min = x) ∨ (x &gt; y ∧ min = y) 都为真。

[原题](dm-5-5.md#b74)

<a id="b2"></a>

<strong>6.</strong> 分三种情形。若 x &lt; 0，则将 y 设为 −2|x|/x = (−2)(−x)/x = 2。若 x &gt; 0，则将 y 设为 2|x|/x = 2x/x = 2。若 x = 0，则将 y 设为 2。因此无论哪种情形，程序终止时都有 y = 2。

[原题](dm-5-5.md#b76)

<a id="b3"></a>

<strong>8.</strong> 下面证明[第 5.4 节](dm-5-4.md)的[算法 8](dm-5-4.md#b75) 正确。若 n = 0 或 n = 1，算法显然正确，因此假设 n ≥ 2。此时程序在 for 循环终止时终止，所以集中考察这个循环。循环开始前有 x = 0 和 y = 1。设循环不变式 p 为「(x = f<sub>i−1</sub> ∧ y = f<sub>i</sub>) ∨ (i 未定义 ∧ x = f<sub>0</sub> ∧ y = f<sub>1</sub>)」。循环开始时它为真，因为 i 未定义，且 f<sub>0</sub> = 0 和 f<sub>1</sub> = 1。现在必须证明 p ∧ (1 ≤ i &lt; n){S}p。若 p ∧ (1 ≤ i &lt; n)，则 x = f<sub>i−1</sub> 且 y = f<sub>i</sub>。因此根据斐波那契数列的定义，z 变为 f<sub>i+1</sub>。接着 x 变为 y，即 f<sub>i</sub>，y 变为 z，即 f<sub>i+1</sub>，并且 i 增加 1。于是，对于新的（已有定义的）i, x = f<sub>i−1</sub>，且 y = f<sub>i</sub>，即得所证。因此可断定，循环终止时有 x = f<sub>i−1</sub> ∧ y = f<sub>i</sub> ∧ i = n，故 y = f<sub>n</sub>，即得所证。

[原题](dm-5-5.md#b79)

<a id="b4"></a>

<strong>10.</strong> 必须证明，若执行 S 前 p<sub>0</sub> 为真，则执行后 q 为真。假设执行 S 前 p<sub>0</sub> 为真。根据给定的条件语句可知，p<sub>1</sub> 也为真。因此，由于 p<sub>1</sub>{S}q，可以断定执行 S 后 q 为真，即得所证。

[原题](dm-5-5.md#b81)

<a id="b5"></a>

<strong>12.</strong> 假设在程序开始前初始断言为真，即 a 和 d 是正整数。考虑如下循环不变式 p：「a = dq + r 且 r ≥ 0。」它在循环开始前为真，因为此时等式为 a = d · 0 + a，而且已知 a（此时等于 r）是正整数，因而大于或等于 0。现在必须证明，若某趟循环开始前 p 为真且 r ≥ d，则这趟循环结束后该不变式仍为真。当然仍有 r ≥ 0，因为对 r 所做的唯一操作就是减去 d，而本趟开始时 r ≥ d。此外，令 q<sup>′</sup> 表示 q 的新值，r<sup>′</sup> 表示 r 的新值。于是 dq<sup>′</sup> + r<sup>′</sup> = d(q + 1) + (r −d) = dq + d + r −d = dq + r = a，即得所证。再者，循环最终会终止，因为从正整数 r 中反复减去正整数 d，最终必使 r 小于 d。循环终止时，循环不变式 p 必定仍为真，而条件 r ≥ d 必定为假，即 r &lt; d 必定为真。这恰好就是所需的最终断言。

[原题](dm-5-5.md#b83)
