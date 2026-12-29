# 4.3 Primes and Greatest Common Divisors

原版第 8–15 页 · [中文](../zh/dm-sup-4-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> The numbers 19, 101, 107, and 113 are prime, as we can verify by trial division. The numbers 27 = 3<sup>3</sup> and 93 = 3 · 31 are not prime.

[原题](dm-4-3.md#b238)

<a id="b1"></a>

<strong>4.</strong> We obtain the answers by trial division. The factorizations are 39 = 3 · 13, 81 = 3<sup>4</sup>, 101 = 101 (prime), 143 = 11 · 13, 289 = 17<sup>2</sup>, and 899 = 29 · 31.

[原题](dm-4-3.md#b252)

<a id="b2"></a>

<strong>6.</strong> A 0 appears at the end of a number for every factor of 10 (= 2 · 5) the number has. Now 100! certainly has more factors of 2 than it has factors of 5, so the number of factors of 10 it has is the same as the number of factors of 5. Each of the twenty numbers 5, 10, 15,..., 100 contributes a factor of 5 to 100!, and in addition the four numbers 25, 50, 75, and 100 contribute one more factor of 5. Therefore there are 24 factors of 5 in 100!, so 100! ends in exactly 24 0’s.

[原题](dm-4-3.md#b260)

<a id="b3"></a>

<strong>8.</strong> The input is a positive integer n. We successively look for small factors d (starting with d = 2 and incrementing d once we know that d is no longer a factor of what remains), which will necessarily be prime. When we find a factor, we divide out by that factor and keep going. We will print the factors as we find them. (Alternatively, they could be stored in a list of some sort.) We stop when the remaining number is 1 (all factors have been found). The pseudocode below accomplishes this. Notice that we could be a little more sophisticated and use only prime trial divisors, but it hardly seems worth the effort, since it would take time to see which trial divisors are prime. Alternatively, we could handle d = 2 by itself and then loop through only odd values of d, starting at 3 and incrementing by 2.

[原题](dm-4-3.md#b262)

<a id="b4"></a>

```
procedure factorization(n : positive integer)
d := 2
while n > 1
    if n mod d = 0 then
        print d
        n := n/d
    else
        d := d + 1
```

<a id="b5"></a>

<strong>10.</strong> We first establish the identity in the hint. If we let y = x<sup>k</sup>, then the claimed identity is

[原题](dm-4-3.md#b264)

<a id="b6"></a>

$$
(y^{t} + 1) = (y + 1)(y^{t-1} - y^{t-2} + y^{t-3} - \cdot \cdot \cdot - y + 1) ,
$$

<a id="b7"></a>

which is easily seen to be true by multiplying out the right-hand side and noticing the “telescoping” that occurs. We want to show that m is a power of 2, i.e., that its only prime factor is 2. Suppose to the contrary that m has an odd prime factor t and write m = kt, where k is a positive integer. Letting x = 2 in the identity given in the hint, we have 2<sup>m</sup> + 1 = (2<sup>k</sup> + 1)(the other factor). Because 2<sup>k</sup> + 1 &gt; 1 and the prime 2<sup>m</sup> + 1 can have no proper factor greater than 1, we must have 2<sup>m</sup> + 1 = 2<sup>k</sup> + 1, so m = k and t = 1, contradicting the fact that t is prime. This completes the proof by contradiction.

<a id="b8"></a>

<strong>12.</strong> We follow the hint. There are n numbers in the sequence (n + 1)! + 2, (n + 1)! + 3, (n + 1)! + 4, . . ., (n + 1)! + (n + 1). The first of these is composite because it is divisible by 2; the second is composite because it is divisible by 3; the third is composite because it is divisible by 4;...; the last is composite because it is divisible by n + 1. This gives us the desired n consecutive composite integers.

[原题](dm-4-3.md#b266)

<a id="b9"></a>

<strong>14.</strong> We must find, by inspection with mental arithmetic, the greatest common divisors of the numbers from 1 to 11 with 12, and list those whose gcd is 1. These are 1, 5, 7, and 11. There are so few since 12 had many factors—in particular, both 2 and 3.

[原题](dm-4-3.md#b268)

<a id="b10"></a>

<strong>16.</strong> Since these numbers are small, the easiest approach is to find the prime factorization of each number and look for any common prime factors.

[原题](dm-4-3.md#b270)

<a id="b11"></a>

<strong>a)</strong> Since 21 = 3 · 7, 34 = 2 · 17, and 55 = 5 · 11, these are pairwise relatively prime.

<a id="b12"></a>

<strong>b)</strong> Since 85 = 5 · 17, these are not pairwise relatively prime.

<a id="b13"></a>

<strong>c)</strong> Since 25 = 5<sup>2</sup>, 41 is prime, 49 = 7<sup>2</sup>, and 64 = 2<sup>6</sup>, these are pairwise relatively prime.

<a id="b14"></a>

<strong>d)</strong> Since 17, 19, and 23 are prime and 18 = 2 · 3<sup>2</sup>, these are pairwise relatively prime.

<a id="b15"></a>

<strong>18. a)</strong> Since 6 = 1 + 2 + 3, and these three summands are the only proper divisors of 6, we conclude that 6 is perfect. Similarly 28 = 1 + 2 + 4 + 7 + 14.

[原题](dm-4-3.md#b280)

<a id="b16"></a>

<strong>b)</strong> We need to find all the proper divisors of 2<sup>p−1</sup>(2<sup>p</sup> − 1). Certainly all the numbers 1, 2, 4, 8, . . . , 2<sup>p−1</sup> are proper divisors, and their sum is 2<sup>p</sup> − 1 (this is a geometric series). Also each of these divisors times 2<sup>p</sup> − 1 is also a divisor, and all but the last is proper. Again adding up this geometric series we find a sum of (2<sup>p</sup> − 1)(2<sup>p−1</sup> − 1). There are no other other proper divisors. Therefore the sum of all the divisors is (2<sup>p</sup> − 1) + (2<sup>p</sup> − 1)(2<sup>p−1</sup> − 1) = (2<sup>p</sup> − 1)(1 + 2<sup>p−1</sup> − 1) = (2<sup>p</sup> − 1)2<sup>p−1</sup>, which is our original number. Therefore this number is perfect.

<a id="b17"></a>

<strong>20.</strong> We need to find a factor if there is one, or else check all possible prime divisors up to the square root of the given number to verify that there is no nontrivial divisor.

[原题](dm-4-3.md#b284)

<a id="b18"></a>

<strong>a)</strong> 2<sup>7</sup> − 1 = 127. Division by 2, 3, 5, 7, and 11 shows that these are not factors. Since $\sqrt {127}<13$, we are done; 127 is prime.

<a id="b19"></a>

<strong>b)</strong> 2<sup>9</sup> − 1 = 511 = 7 · 73, so this number is not prime.

<a id="b20"></a>

<strong>c)</strong> 2<sup>11</sup> − 1 = 2047 = 23 · 89, so this number is not prime.

<a id="b21"></a>

<strong>d)</strong> 2<sup>13</sup> − 1 = 8191. Division by 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, and 89 (phew!) shows that these are not factors. Since $\sqrt {8191}<97$, we are done; 8191 is prime.

<a id="b22"></a>

<strong>22.</strong> Certainly if n is prime, then all the integers from 1 to n − 1 are less than or equal to n and relatively prime to n, but no others are, so φ(n) = n − 1. Conversely, suppose that n is not prime. If n = 1, then we have φ(1) = 1 ≠ 1 − 1. If n &gt; 1, then n = ab with 1 &lt; a &lt; n and 1 &lt; b &lt; n. Note that neither a nor b is relatively prime to n. Therefore the number of positive integers less than or equal to n and relatively prime to n is at most n − 3 (since a, b, and n are not in this collection), so φ(n) ≠ n − 1.

[原题](dm-4-3.md#b294)

<a id="b23"></a>

<strong>24.</strong> We form the greatest common divisors by finding the minimum exponent for each prime factor.

[原题](dm-4-3.md#b296)

<a id="b24"></a>

<strong>a)</strong> 2<sup>2</sup> · 3<sup>3</sup> · 5<sup>2</sup> <strong>b)</strong> 2 · 3 · 11 <strong>c)</strong> 17 <strong>d)</strong> 1 <strong>e)</strong> 5 <strong>f)</strong> 2 · 3 · 5 · 7

<a id="b25"></a>

<strong>26.</strong> We form the least common multiples by finding the maximum exponent for each prime factor.

[原题](dm-4-3.md#b310)

<a id="b26"></a>

<strong>a)</strong>

$$
2^{5} \cdot 3^{3} \cdot 5^{5}
$$

<strong>b)</strong>

$$
2^{11} \cdot 3^{9} \cdot 5 \cdot 7 \cdot 11 \cdot 13 \cdot 17^{14}
$$

<strong>c)</strong>

$$
17^{17}
$$

<strong>d)</strong>

$$
2^{2} \cdot 5^{3} \cdot 7 \cdot 13
$$

<a id="b27"></a>

<strong>e)</strong> undefined (0 is not a positive integer) <strong>f)</strong> 2 · 3 · 5 · 7

<a id="b28"></a>

<strong>28.</strong> We have 1000 = 2<sup>3</sup> · 5<sup>3</sup> and 625 = 5<sup>4</sup>, so gcd(1000, 625) = 5<sup>3</sup> = 125, and lcm(1000, 625) = 2<sup>3</sup> · 5<sup>4</sup> = 5000. As expected, 125 · 5000 = 625000 = 1000 · 625.

[原题](dm-4-3.md#b312)

<a id="b29"></a>

<strong>30.</strong> By Exercise 31 we know that the product of the greatest common divisor and the least common multiple of two numbers is the product of the two numbers. Therefore the answer is (2<sup>7</sup>·3<sup>8</sup>·5<sup>2</sup>·7<sup>11</sup>)/(2<sup>3</sup>·3<sup>4</sup>·5) = 2<sup>4</sup>·3<sup>4</sup>·5·7<sup>11</sup>.

[原题](dm-4-3.md#b314)

<a id="b30"></a>

<strong>32.</strong> To apply the Euclidean algorithm, we divide the larger number by the smaller, replace the larger by the smaller and the smaller by the remainder of this division, and repeat this process until the remainder is 0. At that point, the smaller number is the greatest common divisor.

[原题](dm-4-3.md#b316)

<a id="b31"></a>

<strong>a)</strong>

$$
\gcd (1, 5) = \gcd (1, 0) = 1
$$

<strong>b)</strong>

$$
\gcd (100, 101) = \gcd (100, 1) = \gcd (1, 0) = 1
$$

<a id="b32"></a>

<strong>c)</strong>

$$
\gcd (123, 277) = \gcd (123, 31) = \gcd (31, 30) = \gcd (30, 1) = \gcd (1, 0) = 1
$$

<a id="b33"></a>

<strong>d)</strong>

$$
\gcd (1529, 14039) = \gcd (1529, 278) = \gcd (278, 139) = \gcd (139, 0) = 139
$$

<a id="b34"></a>

<strong>e)</strong>

$$
\gcd (1529, 14038) = \gcd (1529, 277) = \gcd (277, 144) = \gcd (144, 133) = \gcd (133, 11) = \gcd (11, 1) = \gcd (1, 0) = 1
$$

<a id="b35"></a>

<strong>f)</strong>

$$
\gcd (11111, 111111) = \gcd (11111, 1) = \gcd (1, 0) = 1
$$

<a id="b36"></a>

<strong>34.</strong> We need to divide successively by 34, 21, 13, 8, 5, 3, 2, and 1, so eight divisions are required.

[原题](dm-4-3.md#b330)

<a id="b37"></a>

<strong>36.</strong> The statement we are asked to prove involves the result of dividing 2<sup>a</sup> − 1 by 2<sup>b</sup> − 1. Let us actually carry out that division algebraically—long division of these expressions. The leading term in the quotient is 2<sup>a−b</sup> (as long as a ≥ b), with a remainder at that point of 2<sup>a−b</sup> − 1. If now a − b ≥ b then the next step in the long division produces the next summand in the quotient, 2<sup>a−2b</sup>, with a remainder at this stage of 2<sup>a−2b</sup> − 1. This process of long division continues until the remainder at some stage is less than the divisor, i.e., 2<sup>a−kb</sup> − 1 &lt; 2<sup>b</sup> − 1. But then the remainder is 2<sup>a−kb</sup> − 1, and clearly a − kb is exactly a <strong>mod</strong> b. This completes the proof.

[原题](dm-4-3.md#b332)

<a id="b38"></a>

<strong>38.</strong> By Exercise 37, 2<sup>a</sup> − 1 and 2<sup>b</sup> − 1 are relatively prime precisely when 2<sup>gcd(a,b)</sup> − 1 = 1, which happens if and only if gcd(a, b) = 1. Thus it is enough to check here that 35, 34, 33, 31, 29, and 23 are relatively prime. This is clear, since the prime factorizations are, respectively, 35, 2 · 17, 3 · 11, 31, 29, and 23.

[原题](dm-4-3.md#b334)

<a id="b39"></a>

<strong>40. a)</strong> In order to find the coefficients s and t such that 9s + 11t = gcd(9, 11), we carry out the steps of the Euclidean algorithm.

[原题](dm-4-3.md#b345)

<a id="b40"></a>

$$
11 = 9 + 2
$$



$$
9 = 4 \cdot 2 + 1
$$

<a id="b41"></a>

Then we work up from the bottom, expressing the greatest common divisor (which we have just seen to be 1) in terms of the numbers involved in the algorithm, namely 11, 9, and 2. In particular, the last equation tells us that 1 = 9−4·2, so that we have expressed the gcd as a linear combination of 9 and 2. But now the first equation tells us that 2 = 11 − 9; we plug this into our previous equation and obtain

<a id="b42"></a>

$$
1 = 9 - 4 \cdot (11 - 9) = 5 \cdot 9 - 4 \cdot 11 .
$$

<a id="b43"></a>

Thus we have expressed 1 as a linear combination (with integer coefficients) of 9 and 11, namely gcd(9, 11) = 5 · 9 − 4 · 11.

<a id="b44"></a>

<strong>b)</strong> Again, we carry out the Euclidean algorithm. Since 44 = 33 + 11, and 11 | 33, we know that gcd(33, 44) = 11. From the equation shown here, we can immediately write 11 = (−1) · 33 + 44.

<a id="b45"></a>

<strong>c)</strong> The calculation of the greatest common divisor takes several steps:

<a id="b46"></a>

$$
78 = 2 \cdot 35 + 8
$$



$$
35 = 4 \cdot 8 + 3
$$



$$
8 = 2 \cdot 3 + 2
$$



$$
3 = 2 + 1
$$

<a id="b47"></a>

Then we need to work our way back up, successively plugging in for the remainders determined in this calculation:

<a id="b48"></a>

$$
1 = 3 - 2
$$



$$
= 3 - (8 - 2 \cdot 3) = 3 \cdot 3 - 8
$$



$$
= 3 \cdot (35 - 4 \cdot 8) - 8 = 3 \cdot 35 - 13 \cdot 8
$$



$$
= 3 \cdot 35 - 13 \cdot (78 - 2 \cdot 35) = 29 \cdot 35 - 13 \cdot 78
$$

<a id="b49"></a>

<strong>d)</strong> Here are the two calculations—down to the gcd using the Euclidean algorithm, and then back up by substitution until we have expressed the gcd as the desired linear combination of the original numbers.

<a id="b50"></a>

$$
55 = 2 \cdot 21 + 13
$$



$$
21 = 13 + 8
$$



$$
13 = 8 + 5
$$



$$
8 = 5 + 3
$$



$$
5 = 3 + 2
$$



$$
3 = 2 + 1
$$

<a id="b51"></a>

Thus the greatest common divisor is 1.

<a id="b52"></a>

$$
1 = 3 - 2
$$



$$
= 3 - (5 - 3) = 2 \cdot 3 - 5
$$



$$
= 2 \cdot (8 - 5) - 5 = 2 \cdot 8 - 3 \cdot 5
$$



$$
= 2 \cdot 8 - 3 \cdot (13 - 8) = 5 \cdot 8 - 3 \cdot 13
$$



$$
= 5 \cdot (21 - 13) - 3 \cdot 13 = 5 \cdot 21 - 8 \cdot 13
$$



$$
= 5 \cdot 21 - 8 \cdot (55 - 2 \cdot 21) = 21 \cdot 21 - 8 \cdot 55
$$

<a id="b53"></a>

<strong>e)</strong> We compute the greatest common divisor in one step: 203 = 2 · 101 + 1. Therefore we have 1 = (−2) · 101 + 203.

<a id="b54"></a>

<strong>f)</strong> We compute the greatest common divisor using the Euclidean algorithm:

<a id="b55"></a>

$$
323 = 2 \cdot 124 + 75
$$



$$
124 = 75 + 49
$$



$$
75 = 49 + 26
$$



$$
49 = 26 + 23
$$



$$
26 = 23 + 3
$$



$$
23 = 7 \cdot 3 + 2
$$



$$
3 = 2 + 1
$$

<a id="b56"></a>

Thus the greatest common divisor is 1.

<a id="b57"></a>

$$
1 = 3 - 2
$$



$$
= 3 - (23 - 7 \cdot 3) = 8 \cdot 3 - 23
$$



$$
= 8 \cdot (26 - 23) - 23 = 8 \cdot 26 - 9 \cdot 23
$$



$$
= 8 \cdot 26 - 9 \cdot (49 - 26) = 17 \cdot 26 - 9 \cdot 49
$$



$$
= 17 \cdot (75 - 49) - 9 \cdot 49 = 17 \cdot 75 - 26 \cdot 49
$$



$$
= 17 \cdot 75 - 26 \cdot (124 - 75) = 43 \cdot 75 - 26 \cdot 124
$$



$$
= 43 \cdot (323 - 2 \cdot 124) - 26 \cdot 124 = 43 \cdot 323 - 112 \cdot 124
$$

<a id="b58"></a>

<strong>g)</strong> Here are the two calculations—down to the gcd using the Euclidean algorithm, and then back up by substitution until we have expressed the gcd as the desired linear combination of the original numbers.

<a id="b59"></a>

$$
2339 = 2002 + 337
$$



$$
2002 = 5 \cdot 337 + 317
$$



$$
337 = 317 + 20
$$



$$
317 = 15 \cdot 20 + 17
$$



$$
20 = 17 + 3
$$



$$
17 = 5 \cdot 3 + 2
$$



$$
3 = 2 + 1
$$

<a id="b60"></a>

Thus the greatest common divisor is 1.

<a id="b61"></a>

$$
1 = 3 - 2
$$



$$
= 3 - (17 - 5 \cdot 3) = 6 \cdot 3 - 17
$$



$$
= 6 \cdot (20 - 17) - 17 = 6 \cdot 20 - 7 \cdot 17
$$



$$
= 6 \cdot 20 - 7 \cdot (317 - 15 \cdot 20) = 111 \cdot 20 - 7 \cdot 317
$$



$$
= 111 \cdot (337 - 317) - 7 \cdot 317 = 111 \cdot 337 - 118 \cdot 317
$$



$$
= 111 \cdot 337 - 118 \cdot (2002 - 5 \cdot 337) = 701 \cdot 337 - 118 \cdot 2002
$$



$$
= 701 \cdot (2339 - 2002) - 118 \cdot 2002 = 701 \cdot 2339 - 819 \cdot 2002
$$

<a id="b62"></a>

<strong>h)</strong> The procedure is the same:

<a id="b63"></a>

$$
4669 = 3457 + 1212
$$



$$
3457 = 2 \cdot 1212 + 1033
$$



$$
1212 = 1033 + 179
$$



$$
1033 = 5 \cdot 179 + 138
$$



$$
179 = 138 + 41
$$



$$
138 = 3 \cdot 41 + 15
$$



$$
41 = 2 \cdot 15 + 11
$$



$$
15 = 11 + 4
$$



$$
11 = 2 \cdot 4 + 3
$$



$$
4 = 3 + 1
$$

<a id="b64"></a>

Thus the greatest common divisor is 1.

<a id="b65"></a>

$$
1 = 4 - 3
$$



$$
= 4 - (11 - 2 \cdot 4) = 3 \cdot 4 - 11
$$



$$
= 3 \cdot (15 - 11) - 11 = 3 \cdot 15 - 4 \cdot 11
$$



$$
= 3 \cdot 15 - 4 \cdot (41 - 2 \cdot 15) = 11 \cdot 15 - 4 \cdot 41
$$



$$
= 11 \cdot (138 - 3 \cdot 41) - 4 \cdot 41 = 11 \cdot 138 - 37 \cdot 41
$$



$$
= 11 \cdot 138 - 37 \cdot (179 - 138) = 48 \cdot 138 - 37 \cdot 179
$$



$$
= 48 \cdot (1033 - 5 \cdot 179) - 37 \cdot 179 = 48 \cdot 1033 - 277 \cdot 179
$$



$$
= 48 \cdot 1033 - 277 \cdot (1212 - 1033) = 325 \cdot 1033 - 277 \cdot 1212
$$



$$
= 325 \cdot (3457 - 2 \cdot 1212) - 277 \cdot 1212 = 325 \cdot 3457 - 927 \cdot 1212
$$



$$
= 325 \cdot 3457 - 927 \cdot (4669 - 3457) = 1252 \cdot 3457 - 927 \cdot 4669
$$

<a id="b66"></a>

<strong>i)</strong> The procedure is the same:

<a id="b67"></a>

$$
13422 = 10001 + 3421
$$



$$
10001 = 2 \cdot 3421 + 3159
$$



$$
3421 = 3159 + 262
$$



$$
3159 = 12 \cdot 262 + 15
$$



$$
262 = 17 \cdot 15 + 7
$$



$$
15 = 2 \cdot 7 + 1
$$

<a id="b68"></a>

Thus the greatest common divisor is 1.

<a id="b69"></a>

$$
1 = 15 - 2 \cdot 7
$$



$$
= 15 - 2 \cdot (262 - 17 \cdot 15) = 35 \cdot 15 - 2 \cdot 262
$$



$$
= 35 \cdot (3159 - 12 \cdot 262) - 2 \cdot 262 = 35 \cdot 3159 - 422 \cdot 262
$$



$$
= 35 \cdot 3159 - 422 \cdot (3421 - 3159) = 457 \cdot 3159 - 422 \cdot 3421
$$



$$
= 457 \cdot (10001 - 2 \cdot 3421) - 422 \cdot 3421 = 457 \cdot 10001 - 1336 \cdot 3421
$$



$$
= 457 \cdot 10001 - 1336 \cdot (13422 - 10001) = 1793 \cdot 10001 - 1336 \cdot 13422
$$

<a id="b70"></a>

<strong>42.</strong> We take a = 356 and b = 252 to avoid a needless first step. When we apply the Euclidean algorithm we obtain the following quotients and remainders: q<sub>1</sub> = 1, r<sub>2</sub> = 104, q<sub>2</sub> = 2, r<sub>3</sub> = 44, q<sub>3</sub> = 2, r<sub>4</sub> = 16, q<sub>4</sub> = 2, r<sub>5</sub> = 12, q<sub>5</sub> = 1, r<sub>6</sub> = 4, q<sub>6</sub> = 3. Note that n = 6. Thus we compute the successive s’s and t’s as follows, using the given recurrences:

[原题](dm-4-3.md#b356)

<a id="b71"></a>

|   |   |
| --- | --- |
| s<sub>2</sub> = s<sub>0</sub> − q<sub>1</sub>s<sub>1</sub> = 1 − 1 · 0 = 1, | t<sub>2</sub> = t<sub>0</sub> − q<sub>1</sub>t<sub>1</sub> = 0 − 1 · 1 = −1 |
| s<sub>3</sub> = s<sub>1</sub> − q<sub>2</sub>s<sub>2</sub> = 0 − 2 · 1 = −2, | t<sub>3</sub> = t<sub>1</sub> − q<sub>2</sub>t<sub>2</sub> = 1 − 2 · (−1) = 3 |
| s<sub>4</sub> = s<sub>2</sub> − q<sub>3</sub>s<sub>3</sub> = 1 − 2 · (−2) = 5, | t<sub>4</sub> = t<sub>2</sub> − q<sub>3</sub>t<sub>3</sub> = −1 − 2 · 3 = −7 |
| s<sub>5</sub> = s<sub>3</sub> − q<sub>4</sub>s<sub>4</sub> = −2 − 2 · 5 = −12, | t<sub>5</sub> = t<sub>3</sub> − q<sub>4</sub>t<sub>4</sub> = 3 − 2 · (−7) = 17 |
| s<sub>6</sub> = s<sub>4</sub> − q<sub>5</sub>s<sub>5</sub> = 5 − 1 · (−12) = 17, | t<sub>6</sub> = t<sub>4</sub> − q<sub>5</sub>t<sub>5</sub> = −7 − 1 · 17 = −24 |

<a id="b72"></a>

Thus we have s<sub>6</sub>a + t<sub>6</sub>b = 17 · 356 + (−24) · 252 = 4, which is gcd(356, 252).

<a id="b73"></a>

<strong>44.</strong> We take a = 100001 and b = 1001 to avoid a needless first step. When we apply the Euclidean algorithm we obtain the following quotients and remainders: q<sub>1</sub> = 99, r<sub>2</sub> = 902, q<sub>2</sub> = 1, r<sub>3</sub> = 99, q<sub>3</sub> = 9, r<sub>4</sub> = 11, q<sub>4</sub> = 9. Note that n = 4. Thus we compute the successive s’s and t’s as follows, using the given recurrences:

[原题](dm-4-3.md#b358)

<a id="b74"></a>

|   |   |
| --- | --- |
| s<sub>2</sub> = s<sub>0</sub> − q<sub>1</sub>s<sub>1</sub> = 1 − 99 · 0 = 1, | t<sub>2</sub> = t<sub>0</sub> − q<sub>1</sub>t<sub>1</sub> = 0 − 99 · 1 = −99 |
| s<sub>3</sub> = s<sub>1</sub> − q<sub>2</sub>s<sub>2</sub> = 0 − 1 · 1 = −1, | t<sub>3</sub> = t<sub>1</sub> − q<sub>2</sub>t<sub>2</sub> = 1 − 1 · (−99) = 100 |
| s<sub>4</sub> = s<sub>2</sub> − q<sub>3</sub>s<sub>3</sub> = 1 − 9 · (−1) = 10, | t<sub>4</sub> = t<sub>2</sub> − q<sub>3</sub>t<sub>3</sub> = −99 − 9 · 100 = −999 |

<a id="b75"></a>

Thus we have s<sub>4</sub>a + t<sub>4</sub>b = 10 · 100001 + (−999) · 1001 = 11, which is gcd(100001, 1001).

<a id="b76"></a>

<strong>46.</strong> The number of (positive) factors that a positive integer n has can be determined from the prime factorization of n. If we write this prime factorization as $n=p_1^{e_1}p_2^{e_2}\cdots p_r^{e_r}$, then there are (e<sub>1</sub> + 1)(e<sub>2</sub> + 1) · · · (e<sub>r</sub> + 1) different factors. This follows from the ideas in [Chapter 6](dm-6-intro.md). Specifically, in choosing a factor we can choose 0, 1, 2, . . . , e<sub>1</sub> of the p<sub>1</sub> factors, a total of e<sub>1</sub> + 1 choices; for each of these there are e<sub>2</sub> + 1 choices as to how many p<sub>2</sub> factors to include, and so on. If we don’t want to go through the analysis using the ideas given below, we could simply compute the number of factors for each n, starting at 1 (perhaps using a computer program), and thereby obtain the answers by “brute force.”

[原题](dm-4-3.md#b360)

<a id="b77"></a>

<strong>a)</strong> If an integer is to have exactly three different factors (we assume “positive factors” is intended here), then n must be the square of a prime number; that is the only way to make (e<sub>1</sub> + 1)(e<sub>2</sub> + 1) · · · (e<sub>r</sub> + 1) = 3. The smallest prime number is 2. So the smallest positive integer with exactly three factors is 2<sup>2</sup> = 4.

<a id="b78"></a>

<strong>b)</strong> This time we want (e<sub>1</sub> + 1)(e<sub>2</sub> + 1) · · · (e<sub>r</sub> + 1) = 4. We can do this with r = 1 and e<sub>1</sub> = 3, or with r = 2 and e<sub>1</sub> = e<sub>2</sub> = 1. The smallest numbers obtainable in these ways are 2<sup>3</sup> = 8 and 2 · 3 = 6, respectively. So the smallest number with four factors is 6.

<a id="b79"></a>

<strong>c)</strong> This time we want (e<sub>1</sub> + 1)(e<sub>2</sub> + 1) · · · (e<sub>r</sub> + 1) = 5. We can do this only with r = 1 and e<sub>1</sub> = 4, so the smallest such number is 2<sup>4</sup> = 16.

<a id="b80"></a>

<strong>d)</strong> This time we want (e<sub>1</sub> + 1)(e<sub>2</sub> + 1) · · · (e<sub>r</sub> + 1) = 6. We can do this with r = 1 and e<sub>1</sub> = 5, or with r = 2 and e<sub>1</sub> = 2 and e<sub>2</sub> = 1. The smallest numbers obtainable in these ways are 2<sup>5</sup> = 32 and 2<sup>2</sup> · 3 = 12, respectively. So the smallest number with six factors is 12.

<a id="b81"></a>

<strong>e)</strong> This time we want (e<sub>1</sub> + 1)(e<sub>2</sub> + 1) · · · (e<sub>r</sub> + 1) = 10. We can do this with r = 1 and e<sub>1</sub> = 9, or with r = 2 and e<sub>1</sub> = 4 and e<sub>2</sub> = 1. The smallest numbers obtainable in these ways are 2<sup>9</sup> = 512 and 2<sup>4</sup> · 3 = 48, respectively. So the smallest number with ten factors is 48.

<a id="b82"></a>

<strong>48.</strong> Obviously there are no definitive answers to these problems, but we present below a reasonable and satisfying rule for forming the sequence in each case.

[原题](dm-4-3.md#b373)

<a id="b83"></a>

<strong>a)</strong> All the entries are primes. In fact, the n<sup>th</sup> term is the smallest prime number greater than or equal to n.

<a id="b84"></a>

<strong>b)</strong> Here we see that the sequence jumps at the prime locations. We can state this succinctly by saying that the n<sup>th</sup> term is the number of prime numbers not exceeding n.

<a id="b85"></a>

<strong>c)</strong> There are 0s in the prime locations and 1s elsewhere. In other words, the n<sup>th</sup> term of the sequence is 0 if n is a prime number and 1 otherwise.

<a id="b86"></a>

<strong>d)</strong> This sequence is actually important in number theory. The n<sup>th</sup> term is −1 if n is prime, 0 if n has a repeated prime factor (for example, 12 = 2<sup>2</sup> · 3, so 2 is a repeated prime factor of 12 and therefore the twelfth term is 0), and 1 otherwise (if n is not prime but is square-free).

<a id="b87"></a>

<strong>e)</strong> The n<sup>th</sup> term is 0 if n has two or more distinct prime factors, and is 1 otherwise. In other words the n<sup>th</sup> term is 1 if n is a power of a prime number.

<a id="b88"></a>

<strong>f)</strong> The n<sup>th</sup> term is the square of the n<sup>th</sup> prime.

<a id="b89"></a>

<strong>50.</strong> From a ≡ b (mod m) we know that b = a + sm for some integer s. Now if d is a common divisor of a and m, then it divides the right-hand side of this equation, so it also divides b. We can rewrite the equation as a = b − sm, and then by similar reasoning, we see that every common divisor of b and m is also a divisor of a. This shows that the set of common divisors of a and m is equal to the set of common divisors of b and m, so certainly gcd(a, m) = gcd(b, m).

[原题](dm-4-3.md#b381)

<a id="b90"></a>

<strong>52.</strong> We compute the first several of these: 2 + 1 = 3 (which is prime), 2·3 + 1 = 7 (which is prime), 2·3·5 + 1 = 31 (which is prime), 2 · 3 · 5 · 7 + 1 = 211 (which is prime), 2 · 3 · 5 · 7 · 11 + 1 = 2311 (which is prime). However, 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509, so the conjecture is false. Notice, however, that the prime factors in this last case were necessarily different from the primes being multiplied.

[原题](dm-4-3.md#b383)

<a id="b91"></a>

<strong>54.</strong> Suppose by way of contradiction that q<sub>1</sub>, q<sub>2</sub>, . . . , q<sub>n</sub> are the only primes of the form 3k + 2. Notice that this list necessarily includes 2. Let Q = 3q<sub>1</sub>q<sub>2</sub> · · · q<sub>n</sub> − 1. Notice that neither 3 nor any prime of the form 3k + 2 is a factor of Q. But Q ≥ 3 · 2 − 1 = 5 &gt; 1, so it must have prime factors. Therefore all of its prime factors are of the form 3k + 1. However, the product of numbers of the form 3k + 1 is again of that form, because (3k + 1)(3l + 1) = 3(3kl + k + l) + 1. Patently Q is not of that form, and we have a contradiction, which completes the proof.

[原题](dm-4-3.md#b385)

<a id="b92"></a>

<strong>56.</strong> Define the function f as suggested from the positive rational numbers to the positive integers. This is a one-to-one function, because if we are given the value of f(p/q), we can immediately recover p and q uniquely by writing f(p/q) in base eleven and noting what appears to the left of the one and only A in the expansion and what appears to the right (and interpret these as numerals in base ten). Thus we have a one-to-one correspondence between the set of positive rational numbers and an infinite subset of the natural numbers, which is countable; therefore the set of positive rational numbers is countable.

[原题](dm-4-3.md#b387)
