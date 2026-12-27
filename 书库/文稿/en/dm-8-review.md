# Chapter 8 review and projects

原版第 616–621 页 · [中文](../zh/dm-8-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 8 章　关键术语和结论、复习题](../../references/dm.pdf#page=524)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>recurrence relation:</strong> a formula expressing terms of a sequence, except for some initial terms, as a function of one or more previous terms of the sequence

<a id="b3"></a>

<strong>initial conditions for a recurrence relation:</strong> the values of the terms of a sequence satisfying the recurrence relation before this relation takes effect

<a id="b4"></a>

<strong>dynamic programming:</strong> an algorithmic paradigm that finds the solution to an optimization problem by recursively breaking down the problem into overlapping subproblems and combining their solutions with the help of a recurrence relation

<a id="b5"></a>

<strong>linear homogeneous recurrence relation with constant co</strong><strong>efficients:</strong> a recurrence relation that expresses the terms of a sequence, except initial terms, as a linear combination of previous terms

<a id="b6"></a>

<strong>characteristic roots of a linear homogeneous recurrence re</strong><strong>lation with constant coefficients:</strong> the roots of the polynomial associated with a linear homogeneous recurrence relation with constant coefficients

<a id="b7"></a>

<strong>linear nonhomogeneous recurrence relation with constant</strong> <strong>coefficients:</strong> a recurrence relation that expresses the terms of a sequence, except for initial terms, as a linear combination of previous terms plus a function that is not identically zero that depends only on the index

<a id="b8"></a>

<strong>divide-and-conquer algorithm:</strong> an algorithm that solves a problem recursively by splitting it into a fixed number of smaller nonoverlapping subproblems of the same type

<a id="b9"></a>

<strong>generating function of a sequence:</strong> the formal series that has the <em>n</em>th term of the sequence as the coefficient of <em>x</em><sup><em>n</em></sup>

<a id="b10"></a>

<strong>sieve of Eratosthenes:</strong> a procedure for finding the primes less than a specified positive integer

<a id="b11"></a>

<strong>derangement:</strong> a permutation of objects such that no object is in its original place

<a id="b12"></a>

<strong>RESULTS</strong>

<a id="b13"></a>

<strong>the formula for the number of elements in the union of two</strong> <strong>finite sets:</strong>

<a id="b14"></a>

|<em>A</em> ∪ <em>B</em>| = |<em>A</em>| + |<em>B</em>| − |<em>A</em> ∩ <em>B</em>|

<a id="b15"></a>

<strong>the formula for the number of elements in the union of</strong> <strong>three finite sets:</strong>

<a id="b16"></a>

|<em>A</em> ∪ <em>B</em> ∪ <em>C</em>| = |<em>A</em>| + |<em>B</em>| + |<em>C</em>| − |<em>A</em> ∩ <em>B</em>| − |<em>A</em> ∩ <em>C</em>| − |<em>B</em> ∩ <em>C</em>| + |<em>A</em> ∩ <em>B</em> ∩ <em>C</em>|

<a id="b17"></a>

<strong>the principle of inclusion–exclusion:</strong>

<a id="b18"></a>

$\displaystyle|A_1\cup A_2\cup\cdots\cup A_n|=\sum_{1\le i\le n}|A_i|-\sum_{1\le i<j\le n}|A_i\cap A_j|$

<a id="b19"></a>

$+\sum\limits_{1\leq i<j<k\leq n} |A_{i}\cap A_{j}\cap A_{k}|$

<a id="b20"></a>

− ⋯ + (−1)<sup><em>n</em></sup><sup>+1</sup>|<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ ⋯ ∩ <em>A</em><sub><em>n</em></sub>|

<a id="b21"></a>

<strong>the number of onto functions from a set with</strong> <strong><em>m</em></strong> <strong>elements</strong> <strong>to a set with</strong> <strong><em>n</em></strong> <strong>elements:</strong>

<a id="b22"></a>

<em>n</em><sup><em>m</em></sup> − <em>C</em>(<em>n,</em> 1)(<em>n</em> − 1)<sup><em>m</em></sup> + <em>C</em>(<em>n,</em> 2)(<em>n</em> − 2)<sup><em>m</em></sup> − ⋯ + (−1)<sup><em>n</em></sup><sup>−1</sup><em>C</em>(<em>n, n</em> − 1) ⋅ 1<sup><em>m</em></sup>

<a id="b23"></a>

<strong>the number of derangements of</strong> <strong><em>n</em></strong> <strong>objects:</strong>

<a id="b24"></a>

$$
D_n=n!\left[1-\frac1{1!}+\frac1{2!}-\cdots+(-1)^n\frac1{n!}\right]
$$

<a id="b25"></a>

## Review Questions

<a id="b26"></a>

<strong>1. a)</strong> What is a recurrence relation?

<a id="b27"></a>

<strong>b)</strong> Find a recurrence relation for the amount of money that will be in an account after <em>n</em> years if $1,000,000 is deposited in an account yielding 9% annually.

<a id="b28"></a>

<strong>2.</strong> Explain how the Fibonacci numbers are used to solve Fibonacci’s problem about rabbits.

<a id="b29"></a>

<strong>3. a)</strong> Find a recurrence relation for the number of steps needed to solve the Tower of Hanoi puzzle.

<a id="b30"></a>

<strong>b)</strong> Show how this recurrence relation can be solved using iteration.

<a id="b31"></a>

<strong>4. a)</strong> Explain how to find a recurrence relation for the number of bit strings of length <em>n</em> not containing two consecutive 1s.

<a id="b32"></a>

<strong>b)</strong> Describe another counting problem that has a solution satisfying the same recurrence relation.

<a id="b33"></a>

<strong>5. a)</strong> What is dynamic programming and how are recurrence relations used in algorithms that follow this paradigm?

<a id="b34"></a>

<strong>b)</strong> Explain how dynamic programming can be used to schedule talks in a lecture hall from a set of possible talks to maximize overall attendance.

<a id="b35"></a>

<strong>6.</strong> Define a linear homogeneous recurrence relation of degree <em>k</em>.

<a id="b36"></a>

<strong>7. a)</strong> Explain how to solve linear homogeneous recurrence relations of degree 2.

<a id="b37"></a>

<strong>b)</strong> Solve the recurrence relation <em>a</em><sub><em>n</em></sub> = 13<em>a</em><sub><em>n</em></sub><sub>−1</sub> − 22<em>a</em><sub><em>n</em></sub><sub>−2</sub> for <em>n</em> ≥ 2 if <em>a</em><sub>0</sub> = 3 and <em>a</em><sub>1</sub> = 15.

<a id="b38"></a>

<strong>c)</strong> Solve the recurrence relation <em>a</em><sub><em>n</em></sub> = 14<em>a</em><sub><em>n</em></sub><sub>−1</sub> − 49<em>a</em><sub><em>n</em></sub><sub>−2</sub> for <em>n</em> ≥ 2 if <em>a</em><sub>0</sub> = 3 and <em>a</em><sub>1</sub> = 35.

<a id="b39"></a>

<strong>8. a)</strong> Explain how to find <em>f</em> (<em>b</em><sup><em>k</em></sup>) where <em>k</em> is a positive integer if <em>f</em> (<em>n</em>) satisfies the divide-and-conquer recurrence relation <em>f</em> (<em>n</em>) = <em>af</em> (<em>n</em>∕<em>b</em>) + <em>g</em>(<em>n</em>) whenever <em>b</em> divides the positive integer <em>n</em>.

<a id="b40"></a>

<strong>b)</strong> Find <em>f</em> (256) if <em>f</em> (<em>n</em>) = 3<em>f</em> (<em>n</em>∕4) + 5<em>n</em>∕4 and <em>f</em> (1) = 7.

<a id="b41"></a>

<strong>9. a)</strong> Derive a divide-and-conquer recurrence relation for the number of comparisons used to find a number in a list using a binary search.

<a id="b42"></a>

<strong>b)</strong> Give a big-<em>O</em> estimate for the number of comparisons used by a binary search from the divide-and-conquer recurrence relation you gave in (a) using [Theorem 1](dm-8-3.md#b40) in [Section 8.3](dm-8-3.md).

<a id="b43"></a>

<strong>10. a)</strong> Give a formula for the number of elements in the union of three sets.

<a id="b44"></a>

<strong>b)</strong> Explain why this formula is valid.

<a id="b45"></a>

<strong>c)</strong> Explain how to use the formula from (a) to find the number of integers not exceeding 1000 that are divisible by 6, 10, or 15.

<a id="b46"></a>

<strong>d)</strong> Explain how to use the formula from (a) to find the number of solutions in nonnegative integers to the equation <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + <em>x</em><sub>3</sub> + <em>x</em><sub>4</sub> = 22 with <em>x</em><sub>1</sub> <em>&lt;</em> 8, <em>x</em><sub>2</sub> <em>&lt;</em> 6, and <em>x</em><sub>3</sub> <em>&lt;</em> 5.

<a id="b47"></a>

<strong>11. a)</strong> Give a formula for the number of elements in the union of four sets and explain why it is valid.

<a id="b48"></a>

<strong>b)</strong> Suppose the sets <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, <em>A</em><sub>3</sub>, and <em>A</em><sub>4</sub> each contain 25 elements, the intersection of any two of these sets contains 5 elements, the intersection of any three of these sets contains 2 elements, and 1 element is in all four of the sets. How many elements are in the union of the four sets?

<a id="b49"></a>

<strong>12. a)</strong> State the principle of inclusion–exclusion.

<a id="b50"></a>

<strong>b)</strong> Outline a proof of this principle.

<a id="b51"></a>

<strong>13.</strong> Explain how the principle of inclusion–exclusion can be used to count the number of onto functions from a set with <em>m</em> elements to a set with <em>n</em> elements.

<a id="b52"></a>

<strong>14. a)</strong> How can you count the number of ways to assign <em>m</em> jobs to <em>n</em> employees so that each employee is assigned at least one job?

<a id="b53"></a>

<strong>b)</strong> How many ways are there to assign seven jobs to three employees so that each employee is assigned at least one job?

<a id="b54"></a>

<strong>15.</strong> Explain how the inclusion–exclusion principle can be used to count the number of primes not exceeding the positive integer <em>n</em>.

<a id="b55"></a>

<strong>16. a)</strong> Define a derangement.

<a id="b56"></a>

<strong>b)</strong> Why is counting the number of ways a hatcheck person can return hats to <em>n</em> people, so that no one receives the correct hat, the same as counting the number of derangements of <em>n</em> objects?

<a id="b57"></a>

<strong>c)</strong> Explain how to count the number of derangements of <em>n</em> objects.

<a id="b58"></a>

## Supplementary Exercises

<a id="b59"></a>

<strong>1.</strong> A group of 10 people begin a chain letter, with each person sending the letter to four other people. Each of these people sends the letter to four additional people.

[答案](dm-answers-8.md#b157)

<a id="b60"></a>

<strong>a)</strong> Find a recurrence relation for the number of letters sent at the <em>n</em>th stage of this chain letter, if no person ever receives more than one letter.

<a id="b61"></a>

<strong>b)</strong> What are the initial conditions for the recurrence relation in part (a)?

<a id="b62"></a>

<strong>c)</strong> How many letters are sent at the <em>n</em>th stage of the chain letter?

<a id="b63"></a>

<strong>2.</strong> A nuclear reactor has created 18 grams of a particular radioactive isotope. Every hour 1% of this radioactive isotope decays.

[题解](dm-sup-8-supp.md#b0)

<a id="b64"></a>

<strong>a)</strong> Set up a recurrence relation for the amount of this isotope left <em>n</em> hours after its creation.

<a id="b65"></a>

<strong>b)</strong> What are the initial conditions for the recurrence relation in part (a)?

<a id="b66"></a>

<strong>c)</strong> Solve this recurrence relation.

<a id="b67"></a>

<strong>3.</strong> Every hour the U.S. government prints 10,000 more $1 bills, 4000 more $5 bills, 3000 more $10 bills, 2500 more $20 bills, 1000 more $50 bills, and the same number of $100 bills as it did the previous hour. In the initial hour 1000 of each bill were produced.

[答案](dm-answers-8.md#b158)

<a id="b68"></a>

<strong>a)</strong> Set up a recurrence relation for the amount of money produced in the <em>n</em>th hour.

<a id="b69"></a>

<strong>b)</strong> What are the initial conditions for the recurrence relation in part (a)?

<a id="b70"></a>

<strong>c)</strong> Solve the recurrence relation for the amount of money produced in the <em>n</em>th hour.

<a id="b71"></a>

<strong>d)</strong> Set up a recurrence relation for the total amount of money produced in the first <em>n</em> hours.

<a id="b72"></a>

<strong>e)</strong> Solve the recurrence relation for the total amount of money produced in the first <em>n</em> hours.

<a id="b73"></a>

<strong>4.</strong> Suppose that every hour there are two new bacteria in a colony for each bacterium that was present the previous hour, and that all bacteria 2 hours old die. The colony starts with 100 new bacteria.

[题解](dm-sup-8-supp.md#b2)

<a id="b74"></a>

<strong>a)</strong> Set up a recurrence relation for the number of bacteria present after <em>n</em> hours.

<a id="b75"></a>

<strong>b)</strong> What is the solution of this recurrence relation?

<a id="b76"></a>

<strong>c)</strong> When will the colony contain more than 1 million bacteria?

<a id="b77"></a>

<strong>5.</strong> Messages are sent over a communications channel using two different signals. One signal requires 2 microseconds for transmittal, and the other signal requires 3 microseconds for transmittal. Each signal of a message is followed immediately by the next signal.

[答案](dm-answers-8.md#b159)

<a id="b78"></a>

<strong>a)</strong> Find a recurrence relation for the number of different signals that can be sent in <em>n</em> microseconds.

<a id="b79"></a>

<strong>b)</strong> What are the initial conditions of the recurrence relation in part (a)?

<a id="b80"></a>

<strong>c)</strong> How many different messages can be sent in 12 microseconds?

<a id="b81"></a>

<strong>6.</strong> A small post office has only 4-cent stamps, 6-cent stamps, and 10-cent stamps. Find a recurrence relation for the number of ways to form postage of <em>n</em> cents with these stamps if the order that the stamps are used matters. What are the initial conditions for this recurrence relation?

[题解](dm-sup-8-supp.md#b5)

<a id="b82"></a>

<strong>7.</strong> How many ways are there to form these postages using the rules described in Exercise 6?

[答案](dm-answers-8.md#b160)

<a id="b83"></a>

<strong>a)</strong> 12 cents

<a id="b84"></a>

<strong>b)</strong> 14 cents

<a id="b85"></a>

<strong>c)</strong> 18 cents

<a id="b86"></a>

<strong>d)</strong> 22 cents

<a id="b87"></a>

<strong>8.</strong> Find the solutions of the simultaneous system of recurrence relations <em>a</em><sub><em>n</em></sub> = <em>a</em><sub><em>n</em></sub><sub>−1</sub> + <em>b</em><sub><em>n</em></sub><sub>−1</sub> <em>b</em><sub><em>n</em></sub> = <em>a</em><sub><em>n</em></sub><sub>−1</sub> − <em>b</em><sub><em>n</em></sub><sub>−1</sub>

[题解](dm-sup-8-supp.md#b6)

<a id="b88"></a>

with <em>a</em><sub>0</sub> = 1 and <em>b</em><sub>0</sub> = 2.

<a id="b89"></a>

<strong>9.</strong> Solve the recurrence relation $a_{n}=a^{2}_{n-1}/a_{n-2}$ if <em>a</em><sub>0</sub> = 1 and <em>a</em><sub>1</sub> = 2. \[<em>Hint:</em> Take logarithms of both sides to obtain a recurrence relation for the sequence log <em>a</em><sub><em>n</em></sub>, <em>n</em> = 0, 1, 2<em>, .</em> … \]

[答案](dm-answers-8.md#b161)

<a id="b90"></a>

<strong>∗10.</strong> Solve the recurrence relation $a_{n}=a^{3}_{n-1}a^{2}_{n-2}$ if <em>a</em><sub>0</sub> = 2 and <em>a</em><sub>1</sub> = 2. (See the hint for Exercise 9.)

[题解](dm-sup-8-supp.md#b7)

<a id="b91"></a>

<strong>11.</strong> Find the solution of the recurrence relation <em>a</em><sub><em>n</em></sub> = 3<em>a</em><sub><em>n</em></sub><sub>−1</sub> − 3<em>a</em><sub><em>n</em></sub><sub>−2</sub> + <em>a</em><sub><em>n</em></sub><sub>−3</sub> + 1 if <em>a</em><sub>0</sub> = 2, <em>a</em><sub>1</sub> = 4, and <em>a</em><sub>2</sub> = 8.

[答案](dm-answers-8.md#b162)

<a id="b92"></a>

<strong>12.</strong> Find the solution of the recurrence relation <em>a</em><sub><em>n</em></sub> = 3<em>a</em><sub><em>n</em></sub><sub>−1</sub> − 3<em>a</em><sub><em>n</em></sub><sub>−2</sub> + <em>a</em><sub><em>n</em></sub><sub>−3</sub> if <em>a</em><sub>0</sub> = 2, <em>a</em><sub>1</sub> = 2, and <em>a</em><sub>2</sub> = 4.

[题解](dm-sup-8-supp.md#b10)

<a id="b93"></a>

<strong>∗13.</strong> Suppose that in [Example 1](dm-8-1.md#b8) of [Section 8.1](dm-8-1.md) a pair of rabbits leaves the island after reproducing twice. Find a recurrence relation for the number of rabbits on the island in the middle of the <em>n</em>th month.

[答案](dm-answers-8.md#b163)

<a id="b94"></a>

<strong>∗14.</strong> In this exercise we construct a dynamic programming algorithm for solving the problem of finding a subset <em>S</em> of items chosen from a set of <em>n</em> items where item <em>i</em> has a weight <em>w</em><sub><em>i</em></sub>, which is a positive integer, so that the total weight of the items in <em>S</em> is a maximum but does not exceed a fixed weight limit <em>W</em>. Let <em>M</em>( <em>j, w</em>) denote the maximum total weight of the items in a subset of the first <em>j</em> items such that this total weight does not exceed <em>w</em>. This problem is known as the <strong>knapsack problem</strong>.

[题解](dm-sup-8-supp.md#b11)

<a id="b95"></a>

<strong>a)</strong> Show that if <em>w</em><sub><em>j</em></sub> <em>&gt; w</em>, then <em>M</em>( <em>j, w</em>) = <em>M</em>( <em>j</em> − 1<em>, w</em>).

<a id="b96"></a>

<strong>b)</strong> Show that if <em>w</em><sub><em>j</em></sub> ≤ <em>w</em>, then <em>M</em>( <em>j, w</em>) = max(<em>M</em>( <em>j</em> − 1<em>, w</em>)<em>, w</em><sub><em>j</em></sub> + <em>M</em>( <em>j</em> − 1<em>, w</em> − <em>w</em><sub><em>j</em></sub>)).

<a id="b97"></a>

<strong>c)</strong> Use (a) and (b) to construct a dynamic programming algorithm for determining the maximum total weight of items so that this total weight does not exceed <em>W</em>. In your algorithm store the values <em>M</em>( <em>j, w</em>) as they are found.

<a id="b98"></a>

<strong>d)</strong> Explain how you can use the values <em>M</em>( <em>j, w</em>) computed by the algorithm in part (c) to find a subset of items with maximum total weight not exceeding <em>W</em>.

<a id="b99"></a>

In Exercises 15–18 we develop a dynamic programming algorithm for finding a longest common subsequence of two sequences <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> and <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub>, an important problem in the comparison of DNA of different organisms.

<a id="b100"></a>

<strong>15.</strong> Suppose that <em>c</em><sub>1</sub><em>, c</em><sub>2</sub>, … <em>, c</em><sub><em>p</em></sub> is a longest common subsequence of the sequences <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> and <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub>.

[答案](dm-answers-8.md#b164)

<a id="b101"></a>

<strong>a)</strong> Show that if <em>a</em><sub><em>m</em></sub> = <em>b</em><sub><em>n</em></sub>, then <em>c</em><sub><em>p</em></sub> = <em>a</em><sub><em>m</em></sub> = <em>b</em><sub><em>n</em></sub> and <em>c</em><sub>1</sub><em>, c</em><sub>2</sub>, … <em>, c</em><sub><em>p</em></sub><sub>−1</sub> is a longest common subsequence of <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub><sub>−1</sub> and <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub><sub>−1</sub> when <em>p &gt;</em> 1.

<a id="b102"></a>

<strong>b)</strong> Suppose that <em>a</em><sub><em>m</em></sub> ≠ <em>b</em><sub><em>n</em></sub>. Show that if <em>c</em><sub><em>p</em></sub> ≠ <em>a</em><sub><em>m</em></sub>, then <em>c</em><sub>1</sub><em>, c</em><sub>2</sub>, … <em>, c</em><sub><em>p</em></sub> is a longest common subsequence of <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub><sub>−1</sub> and <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub> and also show that if <em>c</em><sub><em>p</em></sub> ≠ <em>b</em><sub><em>n</em></sub>, then <em>c</em><sub>1</sub><em>, c</em><sub>2</sub>, … <em>, c</em><sub><em>p</em></sub> is a longest common subsequence of <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> and <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub><sub>−1</sub>.

<a id="b103"></a>

<strong>16.</strong> Let <em>L</em>(<em>i, j</em>) denote the length of a longest common subsequence of <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>i</em></sub> and <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>j</em></sub>, where 0 ≤ <em>i</em> ≤ <em>m</em> and 0 ≤ <em>j</em> ≤ <em>n</em>. Use parts (a) and (b) of Exercise 15 to show that <em>L</em>(<em>i, j</em>) satisfies the recurrence relation <em>L</em>(<em>i, j</em>) = <em>L</em>(<em>i</em> − 1<em>, j</em> − 1) + 1 if both <em>i</em> and <em>j</em> are nonzero and <em>a</em><sub><em>i</em></sub> = <em>b</em><sub><em>i</em></sub>, and <em>L</em>(<em>i, j</em>) = max(<em>L</em>(<em>i, j</em> − 1)<em>, L</em>(<em>i</em> − 1<em>, j</em>)) if both <em>i</em> and <em>j</em> are nonzero and <em>a</em><sub><em>i</em></sub> ≠ <em>b</em><sub><em>i</em></sub>, and the initial condition <em>L</em>(<em>i, j</em>) = 0 if <em>i</em> = 0 or <em>j</em> = 0.

> 校注　练习 16 比较的是两个前缀的末项，分别为 aᵢ 和 bⱼ。两个分支中的 bᵢ 均应改为 bⱼ，即 aᵢ = bⱼ 和 aᵢ ≠ bⱼ。

[题解](dm-sup-8-supp.md#b16)

<a id="b104"></a>

<strong>17.</strong> Use Exercise 16 to construct a dynamic programming algorithm for computing the length of a longest common subsequence of two sequences <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> and <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub>, storing the values of <em>L</em>(<em>i, j</em>) as they are found.

[答案](dm-answers-8.md#b165)

<a id="b105"></a>

<strong>18.</strong> Develop an algorithm for finding a longest common subsequence of two sequences <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>m</em></sub> and <em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>n</em></sub> using the values <em>L</em>(<em>i, j</em>) found by the algorithm in Exercise 17.

[题解](dm-sup-8-supp.md#b17)

<a id="b106"></a>

<strong>19.</strong> Find the solution to the recurrence relation <em>f</em> (<em>n</em>) = <em>f</em> (<em>n</em>∕2) + <em>n</em><sup>2</sup> for <em>n</em> = 2<sup><em>k</em></sup> where <em>k</em> is a positive integer and <em>f</em> (1) = 1.

[答案](dm-answers-8.md#b167)

<a id="b107"></a>

<strong>20.</strong> Find the solution to the recurrence relation <em>f</em> (<em>n</em>) = 3<em>f</em> (<em>n</em>∕5) + 2<em>n</em><sup>4</sup>, when <em>n</em> is divisible by 5, for <em>n</em> = 5<sup><em>k</em></sup>, where <em>k</em> is a positive integer and <em>f</em> (1) = 1.

[题解](dm-sup-8-supp.md#b18)

<a id="b108"></a>

<strong>21.</strong> Give a big-<em>O</em> estimate for the size of <em>f</em> in Exercise 20 if <em>f</em> is an increasing function.

[答案](dm-answers-8.md#b168)

<a id="b109"></a>

<strong>22.</strong> Find a recurrence relation that describes the number of comparisons used by the following algorithm: Find the largest and second largest elements of a sequence of <em>n</em> numbers recursively by splitting the sequence into two subsequences with an equal number of terms, or where there is one more term in one subsequence than in the other, at each stage. Stop when subsequences with two terms are reached.

[题解](dm-sup-8-supp.md#b19)

<a id="b110"></a>

<strong>23.</strong> Give a big-<em>O</em> estimate for the number of comparisons used by the algorithm described in Exercise 22.

[答案](dm-answers-8.md#b169)

<a id="b111"></a>

<strong>24.</strong> A sequence <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub> is <strong>unimodal</strong> if and only if there is an index <em>m</em>, 1 ≤ <em>m</em> ≤ <em>n</em>, such that <em>a</em><sub><em>i</em></sub> <em>&lt; a</em><sub><em>i</em></sub><sub>+1</sub> when 1 ≤ <em>i &lt; m</em> and <em>a</em><sub><em>i</em></sub> <em>&gt; a</em><sub><em>i</em></sub><sub>+1</sub> when <em>m</em> ≤ <em>i &lt; n</em>. That is, the terms of the sequence strictly increase until the <em>m</em>th term and they strictly decrease after it, which implies that <em>a</em><sub><em>m</em></sub> is the largest term. In this exercise, <em>a</em><sub><em>m</em></sub> will always denote the largest term of the unimodal sequence <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub>.

[题解](dm-sup-8-supp.md#b20)

<a id="b112"></a>

<strong>a)</strong> Show that <em>a</em><sub><em>m</em></sub> is the unique term of the sequence that is greater than both the term immediately preceding it and the term immediately following it.

<a id="b113"></a>

<strong>b)</strong> Show that if <em>a</em><sub><em>i</em></sub> <em>&lt; a</em><sub><em>i</em></sub><sub>+1</sub> where 1 ≤ <em>i &lt; n</em>, then <em>i</em> + 1 ≤ <em>m</em> ≤ <em>n</em>.

<a id="b114"></a>

<strong>c)</strong> Show that if <em>a</em><sub><em>i</em></sub> <em>&gt; a</em><sub><em>i</em></sub><sub>+1</sub> where 1 ≤ <em>i &lt; n</em>, then 1 ≤ <em>m</em> ≤ <em>i</em>.

<a id="b115"></a>

<strong>d)</strong> Develop a divide-and-conquer algorithm for locating the index <em>m</em>. \[<em>Hint:</em> Suppose that <em>i &lt; m &lt; j</em>. Use parts (a), (b), and (c) to determine whether ⌊(<em>i</em>+<em>j</em>)∕2⌋ + 1 ≤ <em>m</em> ≤ <em>n</em>, 1 ≤ <em>m</em> ≤ ⌊(<em>i</em>+<em>j</em>)∕2⌋ − 1, or <em>m</em> = ⌊(<em>i</em> + <em>j</em>)∕2⌋.\]

<a id="b116"></a>

<strong>25.</strong> Show that the algorithm from Exercise 24 has worst-case time complexity <em>O</em>(log <em>n</em>) in terms of the number of comparisons.

[答案](dm-answers-8.md#b170)

<a id="b117"></a>

Let {<em>a</em><sub><em>n</em></sub>} be a sequence of real numbers. The <strong>forward dif</strong><strong>ferences</strong> of this sequence are defined recursively as follows: The <strong>first forward difference</strong> is Δ<em>a</em><sub><em>n</em></sub> = <em>a</em><sub><em>n</em></sub><sub>+1</sub> − <em>a</em><sub><em>n</em></sub>; the <strong>(</strong><strong><em>k</em></strong> <strong>+</strong> <strong>1)st forward difference</strong> Δ<sup><em>k</em></sup><sup>+1</sup><em>a</em><sub><em>n</em></sub> is obtained from Δ<sup><em>k</em></sup><em>a</em><sub><em>n</em></sub> by Δ<sup><em>k</em></sup><sup>+1</sup><em>a</em><sub><em>n</em></sub> = Δ<sup><em>k</em></sup><em>a</em><sub><em>n</em></sub><sub>+1</sub> − Δ<sup><em>k</em></sup><em>a</em><sub><em>n</em></sub>.

<a id="b118"></a>

<strong>26.</strong> Find Δ<em>a</em><sub><em>n</em></sub>, where

[题解](dm-sup-8-supp.md#b24)

<a id="b119"></a>

<strong>a)</strong> <em>a</em><sub><em>n</em></sub> =3.

<a id="b120"></a>

<strong>b)</strong> <em>a</em><sub><em>n</em></sub> =4<em>n</em>+7. <strong>c)</strong> <em>a</em><sub><em>n</em></sub> =<em>n</em><sup>2</sup> +<em>n</em>+1.

<a id="b121"></a>

<strong>27.</strong> Let <em>a</em><sub><em>n</em></sub> = 3<em>n</em><sup>3</sup> + <em>n</em> + 2. Find Δ<sup><em>k</em></sup><em>a</em><sub><em>n</em></sub>, where <em>k</em> equals

[答案](dm-answers-8.md#b171)

<a id="b122"></a>

<strong>a)</strong> 2.

<a id="b123"></a>

<strong>b)</strong> 3.

<a id="b124"></a>

<strong>c)</strong> 4.

<a id="b125"></a>

<strong>∗28.</strong> Suppose that <em>a</em><sub><em>n</em></sub> = <em>P</em>(<em>n</em>), where <em>P</em> is a polynomial of degree <em>d</em>. Prove that Δ<sup><em>d</em></sup><sup>+1</sup><em>a</em><sub><em>n</em></sub> = 0 for all nonnegative integers <em>n</em>.

[题解](dm-sup-8-supp.md#b26)

<a id="b126"></a>

<strong>29.</strong> Let {<em>a</em><sub><em>n</em></sub>} and {<em>b</em><sub><em>n</em></sub>} be sequences of real numbers. Show that

[答案](dm-answers-8.md#b172)

<a id="b127"></a>

Δ(<em>a</em><sub><em>n</em></sub><em>b</em><sub><em>n</em></sub>) = <em>a</em><sub><em>n</em></sub><sub>+1</sub>(Δ<em>b</em><sub><em>n</em></sub>) + <em>b</em><sub><em>n</em></sub>(Δ<em>a</em><sub><em>n</em></sub>)<em>.</em>

<a id="b128"></a>

<strong>30.</strong> Show that if <em>F</em>(<em>x</em>) and <em>G</em>(<em>x</em>) are the generating functions for the sequences {<em>a</em><sub><em>k</em></sub>} and {<em>b</em><sub><em>k</em></sub>}, respectively, and <em>c</em> and <em>d</em> are real numbers, then (<em>cF</em> + <em>dG</em> )(<em>x</em>) is the generating function for {<em>ca</em><sub><em>k</em></sub> + <em>db</em><sub><em>k</em></sub>}.

[题解](dm-sup-8-supp.md#b29)

<a id="b129"></a>

<strong>31.</strong> (<em>Requires calculus</em>) This exercise shows how generating functions can be used to solve the recurrence relation

[答案](dm-answers-8.md#b173)

<a id="b130"></a>

(<em>n</em> + 1)<em>a</em><sub><em>n</em></sub><sub>+1</sub> = <em>a</em><sub><em>n</em></sub> + (1∕<em>n</em>!) for <em>n</em> ≥ 0 with initial condition <em>a</em><sub>0</sub> = 1.

<a id="b131"></a>

<strong>a)</strong> Let <em>G</em>(<em>x</em>) be the generating function for {<em>a</em><sub><em>n</em></sub>}. Show that <em>G</em><sup>′</sup>(<em>x</em>) = <em>G</em>(<em>x</em>) + <em>e</em><sup><em>x</em></sup> and <em>G</em>(0) = 1.

<a id="b132"></a>

<strong>b)</strong> Show from part (a) that (<em>e</em><sup>−</sup><sup><em>x</em></sup><em>G</em>(<em>x</em>))<sup>′</sup> = 1, and conclude that <em>G</em>(<em>x</em>) = <em>xe</em><sup><em>x</em></sup> + <em>e</em><sup><em>x</em></sup>.

<a id="b133"></a>

<strong>c)</strong> Use part (b) to find a closed form for <em>a</em><sub><em>n</em></sub>.

<a id="b134"></a>

<strong>32.</strong> Suppose that 14 students receive an A on the first exam in a discrete mathematics class, and 18 receive an A on the second exam. If 22 students received an A on either the first exam or the second exam, how many students received an A on both exams?

[题解](dm-sup-8-supp.md#b31)

<a id="b135"></a>

<strong>33.</strong> There are 323 farms in Monmouth County that have at least one of horses, cows, and sheep. If 224 have horses, 85 have cows, 57 have sheep, and 18 farms have all three types of animals, how many farms have exactly two of these three types of animals?

[答案](dm-answers-8.md#b174)

<a id="b136"></a>

<strong>34.</strong> Queries to a database of student records at a college produced the following data: There are 2175 students at the college, 1675 of these are not freshmen, 1074 students have taken a course in calculus, 444 students have taken a course in discrete mathematics, 607 students are not freshmen and have taken calculus, 350 students have taken calculus and discrete mathematics, 201 students are not freshmen and have taken discrete mathematics, and 143 students are not freshmen and have taken both calculus and discrete mathematics. Can all the responses to the queries be correct?

[题解](dm-sup-8-supp.md#b32)

<a id="b137"></a>

<strong>35.</strong> Students in the school of mathematics at a university major in one or more of the following four areas: applied mathematics (AM), pure mathematics (PM), operations research (OR), and computer science (CS). How many students are in this school if (including joint majors) there are 23 students majoring in AM; 17 in PM; 44 in OR; 63 in CS; 5 in AM and PM; 8 in AM and CS; 4 in AM and OR; 6 in PM and CS; 5 in PM and OR; 14 in OR and CS; 2 in PM, OR, and CS; 2 in AM, OR, and CS; 1 in PM, AM, and OR; 1 in PM, AM, and CS; and 1 in all four fields.

[答案](dm-answers-8.md#b175)

<a id="b138"></a>

<strong>36.</strong> How many terms are needed when the inclusion–exclusion principle is used to express the number of elements in the union of seven sets if no more than five of these sets have a common element?

[题解](dm-sup-8-supp.md#b33)

<a id="b139"></a>

<strong>37.</strong> How many solutions in positive integers are there to the equation <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + <em>x</em><sub>3</sub> = 20 with 2 <em>&lt; x</em><sub>1</sub> <em>&lt;</em> 6, 6 <em>&lt; x</em><sub>2</sub> <em>&lt;</em> 10, and 0 <em>&lt; x</em><sub>3</sub> <em>&lt;</em> 5?

[答案](dm-answers-8.md#b176)

<a id="b140"></a>

<strong>38.</strong> How many positive integers less than 1,000,000 are

[题解](dm-sup-8-supp.md#b34)

<a id="b141"></a>

<strong>a)</strong> divisible by 2, 3, or 5?

<a id="b142"></a>

<strong>b)</strong> not divisible by 7, 11, or 13?

<a id="b143"></a>

<strong>c)</strong> divisible by 3 but not by 7?

<a id="b144"></a>

<strong>39.</strong> How many positive integers less than 200 are

[答案](dm-answers-8.md#b177)

<a id="b145"></a>

<strong>a)</strong> second or higher powers of integers?

<a id="b146"></a>

<strong>b)</strong> either primes or second or higher powers of integers?

<a id="b147"></a>

<strong>c)</strong> not divisible by the square of an integer greater than 1?

<a id="b148"></a>

<strong>d)</strong> not divisible by the cube of an integer greater than 1?

<a id="b149"></a>

<strong>e)</strong> not divisible by three or more primes?

<a id="b150"></a>

<strong>∗40.</strong> How many ways are there to assign six different jobs to three different employees if the hardest job is assigned to the most experienced employee and the easiest job is assigned to the least experienced employee?

[题解](dm-sup-8-supp.md#b38)

<a id="b151"></a>

<strong>41.</strong> What is the probability that exactly one person is given back the correct hat by a hatcheck person who gives <em>n</em> people their hats back at random?

[答案](dm-answers-8.md#b178)

<a id="b152"></a>

<strong>42.</strong> How many bit strings of length six do not contain four consecutive 1s?

[题解](dm-sup-8-supp.md#b39)

<a id="b153"></a>

<strong>43.</strong> What is the probability that a bit string of length six chosen at random contains at least four 1s?

[答案](dm-answers-8.md#b179)

<a id="b154"></a>

## Computer Projects

<a id="b155"></a>

> <strong>Write programs with these input and output.</strong>

<a id="b156"></a>

<strong>1.</strong> Given a positive integer <em>n</em>, list all the moves required in the Tower of Hanoi puzzle to move <em>n</em> disks from one peg to another according to the rules of the puzzle.

<a id="b157"></a>

<strong>2.</strong> Given a positive integer <em>n</em> and an integer <em>k</em> with 1 ≤ <em>k</em> ≤ <em>n</em>, list all the moves used by the Frame–Stewart algorithm (described in the preamble to [Exercise 38](dm-8-1.md#b191) of [Section 8.1](dm-8-1.md)) to move <em>n</em> disks from one peg to another using four pegs according to the rules of the puzzle.

<a id="b158"></a>

<strong>3.</strong> Given a positive integer <em>n</em>, list all the bit sequences of length <em>n</em> that do not have a pair of consecutive 0s.

<a id="b159"></a>

<strong>4.</strong> Given an integer <em>n</em> greater than 1, write out all ways to parenthesize the product of <em>n</em> + 1 variables.

<a id="b160"></a>

<strong>5.</strong> Given a set of <em>n</em> talks, their start and end times, and the number of attendees at each talk, use dynamic programming to schedule a subset of these talks in a single lecture hall to maximize total attendance.

<a id="b161"></a>

<strong>6.</strong> Given matrices <strong>A</strong><sub><strong>1</strong></sub>, <strong>A</strong><sub><strong>2</strong></sub>, … , <strong>A</strong><sub><strong><em>n</em></strong></sub>, with dimensions <em>m</em><sub>1</sub> × <em>m</em><sub>2</sub><em>, m</em><sub>2</sub> × <em>m</em><sub>3</sub>, … <em>, m</em><sub><em>n</em></sub> × <em>m</em><sub><em>n</em></sub><sub>+1</sub>, respectively, each with integer entries, use dynamic programming, as outlined in [Exercise 57](dm-8-1.md#b232) in [Section 8.1](dm-8-1.md), to find the minimum number of multiplications of integers needed to compute <strong>A</strong><sub><strong>1</strong></sub><strong>A</strong><sub><strong>2</strong></sub> ⋯ <strong>A</strong><sub><strong><em>n</em></strong></sub>.

<a id="b162"></a>

<strong>7.</strong> Given a recurrence relation <em>a</em><sub><em>n</em></sub> = <em>c</em><sub>1</sub><em>a</em><sub><em>n</em></sub><sub>−1</sub> + <em>c</em><sub>2</sub><em>a</em><sub><em>n</em></sub><sub>−2</sub>, where <em>c</em><sub>1</sub> and <em>c</em><sub>2</sub> are real numbers, initial conditions <em>a</em><sub>0</sub> = <em>C</em><sub>0</sub> and <em>a</em><sub>1</sub> = <em>C</em><sub>1</sub>, and a positive integer <em>k</em>, find <em>a</em><sub><em>k</em></sub> using iteration.

<a id="b163"></a>

<strong>8.</strong> Given a recurrence relation <em>a</em><sub><em>n</em></sub> = <em>c</em><sub>1</sub><em>a</em><sub><em>n</em></sub><sub>−1</sub> + <em>c</em><sub>2</sub><em>a</em><sub><em>n</em></sub><sub>−2</sub> and initial conditions <em>a</em><sub>0</sub> = <em>C</em><sub>0</sub> and <em>a</em><sub>1</sub> = <em>C</em><sub>1</sub>, determine the unique solution.

<a id="b164"></a>

<strong>9.</strong> Given a recurrence relation of the form <em>f</em> (<em>n</em>) = <em>af</em> (<em>n</em>∕<em>b</em>) + <em>c</em>, where <em>a</em> is a real number, <em>b</em> is a positive integer, and <em>c</em> is a real number, and a positive integer <em>k</em>, find <em>f</em> (<em>b</em><sup><em>k</em></sup>) using iteration.

<a id="b165"></a>

<strong>10.</strong> Given the number of elements in the intersection of three sets, the number of elements in each pairwise intersection of these sets, and the number of elements in each set, find the number of elements in their union.

<a id="b166"></a>

<strong>11.</strong> Given a positive integer <em>n</em>, produce the formula for the number of elements in the union of <em>n</em> sets.

<a id="b167"></a>

<strong>12.</strong> Given positive integers <em>m</em> and <em>n</em>, find the number of onto functions from a set with <em>m</em> elements to a set with <em>n</em> elements.

<a id="b168"></a>

<strong>13.</strong> Given a positive integer <em>n</em>, list all the derangements of the set {1, 2, 3, … <em>, n</em>}.

<a id="b169"></a>

## Computations and Explorations

<a id="b170"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b171"></a>

<strong>1.</strong> Find the exact value of <em>f</em><sub>100</sub>, <em>f</em><sub>500</sub>, and <em>f</em><sub>1000</sub>, where <em>f</em><sub><em>n</em></sub> is the <em>n</em>th Fibonacci number.

<a id="b172"></a>

<strong>2.</strong> Find the smallest Fibonacci number greater than 1,000,000, greater than 1,000,000,000, and greater than 1,000,000,000,000.

<a id="b173"></a>

<strong>3.</strong> Find as many prime Fibonacci numbers as you can. It is unknown whether there are infinitely many of these.

<a id="b174"></a>

<strong>4.</strong> Write out all the moves required to solve the Tower of Hanoi puzzle with 10 disks.

<a id="b175"></a>

<strong>5.</strong> Write out all the moves required to use the Frame–Stewart algorithm to move 20 disks from one peg to another peg using four pegs according to the rules of the Reve’s puzzle.

<a id="b176"></a>

<strong>6.</strong> Verify the Frame conjecture for solving the Reve’s puzzle for <em>n</em> disks for as many integers <em>n</em> as possible by showing that the puzzle cannot be solved using fewer moves than are made by the Frame–Stewart algorithm with the optimal choice of <em>k</em>.

<a id="b177"></a>

<strong>7.</strong> Compute the number of operations required to multiply two integers with <em>n</em> bits for various integers <em>n</em> including 16, 64, 256, and 1024 using the fast multiplication described in [Example 4](dm-8-3.md#b18) of [Section 8.3](dm-8-3.md) and the standard algorithm for multiplying integers ([Algorithm 3](dm-4-2.md#b100) in [Section 4.2](dm-4-2.md)).

<a id="b178"></a>

<strong>8.</strong> Compute the number of operations required to multiply two <em>n</em> × <em>n</em> matrices for various integers <em>n</em> including 4, 16, 64, and 128 using the fast matrix multiplication described in [Example 5](dm-8-3.md#b30) of [Section 8.3](dm-8-3.md) and the standard algorithm for multiplying matrices ([Algorithm 1](dm-3-3.md#b49) in [Section 3.3](dm-3-3.md)).

<a id="b179"></a>

<strong>9.</strong> Find the number of primes not exceeding 10,000 using the method described in [Section 8.6](dm-8-6.md) to find the number of primes not exceeding 100.

<a id="b180"></a>

<strong>10.</strong> List all the derangements of {1, 2, 3, 4, 5, 6, 7, 8}.

<a id="b181"></a>

<strong>11.</strong> Compute the probability that a permutation of <em>n</em> objects is a derangement for all positive integers not exceeding 20 and determine how quickly these probabilities approach the number 1∕<em>e</em>.

<a id="b182"></a>

## Writing Projects

<a id="b183"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b184"></a>

<strong>1.</strong> Find the original source where Fibonacci presented his puzzle about modeling rabbit populations. Discuss this problem and other problems posed by Fibonacci and give some information about Fibonacci himself.

<a id="b185"></a>

<strong>2.</strong> Explain how the Fibonacci numbers arise in a variety of applications, such as in phyllotaxis, the study of arrangement of leaves in plants, in the study of reflections by mirrors, and so on.

<a id="b186"></a>

<strong>3.</strong> Describe different variations of the Tower of Hanoi puzzle, including those with more than three pegs (including the Reve’s puzzle discussed in the text and exercises), those where disk moves are restricted, and those where disks may have the same size. Include what is known about the number of moves required to solve each variation.

<a id="b187"></a>

<strong>4.</strong> Discuss as many different problems as possible where the Catalan numbers arise.

<a id="b188"></a>

<strong>5.</strong> Discuss some of the problems in which Richard Bellman first used dynamic programming.

<a id="b189"></a>

<strong>6.</strong> Describe the role dynamic programming algorithms play in bioinformatics including for DNA sequence comparison, gene comparison, and RNA structure prediction.

<a id="b190"></a>

<strong>7.</strong> Describe the use of dynamic programming in economics including its use to study optimal consumption and saving.

<a id="b191"></a>

<strong>8.</strong> Explain how dynamic programming can be used to solve the egg-dropping puzzle which determines which floors of a multistory building it is safe to drop eggs from without breaking.

<a id="b192"></a>

<strong>9.</strong> Describe the solution of Ulam’s problem (see [Exercise 28](dm-8-3.md#b158) in [Section 8.3](dm-8-3.md)) involving searching with one lie found by Andrzej Pelc.

<a id="b193"></a>

<strong>10.</strong> Discuss variations of Ulam’s problem (see [Exercise 28](dm-8-3.md#b158) in [Section 8.3](dm-8-3.md)) involving searching with more than one lie and what is known about this problem.

<a id="b194"></a>

<strong>11.</strong> Define the convex hull of a set of points in the plane and describe three different algorithms, including a divide-and-conquer algorithm, for finding the convex hull of a set of points in the plane.

<a id="b195"></a>

<strong>12.</strong> Describe how sieve methods are used in number theory. What kind of results have been established using such methods?

<a id="b196"></a>

<strong>13.</strong> Look up the rules of the old French card game of <em>rencon</em><em>tres</em>. Describe these rules and describe the work of Pierre Raymond de Montmort on <em>le</em> <em>problème de rencontres</em>.

<a id="b197"></a>

<strong>14.</strong> Describe how exponential generating functions can be used to solve a variety of counting problems.

<a id="b198"></a>

<strong>15.</strong> Describe the Polyá theory of counting and the kind of counting problems that can be solved using this theory.

<a id="b199"></a>

<strong>16.</strong> The <em>problème des</em> <em>ménages</em> (the problem of the households) asks for the number of ways to arrange <em>n</em> couples around a table so that the sexes alternate and no husband and wife are seated together. Explain the method used by E. Lucas to solve this problem.

<a id="b200"></a>

<strong>17.</strong> Explain how <em>rook polynomials</em> can be used to solve counting problems.
