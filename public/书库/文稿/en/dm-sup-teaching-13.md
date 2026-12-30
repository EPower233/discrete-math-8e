# Chapter 13 · Modeling Computation

原版第 39–41 页 · [中文](../zh/dm-sup-teaching-13.md) · [目录](../目录.md)

[教材](dm-13-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> This chapter is an introduction to the theory of computation. Phrase-structure grammars and finite-state automata are introduced and the connection between them demonstrated. There are several reasons for covering the topics of this chapter. First, they illustrate how discrete mathematics and discrete structures are used in computer science. Second, they introduce students to a fascinating area that is worthy of extensive further study. And third, they form an attractive set of topics, leading to one central result: Kleene’s Theorem. This chapter concludes with a section on Turing machines, which provide a model for essentially all computing machines. This chapter, including this last section, provides a gateway to further studies in the theory of computation.

<a id="b1"></a>

### 13.1 Languages and Grammars

[教材](dm-13-1.md#b0)

<a id="b2"></a>

<strong>Goals:</strong> To introduce phrase-structure grammars and the Chomsky classification of these grammars. To introduce Backus–Naur form.

<a id="b3"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 4.1](dm-4-1.md)–[4.2](dm-4-2.md), [5.1](dm-5-1.md)–[5.3](dm-5-3.md), and [11.1](dm-11-1.md).

<a id="b4"></a>

<strong>Advice:</strong> We introduce formal languages and grammars through the use of an example that involves a subset of English. This helps motivate the more abstract definitions that follow. It is worthwhile to explain the difference between a natural language, like English, and a formal language, and to mention that this material is used in linguistics and in computer science (especially in the area of compilers).

<a id="b5"></a>

Students have trouble distinguishing between different types of phrase-structure grammars. Be sure to cover Examples 8, 9, and 10 in the text; they provide useful illustrations of different types of grammars, but more importantly, they will be used later in the chapter.

<a id="b6"></a>

Backus–Naur form is important in specifying languages. Illustrate its use with Example 13, which shows how it was used to define an identifier in ALGOL 60. Example 15, which shows how to use Backus–Naur form to describe the signed integers, is also worth covering.

<a id="b7"></a>

<strong>Exercises:</strong> Exercise 19 gives students the opportunity to distinguish between different types of grammars. Exercises 28–33 involve Backus–Naur form, and extended Backus–Naur form is defined and used in Exercises 34–38.

<a id="b8"></a>

### 13.2 Finite-State Machines with Output

[教材](dm-13-2.md#b0)

<a id="b9"></a>

<strong>Goals:</strong> To introduce the concept of a finite-state machine with output and to model different types of machines using them.

<a id="b10"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 5.1](dm-5-1.md)–[5.3](dm-5-3.md) and [10.1](dm-10-1.md)–[10.3](dm-10-3.md).

<a id="b11"></a>

<strong>Advice:</strong> We discuss finite-state machines with output in this section. The example of a vending machine described in this section helps students understand the different elements that make up a finite-state machine. The finite-state machines we discuss in the text are known as Mealy machines; they have an output associated with each transition. Moore machines, a variant of finite-state machines with output, have an output associated with each state; these are covered in the exercise set.

<a id="b12"></a>

Make sure that students understand how a Mealy machine produces an output string from an input string. Examples 5, 6, and 7 provide other good illustrations of Mealy machines. Example 7 is also an example of a language recognizer, a topic we will develop further for finite-state machines without output in the next two sections of the chapter.

<a id="b13"></a>

<strong>Exercises:</strong> Exercises 20–25 deal with Moore machines. Good discussion questions you can raise for students are: When is it easier to use a Moore machine and when is it easier to use a Mealy machine? What would it mean for two finite-state machines, which may be a Mealy machine and a Moore machine, to be equivalent? How can equivalent Mealy and Moore machines be constructed?

<a id="b14"></a>

### 13.3 Finite-State Machines with No Output

[教材](dm-13-3.md#b0)

<a id="b15"></a>

<strong>Goals:</strong> To show how to perform operations with sets of strings, to introduce deterministic and nondeterministic finite-state automata, and to show how they recognize sets of strings.

<a id="b16"></a>

<strong>Prerequisites:</strong> [Sections 13.1](dm-13-1.md) and [13.2](dm-13-2.md) and their prerequisites.

<a id="b17"></a>

<strong>Advice:</strong> Make sure that students understand how to form concatenations of sets of strings, as is done in Example 1, and Kleene closures of sets of strings, as is done in Example 3. Students confuse the empty string (λ), the set containing the empty string ({λ}), the empty set (∅), and the set containing the empty set ({∅}), so make sure the distinction between these objects is clear.

<a id="b18"></a>

Next we discuss finite-state machines with no output. We begin with deterministic finite-state automata, where the transition from each state on each input is well-defined. Later in the section we introduce nondeterministic finite-state automata, where there can be any number, including zero, of possible transitions from a state on an input. Make sure that students have a clear understanding of what it means for a deterministic automaton to recognize a string and what the language recognized by a machine is. Example 5 illustrates this. You may want to cover Examples 6 and 7, which show how to design finite-state automata that recognize a specified set of strings. Students have trouble understanding what it means for a nondeterministic automaton to recognize a string, so you may want to devote extra time to Example 11.

<a id="b19"></a>

Stress the constructive aspect of Theorem 1, which shows how to find a deterministic finite automaton that recognizes the same language as a given nondeterministic finite automaton. Example 12 illustrates this procedure.

<a id="b20"></a>

<strong>Exercises:</strong> Assign some of Exercises 1–10 so that students get some practice working with concatenations and Kleene closures of sets of strings. Exercise 39 provides a useful tool for constructing a finite-state automaton recognizing the complement of the language recognized by a given finite-state automaton. Minimization of finite-state automata is developed in Exercises 58–62.

<a id="b21"></a>

### 13.4 Language Recognition

[教材](dm-13-4.md#b0)

<a id="b22"></a>

<strong>Goals:</strong> To define regular sets, to show that they are the sets recognized by finite-state automata, and to show that they are the languages generated by regular grammars.

<a id="b23"></a>

<strong>Prerequisites:</strong> [Section 13.3](dm-13-3.md) and its prerequisites.

<a id="b24"></a>

<strong>Advice:</strong> The difference between regular expressions and the regular sets that they represent is subtle; I suggest going over Example 1 carefully. Example 2 illustrates how regular expressions can be found that represent a given set of strings. Kleene’s Theorem is the central result of the chapter. It states that regular sets, that is, those sets represented by regular expressions, are precisely those sets recognized by finite-state automata. The proof of Kleene’s Theorem is complicated, but it is modular, so that you can, if desired, cover only some of the parts in detail or split the proof into manageable pieces. Example 3 illustrates the constructive nature of this proof, but obviously produces an overly complicated automaton, as is shown in Figure 3.

<a id="b25"></a>

We also show that regular sets are precisely those sets that are generated by regular grammars. This tells us that a language is generated by a regular grammar if and only if it is recognized by a finite-state automaton. Example 6 shows that nonregular sets exist; it illustrates the idea behind the pumping lemma (see Exercise 22).

<a id="b26"></a>

This section concludes with brief hints at more powerful types of machines, such as pushdown automata and Turing machines (covered in [Section 13.5](dm-13-5.md)). Students who have developed an interest in the theory of computation will look forward to learning more about these machines in their subsequent studies.

<a id="b27"></a>

<strong>Exercises:</strong> Exercise 22 formally introduces the pumping lemma, generalizing the idea used in Example 5. Exercises 27–31 develop the ideas needed to show that the set of palindromes is not regular.

<a id="b28"></a>

### 13.5 Turing Machines

[教材](dm-13-5.md#b0)

<a id="b29"></a>

<strong>Goals:</strong> To define Turing machines, to explain how Turing machines can be used to recognize languages, to describe how Turing machines can be used to compute number-theoretic functions, to introduce the Church–Turing thesis, and finally to show how Turing machines are used in the study of the solvability and complexity of problems.

<a id="b30"></a>

<strong>Prerequisites:</strong> [Section 13.4](dm-13-4.md) and its prerequisites.

<a id="b31"></a>

<strong>Advice:</strong> This section presents the definition of a Turing machine. The definition given here is perhaps the simplest and the least technical of many equivalent definitions of Turing machines. The important point to make is that the capabilities of Turing machines are essentially independent of the way they are defined. When Turing machines are studied in greater depth, different variations of Turing machines are employed to carry out particular tasks and these variations are shown to have equivalent capabilities.

<a id="b32"></a>

Next, this section covers the use of Turing machines to recognize strings. There are also various ways to define what it means for a Turing machine to recognize a string. Again, we introduce perhaps the simplest, and least technical, way. However, it is important to stress that this is one of many possible ways to do this.

<a id="b33"></a>

Then the section shows how to use Turing machines to compute number-theoretic functions. The example included is extremely simple; building Turing machines to compute more complicated number-theoretic functions can be complex and technical.

<a id="b34"></a>

The section includes a discussion of the Church–Turing thesis, which plays a key role in the theory of computation. Essentially it states that Turing machines can simulate any computations that a computer can perform. Finally, the section includes a discussion of Turing machines and computational complexity, computability, and decidability, providing a lead-in to more advanced courses in theoretical computer science. And that is a good place to end the text.

<a id="b35"></a>

<strong>Exercises:</strong> The busy beaver problem is described in the preamble to Exercise 31. Starred Exercise 31, which involves the busy beaver problem for n = 2, should prove interesting for students who want a computational challenge.
