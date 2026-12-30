# 9.5 Equivalence Relations

原版第 15–19 页 · [中文](../zh/dm-sup-9-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> This is an equivalence relation by Exercise 9 (f(x) is x’s age).

[原题](dm-9-5.md#b107)

<a id="b1"></a>

<strong>b)</strong> This is an equivalence relation by Exercise 9 (f(x) is x’s parents).

<a id="b2"></a>

<strong>c)</strong> This is not an equivalence relation, since it need not be transitive. (We assume that biological parentage is at issue here, so it is possible for A to be the child of W and X , B to be the child of X and Y, and C to be the child of Y and Z. Then A is related to B, and B is related to C, but A is not related to C.)

<a id="b3"></a>

<strong>d)</strong> This is not an equivalence relation since it is clearly not transitive.

<a id="b4"></a>

<strong>e)</strong> Again, just as in part (c), this is not transitive.

<a id="b5"></a>

<strong>4.</strong> One relation is that a and b are related if they were born in the same U.S. state (with “not in a state of the U.S.” counting as one state). Here the equivalence classes are the nonempty sets of students from each state. Another example is for a to be related to b if a and b have lived the same number of complete decades. The equivalence classes are the set of all 10-to-19 year-olds, the set of all 20-to-29 year-olds, and so on (the sets among these that are nonempty, that is). A third example is for a to be related to b if 10 is a divisor of the difference between a’s age and b’s age, where “age” means the whole number of years since birth, as of the first day of class. For each i = 0, 1, . . . , 9, there is the equivalence class (if it is nonempty) of those students whose age ends with the digit i.

[原题](dm-9-5.md#b119)

<a id="b6"></a>

<strong>6.</strong> One way to partition the classes would be by level. At many schools, classes have three-digit numbers, the first digit of which is approximately the level of the course, so that courses numbered 100–199 are taken by freshman, 200–299 by sophomores, and so on. Formally, two classes are related if their numbers have the same digit in the hundreds column; the equivalence classes are the set of all 100-level classes, the set of all 200-level classes, and so on. A second example would focus on department. Two classes are equivalent if they are offered by the same department; for example, MATH 154 is equivalent to MATH 372, but not to EGR 141. The equivalence classes are the sets of classes offered by each department (the set of math classes, the set of engineering classes, and so on). A third—and more egocentric—classification would be to have one equivalence class be the set of classes that you have completed successfully and the other equivalence class to be all the other classes. Formally, two classes are equivalent if they have the same answer to the question, “Have I completed this class successfully?”

[原题](dm-9-5.md#b121)

<a id="b7"></a>

<strong>8.</strong> Recall ([Definition 1](dm-2-5.md#b5) in [Section 2.5](dm-2-5.md)) that two sets have the same cardinality if there is a bijection (one-to-one and onto function) from one set to the other. We must show that R is reflexive, symmetric, and transitive. Every set has the same cardinality as itself because of the identity function. If f is a bijection from S to T, then f<sup>−1</sup> is a bijection from T to S, so R is symmetric. Finally, if f is a bijection from S to T and g is a bijection from T to U, then g ◦ f is a bijection from T to U, so R is transitive (see [Exercise 33](dm-2-3.md#b310) in [Section 2.3](dm-2-3.md)).

[原题](dm-9-5.md#b123)

<a id="b8"></a>

The equivalence class of {1, 2, 3} is the set of all three-element sets of real numbers, including such sets as {4, 25, 1948} and $\{e,\pi ,\sqrt 2\}$. Similarly, \[<strong>Z</strong>\] is the set of all infinite countable sets of real numbers (see [Section 2.5](dm-2-5.md)), such as the set of natural numbers, the set of rational numbers, and the set of the prime numbers, but not including the set {1, 2, 3} (it’s too small) or the set of all real numbers (it’s too big). See [Section 2.5](dm-2-5.md) for more on countable sets.

<a id="b9"></a>

<strong>10.</strong> The function that sends each x ∈ A to its equivalence class \[x\] is obviously such a function.

[原题](dm-9-5.md#b127)

<a id="b10"></a>

<strong>12.</strong> This follows from Exercise 9, where f is the function that takes a bit string of length n ≥ 3 to its last n − 3 bits.

[原题](dm-9-5.md#b129)

<a id="b11"></a>

<strong>14.</strong> This follows from Exercise 9, where f is the function that takes a string of uppercase and lowercase English letters and changes all the lower case letters to their uppercase equivalents (and leaves the uppercase letters unchanged).

[原题](dm-9-5.md#b131)

<a id="b12"></a>

<strong>16.</strong> This follows from Exercise 9, where f is the function from the set of pairs of positive integers to the set of positive rational numbers that takes (a, b) to a/b, since clearly ad = bc if and only if a/b = c/d.

[原题](dm-9-5.md#b133)

<a id="b13"></a>

If we want an explicit proof, we can argue as follows. For reflexivity, ((a, b), (a, b)) ∈ R because a·b = b·a. If ((a, b), (c, d)) ∈ R then ad = bc, which also means that cb = da, so ((c, d), (a, b)) ∈ R; this tells us that R is symmetric. Finally, if ((a, b), (c, d)) ∈ R and ((c, d), (e, f)) ∈ R then ad = bc and cf = de. Multiplying these equations gives $acdf=bcde$, and since all these numbers are nonzero, we have af = be, so ((a, b), (e, f)) ∈ R; this tells us that R is transitive.

<a id="b14"></a>

<strong>18. a)</strong> This follows from Exercise 9, where the function f from the set of polynomials to the set of polynomials is the operator that takes the derivative n times—i.e., f of a function g is the function g<sup>(n)</sup>. The best way to think about this is that any relation defined by a statement of the form “a and b are equivalent if they have the same whatever” is an equivalence relation. Here “whatever” is “n<sup>th</sup> derivative”; in the general situation of Exercise 9, “whatever” is “function value under f.”

[原题](dm-9-5.md#b137)

<a id="b15"></a>

<strong>b)</strong> The third derivative of x<sup>4</sup> is 24x. Since the third derivative of a polynomial of degree 2 or less is 0, the polynomials of the form x<sup>4</sup> + ax<sup>2</sup> + bx + c have the same third derivative. Thus these are the functions in the same equivalence class as f.

<a id="b16"></a>

<strong>20.</strong> This follows from Exercise 9, where the function f from the set of people to the set of web-traversing behaviors starting at the given particular web page takes the person to the behavior that person exhibited.

[原题](dm-9-5.md#b141)

<a id="b17"></a>

<strong>22.</strong> We need to observe whether the relation is reflexive (there is a loop at each vertex), symmetric (every edge that appears is accompanied by its antiparallel mate—an edge involving the same two vertices but pointing in the opposite direction), and transitive (paths of length 2 are accompanied by the path of length 1—i.e., edge—between the same two vertices in the same direction). We see that this relation is an equivalence relation, satisfying all three properties. The equivalence classes are {a, d} and {b, c}.

[原题](dm-9-5.md#b145)

<a id="b18"></a>

<strong>24. a)</strong> This is not an equivalence relation, since it is not symmetric.

[原题](dm-9-5.md#b149)

<a id="b19"></a>

<strong>b)</strong> This is an equivalence relation; one equivalence class consists of the first and third elements, and the other consists of the second and fourth elements.

<a id="b20"></a>

<strong>c)</strong> This is an equivalence relation; one equivalence class consists of the first, second, and third elements, and the other consists of the fourth element.

<a id="b21"></a>

<strong>26.</strong> Only part (a) and part (c) are equivalence relations. In part (a) each element is in an equivalence class by itself. In part (c) the elements 1 and 2 are in one equivalence class, and 0 and 3 are each in their own equivalence class.

[原题](dm-9-5.md#b152)

<a id="b22"></a>

<strong>28.</strong> Only part (a) and part (d) are equivalence relations. In part (a) there is one equivalence class for each n ∈ <strong>Z</strong>, and it contains all those functions whose value at 1 is n. In part (d) there really is no good way to describe the equivalence classes. For one thing, the set of equivalence classes is uncountable. For each function f : <strong>Z</strong> → <strong>Z</strong>, there is the equivalence class consisting of all those functions g for which there is a constant C such that g(n) = f(n) + C for all n ∈ <strong>Z</strong>.

[原题](dm-9-5.md#b154)

<a id="b23"></a>

<strong>30. a)</strong> all the strings whose first three bits are 010 <strong>b)</strong> all the strings whose first three bits are 101

[原题](dm-9-5.md#b156)

<a id="b24"></a>

<strong>c)</strong> all the strings whose first three bits are 111 <strong>d)</strong> all the strings whose first three bits are 010

<a id="b25"></a>

<strong>32.</strong> Since two bit strings are related if and only if they agree in their first and third bits, the equivalence class of a bit string xyzt, where x, y, and z are bits and t is a bit string, is the set of all bit strings of the form xy<sup>′</sup>zt<sup>′</sup>, where y<sup>′</sup> is any bit and t<sup>′</sup> is any bit string.

[原题](dm-9-5.md#b162)

<a id="b26"></a>

<strong>a)</strong> the set of all bit strings that start 010 or 000

<a id="b27"></a>

<strong>b)</strong> the set of all bit strings that start 101 or 111

<a id="b28"></a>

<strong>c)</strong> the set of all bit strings that start 101 or 111

<a id="b29"></a>

<strong>d)</strong> the set of all bit strings that start 000 or 010

<a id="b30"></a>

<strong>34. a)</strong> Since this string has length less than 5, its equivalence class consists only of itself.

[原题](dm-9-5.md#b164)

<a id="b31"></a>

<strong>b)</strong> This is similar to part (a): $[1011]_{R_5}=\{1011\}$.

<a id="b32"></a>

<strong>c)</strong> Since this string has length 5, its equivalence class consists of all strings that start 11111.

<a id="b33"></a>

<strong>d)</strong> This is similar to part (c): $[01010101]_{R_5}=\{01010s\mid s$ is any bit string }.

<a id="b34"></a>

<strong>36.</strong> In each case, the equivalence class of 4 is the set of all integers congruent to 4, modulo m.

[原题](dm-9-5.md#b170)

<a id="b35"></a>

<strong>a)</strong>

$$
\{ 4 + 2n | n \in \mathbf{Z} \} = \{ . . . , -2, 0, 2, 4, . . .\}
$$

<strong>b)</strong>

$$
\{ 4 + 3n | n \in \mathbf{Z} \} = \{ . . . , -2, 1, 4, 7, . . .\}
$$

<a id="b36"></a>

<strong>c)</strong>

$$
\{ 4 + 6n | n \in \mathbf{Z} \} = \{ . . . , -2, 4, 10, 16, . . .\}
$$

<strong>d)</strong>

$$
\{ 4 + 8n | n \in \mathbf{Z} \} = \{ . . . , -4, 4, 12, 20, . . .\}
$$

<a id="b37"></a>

<strong>38.</strong> In each case we need to allow all strings that agree with the given string if we ignore the case in which the letters occur.

[原题](dm-9-5.md#b176)

<a id="b38"></a>

<strong>a)</strong> {<em>NO</em>, <em>No</em>, <em>nO</em>, <em>no</em>}

<a id="b39"></a>

<strong>b)</strong> {<em>YES</em>, <em>YEs</em>, <em>YeS</em>, <em>Yes</em>, <em>yES</em>, <em>yEs</em>, <em>yeS</em>, <em>yes</em>}

<a id="b40"></a>

<strong>c)</strong> {<em>HELP</em>, <em>HELp</em>, <em>HElP</em>, <em>HElp</em>, <em>HeLP</em>, <em>HeLp</em>, <em>HelP</em>, <em>Help</em>, <em>hELP</em>, <em>hELp</em>, <em>hElP</em>, <em>hElp</em>, <em>heLP</em>, <em>heLp</em>, <em>helP</em>, <em>help</em>}

<a id="b41"></a>

<strong>40. a)</strong> By our observation in the solution to Exercise 16, the equivalence class of (1, 2) is the set of all pairs (a, b) such that the fraction a/b equals 1/2.

[原题](dm-9-5.md#b182)

<a id="b42"></a>

<strong>b)</strong> Again by our observation, the equivalence classes are the positive rational numbers. (Indeed, this is the way one can rigorously define what a rational number is, and this is why fractions are so difficult for children to understand.)

<a id="b43"></a>

<strong>42. a)</strong> This is a partition, since it satisfies the definition.

[原题](dm-9-5.md#b189)

<a id="b44"></a>

<strong>b)</strong> This is not a partition, since the subsets are not disjoint.

<a id="b45"></a>

<strong>c)</strong> This is a partition, since it satisfies the definition.

<a id="b46"></a>

<strong>d)</strong> This is not a partition, since the union of the subsets leaves out 0.

<a id="b47"></a>

<strong>44. a)</strong> This is clearly a partition. <strong>b)</strong> This is not a partition, since 0 is in neither set.

[原题](dm-9-5.md#b200)

<a id="b48"></a>

<strong>c)</strong> This is a partition by the division algorithm.

<a id="b49"></a>

<strong>d)</strong> This is a partition, since the second set mentioned is the set of all number between −100 and 100, inclusive.

<a id="b50"></a>

<strong>e)</strong> The first two sets are not disjoint (4 is in both), so this is not a partition.

<a id="b51"></a>

<strong>46. a)</strong> This is a partition, since it satisfies the definition.

[原题](dm-9-5.md#b213)

<a id="b52"></a>

<strong>b)</strong> This is a partition, since it satisfies the definition.

<a id="b53"></a>

<strong>c)</strong> This is not a partition, since the intervals are not disjoint (they share endpoints).

<a id="b54"></a>

<strong>d)</strong> This is not a partition, since the union of the subsets leaves out the integers.

<a id="b55"></a>

<strong>e)</strong> This is a partition, since it satisfies the definition.

<a id="b56"></a>

<strong>f)</strong> This is a partition, since it satisfies the definition. Each equivalence class consists of all real numbers with a fixed fractional part.

<a id="b57"></a>

<strong>48.</strong> In each case, we need to list all the pairs we can where both coordinates are chosen from the same subset. We should proceed in an organized fashion, listing all the pairs corresponding to each part of the partition.

[原题](dm-9-5.md#b225)

<a id="b58"></a>

<strong>a)</strong>

$$
\{ (a, a), (a, b), (b, a), (b, b), (c, c), (c, d), (d, c), (d, d), (e, e), (e, f), (e, g), (f, e), (f, f), (f, g), (g, e), (g, f), (g, g)\}
$$

<a id="b59"></a>

<strong>b)</strong>

$$
\{ (a, a), (b, b), (c, c), (c, d), (d, c), (d, d), (e, e), (e, f), (f, e), (f, f), (g, g)\}
$$

<a id="b60"></a>

<strong>c)</strong>

$$
\{ (a, a), (a, b), (a, c), (a, d), (b, a), (b, b), (b, c), (b, d), (c, a), (c, b), (c, c), (c, d), (d, a), (d, b), (d, c), (d, d), (e, e), (e, f), (e, g), (f, e), (f, f), (f, g), (g, e), (g, f), (g, g)\}
$$

<a id="b61"></a>

<strong>d)</strong>

$$
\{ (a, a), (a, c), (a, e), (a, g), (c, a), (c, c), (c, e), (c, g), (e, a), (e, c), (e, e), (e, g), (g, a), (g, c), (g, e), (g, g), (b, b), (b, d), (d, b), (d, d), (f, f)\}
$$

<a id="b62"></a>

<strong>50.</strong> We need to show that every equivalence class consisting of people living in the same county (or parish) and same state is contained in an equivalence class of all people living in the same state. This is clear. The equivalence class of all people living in county c in state s is a subset of the set of people living in state s.

[原题](dm-9-5.md#b232)

<a id="b63"></a>

<strong>52.</strong> We are asked to show that every equivalence class for R<sub>4</sub> is a subset of some equivalence class for R<sub>3</sub>. Let $[y]_{R_4}$ be an arbitrary equivalence class for R<sub>4</sub>. We claim that $[y]_{R_4}\subseteq [y]_{R_3}$; proving this claim finishes the proof. To show that one set is a subset of another set, we choose an arbitrary bit string x in the first set and show that it is also an element of the second set. In this case since $y\in [x]_{R_4}$, we know that y is equivalent to x under R<sub>4</sub>, that is, that either y = x or y and x are each at least 4 bits long and agree on their first 4 bits. Because strings that are at least 4 bits long and agree on their first 4 bits perforce are at least 3 bits long and agree on their first 3 bits, we know that either y = x or y and x are each at least 3 bits long and agree on their first 3 bits. This means that y is equivalent to x under R<sub>3</sub>, that is, that $y\in [x]_{R_3}$.

[原题](dm-9-5.md#b235)

<a id="b64"></a>

<strong>54.</strong> First, suppose that R<sub>1</sub> ⊆ R<sub>2</sub>. We must show that P<sub>1</sub> is a refinement of P<sub>2</sub>. Let $[a]_{R_1}$ be an equivalence class in P<sub>1</sub>. We must show that $[a]_{R_1}$ is contained in an equivalence class in P<sub>2</sub>. In fact, we will show that $[a]_{R_1}\subseteq [a]_{R_2}$. To this end, let $b\in [a]_{R_1}$. Then (a, b) ∈ R<sub>1</sub> ⊆ R<sub>2</sub>. Therefore $b\in [a]_{R_2}$, as desired.

[原题](dm-9-5.md#b237)

<a id="b65"></a>

Conversely, suppose that P<sub>1</sub> is a refinement of P<sub>2</sub>. Since $a\in [a]_{R_2}$, the definition of “refinement” forces $[a]_{R_1}\subseteq [a]_{R_2}$ for all a ∈ A. This means that for all b ∈ A we have (a, b) ∈ R<sub>1</sub> → (a, b) ∈ R<sub>2</sub>; in other words, R<sub>1</sub> ⊆ R<sub>2</sub>.

<a id="b66"></a>

<strong>56. a)</strong> This need not be an equivalence relation, since it need not be transitive.

[原题](dm-9-5.md#b239)

<a id="b67"></a>

<strong>b)</strong> Since the intersection of reflexive, symmetric, and transitive relations also have these properties (see [Section 9.1](dm-9-1.md)), the intersection of equivalence relations is an equivalence relation.

<a id="b68"></a>

<strong>c)</strong> This will never be an equivalence relation on a nonempty set, since it is not reflexive.

<a id="b69"></a>

<strong>58.</strong> This exercise is very similar to Exercise 59, and the reader should look at the solution there for details.

[原题](dm-9-5.md#b246)

<a id="b70"></a>

<strong>a)</strong> As in Exercise 59, the motions of the bracelet form a dihedral group, in this case consisting of six motions: rotations of 0<sup>o</sup>, 120<sup>o</sup>, and 240<sup>o</sup>, and three reflections, each keeping one bead fixed and interchanging the other two. The composition of any two of these operations is again one of these operations. The 0<sup>o</sup> rotation plays the role of the identity, which says that the relation is reflexive. Each operation has an inverse (reflections are their own inverses, the 0<sup>o</sup> rotation is its own inverse, and the 120<sup>o</sup> and 240<sup>o</sup> rotations are inverses of each other); this proves symmetry. And transitivity follows from the group table.

<a id="b71"></a>

<strong>b)</strong> The equivalence classes are the indistinguishable bracelets. If we denote a bracelet by the colors of its beads, then these classes can be described as RRR, WWW, BBB, RRW, RRB, WWR, WWB, BBR, BBW, and RWB. Note that once we specify the colors, then every two bracelets with those colors are equivalent. This would not be the case if there were four or more beads, however. For example, in a 4-bead bracelet with two reds and two whites, the bracelet in which the red beads are adjacent is not equivalent to the one in which they are not.

<a id="b72"></a>

<strong>60. a)</strong> In [Exercise 31](dm-3-2.md#b248) of [Section 3.2](dm-3-2.md), we showed that f(x) is Θ(g(x)) if and only if f(x) is O(g(x)) and g(x) is O(f(x)). To show that R is reflexive, we need to show that f(x) is O(f(x)), which is clear by taking C = 1 and k = 1 in the definition. Symmetry is immediate from the definition, since if f(x) is O(g(x)) and g(x) is O(f(x)), then g(x) is O(f(x)) and f(x) is O(g(x)). Finally, transitivity follows immediately from the transitiveity of the “is big-<em>O</em> of” relation, which was proved in [Exercise 17](dm-3-2.md#b220) of [Section 3.2](dm-3-2.md).

[原题](dm-9-5.md#b254)

<a id="b73"></a>

<strong>b)</strong> This is the class of all functions that asymptotically (i.e., as n → ∞) grow just as fast as a multiple of f(n) = n<sup>2</sup>. So, for example, functions such as g(n) = 5n<sup>2</sup> + log n, or g(n) = (n<sup>3</sup> −17)/(100n + 10<sup>10</sup>) belong to this class, but g(n) = n<sup>2.01</sup> does not (it grows too fast), and g(n) = n<sup>2</sup>/ log n does not (it grows too slowly). Another way to express this class is to say that it is the set of all functions g such that there exist constants positive C<sub>1</sub> and C<sub>2</sub> such that the ratio f(n)/g(n) always lies between C<sub>1</sub> and C<sub>2</sub>.

<a id="b74"></a>

<strong>62.</strong> We will count partitions instead, since equivalence relations are in one-to-one correspondence with partitions. Without loss of generality let the set be {1, 2, 3, 4}. There is 1 partition in which all the elements are in the same set, namely {{1, 2, 3, 4}}. There are 4 partitions in which the sizes of the sets are 1 and 3, namely {{1}, {2, 3, 4}} and three more like it. There are 3 partitions in which the sizes of the sets are 2 and 2, namely {{1, 2}, {3, 4}} and two more like it. There are 6 partitions in which the sizes of the sets are 2, 1, and 1, namely {{1, 2}, {3}, {4}} and five more like it. Finally, there is 1 partition in which all the elements are in separate sets. This gives a total of 15. To actually list the 15 relations would be tedious.

[原题](dm-9-5.md#b257)

<a id="b75"></a>

<strong>64.</strong> No. Here is a counterexample. Start with {(1, 2), (3, 2)} on the set {1, 2, 3}. Its transitive closure is itself. The reflexive closure of that is {(1, 1), (1, 2), (2, 2), (3, 2), (3, 3)}. The symmetric closure of that is {(1, 1), (1, 2), (2, 1), (2, 2), (2, 3), (3, 2), (3, 3)}. The result is not transitive; for example, (1, 3) is missing. Therefore this is not an equivalence relation.

[原题](dm-9-5.md#b259)

<a id="b76"></a>

<strong>66.</strong> We end up with the original partition P.

[原题](dm-9-5.md#b261)

<a id="b77"></a>

<strong>68.</strong> We will develop this recurrence relation in the context of partitions of the set {1, 2, . . . , n}. Note that p(0) = 1, since there is only one way to partition the empty set (namely, into the empty collection of subsets). For warm-up, we also note that p(1) = 1, since {{1}} is the only partition of {1}; that p(2) = 2, since we can partition {1, 2} either as {{1, 2}} or as {{1}, {2}}; and that p(3) = 5, since there are the following partitions: {{1, 2, 3}}, {{1, 2}, {3}}, {{1, 3}, {2}}, {{2, 3}, {1}}, {{1}, {2}, {3}}. Now to partition {1, 2, . . . , n}, we first decide how many other elements of this set will go into the same subset as n goes into. Call this number j, and note that j can take any value from 0 through n − 1. Once we have determined j, we can specify the partition by deciding on the subset of j elements from {1, 2, . . . , n − 1} that will go into the same subset as n (and this can be done in C(n − 1, j) ways), and then we need to decide how to partition the remaining n − 1 − j elements (and this can be done in p(n − j − 1) ways). The given recurrence relation now follows.

[原题](dm-9-5.md#b263)
