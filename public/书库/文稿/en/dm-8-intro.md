# Chapter 8 overview

原版第 551 页 · [中文](../zh/dm-8-intro.md) · [目录](../目录.md)

[样卷 1](dm-sup-test-8-1-q.md#b0) · [样卷 2](dm-sup-test-8-2-q.md#b0) · [题库](dm-sup-bank-8-q.md#b0) · [教学建议](dm-sup-teaching-8.md#b0)

参校 · 中文第 8 版 · 第 8 章　高级计数技术 · 第 473 页

<a id="b0"></a>

Many counting problems cannot be solved easily using the methods discussed in [Chapter 6](dm-6-intro.md). One such problem is: How many bit strings of length <em>n</em> do not contain two consecutive zeros? To solve this problem, let <em>a</em><sub><em>n</em></sub> be the number of such strings of length <em>n</em>. An argument can be given that shows that the sequence {<em>a</em><sub><em>n</em></sub>} satisfies the recurrence relation <em>a</em><sub><em>n</em></sub><sub>+1</sub> = <em>a</em><sub><em>n</em></sub> + <em>a</em><sub><em>n</em></sub><sub>−1</sub> and the initial conditions <em>a</em><sub>1</sub> = 2 and <em>a</em><sub>2</sub> = 3. This recurrence relation and the initial conditions determine the sequence {<em>a</em><sub><em>n</em></sub>}. Moreover, an explicit formula can be found for <em>a</em><sub><em>n</em></sub> from the equation relating the terms of the sequence. As we will see, a similar technique can be used to solve many different types of counting problems.

<a id="b1"></a>

We will discuss two ways that recurrence relations play important roles in the study of algorithms. First, we will introduce an important algorithmic paradigm known as dynamic programming. Algorithms that follow this paradigm break down a problem into overlapping subproblems. The solution to the problem is then found from the solutions to the subproblems through the use of a recurrence relation. Second, we will study another important algorithmic paradigm, divide-and-conquer. Algorithms that follow this paradigm can be used to solve a problem by recursively breaking it into a fixed number of nonoverlapping subproblems until these problems can be solved directly. The complexity of such algorithms can be analyzed using a special type of recurrence relation. In this chapter we will discuss a variety of divide-and-conquer algorithms and analyze their complexity using recurrence relations.

<a id="b2"></a>

We will also see that many counting problems can be solved using formal power series, called generating functions, where the coefficients of powers of <em>x</em> represent terms of the sequence we are interested in. Besides solving counting problems, we will also be able to use generating functions to solve recurrence relations and to prove combinatorial identities.

<a id="b3"></a>

Many other kinds of counting problems cannot be solved using the techniques discussed in [Chapter 6](dm-6-intro.md), such as: How many ways are there to assign seven jobs to three employees so that each employee is assigned at least one job? How many primes are there less than 1000? Both of these problems can be solved by counting the number of elements in the union of sets. We will develop a technique, called the principle of inclusion–exclusion, that counts the number of elements in a union of sets, and we will show how this principle can be used to solve counting problems.

<a id="b4"></a>

The techniques studied in this chapter, together with the basic techniques of [Chapter 6](dm-6-intro.md), can be used to solve many counting problems.
