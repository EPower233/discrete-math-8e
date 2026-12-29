# 4.5 Applications of Congruences

原版第 20–22 页 · [中文](../zh/dm-sup-4-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> In each case we need to compute k <strong>mod</strong> 101 by dividing by 101 and finding the remainders. This can be done with a calculator that keeps 13 digits of accuracy internally. Just divide the number by 101, subtract off the integer part of the answer, and multiply the fraction that remains by 101. The result will be almost exactly an integer, and that integer is the answer.

[原题](dm-4-5.md#b82)

<a id="b1"></a>

<strong>a)</strong> 58 <strong>b)</strong> 60 <strong>c)</strong> 52 <strong>d)</strong> 3

<a id="b2"></a>

<strong>4.</strong> We compute as follows: h(k<sub>1</sub>) = 1524; h(k<sub>2</sub>) = 578; h(k<sub>3</sub>) = 578, which collides, h(k<sub>3</sub>, 1) = 2505, so k<sub>3</sub> is assigned memory location 2505; h(k<sub>4</sub>) = 2376; h(k<sub>5</sub>) = 3960; h(k<sub>6</sub>) = 1526; h(k<sub>7</sub>) = 2854; h(k<sub>8</sub>) = 1526, which collides, h(k<sub>8</sub>, 1) = 4927, so k<sub>8</sub> is assigned memory location 4927; h(k<sub>9</sub>) = 3960, which collides, h(k<sub>9</sub>, 1) = 6100 ≡ 1131 (mod 4969), so k<sub>9</sub> is assigned memory location 1131; h(k<sub>10</sub>) = 3960, which collides, h(k<sub>10</sub>, 1) = 4702, so k<sub>10</sub> is assigned memory location 4702. Notice that we never had to go above i = 1 in the probing sequence.

[原题](dm-4-5.md#b91)

<a id="b3"></a>

<strong>6.</strong> We just calculate using the formula. We are given x<sub>0</sub> = 3. Then x<sub>1</sub> = (4 · 3 + 1) <strong>mod</strong> 7 = 13 <strong>mod</strong> 7 = 6; x<sub>2</sub> = (4 · 6 + 1) <strong>mod</strong> 7 = 25 <strong>mod</strong> 7 = 4; x<sub>3</sub> = (4 · 4 + 1) <strong>mod</strong> 7 = 17 <strong>mod</strong> 7 = 3. At this point the sequence must continue to repeat 3, 6, 4, 3, 6, 4,... forever.

[原题](dm-4-5.md#b93)

<a id="b4"></a>

<strong>8.</strong> We assume that the input to this procedure is a modulus (m ≥ 2), a multiplier (a), an increment (c), a seed (x<sub>0</sub>), and the number (n) of pseudorandom numbers desired. The output will be the sequence {x<sub>i</sub>}.

[原题](dm-4-5.md#b95)

<a id="b5"></a>

```
procedure pseudorandom(m, a, c, x₀, n : nonnegative integers)
for i := 1 to n
    x_{i} := (ax_{i−1} + c) mod m
```

<a id="b6"></a>

<strong>10.</strong> We follow the instructions. Because 3792<sup>2</sup> = 14379264, the middle four digits are 3792, which is the number we started with. So this sequence is not random at all—it’s constant! Similarly, 2916<sup>2</sup> = 08503056, 5030<sup>2</sup> = 25300900, 3009<sup>2</sup> = 09054081, and 0540<sup>2</sup> = 00291600, which gives us back the number we started with, so this sequence degenerates into a repeating sequence with period 4.

[原题](dm-4-5.md#b98)

<a id="b7"></a>

<strong>12.</strong> We are told to apply the formula $x_{n+1}=x_n^2\ \mathbf{mod}\ 11$, starting with x<sub>0</sub> = 3. Thus x<sub>1</sub> = 3<sup>2</sup> <strong>mod</strong> 11 = 9, x<sub>3</sub> = 9<sup>2</sup> <strong>mod</strong> 11 = 4, x<sub>4</sub> = 4<sup>2</sup> <strong>mod</strong> 11 = 5, x<sub>5</sub> = 5<sup>2</sup> <strong>mod</strong> 11 = 3, and we are back where we started. The sequence generated here is 3, 9, 4, 5, 3, 9, 4, 5, . . ..

[原题](dm-4-5.md#b101)

<a id="b8"></a>

<strong>14.</strong> If a string contains an odd number of errors, then the number of 1’s in the string with its check bit will differ by an odd number from what it should be, which means it will be an odd number, rather than the expected even number, and we will know that there is an error. If the string contains an even number of errors, then the number of 1’s in the string with its check bit will differ by an even number from what it should be, which means it will be an even number, as expected, and we will not know that anything is wrong.

[原题](dm-4-5.md#b107)

<a id="b9"></a>

<strong>16.</strong> We know that 1 · 0 + 2 · 3 + 3 · 2 + 4 · 1 + 5 · 5 + 6 · 0 + 7 · 0 + 8 · Q + 9 · 1 + 10 · 8 ≡ 0 (mod 11). This simplifies to 130 + 8Q ≡ 0 (mod 11). We subtract 130 from both sides and simplify to 8Q ≡ 2 (mod 11), since −130 = −12 · 11 + 2. It is now a simple matter to use trial and error (or the methods of [Section 4.4](dm-4-4.md)) to find that Q = 3 (since 24 ≡ 2 (mod 11)).

[原题](dm-4-5.md#b109)

<a id="b10"></a>

<strong>18.</strong> In each case we just have to compute x<sub>1</sub> + x<sub>2</sub> + · · · + x<sub>10</sub> <strong>mod</strong> 9 The easiest way to do this by hand is to “cast out nines,” i.e., throw away sums of 9 as we come to them.

[原题](dm-4-5.md#b112)

<a id="b11"></a>

<strong>a)</strong> 7 + 5 + 5 + 5 + 6 + 1 + 8 + 8 + 7 + 3 <strong>mod</strong> 9 = 1 <strong>b)</strong> 5 <strong>c)</strong> 2 <strong>d)</strong> 0

<a id="b12"></a>

<strong>20.</strong> In each case we want to solve the equation x<sub>1</sub> + x<sub>2</sub> + · · · + x<sub>10</sub> ≡ x<sub>11</sub> (mod 9) for the missing digit, which is easily done by inspection (one can throw away 9’s).

[原题](dm-4-5.md#b122)

<a id="b13"></a>

<strong>a)</strong>

$$
Q + 1 + 2 + 2 + 3 + 1 + 3 + 9 + 7 + 8 \equiv 4 (\mathrm{mod}\,9) \Rightarrow Q \equiv 4 (\mathrm{mod}\,9) \Rightarrow Q = 4
$$

<a id="b14"></a>

<strong>b)</strong> 6 + 7 + 0 + 2 + 1 + 2 + 0 + Q + 9 + 8 ≡ 8 (mod 9) ⇒ Q + 8 ≡ 8 (mod 9) ⇒ Q ≡ 0 (mod 9). There are two single-digit numbers Q that makes this true: Q = 0 and Q = 9, so it is impossible to know for sure what the smudged digit was.

<a id="b15"></a>

<strong>c)</strong> 2 + 7 + Q + 4 + 1 + 0 + 0 + 7 + 7 + 3 ≡ 4 (mod 9) ⇒ Q + 4 ≡ 4 (mod 9) ⇒ Q ≡ 0 (mod 9). There are two single-digit numbers Q that makes this true: Q = 0 and Q = 9, so it is impossible to know for sure what the smudged digit was.

<a id="b16"></a>

<strong>d)</strong>

$$
2 + 1 + 3 + 2 + 7 + 9 + 0 + 3 + 2 + Q \equiv 1 (\mathrm{mod}\,9) \Rightarrow Q + 2 \equiv 1 (\mathrm{mod}\,9) \Rightarrow Q \equiv 8 (\mathrm{mod}\,9) \Rightarrow Q = 8
$$

<a id="b17"></a>

<strong>22.</strong> If one digit is changed to a value not congruent to it modulo 9, then the modular equivalence implied by the equation in the preamble will no longer hold. Therefore all single digit errors are detected except for the substitution of a 9 for a 0 or vice versa.

[原题](dm-4-5.md#b132)

<a id="b18"></a>

<strong>24.</strong> In each case we want to solve the equation 3x<sub>1</sub> + x<sub>2</sub> + 3x<sub>3</sub> + x<sub>4</sub> + · · · + 3x<sub>11</sub> + x<sub>12</sub> ≡ 0 (mod 10) for x<sub>12</sub>, which can be done mentally, because we need to keep track of only the last digit.

[原题](dm-4-5.md#b134)

<a id="b19"></a>

<strong>a)</strong>

$$
3 \cdot 7 + 3 + 3 \cdot 2 + 3 + 3 \cdot 2 + 1 + 3 \cdot 8 + 4 + 3 \cdot 4 + 3 + 3 \cdot 4 + x_{12} \equiv 0 (\mathrm{mod}\,10) \Rightarrow x_{12} = 5
$$

<a id="b20"></a>

<strong>b)</strong>

$$
3 \cdot 6 + 3 + 3 \cdot 6 + 2 + 3 \cdot 3 + 9 + 3 \cdot 9 + 1 + 3 \cdot 3 + 4 + 3 \cdot 6 + x_{12} \equiv 0 (\mathrm{mod}\,10) \Rightarrow x_{12} = 2
$$

<a id="b21"></a>

<strong>c)</strong>

$$
3 \cdot 0 + 4 + 3 \cdot 5 + 8 + 3 \cdot 7 + 3 + 3 \cdot 2 + 0 + 3 \cdot 7 + 2 + 3 \cdot 0 + x_{12} \equiv 0 (\mathrm{mod}\,10) \Rightarrow x_{12} = 0
$$

<a id="b22"></a>

<strong>d)</strong>

$$
3 \cdot 9 + 3 + 3 \cdot 7 + 6 + 3 \cdot 4 + 3 + 3 \cdot 2 + 3 + 3 \cdot 3 + 4 + 3 \cdot 1 + x_{12} \equiv 0 (\mathrm{mod}\,10) \Rightarrow x_{12} = 3
$$

<a id="b23"></a>

<strong>26.</strong> Yes. Any single digit error will change, say, x to y, and one side of the congruence given in Example 5 will differ by either x − y or 3(x − y) from its true value. Because x − y ≢ 0 and 3(x − y) ≢ 0 (mod 10) (since 3 is relatively prime to 10), the congruence will no longer hold.

[原题](dm-4-5.md#b144)

<a id="b24"></a>

<strong>28.</strong> In each case we need to compute the remainder of the given 14-digit number upon division by 7.

[原题](dm-4-5.md#b147)

<a id="b25"></a>

<strong>a)</strong>

$$
10237424413392 \bmod  7 = 1
$$

<strong>b)</strong>

$$
00032781811234 \bmod  7 = 4
$$

<a id="b26"></a>

<strong>c)</strong>

$$
00611232134231 \bmod  7 = 5
$$

<strong>d)</strong>

$$
00193222543435 \bmod  7 = 5
$$

<a id="b27"></a>

<strong>30.</strong> A change in the digit in the n<sup>th</sup> column from the right in the 14-digit number formed by the first 14 digits of the airline ticket identification number (with n = 0 corresponding to the units digit), say from x to y, will cause this 14-digit number to differ from its correct value by (x − y)10<sup>n</sup>. If this equals 0 modulo 7, then the error will not be detected. Because 7 and 10 are relatively prime, that will happen if and only if |x − y| = 7; therefore we can detect errors except 0 ↔ 7, 1 ↔ 8, 2 ↔ 9. The same reasoning applies to the check digit (although of course 7, 8, and 9 are invalid digits for the check digit anyway).

[原题](dm-4-5.md#b157)

<a id="b28"></a>

<strong>32.</strong> It follows from the preamble that we need to compute 3d<sub>1</sub> + 4d<sub>2</sub> + 5d<sub>3</sub> + 6d<sub>4</sub> + 7d<sub>5</sub> + 8d<sub>6</sub> + 9d<sub>7</sub> <strong>mod</strong> 11 in order to determine the check digit d<sub>8</sub>.

[原题](dm-4-5.md#b160)

<a id="b29"></a>

<strong>a)</strong>

$$
3 \cdot 1 + 4 \cdot 5 + 5 \cdot 7 + 6 \cdot 0 + 7 \cdot 8 + 8 \cdot 6 + 9 \cdot 8 \bmod  11 = 3
$$

<a id="b30"></a>

<strong>b)</strong> 3 · 1 + 4 · 5 + 5 · 5 + 6 · 3 + 7 · 7 + 8 · 3 + 9 · 4 <strong>mod</strong> 11 = 10, so the check digit is X.

<a id="b31"></a>

<strong>c)</strong>

$$
3 \cdot 1 + 4 \cdot 0 + 5 \cdot 8 + 6 \cdot 9 + 7 \cdot 7 + 8 \cdot 0 + 9 \cdot 8 \bmod  11 = 9
$$

<a id="b32"></a>

<strong>d)</strong>

$$
3 \cdot 1 + 4 \cdot 3 + 5 \cdot 8 + 6 \cdot 3 + 7 \cdot 8 + 8 \cdot 1 + 9 \cdot 1 \bmod  11 = 3
$$

<a id="b33"></a>

<strong>34.</strong> Yes. Any single digit error will change, say, x to y, and one side of the congruence given in the preamble will differ by a(x−y), for some a ∈ {1, 3, 4, 5, 6, 7, 8, 9}, from its true value. Each of those values of a is relatively prime to 11, so a(x − y) ≢ 0 (mod 11) and the congruence will no longer hold.

[原题](dm-4-5.md#b170)
