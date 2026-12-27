# Chapter 13 review and projects

原版第 962–966 页 · [中文](../zh/dm-13-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 13 章　关键术语和结论、复习题](../../references/dm.pdf#page=827)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>alphabet (or vocabulary):</strong> a set that contains elements used to form strings

<a id="b3"></a>

<strong>language:</strong> a subset of the set of all strings over an alphabet

<a id="b4"></a>

<strong>phrase-structure grammar (</strong><strong><em>V, T, S, P</em></strong><strong>):</strong> a description of a language containing an alphabet <em>V</em>, a set of terminal symbols <em>T</em>, a start symbol <em>S</em>, and a set of productions <em>P</em>

<a id="b5"></a>

<strong>the production</strong> <strong><em>w</em></strong> <strong>→</strong> <strong><em>w</em></strong><sub><strong>1</strong></sub><strong>:</strong> <em>w</em> can be replaced by <em>w</em><sub>1</sub> whenever it occurs in a string in the language

<a id="b6"></a>

$\boldsymbol{w}_{\mathbf{1}}\Rightarrow\boldsymbol{w}_{\mathbf{2}}(\boldsymbol{w}_{\mathbf{2}}$ <strong>is directly derivable from</strong> <strong><em>w</em></strong><sub><strong>1</strong></sub><strong>):</strong> <em>w</em><sub>2</sub> can be obtained from <em>w</em><sub>1</sub> using a production to replace a string in <em>w</em><sub>1</sub> with another string

<a id="b7"></a>

<strong><em>w</em></strong><sub><strong>1</strong></sub> $\overset{\ast}{\Rightarrow}\boldsymbol{w}_{\mathbf{2}}(\boldsymbol{w}_{\mathbf{2}}$ <strong>is derivable from</strong> <strong><em>w</em></strong><sub><strong>1</strong></sub><strong>):</strong> <em>w</em><sub>2</sub> can be obtained from <em>w</em><sub>1</sub> using a sequence of productions to replace strings by other strings

<a id="b8"></a>

<strong>type 0 grammar:</strong> any phrase-structure grammar

<a id="b9"></a>

<strong>type 1 grammar:</strong> a phrase-structure grammar in which every production is of the form <em>w</em><sub>1</sub> → <em>w</em><sub>2</sub>, where <em>w</em><sub>1</sub> = <em>lAr</em> and <em>w</em><sub>2</sub> = <em>lwr</em>, where <em>A</em> ∈ <em>N</em>, <em>l, r, w</em> ∈ (<em>N</em> ∪ <em>T</em>) ∗ and <em>w</em> ≠ 𝜆, or <em>w</em><sub>1</sub> = <em>S</em> and <em>w</em><sub>2</sub> = 𝜆 as long as <em>S</em> is not on the right-hand side of another production

<a id="b10"></a>

<strong>type 2, or context-free, grammar:</strong> a phrase-structure grammar in which every production is of the form <em>A</em> → <em>w</em><sub>1</sub>, where <em>A</em> is a nonterminal symbol

<a id="b11"></a>

<strong>type 3, or regular, grammar:</strong> a phrase-structure grammar where every production is of the form <em>A</em> → <em>aB</em>, <em>A</em> → <em>a</em>, or <em>S</em> → 𝜆, where <em>A</em> and <em>B</em> are nonterminal symbols, <em>S</em> is the start symbol, and <em>a</em> is a terminal symbol

<a id="b12"></a>

<strong>derivation (or parse) tree:</strong> an ordered rooted tree where the root represents the starting symbol of a type 2 grammar, internal vertices represent nonterminals, leaves represent terminals, and the children of a vertex are the symbols on the right side of a production, in order from left to right, where the symbol represented by the parent is on the left-hand side

<a id="b13"></a>

<strong>Backus–Naur form:</strong> a description of a context-free grammar in which all productions having the same nonterminal as their left-hand side are combined with the different right-hand sides of these productions, each separated by a bar, with nonterminal symbols enclosed in angular brackets and the symbol → replaced by ::=

<a id="b14"></a>

<strong>finite-state machine (</strong><strong><em>S, I, O, f, g, s</em></strong><sub><strong>0</strong></sub><strong>) (or a Mealy machine):</strong> a six-tuple containing a set <em>S</em> of states, an input alphabet <em>I</em>, an output alphabet <em>O</em>, a transition function <em>f</em> that assigns a next state to every pair of a state and an input, an output function <em>g</em> that assigns an output to every pair of a state and an input, and a starting state <em>s</em><sub>0</sub>

<a id="b15"></a>

<strong><em>AB</em></strong> <strong>(concatenation of</strong> <strong><em>A</em></strong> <strong>and</strong> <strong><em>B</em></strong><strong>):</strong> the set of all strings formed by concatenating a string in <em>A</em> and a string in <em>B</em> in that order

<a id="b16"></a>

<strong><em>A</em></strong><sup><strong>∗</strong></sup> <strong>(Kleene closure of</strong> <strong><em>A</em></strong><strong>):</strong> the set of all strings made up by concatenating arbitrarily many strings from <em>A</em>

<a id="b17"></a>

<strong>deterministic finite-state automaton (</strong><strong><em>S, I, f, s</em></strong><sub><strong>0</strong></sub><strong><em>, F</em></strong><strong>):</strong> a five-tuple containing a set <em>S</em> of states, an input alphabet <em>I</em>, a transition function <em>f</em> that assigns a next state to every pair of a state and an input, a starting state <em>s</em><sub>0</sub>, and a set of final states <em>F</em>

<a id="b18"></a>

<strong>nondeterministic finite-state automaton (</strong><strong><em>S, I, f, s</em></strong><sub><strong>0</strong></sub><strong><em>, F</em></strong><strong>):</strong> a five-tuple containing a set <em>S</em> of states, an input alphabet <em>I</em>, a transition function <em>f</em> that assigns a set of possible next states to every pair of a state and an input, a starting state <em>s</em><sub>0</sub>, and a set of final states <em>F</em>

<a id="b19"></a>

<strong>language recognized by an automaton:</strong> the set of input strings that take the start state to a final state of the automaton

<a id="b20"></a>

<strong>regular expression:</strong> an expression defined recursively by specifying that ∅, 𝜆, and <em>x</em>, for all <em>x</em> in the input alphabet, are regular expressions, and that (<strong>AB</strong>), (<strong>A</strong> ∪ <strong>B</strong>), and <strong>A</strong><sup>∗</sup> are regular expressions when <strong>A</strong> and <strong>B</strong> are regular expressions

<a id="b21"></a>

<strong>regular set:</strong> a set defined by a regular expression (see page 820)

> 校注　术语表所引的第 820 页与本版页码不符。本版第 13.4 节在印刷页 917 定义正则表达式，在印刷页 918 说明它所表示的集合称为正则集。

<a id="b22"></a>

<strong>Turing machine</strong> <strong><em>T</em></strong> <strong>= (</strong><strong><em>S, I, f, s</em></strong><sub><strong>0</strong></sub><strong>):</strong> a four-tuple consisting of a finite set <em>S</em> of states, an alphabet <em>I</em> containing the blank symbol <em>B</em>, a partial function <em>f</em> from <em>S</em> × <em>I</em> to <em>S</em> × <em>I</em> × {<em>R, L</em>}, and a starting state <em>s</em><sub>0</sub>

<a id="b23"></a>

<strong>nondeterministic Turing machine:</strong> a Turing machine that may have more than one transition rule corresponding to each (state, tape symbol) pair

<a id="b24"></a>

<strong>decision problem:</strong> a problem that asks whether statements from a particular class of statements are true

<a id="b25"></a>

<strong>solvable problem:</strong> a problem with the property that there is an effective algorithm that can solve all instances of the problem

<a id="b26"></a>

<strong>unsolvable problem:</strong> a problem with the property that no effective algorithm exists that can solve all instances of the problem

<a id="b27"></a>

<strong>computable function:</strong> a function whose values can be computed using a Turing machine

<a id="b28"></a>

<strong>uncomputable function:</strong> a function whose values cannot be computed using a Turing machine

<a id="b29"></a>

<strong>P</strong><strong>, the class of polynomial-time problems:</strong> the class of problems that can be solved by a deterministic Turing machine in polynomial time in terms of the size of the input

<a id="b30"></a>

<strong>NP</strong><strong>, the class of nondeterministic polynomial-time prob</strong><strong>lems:</strong> the class of problems that can be solved by a nondeterministic Turing machine in polynomial time in terms of the size of the input

<a id="b31"></a>

<strong>NP</strong><strong>-complete:</strong> a subset of the class of NP problems with the property that if any one of them is in the class P, then all problems in NP are in the class P

<a id="b32"></a>

<strong>RESULTS</strong>

<a id="b33"></a>

For every nondeterministic finite-state automaton there is a deterministic finite-state automaton that recognizes the same set.

<a id="b34"></a>

<strong>Kleene’s theorem:</strong> A set is regular if and only if there is a finite-state automaton that recognizes it.

<a id="b35"></a>

A set is regular if and only if it is generated by a regular grammar.

<a id="b36"></a>

The halting problem is unsolvable.

<a id="b37"></a>

## Review Questions

<a id="b38"></a>

<strong>1. a)</strong> Define a phrase-structure grammar.

<a id="b39"></a>

<strong>b)</strong> What does it mean for a string to be derivable from a string <em>w</em> by a phrase-structure grammar <em>G</em>?

<a id="b40"></a>

<strong>2. a)</strong> What is the language generated by a phrase-structure grammar <em>G</em>?

<a id="b41"></a>

<strong>b)</strong> What is the language generated by the grammar <em>G</em> with vocabulary {<em>S,</em> 0, 1}, set of terminals <em>T</em> = {0, 1}, starting symbol <em>S</em>, and productions <em>S</em> → 000<em>S</em>, <em>S</em> → 1?

<a id="b42"></a>

<strong>c)</strong> Give a phrase-structure grammar that generates the set {01<sup><em>n</em></sup> ∣ <em>n</em> = 0, 1, 2, … }.

<a id="b43"></a>

<strong>3. a)</strong> Define a type 1 grammar.

<a id="b44"></a>

<strong>b)</strong> Give an example of a grammar that is not a type 1 grammar.

<a id="b45"></a>

<strong>c)</strong> Define a type 2 grammar.

<a id="b46"></a>

<strong>d)</strong> Give an example of a grammar that is not a type 2 grammar but is a type 1 grammar.

<a id="b47"></a>

<strong>e)</strong> Define a type 3 grammar.

<a id="b48"></a>

<strong>f)</strong> Give an example of a grammar that is not a type 3 grammar but is a type 2 grammar.

<a id="b49"></a>

<strong>4. a)</strong> Define a regular grammar.

<a id="b50"></a>

<strong>b)</strong> Define a regular language.

<a id="b51"></a>

<strong>c)</strong> Show that the set {0<sup><em>m</em></sup>1<sup><em>n</em></sup> ∣ <em>m, n</em> = 0, 1, 2, … } is a regular language.

<a id="b52"></a>

<strong>5. a)</strong> What is Backus–Naur form?

<a id="b53"></a>

<strong>b)</strong> Give an example of the Backus–Naur form of the grammar for a subset of English of your choice.

<a id="b54"></a>

<strong>6. a)</strong> What is a finite-state machine?

<a id="b55"></a>

<strong>b)</strong> Show how a vending machine that accepts only quarters and dispenses a soft drink after 75 cents has been deposited can be modeled using a finite-state machine.

<a id="b56"></a>

<strong>7.</strong> Find the set of strings recognized by the deterministic finite-state automaton shown here.

<a id="b57"></a>

![Figure · PDF 963](../../assets/dm/p0963-fig01.svg)

<a id="b58"></a>

<strong>8.</strong> Construct a deterministic finite-state automaton that recognizes the set of bit strings that start with 1 and end with 1.

<a id="b59"></a>

<strong>9. a)</strong> What is the Kleene closure of a set of strings?

<a id="b60"></a>

<strong>b)</strong> Find the Kleene closure of the set {11, 0}.

<a id="b61"></a>

<strong>10. a)</strong> Define a finite-state automaton.

<a id="b62"></a>

<strong>b)</strong> What does it mean for a string to be recognized by a finite-state automaton?

<a id="b63"></a>

<strong>11. a)</strong> Define a nondeterministic finite-state automaton.

<a id="b64"></a>

<strong>b)</strong> Show that given a nondeterministic finite-state automaton, there is a deterministic finite-state automaton that recognizes the same language.

<a id="b65"></a>

<strong>12. a)</strong> Define the set of regular expressions over a set <em>I</em>.

<a id="b66"></a>

<strong>b)</strong> Explain how regular expressions are used to represent regular sets.

<a id="b67"></a>

<strong>13.</strong> State Kleene’s theorem.

<a id="b68"></a>

<strong>14.</strong> Show that a set is generated by a regular grammar if and only if it is a regular set.

<a id="b69"></a>

<strong>15.</strong> Give an example of a set not recognized by a finite-state automaton. Show that no finite-state automaton recognizes it.

<a id="b70"></a>

<strong>16.</strong> Define a Turing machine.

<a id="b71"></a>

<strong>17.</strong> Describe how Turing machines are used to recognize sets.

<a id="b72"></a>

<strong>18.</strong> Describe how Turing machines are used to compute number-theoretic functions.

<a id="b73"></a>

<strong>19.</strong> What is an unsolvable decision problem? Give an example of such a problem.

<a id="b74"></a>

## Supplementary Exercises

<a id="b75"></a>

<strong>∗1.</strong> Find a phrase-structure grammar that generates each of these languages.

[答案](dm-answers-13.md#b127)

<a id="b76"></a>

<strong>a)</strong> the set of bit strings of the form 0<sup>2</sup><sup><em>n</em></sup>1<sup>3</sup><sup><em>n</em></sup>, where <em>n</em> is a nonnegative integer

<a id="b77"></a>

<strong>b)</strong> the set of bit strings with twice as many 0s as 1s

<a id="b78"></a>

<strong>c)</strong> the set of bit strings of the form <em>w</em><sup>2</sup>, where <em>w</em> is a bit string

<a id="b79"></a>

<strong>∗2.</strong> Find a phrase-structure grammar that generates the set $\{0^{2^{n}}\mid n\geq0\}$.

[题解](dm-sup-13-supp.md#b0)

<a id="b80"></a>

For Exercises 3 and 4, let <em>G</em> = (<em>V, T, S, P</em>) be the context-free grammar with <em>V</em> = {(, )<em>, S, A, B</em>}, <em>T</em> = {(, )}, starting symbol <em>S</em>, and productions <em>S</em> → <em>A</em>, <em>A</em> → <em>AB</em>, <em>A</em> → <em>B</em>, <em>B</em> → (<em>A</em>), and <em>B</em> → (), <em>S</em> → 𝜆.

<a id="b81"></a>

<strong>3.</strong> Construct the derivation trees of these strings.

[答案](dm-answers-13.md#b128)

<a id="b82"></a>

<strong>a)</strong> (())

<a id="b83"></a>

<strong>b)</strong> ()(())

<a id="b84"></a>

<strong>c)</strong> ((()()))

<a id="b85"></a>

<strong>∗4.</strong> Show that <em>L</em>(<em>G</em>) is the set of all balanced strings of parentheses, defined in the preamble to Supplementary [Exercise 59](dm-5-review.md#b161) in [Chapter 5](dm-5-intro.md).

[题解](dm-sup-13-supp.md#b1)

<a id="b86"></a>

A context-free grammar is <strong>ambiguous</strong> if there is a word in <em>L</em>(<em>G</em>) with two derivations that produce different derivation trees, considered as ordered, rooted trees.

<a id="b87"></a>

<strong>5.</strong> Show that the grammar <em>G</em> = (<em>V, T, S, P</em>) with <em>V</em> = {0<em>,S</em>}<em>, T</em> = {0}, starting state <em>S</em>, and productions <em>S</em> → 0<em>S</em>, <em>S</em> → <em>S</em>0, and <em>S</em> → 0 is ambiguous by constructing two different derivation trees for 0<sup>3</sup>.

[答案](dm-answers-13.md#b130)

<a id="b88"></a>

<strong>6.</strong> Show that the grammar <em>G</em> = (<em>V, T, S, P</em>) with <em>V</em> = {0<em>,S</em>}, <em>T</em> = {0}, starting state <em>S</em>, and productions <em>S</em> → 0<em>S</em> and <em>S</em> → 0 is unambiguous.

[题解](dm-sup-13-supp.md#b2)

<a id="b89"></a>

<strong>7.</strong> Suppose that <em>A</em> and <em>B</em> are finite subsets of <em>V</em><sup>∗</sup>, where <em>V</em> is an alphabet. Is it necessarily true that |<em>AB</em>| = |<em>BA</em>|?

[答案](dm-answers-13.md#b132)

<a id="b90"></a>

<strong>8.</strong> Prove or disprove each of these statements for subsets <em>A</em>, <em>B</em>, and <em>C</em> of <em>V</em><sup>∗</sup>, where <em>V</em> is an alphabet.

[题解](dm-sup-13-supp.md#b3)

<a id="b91"></a>

<strong>a)</strong> <em>A</em>(<em>B</em> ∪ <em>C</em>) = <em>AB</em> ∪ <em>AC</em>

<a id="b92"></a>

<strong>b)</strong> <em>A</em>(<em>B</em> ∩ <em>C</em>) = <em>AB</em> ∩ <em>AC</em>

<a id="b93"></a>

<strong>c)</strong> (<em>AB</em>)<em>C</em> = <em>A</em>(<em>BC</em>)

<a id="b94"></a>

<strong>d)</strong> (<em>A</em> ∪ <em>B</em>)<sup>∗</sup> = <em>A</em><sup>∗</sup> ∪ <em>B</em><sup>∗</sup>

<a id="b95"></a>

<strong>9.</strong> Suppose that <em>A</em> and <em>B</em> are subsets of <em>V</em><sup>∗</sup>, where <em>V</em> is an alphabet. Does it follow that <em>A ⊆ B</em> if <em>A</em><sup>∗</sup> <em>⊆ B</em><sup>∗</sup>?

[答案](dm-answers-13.md#b133)

<a id="b96"></a>

<strong>10.</strong> What set of strings with symbols in the set {0, 1, 2} is represented by the regular expression (<strong>2</strong><sup><strong>∗</strong></sup>)(<strong>0</strong> ∪ (<strong>12</strong><sup><strong>∗</strong></sup>))<sup><strong>∗</strong></sup>?

[题解](dm-sup-13-supp.md#b7)

<a id="b97"></a>

The <strong>star height</strong> <em>h</em>(<strong>E</strong>) of a regular expression over the set <em>I</em> is defined recursively by

<a id="b98"></a>

<em>h</em>(∅) = 0; <em>h</em>(<strong>x</strong>) = 0 if <strong>x</strong> ∈ <em>I</em>; <em>h</em>((<strong>E</strong><sub>1</sub> ∪ <strong>E</strong><sub>2</sub>)) = <em>h</em>((<strong>E</strong><sub>1</sub><strong>E</strong><sub>2</sub>)) = max(<em>h</em>(<strong>E</strong><sub>1</sub>)<em>, h</em>(<strong>E</strong><sub>2</sub>)) if <strong>E</strong><sub>1</sub> and <strong>E</strong><sub>2</sub> are regular expressions; <em>h</em>(<strong>E</strong><sup>∗</sup>) = <em>h</em>(<strong>E</strong>) + 1 if <strong>E</strong> is a regular expression.

<a id="b99"></a>

<strong>11.</strong> Find the star height of each of these regular expressions.

[答案](dm-answers-13.md#b134)

<a id="b100"></a>

<strong>a) 0</strong><sup><strong>∗</strong></sup><strong>1</strong>

<a id="b101"></a>

<strong>b) 0</strong><sup><strong>∗</strong></sup><strong>1</strong><sup><strong>∗</strong></sup>

<a id="b102"></a>

<strong>c)</strong> (<strong>0</strong><sup><strong>∗</strong></sup><strong>01</strong>)<sup><strong>∗</strong></sup>

<a id="b103"></a>

<strong>d) ((0</strong><sup><strong>∗</strong></sup><strong>1</strong>)<sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b104"></a>

<strong>e)</strong> (<strong>010</strong><sup><strong>∗</strong></sup>)(<strong>1</strong><sup><strong>∗</strong></sup><strong>01</strong><sup>∗</sup>)<sup><strong>∗</strong></sup>((<strong>01</strong>)<sup><strong>∗</strong></sup>(<strong>10</strong>)<sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b105"></a>

<strong>f)</strong> (((((<strong>0</strong><sup><strong>∗</strong></sup>)<strong>1</strong>)<sup><strong>∗</strong></sup><strong>0</strong>)<sup><strong>∗</strong></sup>)<strong>1</strong>)<sup><strong>∗</strong></sup>

<a id="b106"></a>

<strong>∗12.</strong> For each of these regular expressions find a regular expression that represents the same language with minimum star height.

[题解](dm-sup-13-supp.md#b8)

<a id="b107"></a>

<strong>a)</strong> (<strong>0</strong><sup><strong>∗</strong></sup><strong>1</strong><sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b108"></a>

<strong>b)</strong> (<strong>0</strong>(<strong>01</strong><sup><strong>∗</strong></sup><strong>0</strong>)<sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b109"></a>

<strong>c)</strong> (<strong>0</strong><sup><strong>∗</strong></sup> ∪ (<strong>01</strong>)<sup><strong>∗</strong></sup> ∪ <strong>1</strong><sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b110"></a>

<strong>13.</strong> Construct a finite-state machine with output that produces an output of 1 if the bit string read so far as input contains four or more 1s. Then construct a deterministic finite-state automaton that recognizes this set.

[答案](dm-answers-13.md#b135)

<a id="b111"></a>

<strong>14.</strong> Construct a finite-state machine with output that produces an output of 1 if the bit string read so far as input contains four or more consecutive 1s. Then construct a deterministic finite-state automaton that recognizes this set.

[题解](dm-sup-13-supp.md#b11)

<a id="b112"></a>

<strong>15.</strong> Construct a finite-state machine with output that produces an output of 1 if the bit string read so far as input ends with four or more consecutive 1s. Then construct a deterministic finite-state automaton that recognizes this set.

[答案](dm-answers-13.md#b137)

<a id="b113"></a>

<strong>16.</strong> A state <em>s</em><sup>′</sup> in a finite-state machine is said to be <strong>reach</strong><strong>able</strong> from state <em>s</em> if there is an input string <em>x</em> such that <em>f</em> (<em>s, x</em>) = <em>s</em><sup>′</sup>. A state <em>s</em> is called <strong>transient</strong> if there is no nonempty input string <em>x</em> with <em>f</em> (<em>s, x</em>) = <em>s</em>. A state <em>s</em> is called a <strong>sink</strong> if <em>f</em> (<em>s, x</em>) = <em>s</em> for all input strings <em>x</em>. Answer these questions about the finite-state machine with the state diagram illustrated here.

[题解](dm-sup-13-supp.md#b13)

<a id="b114"></a>

![Figure · PDF 964](../../assets/dm/p0964-fig01.svg)

<a id="b115"></a>

<strong>a)</strong> Which states are reachable from <em>s</em><sub>0</sub>?

<a id="b116"></a>

<strong>b)</strong> Which states are reachable from <em>s</em><sub>2</sub>?

<a id="b117"></a>

<strong>c)</strong> Which states are transient?

<a id="b118"></a>

<strong>d)</strong> Which states are sinks?

<a id="b119"></a>

<strong>∗17.</strong> Suppose that <em>S</em>, <em>I</em>, and <em>O</em> are finite sets such that |<em>S</em>| = <em>n</em>, |<em>I</em>| = <em>k</em>, and |<em>O</em>| = <em>m</em>.

[答案](dm-answers-13.md#b139)

<a id="b120"></a>

<strong>a)</strong> How many different finite-state machines (Mealy machines) <em>M</em> = (<em>S, I, O, f, g, s</em><sub>0</sub>) can be constructed, where the starting state <em>s</em><sub>0</sub> can be arbitrarily chosen?

<a id="b121"></a>

<strong>b)</strong> How many different Moore machines <em>M</em> = (<em>S, I, O, f, g, s</em><sub>0</sub>) can be constructed, where the starting state <em>s</em><sub>0</sub> can be arbitrarily chosen?

<a id="b122"></a>

<strong>∗18.</strong> Suppose that <em>S</em> and <em>I</em> are finite sets such that |<em>S</em>| = <em>n</em> and |<em>I</em>| = <em>k</em>. How many different finite-state automata <em>M</em> = (<em>S, I, f, s</em><sub>0</sub><em>, F</em>) are there where the starting state <em>s</em><sub>0</sub> and the subset <em>F</em> of <em>S</em> consisting of final states can be chosen arbitrarily

[题解](dm-sup-13-supp.md#b18)

<a id="b123"></a>

<strong>a)</strong> if the automata are deterministic?

<a id="b124"></a>

<strong>b)</strong> if the automata may be nondeterministic? (<em>Note:</em> This includes deterministic automata.)

<a id="b125"></a>

<strong>19.</strong> Construct a deterministic finite-state automaton that is equivalent to the nondeterministic automaton with the state diagram shown here.

[答案](dm-answers-13.md#b140)

<a id="b126"></a>

![Figure · PDF 964](../../assets/dm/p0964-fig02.svg)

<a id="b127"></a>

<strong>20.</strong> What is the language recognized by the automaton in Exercise 19?

[题解](dm-sup-13-supp.md#b20)

<a id="b128"></a>

<strong>21.</strong> Construct finite-state automata that recognize these sets.

[答案](dm-answers-13.md#b142)

<a id="b129"></a>

<strong>a) 0</strong><sup><strong>∗</strong></sup>(<strong>10</strong>)<sup><strong>∗</strong></sup>

<a id="b130"></a>

<strong>b)</strong> (<strong>01</strong> ∪ <strong>111</strong>)<sup><strong>∗</strong></sup><strong>10</strong><sup><strong>∗</strong></sup>(<strong>0</strong> ∪ <strong>1</strong>)

<a id="b131"></a>

<strong>c)</strong> (<strong>001</strong> ∪ (<strong>11</strong>)<sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b132"></a>

<strong>∗22.</strong> Find regular expressions that represent the set of all strings of 0s and 1s

[题解](dm-sup-13-supp.md#b21)

<a id="b133"></a>

<strong>a)</strong> made up of blocks of even numbers of 1s interspersed with odd numbers of 0s.

<a id="b134"></a>

<strong>b)</strong> with at least two consecutive 0s or three consecutive 1s.

<a id="b135"></a>

<strong>c)</strong> with no three consecutive 0s or two consecutive 1s.

<a id="b136"></a>

<strong>∗23.</strong> Show that if <em>A</em> is a regular set, then so is $\overline{A.}$

[答案](dm-answers-13.md#b144)

<a id="b137"></a>

<strong>∗24.</strong> Show that if <em>A</em> and <em>B</em> are regular sets, then so is <em>A</em> ∩ <em>B</em>.

[题解](dm-sup-13-supp.md#b25)

<a id="b138"></a>

<strong>∗25.</strong> Find finite-state automata that recognize these sets of strings of 0s and 1s.

[答案](dm-answers-13.md#b145)

<a id="b139"></a>

<strong>a)</strong> the set of all strings that start with no more than three consecutive 0s and contain at least two consecutive 1s

<a id="b140"></a>

<strong>b)</strong> the set of all strings with an even number of symbols that do not contain the pattern 101

<a id="b141"></a>

<strong>c)</strong> the set of all strings with at least three blocks of two or more 1s and at least two 0s

<a id="b142"></a>

<strong>∗26.</strong> Show that $\{0^{2^{n}}|n\in\mathbf{N}\}$ is not regular. You may use the pumping lemma given in [Exercise 22](dm-13-4.md#b176) of [Section 13.4](dm-13-4.md).

[题解](dm-sup-13-supp.md#b26)

<a id="b143"></a>

<strong>∗27.</strong> Show that {1<sup><em>p</em></sup> ∣ <em>p</em> is prime} is not regular. You may use the pumping lemma given in [Exercise 22](dm-13-4.md#b176) of [Section 13.4](dm-13-4.md).

[答案](dm-answers-13.md#b148)

<a id="b144"></a>

<strong>∗28.</strong> There is a result for context-free languages analogous to the pumping lemma for regular sets. Suppose that <em>L</em>(<em>G</em>) is the language recognized by a context-free language <em>G</em>. This result states that there is a constant <em>N</em> such that if <em>z</em> is a word in <em>L</em>(<em>G</em>) with <em>l</em>(<em>z</em>) ≥ <em>N</em>, then <em>z</em> can be written as <em>uvwxy</em>, where <em>l</em>(<em>vwx</em>) ≤ <em>N</em>, <em>l</em>(<em>vx</em>) ≥ 1, and <em>uv</em><sup><em>i</em></sup><em>wx</em><sup><em>i</em></sup><em>y</em> belongs to <em>L</em>(<em>G</em>) for <em>i</em> = 0, 1, 2, 3, … <em>.</em> Use this result to show that there is no context-free grammar <em>G</em> with <em>L</em>(<em>G</em>) = {0<sup><em>n</em></sup>1<sup><em>n</em></sup>2<sup><em>n</em></sup> ∣ <em>n</em> = 0, 1, 2, … }.

[题解](dm-sup-13-supp.md#b27)

<a id="b145"></a>

<strong>∗29.</strong> Construct a Turing machine that computes the function <em>f</em> (<em>n</em><sub>1</sub><em>, n</em><sub>2</sub>) = max(<em>n</em><sub>1</sub><em>, n</em><sub>2</sub>).

[答案](dm-answers-13.md#b149)

<a id="b146"></a>

<strong>∗30.</strong> Construct a Turing machine that computes the function <em>f</em> (<em>n</em><sub>1</sub><em>, n</em><sub>2</sub>) = <em>n</em><sub>2</sub> − <em>n</em><sub>1</sub> if <em>n</em><sub>2</sub> ≥ <em>n</em><sub>1</sub> and <em>f</em> (<em>n</em><sub>1</sub><em>, n</em><sub>2</sub>) = 0 if <em>n</em><sub>2</sub> <em>&lt; n</em><sub>1</sub>.

[题解](dm-sup-13-supp.md#b28)

<a id="b147"></a>

## Computer Projects

<a id="b148"></a>

> <strong>Write programs with these input and output.</strong>

<a id="b149"></a>

<strong>1.</strong> Given the productions in a phrase-structure grammar, determine which type of grammar this is in the Chomsky classification scheme.

<a id="b150"></a>

<strong>2.</strong> Given the productions of a phrase-structure grammar, find all strings that are generated using twenty or fewer applications of its production rules.

<a id="b151"></a>

<strong>3.</strong> Given the Backus–Naur form of a type 2 grammar, find all strings that are generated using twenty or fewer applications of the rules defining it.

<a id="b152"></a>

<strong>∗4.</strong> Given the productions of a context-free grammar and a string, produce a derivation tree for this string if it is in the language generated by this grammar.

<a id="b153"></a>

<strong>5.</strong> Given the state table of a Moore machine and an input string, produce the output string generated by the machine.

<a id="b154"></a>

<strong>6.</strong> Given the state table of a Mealy machine and an input string, produce the output string generated by the machine.

<a id="b155"></a>

<strong>7.</strong> Given the state table of a deterministic finite-state automaton and a string, decide whether this string is recognized by the automaton.

<a id="b156"></a>

<strong>8.</strong> Given the state table of a nondeterministic finite-state automaton and a string, decide whether this string is recognized by the automaton.

<a id="b157"></a>

<strong>∗9.</strong> Given the state table of a nondeterministic finite-state automaton, construct the state table of a deterministic finite-state automaton that recognizes the same language.

<a id="b158"></a>

<strong>∗∗10.</strong> Given a regular expression, construct a nondeterministic finite-state automaton that recognizes the set that this expression represents.

<a id="b159"></a>

<strong>11.</strong> Given a regular grammar, construct a finite-state automaton that recognizes the language generated by this grammar.

<a id="b160"></a>

<strong>12.</strong> Given a finite-state automaton, construct a regular grammar that generates the language recognized by this automaton.

<a id="b161"></a>

<strong>∗13.</strong> Given a Turing machine, find the output string produced by a given input string.

<a id="b162"></a>

## Computations and Explorations

<a id="b163"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b164"></a>

<strong>1.</strong> Solve the busy beaver problem for two states by testing all possible Turing machines with two states and alphabet {1<em>, B</em>}.

<a id="b165"></a>

<strong>∗2.</strong> Solve the busy beaver problem for three states by testing all possible Turing machines with three states and alphabet {1<em>, B</em>}.

<a id="b166"></a>

<strong>∗∗3.</strong> Find a busy beaver machine with four states by testing all possible Turing machines with four states and alphabet {1<em>, B</em>}.

<a id="b167"></a>

<strong>∗∗4.</strong> Make as much progress as you can toward finding a busy beaver machine with five states.

<a id="b168"></a>

<strong>∗∗5.</strong> Make as much progress as you can toward finding a busy beaver machine with six states.

<a id="b169"></a>

## Writing Projects

<a id="b170"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b171"></a>

<strong>1.</strong> Describe how the growth of certain types of plants can be modeled using a Lidenmeyer system. Such a system uses a grammar with productions modeling the different ways plants can grow.

<a id="b172"></a>

<strong>2.</strong> Describe the Backus–Naur form (and extended Backus– Naur form) rules used to specify the syntax of a programming language, such as Java, LISP, or Ada, or the database language SQL.

<a id="b173"></a>

<strong>3.</strong> Explain how finite-state machines are used by spellcheckers.

<a id="b174"></a>

<strong>4.</strong> Explain how finite-state machines are used in the study of network protocols.

<a id="b175"></a>

<strong>5.</strong> Explain how finite-state machines are used in speech recognition programs.

<a id="b176"></a>

<strong>6.</strong> Compare the use of Moore machines versus Mealy machines in the design of hardware systems and computer software.

<a id="b177"></a>

<strong>7.</strong> Explain the concept of minimizing finite-state automata. Give an algorithm that carries out this minimization.

<a id="b178"></a>

<strong>8.</strong> Give the definition of cellular automata. Explain their applications. Use the Game of Life as an example.

<a id="b179"></a>

<strong>9.</strong> Define a pushdown automaton. Explain how pushdown automata are used to recognize sets. Which sets are recognized by pushdown automata? Provide an outline of a proof justifying your answer.

<a id="b180"></a>

<strong>10.</strong> Define a linear-bounded automaton. Explain how linear-bounded automata are used to recognize sets. Which sets are recognized by linear-bounded automata? Provide an outline of a proof justifying your answer.

<a id="b181"></a>

<strong>11.</strong> Look up Turing’s original definition of what we now call a Turing machine. What was his motivation for defining these machines?

<a id="b182"></a>

<strong>12.</strong> Describe the concept of the universal Turing machine. Explain how such a machine can be built.

<a id="b183"></a>

<strong>13.</strong> Explain the kinds of applications in which nondeterministic Turing machines are used instead of deterministic Turing machines.

<a id="b184"></a>

<strong>14.</strong> Show that a Turing machine can simulate any action of a nondeterministic Turing machine.

<a id="b185"></a>

<strong>15.</strong> Show that a set is recognized by a Turing machine if and only if it is generated by a phrase-structure grammar.

<a id="b186"></a>

<strong>16.</strong> Describe the basic concepts of the lambda-calculus and explain how it is used to study computability of functions.

<a id="b187"></a>

<strong>17.</strong> Show that a Turing machine as defined in this chapter can do anything a Turing machine with <em>n</em> tapes can do.

<a id="b188"></a>

<strong>18.</strong> Show that a Turing machine with a tape infinite in one direction can do anything a Turing machine with a tape infinite in both directions can do.
