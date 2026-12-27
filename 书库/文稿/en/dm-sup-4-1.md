# 4.1 Divisibility and Modular Arithmetic

原版第 1–3 页 · [中文](../zh/dm-sup-4-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 1 | a since a = 1 · a. <strong>b)</strong> a | 0 since 0 = a · 0.

[原题](dm-4-1.md#b120)

<a id="b1"></a>

<strong>4.</strong> Suppose a | b, so that b = at for some t, and b | c, so that c = bs for some s. Then substituting the first equation into the second, we obtain c = (at)s = a(ts). This means that a | c, as desired.

[原题](dm-4-1.md#b124)

<a id="b2"></a>

<strong>6.</strong> Under the hypotheses, we have c = as and d = bt for some s and t. Multiplying we obtain cd = ab(st), which means that ab | cd, as desired.

[原题](dm-4-1.md#b126)

<a id="b3"></a>

<strong>8.</strong> The simplest counterexample is provided by a = 4 and b = c = 2.

[原题](dm-4-1.md#b128)

<a id="b4"></a>

<strong>10.</strong> It is given that b = m · a for some integer m. Assume, contrary to the goal, that a is even, i.e., a = 2k for some integer k. Then a + b = 2k + m(2k) = 2(k + mk). This means that a + b is even, contrary to the given condition that it is odd. Therefore a must be odd.

[原题](dm-4-1.md#b130)

<a id="b5"></a>

<strong>12.</strong> Working modulo 4, a ≡ 0, 1, 2, or 3. Then a<sup>2</sup> ≡ 0, 1, 0, or 1, respectively, which gives a<sup>2</sup> + 2 ≡ 2, 3, 2, or 3. Thus a<sup>2</sup> + 2 leaves a remainder of either 2 or 3 when divided by 4, so 4 does not divide a<sup>2</sup> + 2.

[原题](dm-4-1.md#b132)

<a id="b6"></a>

<strong>14.</strong> In each case we can carry out the arithmetic on a calculator.

[原题](dm-4-1.md#b142)

<a id="b7"></a>

<strong>a)</strong> Since 8 · 5 = 40 and 44 − 40 = 4, we have quotient 44 <strong>div</strong> 8 = 5 and remainder 44 <strong>mod</strong> 8 = 4.

<a id="b8"></a>

<strong>b)</strong> Since 21 · 37 = 777, we have quotient 777 <strong>div</strong> 21 = 37 and remainder 777 <strong>mod</strong> 21 = 0.

<a id="b9"></a>

<strong>c)</strong> As above, we can compute 123 <strong>div</strong> 19 = 6 and 123 <strong>mod</strong> 19 = 9. However, since the dividend is negative and the remainder is nonzero, the quotient is −(6 + 1) = −7 and the remainder is 19−9 = 10. To check that −123 <strong>div</strong> 19 = −7 and −123 <strong>mod</strong> 19 = 10, we note that −123 = (−7)(19) + 10.

<a id="b10"></a>

<strong>d)</strong> Since 1 <strong>div</strong> 23 = 0 and 1 <strong>mod</strong> 23 = 1, we have −1 <strong>div</strong> 23 = −1 and −1 <strong>mod</strong> 23 = 22.

<a id="b11"></a>

<strong>e)</strong> Since 2002 <strong>div</strong> 87 = 23 and 2002 <strong>mod</strong> 87 = 1, we have −2002 <strong>div</strong> 87 = −24 and 2002 <strong>mod</strong> 87 = 86.

<a id="b12"></a>

<strong>f)</strong> Clearly 0 <strong>div</strong> 17 = 0 and 0 <strong>mod</strong> 17 = 0.

<a id="b13"></a>

<strong>g)</strong> We have 1234567 <strong>div</strong> 1001 = 1233 and 1234567 <strong>mod</strong> 1001 = 334.

<a id="b14"></a>

<strong>h)</strong> Since 100 <strong>div</strong> 101 = 0 and 100 <strong>mod</strong> 101 = 100, we have −100 <strong>div</strong> 101 = −1 and −100 <strong>mod</strong> 101 = 1.

<a id="b15"></a>

<strong>16. a)</strong> Because 100 <strong>mod</strong> 24 = 4, the clock reads the same as 4 hours after 2:00, namely 6:00.

[原题](dm-4-1.md#b155)

<a id="b16"></a>

<strong>b)</strong> Essentially we are asked to compute 12 − 45 <strong>mod</strong> 24 = −33 <strong>mod</strong> 24 = −33 + 48 <strong>mod</strong> 24 = 15. The clock reads 15:00.

<a id="b17"></a>

<strong>c)</strong> Because 168 ≡ 0 (mod 24), the clock read 19:00.

<a id="b18"></a>

<strong>18.</strong> This problem is equivalent to asking for the right-hand side <strong>mod</strong> 19. So we just do the arithmetic and compute the remainder upon division by 19.

[原题](dm-4-1.md#b166)

<a id="b19"></a>

<strong>a)</strong> 13 · 11 = 143 ≡ 10 (mod 19) <strong>b)</strong> 8 · 3 = 24 ≡ 5 (mod 19)

<a id="b20"></a>

<strong>c)</strong> 11 − 3 = 8 (mod 19) <strong>d)</strong> 7 · 11 + 3 · 3 = 86 ≡ 10 (mod 19)

<a id="b21"></a>

<strong>e)</strong> 2 · 11<sup>2</sup> + 3 · 3<sup>2</sup> = 269 ≡ 3 (mod 19) <strong>f)</strong> 11<sup>3</sup> + 4 · 3<sup>3</sup> = 1439 ≡ 14 (mod 19)

<a id="b22"></a>

<strong>20.</strong> The statement is false and here is a counterexample: (1 + 2) <strong>div</strong> 3 = 3 <strong>div</strong> 3 = 1, but 1 <strong>div</strong> 3 + 2 <strong>div</strong> 3 = 0 + 0 = 0.

[原题](dm-4-1.md#b174)

<a id="b23"></a>

<strong>22.</strong> Assume that a ≡ b (mod m). This means that m | a − b, say a − b = mc, so that a = b + mc. Now let us compute a <strong>mod</strong> m. We know that b = qm + r for some nonnegative r less than m (namely, r = b <strong>mod</strong> m). Therefore we can write a = qm + r + mc = (q + c)m + r. By definition this means that r must also equal a <strong>mod</strong> m. That is what we wanted to prove.

[原题](dm-4-1.md#b176)

<a id="b24"></a>

<strong>24.</strong> By Theorem 2 we have a = dq + r with 0 ≤ r &lt; d. Dividing the equation by d we obtain a/d = q + (r/d), with 0 ≤ (r/d) &lt; 1. Thus by definition it is clear that q is ⌊a/d⌋. The original equation shows, of course, that r = a − dq, proving the second of the original statements.

[原题](dm-4-1.md#b178)

<a id="b25"></a>

<strong>26.</strong> In each case we just apply the division algorithm (carry out the division) to obtain the quotient and remainder, as in elementary school. However, if the dividend is negative, we must make sure to make the remainder positive, which may involve a quotient 1 less than might be expected.

[原题](dm-4-1.md#b180)

<a id="b26"></a>

<strong>a)</strong> Since −17 = 2 · (−9) + 1, the remainder is 1. That is, −17 <strong>mod</strong> 2 = 1. Note that we do not write −17 = 2 · (−8) − 1, so −17 <strong>mod</strong> 2 ≠ −1.

<a id="b27"></a>

<strong>b)</strong> Since 144 = 7 · 20 + 4, the remainder is 4. That is, 144 <strong>mod</strong> 7 = 4.

<a id="b28"></a>

<strong>c)</strong> Since −101 = 13 · (−8) + 3, the remainder is 3. That is, −101 <strong>mod</strong> 13 = 3. Note that we do not write −101 = 13 · (−7) − 10; we can’t have −101 <strong>mod</strong> 13 = −10, because a <strong>mod</strong> b is always nonnegative.

<a id="b29"></a>

<strong>d)</strong> Since 199 = 19 · 10 + 9, the remainder is 9. That is, 199 <strong>mod</strong> 19 = 9.

<a id="b30"></a>

<strong>28.</strong> In each case we do the division and report the quotient (a <strong>div</strong> m) and the remainder (a <strong>mod</strong> m). It is important to remember that the quotient needs to be rounded down, which means that if the dividend is negative, as in part (a), the quotient is a number with a <em>larger</em> absolute value.

[原题](dm-4-1.md#b190)

<a id="b31"></a>

<strong>a)</strong> 111/99 is between 1 and 2, so the quotient is −2 and the remainder is −111−(−2)·99 = −111 + 198 = 87.

<a id="b32"></a>

<strong>b)</strong> −9999/101 = −99, so that is the quotient and the remainder is 0.

<a id="b33"></a>

<strong>c)</strong> 10299 <strong>div</strong> 999 = 10, 10299 <strong>mod</strong> 999 = 10299 − 10 · 999 = 309

<a id="b34"></a>

<strong>d)</strong> 123456 <strong>div</strong> 1001 = 123, 123456 <strong>mod</strong> 1001 = 333

<a id="b35"></a>

<strong>30. a)</strong> We can get into the desired range and stay within the same modular equivalence class by subtracting 2 · 23, so the answer is a = 43 − 46 = −3.

[原题](dm-4-1.md#b200)

<a id="b36"></a>

<strong>b)</strong> 17 − 29 = −12, so a = −12. <strong>c)</strong> a = −11 + 5 · 21 = 94

<a id="b37"></a>

<strong>32.</strong> Among the infinite set of correct answers are 4, 16, −8, 1204, and −7016360.

[原题](dm-4-1.md#b208)

<a id="b38"></a>

<strong>34.</strong> We just subtract 3 from the given number; the answer is “yes” if and only if the difference is divisible by 7.

[原题](dm-4-1.md#b210)

<a id="b39"></a>

<strong>a)</strong> 37 − 3 <strong>mod</strong> 7 = 34 <strong>mod</strong> 7 = 6 ≠ 0, so 37 ≢ 3 (mod 7).

<a id="b40"></a>

<strong>b)</strong> 66 − 3 <strong>mod</strong> 7 = 63 <strong>mod</strong> 7 = 0, so 66 ≡ 3 (mod 7).

<a id="b41"></a>

<strong>c)</strong> −17 − 3 <strong>mod</strong> 7 = −20 <strong>mod</strong> 7 = 1 ≠ 0, so −17 ≢ 3 (mod 7).

<a id="b42"></a>

<strong>d)</strong> −67 − 3 <strong>mod</strong> 7 = −70 <strong>mod</strong> 7 = 0, so −67 ≡ 3 (mod 7).

<a id="b43"></a>

<strong>36. a)</strong> (177 <strong>mod</strong> 31 + 270 <strong>mod</strong> 31) <strong>mod</strong> 31 = (22 + 22) <strong>mod</strong> 31 = 44 <strong>mod</strong> 31 = 13

[原题](dm-4-1.md#b220)

<a id="b44"></a>

<strong>b)</strong> (177 <strong>mod</strong> 31 · 270 <strong>mod</strong> 31) <strong>mod</strong> 31 = (22 · 22) <strong>mod</strong> 31 = 484 <strong>mod</strong> 31 = 19

<a id="b45"></a>

<strong>38. a)</strong> (19<sup>2</sup> <strong>mod</strong> 41) <strong>mod</strong> 9 = (361 <strong>mod</strong> 41) <strong>mod</strong> 9 = 33 <strong>mod</strong> 9 = 6

[原题](dm-4-1.md#b226)

<a id="b46"></a>

<strong>b)</strong> (32<sup>3</sup> <strong>mod</strong> 13)<sup>2</sup> <strong>mod</strong> 11 = (32768 <strong>mod</strong> 13)<sup>2</sup> <strong>mod</strong> 11 = 8<sup>2</sup> <strong>mod</strong> 11 = 64 <strong>mod</strong> 11 = 9

<a id="b47"></a>

<strong>c)</strong> (7<sup>3</sup> <strong>mod</strong> 23)<sup>2</sup> <strong>mod</strong> 31 = (343 <strong>mod</strong> 23)<sup>2</sup> <strong>mod</strong> 31 = 21<sup>2</sup> <strong>mod</strong> 31 = 441 <strong>mod</strong> 31 = 7

<a id="b48"></a>

<strong>d)</strong> (21<sup>2</sup> <strong>mod</strong> 15)<sup>3</sup> <strong>mod</strong> 22 = (441 <strong>mod</strong> 15)<sup>3</sup> <strong>mod</strong> 22 = 6<sup>3</sup> <strong>mod</strong> 22 = 216 <strong>mod</strong> 22 = 18

<a id="b49"></a>

<strong>40.</strong> From a ≡ b (mod m) we know that b = a + sm for some integer s. Similarly, d = c + tm. Subtracting, we have b − d = (a − c) + (s − t)m, which means that a − c ≡ b − d (mod m).

[原题](dm-4-1.md#b236)

<a id="b50"></a>

<strong>42.</strong> From a ≡ b (mod m) we know that b = a + sm for some integer s. Multiplying by c we have bc = ac + s(mc), which means that ac ≡ bc (mod mc).

[原题](dm-4-1.md#b238)

<a id="b51"></a>

<strong>44.</strong> There are two cases. If n is even, then n = 2k for some integer k, so n<sup>2</sup> = 4k<sup>2</sup>, which means that n<sup>2</sup> ≡ 0 (mod 4). If n is odd, then n = 2k + 1 for some integer k, so n<sup>2</sup> = 4k<sup>2</sup> + 4k + 1 = 4(k<sup>2</sup> + k) + 1, which means that n<sup>2</sup> ≡ 1 (mod 4).

[原题](dm-4-1.md#b242)

<a id="b52"></a>

<strong>46.</strong> Write n = 2k + 1 for some integer k. Then n<sup>2</sup> = (2k + 1)<sup>2</sup> = 4k<sup>2</sup> + 4k + 1 = 4k(k + 1) + 1. Since either k or k + 1 is even, 4k(k + 1) is a multiple of 8. Therefore n<sup>2</sup> − 1 is a multiple of 8, so n<sup>2</sup> ≡ 1 (mod 8).

[原题](dm-4-1.md#b244)

<a id="b53"></a>

<strong>48.</strong> The closure property states that a +<sub>m</sub> b ∈ <strong>Z</strong><sub>m</sub> whenever a, b ∈ <strong>Z</strong><sub>m</sub>. Recall that <strong>Z</strong><sub>m</sub> = {0, 1, 2, . . . , m−1} and that a +<sub>m</sub> b is defined to be (a + b) <strong>mod</strong> m. But this last expression will by definition be an integer in the desired range. To see that addition in <strong>Z</strong><sub>m</sub> is associative, we must show that (a +<sub>m</sub> b) +<sub>m</sub> c = a +<sub>m</sub> (b +<sub>m</sub> c). This is equivalent to

[原题](dm-4-1.md#b246)

<a id="b54"></a>

((a + b <strong>mod</strong> m) + c) <strong>mod</strong> m = (a + (b + c <strong>mod</strong> m)) <strong>mod</strong> m .

<a id="b55"></a>

This is true, because both sides equal (a + b + c) <strong>mod</strong> m, addition of integers is associative. Similarly, addition in <strong>Z</strong><sub>m</sub> is commutative because addition in <strong>Z</strong> is commutative, and 0 is the additive identity for <strong>Z</strong><sub>m</sub> because 0 is the additive identity for <strong>Z</strong>. Finally, to see that m − a is an inverse of a modulo m, we just note that (m − a) +<sub>m</sub> a = m − a + a <strong>mod</strong> m = 0. (It is also worth observing that 0 is its own additive inverse in <strong>Z</strong><sub>m</sub>.)

<a id="b56"></a>

<strong>50.</strong> The distributive property of multiplication over addition states that a ·<sub>m</sub> (b +<sub>m</sub> c) = (a ·<sub>m</sub> b) +<sub>m</sub> (a ·<sub>m</sub> c) whenever a, b, c ∈ <strong>Z</strong><sub>m</sub>. By the definition of these modular operations and Corollary 2, the left-hand side equals a(b + c) <strong>mod</strong> m and the right-hand side equals ab + ac <strong>mod</strong> m. These are equal because multiplication is distributive over addition for integers.

[原题](dm-4-1.md#b248)

<a id="b57"></a>

<strong>52.</strong> We will use + and · for these operations to save space and improve the appearance of the table. Notice that we really can get by with a little more than half of this table if we observe that these operations are commutative; thus it would suffice to list a + b and a · b only for a ≤ b.

[原题](dm-4-1.md#b250)

<a id="b58"></a>

|   |   |   |   |   |   |
| --- | --- | --- | --- | --- | --- |
| 0 + 0 = 0 | 0 + 1 = 1 | 0 + 2 = 2 | 0 + 3 = 3 | 0 + 4 = 4 | 0 + 5 = 5 |
| 1 + 0 = 1 | 1 + 1 = 2 | 1 + 2 = 3 | 1 + 3 = 4 | 1 + 4 = 5 | 1 + 5 = 0 |
| 2 + 0 = 2 | 2 + 1 = 3 | 2 + 2 = 4 | 2 + 3 = 5 | 2 + 4 = 0 | 2 + 5 = 1 |
| 3 + 0 = 3 | 3 + 1 = 4 | 3 + 2 = 5 | 3 + 3 = 0 | 3 + 4 = 1 | 3 + 5 = 2 |
| 4 + 0 = 4 | 4 + 1 = 5 | 4 + 2 = 0 | 4 + 3 = 1 | 4 + 4 = 2 | 4 + 5 = 3 |
| 5 + 0 = 5 | 5 + 1 = 0 | 5 + 2 = 1 | 5 + 3 = 2 | 5 + 4 = 3 | 5 + 5 = 4 |

<a id="b59"></a>

|   |   |   |   |   |   |
| --- | --- | --- | --- | --- | --- |
| 0 · 0 = 0 | 0 · 1 = 0 | 0 · 2 = 0 | 0 · 3 = 0 | 0 · 4 = 0 | 0 · 5 = 0 |
| 1 · 0 = 0 | 1 · 1 = 1 | 1 · 2 = 2 | 1 · 3 = 3 | 1 · 4 = 4 | 1 · 5 = 5 |
| 2 · 0 = 0 | 2 · 1 = 2 | 2 · 2 = 4 | 2 · 3 = 0 | 2 · 4 = 2 | 2 · 5 = 4 |
| 3 · 0 = 0 | 3 · 1 = 3 | 3 · 2 = 0 | 3 · 3 = 3 | 3 · 4 = 0 | 3 · 5 = 3 |
| 4 · 0 = 0 | 4 · 1 = 4 | 4 · 2 = 2 | 4 · 3 = 0 | 4 · 4 = 4 | 4 · 5 = 2 |
| 5 · 0 = 0 | 5 · 1 = 5 | 5 · 2 = 4 | 5 · 3 = 3 | 5 · 2 = 2 | 5 · 5 = 1 |
