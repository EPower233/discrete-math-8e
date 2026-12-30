# Chapter 9 · Relations

原版第 27–30 页 · [中文](../zh/dm-sup-teaching-9.md) · [目录](../目录.md)

[教材](dm-9-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> We study an important discrete structure in this chapter, namely the relation. We first define binary relations and relations on a set. We show how to use zero–one matrices and directed graphs to represent relations on a set. We study the different properties of binary relations and discuss in detail two important classes of binary relations: equivalence relations and partial orderings. We show how to find closures of binary relations with respect to various properties, devoting considerable attention to algorithms for constructing the transitive closure of a relation. We briefly study n-ary relations and describe the applications of these relations to models for data bases. The material in this chapter is straightforward with the exception of the material on transitive closures, some properties of equivalence relations, and some results concerning partial orderings.

<a id="b1"></a>

### 9.1 Relations and Their Properties

[教材](dm-9-1.md#b0)

<a id="b2"></a>

<strong>Goals:</strong> To introduce the concept of a relation and basic properties of relations, including the reflexive, symmetric, antisymmetric, and transitive properties.

<a id="b3"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2, [Sections 4.1](dm-4-1.md), [4.3](dm-4-3.md), [5.1](dm-5-1.md)–[5.3](dm-5-3.md), [6.1](dm-6-1.md), and [6.3](dm-6-3.md)–[6.4](dm-6-4.md).

<a id="b4"></a>

<strong>Advice:</strong> Explain that the graph of a function is a relation, whereas relations can express more general correspondences between elements of two sets. Students have trouble verifying properties of relations when the conditions to check are vacuous, such as showing that the relation {(0, 1), (0, 2)} on the set {0, 1, 2} is transitive because there are no pairs of the form (a, b) and (b, c) in this relation. There is often confusion concerning the relationship between the terms <em>symmetric</em> and <em>antisymmetric</em>; make sure students know that there are relations that are both symmetric and antisymmetric and relations that are neither symmetric nor antisymmetric.

<a id="b5"></a>

You may want to cover Examples 6 and 16, which determine the number of relations and reflexive relations, respectively, on a set with n elements.

<a id="b6"></a>

<strong>Exercises:</strong> Assign Exercise 10, which asks for examples of relations that are both symmetric and antisymmetric and others that are neither symmetric nor antisymmetric. Be sure to assign some exercises that involve the inverse relation R<sup>−1</sup> of a relation R; this is defined in the preamble to Exercise 26 and arises in Exercises 26–29. Counting the relations with a particular property is a way to review counting techniques and reinforce students’ understanding of the property (students will find such exercises difficult). Example 16 computes the number of reflexive relations on a set with n elements, and Exercise 49 asks for a similar computation involving other properties. You may want to assign some of Exercises 11–15; these deal with irreflexive relations, defined in the preamble to Exercise 11. Exercise 51 asks students to find the error in an incorrect proof involving properties of relations.

<a id="b7"></a>

### 9.2 n-ary Relations and Their Applications

[教材](dm-9-2.md#b0)

<a id="b8"></a>

<strong>Goals:</strong> To introduce the concept of n-ary relations and show how these relations are used to represent data bases. To introduce the basic concepts used in forming association rules.

<a id="b9"></a>

<strong>Prerequisites:</strong> [Chapter 1](dm-1-intro.md) and [Sections 2.1](dm-2-1.md)–[2.3](dm-2-3.md), [3.1](dm-3-1.md), [4.1](dm-4-1.md), [5.1](dm-5-1.md)–[5.2](dm-5-2.md), [6.1](dm-6-1.md), and [9.1](dm-9-1.md).

<a id="b10"></a>

<strong>Advice:</strong> Students like seeing an application of relations, an abstract subject, to computer science, so this material goes over quite well. I suggest describing how operations on n-ary relations relate to operations of practical interest on large data bases, such as student records or employee data bases. The material in this section is straightforward. However, make sure students understand that different records can collapse to the same record when projections are applied and that the join of two relations can contain more than one record, or no records, for each record in each of the relations being joined. Stress that a domain of an n-ary relation is a key if and only if its value is never the same in two different records <em>that ever appear</em> in the data base. Give examples of the selection operator and explain how logical connectives can be used to define the condition that n-tuples must satisfy to be selected. You may want to briefly discuss the database query language SQL and how it is used to carry out the operations discussed in this section. Discuss association rules, and stress that this is an important concept in a wide variety of applications of data mining. Encourage students to think about the difference between the support and the confidence of association rules.

<a id="b11"></a>

<strong>Exercises:</strong> Exercises 10–13 involve the selection operator. Properties of the selection operator are covered in Exercises 20–24; properties of the projection operator are covered in Exercises 25–27. Exercise 19 illustrates the various things that can happen when a join of two relations is formed. Exercises 28–29 deal with SQL. Exercises 33–41 involve association rules.

<a id="b12"></a>

### 9.3 Representing Relations

[教材](dm-9-3.md#b0)

<a id="b13"></a>

<strong>Goals:</strong> To show how relations can be represented using zero–one matrices and directed graphs.

<a id="b14"></a>

<strong>Prerequisites:</strong> [Sections 2.6](dm-2-6.md) and [9.1](dm-9-1.md) and their prerequisites.

<a id="b15"></a>

<strong>Advice:</strong> This section discusses two ways to represent relations on a set: zero–one matrices and directed graphs. Some of the material in this section and later sections depends on arithmetic with zero–one matrices, which was covered in [Section 2.6](dm-2-6.md). Relate properties of relations with the corresponding properties of the zero–one matrices that represent them.

<a id="b16"></a>

We introduce directed graphs in this section, and use them throughout the remainder of the chapter to represent relations. Again, you should relate properties of relations to the corresponding properties of the directed graphs that represent them. Giving the directed graph interpretation of the transitive property is quite helpful, because students can readily see whether there is always an edge between two vertices that are connected by a path of length 2. (Don’t forget about missing loops!) Directed graphs will be studied in greater depth in [Chapter 10](dm-10-intro.md).

<a id="b17"></a>

<strong>Exercises:</strong> Exercises 31 and 32 ask students to use the directed graph of several relations to determine whether these relations are reflexive, symmetric, antisymmetric, and/or transitive.

<a id="b18"></a>

### 9.4 Closures of Relations

[教材](dm-9-4.md#b0)

<a id="b19"></a>

<strong>Goals:</strong> To introduce the concept of the closure of a relation with respect to a property, and to develop algorithms for constructing transitive closures.

<a id="b20"></a>

<strong>Prerequisites:</strong> [Section 9.3](dm-9-3.md) and its prerequisites.

<a id="b21"></a>

<strong>Advice:</strong> This is the most difficult section of the chapter, because constructing transitive closures can be complicated. There is no particular difficulty constructing the reflexive and symmetric closures of a relation. Students are tempted to construct the transitive closure of a relation by just adding the pairs that are missing, i.e., pairs not in the relation of the form (a, c) where (a, b) and (b, c) are in the relation. Show them that this is not sufficient with an example (e.g., a path of length 3). They also sometimes forget to add (a, a) and (b, b) when (a, b) and (b, a) are in the relation.

<a id="b22"></a>

The concept of an interior vertex of a path and how this concept is used in Warshall’s algorithm is confusing. Make sure to give at least one example of this before embarking on the development of Warshall’s algorithm, as is done in the text. Be sure to give a careful exposition of Lemma 2.

<a id="b23"></a>

<strong>Exercises:</strong> You may want to assign Exercises 15 and 35, which show that there are some properties for which the closure of a relation does not exist.

<a id="b24"></a>

### 9.5 Equivalence Relations

[教材](dm-9-5.md#b0)

<a id="b25"></a>

<strong>Goals:</strong> To study equivalence relations and their equivalence classes.

<a id="b26"></a>

<strong>Prerequisites:</strong> [Section 9.3](dm-9-3.md) and its prerequisites.

<a id="b27"></a>

<strong>Advice:</strong> This section introduces the concept of an equivalence relation. I suggest you discuss Examples 3–5, which present three different equivalence relations. Students often have trouble with the notion of an equivalence class. Make sure you cover Example 9, which finds the equivalence classes of the congruence modulo m equivalence relation. Emphasize that two different elements can be representatives of the same equivalence class. It helps to show that \[1\]<sub>4</sub> = \[5\]<sub>4</sub> = \[−3\]<sub>4</sub>, and so on. Example 11 shows how the possible identifiers in the C programming language correspond to equivalence classes of the equivalence relation where two strings are equivalent if they agree in their 31 initial characters (or are equal). Spend sufficient time showing that the equivalence classes of an equivalence relation form a partition. Students find this confusing. Also be careful when showing that a partition of a set determines an equivalence relation. Students find this very subtle.

<a id="b28"></a>

<strong>Exercises:</strong> Assign Exercise 9, which presents an important way to establish that a relation is an equivalence relation. It can be used in many of the subsequent exercises, including Exercises 11–16. Exercises 15 and 16 establish some equivalence relations on ordered pairs of positive integers. These equivalence relations play important roles in the construction of the set of integers and the set of rational numbers from the set of positive integers. Refinements of partitions are the subject of Exercises 49–51.

<a id="b29"></a>

### 9.6 Partial Orderings

[教材](dm-9-6.md#b0)

<a id="b30"></a>

<strong>Goals:</strong> To study partial orderings and their properties and applications. You may want to cover topological sorting and scheduling. You may also want to discuss lattices and their application to information flow.

<a id="b31"></a>

<strong>Prerequisites:</strong> [Section 9.3](dm-9-3.md) and its prerequisites.

<a id="b32"></a>

<strong>Advice:</strong> This section introduces the concept of a partial ordering. I find that students find it difficult to think of partial orderings (other than the usual less than or equal to relation), such as divisibility of positive integers and set inclusion, as ways to order elements of a set. Also, make it clear that the notation for a partial order (the curly less than or equal to sign, ⪯) is general, and refers to more than just the less than or equal to relation ( ≤ ). Show how to extend lexicographic ordering to strings. This concept is important in computer science. Hasse diagrams can be confusing. Much of the information they contain must be inferred. Carefully go through the process of constructing a Hasse diagram at least once, such as is done in Examples 12 and 13.

<a id="b33"></a>

A lot of terminology about posets is presented here. Make sure students understand the distinction between minimal and least elements and maximal and greatest elements. The concepts of greatest lower bounds and least upper bounds also require careful explaining. Once these topics are covered, you can define a lattice. Cover Example 25, which describes the lattice model of information flow; this concrete example helps motivate the definition of a lattice and shows how lattices can be used in applications. The application of topological sorting to project scheduling is something that most students find interesting.

<a id="b34"></a>

<strong>Exercises:</strong> Exercises 12 and 13 introduce the concept of the dual of a poset. I suggest assigning Exercise 40, which asks students to show that there is at most one greatest and one least element of a poset. Exercises 66 and 67 ask for scheduling the tasks required in building a house and carrying out a software project; this can be done using topological sorting.
