# Chapter 3 · Test 2 Solutions

原版第 13 页 · [中文](../zh/dm-sup-test-3-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-3-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> (a) We first compare the first and second integers in the sequence a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>, setting the value of the variable <em>firstmax</em> equal to the larger, and the value of the variable <em>secondmax</em> equal to the smaller. For each successive integer a<sub>i</sub> in the sequence, i = 3, 4, . . . , n, we first compare it to <em>firstmax</em>. If a<sub>i</sub> &gt; <em>firstmax</em>, then we make the assignments <em>secondmax</em>:= <em>firstmax</em> and <em>firstmax</em>:= a<sub>i</sub>. Otherwise, we compare a<sub>i</sub> to <em>secondmax</em>, and if a<sub>i</sub> &gt; <em>secondmax</em>, then we make the assignment <em>secondmax</em>:= a<sub>i</sub>. At the end of this procedure the value of <em>secondmax</em> will be the second largest integer in the sequence.

[原题](dm-sup-test-3-2-q.md#b0)

<a id="b1"></a>

(b) We do one comparison at the beginning of the algorithm to determine whether a<sub>1</sub> or a<sub>2</sub> is larger. Then for each successive term, for i = 3, 4, . . . , n, we carry out at most two comparisons. Hence the largest number of comparisons used is 2(n − 2) + 1 = 2n − 3, ignoring bookkeeping. This is O(n).

<a id="b2"></a>

<strong>2.</strong> We have 1<sup>3</sup> + 2<sup>3</sup> + 3<sup>3</sup> + · · · + n<sup>3</sup> ≤ n<sup>3</sup> + n<sup>3</sup> + n<sup>3</sup> + · · · + n<sup>3</sup> = n · n<sup>3</sup> = n<sup>4</sup> whenever n is a positive integer. It follows that 1<sup>3</sup> + 2<sup>3</sup> + 3<sup>3</sup> + · · · + n<sup>3</sup> is O(n<sup>4</sup>), with witnesses C = 1 and k = 1.

[原题](dm-sup-test-3-2-q.md#b2)

<a id="b3"></a>

<strong>3.</strong> We have x + 2 is O(x) since x + 2 ≤ 2x for all x ≥ 2; log(x<sup>2</sup> + 1) is O(log x) since log(x<sup>2</sup> + 1) ≤ log(2x<sup>2</sup>) = log 2+2 log x ≤ 3 log x whenever x ≥ 2; and similarly log(x<sup>3</sup> +1) is O(log x). It follows that (x+2) log(x<sup>2</sup> +1) is O(x log x) and consequently f(x) is O(x log x).

[原题](dm-sup-test-3-2-q.md#b3)

<a id="b4"></a>

<strong>4.</strong> For each string of length n of the letters <strong>T</strong> and <strong>F</strong> (representing true and false), evaluate the given compound proposition when the i<sup>th</sup> variable is assigned the truth value given by the i<sup>th</sup> letter in the string. If any of these values of P is <strong>T</strong>, then P is satisfiable; otherwise it is not. This will take at least 2<sup>n</sup> steps in the worst case (the case in which P is not satisfiable), once for each such string. If P = NP, then there is a polynomial worst-case time algorithm, so the brute force algorithm is not the most efficient.

[原题](dm-sup-test-3-2-q.md#b4)
