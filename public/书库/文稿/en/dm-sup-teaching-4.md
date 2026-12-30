# Chapter 4 · Number Theory and Cryptography

原版第 11–14 页 · [中文](../zh/dm-sup-teaching-4.md) · [目录](../目录.md)

[教材](dm-4-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> [Section 4.1](dm-4-1.md) introduces some basic notions of number theory, including divisibility of integers and congruences. [Section 4.2](dm-4-2.md) introduces base b representations of integers (including binary, octal, and hexadecimal) and presents algorithms for integer arithmetic. Primes are discussed in [Section 4.3](dm-4-3.md), including conjectures about primes. [Section 4.3](dm-4-3.md) also introduces greatest common divisors and the Euclidean algorithm. The fundamental theorem of arithmetic is also introduced in [Section 4.3](dm-4-3.md). In [Section 4.4](dm-4-4.md), we see how to solve linear congruences. We also see how to solve systems of linear congruences using the Chinese remainder theorem. [Section 4.5](dm-4-5.md) presents several important applications of congruences, namely pseudorandom number generation, hashing, and check digits. Finally, [Section 4.6](dm-4-6.md) provides an introduction to the basic ideas of cryptography. In this section, both classical and modern cipher systems are studied. Public-key cryptography and two important cryptographic protocols—key exchange and signed messages—are studied.

<a id="b1"></a>

### 4.1 Divisibility and Modular Arithmetic

[教材](dm-4-1.md#b0)

<a id="b2"></a>

<strong>Goals:</strong> To introduce some fundamental concepts from number theory, including the division algorithm, congruences, and the rules of modular arithmetic.

<a id="b3"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2.

<a id="b4"></a>

<strong>Advice:</strong> Be sure you mention that what is called the division algorithm is not really an algorithm, because this is quite confusing. (We will present an algorithm that finds the quotient and remainder in [Section 4.2](dm-4-2.md).)

<a id="b5"></a>

Explain the difference between congruence notation and the <strong>mod</strong> function. Cover the basic properties of congruences; we will need this material in [Chapter 9](dm-9-intro.md) when we discuss congruence modulo m as an equivalence relation. Be sure to mention that working with congruences is similar to working with equalities, but that division of both sides of a congruence by the same integer may not produce a valid congruence. If you plan on covering recursive algorithms in [Section 5.4](dm-5-4.md), be sure to cover Corollary 2, which is used to develop an efficient recursive algorithm for modular exponentiation.

<a id="b6"></a>

You may want to cover the notion of arithmetic on <strong>Z</strong><sub>m</sub>. This material will be useful to students who study abstract algebra in the future.

<a id="b7"></a>

<strong>Exercises:</strong> Exercises 21–22 establish the relationship between the congruence notation and the <strong>mod</strong> function. Exercises 40–42 ask that certain results pertaining to congruences be established. These exercises give students some practice working with the notion of a congruence. Exercises 48–50 asks for proofs of properties of addition and multiplication in <strong>Z</strong><sub>m</sub>.

<a id="b8"></a>

### 4.2 Integer Representations and Algorithms

[教材](dm-4-2.md#b0)

<a id="b9"></a>

<strong>Goals:</strong> To study representations of integers in different bases, including binary, octal, and hexadecimal representations, and to introduce algorithms involving integers based on these representations.

<a id="b10"></a>

<strong>Prerequisites:</strong> Chapters 1–3 and [Section 4.1](dm-4-1.md).

<a id="b11"></a>

<strong>Advice:</strong> If your students do not have practice using different bases for representing integers, spend some time on the discussion of such representations in this section. Show students how to convert from one base to another (see Algorithm 1). The algorithms for addition, subtraction, and multiplication of integers were the first procedures to be called algorithms. Students need to study this type of algorithm in order to understand how computers perform arithmetic. (Note: We will introduce a more efficient algorithm for multiplication in [Section 8.3](dm-8-3.md).) Performing modular exponentiation is important in cryptography; it is presented as Algorithm 5.

<a id="b12"></a>

<strong>Exercises:</strong> The exercise set introduces other ways to represent integers, including those important in computer arithmetic. In particular, balanced ternary expansions are described in Exercise 30, one’s complement representations are defined in the preamble to Exercise 40, two’s complement representations are defined in the preamble to Exercise 46, binary coded decimal expansions are discussed in Exercise 53, and Cantor expansions are introduced in the preamble to Exercise 54. The simple conversions between binary, octal, and hexadecimal notations are the subject of Exercises 5–19. The complexity of modular exponentiation is the subject of Exercise 64.

<a id="b13"></a>

### 4.3 Primes and Greatest Common Divisors

[教材](dm-4-3.md#b0)

<a id="b14"></a>

<strong>Goals:</strong> To introduce some fundamental concepts from number theory, including primality, prime factorization, and greatest common divisors. To introduce some important conjectures about primes.

<a id="b15"></a>

<strong>Prerequisites:</strong> Chapters 1–2 and [Sections 3.1](dm-3-1.md) and [4.1](dm-4-1.md).

<a id="b16"></a>

<strong>Advice:</strong> Students often do not see that when factoring an integer it is necessary to do trial divisions only by integers less than or equal to the square root of the integer being factored. This is emphasized in Example 3. Show how to use the sieve of Eratosthenes to find all primes less than a positive integer. Be sure to prove that there are infinitely many primes (Theorem 3); this is one of most elegant and famous proofs in mathematics. Briefly address the subject of primes in arithmetic progressions, addressing Dirichlet’s theorem and the result of Green and Tao about arithmetic progressions of prime numbers. Be sure to mention the twin prime conjecture, the recent proof by of the bounded gap conjecture, and improvements to Zhang’s bound. These demonstrate that new results are still being discovered and also illustrate how an open question can inspire work on similar or partial results. Discussing the search for new Mersenne primes (which can be monitored on the web) also illustrates that number theory is an active field. Briefly discuss conjectures about primes and some of the famous open questions about them, such as Goldbach’s conjecture. New discoveries about prime numbers often find their way into the popular press and are the focus of many websites.

<a id="b17"></a>

Introduce the greatest common divisor and least common multiple of two integers. Make it clear that using prime factorizations to find greatest common divisors is easy once these factorizations are known, but that factoring integers is extremely time consuming. Next, introduce the Euclidean algorithm. Besides being one of the oldest algorithms invented, it is an excellent illustration of the concept of an algorithm. We will study the complexity of the Euclidean algorithm in [Section 5.3](dm-5-3.md). (We defer the complexity analysis to that section because we will need an estimate for the size of Fibonacci numbers, which we will establish there.)

<a id="b18"></a>

After showing that the greatest common divisor of two positive integers can be expressed as a linear combination of these integers, you can show that the prime factorization of an integer is unique (up to the order of the factors); the fact that every positive integer has a prime factorization is proved in [Section 5.2](dm-5-2.md).

<a id="b19"></a>

<strong>Exercises:</strong> Exercise 11 asks for a proof that log<sub>2</sub> 3 is irrational; it is a simple, but challenging, exercise that follows from the fundamental theorem of arithmetic. The Euler φ-function is introduced in the preamble to Exercise 21. The extended Euclidean algorithm is covered in Exercises 41– 45. Exercises 54 and 55 asks students to adapt the proof in the text that there are infinitely many primes to prove that there are infinitely many primes of the forms 3k + 2 and 4k + 3, respectively. Exercises 56 and 57 challenge students to present two different ways to show that the set of positive rational numbers is countable using material from this section.

<a id="b20"></a>

### 4.4 Solving Congruences

[教材](dm-4-4.md#b0)

<a id="b21"></a>

<strong>Goals:</strong> To learn how to solve linear congruences and simultaneous systems of linear congruences. To introduce Fermat’s little theorem, pseudoprimes, primitive roots, and discrete logarithms.

<a id="b22"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 4.1](dm-4-1.md) and [4.3](dm-4-3.md).

<a id="b23"></a>

<strong>Advice:</strong> Introduce the concept of a linear congruence. Explain what an inverse modulo m is and how to use inverses to solve linear congruences. Describe how to use the Euclidean algorithm to find modular inverses. Then introduce systems of linear congruences using Sun-Tsu’s puzzle as motivation. Introduce the Chinese remainder theorem and explain the proof of the part of the theorem that asserts existence of a simultaneous solution. You may want to also show how to solve systems of linear equations by back substitution, besides using the construction in the proof of the theorem to find solutions. You may also want to illustrate how arithmetic with large integers can be carried out using the Chinese remainder theorem.

<a id="b24"></a>

Present Fermat’s little theorem and illustrate its use in computations. Introduce the notion of a pseudoprime and discuss the importance of pseudoprimes for finding large primes. You may want to discuss Carmichael numbers too. Introduce the notions of primitive roots. Discuss discrete logarithms, especially if you plan to cover cryptographic protocols in [Section 4.6](dm-4-6.md).

<a id="b25"></a>

<strong>Exercises:</strong> Exercise 19 outlines a proof of Fermat’s little theorem. Exercise 30 establishes the uniqueness part of the Chinese remainder theorem. Exercise 37 uses Fermat’s little theorem to show that 341 is a pseudoprime to the base 2. Miller’s test and the concept of a strong pseudoprime is introduced in the preamble to Exercise 44. Quadratic residues are introduced in the preamble to Exercise 58 and addressed in Exercises 58–64.

<a id="b26"></a>

### 4.5 Applications of Congruences

[教材](dm-4-5.md#b0)

<a id="b27"></a>

<strong>Goals:</strong> To introduce three important applications of congruences, which show the usefulness of number theory and also are important in their own right.

<a id="b28"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 4.1](dm-4-1.md), [4.3](dm-4-3.md), and [4.4](dm-4-4.md).

<a id="b29"></a>

<strong>Advice:</strong> Explain what a hashing function is and explain how to h(k) = k <strong>mod</strong> m for hashing. Describe what a collision is and describe how to use a linear probing function to resolve collisions.

<a id="b30"></a>

Explain what pseudorandom numbers are and the difference between them and truly random numbers. Introduce the linear congruential method for generating pseudorandom numbers and the pure multiplicative generator. Explain the issues involved with the use of these pseudorandom number generators.

<a id="b31"></a>

Explain what a check digit is for a string of digits. Introduce parity check bits. Continue by discussing check digits for universal product codes and ISBNs. Discuss the types of errors that can arise in string of digits and explain how the check digit for ISBN-10s can detect single errors and transposition errors.

<a id="b32"></a>

<strong>Exercises:</strong> Double hashing, a method for resolving collisions, is introduced in the preamble to Exercise 4. The middle-square method for generating pseudorandom numbers is introduced in the preamble to Exercise 9 and power generator is introduced in the preamble to Exercise 11. How the check digit for United States Postal Service money orders is found is explained in the preamble to Exercise 18; Exercises 18–23 involve the use of check digits for these money orders. The check digit for ISSNs is introduced in the preamble to Exercise 32 and is the subject of Exercises 32–35.

<a id="b33"></a>

### 4.6 Cryptography

[教材](dm-4-6.md#b0)

<a id="b34"></a>

<strong>Goals:</strong> To introduce the basic notions of cryptography and cryptographic protocols. To explain both classical and modern encryption methods, including the RSA public-key cryptography. To introduce two important cryptographic protocols, key exchange and digital signatures.

<a id="b35"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 4.1](dm-4-1.md)–[4.4](dm-4-4.md).

<a id="b36"></a>

<strong>Advice:</strong> Introduce the Caesar cipher, shift ciphers and affine ciphers and explain the terminology of cryptography as you introduce these ciphers. Introduce the notion of cryptanalysis and explain how frequencies of letters can help with the cryptanalysis of message enciphered using shift and affine ciphers. Explain the difference between monoalphabetic ciphers and block ciphers and introduce transposition ciphers as an example of a block cipher. Introduce the notion of a cryptosystem and how the shift cipher serves as an example of a cryptosystem.

<a id="b37"></a>

Introduce the notion of public key cryptography and how it differs from private key cryptography. Explain how the RSA cryptosystem works by explaining how to find keys, encrypt, and decrypt using this cryptosystem. (You may want to explain that the RSA cryptosystem was first invented in secret work in the U.K. by Clifford Cocks.) Explain why RSA works as a public key cryptosystem.

<a id="b38"></a>

Introduce the notion of a cryptographic protocol. Explain the reason why exchanging secret keys is important and discuss how the Diffie-Hellman key agreement protocol works. Describe why digital signatures are important and explain how to construct digital signatures using the RSA cryptosystem.

<a id="b39"></a>

Understanding the details of homomorphic encryption can be challenging for students and this subsection can be considered optional. However, it is topic that is of great practical importance and an active research area.

<a id="b40"></a>

<strong>Exercises:</strong> The Vigenère cipher is introduced in the preamble to Exercise 18 and is the subject of Exercises 18–22. Exercise 33 describes a basic protocol for key exchange using private key cryptography using a trusted third party. The Paillier cryptosystem is described in the preamble to Exercise 34.
