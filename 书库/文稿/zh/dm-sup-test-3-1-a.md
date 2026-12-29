# 第 3 章 · 测验 1 解答

原版第 11 页 · [English](../en/dm-sup-test-3-1-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-3-1-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> 设序列的各项为 a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>。首先赋值 min := a<sub>1</sub>。然后对 i = 2, 3, . . . , n，依次将 a<sub>i</sub> 与 min 比较，若 a<sub>i</sub> &lt; min，就将 a<sub>i</sub> 的值赋给 min。检查完所有项后，min 的值就是序列中最小的整数。

[原题](dm-sup-test-3-1-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> 不计辅助管理操作，第 1 题中的算法使用了 n − 1 次比较。因此无论在最坏情况下还是在平均情况下，它都是一个 O(n) 算法。

[原题](dm-sup-test-3-1-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> 当 n ≥ 1 时，有 f(n) = 3n<sup>2</sup> + 8n + 7 ≤ 3n<sup>2</sup> + 8n<sup>2</sup> + 7n<sup>2</sup> = 18n<sup>2</sup>。因此 f(n) 是 O(n<sup>2</sup>)，因为在定义中可以取 C = 18 和 k = 1。

[原题](dm-sup-test-3-1-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> 将 <strong>A</strong> 与 <strong>B</strong> 相乘，需要 3 · 4 · 5 = 60 次乘法。结果是一个 3 × 5 矩阵。再将它与 <strong>C</strong> 相乘，需要 3 · 5 · 6 = 90 次乘法。这样总共需要 60 + 90 = 150 步。另一方面，若先将 <strong>B</strong> 与 <strong>C</strong> 相乘，就要用 4 · 5 · 6 = 120 次乘法，然后再用 3 · 4 · 6 = 72 次乘法将 <strong>A</strong> 与 4 × 6 矩阵 <strong>BC</strong> 相乘。这种方法总共需要 120 + 72 = 192 步。因此第一种方法稍快一些。

[原题](dm-sup-test-3-1-q.md#b3)
