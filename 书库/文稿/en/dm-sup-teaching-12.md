# Chapter 12 · Boolean Algebra

原版第 37–38 页 · [中文](../zh/dm-sup-teaching-12.md) · [目录](../目录.md)

[教材](dm-12-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> This chapter presents a brief introduction to Boolean algebra. We do not study Boolean algebra in a general setting, but rather we study the set {0, 1}<sup>n</sup> and Boolean functions on this set. In [Section 12.1](dm-12-1.md) we prove some fundamental identities satisfied by Boolean functions. We show in [Section 12.2](dm-12-2.md) how to represent Boolean functions using sum-of-products expansions. We show that certain sets of operators are functionally complete, that is, can be used to represent all Boolean expressions. Next, in [Section 12.3](dm-12-3.md) we show how to build circuits to perform some simple tasks using the rules of Boolean algebra. Finally, in [Section 12.4](dm-12-4.md) we show how to minimize sum-of-products expansions using K-maps and the Quine–McCluskey method.

<a id="b1"></a>

### 12.1 Boolean Functions

[教材](dm-12-1.md#b0)

<a id="b2"></a>

<strong>Goals:</strong> To introduce Boolean functions and important identities involving these functions.

<a id="b3"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 5.1](dm-5-1.md)–[5.4](dm-5-4.md) and [6.1](dm-6-1.md).

<a id="b4"></a>

<strong>Advice:</strong> The distinction between Boolean expressions and functions is subtle. It is hard for students to see that there are $2^{2^n}$ Boolean functions of degree n. Example 7 shows that this is true. When discussing the identities of Boolean algebra, explain that these rules are analogous to those for propositional equivalences and to those for set identities. If you are so inclined, cover the subsection on the abstract definition of a Boolean algebra. You may also want to mention how lattices are used to define Boolean algebras.

<a id="b5"></a>

<strong>Exercises:</strong> Exercise 11 asks for a proof of one of the absorption laws. Exercise 12 will be used to design a circuit in [Example 2](dm-12-3.md#b21) of [Section 12.3](dm-12-3.md). The Boolean operator <em>XOR</em> is introduced in the preamble to Exercise 24 and studied in Exercises 24–27.

<a id="b6"></a>

### 12.2 Representing Boolean Functions

[教材](dm-12-2.md#b0)

<a id="b7"></a>

<strong>Goals:</strong> To represent Boolean functions with sum-of-products expansions and to find functionally complete sets of operators.

<a id="b8"></a>

<strong>Prerequisites:</strong> [Section 12.1](dm-12-1.md) and its prerequisites.

<a id="b9"></a>

<strong>Advice:</strong> This section shows how to represent Boolean functions using sum-of-products expansions. This presents students with no particular difficulties. We also discuss functional completeness in this section. We use De Morgan’s laws to show that $\{+,\overline{\phantom{x}}\}$ and $\{\cdot ,\overline{\phantom{x}}\}$ are functionally complete. We then show that there is a functionally complete set of just one operator, namely { | }.

<a id="b10"></a>

<strong>Exercises:</strong> Exercises 7–11 develop another way to represent Boolean expressions, namely by product-of-sums expansions. Exercises 15–16 show that { ↓ } is functionally complete.

<a id="b11"></a>

### 12.3 Logic Gates

[教材](dm-12-3.md#b0)

<a id="b12"></a>

<strong>Goals:</strong> To introduce logic gates and to build circuits using these gates.

<a id="b13"></a>

<strong>Prerequisites:</strong> [Section 12.2](dm-12-2.md) and its prerequisites.

<a id="b14"></a>

<strong>Advice:</strong> Point out that there are different ways to draw the same circuit, as Figure 3 demonstrates. Go over one or both of Examples 2 and 3, which show how logic gates can be used to build voting circuits and light switch circuits. Be sure to go over half adders and full adders; this shows how logic gates can be used to do computer arithmetic.

<a id="b15"></a>

<strong>Exercises:</strong> You may want to assign Exercises 10–11, which ask for circuits to perform subtraction. I suggest assigning some of Exercises 15–18, which deal with circuits built from NAND or NOR gates. Multiplexers are defined in the preamble to Exercise 19. You may want to assign Exercise 19 so that students have some exposure to this important element in circuit design.

<a id="b16"></a>

### 12.4 Minimization of Circuits

[教材](dm-12-4.md#b0)

<a id="b17"></a>

<strong>Goals:</strong> To simplify sum-of-products expansions using K-maps and the Quine–McCluskey method.

<a id="b18"></a>

<strong>Prerequisites:</strong> [Section 12.3](dm-12-3.md) and its prerequisites.

<a id="b19"></a>

<strong>Advice:</strong> This section presents procedures for producing the simplest possible Boolean sums of products to represent Boolean expressions. We first present K-maps for sum-of-products expressions in two, three, and four variables. Make sure students understand all the ways to combine terms by combining adjacent cells in K-maps. This is illustrated in Figures 6 and 9. Emphasize that the largest combinations of squares should be used first. Do Example 8, which illustrates <em>don’t care</em> conditions, where certain cells in a K-map can be arbitrarily included or excluded. Finally, go over the Quine–McCluskey method. Emphasize that it is an algorithm that can be mechanized, as opposed to the technique of K-maps, which depends on visual inspection, and that more than one final answer is possible, depending on how the covering of terms is produced. This covering is the difficult part of the procedure; it can be done using backtracking.

<a id="b20"></a>

<strong>Exercises:</strong> You may wish to assign Exercise 20, which involves <em>don’t care</em> conditions. The simplification of product-of-sums expansions using K-maps is the subject of Exercise 26.
