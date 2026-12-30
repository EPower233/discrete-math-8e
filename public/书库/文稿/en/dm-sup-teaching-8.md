# Chapter 8 · Advanced Counting Techniques

原版第 24–27 页 · [中文](../zh/dm-sup-teaching-8.md) · [目录](../目录.md)

[教材](dm-8-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> We introduce several important counting techniques in this chapter. In particular, we show how to use recurrence relations to solve counting problems, and we show how to solve a variety of counting problems using the principle of inclusion–exclusion.

<a id="b1"></a>

The first three sections of the chapter are devoted to recurrence relations. [Section 8.1](dm-8-1.md) shows how recurrence relations can be used to solve counting problems and shows how to solve some recurrence relations using iteration. [Section 8.2](dm-8-2.md) develops the methodology for solving linear recurrence relations with constant coefficients. [Section 8.3](dm-8-3.md) is devoted to divide-and-conquer algorithms and the recurrence relations used to study their complexity. Another advanced technique, the use of generating functions to solve counting problems, is introduced in [Section 8.4](dm-8-4.md). The final two sections of the chapter cover the principle of inclusion–exclusion and its many applications. Specifically, [Section 8.5](dm-8-5.md) introduces this principle and presents its proof, and [Section 8.6](dm-8-6.md) shows how to apply this principle by showing how it can be used to count such things as the number of primes not exceeding a positive integer, the number of onto functions from one finite set to another, and the number of derangements of a set.

<a id="b2"></a>

### 8.1 Recurrence Relations

[教材](dm-8-1.md#b0)

<a id="b3"></a>

<strong>Goals:</strong> To show how counting problems can be modeled using recurrence relations. To illustrate how recurrence relations can be used in dynamic programming algorithms.

<a id="b4"></a>

<strong>Prerequisites:</strong> Chapters 1–3 and [Sections 5.1](dm-5-1.md)–[5.3](dm-5-3.md), [6.1](dm-6-1.md), [6.3](dm-6-3.md), and [6.4](dm-6-4.md).

<a id="b5"></a>

<strong>Advice:</strong> Explain that a recurrence relation is a type of recursive definition, so it requires initial conditions as well as the rule for obtaining subsequent terms of the sequence. Students should be given a clear idea of what it means for a sequence to solve a particular recurrence relation. In Example 2 we determine the number of moves required to solve the famous Tower of Hanoi puzzle. This example introduces the use of iteration to solve recurrence relations. Students will find it interesting that the generalization of the Tower of Hanoi problem to four pegs (known as the Reve’s puzzle) still contains open questions. Cover Example 3, which shows how recurrence relations can be used to find bit strings of a particular length that do have two consecutive 0’s. If time permits, cover Example 5, which introduces the Catalan numbers in the enumeration of ways to insert parentheses into the product of numbers to determine the order of multiplications.

<a id="b6"></a>

You may want to introduce dynamic programming, an important algorithmic paradigm that uses recurrence relations to construct solutions using overlapping subproblems. A dynamic programming algorithm is developed for constructing a schedule for talks so that the total audience of these talks is the largest possible.

<a id="b7"></a>

<strong>Exercises:</strong> Exercises 2–5 give students the opportunity to set up some relatively simple recurrence relations. I suggest assigning some of Exercises 7–10 and 24–25. These provide some good examples of constructing recurrence relations for the number of bit strings with certain properties. Exercises 33–37 provide a set of challenging exercises concerning the Josephus problem, and Exercises 38–45 involve the generalization of the Tower of Hanoi puzzle to four pegs (the Reve’s puzzle). Exercises 46–52 introduce the concept of a backward difference and relate recurrence relations to difference equations. You may want to assign some of these exercises. Exercises 56 and 57 develop dynamic programming algorithms. In particular, Exercise 57 constructs an algorithm for solving the matrix chain multiplication problem introduced in [Section 3.3](dm-3-3.md).

<a id="b8"></a>

### 8.2 Solving Linear Recurrence Relations

[教材](dm-8-2.md#b0)

<a id="b9"></a>

<strong>Goals:</strong> To solve linear recurrence relations with constant coefficients.

<a id="b10"></a>

<strong>Prerequisites:</strong> [Section 8.1](dm-8-1.md) and its prerequisites.

<a id="b11"></a>

<strong>Advice:</strong> We state and prove methods for solving linear recurrence relations with constant coefficients. We start with the simplest case (homogeneous without repeated roots of the characteristic equation) and advance to the general case (Theorems 4 and 6). Show students what it means for a recurrence relation to be linear, to be homogeneous, and to have constant coefficients, using examples where such properties occur and other examples where they do not. Make sure the concept of the degree of such a recurrence relation is clear (e.g., a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−8</sub> has degree 8). You may need to review briefly how to factor polynomials. Students who have studied differential equations will recognize the analogy between the methods presented here and those used to solve linear differential equations. If time permits, cover the case of repeated roots for homogeneous recurrence relations. Explain how nonhomogeneous linear recurrence relations are solved, including the case where the right-hand side is a product of a power of a constant and a polynomial.

<a id="b12"></a>

It might be advisable to discuss the use of computer algebra systems (such as <em>Maple</em> or <em>Mathematica</em>, or online tools such as <em>Wolfram</em>|<em>Alpha</em>), which can solve recurrence relations as easily as a pocket calculator can perform long division. In fact, these systems have a variety of powerful features important to discrete mathematics.

<a id="b13"></a>

You may want to cover Example 4, which provides an explicit formula for the Fibonacci numbers, Example 5, which illustrates what needs to be done when the characteristic equation has repeated roots, and Example 6, which shows how to solve a linear homogeneous recurrence relation of degree greater than two.

<a id="b14"></a>

<strong>Exercises:</strong> Exercises 38–39 involve solving linear homogeneous recurrence relations with complex roots. We have avoided this situation in most other places because many students will not be comfortable working with complex numbers. Exercises 48–50 introduce the case of nonconstant coefficients.

<a id="b15"></a>

### 8.3 Divide-and-Conquer Algorithms and Recurrence Relations

[教材](dm-8-3.md#b0)

<a id="b16"></a>

<strong>Goals:</strong> To study the complexity of divide-and-conquer algorithms with functions that satisfy a special kind of recurrence relation.

<a id="b17"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2, [Chapter 3](dm-3-intro.md) (especially [Section 3.2](dm-3-2.md)), and [Sections 5.1](dm-5-1.md)–[5.3](dm-5-3.md), [6.1](dm-6-1.md), and [8.1](dm-8-1.md).

<a id="b18"></a>

<strong>Advice:</strong> Go over different divide-and-conquer algorithms, including binary searching, finding the maximum and minimum of a set of integers, the merge sort, and fast multiplication of integers. Such algorithms are described in Examples 1–4. Student often have trouble with divide-and-conquer recurrence relations, which are the recurrence relations arising in the complexity analysis of divide-and-conquer algorithms. State and show how to use Theorem 1, and perhaps Theorem 2 (the master theorem), which give big-O estimates for the values of functions that satisfy divide-and-conquer recurrence relations of the form f(n) = af(n/b) + g(n) with g(n) = c or g(n) = cn<sup>d</sup>. Mention that the proof of Theorem 1 produces a formula for f(n) when n is a power of b. Show how to apply the master theorem to give big-O estimates for the complexity of various algorithms (see Examples 9–11). If time permits, describe the closest-pairs algorithm described in Example 12 and explain how to estimate its complexity using the master theorem.

<a id="b19"></a>

<strong>Exercises:</strong> Exercises 14, 17, 18, 23, and 28 give students the opportunity to analyze divide-and-conquer algorithms not discussed in the text.

<a id="b20"></a>

### 8.4 Generating Functions

[教材](dm-8-4.md#b0)

<a id="b21"></a>

<strong>Goals:</strong> To introduce the notion of a generating function, to show how generating functions can be used to model and solve counting problems, and to show how generating functions can be used to solve recurrence relations.

<a id="b22"></a>

<strong>Prerequisites:</strong> [Section 8.2](dm-8-2.md) and its prerequisites and familiarity with infinite series.

<a id="b23"></a>

<strong>Advice:</strong> Students find generating functions more difficult to understand and appreciate than the other counting topics covered in the text. This is a pity, because generating functions provide very powerful tools for enumeration. Stress how to model counting problems using generating functions and thereby obtain a mechanical means of solving them. Students will find Table 1 invaluable in doing the exercises in this section; in fact they will certainly want to learn some of these generating functions well enough not to need to refer to the table or work them out each time.

<a id="b24"></a>

It might be advisable to discuss the use of computer algebra systems (such as <em>Maple</em> or <em>Mathematica</em>), which are powerful tools when working with generating functions. The <em>Student’s Solutions Guide</em> and the <em>Instructor’s Resource Guide</em> give some details of the use of <em>Maple</em> in the solutions of relevant exercises in this chapter. The <em>Exploring Discrete Mathematics with Maple</em> and <em>Exploring Discrete Mathematics with Mathematica</em> supplements, available in the student edition of the online Learning Center for the textbook (`www.mhhe.com/rosen`), provide fuller explanations of how to use those systems to study this material.

<a id="b25"></a>

We also illustrate how generating functions can be used to solve recurrence relations—see Examples 16–17. A brief optional final subsection shows that generating functions can be used to prove identities.

<a id="b26"></a>

<strong>Exercises:</strong> Exercises 13–31 get at the heart of the issue—using generating functions to model and solve counting problems. Exercises 34–41 ask students to solve recurrence relations using generating functions, including producing an explicit formula for the Fibonacci numbers; the algebra can get a little overwhelming at times, and you might wish to encourage students to use a computer algebra system. Exercises 44–45 ask for proofs of combinatorial identities using generating functions. Exercise 46 outlines a way to derive an explicit formula for the sum of the first n squares. Exponential generating functions are introduced in the preamble to Exercise 47, and probability generating functions are introduced in the preamble to Exercise 59.

<a id="b27"></a>

### 8.5 Inclusion–Exclusion

[教材](dm-8-5.md#b0)

<a id="b28"></a>

<strong>Goals:</strong> To introduce the principle of inclusion–exclusion and show how it is used to solve some simple counting problems.

<a id="b29"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2, [Sections 4.1](dm-4-1.md), [5.1](dm-5-1.md)–[5.3](dm-5-3.md), [6.1](dm-6-1.md), and [6.3](dm-6-3.md)–[6.5](dm-6-5.md).

<a id="b30"></a>

<strong>Advice:</strong> Motivate the proof of the principle of inclusion–exclusion using the case of three sets. Show that elements in one, two, or all three of the sets are counted just once. Cover the proof of inclusion–exclusion carefully. Show that each element in the union of the sets is counted exactly once. This principle can also be proved by mathematical induction (see Exercise 24). You may wish to cover Example 2, which deals with divisibility of integers. This example foreshadows the treatment of the sieve of Eratosthenes in [Section 8.6](dm-8-6.md).

<a id="b31"></a>

<strong>Exercises:</strong> Exercise 14 is a good thought question; it asks students to determine the number of positive integers not exceeding 1000 that are either squares or cubes. There are 2<sup>n</sup> − 1 terms in the expansion given by the principle of inclusion–exclusion; Exercises 20, 21, and 23 give students the opportunity to make sure that they understand this general theorem.

<a id="b32"></a>

### 8.6 Applications of Inclusion–Exclusion

[教材](dm-8-6.md#b0)

<a id="b33"></a>

<strong>Goals:</strong> To use inclusion–exclusion to solve complicated counting problems, such as determining the number of onto functions, the number of primes less than a specified integer, and the number of derangements of a finite set of objects.

<a id="b34"></a>

<strong>Prerequisites:</strong> [Section 8.5](dm-8-5.md) and its prerequisites.

<a id="b35"></a>

<strong>Advice:</strong> Make sure that the alternative formulation of inclusion–exclusion in terms of properties is clear. Illustrate the use of this formulation with Example 1, which counts the number of solutions in nonnegative integers of a linear equation with constraints. I suggest that you cover the application to the sieve of Eratosthenes, counting primes less than 100 using inclusion– exclusion (be sure to adjust the number of integers not divisible by 2, 3, 5, or 7 to exclude the integer 1, but to include these four primes). Example 2 illustrates how to count functions from a finite set onto another finite set. Example 3 shows how certain enumeration problems can be solved by counting onto functions. If you have time, go over the hatcheck problem; this can be very entertaining to students. For students who know about infinite series it is worthwhile explaining how the probability that no one receives the correct hat tends extremely rapidly to 1/e as n → ∞.

<a id="b36"></a>

<strong>Exercises:</strong> I suggest that you assign Exercises 6 and 7; these require students to do a little thinking besides just setting up inclusion–exclusion formulae. Exercises 9–11 are enumeration problems solved by counting onto functions. Exercise 15 is a good thought question; it asks students to count permutations with various properties, including derangements. Exercise 23 asks for a formula for the number of integers not exceeding n that are relatively prime to n, i.e., φ(n). This is an excellent application of inclusion–exclusion. (My enthusiasm for number theory seems to be showing here.)
