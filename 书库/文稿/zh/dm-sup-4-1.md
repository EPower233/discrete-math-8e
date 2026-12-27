# 4.1 整除性与模运算

原版第 1–3 页 · [English](../en/dm-sup-4-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 1 | a，因为 a = 1 · a。b) a | 0，因为 0 = a · 0。

[原题](dm-4-1.md#b120)

<a id="b1"></a>

<strong>4.</strong> 设 a | b，则存在某个 t 使 b = at；又设 b | c，则存在某个 s 使 c = bs。将第一个等式代入第二个等式，得到 c = (at)s = a(ts)。这意味着 a | c，即得所证。

[原题](dm-4-1.md#b124)

<a id="b2"></a>

<strong>6.</strong> 由假设可知，存在某些 s 和 t 使 c = as 且 d = bt。两式相乘得到 cd = ab(st)，这意味着 ab | cd，即得所证。

[原题](dm-4-1.md#b126)

<a id="b3"></a>

<strong>8.</strong> 取 a = 4 和 b = c = 2 即得最简单的反例。

[原题](dm-4-1.md#b128)

<a id="b4"></a>

<strong>10.</strong> 已知存在整数 m 使 b = m · a。与所要证明的结论相反，假设 a 为偶数，即存在整数 k 使 a = 2k。于是 a + b = 2k + m(2k) = 2(k + mk)。这意味着 a + b 为偶数，与已知它为奇数的条件矛盾。因此 a 必为奇数。

[原题](dm-4-1.md#b130)

<a id="b5"></a>

<strong>12.</strong> 考虑模 4, a ≡ 0, 1, 2 或 3。则相应地有 a<sup>2</sup> ≡ 0, 1, 0 或 1，进而有 a<sup>2</sup> + 2 ≡ 2, 3, 2 或 3。因此 a<sup>2</sup> + 2 除以 4 的余数为 2 或 3，故 4 不整除 a<sup>2</sup> + 2。

[原题](dm-4-1.md#b132)

<a id="b6"></a>

<strong>14.</strong> 各小题都可以用计算器进行运算。

[原题](dm-4-1.md#b142)

<a id="b7"></a>

<strong>a)</strong> 由于 8 · 5 = 40 且 44 − 40 = 4，所得的商为 44 <strong>div</strong> 8 = 5，余数为 44 <strong>mod</strong> 8 = 4。

<a id="b8"></a>

<strong>b)</strong> 由于 21 · 37 = 777，所得的商为 777 <strong>div</strong> 21 = 37，余数为 777 <strong>mod</strong> 21 = 0。

<a id="b9"></a>

<strong>c)</strong> 同上，可算出 123 <strong>div</strong> 19 = 6 和 123 <strong>mod</strong> 19 = 9。不过，由于被除数为负且余数非零，所以商为 −(6 + 1) = −7，余数为 19−9 = 10。要验证 −123 <strong>div</strong> 19 = −7 和 −123 <strong>mod</strong> 19 = 10，只需注意到 −123 = (−7)(19) + 10。

<a id="b10"></a>

<strong>d)</strong> 由于 1 <strong>div</strong> 23 = 0 且 1 <strong>mod</strong> 23 = 1，故有 −1 <strong>div</strong> 23 = −1 和 −1 <strong>mod</strong> 23 = 22。

<a id="b11"></a>

<strong>e)</strong> 由于 2002 <strong>div</strong> 87 = 23 且 2002 <strong>mod</strong> 87 = 1，故有 −2002 <strong>div</strong> 87 = −24 和 2002 <strong>mod</strong> 87 = 86。

<a id="b12"></a>

<strong>f)</strong> 显然 0 <strong>div</strong> 17 = 0 且 0 <strong>mod</strong> 17 = 0。

<a id="b13"></a>

<strong>g)</strong> 有 1234567 <strong>div</strong> 1001 = 1233 和 1234567 <strong>mod</strong> 1001 = 334。

<a id="b14"></a>

<strong>h)</strong> 由于 100 <strong>div</strong> 101 = 0 且 100 <strong>mod</strong> 101 = 100，故有 −100 <strong>div</strong> 101 = −1 和 −100 <strong>mod</strong> 101 = 1。

<a id="b15"></a>

<strong>16. a)</strong> 由于 100 <strong>mod</strong> 24 = 4，钟面显示的时间与 2:00 过了 4 小时后相同，即 6:00。

[原题](dm-4-1.md#b155)

<a id="b16"></a>

<strong>b)</strong> 题目实质上要求计算 12 − 45 <strong>mod</strong> 24 = −33 <strong>mod</strong> 24 = −33 + 48 <strong>mod</strong> 24 = 15。钟面显示的时间为 15:00。

<a id="b17"></a>

<strong>c)</strong> 由于 168 ≡ 0 (mod 24)，当时钟面显示的时间为 19:00。

<a id="b18"></a>

<strong>18.</strong> 本题相当于求右边的式子 <strong>mod</strong> 19 的值。因此只需进行算术运算，再求所得结果除以 19 的余数。

[原题](dm-4-1.md#b166)

<a id="b19"></a>

<strong>a)</strong> 13 · 11 = 143 ≡ 10 (mod 19) <strong>b)</strong> 8 · 3 = 24 ≡ 5 (mod 19)

<a id="b20"></a>

<strong>c)</strong> 11 − 3 = 8 (mod 19) <strong>d)</strong> 7 · 11 + 3 · 3 = 86 ≡ 10 (mod 19)

<a id="b21"></a>

<strong>e)</strong> 2 · 11<sup>2</sup> + 3 · 3<sup>2</sup> = 269 ≡ 3 (mod 19) <strong>f)</strong> 11<sup>3</sup> + 4 · 3<sup>3</sup> = 1439 ≡ 14 (mod 19)

<a id="b22"></a>

<strong>20.</strong> 该陈述为假。反例如下：(1 + 2) <strong>div</strong> 3 = 3 <strong>div</strong> 3 = 1，但 1 <strong>div</strong> 3 + 2 <strong>div</strong> 3 = 0 + 0 = 0。

[原题](dm-4-1.md#b174)

<a id="b23"></a>

<strong>22.</strong> 假设 a ≡ b (mod m)。这意味着 m | a − b，不妨设 a − b = mc，于是 a = b + mc。现在来计算 a <strong>mod</strong> m。我们知道，存在小于 m 的非负数 r 使 b = qm + r（即 r = b <strong>mod</strong> m)。因此可写成 a = qm + r + mc = (q + c)m + r。根据定义，这意味着 r 也必定等于 a <strong>mod</strong> m。这正是所要证明的结论。

[原题](dm-4-1.md#b176)

<a id="b24"></a>

<strong>24.</strong> 由定理 2 有 a = dq + r，其中 0 ≤ r &lt; d。等式两边同除以 d，得到 a/d = q + (r/d)，其中 0 ≤ (r/d) &lt; 1。因此，根据定义显然有 q 等于 ⌊a/d⌋。原等式当然也表明 r = a − dq，从而证明了题中的第二个陈述。

[原题](dm-4-1.md#b178)

<a id="b25"></a>

<strong>26.</strong> 各小题都只需像小学时那样应用带余除法定理（做除法），求出商和余数。不过，若被除数为负，务必使余数为正，这可能使商比预想的小 1。

[原题](dm-4-1.md#b180)

<a id="b26"></a>

<strong>a)</strong> 由于 −17 = 2 · (−9) + 1，余数为 1。即 −17 <strong>mod</strong> 2 = 1。注意，这里不写成 −17 = 2 · (−8) − 1，所以 −17 <strong>mod</strong> 2 ≠ −1。

<a id="b27"></a>

<strong>b)</strong> 由于 144 = 7 · 20 + 4，余数为 4。即 144 <strong>mod</strong> 7 = 4。

<a id="b28"></a>

<strong>c)</strong> 由于 −101 = 13 · (−8) + 3，余数为 3。即 −101 <strong>mod</strong> 13 = 3。注意，这里不写成 −101 = 13 · (−7) − 10。不能有 −101 <strong>mod</strong> 13 = −10，因为 a <strong>mod</strong> b 总是非负的。

<a id="b29"></a>

<strong>d)</strong> 由于 199 = 19 · 10 + 9，余数为 9。即 199 <strong>mod</strong> 19 = 9。

<a id="b30"></a>

<strong>28.</strong> 各小题都要做除法，给出商 (a <strong>div</strong> m) 和余数 (a <strong>mod</strong> m)。务必记住，商需要向下取整，这意味着被除数为负时，如 (a) 小题中那样，要取绝对值较大的整数作为商。

[原题](dm-4-1.md#b190)

<a id="b31"></a>

<strong>a)</strong> 111/99 介于 1 和 2 之间，所以商为 −2，余数为 −111−(−2)·99 = −111 + 198 = 87。

<a id="b32"></a>

<strong>b)</strong> −9999/101 = −99，因此所得结果就是商，余数为 0。

<a id="b33"></a>

<strong>c)</strong> 10299 <strong>div</strong> 999 = 10, 10299 <strong>mod</strong> 999 = 10299 − 10 · 999 = 309

<a id="b34"></a>

<strong>d)</strong> 123456 <strong>div</strong> 1001 = 123, 123456 <strong>mod</strong> 1001 = 333

<a id="b35"></a>

<strong>30. a)</strong> 减去 2 · 23 就能进入所需的范围，同时仍在同一个同余类中，因此答案为 a = 43 − 46 = −3。

[原题](dm-4-1.md#b200)

<a id="b36"></a>

<strong>b)</strong> 17 − 29 = −12，所以 a = −12。c) a = −11 + 5 · 21 = 94

<a id="b37"></a>

<strong>32.</strong> 正确答案有无穷多个，包括 4, 16, −8, 1204 和 −7016360。

[原题](dm-4-1.md#b208)

<a id="b38"></a>

<strong>34.</strong> 只需从给定的数中减去 3。答案为「是」当且仅当所得的差能被 7 整除。

[原题](dm-4-1.md#b210)

<a id="b39"></a>

<strong>a)</strong> 37 − 3 <strong>mod</strong> 7 = 34 <strong>mod</strong> 7 = 6 ≠ 0，所以 37 ≢ 3 (mod 7)。

<a id="b40"></a>

<strong>b)</strong> 66 − 3 <strong>mod</strong> 7 = 63 <strong>mod</strong> 7 = 0，所以 66 ≡ 3 (mod 7)。

<a id="b41"></a>

<strong>c)</strong> −17 − 3 <strong>mod</strong> 7 = −20 <strong>mod</strong> 7 = 1 ≠ 0，所以 −17 ≢ 3 (mod 7)。

<a id="b42"></a>

<strong>d)</strong> −67 − 3 <strong>mod</strong> 7 = −70 <strong>mod</strong> 7 = 0，所以 −67 ≡ 3 (mod 7)。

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

<strong>40.</strong> 由 a ≡ b (mod m) 可知，存在某个整数 s 使 b = a + sm。类似地，d = c + tm。两式相减得到 b − d = (a − c) + (s − t)m，这意味着 a − c ≡ b − d (mod m)。

[原题](dm-4-1.md#b236)

<a id="b50"></a>

<strong>42.</strong> 由 a ≡ b (mod m) 可知，存在某个整数 s 使 b = a + sm。两边乘以 c 得到 bc = ac + s(mc)，这意味着 ac ≡ bc (mod mc)。

[原题](dm-4-1.md#b238)

<a id="b51"></a>

<strong>44.</strong> 分两种情形。若 n 为偶数，则存在某个整数 k 使 n = 2k，故 n<sup>2</sup> = 4k<sup>2</sup>，这意味着 n<sup>2</sup> ≡ 0 (mod 4)。若 n 为奇数，则存在某个整数 k 使 n = 2k + 1，故 n<sup>2</sup> = 4k<sup>2</sup> + 4k + 1 = 4(k<sup>2</sup> + k) + 1，这意味着 n<sup>2</sup> ≡ 1 (mod 4)。

[原题](dm-4-1.md#b242)

<a id="b52"></a>

<strong>46.</strong> 写成 n = 2k + 1，其中 k 是某个整数。于是 n<sup>2</sup> = (2k + 1)<sup>2</sup> = 4k<sup>2</sup> + 4k + 1 = 4k(k + 1) + 1。由于 k 和 k + 1 中必有一个是偶数，所以 4k(k + 1) 是 8 的倍数。因此 n<sup>2</sup> − 1 是 8 的倍数，故 n<sup>2</sup> ≡ 1 (mod 8)。

[原题](dm-4-1.md#b244)

<a id="b53"></a>

<strong>48.</strong> 封闭性是指只要 a, b ∈ <strong>Z</strong><sub>m</sub>，就有 a +<sub>m</sub> b ∈ <strong>Z</strong><sub>m</sub>。回顾一下，<strong>Z</strong><sub>m</sub> = {0, 1, 2, . . . , m−1}，且 a +<sub>m</sub> b 定义为 (a + b) <strong>mod</strong> m。根据定义，最后这个表达式的值必为所需范围内的整数。为说明 <strong>Z</strong><sub>m</sub> 上的加法满足结合律，需要证明 (a +<sub>m</sub> b) +<sub>m</sub> c = a +<sub>m</sub> (b +<sub>m</sub> c)。这等价于

[原题](dm-4-1.md#b246)

<a id="b54"></a>

((a + b <strong>mod</strong> m) + c) <strong>mod</strong> m = (a + (b + c <strong>mod</strong> m)) <strong>mod</strong> m .

<a id="b55"></a>

这个等式成立，因为整数加法满足结合律，两边都等于 (a + b + c) <strong>mod</strong> m。同理，由于 <strong>Z</strong> 上的加法满足交换律，<strong>Z</strong><sub>m</sub> 上的加法也满足交换律。由于 0 是 <strong>Z</strong> 的加法单位元，0 也是 <strong>Z</strong><sub>m</sub> 的加法单位元。最后，为说明 m − a 是 a 模 m 的加法逆元，只需注意 (m − a) +<sub>m</sub> a = m − a + a <strong>mod</strong> m = 0.（还值得注意的是，在 <strong>Z</strong><sub>m</sub> 中，0 的加法逆元就是它自身。）

<a id="b56"></a>

<strong>50.</strong> 乘法对加法的分配律是指只要 a, b, c ∈ <strong>Z</strong><sub>m</sub>，就有 a ·<sub>m</sub> (b +<sub>m</sub> c) = (a ·<sub>m</sub> b) +<sub>m</sub> (a ·<sub>m</sub> c)。根据这些模运算的定义和推论 2，左边等于 a(b + c) <strong>mod</strong> m，右边等于 ab + ac <strong>mod</strong> m。由于整数乘法对加法满足分配律，所以两者相等。

[原题](dm-4-1.md#b248)

<a id="b57"></a>

<strong>52.</strong> 为节省篇幅并使表格更美观，我们用 + 和 · 表示这些运算。注意到这些运算满足交换律，实际上只需列出略多于一半的表格即可，也就是只需列出 a ≤ b 时 a + b 和 a · b 的值。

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
