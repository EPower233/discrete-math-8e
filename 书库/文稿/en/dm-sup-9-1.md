# 9.1 Relations and Their Properties

原版第 1–6 页 · [中文](../zh/dm-sup-9-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong>

$$
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (2, 2), (2, 4), (2, 6), (3, 3), (3, 6), (4, 4), (5, 5), (6, 6)
$$

[原题](dm-9-1.md#b115)

<a id="b1"></a>

<strong>b)</strong> We draw a line from a to b whenever a divides b, using separate sets of points; an alternate form of this graph would have just one set of points.

<a id="b2"></a>

![Diagram · 9.1 Relations and Their Properties · p. 1](../../assets/dm-sup/13-001-001.svg)

<a id="b3"></a>

<strong>c)</strong> We put an × in the i<sup>th</sup> row and j<sup>th</sup> column if and only if i divides j.

<a id="b4"></a>

| R | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | × | × | × | × | × | × |
| 2 |   | × |   | × |   | × |
| 3 |   |   | × |   |   | × |
| 4 |   |   |   | × |   |   |
| 5 |   |   |   |   | × |   |
| 6 |   |   |   |   |   | × |

<a id="b5"></a>

<strong>4. a)</strong> Being taller than is not reflexive (I am not taller than myself), nor symmetric (I am taller than my daughter, but she is not taller than I). It is antisymmetric (vacuously, since we never have A taller than B, and B taller than A, even if A = B). It is clearly transitive.

[原题](dm-9-1.md#b125)

<a id="b6"></a>

<strong>b)</strong> This is clearly reflexive, symmetric, and transitive (it is an equivalence relation—see [Section 9.5](dm-9-5.md)). It is not antisymmetric, since twins, for example, are unequal people born on the same day.

<a id="b7"></a>

<strong>c)</strong> This has exactly the same answers as part (b), since having the same first name is just like having the same birthday.

<a id="b8"></a>

<strong>d)</strong> This is clearly reflexive and symmetric. It is not antisymmetric, since my cousin and I have a common grandparent, and I and my cousin have a common grandparent, but I am not equal to my cousin. This relation is not transitive. My cousin and I have a common grandparent; my cousin and her cousin on the other side of her family have a common grandparent. My cousin’s cousin and I do not have a common grandparent.

<a id="b9"></a>

<strong>6. a)</strong> Since 1 + 1 ≠ 0, this relation is not reflexive. Since x + y = y + x, it follows that x + y = 0 if and only if y + x = 0, so the relation is symmetric. Since (1, −1) and (−1, 1) are both in R, the relation is not antisymmetric. The relation is not transitive; for example, (1, −1) ∈ R and (−1, 1) ∈ R, but (1, 1) ∉ R.

[原题](dm-9-1.md#b135)

<a id="b10"></a>

<strong>b)</strong> Since x = ±x (choosing the plus sign), the relation is reflexive. Since x = ±y if and only if y = ±x, the relation is symmetric. Since (1, −1) and (−1, 1) are both in R, the relation is not antisymmetric. The relation is transitive, essentially because the product of 1’s and −1’s is ±1.

<a id="b11"></a>

<strong>c)</strong> The relation is reflexive, since x − x = 0 is a rational number. The relation is symmetric, because if x − y is rational, then so is −(x − y) = y − x. Since (1, −1) and (−1, 1) are both in R, the relation is not antisymmetric. To see that the relation is transitive, note that if (x, y) ∈ R and (y, z) ∈ R, then x − y and y − z are rational numbers. Therefore their sum x − z is rational, and that means that (x, z) ∈ R.

<a id="b12"></a>

<strong>d)</strong> Since 1 ≠ 2 · 1, this relation is not reflexive. It is not symmetric, since (2, 1) ∈ R, but (1, 2) ∉ R. To see that it is antisymmetric, suppose that x = 2y and y = 2x. Then y = 4y, from which it follows that y = 0 and hence x = 0. Thus the only time that (x, y) and (y, x) are both is R is when x = y (and both are 0). This relation is clearly not transitive, since (4, 2) ∈ R and (2, 1) ∈ R, but (4, 1) ∉ R.

<a id="b13"></a>

<strong>e)</strong> This relation is reflexive since squares are always nonnegative. It is clearly symmetric (the roles of x and y in the statement are interchangeable). It is not antisymmetric, since (2, 3) and (3, 2) are both in R. It is not transitive; for example, (1, 0) ∈ R and (0, −2) ∈ R, but (1, −2) ∉ R.

<a id="b14"></a>

<strong>f)</strong> This is not reflexive, since (1, 1) ∉ R. It is clearly symmetric (the roles of x and y in the statement are interchangeable). It is not antisymmetric, since (2, 0) and (0, 2) are both in R. It is not transitive; for example, (1, 0) ∈ R and (0, −2) ∈ R, but (1, −2) ∉ R.

<a id="b15"></a>

<strong>g)</strong> This is not reflexive, since (2, 2) ∉ R. It is not symmetric, since (1, 2) ∈ R but (2, 1) ∉ R. It is antisymmetric, because if (x, y) ∈ R and (y, x) ∈ R, then x = 1 and y = 1, so x = y. It is transitive, because if (x, y) ∈ R and (y, z) ∈ R, then x = 1 (and y = 1, although that doesn’t matter), so (x, z) ∈ R.

<a id="b16"></a>

<strong>h)</strong> This is not reflexive, since (2, 2) ∉ R. It is clearly symmetric (the roles of x and y in the statement are interchangeable). It is not antisymmetric, since (2, 1) and (1, 2) are both in R. It is not transitive; for example, (3, 1) ∈ R and (1, 7) ∈ R, but (3, 7) ∉ R.

<a id="b17"></a>

<strong>8.</strong> If R = ∅, then the hypotheses of the conditional statements in the definitions of <em>symmetric</em> and <em>transitive</em> are never true, so those statements are always true by definition. Because S ≠ ∅, the statement (a, a) ∈ R is false for an element of S, so ∀a (a, a) ∈ R is not true; thus R is not reflexive.

[原题](dm-9-1.md#b153)

<a id="b18"></a>

<strong>10.</strong> We give the simplest example in each case.

[原题](dm-9-1.md#b155)

<a id="b19"></a>

<strong>a)</strong> the empty set on {a} (vacuously symmetric and antisymmetric)

<a id="b20"></a>

<strong>b)</strong> {(a, b), (b, a), (a, c)} on {a, b, c}

<a id="b21"></a>

<strong>12.</strong> Only the relation in part (a) is irreflexive (the others are all reflexive).

[原题](dm-9-1.md#b160)

<a id="b22"></a>

<strong>14. a)</strong> not irreflexive, since (0, 0) ∈ R. <strong>b)</strong> not irreflexive, since (0, 0) ∈ R.

[原题](dm-9-1.md#b162)

<a id="b23"></a>

<strong>c)</strong> not irreflexive, since (0, 0) ∈ R. <strong>d)</strong> not irreflexive, since (0, 0) ∈ R.

<a id="b24"></a>

<strong>e)</strong> not irreflexive, since (0, 0) ∈ R. <strong>f)</strong> not irreflexive, since (0, 0) ∈ R.

<a id="b25"></a>

<strong>g)</strong> not irreflexive, since (1, 1) ∈ R. <strong>h)</strong> not irreflexive, since (1, 1) ∈ R.

<a id="b26"></a>

<strong>16.</strong>

$$
\forall x ((x, x) \notin R)
$$

[原题](dm-9-1.md#b164)

<a id="b27"></a>

<strong>18.</strong> The relations in parts (a), (b), and (e) are not asymmetric since they contain pairs of the form (x, x). Clearly the relation in part (c) is not asymmetric. The relation in part (f) is not asymmetric (both (1, 3) and (3, 1) are in the relation). It is easy to see that the relation in part (d) is asymmetric.

[原题](dm-9-1.md#b167)

<a id="b28"></a>

<strong>20.</strong> According to the preamble to Exercise 18, an asymmetric relation is one for which (a, b) ∈ R and (b, a) ∈ R can never hold simultaneously, even if a = b. Thus R is asymmetric if and only if R is antisymmetric and also irreflexive.

[原题](dm-9-1.md#b169)

<a id="b29"></a>

<strong>a)</strong> This is not asymmetric, since in fact (a, a) is always in R.

<a id="b30"></a>

<strong>b)</strong> For any page a with no links, (a, a) ∈ R, so this is not asymmetric.

<a id="b31"></a>

<strong>c)</strong> For any page a with links, (a, a) ∈ R, so this is not asymmetric.

<a id="b32"></a>

<strong>d)</strong> For any page a that is linked to, (a, a) ∈ R, so this is not asymmetric.

<a id="b33"></a>

<strong>22.</strong> An asymmetric relation must be antisymmetric, since the hypothesis of the condition for antisymmetry is false if the relation is asymmetric. The relation {(a, a)} on {a} is antisymmetric but not asymmetric, however, so the answer to the second question is no. In fact, it is easy to see that R is asymmetric if and only if R is antisymmetric and irreflexive.

[原题](dm-9-1.md#b171)

<a id="b34"></a>

<strong>24.</strong> Of course many answers are possible. The empty relation is always asymmetric (x is never related to y). A less trivial example would be (a, b) ∈ R if and only if a is taller than b. Clearly it is impossible that both a is taller than b and b is taller than a at the same time.

[原题](dm-9-1.md#b173)

<a id="b35"></a>

<strong>26. a)</strong>

$$
R^{-1} = \{ (b, a) | (a, b) \in R \} = \{ (b, a) | a < b \} = \{ (a, b) | a > b \}
$$

[原题](dm-9-1.md#b177)

<a id="b36"></a>

<strong>b)</strong>

$$
\bar{R} = \{ (a, b) | (a, b) \notin R \} = \{ (a, b) | a ≮ b \} = \{ (a, b) | a \ge b \}
$$

<a id="b37"></a>

<strong>28. a)</strong> Since this relation is symmetric, R<sup>−1</sup> = R.

[原题](dm-9-1.md#b183)

<a id="b38"></a>

<strong>b)</strong> This relation consists of all pairs (a, b) in which state a does not border state b.

<a id="b39"></a>

<strong>30.</strong> These are merely routine exercises in set theory. Note that R<sub>1</sub> ⊆ R<sub>2</sub>.

[原题](dm-9-1.md#b187)

<a id="b40"></a>

<strong>a)</strong>

$$
\{ (1, 1), (1, 2), (2, 1), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3), (3, 4)\} = R_{2}
$$

<strong>b)</strong>

$$
\{ (1, 2), (2, 3), (3, 4)\} = R_{1}
$$

<a id="b41"></a>

<strong>c)</strong>

$$
\emptyset
$$

<strong>d)</strong>

$$
\{ (1, 1), (2, 1), (2, 2), (3, 1), (3, 2), (3, 3)\}
$$

<a id="b42"></a>

<strong>32.</strong> Since (1, 2) ∈ R and (2, 1) ∈ S, we have (1, 1) ∈ S ◦ R. We use similar reasoning to form the rest of the pairs in the composition, giving us the answer {(1, 1), (1, 2), (2, 1), (2, 2)}.

[原题](dm-9-1.md#b198)

<a id="b43"></a>

<strong>34. a)</strong> The union of two relations is the union of these sets. Thus R<sub>1</sub> ∪ R<sub>3</sub> holds between two real numbers if R<sub>1</sub> holds or R<sub>3</sub> holds (or both, it goes without saying). Here this means that the first number is greater than the second or vice versa—in other words, that the two numbers are not equal. This is just relation R<sub>6</sub>.

[原题](dm-9-1.md#b207)

<a id="b44"></a>

<strong>b)</strong> For (a, b) to be in R<sub>3</sub> ∪ R<sub>6</sub>, we must have a &gt; b or a = b. Since this happens precisely when a ≥ b, we see that the answer is R<sub>2</sub>.

<a id="b45"></a>

<strong>c)</strong> The intersection of two relations is the intersection of these sets. Thus R<sub>2</sub> ∩ R<sub>4</sub> holds between two real numbers if R<sub>2</sub> holds and R<sub>4</sub> holds as well. Thus for (a, b) to be in R<sub>2</sub> ∩ R<sub>4</sub>, we must have a ≥ b and a ≤ b. Since this happens precisely when a = b, we see that the answer is R<sub>5</sub>.

<a id="b46"></a>

<strong>d)</strong> For (a, b) to be in R<sub>3</sub> ∩ R<sub>5</sub>, we must have a &lt; b and a = b. It is impossible for a &lt; b and a = b to hold at the same time, so the answer is ∅, i.e., the relation that never holds.

<a id="b47"></a>

<strong>e)</strong> Recall that $R_1-R_2=R_1\cap \overline{R_2}$. But $\overline{R_2}=R_3$, so we are asked for R<sub>1</sub> ∩ R<sub>3</sub>. It is impossible for a &gt; b and a &lt; b to hold at the same time, so the answer is ∅, i.e., the relation that never holds.

<a id="b48"></a>

<strong>f)</strong> Reasoning as in part (e), we want $R_2\cap \overline{R_1}=R_2\cap R_4$, which is R<sub>5</sub> (this was part (c)).

<a id="b49"></a>

<strong>g)</strong> Recall that $R_1\oplus R_3=(R_1\cap \overline{R_3})\cup (R_3\cap \overline{R_1})$. We see that $R_1\cap \overline{R_3}=R_1\cap R_2=R_1$, and $R_3\cap \overline{R_1}=$ R<sub>3</sub> ∩ R<sub>4</sub> = R<sub>3</sub>. Thus our answer is R<sub>1</sub> ∪ R<sub>3</sub> = R<sub>6</sub> (as in part (a)).

<a id="b50"></a>

<strong>h)</strong> Recall that $R_2\oplus R_4=(R_2\cap \overline{R_4})\cup (R_4\cap \overline{R_2})$. We see that $R_2\cap \overline{R_4}=R_2\cap R_1=R_1$, and $R_4\cap \overline{R_2}=$ R<sub>4</sub> ∩ R<sub>3</sub> = R<sub>3</sub>. Thus our answer is R<sub>1</sub> ∪ R<sub>3</sub> = R<sub>6</sub> (as in part (a)).

<a id="b51"></a>

<strong>36.</strong> Recall that the composition of two relations all defined on a common set is defined as follows: (a, c) ∈ S ◦ R if and only if there is some element b such that (a, b) ∈ R and (b, c) ∈ S. We have to apply this in each case.

[原题](dm-9-1.md#b225)

<a id="b52"></a>

<strong>a)</strong> For (a, c) to be in R<sub>1</sub> ◦ R<sub>1</sub>, we must find an element b such that (a, b) ∈ R<sub>1</sub> and (b, c) ∈ R<sub>1</sub>. This means that a &gt; b and b &gt; c. Clearly this can be done if and only if a &gt; c to begin with. But that is precisely the statement that (a, c) ∈ R<sub>1</sub>. Therefore we have R<sub>1</sub> ◦ R<sub>1</sub> = R<sub>1</sub>. We can interpret (part of) this as showing that R<sub>1</sub> is transitive.

<a id="b53"></a>

<strong>b)</strong> For (a, c) to be in R<sub>1</sub> ◦ R<sub>2</sub>, we must find an element b such that (a, b) ∈ R<sub>2</sub> and (b, c) ∈ R<sub>1</sub>. This means that a ≥ b and b &gt; c. Clearly this can be done if and only if a &gt; c to begin with. But that is precisely the statement that (a, c) ∈ R<sub>1</sub>. Therefore we have R<sub>1</sub> ◦ R<sub>2</sub> = R<sub>1</sub>.

<a id="b54"></a>

<strong>c)</strong> For (a, c) to be in R<sub>1</sub> ◦ R<sub>3</sub>, we must find an element b such that (a, b) ∈ R<sub>3</sub> and (b, c) ∈ R<sub>1</sub>. This means that a &lt; b and b &gt; c. Clearly this can always be done simply by choosing b to be large enough. Therefore we have R<sub>1</sub> ◦ R<sub>3</sub> = <strong>R</strong><sup>2</sup>, the relation that always holds.

<a id="b55"></a>

<strong>d)</strong> For (a, c) to be in R<sub>1</sub> ◦ R<sub>4</sub>, we must find an element b such that (a, b) ∈ R<sub>4</sub> and (b, c) ∈ R<sub>1</sub>. This means that a ≤ b and b &gt; c. Clearly this can always be done simply by choosing b to be large enough. Therefore we have R<sub>1</sub> ◦ R<sub>4</sub> = <strong>R</strong><sup>2</sup>, the relation that always holds.

<a id="b56"></a>

<strong>e)</strong> For (a, c) to be in R<sub>1</sub> ◦ R<sub>5</sub>, we must find an element b such that (a, b) ∈ R<sub>5</sub> and (b, c) ∈ R<sub>1</sub>. This means that a = b and b &gt; c. Clearly this can be done if and only if a &gt; c to begin with (choose b = a). But that is precisely the statement that (a, c) ∈ R<sub>1</sub>. Therefore we have R<sub>1</sub> ◦ R<sub>5</sub> = R<sub>1</sub>. One way to look at this is to say that R<sub>5</sub>, the equality relation, acts as an identity for the composition operation (on the right—although it is also an identity on the left as well).

<a id="b57"></a>

<strong>f)</strong> For (a, c) to be in R<sub>1</sub> ◦ R<sub>6</sub>, we must find an element b such that (a, b) ∈ R<sub>6</sub> and (b, c) ∈ R<sub>1</sub>. This means that a ≠ b and b &gt; c. Clearly this can always be done simply by choosing b to be large enough. Therefore we have R<sub>1</sub> ◦ R<sub>6</sub> = <strong>R</strong><sup>2</sup>, the relation that always holds.

<a id="b58"></a>

<strong>g)</strong> For (a, c) to be in R<sub>2</sub> ◦ R<sub>3</sub>, we must find an element b such that (a, b) ∈ R<sub>3</sub> and (b, c) ∈ R<sub>2</sub>. This means that a &lt; b and b ≥ c. Clearly this can always be done simply by choosing b to be large enough. Therefore we have R<sub>2</sub> ◦ R<sub>3</sub> = <strong>R</strong><sup>2</sup>, the relation that always holds.

<a id="b59"></a>

<strong>h)</strong> For (a, c) to be in R<sub>3</sub> ◦ R<sub>3</sub>, we must find an element b such that (a, b) ∈ R<sub>3</sub> and (b, c) ∈ R<sub>3</sub>. This means that a &lt; b and b &lt; c. Clearly this can be done if and only if a &lt; c to begin with. But that is precisely the statement that (a, c) ∈ R<sub>3</sub>. Therefore we have R<sub>3</sub> ◦ R<sub>3</sub> = R<sub>3</sub>. We can interpret (part of) this as showing that R<sub>3</sub> is transitive.

<a id="b60"></a>

<strong>38.</strong> Note that these relations all describe the usual inequalities and equality on real numbers, and “less than,” “less than or equal to,” “greater than,” “greater than or equal to,” and “equal to” are all transitive relations on real numbers (see, for example, Example 14 or [Appendix 1](dm-app-1.md)). Consequently, by Theorem 1, for i = 1, 2, 3, 4, 5, $R_i^2\subseteq R_i$. On the other hand, we observe that the average of two real numbers is between those numbers (or equal to them if the two numbers are equal). So for i = 1, 2, 3, 4, 5, if (a, b) ∈ R<sub>i</sub>, then $(a,\frac{a+b}2),(\frac{a+b}2,b)\in R_i$, and thus transitivity implies that $(a,b)\in R_i^2$.

[原题](dm-9-1.md#b243)

<a id="b61"></a>

The relation R<sub>6</sub> is different. By definition of the relation, R<sub>6</sub> ⊆ <strong>R</strong><sup>2</sup>. This is in fact an equality. For (a, b) ∈ <strong>R</strong><sup>2</sup>, choose any real number c different from both a and b (which themselves may be the same or different). Since a ≠ c and c ≠ b, (a, c) ∈ R<sub>6</sub> and (c, b) ∈ R<sub>6</sub>. Then, by definition of relation composition, (a, b) ∈ R<sub>6</sub> and we conclude R<sub>6</sub> = <strong>R</strong><sup>2</sup>.

<a id="b62"></a>

<strong>40.</strong> For (a, b) to be an element of R<sup>3</sup>, we must find people c and d such that (a, c) ∈ R, (c, d) ∈ R, and (d, b) ∈ R. In words, this says that a is the parent of someone who is the parent of someone who is the parent of b. More simply, a is a great-grandparent of b.

[原题](dm-9-1.md#b251)

<a id="b63"></a>

<strong>42.</strong> Note that these two relations are inverses of each other, since a is a multiple of b if and only if b divides a (see the preamble to Exercise 26).

[原题](dm-9-1.md#b253)

<a id="b64"></a>

<strong>a)</strong> The union of two relations is the union of these sets. Thus R<sub>1</sub> ∪R<sub>2</sub> holds between two integers if R<sub>1</sub> holds or R<sub>2</sub> holds (or both, it goes without saying). Thus (a, b) ∈ R<sub>1</sub> ∪ R<sub>2</sub> if and only if a | b or b | a. There is not a good easier way to state this.

<a id="b65"></a>

<strong>b)</strong> The intersection of two relations is the intersection of these sets. Thus R<sub>1</sub> ∩R<sub>2</sub> holds between two integers if R<sub>1</sub> holds and R<sub>2</sub> holds. Thus (a, b) ∈ R<sub>1</sub> ∩ R<sub>2</sub> if and only if a | b and b | a. This happens if and only if a = ±b and a ≠ 0.

<a id="b66"></a>

<strong>c)</strong> By definition $R_1-R_2=R_1\cap \overline{R_2}$. Thus this relation holds between two integers if R<sub>1</sub> holds and R<sub>2</sub> does not hold. We can write this in symbols by saying that (a, b) ∈ R<sub>1</sub> − R<sub>2</sub> if and only if a | b and b ∤ a. This is equivalent to saying that a | b and a ≠ ±b.

<a id="b67"></a>

<strong>d)</strong> By definition $R_2-R_1=R_2\cap \overline{R_1}$. Thus this relation holds between two integers if R<sub>2</sub> holds and R<sub>1</sub> does not hold. We can write this in symbols by saying that (a, b) ∈ R<sub>2</sub> − R<sub>1</sub> if and only if b | a and a ∤ b. This is equivalent to saying that b | a and a ≠ ±b.

<a id="b68"></a>

<strong>e)</strong> We know that R<sub>1</sub> ⊕ R<sub>2</sub> = (R<sub>1</sub> − R<sub>2</sub>) ∪ (R<sub>2</sub> − R<sub>1</sub>), so we look at our solutions to part (c) and part (d). Thus this relation holds between two integers if R<sub>1</sub> holds and R<sub>2</sub> does not hold, or vice versa. This happens if and only if a | b or b | a, but a ≠ ±b.

<a id="b69"></a>

<strong>44.</strong> These are just the 16 different subsets of {(0, 0), (0, 1), (1, 0), (1, 1)}.

[原题](dm-9-1.md#b265)

<a id="b70"></a>

1\.

$$
\emptyset
$$

<a id="b71"></a>

2\.

$$
\{ (0, 0)\}
$$

<a id="b72"></a>

3\.

$$
\{ (0, 1)\}
$$

<a id="b73"></a>

4\.

$$
\{ (1, 0)\}
$$

<a id="b74"></a>

5\.

$$
\{ (1, 1)\}
$$

<a id="b75"></a>

6\.

$$
\{ (0, 0), (0, 1)\}
$$

<a id="b76"></a>

7\.

$$
\{ (0, 0), (1, 0)\}
$$

<a id="b77"></a>

8\.

$$
\{ (0, 0), (1, 1)\}
$$

<a id="b78"></a>

9\.

$$
\{ (0, 1), (1, 0)\}
$$

<a id="b79"></a>

10\.

$$
\{ (0, 1), (1, 1)\}
$$

<a id="b80"></a>

11\.

$$
\{ (1, 0), (1, 1)\}
$$

<a id="b81"></a>

12\.

$$
\{ (0, 0), (0, 1), (1, 0)\}
$$

<a id="b82"></a>

13\.

$$
\{ (0, 0), (0, 1), (1, 1)\}
$$

<a id="b83"></a>

14\.

$$
\{ (0, 0), (1, 0), (1, 1)\}
$$

<a id="b84"></a>

15\.

$$
\{ (0, 1), (1, 0), (1, 1)\}
$$

<a id="b85"></a>

16\.

$$
\{ (0, 0), (0, 1), (1, 0), (1, 1)\}
$$

<a id="b86"></a>

<strong>46.</strong> We list the relations by number as given in the solution above.

[原题](dm-9-1.md#b267)

<a id="b87"></a>

<strong>a)</strong> 8, 13, 14, 16 <strong>b)</strong> 1, 3, 4, 9 <strong>c)</strong> 1, 2, 5, 8, 9, 12, 15, 16

<a id="b88"></a>

<strong>d)</strong> 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 13, 14 <strong>e)</strong> 1, 3, 4 <strong>f)</strong> 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 13, 14, 16

<a id="b89"></a>

<strong>48.</strong> This is similar to Example 16 in this section. A relation on a set S with n elements is a subset of S×S. Since S × S has n<sup>2</sup> elements, so there are $2^{n^2}$ relations on S if no restrictions are imposed. One might observe here that the condition that a ≠ b is not relevant.

[原题](dm-9-1.md#b276)

<a id="b90"></a>

<strong>a)</strong> Half of these relations contain (a, b) and half do not, so the answer is $2^{n^2}/2=2^{n^2-1}$. Looking at it another way, we see that there are n<sup>2</sup> − 1 choices involved in specifying such a relation, since we have no choice about (a, b).

<a id="b91"></a>

<strong>b)</strong> The analysis and answer are exactly the same as in part (a).

<a id="b92"></a>

<strong>c)</strong> Of the n<sup>2</sup> possible pairs to put in R, exactly n of them have a as their first element. We must use none of these, so there are n<sup>2</sup> − n pairs that we are free to work with. Therefore there are $2^{n^2-n}$ possible choices for R.

<a id="b93"></a>

<strong>d)</strong> By part (c) we know that there are $2^{n^2-n}$ relations that do not contain at least one ordered pair with a as its first element, so all the other relations, namely $2^{n^2}-2^{n^2-n}$ of them, do contain at least one ordered pair with a as its first element.

<a id="b94"></a>

<strong>e)</strong> We reason as in part (c). There are n ordered pairs that have a as their first element, and n more that have b as their second element, although this counts (a, b) twice, so there are a total of 2n − 1 pairs that violate the condition. This means that there are n<sup>2</sup> −2n + 1 = (n−1)<sup>2</sup> pairs that we are free to choose for R. Thus the answer is $2^{(n-1)^2}$. Another way to look at this is to visualize the matrix representing R. The a<sup>th</sup> row must be all 0’s, as must the b<sup>th</sup> column. If we cross out that row and column we have in effect an n − 1 by n − 1 matrix, with (n − 1)<sup>2</sup> entries. Since we can fill each entry with either a 0 or a 1, there are $2^{(n-1)^2}$ choices for specifying S.

<a id="b95"></a>

<strong>f)</strong> This is the opposite condition from part (e). Therefore reasoning as in part (d), we have $2^{n^2}-2^{(n-1)^2}$ possible relations.

<a id="b96"></a>

<strong>50. a)</strong> There are two relations on a set with only one element, and they are both transitive.

[原题](dm-9-1.md#b290)

<a id="b97"></a>

<strong>b)</strong> There are 16 relations on a set with two elements, and we saw in Exercise 46f that 13 of them are transitive.

<a id="b98"></a>

<strong>c)</strong> For n = 3 there are $2^{3^2}=512$ relations. One way to find out how many of them are transitive is to use a computer to generate them all and check each one for transitivity. If we do this, then we find that 171 of them are transitive. Doing this by hand is not pleasant, since there are many cases to consider.

<a id="b99"></a>

<strong>52. a)</strong> Since R contains all the pairs (x, x), so does R ∪ S. Therefore R ∪ S is reflexive.

[原题](dm-9-1.md#b297)

<a id="b100"></a>

<strong>b)</strong> Since R and S each contain all the pairs (x, x), so does R ∩ S. Therefore R ∩ S is reflexive.

<a id="b101"></a>

<strong>c)</strong> Since R and S each contain all the pairs (x, x), we know that R⊕S contains none of these pairs. Therefore R ⊕ S is irreflexive.

<a id="b102"></a>

<strong>d)</strong> Since R and S each contain all the pairs (x, x), we know that R−S contains none of these pairs. Therefore R − S is irreflexive.

<a id="b103"></a>

<strong>e)</strong> Since R and S each contain all the pairs (x, x), so does S ◦ R. Therefore S ◦ R is reflexive.

<a id="b104"></a>

<strong>54.</strong> By definition, to say that R is antisymmetric is to say that R ∩ R<sup>−1</sup> contains only pairs of the form (a, a). The statement we are asked to prove is just a rephrasing of this.

[原题](dm-9-1.md#b304)

<a id="b105"></a>

<strong>56.</strong> This is immediate from the definition, since R is reflexive if and only if it contains all the pairs (x, x), which in turn happens if and only if R̅ contains none of these pairs, i.e., R̅ is irreflexive.

[原题](dm-9-1.md#b306)

<a id="b106"></a>

<strong>58.</strong> We just apply the definition each time. We find that R<sup>2</sup> contains all the pairs in {1, 2, 3, 4, 5} × {1, 2, 3, 4, 5} except (2, 3) and (4, 5); and R<sup>3</sup>, R<sup>4</sup>, and R<sup>5</sup> contain all the pairs.

[原题](dm-9-1.md#b308)

<a id="b107"></a>

<strong>60.</strong> We prove this by induction on n. There is nothing to prove in the basis step (n = 1). Assume the inductive hypothesis that R<sup>n</sup> is symmetric, and let (a, c) ∈ R<sup>n+1</sup> = R<sup>n</sup> ◦ R. Then there is a b ∈ A such that (a, b) ∈ R and (b, c) ∈ R<sup>n</sup>. Since R<sup>n</sup> and R are symmetric, (b, a) ∈ R and (c, b) ∈ R<sup>n</sup>. Thus by definition (c, a) ∈ R ◦ R<sup>n</sup>. We will have completed the proof if we can show that R ◦ R<sup>n</sup> = R<sup>n+1</sup>. This we do in two steps. First, composition of relations is associative, that is, (R ◦ S) ◦ T = R ◦ (S ◦ T) for all relations with appropriate domains and codomains. (The proof of this is straightforward applications of the definition.) Second we show that R ◦ R<sup>n</sup> = R<sup>n+1</sup> by induction on n. Again the basis step is trivial. Under the inductive hypothesis, then, R ◦ R<sup>n+1</sup> = R ◦ (R<sup>n</sup> ◦ R) = (R ◦ R<sup>n</sup>) ◦ R = R<sup>n+1</sup> ◦ R = R<sup>n+2</sup>, as desired.

[原题](dm-9-1.md#b314)

<a id="b108"></a>

<strong>62.</strong> First note that, given a set A of n elements, there are n<sup>2</sup> ordered pairs in A<sup>2</sup>, and thus $2^{n^2}$ possible relations on A. Given a relation R, we can determine whether it is transitive by checking all ordered triples (x, y, z) of elements of the set A. If R(x, y) and R(y, z) are ever both in the relation but R(x, z) is not, then we know that the relation is not transitive. On the other hand, if the relation passes the test for all triples, then the relation is transitive. Since there are n<sup>3</sup> triples to check for each of the $2^{n^2}$ relations, the algorithm is $O(2^{n^2}n^3)$.

[原题](dm-9-1.md#b316)
