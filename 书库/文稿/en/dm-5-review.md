# Chapter 5 review and projects

原版第 422–428 页 · [中文](../zh/dm-5-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 5 章　关键术语和结论、复习题](../../references/dm.pdf#page=365)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>sequence:</strong> a function with domain that is a subset of the set of integers

<a id="b3"></a>

<strong>geometric progression:</strong> a sequence of the form <em>a</em>, <em>ar</em>, <em>ar</em><sup>2</sup>, … <em>,</em> where <em>a</em> and <em>r</em> are real numbers

<a id="b4"></a>

<strong>arithmetic progression:</strong> a sequence of the form <em>a</em>, <em>a</em> + <em>d</em>, <em>a</em> + 2<em>d,</em> … <em>,</em> where <em>a</em> and <em>d</em> are real numbers

<a id="b5"></a>

<strong>the principle of mathematical induction:</strong> The statement ∀<em>n P</em>(<em>n</em>) is true if <em>P</em>(1) is true and ∀<em>k</em>\[<em>P</em>(<em>k</em>) → <em>P</em>(<em>k</em> + 1)\] is true.

<a id="b6"></a>

<strong>basis step:</strong> the proof of <em>P</em>(1) in a proof by mathematical induction of ∀<em>nP</em>(<em>n</em>)

<a id="b7"></a>

<strong>inductive step:</strong> the proof of <em>P</em>(<em>k</em>) → <em>P</em>(<em>k</em> + 1) for all positive integers <em>k</em> in a proof by mathematical induction of ∀<em>nP</em>(<em>n</em>)

<a id="b8"></a>

<strong>strong induction:</strong> The statement ∀<em>nP</em>(<em>n</em>) is true if <em>P</em>(1) is true and ∀<em>k</em>\[(<em>P</em>(1) ∧ ⋯ ∧ <em>P</em>(<em>k</em>)) → <em>P</em>(<em>k</em> + 1)\] is true.

<a id="b9"></a>

<strong>well-ordering property:</strong> Every nonempty set of nonnegative integers has a least element.

<a id="b10"></a>

<strong>recursive definition of a function:</strong> a definition of a function that specifies an initial set of values and a rule for obtaining values of this function at integers from its values at smaller integers

<a id="b11"></a>

<strong>recursive definition of a set:</strong> a definition of a set that specifies an initial set of elements in the set and a rule for obtaining other elements from those in the set

<a id="b12"></a>

<strong>structural induction:</strong> a technique for proving results about recursively defined sets

<a id="b13"></a>

<strong>recursive algorithm:</strong> an algorithm that proceeds by reducing a problem to the same problem with smaller input

<a id="b14"></a>

<strong>merge sort:</strong> a sorting algorithm that sorts a list by splitting it in two, sorting each of the two resulting lists, and merging the results into a sorted list

<a id="b15"></a>

<strong>iteration:</strong> a procedure based on the repeated use of operations in a loop

<a id="b16"></a>

<strong>program correctness:</strong> verification that a procedure always produces the correct result

<a id="b17"></a>

<strong>loop invariant:</strong> a property that remains true during every traversal of a loop

<a id="b18"></a>

<strong>initial assertion:</strong> the statement specifying the properties of the input values of a program

<a id="b19"></a>

<strong>final assertion:</strong> the statement specifying the properties the output values should have if the program worked correctly

<a id="b20"></a>

## Review Questions

<a id="b21"></a>

<strong>1. a)</strong> Can you use the principle of mathematical induction to find a formula for the sum of the first <em>n</em> terms of a sequence?

<a id="b22"></a>

<strong>b)</strong> Can you use the principle of mathematical induction to determine whether a given formula for the sum of the first <em>n</em> terms of a sequence is correct?

<a id="b23"></a>

<strong>c)</strong> Find a formula for the sum of the first <em>n</em> even positive integers, and prove it using mathematical induction.

<a id="b24"></a>

<strong>2. a)</strong> For which positive integers <em>n</em> is 11<em>n</em> + 17 ≤ 2<sup><em>n</em></sup>?

<a id="b25"></a>

<strong>b)</strong> Prove the conjecture you made in part (a) using mathematical induction.

<a id="b26"></a>

<strong>3. a)</strong> Which amounts of postage can be formed using only 5-cent and 9-cent stamps?

<a id="b27"></a>

<strong>b)</strong> Prove the conjecture you made using mathematical induction.

<a id="b28"></a>

<strong>c)</strong> Prove the conjecture you made using strong induction.

<a id="b29"></a>

<strong>d)</strong> Find a proof of your conjecture different from the ones you gave in (b) and (c).

<a id="b30"></a>

<strong>4.</strong> Give two different examples of proofs that use strong induction.

<a id="b31"></a>

<strong>5. a)</strong> State the well-ordering property for the set of positive integers.

<a id="b32"></a>

<strong>b)</strong> Use this property to show that every positive integer greater than one can be written as the product of primes.

<a id="b33"></a>

<strong>6. a)</strong> Explain why a function <em>f</em> from the set of positive integers to the set of real numbers is well defined if it is defined recursively by specifying <em>f</em> (1) and a rule for finding <em>f</em> (<em>n</em>) from <em>f</em> (<em>n</em> − 1).

<a id="b34"></a>

<strong>b)</strong> Provide a recursive definition of the function <em>f</em> (<em>n</em>) = (<em>n</em> + 1)!.

<a id="b35"></a>

<strong>7. a)</strong> Give a recursive definition of the Fibonacci numbers.

<a id="b36"></a>

<strong>b)</strong> Show that <em>f</em><sub><em>n</em></sub> <em>&gt; 𝛼</em><sup><em>n</em></sup><sup>−2</sup> whenever <em>n</em> ≥ 3, where <em>f</em><sub><em>n</em></sub> is the <em>n</em>th term of the Fibonacci sequence and 𝛼 = (1 + $\sqrt{5})/2$.

<a id="b37"></a>

<strong>8. a)</strong> Explain why a sequence <em>a</em><sub><em>n</em></sub> is well defined if it is defined recursively by specifying <em>a</em><sub>1</sub> and <em>a</em><sub>2</sub> and a rule for finding <em>a</em><sub><em>n</em></sub> from <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−1</sub> for <em>n</em> = 3, 4, 5, … <em>.</em>

<a id="b38"></a>

<strong>b)</strong> Find the value of <em>a</em><sub><em>n</em></sub> if <em>a</em><sub>1</sub> = 1, <em>a</em><sub>2</sub> = 2, and <em>a</em><sub><em>n</em></sub> = <em>a</em><sub><em>n</em></sub><sub>−1</sub> + <em>a</em><sub><em>n</em></sub><sub>−2</sub> + ⋯ + <em>a</em><sub>1</sub>, for <em>n</em> = 3, 4, 5, … <em>.</em>

<a id="b39"></a>

<strong>9.</strong> Give two examples of how well-formed formulae are defined recursively for different sets of elements and operators.

<a id="b40"></a>

<strong>10. a)</strong> Give a recursive definition of the length of a string.

<a id="b41"></a>

<strong>b)</strong> Use the recursive definition from part (a) and structural induction to prove that <em>l</em>(<em>xy</em>) = <em>l</em>(<em>x</em>) + <em>l</em>(<em>y</em>).

<a id="b42"></a>

<strong>11. a)</strong> What is a recursive algorithm?

<a id="b43"></a>

<strong>b)</strong> Describe a recursive algorithm for computing the sum of <em>n</em> numbers in a sequence.

<a id="b44"></a>

<strong>12.</strong> Describe a recursive algorithm for computing the greatest common divisor of two positive integers.

<a id="b45"></a>

<strong>13. a)</strong> Describe the merge sort algorithm.

<a id="b46"></a>

<strong>b)</strong> Use the merge sort algorithm to put the list 4, 10, 1, 5, 3, 8, 7, 2, 6, 9 in increasing order.

<a id="b47"></a>

<strong>c)</strong> Give a big-<em>O</em> estimate for the number of comparisons used by the merge sort.

<a id="b48"></a>

<strong>14. a)</strong> Does testing a computer program to see whether it produces the correct output for certain input values verify that the program always produces the correct output?

<a id="b49"></a>

<strong>b)</strong> Does showing that a computer program is partially correct with respect to an initial assertion and a final assertion verify that the program always produces the correct output? If not, what else is needed?

<a id="b50"></a>

<strong>15.</strong> What techniques can you use to show that a long computer program is partially correct with respect to an initial assertion and a final assertion?

<a id="b51"></a>

<strong>16.</strong> What is a loop invariant? How is a loop invariant used?

<a id="b52"></a>

## Supplementary Exercises

<a id="b53"></a>

<strong>1.</strong> Use mathematical induction to show that $\tfrac23+\tfrac29+\tfrac2{27}+$ $\cdots+\frac{2}{3^{n}}=1-\frac{1}{3^{n}}$ whenever <em>n</em> is a positive integer.

[答案](dm-answers-5.md#b164)

<a id="b54"></a>

<strong>2.</strong> Use mathematical induction to show that 1<sup>3</sup> + 3<sup>3</sup> + 5<sup>3</sup> + ⋯ + (2<em>n</em> + 1)<sup>3</sup> = (<em>n</em> + 1)<sup>2</sup>(2<em>n</em><sup>2</sup> + 4<em>n</em> + 1) whenever <em>n</em> is a positive integer.

[题解](dm-sup-5-supp.md#b0)

<a id="b55"></a>

<strong>3.</strong> Use mathematical induction to show that 1 ⋅ 2<sup>0</sup> + 2 ⋅ 2<sup>1</sup> + 3 ⋅ 2<sup>2</sup> + ⋯ + <em>n</em> ⋅ 2<sup><em>n</em></sup><sup>−1</sup> = (<em>n</em> − 1) ⋅ 2<sup><em>n</em></sup> + 1 whenever <em>n</em> is a positive integer.

[答案](dm-answers-5.md#b165)

<a id="b56"></a>

<strong>4.</strong> Use mathematical induction to show that

[题解](dm-sup-5-supp.md#b2)

<a id="b57"></a>

$\displaystyle\frac1{1\cdot3}+\frac1{3\cdot5}+\cdots+\frac1{(2n-1)(2n+1)}=\frac n{2n+1}$

<a id="b58"></a>

whenever <em>n</em> is a positive integer.

<a id="b59"></a>

<strong>5.</strong> Show that

[答案](dm-answers-5.md#b166)

<a id="b60"></a>

$\displaystyle\frac1{1\cdot4}+\frac1{4\cdot7}+\cdots+\frac1{(3n-2)(3n+1)}=\frac n{3n+1}$

<a id="b61"></a>

whenever <em>n</em> is a positive integer.

<a id="b62"></a>

<strong>6.</strong> Use mathematical induction to show that 2<sup><em>n</em></sup> <em>&gt; n</em><sup>2</sup> + <em>n</em> whenever <em>n</em> is an integer greater than 4.

[题解](dm-sup-5-supp.md#b5)

<a id="b63"></a>

<strong>7.</strong> Use mathematical induction to show that 2<sup><em>n</em></sup> <em>&gt; n</em><sup>3</sup> whenever <em>n</em> is an integer greater than 9.

[答案](dm-answers-5.md#b167)

<a id="b64"></a>

<strong>8.</strong> Find an integer <em>N</em> such that 2<sup><em>n</em></sup> <em>&gt; n</em><sup>4</sup> whenever <em>n</em> is an integer greater than <em>N</em>. Prove that your result is correct using mathematical induction.

[题解](dm-sup-5-supp.md#b6)

<a id="b65"></a>

<strong>9.</strong> Use mathematical induction to prove that <em>a</em> − <em>b</em> is a factor of <em>a</em><sup><em>n</em></sup> − <em>b</em><sup><em>n</em></sup> whenever <em>n</em> is a positive integer.

[答案](dm-answers-5.md#b168)

<a id="b66"></a>

<strong>10.</strong> Use mathematical induction to prove that 9 divides <em>n</em><sup>3</sup> + (<em>n</em> + 1)<sup>3</sup> + (<em>n</em> + 2)<sup>3</sup> whenever <em>n</em> is a nonnegative integer.

[题解](dm-sup-5-supp.md#b7)

<a id="b67"></a>

<strong>11.</strong> Use mathematical induction to prove that 43 divides 6<sup><em>n</em></sup><sup>+1</sup> + 7<sup>2</sup><sup><em>n</em></sup><sup>−1</sup> for every positive integer <em>n</em>.

[答案](dm-answers-5.md#b169)

<a id="b68"></a>

<strong>12.</strong> Use mathematical induction to prove that 64 divides 3<sup>2</sup><sup><em>n</em></sup><sup>+2</sup> + 56<em>n</em> + 55 for every positive integer <em>n</em>.

[题解](dm-sup-5-supp.md#b8)

<a id="b69"></a>

<strong>13.</strong> Use mathematical induction to prove this formula for the sum of the terms of an arithmetic progression.

[答案](dm-answers-5.md#b170)

<a id="b70"></a>

<em>a</em> + (<em>a</em> + <em>d</em>) + ⋯ + (<em>a</em> + <em>nd</em>) = (<em>n</em> + 1)(2<em>a</em> + <em>nd</em>)∕2

<a id="b71"></a>

<strong>14.</strong> Suppose that <em>a</em><sub><em>j</em></sub> ≡ <em>b</em><sub><em>j</em></sub> (mod <em>m</em>) for <em>j</em> = 1, 2, … <em>, n</em>. Use mathematical induction to prove that

[题解](dm-sup-5-supp.md#b9)

<a id="b72"></a>

<strong>a)</strong> $\sum\limits^{n}_{j=1} a_{j}\equiv\sum\limits^{n}_{j=1} b_{j}\pmod{m}$.

<a id="b73"></a>

<strong>b)</strong> $\prod\limits^{n}_{j=1} a_{j}\equiv\prod\limits^{n}_{j=1} b_{j}\pmod{m}$.

<a id="b74"></a>

<strong>15.</strong> Show that if <em>n</em> is a positive integer, then

[答案](dm-answers-5.md#b171)

<a id="b75"></a>

$\displaystyle\sum_{k=1}^n\frac{k+4}{k(k+1)(k+2)}=\frac{n(3n+7)}{2(n+1)(n+2)}$<em>.</em>

<a id="b76"></a>

<strong>16.</strong> For which positive integers <em>n</em> is <em>n</em> + 6 <em>&lt;</em> (<em>n</em><sup>2</sup> − 8<em>n</em>)∕16? Prove your answer using mathematical induction.

[题解](dm-sup-5-supp.md#b10)

<a id="b77"></a>

<strong>17.</strong> (<em>Requires calculus</em>) Suppose that <em>f</em> (<em>x</em>) = <em>e</em><sup><em>x</em></sup> and <em>g</em>(<em>x</em>) = <em>xe</em><sup><em>x</em></sup>. Use mathematical induction together with the product rule and the fact that <em>f</em><sup>′</sup>(<em>x</em>) = <em>e</em><sup><em>x</em></sup> to prove that <em>g</em><sup>(</sup><sup><em>n</em></sup><sup>)</sup>(<em>x</em>) = (<em>x</em> + <em>n</em>)<em>e</em><sup><em>x</em></sup> whenever <em>n</em> is a positive integer.

[答案](dm-answers-5.md#b172)

<a id="b78"></a>

<strong>18.</strong> (<em>Requires calculus</em>) Suppose that <em>f</em> (<em>x</em>) = <em>e</em><sup><em>x</em></sup> and <em>g</em>(<em>x</em>) = <em>e</em><sup><em>cx</em></sup>, where <em>c</em> is a constant. Use mathematical induction together with the chain rule and the fact that <em>f</em><sup>′</sup>(<em>x</em>) = <em>e</em><sup><em>x</em></sup> to prove that <em>g</em><sup>(</sup><sup><em>n</em></sup><sup>)</sup> = <em>c</em><sup><em>n</em></sup><em>e</em><sup><em>cx</em></sup> whenever <em>n</em> is a positive integer.

[题解](dm-sup-5-supp.md#b13)

<a id="b79"></a>

<strong>∗19.</strong> Formulate a conjecture about which Fibonacci numbers are even, and use a form of mathematical induction to prove your conjecture.

[答案](dm-answers-5.md#b173)

<a id="b80"></a>

<strong>∗20.</strong> Determine which Fibonacci numbers are divisible by 3. Use a form of mathematical induction to prove your conjecture.

[题解](dm-sup-5-supp.md#b14)

<a id="b81"></a>

<strong>∗21.</strong> Prove that <em>f</em><sub><em>k</em></sub><em>f</em><sub><em>n</em></sub> + <em>f</em><sub><em>k</em></sub><sub>+1</sub><em>f</em><sub><em>n</em></sub><sub>+1</sub> = <em>f</em><sub><em>n</em></sub><sub>+</sub><sub><em>k</em></sub><sub>+1</sub> for all nonnegative integers <em>n</em> and <em>k</em>, where <em>f</em><sub><em>i</em></sub> denotes the <em>i</em>th Fibonacci number.

[答案](dm-answers-5.md#b174)

<a id="b82"></a>

Recall from [Example 15](dm-2-4.md#b94) of [Section 2.4](dm-2-4.md) that the sequence of <strong>Lucas numbers</strong> is defined by <em>l</em><sub>0</sub> = 2, <em>l</em><sub>1</sub> = 1, and <em>l</em><sub><em>n</em></sub> = <em>l</em><sub><em>n</em></sub><sub>−1</sub> + <em>l</em><sub><em>n</em></sub><sub>−2</sub> for <em>n</em> = 2, 3, 4, … <em>.</em>

<a id="b83"></a>

<strong>22.</strong> Show that <em>f</em><sub><em>n</em></sub> + <em>f</em><sub><em>n</em></sub><sub>+2</sub> = <em>l</em><sub><em>n</em></sub><sub>+1</sub> whenever <em>n</em> is a positive integer, where <em>f</em><sub><em>i</em></sub> and <em>l</em><sub><em>i</em></sub> are the <em>i</em>th Fibonacci number and <em>i</em>th Lucas number, respectively.

[题解](dm-sup-5-supp.md#b17)

<a id="b84"></a>

<strong>23.</strong> Show that $l^{2}_{0}+l^{2}_{1}+\cdots+l^{2}_{n}=l_{n}l_{n+1}+2$ whenever <em>n</em> is a nonnegative integer and <em>l</em><sub><em>i</em></sub> is the <em>i</em>th Lucas number.

[答案](dm-answers-5.md#b175)

<a id="b85"></a>

<strong>∗24.</strong> Use mathematical induction to show that the product of any <em>n</em> consecutive positive integers is divisible by <em>n</em>!. \[<em>Hint:</em> Use the identity <em>m</em>(<em>m</em> + 1) ⋯ (<em>m</em> + <em>n</em> − 1)∕<em>n</em>! = (<em>m</em> − 1)<em>m</em>(<em>m</em> + 1) ⋯ (<em>m</em> + <em>n</em> − 2)∕<em>n</em>! + <em>m</em>(<em>m</em>+ 1) ⋯ (<em>m</em> + <em>n</em> − 2)∕(<em>n</em> − 1)!.\]

[题解](dm-sup-5-supp.md#b18)

<a id="b86"></a>

<strong>25.</strong> Use mathematical induction to show that (cos <em>x</em> + <em>i</em> sin <em>x</em>)<sup><em>n</em></sup> = cos <em>nx</em> + <em>i</em> sin <em>nx</em> whenever <em>n</em> is a positive integer. (Here <em>i</em> is the square root of −1.) \[<em>Hint:</em> Use the identities cos(<em>a</em> + <em>b</em>) = cos <em>a</em> cos <em>b</em> − sin <em>a</em> sin <em>b</em> and sin(<em>a</em> + <em>b</em>) = sin <em>a</em> cos <em>b</em> + cos <em>a</em> sin <em>b</em>.\]

[答案](dm-answers-5.md#b176)

<a id="b87"></a>

<strong>∗26.</strong> Use mathematical induction to show that $\sum^{n}_{j=1}\cos jx=$ cos\[(<em>n</em> + 1)<em>x</em>∕2\] sin(<em>nx</em>∕2)∕ sin(<em>x</em>∕2) whenever <em>n</em> is a positive integer and sin(<em>x</em>∕2) ≠ 0.

[题解](dm-sup-5-supp.md#b25)

<a id="b88"></a>

<strong>27.</strong> Use mathematical induction to prove that $\sum^{n}_{j=1}j^{2}2^{j}=$ <em>n</em><sup>2</sup>2<sup><em>n</em></sup><sup>+1</sup> − <em>n</em>2<sup><em>n</em></sup><sup>+2</sup> + 3 ⋅ 2<sup><em>n</em></sup><sup>+1</sup> − 6 for every positive integer <em>n</em>.

[答案](dm-answers-5.md#b177)

<a id="b89"></a>

<strong>28.</strong> (<em>Requires</em> <em>calculus</em>) Suppose that the sequence <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub>, … is recursively defined by <em>x</em><sub>1</sub> = 0 and $x_{n+1}=\sqrt{x_{n}+6}$.

[题解](dm-sup-5-supp.md#b37)

<a id="b90"></a>

<strong>a)</strong> Use mathematical induction to show that <em>x</em><sub>1</sub> <em>&lt; x</em><sub>2</sub> <em>&lt;</em> ⋯ <em>&lt; x</em><sub><em>n</em></sub> <em>&lt;</em> ⋯, that is, the sequence {<em>x</em><sub><em>n</em></sub>} is monotonically increasing.

<a id="b91"></a>

<strong>b)</strong> Use mathematical induction to prove that <em>x</em><sub><em>n</em></sub> <em>&lt;</em> 3 for <em>n</em> = 1, 2, … <em>.</em>

<a id="b92"></a>

<strong>c)</strong> Show that lim<sub><em>n</em></sub><sub>→∞</sub> <em>x</em><sub><em>n</em></sub> = 3.

<a id="b93"></a>

<strong>29.</strong> Show if <em>n</em> is a positive integer with <em>n</em> ≥ 2, then

[答案](dm-answers-5.md#b178)

<a id="b94"></a>

$\displaystyle\sum_{j=2}^n\frac1{j^2-1}=\frac{(n-1)(3n+2)}{4n(n+1)}$ <em>.</em>

<a id="b95"></a>

<strong>30.</strong> Use mathematical induction to prove [Theorem 1](dm-4-2.md#b6) in [Section 4.2](dm-4-2.md), that is, show if <em>b</em> is an integer, where <em>b &gt;</em> 1, and <em>n</em> is a positive integer, then <em>n</em> can be expressed uniquely in the form <em>n</em> = <em>a</em><sub><em>k</em></sub><em>b</em><sup><em>k</em></sup> + <em>a</em><sub><em>k</em></sub><sub>−1</sub><em>b</em><sup><em>k</em></sup><sup>−1</sup> + ⋯ + <em>a</em><sub>1</sub><em>b</em> + <em>a</em><sub>0</sub>.

[题解](dm-sup-5-supp.md#b41)

<a id="b96"></a>

<strong>∗31.</strong> A <strong>lattice point</strong> in the plane is a point (<em>x, y</em>) where both <em>x</em> and <em>y</em> are integers. Use mathematical induction to show that at least <em>n</em> + 1 straight lines are needed to ensure that every lattice point (<em>x, y</em>) with <em>x</em> ≥ 0, <em>y</em> ≥ 0, and <em>x</em> + <em>y</em> ≤ <em>n</em> lies on one of these lines.

[答案](dm-answers-5.md#b179)

<a id="b97"></a>

<strong>32.</strong> (<em>Requires calculus</em>) Use mathematical induction and the product rule to show that if <em>n</em> is a positive integer and <em>f</em><sub>1</sub>(<em>x</em>)<em>, f</em><sub>2</sub>(<em>x</em>), … <em>, f</em><sub><em>n</em></sub>(<em>x</em>), are all differentiable functions, then

[题解](dm-sup-5-supp.md#b49)

<a id="b98"></a>

$\displaystyle\frac{(f_1(x)f_2(x)\cdots f_n(x))'}{f_1(x)f_2(x)\cdots f_n(x)}$

<a id="b99"></a>

$\displaystyle{}=\frac{f_1'(x)}{f_1(x)}+\frac{f_2'(x)}{f_2(x)}+\cdots+\frac{f_n'(x)}{f_n(x)}$ <em>.</em>

<a id="b100"></a>

<strong>33.</strong> (<em>Requires material in [Section 2.6](dm-2-6.md)</em>) Suppose that <strong>B</strong> = <strong>MAM</strong><sup>−1</sup>, where <strong>A</strong> and <strong>B</strong> are <em>n</em> × <em>n</em> matrices and <strong>M</strong> is invertible. Show that <strong>B</strong><sup><em>k</em></sup> = <strong>MA</strong><sup><em>k</em></sup><strong>M</strong><sup>−1</sup> for all positive integers <em>k</em>. (Consult both the text of [Section 2.6](dm-2-6.md) and the preamble to [Exercise 18](dm-2-6.md#b132) of [Section 2.6](dm-2-6.md).)

[答案](dm-answers-5.md#b180)

<a id="b101"></a>

<strong>34.</strong> Use mathematical induction to show that if you draw lines in the plane you only need two colors to color the regions formed so that no two regions that have an edge in common have a common color.

[题解](dm-sup-5-supp.md#b54)

<a id="b102"></a>

<strong>35.</strong> Show that <em>n</em>! can be represented as the sum of <em>n</em> of its distinct positive divisors whenever <em>n</em> ≥ 3. \[<em>Hint:</em> Use inductive loading. First try to prove this result using mathematical induction. By examining where your proof fails, find a stronger statement that you can easily prove using mathematical induction.\]

[答案](dm-answers-5.md#b181)

<a id="b103"></a>

<strong>∗36.</strong> Use mathematical induction to prove that if <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub> are positive real numbers with <em>n</em> ≥ 2, then

[题解](dm-sup-5-supp.md#b55)

<a id="b104"></a>

$\displaystyle\left(x_1+\frac1{x_1}\right)\left(x_2+\frac1{x_2}\right)\cdots\left(x_n+\frac1{x_n}\right)\ge$

<a id="b105"></a>

$\displaystyle\left(x_1+\frac1{x_2}\right)\left(x_2+\frac1{x_3}\right)\cdots\left(x_{n-1}+\frac1{x_n}\right)\left(x_n+\frac1{x_1}\right)$

<a id="b106"></a>

<strong>37.</strong> Use mathematical induction to prove that if <em>n</em> people stand in a line, where <em>n</em> is a positive integer, and if the first person in the line is a woman and the last person in line is a man, then somewhere in the line there is a woman directly in front of a man.

[答案](dm-answers-5.md#b182)

<a id="b107"></a>

<strong>∗38.</strong> Suppose that for every pair of cities in a country there is a direct one-way road connecting them in one direction or the other. Use mathematical induction to show that there is a city that can be reached from every other city either directly or via exactly one other city.

[题解](dm-sup-5-supp.md#b66)

<a id="b108"></a>

<strong>39.</strong> Use mathematical induction to show that when <em>n</em> circles divide the plane into regions, these regions can be colored with two different colors such that no regions with a common boundary are colored the same.

[答案](dm-answers-5.md#b183)

<a id="b109"></a>

<strong>∗40.</strong> Suppose that among a group of cars on a circular track there is enough fuel for one car to complete a lap. Use mathematical induction to show that there is a car in the group that can complete a lap by obtaining gas from other cars as it travels around the track.

[题解](dm-sup-5-supp.md#b67)

<a id="b110"></a>

<strong>41.</strong> Show that if <em>n</em> is a positive integer, then

[答案](dm-answers-5.md#b184)

<a id="b111"></a>

$\displaystyle\sum_{j=1}^n(2j-1)\left(\sum_{k=j}^n1/k\right)=n(n+1)/2$<em>.</em>

<a id="b112"></a>

<strong>42.</strong> Use mathematical induction to show that if <em>a</em>, <em>b</em>, and <em>c</em> are the lengths of the sides of a right triangle, where <em>c</em> is the length of the hypotenuse, then <em>a</em><sup><em>n</em></sup> + <em>b</em><sup><em>n</em></sup> <em>&lt; c</em><sup><em>n</em></sup> for all integers <em>n</em> with <em>n</em> ≥ 3.

[题解](dm-sup-5-supp.md#b68)

<a id="b113"></a>

<strong>∗43.</strong> Use mathematical induction to show that if <em>n</em> is a positive integers, the sequence $2\bmod n,2^{2}\bmod n,2^{2^{2}}\bmod n$, $2^{2^{2^{2}}}\bmod n,\ldots$ is eventually constant (that is, all terms after a finite number of terms are all the same).

[答案](dm-answers-5.md#b185)

<a id="b114"></a>

<strong>44.</strong> A <strong>unit</strong> or <strong>Egyptian fraction</strong> is a fraction of the form 1∕<em>n</em>, where <em>n</em> is a positive integer. In this exercise, we will use strong induction to show that a greedy algorithm can be used to express every rational number <em>p</em>∕<em>q</em> with 0 <em>&lt; p</em>∕<em>q &lt;</em> 1 as the sum of distinct unit fractions. At each step of the algorithm, we find the smallest positive integer <em>n</em> such that 1∕<em>n</em> can be added to the sum without exceeding <em>p</em>∕<em>q</em>. For example, to express 5∕7 we first start the sum with 1∕2. Because 5∕7 − 1∕2 = 3∕14 we add 1∕5 to the sum because 5 is the smallest positive integer <em>k</em> such that 1∕<em>k &lt;</em> 3∕14. Because 3∕14 − 1∕5 = 1∕70, the algorithm terminates, showing that 5∕7 = 1∕2 + 1∕5 + 1∕70. Let <em>T</em>(<em>p</em>) be the statement that this algorithm terminates for all rational numbers <em>p</em>∕<em>q</em> with 0 <em>&lt; p</em>∕<em>q &lt;</em> 1. We will prove that the algorithm always terminates by showing that <em>T</em>(<em>p</em>) holds for all positive integers <em>p</em>.

[题解](dm-sup-5-supp.md#b74)

<a id="b115"></a>

<strong>a)</strong> Show that the basis step <em>T</em>(1) holds.

<a id="b116"></a>

<strong>b)</strong> Suppose that <em>T</em>(<em>k</em>) holds for positive integers <em>k</em> with <em>k &lt; p</em>. That is, assume that the algorithm terminates for all rational numbers <em>k</em>∕<em>r</em>, where 1 ≤ <em>k &lt; p</em>. Show that if we start with <em>p</em>∕<em>q</em> and the fraction 1∕<em>n</em> is selected in the first step of the algorithm, then <em>p</em>∕<em>q</em> = <em>p</em><sup>′</sup>∕<em>q</em><sup>′</sup> + 1∕<em>n</em>, where <em>p</em><sup>′</sup> = <em>np</em> − <em>q</em> and <em>q</em><sup>′</sup> = <em>nq</em>. After considering the case where <em>p</em>∕<em>q</em> = 1∕<em>n</em>, use the inductive hypothesis to show that the greedy algorithm terminates when it begins with <em>p</em><sup>′</sup>∕<em>q</em><sup>′</sup> and complete the inductive step.

<a id="b117"></a>

The <strong>McCarthy 91 function</strong> (defined by John McCarthy, one of the founders of artificial intelligence) is defined using the rule

<a id="b118"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;font-size:clamp(.9em,4.25vw,1em)"><mstyle displaystyle="true"><mrow><mi>M</mi><mo>(</mo><mi>n</mi><mo>)</mo><mo lspace=".16em" rspace=".16em">=</mo></mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">{</mo><mtable><mtr><mtd style="text-align:left;padding:0.2em 0.31em"><mi>n</mi><mo lspace=".16em" rspace=".16em">−</mo><mn>10</mn></mtd><mtd style="text-align:left;padding:0.2em 0.31em"><mtext style="font-family:Cambria,SimSun,serif">if</mtext><mspace width="0.26em"></mspace><mi>n</mi><mo lspace=".16em" rspace=".16em">&gt;</mo><mn>100</mn></mtd></mtr><mtr><mtd style="text-align:left;padding:0.2em 0.31em"><mi>M</mi><mo>(</mo><mi>M</mi><mo>(</mo><mi>n</mi><mo lspace=".16em" rspace=".16em">+</mo><mn>11</mn><mo>)</mo><mo>)</mo></mtd><mtd style="text-align:left;padding:0.2em 0.31em"><mtext style="font-family:Cambria,SimSun,serif">if</mtext><mspace width="0.26em"></mspace><mi>n</mi><mo lspace=".16em" rspace=".16em">≤</mo><mn>100</mn></mtd></mtr></mtable></mrow></mstyle></math>

<a id="b119"></a>

for all positive integers <em>n</em>.

<a id="b120"></a>

<strong>45.</strong> By successively using the defining rule for <em>M</em>(<em>n</em>), find

[答案](dm-answers-5.md#b186)

<a id="b121"></a>

<strong>a)</strong> <em>M</em>(102).

<a id="b122"></a>

<strong>b)</strong> <em>M</em>(101).

<a id="b123"></a>

<strong>c)</strong> <em>M</em>(99).

<a id="b124"></a>

<strong>d)</strong> <em>M</em>(97).

<a id="b125"></a>

<strong>e)</strong> <em>M</em>(87).

<a id="b126"></a>

<strong>f)</strong> <em>M</em>(76).

<a id="b127"></a>

<strong>∗∗46.</strong> Show that the function <em>M</em>(<em>n</em>) is a well-defined function from the set of positive integers to the set of positive integers. \[<em>Hint:</em> Prove that <em>M</em>(<em>n</em>) = 91 for all positive integers <em>n</em> with <em>n</em> ≤ 101.\]

[题解](dm-sup-5-supp.md#b76)

<a id="b128"></a>

<strong>47.</strong> Is this proof that

[答案](dm-answers-5.md#b187)

<a id="b129"></a>

$\displaystyle\frac1{1\cdot2}+\frac1{2\cdot3}+\cdots+\frac1{(n-1)n}=\frac32-\frac1n$<em>,</em> whenever <em>n</em> is a positive integer, correct? Justify your answer.

<a id="b130"></a>

<em>Basis step:</em> The result is true when <em>n</em> = 1 because

<a id="b131"></a>

$\displaystyle\frac1{1\cdot2}=\frac32-\frac11$<em>.</em>

<a id="b132"></a>

<em>Inductive step:</em> Assume that the result is true for <em>n</em>. Then

<a id="b133"></a>

$\displaystyle\frac1{1\cdot2}+\frac1{2\cdot3}+\cdots+\frac1{(n-1)n}+\frac1{n(n+1)}$

<a id="b134"></a>

$\displaystyle{}=\frac32-\frac1n+\left(\frac1n-\frac1{n+1}\right)$

<a id="b135"></a>

$=\dfrac{3}{2}-\dfrac{1}{n+1}$<em>.</em>

<a id="b136"></a>

Hence, the result is true for <em>n</em> + 1 if it is true for <em>n</em>. This completes the proof.

<a id="b137"></a>

<strong>48.</strong> Suppose that <em>A</em><sub>1</sub><em>, A</em><sub>2</sub>, … <em>, A</em><sub><em>n</em></sub> are a collection of sets. Suppose that <em>R</em><sub>2</sub> = <em>A</em><sub>1</sub> <em>⊕ A</em><sub>2</sub> and <em>R</em><sub><em>k</em></sub> = <em>R</em><sub><em>k</em></sub><sub>−1</sub> <em>⊕ A</em><sub><em>k</em></sub> for <em>k</em> = 3, 4, … <em>, n</em>. Use mathematical induction to prove that <em>x</em> ∈ <em>R</em><sub><em>n</em></sub> if and only if <em>x</em> belongs to an odd number of the sets <em>A</em><sub>1</sub><em>, A</em><sub>2</sub>, … <em>, A</em><sub><em>n</em></sub>. (Recall that <em>S ⊕ T</em> is the symmetric difference of the sets <em>S</em> and <em>T</em> defined in the preamble to [Exercise 38](dm-2-2.md#b280) of [Section 2.2](dm-2-2.md).)

[题解](dm-sup-5-supp.md#b85)

<a id="b138"></a>

<strong>∗49.</strong> Show that <em>n</em> circles divide the plane into <em>n</em><sup>2</sup> − <em>n</em> + 2 regions if every two circles intersect in exactly two points and no three circles contain a common point.

[答案](dm-answers-5.md#b188)

<a id="b139"></a>

<strong>∗50.</strong> Show that <em>n</em> planes divide three-dimensional space into (<em>n</em><sup>3</sup> + 5<em>n</em> + 6)∕6 regions if any three of these planes have exactly one point in common and no four contain a common point.

[题解](dm-sup-5-supp.md#b86)

<a id="b140"></a>

<strong>∗51.</strong> Use the well-ordering property to show that $\sqrt{2}$ is irrational. \[<em>Hint:</em> Assume that $\sqrt{2}$ is rational. Show that the set of positive integers of the form $b\sqrt{2}$ has a least element <em>a</em>. Then show that $a\sqrt{2}-a$ is a smaller positive integer of this form.\]

[答案](dm-answers-5.md#b189)

<a id="b141"></a>

<strong>52.</strong> A set is <strong>well ordered</strong> if every nonempty subset of this set has a least element. Determine whether each of the following sets is well ordered.

[题解](dm-sup-5-supp.md#b88)

<a id="b142"></a>

<strong>a)</strong> the set of integers

<a id="b143"></a>

<strong>b)</strong> the set of integers greater than −100

<a id="b144"></a>

<strong>c)</strong> the set of positive rationals

<a id="b145"></a>

<strong>d)</strong> the set of positive rationals with denominator less than 100

<a id="b146"></a>

<strong>53. a)</strong> Show that if <em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub> are positive integers, then gcd(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>) = gcd(<em>a</em><sub>1</sub><em>, a</em><sub>2</sub>, … <em>, a</em><sub><em>n</em></sub><sub>−2</sub>, gcd(<em>a</em><sub><em>n</em></sub><sub>−1</sub><em>, a</em><sub><em>n</em></sub>)).

[答案](dm-answers-5.md#b190)

<a id="b147"></a>

<strong>b)</strong> Use part (a), together with the Euclidean algorithm, to develop a recursive algorithm for computing the greatest common divisor of a set of <em>n</em> positive integers.

<a id="b148"></a>

<strong>∗54.</strong> Describe a recursive algorithm for writing the greatest common divisor of <em>n</em> positive integers as a linear combination of these integers.

[题解](dm-sup-5-supp.md#b92)

<a id="b149"></a>

<strong>55.</strong> Find an explicit formula for <em>f</em> (<em>n</em>) if <em>f</em> (1) = 1 and <em>f</em> (<em>n</em>) = <em>f</em> (<em>n</em> − 1) + 2<em>n</em> − 1 for <em>n</em> ≥ 2. Prove your result using mathematical induction.

[答案](dm-answers-5.md#b191)

<a id="b150"></a>

<strong>∗∗56.</strong> Give a recursive definition of the set of bit strings that contain twice as many 0s as 1s.

[题解](dm-sup-5-supp.md#b98)

<a id="b151"></a>

<strong>57.</strong> Let <em>S</em> be the set of bit strings defined recursively by 𝜆 ∈ <em>S</em> and 0<em>x</em> ∈ <em>S</em>, <em>x</em>1 ∈ <em>S</em> if <em>x</em> ∈ <em>S</em><em>,</em> where 𝜆 is the empty string.

[答案](dm-answers-5.md#b192)

<a id="b152"></a>

<strong>a)</strong> Find all strings in <em>S</em> of length not exceeding five.

<a id="b153"></a>

<strong>b)</strong> Give an explicit description of the elements of <em>S</em>.

<a id="b154"></a>

<strong>58.</strong> Let <em>S</em> be the set of strings defined recursively by <em>abc</em> ∈ <em>S</em>, <em>bac</em> ∈ <em>S</em>, and <em>acb</em> ∈ <em>S</em>, where <em>a</em>, <em>b</em>, and <em>c</em> are fixed letters; and for all <em>x</em> ∈ <em>S</em>, <em>abcx</em> ∈ <em>S</em>; <em>abxc</em> ∈ <em>S</em>, <em>axbc</em> ∈ <em>S</em>, and <em>xabc</em> ∈ <em>S</em>, where <em>x</em> is a variable representing a string of letters.

[题解](dm-sup-5-supp.md#b99)

<a id="b155"></a>

<strong>a)</strong> Find all elements of <em>S</em> of length eight or less.

<a id="b156"></a>

<strong>b)</strong> Show that every element of <em>S</em> has a length divisible by three.

<a id="b157"></a>

![JOHN MCCARTHY (1927–2011)](../../assets/dm/p0426-photo01.png)

<a id="b158"></a>

> ©  <em>Matthew Naythons/The</em> <em>LIFE Images Collection/</em> <em>Getty Images</em>

<a id="b159"></a>

> JOHN MCCARTHY (1927–2011) John McCarthy was born in Boston. He grew up in Boston and in Los Angeles. He studied mathematics as both an undergraduate and a graduate student, receiving his B.S. in 1948 from the California Institute of Technology and his Ph.D. in 1951 from Princeton. After graduating from Princeton, McCarthy held positions at Princeton, Stanford, Dartmouth, and M.I.T. He held a position at Stanford from 1962 until 1994, and was an emeritus professor there. At Stanford, he was the director of the Artificial Intelligence Laboratory, held a named chair in the School of Engineering, and was a senior fellow at the Hoover Institution. McCarthy was a pioneer in the study of artificial intelligence, a term he coined in 1955. He worked on problems related to the reasoning and information needs required for intelligent computer behavior. McCarthy was among the first computer scientists to design time-sharing computer systems. He developed LISP, a programming language for computing using symbolic expressions. He played an important role in using logic to verify the correctness of computer programs. McCarthy has also worked on the social implications of computer technology. In his later years he worked on the problem of how people and computers make conjectures through assumptions that complications are absent from situations. McCarthy was an advocate of the sustainability of human progress and was optimistic about the future of humanity. In his later years he also wrote science fiction stories. Some of his last work explored the possibility that the world is a computer program written by some higher force. Among the awards McCarthy won are the Turing Award from the Association for Computing Machinery, the Research Excellence Award of the International Conference on Artificial Intelligence, the Kyoto Prize, and the National Medal of Science.

<a id="b160"></a>

The set <em>B</em> of all <strong>balanced strings of parentheses</strong> is defined recursively by 𝜆 ∈ <em>B</em>, where 𝜆 is the empty string; (<em>x</em>) ∈ <em>B</em>, <em>xy</em> ∈ <em>B</em> if <em>x, y</em> ∈ <em>B</em>.

<a id="b161"></a>

<strong>59.</strong> Show that (( )( )) is a balanced string of parentheses and (( ))) is not a balanced string of parentheses.

[答案](dm-answers-5.md#b193)

<a id="b162"></a>

<strong>60.</strong> Find all balanced strings of parentheses with exactly six symbols.

[题解](dm-sup-5-supp.md#b101)

<a id="b163"></a>

<strong>61.</strong> Find all balanced strings of parentheses with four or fewer symbols.

[答案](dm-answers-5.md#b194)

<a id="b164"></a>

<strong>62.</strong> Use induction to show that if <em>x</em> is a balanced string of parentheses, then the number of left parentheses equals the number of right parentheses in <em>x</em>.

[题解](dm-sup-5-supp.md#b102)

<a id="b165"></a>

Define the function <em>N</em> on the set of strings of parentheses by

<a id="b166"></a>

<em>N</em>(𝜆) = 0<em>, N</em>(( ) = 1<em>, N</em>( )) = −1<em>,</em> <em>N</em>(<em>uv</em>) = <em>N</em>(<em>u</em>) + <em>N</em>(<em>v</em>)<em>,</em> where 𝜆 is the empty string, and <em>u</em> and <em>v</em> are strings. It can be shown that <em>N</em> is well defined.

<a id="b167"></a>

<strong>63.</strong> Find

[答案](dm-answers-5.md#b195)

<a id="b168"></a>

<strong>a)</strong> <em>N</em>(( ))<em>.</em>

<a id="b169"></a>

<strong>b)</strong> <em>N</em>( )))( ))(( )<em>.</em>

<a id="b170"></a>

<strong>c)</strong> <em>N</em>((( )(( ))<em>.</em>

<a id="b171"></a>

<strong>d)</strong> <em>N</em>( )((( )))(( )))<em>.</em>

<a id="b172"></a>

<strong>∗∗64.</strong> Show that a string <em>w</em> of parentheses is balanced if and only if <em>N</em>(<em>w</em>) = 0 and <em>N</em>(<em>u</em>) ≥ 0 whenever <em>u</em> is a prefix of <em>w</em>, that is, <em>w</em> = <em>uv</em>.

[题解](dm-sup-5-supp.md#b103)

<a id="b173"></a>

<strong>∗65.</strong> Give a recursive algorithm for finding all balanced strings of parentheses containing <em>n</em> or fewer symbols.

[答案](dm-answers-5.md#b196)

<a id="b174"></a>

<strong>66.</strong> Give a recursive algorithm for finding gcd(<em>a, b</em>), where <em>a</em> and <em>b</em> are nonnegative integers not both zero, based on these facts: gcd(<em>a, b</em>) = gcd(<em>b, a</em>) if <em>a &gt; b</em>, gcd(0<em>, b</em>) = <em>b</em>, gcd(<em>a, b</em>) = 2 gcd(<em>a</em>∕2<em>, b</em>∕2) if <em>a</em> and <em>b</em> are even, gcd(<em>a, b</em>) = gcd(<em>a</em>∕2<em>, b</em>) if <em>a</em> is even and <em>b</em> is odd, and gcd(<em>a, b</em>) = gcd(<em>a, b</em> − <em>a</em>).

[题解](dm-sup-5-supp.md#b105)

<a id="b175"></a>

<strong>67.</strong> Verify the program segment <strong>if</strong> <em>x &gt; y</em> <strong>then</strong> <em>x</em> := <em>y</em> with respect to the initial assertion <strong>T</strong> and the final assertion <em>x</em> ≤ <em>y</em>.

[答案](dm-answers-5.md#b198)

<a id="b176"></a>

<strong>∗68.</strong> Develop a rule of inference for verifying recursive programs and use it to verify the recursive algorithm for computing factorials given as [Algorithm 1](dm-5-4.md#b10) in [Section 5.4](dm-5-4.md).

[题解](dm-sup-5-supp.md#b107)

<a id="b177"></a>

<strong>69.</strong> Devise a recursive algorithm that counts the number of times the integer 0 occurs in a list of integers.

[答案](dm-answers-5.md#b199)

<a id="b178"></a>

Exercises 70–77 deal with some unusual sequences, informally called <strong>self-generating sequences</strong>, produced by simple recurrence relations or rules. In particular, Exercises 70–75 deal with the sequence {<em>a</em>(<em>n</em>)} defined by <em>a</em>(<em>n</em>) = <em>n</em> − <em>a</em>(<em>a</em>(<em>n</em> − 1)) for <em>n</em> ≥ 1 and <em>a</em>(0) = 0. (This sequence, as well as those in Exercises 74 and 75, are defined in Douglas Hofstader’s fascinating book <em>Gödel, Escher, Bach</em> (\[Ho99\]).

<a id="b179"></a>

<strong>70.</strong> Find the first 10 terms of the sequence {<em>a</em>(<em>n</em>)} defined in the preamble to this exercise.

[题解](dm-sup-5-supp.md#b108)

<a id="b180"></a>

<strong>∗71.</strong> Prove that this sequence is well defined. That is, show that <em>a</em>(<em>n</em>) is uniquely defined for all nonnegative integers <em>n</em>.

[答案](dm-answers-5.md#b201)

<a id="b181"></a>

<strong>∗∗72.</strong> Prove that <em>a</em>(<em>n</em>) = ⌊(<em>n</em> + 1)𝜇⌋ where $\mu=(-1+\sqrt{5})/2$. \[<em>Hint:</em> First show for all <em>n &gt;</em> 0 that (<em>𝜇n</em> − ⌊<em>𝜇n</em>⌋) + (𝜇<sup>2</sup><em>n</em> − ⌊𝜇<sup>2</sup><em>n</em>⌋) = 1. Then show for all real numbers 𝛼 with 0 ≤ <em>𝛼 &lt;</em> 1 and 𝛼 ≠ 1 − 𝜇 that ⌊(1 + 𝜇)(1 − 𝛼)⌋ + ⌊𝛼 + 𝜇⌋ = 1, considering the cases 0 ≤ <em>𝛼 &lt;</em> 1 − 𝜇 and 1 − <em>𝜇 &lt; 𝛼 &lt;</em> 1 separately.\]

[题解](dm-sup-5-supp.md#b110)

<a id="b182"></a>

<strong>∗73.</strong> Use the formula from Exercise 72 to show that <em>a</em>(<em>n</em>) = <em>a</em>(<em>n</em> − 1) if <em>𝜇n</em> − ⌊<em>𝜇n</em>⌋ <em>&lt;</em> 1 − 𝜇 and <em>a</em>(<em>n</em>) = <em>a</em>(<em>n</em> − 1) + 1 otherwise.

[答案](dm-answers-5.md#b202)

<a id="b183"></a>

<strong>74.</strong> Find the first 10 terms of each of the following self-generating sequences:

[题解](dm-sup-5-supp.md#b112)

<a id="b184"></a>

<strong>a)</strong> <em>a</em>(<em>n</em>) = <em>n</em> − <em>a</em>(<em>a</em>(<em>a</em>(<em>n</em> − 1))) for <em>n</em> ≥ 1, <em>a</em>(0) = 0

<a id="b185"></a>

<strong>b)</strong> <em>a</em>(<em>n</em>) = <em>n</em> − <em>a</em>(<em>a</em>(<em>a</em>(<em>a</em>(<em>n</em> − 1)))) for <em>n</em> ≥ 1, <em>a</em>(0) = 0

<a id="b186"></a>

<strong>c)</strong> <em>a</em>(<em>n</em>) = <em>a</em>(<em>n</em> − <em>a</em>(<em>n</em> − 1)) + <em>a</em>(<em>n</em> − <em>a</em>(<em>n</em> − 2)) for <em>n</em> ≥ 3, <em>a</em>(1) = 1 and <em>a</em>(2) = 1

<a id="b187"></a>

<strong>75.</strong> Find the first 10 terms of both the sequences <em>m</em>(<em>n</em>) and <em>f</em> (<em>n</em>) defined by the following pair of interwoven recurrence relations: <em>m</em>(<em>n</em>) = <em>n</em> − <em>f</em> (<em>m</em>(<em>n</em> − 1)), <em>f</em> (<em>n</em>) = <em>n</em> − <em>m</em>(<em>f</em> (<em>n</em> − 1)) for <em>n</em> ≥ 1, <em>f</em> (0) = 1 and <em>m</em>(0) = 0.

[答案](dm-answers-5.md#b203)

<a id="b188"></a>

<strong>Golomb’s self-generating sequence</strong> is the unique nondecreasing sequence of positive integers <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, <em>a</em><sub>3</sub>, … that has the property that it contains exactly <em>a</em><sub><em>k</em></sub> occurrences of <em>k</em> for each positive integer <em>k</em>.

<a id="b189"></a>

<strong>76.</strong> Find the first 20 terms of Golomb’s self-generating sequence.

[题解](dm-sup-5-supp.md#b119)

<a id="b190"></a>

<strong>∗77.</strong> Show that if <em>f</em> (<em>n</em>) is the largest integer <em>m</em> such that <em>a</em><sub><em>m</em></sub> = <em>n</em>, where <em>a</em><sub><em>m</em></sub> is the <em>m</em>th term of Golomb’s self-generating sequence, then $f(n)=\sum^{n}_{k=1}a_{k}$ and $f(f(n))=\sum^{n}_{k=1}ka_{k}$.

[答案](dm-answers-5.md#b204)

<a id="b191"></a>

## Computer Projects

<a id="b192"></a>

> <strong>Write programs with these input and output.</strong>

<a id="b193"></a>

<strong>∗∗1.</strong> Given a 2<sup><em>n</em></sup> × 2<sup><em>n</em></sup> checkerboard with one square missing, construct a tiling of this checkerboard using right triominoes.

<a id="b194"></a>

<strong>∗∗2.</strong> Generate all well-formed formulae for expressions involving the variables <em>x</em>, <em>y</em>, and <em>z</em> and the operators {+<em>,</em> ∗<em>,</em> ∕, −} with <em>n</em> or fewer symbols.

<a id="b195"></a>

<strong>∗∗3.</strong> Generate all well-formed formulae for propositions with <em>n</em> or fewer symbols where each symbol is <strong>T</strong>, <strong>F</strong>, one of the propositional variables <em>p</em> and <em>q</em>, or an operator from {¬, ∨, ∧, →, ↔}.

<a id="b196"></a>

<strong>4.</strong> Given a string, find its reversal.

<a id="b197"></a>

<strong>5.</strong> Given a real number <em>a</em> and a nonnegative integer <em>n</em>, find <em>a</em><sup><em>n</em></sup> using recursion.

<a id="b198"></a>

<strong>6.</strong> Given a real number <em>a</em> and a nonnegative integer <em>n</em>, find $a^{2^{n}}$ using recursion.

<a id="b199"></a>

<strong>∗7.</strong> Given a real number <em>a</em> and a nonnegative integer <em>n</em>, find <em>a</em><sup><em>n</em></sup> using the binary expansion of <em>n</em> and a recursive algorithm for computing $a^{2^{k}}$ .

<a id="b200"></a>

<strong>8.</strong> Given two integers not both zero, find their greatest common divisor using recursion.

<a id="b201"></a>

<strong>9.</strong> Given a list of integers and an element <em>x</em>, locate <em>x</em> in this list using a recursive implementation of a linear search.

<a id="b202"></a>

<strong>10.</strong> Given a list of integers and an element <em>x</em>, locate <em>x</em> in this list using a recursive implementation of a binary search.

<a id="b203"></a>

<strong>11.</strong> Given a nonnegative integer <em>n</em>, find the <em>n</em>th Fibonacci number using iteration.

<a id="b204"></a>

<strong>12.</strong> Given a nonnegative integer <em>n</em>, find the <em>n</em>th Fibonacci number using recursion.

<a id="b205"></a>

<strong>13.</strong> Given a positive integer, find the number of partitions of this integer. (See [Exercise 49](dm-5-3.md#b301) of [Section 5.3](dm-5-3.md).)

<a id="b206"></a>

<strong>14.</strong> Given positive integers <em>m</em> and <em>n</em>, find <em>A</em>(<em>m, n</em>), the value of Ackermann’s function at the pair (<em>m, n</em>). (See the preamble to [Exercise 50](dm-5-3.md#b309) of [Section 5.3](dm-5-3.md).)

<a id="b207"></a>

<strong>15.</strong> Given a list of integers, sort these integers using the merge sort.

<a id="b208"></a>

## Computations and Explorations

<a id="b209"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b210"></a>

<strong>1.</strong> What are the largest values of <em>n</em> for which <em>n</em>! has fewer than 100 decimal digits and fewer than 1000 decimal digits?

<a id="b211"></a>

<strong>2.</strong> Determine which Fibonacci numbers are divisible by 5, which are divisible by 7, and which are divisible by 11. Prove that your conjectures are correct.

<a id="b212"></a>

<strong>3.</strong> Construct tilings using right triominoes of various 16 × 16, 32 × 32, and 64 × 64 checkerboards with one square missing.

<a id="b213"></a>

<strong>4.</strong> Explore which <em>m</em> × <em>n</em> checkerboards can be completely covered by right triominoes. Can you make a conjecture that answers this question?

<a id="b214"></a>

<strong>∗∗5.</strong> Implement an algorithm for determining whether a point is in the interior or exterior of a simple polygon.

<a id="b215"></a>

<strong>∗∗6.</strong> Implement an algorithm for triangulating a simple polygon.

<a id="b216"></a>

<strong>7.</strong> Which values of Ackermann’s function are small enough that you are able to compute them?

<a id="b217"></a>

<strong>8.</strong> Compare either the number of operations or the time needed to compute Fibonacci numbers recursively versus that needed to compute them iteratively.

<a id="b218"></a>

## Writing Projects

<a id="b219"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b220"></a>

<strong>1.</strong> Describe the origins of mathematical induction. Who were the first people to use it and to which problems did they apply it?

<a id="b221"></a>

<strong>2.</strong> Explain how to prove the Jordan curve theorem for simple polygons and describe an algorithm for determining whether a point is in the interior or exterior of a simple polygon.

<a id="b222"></a>

<strong>3.</strong> Describe how the triangulation of simple polygons is used in some key algorithms in computational geometry.

<a id="b223"></a>

<strong>4.</strong> Describe a variety of different applications of the Fibonacci numbers to the biological and the physical sciences.

<a id="b224"></a>

<strong>5.</strong> Discuss the uses of Ackermann’s function both in the theory of recursive definitions and in the analysis of the complexity of algorithms for set unions.

<a id="b225"></a>

<strong>6.</strong> Give the recursive definition of <em>Knuth’s</em> <em>up-arrow notation</em> and illustrate its use with a variety of examples, including how it can be used to express values of the Ackermann function (defined in the preamble of [Exercise 50](dm-5-3.md#b309) in [Section 5.3](dm-5-3.md)).

<a id="b226"></a>

<strong>7.</strong> Discuss some of the various methodologies used to establish the correctness of programs and compare them to Hoare’s methods described in [Section 5.5](dm-5-5.md).

<a id="b227"></a>

<strong>8.</strong> Explain how the ideas and concepts of program correctness can be extended to prove that operating systems are secure.
