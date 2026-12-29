# 2.1 Sets

原版第 1–4 页 · [中文](../zh/dm-sup-2-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> There are of course an infinite number of correct answers.

[原题](dm-2-1.md#b162)

<a id="b1"></a>

<strong>a)</strong> { 3n | n = 0, 1, 2, 3, 4 } or { x | x is a multiple of 3 ∧ 0 ≤ x ≤ 12 }.

<a id="b2"></a>

<strong>b)</strong> { x | −3 ≤ x ≤ 3 }, where we are assuming that the domain (universe of discourse) is the set of integers.

<a id="b3"></a>

<strong>c)</strong> {x | x is a letter of the word <em>monopoly</em> other than <em>l</em> or y }.

<a id="b4"></a>

<strong>4. a)</strong>

$$
a
$$

[原题](dm-2-1.md#b173)

<a id="b5"></a>

<strong>b)</strong> It is empty because no number is both greater than or equal to a and at the same time less than a.

<a id="b6"></a>

<strong>c)</strong> It is empty because no number is both greater than a and at the same time less than or equal to a.

<a id="b7"></a>

<strong>d)</strong> It is empty because no number is both greater than a and at the same time less than a.

<a id="b8"></a>

<strong>e)</strong> It is empty, because if x were in this set, then a &lt; x &lt; b, which would imply that a &lt; b, but we are given that a &gt; b.

<a id="b9"></a>

<strong>f)</strong> It is empty, because if x were in this set, then a ≤ x ≤ b, which would imply that a ≤ b, but we are given that a &gt; b.

<a id="b10"></a>

<strong>6.</strong> Recall that one set is a subset of another set if every element of the first set is also an element of the second.

[原题](dm-2-1.md#b184)

<a id="b11"></a>

<strong>a)</strong> The second condition imposes an extra requirement, so clearly the second set is a subset of the first, but not vice versa.

<a id="b12"></a>

<strong>b)</strong> Again the second condition imposes an extra requirement, so the second set is a subset of the first, but not vice versa.

<a id="b13"></a>

<strong>c)</strong> There could well be students studying discrete mathematics but not data structures (for example, pure math majors) and students studying data structure but not discrete mathematics (at least not this semester— one could argue that the knowing the latter is necessary to really understand the former!), so neither set is a subset of the other.

<a id="b14"></a>

<strong>8.</strong> Each of the sets is a subset of itself. Aside from that, the only relations are B ⊆ A, C ⊆ A, and C ⊆ D.

[原题](dm-2-1.md#b192)

<a id="b15"></a>

<strong>10. a)</strong> Since the set contains only integers and {2} is a set, not an integer, {2} is not an element.

[原题](dm-2-1.md#b200)

<a id="b16"></a>

<strong>b)</strong> Since the set contains only integers and {2} is a set, not an integer, {2} is not an element.

<a id="b17"></a>

<strong>c)</strong> The set has two elements. One of them is patently {2}.

<a id="b18"></a>

<strong>d)</strong> The set has two elements. One of them is patently {2}.

<a id="b19"></a>

<strong>e)</strong> The set has two elements. One of them is patently {2}.

<a id="b20"></a>

<strong>f)</strong> The set has only one element, {{2}}; since this is not the same as {2} (the former is a set containing a set, whereas the latter is a set containing a number), {2} is not an element of {{{2}}}.

<a id="b21"></a>

<strong>12. a)</strong> true <strong>b)</strong> true <strong>c)</strong> false—see part (a) <strong>d)</strong> true

[原题](dm-2-1.md#b209)

<a id="b22"></a>

<strong>e)</strong> true—the one element in the set on the left is an element of the set on the right, and the sets are not equal

<a id="b23"></a>

<strong>f)</strong> true—similar to part (e) <strong>g)</strong> false—the two sets are equal

<a id="b24"></a>

<strong>14.</strong> The numbers 1, 3, 5, 7, and 9 form a subset of the set of all ten positive integers under discussion, as shown here.

[原题](dm-2-1.md#b224)

<a id="b25"></a>

![Diagram · 2.1 Sets · p. 2](../../assets/dm-sup/06-002-001.svg)

<a id="b26"></a>

<strong>16.</strong> We put the subsets inside the supersets. Thus the answer is as shown.

[原题](dm-2-1.md#b226)

<a id="b27"></a>

![Diagram · 2.1 Sets · p. 2](../../assets/dm-sup/06-002-002.svg)

<a id="b28"></a>

<strong>18.</strong> We allow B and C to overlap, because we are told nothing about their relationship. The set A must be a subset of each of them, and that forces it to be positioned as shown. We cannot actually show the properness of the subset relationships in the diagram, because we don’t know where the elements in B and C that are not in A are located—there might be only one (which is in both B and C), or they might be located in portions of B and/or C outside the other. Thus the answer is as shown, but with the added condition that there must be at least one element of B not in A and one element of C not in A.

[原题](dm-2-1.md#b228)

<a id="b29"></a>

![Diagram · 2.1 Sets · p. 2](../../assets/dm-sup/06-002-003.svg)

<a id="b30"></a>

<strong>20.</strong> Since the empty set is a subset of every set, we just need to take a set B that contains ∅ as an element. Thus we can let A = ∅ and B = {∅} as the simplest example.

[原题](dm-2-1.md#b230)

<a id="b31"></a>

<strong>22.</strong> The cardinality of a set is the number of elements it has.

[原题](dm-2-1.md#b236)

<a id="b32"></a>

<strong>a)</strong> The empty set has no elements, so its cardinality is 0.

<a id="b33"></a>

<strong>b)</strong> This set has one element (the empty set), so its cardinality is 1.

<a id="b34"></a>

<strong>c)</strong> This set has two elements, so its cardinality is 2.

<a id="b35"></a>

<strong>d)</strong> This set has three elements, so its cardinality is 3.

<a id="b36"></a>

<strong>24.</strong> The union of all the sets in the power set of a set X must be exactly X. In other words, we can recover X from its power set, uniquely. Therefore the answer is yes.

[原题](dm-2-1.md#b245)

<a id="b37"></a>

<strong>26. a)</strong> The power set of every set includes at least the empty set, so the power set cannot be empty. Thus ∅ is not the power set of any set.

[原题](dm-2-1.md#b250)

<a id="b38"></a>

<strong>b)</strong> This is the power set of {a}.

<a id="b39"></a>

<strong>c)</strong> This set has three elements. Since 3 is not a power of 2, this set cannot be the power set of any set.

<a id="b40"></a>

<strong>d)</strong> This is the power set of {a, b}.

<a id="b41"></a>

<strong>28.</strong> We need to show that every element of A × B is also an element of C × D. By definition, a typical element of A × B is a pair (a, b) where a ∈ A and b ∈ B. Because A ⊆ C, we know that a ∈ C; similarly, b ∈ D. Therefore (a, b) ∈ C × D.

[原题](dm-2-1.md#b256)

<a id="b42"></a>

<strong>30.</strong> By definition it is the set of all ordered pairs (c, p) such that c is a course and p is a professor. The elements of this set are the possible teaching assignments for the mathematics department.

[原题](dm-2-1.md#b260)

<a id="b43"></a>

<strong>32.</strong> We can conclude that A = ∅ or B = ∅. To prove this, suppose that neither A nor B were empty. Then there would be elements a ∈ A and b ∈ B. This would give at last one element, namely (a, b), in A × B, so A × B would not be the empty set. This contradiction shows that either A or B (or both, it goes without saying) is empty.

[原题](dm-2-1.md#b262)

<a id="b44"></a>

<strong>34.</strong> In each case the answer is a set of 3-tuples.

[原题](dm-2-1.md#b264)

<a id="b45"></a>

<strong>a)</strong>

$$
\{ (a, x, 0), (a, x, 1), (a, y, 0), (a, y, 1), (b, x, 0), (b, x, 1), (b, y, 0), (b, y, 1), (c, x, 0), (c, x, 1), (c, y, 0), (c, y, 1)\}
$$

<a id="b46"></a>

<strong>b)</strong>

$$
\{ (0, x, a), (0, x, b), (0, x, c), (0, y, a), (0, y, b), (0, y, c), (1, x, a), (1, x, b), (1, x, c), (1, y, a), (1, y, b), (1, y, c)\}
$$

<a id="b47"></a>

<strong>c)</strong>

$$
\{ (0, a, x), (0, a, y), (0, b, x), (0, b, y), (0, c, x), (0, c, y), (1, a, x), (1, a, y), (1, b, x), (1, b, y), (1, c, x), (1, c, y)\}
$$

<a id="b48"></a>

<strong>d)</strong>

$$
\{ (x, x, x), (x, x, y), (x, y, x), (x, y, y), (y, x, x), (y, x, y), (y, y, x), (y, y, y)\}
$$

<a id="b49"></a>

<strong>36.</strong> Recall that A<sup>3</sup> consists of all the ordered triples (x, y, z) of elements of A.

[原题](dm-2-1.md#b272)

<a id="b50"></a>

<strong>a)</strong>

$$
\{ (a, a, a)\}
$$

<strong>b)</strong>

$$
\{ (0, 0, 0), (0, 0, a), (0, a, 0), (0, a, a), (a, 0, 0), (a, 0, a), (a, a, 0), (a, a, a)\}
$$

<a id="b51"></a>

<strong>38.</strong> The set A × B × C consists of ordered triples (a, b, c) with a ∈ A, b ∈ B, and c ∈ C. There are m choices for the first coordinate. For each of these, there n choices for the second coordinate, giving us mn choices for the first two coordinates. For each of these, there p choices for the third coordinate, giving us mnp choices in all. Therefore A × B × C has mnp elements. This is an application of the product rule (see [Chapter 6](dm-6-intro.md)).

[原题](dm-2-1.md#b276)

<a id="b52"></a>

<strong>40.</strong> Suppose A ≠ B and neither A nor B is empty. We must prove that A × B ≠ B × A. Since A ≠ B, either we can find an element x that is in A but not B, or vice versa. The two cases are similar, so without loss of generality, let us assume that x is in A but not B. Also, since B is not empty, there is some element y ∈ B. Then (x, y) is in A × B by definition, but it is not in B × A since x ∉ B. Therefore A × B ≠ B × A.

[原题](dm-2-1.md#b278)

<a id="b53"></a>

<strong>42.</strong> The only difference between (A×B)×(C×D) and A×(B×C)×D is parentheses, so for all practical purposes one can think of them as essentially the same thing. By Definition 8, the elements of (A × B) × (C × D) consist of ordered pairs (x, y), where x ∈ A × B and y ∈ C × D, so the typical element of (A × B) × (C × D) looks like ((a, b), (c, d)). By Definition 9, the elements of A × (B × C) × D consist of 3-tuples (a, x, d), where a ∈ A, d ∈ D, and x ∈ B × C, so the typical element of A × (B × C) × D looks like (a, (b, c), d). The structures ((a, b), (c, d)) and (a, (b, c), d) are different, even if they convey exactly the same information (the first is a pair, and the second is a 3-tuple). To be more precise, there is a natural one-to-one correspondence between (A × B) × (C × D) and A × (B × C) × D given by ((a, b), (c, d)) ↔ (a, (b, c), d).

[原题](dm-2-1.md#b280)

<a id="b54"></a>

<strong>44.</strong> This is true. To show that B = C, it is enough to show that every element of B is also an element of C and vice versa. By symmetry, it suffices to prove only the first of these. Let b ∈ B, and let a be any element in the nonempty set A. Then (a, b) ∈ A × B, and because A × B = A × C, this means that (a, b) ∈ A × C. From the definition of A × C, it follows that b ∈ C.

[原题](dm-2-1.md#b282)

<a id="b55"></a>

<strong>46. a)</strong> There is a real number whose cube is −1. This is true, since x = −1 is a solution.

[原题](dm-2-1.md#b288)

<a id="b56"></a>

<strong>b)</strong> There is an integer such that the number obtained by adding 1 to it is greater than the integer. This is true—in fact, every integer satisfies this statement.

<a id="b57"></a>

<strong>c)</strong> For every integer, the number obtained by subtracting 1 is again an integer. This is true.

<a id="b58"></a>

<strong>d)</strong> The square of every integer is an integer. This is true.

<a id="b59"></a>

<strong>48.</strong> In each case we want the set of all values of x in the domain (the set of integers) that satisfy the given equation or inequality.

[原题](dm-2-1.md#b297)

<a id="b60"></a>

<strong>a)</strong> It is exactly the positive integers that satisfy this inequality. Therefore the truth set is {x ∈ <strong>Z</strong> | x<sup>3</sup> ≥ 1} = {x ∈ <strong>Z</strong> | x ≥ 1} = {1, 2, 3, . . .}.

<a id="b61"></a>

<strong>b)</strong> The square roots of 2 are not integers, so the truth set is the empty set, ∅.

<a id="b62"></a>

<strong>c)</strong> Negative integers certainly satisfy this inequality, as do all positive integers greater than 1. However, 0 ≮ 0<sup>2</sup> and 1 ≮ 1<sup>2</sup>. Thus the truth set is {x ∈ <strong>Z</strong> | x &lt; x<sup>2</sup>} = {x ∈ <strong>Z</strong> | x ≠ 0 ∧ x ≠ 1} = {. . . , −3, −2, −1, 2, 3, . . .}.

<a id="b63"></a>

<strong>50. a)</strong> If S ∈ S, then by the defining condition for S we conclude that S ∉ S, a contradiction.

[原题](dm-2-1.md#b302)

<a id="b64"></a>

<strong>b)</strong> If S ∉ S, then by the defining condition for S we conclude that it is not the case that S ∉ S (otherwise S would be an element of S), again a contradiction.
