# Chapter 9 review and projects

原版第 689–695 页 · [中文](../zh/dm-9-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 9 章　关键术语和结论、复习题](../../references/dm.pdf#page=587)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>binary relation from</strong> <strong><em>A</em></strong> <strong>to</strong> <strong><em>B</em></strong><strong>:</strong> a subset of <em>A</em> × <em>B</em>

<a id="b3"></a>

<strong>relation on</strong> <strong><em>A</em></strong><strong>:</strong> a binary relation from <em>A</em> to itself (that is, a subset of <em>A</em> × <em>A</em>)

<a id="b4"></a>

<strong><em>S</em></strong> <strong>◦</strong> <strong><em>R</em></strong><strong>:</strong> composite of <em>R</em> and <em>S</em>

<a id="b5"></a>

<strong><em>R</em></strong><sup><strong>−1</strong></sup><strong>:</strong> inverse relation of <em>R</em>

<a id="b6"></a>

<strong><em>R</em></strong><sup><strong><em>n</em></strong></sup><strong>:</strong> <em>n</em>th power of <em>R</em>

<a id="b7"></a>

<strong>reflexive:</strong> a relation <em>R</em> on <em>A</em> is reflexive if (<em>a, a</em>) ∈ <em>R</em> for all <em>a</em> ∈ <em>A</em>

<a id="b8"></a>

<strong>symmetric:</strong> a relation <em>R</em> on <em>A</em> is symmetric if (<em>b, a</em>) ∈ <em>R</em> whenever (<em>a, b</em>) ∈ <em>R</em>

<a id="b9"></a>

<strong>antisymmetric:</strong> a relation <em>R</em> on <em>A</em> is antisymmetric if <em>a</em> = <em>b</em> whenever (<em>a, b</em>) ∈ <em>R</em> and (<em>b, a</em>) ∈ <em>R</em>

<a id="b10"></a>

<strong>transitive:</strong> a relation <em>R</em> on <em>A</em> is transitive if (<em>a, b</em>) ∈ <em>R</em> and (<em>b, c</em>) ∈ <em>R</em> implies that (<em>a, c</em>) ∈ <em>R</em>

<a id="b11"></a>

<strong><em>n</em></strong><strong>-ary relation on</strong> <strong><em>A</em></strong><sub><strong>1</strong></sub><strong><em>, A</em></strong><sub><strong>2</strong></sub><strong>,</strong> <strong>…</strong> <strong><em>, A</em></strong><sub><strong><em>n</em></strong></sub><strong>:</strong> a subset of <em>A</em><sub>1</sub>× <em>A</em><sub>2</sub> × ⋯ × <em>A</em><sub><em>n</em></sub>

<a id="b12"></a>

<strong>relational data model:</strong> a model for representing databases using <em>n</em>-ary relations

<a id="b13"></a>

<strong>primary key:</strong> a domain of an <em>n</em>-ary relation such that an <em>n</em>-tuple is uniquely determined by its value for this domain

<a id="b14"></a>

<strong>composite key:</strong> the Cartesian product of domains of an <em>n</em>-ary relation such that an <em>n</em>-tuple is uniquely determined by its values in these domains

<a id="b15"></a>

<strong>selection operator:</strong> a function that selects the <em>n</em>-tuples in an <em>n</em>-ary relation that satisfy a specified condition

<a id="b16"></a>

<strong>projection:</strong> a function that produces relations of smaller degree from an <em>n</em>-ary relation by deleting fields

<a id="b17"></a>

<strong>join:</strong> a function that combines <em>n</em>-ary relations that agree on certain fields

<a id="b18"></a>

<strong>itemset:</strong> a collection of items

<a id="b19"></a>

<strong>count of an itemset:</strong> the number of transactions that are supersets of the itemset

<a id="b20"></a>

<strong>frequent itemset:</strong> an itemset with frequency greater than or equal to the support threshold

<a id="b21"></a>

<strong>support of an itemset:</strong> the frequency of transactions that contain the itemset

<a id="b22"></a>

<strong>association rule:</strong> an implication of the form <em>I</em> → <em>J</em>, where <em>I</em> and <em>J</em> are itemsets

<a id="b23"></a>

<strong>support of the association rule</strong> <strong><em>I</em></strong> <strong>→</strong> <strong><em>J</em></strong><strong>:</strong> the fraction of transactions that contain both the itemsets <em>I</em> and <em>J</em>

<a id="b24"></a>

<strong>confidence of an association rule:</strong> the conditional probability that <em>J</em> is a subset of a transaction given that <em>I</em> is

<a id="b25"></a>

<strong>directed graph or digraph:</strong> a set of elements called vertices and ordered pairs of these elements, called edges

<a id="b26"></a>

<strong>loop:</strong> an edge of the form (<em>a, a</em>)

<a id="b27"></a>

<strong>closure of a relation</strong> <strong><em>R</em></strong> <strong>with respect to a property</strong> <strong>P</strong><strong>:</strong> the relation <em>S</em> (if it exists) that contains <em>R</em>, has property <strong>P</strong>, and is contained within any relation that contains <em>R</em> and has property <strong>P</strong>

<a id="b28"></a>

<strong>path in a digraph:</strong> a sequence of edges (<em>a, x</em><sub>1</sub>), (<em>x</em><sub>1</sub><em>, x</em><sub>2</sub>), … <em>,</em> (<em>x</em><sub><em>n</em></sub><sub>−2</sub><em>, x</em><sub><em>n</em></sub><sub>−1</sub>), (<em>x</em><sub><em>n</em></sub><sub>−1</sub><em>, b</em>) such that the terminal vertex of each edge is the initial vertex of the succeeding edge in the sequence

<a id="b29"></a>

<strong>circuit (or cycle) in a digraph:</strong> a path that begins and ends at the same vertex

<a id="b30"></a>

<strong><em>R</em></strong><sup><strong>∗</strong></sup> <strong>(connectivity relation):</strong> the relation consisting of those ordered pairs (<em>a, b</em>) such that there is a path from <em>a</em> to <em>b</em>

<a id="b31"></a>

<strong>equivalence relation:</strong> a reflexive, symmetric, and transitive relation

<a id="b32"></a>

<strong>equivalent:</strong> if <em>R</em> is an equivalence relation, <em>a</em> is equivalent to <em>b</em> if <em>aRb</em>

<a id="b33"></a>

<strong>\[</strong><strong><em>a</em></strong><strong>\]</strong><sub><strong><em>R</em></strong></sub> <strong>(equivalence class of</strong> <strong><em>a</em></strong> <strong>with respect to</strong> <strong><em>R</em></strong><strong>):</strong> the set of all elements of <em>A</em> that are equivalent to <em>a</em>

<a id="b34"></a>

<strong>\[</strong><strong><em>a</em></strong><strong>\]</strong><sub><strong><em>m</em></strong></sub> <strong>(congruence class modulo</strong> <strong><em>m</em></strong><strong>):</strong> the set of integers congruent to <em>a</em> modulo <em>m</em>

<a id="b35"></a>

<strong>partition of a set</strong> <strong><em>S</em></strong><strong>:</strong> a collection of pairwise disjoint nonempty subsets that have <em>S</em> as their union

<a id="b36"></a>

<strong>partial ordering:</strong> a relation that is reflexive, antisymmetric, and transitive

<a id="b37"></a>

<strong>poset (</strong><strong><em>S, R</em></strong><strong>):</strong> a set <em>S</em> and a partial ordering <em>R</em> on this set

<a id="b38"></a>

<strong>comparable:</strong> the elements <em>a</em> and <em>b</em> in the poset (<em>A,</em> ≼ ) are comparable if <em>a</em> ≼ <em>b</em> or <em>b</em> ≼ <em>a</em>

<a id="b39"></a>

<strong>incomparable:</strong> elements in a poset that are not comparable

<a id="b40"></a>

<strong>total (or linear) ordering:</strong> a partial ordering for which every pair of elements are comparable

<a id="b41"></a>

<strong>totally (or linearly) ordered set:</strong> a poset with a total (or linear) ordering

<a id="b42"></a>

<strong>well-ordered set:</strong> a poset (<em>S,</em> ≼ ), where ≼ is a total order and every nonempty subset of <em>S</em> has a least element

<a id="b43"></a>

<strong>lexicographic order:</strong> a partial ordering of Cartesian products or strings

<a id="b44"></a>

<strong>Hasse diagram:</strong> a graphical representation of a poset where loops and all edges resulting from the transitive property are not shown, and the direction of the edges is indicated by the position of the vertices

<a id="b45"></a>

<strong>maximal element:</strong> an element of a poset that is not less than any other element of the poset

<a id="b46"></a>

<strong>minimal element:</strong> an element of a poset that is not greater than any other element of the poset

<a id="b47"></a>

<strong>greatest element:</strong> an element of a poset greater than all other elements in this set

<a id="b48"></a>

<strong>least element:</strong> an element of a poset less than all other elements in this set

<a id="b49"></a>

<strong>upper bound of a set:</strong> an element in a poset greater than all other elements in the set

<a id="b50"></a>

<strong>lower bound of a set:</strong> an element in a poset less than all other elements in the set

<a id="b51"></a>

<strong>least upper bound of a set:</strong> an upper bound of the set that is less than all other upper bounds

<a id="b52"></a>

<strong>greatest lower bound of a set:</strong> a lower bound of the set that is greater than all other lower bounds

<a id="b53"></a>

<strong>lattice:</strong> a partially ordered set in which every two elements have a greatest lower bound and a least upper bound

<a id="b54"></a>

<strong>compatible total ordering for a partial ordering:</strong> a total ordering that contains the given partial ordering

<a id="b55"></a>

<strong>topological sort:</strong> the construction of a total ordering compatible with a given partial ordering

<a id="b56"></a>

<strong>RESULTS</strong>

<a id="b57"></a>

The reflexive closure of a relation <em>R</em> on the set <em>A</em> equals <em>R</em> ∪ Δ, where Δ = {(<em>a, a</em>) ∣ <em>a</em> ∈ <em>A</em>}.

<a id="b58"></a>

The symmetric closure of a relation <em>R</em> on the set <em>A</em> equals <em>R</em> ∪ <em>R</em><sup>−1</sup>, where <em>R</em><sup>−1</sup> = {(<em>b, a</em>) ∣ (<em>a, b</em>) ∈ <em>R</em>}.

<a id="b59"></a>

The transitive closure of a relation equals the connectivity relation formed from this relation.

<a id="b60"></a>

Warshall’s algorithm for finding the transitive closure of a relation

<a id="b61"></a>

Let <em>R</em> be an equivalence relation. Then the following three statements are equivalent: (1) <em>a R b</em>; (2) \[<em>a</em>\]<sub><em>R</em></sub> ∩ \[<em>b</em>\]<sub><em>R</em></sub> ≠ ∅; (3) \[<em>a</em>\]<sub><em>R</em></sub> = \[<em>b</em>\]<sub><em>R</em></sub>.

<a id="b62"></a>

The equivalence classes of an equivalence relation on a set <em>A</em> form a partition of <em>A</em>. Conversely, an equivalence relation can be constructed from any partition so that the equivalence classes are the subsets in the partition.

<a id="b63"></a>

The principle of well-ordered induction

<a id="b64"></a>

The topological sorting algorithm

<a id="b65"></a>

## Review Questions

<a id="b66"></a>

<strong>1. a)</strong> What is a relation on a set?

<a id="b67"></a>

<strong>b)</strong> How many relations are there on a set with <em>n</em> elements?

<a id="b68"></a>

<strong>2. a)</strong> What is a reflexive relation?

<a id="b69"></a>

<strong>b)</strong> What is a symmetric relation?

<a id="b70"></a>

<strong>c)</strong> What is an antisymmetric relation?

<a id="b71"></a>

<strong>d)</strong> What is a transitive relation?

<a id="b72"></a>

<strong>3.</strong> Give an example of a relation on the set {1, 2, 3, 4} that is

<a id="b73"></a>

<strong>a)</strong> reflexive, symmetric, and not transitive.

<a id="b74"></a>

<strong>b)</strong> not reflexive, symmetric, and transitive.

<a id="b75"></a>

<strong>c)</strong> reflexive, antisymmetric, and not transitive.

<a id="b76"></a>

<strong>d)</strong> reflexive, symmetric, and transitive.

<a id="b77"></a>

<strong>e)</strong> reflexive, antisymmetric, and transitive.

<a id="b78"></a>

<strong>4. a)</strong> How many reflexive relations are there on a set with <em>n</em> elements?

<a id="b79"></a>

<strong>b)</strong> How many symmetric relations are there on a set with <em>n</em> elements?

<a id="b80"></a>

<strong>c)</strong> How many antisymmetric relations are there on a set with <em>n</em> elements?

<a id="b81"></a>

<strong>5. a)</strong> Explain how an <em>n</em>-ary relation can be used to represent information about students at a university.

<a id="b82"></a>

<strong>b)</strong> How can the 5-ary relation containing names of students, their addresses, telephone numbers, majors, and grade point averages be used to form a 3-ary relation containing the names of students, their majors, and their grade point averages?

<a id="b83"></a>

<strong>c)</strong> How can the 4-ary relation containing names of students, their addresses, telephone numbers, and majors and the 4-ary relation containing names of students, their student numbers, majors, and numbers of credit hours be combined into a single <em>n</em>-ary relation?

<a id="b84"></a>

<strong>6. a)</strong> Explain how to use a zero–one matrix to represent a relation on a finite set.

<a id="b85"></a>

<strong>b)</strong> Explain how to use the zero–one matrix representing a relation to determine whether the relation is reflexive, symmetric, and/or antisymmetric.

<a id="b86"></a>

<strong>7. a)</strong> Explain how to use a directed graph to represent a relation on a finite set.

<a id="b87"></a>

<strong>b)</strong> Explain how to use the directed graph representing a relation to determine whether a relation is reflexive, symmetric, and/or antisymmetric.

<a id="b88"></a>

<strong>8. a)</strong> Define the reflexive closure and the symmetric closure of a relation.

<a id="b89"></a>

<strong>b)</strong> How can you construct the reflexive closure of a relation?

<a id="b90"></a>

<strong>c)</strong> How can you construct the symmetric closure of a relation?

<a id="b91"></a>

<strong>d)</strong> Find the reflexive closure and the symmetric closure of the relation {(1, 2), (2, 3), (2, 4), (3, 1)} on the set {1, 2, 3, 4}.

<a id="b92"></a>

<strong>9. a)</strong> Define the transitive closure of a relation.

<a id="b93"></a>

<strong>b)</strong> Can the transitive closure of a relation be obtained by including all pairs (<em>a, c</em>) such that (<em>a, b</em>) and (<em>b, c</em>) belong to the relation?

<a id="b94"></a>

<strong>c)</strong> Describe two algorithms for finding the transitive closure of a relation.

<a id="b95"></a>

<strong>d)</strong> Find the transitive closure of the relation {(1,1), (1,3), (2,1), (2,3), (2,4), (3,2), (3,4), (4,1)}.

<a id="b96"></a>

<strong>10. a)</strong> Define an equivalence relation.

<a id="b97"></a>

<strong>b)</strong> Which relations on the set {<em>a, b, c, d</em>} are equivalence relations and contain (<em>a, b</em>) and (<em>b, d</em>)?

<a id="b98"></a>

<strong>11. a)</strong> Show that congruence modulo <em>m</em> is an equivalence relation whenever <em>m</em> is a positive integer.

<a id="b99"></a>

<strong>b)</strong> Show that the relation {(<em>a, b</em>) ∣ <em>a</em> ≡ ±<em>b</em> (mod 7)} is an equivalence relation on the set of integers.

<a id="b100"></a>

<strong>12. a)</strong> What are the equivalence classes of an equivalence relation?

<a id="b101"></a>

<strong>b)</strong> What are the equivalence classes of the “congruent modulo 5” relation?

<a id="b102"></a>

<strong>c)</strong> What are the equivalence classes of the equivalence relation in Question 11(b)?

<a id="b103"></a>

<strong>13.</strong> Explain the relationship between equivalence relations on a set and partitions of this set.

<a id="b104"></a>

<strong>14. a)</strong> Define a partial ordering.

<a id="b105"></a>

<strong>b)</strong> Show that the divisibility relation on the set of positive integers is a partial order.

<a id="b106"></a>

<strong>15.</strong> Explain how partial orderings on the sets <em>A</em><sub>1</sub> and <em>A</em><sub>2</sub> can be used to define a partial ordering on the set <em>A</em><sub>1</sub> × <em>A</em><sub>2</sub>.

<a id="b107"></a>

<strong>16. a)</strong> Explain how to construct the Hasse diagram of a partial order on a finite set.

<a id="b108"></a>

<strong>b)</strong> Draw the Hasse diagram of the divisibility relation on the set {2, 3, 5, 9, 12, 15, 18}.

<a id="b109"></a>

<strong>17. a)</strong> Define a maximal element of a poset and the greatest element of a poset.

<a id="b110"></a>

<strong>b)</strong> Give an example of a poset that has three maximal elements.

<a id="b111"></a>

<strong>c)</strong> Give an example of a poset with a greatest element.

<a id="b112"></a>

<strong>18. a)</strong> Define a lattice.

<a id="b113"></a>

<strong>b)</strong> Give an example of a poset with five elements that is a lattice and an example of a poset with five elements that is not a lattice.

<a id="b114"></a>

<strong>19. a)</strong> Show that every finite subset of a lattice has a greatest lower bound and a least upper bound.

> 校注　复习题 19(a) 中的“有限子集”应限于非空有限子集，与第 9.6 节练习 45 一致。若取空集，它的最小上界和最大下界分别要求整个格有最小元和最大元，一般的格未必具备这两个元素。

<a id="b115"></a>

<strong>b)</strong> Show that every lattice with a finite number of elements has a least element and a greatest element.

<a id="b116"></a>

<strong>20. a)</strong> Define a well-ordered set.

<a id="b117"></a>

<strong>b)</strong> Describe an algorithm for producing a totally ordered set compatible with a given partially ordered set.

<a id="b118"></a>

<strong>c)</strong> Explain how the algorithm from (b) can be used to order the tasks in a project if tasks are done one at a time and each task can be done only after one or more of the other tasks have been completed.

<a id="b119"></a>

## Supplementary Exercises

<a id="b120"></a>

<strong>1.</strong> Let <em>S</em> be the set of all strings of English letters. Determine whether these relations are reflexive, irreflexive, symmetric, antisymmetric, and/or transitive.

[答案](dm-answers-9.md#b181)

<a id="b121"></a>

<strong>a)</strong> <em>R</em><sub>1</sub> = {(<em>a, b</em>) ∣ <em>a</em> and <em>b</em> have no letters in common}

<a id="b122"></a>

<strong>b)</strong> <em>R</em><sub>2</sub> = {(<em>a, b</em>) ∣ <em>a</em> and <em>b</em> are not the same length}

<a id="b123"></a>

<strong>c)</strong> <em>R</em><sub>3</sub> = {(<em>a, b</em>) ∣ <em>a</em> is longer than <em>b</em>}

<a id="b124"></a>

<strong>2.</strong> Construct a relation on the set {<em>a, b, c, d</em>} that is

[题解](dm-sup-9-supp.md#b0)

<a id="b125"></a>

<strong>a)</strong> reflexive, symmetric, but not transitive.

<a id="b126"></a>

<strong>b)</strong> irreflexive, symmetric, and transitive.

<a id="b127"></a>

<strong>c)</strong> irreflexive, antisymmetric, and not transitive.

<a id="b128"></a>

<strong>d)</strong> reflexive, neither symmetric nor antisymmetric, and transitive.

<a id="b129"></a>

<strong>e)</strong> neither reflexive, irreflexive, symmetric, antisymmetric, nor transitive.

<a id="b130"></a>

<strong>3.</strong> Show that the relation <em>R</em> on <strong>Z</strong> × <strong>Z</strong> defined by (<em>a, b</em>) <em>R</em> (<em>c, d</em>) if and only if <em>a</em> + <em>d</em> = <em>b</em> + <em>c</em> is an equivalence relation.

[答案](dm-answers-9.md#b182)

<a id="b131"></a>

<strong>4.</strong> Show that a subset of an antisymmetric relation is also antisymmetric.

[题解](dm-sup-9-supp.md#b3)

<a id="b132"></a>

<strong>5.</strong> Let <em>R</em> be a reflexive relation on a set <em>A</em>. Show that <em>R ⊆ R</em><sup>2</sup>.

[答案](dm-answers-9.md#b183)

<a id="b133"></a>

<strong>6.</strong> Suppose that <em>R</em><sub>1</sub> and <em>R</em><sub>2</sub> are reflexive relations on a set <em>A</em>. Show that <em>R</em><sub>1</sub> <em>⊕ R</em><sub>2</sub> is irreflexive.

[题解](dm-sup-9-supp.md#b4)

<a id="b134"></a>

<strong>7.</strong> Suppose that <em>R</em><sub>1</sub> and <em>R</em><sub>2</sub> are reflexive relations on a set <em>A</em>. Is <em>R</em><sub>1</sub> ∩ <em>R</em><sub>2</sub> also reflexive? Is <em>R</em><sub>1</sub> ∪ <em>R</em><sub>2</sub> also reflexive?

[答案](dm-answers-9.md#b184)

<a id="b135"></a>

<strong>8.</strong> Suppose that <em>R</em> is a symmetric relation on a set <em>A</em>. Is $\overline{R}$ also symmetric?

[题解](dm-sup-9-supp.md#b5)

<a id="b136"></a>

<strong>9.</strong> Let <em>R</em><sub>1</sub> and <em>R</em><sub>2</sub> be symmetric relations. Is <em>R</em><sub>1</sub> ∩ <em>R</em><sub>2</sub> also symmetric? Is <em>R</em><sub>1</sub> ∪ <em>R</em><sub>2</sub> also symmetric?

[答案](dm-answers-9.md#b185)

<a id="b137"></a>

<strong>10.</strong> A relation <em>R</em> is called <strong>circular</strong> if <em>aRb</em> and <em>bRc</em> imply that <em>cRa</em>. Show that <em>R</em> is reflexive and circular if and only if it is an equivalence relation.

[题解](dm-sup-9-supp.md#b6)

<a id="b138"></a>

<strong>11.</strong> Show that a primary key in an <em>n</em>-ary relation is a primary key in any projection of this relation that contains this key as one of its fields.

[答案](dm-answers-9.md#b186)

<a id="b139"></a>

<strong>12.</strong> Is the primary key in an <em>n</em>-ary relation also a primary key in a larger relation obtained by taking the join of this relation with a second relation?

[题解](dm-sup-9-supp.md#b7)

<a id="b140"></a>

<strong>13.</strong> Show that the reflexive closure of the symmetric closure of a relation is the same as the symmetric closure of its reflexive closure.

[答案](dm-answers-9.md#b187)

<a id="b141"></a>

<strong>14.</strong> Let <em>R</em> be the relation on the set of all mathematicians that contains the ordered pair (<em>a, b</em>) if and only if <em>a</em> and <em>b</em> have written a published mathematical paper together.

[题解](dm-sup-9-supp.md#b8)

<a id="b142"></a>

<strong>a)</strong> Describe the relation <em>R</em><sup>2</sup>.

<a id="b143"></a>

<strong>b)</strong> Describe the relation <em>R</em><sup>∗</sup>.

<a id="b144"></a>

<strong>c)</strong> The <strong>Erdős number</strong> of a mathematician is 1 if this mathematician wrote a paper with the prolific Hungarian mathematician Paul Erdős, it is 2 if this mathematician did not write a joint paper with Erdős but wrote a joint paper with someone who wrote a joint paper with Erdős, and so on (except that the Erdős number of Erdős himself is 0). Give a definition of the Erdős number in terms of paths in <em>R</em>.

<a id="b145"></a>

<strong>15. a)</strong> Give an example to show that the transitive closure of the symmetric closure of a relation is not necessarily the same as the symmetric closure of the transitive closure of this relation.

[答案](dm-answers-9.md#b188)

<a id="b146"></a>

<strong>b)</strong> Show, however, that the transitive closure of the symmetric closure of a relation must contain the symmetric closure of the transitive closure of this relation.

<a id="b147"></a>

<strong>16. a)</strong> Let <em>S</em> be the set of subroutines of a computer program. Define the relation <em>R</em> by <strong>P</strong> <em>R</em> <strong>Q</strong> if subroutine <strong>P</strong> calls subroutine <strong>Q</strong> during its execution. Describe the transitive closure of <em>R</em>.

[题解](dm-sup-9-supp.md#b11)

<a id="b148"></a>

<strong>b)</strong> For which subroutines <strong>P</strong> does (<strong>P</strong>, <strong>P</strong>) belong to the transitive closure of <em>R</em>?

<a id="b149"></a>

<strong>c)</strong> Describe the reflexive closure of the transitive closure of <em>R</em>.

<a id="b150"></a>

<strong>17.</strong> Suppose that <em>R</em> and <em>S</em> are relations on a set <em>A</em> with <em>R ⊆ S</em> such that the closures of <em>R</em> and <em>S</em> with respect to a property <strong>P</strong> both exist. Show that the closure of <em>R</em> with respect to <strong>P</strong> is a subset of the closure of <em>S</em> with respect to <strong>P</strong>.

[答案](dm-answers-9.md#b189)

<a id="b151"></a>

<strong>18.</strong> Show that the symmetric closure of the union of two relations is the union of their symmetric closures.

[题解](dm-sup-9-supp.md#b15)

<a id="b152"></a>

<strong>∗19.</strong> Devise an algorithm, based on the concept of interior vertices, that finds the length of the longest path between two vertices in a directed graph, or determines that there are arbitrarily long paths between these vertices.

[答案](dm-answers-9.md#b190)

<a id="b153"></a>

<strong>20.</strong> Which of these are equivalence relations on the set of all people?

[题解](dm-sup-9-supp.md#b16)

<a id="b154"></a>

<strong>a)</strong> {(<em>x, y</em>) ∣ <em>x</em> and <em>y</em> have the same sign of the zodiac}

<a id="b155"></a>

<strong>b)</strong> {(<em>x, y</em>) ∣ <em>x</em> and <em>y</em> were born in the same year}

<a id="b156"></a>

<strong>c)</strong> {(<em>x, y</em>) ∣ <em>x</em> and <em>y</em> have been in the same city}

<a id="b157"></a>

<strong>∗21.</strong> How many different equivalence relations with exactly three different equivalence classes are there on a set with five elements?

[答案](dm-answers-9.md#b192)

<a id="b158"></a>

<strong>22.</strong> Show that {(<em>x, y</em>) ∣ <em>x</em> − <em>y</em> ∈ <strong>Q</strong>} is an equivalence relation on the set of real numbers, where <strong>Q</strong> denotes the set of rational numbers. What are $[1],[\frac{1}{2}]$, and \[𝜋\]?

[题解](dm-sup-9-supp.md#b19)

<a id="b159"></a>

![PAUL ERDŐS (1913–1996)](../../assets/dm/p0692-photo01.png)

<a id="b160"></a>

> <em>Courtesy of George Csicsery</em>

<a id="b161"></a>

> PAUL ERDŐS (1913–1996) Paul Erdős, born in Budapest, Hungary, was the son of two high school mathematics teachers. He was a child prodigy; at age 3 he could multiply three-digit numbers in his head, and at 4 he discovered negative numbers on his own. Because his mother did not want to expose him to contagious diseases, he was mostly home-schooled. At 17 Erdős entered Eőtvős University, graduating four years later with a Ph.D. in mathematics. After graduating he spent four years at Manchester, England, on a postdoctoral fellowship. In 1938 he went to the United States because of the difficult political situation in Hungary, especially for Jews. He spent much of his time in the United States, except for 1954 to 1962, when he was banned as part of the paranoia of the McCarthy era. He also spent considerable time in Israel. Erdős made many significant contributions to combinatorics and to number theory. One of the discoveries of which he was most proud is his elementary proof (in the sense that it does not use any complex analysis) of the prime number theorem, which provides an estimate for the number of primes not exceeding a fixed positive integer. He also participated in the modern development of the Ramsey theory.

<a id="b162"></a>

> Erdős traveled extensively throughout the world to work with other mathematicians, visiting conferences, universities, and research laboratories. He had no permanent home. He devoted himself almost entirely to mathematics, traveling from one mathematician to the next, proclaiming “My brain is open.” Erdős was the author or coauthor of more than 1500 papers and had more than 500 coauthors. Copies of his articles are kept by Ron Graham, a famous discrete mathematician with whom he collaborated extensively and who took care of many of his worldly needs.

<a id="b163"></a>

> Erdős offered rewards, ranging from $10 to $10,000, for the solution of problems that he found particularly interesting, with the size of the reward depending on the difficulty of the problem. He paid out close to $4000. Erdős had his own special language, using such terms as “epsilon” (child), “boss” (woman), “slave” (man), “captured” (married), “liberated” (divorced), “Supreme Fascist” (God), “Sam” (United States), and “Joe” (Soviet Union). Although he was curious about many things, he concentrated almost all his energy on mathematical research. He had no hobbies and no full-time job. He never married and apparently remained celibate. Erdős was extremely generous, donating much of the money he collected from prizes, awards, and stipends for scholarships and to worthwhile causes. He traveled extremely lightly and did not like having many material possessions.

<a id="b164"></a>

<strong>23.</strong> Suppose that <em>P</em><sub>1</sub> = {<em>A</em><sub>1</sub><em>, A</em><sub>2</sub>, … <em>, A</em><sub><em>m</em></sub>} and <em>P</em><sub>2</sub> = {<em>B</em><sub>1</sub><em>, B</em><sub>2</sub>, … <em>, B</em><sub><em>n</em></sub>} are both partitions of the set <em>S</em>. Show that the collection of nonempty subsets of the form <em>A</em><sub><em>i</em></sub> ∩ <em>B</em><sub><em>j</em></sub> is a partition of <em>S</em> that is a refinement of both <em>P</em><sub>1</sub> and <em>P</em><sub>2</sub> (see the preamble to [Exercise 49](dm-9-5.md#b231) of [Section 9.5](dm-9-5.md)).

[答案](dm-answers-9.md#b193)

<a id="b165"></a>

<strong>∗24.</strong> Show that the transitive closure of the symmetric closure of the reflexive closure of a relation <em>R</em> is the smallest equivalence relation that contains <em>R</em>.

[题解](dm-sup-9-supp.md#b20)

<a id="b166"></a>

<strong>25.</strong> Let <strong>R</strong>(<em>S</em>) be the set of all relations on a set <em>S</em>. Define the relation ≼ on <strong>R</strong>(<em>S</em>) by <em>R</em><sub>1</sub> ≼ <em>R</em><sub>2</sub> if <em>R</em><sub>1</sub> <em>⊆ R</em><sub>2</sub>, where <em>R</em><sub>1</sub> and <em>R</em><sub>2</sub> are relations on <em>S</em>. Show that (<strong>R</strong>(<em>S</em>), ≼ ) is a poset.

[答案](dm-answers-9.md#b194)

<a id="b167"></a>

<strong>26.</strong> Let <strong>P</strong>(<em>S</em>) be the set of all partitions of the set <em>S</em>. Define the relation ≼ on <strong>P</strong>(<em>S</em>) by <em>P</em><sub>1</sub> ≼ <em>P</em><sub>2</sub> if <em>P</em><sub>1</sub> is a refinement of <em>P</em><sub>2</sub> (see [Exercise 49](dm-9-5.md#b231) of [Section 9.5](dm-9-5.md)). Show that (<strong>P</strong>(<em>S</em>), ≼ ) is a poset.

[题解](dm-sup-9-supp.md#b21)

<a id="b168"></a>

<strong>27.</strong> Schedule the tasks needed to cook a Chinese meal by specifying their order, if the Hasse diagram representing these tasks is as shown here.

[答案](dm-answers-9.md#b195)

<a id="b169"></a>

![Figure · PDF 693](../../assets/dm/p0693-fig01.svg)

<a id="b170"></a>

A subset of a poset such that every two elements of this subset are comparable is called a <strong>chain</strong>. A subset of a poset is called an <strong>antichain</strong> if every two elements of this subset are incomparable.

<a id="b171"></a>

<strong>28.</strong> Find all chains in the posets with the Hasse diagrams shown in [Exercises 25](dm-9-6.md#b230)–[27](dm-9-6.md#b234) in [Section 9.6](dm-9-6.md).

[题解](dm-sup-9-supp.md#b22)

<a id="b172"></a>

<strong>29.</strong> Find all antichains in the posets with the Hasse diagrams shown in [Exercises 25](dm-9-6.md#b230)–[27](dm-9-6.md#b234) in [Section 9.6](dm-9-6.md).

[答案](dm-answers-9.md#b196)

<a id="b173"></a>

<strong>30.</strong> Find an antichain with the greatest number of elements in the poset with the Hasse diagram of [Exercise 32](dm-9-6.md#b240) in [Section 9.6](dm-9-6.md).

[题解](dm-sup-9-supp.md#b25)

<a id="b174"></a>

<strong>31.</strong> Show that every maximal chain in a finite poset (<em>S,</em> ≼ ) contains a minimal element of <em>S</em>. (A maximal chain is a chain that is not a subset of a larger chain.)

[答案](dm-answers-9.md#b197)

<a id="b175"></a>

<strong>∗∗32.</strong> Show that every finite poset can be partitioned into <em>k</em> chains, where <em>k</em> is the largest number of elements in an antichain in this poset.

[题解](dm-sup-9-supp.md#b26)

<a id="b176"></a>

<strong>∗33.</strong> Show that in any group of <em>mn</em> + 1 people there is either a list of <em>m</em> + 1 people where a person in the list (except for the first person listed) is a descendant of the previous person on the list, or there are <em>n</em> + 1 people such that none of these people is a descendant of any of the other <em>n</em> people. \[<em>Hint:</em> Use Exercise 32.\]

[答案](dm-answers-9.md#b198)

<a id="b177"></a>

Suppose that (<em>S,</em> ≼ ) is a well-founded partially ordered set. The <em>principle of well-founded induction</em> states that <em>P</em>(<em>x</em>) is true for all <em>x</em> ∈ <em>S</em> if ∀<em>x</em>(∀<em>y</em>(<em>y ≺ x</em> → <em>P</em>(<em>y</em>)) → <em>P</em>(<em>x</em>)).

<a id="b178"></a>

<strong>34.</strong> Show that no separate basis case is needed for the principle of well-founded induction. That is, <em>P</em>(<em>u</em>) is true for all minimal elements <em>u</em> in <em>S</em> if ∀<em>x</em>(∀<em>y</em>(<em>y ≺ x</em> → <em>P</em>(<em>y</em>)) → <em>P</em>(<em>x</em>)).

[题解](dm-sup-9-supp.md#b27)

<a id="b179"></a>

<strong>∗35.</strong> Show that the principle of well-founded induction is valid.

[答案](dm-answers-9.md#b199)

<a id="b180"></a>

A relation <em>R</em> on a set <em>A</em> is a <strong>quasi-ordering</strong> on <em>A</em> if <em>R</em> is reflexive and transitive.

<a id="b181"></a>

<strong>36.</strong> Let <em>R</em> be the relation on the set of all functions from <strong>Z</strong><sup>+</sup> to <strong>Z</strong><sup>+</sup> such that (<em>f, g</em>) belongs to <em>R</em> if and only if <em>f</em> is <em>O</em>(<em>g</em>). Show that <em>R</em> is a quasi-ordering.

[题解](dm-sup-9-supp.md#b28)

<a id="b182"></a>

<strong>37.</strong> Let <em>R</em> be a quasi-ordering on a set <em>A</em>. Show that <em>R</em> ∩ <em>R</em><sup>−1</sup> is an equivalence relation.

[答案](dm-answers-9.md#b200)

<a id="b183"></a>

<strong>∗38.</strong> Let <em>R</em> be a quasi-ordering and let <em>S</em> be the relation on the set of equivalence classes of <em>R</em> ∩ <em>R</em><sup>−1</sup> such that (<em>C, D</em>) belongs to <em>S</em>, where <em>C</em> and <em>D</em> are equivalence classes of <em>R</em>, if and only if there are elements <em>c</em> of <em>C</em> and <em>d</em> of <em>D</em> such that (<em>c, d</em>) belongs to <em>R</em>. Show that <em>S</em> is a partial ordering.

[题解](dm-sup-9-supp.md#b29)

<a id="b184"></a>

Let <em>L</em> be a lattice. Define the <strong>meet</strong> (∧) and <strong>join</strong> (∨) operations by <em>x</em> ∧ <em>y</em> = glb(<em>x, y</em>) and <em>x</em> ∨ <em>y</em> = lub(<em>x, y</em>).

<a id="b185"></a>

<strong>39.</strong> Show that the following properties hold for all elements <em>x</em>, <em>y</em>, and <em>z</em> of a lattice <em>L</em>.

[答案](dm-answers-9.md#b201)

<a id="b186"></a>

<strong>a)</strong> <em>x</em> ∧ <em>y</em> = <em>y</em> ∧ <em>x</em> and <em>x</em> ∨ <em>y</em> = <em>y</em> ∨ <em>x</em> <strong>(commutative laws)</strong>

<a id="b187"></a>

<strong>b)</strong> (<em>x</em> ∧ <em>y</em>) ∧ <em>z</em> = <em>x</em> ∧ (<em>y</em> ∧ <em>z</em>) and (<em>x</em> ∨ <em>y</em>) ∨ <em>z</em> = <em>x</em> ∨ (<em>y</em> ∨ <em>z</em>) <strong>(associative laws)</strong>

<a id="b188"></a>

<strong>c)</strong> <em>x</em> ∧ (<em>x</em> ∨ <em>y</em>) = <em>x</em> and <em>x</em> ∨ (<em>x</em> ∧ <em>y</em>) = <em>x</em> <strong>(absorption laws)</strong>

<a id="b189"></a>

<strong>d)</strong> <em>x</em> ∧ <em>x</em> = <em>x</em> and <em>x</em> ∨ <em>x</em> = <em>x</em> <strong>(idempotent laws)</strong>

<a id="b190"></a>

<strong>40.</strong> Show that if <em>x</em> and <em>y</em> are elements of a lattice <em>L</em>, then <em>x</em> ∨ <em>y</em> = <em>y</em> if and only if <em>x</em> ∧ <em>y</em> = <em>x</em>.

[题解](dm-sup-9-supp.md#b31)

<a id="b191"></a>

A lattice <em>L</em> is <strong>bounded</strong> if it has both an <strong>upper bound</strong>, denoted by 1, such that <em>x</em> ≼ 1 for all <em>x</em> ∈ <em>L</em> and a <strong>lower bound</strong>, denoted by 0, such that 0 ≼ <em>x</em> for all <em>x</em> ∈ <em>L</em>.

<a id="b192"></a>

<strong>41.</strong> Show that if <em>L</em> is a bounded lattice with upper bound 1 and lower bound 0 then these properties hold for all elements <em>x</em> ∈ <em>L</em>.

[答案](dm-answers-9.md#b202)

<a id="b193"></a>

<strong>a)</strong> <em>x</em> ∨ 1 = 1

<a id="b194"></a>

<strong>b)</strong> <em>x</em> ∧ 1 = <em>x</em>

<a id="b195"></a>

<strong>c)</strong> <em>x</em> ∨ 0 = <em>x</em>

<a id="b196"></a>

<strong>d)</strong> <em>x</em> ∧ 0 = 0

<a id="b197"></a>

<strong>42.</strong> Show that every finite lattice is bounded.

[题解](dm-sup-9-supp.md#b32)

<a id="b198"></a>

A lattice is called <strong>distributive</strong> if <em>x</em> ∨ (<em>y</em> ∧ <em>z</em>) = (<em>x</em> ∨ <em>y</em>) ∧ (<em>x</em> ∨ <em>z</em>) and <em>x</em> ∧ (<em>y</em> ∨ <em>z</em>) = (<em>x</em> ∧ <em>y</em>) ∨ (<em>x</em> ∧ <em>z</em>) for all <em>x</em>, <em>y</em>, and <em>z</em> in <em>L</em>.

<a id="b199"></a>

<strong>∗43.</strong> Give an example of a lattice that is not distributive.

[答案](dm-answers-9.md#b203)

<a id="b200"></a>

<strong>44.</strong> Show that the lattice (<em>P</em>(<em>S</em>), ⊆) where <em>P</em>(<em>S</em>) is the power set of a finite set <em>S</em> is distributive.

[题解](dm-sup-9-supp.md#b33)

<a id="b201"></a>

<strong>45.</strong> Is the lattice (<strong>Z</strong><sup>+</sup>, ∣) distributive?

[答案](dm-answers-9.md#b204)

<a id="b202"></a>

The <strong>complement</strong> of an element <em>a</em> of a bounded lattice <em>L</em> with upper bound 1 and lower bound 0 is an element <em>b</em> such that <em>a</em> ∨ <em>b</em> = 1 and <em>a</em> ∧ <em>b</em> = 0. Such a lattice is <strong>complemented</strong> if every element of the lattice has a complement.

<a id="b203"></a>

<strong>46.</strong> Give an example of a finite lattice where at least one element has more than one complement and at least one element has no complement.

[题解](dm-sup-9-supp.md#b34)

<a id="b204"></a>

<strong>47.</strong> Show that the lattice (<em>P</em>(<em>S</em>), ⊆) where <em>P</em>(<em>S</em>) is the power set of a finite set <em>S</em> is complemented.

[答案](dm-answers-9.md#b205)

<a id="b205"></a>

<strong>∗48.</strong> Show that if <em>L</em> is a finite distributive lattice, then an element of <em>L</em> has at most one complement.

[题解](dm-sup-9-supp.md#b35)

<a id="b206"></a>

The game of Chomp, introduced in [Example 12](dm-1-8.md#b82) in [Section 1.8](dm-1-8.md), can be generalized for play on any finite partially ordered set (<em>S,</em> ⪯) with a least element <em>a</em>. In this game, a move consists of selecting an element <em>x</em> in <em>S</em> and removing <em>x</em> and all elements larger than it from <em>S</em>. The loser is the player who is forced to select the least element <em>a</em>.

<a id="b207"></a>

<strong>49.</strong> Show that the game of Chomp with cookies arranged in an <em>m</em> × <em>n</em> rectangular grid, described in [Example 12](dm-1-8.md#b82) in [Section 1.8](dm-1-8.md), is the same as the game of Chomp on the poset (<em>S,</em> |), where <em>S</em> is the set of all positive integers that divide <em>p</em><sup><em>m</em></sup><sup>−1</sup><em>q</em><sup><em>n</em></sup><sup>−1</sup>, where <em>p</em> and <em>q</em> are distinct primes.

[答案](dm-answers-9.md#b206)

<a id="b208"></a>

<strong>50.</strong> Show that if (<em>S,</em> ⪯) has a greatest element <em>b</em>, then a winning strategy for Chomp on this poset exists. \[<em>Hint:</em> Generalize the argument in [Example 12](dm-1-8.md#b82) in [Section 1.8](dm-1-8.md).\]

[题解](dm-sup-9-supp.md#b36)

<a id="b209"></a>

## Computer Projects

<a id="b210"></a>

> <strong>Write programs with these input and output.</strong>

<a id="b211"></a>

<strong>1.</strong> Given the matrix representing a relation on a finite set, determine whether the relation is reflexive and/or irreflexive.

<a id="b212"></a>

<strong>2.</strong> Given the matrix representing a relation on a finite set, determine whether the relation is symmetric and/or antisymmetric.

<a id="b213"></a>

<strong>3.</strong> Given the matrix representing a relation on a finite set, determine whether the relation is transitive.

<a id="b214"></a>

<strong>4.</strong> Given a positive integer <em>n</em>, display all the relations on a set with <em>n</em> elements.

<a id="b215"></a>

<strong>∗5.</strong> Given a positive integer <em>n</em>, determine the number of transitive relations on a set with <em>n</em> elements.

<a id="b216"></a>

<strong>∗6.</strong> Given a positive integer <em>n</em>, determine the number of equivalence relations on a set with <em>n</em> elements.

<a id="b217"></a>

<strong>∗7.</strong> Given a positive integer <em>n</em>, display all the equivalence relations on the set of the <em>n</em> smallest positive integers.

<a id="b218"></a>

<strong>8.</strong> Given an <em>n</em>-ary relation, find the projection of this relation when specified fields are deleted.

<a id="b219"></a>

<strong>9.</strong> Given an <em>m</em>-ary relation and an <em>n</em>-ary relation, and a set of common fields, find the join of these relations with respect to these common fields.

<a id="b220"></a>

<strong>10.</strong> Given the matrix representing a relation on a finite set, find the matrix representing the reflexive closure of this relation.

<a id="b221"></a>

<strong>11.</strong> Given the matrix representing a relation on a finite set, find the matrix representing the symmetric closure of this relation.

<a id="b222"></a>

<strong>12.</strong> Given the matrix representing a relation on a finite set, find the matrix representing the transitive closure of this relation by computing the join of the Boolean powers of the matrix representing the relation.

<a id="b223"></a>

<strong>13.</strong> Given the matrix representing a relation on a finite set, find the matrix representing the transitive closure of this relation using Warshall’s algorithm.

<a id="b224"></a>

<strong>14.</strong> Given the matrix representing a relation on a finite set, find the matrix representing the smallest equivalence relation containing this relation.

<a id="b225"></a>

<strong>15.</strong> Given a partial ordering on a finite set, find a total ordering compatible with it using topological sorting.

<a id="b226"></a>

## Computations and Explorations

<a id="b227"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b228"></a>

<strong>1.</strong> Display all the different relations on a set with four elements.

<a id="b229"></a>

<strong>2.</strong> Display all the different reflexive and symmetric relations on a set with six elements.

<a id="b230"></a>

<strong>3.</strong> Display all the reflexive and transitive relations on a set with five elements.

<a id="b231"></a>

<strong>∗4.</strong> Determine how many transitive relations there are on a set with <em>n</em> elements for all positive integers <em>n</em> with <em>n</em> ≤ 7.

<a id="b232"></a>

<strong>5.</strong> Find the transitive closure of a relation of your choice on a set with at least 20 elements. Either use a relation that corresponds to direct links in a particular transportation or communications network or use a randomly generated relation.

<a id="b233"></a>

<strong>6.</strong> Compute the number of different equivalence relations on a set with <em>n</em> elements for all positive integers <em>n</em> not exceeding 20.

<a id="b234"></a>

<strong>7.</strong> Display all the equivalence relations on a set with seven elements.

<a id="b235"></a>

<strong>∗8.</strong> Display all the partial orders on a set with five elements.

<a id="b236"></a>

<strong>∗9.</strong> Display all the lattices on a set with five elements.

<a id="b237"></a>

## Writing Projects

<a id="b238"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b239"></a>

<strong>1.</strong> Discuss the concept of a fuzzy relation. How are fuzzy relations used?

<a id="b240"></a>

<strong>2.</strong> Describe the basic principles of relational databases, going beyond what was covered in [Section 9.2](dm-9-2.md). How widely used are relational databases as compared with other types of databases?

<a id="b241"></a>

<strong>3.</strong> Explain how the Apriori algorithm is used to find frequent itemsets and strong association rules.

<a id="b242"></a>

<strong>4.</strong> Describe some applications of association rules in detail.

<a id="b243"></a>

<strong>5.</strong> Look up the original papers by Warshall and by Roy (in French) in which they develop algorithms for finding transitive closures. Discuss their approaches. Why do you suppose that what we call Warshall’s algorithm was discovered independently by more than one person?

<a id="b244"></a>

<strong>6.</strong> Describe how equivalence classes can be used to define the rational numbers as classes of pairs of integers and how the basic arithmetic operations on rational numbers can be defined following this approach. (See [Exercise 40](dm-9-5.md#b182) in [Section 9.5](dm-9-5.md).)

<a id="b245"></a>

<strong>7.</strong> Explain how Helmut Hasse used what we now call Hasse diagrams.

<a id="b246"></a>

<strong>8.</strong> Describe some of the mechanisms used to enforce information flow policies in computer operating systems.

<a id="b247"></a>

<strong>9.</strong> Discuss the use of the Program Evaluation and Review Technique (PERT) to schedule the tasks of a large complicated project. How widely is PERT used?

<a id="b248"></a>

<strong>10.</strong> Discuss the use of the Critical Path Method (CPM) to find the shortest time for the completion of a project. How widely is CPM used?

<a id="b249"></a>

<strong>11.</strong> Discuss the concept of <em>duality</em> in a lattice. Explain how duality can be used to establish new results.

<a id="b250"></a>

<strong>12.</strong> Explain what is meant by a <em>modular lattice</em>. Describe some of the properties of modular lattices and describe how modular lattices arise in the study of projective geometry.
