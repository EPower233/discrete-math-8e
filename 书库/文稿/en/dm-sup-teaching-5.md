# Chapter 5 · Induction and Recursion

原版第 15–18 页 · [中文](../zh/dm-sup-teaching-5.md) · [目录](../目录.md)

[教材](dm-5-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> This chapter is devoted to two interrelated core concepts, induction and recursion. In [Section 5.1](dm-5-1.md) we show how to prove a variety of theorems using mathematical induction. In [Section 5.2](dm-5-2.md) we study strong induction (sometimes called the second principle of mathematical induction), and we show how to use the well-ordering property of the set of positive integers in proofs. [Section 5.3](dm-5-3.md) discusses recursive definitions of functions, sequences, and sets, as well as introducing the notion of structural induction, which is used to prove results about recursively defined sets. In [Section 5.4](dm-5-4.md) we deal with recursive algorithms and illustrate how to prove that they are correct. Finally, [Section 5.5](dm-5-5.md) ties together some important concepts, namely computer programs and proofs, with a discussion of program correctness.

<a id="b1"></a>

### 5.1 Mathematical Induction

[教材](dm-5-1.md#b0)

<a id="b2"></a>

<strong>Goals:</strong> To explain how to construct proofs of a variety of theorems using mathematical induction.

<a id="b3"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 4.1](dm-4-1.md)–[4.3](dm-4-3.md).

<a id="b4"></a>

<strong>Advice:</strong> Mathematical induction may be the most important topic in the text. Most students easily grasp the notion of climbing an infinite ladder as a way to understand mathematical induction. You may also want to mention the idea of knocking down an infinite sequence of dominoes as another way to think about mathematical induction. Carefully explain the steps that make up a proof by mathematical induction. Explain why the basis step can begin at any integer. It helps students when you structure proofs by mathematical induction. First, write out the proposition P(n) that is to be proved. Next, establish the basis step P(n<sub>0</sub>), making sure to clearly specify the integer n<sub>0</sub> where the induction begins. Then, complete the inductive step, beginning by explicitly stating the goal, that is, to prove that the universal quantification ∀k(P(k) → P(k + 1)) is true. (It helps to write down both P(k) and P(k + 1) before writing this quantification out.) Sometimes students think proofs by induction are circular reasoning. Make sure they know why this is not the case. Indicate that the basis step often turns out to be a vacuous or trivial proof. You may want to present the template for proofs by mathematical induction given at the end of the section.

<a id="b5"></a>

Tell students that mathematical induction cannot be used to find formulae or to formulate theorems, but can be used to prove that a formula or theorem is correct. This can be emphasized by following the introductory remarks in the text and in Example 2. This example first shows how to conjecture a formula for the sum of the first n odd positive integers from evidence provided by the smallest cases. Then prove that the guess is correct using mathematical induction.

<a id="b6"></a>

Students should see inductive proofs of many different types of theorems. Examples 1–4 show how mathematical induction can be used to prove summation formulae. Show them how to use mathematical induction to prove inequalities; see Example 5–7. Surprisingly, students often have trouble taking the inequality in the inductive hypothesis and establishing the corresponding inequality for the next larger integer. Illustrate how to prove a result about divisibility (see Examples 8 and 9), how to prove results about sets (Example 10 uses mathematical induction to show that a set with n elements has 2<sup>n</sup> subsets), and how to prove a set identity (see Example 11). Example 12 illustrates how mathematical induction can be used to prove an interesting result about an algorithm, namely that the greedy algorithm for scheduling talks given in [Section 3.1](dm-3-1.md) always produces an optimal schedule. Example 13 is an example of how mathematical induction can be used to prove a surprising result in an unusual setting. Example 14 is a particularly appealing use of mathematical induction; it shows how to use mathematical induction to prove that certain checkerboards can be tiled using right triominoes.

<a id="b7"></a>

Explain why mathematical induction is a valid proof technique by going back to the axioms for the set of positive integers (see [Appendix 1](dm-app-1.md)). You will probably want to cover the subsection on errors in purported proofs by mathematical induction. I strongly suggest you cover Example 15, which presents one such faulty proof.

<a id="b8"></a>

<strong>Exercises:</strong> Give students practice proving a variety of results using mathematical induction. Exercises 3– 17 ask for proofs of summation formulae; Exercises 18–29 ask for proofs of inequalities; Exercises 31–37 ask for proofs of divisibility results; Exercises 38–46 ask for proofs of results about sets, with Exercises 38–44 asking for proofs of set identities and Exercises 45–46 asking for proofs that sets have a certain number of subsets of a specified size. Exercises 49–51 ask students to find the error in an incorrect proof by mathematical induction. I suggest assigning one or more of Exercises 52–55, 60–65, 68, and 72–73, which show how mathematical induction can be used to prove a wide variety of results. Exercises 69–71 introduce the <em>gossip</em> <em>problem</em>; mathematical induction can be used to establish a key result about this problem (see Exercise 70). You might want to assign Exercise 74, which introduces the important idea of inductive loading. Exercise 85 is the justification for allowing an inductive proof to start at any integer; you may want to assign this to give students practice showing that different forms of mathematical induction are equivalent.

<a id="b9"></a>

### 5.2 Strong Induction and Well-Ordering

[教材](dm-5-2.md#b0)

<a id="b10"></a>

<strong>Goals:</strong> To explain how to construct proofs of a variety of theorems using strong induction and the well-ordering property.

<a id="b11"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 4.1](dm-4-1.md), [4.3](dm-4-3.md), and [5.1](dm-5-1.md).

<a id="b12"></a>

<strong>Advice:</strong> Show students how to prove theorems using strong induction. Cover the paradigm example of strong induction, which proves that every positive integer is the product of primes; this is Example 2. (Because students find the basis step difficult to understand if the basis step is the case for the integer 1, the example uses as its basis step the case for the integer 2. You might want to explain why the basis step can be taken to be the case for the integer 1, where the product of primes is the empty product.) Example 3 is a good illustration of how strong induction can be used to prove a result about a version of the game of nim. Example 4 shows how a result can be proved in two ways, one using the principle of mathematical induction and the other using strong induction. I recommend you introduce some notions of computational geometry and show how strong induction is used in the proof of Theorem 1, which shows that every simple polygon can be triangulated. (You may want to discuss the surprisingly-difficult-to-prove lemma needed in the proof of Theorem 1, namely that every simple polygon has an interior diagonal.)

<a id="b13"></a>

Present the well-ordering property and show how it can used directly to prove results such as that in Example 6.

<a id="b14"></a>

<strong>Exercises:</strong> Assign a range of exercises that use strong induction to prove a variety of results. Exercises 1 and 2 are simple applications of strong induction; Exercises 3–8 ask for strong induction proofs that show that certain denominations can be used to produce all sufficiently large denominations; Exercise 9 asks for a strong induction proof that the square root of 2 is irrational; Exercise 10, about breaking a chocolate bar into pieces, is a particularly appealing application of strong induction. Exercises 14–16 ask for strong induction proofs for results about winning moves in games; Exercises 17–20 ask for strong induction proofs of results in computational geometry. Exercises 22–23 show how inductive loading can be used with strong induction, again to prove some results in computational geometry. Exercise 24 asks students to use strong induction to show that the deferred acceptance algorithm, introduced in the exercises of [Section 3.1](dm-3-1.md), is optimal for suitors. Exercises 29, 30, and 32 ask students to find errors in an incorrect proofs using strong induction.

<a id="b15"></a>

Exercise 36 uses the well-ordering property to show that the greatest common divisor of two positive integers can be written as a linear combination of these integers. Exercise 39 presents a challenging paradox involving the well-ordering principle.

<a id="b16"></a>

### 5.3 Recursive Definitions and Structural Induction

[教材](dm-5-3.md#b0)

<a id="b17"></a>

<strong>Goals:</strong> To show how functions, sequences, and sets can be defined recursively and to show how to use various forms of induction, including structural induction, to prove properties of such entities.

<a id="b18"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2, and [Sections 4.1](dm-4-1.md), [4.3](dm-4-3.md), [5.1](dm-5-1.md), and [5.2](dm-5-2.md).

<a id="b19"></a>

<strong>Advice:</strong> Make it clear why recursively defined functions and sequences are well-defined as a consequence of mathematical induction. Use Example 4 to prove Lamé’s Theorem, which establishes the complexity of the Euclidean algorithm. This theorem was an early result in computational complexity, pre-dating by a century the modern interest in this subject.

<a id="b20"></a>

Describe how sets and structures can be recursively defined and illustrate this with Example 5. Explain how sets of strings are defined recursively and cover Example 7, which shows how the length of a string can be recursively defined. Cover Example 8 or Example 9, which illustrate how well-formed formulae are defined. You can further illustrate the importance of recursive definitions of sets by explaining how the set of rooted trees and the sets of extended binary and full binary trees are defined (Definitions 3–5).

<a id="b21"></a>

Introduce the technique of structural induction and provide some examples of how it is used to prove results about recursively defined sets. Useful illustrations of proofs using structural induction are provided by Example 11, which proves a result about well-formed formulae, Example 12, which proves that the length of the concatenation of two strings is the sum of the lengths of the two strings, and Theorem 2, which proves a result about full binary trees.

<a id="b22"></a>

This section concludes with coverage of a generalized form of mathematical induction and the illustration of how generalized induction can be used to prove a result about ordered pairs of nonnegative integers (Example 13).

<a id="b23"></a>

<strong>Exercises:</strong> Assign some exercises on the Fibonacci numbers (see Exercises 12–19). For some challenging exercises have students work with the number of partitions of an integer (see Exercise 49) or the Ackermann function (see Exercises 50–57). Exercises 23, 24, 25, 30, 31, and 33 ask for recursive definitions of sets and strings, and Exercise 42 asks for a recursive definition of the set of bit strings with more zeros than ones. For exercises involving structural induction see Exercises 34, 35, 38, 45, and 46. Exercises 47 and 48 involve generalized induction.

<a id="b24"></a>

### 5.4 Recursive Algorithms

[教材](dm-5-4.md#b0)

<a id="b25"></a>

<strong>Goals:</strong> To introduce the concept of a recursive algorithm, to construct recursive versions of some algorithms, and to illustrate how to prove that a recursive algorithm is correct.

<a id="b26"></a>

<strong>Prerequisites:</strong> Chapters 1–3 and [Sections 4.1](dm-4-1.md), [4.3](dm-4-3.md), and [5.1](dm-5-1.md)–[5.3](dm-5-3.md).

<a id="b27"></a>

<strong>Advice:</strong> The concept of a recursive algorithm is extremely important but difficult for students to master. Your students may have studied this topic in computer science courses, so here we concentrate on how recursion relates to some of the algorithms we have studied and the complexity of using recursion versus iteration. Cover some of Examples 1–6, which present a variety of recursive algorithms: for computing factorials, powers of real numbers, modular powers, and greatest common divisors, and for linear and binary searching. Be sure to cover Example 4, which provides an efficient recursive algorithm for modular exponentiation; students will appreciate seeing a trace of how this algorithm computes a particular value.

<a id="b28"></a>

Proving that recursive algorithms are correct is an important application of strong induction. To introduce this application, go over Example 7, which illustrates the proof that a simple recursive algorithm is correct, and Example 8, which proves that the efficient recursive algorithm for modular exponentiation presented in Example 4 is correct.

<a id="b29"></a>

Spend some time explaining the difference between an iterative algorithm and a recursive algorithm. Then compare and contrast the iterative and recursive approaches for computing Fibonacci numbers; this shows that recursion can be considerably less efficient than iteration. Recursive algorithms can be simple to specify once the concept is understood, but can be computational quagmires.

<a id="b30"></a>

Be sure to introduce the merge sort algorithm and if you have time, explain how to estimate its computational complexity (Theorem 1).

<a id="b31"></a>

<strong>Exercises:</strong> Exercises 1–6 ask for traces of recursive algorithms with specific input values; you may want to assign these if your students have trouble grasping how recursive algorithms work. Exercises 7–15, 17, 23, and 24 ask students to devise their own recursive algorithms. Be sure to assign some of Exercises 18–22, which ask students to prove that recursive algorithms are correct. Exercises 29–31 give students the chance to work through the recursion versus iteration question for a sequence similar to the Fibonacci numbers. Exercises 37–38 ask for recursive algorithms to find the reversal and i th power of a string, and Exercises 39–40 ask students to prove that these algorithms are correct. The quick sort is introduced and studied in Exercises 50–55.

<a id="b32"></a>

### 5.5 Program Correctness

[教材](dm-5-5.md#b0)

<a id="b33"></a>

<strong>Goals:</strong> To introduce the concept of program correctness and to demonstrate how to prove that programs are correct.

<a id="b34"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 3.1](dm-3-1.md) and [5.1](dm-5-1.md)–[5.4](dm-5-4.md).

<a id="b35"></a>

<strong>Advice:</strong> Drawing a connection between algorithms and proofs gives students who are interested in computer science but scornful of the value of proofs an appreciation of why mathematical reasoning is important. In this section we present one scheme for proving that programs are correct. This scheme is based on the concept of initial and final assertions. Some basic rules of inference for showing that programs are correct are presented. The examples are simple, but they illustrate the major ideas of the subject. We introduce the concept of a loop invariant, and in Example 4 we use mathematical induction to show how to verify a loop invariant. In Example 5 we show how to verify the correctness of a program using a combination of the various rules of inference.

<a id="b36"></a>

<strong>Exercises:</strong> Exercises 1–4 ask for proofs that some simple programs are correct. Exercise 5 asks students to devise a rule of inference for conditional statements with one or more <strong>else</strong>. . . <strong>if</strong> clauses; Exercise 6 asks that this rule of inference be used to verify a program. Exercise 7 asks students to use a loop invariant to verify the correctness of a program.
