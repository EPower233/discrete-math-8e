# Chapter 3 · Algorithms

原版第 9–11 页 · [中文](../zh/dm-sup-teaching-3.md) · [目录](../目录.md)

[教材](dm-3-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> [Section 3.1](dm-3-1.md) introduces the concept of an algorithm. The purpose of this material is to ensure that students understand what an algorithm is and the different ways algorithms are expressed. The section illustrates the concept of an algorithm by covering searching and sorting algorithms. The notion of a greedy algorithm is also introduced. [Section 3.2](dm-3-2.md) introduces asymptotic notations used to describe the growth of functions, including big-O, big-Omega, and big-Theta notations. [Section 3.3](dm-3-3.md) describes how to express the complexity of an algorithm. This is important since later chapters discuss a variety of algorithms and their complexity. The notion of an algorithm paradigm is also discussed in [Section 3.3](dm-3-3.md). Appendices 2 and 3 are relevant to this chapter. In particular, [Appendix 3](dm-app-3.md) introduces pseudocode, which is used throughout the chapter, and [Appendix 2](dm-app-2.md) reviews exponential and logarithmic functions, which are important in the discussions of complexity.

<a id="b1"></a>

### 3.1 Algorithms

[教材](dm-3-1.md#b0)

<a id="b2"></a>

<strong>Goals:</strong> To introduce the concept and basic properties of an algorithm.

<a id="b3"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2.

<a id="b4"></a>

<strong>Advice:</strong> The algorithm for finding the largest element in a finite sequence of integers provides a good example of an algorithm since it is simple and it solves a useful problem. Students should understand the steps used in actually solving a problem. First we find an algorithm, which is expressed initially in English and then in pseudocode. Next, we study the complexity of the algorithm. Then we construct a computer program to implement it. Finally we verify the correctness of the program. We concentrate on the mathematical portions of the study of algorithms in the text, namely, how to solve problems using algorithms (in this section), how to study their complexity (in [Section 3.3](dm-3-3.md)), and how to prove them correct (in [Sections 5.4](dm-5-4.md) and [5.5](dm-5-5.md)).

<a id="b5"></a>

Introduce the problems of searching and sorting and present the linear and binary searches and one or both of the bubble sort and the insertion sort. (We will study the complexity of these algorithms later on.) This may be a good time to introduce the notion of a greedy algorithm. The change-making algorithm presented here provides an easy introduction to this topic and the question of whether a particular greedy algorithm produces optimal solutions. Example 7 introduces the problem of the most possible talks that can be scheduled in a lecture hall given their start and end times. This is a good example for examining different criteria to be used at each step.

<a id="b6"></a>

The subsection on the famous halting problem, which computer science majors should see again in a Theory of Computation course, is optional. It is a beautiful example of proof by contradiction, but the argument is subtle (and gives students difficulties), partly because of its self-referential nature.

<a id="b7"></a>

<strong>Exercises:</strong> A variant of the binary search algorithm is introduced in Exercise 26. This version of the algorithm stops if the middle term at any stage equals the desired integer. The ternary search algorithm is introduced in Exercise 27; this exercise gives students the opportunity to develop a search algorithm on their own, generalizing the binary search algorithm. The selection sort is introduced and studied in Exercises 43–44 and the binary insertion sort in Exercises 49–51. Exercises 60 and 62 ask for counterexamples that show that a particular criteria for each step of a greedy algorithm does not always lead to an optimal solution. The notion of a stable assignment is introduced in the preamble to Exercise 64, the deferred acceptance algorithm is introduced in the preamble of Exercise 65, and a vote algorithm is introduced in the preamble to Exercise 68.

<a id="b8"></a>

### 3.2 The Growth of Functions

[教材](dm-3-2.md#b0)

<a id="b9"></a>

<strong>Goals:</strong> To introduce big-O and related big-Omega and big-Theta notation, and to show how to estimate the size of functions using this notation.

<a id="b10"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2.

<a id="b11"></a>

<strong>Advice:</strong> Students have trouble with big-O notation. Often they cannot decide how to choose the witnesses C and k in the definition. Show them how different pairs of constants can be used as witnesses. Give several different examples to illustrate the concept. Show how the definition of this notation involves the use of existential and universal quantifiers. Cover Examples 5 and 6, which give estimates for the sum of the n smallest positive integers and for n!, respectively. Go over the useful big-O estimates for logarithms, powers, and exponential functions; these provide useful guides for comparing the growth of common functions. Cover big-Omega and big-Theta notation and discuss the connections between them and big-O notation. Indicate the importance of big-O in estimating the complexity of algorithms. We will study this formally in [Section 3.3](dm-3-3.md).

<a id="b12"></a>

<strong>Exercises:</strong> Exercises 21 and 22 ask that a list of functions be ordered so that each is big-O of the next function on the list. Another type of asymptotic notation is introduced in the exercise set— little-<em>o</em> notation, which depends on the notion of a limit. If your students have a satisfactory background working with limits you may want to assign some of Exercises 63–71, which deal with this concept. We will use the result in Exercise 74 when we use trees to study the complexity of sorting algorithms in [Section 11.2](dm-11-2.md).

<a id="b13"></a>

### 3.3 Complexity of Algorithms

[教材](dm-3-3.md#b0)

<a id="b14"></a>

<strong>Goals:</strong> To introduce computational complexity analysis.

<a id="b15"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 3.1](dm-3-1.md)–[3.2](dm-3-2.md).

<a id="b16"></a>

<strong>Advice:</strong> This section deals with complexity of algorithms. This is an important mathematical part of computer science. We define different types of complexity but concentrate on time complexity. Explain the distinction between worst-case and average-case complexity. Tell students the merits, as well as the drawbacks, of using big-O estimates. Explain how the witnesses C and k in a big-O estimate have practical implications. Because average case complexity depends on notions of probability, a topic not formally studied until [Chapter 7](dm-7-intro.md), tell students in an informal way how average-case analysis depends on the distribution of input values. The complexity of matrix multiplication is studied and the problem of determining the best order for matrix-chain multiplication is introduced—we return to this problem in the exercises of [Section 9.1](dm-9-1.md). The notion of algorithmic paradigms is introduced in this section and brute-force algorithms are discussed. (The algorithmic paradigm of greed was introduced in [Section 3.1](dm-3-1.md); among the other algorithmic paradigms covered in the book are divide-and-conquer and dynamic programming in [Chapter 8](dm-8-intro.md) and backtracking in [Chapter 11](dm-11-intro.md).) I suggest giving students an informal introduction to tractable, intractable, solvable, unsolvable, NP, and NP-complete problems. A more formal treatment of these topics can found at the conclusion of the last section of the last chapter of the text.

<a id="b17"></a>

<strong>Exercises:</strong> Exercises 1–4 ask students to give big-O estimates when various segments of algorithms, expressed as blocks of pseudocode, are carried out. Exercise 12 develops a big-Theta estimates for the number of steps used by an algorithm; the big-Omega part of this is harder than the big-O part. You may want to assign Exercise 14, which deals with Horner’s method for evaluating polynomials. Have students compare the complexity of this algorithm with the conventional method described in Exercise 13.
