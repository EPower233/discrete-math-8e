# 第 3 章 · 测验 2 解答

原版第 13 页 · [English](../en/dm-sup-test-3-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-3-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> (a) 先比较序列 a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub> 中的第一个和第二个整数，将变量 firstmax 的值设为其中较大者，变量 secondmax 的值设为较小者。对序列中其后的每个整数 a<sub>i</sub>，其中 i = 3, 4, . . . , n，先将它与 firstmax 比较。若 a<sub>i</sub> &gt; firstmax，则执行赋值 secondmax := firstmax 和 firstmax := a<sub>i</sub>。否则，将 a<sub>i</sub> 与 secondmax 比较，若 a<sub>i</sub> &gt; secondmax，则执行赋值 secondmax := a<sub>i</sub>。过程结束时，secondmax 的值就是序列中第二大的整数。

[原题](dm-sup-test-3-2-q.md#b0)

<a id="b1"></a>

(b) 在算法开始时比较一次，确定 a<sub>1</sub> 和 a<sub>2</sub> 中哪个更大。接着对每个后续项，即对 i = 3, 4, . . . , n，至多进行两次比较。因此不计辅助管理操作，最多需要比较 2(n − 2) + 1 = 2n − 3 次。这是 O(n)。

<a id="b2"></a>

<strong>2.</strong> 只要 n 是正整数，就有 1<sup>3</sup> + 2<sup>3</sup> + 3<sup>3</sup> + · · · + n<sup>3</sup> ≤ n<sup>3</sup> + n<sup>3</sup> + n<sup>3</sup> + · · · + n<sup>3</sup> = n · n<sup>3</sup> = n<sup>4</sup>。因此 1<sup>3</sup> + 2<sup>3</sup> + 3<sup>3</sup> + · · · + n<sup>3</sup> 是 O(n<sup>4</sup>)，见证常数可取 C = 1 和 k = 1。

[原题](dm-sup-test-3-2-q.md#b2)

<a id="b3"></a>

<strong>3.</strong> 由于对所有 x ≥ 2 都有 x + 2 ≤ 2x，所以 x + 2 是 O(x)。由于当 x ≥ 2 时有 log(x<sup>2</sup> + 1) ≤ log(2x<sup>2</sup>) = log 2+2 log x ≤ 3 log x，所以 log(x<sup>2</sup> + 1) 是 O(log x)。同理，log(x<sup>3</sup> +1) 是 O(log x)。由此得到 (x+2) log(x<sup>2</sup> +1) 是 O(x log x)，因而 f(x) 是 O(x log x)。

[原题](dm-sup-test-3-2-q.md#b3)

<a id="b4"></a>

<strong>4.</strong> 对每个由字母 <strong>T</strong> 和 <strong>F</strong>（分别表示真和假）组成的长度为 n 的串，将串中第 i 个字母给出的真值赋给第 i 个变元，并计算给定复合命题的真值。若 P 的这些值中有一个是 <strong>T</strong>，则 P 可满足，否则不可满足。最坏情况下（P 不可满足时），这至少需要 2<sup>n</sup> 步，每个这样的串都要计算一次。若 P = NP，则存在一个最坏情况时间为多项式的算法，所以蛮力算法的效率并非最高。

[原题](dm-sup-test-3-2-q.md#b4)
