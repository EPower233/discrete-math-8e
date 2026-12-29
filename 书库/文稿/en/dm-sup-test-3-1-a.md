# Chapter 3 · Test 1 Solutions

原版第 11 页 · [中文](../zh/dm-sup-test-3-1-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-3-1-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> Suppose the terms of the sequence are a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>. First, assign min := a<sub>1</sub>. Then successively compare a<sub>i</sub> with min for i = 2, 3, . . . , n, assigning the value of a<sub>i</sub> to min if a<sub>i</sub> &lt; min. After all the terms have been examined, the value of min will be the smallest integer in the sequence.

[原题](dm-sup-test-3-1-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> There are n − 1 comparisons used by the algorithm in problem 1, ignoring the bookkeeping. Hence this is a O(n) algorithm in both the worst and average cases.

[原题](dm-sup-test-3-1-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> We have f(n) = 3n<sup>2</sup> + 8n + 7 ≤ 3n<sup>2</sup> + 8n<sup>2</sup> + 7n<sup>2</sup> = 18n<sup>2</sup> whenever n ≥ 1. It follows that f(n) is O(n<sup>2</sup>), since we can take C = 18 and k = 1 in the definition.

[原题](dm-sup-test-3-1-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> To multiply <strong>A</strong> by <strong>B</strong>, we will need 3 · 4 · 5 = 60 multiplications. The result is a 3 × 5 matrix. To multiply it by <strong>C</strong> will require 3 · 5 · 6 = 90 multiplications. This gives a total of 60 + 90 = 150 steps. On the other hand, if we multiply <strong>B</strong> by <strong>C</strong> first, we use 4 · 5 · 6 = 120 multiplications and then another 3 · 4 · 6 = 72 to multiply <strong>A</strong> by the 4 × 6 matrix <strong>BC</strong>. This method uses a total of 120 + 72 = 192 steps. Therefore the first method is a little faster.

[原题](dm-sup-test-3-1-q.md#b3)
