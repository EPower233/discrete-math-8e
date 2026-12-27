# Supplementary Exercises for Chapter 4

原版第 24–27 页 · [中文](../zh/dm-sup-4-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> Each week consists of seven days. Therefore to find how many (whole) weeks there are in n days, we need to see how many 7’s there are in n. That is exactly what n <strong>div</strong> 7 tells us.

[原题](dm-4-review.md#b91)

<a id="b1"></a>

<strong>b)</strong> Each day consists of 24 hours. Therefore to find how many (whole) days there are in n hours, we need to see how many 24’s there are in n. That is exactly what n <strong>div</strong> 24 tells us.

<a id="b2"></a>

<strong>4.</strong> Let $q=\bigl\lceil \frac ad-\frac12\bigr\rceil$ and r = a−dq. Then we have forced a = dq +r, so it remains to prove that −d/2 &lt; r ≤ d/2. Now since $q-1<\frac ad-\frac12\le q$, we have (by multiplying through by d and adding $d/2)\quad dq-\frac d2<a\le dq+\frac d2$, so $-\frac d2<a-dq\le \frac d2$, as desired.

[原题](dm-4-review.md#b94)

<a id="b3"></a>

<strong>6.</strong> By [Exercise 44](dm-4-1.md#b242) in [Section 4.1](dm-4-1.md), the square of an integer is congruent to either 0 or 1 modulo 4, where obviously the odd integers have squares congruent to 1 modulo 4. The sum of two of these is therefore congruent to 2 modulo 4, so cannot be a square.

[原题](dm-4-review.md#b96)

<a id="b4"></a>

<strong>8.</strong> If there were integer solutions to this equation, then by definition we would have x<sup>2</sup> ≡ 2 (mod 5). However we easily compute (as in [Exercise 46](dm-4-1.md#b244) in [Section 4.1](dm-4-1.md)) that the square of an integer of the form 5k is congruent to 0 modulo 5; the square of an integer of the form 5k + 1 is congruent to 1 modulo 5; the square of an integer of the form 5k + 2 is congruent to 4 modulo 5; the square of an integer of the form 5k + 3 is congruent to 4 modulo 5; and the square of an integer of the form 5k + 4 is congruent to 1 modulo 5. This is a contradiction, so no solutions exist.

[原题](dm-4-review.md#b98)

<a id="b5"></a>

<strong>10.</strong> The number 3 plays the same role in base two that the number 11 plays in base ten (essentially because (11)<sub>2</sub> = 3). The divisibility test for 11 in base ten is that d<sub>n</sub>d<sub>n−1</sub> . . . d<sub>2</sub>d<sub>1</sub>d<sub>0</sub> is divisible by 11 if and only if the alternating sum d<sub>0</sub> − d<sub>1</sub> + d<sub>2</sub> − · · · + (−1)<sup>n</sup>d<sub>n</sub> is divisible by 11. The corresponding rule here is that (d<sub>n</sub>d<sub>n−1</sub> . . . d<sub>2</sub>d<sub>1</sub>d<sub>0</sub>)<sub>2</sub> is divisible by 3 if and only if the alternating sum d<sub>0</sub> −d<sub>1</sub> + d<sub>2</sub> −· · · + (−1)<sup>n</sup>d<sub>n</sub> is divisible by 3. For example, 27 = (11011)<sub>2</sub> is divisible by 3 because 1 − 1 + 0 − 1 + 1 = 0 is divisible by 3. The proof follows from the fact that 2<sup>n</sup> − 1 ≡ 0 (mod 3) if n is even and 2<sup>n</sup> + 1 ≡ 0 (mod 3) if n is odd. Thus we have

[原题](dm-4-review.md#b100)

<a id="b6"></a>

(d<sub>n</sub>d<sub>n−1</sub> . . . d<sub>2</sub>d<sub>1</sub>d<sub>0</sub>)<sub>2</sub> = d<sub>0</sub> + 2d<sub>1</sub> + 2<sup>2</sup>d<sub>2</sub> + 2<sup>3</sup>d<sub>3</sub> + · · · 2<sup>n</sup>d<sub>n</sub><br>= d<sub>0</sub> + (3k<sub>1</sub> − 1)d<sub>1</sub> + (3k<sub>2</sub> + 1)d<sub>2</sub> + (3k<sub>3</sub> − 1)d<sub>3</sub> + · · · + (3k<sub>n</sub> + (−1)<sup>n</sup>)d<sub>n</sub><br>= \[d<sub>0</sub> − d<sub>1</sub> + d<sub>2</sub> − · · · + (−1)<sup>n</sup>d<sub>n</sub>\] + \[3(k<sub>1</sub>d<sub>1</sub> + k<sub>2</sub>d<sub>2</sub> + k<sub>3</sub>d<sub>3</sub> + · · · + k<sub>n</sub>d<sub>n</sub>)\]

<a id="b7"></a>

for integers k<sub>1</sub> = 1, k<sub>2</sub> = 1, k<sub>3</sub> = 3, k<sub>4</sub> = 5, k<sub>5</sub> = 11, . . .. The second bracketed expression is always divisible by 3, so the entire number is divisible by 3 if and only if the alternating sum is.

<a id="b8"></a>

<strong>12.</strong> As we see from Exercise 11, at most n questions (guesses) are needed. Furthermore, at least this many yes/no questions are needed as well, since if we asked fewer questions, then by the pigeonhole principle, two numbers would produce the same set of answers and we would be unable to guess the number accurately. Thus the complexity is n questions. (The case n = 0 is not included, since in that case no questions are needed.) We are assuming throughout this exercise and the previous one that the inclusive sense of “between” was intended.

[原题](dm-4-review.md#b102)

<a id="b9"></a>

<strong>14.</strong> First note that since both a and b must be greater than 1, the sequences ⌊ka⌋ and ⌊kb⌋ do not list any positive integer twice. The issue is whether any positive integer is listed in both sequences, or whether some positive integer is omitted altogether. Let N(x, n) denote the number of positive integers in the set { ⌊kx⌋ | k is a positive integer } that are less than or equal to n. Then it is enough to prove that N(a, n) + N(b, n) = n for all positive integers n. (That way no positive integer could be left out or appear twice when we consider all the numbers ⌊ka⌋ and ⌊kb⌋.) Now N(a, n) is the number of positive integers k for which ⌊ka⌋ ≤ n, which is just the number of positive integers k for which ka &lt; n + 1, since a is irrational, and this is clearly ⌊(n + 1)/a⌋. We have a similar result for b. Let f(x) denote the fractional part of x (i.e., f(x) = x − ⌊x⌋). Then we have

[原题](dm-4-review.md#b104)

<a id="b10"></a>

$$
N(a,n)+N(b,n)=\left\lfloor\frac{n+1}a\right\rfloor+\left\lfloor\frac{n+1}b\right\rfloor=\frac{n+1}a-f\left(\frac{n+1}a\right)+\frac{n+1}b-f\left(\frac{n+1}b\right).
$$

<a id="b11"></a>

But the sum of the first and third terms of the right-hand side here is n + 1, since we are given that (1/a) + (1/b) = 1. The second and fourth terms are each fractions strictly between 0 and 1, and the entire expression is an integer, so they must sum to 1. Therefore the displayed value is n + 1 − 1 = n, as desired.

<a id="b12"></a>

<strong>16.</strong> The first few of these are Q<sub>1</sub> = 2, Q<sub>2</sub> = 3, Q<sub>3</sub> = 7, Q<sub>4</sub> = 25, and Q<sub>5</sub> = 121. Although the first three are prime, the next two are not. In fact, a CAS tells us that Q<sub>4</sub> through Q<sub>10</sub> = 3,628,801 = 11 · 329,891 are all not prime. The only other primes among the first 100 are Q<sub>11</sub>, Q<sub>27</sub>, Q<sub>37</sub>, Q<sub>41</sub>, Q<sub>73</sub>, and Q<sub>77</sub>.

[原题](dm-4-review.md#b106)

<a id="b13"></a>

<strong>18.</strong> We can give a nice proof by contraposition here, by showing that if n is not prime, then the sum of its divisors is not n + 1. There are two cases. If n = 1, then the sum of the divisors is 1 ≠ 1 + 1. Otherwise n is composite, so can be written as n = ab, where both a and b are divisors of n different from 1 and from n (although it might happen that a = b). Then n has at least the three distinct divisors 1, a, and n, and their sum is clearly not equal to n + 1. This completes the proof by contraposition. One should also observe that the converse of this statement is also true: if n is prime, then the sum of its divisors is n + 1 (since its only divisors are 1 and itself).

[原题](dm-4-review.md#b108)

<a id="b14"></a>

<strong>20.</strong> This question is asking for the smallest pair of primes that differ by 6. Looking at a table of primes tells us that these are 23 and 29, so the five smallest consecutive composite integers are 24, 25, 26, 27, and 28.

[原题](dm-4-review.md#b110)

<a id="b15"></a>

<strong>22.</strong> Using a computer algebra system, such as <em>Maple</em> with its ability to loop and its built-in primeness tester, is the only reasonable way to solve this problem. The answer is 7, 37, 67, 97, 127, 157 (i.e., the common difference is 30). The analogous question for seven primes has common difference 150. A search for a string of eight primes in arithmetic progression found one with starting value 17 and common difference 6930.

[原题](dm-4-review.md#b112)

<a id="b16"></a>

<strong>24.</strong> There is one 0 at the end of this number for every factor of 2 in all of the numbers from 1 to 100. We count them as follows. All the even numbers have a factor of 2, and there are 100/2 = 50 of these. All the multiples of 4 have another factor of 2, and there are 100/4 = 25 of these. All the multiples of 8 have another factor of 2, and there are ⌊100/8⌋ = 12 of these, and so on. Thus the answer is 50 + 25 + 12 + 6 + 3 + 1 = 97.

[原题](dm-4-review.md#b114)

<a id="b17"></a>

<strong>26.</strong> We need to divide successively by 233, 144, 89, 55, 34, 21, 13, 8, 5, 3, 2, and 1, a total of 12 divisions.

[原题](dm-4-review.md#b116)

<a id="b18"></a>

<strong>28. a)</strong> The first statement is clear. For the second, if a and b are both even, then certainly 2 is a factor of their greatest common divisor, and the complementary factor must be the greatest common divisor of the numbers obtained by dividing out this 2. For the third statement, if a is even and b is odd, then the factor of 2 in a will not appear in the greatest common divisor, so we can ignore it. Finally, the last statement follows from [Lemma 1](dm-4-3.md#b145) in [Section 4.3](dm-4-3.md), taking q = 1 (despite the notation, nothing in Lemma 1 required q to be the quotient).

[原题](dm-4-review.md#b118)

<a id="b19"></a>

<strong>b)</strong> All the steps involved in implementing part (a) as an algorithm require only comparisons, subtractions, and divisions of even numbers by 2. Since division by 2 is a shift of one bit to the right, only the operations mentioned here are used. (Note that the algorithm needs two more reductions: if a is odd and b is even, then gcd(a, b) = gcd(a, b/2), and if a &lt; b, then interchange a and b.)

<a id="b20"></a>

<strong>c)</strong> We show the operation of the algorithm as a string of equalities; each equation is one step.

<a id="b21"></a>

gcd(1202, 4848) = gcd(4848, 1202) = 2 gcd(2424, 601) = 2 gcd(1212, 601) = 2 gcd(606, 601)<br>= 2 gcd(303, 601) = 2 gcd(601, 303) = 2 gcd(298, 303) = 2 gcd(303, 298)<br>= 2 gcd(303, 149) = 2 gcd(154, 149) = 2 gcd(77, 149) = 2 gcd(149, 77)<br>= 2 gcd(72, 77) = 2 gcd(77, 72) = 2 gcd(77, 36) = 2 gcd(77, 18)<br>= 2 gcd(77, 9) = 2 gcd(68, 9) = 2 gcd(34, 9) = 2 gcd(17, 9)<br>= 2 gcd(8, 9) = 2 gcd(9, 8) = 2 gcd(9, 4) = 2 gcd(9, 2)<br>= 2 gcd(9, 1) = 2 gcd(8, 1) = 2 gcd(4, 1) = 2 gcd(2, 1)<br>= 2 gcd(1, 1) = 2

<a id="b22"></a>

<strong>30.</strong> Let’s try the strategy used in the proof of [Theorem 3](dm-4-3.md#b40) in [Section 4.3](dm-4-3.md). Suppose that p<sub>1</sub>, p<sub>2</sub>, . . . , p<sub>n</sub> are the only primes of the form 3k + 1. Notice that the product of primes of this form is again of this form, because (3k<sub>1</sub> + 1)(3k<sub>2</sub> + 1) = 9k<sub>1</sub>k<sub>2</sub> + 3k<sub>1</sub> + 3k<sub>2</sub> + 1 = 3(3k<sub>1</sub>k<sub>2</sub> + k<sub>1</sub> + k<sub>2</sub>) + 1. We could try looking at 3p<sub>1</sub>p<sub>2</sub> · · · p<sub>n</sub> + 1, which is again of this form. By the fundamental theorem of arithmetic, it has prime factors, and clearly no p<sub>i</sub> is a factor. Unfortunately, we cannot be guaranteed that any of its prime factors are of the form 3k + 1, because the product of two primes not of this form, namely of the form 3k + 2, is of the form 3k + 1; indeed, (3k<sub>1</sub> + 2)(3k<sub>2</sub> + 2) = 9k<sub>1</sub>k<sub>2</sub> + 6k<sub>1</sub> + 6k<sub>2</sub> + 4 = 3(3k<sub>1</sub>k<sub>2</sub> + 2k<sub>1</sub> + 2k<sub>2</sub> + 1) + 1. Thus the proof breaks down at this point.

[原题](dm-4-review.md#b122)

<a id="b23"></a>

<strong>32.</strong> We give a proof by contradiction. Suppose that $p>\sqrt [3]n$, where p is the smallest prime factor of n, but n/p is not prime and not equal to 1. Then p<sup>3</sup> &gt; n, so p<sup>2</sup> &gt; n/p. By our assumption, n/p = a · b, where a, b &gt; 1. Because a · b &lt; p<sup>2</sup>, at least one of a and b is less than p; assume without loss of generality that it is a. Then a is a divisor of n smaller than p, so any prime factor of a is a prime divisor of n smaller than p, in contradiction to our assumptions.

[原题](dm-4-review.md#b124)

<a id="b24"></a>

<strong>34.</strong> We need to arrange that every pair of the four numbers has a factor in common. There are six such pairs, so let us use the first six prime numbers as the common factors. Call the numbers a, b, c, and d. We will give a and b a common factor of 2; a and c a common factor of 3; a and d a common factor of 5; b and c a common factor of 7; b and d a common factor of 11; and c and d a common factor of 13. The simplest way to accomplish this is to let a = 2 · 3 · 5 = 30; b = 2 · 7 · 11 = 154; c = 3 · 7 · 13 = 273; and d = 5 · 11 · 13 = 715. The numbers are mutually relatively prime, since no number is a factor of all of them (indeed, each prime is a factor of only two of them). Many other examples are possible, of course.

[原题](dm-4-review.md#b131)

<a id="b25"></a>

<strong>36.</strong> If x ≡ 3 (mod 9), then x = 3 + 9t for some integer t. In particular this equation tells us that 3 | x. On the other hand the first congruence says that x = 2 + 6s = 2 + 3 · (2s) for some integer s, which implies that the remainder when x is divided by 3 is 2. Obviously these two conclusions are inconsistent, so there is no simultaneous solution to the two congruences.

[原题](dm-4-review.md#b133)

<a id="b26"></a>

<strong>38. a)</strong> There are two things to prove here. First suppose that gcd(m<sub>1</sub>, m<sub>2</sub>) | a<sub>1</sub>−a<sub>2</sub>; say a<sub>1</sub>−a<sub>2</sub> = k·gcd(m<sub>1</sub>, m<sub>2</sub>). By [Theorem 6](dm-4-3.md#b174) in [Section 4.3](dm-4-3.md), there are integers s and t such that gcd(m<sub>1</sub>, m<sub>2</sub>) = sm<sub>1</sub> + tm<sub>2</sub>. Multiplying both sides by k and substituting into our first equation we have a<sub>1</sub> − a<sub>2</sub> = ksm<sub>1</sub> + ktm<sub>2</sub>, which can be rewritten as a<sub>1</sub> − ksm<sub>1</sub> = a<sub>2</sub> + ktm<sub>2</sub>. This common value is clearly congruent to a<sub>1</sub> modulo m<sub>1</sub> and congruent to a<sub>2</sub> modulo m<sub>2</sub>, so it is a solution to the given system. Conversely, suppose that there is a solution x to the system. Then x = a<sub>1</sub> + sm<sub>1</sub> = a<sub>2</sub> + tm<sub>2</sub> for some integers s and t. This says that a<sub>1</sub> − a<sub>2</sub> = tm<sub>2</sub> − sm<sub>1</sub>. But gcd(m<sub>1</sub>, m<sub>2</sub>) divides both m<sub>1</sub> and m<sub>2</sub> and therefore divides the right-hand side of this last equation. Therefore it also divides the left-hand side, a<sub>1</sub> − a<sub>2</sub>, as desired.

[原题](dm-4-review.md#b135)

<a id="b27"></a>

<strong>b)</strong> We follow the idea sketched in [Exercises 29](dm-4-4.md#b197) and [30](dm-4-4.md#b198) of [Section 4.4](dm-4-4.md). First we show that if a ≡ b (mod m<sub>1</sub>) and a ≡ b (mod m<sub>2</sub>), then a ≡ b (mod lcm(m<sub>1</sub>, m<sub>2</sub>)). The first hypothesis says that m<sub>1</sub> | a − b; the second says that m<sub>2</sub> | a−b. Therefore a−b is a common multiple of m<sub>1</sub> and m<sub>2</sub>. If a−b were not also a multiple of lcm(m<sub>1</sub>, m<sub>2</sub>), then (a−b) <strong>mod</strong> lcm(m<sub>1</sub>, m<sub>2</sub>) would be a common multiple as well, contradicting the definition of lcm(m<sub>1</sub>, m<sub>2</sub>). Therefore a − b is a multiple of lcm(m<sub>1</sub>, m<sub>2</sub>), i.e., a ≡ b (mod lcm(m<sub>1</sub>, m<sub>2</sub>)). Now suppose that there were two solutions to the given system of congruences. By what we have just proved, since these two solutions are congruent modulo m<sub>1</sub> (since they are both congruent to a<sub>1</sub>) and congruent modulo m<sub>2</sub> (since they are both congruent to a<sub>2</sub>), they must be congruent to each other modulo lcm(m<sub>1</sub>, m<sub>2</sub>). That is precisely what we wanted to prove.

<a id="b28"></a>

<strong>40.</strong> Note that the prime factorization of 35 is 5·7. So it suffices to show that 5 | n<sup>12</sup>−1 and 7 | n<sup>12</sup>−1 for integers n relatively prime to 5 and 7. For such integers, Fermat’s little theorem tells us that n<sup>4</sup> ≡ 1 (mod 5) and n<sup>6</sup> ≡ 1 (mod 7). Then we have n<sup>12</sup>−1 ≡ (n<sup>4</sup>)<sup>3</sup>−1 ≡ 1<sup>3</sup>−1 = 0 (mod 5) and n<sup>12</sup>−1 ≡ (n<sup>6</sup>)<sup>2</sup>−1 ≡ 1<sup>2</sup>−1 = 0 (mod 7).

[原题](dm-4-review.md#b138)

<a id="b29"></a>

<strong>42.</strong> In each case we just compute (a<sub>1</sub> + a<sub>3</sub> + · · · + a<sub>13</sub>) + 3(a<sub>2</sub> + a<sub>4</sub> + · · · + a<sub>12</sub>) <strong>mod</strong> 10 to make sure that it equals 0.

[原题](dm-4-review.md#b141)

<a id="b30"></a>

<strong>a)</strong> (9 + 8 + 0 + 3 + 0 + 7 + 1) + 3(7 + 0 + 7 + 2 + 6 + 9) <strong>mod</strong> 10 = 1; invalid

<a id="b31"></a>

<strong>b)</strong> (9 + 8 + 4 + 4 + 4 + 2 + 1) + 3(7 + 0 + 5 + 2 + 5 + 1) <strong>mod</strong> 10 = 2; invalid

<a id="b32"></a>

<strong>c)</strong> (9 + 8 + 1 + 1 + 8 + 1 + 0) + 3(7 + 3 + 6 + 4 + 4 + 0) <strong>mod</strong> 10 = 0; valid

<a id="b33"></a>

<strong>d)</strong> (9 + 8 + 2 + 1 + 0 + 7 + 9) + 3(7 + 0 + 0 + 1 + 1 + 9) <strong>mod</strong> 10 = 0; valid

<a id="b34"></a>

<strong>44.</strong> If two digits in odd locations, or two digits in even locations, are transposed, then the sum is the same, so this error will not be detected.

[原题](dm-4-review.md#b147)

<a id="b35"></a>

<strong>46.</strong> Because 3, 7, and 1 are all relatively prime to 10, changing a single digit to a different value will change the sum modulo 10 and the congruence will no longer hold. Transposition errors involving just d<sub>1</sub>, d<sub>4</sub>, and d<sub>7</sub> (and similarly for transpositions within {d<sub>2</sub>, d<sub>5</sub>, d<sub>8</sub>} or within {d<sub>3</sub>, d<sub>6</sub>, d<sub>9</sub>}) clearly cannot be detected. If a transposition error occurs between two digits in different groups, it will be detected if the difference between the transposed values is not 5 but will not be detected if it is (i.e., transposing a 1 with a 6, or a 2 with a 7, and so on). To see why this is true in one case (the other cases are similar), suppose that d<sub>1</sub> = x and d<sub>2</sub> = y are interchanged. Then the sum is increased by 3(y − x) + 7(x − y) = 4(x − y). This will be 0 modulo 10 if and only if 4(x − y) is not a multiple of 10, which is equivalent to x − y not being a multiple of 5.

[原题](dm-4-review.md#b150)

<a id="b36"></a>

<strong>48. a)</strong> The seed is 23 (X); adding this mod 26 to the first character of the plaintext, 13 (N), gives 10, which is K. Therefore the first character of the ciphertext is K. The next character of the keystream is the aforementioned 13 (N); add this to O (14) to get 1 (B), so the next character of the ciphertext is B. We continue in this manner, producing the encrypted message KBK A LAL XBUQ XH RHGKLH.

[原题](dm-4-review.md#b153)

<a id="b37"></a>

<strong>b)</strong> Again the seed is 23 (X); adding this mod 26 to the first character of the plaintext, 13 (N), gives 10, which is K. Therefore the first character of the ciphertext is K. The next character of the keystream is the aforementioned K (10); add this to O (14) to get 24 (Y), so the next character of the ciphertext is Y. We continue in this manner, producing the encrypted message KYU CU NUY RZLP IW ZDFNQU.
