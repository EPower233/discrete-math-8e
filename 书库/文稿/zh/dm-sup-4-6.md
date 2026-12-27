# 4.6 密码学

原版第 22–24 页 · [English](../en/dm-sup-4-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 与练习 1 一样，这里只需做一些简单的算术运算。

[原题](dm-4-6.md#b159)

<a id="b1"></a>

<strong>a)</strong> WXST TSPPYXMSR b) NOJK KJHHPODJI c) QHAR RABBYHCAJ

<a id="b2"></a>

<strong>4.</strong> 只需对每个字母“减 3”。例如，E 往前移到 B，B 往前移到 Y。

[原题](dm-4-6.md#b167)

<a id="b3"></a>

<strong>a)</strong> BLUE JEANS b) TEST TODAY c) EAT DIM SUM

<a id="b4"></a>

<strong>6.</strong> Under these assumptions we guess that the plaintext E became the ciphertext X. Since the number for E is 4 and the number for X is 23, k = 23 − 4 = 19.

[原题](dm-4-6.md#b175)

<a id="b5"></a>

<strong>8.</strong> Because of the word JVVU we guess that the ciphertext V might be the plaintext E or O. If it is the former, then the shift would have to be 21 − 4 = 17. Applying the inverse of that shift to the message yields MEN LOVE TO WONDER, AND THAT IS THE SEED OF SCIENCE.

[原题](dm-4-6.md#b177)

<a id="b6"></a>

<strong>10.</strong> 若加密函数为 f(p) = (p+k) <strong>mod</strong> 26，则解密函数为 f<sup>−1</sup>(p) = (p−k) <strong>mod</strong> 26。因此要求满足 k ≡ −k (mod 26) 的 k，唯一解为 k = 13。

[原题](dm-4-6.md#b179)

<a id="b7"></a>

<strong>12.</strong> 若 a̅ 是 a 模 26 的逆元，则与加密函数 c = (ap+b) <strong>mod</strong> 26 对应的解密函数为 p = a̅(c−b) <strong>mod</strong> 26 = (a̅c−a̅b) <strong>mod</strong> 26。显然，两个不同的数对 (a, b) 不可能给出同一个加密函数，所以需要求解由 a̅ ≡ a (mod 26) 和 b ≡ −a̅b (mod 26) 组成的同余方程组。模 26 时，只有 1 和 −1（即 25）是自身的乘法逆元（用计算机代数系统求出所有逆元即可验证），因此分两种情形。若 a = 1，则第二个同余式变为 b ≡ −b (mod 26)，其解为 b = 0 和 b = 13。这说明恒等函数 c = p <strong>mod</strong> 26 满足给定条件（尽管这一点显而易见，也没什么意思），c = (p + 13) <strong>mod</strong> 26 也满足。若 a = −1，则第二个同余式变为 b ≡ b (mod 26)，b 的所有取值都满足它。因此，形如 c = (−p + b) <strong>mod</strong> 26 的所有加密函数，其对应的解密函数也都是自身。用数对来表示，答案为 (1, 0), (1, 13)，以及 (−1, b)（或等价地写成 (25, b))，其中 b 可取任意值。

[原题](dm-4-6.md#b181)

<a id="b8"></a>

<strong>14.</strong> 在每个含五个字母的分组（GRIZZ LYBEA RSXXX）中，将第一个字母移到第三个位置，第二个字母移到第五个位置，依此类推。因此加密后的消息为 IZGZR BELAY XXRXS。

[原题](dm-4-6.md#b183)

<a id="b9"></a>

<strong>16.</strong> One method, using technology, would be to try all possibilities. For n = 2, 3, 4, . . ., have the computer go through all n! permutations of {1, 2, 3, . . . , n} and for each one permute blocks of n letters of the ciphertext, printing out the resulting plaintext on the computer screen. You, a human, can look at them and figure out which ones make sense as a message.

[原题](dm-4-6.md#b185)

<a id="b10"></a>

<strong>18.</strong> 用数字表示的明文串为 18-13-14-22-5-0-11-11。加上密钥重复两次所得的数字串 1-11-20-4-1-11-20-4，得到数字串 19-24-8-0-6-11-5-15，写成字母就是 TYIAGLFP。

[原题](dm-4-6.md#b188)

<a id="b11"></a>

<strong>20.</strong> 如定义 1 所述，密码系统是一个五元组 <img src="../../assets/dm-sup/08-023-001.svg" alt="Formula" width="102" style="width: 6.0123em; height: auto; vertical-align: -0.301em; max-width: 100%;">。我们沿用例 7 的讨论。与例中一样，<img src="../../assets/dm-sup/08-023-002.svg" alt="Formula" width="14" style="width: 0.8137em; height: auto; vertical-align: -0.1em; max-width: 100%;"> 和 <img src="../../assets/dm-sup/08-023-003.svg" alt="Formula" width="11" style="width: 0.6232em; height: auto; vertical-align: -0.075em; max-width: 100%;"> 都是由 <strong>Z</strong><sub>26</sub> 中的元素组成的串。密钥集也由 <strong>Z</strong><sub>26</sub> 上的串组成。加密函数集由练习 18 题干中所述的函数组成。解密函数集与加密函数集相同，因为用串 a-b-c-… 解密等同于用串 (−a)-(−b)-(−c)-… 加密。

[原题](dm-4-6.md#b190)

<a id="b12"></a>

<strong>22.</strong> Suppose the length of the key string is l. We can apply the frequency method, explained in Example 5 and the preceding discussion, to the letters in positions 1, 1 + l, 1 + 2l, . .. to determine the first letter of the key string (viewed as a number from 0 to 25), then do the same for the second letter, and so on up to the l<sup>th</sup> letter.

[原题](dm-4-6.md#b193)

<a id="b13"></a>

<strong>24.</strong> 将字母转换为数字，得到 0019 1900 0210。因此需要对 P = 19, P = 1900 和 P = 210 分别计算 C = P<sup>13</sup> <strong>mod</strong> 2537。用快速模乘法或计算机代数系统算出的结果分别为 2299、1317 和 2117。因此加密后的消息为 2299 1317 2117。

[原题](dm-4-6.md#b196)

<a id="b14"></a>

<strong>26.</strong> 先求出 e = 17 模 52·60 的逆元 d。用计算机代数系统可知 d = 2753。接下来用计算机代数系统对给定的四个数分别计算 c<sup>d</sup> <strong>mod</strong> n，得到 3185<sup>2753</sup> <strong>mod</strong> 3233 = 1816（对应字母 SQ）、2038<sup>2753</sup> <strong>mod</strong> 3233 = 2008（对应字母 UI）、2460<sup>2753</sup> <strong>mod</strong> 3233 = 1717（对应字母 RR）和 2550<sup>2753</sup> <strong>mod</strong> 3233 = 0411（对应字母 EL）。消息为 SQUIRREL。

[原题](dm-4-6.md#b198)

<a id="b15"></a>

<strong>28.</strong> 若 M ≡ 0 (mod n)，则 C ≡ M<sup>e</sup> ≡ 0 (mod n)，故 C<sup>d</sup> ≡ 0 ≡ M (mod n)。否则，或者 gcd(M, p) = p 且 gcd(M, q) = 1，或者 gcd(M, p) = 1 且 gcd(M, q) = q。由对称性，只需考虑第一种情形，此时 M ≡ 0 (mod p)。于是有 C<sup>d</sup> ≡ (M<sup>e</sup>)<sup>d</sup> ≡ (0<sup>e</sup>)<sup>d</sup> ≡ 0 ≡ M (mod p)。与正文中讨论的情形一样，存在某个整数 k 使得 de = 1 + k(p − 1)(q − 1)，所以

[原题](dm-4-6.md#b200)

<a id="b16"></a>

![Formula · 4.6 Cryptography · p. 23](../../assets/dm-sup/08-023-004.svg)

<a id="b17"></a>

这里用到了费马小定理。因此由中国剩余定理可得 C<sup>d</sup> ≡ M (mod pq)。

<a id="b18"></a>

<strong>30.</strong> 按照正文中的步骤，取 p = 101, a = 2, k<sub>1</sub> = 7，k<sub>2</sub> = 9。利用 Maple，可以看到当 k 从 0 取到 99 时，2<sup>k</sup> 模 101 的值互不相同（当然还有 2<sup>100</sup> <strong>mod</strong> 101 = 1)，从而验证了 2 是模 101 的一个原根。算得 2<sup>7</sup> <strong>mod</strong> 101 = 27。因此在步骤 (2) 中，艾丽斯向鲍勃发送 27。同理，在步骤 (3) 中，鲍勃向艾丽斯发送 2<sup>9</sup> <strong>mod</strong> 101 = 7。在步骤 (4) 中，艾丽斯算得 7<sup>7</sup> <strong>mod</strong> 101 = 90，在步骤 (5) 中，鲍勃算得 27<sup>9</sup> <strong>mod</strong> 101 = 90。两个结果当然相同，所以共享密钥为 90。

[原题](dm-4-6.md#b202)

<a id="b19"></a>

<strong>32.</strong> 将消息分组并转换为数字后，得到 0120 2413 1422。艾丽斯对每一组应用自己的解密变换 D<sub>(2867,7)</sub>(x) = x<sup>1183</sup> <strong>mod</strong> 2867，我们用计算机代数系统算得 1665 1728 2123。接下来她对每一组应用鲍勃的加密变换 E<sub>(3127,21)</sub>(x) = x<sup>21</sup> <strong>mod</strong> 3127，我们用计算机代数系统算得 2806 1327 0412。她将这个结果发送给鲍勃。只有鲍勃能读出这条消息。他先对每一组应用自己的解密变换 D<sub>(3127,21)</sub>(x) = x<sup>1149</sup> <strong>mod</strong> 3127，还原出 1665 1728 2123，再对这些分组逐一应用艾丽斯的加密变换 E<sub>(2867,7)</sub>(x) = x<sup>7</sup> <strong>mod</strong> 2867，还原出原来的 0120 2413 1422，即 BUY NOW。

[原题](dm-4-6.md#b206)

<a id="b20"></a>

<strong>34.</strong> 回顾一下，n = pq 且 λ = lcm(p − 1, q − 1)。要求 gcd(pq, λ) = 1，并且

[原题](dm-4-6.md#b214)

<a id="b21"></a>

![Formula · 4.6 Cryptography · p. 24](../../assets/dm-sup/08-024-001.svg)

<a id="b22"></a>

那么，对消息 m ∈ <strong>Z</strong><sub>n</sub> 和从 <strong>Z</strong><sub>n</sub> 中选取的非零元素 r，密文为 c = g<sup>m</sup>r<sup>n</sup> <strong>mod</strong> n<sup>2</sup>。

<a id="b23"></a>

<strong>a)</strong> 对于 p = 149 和 q = 179，算得 n = 26671, λ = 13172 以及 (g<sup>λ</sup> <strong>mod</strong> n<sup>2</sup> − 1)/n = 13942。接着可以验算出 gcd(26671, 13172) = 1 且 gcd(13942, 26671) = 1，因此公钥为 (26671, 5)，私钥为 (149, 179)。

<a id="b24"></a>

<strong>b)</strong> 5<sup>67</sup>81<sup>26671</sup> <strong>mod</strong> 26671<sup>2</sup> = 577656191
