# 2.2 Set Operations

原版第 4–9 页 · [中文](../zh/dm-sup-2-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> A ∩ B <strong>b)</strong> A ∩ B̅, which is the same as A − B <strong>c)</strong> A ∪ B <strong>d)</strong> A̅ ∪ B̅

[原题](dm-2-2.md#b173)

<a id="b1"></a>

<strong>4.</strong> Note that A ⊆ B.

[原题](dm-2-2.md#b183)

<a id="b2"></a>

<strong>a)</strong>

$$
\{ a, b, c, d, e, f, g, h\} = B
$$

<strong>b)</strong>

$$
\{ a, b, c, d, e\} = A
$$

<a id="b3"></a>

<strong>c)</strong> There are no elements in A that are not in B, so the answer is ∅. <strong>d)</strong> {f, g, h}

<a id="b4"></a>

<strong>6. a)</strong>

$$
A \cup \emptyset = \{ x | x \in A \lor x \in \emptyset \} = \{ x | x \in A \lor \mathbf{F} \} = \{ x | x \in A \} = A
$$

[原题](dm-2-2.md#b190)

<a id="b5"></a>

<strong>b)</strong>

$$
A \cap U = \{ x | x \in A \land x \in U \} = \{ x | x \in A \land \mathbf{T} \} = \{ x | x \in A \} = A
$$

<a id="b6"></a>

<strong>8. a)</strong>

$$
A \cup A = \{ x | x \in A \lor x \in A \} = \{ x | x \in A \} = A
$$

[原题](dm-2-2.md#b196)

<a id="b7"></a>

<strong>b)</strong>

$$
A \cap A = \{ x | x \in A \land x \in A \} = \{ x | x \in A \} = A
$$

<a id="b8"></a>

<strong>10. a)</strong>

$$
A - \emptyset = \{ x | x \in A \land x \notin \emptyset \} = \{ x | x \in A \land \mathbf{T} \} = \{ x | x \in A \} = A
$$

[原题](dm-2-2.md#b202)

<a id="b9"></a>

<strong>b)</strong>

$$
\emptyset - A = \{ x | x \in \emptyset \land x \notin A \} = \{ x | \mathbf{F} \land x \notin A \} = \{ x | \mathbf{F} \} = \emptyset
$$

<a id="b10"></a>

<strong>12.</strong> We will show that these two sets are equal by showing that each is a subset of the other. Suppose x ∈ A ∪ (A ∩ B). Then x ∈ A or x ∈ A ∩ B by the definition of union. In the former case, we have x ∈ A, and in the latter case we have x ∈ A and x ∈ B by the definition of intersection; thus in any event, x ∈ A, so we have proved that the left-hand side is a subset of the right-hand side. Conversely, let x ∈ A. Then by the definition of union, x ∈ A ∪ (A ∩ B) as well. Thus we have shown that the right-hand side is a subset of the left-hand side.

[原题](dm-2-2.md#b208)

<a id="b11"></a>

<strong>14.</strong> Since A = (A − B) ∪ (A ∩ B), we conclude that A = {1, 5, 7, 8} ∪ {3, 6, 9} = {1, 3, 5, 6, 7, 8, 9}. Similarly B = (B − A) ∪ (A ∩ B) = {2, 10} ∪ {3, 6, 9} = {2, 3, 6, 9, 10}.

[原题](dm-2-2.md#b210)

<a id="b12"></a>

<strong>16. a)</strong> If x is in A ∩ B, then perforce it is in A (by definition of intersection).

[原题](dm-2-2.md#b214)

<a id="b13"></a>

<strong>b)</strong> If x is in A, then perforce it is in A ∪ B (by definition of union).

<a id="b14"></a>

<strong>c)</strong> If x is in A − B, then perforce it is in A (by definition of difference).

<a id="b15"></a>

<strong>d)</strong> If x ∈ A then x ∉ B − A. Therefore there can be no elements in A ∩ (B − A), so A ∩ (B − A) = ∅.

<a id="b16"></a>

<strong>e)</strong> The left-hand side consists precisely of those things that are either elements of A or else elements of B but not A, in other words, things that are elements of either A or B (or, of course, both). This is precisely the definition of the right-hand side.

<a id="b17"></a>

<strong>18.</strong>

[原题](dm-2-2.md#b221)

<a id="b18"></a>

![Diagram · 2.2 Set Operations · p. 4](../../assets/dm-sup/06-004-012.svg)

<a id="b19"></a>

<strong>20. a)</strong> Suppose that x ∈ A ∪ B. Then either x ∈ A or x ∈ B. In either case, certainly x ∈ A ∪ B ∪ C. This establishes the desired inclusion.

[原题](dm-2-2.md#b227)

<a id="b20"></a>

<strong>b)</strong> Suppose that x ∈ A ∩ B ∩ C. Then x is in all three of these sets. In particular, it is in both A and B and therefore in A ∩ B, as desired.

<a id="b21"></a>

<strong>c)</strong> Suppose that x ∈ (A − B) − C. Then x is in A − B but not in C. Since x ∈ A − B, we know that x ∈ A (we also know that x ∉ B, but that won’t be used here). Since we have established that x ∈ A but x ∉ C, we have proved that x ∈ A − C.

<a id="b22"></a>

<strong>d)</strong> To show that the set given on the left-hand side is empty, it suffices to assume that x is some element in that set and derive a contradiction, thereby showing that no such x exists. So suppose that x ∈ (A−C)∩(C −B). Then x ∈ A − C and x ∈ C − B. The first of these statements implies by definition that x ∉ C, while the second implies that x ∈ C. This is impossible, so our proof by contradiction is complete.

<a id="b23"></a>

<strong>e)</strong> To establish the equality, we need to prove inclusion in both directions. To prove that (B −A)∪(C −A) ⊆ (B ∪ C) − A, suppose that x ∈ (B − A) ∪ (C − A). Then either x ∈ (B − A) or x ∈ (C − A). Without loss of generality, assume the former (the proof in the latter case is exactly parallel.) Then x ∈ B and x ∉ A. From the first of these assertions, it follows that x ∈ B ∪C. Thus we can conclude that x ∈ (B ∪C)−A, as desired. For the converse, that is, to show that (B ∪ C) − A ⊆ (B − A) ∪ (C − A), suppose that x ∈ (B ∪ C) − A. This means that x ∈ (B ∪ C) and x ∉ A. The first of these assertions tells us that either x ∈ B or x ∈ C. Thus either x ∈ B − A or x ∈ C − A. In either case, x ∈ (B − A) ∪ (C − A). (An alternative proof could be given by using Venn diagrams, showing that both sides represent the same region.)

<a id="b24"></a>

<strong>22. a)</strong> It is always the case that B ⊆ A ∪ B, so it remains to show that A ∪ B ⊆ B. But this is clear because if x ∈ A ∪ B, then either x ∈ A, in which case x ∈ B (because we are given A ⊆ B) or x ∈ B; in either case x ∈ B.

[原题](dm-2-2.md#b236)

<a id="b25"></a>

<strong>b)</strong> It is always the case that A ∩ B ⊆ A, so it remains to show that A ⊆ A ∩ B. But this is clear because if x ∈ A, then x ∈ B as well (because we are given A ⊆ B), so x ∈ A ∩ B.

<a id="b26"></a>

<strong>24.</strong> First we show that every element of the left-hand side must be in the right-hand side as well. If x ∈ A∩(B∩C), then x must be in A and also in B ∩ C. Hence x must be in A and also in B and in C. Since x is in both A and B, we conclude that x ∈ A∩B. This, together with the fact that x ∈ C tells us that x ∈ (A∩B)∩C, as desired. The argument in the other direction (if x ∈ (A ∩ B) ∩ C then x must be in A ∩ (B ∩ C)) is nearly identical.

[原题](dm-2-2.md#b240)

<a id="b27"></a>

<strong>26.</strong> First suppose x is in the left-hand side. Then x must be in A but in neither B nor C. Thus x ∈ A − C, but x ∉ B − C, so x is in the right-hand side. Next suppose that x is in the right-hand side. Thus x must be in A − C and not in B − C. The first of these implies that x ∈ A and x ∉ C. But now it must also be the case that x ∉ B, since otherwise we would have x ∈ B − C. Thus we have shown that x is in A but in neither B nor C, which implies that x is in the left-hand side.

[原题](dm-2-2.md#b242)

<a id="b28"></a>

<strong>28.</strong> The set is shaded in each case.

[原题](dm-2-2.md#b248)

<a id="b29"></a>

![Diagram · 2.2 Set Operations · p. 5](../../assets/dm-sup/06-005-009.svg)

<a id="b30"></a>

<strong>30.</strong> Here is a Venn diagram that can be used for four sets. Notice that sets A and B are not convex in this picture. We have shaded set A. Notice that each of the 16 different combinations are represented by a region.

[原题](dm-2-2.md#b256)

<a id="b31"></a>

![Diagram · 2.2 Set Operations · p. 6](../../assets/dm-sup/06-006-001.svg)

<a id="b32"></a>

We can now shade in the appropriate regions for each of the expressions in this exercise.

<a id="b33"></a>

![Diagram · 2.2 Set Operations · p. 6](../../assets/dm-sup/06-006-002.svg)

<a id="b34"></a>

<strong>c)</strong>

<a id="b35"></a>

![Diagram · 2.2 Set Operations · p. 6](../../assets/dm-sup/06-006-003.svg)

<a id="b36"></a>

<strong>32. a)</strong> We cannot conclude that A = B. For instance, if A and B are both subsets of C, then this equation will always hold, and A need not equal B.

[原题](dm-2-2.md#b266)

<a id="b37"></a>

<strong>b)</strong> We cannot conclude that A = B; let C = ∅, for example.

<a id="b38"></a>

<strong>c)</strong> By putting the two conditions together, we <em>can</em> now conclude that A = B. By symmetry, it suffices to prove that A ⊆ B. Suppose that x ∈ A. There are two cases. If x ∈ C, then x ∈ A ∩ C = B ∩ C, which forces x ∈ B. On the other hand, if x ∉ C, then because x ∈ A ∪ C = B ∪ C, we must have x ∈ B.

<a id="b39"></a>

<strong>34.</strong> By the given identity and the commutative, associative, and absorption laws,

[原题](dm-2-2.md#b271)

<a id="b40"></a>

$$
(A - B) \cap (B - C) \cap (A - C) = (A \cap \bar{B}) \cap (B \cap \bar{C}) \cap (A \cap \bar{C}) = A \cap (B \cap \bar{B}) \cap \bar{C}.
$$

<a id="b41"></a>

By the complement law, the term in parentheses is ∅, so by the domination law, the expression equals ∅.

<a id="b42"></a>

<strong>36. a)</strong> Let (x, y) ∈ A × (B ∪ C), which means that x ∈ A and y is an element of either B or C. Thus (x, y) ∈ A × B or (x, y) ∈ A × C, so by the definition of union, (x, y) ∈ (A × B) ∪ (A × C). Conversely let (x, y) ∈ (A × B) ∪ (A × C). Then either (x, y) ∈ A × B or (x, y) ∈ A × C. Thus x ∈ A, and either y ∈ B or y ∈ C. This implies that y ∈ B ∪ C, so (x, y) ∈ A × (B ∪ C).

[原题](dm-2-2.md#b273)

<a id="b43"></a>

<strong>b)</strong> Let (x, y) ∈ A × (B ∩ C), which means that x ∈ A and y is an element of both B and C. Thus (x, y) ∈ A×B and (x, y) ∈ A×C, so by the definition of intersection, (x, y) ∈ (A×B)∩(A×C). Conversely let (x, y) ∈ (A × B) ∩ (A × C). Then both (x, y) ∈ A × B and (x, y) ∈ A × C. Thus x ∈ A, and both y ∈ B and y ∈ C. This implies that y ∈ B ∩ C, so (x, y) ∈ A × (B ∩ C).

<a id="b44"></a>

<strong>38.</strong> This is the set of elements in exactly one of these sets, namely {2, 5}.

[原题](dm-2-2.md#b280)

<a id="b45"></a>

<strong>40.</strong> The figure is as shown; we shade that portion of A that is not in B and that portion of B that is not in A.

[原题](dm-2-2.md#b282)

<a id="b46"></a>

![Diagram · 2.2 Set Operations · p. 7](../../assets/dm-sup/06-007-001.svg)

<a id="b47"></a>

<strong>42.</strong> There are precisely two ways that an item can be in either A or B but not both. It can be in A but not B (which is equivalent to saying that it is in A − B), or it can be in B but not A (which is equivalent to saying that it is in B − A). Thus an element is in A ⊕ B if and only if it is in (A − B) ∪ (B − A).

[原题](dm-2-2.md#b284)

<a id="b48"></a>

<strong>44. a)</strong> This is clear from the symmetry (between A and B) in the definition of symmetric difference.

[原题](dm-2-2.md#b290)

<a id="b49"></a>

<strong>b)</strong> We prove two things. To show that A ⊆ (A ⊕ B) ⊕ B, suppose x ∈ A. If x ∈ B, then x ∉ A ⊕ B, so x is an element of the right-hand side. On the other hand if x ∉ B, then x ∈ A ⊕ B, so again x is in the right-hand side. Conversely, suppose x is an element of the right-hand side. There are two cases. If x ∉ B, then necessarily x ∈ A ⊕ B, whence x ∈ A. If x ∈ B, then necessarily x ∉ A ⊕ B, and the only way for that to happen (since x ∈ B) is for x to be in A.

<a id="b50"></a>

<strong>46.</strong> This is an identity; each side consists of those things that are in an odd number of the sets A, B, and C.

[原题](dm-2-2.md#b294)

<a id="b51"></a>

<strong>48.</strong> This is an identity; each side consists of those things that are in an odd number of the sets A, B, C, and D.

[原题](dm-2-2.md#b296)

<a id="b52"></a>

<strong>50.</strong> A finite set is a set with k elements for some natural number k. Suppose that A has n elements and B has m elements. Then the number of elements in A ∪ B is at most n + m (it might be less because A ∩ B might be nonempty). Therefore by definition, A ∪ B is finite.

[原题](dm-2-2.md#b298)

<a id="b53"></a>

<strong>52.</strong> To count the elements of A∪B ∪C we proceed as follows. First we count the elements in each of the sets and add. This certainly gives us all the elements in the union, but we have overcounted. Each element in A ∩ B, A ∩ C, and B ∩ C has been counted twice. Therefore we subtract the cardinalities of these intersections to make up for the overcount. Finally, we have compensated a bit too much, since the elements of A ∩ B ∩ C have now been counted three times and subtracted three times. We adjust by adding back the cardinality of A ∩ B ∩ C.

[原题](dm-2-2.md#b300)

<a id="b54"></a>

<strong>54.</strong> We note that these sets are increasing, that is, A<sub>1</sub> ⊆ A<sub>2</sub> ⊆ A<sub>3</sub> ⊆ · · ·. Therefore, the union of any collection of these sets is just the one with the largest subscript, and the intersection is just the one with the smallest subscript.

[原题](dm-2-2.md#b306)

<a id="b55"></a>

<strong>a)</strong>

$$
A_{n} = \{ . . . , -2, -1, 0, 1, . . . , n\}
$$

<strong>b)</strong>

$$
A_{1} = \{ . . . , -2, -1, 0, 1\}
$$

<a id="b56"></a>

<strong>56. a)</strong> As i increases, the sets get smaller: · · · ⊂ A<sub>3</sub> ⊂ A<sub>2</sub> ⊂ A<sub>1</sub>. All the sets are subsets of A<sub>1</sub>, which is the set of positive integers, <strong>Z</strong><sup>+</sup>. It follows that $\bigcup _{i=1}^\infty A_i=\mathbf{Z}^+$. Every positive integer is excluded from at least one of the sets (in fact from infinitely many), so $\bigcap _{i=1}^\infty A_i=\emptyset$.

[原题](dm-2-2.md#b312)

<a id="b57"></a>

<strong>b)</strong> All the sets are subsets of the set of natural numbers <strong>N</strong> (the nonnegative integers). The number 0 is in each of the sets, and every positive integer is in exactly one of the sets, so $\bigcup _{i=1}^\infty A_i=\mathbf{N}$ and $\bigcap _{i=1}^\infty A_i=\{0\}$.

<a id="b58"></a>

<strong>c)</strong> As i increases, the sets get larger: A<sub>1</sub> ⊂ A<sub>2</sub> ⊂ A<sub>3</sub> · · ·. All the sets are subsets of the set of positive real numbers <strong>R</strong><sup>+</sup>, and every positive real number is included eventually, so $\bigcup _{i=1}^\infty A_i=\mathbf{R}^+$. Because A<sub>1</sub> is a subset of each of the others, $\bigcap _{i=1}^\infty A_i=A_1=(0,1)$ (the interval of all real numbers between 0 and 1, exclusive).

<a id="b59"></a>

<strong>d)</strong> This time, as in part (a), the sets are getting smaller as i increases: · · · ⊂ A<sub>3</sub> ⊂ A<sub>2</sub> ⊂ A<sub>1</sub>. Because A<sub>1</sub> includes all the others, $\bigcup _{i=1}^\infty A_1=(1,\infty )$ (all real numbers greater than 1). Every number eventually gets excluded as i increases, so $\bigcap _{i=1}^\infty A_i=\emptyset$. Notice that ∞ is not a real number, so we cannot write $\bigcap _{i=1}^\infty A_i=\{\infty \}$.

> 校注　此处并集的被并集合印作 A₁。按下标 i 和本题其余各式，应写作 Aᵢ。由于 A₁ 包含所有这些集合，并集恰好等于 A₁。

<a id="b60"></a>

<strong>58. a)</strong> 00 1110 0000 <strong>b)</strong> 10 1001 0001 <strong>c)</strong> 01 1100 1110

[原题](dm-2-2.md#b322)

<a id="b61"></a>

<strong>60. a)</strong> No elements are included, so this is the empty set.

[原题](dm-2-2.md#b330)

<a id="b62"></a>

<strong>b)</strong> All elements are included, so this is the universal set.

<a id="b63"></a>

<strong>62.</strong> The bit string for the symmetric difference is obtained by taking the bitwise exclusive <em>OR</em> of the two bit strings for the two sets, since we want to include those elements that are in one set or the other but not both.

[原题](dm-2-2.md#b334)

<a id="b64"></a>

<strong>64.</strong> We can take the bitwise <em>OR</em> (for union) or <em>AND</em> (for intersection) of all the bit strings for these sets.

[原题](dm-2-2.md#b340)

<a id="b65"></a>

<strong>66.</strong> The successor set has one more element than the original set, namely the original set itself. Therefore the answer is n + 1.

[原题](dm-2-2.md#b347)

<a id="b66"></a>

<strong>68.</strong> Because these are ordinary sets and not multisets, every set in this exercise is just {a}. Thus (a), (b), (c), and (d) are all true by the idempotent laws, and (e) is false because {a} − {a} = ∅.

[原题](dm-2-2.md#b354)

<a id="b67"></a>

<strong>70. a)</strong> If the departments share the equipment, then the maximum number of each type is all that is required, so we want to take the union of the multisets, A ∪ B.

[原题](dm-2-2.md#b361)

<a id="b68"></a>

<strong>b)</strong> Both departments will use the minimum number of each type, so we want to take the intersection of the multisets, A ∩ B.

<a id="b69"></a>

<strong>c)</strong> This will be the difference B − A of the multisets.

<a id="b70"></a>

<strong>d)</strong> If no sharing is allowed, then the university needs to purchase a quantity of each type of equipment that is the sum of the quantities used by the departments; this is the sum of the multisets, A + B.

<a id="b71"></a>

<strong>72. a)</strong> This follows immediately from the idempotent laws: A ∩ A = A ∪ A = A.

[原题](dm-2-2.md#b372)

<a id="b72"></a>

<strong>b)</strong> This follows immediately from the commutative laws for intersection and union.

<a id="b73"></a>

<strong>c)</strong> The “if” part is part (a) of this exercise. Conversely, if A ≠ B, then A ∪ B must be a proper superset of A, so |A ∪ B| &gt; |A|, whereas |A ∩ B| ≤ |A|, so J(A, B) &lt; 1.

<a id="b74"></a>

<strong>d)</strong> These follow immediately from the fact that A ∩ B ⊆ A ∪ B, so |A ∩ B| ≤ |A ∪ B|.

<a id="b75"></a>

<strong>e)</strong> We begin with some preliminary observations and reminders. First, we assume throughout that all sets are finite. Second, note that for real numbers x, y, and z, with 0 &lt; x ≤ y and $z\ge 0,\ \frac{x}{y}\le \frac{x+z}{y+z}$ and $\frac{x}{y+z}\le \frac{x}{y}$.

<a id="b76"></a>

Third, recall that A ⊕ B denotes the symmetric difference of sets, which consists of the elements in A or in B, but not both. By Exercises 41 and 42, A ⊕ B = (A ∪ B) − (A ∩ B) = (A − B) ∪ (B − A). Note that the first equality implies that |A ⊕ B| = |A ∪ B| − |A ∩ B|.

<a id="b77"></a>

Fourth, by definition, $d_J(A,B)=1-\frac{|A\cap B|}{|A\cup B|}$. By writing the difference as a single fraction and applying the formula for the number of elements in the symmetric difference, we have that $d_J(A,B)=\frac{|A\oplus B|}{|A\cup B|}$.

<a id="b78"></a>

Fifth, we claim that B ⊆ (A ⊕ B) ∪ A. For any b ∈ B, consider two cases: either b ∈ A or b ∉ A. In the second case, we have b ∈ B−A ⊆ A⊕B. So in both cases, b ∈ (A⊕B)∪A. Consequently, |B| ≤ |A⊕B| + |A|.

<a id="b79"></a>

The final preliminary observation is that, for any finite sets A, B, and C , |A ⊕ C| ≤ |A ⊕ B| + |B ⊕ C|. To see this, we will show that A ⊕ C ⊆ (A ⊕ B) ∪ (B ⊕ C). Assume that x ∈ A ⊕ C. Without loss of generality, we may assume that x ∈ A − C. Consider the two cases that x ∈ B or x ∉ B. In the case that x ∈ B, since x ∉ C, we have x ∈ B − C and thus x ∈ B ⊕ C. In the other case, that x ∉ B, then since x ∈ A, we have x ∈ A − B and x ∈ A ⊕ B. So, in either case x ∈ (A ⊕ B) ∪ (B ⊕ C), and the set inclusion and inequality follow. Furthermore, note that the inequality |A ⊕ C| ≤ |A ⊕ B| + |B ⊕ C| implies that |A ⊕ B| + |B ⊕ C| − |A ⊕ C| ≥ 0. By changing variables, this also yields |B ⊕ C| + |C ⊕ ∅| − |B ⊕ ∅| ≥ 0, which is |B ⊕ C| + |C| − |B| ≥ 0. And similarly, |A ⊕ B| + |A| − |B| ≥ 0.

<a id="b80"></a>

Now we work to prove the main claim, that for sets A, B, and C , d<sub>J</sub>(A, C) ≤ d<sub>J</sub>(A, B) + d<sub>J</sub>(B, C).

<a id="b81"></a>

|   |   |
| --- | --- |
| $d_J(A,C)=\dfrac{\|A\oplus C\|}{\|A\cup C\|}$ |   |
| $=\dfrac{2\|A\oplus C\|}{2\|A\cup C\|}$ |   |
| $=\dfrac{2\|A\oplus C\|}{\|A\cup C\|+\|A\cup C\|}$ |   |
| $=\dfrac{2\|A\oplus C\|}{\|A\cup C\|+\|A\|+\|C\|-\|A\cap C\|}$ | by the inclusion-exclusion identity |
| $=\dfrac{2\|A\oplus C\|}{\|A\oplus C\|+\|A\|+\|C\|}$ | by the third observation above |
| $=\dfrac{\|A\oplus C\|+\|A\oplus C\|}{\|A\oplus C\|+\|A\|+\|C\|}$ |   |
| $\le\dfrac{\|A\oplus B\|+\|B\oplus C\|+\|A\oplus C\|}{\|A\oplus C\|+\|A\|+\|C\|}$ | by the final observation |
| $\le\dfrac{\|A\oplus B\|+\|B\oplus C\|+\|A\oplus C\|+(\|A\oplus B\|+\|B\oplus C\|-\|A\oplus C\|)}{\|A\oplus C\|+\|A\|+\|C\|+(\|A\oplus B\|+\|B\oplus C\|-\|A\oplus C\|)}$ | by the second and final observations |
| $=\dfrac{2\|A\oplus B\|+2\|B\oplus C\|}{\|A\|+\|C\|+\|A\oplus B\|+\|B\oplus C\|}$ |   |
| $=\dfrac{2\|A\oplus B\|}{\|A\|+\|C\|+\|A\oplus B\|+\|B\oplus C\|}+\dfrac{2\|B\oplus C\|}{\|A\|+\|C\|+\|A\oplus B\|+\|B\oplus C\|}$ |   |
| $=\dfrac{2\|A\oplus B\|}{\|A\|+\|B\|+\|A\oplus B\|+\|B\oplus C\|+\|C\|-\|B\|}$ |   |
| $\quad{}+\dfrac{2\|B\oplus C\|}{\|B\|+\|C\|+\|B\oplus C\|+\|A\oplus B\|+\|A\|-\|B\|}$ | adding \|B\| − \|B\| to both denominators and rearranging |
| $=\dfrac{2\|A\oplus B\|}{2\|A\cup B\|+\|B\oplus C\|+\|C\|-\|B\|}$ |   |
| $\quad{}+\dfrac{2\|B\oplus C\|}{2\|B\cup C\|+\|A\oplus B\|+\|A\|-\|B\|}$ | since \|A ⊕ B\| = \|A ∪ B\| − \|A ∩ B\| and \|A\| + \|B\| − \|A ∩ B\| = \|A ∪ B\| and similarly for B ⊕ C |
| $\le\dfrac{2\|A\oplus B\|}{2\|A\cup B\|}+\dfrac{2\|B\oplus C\|}{2\|B\cup C\|}$ | by the final observation and since $\frac{x}{y+z}\le \frac{x}{y}$ |
| = d<sub>J</sub>(A, B) + d<sub>J</sub>(B, C) |   |

<a id="b82"></a>

A more general approach to proving this result is via the Steinhaus transform, which is described on the webpage `https://mathoverflow.net/questions/18084/is-the-jaccard-distance-a-distance`.

<a id="b83"></a>

<strong>74.</strong> Taking the maximum for each person, we have S ∪ T = {0.6 Alice, 0.9 Brian, 0.4 Fred, 0.9 Oscar, 0.7 Rita}.

[原题](dm-2-2.md#b379)
