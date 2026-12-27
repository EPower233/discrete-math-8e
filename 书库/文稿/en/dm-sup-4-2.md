# 4.2 Integer Representations and Algorithms

原版第 4–8 页 · [中文](../zh/dm-sup-4-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> To convert from decimal to binary, we successively divide by 2. We write down the remainders so obtained from right to left; that is the binary representation of the given number.

[原题](dm-4-2.md#b148)

<a id="b1"></a>

<strong>a)</strong> Since 321/2 is 160 with a remainder of 1, the rightmost digit is 1. Then since 160/2 is 80 with a remainder of 0, the second digit from the right is 0. We continue in this manner, obtaining successive quotients of 40, 20, 10, 5, 2, 1, and 0, and remainders of 0, 0, 0, 0, 1, 0, and 1. Putting all these remainders in order from right to left we obtain (1 0100 0001)<sub>2</sub> as the binary representation. We could, as a check, expand this binary numeral: 2<sup>0</sup> + 2<sup>6</sup> + 2<sup>8</sup> = 1 + 64 + 256 = 321.

<a id="b2"></a>

<strong>b)</strong> We could carry out the same process as in part (a). Alternatively, we might notice that 1023 = 1024−1 = 2<sup>10</sup> −1. Therefore the binary representation is 1 less than (100 0000 0000)<sub>2</sub>, which is clearly (11 1111 1111)<sub>2</sub>.

<a id="b3"></a>

<strong>c)</strong> If we carry out the divisions by 2, the quotients are 50316, 25158, 12579, 6289, 3144, 1572, 786, 393, 196, 98, 49, 24, 12, 6, 3, 1, and 0, with remainders of 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, and 1. Putting the remainders in order from right to left we have (1 1000 1001 0001 1000)<sub>2</sub>.

<a id="b4"></a>

<strong>4. a)</strong> 1 + 2 + 8 + 16 = 27 <strong>b)</strong> 1 + 4 + 16 + 32 + 128 + 512 = 693

[原题](dm-4-2.md#b157)

<a id="b5"></a>

<strong>c)</strong> 2 + 4 + 8 + 16 + 32 + 128 + 256 + 512 = 958

<a id="b6"></a>

<strong>d)</strong> 1 + 2 + 4 + 8 + 16 + 1024 + 2048 + 4096 + 8192 + 16384 = 31775

<a id="b7"></a>

<strong>6.</strong> We follow the procedure of Example 7.

[原题](dm-4-2.md#b167)

<a id="b8"></a>

<strong>a)</strong> (1111 0111)<sub>2</sub> = (011 110 111)<sub>2</sub> = (367)<sub>8</sub>

<a id="b9"></a>

<strong>b)</strong> (1010 1010 1010)<sub>2</sub> = (101 010 101 010)<sub>2</sub> = (5252)<sub>8</sub>

<a id="b10"></a>

<strong>c)</strong> (111 0111 0111 0111)<sub>2</sub> = (111 011 101 110 111)<sub>2</sub> = (73567)<sub>8</sub>

<a id="b11"></a>

<strong>d)</strong> (101 0101 0101 0101)<sub>2</sub> = (101 010 101 010 101)<sub>2</sub> = (52525)<sub>8</sub>

<a id="b12"></a>

<strong>8.</strong> Following Example 7, we simply write the binary equivalents of each digit. Since (A)<sub>16</sub> = (1010)<sub>2</sub>, (B)<sub>16</sub> = (1011)<sub>2</sub>, (C)<sub>16</sub> = (1100)<sub>2</sub>, (D)<sub>16</sub> = (1101)<sub>2</sub>, (E)<sub>16</sub> = (1110)<sub>2</sub>, and (F)<sub>16</sub> = (1111)<sub>2</sub>, we have (BADFACED)<sub>16</sub> = (10111010110111111010110011101101)<sub>2</sub>. Following the convention shown in Exercise 3 of grouping binary digits by fours, we can write this in a more readable form as 1011 1010 1101 1111 1010 1100 1110 1101.

[原题](dm-4-2.md#b177)

<a id="b13"></a>

<strong>10.</strong> We follow the procedure of Example 7.

[原题](dm-4-2.md#b179)

<a id="b14"></a>

<strong>a)</strong> (1111 0111)<sub>2</sub> = (F7)<sub>16</sub> <strong>b)</strong> (1010 1010 1010)<sub>2</sub> = (AAA)<sub>16</sub>

<a id="b15"></a>

<strong>c)</strong> (111 0111 0111 0111)<sub>2</sub> = (7777)<sub>16</sub> <strong>d)</strong> (101 0101 0101 0101)<sub>2</sub> = (5555)<sub>16</sub>

<a id="b16"></a>

<strong>12.</strong> Following Example 7, we simply write the hexadecimal equivalents of each group of four binary digits. Note that we group from the right, so the left-most group, which is just 1, becomes 0001. Thus we have (0001 1000 0110 0011)<sub>2</sub> = (1863)<sub>16</sub>.

[原题](dm-4-2.md#b181)

<a id="b17"></a>

<strong>14.</strong> Let (. . . h<sub>2</sub>h<sub>1</sub>h<sub>0</sub>)<sub>16</sub> be the hexadecimal expansion of a positive integer. The value of that integer is, therefore, h<sub>0</sub> + h<sub>1</sub> · 16 + h<sub>2</sub> · 16<sup>2</sup> + · · · = h<sub>0</sub> + h<sub>1</sub> · 2<sup>4</sup> + h<sub>2</sub> · 2<sup>8</sup> + · · ·. If we replace each hexadecimal digit h<sub>i</sub> by its binary expansion (b<sub>i3</sub>b<sub>i2</sub>b<sub>i1</sub>b<sub>i0</sub>)<sub>2</sub>, then h<sub>i</sub> = b<sub>i0</sub> + 2b<sub>i1</sub> + 4b<sub>i2</sub> + 8b<sub>i3</sub>. Therefore the value of the entire number is b<sub>00</sub> + 2b<sub>01</sub> + 4b<sub>02</sub> + 8b<sub>03</sub> + (b<sub>10</sub> + 2b<sub>11</sub> + 4b<sub>12</sub> + 8b<sub>13</sub>) · 2<sup>4</sup> + (b<sub>20</sub> + 2b<sub>21</sub> + 4b<sub>22</sub> + 8b<sub>23</sub>) · 2<sup>8</sup> + · · · = b<sub>00</sub> + 2b<sub>01</sub> + 4b<sub>02</sub> + 8b<sub>03</sub> + 2<sup>4</sup>b<sub>10</sub> + 2<sup>5</sup>b<sub>11</sub> + 2<sup>6</sup>b<sub>12</sub> + 2<sup>7</sup>b<sub>13</sub> + 2<sup>8</sup>b<sub>20</sub> + 2<sup>9</sup>b<sub>21</sub> + 2<sup>10</sup>b<sub>22</sub> + 2<sup>11</sup>b<sub>23</sub> + · · ·, which is the value of the binary expansion (. . . b<sub>23</sub>b<sub>22</sub>b<sub>21</sub>b<sub>20</sub>b<sub>13</sub>b<sub>12</sub>b<sub>11</sub>b<sub>10</sub>b<sub>03</sub>b<sub>02</sub>b<sub>01</sub>b<sub>00</sub>)<sub>2</sub>.

[原题](dm-4-2.md#b183)

<a id="b18"></a>

<strong>16.</strong> Let (. . . d<sub>2</sub>d<sub>1</sub>d<sub>0</sub>)<sub>8</sub> be the octal expansion of a positive integer. The value of that integer is, therefore,

[原题](dm-4-2.md#b185)

<a id="b19"></a>

d<sub>0</sub> + d<sub>1</sub> · 8 + d<sub>2</sub> · 8<sup>2</sup> + · · · = d<sub>0</sub> + d<sub>1</sub> · 2<sup>3</sup> + d<sub>2</sub> · 2<sup>6</sup> + · · · .

<a id="b20"></a>

If we replace each octal digit d<sub>i</sub> by its binary expansion (b<sub>i2</sub>b<sub>i1</sub>b<sub>i0</sub>)<sub>2</sub>, then d<sub>i</sub> = b<sub>i0</sub> + 2b<sub>i1</sub> + 4b<sub>i2</sub>. Therefore the value of the entire number is

<a id="b21"></a>

b<sub>00</sub> + 2b<sub>01</sub> + 4b<sub>02</sub> + (b<sub>10</sub> + 2b<sub>11</sub> + 4b<sub>12</sub>) · 2<sup>3</sup> + (b<sub>20</sub> + 2b<sub>21</sub> + 4b<sub>22</sub>) · 2<sup>6</sup> + · · ·<br>= b<sub>00</sub> + 2b<sub>01</sub> + 4b<sub>02</sub> + 2<sup>3</sup>b<sub>10</sub> + 2<sup>4</sup>b<sub>11</sub> + 2<sup>5</sup>b<sub>12</sub> + 2<sup>6</sup>b<sub>20</sub> + 2<sup>6</sup>b<sub>21</sub> + 2<sup>8</sup>b<sub>22</sub> + · · · ,

<a id="b22"></a>

which is the value of the binary expansion (. . . b<sub>22</sub>b<sub>21</sub>b<sub>20</sub>b<sub>12</sub>b<sub>11</sub>b<sub>10</sub>b<sub>02</sub>b<sub>01</sub>b<sub>00</sub>)<sub>2</sub>.

<a id="b23"></a>

<strong>18.</strong> Since we have procedures for converting both octal and hexadecimal to and from binary (Example 7), to convert from hexadecimal to octal, we first convert from hexadecimal to binary and then convert from binary to octal.

[原题](dm-4-2.md#b187)

<a id="b24"></a>

<strong>20.</strong> Note that 64 = 2<sup>6</sup> = 8<sup>2</sup>. In base 64 we need 64 symbols, from 0 up to something representing 63 (maybe we could use, for example, digits up to 9, then lower and upper case letters from a to Z, and finally symbols @ and $ to represent 62 and 63). Corresponding to each such symbol would be a binary string of six digits, from 000000 for 0, through 001010 for a, 100011 for z, 100100 for A, 111101 for Z, 111110 for @, and 111111 for $. To translate from binary to base 64, we group the binary digits from the right in groups of 6 and use the list of correspondences to replace each six bits by one base-64 digit. To convert from base 64 to binary, we just replace each base-64 digit by its corresponding six bits.

[原题](dm-4-2.md#b189)

<a id="b25"></a>

For conversions between octal and base 64, we change the binary strings in our table to octal strings, replacing each 6-bit string by its 2-digit octal equivalent, and then follow the same procedures as above, interchanging base-64 digits and 2-digit strings of octal digits.

<a id="b26"></a>

<strong>22.</strong> We can just add and multiply using the grade-school algorithms (working column by column starting at the right), using the addition and multiplication tables in base three (for example, 2 + 1 = 10 and 2 · 2 = 11). When a digit-by-digit answer is too large to fit (i.e., greater than 2), we “carry” into the next column. Note that we can check our work by converting everything to decimal numerals (the check is shown in parentheses below). A calculator or computer algebra system makes doing the conversions tolerable. For convenience, we leave off the “3” subscripts throughout.

[原题](dm-4-2.md#b195)

<a id="b27"></a>

<strong>a)</strong> 112 + 210 = 1022 (decimal: 14 + 21 = 35)

<a id="b28"></a>

112 · 210 = 101,220 (decimal: 14 · 21 = 294)

<a id="b29"></a>

<strong>b)</strong> 2112 + 12021 = 21,210 (decimal: 68 + 142 = 210)

<a id="b30"></a>

2112 · 12021 = 111,020,122 (decimal: 68 · 142 = 9656)

<a id="b31"></a>

<strong>c)</strong> 20001 + 1111 = 21,112 (decimal: 163 + 40 = 203)

<a id="b32"></a>

20001 · 1111 = 22,221,111 (decimal: 163 · 40 = 6520)

<a id="b33"></a>

<strong>d)</strong> 120021 + 2002 = 122,100 (decimal: 412 + 56 = 468)

<a id="b34"></a>

120021 · 2002 = 1,011,122,112 (decimal: 412 · 56 = 23,072)

<a id="b35"></a>

<strong>24.</strong> We can just add and multiply using the grade-school algorithms (working column by column starting at the right), using the addition and multiplication tables in base sixteen (for example, 7 + 8 = F and 7 · 8 = 38). When a digit-by-digit answer is too large to fit (i.e., greater than F), we “carry” into the next column. Note that we can check our work by converting everything to decimal numerals (the check is shown in parentheses below). A calculator or computer algebra system makes doing the conversions tolerable, specially if we use built-in functions for doing so. For convenience, we leave off the “16” subscripts throughout.

[原题](dm-4-2.md#b205)

<a id="b36"></a>

<strong>a)</strong> 1AB + BBC = D67 (decimal: 427 + 3004 = 3431)

<a id="b37"></a>

1AB · BBC = 139,294 (decimal: 427 · 3004 = 1,282,708)

<a id="b38"></a>

<strong>b)</strong> 20CBA + A01 = 21,6BB (decimal: 134,330 + 2561 = 136,891)

<a id="b39"></a>

20CBA · A01 = 14,815,0BA (decimal: 134,330 · 2561 = 344,019,130)

<a id="b40"></a>

<strong>c)</strong> ABCDE + 1111 = AC,DEF (decimal: 703,710 + 4369 = 708,079)

<a id="b41"></a>

ABCDE · 1111 = B7,414,8BE (decimal: 703,710 · 4369 = 3,074,508,990)

<a id="b42"></a>

<strong>d)</strong> E0000E + BAAA = E0B,AB8 (decimal: 14,680,078 + 47,786 = 14,727,864)

<a id="b43"></a>

E0000E · BAAA = A,354,CA3,54C (decimal: 14,680,078 · 47,786 = 701,502,207,308)

<a id="b44"></a>

<strong>26.</strong> In effect, this algorithm computes 11 <strong>mod</strong> 645, 11<sup>2</sup> <strong>mod</strong> 645, 11<sup>4</sup> <strong>mod</strong> 645, 11<sup>8</sup> <strong>mod</strong> 645, 11<sup>16</sup> <strong>mod</strong> 645, ..., and then multiplies (modulo 645) the required values. Since 644 = (1010000100)<sub>2</sub>, we need to multiply together 11<sup>4</sup> <strong>mod</strong> 645, 11<sup>128</sup> <strong>mod</strong> 645, and 11<sup>512</sup> <strong>mod</strong> 645, reducing modulo 645 at each step. We compute by repeatedly squaring: 11<sup>2</sup> <strong>mod</strong> 645 = 121, 11<sup>4</sup> <strong>mod</strong> 645 = 121<sup>2</sup> <strong>mod</strong> 645 = 14641 <strong>mod</strong> 645 = 451, 11<sup>8</sup> <strong>mod</strong> 645 = 451<sup>2</sup> <strong>mod</strong> 645 = 203401 <strong>mod</strong> 645 = 226, 11<sup>16</sup> <strong>mod</strong> 645 = 226<sup>2</sup> <strong>mod</strong> 645 = 51076 <strong>mod</strong> 645 = 121. At this point we notice that 121 appeared earlier in our calculation, so we have 11<sup>32</sup> <strong>mod</strong> 645 = 121<sup>2</sup> <strong>mod</strong> 645 = 451, 11<sup>64</sup> <strong>mod</strong> 645 = 451<sup>2</sup> <strong>mod</strong> 645 = 226, 11<sup>128</sup> <strong>mod</strong> 645 = 226<sup>2</sup> <strong>mod</strong> 645 = 121, 11<sup>256</sup> <strong>mod</strong> 645 = 451, and 11<sup>512</sup> <strong>mod</strong> 645 = 226. Thus our final answer will be the product of 451, 121, and 226, reduced modulo 645. We compute these one at a time: 451 · 121 <strong>mod</strong> 645 = 54571 <strong>mod</strong> 645 = 391, and 391·226 <strong>mod</strong> 645 = 88366 <strong>mod</strong> 645 = 1. So 11<sup>644</sup> <strong>mod</strong> 645 = 1. A computer algebra system will verify this; use the command “`1 &^ 644` mod `645;`” in <em>Maple</em>, for example. The ampersand here tells <em>Maple</em> to use modular exponentiation, rather than first computing the integer 11<sup>644</sup>, which has over 600 digits, although it could certainly handle this if asked. The point is that modular exponentiation is much faster and avoids having to deal with such large numbers.

[原题](dm-4-2.md#b211)

<a id="b45"></a>

<strong>28.</strong> In effect, this algorithm computes powers 123 <strong>mod</strong> 101, 123<sup>2</sup> <strong>mod</strong> 101, 123<sup>4</sup> <strong>mod</strong> 101, 123<sup>8</sup> <strong>mod</strong> 101, 123<sup>16</sup> <strong>mod</strong> 101, . . ., and then multiplies (modulo 101) the required values. Since 1001 = (1111101001)<sub>2</sub>, we need to multiply together 123 <strong>mod</strong> 101, 123<sup>8</sup> <strong>mod</strong> 101, 123<sup>32</sup> <strong>mod</strong> 101, 123<sup>64</sup> <strong>mod</strong> 101, 123<sup>128</sup> <strong>mod</strong> 101, 123<sup>256</sup> <strong>mod</strong> 101, and 123<sup>512</sup> <strong>mod</strong> 101, reducing modulo 101 at each step. We compute by repeatedly squaring: 123 <strong>mod</strong> 101 = 22, 123<sup>2</sup> <strong>mod</strong> 101 = 22<sup>2</sup> <strong>mod</strong> 101 = 484 <strong>mod</strong> 101 = 80, 123<sup>4</sup> <strong>mod</strong> 101 = 80<sup>2</sup> <strong>mod</strong> 101 = 6400 <strong>mod</strong> 101 = 37, 123<sup>8</sup> <strong>mod</strong> 101 = 37<sup>2</sup> <strong>mod</strong> 101 = 1369 <strong>mod</strong> 101 = 56, 123<sup>16</sup> <strong>mod</strong> 101 = 56<sup>2</sup> <strong>mod</strong> 101 = 3136 <strong>mod</strong> 101 = 5, 123<sup>32</sup> <strong>mod</strong> 101 = 5<sup>2</sup> <strong>mod</strong> 101 = 25, 123<sup>64</sup> <strong>mod</strong> 101 = 25<sup>2</sup> <strong>mod</strong> 101 = 625 <strong>mod</strong> 101 = 19, 123<sup>128</sup> <strong>mod</strong> 101 = 19<sup>2</sup> <strong>mod</strong> 101 = 361 <strong>mod</strong> 101 = 58, 123<sup>256</sup> <strong>mod</strong> 101 = 58<sup>2</sup> <strong>mod</strong> 101 = 3364 <strong>mod</strong> 101 = 31, and 123<sup>512</sup> <strong>mod</strong> 101 = 31<sup>2</sup> <strong>mod</strong> 101 = 961 <strong>mod</strong> 101 = 52. Thus our final answer will be the product of 22, 56, 25, 19, 58, 31, and 52. We compute these one at a time modulo 101: 22·56 is 20, 20·25 is 96, 96·19 is 6, 6·58 is 45, 45·31 is 82, and finally 82·52 is 22. So 123<sup>1001</sup> <strong>mod</strong> 101 = 22.

[原题](dm-4-2.md#b213)

<a id="b46"></a>

<strong>30. a)</strong> 5 = 9 − 3 − 1 <strong>b)</strong> 13 = 9 + 3 + 1 <strong>c)</strong> 37 = 27 + 9 + 1 <strong>d)</strong> 79 = 81 − 3 + 1

[原题](dm-4-2.md#b215)

<a id="b47"></a>

<strong>32.</strong> The key fact here is that 10 ≡ −1 (mod 11), and so 10<sup>k</sup> ≡ (−1)<sup>k</sup> (mod 11). Thus 10<sup>k</sup> is congruent to 1 if k is even and to −1 if k is odd. Let the decimal expansion of the integer a be given by (a<sub>n−1</sub>a<sub>n−2</sub> . . . a<sub>3</sub>a<sub>2</sub>a<sub>1</sub>a<sub>0</sub>)<sub>10</sub>. Thus a = 10<sup>n−1</sup>a<sub>n−1</sub> + 10<sup>n−2</sup>a<sub>n−2</sub> + · · · + 10a<sub>1</sub> + a<sub>0</sub>. Since 10<sup>k</sup> ≡ (−1)<sup>k</sup> (mod 11), we have a ≡ ±a<sub>n−1</sub> ∓ a<sub>n−2</sub> + · · · − a<sub>3</sub> + a<sub>2</sub> − a<sub>1</sub> + a<sub>0</sub> (mod 11), where signs alternate and depend on the parity of n. Therefore a ≡ 0 (mod 11) if and only if (a<sub>0</sub> + a<sub>2</sub> + a<sub>4</sub> + · · · ) − (a<sub>1</sub> + a<sub>3</sub> + a<sub>5</sub> + · · · ), which we obtain by collecting the odd and even indexed terms, is congruent to 0 (mod 11). Since being divisible by 11 is the same as being congruent to 0 (mod 11), we have proved that a positive integer is divisible by 11 if and only if the sum of its decimal digits in even-numbered positions minus the sum of its decimal digits in odd-numbered positions is divisible by 11.

[原题](dm-4-2.md#b223)

<a id="b48"></a>

<strong>34. a)</strong> n is divisible by 2 if and only if the rightmost digit of the decimal expansion is 0, 2, 4, 6, or 8.

[原题](dm-4-2.md#b225)

<a id="b49"></a>

<strong>b)</strong> n is divisible by 5 if and only if the rightmost digit of the decimal expansion is 0 or 5.

<a id="b50"></a>

<strong>c)</strong> n is divisible by 10 if and only if the rightmost digit of the decimal expansion is 0.

<a id="b51"></a>

<strong>36. a)</strong> (a<sub>m</sub>a<sub>m−1</sub> . . . a<sub>1</sub>a<sub>0</sub>0)<sub>b</sub>

[原题](dm-4-2.md#b233)

<a id="b52"></a>

<strong>b)</strong> (a<sub>m</sub>a<sub>m−1</sub> . . . a<sub>1</sub>a<sub>0</sub>00)<sub>b</sub>

<a id="b53"></a>

<strong>c)</strong> (a<sub>m</sub>a<sub>m−1</sub> . . . a<sub>1</sub>)<sub>b</sub>

<a id="b54"></a>

<strong>d)</strong> (a<sub>m</sub>a<sub>m−1</sub> . . . a<sub>2</sub>)<sub>b</sub>

<a id="b55"></a>

<strong>38.</strong> $(111\ldots111)_7=\sum _{k=0}^{n-1}1\cdot 7^k=\frac{7^n-1}6$

[原题](dm-4-2.md#b239)

<a id="b56"></a>

<strong>40. a)</strong> Since the binary representation of 22 is 10110, the six bit one’s complement representation is 010110.

[原题](dm-4-2.md#b242)

<a id="b57"></a>

<strong>b)</strong> Since the binary representation of 31 is 11111, the six bit one’s complement representation is 011111.

<a id="b58"></a>

<strong>c)</strong> Since the binary representation of 7 is 111, we complement 000111 to obtain 111000 as the one’s complement representation of −7.

<a id="b59"></a>

<strong>d)</strong> Since the binary representation of 19 is 10011, we complement 010011 to obtain 101100 as the one’s complement representation of −19.

<a id="b60"></a>

<strong>42.</strong> Every 1 is changed to a 0, and every 0 is changed to a 1.

[原题](dm-4-2.md#b252)

<a id="b61"></a>

<strong>44.</strong> We just combine the two ideas in Exercises 42 and 43: to form a−b, we compute a + (−b), using Exercise 41 to find −b and Exercise 43 to find the sum.

[原题](dm-4-2.md#b254)

<a id="b62"></a>

<strong>46.</strong> Following the definition, we find the two’s complement expansion of a positive number simply by representing it in binary, using six bits; and we find the two’s complement expansion of a negative number −x by representing 2<sup>5</sup> − x in binary using five bits and preceding it with a 1.

[原题](dm-4-2.md#b257)

<a id="b63"></a>

<strong>a)</strong> Since 22 is positive, and its binary expansion is 10110, the answer is 010110.

<a id="b64"></a>

<strong>b)</strong> Since 31 is positive, and its binary expansion is 11111, the answer is 011111.

<a id="b65"></a>

<strong>c)</strong> Since −7 is negative, we first find the 5-bit binary expansion of 2<sup>5</sup> − 7 = 25, namely 11001, and precede it by a 1, obtaining 111001.

<a id="b66"></a>

<strong>d)</strong> Since −19 is negative, we first find the 5-bit binary expansion of 2<sup>5</sup> −19 = 13, namely 01101, and precede it by a 1, obtaining 101101.

<a id="b67"></a>

<strong>48.</strong> We can experiment a bit to find a convenient algorithm. We saw in Exercise 46 that the expansion of −7 is 111001, while of course the expansion of 7 is 000111. Apparently to find the expansion of −m from that of m we complement each bit and then add 1, working in base 2. Similarly, the expansion of −8 is 111000, whereas the expansion of 8 is 001000; again 110111 + 1 = 111000. At the extremes (using six bits) we have 1 represented by 000001, so −1 is represented by 111110 + 1 = 111111; and 31 is represented by 011111, so −31 is represented by 100000 + 1 = 100001.

[原题](dm-4-2.md#b259)

<a id="b68"></a>

<strong>50.</strong> We just combine the two ideas in Exercises 48 and 49. To form a−b, we compute a + (−b), using Exercise 48 to find −b and Exercise 49 to find the sum.

[原题](dm-4-2.md#b261)

<a id="b69"></a>

<strong>52.</strong> If the number is positive (i.e., the left-most bit is 0), then the expansions are the same. If the number is negative (i.e., the left-most bit is 1), then we take the one’s complement representation and add 1, working in base 2. For example, the one’s complement representation of −19 using six bits is, from Exercise 40, 101100. Adding 1 we obtain 101101, which is the two’s complement representation of −19 using six bits, from Exercise 46.

[原题](dm-4-2.md#b263)

<a id="b70"></a>

<strong>54.</strong> We obtain these expansions from the top down. For example in part (e) we compute that 7! &gt; 1000 but 6! ≤ 1000, so the highest factorial appearing is 6! = 720. We use the division algorithm to find the quotient and remainder when 1000 is divided by 720, namely 1 and 280, respectively. Therefore the expansion begins 1 · 6! and continues with the expansion of 280, which we find in the same manner.

[原题](dm-4-2.md#b268)

<a id="b71"></a>

<strong>a)</strong> 2 = 2! <strong>b)</strong> 7 = 3! + 1! <strong>c)</strong> 19 = 3 · 3! + 1! <strong>d)</strong> 87 = 3 · 4! + 2 · 3! + 2! + 1!

<a id="b72"></a>

<strong>e)</strong> 1000 = 6! + 2 · 5! + 4! + 2 · 3! + 2 · 2! <strong>f)</strong> 1000000 = 2 · 9! + 6 · 8! + 6 · 7! + 2 · 6! + 5 · 5! + 4! + 2 · 3! + 2 · 2!

<a id="b73"></a>

<strong>56.</strong> The algorithm is essentially the same as the usual grade-school algorithm for adding. We add from right to left, one column at a time, carrying to the next column if necessary. A carry out of the column representing i! is needed whenever the sum obtained for that column is greater than i, in which case we subtract i + 1 from that digit and carry 1 into the next column (since (i + 1)! = (i + 1) · i!).

[原题](dm-4-2.md#b276)

<a id="b74"></a>

<strong>58.</strong> The partial products are 11100 and 1110000, namely 1110 shifted one place and three places to the left. We add these two numbers, obtaining 10001100.

[原题](dm-4-2.md#b278)

<a id="b75"></a>

<strong>60.</strong> Subtraction is really just like addition, so the number of bit operations should be comparable, namely O(n). More specifically, if we analyze the algorithm for Exercise 59, we see that the loop is executed n times, and only a few operations are performed during each pass.

[原题](dm-4-2.md#b280)

<a id="b76"></a>

<strong>62.</strong> In the worst case, each bit of a has to be compared to each bit of b, so O(n) comparisons are needed. An exact analysis of the procedure given in the solution to Exercise 61 shows that n + 1 comparisons of bits are needed in the worst case, assuming that the logical “and” condition in the <strong>while</strong> loop is evaluated efficiently from left to right (so that a<sub>0</sub> is not compared to b<sub>0</sub> there).

[原题](dm-4-2.md#b282)

<a id="b77"></a>

<strong>64.</strong> A multiplication modulo m consists of multiplying two integers, each at most log m bits long (since they are less than m), followed by a division by m, which is also log m bits long. Thus this takes (log m)<sup>2</sup> bit operations by Example 11 and the analysis of Algorithm 4 mentioned in the text. This is what goes on inside the loop of Algorithm 5. The loop is iterated log n times. Therefore the total number of bit operations is O((log m)<sup>2</sup> log n).

[原题](dm-4-2.md#b284)
