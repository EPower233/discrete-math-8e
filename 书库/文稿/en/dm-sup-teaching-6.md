# Chapter 6 · Counting

原版第 19–21 页 · [中文](../zh/dm-sup-teaching-6.md) · [目录](../目录.md)

[教材](dm-6-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> The goal of [Chapter 6](dm-6-intro.md) is to present a rich set of basic counting techniques. We begin with the product and sum rules, as well as a brief mention of inclusion–exclusion; most counting methods are based on these fundamental principles. We stress throughout the chapter that finding an appropriate technique and model is the substantial part of the solution of a counting problem; applying the appropriate formula once this has been done is the easy part. We introduce the pigeonhole principle and show how it can be used to prove a variety of results. Permutations and combinations are studied formally in [Section 6.3](dm-6-3.md), with [Section 6.4](dm-6-4.md) devoted specifically to the binomial coefficients. We generalize to counting problems with repetitions allowed and to counting the ways to distribute objects into boxes in [Section 6.5](dm-6-5.md). Finally, in the concluding section of the chapter, we discuss algorithms for generating some of the combinatorial objects we have studied.

<a id="b1"></a>

### 6.1 The Basics of Counting

[教材](dm-6-1.md#b0)

<a id="b2"></a>

<strong>Goals:</strong> To introduce basic counting rules and to show how they are used to solve a variety of counting problems.

<a id="b3"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2.

<a id="b4"></a>

<strong>Advice:</strong> This section contains a discussion of the product rule and the sum rule. Discuss Example 6 to illustrate the use of the product rule; this example counts the number of functions from a set with m elements to a set with n elements. Similarly, Example 7 uses the product rule to count the number of one-to-one functions from a set with m elements to a set with n elements, and Example 8 uses the product rule to count telephone numbers. Example 10 counts the number of subset of a finite set. Example 11 introduces the use of combinatorics to study DNA and RNA.

<a id="b5"></a>

The sum and product rules provide the foundation for a large number of sophisticated enumeration methods. Show how counting problems (such as enumerating valid passwords on a computer system, discussed in Example 16, or counting Internet addresses, discussed in Example 17) can be solved using a combination of the two rules. Briefly introduce the subtraction principle for counting (which is the inclusion–exclusion principle for two sets); this will be studied in more depth in [Chapter 8](dm-8-intro.md). Also introduce the division principle for counting. Explain how tree diagrams can be used in counting by considering the number of outcomes of a playoff series, as is done in Example 23 (it is amusing when the World Series, basketball, or Stanley Cup playoffs are taking place when you cover this).

<a id="b6"></a>

<strong>Exercises:</strong> Exercise 41 asks for the number of bit strings of length n that are palindromes. Exercises 42– 43 involve DNA or RNA sequences. Exercises 44–47 involve the division principle of counting. You may want to assign some of Exercises 50–55 which require the use of inclusion–exclusion. Exercises 56–63 require the use of both the sum rule and the product rule; the last three of these are typical of the type of practical counting problem that arises in computer science or engineering. Tree diagrams can be used to solve Exercises 66–71. Exercise 78 asks for the number of different strings of data that can be transmitted using an IP datagram.

<a id="b7"></a>

### 6.2 The Pigeonhole Principle

[教材](dm-6-2.md#b0)

<a id="b8"></a>

<strong>Goals:</strong> To introduce the pigeonhole principle and show how to use it in enumeration and in proofs.

<a id="b9"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 4.1](dm-4-1.md), [4.3](dm-4-3.md), and [6.1](dm-6-1.md).

<a id="b10"></a>

<strong>Advice:</strong> Students have trouble drawing valid conclusions from the pigeonhole principle. You can clarify this using Figure 1, which illustrates what you can and cannot conclude from the pigeonhole principle, namely that if there are more pigeons than pigeonholes, some pigeonhole contains more than one pigeon, but some pigeonholes may contain no pigeons, and others may contain many pigeons. Example 4 provides an interesting application of the pigeonhole principle.

<a id="b11"></a>

Describe the generalized pigeonhole principle. Make sure students understand how to solve problems such as that posed in Example 8. Often they will give answers that are too small because they do not understand the use of the ceiling function in the generalized pigeonhole principle.

<a id="b12"></a>

Students have trouble with subtle types of arguments using the pigeonhole principle. Anticipate confusion if you cover any of Examples 10, 11, or 12. I suggest covering Example 13, which solves the puzzle about three mutual friends or enemies in a group of six people. This application of the pigeonhole principle is the simplest result of Ramsey theory.

<a id="b13"></a>

<strong>Exercises:</strong> Assign Exercise 10, which relates the pigeonhole principle to the fact that a function cannot be one-to-one if its domain has more elements than its codomain. Exercises 26–32 develop further results from Ramsey theory.

<a id="b14"></a>

### 6.3 Permutations and Combinations

[教材](dm-6-3.md#b0)

<a id="b15"></a>

<strong>Goals:</strong> To introduce permutations and combinations, to solve counting problems using them, and to show how theorems are proved by combinatorial arguments.

<a id="b16"></a>

<strong>Prerequisites:</strong> [Section 6.1](dm-6-1.md) and its prerequisites.

<a id="b17"></a>

<strong>Advice:</strong> Students need to understand clearly that a combination involves an unordered selection of objects from a set with no repetition allowed, while a permutation involves an ordered selection of objects from a set with no repetition allowed. (We will consider the cases when repetition is allowed in [Section 6.5](dm-6-5.md).)

<a id="b18"></a>

This section also introduces the idea of a combinatorial proof and describes the two major types of combinatorial proof, double counting proofs and bijective proofs. I suggest you present both of these types of proof of Corollary 2.

<a id="b19"></a>

<strong>Exercises:</strong> The questions asked in Exercises 8–41 require students to use permutations and combinations to solve counting problems. You may want to assign Exercises 42–44, which deals with the number of circular arrangements of objects. Exercises 45–47 require careful reasoning to count the number of ways races can end when ties are allowed.

<a id="b20"></a>

### 6.4 Binomial Coefficients

[教材](dm-6-4.md#b0)

<a id="b21"></a>

<strong>Goals:</strong> To introduce the binomial theorem and to show how combinatorial identities can be proved by combinatorial arguments.

<a id="b22"></a>

<strong>Prerequisites:</strong> [Sections 6.1](dm-6-1.md) and [6.3](dm-6-3.md) and their prerequisites.

<a id="b23"></a>

<strong>Advice:</strong> Note that we use C(n, r) and $\binom nr$ interchangeably to denote the number of r-combinations of a set with n elements. Present the combinatorial proofs of Pascal’s identity and the binomial theorem. Because students are uncomfortable with proofs of this ilk, explain carefully how counting arguments really can be used to prove theorems.

<a id="b24"></a>

<strong>Exercises:</strong> Exercise 18–21 ask students to prove inequalities involving binomial coefficients. (The result of Exercise 21 is used later in the text.) Combinatorial proofs are required in Exercises 25– 26, 31–34, and 42. Exercise 36 asks for a proof by mathematical induction of the binomial theorem. Compared to the combinatorial proof, this alternative approach is substantially more complicated. Exercise 43 asks students to conjecture a formula or rule that generates the terms of a sequence from its initial terms; the intended answers here involve binomial coefficients.

<a id="b25"></a>

### 6.5 Generalized Permutations and Combinations

[教材](dm-6-5.md#b0)

<a id="b26"></a>

<strong>Goals:</strong> To solve counting problems involving permutations and combinations with repetition allowed and permutations where objects may be indistinguishable. To solve counting problems using the notion of distributing objects into boxes, where both the objects and the boxes may be distinguishable or indistinguishable.

<a id="b27"></a>

<strong>Prerequisites:</strong> [Sections 6.1](dm-6-1.md), [6.3](dm-6-3.md), and [6.4](dm-6-4.md) and their prerequisites.

<a id="b28"></a>

<strong>Advice:</strong> This section begins by covering permutations and combinations with repetition allowed. To motivate the discussion, it helps to discuss a variety of counting problems, determining whether you are enumerating combinations or permutations, with or without repetition allowed. Stress that determining the appropriate model is more important than memorizing the formulae. Students often have trouble with combinations with repetition allowed. Give lots of simple examples to motivate this and show the connection with determining nonnegative integer solutions to equations of the form $\sum _{j=1}^r x_j=n$. The “stars and bars” proof of the formula for combinations with repetition allowed is subtle and requires careful explanation.

<a id="b29"></a>

Work through Example 7, which asks for the number of different strings that can be formed by reordering the characters in <em>SUCCESS</em>. Make sure that students see that the position of the individual S<sup>′</sup>s doesn’t matter and only where there are S<sup>′</sup>s does. (One way to show this is to label the individual letters with subscripts—S<sub>1</sub>, S<sub>2</sub>, and S<sub>3</sub> —and show that different permutations of the letters lead to the same string when subscripts are removed.) Once this point is clear, you will find that the proof of Theorem 3 is easy for students to understand.

<a id="b30"></a>

Discuss how different counting problems can be solved by counting the number of ways to distribute n objects into k boxes, where both the objects and the boxes may be distinguishable or indistinguishable. Explain how to approach each of the four different possibilities; point out that counting the number of ways to distribute n objects, either distinguishable or indistinguishable, into k distinguishable boxes is equivalent to one of the counting problems studied earlier in the section. Point out that it is much harder to count the number of ways n distinguishable or indistinguishable objects can be distributed into k indistinguishable boxes.

<a id="b31"></a>

<strong>Exercises:</strong> Exercises 1–13 involve counting problems where repetition is allowed. Exercises 32–39 involve counting permutations with indistinguishable objects. Assign some of Exercises 15–16, which ask for the number of solutions in integers to equations of the form $\sum _{j=1}^r x_j=n$ where some constraints are present. You may want to assign some of Exercises 52–61, which deal with counting the number of ways to distribute distinguishable or indistinguishable objects into distinguishable or indistinguishable boxes. You may also want to assign Exercise 65, which asks for a proof of the Multinomial Theorem.

<a id="b32"></a>

### 6.6 Generating Permutations and Combinations

[教材](dm-6-6.md#b0)

<a id="b33"></a>

<strong>Goals:</strong> To introduce algorithms for generating permutations and combinations.

<a id="b34"></a>

<strong>Prerequisites:</strong> [Section 6.3](dm-6-3.md) and its prerequisites.

<a id="b35"></a>

<strong>Advice:</strong> There are many occasions when we need to generate the combinations or permutations of a set. Explain that there are many possible procedures for generating permutations and combinations, so that the ones in the text are not the only such algorithms. It helps to work through some small examples to see how an algorithm generates permutations or combinations.

<a id="b36"></a>

<strong>Exercises:</strong> Exercises 14–17 develop another algorithm, based on Cantor expansions, for generating permutations. This set of exercises is challenging, but quite interesting.
