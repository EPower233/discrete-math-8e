# Chapter 1 · The Foundations: Logic and Proofs

原版第 1–6 页 · [中文](../zh/dm-sup-teaching-1.md) · [目录](../目录.md)

[教材](dm-1-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> [Chapter 1](dm-1-intro.md) begins with an introduction to propositional and predicate logic. It then continues with presentations of the rules of inference for both propositional and predicate logic. After developing logic and rules of inference, the chapter introduces an arsenal of proof methods. The chapter concludes with a discussion of proof strategy, as well as the process of formulating conjectures and then using proof methods and strategies to settle them. The material on logic and proof in this chapter provides the foundations needed throughout higher mathematics and computer science. Without a firm foundation in logic, students have a great deal of difficulty with this course and subsequent courses. If you are lucky enough to have students with strong backgrounds, you might be able to cover quickly, or even skip, some of the contents of this chapter. But be sure to cover what your students need from this chapter, or the rest of the course could be tough sledding.

<a id="b1"></a>

The first five sections deal with logic; propositional logic is covered in [Sections 1.1](dm-1-1.md)–[1.3](dm-1-3.md), and predicate logic is covered in [Sections 1.4](dm-1-4.md) and [1.5](dm-1-5.md). Studying logic is the best way to start a course in discrete mathematics (unless, of course, your students already know this material) because students must be able to think logically and carry out precise reasoning. [Section 1.6](dm-1-6.md) introduces rules of inference, and [Section 1.7](dm-1-7.md) introduces basic proof methods. [Section 1.8](dm-1-8.md) introduces additional methods of proof and addresses key aspects of strategies for developing proofs. Take note that the proof methods discussed in [Sections 1.7](dm-1-7.md) and [1.8](dm-1-8.md) are used throughout the text, particularly in the coverage of sets and functions in [Chapter 2](dm-2-intro.md), and in the coverage of algorithms and number theory in Chapters 3 and 4. [Chapter 5](dm-5-intro.md) introduces another key proof method, mathematical induction, together with its variants.

<a id="b2"></a>

### 1.1 Propositional Logic

[教材](dm-1-1.md#b0)

<a id="b3"></a>

<strong>Goals:</strong> To introduce the basic terminology of propositional logic, including logical connectives, to show how to construct truth tables, to illustrate the importance of logic with applications, and to motivate the study of logic through logic puzzles and system specifications.

<a id="b4"></a>

<strong>Prerequisites:</strong> None.

<a id="b5"></a>

<strong>Advice:</strong> The material on logical connectives is straightforward. Most difficulties with this material involve confusion between common English usage and precise mathematical definitions. In particular, students have trouble with inclusive versus exclusive <em>or</em>; make sure the distinction is clear (see Examples 6–9).

<a id="b6"></a>

Stress the definition of a conditional statement, especially when the premise is false. That is, emphasize that p → q is false only when p is true and q is false. This material is used extensively in [Section 1.6](dm-1-6.md) when rules of inference are covered, in [Section 1.7](dm-1-7.md) when methods of proving conditional statements are discussed, and in [Sections 5.1](dm-5-1.md)–[5.3](dm-5-3.md) when mathematical induction and its variants are covered. Go over the different ways conditional statements are expressed; these are listed after Definition 5. Define the converse, contrapositive, and inverse of a conditional statement (see Example 10); these terms are often confused with each other. Be sure to discuss the notion of equivalence of compound propositions. Explain that a conditional statement and its contrapositive are logically equivalent, whereas a conditional statement and its converse or inverse are not logically equivalent. Introduce biconditionals and how they are expressed. Mention that biconditionals are often implicitly stated. Briefly introduce truth tables; they are used extensively in [Section 1.3](dm-1-3.md). Also, quickly mention the precedence of logical operators.

<a id="b7"></a>

<strong>Exercises:</strong> Exercises 49–51 introduce fuzzy logic, which is used in expert systems and artificial intelligence. Exercises 52–54 cover some logical paradoxes.

<a id="b8"></a>

### 1.2 Applications of Propositional Logic

[教材](dm-1-2.md#b0)

<a id="b9"></a>

<strong>Goals:</strong> To introduce some important applications of propositional logic, including many important applications in computer science. Also, to work with logic puzzles, which provide an entertaining way to learn and enjoy propositional logic.

<a id="b10"></a>

<strong>Prerequisites:</strong> [Section 1.1](dm-1-1.md).

<a id="b11"></a>

<strong>Advice:</strong> Cover the material on translating English sentences into logical statements; students often need help with this important task. The subsection on system specifications is of particular appeal to students in computer science and engineering; it shows that logic is of immediate practical importance. Computer science students are usually familiar with logical operators from their use in programming, so make the connection between the material in this section and logical operators used in programming languages. (In fact almost everyone has been forced to understand logical operations from doing Boolean searches on the web—see Example 6.) You may want to spend time covering the subsection on logical puzzles; many people find these puzzles fascinating—in particular, see Example 8, which introduces one of Raymond Smullyan’s knights and knaves puzzles. A brief introduction to logic circuits is included here for instructors who want to make the connection between formal logic and logic circuits. (A thorough treatment of logic circuits is found in [Chapter 12](dm-12-intro.md).)

<a id="b12"></a>

<strong>Exercises:</strong> Exercises 7–12 are devoted to system specifications. Exercises 17–22 and 36–42 are logical puzzles that can challenge students. Exercises 23–27 are puzzles involving Smullyan’s knights and knaves, and Exercises 28–35 are puzzles involving knights, knaves, and spies, also introduced by Smullyan.

<a id="b13"></a>

### 1.3 Propositional Equivalences

[教材](dm-1-3.md#b0)

<a id="b14"></a>

<strong>Goals:</strong> To show how propositional equivalences are established and to introduce the most important such equivalences.

<a id="b15"></a>

<strong>Prerequisites:</strong> [Section 1.1](dm-1-1.md).

<a id="b16"></a>

<strong>Advice:</strong> Introduce the notion of propositional equivalences by establishing De Morgan’s laws—see Example 2. Table 6 presents basic propositional equivalences. We will see similar tables for set identities in [Section 2.2](dm-2-2.md) and for Boolean algebra in [Section 12.1](dm-12-1.md). Mention that these properties hold in a wide variety of settings that all fit into one abstract form. Many students have the tendency to just memorize the properties, so stress that it is more important to understand their meaning and why they are true. Explain the different ways that such propositional equivalences can be established, including by the use of truth tables, by showing that the propositions are true (or false) for precisely the same sets of values, and by using previously proved equivalences, including those in Tables 6–8. (Note: We discuss rules of inference formally in [Section 1.6](dm-1-6.md) and introduce proofs in [Section 1.7](dm-1-7.md). Some practice with straightforward proofs here will help motivate the in-depth coverage that will follow.) The concept of propositional satisfiability is introduced in this section. The section concludes with a discussion of how the n-Queens problem and Sudoku puzzles can be modeled as satisfiability problems.

<a id="b17"></a>

<strong>Exercises:</strong> The exercise set introduces some new topics, including duality, disjunctive normal form, and functional completeness. Students can learn about duality by doing Exercises 38–43. Exercises 44–46 develop the concept of disjunctive normal form. Exercises 47–49 introduce the concept of functional completeness, and Exercises 50–58 introduce the operators <em>NAND</em> (|) and <em>NOR</em> (↓) and show that the sets { | } and { ↓ } are both functionally complete. Exercises 64–66 deal with satisfiability and Exercises 70–72 involve Sudoku.

<a id="b18"></a>

### 1.4 Predicates and Quantifiers

[教材](dm-1-4.md#b0)

<a id="b19"></a>

<strong>Goals:</strong> To introduce predicate logic, especially existential and universal quantification. Moreover, to explain how to translate between English sentences (or mathematical statements) and logical expressions.

<a id="b20"></a>

<strong>Prerequisites:</strong> [Sections 1.1](dm-1-1.md) and [1.3](dm-1-3.md).

<a id="b21"></a>

<strong>Advice:</strong> This section is important because students often have trouble proving statements that involve quantification, including the inductive step in mathematical induction. Make sure they have a clear idea what the truth values of existential and universal quantifications mean. Tell students that a quantification is not well-defined unless the domain is specified and that changing the domain can change the truth value of the quantification. Mention that a statement of the form ∀x P(x) can be shown to be false with a counterexample. Explain how to negate existential and universal quantifications (see Table 2). We will need this in [Sections 1.7](dm-1-7.md) and [1.8](dm-1-8.md) when we discuss how to prove theorems that involve quantification (in particular, with existence proofs and counterexamples). Discuss the different ways to express universal and existential quantifications in English.

<a id="b22"></a>

Devote special attention to the subsection on translating English sentences into logical statements; this is a particularly difficult task for many students. Be sure to stress that there is more than one way to translate a particular English sentence into a logical statement; see Examples 23 and 24. Example 25 illustrates how to use quantifiers in system specifications. Examples 26 and 27, taken from Lewis Carroll, illustrate the subtleties of translating English sentences into correct statements involving predicate and propositional logic. The subsection on logic programming shows that the material in this section is important in computer programming and AI.

<a id="b23"></a>

<strong>Exercises:</strong> Exercises 23–28 provide a wide variety of examples of how quantifiers are used when English sentences are translated into logical statements. Exercises 32–36 deal with negations involving quantified statements. Exercises 40–44 cover the use of quantifiers to express system specifications. Exercises 48–51 introduce some useful logical equivalences called null quantifications. Exercises 54–56 deal with the uniqueness quantifier. Exercises 57–60 deal with Prolog. Exercises 61–64 are questions based on work by Lewis Carroll.

<a id="b24"></a>

### 1.5 Nested Quantifiers

[教材](dm-1-5.md#b0)

<a id="b25"></a>

<strong>Goals:</strong> This section explains how to work with nested quantifiers and makes clear that the order of quantification matters. This section helps students gain maturity working with complicated logical expressions involving multiple quantifiers.

<a id="b26"></a>

<strong>Prerequisites:</strong> [Sections 1.1](dm-1-1.md), [1.3](dm-1-3.md), and [1.4](dm-1-4.md).

<a id="b27"></a>

<strong>Advice:</strong> Describe how nested quantifiers work (see Table 1); you may find the analogy to nested loops useful. Use Examples 1–5 to illustrate the meaning of statements involving nested quantifiers. Cover Example 4 to illustrate that the order of quantification is important when several different quantifications occur in the same statement. Cover the process of translating mathematical statements into logical expressions involving nested quantifiers—see Examples 6–8. In particular, students who have studied the definition of limit should see Example 8. Then discuss the translation between complicated statements in English and logical expressions involving nested quantifiers—see Examples 9–13. Cover Examples 14–16 to illustrate how to negate logical expression involving quantifiers. In particular, Example 16 shows how to use quantifiers and predicates to express that a limit does not exist.

<a id="b28"></a>

<strong>Exercises:</strong> Exercises 14–16 involve translating English sentences into logical expressions involving nested quantifiers. Exercises 17–18 involve translating system specifications into logical expressions involving nested quantifiers. Exercises 19–23 involve translating mathematical statements into expressions involving nested quantifiers, and Exercises 24 and 25 are about the reverse process. Negations of statements involving nested quantifiers are the subject of Exercises 36–38. Prenex normal form is introduced in Exercises 50–51.

<a id="b29"></a>

### 1.6 Rules of Inference

[教材](dm-1-6.md#b0)

<a id="b30"></a>

<strong>Goals:</strong> To introduce the notion of a valid argument and rules of inference for propositional logic. To explain how to use rules of inference to build correct arguments in propositional calculus. Moreover, to introduce rules of inference for predicate logic and how to use these rules of inference to build correct arguments in predicate logic. To show how rules of inference for propositional calculus and predicate calculus can be combined. Finally, to learn how to distinguish between correct and incorrect arguments.

<a id="b31"></a>

<strong>Prerequisites:</strong> [Sections 1.1](dm-1-1.md), [1.3](dm-1-3.md), [1.4](dm-1-4.md), and [1.5](dm-1-5.md).

<a id="b32"></a>

<strong>Advice:</strong> Explain what it means for an argument form to be valid in propositional logic. Be sure to tell students that if the hypotheses in a valid argument form are not true, the conclusion of the argument may not be true. Introduce the basic rules of inference for propositional calculus—see Table 1. You may want to cover Examples 6 and 7, which show how to use rules of inference to construct valid arguments in propositional logic. Describe the rules of inference for quantified statements—see Table 2. Explain how rules of inference for propositional logic and predicate logic can be combined.

<a id="b33"></a>

Mention begging the question; students will think this is not likely to occur, but you can show them examples from their own arguments.

<a id="b34"></a>

<strong>Exercises:</strong> Exercises 23 and 24 ask students to find an error in an incorrect argument in predicate calculus. Exercise 26 asks for a justification of a rule of inference in predicate calculus called the rule of universal transitivity. Exercises 27–29 ask students to use rules of inference in predicate calculus to construct valid arguments.

<a id="b35"></a>

### 1.7 Introduction to Proofs

[教材](dm-1-7.md#b0)

<a id="b36"></a>

<strong>Goals:</strong> To introduce the notion of proof and basic methods of proof, including direct proof, proof by contraposition, and proof by contradiction. Furthermore, to learn how to distinguish between correct and incorrect arguments, and to understand and construct basic types of proofs.

<a id="b37"></a>

<strong>Prerequisites:</strong> [Sections 1.1](dm-1-1.md), [1.3](dm-1-3.md)–[1.6](dm-1-6.md).

<a id="b38"></a>

<strong>Advice:</strong> Begin with definitions of important terms, including <em>theorem</em>, <em>proof</em>, <em>corollary</em>, <em>lemma</em>, and <em>conjecture</em>. A key goal is for students to understand what constitutes a valid proof; they need to be able to understand existing proofs and create their own. Let them know that axioms and previously proven results can be used and that arguments must follow correct rules of inference for propositions and for predicates. (You may want to review the axioms for the real numbers in [Appendix 1](dm-app-1.md).) Students need to understand the difference between a formal proof and an informal one that could be expanded into a formal proof if necessary.

<a id="b39"></a>

Spend substantial time showing how to prove conditional statements using direct proofs and proofs by contraposition; this will pay off when you discuss mathematical induction and whenever you prove theorems that are universal quantifications of conditional statements. Introduce some aspects of proof strategy that tell you when to try a direct proof and when to use an indirect proof (proof by contraposition or contradiction). Illustrate this by covering Examples 8 and 9. Be sure to spend adequate time discussing proof by contradiction. Example 10 illustrates a proof by contradiction and foreshadows the pigeonhole principle discussed in depth in [Section 6.2](dm-6-2.md). Explain what it means to show that statements are equivalent. Example 14 illustrates how the equivalence of three statements can be established.

<a id="b40"></a>

<strong>Exercises:</strong> Assign some of Exercises 1–4, 6, 7, 9, 10, 17, 19, and 20 to give students practice with direct proofs, proof by contraposition, and proof by contradiction. In these exercises the method of proof is specified. Also assign some of Exercises 5, 8, 13, 14, 15, 16, and 18 to give students practice determining which method of proof to use. You may want to assign Exercises 11 and 12, which ask students to either prove or disprove a statement. Exercises 24–26 require proof by contradiction; these are really just examples of the pigeonhole principle. Exercises 28– 30 ask students to show that two statements are equivalent. Exercises 32–35 and 43–44 ask for proofs that three or four statements are equivalent.

<a id="b41"></a>

### 1.8 Proof Methods and Strategy

[教材](dm-1-8.md#b0)

<a id="b42"></a>

<strong>Goals:</strong> To learn important methods of proofs including proof by cases and existence proofs, supplementing the basic methods introduced in [Section 1.7](dm-1-7.md). To introduce key strategies for proving theorems, to understand the roles of conjectures and counterexamples, and to learn about some important open problems.

<a id="b43"></a>

<strong>Prerequisites:</strong> [Sections 1.1](dm-1-1.md), [1.3](dm-1-3.md), and [1.4](dm-1-4.md)–[1.7](dm-1-7.md).

<a id="b44"></a>

<strong>Advice:</strong> Introduce proof by exhaustion and proof by cases. You may want to cover Example 4, which shows how a proof by cases is used to prove that the absolute value of the product of two numbers is the product of their absolute values. Mention the notion of <em>without loss of generality</em> and how it can be used to simplify proofs that might need to consider separate cases. Cover some of the common errors that arise in incorrect proofs by cases.

<a id="b45"></a>

Introduce existence proofs, and discuss the difference between constructive and nonconstructive existence proofs. Examples 11 and 12 provide good examples of nonconstructive existence proofs. Explain what is needed in a uniqueness proof, and use Example 13 to illustrate how a uniqueness proof proceeds.

<a id="b46"></a>

The material presented here provides students with a window into what mathematics is really about. Explain some of the strategies used to find proofs of theorems. Explain that the proof methods studied in [Section 1.7](dm-1-7.md) and the first part of this section provide the tool kit, but the art of finding proofs is something altogether different. You can illustrate this by covering Examples 14 and 15. Also, be sure to cover Example 16, which illustrates how leveraging an existing proof can provide a good starting point for constructing a new proof.

<a id="b47"></a>

Use the material on tilings to discuss the role of conjectures and how to use the proof methods developed in the text to settle them. This material requires no extra machinery, so it is quite accessible. Formulating conjectures about tilings of checkerboards, and parts of checkerboards, is easy, but settling these conjectures ranges from straightforward to extremely tricky.

<a id="b48"></a>

Devote some time to discussing the role of open problems. Students will find the story behind Fermat’s Last Theorem compelling. Learning about easily understood conjectures that remain unsolved, such as the 3x + 1 conjecture, also motivates many students.

<a id="b49"></a>

<strong>Exercises:</strong> To give student practice with proof by cases, assign some of Exercises 2, 3, 5, and 6. Exercises 7 and 8 involve the notion of <em>without loss of generality</em>. Exercises 10–14 ask for existence proofs, together with an explanation why the proof is constructive or nonconstructive. Exercises 25 and 26 introduce the harmonic and quadratic means and give students practice with formulating and proving their own conjectures. Exercise 28 is an excellent example of working backwards. Exercise 35 provides an opportunity for students to adapt an existing proof. The famous three jug problem is the subject of Exercise 40, which asks students to prove or disprove that you can solve this problem. Exercises 43–52 asks students questions about tilings of checkerboards. Exercises 43–46 ask students to prove or disprove a statement about tilings; this provides practice analyzing whether a conjecture is true and which proof method to use to prove the conjecture or to show that it is false. Exercise 50 is a challenging exercise about tilings that has a particularly elegant solution.
