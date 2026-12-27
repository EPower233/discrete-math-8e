# Chapter 4 review and projects

原版第 348–353 页 · [中文](../zh/dm-4-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 4 章　关键术语和结论、复习题](../../references/dm.pdf#page=302)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong><em>a</em></strong> <strong>∣</strong> <strong><em>b</em></strong> <strong>(</strong><strong><em>a</em></strong> <strong>divides</strong> <strong><em>b</em></strong><strong>):</strong> there is an integer <em>c</em> such that <em>b</em> = <em>ac</em>

<a id="b3"></a>

<strong><em>a</em></strong> <strong>and</strong> <strong><em>b</em></strong> <strong>are congruent modulo</strong> <strong><em>m</em></strong><strong>:</strong> <strong><em>m</em></strong> <strong>divides</strong> <strong><em>a</em></strong> <strong>−</strong> <strong><em>b</em></strong>

<a id="b4"></a>

<strong>modular arithmetic:</strong> arithmetic done modulo an integer <em>m</em> ≥ 2

<a id="b5"></a>

<strong>prime:</strong> an integer greater than 1 with exactly two positive integer divisors

<a id="b6"></a>

<strong>composite:</strong> an integer greater than 1 that is not prime

<a id="b7"></a>

<strong>Mersenne prime:</strong> a prime of the form 2<sup><em>p</em></sup> − 1, where <em>p</em> is prime

<a id="b8"></a>

<strong>gcd(</strong><strong><em>a, b</em></strong><strong>) (greatest common divisor of</strong> <strong><em>a</em></strong> <strong>and</strong> <strong><em>b</em></strong><strong>):</strong> the largest integer that divides both <em>a</em> and <em>b</em>

<a id="b9"></a>

<strong>relatively prime integers:</strong> integers <em>a</em> and <em>b</em> such that gcd(<em>a, b</em>) = 1

<a id="b10"></a>

<strong>pairwise relatively prime integers:</strong> a set of integers with the property that every pair of these integers is relatively prime

<a id="b11"></a>

<strong>lcm(</strong><strong><em>a, b</em></strong><strong>) (least common multiple of</strong> <strong><em>a</em></strong> <strong>and</strong> <strong><em>b</em></strong><strong>):</strong> the smallest positive integer that is divisible by both <em>a</em> and <em>b</em>

<a id="b12"></a>

<strong><em>a</em></strong> <strong>mod</strong> <strong><em>b</em></strong><strong>:</strong> the remainder when the integer <em>a</em> is divided by the positive integer <em>b</em>

<a id="b13"></a>

<strong><em>a</em></strong> <strong>≡</strong> <strong><em>b</em></strong> <strong>(mod</strong> <strong><em>m</em></strong><strong>) (</strong><strong><em>a</em></strong> <strong>is congruent to</strong> <strong><em>b</em></strong> <strong>modulo</strong> <strong><em>m</em></strong><strong>):</strong> <em>a</em> − <em>b</em> is divisible by <em>m</em>

<a id="b14"></a>

<strong><em>n</em></strong> <strong>= (</strong><strong><em>a</em></strong><sub><strong><em>k</em></strong></sub><strong><em>a</em></strong><sub><strong><em>k</em></strong></sub><sub><strong>−1</strong></sub> <strong>…</strong> <strong><em>a</em></strong><sub><strong>1</strong></sub><strong><em>a</em></strong><sub><strong>0</strong></sub><strong>)</strong><sub><strong><em>b</em></strong></sub><strong>:</strong> the base <em>b</em> representation of <em>n</em>

<a id="b15"></a>

<strong>binary representation:</strong> the base 2 representation of an integer

<a id="b16"></a>

<strong>octal representation:</strong> the base 8 representation of an integer

<a id="b17"></a>

<strong>hexadecimal representation:</strong> the base 16 representation of an integer

<a id="b18"></a>

<strong>linear combination of</strong> <strong><em>a</em></strong> <strong>and</strong> <strong><em>b</em></strong> <strong>with integer coefficients:</strong> an expression of the form <em>sa</em> + <em>tb</em>, where <em>s</em> and <em>t</em> are integers

<a id="b19"></a>

<strong>Bézout coefficients of</strong> <strong><em>a</em></strong> <strong>and</strong> <strong><em>b</em></strong><strong>:</strong> integers <em>s</em> and <em>t</em> such that the <strong>Bézout identity</strong> <em>sa</em> + <em>tb</em> = gcd(<em>a, b</em>) holds

<a id="b20"></a>

<strong>inverse of</strong> <strong><em>a</em></strong> <strong>modulo</strong> <strong><em>m</em></strong><strong>:</strong> an integer $\overline{a}$ such that $\overline{a}a\equiv1\pmod{m}$

<a id="b21"></a>

<strong>linear congruence:</strong> a congruence of the form <em>ax</em> ≡ <em>b</em> (mod <em>m</em>), where <em>x</em> is an integer variable

<a id="b22"></a>

<strong>pseudoprime to the base</strong> <strong><em>b</em></strong><strong>:</strong> a composite integer <em>n</em> such that <em>b</em><sup><em>n</em></sup><sup>−1</sup> ≡ 1 (mod <em>n</em>)

<a id="b23"></a>

<strong>Carmichael number:</strong> a composite integer <em>n</em> such that <em>n</em> is a pseudoprime to the base <em>b</em> for all positive integers <em>b</em> with gcd(<em>b, n</em>) = 1

<a id="b24"></a>

<strong>primitive root of a prime</strong> <strong><em>p</em></strong><strong>:</strong> an integer <em>r</em> in <strong>Z</strong><sub><em>p</em></sub> such that every integer not divisible by <em>p</em> is congruent modulo <em>p</em> to a power of <em>r</em>

<a id="b25"></a>

<strong>discrete logarithm of</strong> <strong><em>a</em></strong> <strong>to the base</strong> <strong><em>r</em></strong> <strong>modulo</strong> <strong><em>p</em></strong><strong>:</strong> the integer <em>e</em> with 0 ≤ <em>e</em> ≤ <em>p</em> − 1 such that <em>r</em><sup><em>e</em></sup> ≡ <em>a</em> (mod <em>p</em>)

<a id="b26"></a>

<strong>encryption:</strong> the process of making a message secret

<a id="b27"></a>

<strong>decryption:</strong> the process of returning a secret message to its original form

<a id="b28"></a>

<strong>encryption key:</strong> a value that determines which of a family of encryption functions is to be used

<a id="b29"></a>

<strong>shift cipher:</strong> a cipher that encrypts the plaintext letter <em>p</em> as (<em>p</em> + <em>k</em>) <strong>mod</strong> <em>m</em> for an integer <em>k</em>

<a id="b30"></a>

<strong>affine cipher:</strong> a cipher that encrypts the plaintext letter <em>p</em> as (<em>ap</em> + <em>b</em>) <strong>mod</strong> <em>m</em> for integers <em>a</em> and <em>b</em> with gcd(<em>a,</em> 26) = 1

<a id="b31"></a>

<strong>character cipher:</strong> a cipher that encrypts characters one by one

<a id="b32"></a>

<strong>block cipher:</strong> a cipher that encrypts blocks of characters of a fixed size

<a id="b33"></a>

<strong>cryptanalysis:</strong> the process of recovering the plaintext from ciphertext without knowledge of the encryption method, or with knowledge of the encryption method, but not the key

<a id="b34"></a>

<strong>cryptosystem:</strong> a five-tuple $(\mathcal{P},\mathcal{C},\mathcal{K},\mathcal{E},\mathcal{D})$ where $\mathcal{P}$ is the set of plaintext messages, $\mathcal{C}$ is the set of ciphertext messages, $\mathcal{K}$ is the set of keys, $\mathcal{E}$ is the set of encryption functions, and $\mathcal{D}$ is the set of decryption functions

<a id="b35"></a>

<strong>private key encryption:</strong> encryption where both encryption keys and decryption keys must be kept secret

<a id="b36"></a>

<strong>public key encryption:</strong> encryption where encryption keys are public knowledge, but decryption keys are kept secret

<a id="b37"></a>

<strong>RSA cryptosystem:</strong> the cryptosystem where $\mathcal{P}$ and $\mathcal{C}$ are both $\mathbf{Z}_{26},\mathcal{K}$ is the set of pairs <em>k</em> = (<em>n, e</em>) where <em>n</em> = <em>pq</em> where <em>p</em> and <em>q</em> are large primes and <em>e</em> is a positive integer, <em>E</em><sub><em>k</em></sub>(<em>p</em>) = <em>p</em><sup><em>e</em></sup> <strong>mod</strong> <em>n</em>, and <em>D</em><sub><em>k</em></sub>(<em>c</em>) = <em>c</em><sup><em>d</em></sup> <strong>mod</strong> <em>n</em> where <em>d</em> is the inverse of <em>e</em> modulo (<em>p</em> − 1)(<em>q</em> − 1)

<a id="b38"></a>

<strong>key exchange protocol:</strong> a protocol used for two parties to generate a shared key

<a id="b39"></a>

<strong>digital signature:</strong> a method that a recipient can use to determine that the purported sender of a message actually sent the message

<a id="b40"></a>

<strong>fully homomorphic cryptosystem:</strong> a cryptosystem that allows arbitrary computations to be run on encrypted data so that the ouptut is the encryption of the unencrypted output of the unencrypted input

<a id="b41"></a>

<strong>RESULTS</strong>

<a id="b42"></a>

<strong>division algorithm:</strong> Let <em>a</em> and <em>d</em> be integers with <em>d</em> positive. Then there are unique integers <em>q</em> and <em>r</em> with 0 ≤ <em>r &lt; d</em> such that <em>a</em> = <em>dq</em> + <em>r</em>.

<a id="b43"></a>

Let <em>b</em> be an integer greater than 1. Then if <em>n</em> is a positive integer, it can be expressed uniquely in the form <em>n</em> = <em>a</em><sub><em>k</em></sub><em>b</em><sup><em>k</em></sup> + <em>a</em><sub><em>k</em></sub><sub>−1</sub><em>b</em><sup><em>k</em></sup><sup>−1</sup> + ⋯ + <em>a</em><sub>1</sub><em>b</em> + <em>a</em><sub>0</sub>.

<a id="b44"></a>

The algorithm for finding the base <em>b</em> expansion of an integer (see [Algorithm 1](dm-4-2.md#b56) in [Section 4.2](dm-4-2.md))

<a id="b45"></a>

The conventional algorithms for addition and multiplication of integers (given in [Section 4.2](dm-4-2.md))

<a id="b46"></a>

The fast modular exponentiation algorithm (see [Algorithm 5](dm-4-2.md#b134) in [Section 4.2](dm-4-2.md))

<a id="b47"></a>

<strong>Euclidean algorithm:</strong> for finding greatest common divisors by successively using the division algorithm (see [Algorithm 1](dm-4-3.md#b166) in [Section 4.3](dm-4-3.md))

<a id="b48"></a>

<strong>Bézout’s theorem:</strong> If <em>a</em> and <em>b</em> are positive integers, then gcd(<em>a, b</em>) is a linear combination of <em>a</em> and <em>b</em>.

<a id="b49"></a>

<strong>sieve of Eratosthenes:</strong> a procedure for finding all primes not exceeding a specified number <em>n</em>, described in [Section 4.3](dm-4-3.md)

<a id="b50"></a>

<strong>fundamental theorem of arithmetic:</strong> Every positive integer can be written uniquely as the product of primes, where the prime factors are written in order of increasing size.

<a id="b51"></a>

If <em>a</em> and <em>b</em> are positive integers, then <em>ab</em> = gcd(<em>a, b</em>)⋅ lcm(<em>a, b</em>).

<a id="b52"></a>

If <em>m</em> is a positive integer and gcd(<em>a, m</em>) = 1, then <em>a</em> has a unique inverse modulo <em>m</em>.

<a id="b53"></a>

<strong>Chinese remainder theorem:</strong> A system of linear congruences modulo pairwise relatively prime integers has a unique solution modulo the product of these moduli.

<a id="b54"></a>

<strong>Fermat’s little theorem:</strong> If <em>p</em> is prime and $p\nmid a$, then <em>a</em><sup><em>p</em></sup><sup>−1</sup> ≡ 1 (mod <em>p</em>).

<a id="b55"></a>

## Review Questions

<a id="b56"></a>

<strong>1.</strong> Find 210 <strong>div</strong> 17 and 210 <strong>mod</strong> 17.

<a id="b57"></a>

<strong>2. a)</strong> Define what it means for <em>a</em> and <em>b</em> to be congruent modulo 7.

<a id="b58"></a>

<strong>b)</strong> Which pairs of the integers −11, −8, −7, −1, 0, 3, and 17 are congruent modulo 7?

<a id="b59"></a>

<strong>c)</strong> Show that if <em>a</em> and <em>b</em> are congruent modulo 7, then 10<em>a</em> + 13 and −4<em>b</em> + 20 are also congruent modulo 7.

<a id="b60"></a>

<strong>3.</strong> Show that if <em>a</em> ≡ <em>b</em> (mod <em>m</em>) and <em>c</em> ≡ <em>d</em> (mod <em>m</em>), then <em>a</em> + <em>c</em> ≡ <em>b</em> + <em>d</em> (mod <em>m</em>).

<a id="b61"></a>

<strong>4.</strong> Describe a procedure for converting decimal (base 10) expansions of integers into hexadecimal expansions.

<a id="b62"></a>

<strong>5.</strong> Convert (1101 1001 0101 1011)<sub>2</sub> to octal and hexadecimal representations.

<a id="b63"></a>

<strong>6.</strong> Convert (7206)<sub>8</sub> and (A0EB)<sub>16</sub> to a binary representation.

<a id="b64"></a>

<strong>7.</strong> State the fundamental theorem of arithmetic.

<a id="b65"></a>

<strong>8. a)</strong> Describe a procedure for finding the prime factorization of an integer.

<a id="b66"></a>

<strong>b)</strong> Use this procedure to find the prime factorization of 80,707.

<a id="b67"></a>

<strong>9. a)</strong> Define the greatest common divisor of two integers.

<a id="b68"></a>

<strong>b)</strong> Describe at least three different ways to find the greatest common divisor of two integers. When does each method work best?

<a id="b69"></a>

<strong>c)</strong> Find the greatest common divisor of 1,234,567 and 7,654,321.

<a id="b70"></a>

<strong>d)</strong> Find the greatest common divisor of 2<sup>3</sup>3<sup>5</sup>5<sup>7</sup>7<sup>9</sup>11 and 2<sup>9</sup>3<sup>7</sup>5<sup>5</sup>7<sup>3</sup>13.

<a id="b71"></a>

<strong>10. a)</strong> How can you find a linear combination (with integer coefficients) of two integers that equals their greatest common divisor?

<a id="b72"></a>

<strong>b)</strong> Express gcd(84, 119) as a linear combination of 84 and 119.

<a id="b73"></a>

<strong>11. a)</strong> What does it mean for $\overline{a}$ to be an inverse of <em>a</em> modulo <em>m</em>?

<a id="b74"></a>

<strong>b)</strong> How can you find an inverse of <em>a</em> modulo <em>m</em> when <em>m</em> is a positive integer and gcd(<em>a, m</em>) = 1?

<a id="b75"></a>

<strong>c)</strong> Find an inverse of 7 modulo 19.

<a id="b76"></a>

<strong>12. a)</strong> How can an inverse of <em>a</em> modulo <em>m</em> be used to solve the congruence <em>ax</em> ≡ <em>b</em> (mod <em>m</em>) when gcd(<em>a, m</em>) = 1?

<a id="b77"></a>

<strong>b)</strong> Solve the linear congruence 7<em>x</em> ≡ 13 (mod 19).

<a id="b78"></a>

<strong>13. a)</strong> State the Chinese remainder theorem.

<a id="b79"></a>

<strong>b)</strong> Find the solutions to the system <em>x</em> ≡ 1 (mod 4), <em>x</em> ≡ 2 (mod 5), and <em>x</em> ≡ 3 (mod 7).

<a id="b80"></a>

<strong>14.</strong> Suppose that 2<sup><em>n</em></sup><sup>−1</sup> ≡ 1 (mod <em>n</em>). Is <em>n</em> necessarily prime?

<a id="b81"></a>

<strong>15.</strong> Use Fermat’s little theorem to evaluate 9<sup>200</sup> <strong>mod</strong> 19.

<a id="b82"></a>

<strong>16.</strong> Explain how the check digit is found for a 10-digit ISBN.

<a id="b83"></a>

<strong>17.</strong> Encrypt the message APPLES AND ORANGES using a shift cipher with key <em>k</em> = 13.

<a id="b84"></a>

<strong>18. a)</strong> What is the difference between a public key and a private key cryptosystem?

<a id="b85"></a>

<strong>b)</strong> Explain why using shift ciphers is a private key system.

<a id="b86"></a>

<strong>c)</strong> Explain why the RSA cryptosystem is a public key system.

<a id="b87"></a>

<strong>19.</strong> Explain how encryption and decryption are done in the RSA cryptosystem.

<a id="b88"></a>

<strong>20.</strong> Describe how two parties can share a secret key using the Diffie-Hellman key exchange protocol.

<a id="b89"></a>

## Supplementary Exercises

<a id="b90"></a>

<strong>1.</strong> The odometer on a car goes to up 100,000 miles. The present owner of a car bought it when the odometer read 43,179 miles. He now wants to sell it; when you examine the car for possible purchase, you notice that the odometer reads 89,697 miles. What can you conclude about how many miles he drove the car, assuming that the odometer always worked correctly?

[答案](dm-answers-4.md#b175)

<a id="b91"></a>

<strong>2. a)</strong> Explain why <em>n</em> <strong>div</strong> 7 equals the number of complete weeks in <em>n</em> days.

[题解](dm-sup-4-supp.md#b0)

<a id="b92"></a>

<strong>b)</strong> Explain why <em>n</em> <strong>div</strong> 24 equals the number of complete days in <em>n</em> hours.

<a id="b93"></a>

<strong>3.</strong> Find four numbers congruent to 5 modulo 17.

[答案](dm-answers-4.md#b176)

<a id="b94"></a>

<strong>4.</strong> Show that if <em>a</em> and <em>d</em> are positive integers, then there are integers <em>q</em> and <em>r</em> such that <em>a</em> = <em>dq</em> + <em>r</em>, where −<em>d</em>∕2 <em>&lt; r</em> ≤ <em>d</em>∕2.

[题解](dm-sup-4-supp.md#b2)

<a id="b95"></a>

<strong>∗5.</strong> Show that if <em>ac</em> ≡ <em>bc</em> (mod <em>m</em>), where <em>a, b, c</em><em>,</em> and <em>m</em> are integers with <em>m &gt;</em> 2, and <em>d</em> = gcd(<em>m, c</em>), then <em>a</em> ≡ <em>b</em> (mod <em>m</em>∕<em>d</em>).

[答案](dm-answers-4.md#b177)

<a id="b96"></a>

<strong>6.</strong> Show that the sum of the squares of two odd integers cannot be the square of an integer.

[题解](dm-sup-4-supp.md#b3)

<a id="b97"></a>

<strong>7.</strong> Show that if <em>n</em><sup>2</sup> + 1 is a perfect square, where <em>n</em> is an integer, then <em>n</em> is even.

[答案](dm-answers-4.md#b178)

<a id="b98"></a>

<strong>8.</strong> Prove that there are no solutions in integers <em>x</em> and <em>y</em> to the equation <em>x</em><sup>2</sup> − 5<em>y</em><sup>2</sup> = 2. \[<em>Hint:</em> Consider this equation modulo 5.\]

[题解](dm-sup-4-supp.md#b4)

<a id="b99"></a>

<strong>9.</strong> Develop a test for divisibility of a positive integer <em>n</em> by 8 based on the binary expansion of <em>n</em>.

[答案](dm-answers-4.md#b179)

<a id="b100"></a>

<strong>10.</strong> Develop a test for divisibility of a positive integer <em>n</em> by 3 based on the binary expansion of <em>n</em>.

[题解](dm-sup-4-supp.md#b5)

<a id="b101"></a>

<strong>11.</strong> Devise an algorithm for guessing a number between 1 and 2<sup><em>n</em></sup> − 1 by successively guessing each bit in its binary expansion.

[答案](dm-answers-4.md#b180)

<a id="b102"></a>

<strong>12.</strong> Determine the complexity, in terms of the number of guesses, needed to determine a number between 1 and 2<sup><em>n</em></sup> − 1 by successively guessing the bits in its binary expansion.

[题解](dm-sup-4-supp.md#b8)

<a id="b103"></a>

<strong>13.</strong> Show that an integer is divisible by 9 if and only if the sum of its decimal digits is divisible by 9.

[答案](dm-answers-4.md#b181)

<a id="b104"></a>

<strong>∗∗14.</strong> Show that if <em>a</em> and <em>b</em> are positive irrational numbers such that 1∕<em>a</em> + 1∕<em>b</em> = 1, then every positive integer can be uniquely expressed as either ⌊<em>ka</em>⌋ or ⌊<em>kb</em>⌋ for some positive integer <em>k</em>.

[题解](dm-sup-4-supp.md#b9)

<a id="b105"></a>

<strong>15.</strong> Prove there are infinitely many primes by showing that <em>Q</em><sub><em>n</em></sub> = <em>n</em>! + 1 must have a prime factor greater than <em>n</em> whenever <em>n</em> is a positive integer.

[答案](dm-answers-4.md#b182)

<a id="b106"></a>

<strong>16.</strong> Find a positive integer <em>n</em> for which <em>Q</em><sub><em>n</em></sub> = <em>n</em>! + 1 is not prime.

[题解](dm-sup-4-supp.md#b12)

<a id="b107"></a>

<strong>17.</strong> Use Dirichlet’s theorem, which states there are infinitely many primes in every arithmetic progression <em>ak</em> + <em>b</em> where gcd(<em>a, b</em>) = 1, to show that there are infinitely many primes that have a decimal expansion ending with a 1.

[答案](dm-answers-4.md#b183)

<a id="b108"></a>

<strong>18.</strong> Prove that if <em>n</em> is a positive integer such that the sum of the divisors of <em>n</em> is <em>n</em> + 1, then <em>n</em> is prime.

[题解](dm-sup-4-supp.md#b13)

<a id="b109"></a>

<strong>∗19.</strong> Show that every integer greater than 11 is the sum of two composite integers.

[答案](dm-answers-4.md#b184)

<a id="b110"></a>

<strong>20.</strong> Find the five smallest consecutive composite integers.

[题解](dm-sup-4-supp.md#b14)

<a id="b111"></a>

<strong>21.</strong> Show that Goldbach’s conjecture, which states that every even integer greater than 2 is the sum of two primes, is equivalent to the statement that every integer greater than 5 is the sum of three primes.

[答案](dm-answers-4.md#b185)

<a id="b112"></a>

<strong>22.</strong> Find an arithmetic progression of length six beginning with 7 that contains only primes.

[题解](dm-sup-4-supp.md#b15)

<a id="b113"></a>

<strong>∗23.</strong> Prove that if <em>f</em> (<em>x</em>) is a nonconstant polynomial with integer coefficients, then there is an integer <em>y</em> such that <em>f</em> (<em>y</em>) is composite. \[<em>Hint:</em> Assume that <em>f</em> (<em>x</em><sub>0</sub>) = <em>p</em> is prime. Show that <em>p</em> divides <em>f</em> (<em>x</em><sub>0</sub> + <em>kp</em>) for all integers <em>k</em>. Obtain a contradiction of the fact that a polynomial of degree <em>n</em>, where <em>n &gt;</em> 1, takes on each value at most <em>n</em> times.\]

[答案](dm-answers-4.md#b186)

<a id="b114"></a>

<strong>∗24.</strong> How many zeros are at the end of the binary expansion of (100<sub>10</sub>)!?

[题解](dm-sup-4-supp.md#b16)

<a id="b115"></a>

<strong>25.</strong> Use the Euclidean algorithm to find the greatest common divisor of 10,223 and 33,341.

[答案](dm-answers-4.md#b187)

<a id="b116"></a>

<strong>26.</strong> How many divisions are required to find gcd(144, 233) using the Euclidean algorithm?

[题解](dm-sup-4-supp.md#b17)

<a id="b117"></a>

<strong>27.</strong> Find gcd(2<em>n</em> + 1, 3<em>n</em> + 2), where <em>n</em> is a positive integer. \[<em>Hint:</em> Use the Euclidean algorithm.\]

[答案](dm-answers-4.md#b188)

<a id="b118"></a>

<strong>28. a)</strong> Show that if <em>a</em> and <em>b</em> are positive integers with <em>a</em> ≥ <em>b</em>, then gcd(<em>a, b</em>) = <em>a</em> if <em>a</em> = <em>b</em>, gcd(<em>a, b</em>) = 2 gcd(<em>a</em>∕2<em>, b</em>∕2) if <em>a</em> and <em>b</em> are even, gcd(<em>a, b</em>) = gcd(<em>a</em>∕2<em>, b</em>) if <em>a</em> is even and <em>b</em> is odd, and gcd(<em>a, b</em>) = gcd(<em>a</em> − <em>b, b</em>) if both <em>a</em> and <em>b</em> are odd.

[题解](dm-sup-4-supp.md#b18)

<a id="b119"></a>

<strong>b)</strong> Explain how to use part (a) to construct an algorithm for computing the greatest common divisor of two positive integers that uses only comparisons, subtractions, and shifts of binary expansions, without using any divisions.

<a id="b120"></a>

<strong>c)</strong> Find gcd(1202, 4848) using this algorithm.

<a id="b121"></a>

<strong>29.</strong> Adapt the proof that there are infinitely many primes ([Theorem 3](dm-4-3.md#b40) in [Section 4.3](dm-4-3.md)) to show that there are infinitely many primes in the arithmetic progression 6<em>k</em> + 5, <em>k</em> = 1, 2, ….

[答案](dm-answers-4.md#b189)

<a id="b122"></a>

<strong>30.</strong> Explain why you cannot directly adapt the proof that there are infinitely many primes ([Theorem 3](dm-4-3.md#b40) in [Section 4.3](dm-4-3.md)) to show that there are infinitely many primes in the arithmetic progression 3<em>k</em> + 1, <em>k</em> = 1, 2, ….

[题解](dm-sup-4-supp.md#b22)

<a id="b123"></a>

<strong>31.</strong> Explain why you cannot directly adapt the proof that there are infinitely many primes ([Theorem 3](dm-4-3.md#b40) in [Section 4.3](dm-4-3.md)) to show that there are infinitely many primes in the arithmetic progression 4<em>k</em> + 1, <em>k</em> = 1, 2, ….

[答案](dm-answers-4.md#b190)

<a id="b124"></a>

<strong>32.</strong> Show that if the smallest prime factor <em>p</em> of the positive integer <em>n</em> is larger than $\sqrt[3]{n}$, then <em>n</em>∕<em>p</em> is prime or equal to 1.

[题解](dm-sup-4-supp.md#b23)

<a id="b125"></a>

A set of integers is called <strong>mutually relatively prime</strong> if the greatest common divisor of these integers is 1.

<a id="b126"></a>

<strong>33.</strong> Determine whether the integers in each of these sets are mutually relatively prime.

[答案](dm-answers-4.md#b191)

<a id="b127"></a>

<strong>a)</strong> 8, 10, 12

<a id="b128"></a>

<strong>b)</strong> 12, 15, 25

<a id="b129"></a>

<strong>c)</strong> 15, 21, 28

<a id="b130"></a>

<strong>d)</strong> 21, 24, 28, 32

<a id="b131"></a>

<strong>34.</strong> Find a set of four mutually relatively prime integers such that no two of them are relatively prime.

[题解](dm-sup-4-supp.md#b24)

<a id="b132"></a>

<strong>∗35.</strong> For which positive integers <em>n</em> is <em>n</em><sup>4</sup> + 4<sup><em>n</em></sup> prime?

[答案](dm-answers-4.md#b192)

<a id="b133"></a>

<strong>36.</strong> Show that the system of congruences <em>x</em> ≡ 2 (mod 6) and <em>x</em> ≡ 3 (mod 9) has no solutions.

[题解](dm-sup-4-supp.md#b25)

<a id="b134"></a>

<strong>37.</strong> Find all solutions of the system of congruences <em>x</em> ≡ 4 (mod 6) and <em>x</em> ≡ 13 (mod 15).

[答案](dm-answers-4.md#b193)

<a id="b135"></a>

<strong>∗38. a)</strong> Show that the system of congruences <em>x</em> ≡ <em>a</em><sub>1</sub>(mod <em>m</em><sub>1</sub>) and <em>x</em> ≡ <em>a</em><sub>2</sub> (mod <em>m</em><sub>2</sub>), where <em>a</em><sub>1</sub><em>, a</em><sub>2</sub><em>, m</em><sub>1</sub><em>,</em> and <em>m</em><sub>2</sub> are integers with <em>m</em><sub>1</sub> <em>&gt;</em> 0 and <em>m</em><sub>2</sub> <em>&gt;</em> 0, has a solution if and only if gcd(<em>m</em><sub>1</sub><em>, m</em><sub>2</sub>) ∣ <em>a</em><sub>1</sub> − <em>a</em><sub>2</sub>.

[题解](dm-sup-4-supp.md#b26)

<a id="b136"></a>

<strong>b)</strong> Show that if the system in part (a) has a solution, then it is unique modulo lcm(<em>m</em><sub>1</sub><em>, m</em><sub>2</sub>).

<a id="b137"></a>

<strong>39.</strong> Prove that 30 divides <em>n</em><sup>9</sup> − <em>n</em> for every nonnegative integer <em>n</em>.

[答案](dm-answers-4.md#b194)

<a id="b138"></a>

<strong>40.</strong> Prove that <em>n</em><sup>12</sup> − 1 is divisible by 35 for every integer <em>n</em> for which gcd(<em>n,</em> 35) = 1.

[题解](dm-sup-4-supp.md#b28)

<a id="b139"></a>

<strong>41.</strong> Show that if <em>p</em> and <em>q</em> are distinct prime numbers, then <em>p</em><sup><em>q</em></sup><sup>−1</sup> + <em>q</em><sup><em>p</em></sup><sup>−1</sup> ≡ 1 (mod <em>pq</em>).

[答案](dm-answers-4.md#b195)

<a id="b140"></a>

The check digit <em>a</em><sub>13</sub> for an ISBN-13 with initial digits <em>a</em><sub>1</sub><em>a</em><sub>2</sub> … <em>a</em><sub>12</sub> is determined by the congruence (<em>a</em><sub>1</sub> + <em>a</em><sub>3</sub> + ⋯ + <em>a</em><sub>13</sub>) + 3(<em>a</em><sub>2</sub> + <em>a</em><sub>4</sub> + ⋯ + <em>a</em><sub>12</sub>) ≡ 0 (mod 10).

<a id="b141"></a>

<strong>42.</strong> Determine whether each of these 13-digit numbers is a valid ISBN-13.

[题解](dm-sup-4-supp.md#b29)

<a id="b142"></a>

<strong>a)</strong> 978-0-073-20679-1

<a id="b143"></a>

<strong>b)</strong> 978-0-45424-521-1

<a id="b144"></a>

<strong>c)</strong> 978-3-16-148410-0

<a id="b145"></a>

<strong>d)</strong> 978-0-201-10179-9

<a id="b146"></a>

<strong>43.</strong> Show that the check digit of an ISBN-13 can always detect a single error.

[答案](dm-answers-4.md#b196)

<a id="b147"></a>

<strong>44.</strong> Show that there are transpositions of two digits that are not detected by an ISBN-13.

[题解](dm-sup-4-supp.md#b34)

<a id="b148"></a>

A <strong>routing transit number (RTN)</strong> is a bank code used in the United States which appears on the bottom of checks. The most common form of an RTN has nine digits, where the last digit is a check digit. If <em>d</em><sub>1</sub><em>d</em><sub>2</sub> … <em>d</em><sub>9</sub> is a valid RTN, the congruence 3(<em>d</em><sub>1</sub> + <em>d</em><sub>4</sub> + <em>d</em><sub>7</sub>) + 7(<em>d</em><sub>2</sub> + <em>d</em><sub>5</sub> + <em>d</em><sub>8</sub>) + (<em>d</em><sub>3</sub> + <em>d</em><sub>6</sub> + <em>d</em><sub>9</sub>) ≡ 0 (mod 10) must hold.

<a id="b149"></a>

<strong>45.</strong> Show that if <em>d</em><sub>1</sub><em>d</em><sub>2</sub> … <em>d</em><sub>9</sub> is a valid RTN, then <em>d</em><sub>9</sub> = 7(<em>d</em><sub>1</sub> + <em>d</em><sub>4</sub> + <em>d</em><sub>7</sub>) + 3(<em>d</em><sub>2</sub> + <em>d</em><sub>5</sub> + <em>d</em><sub>8</sub>) + 9(<em>d</em><sub>3</sub> + <em>d</em><sub>6</sub>) <strong>mod</strong>10. Furthermore, use this formula to find the check digit that follows the eight digits 11100002 in a valid RTN.

[答案](dm-answers-4.md#b197)

<a id="b150"></a>

<strong>46.</strong> Show that the check digit of an RTN can detect all single errors and determine which transposition errors an RTN check digit can catch and which ones it cannot catch.

[题解](dm-sup-4-supp.md#b35)

<a id="b151"></a>

<strong>47.</strong> The encrypted version of a message is LJMKG MGMXF QEXMW. If it was encrypted using the affine cipher <em>f</em> (<em>p</em>) = (7<em>p</em> + 10) <strong>mod</strong> 26, what was the original message?

[答案](dm-answers-4.md#b198)

<a id="b152"></a>

<strong>Autokey ciphers</strong> are ciphers where the <em>n</em>th letter of the plaintext is shifted by the numerical equivalent of the <em>n</em>th letter of a keystream. The keystream begins with a seed letter; its subsequent letters are constructed using either the plaintext or the ciphertext. When the plaintext is used, each character of the keystream, after the first, is the previous letter of the plaintext. When the ciphertext is used, each subsequent character of the keystream, after the first, is the previous letter of the ciphertext computed so far. In both cases, plaintext letters are encrypted by shifting each character by the numerical equivalent of the corresponding keystream letter.

<a id="b153"></a>

<strong>48.</strong> Use the autokey cipher to encrypt the message NOW IS THE TIME TO DECIDE (ignoring spaces) using

[题解](dm-sup-4-supp.md#b36)

<a id="b154"></a>

<strong>a)</strong> the keystream with seed X followed by letters of the plaintext.

<a id="b155"></a>

<strong>b)</strong> the keystream with seed X followed by letters of the ciphertext.

<a id="b156"></a>

<strong>49.</strong> Use the autokey cipher to encrypt the message THE DREAM OF REASON (ignoring spaces) using

[答案](dm-answers-4.md#b199)

<a id="b157"></a>

<strong>a)</strong> the keystream with seed X followed by letters of the plaintext.

<a id="b158"></a>

<strong>b)</strong> the keystream with seed X followed by letters of the ciphertext.

<a id="b159"></a>

## Computer Projects

<a id="b160"></a>

> <strong>Write programs with these inputs and outputs.</strong>

<a id="b161"></a>

<strong>1.</strong> Given integers <em>n</em> and <em>b</em>, each greater than 1, find the base <em>b</em> expansion of this integer.

<a id="b162"></a>

<strong>2.</strong> Given the positive integers <em>a, b</em>, and <em>m</em> with <em>m &gt;</em> 1, find <em>a</em><sup><em>b</em></sup> <strong>mod</strong> <em>m</em>.

<a id="b163"></a>

<strong>3.</strong> Given a positive integer, find the Cantor expansion of this integer (see the preamble to [Exercise 54](dm-4-2.md#b268) of [Section 4.2](dm-4-2.md)).

<a id="b164"></a>

<strong>4.</strong> Given a positive integer, determine whether it is prime using trial division.

<a id="b165"></a>

<strong>5.</strong> Given a positive integer, find the prime factorization of this integer.

<a id="b166"></a>

<strong>6.</strong> Given two positive integers, find their greatest common divisor using the Euclidean algorithm.

<a id="b167"></a>

<strong>7.</strong> Given two positive integers, find their least common multiple.

<a id="b168"></a>

<strong>8.</strong> Given positive integers <em>a</em> and <em>b</em>, find Bézout coefficients <em>s</em> and <em>t</em> of <em>a</em> and <em>b</em>.

<a id="b169"></a>

<strong>9.</strong> Given relatively prime positive integers <em>a</em> and <em>b</em>, find an inverse of <em>a</em> modulo <em>b</em>.

<a id="b170"></a>

<strong>10.</strong> Given <em>n</em> linear congruences modulo pairwise relatively prime moduli, find the simultaneous solution of these congruences modulo the product of these moduli.

<a id="b171"></a>

<strong>11.</strong> Given a positive integer <em>N</em>, a modulus <em>m</em>, a multiplier <em>a</em>, an increment <em>c</em>, and a seed <em>x</em><sub>0</sub>, where 0 ≤ <em>a &lt; m</em>, 0 ≤ <em>c &lt;</em> <em>m</em>, and 0 ≤ <em>x</em><sub>0</sub> <em>&lt; m</em>, generate the sequence of <em>N</em> pseudorandom numbers using the linear congruential generator <em>x</em><sub><em>n</em></sub><sub>+1</sub> = (<em>ax</em><sub><em>n</em></sub> + <em>c</em>) <strong>mod</strong> <em>m</em>.

<a id="b172"></a>

<strong>12.</strong> Given a set of identification numbers, use a hash function to assign them to memory locations where there are <em>k</em> memory locations.

<a id="b173"></a>

<strong>13.</strong> Compute the check digit when given the first nine digits of an ISBN-10.

<a id="b174"></a>

<strong>14.</strong> Given a message and a positive integer <em>k</em> less than 26, encrypt this message using the shift cipher with key <em>k</em>; and given a message encrypted using a shift cipher with key <em>k</em>, decrypt this message.

<a id="b175"></a>

<strong>15.</strong> Given a message and positive integers <em>a</em> and <em>b</em> less than 26 with gcd(<em>a,</em> 26), encrypt this message using an affine cipher with key (<em>a, b</em>); and given a message encrypted using the affine cipher with key (<em>a, b</em>), decrypt this message, by first finding the decryption key and then applying the appropriate decryption transformation.

<a id="b176"></a>

<strong>16.</strong> Find the original plaintext message from the ciphertext message produced by encrypting the plaintext message using a shift cipher. Do this using a frequency count of letters in the ciphertext.

<a id="b177"></a>

<strong>∗17.</strong> Construct a valid RSA encryption key by finding two primes <em>p</em> and <em>q</em> with 200 digits each and an integer <em>e &gt;</em> 1 relatively prime to (<em>p</em> − 1)(<em>q</em> − 1).

<a id="b178"></a>

<strong>18.</strong> Given a message and an integer <em>n</em> = <em>pq</em> where <em>p</em> and <em>q</em> are odd primes and an integer <em>e &gt;</em> 1 relatively prime to (<em>p</em> − 1)(<em>q</em> − 1), encrypt the message using the RSA cryptosystem with key (<em>n, e</em>).

<a id="b179"></a>

<strong>19.</strong> Given a valid RSA key (<em>n, e</em>), and the primes <em>p</em> and <em>q</em> with <em>n</em> = <em>pq</em>, find the associated decryption key <em>d</em>.

<a id="b180"></a>

<strong>20.</strong> Given a message encrypted using the RSA cryptosystem with key (<em>n, e</em>) and the associated decryption key <em>d</em>, decrypt this message.

<a id="b181"></a>

<strong>21.</strong> Generate a shared key using the Diffie-Hellman key exchange protocol.

<a id="b182"></a>

<strong>22.</strong> Given the RSA public and private keys of two parties, send a signed secret message from one of the parties to the other.

<a id="b183"></a>

## Computations and Explorations

<a id="b184"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b185"></a>

<strong>1.</strong> Determine whether 2<sup><em>p</em></sup> − 1 is prime for each of the primes not exceeding 100.

<a id="b186"></a>

<strong>2.</strong> Test a range of large Mersenne numbers 2<sup><em>p</em></sup> − 1 to determine whether they are prime. (You may want to use software from the GIMPS project.)

<a id="b187"></a>

<strong>3.</strong> Determine whether <em>Q</em><sub><em>n</em></sub> = <em>p</em><sub>1</sub><em>p</em><sub>2</sub> ⋯ <em>p</em><sub><em>n</em></sub> + 1 is prime where <em>p</em><sub>1</sub><em>, p</em><sub>2</sub>, … <em>, p</em><sub><em>n</em></sub> are the <em>n</em> smallest primes, for as many positive integers <em>n</em> as possible.

<a id="b188"></a>

<strong>4.</strong> Look for polynomials in one variables whose values at long runs of consecutive integers are all primes.

<a id="b189"></a>

<strong>5.</strong> Find as many primes of the form <em>n</em><sup>2</sup> + 1 where <em>n</em> is a positive integer as you can. It is not known whether there are infinitely many such primes.

<a id="b190"></a>

<strong>6.</strong> Find 10 different primes each with 100 digits.

<a id="b191"></a>

<strong>7.</strong> How many primes are there less than 1,000,000, less than 10,000,000, and less than 100,000,000? Can you propose an estimate for the number of primes less than <em>x</em> where <em>x</em> is a positive integer?

<a id="b192"></a>

<strong>8.</strong> Find a prime factor of each of 10 different 20-digit odd integers, selected at random. Keep track of how long it takes to find a factor of each of these integers. Do the same thing for 10 different 30-digit odd integers, 10 different 40-digit odd integers, and so on, continuing as long as possible.

<a id="b193"></a>

<strong>9.</strong> Find all pseudoprimes to the base 2 that do not exceed 10,000.

<a id="b194"></a>

## Writing Projects

<a id="b195"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b196"></a>

<strong>1.</strong> Describe the Lucas–Lehmer test for determining whether a Mersenne number is prime. Discuss the progress of the GIMPS project in finding Mersenne primes using this test.

<a id="b197"></a>

<strong>2.</strong> Explain how probabilistic primality tests are used in practice to produce extremely large numbers that are almost certainly prime. Do such tests have any potential drawbacks?

<a id="b198"></a>

<strong>3.</strong> The question of whether there are infinitely many Carmichael numbers was solved recently after being open for more than 75 years. Describe the ingredients that went into the proof that there are infinitely many such numbers.

<a id="b199"></a>

<strong>4.</strong> Summarize the current status of factoring algorithms in terms of their complexity and the size of numbers that can currently be factored. When do you think that it will be feasible to factor 200-digit numbers?

<a id="b200"></a>

<strong>5.</strong> Describe the algorithms that are actually used by modern computers to add, subtract, multiply, and divide positive integers.

<a id="b201"></a>

<strong>6.</strong> Describe the history of the Chinese remainder theorem. Describe some of the relevant problems posed in Chinese and Hindu writings and how the Chinese remainder theorem applies to them.

<a id="b202"></a>

<strong>7.</strong> When are the numbers of a sequence truly random numbers, and not pseudorandom? What shortcomings have been observed in simulations and experiments in which pseudorandom numbers have been used? What are the properties that pseudorandom numbers can have that random numbers should not have?

<a id="b203"></a>

<strong>8.</strong> Explain how a check digit is found for an International Bank Account Number (IBAN) and discuss the types of errors that can be found using this check digit.

<a id="b204"></a>

<strong>9.</strong> Describe the Luhn algorithm for finding the check digit of a credit card number and discuss the types of errors that can be found using this check digit.

<a id="b205"></a>

<strong>10.</strong> Show how a congruence can be used to tell the day of the week for any given date.

<a id="b206"></a>

<strong>11.</strong> Describe how public key cryptography is being applied. Are the ways it is applied secure given the status of factoring algorithms? Will information kept secure using public key cryptography become insecure in the future?

<a id="b207"></a>

<strong>12.</strong> Describe how public key cryptography can be used to produce signed secret messages so that the recipient is relatively sure the message was sent by the person expected to have sent it.

<a id="b208"></a>

<strong>13.</strong> Describe the Rabin public key cryptosystem, explaining how to encrypt and how to decrypt messages and why it is suitable for use as a public key cryptosystem.

<a id="b209"></a>

<strong>∗14.</strong> Explain why it would be unsuitable to use <em>p</em>, where <em>p</em> is a large prime, as the modulus for encryption in the RSA cryptosystem. That is, explain how someone could, without excessive computation, find a private key from the corresponding public key if the modulus were a large prime, rather than the product of two large primes.

<a id="b210"></a>

<strong>15.</strong> Explain what is meant by a cryptographic hash function. What are the important properties such a function must have?

<a id="b211"></a>

<strong>∗16.</strong> Explain the steps that Gentry used to construct a fully homomorphic cryptosystem.
