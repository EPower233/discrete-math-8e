# Chapter 1 review and projects

原版第 139–144 页 · [中文](../zh/dm-1-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 1 章　关键术语和结论、复习题](../../references/dm.pdf#page=127)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>proposition:</strong> a statement that is true or false

<a id="b3"></a>

<strong>propositional variable:</strong> a variable that represents a proposition

<a id="b4"></a>

<strong>truth value:</strong> true or false

<a id="b5"></a>

<strong>¬</strong> <strong><em>p</em></strong> <strong>(negation of</strong> <strong><em>p</em></strong><strong>):</strong> the proposition with truth value opposite to the truth value of <em>p</em>

<a id="b6"></a>

<strong>logical operators:</strong> operators used to combine propositions

<a id="b7"></a>

<strong>compound proposition:</strong> a proposition constructed by combining propositions using logical operators

<a id="b8"></a>

<strong>truth table:</strong> a table displaying all possible truth values of propositions

<a id="b9"></a>

<strong><em>p</em></strong> <strong>∨</strong> <strong><em>q</em></strong> <strong>(disjunction of</strong> <strong><em>p</em></strong> <strong>and</strong> <strong><em>q</em></strong><strong>):</strong> the proposition “<em>p</em> or <em>q</em>,” which is true if and only if at least one of <em>p</em> and <em>q</em> is true

<a id="b10"></a>

<strong><em>p</em></strong> <strong>∧</strong> <strong><em>q</em></strong> <strong>(conjunction of</strong> <strong><em>p</em></strong> <strong>and</strong> <strong><em>q</em></strong><strong>):</strong> the proposition “<em>p</em> and <em>q</em>,” which is true if and only if both <em>p</em> and <em>q</em> are true

<a id="b11"></a>

<strong><em>p ⊕ q</em></strong> <strong>(exclusive or of</strong> <strong><em>p</em></strong> <strong>and</strong> <strong><em>q</em></strong><strong>):</strong> the proposition “<em>p</em> <em>XOR</em> <em>q</em>,” which is true when exactly one of <em>p</em> and <em>q</em> is true

<a id="b12"></a>

<strong><em>p</em></strong> <strong>→</strong> <strong><em>q</em></strong> <strong>(</strong><strong><em>p</em></strong> <strong>implies</strong> <strong><em>q</em></strong><strong>):</strong> the proposition “if <em>p</em>, then <em>q</em>,” which is false if and only if <em>p</em> is true and <em>q</em> is false

<a id="b13"></a>

<strong>converse of</strong> <strong><em>p</em></strong> <strong>→</strong> <strong><em>q</em></strong><strong>:</strong> the conditional statement <em>q</em> → <em>p</em>

<a id="b14"></a>

<strong>contrapositive of</strong> <strong><em>p</em></strong> <strong>→</strong> <strong><em>q</em></strong><strong>:</strong> the conditional statement ¬<em>q</em> → ¬<em>p</em>

<a id="b15"></a>

<strong>inverse of</strong> <strong><em>p</em></strong> <strong>→</strong> <strong><em>q</em></strong><strong>:</strong> the conditional statement ¬<em>p</em> → ¬<em>q</em>

<a id="b16"></a>

<strong><em>p</em></strong> <strong>↔</strong> <strong><em>q</em></strong> <strong>(biconditional):</strong> the proposition “<em>p</em> if and only if <em>q</em>,” which is true if and only if <em>p</em> and <em>q</em> have the same truth value

<a id="b17"></a>

<strong>bit:</strong> either a 0 or a 1

<a id="b18"></a>

<strong>Boolean variable:</strong> a variable that has a value of 0 or 1

<a id="b19"></a>

<strong>bit operation:</strong> an operation on a bit or bits

<a id="b20"></a>

<strong>bit string:</strong> a list of bits

<a id="b21"></a>

<strong>bitwise operations:</strong> operations on bit strings that operate on each bit in one string and the corresponding bit in the other string

<a id="b22"></a>

<strong>logic gate:</strong> a logic element that performs a logical operation on one or more bits to produce an output bit

<a id="b23"></a>

<strong>logic circuit:</strong> a switching circuit made up of logic gates that produces one or more output bits

<a id="b24"></a>

<strong>tautology:</strong> a compound proposition that is always true

<a id="b25"></a>

<strong>contradiction:</strong> a compound proposition that is always false

<a id="b26"></a>

<strong>contingency:</strong> a compound proposition that is sometimes true and sometimes false

<a id="b27"></a>

<strong>consistent compound propositions:</strong> compound propositions for which there is an assignment of truth values to the variables that makes all these propositions true

<a id="b28"></a>

<strong>satisfiable compound proposition:</strong> a compound proposition for which there is an assignment of truth values to its variables that makes it true

<a id="b29"></a>

<strong>logically equivalent compound propositions:</strong> compound propositions that always have the same truth values

<a id="b30"></a>

<strong>predicate:</strong> part of a sentence that attributes a property to the subject

<a id="b31"></a>

<strong>propositional function:</strong> a statement containing one or more variables that becomes a proposition when each of its variables is assigned a value or is bound by a quantifier

<a id="b32"></a>

<strong>domain (or universe) of discourse:</strong> the values a variable in a propositional function may take

<a id="b33"></a>

<strong>∃</strong><strong><em>x P</em></strong><strong>(</strong><strong><em>x</em></strong><strong>) (existential quantification of</strong> <strong><em>P</em></strong><strong>(</strong><strong><em>x</em></strong><strong>)):</strong> the proposition that is true if and only if there exists an <em>x</em> in the domain such that <em>P</em>(<em>x</em>) is true

<a id="b34"></a>

<strong>∀</strong><strong><em>xP</em></strong><strong>(</strong><strong><em>x</em></strong><strong>) (universal quantification of</strong> <strong><em>P</em></strong><strong>(</strong><strong><em>x</em></strong><strong>)):</strong> the proposition that is true if and only if <em>P</em>(<em>x</em>) is true for every <em>x</em> in the domain

<a id="b35"></a>

<strong>logically equivalent expressions:</strong> expressions that have the same truth value no matter which propositional functions and domains are used

<a id="b36"></a>

<strong>free variable:</strong> a variable not bound in a propositional function

<a id="b37"></a>

<strong>bound variable:</strong> a variable that is quantified

<a id="b38"></a>

<strong>scope of a quantifier:</strong> portion of a statement where the quantifier binds its variable

<a id="b39"></a>

<strong>argument:</strong> a sequence of statements

<a id="b40"></a>

<strong>argument form:</strong> a sequence of compound propositions involving propositional variables

<a id="b41"></a>

<strong>premise:</strong> a statement, in an argument, or argument form, other than the final one

<a id="b42"></a>

<strong>conclusion:</strong> the final statement in an argument or argument form

<a id="b43"></a>

<strong>valid argument form:</strong> a sequence of compound propositions involving propositional variables where the truth of all the premises implies the truth of the conclusion

<a id="b44"></a>

<strong>valid argument:</strong> an argument with a valid argument form

<a id="b45"></a>

<strong>rule of inference:</strong> a valid argument form that can be used in the demonstration that arguments are valid

<a id="b46"></a>

<strong>fallacy:</strong> an invalid argument form often used incorrectly as a rule of inference (or sometimes, more generally, an incorrect argument)

<a id="b47"></a>

<strong>circular reasoning or begging the question:</strong> reasoning where one or more steps are based on the truth of the statement being proved

<a id="b48"></a>

<strong>theorem:</strong> a mathematical assertion that can be shown to be true

<a id="b49"></a>

<strong>conjecture:</strong> a mathematical assertion proposed to be true, but that has not been proved

<a id="b50"></a>

<strong>proof:</strong> a demonstration that a theorem is true

<a id="b51"></a>

<strong>axiom:</strong> a statement that is assumed to be true and that can be used as a basis for proving theorems

<a id="b52"></a>

<strong>lemma:</strong> a theorem used to prove other theorems

<a id="b53"></a>

<strong>corollary:</strong> a proposition that can be proved as a consequence of a theorem that has just been proved

<a id="b54"></a>

<strong>vacuous proof:</strong> a proof that <em>p</em> → <em>q</em> is true based on the fact that <em>p</em> is false

<a id="b55"></a>

<strong>trivial proof:</strong> a proof that <em>p</em> → <em>q</em> is true based on the fact that <em>q</em> is true

<a id="b56"></a>

<strong>direct proof:</strong> a proof that <em>p</em> → <em>q</em> is true that proceeds by showing that <em>q</em> must be true when <em>p</em> is true

<a id="b57"></a>

<strong>proof by contraposition:</strong> a proof that <em>p</em> → <em>q</em> is true that proceeds by showing that <em>p</em> must be false when <em>q</em> is false

<a id="b58"></a>

<strong>proof by contradiction:</strong> a proof that <em>p</em> is true based on the truth of the conditional statement ¬<em>p</em> → <em>q</em>, where <em>q</em> is a contradiction

<a id="b59"></a>

<strong>exhaustive proof:</strong> a proof that establishes a result by checking a list of all possible cases

<a id="b60"></a>

<strong>proof by cases:</strong> a proof broken into separate cases, where these cases cover all possibilities

<a id="b61"></a>

<strong>without loss of generality:</strong> an assumption in a proof that makes it possible to prove a theorem by reducing the number of cases to consider in the proof

<a id="b62"></a>

<strong>counterexample:</strong> an element <em>x</em> such that <em>P</em>(<em>x</em>) is false

<a id="b63"></a>

<strong>constructive existence proof:</strong> a proof that an element with a specified property exists that explicitly finds such an element

<a id="b64"></a>

<strong>nonconstructive existence proof:</strong> a proof that an element with a specified property exists that does not explicitly find such an element

<a id="b65"></a>

<strong>rational number:</strong> a number that can be expressed as the ratio of two integers <em>p</em> and <em>q</em> such that <em>q</em> ≠ 0

<a id="b66"></a>

<strong>uniqueness proof:</strong> a proof that there is exactly one element satisfying a specified property

<a id="b67"></a>

<strong>RESULTS</strong>

<a id="b68"></a>

The logical equivalences given in [Tables 6](dm-1-3.md#b30), [7](dm-1-3.md#b36), and [8](dm-1-3.md#b34) in [Section 1.3](dm-1-3.md).

<a id="b69"></a>

De Morgan’s laws for quantifiers.

<a id="b70"></a>

Rules of inference for propositional calculus.

<a id="b71"></a>

Rules of inference for quantified statements.

<a id="b72"></a>

## Review Questions

<a id="b73"></a>

<strong>1. a)</strong> Define the negation of a proposition.

<a id="b74"></a>

<strong>b)</strong> What is the negation of “This is a boring course”?

<a id="b75"></a>

<strong>2. a)</strong> Define (using truth tables) the disjunction, conjunction, exclusive or, conditional, and biconditional of the propositions <em>p</em> and <em>q</em>.

<a id="b76"></a>

<strong>b)</strong> What are the disjunction, conjunction, exclusive or, conditional, and biconditional of the propositions “I’ll go to the movies tonight” and “I’ll finish my discrete mathematics homework”?

<a id="b77"></a>

<strong>3. a)</strong> Describe at least five different ways to write the conditional statement <em>p</em> → <em>q</em> in English.

<a id="b78"></a>

<strong>b)</strong> Define the converse and contrapositive of a conditional statement.

<a id="b79"></a>

<strong>c)</strong> State the converse and the contrapositive of the conditional statement “If it is sunny tomorrow, then I will go for a walk in the woods.”

<a id="b80"></a>

<strong>4. a)</strong> What does it mean for two propositions to be logically equivalent?

<a id="b81"></a>

<strong>b)</strong> Describe the different ways to show that two compound propositions are logically equivalent.

<a id="b82"></a>

<strong>c)</strong> Show in at least two different ways that the compound propositions ¬<em>p</em> ∨ (<em>r</em> → ¬<em>q</em>) and ¬<em>p</em> ∨ ¬<em>q</em> ∨ ¬<em>r</em> are equivalent.

<a id="b83"></a>

<strong>5.</strong> <em>(Depends on the Exercise Set in [Section 1.3](dm-1-3.md))</em>

<a id="b84"></a>

<strong>a)</strong> Given a truth table, explain how to use disjunctive normal form to construct a compound proposition with this truth table.

<a id="b85"></a>

<strong>b)</strong> Explain why part (a) shows that the operators ∧, ∨, and ¬ are functionally complete.

<a id="b86"></a>

<strong>c)</strong> Is there an operator such that the set containing just this operator is functionally complete?

<a id="b87"></a>

<strong>6.</strong> What are the universal and existential quantifications of a predicate <em>P</em>(<em>x</em>)? What are their negations?

<a id="b88"></a>

<strong>7. a)</strong> What is the difference between the quantification ∃<em>x</em>∀<em>yP</em>(<em>x, y</em>) and ∀<em>y</em>∃<em>xP</em>(<em>x, y</em>), where <em>P</em>(<em>x, y</em>) is a predicate?

<a id="b89"></a>

<strong>b)</strong> Give an example of a predicate <em>P</em>(<em>x, y</em>) such that ∃<em>x</em>∀<em>yP</em>(<em>x, y</em>) and ∀<em>y</em>∃<em>xP</em>(<em>x, y</em>) have different truth values.

<a id="b90"></a>

<strong>8.</strong> Describe what is meant by a valid argument in propositional logic and show that the argument “If the earth is flat, then you can sail off the edge of the earth,” “You cannot sail off the edge of the earth,” therefore, “The earth is not flat” is a valid argument.

<a id="b91"></a>

<strong>9.</strong> Use rules of inference to show that if the premises “All zebras have stripes” and “Mark is a zebra” are true, then the conclusion “Mark has stripes” is true.

<a id="b92"></a>

<strong>10. a)</strong> Describe what is meant by a direct proof, a proof by contraposition, and a proof by contradiction of a conditional statement <em>p</em> → <em>q</em>.

<a id="b93"></a>

<strong>b)</strong> Give a direct proof, a proof by contraposition, and a proof by contradiction of the statement: “If <em>n</em> is even, then <em>n</em> + 4 is even.”

<a id="b94"></a>

<strong>11. a)</strong> Describe a way to prove the biconditional <em>p</em> ↔ <em>q</em>.

<a id="b95"></a>

<strong>b)</strong> Prove the statement: “The integer 3<em>n</em> + 2 is odd if and only if the integer 9<em>n</em> + 5 is even, where <em>n</em> is an integer.”

<a id="b96"></a>

<strong>12.</strong> To prove that the statements <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, <em>p</em><sub>3</sub>, and <em>p</em><sub>4</sub> are equivalent, is it sufficient to show that the conditional statements <em>p</em><sub>4</sub> → <em>p</em><sub>2</sub>, <em>p</em><sub>3</sub> → <em>p</em><sub>1</sub>, and <em>p</em><sub>1</sub> → <em>p</em><sub>2</sub> are valid? If not, provide another collection of conditional statements that can be used to show that the four statements are equivalent.

<a id="b97"></a>

<strong>13. a)</strong> Suppose that a statement of the form ∀<em>xP</em>(<em>x</em>) is false. How can this be proved?

<a id="b98"></a>

<strong>b)</strong> Show that the statement “For every positive integer <em>n</em>, <em>n</em><sup>2</sup> ≥ 2<em>n</em>” is false.

<a id="b99"></a>

<strong>14.</strong> What is the difference between a constructive and nonconstructive existence proof? Give an example of each.

<a id="b100"></a>

<strong>15.</strong> What are the elements of a proof that there is a unique element <em>x</em> such that <em>P</em>(<em>x</em>), where <em>P</em>(<em>x</em>) is a propositional function?

<a id="b101"></a>

<strong>16.</strong> Explain how a proof by cases can be used to prove a result about absolute values, such as the fact that |<em>xy</em>| = |<em>x</em>||<em>y</em>| for all real numbers <em>x</em> and <em>y</em>.

<a id="b102"></a>

## Supplementary Exercises

<a id="b103"></a>

<strong>1.</strong> Let <em>p</em> be the proposition “I will do every exercise in this book” and <em>q</em> be the proposition “I will get an A in this course.” Express each of these as a combination of <em>p</em> and <em>q</em>.

[答案](dm-answers-1.md#b259)

<a id="b104"></a>

<strong>a)</strong> I will get an A in this course only if I do every exercise in this book.

<a id="b105"></a>

<strong>b)</strong> I will get an A in this course and I will do every exercise in this book.

<a id="b106"></a>

<strong>c)</strong> Either I will not get an A in this course or I will not do every exercise in this book.

<a id="b107"></a>

<strong>d)</strong> For me to get an A in this course it is necessary and sufficient that I do every exercise in this book.

<a id="b108"></a>

<strong>2.</strong> Find the truth table of the compound proposition (<em>p</em> ∨ <em>q</em>) → (<em>p</em> ∧ ¬<em>r</em>).

[题解](dm-sup-1-supp.md#b0)

<a id="b109"></a>

<strong>3.</strong> Show that these compound propositions are tautologies.

[答案](dm-answers-1.md#b260)

<a id="b110"></a>

<strong>a)</strong> (¬<em>q</em> ∧ (<em>p</em> → <em>q</em>)) → ¬<em>p</em>

<a id="b111"></a>

<strong>b)</strong> ((<em>p</em> ∨ <em>q</em>) ∧ ¬<em>p</em>) → <em>q</em>

<a id="b112"></a>

<strong>4.</strong> Give the converse, the contrapositive, and the inverse of these conditional statements.

[题解](dm-sup-1-supp.md#b2)

<a id="b113"></a>

<strong>a)</strong> If it rains today, then I will drive to work.

<a id="b114"></a>

<strong>b)</strong> If |<em>x</em>| = <em>x</em>, then <em>x</em> ≥ 0.

<a id="b115"></a>

<strong>c)</strong> If <em>n</em> is greater than 3, then <em>n</em><sup>2</sup> is greater than 9.

<a id="b116"></a>

<strong>5.</strong> Given a conditional statement <em>p</em> → <em>q</em>, find the converse of its inverse, the converse of its converse, and the converse of its contrapositive.

[答案](dm-answers-1.md#b261)

<a id="b117"></a>

<strong>6.</strong> Given a conditional statement <em>p</em> → <em>q</em>, find the inverse of its inverse, the inverse of its converse, and the inverse of its contrapositive.

[题解](dm-sup-1-supp.md#b5)

<a id="b118"></a>

<strong>7.</strong> Find a compound proposition involving the propositional variables <em>p</em>, <em>q</em>, <em>r</em>, and <em>s</em> that is true when exactly three of these propositional variables are true and is false otherwise.

[答案](dm-answers-1.md#b262)

<a id="b119"></a>

<strong>8.</strong> Show that these statements are inconsistent: “If Sergei takes the job offer, then he will get a signing bonus.” “If Sergei takes the job offer, then he will receive a higher salary.” “If Sergei gets a signing bonus, then he will not receive a higher salary.” “Sergei takes the job offer.”

[题解](dm-sup-1-supp.md#b6)

<a id="b120"></a>

<strong>9.</strong> Show that these statements are inconsistent: “If Miranda does not take a course in discrete mathematics, then she will not graduate.” “If Miranda does not graduate, then she is not qualified for the job.” “If Miranda reads this book, then she is qualified for the job.” “Miranda does not take a course in discrete mathematics but she reads this book.”

[答案](dm-answers-1.md#b263)

<a id="b121"></a>

Teachers in the Middle Ages supposedly tested the realtime propositional logic ability of a student via a technique known as an <strong>obligato game</strong>. In an obligato game, a number of rounds is set and in each round the teacher gives the student successive assertions that the student must either accept or reject as they are given. When the student accepts an assertion, it is added as a commitment; when the student rejects an assertion its negation is added as a commitment. The student passes the test if the consistency of all commitments is maintained throughout the test.

<a id="b122"></a>

<strong>10.</strong> Suppose that in a three-round obligato game, the teacher first gives the student the proposition <em>p</em> → <em>q</em>, then the proposition ¬(<em>p</em> ∨ <em>r</em>) ∨ <em>q</em>, and finally, the proposition <em>q</em>. For which of the eight possible sequences of three answers will the student pass the test?

[题解](dm-sup-1-supp.md#b7)

<a id="b123"></a>

<strong>11.</strong> Suppose that in a four-round obligato game, the teacher first gives the student the proposition ¬(<em>p</em> → (<em>q</em> ∧ <em>r</em>)), then the proposition <em>p</em> ∨ ¬<em>q</em>, then the proposition ¬<em>r</em>, and finally, the proposition (<em>p</em> ∧ <em>r</em>) ∨ (<em>q</em> → <em>p</em>). For which of the 16 possible sequences of four answers will the student pass the test?

[答案](dm-answers-1.md#b264)

<a id="b124"></a>

<strong>12.</strong> Explain why every obligato game has a winning strategy.

[题解](dm-sup-1-supp.md#b10)

<a id="b125"></a>

Exercises 13 and 14 are set on the island of knights and knaves described in [Example 7](dm-1-2.md#b34) in [Section 1.2](dm-1-2.md).

<a id="b126"></a>

<strong>13.</strong> Suppose that you meet three people, Aaron, Bohan, and Crystal. Can you determine what Aaron, Bohan, and Crystal are if Aaron says “All of us are knaves” and Bohan says “Exactly one of us is a knave”?

[答案](dm-answers-1.md#b265)

<a id="b127"></a>

<strong>14.</strong> Suppose that you meet three people, Anita, Boris, and Carmen. What are Anita, Boris, and Carmen if Anita says “I am a knave and Boris is a knight” and Boris says

[题解](dm-sup-1-supp.md#b11)

<a id="b128"></a>

> “Exactly one of the three of us is a knight”?

<a id="b129"></a>

<strong>15.</strong> (Adapted from \[Sm78\]) Suppose that on an island there are three types of people, knights, knaves, and normals (also known as spies). Knights always tell the truth, knaves always lie, and normals sometimes lie and sometimes tell the truth. Detectives questioned three inhabitants of the island—Amy, Brenda, and Claire—as part of the investigation of a crime. The detectives knew that one of the three committed the crime, but not which one. They also knew that the criminal was a knight, and that the other two were not. Additionally, the detectives recorded these statements: Amy: “I am innocent.” Brenda: “What Amy says is true.” Claire: “Brenda is not a normal.” After analyzing their information, the detectives positively identified the guilty party. Who was it?

[答案](dm-answers-1.md#b266)

<a id="b130"></a>

<strong>16.</strong> Show that if <em>S</em> is a proposition, where <em>S</em> is the conditional statement “If <em>S</em> is true, then unicorns live,” then

[题解](dm-sup-1-supp.md#b12)

<a id="b131"></a>

> “Unicorns live” is true. Show that it follows that <em>S</em> cannot be a proposition. (This paradox is known as <em>Löb’s paradox</em>.)

<a id="b132"></a>

<strong>17.</strong> Show that the argument with premises “The tooth fairy is a real person” and “The tooth fairy is not a real person” and conclusion “You can find gold at the end of the rainbow” is a valid argument. Does this show that the conclusion is true?

[答案](dm-answers-1.md#b267)

<a id="b133"></a>

<strong>18.</strong> Suppose that the truth value of the proposition <em>p</em><sub><em>i</em></sub> is <strong>T</strong> whenever <em>i</em> is an odd positive integer and is <strong>F</strong> whenever <em>i</em> is an even positive integer. Find the truth values of $\bigvee^{100}_{i=1}(p_{i}\wedge p_{i+1})$ and $\bigwedge^{100}_{i=1}(p_{i}\vee p_{i+1})$.

[题解](dm-sup-1-supp.md#b13)

<a id="b134"></a>

<strong>∗19.</strong> Model 16 × 16 Sudoku puzzles (with 4 × 4 blocks) as satisfiability problems.

[答案](dm-answers-1.md#b268)

<a id="b135"></a>

<strong>20.</strong> Let <em>P</em>(<em>x</em>) be the statement “Student <em>x</em> knows calculus” and let <em>Q</em>(<em>y</em>) be the statement “Class <em>y</em> contains a student who knows calculus.” Express each of these as quantifications of <em>P</em>(<em>x</em>) and <em>Q</em>(<em>y</em>).

[题解](dm-sup-1-supp.md#b14)

<a id="b136"></a>

<strong>a)</strong> Some students know calculus.

<a id="b137"></a>

<strong>b)</strong> Not every student knows calculus.

<a id="b138"></a>

<strong>c)</strong> Every class has a student in it who knows calculus.

<a id="b139"></a>

<strong>d)</strong> Every student in every class knows calculus.

<a id="b140"></a>

<strong>e)</strong> There is at least one class with no students who know calculus.

<a id="b141"></a>

<strong>21.</strong> Let <em>P</em>(<em>m, n</em>) be the statement “<em>m</em> divides <em>n</em>,” where the domain for both variables consists of all positive integers. (By “<em>m</em> divides <em>n</em>” we mean that <em>n</em> = <em>km</em> for some integer <em>k</em>.) Determine the truth values of each of these statements.

[答案](dm-answers-1.md#b269)

<a id="b142"></a>

<strong>a)</strong> <em>P</em>(4, 5)

<a id="b143"></a>

<strong>b)</strong> <em>P</em>(2, 4)

<a id="b144"></a>

<strong>c)</strong> ∀<em>m</em> ∀<em>n P</em>(<em>m, n</em>)

<a id="b145"></a>

<strong>d)</strong> ∃<em>m</em> ∀<em>n P</em>(<em>m, n</em>)

<a id="b146"></a>

<strong>e)</strong> ∃<em>n</em> ∀<em>m P</em>(<em>m, n</em>)

<a id="b147"></a>

<strong>f)</strong> ∀<em>n P</em>(1<em>, n</em>)

<a id="b148"></a>

<strong>22.</strong> Find a domain for the quantifiers in ∃<em>x</em>∃<em>y</em>(<em>x</em> ≠ <em>y</em> ∧ ∀<em>z</em>((<em>z</em> = <em>x</em>) ∨ (<em>z</em> = <em>y</em>))) such that this statement is true.

[题解](dm-sup-1-supp.md#b17)

<a id="b149"></a>

<strong>23.</strong> Find a domain for the quantifiers in ∃<em>x</em>∃<em>y</em>(<em>x</em> ≠ <em>y</em> ∧ ∀<em>z</em>((<em>z</em> = <em>x</em>) ∨ (<em>z</em> = <em>y</em>))) such that this statement is false.

[答案](dm-answers-1.md#b270)

<a id="b150"></a>

<strong>24.</strong> Use existential and universal quantifiers to express the statement “No one has more than three grandmothers” using the propositional function <em>G</em>(<em>x, y</em>), which represents

[题解](dm-sup-1-supp.md#b18)

<a id="b151"></a>

> “<em>x</em> is the grandmother of <em>y</em>.”

<a id="b152"></a>

<strong>25.</strong> Use existential and universal quantifiers to express the statement “Everyone has exactly two biological parents” using the propositional function <em>P</em>(<em>x, y</em>), which represents

[答案](dm-answers-1.md#b271)

<a id="b153"></a>

> “<em>x</em> is the biological parent of <em>y</em>.”

<a id="b154"></a>

<strong>26.</strong> The quantifier ∃<sub><em>n</em></sub> denotes “there exists exactly <em>n</em>,” so that ∃<sub><em>n</em></sub><em>xP</em>(<em>x</em>) means there exist exactly <em>n</em> values in the domain such that <em>P</em>(<em>x</em>) is true. Determine the true value of these statements where the domain consists of all real numbers.

[题解](dm-sup-1-supp.md#b19)

<a id="b155"></a>

<strong>a)</strong> ∃<sub>0</sub><em>x</em>(<em>x</em><sup>2</sup> = −1)

<a id="b156"></a>

<strong>b)</strong> ∃<sub>1</sub><em>x</em>(|<em>x</em>| = 0)

<a id="b157"></a>

<strong>c)</strong> ∃<sub>2</sub><em>x</em>(<em>x</em><sup>2</sup> = 2)

<a id="b158"></a>

<strong>d)</strong> ∃<sub>3</sub><em>x</em>(<em>x</em> = |<em>x</em>|)

<a id="b159"></a>

<strong>27.</strong> Express each of these statements using existential and universal quantifiers and propositional logic, where ∃<sub><em>n</em></sub> is defined in Exercise 26.

[答案](dm-answers-1.md#b272)

<a id="b160"></a>

<strong>a)</strong> ∃<sub>0</sub><em>xP</em>(<em>x</em>)

<a id="b161"></a>

<strong>b)</strong> ∃<sub>1</sub><em>xP</em>(<em>x</em>)

<a id="b162"></a>

<strong>c)</strong> ∃<sub>2</sub><em>xP</em>(<em>x</em>)

<a id="b163"></a>

<strong>d)</strong> ∃<sub>3</sub><em>xP</em>(<em>x</em>)

<a id="b164"></a>

<strong>28.</strong> Let <em>P</em>(<em>x, y</em>) be a propositional function. Show that ∃<em>x</em> ∀<em>y P</em>(<em>x, y</em>) → ∀<em>y</em> ∃<em>x P</em>(<em>x, y</em>) is a tautology.

[题解](dm-sup-1-supp.md#b23)

<a id="b165"></a>

<strong>29.</strong> Let <em>P</em>(<em>x</em>) and <em>Q</em>(<em>x</em>) be propositional functions. Show that ∃<em>x</em> (<em>P</em>(<em>x</em>) → <em>Q</em>(<em>x</em>)) and ∀<em>x P</em>(<em>x</em>) → ∃<em>x Q</em>(<em>x</em>) always have the same truth value.

[答案](dm-answers-1.md#b273)

<a id="b166"></a>

<strong>30.</strong> If ∀<em>y</em> ∃<em>x P</em>(<em>x, y</em>) is true, does it necessarily follow that ∃<em>x</em> ∀<em>y P</em>(<em>x, y</em>) is true?

[题解](dm-sup-1-supp.md#b24)

<a id="b167"></a>

<strong>31.</strong> If ∀<em>x</em> ∃<em>y P</em>(<em>x, y</em>) is true, does it necessarily follow that ∃<em>x</em> ∀<em>y P</em>(<em>x, y</em>) is true?

[答案](dm-answers-1.md#b274)

<a id="b168"></a>

<strong>32.</strong> Find the negations of these statements.

[题解](dm-sup-1-supp.md#b25)

<a id="b169"></a>

<strong>a)</strong> If it snows today, then I will go skiing tomorrow.

<a id="b170"></a>

<strong>b)</strong> Every person in this class understands mathematical induction.

<a id="b171"></a>

<strong>c)</strong> Some students in this class do not like discrete mathematics.

<a id="b172"></a>

<strong>d)</strong> In every mathematics class there is some student who falls asleep during lectures.

<a id="b173"></a>

<strong>33.</strong> Express this statement using quantifiers: “Every student in this class has taken some course in every department in the school of mathematical sciences.”

[答案](dm-answers-1.md#b275)

<a id="b174"></a>

<strong>34.</strong> Express this statement using quantifiers: “There is a building on the campus of some college in the United States in which every room is painted white.”

[题解](dm-sup-1-supp.md#b29)

<a id="b175"></a>

<strong>35.</strong> Express the statement “There is exactly one student in this class who has taken exactly one mathematics class at this school” using the uniqueness quantifier. Then express this statement using quantifiers, without using the uniqueness quantifier.

[答案](dm-answers-1.md#b276)

<a id="b176"></a>

<strong>36.</strong> Describe a rule of inference that can be used to prove that there are exactly two elements <em>x</em> and <em>y</em> in a domain such that <em>P</em>(<em>x</em>) and <em>P</em>(<em>y</em>) are true. Express this rule of inference as a statement in English.

[题解](dm-sup-1-supp.md#b30)

<a id="b177"></a>

<strong>37.</strong> Use rules of inference to show that if the premises ∀<em>x</em>(<em>P</em>(<em>x</em>) → <em>Q</em>(<em>x</em>)), ∀<em>x</em>(<em>Q</em>(<em>x</em>) → <em>R</em>(<em>x</em>)), and ¬<em>R</em>(<em>a</em>), where <em>a</em> is in the domain, are true, then the conclusion ¬<em>P</em>(<em>a</em>) is true.

[答案](dm-answers-1.md#b277)

<a id="b178"></a>

<strong>38.</strong> Prove that if <em>x</em><sup>3</sup> is irrational, then <em>x</em> is irrational.

[题解](dm-sup-1-supp.md#b31)

<a id="b179"></a>

<strong>39.</strong> Prove or disprove that if <em>x</em><sup>2</sup> is irrational, then <em>x</em><sup>3</sup> is irrational.

[答案](dm-answers-1.md#b278)

<a id="b180"></a>

<strong>40.</strong> Prove that given a nonnegative integer <em>n</em>, there is a unique nonnegative integer <em>m</em> such that <em>m</em><sup>2</sup> ≤ <em>n &lt;</em> (<em>m</em> + 1)<sup>2</sup>.

[题解](dm-sup-1-supp.md#b32)

<a id="b181"></a>

<strong>41.</strong> Prove that there exists an integer <em>m</em> such that <em>m</em><sup>2</sup> <em>&gt;</em> 10<sup>1000</sup>. Is your proof constructive or nonconstructive?

[答案](dm-answers-1.md#b279)

<a id="b182"></a>

<strong>42.</strong> Prove that there is a positive integer that can be written as the sum of squares of positive integers in two different ways. (Use a computer or calculator to speed up your work.)

[题解](dm-sup-1-supp.md#b33)

<a id="b183"></a>

<strong>43.</strong> Disprove the statement that every positive integer is the sum of the cubes of eight nonnegative integers.

[答案](dm-answers-1.md#b280)

<a id="b184"></a>

<strong>44.</strong> Disprove the statement that every positive integer is the sum of at most two squares and a cube of nonnegative integers.

[题解](dm-sup-1-supp.md#b34)

<a id="b185"></a>

<strong>45.</strong> Disprove the statement that every positive integer is the sum of 36 fifth powers of nonnegative integers.

[答案](dm-answers-1.md#b281)

<a id="b186"></a>

<strong>46.</strong> Assuming the truth of the theorem that states that $\sqrt{n}$ is irrational whenever <em>n</em> is a positive integer that is not a perfect square, prove that $\sqrt{2}+\sqrt{3}$ is irrational.

[题解](dm-sup-1-supp.md#b35)

<a id="b187"></a>

## Computer Projects

<a id="b188"></a>

> <strong>Write programs with the specified input and output.</strong>

<a id="b189"></a>

<strong>1.</strong> Given the truth values of the propositions <em>p</em> and <em>q</em>, find the truth values of the conjunction, disjunction, exclusive or, conditional statement, and biconditional of these propositions.

<a id="b190"></a>

<strong>2.</strong> Given two bit strings of length <em>n</em>, find the bitwise <em>AND</em>, bitwise <em>OR</em>, and bitwise <em>XOR</em> of these strings.

<a id="b191"></a>

<strong>∗3.</strong> Give a compound proposition, determine whether it is satisfiable by checking its truth value for all positive assignments of truth values to its propositional variables.

<a id="b192"></a>

<strong>4.</strong> Given the truth values of the propositions <em>p</em> and <em>q</em> in fuzzy logic, find the truth value of the disjunction and the conjunction of <em>p</em> and <em>q</em> (see [Exercises 50](dm-1-1.md#b471) and [51](dm-1-1.md#b473) of [Section 1.1](dm-1-1.md)).

<a id="b193"></a>

<strong>∗5.</strong> Given positive integers <em>m</em> and <em>n</em>, interactively play the game of Chomp.

<a id="b194"></a>

<strong>∗6.</strong> Given a portion of a checkerboard, look for tilings of this checkerboard with various types of polyominoes, including dominoes, the two types of triominoes, and larger polyominoes.

<a id="b195"></a>

## Computations and Explorations

<a id="b196"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b197"></a>

<strong>1.</strong> Look for positive integers that are not the sum of the cubes of nine different positive integers.

<a id="b198"></a>

<strong>2.</strong> Look for positive integers greater than 79 that are not the sum of the fourth powers of 18 positive integers.

<a id="b199"></a>

<strong>3.</strong> Find as many positive integers as you can that can be written as the sum of cubes of positive integers, in two different ways, sharing this property with 1729.

<a id="b200"></a>

<strong>∗4.</strong> Try to find winning strategies for the game of Chomp for different initial configurations of cookies.

<a id="b201"></a>

<strong>5.</strong> Construct the 12 different pentominoes, where a pentomino is a polyomino consisting of five squares.

<a id="b202"></a>

<strong>6.</strong> Find all the rectangles of 60 squares that can be tiled using every one of the 12 different pentominoes.

<a id="b203"></a>

## Writing Projects

<a id="b204"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b205"></a>

<strong>1.</strong> Discuss logical paradoxes, including the paradox of Epimenides the Cretan, Jourdain’s card paradox, and the barber paradox, and how they are resolved.

<a id="b206"></a>

<strong>2.</strong> Describe how fuzzy logic is being applied to practical applications. Consult one or more of the recent books on fuzzy logic written for general audiences.

<a id="b207"></a>

<strong>3.</strong> Describe some of the practical problems that can be modeled as satisfiability problems.

<a id="b208"></a>

<strong>4.</strong> Explain how satisfiability can be used to model a round robin tournament.

<a id="b209"></a>

<strong>5.</strong> Describe some of the techniques that have been devised to help people solve Sudoku puzzles without the use of a computer.

<a id="b210"></a>

<strong>6.</strong> Describe the basic rules of <em>WFF’N</em> <em>PROOF</em>, <em>The Game of</em> <em>Modern Logic</em>, developed by Layman Allen. Give examples of some of the games included in <em>WFF’N</em> <em>PROOF</em>.

<a id="b211"></a>

<strong>7.</strong> Read some of the writings of Lewis Carroll on symbolic logic. Describe in detail some of the models he used to represent logical arguments and the rules of inference he used in these arguments.

<a id="b212"></a>

<strong>8.</strong> Extend the discussion of Prolog given in [Section 1.4](dm-1-4.md), explaining in more depth how Prolog employs resolution.

<a id="b213"></a>

<strong>9.</strong> Discuss some of the techniques used in computational logic, including Skolem’s rule.

<a id="b214"></a>

<strong>10.</strong> “Automated theorem proving” is the task of using computers to mechanically prove theorems. Discuss the goals and applications of automated theorem proving and the progress made in developing automated theorem provers.

<a id="b215"></a>

<strong>11.</strong> Describe how DNA computing has been used to solve instances of the satisfiability problem.

<a id="b216"></a>

<strong>12.</strong> Look up some of the incorrect proofs of famous open questions and open questions that were solved since 1970 and describe the type of error made in each proof.

<a id="b217"></a>

<strong>13.</strong> Discuss what is known about winning strategies in the game of Chomp.

<a id="b218"></a>

<strong>14.</strong> Describe various aspects of proof strategy discussed by George Pólya in his writings on reasoning, including \[Po62\], \[Po71\], and \[Po90\].

<a id="b219"></a>

<strong>15.</strong> Describe a few problems and results about tilings with polyominoes, as described in \[Go94\] and \[Ma91\], for example.
