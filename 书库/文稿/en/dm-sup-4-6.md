# 4.6 Cryptography

原版第 22–24 页 · [中文](../zh/dm-sup-4-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> These are straightforward arithmetical calculations, as in Exercise 1.

[原题](dm-4-6.md#b159)

<a id="b1"></a>

<strong>a)</strong> WXST TSPPYXMSR <strong>b)</strong> NOJK KJHHPODJI <strong>c)</strong> QHAR RABBYHCAJ

<a id="b2"></a>

<strong>4.</strong> We just need to “subtract 3” from each letter. For example, E goes down to B, and B goes down to Y.

[原题](dm-4-6.md#b167)

<a id="b3"></a>

<strong>a)</strong> BLUE JEANS <strong>b)</strong> TEST TODAY <strong>c)</strong> EAT DIM SUM

<a id="b4"></a>

<strong>6.</strong> Under these assumptions we guess that the plaintext E became the ciphertext X. Since the number for E is 4 and the number for X is 23, k = 23 − 4 = 19.

[原题](dm-4-6.md#b175)

<a id="b5"></a>

<strong>8.</strong> Because of the word JVVU we guess that the ciphertext V might be the plaintext E or O. If it is the former, then the shift would have to be 21 − 4 = 17. Applying the inverse of that shift to the message yields MEN LOVE TO WONDER, AND THAT IS THE SEED OF SCIENCE.

[原题](dm-4-6.md#b177)

<a id="b6"></a>

<strong>10.</strong> If the enciphering function is f(p) = (p+k) <strong>mod</strong> 26, then the deciphering function is f<sup>−1</sup>(p) = (p−k) <strong>mod</strong> 26. Thus we seek a k such that k ≡ −k (mod 26), and the unique solution is k = 13.

[原题](dm-4-6.md#b179)

<a id="b7"></a>

<strong>12.</strong> If a̅ is the inverse of a modulo 26, then the decryption function for the encryption function c = (ap+b) <strong>mod</strong> 26 is p = a̅(c−b) <strong>mod</strong> 26 = (a̅c−a̅b) <strong>mod</strong> 26. Clearly two different pairs (a, b) cannot give the same encryption function, so we need to solve the system of congruences a̅ ≡ a (mod 26) and b ≡ −a̅b (mod 26). Only 1 and −1 (which is the same as 25) are their own multiplicative inverses modulo 26 (this can be verified by asking a computer algebra system to compute all the inverses), so there are two cases. If a = 1, then the second congruence becomes b ≡ −b (mod 26), whose solutions are b = 0 and b = 13. This says that the identity function c = p <strong>mod</strong> 26 satisfies the given condition (although that was obvious and not very interesting), and so does c = (p + 13) <strong>mod</strong> 26. If a = −1, then the second congruence becomes b ≡ b (mod 26), which is satisfied by all values of b. Therefore all encryption functions of the form c = (−p + b) <strong>mod</strong> 26 also have themselves as the corresponding decryption function. The answer to the question phrased in terms of pairs is (1, 0), (1, 13), and (−1, b) (or, equivalently, (25, b)) for all b.

[原题](dm-4-6.md#b181)

<a id="b8"></a>

<strong>14.</strong> Within each block of five letters (GRIZZ LYBEA RSXXX) we send the first letter to the third letter, the second letter to the fifth letter, and so on. So the encrypted message is IZGZR BELAY XXRXS.

[原题](dm-4-6.md#b183)

<a id="b9"></a>

<strong>16.</strong> One method, using technology, would be to try all possibilities. For n = 2, 3, 4, . . ., have the computer go through all n! permutations of {1, 2, 3, . . . , n} and for each one permute blocks of n letters of the ciphertext, printing out the resulting plaintext on the computer screen. You, a human, can look at them and figure out which ones make sense as a message.

[原题](dm-4-6.md#b185)

<a id="b10"></a>

<strong>18.</strong> The plaintext string in numbers is 18-13-14-22-5-0-11-11. We add the string for the key repeated twice, 1-11-20-4-1-11-20-4, to obtain the string 19-24-8-0-6-11-5-15, which in letters is TYIAGLFP.

[原题](dm-4-6.md#b188)

<a id="b11"></a>

<strong>20.</strong> A cryptosystem is a 5-tuple <img src="../../assets/dm-sup/08-023-001.svg" alt="Formula" width="102" style="width: 6.0123em; height: auto; vertical-align: -0.301em; max-width: 100%;">, as explained in Definition 1. We follow the discussion of Example 7. As there, <img src="../../assets/dm-sup/08-023-002.svg" alt="Formula" width="14" style="width: 0.8137em; height: auto; vertical-align: -0.1em; max-width: 100%;"> and <img src="../../assets/dm-sup/08-023-003.svg" alt="Formula" width="11" style="width: 0.6232em; height: auto; vertical-align: -0.075em; max-width: 100%;"> are strings of elements of <strong>Z</strong><sub>26</sub>. The set of keys is the set of strings over <strong>Z</strong><sub>26</sub> as well. The set of encryption functions is the set of functions described in the preamble to Exercise 18. The set of decryption functions is the same, because decrypting with the string a-b-c-... is the same as encrypting with the string (−a)-(−b)-(−c)-...

[原题](dm-4-6.md#b190)

<a id="b12"></a>

<strong>22.</strong> Suppose the length of the key string is l. We can apply the frequency method, explained in Example 5 and the preceding discussion, to the letters in positions 1, 1 + l, 1 + 2l, . .. to determine the first letter of the key string (viewed as a number from 0 to 25), then do the same for the second letter, and so on up to the l<sup>th</sup> letter.

[原题](dm-4-6.md#b193)

<a id="b13"></a>

<strong>24.</strong> Translating the letters into numbers we have 0019 1900 0210. Thus we need to compute C = P<sup>13</sup> <strong>mod</strong> 2537 for P = 19, P = 1900, and P = 210. The results of these calculations, done by fast modular multiplication or a computer algebra system are 2299, 1317, and 2117, respectively. Thus the encrypted message is 2299 1317 2117.

[原题](dm-4-6.md#b196)

<a id="b14"></a>

<strong>26.</strong> First we find d, the inverse of e = 17 modulo 52·60. A computer algebra system tells us that d = 2753. Next we have the CAS compute c<sup>d</sup> <strong>mod</strong> n for each of the four given numbers: 3185<sup>2753</sup> <strong>mod</strong> 3233 = 1816 (which are the letters SQ), 2038<sup>2753</sup> <strong>mod</strong> 3233 = 2008 (which are the letters UI), 2460<sup>2753</sup> <strong>mod</strong> 3233 = 1717 (which are the letters RR), and 2550<sup>2753</sup> <strong>mod</strong> 3233 = 0411 (which are the letters EL). The message is SQUIRREL.

[原题](dm-4-6.md#b198)

<a id="b15"></a>

<strong>28.</strong> If M ≡ 0 (mod n), then C ≡ M<sup>e</sup> ≡ 0 (mod n) and so C<sup>d</sup> ≡ 0 ≡ M (mod n). Otherwise, gcd(M, p) = p and gcd(M, q) = 1, or gcd(M, p) = 1 and gcd(M, q) = q. By symmetry it suffices to consider the first case, where M ≡ 0 (mod p). We have C<sup>d</sup> ≡ (M<sup>e</sup>)<sup>d</sup> ≡ (0<sup>e</sup>)<sup>d</sup> ≡ 0 ≡ M (mod p). As in the case considered in the text, de = 1 + k(p − 1)(q − 1) for some integer k, so

[原题](dm-4-6.md#b200)

<a id="b16"></a>

![Formula · 4.6 Cryptography · p. 23](../../assets/dm-sup/08-023-004.svg)

<a id="b17"></a>

by Fermat’s little theorem. Thus by the Chinese remainder theorem, C<sup>d</sup> ≡ M (mod pq).

<a id="b18"></a>

<strong>30.</strong> We follow the steps given in the text, with p = 101, a = 2, k<sub>1</sub> = 7, and k<sub>2</sub> = 9. Using <em>Maple</em>, we verify that 2 is a primitive root modulo 101, by noticing that 2<sup>k</sup> as k runs from 0 to 99 produce distinct values (and of course 2<sup>100</sup> <strong>mod</strong> 101 = 1). We find that 2<sup>7</sup> <strong>mod</strong> 101 = 27. So in Step (2), Alice sends 27 to Bob. Similarly, in Step (3), Bob sends 2<sup>9</sup> <strong>mod</strong> 101 = 7 to Alice. In Step (4) Alice computes 7<sup>7</sup> <strong>mod</strong> 101 = 90, and in Step (5) Bob computes 27<sup>9</sup> <strong>mod</strong> 101 = 90. These are the same, of course, and thus 90 is the shared key.

[原题](dm-4-6.md#b202)

<a id="b19"></a>

<strong>32.</strong> When broken into blocks and translated into numbers the message is 0120 2413 1422. Alice applies her decryption transformation D<sub>(2867,7)</sub>(x) = x<sup>1183</sup> <strong>mod</strong> 2867 to each block, which we compute with a CAS to give 1665 1728 2123. Next she applies Bob’s encryption transformation E<sub>(3127,21)</sub>(x) = x<sup>21</sup> <strong>mod</strong> 3127 to each block, which we compute with a CAS to give 2806 1327 0412. She sends that to Bob. Only Bob can read it, which he does by first applying his decryption transformation D<sub>(3127,21)</sub>(x) = x<sup>1149</sup> <strong>mod</strong> 3127 to each block, recovering 1665 1728 2123, and then applying Alice’s encryption transformation E<sub>(2867,7)</sub>(x) = x<sup>7</sup> <strong>mod</strong> 2867 to each of these blocks, recovering the original 0120 2413 1422, BUY NOW.

[原题](dm-4-6.md#b206)

<a id="b20"></a>

<strong>34.</strong> Recall that n = pq and λ = lcm(p − 1, q − 1). It is required that gcd(pq, λ) = 1 and that

[原题](dm-4-6.md#b214)

<a id="b21"></a>

![Formula · 4.6 Cryptography · p. 24](../../assets/dm-sup/08-024-001.svg)

<a id="b22"></a>

Then for a message m ∈ <strong>Z</strong><sub>n</sub> and a selected nonzero r in <strong>Z</strong><sub>n</sub>, the ciphertext is c = g<sup>m</sup>r<sup>n</sup> <strong>mod</strong> n<sup>2</sup>.

<a id="b23"></a>

<strong>a)</strong> For p = 149 and q = 179, we compute that n = 26671, λ = 13172, and (g<sup>λ</sup> <strong>mod</strong> n<sup>2</sup> − 1)/n = 13942. Then we can check that gcd(26671, 13172) = 1 and gcd(13942, 26671) = 1, so the public key is (26671, 5) and the private key is (149, 179).

<a id="b24"></a>

<strong>b)</strong> 5<sup>67</sup>81<sup>26671</sup> <strong>mod</strong> 26671<sup>2</sup> = 577656191
