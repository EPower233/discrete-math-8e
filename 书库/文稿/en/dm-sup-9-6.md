# 9.6 Partial Orderings

原版第 20–25 页 · [中文](../zh/dm-sup-9-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> The question in each case is whether the relation is reflexive, antisymmetric, and transitive. Suppose the relation is called R.

[原题](dm-9-6.md#b152)

<a id="b1"></a>

<strong>a)</strong> This relation is not reflexive because 1 is not related to itself. Therefore R is not a partial ordering. The relation is antisymmetric, because the only way for a to be related to b is for a to equal b. Similarly, the relation is transitive, because if a is related to b, and b is related to c, then necessarily a = b = c ≠ 1 so a is related to c.

<a id="b2"></a>

<strong>b)</strong> This is a partial ordering, because it is reflexive and the pairs (2, 0) and (2, 3) will not introduce any violations of antisymmetry or transitivity.

<a id="b3"></a>

<strong>c)</strong> This is not a partial ordering, because it is not transitive: 3R 1 and 1R 2, but 3 is not related to 2. It is reflexive and the pairs (1, 2) and (3, 1) will not introduce any violations of antisymmetry.

<a id="b4"></a>

<strong>d)</strong> This is not a partial ordering, because it is not transitive: 1R 2 and 2R 0, but 1 is not related to 0. It is reflexive and the nonreflexive pairs will not introduce any violations of antisymmetry.

<a id="b5"></a>

<strong>e)</strong> The relation is clearly reflexive, but it is not antisymmetric (0R 1 and 1R 0, but 0 ≠ 1) and not transitive (2 R 0 and 0R 1, but 2 is not related to 1).

<a id="b6"></a>

<strong>4.</strong> The question in each case is whether the relation is reflexive, antisymmetric, and transitive.

[原题](dm-9-6.md#b163)

<a id="b7"></a>

<strong>a)</strong> Since there surely are unequal people of the same height (to whatever degree of precision heights are measured), this relation is not antisymmetric, so (S, R) cannot be a poset.

<a id="b8"></a>

<strong>b)</strong> Since nobody weighs more than herself, this relation is not reflexive, so (S, R) cannot be a poset.

<a id="b9"></a>

<strong>c)</strong> This is a poset. The equality clause in the definition of R guarantees that R is reflexive. To check antisymmetry and transitivity it suffices to consider unequal elements (these rules hold for equal elements trivially). If a is a descendant of b, then b cannot be a descendant of a (for one thing, a descendant needs to be born after any ancestor), so the relation is vacuously antisymmetric. If a is a descendant of b, and b is a descendant of c, then by the way “descendant” is defined, we know that a is a descendant of c; thus R is transitive.

<a id="b10"></a>

<strong>d)</strong> This relation is not reflexive, because anyone and himself have a common friend.

<a id="b11"></a>

<strong>6.</strong> The question in each case is whether the relation is reflexive, antisymmetric, and transitive.

[原题](dm-9-6.md#b173)

<a id="b12"></a>

<strong>a)</strong> The equality relation on any set satisfies all three conditions and is therefore a partial order. (It is the smallest partial order; reflexivity insures that every partial order contains at least all the pairs (a, a).)

<a id="b13"></a>

<strong>b)</strong> This is not a poset, since the relation is not reflexive, although it is antisymmetric and transitive. Any relation of this sort can be turned into a partial ordering by adding in all the pairs (a, a).

<a id="b14"></a>

<strong>c)</strong> This is a poset, very similar to Example 1.

<a id="b15"></a>

<strong>d)</strong> This is not a poset, since the relation is not reflexive, not antisymmetric, and not transitive (the absence of one of these properties would have been enough to give a negative answer).

<a id="b16"></a>

<strong>8. a)</strong> This relation is {(1, 1), (1, 3), (2, 1), (2, 2), (3, 3)}. It is clearly reflexive and antisymmetric. The only pairs that might present problems with transitivity are the nondiagonal pairs, (2, 1) and (1, 3). If the relation were to be transitive, then we would also need the pair (2, 3) in the relation. Since it is not there, the relation is not a partial order.

[原题](dm-9-6.md#b180)

<a id="b17"></a>

<strong>b)</strong> Reasoning as in part (a), we see that this relation is a partial order, since the pair (3, 1) can cause no problem with transitivity.

<a id="b18"></a>

<strong>c)</strong> A little trial and error shows that this relation is not transitive ((1, 3) and (3, 4) are present, but not (1, 4)) and therefore not a partial order.

<a id="b19"></a>

<strong>10.</strong> This relation is not transitive (there is no arrow from c to b), so it is not a partial order.

[原题](dm-9-6.md#b185)

<a id="b20"></a>

<strong>12.</strong> This follows immediately from the definition. Clearly R<sup>−1</sup> is reflexive if R is. For antisymmetry, suppose that (a, b) ∈ R<sup>−1</sup> and a ≠ b. Then (b, a) ∈ R, so (a, b) ∉ R, whence (b, a) ∉ R<sup>−1</sup>. Finally, if (a, b) ∈ R<sup>−1</sup> and (b, c) ∈ R<sup>−1</sup>, then (b, a) ∈ R and (c, b) ∈ R, so (c, a) ∈ R (since R is transitive), and therefore (a, c) ∈ R<sup>−1</sup>; thus R<sup>−1</sup> is transitive.

[原题](dm-9-6.md#b189)

<a id="b21"></a>

<strong>14. a)</strong> These are comparable, since 5 | 15.

[原题](dm-9-6.md#b195)

<a id="b22"></a>

<strong>b)</strong> These are not comparable since neither divides the other.

<a id="b23"></a>

<strong>c)</strong> These are comparable, since 8 | 16.

<a id="b24"></a>

<strong>d)</strong> These are comparable, since 7 | 7.

<a id="b25"></a>

<strong>16. a)</strong> We need either a number less than 2 in the first coordinate, or a 2 in the first coordinate and a number less than 3 in the second coordinate. Therefore the answer is (1, 1), (1, 2), (1, 3), (1, 4), (2, 1), and (2, 2).

[原题](dm-9-6.md#b203)

<a id="b26"></a>

<strong>b)</strong> We need either a number greater than 3 in the first coordinate, or a 3 in the first coordinate and a number greater than 1 in the second coordinate. Therefore the answer is (4, 1), (4, 2), (4, 3), (4, 4), (3, 2), (3, 3), and (3, 4).

<a id="b27"></a>

<strong>c)</strong> The Hasse diagram is a straight line with 16 points on it, since this is a total order. The pair (4, 4) is at the top, (4, 3) beneath it, (4, 2) beneath that, and so on, with (1, 1) at the bottom. To save space, we will not actually draw this picture.

<a id="b28"></a>

<strong>18. a)</strong> The string <em>quack</em> comes first, since it is an initial substring of <em>quacking</em>, which comes next (since the other three strings all begin <em>qui</em>, not <em>qua</em>). Similarly, these last three strings are in the order <em>quick</em>, <em>quicksand</em>, <em>quicksilver</em>.

[原题](dm-9-6.md#b211)

<a id="b29"></a>

<strong>b)</strong> The order is <em>open</em>, <em>opened</em>, <em>opener</em>, <em>opera</em>, <em>operand</em>.

<a id="b30"></a>

<strong>c)</strong> The order is <em>zero</em>, <em>zoo</em>, <em>zoological</em>, <em>zoology</em>, <em>zoom</em>.

<a id="b31"></a>

<strong>20.</strong> The Hasse diagram for this total order is a straight line, as shown, with 0 at the top (it is the “largest” element under the “is greater than or equal to” relation) and 5 at the bottom.

[原题](dm-9-6.md#b216)

<a id="b32"></a>

![Diagram · 9.6 Partial Orderings · p. 21](../../assets/dm-sup/13-021-004.svg)

<a id="b33"></a>

<strong>22.</strong> In each case we put a above b and draw a line between them if b | a but there is no element c other than a and b such that b | c and c | a.

[原题](dm-9-6.md#b218)

<a id="b34"></a>

<strong>a)</strong> Note that 1 divides all numbers, so the numbers on the second level from the bottom are the primes.

<a id="b35"></a>

![Diagram · 9.6 Partial Orderings · p. 21](../../assets/dm-sup/13-021-005.svg)

<a id="b36"></a>

<strong>b)</strong> In this case these numbers are pairwise relatively prime, so there are no lines in the Hasse diagram.

<a id="b37"></a>

![Diagram · 9.6 Partial Orderings · p. 21](../../assets/dm-sup/13-021-006.svg)

<a id="b38"></a>

<strong>c)</strong> Note that we can place the points as we wish, as long as a is above b when b | a.

<a id="b39"></a>

![Diagram · 9.6 Partial Orderings · p. 22](../../assets/dm-sup/13-022-001.svg)

<a id="b40"></a>

<strong>d)</strong> In this case these numbers each divide the next, so the Hasse diagram is a straight line.

<a id="b41"></a>

![Diagram · 9.6 Partial Orderings · p. 22](../../assets/dm-sup/13-022-002.svg)

<a id="b42"></a>

<strong>24.</strong> This picture is a four-dimensional cube. We draw the sets with k elements at level k: the empty set at level 0 (the bottom), the entire set at level 4 (the top).

[原题](dm-9-6.md#b228)

<a id="b43"></a>

![Diagram · 9.6 Partial Orderings · p. 22](../../assets/dm-sup/13-022-003.svg)

<a id="b44"></a>

<strong>26.</strong> The procedure is the same as in Exercise 25: {(a, a), (a, b), (a, c), (a, d), (a, e), (b, b), (b, d), (b, e), (c, c), (c, d), (d, d), (e, e)}

[原题](dm-9-6.md#b232)

<a id="b45"></a>

<strong>28.</strong> In this problem a ⪯ b when a | b. For (a, b) to be in the covering relation, we need a to be a proper divisor of b but we also must have no element in our set {1, 2, 3, 4, 6, 12} being a proper multiple of a and a proper divisor of b. For example, (2, 12) is not in the covering relation, since 2 | 6 and 6 | 12. With this understanding it is easy to list the pairs in the covering relation: (1, 2), (1, 3), (2, 4), (2, 6), (3, 6), (4, 12), and (6, 12).

[原题](dm-9-6.md#b236)

<a id="b46"></a>

<strong>30.</strong> This poset has 32 elements, consisting of all pairs (A, C) where A is one of 0, 1, 2, and 3 (here representing unclassified, confidential, secret, and top secret) and C is one of the eight subsets of {s, m, d} (where these letters represent spies, moles, and double agents). The following list gives the covering relation: (0, ∅) ≺ (0, {s}), (0, ∅) ≺ (0, {m}), (0, ∅) ≺ (0, {d}), (0, {s}) ≺ (0, {s, m}), (0, {s}) ≺ (0, {s, d}), (0, {m}) ≺ (0, {s, m}), (0, {m}) ≺ (0, {m, d}), (0, {d}) ≺ (0, {s, d}), (0, {d}) ≺ (0, {m, d}), (0, {s, m}) ≺ (0, {s, m, d}), (0, {s, d}) ≺ (0, {s, m, d}), (0, {m, d}) ≺ (0, {s, m, d}), and 36 more of this form with 0 replaced successively by 1, 2, and 3, together with 8 statements of each of the forms (0, C) ≺ (1, C), (1, C) ≺ (2, C), and (2, C) ≺ (3, C) where C ⊆ {s, m, d}. In all, the covering relation has 72 pairs.

[原题](dm-9-6.md#b238)

<a id="b47"></a>

<strong>32. a)</strong> The maximal elements are the ones with no other elements above them, namely l and m.

[原题](dm-9-6.md#b240)

<a id="b48"></a>

<strong>b)</strong> The minimal elements are the ones with no other elements below them, namely a, b, and c.

<a id="b49"></a>

<strong>c)</strong> There is no greatest element, since neither l nor m is greater than the other.

<a id="b50"></a>

<strong>d)</strong> There is no least element, since neither a nor b is less than the other.

<a id="b51"></a>

<strong>e)</strong> We need to find elements from which we can find downward paths to all of a, b, and c. It is clear that k, l, and m are the elements fitting this description.

<a id="b52"></a>

<strong>f)</strong> Since k is less than both l and m, it is the least upper bound of a, b, and c.

<a id="b53"></a>

<strong>g)</strong> No element is less than both f and h, so there are no lower bounds.

<a id="b54"></a>

<strong>h)</strong> Since there are no lower bounds, there can be no greatest lower bound.

<a id="b55"></a>

<strong>34.</strong> The reader should draw the Hasse diagram to aid in answering these questions.

[原题](dm-9-6.md#b259)

<a id="b56"></a>

<strong>a)</strong> Clearly the numbers 27, 48, 60, and 72 are maximal, since each divides no number in the list other than itself. All of the other numbers divide 72, however, so they are not maximal.

<a id="b57"></a>

<strong>b)</strong> Only 2 and 9 are minimal. Every other element is divisible by either 2 or 9.

<a id="b58"></a>

<strong>c)</strong> There is no greatest element, since, for example, there is no number in the set that both 60 and 72 divide.

<a id="b59"></a>

<strong>d)</strong> There is no least element, since there is no number in the set that divides both 2 and 9.

<a id="b60"></a>

<strong>e)</strong> We need to find numbers in the list that are multiples of both 2 and 9. Clearly 18, 36, and 72 are the numbers we are looking for.

<a id="b61"></a>

<strong>f)</strong> Of the numbers we found in the previous part, 18 satisfies the definition of the least upper bound, since it divides the other two upper bounds.

<a id="b62"></a>

<strong>g)</strong> We need to find numbers in the list that are divisors of both 60 and 72. Clearly 2, 4, 6, and 12 are the numbers we are looking for.

<a id="b63"></a>

<strong>h)</strong> Of the numbers we found in the previous part, 12 satisfies the definition of the greatest lower bound, since the other three lower bounds divide it.

<a id="b64"></a>

<strong>36. a)</strong> One example is the natural numbers under “is less than or equal to.” Here 1 is the (only) minimal element, and there are no maximal elements.

[原题](dm-9-6.md#b277)

<a id="b65"></a>

<strong>b)</strong> Dual to part (a), the answer is the natural numbers under “is greater than or equal to.”

<a id="b66"></a>

<strong>c)</strong> Combining the answers for the first two parts, we look at the set of integers under “is less than or equal to.” Clearly there are no maximal or minimal elements.

<a id="b67"></a>

<strong>38.</strong> Reflexivity is clear from the definition. To show antisymmetry, suppose that a<sub>1</sub> . . . a<sub>m</sub> &lt; b<sub>1</sub> . . . b<sub>n</sub>, and let t = min(m, n). This means that either a<sub>1</sub> . . . a<sub>t</sub> = b<sub>1</sub> . . . b<sub>t</sub> and m &lt; n, so that b<sub>1</sub> . . . b<sub>n</sub> ≮ a<sub>1</sub> . . . a<sub>m</sub>, or else a<sub>1</sub> . . . a<sub>t</sub> &lt; b<sub>1</sub> . . . b<sub>t</sub>, so that b<sub>1</sub> . . . b<sub>t</sub> ≮ a<sub>1</sub> . . . a<sub>t</sub> and hence again b<sub>1</sub> . . . b<sub>n</sub> ≮ a<sub>1</sub> . . . a<sub>m</sub>. Finally for transitivity, suppose that a<sub>1</sub> . . . a<sub>m</sub> &lt; b<sub>1</sub> . . . b<sub>n</sub> &lt; c<sub>1</sub> . . . c<sub>p</sub>. Let t = min(m, n), r = min(n, p), s = min(m, p), and l = min(m, n, p). Now if a<sub>1</sub> . . . a<sub>l</sub> &lt; b<sub>1</sub> . . . b<sub>l</sub> &lt; c<sub>1</sub> . . . c<sub>l</sub>, then clearly a<sub>1</sub> . . . a<sub>m</sub> &lt; c<sub>1</sub> . . . c<sub>p</sub>. Otherwise, without loss of generality we may assume that a<sub>1</sub> . . . a<sub>l</sub> = b<sub>1</sub> . . . b<sub>l</sub>. If l = t, then m &lt; n and m ≤ p. Furthermore, either b<sub>1</sub> . . . b<sub>r</sub> &lt; c<sub>1</sub> . . . c<sub>r</sub>, or b<sub>1</sub> . . . b<sub>r</sub> = c<sub>1</sub> . . . c<sub>r</sub> and n &lt; p. In the former case, if r &gt; l, then since p &gt; m we have a<sub>1</sub> . . . a<sub>m</sub> &lt; c<sub>1</sub> . . . c<sub>p</sub>, whereas if r = l, then a<sub>1</sub> . . . a<sub>l</sub> &lt; c<sub>1</sub> . . . c<sub>l</sub>. In the latter case, a<sub>1</sub> . . . a<sub>s</sub> = c<sub>1</sub> . . . c<sub>s</sub> and m &lt; p, so again a<sub>1</sub> . . . a<sub>m</sub> &lt; c<sub>1</sub> . . . c<sub>p</sub>. If l &lt; t, then we must have b<sub>1</sub> . . . b<sub>l</sub> &lt; c<sub>1</sub> . . . c<sub>l</sub>, whence a<sub>1</sub> . . . a<sub>l</sub> &lt; c<sub>1</sub> . . . c<sub>l</sub>.

[原题](dm-9-6.md#b282)

<a id="b68"></a>

<strong>40. a)</strong> If x and y are both greatest elements, then by definition, x ⪯ y and y ⪯ x, whence x = y.

[原题](dm-9-6.md#b284)

<a id="b69"></a>

<strong>b)</strong> This is dual to part (a). If x and y are both least elements, then by definition, x ⪯ y and y ⪯ x, whence x = y.

<a id="b70"></a>

<strong>42. a)</strong> If x and y are both least upper bounds, then by definition, x ⪯ y and y ⪯ x, whence x = y.

[原题](dm-9-6.md#b288)

<a id="b71"></a>

<strong>b)</strong> This is dual to part (a). If x and y are both greatest lower bounds, then by definition, x ⪯ y and y ⪯ x, whence x = y.

<a id="b72"></a>

<strong>44.</strong> In each case, we need to decide whether every pair of elements has a least upper bound and a greatest lower bound.

[原题](dm-9-6.md#b292)

<a id="b73"></a>

<strong>a)</strong> This is not a lattice, since the elements 6 and 9 have no upper bound (no element in our set is a multiple of both of them).

<a id="b74"></a>

<strong>b)</strong> This is a lattice; in fact it is a linear order, since each element in the list divides the next one. The least upper bound of two numbers in the list is the larger, and the greatest lower bound is the smaller.

<a id="b75"></a>

<strong>c)</strong> Again, this is a lattice because it is a linear order. The least upper bound of two numbers in the list is the smaller number (since here “greater” really means “less”!), and the greatest lower bound is the larger of the two numbers.

<a id="b76"></a>

<strong>d)</strong> This is similar to Example 24, with the roles of subset and superset reversed. Here the g.l.b. of two subsets A and B is A ∪ B, and their l.u.b. is A ∩ B.

<a id="b77"></a>

<strong>46.</strong> By the duality in the definitions, the greatest lower bound of two elements of S under R is their least upper bound under R<sup>−1</sup>, and their least upper bound under R is their greatest lower bound under R<sup>−1</sup>. Therefore, if (S, R) is a lattice (i.e., all the l.u.b.’s and g.l.b.’s exist), then so is (S, R<sup>−1</sup>).

[原题](dm-9-6.md#b298)

<a id="b78"></a>

<strong>48.</strong> We need to verify the various defining properties of a lattice. First, we need to show that S is a poset under the given ⪯ relation. Clearly (A, C) ⪯ (A, C), since A ≤ A and C ⊆ C; thus we have established reflexivity. For antisymmetry, suppose that (A<sub>1</sub>, C<sub>1</sub>) ⪯ (A<sub>2</sub>, C<sub>2</sub>) and (A<sub>2</sub>, C<sub>2</sub>) ⪯ (A<sub>1</sub>, C<sub>1</sub>). This means that A<sub>1</sub> ≤ A<sub>2</sub>, C<sub>1</sub> ⊆ C<sub>2</sub>, A<sub>2</sub> ≤ A<sub>1</sub>, and C<sub>2</sub> ⊆ C<sub>1</sub>. By the properties of ≤ and ⊆ it immediately follows that A<sub>1</sub> = A<sub>2</sub> and C<sub>1</sub> = C<sub>2</sub>, so (A<sub>1</sub>, C<sub>1</sub>) = (A<sub>2</sub>, C<sub>2</sub>). Transitivity is proved in a similar way, using the transitivity of ≤ and ⊆. Second, we need to show that greatest lower bounds and least upper bounds exist. Suppose that (A<sub>1</sub>, C<sub>1</sub>) and (A<sub>2</sub>, C<sub>2</sub>) are two elements of S; we claim that (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>) is their greatest lower bound. Clearly min(A<sub>1</sub>, A<sub>2</sub>) ≤ A<sub>1</sub> and min(A<sub>1</sub>, A<sub>2</sub>) ≤ A<sub>2</sub>; and C<sub>1</sub> ∩ C<sub>2</sub> ⊆ C<sub>1</sub> and C<sub>1</sub> ∩ C<sub>2</sub> ⊆ C<sub>2</sub>. Therefore (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>) ⪯ (A<sub>1</sub>, C<sub>1</sub>) and (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>) ⪯ (A<sub>2</sub>, C<sub>2</sub>), so this is a lower bound. On the other hand, if (A, C) is any lower bound, then A ≤ A<sub>1</sub>, A ≤ A<sub>2</sub>, C ⊆ C<sub>1</sub>, and C ⊆ C<sub>2</sub>. It follows from the properties of ≤ and ⊆ that A ≤ min(A<sub>1</sub>, A<sub>2</sub>) and C ⊆ C<sub>1</sub> ∩ C<sub>2</sub>. Therefore (A, C) ⪯ (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>). This means that (min(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∩ C<sub>2</sub>) is the greatest lower bound. The proof that (max(A<sub>1</sub>, A<sub>2</sub>), C<sub>1</sub> ∪ C<sub>2</sub>) is the least upper bound is exactly dual to this argument.

[原题](dm-9-6.md#b304)

<a id="b79"></a>

<strong>50.</strong> This issue was already dealt with in our solution to Exercise 44, parts (b) and (c). If (S, ≤) is a total (linear) order, then the least upper bound of two elements is the larger one, and their greatest lower bound is the smaller.

[原题](dm-9-6.md#b306)

<a id="b80"></a>

<strong>52.</strong> By Exercise 50, we can try to choose our examples from among total orders, such as subsets of <strong>Z</strong> under ≤.

[原题](dm-9-6.md#b308)

<a id="b81"></a>

<strong>a)</strong> (<strong>Z</strong>, ≤) <strong>b)</strong> (<strong>Z</strong><sup>+</sup>, ≤) <strong>c)</strong> (<strong>Z</strong><sup>−</sup>, ≤), where <strong>Z</strong><sup>−</sup> is the set of negative integers <strong>d)</strong> ({1}, ≤)

<a id="b82"></a>

<strong>54.</strong> In each case, the issue is whether every nonempty subset contains a least element.

[原题](dm-9-6.md#b314)

<a id="b83"></a>

<strong>a)</strong> The is well-ordered, since the minimum element in any nonempty subset is its smallest element.

<a id="b84"></a>

<strong>b)</strong> This is not well-ordered. For example, the set $\{\frac1n\mid n\in \mathbf N\}$ contains no minimum element.

<a id="b85"></a>

<strong>c)</strong> Note that $S=\{\frac12,1,\frac32,2,\frac52,\ldots\}$. This is well-ordered, since the minimum element in any nonempty subset is its smallest element.

<a id="b86"></a>

<strong>d)</strong> This is well-ordered, since it has the same structure as the positive integers under ≤, because x ≥ y if and only if −x ≤ −y. Thus the minimum element in any nonempty subset is its largest element.

<a id="b87"></a>

<strong>56.</strong> Let x<sub>0</sub> and x<sub>1</sub> be two elements in the dense poset, with x<sub>0</sub> ≺ x<sub>1</sub> (guaranteed by the conditions stated). By density, there is an element x<sub>2</sub> between x<sub>0</sub> and x<sub>1</sub>, i.e., with x<sub>0</sub> ≺ x<sub>2</sub> ≺ x<sub>1</sub>. Again by density, there is an element x<sub>3</sub> between x<sub>0</sub> and x<sub>2</sub>, i.e., with x<sub>0</sub> ≺ x<sub>3</sub> ≺ x<sub>2</sub>. We continue in this manner and have produced an infinite decreasing sequence: · · · ≺ x<sub>4</sub> ≺ x<sub>3</sub> ≺ x<sub>2</sub> ≺ x<sub>1</sub>. Thus the poset is not well-founded.

[原题](dm-9-6.md#b321)

<a id="b88"></a>

<strong>58.</strong> It is not well-founded because of the infinite decreasing sequence · · · ≺ aaab ≺ aab ≺ ab ≺ b. It is not dense, because there is no element between a and aa in this order.

[原题](dm-9-6.md#b323)

<a id="b89"></a>

<strong>60.</strong> This is dual to Lemma 1. We can simply copy the proof, changing every “minimal” to “maximal” and reversing each inequality.

[原题](dm-9-6.md#b325)

<a id="b90"></a>

<strong>62.</strong> Since a larger number can never divide a smaller one, the “is less than or equal to” relation on any set is a compatible total order for the divisibility relation. This gives 1 ≺<sub>t</sub> 2 ≺<sub>t</sub> 3 ≺<sub>t</sub> 6 ≺<sub>t</sub> 8 ≺<sub>t</sub> 12 ≺<sub>t</sub> 24 ≺<sub>t</sub> 36.

[原题](dm-9-6.md#b327)

<a id="b91"></a>

<strong>64.</strong> Clearly g must go in the middle, with any of the six permutations of {a, b, c} before g and any of the six permutations of {d, e, f} following g. Thus there are 36 compatible total orderings for this poset, such as a ≺ b ≺ c ≺ g ≺ d ≺ e ≺ f and b ≺ a ≺ c ≺ g ≺ f ≺ e ≺ d.

[原题](dm-9-6.md#b329)

<a id="b92"></a>

<strong>66.</strong> There are many compatible total orders here. We just need to work from the bottom up. One answer is to take Foundation ≺ Framing ≺ Roof ≺ Exterior siding ≺ Wiring ≺ Plumbing ≺ Flooring ≺ Wall − board ≺ Exterior painting ≺ Interior painting ≺ Carpeting ≺ Interior fixtures ≺ Exterior fixtures ≺ Completion.

[原题](dm-9-6.md#b331)
