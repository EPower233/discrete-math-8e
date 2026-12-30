# Chapter 2 · Basic Structures: Sets, Functions, Sequences, Sums, and Matrices

原版第 6–9 页 · [中文](../zh/dm-sup-teaching-2.md) · [目录](../目录.md)

[教材](dm-2-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> [Chapter 2](dm-2-intro.md) presents an introduction to basic discrete structures, namely sets, functions, sequences, summations, and matrices. Some, but likely not all, of this material may be review for your students. You should quickly cover, or not cover at all, material that your students already know. However, be sure to cover topics that your students may not already know, such as set identities, countability, the floor and ceiling functions, and summation formulae.

<a id="b1"></a>

### 2.1 Sets

[教材](dm-2-1.md#b0)

<a id="b2"></a>

<strong>Goals:</strong> To introduce the basic terminology of set theory.

<a id="b3"></a>

<strong>Prerequisites:</strong> [Chapter 1](dm-1-intro.md).

<a id="b4"></a>

<strong>Advice:</strong> Make sure students understand that when specifying the elements of sets the number of times an element is listed and the order in which the elements are listed do not matter. These facts are illustrated by Example 6. Students have trouble distinguishing between the sets ∅ and {∅}, so explain that the empty set is the set with no elements and that it is a subset of every set. I like to start with the empty set and take the power set and then the power set again to force students to see the difference between the empty set, the set containing the empty set, and other confusing sets. You may want to present the proof of Theorem 1, which shows that every nonempty set has at least two subsets, the set itself and the empty set, especially because this is an excellent illustration of proof methods covered in [Section 1.7](dm-1-7.md).

<a id="b5"></a>

<strong>Exercises:</strong> Russell’s paradox is described in Exercise 50. This is a difficult exercise for students, but it is important since it shows that a consistent set of axioms is needed for set theory. Exercise 49 shows how to define ordered pairs in terms of sets.

<a id="b6"></a>

### 2.2 Set Operations

[教材](dm-2-2.md#b0)

<a id="b7"></a>

<strong>Goals:</strong> To show how set identities are established and to introduce the most important such identities.

<a id="b8"></a>

<strong>Prerequisites:</strong> [Chapter 1](dm-1-intro.md) and [Section 2.1](dm-2-1.md).

<a id="b9"></a>

<strong>Advice:</strong> The relationship between set identities and logical equivalences becomes clear when set operations are expressed using set builder notation and logical operators. Show students several different ways to prove a set identity, namely by showing that each side is a subset of the other, by a membership table, by the use of logical equivalences, or by using set identities that have already been established. Explain that the set identities in Table 1 are analogous to the propositional equivalences in [Section 1.3](dm-1-3.md) and to Boolean identities that will be given in [Chapter 12](dm-12-intro.md). We touch briefly on how to count elements in the union of two sets, foreshadowing the treatment of inclusion–exclusion in [Chapter 8](dm-8-intro.md). The subsections on how computers represent sets and on multisets and their applications will be of particular interest to computer science students.

<a id="b10"></a>

<strong>Exercises:</strong> The notion of the symmetric difference of two sets is introduced in the exercise set and studied in Exercises 38–49. Fuzzy sets, used in expert systems and artificial intelligence, are the subject of Exercises 73–75. You can ask your creative students to make the connection between fuzzy logic, introduced in [Section 1.1](dm-1-1.md), and fuzzy sets. Multisets are dealt with in Exercises 67–70. The successor of a set is defined in the preamble to Exercise 65. Jaccard similarity and distance are described in the preamble to Exercises 71 and 72.

<a id="b11"></a>

### 2.3 Functions

[教材](dm-2-3.md#b0)

<a id="b12"></a>

<strong>Goals:</strong> To introduce the concept of a function, the notion of one-to-one functions, onto functions, and the floor and ceiling functions.

<a id="b13"></a>

<strong>Prerequisites:</strong> [Chapter 1](dm-1-intro.md) and [Sections 2.1](dm-2-1.md) and [2.2](dm-2-2.md).

<a id="b14"></a>

<strong>Advice:</strong> We define functions as assignments and their graphs as the sets of ordered pairs determined by these assignments. As such, the graph of a function is a type of relation, a topic we cover in [Chapter 9](dm-9-intro.md). Although functions are discussed in a general setting, most of the examples deal with functions from one discrete set to another, as is appropriate for a course in discrete mathematics. Sometimes students have trouble with the definitions of one-to-one and onto functions. Use Figure 5 to help make these concepts clear. Show students how to express the definitions of one-to-one and onto in terms of quantifiers. Make sure your students have a clear understanding of the floor and ceiling functions; there is often confusion about their values at negative real numbers. Examples 29 and 30 show how these functions are applied in basic problems in data communications. Table 1 displays useful properties of the floor and ceiling functions. Make sure students are familiar with these properties. Proving results about the floor and ceiling functions provides more practice with methods of proof. Example 33 illustrates computations with the factorial function; be sure to cover this if your students are not already familiar with factorials. Finally, the notion of a partial function, important in the study of Turing machines, is introduced.

<a id="b15"></a>

<strong>Exercises:</strong> Exercises 48–59 give students the opportunity to work with the properties of the floor and ceiling functions, and Exercises 60–63 involve application of these functions to simple calculations in data communications. Exercise 74 asks students to show that the notions of one-to-one and onto are equivalent when the domain and codomain are finite sets of the same size. Exercise 81 establishes some important facts about the cardinality of finite sets and Exercise 82 establishes an important result about infinite sets.

<a id="b16"></a>

### 2.4 Sequences and Summations

[教材](dm-2-4.md#b0)

<a id="b17"></a>

<strong>Goals:</strong> To introduce terminology used for sequences and summations. To introduce recurrence relations and some methods for solving them. To work with summations and establish several important summation formulae.

<a id="b18"></a>

<strong>Prerequisites:</strong> [Chapter 1](dm-1-intro.md) and [Section 2.3](dm-2-3.md).

<a id="b19"></a>

<strong>Advice:</strong> The first part of this section deals with sequences. Recurrence relations are introduced and the method of iteration for solving them is discussed. Example 11 illustrates how recurrence relations are used to solve a problem involving compound interest. The topic of integer sequences is covered, which requires more critical and creative thinking than the other material. Examples 12–16 involve conjecturing a formula or rule for generating the terms of a sequence when only the first few terms are known. Encourage students to try the <em>On-Line Encyclopedia of Integer Sequences</em>, mentioned in this section. Students should also understand that sequences and strings are just special types of functions.

<a id="b20"></a>

The second part of the section introduces summation notation. Make sure students can work with the different forms of this notation and with shifting indices in summations. In particular, this will be helpful later when we prove summation formulae using mathematical induction.

<a id="b21"></a>

<strong>Exercises:</strong> Exercises 9–10 ask students to conjecture the formula or rule for generating the terms of a sequence from the first few terms; these exercises are more challenging than Exercises 5–6, which ask students to list the terms of sequences defined in different ways. Exercises 7–8 are interesting since they point out that there are many different naturally arising sequences that have the same initial terms. Exercises 18–24 deal with solving problems using recurrence relations. Telescoping sums are defined in Exercise 35 and are used to find the sums of the first n positive integers and the squares of these integers in Exercises 37 and 38, respectively. Product notation is introduced in the exercise set. Assign Exercise 45 if you wish to cover this.

<a id="b22"></a>

### 2.5 Cardinality of Sets

[教材](dm-2-5.md#b0)

<a id="b23"></a>

<strong>Goals:</strong> To master the concept of the cardinality of sets. In particular, to understand the difference between countable sets and uncountable sets.

<a id="b24"></a>

<strong>Prerequisites:</strong> [Chapter 1](dm-1-intro.md) and [Sections 2.1](dm-2-1.md)–[2.3](dm-2-3.md).

<a id="b25"></a>

<strong>Advice:</strong> In general, the material in this section is more difficult than earlier material. Use the idea of Hilbert’s Grand Hotel to explain the concept of countable sets. Students find this idea quite helpful when learning about countable sets. Showing that the set of positive rational numbers is countable is covered in Example 4. The proof that the set of real numbers is uncountable, using the Cantor diagonalization method, is elegant and quite subtle; it is given in Example 5. Motivate this by using a numerical example for the construction of a real number that was not listed. Mention the notion of computable and uncomputable functions and explain why uncomputable functions exists. Finally, better students may be fascinated by the continuum hypothesis, briefly described at the end of the section.

<a id="b26"></a>

<strong>Exercises:</strong> Exercises 5–9 ask questions about finding rooms for newly arriving guests at Hilbert’s Grand Hotel. Exercises 15 and 16 ask students to show that a set containing an uncountable set is also uncountable and a subset of a countable set is countable, respectively. Exercises 25–26 and 31–32 provide alternative methods of proving that the set of positive rational numbers is countable. Exercise 39 asks for a proof that there are functions that are not computable. Exercise 41 guides students through a proof of the Schröder-Bernstein theorem (Theorem 2 in the text).

<a id="b27"></a>

### 2.6 Matrices

[教材](dm-2-6.md#b0)

<a id="b28"></a>

<strong>Goals:</strong> To introduce basic properties of matrices and matrix arithmetic, including Boolean operations on zero–one matrices.

<a id="b29"></a>

<strong>Prerequisites:</strong> [Chapter 1](dm-1-intro.md) and [Sections 2.3](dm-2-3.md) and [2.4](dm-2-4.md).

<a id="b30"></a>

<strong>Advice:</strong> This section presents a brief review of the material on matrices needed in later sections of the text. Students should understand how matrix multiplication is defined and know that it is not commutative. The material on zero–one matrices and Boolean operations on them will be new to most students. This material is used only in [Section 9.4](dm-9-4.md), when the transitive closure of relations is discussed, and it may be omitted if you do not intend to cover that section.

<a id="b31"></a>

<strong>Exercises:</strong> Make sure students know what a diagonal matrix is (see Exercise 14). You may want to assign Exercises 18–21, which deal with the notion of the inverse of a matrix.
