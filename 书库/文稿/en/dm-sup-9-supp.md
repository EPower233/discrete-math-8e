# Supplementary Exercises for Chapter 9

原版第 25–27 页 · [中文](../zh/dm-sup-9-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> In each case we will construct a simplest such relation.

[原题](dm-9-review.md#b124)

<a id="b1"></a>

<strong>a)</strong>

$$
\{ (a, a), (b, b), (c, c), (a, b), (b, a), (b, c), (c, b), (d, d)\}
$$

<strong>b)</strong>

$$
\emptyset
$$

<strong>c)</strong>

$$
\{ (a, b), (b, c)\}
$$

<a id="b2"></a>

<strong>d)</strong>

$$
\{ (a, a), (b, b), (c, c), (a, b), (b, a), (c, a), (c, b), (d, d)\}
$$

<strong>e)</strong>

$$
\{ (a, b), (b, a), (c, c), (c, a)\}
$$

<a id="b3"></a>

<strong>4.</strong> Suppose that R<sub>1</sub> ⊆ R<sub>2</sub> and that R<sub>2</sub> is antisymmetric. We must show that R<sub>1</sub> is also antisymmetric. Let (a, b) ∈ R<sub>1</sub> and (b, a) ∈ R<sub>1</sub>. Since these two pairs are also both in R<sub>2</sub>, we know that a = b, as desired.

[原题](dm-9-review.md#b131)

<a id="b4"></a>

<strong>6.</strong> Since (a, a) ∈ R<sub>1</sub> and (a, a) ∈ R<sub>2</sub> for all a ∈ A, it follows that (a, a) ∉ R<sub>1</sub> ⊕ R<sub>2</sub> for all a ∈ A.

[原题](dm-9-review.md#b133)

<a id="b5"></a>

<strong>8.</strong> Under this hypothesis, R̅ must also be symmetric, for if (a, b) ∈ R̅, then (a, b) ∉ R, whence (b, a) cannot be in R, either (by the symmetry of R); in other words, (b, a) is also in R̅.

[原题](dm-9-review.md#b135)

<a id="b6"></a>

<strong>10.</strong> First suppose that R is reflexive and circular. We need to show that R is symmetric and transitive. Let (a, b) ∈ R. Since also (b, b) ∈ R, it follows by circularity that (b, a) ∈ R; this proves symmetry. Now if (a, b) ∈ R and (b, c) ∈ R, then by circularity (c, a) ∈ R and so by symmetry (a, c) ∈ R; thus R is transitive. Conversely, transitivity and symmetry immediately imply circularity, so every equivalence relation is reflexive and circular.

[原题](dm-9-review.md#b137)

<a id="b7"></a>

<strong>12.</strong> A primary key in the first relation need not be a primary key in the join. Let the first relation contain the pairs (John, boy) and (Mary, girl); and let the second relation contain the pairs (boy, vain), (girl, athletic), and (girl, smart). Clearly <em>Name</em> is a primary key for the first relation. If we take the join on the <em>Sex</em> column, then we obtain the relation containing the pairs (John, boy, vain), (Mary, girl, athletic), and (Mary, girl, smart); in this relation <em>Name</em> is not a primary key.

[原题](dm-9-review.md#b139)

<a id="b8"></a>

<strong>14. a)</strong> Two mathematicians are related under R<sup>2</sup> if and only if each has written a joint paper with some mathematician c.

[原题](dm-9-review.md#b141)

<a id="b9"></a>

<strong>b)</strong> Two mathematicians are related under R<sup>∗</sup> if there is a finite sequence of mathematicians a = c<sub>0</sub>, c<sub>1</sub>, c<sub>2</sub>, . . . , c<sub>m−1</sub>, c<sub>m</sub> = b, with m ≥ 1, such that for each i from 1 to m, mathematician c<sub>i</sub> has written a joint paper with mathematician c<sub>i−1</sub>.

<a id="b10"></a>

<strong>c)</strong> The Erdős number of a is the length of a shortest path in R from a to Erdős, if such a path exists. (Some mathematicians have no Erdős number.)

<a id="b11"></a>

<strong>16.</strong> We assume that the notion of calling is a potential one—subroutine <strong>P</strong> is related to subroutine <strong>Q</strong> if it might be possible for <strong>P</strong> to call <strong>Q</strong> during its execution (in other words, there is a call to <strong>Q</strong> as one of the steps in the subroutine <strong>P</strong> ). Otherwise this exercise would not be well-defined, since <em>actual</em> calls are unpredictable—they depend on what actually happens as the programs execute.

[原题](dm-9-review.md#b147)

<a id="b12"></a>

<strong>a)</strong> Let <strong>P</strong> and <strong>Q</strong> be subroutines. Then <strong>P</strong> is related to <strong>Q</strong> under the transitive closure of R if and only if at some time during an active invocation of <strong>P</strong> it might be possible for <strong>Q</strong> to be called.

<a id="b13"></a>

<strong>b)</strong> Routines such as this are usually called recursive—it might be possible for <strong>P</strong> to be called again while it is still active.

<a id="b14"></a>

<strong>c)</strong> The reflexive closure of the transitive closure of any relation is just the transitive closure (see part (a)) with all the loops adjoined.

<a id="b15"></a>

<strong>18.</strong> We can prove this symbolically, since the symmetric closure of a relation is the union of the relation and its inverse. Thus we have (R ∪ S) ∪ (R ∪ S)<sup>−1</sup> = R ∪ S ∪ R<sup>−1</sup> ∪ S<sup>−1</sup> = (R ∪ R<sup>−1</sup>) ∪ (S ∪ S<sup>−1</sup>).

[原题](dm-9-review.md#b151)

<a id="b16"></a>

<strong>20. a)</strong> This is an equivalence relation by [Exercise 9](dm-9-5.md#b124) in [Section 9.5](dm-9-5.md), letting f(x) be the sign of the zodiac under which x was born.

[原题](dm-9-review.md#b153)

<a id="b17"></a>

<strong>b)</strong> This is an equivalence relation by [Exercise 9](dm-9-5.md#b124) in [Section 9.5](dm-9-5.md), letting f(x) be the year in which x was born.

<a id="b18"></a>

<strong>c)</strong> This is not an equivalence relation (it is not transitive).

<a id="b19"></a>

<strong>22.</strong> This relation is reflexive, since x − x = 0 ∈ <strong>Q</strong>. To see that it is symmetric, suppose that x − y ∈ <strong>Q</strong>. Then y − x = −(x − y) is again a rational number. For transitivity, if x − y ∈ <strong>Q</strong> and y − z ∈ <strong>Q</strong>, then their sum, namely x − z, is also rational (the rational numbers are closed under addition). The equivalence class of 1 and of 1/2 are both just the set of rational numbers. The equivalence class of π is the set of real numbers that differ from π by a rational number; in other words it is { π + r | r ∈ <strong>Q</strong> }.

[原题](dm-9-review.md#b158)

<a id="b20"></a>

<strong>24.</strong> Let S be the transitive closure of the symmetric closure of the reflexive closure of R. Then by [Exercise 23](dm-9-4.md#b169) in Section 9.4, S is symmetric. Since it is also clearly transitive and reflexive, S is an equivalence relation. Furthermore, every element added to R to produce S was forced to be added in order to insure reflexivity, symmetry, or transitivity; therefore S is the smallest equivalence relation containing R.

[原题](dm-9-review.md#b165)

<a id="b21"></a>

<strong>26.</strong> This follows from the fact ([Exercise 54](dm-9-5.md#b237) in [Section 9.5](dm-9-5.md)) that two partitions are related under the refinement relation if and only if their corresponding equivalence relations are related under the ⊆ relation, together with the fact that ⊆ is a partial order on every collection of sets.

[原题](dm-9-review.md#b167)

<a id="b22"></a>

<strong>28.</strong> A subset of a chain is again a chain, so we list only the maximal chains.

[原题](dm-9-review.md#b171)

<a id="b23"></a>

<strong>a)</strong> {a, b, c} and {a, b, d} <strong>b)</strong> {a, b, e}, {a, b, d}, and {a, c, d}

<a id="b24"></a>

<strong>c)</strong> In this case there are 9 maximal chains, each consisting of one element from the top row, the element in the middle, and one element in the bottom row.

<a id="b25"></a>

<strong>30.</strong> The vertices are arranged in three columns. Each pair of vertices in the same column are clearly comparable. Therefore the largest antichain can have at most three elements. One such antichain is {a, b, c}.

[原题](dm-9-review.md#b173)

<a id="b26"></a>

<strong>32.</strong> This result is known as Dilworth’s theorem. For a proof, see, for instance, page 58 of <em>Graph Theory</em> by Béla Bollobás (Springer-Verlag, 1979).

[原题](dm-9-review.md#b175)

<a id="b27"></a>

<strong>34.</strong> Let x be a minimal element in S. Then the hypothesis ∀y(y ≺ x → P(y)) is vacuously true, so the conclusion P(x) is true, which is what we wanted to show.

[原题](dm-9-review.md#b178)

<a id="b28"></a>

<strong>36.</strong> Reflexivity is the statement that f is O(f). This is trivial, by taking C = 1 and k = 1 in the definition of the big-<em>O</em> relation. Transitivity was proved in [Exercise 17](dm-3-2.md#b220) of [Section 3.2](dm-3-2.md).

[原题](dm-9-review.md#b181)

<a id="b29"></a>

<strong>38.</strong> It was proved in Exercise 37 that R ∩ R<sup>−1</sup> is an equivalence relation whenever R is a quasi-ordering on a set A. Therefore it makes sense to speak of the equivalence classes of R ∩ R<sup>−1</sup>, and the relation S is well-defined from its syntax. To show that S is a partial order, we must show that it is reflexive, anti-symmetric, and transitive. For the first of these, we need to show that (C, C) belongs to S, which means that there are elements c ∈ C and d ∈ C such that (c, d) belongs to R. By the definition of equivalence class, C is not empty, so let c be any element of C, and let d = c. Then (c, c) belongs to R by the reflexivity of R. Next, for antisymmetry, suppose that (C, D) and (D, C) both belong to S; we must show that C = D. We have that (c, d) belongs to R for some c ∈ C and d ∈ D; and we have that (d<sup>′</sup>, c<sup>′</sup>) belongs to R for some d<sup>′</sup> ∈ D and c<sup>′</sup> ∈ C. If we show that (c, d) also belongs to R<sup>−1</sup>, then we will know that c and d are in the same equivalence class of R ∩ R<sup>′</sup>, and therefore that C = D. To do this, we need to show that (d, c) belongs to R. Since d and d<sup>′</sup> are in the same equivalence class, we know that (d, d<sup>′</sup>) belongs to R; we already mentioned that (d<sup>′</sup>, c<sup>′</sup>) belongs to R; and since c<sup>′</sup> and c are in the same equivalence class, we know that (c<sup>′</sup>, c) belongs to R. Applying the transitivity of R three times, we conclude that (d, c) belongs to R, as desired.

[原题](dm-9-review.md#b183)

<a id="b30"></a>

Finally, to show the transitivity of S, we must show that if (C, D) belongs to S and (D, E) belongs to S, then (C, E) belongs to S. The hypothesis tells us that (c, d) belongs to R for some c ∈ C and d ∈ D, and that (d<sup>′</sup>, e) belongs to R for some d<sup>′</sup> ∈ D and e ∈ E. As in the previous paragraph, we know that (d, d<sup>′</sup>) belongs to R. Therefore by the transitivity of R (thrice), (c, e) belongs to R, and our proof is complete.

<a id="b31"></a>

<strong>40.</strong> This follows in essentially one step from part (c) of Exercise 39. Suppose that x ∨ y = y. Then by the first absorption law, x = x∧(x∨y) = x∧y. Conversely, if x∧y = x, then by the second absorption law (with the roles of x and y reversed), y = y ∨ (x ∧ y) = y ∨ x. (We are using the commutative law as well, of course.)

[原题](dm-9-review.md#b190)

<a id="b32"></a>

<strong>42.</strong> By [Exercise 51](dm-9-6.md#b307) in [Section 9.6](dm-9-6.md), every finite lattice has a least element and a greatest element. These elements are the 0 and 1, respectively, discussed in the preamble to this exercise.

[原题](dm-9-review.md#b197)

<a id="b33"></a>

<strong>44.</strong> We learned in [Example 24](dm-9-6.md#b112) of [Section 9.6](dm-9-6.md) that the meet and join in this lattice are ∩ and ∪. We know from [Section 2.2](dm-2-2.md) (see [Table 1](dm-2-2.md#b52)) that these operations are distributive over each other. There is nothing more to prove.

[原题](dm-9-review.md#b200)

<a id="b34"></a>

<strong>46.</strong> Here is one example. The reader should draw the Hasse diagram to see it more vividly. The elements in the lattice are 0, 1, a, b, c, d, and e. The relations are that 0 precedes all other elements; all other elements precede 1; b, d, and e precede c; and b precedes a. Then both d and e are complements of a, but b has no complement (since b ∨ x ≠ 1 unless x = 1).

[原题](dm-9-review.md#b203)

<a id="b35"></a>

<strong>48.</strong> This can be proved by playing around with the symbolism. Suppose that a and b are both complements of x. This means that x∨a = 1, x∧a = 0, x∨b = 1, and x∧b = 0. Now using the various identities in Exercises 39 and 41 and the preamble to Exercise 43, we have a = a∧1 = a∧(x∨b) = (a∧x)∨(a∧b) = 0∨(a∧b) = a∧b. By the same argument, we can also show that b = a ∧ b. By transitivity of equality, it follows that a = b.

[原题](dm-9-review.md#b205)

<a id="b36"></a>

<strong>50.</strong> Actually all finite games have a winning strategy for one player or the other; one can see this by writing down the game tree and analyzing it from the bottom up, as shown in [Section 11.2](dm-11-2.md). What we can show in this case is that the player who goes first has a winning strategy. We give a proof by contradiction.

[原题](dm-9-review.md#b208)

<a id="b37"></a>

By the remark above, if the first player does not have a winning strategy, then the second player does. In particular, the second player has a winning response and strategy if the first player chooses b as her first move. Suppose that c is the first move of that winning strategy of the second player. But because c ⪯ b, if the first player makes the move c at her first turn, then play can proceed exactly as if the first player had chosen b and then the second player had chosen c (because element b would be removed anyway when c is chosen). Thus the first player can win by adopting the strategy that the second player would have adopted. This is a contradiction, because it is impossible for both players to have a winning strategy. Therefore we can conclude that our assumption that the first player does not have a winning strategy is wrong, and therefore the first player does have a winning strategy.
