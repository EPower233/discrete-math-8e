# Chapter 4 overview

原版第 275 页 · [中文](../zh/dm-4-intro.md) · [目录](../目录.md)

[样卷 1](dm-sup-test-4-1-q.md#b0) · [样卷 2](dm-sup-test-4-2-q.md#b0) · [题库](dm-sup-bank-4-q.md#b0) · [教学建议](dm-sup-teaching-4.md#b0)

参校 · 中文第 8 版 · 第 4 章　数论和密码学 · 第 244 页

<a id="b0"></a>

The part of mathematics devoted to the study of the set of integers and their properties is known as number theory. In this chapter we will develop some of the important concepts of number theory including many of those used in computer science. As we develop number theory, we will use the proof methods developed in [Chapter 1](dm-1-intro.md) to prove many theorems.

<a id="b1"></a>

We will first introduce the notion of divisibility of integers, which we use to introduce modular, or clock, arithmetic. Modular arithmetic operates with the remainders of integers when they are divided by a fixed positive integer, called the modulus. We will prove many important results about modular arithmetic which we will use extensively in this chapter.

<a id="b2"></a>

Integers can be represented with any positive integer <em>b</em> greater than 1 as a base. In this chapter we discuss base <em>b</em> representations of integers and give an algorithm for finding them. In particular, we will discuss binary, octal, and hexadecimal (base 2, 8, and 16) representations. We will describe algorithms for carrying out arithmetic using these representations and study their complexity. These algorithms were the first procedures called algorithms.

<a id="b3"></a>

We will discuss prime numbers, the positive integers that have only 1 and themselves as positive divisors. We will prove that there are infinitely many primes; the proof we give is considered to be one of the most beautiful proofs in mathematics. We will discuss the distribution of primes and many famous open questions concerning primes. We will introduce the concept of greatest common divisors and study the Euclidean algorithm for computing them. This algorithm was first described thousands of years ago. We will introduce the fundamental theorem of arithmetic, a key result which tells us that every positive integer has a unique factorization into primes.

<a id="b4"></a>

We will explain how to solve linear congruences, as well as systems of linear congruences, which we solve using the famous Chinese remainder theorem. We will introduce the notion of pseudoprimes, which are composite integers masquerading as primes, and show how this notion can help us rapidly generate prime numbers.

<a id="b5"></a>

This chapter introduces several important applications of number theory. In particular, we will use number theory to generate pseudorandom numbers, to assign memory locations to computer files, and to find check digits used to detect errors in various kinds of identification numbers. We also introduce the subject of cryptography. Number theory plays an essential role both in classical cryptography, first used thousands of years ago, and modern cryptography, which plays an essential role in electronic communication. We will show how the ideas we develop can be used in cryptographical protocols, introducing protocols for sharing keys and for sending signed messages. Number theory, once considered the purest of subjects, has become an essential tool in providing computer and Internet security.

<a id="b6"></a>

Finally, it should be noted that this chapter is designed to introduce some key aspects of number theory. As with all the topics covered in this book, there is a great deal more to learn. Interested students can consult \[Ro11\], the author’s number theory text, to explore this fascinating subject more fully.
