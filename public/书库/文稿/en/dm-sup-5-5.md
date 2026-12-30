# 5.5 Program Correctness

原版第 26 页 · [中文](../zh/dm-sup-5-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> There are two cases. If x ≥ 0 initially, then nothing is executed, so x ≥ 0 at the end. If x &lt; 0 initially, then x is set equal to 0, so x = 0 at the end; hence again x ≥ 0 at the end.

[原题](dm-5-5.md#b72)

<a id="b1"></a>

<strong>4.</strong> There are three cases. If x &lt; y initially, then min is set equal to x, so (x ≤ y ∧ min = x) is true. If x = y initially, then min is set equal to y (which equals x), so again (x ≤ y ∧ min = x) is true. Finally, if x &gt; y initially, then min is set equal to y, so (x &gt; y ∧ min = y) is true. Hence in all cases the disjunction (x ≤ y ∧ min = x) ∨ (x &gt; y ∧ min = y) is true.

[原题](dm-5-5.md#b74)

<a id="b2"></a>

<strong>6.</strong> There are three cases. If x &lt; 0, then y is set equal to −2|x|/x = (−2)(−x)/x = 2. If x &gt; 0, then y is set equal to 2|x|/x = 2x/x = 2. If x = 0, then y is set equal to 2. Hence in all cases y = 2 at the termination of this program.

[原题](dm-5-5.md#b76)

<a id="b3"></a>

<strong>8.</strong> We prove that [Algorithm 8](dm-5-4.md#b75) in [Section 5.4](dm-5-4.md) is correct. It is clearly correct if n = 0 or n = 1, so we assume that n ≥ 2. Then the program terminates when the <strong>for</strong> loop terminates, so we concentrate our attention on that loop. Before the loop begins, we have x = 0 and y = 1. Let the loop invariant p be “(x = f<sub>i−1</sub> ∧ y = f<sub>i</sub>) ∨ (i is undefined ∧ x = f<sub>0</sub> ∧ y = f<sub>1</sub>).” This is true at the beginning of the loop, since i is undefined and f<sub>0</sub> = 0 and f<sub>1</sub> = 1. What we must show now is p ∧ (1 ≤ i &lt; n){S}p. If p ∧ (1 ≤ i &lt; n), then x = f<sub>i−1</sub> and y = f<sub>i</sub>. Hence z becomes f<sub>i+1</sub> by the definition of the Fibonacci sequence. Now x becomes y, namely f<sub>i</sub>, and y becomes z, namely f<sub>i+1</sub>, and i is incremented. Hence for this new (defined) i, x = f<sub>i−1</sub> and y = f<sub>i</sub>, as desired. We therefore conclude that upon termination x = f<sub>i−1</sub> ∧ y = f<sub>i</sub> ∧ i = n; hence y = f<sub>n</sub>, as desired.

[原题](dm-5-5.md#b79)

<a id="b4"></a>

<strong>10.</strong> We must show that if p<sub>0</sub> is true before S is executed, then q is true afterwards. Suppose that p<sub>0</sub> is true before S is executed. By the given conditional statement, we know that p<sub>1</sub> is also true. Therefore, since p<sub>1</sub>{S}q, we conclude that q is true after S is executed, as desired.

[原题](dm-5-5.md#b81)

<a id="b5"></a>

<strong>12.</strong> Suppose that the initial assertion is true before the program begins, so that a and d are positive integers. Consider the following loop invariant p: “a = dq + r and r ≥ 0.” This is true before the loop starts, since the equation then states a = d · 0 + a, and we are told that a (which equals r at this point) is a positive integer, hence greater than or equal to 0. Now we must show that if p is true and r ≥ d before some pass through the loop, then it remains true after the pass. Certainly we still have r ≥ 0, since all that happened to r was the subtraction of d, and r ≥ d to begin this pass. Furthermore, let q<sup>′</sup> denote the new value of q and r<sup>′</sup> the new value of r. Then dq<sup>′</sup> + r<sup>′</sup> = d(q + 1) + (r −d) = dq + d + r −d = dq + r = a, as desired. Furthermore, the loop terminates eventually, since one cannot repeated subtract the positive integer d from the positive integer r without r eventually becoming less than d. When the loop terminates, the loop invariant p must still be true, and the condition r ≥ d must be false—i.e., r &lt; d must be true. But this is precisely the desired final assertion.

[原题](dm-5-5.md#b83)
