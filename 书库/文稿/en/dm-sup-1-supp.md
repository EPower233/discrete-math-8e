# Supplementary Exercises for Chapter 1

原版第 35–37 页 · [中文](../zh/dm-sup-1-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> The truth table is as follows.

[原题](dm-1-review.md#b108)

<a id="b1"></a>

| p | q | r | p ∨ q | p ∧ ¬r | (p ∨ q) → (p ∧ ¬r) |
| --- | --- | --- | --- | --- | --- |
| T | T | T | T | F | F |
| T | T | F | T | T | T |
| T | F | T | T | F | F |
| T | F | F | T | T | T |
| F | T | T | T | F | F |
| F | T | F | T | F | F |
| F | F | T | F | F | T |
| F | F | F | F | F | T |

<a id="b2"></a>

<strong>4. a)</strong> The converse is “If I drive to work today, then it will rain.” The contrapositive is “If I do not drive to work today, then it will not rain.” The inverse is “If it does not rain today, then I will not drive to work.”

[原题](dm-1-review.md#b112)

<a id="b3"></a>

<strong>b)</strong> The converse is “If x ≥ 0 then |x| = x.” The contrapositive is “If x &lt; 0 then |x| ≠ x.” The inverse is “If |x| ≠ x, then x &lt; 0.”

<a id="b4"></a>

<strong>c)</strong> The converse is “If n<sup>2</sup> is greater than 9, then n is greater than 3.” The contrapositive is “If n<sup>2</sup> is not greater than 9, then n is not greater than 3.” The inverse is “If n is not greater than 3, then n<sup>2</sup> is not greater than 9.”

<a id="b5"></a>

<strong>6.</strong> The inverse of p → q is ¬p → ¬q. Therefore the inverse of the inverse is ¬¬p → ¬¬q, which is equivalent to p → q (the original proposition). The converse of p → q is q → p. Therefore the inverse of the converse is ¬q → ¬p, which is the contrapositive of the original proposition. The inverse of the contrapositive is q → p, which is the same as the converse of the original statement.

[原题](dm-1-review.md#b117)

<a id="b6"></a>

<strong>8.</strong> Let t be “Sergei takes the job offer,” let b be “Sergei gets a signing bonus,” and let h be “Sergei will receive a higher salary.” The given statements are t → b, t → h, b → ¬h, and t. By modus ponens we can conclude b and h from the first two conditional statements, and therefore we can conclude ¬h from the third conditional statement. We now have the contradiction h ∧ ¬h, so these statements are inconsistent.

[原题](dm-1-review.md#b119)

<a id="b7"></a>

<strong>10.</strong> We make a table of the eight possibilities for p, q, and r, showing the truth values of the three propositions.

[原题](dm-1-review.md#b122)

<a id="b8"></a>

| p | q | r | p → q | ¬(p ∨ r) ∨ q | q |
| --- | --- | --- | --- | --- | --- |
| T | T | T | T | T | T |
| T | T | F | T | T | T |
| T | F | T | F | F | T |
| T | F | F | F | F | T |
| F | T | T | T | T | F |
| F | T | F | T | T | F |
| F | F | T | T | F | F |
| F | F | F | T | T | F |

<a id="b9"></a>

If we look at the first row of the table, we see that if the student accepts all three propositions, then the resulting commitments are consistent, because the propositions are all true in this case in which p, q, and r are all true. Similarly, looking at the sixth row of the table, where p and r are false but q is true, we see that a student who accepts the first two propositions and rejects the third also wins. Scanning the entire table, we see that the winning answers are accept-accept-accept, reject-reject-accept, accept-accept-reject, and accept-reject-reject.

<a id="b10"></a>

<strong>12.</strong> As we saw from the examples in the previous exercises, one winning strategy is just to assume that all the variables are true and answer “accept” or “reject” according to whether the given proposition is true or false.

[原题](dm-1-review.md#b124)

<a id="b11"></a>

<strong>14.</strong> A knight would never claim that she is a knave, so we know that Anita is a knave. Because she is lying and the first part of her conjunction is true, it must be the second part that is false, and so Bohan must be a knave. If Carmen were a knight, then Bohan’s statement would be true; because Bohan is a knave, we know that that cannot be, so we conclude that Carmen is also a knave.

[原题](dm-1-review.md#b127)

<a id="b12"></a>

<strong>16.</strong> If S is a proposition, then it is either true or false. If S is false, then the statement “If S is true, then unicorns live” is vacuously true; but this statement <em>is</em> S, so we would have a contradiction. Therefore S is true, so the statement “If S is true, then unicorns live” is true and has a true hypothesis. Hence it has a true conclusion (modus ponens), and so unicorns live. But we know that unicorns do not live. It follows that S cannot be a proposition.

[原题](dm-1-review.md#b130)

<a id="b13"></a>

<strong>18.</strong> From the given information we know that p<sub>1</sub>, p<sub>3</sub>, p<sub>5</sub>, . .. are true and p<sub>2</sub>, p<sub>4</sub>, p<sub>6</sub>, . .. are false. Therefore p<sub>i</sub> ∧ p<sub>i+1</sub> is always false, and so the disjunction $\bigvee _{i=1}^{100}(p_i\land p_{i+1})$ is also false. On the other hand, p<sub>i</sub> ∨ p<sub>i+1</sub> is always true, and so the conjunction $\bigwedge _{i=1}^{100}(p_i\lor p_{i+1})$ is also true.

[原题](dm-1-review.md#b133)

<a id="b14"></a>

<strong>20. a)</strong> The answer is ∃xP(x) if we do not read any significance into the use of the plural, and, if we do, the answer would be ∃x∃y(P(x) ∧ P(y) ∧ x ≠ y).

[原题](dm-1-review.md#b135)

<a id="b15"></a>

<strong>b)</strong> ¬∀xP(x), or, equivalently, ∃x¬P(x) <strong>c)</strong> ∀yQ(y)

<a id="b16"></a>

<strong>d)</strong> ∀xP(x) (the class has nothing to do with it) <strong>e)</strong> ∃y¬Q(y)

<a id="b17"></a>

<strong>22.</strong> The given statement tells us that there are exactly two elements in the domain. Therefore the statement will be true as long as we choose the domain to be anything with size 2, such as the United States presidents named Bush.

[原题](dm-1-review.md#b148)

<a id="b18"></a>

<strong>24.</strong> We want to say that for every y, there do not exist four different people each of whom is the grandmother of y. Thus we have ∀x¬∃a∃b∃c∃d(a ≠ b∧a ≠ c∧a ≠ d∧b ≠ c∧b ≠ d∧c ≠ d∧G(a, y)∧G(b, y)∧G(c, y)∧G(d, y)).

[原题](dm-1-review.md#b150)

<a id="b19"></a>

<strong>26. a)</strong> Since there is no real number whose square is −1, it is true that there exist exactly 0 values of x such that x<sup>2</sup> = −1.

[原题](dm-1-review.md#b154)

<a id="b20"></a>

<strong>b)</strong> This is true, because 0 is the one and only value of x such that |x| = 0.

<a id="b21"></a>

<strong>c)</strong> This is true, because $\sqrt 2$ and $-\sqrt 2$ are the only values of x such that x<sup>2</sup> = 2.

<a id="b22"></a>

<strong>d)</strong> This is false, because there are more than three values of x such that x = |x|, namely all positive real numbers.

<a id="b23"></a>

<strong>28.</strong> Let us assume the hypothesis. This means that there is some x<sub>0</sub> such that P(x<sub>0</sub>, y) holds for all y. Then it is certainly true that for all y there exists an x such that P(x, y) is true, since in each case we can take x = x<sub>0</sub>. Note that the converse is not always a tautology, since the x in ∀y∃xP(x, y) can depend on y.

[原题](dm-1-review.md#b164)

<a id="b24"></a>

<strong>30.</strong> No. Here is an example. Let P(x, y) be x &gt; y, where we are talking about integers. Then for every y there does exist an x such that x &gt; y; we could take x = y + 1, for example. However, there does not exist an x such that for <em>every</em> y, x &gt; y; in other words, there is no superlarge integer (if for no other reason than that no integer can be larger than itself).

[原题](dm-1-review.md#b166)

<a id="b25"></a>

<strong>32. a)</strong> It will snow today, but I will not go skiing tomorrow.

[原题](dm-1-review.md#b168)

<a id="b26"></a>

<strong>b)</strong> Some person in this class does not understand mathematical induction.

<a id="b27"></a>

<strong>c)</strong> All students in this class like discrete mathematics.

<a id="b28"></a>

<strong>d)</strong> There is some mathematics class in which all the students stay awake during lectures.

<a id="b29"></a>

<strong>34.</strong> Let W(r) means that room r is painted white. Let I(r, b) mean that room r is in building b. Let L(b, u) mean that building b is on the campus of United States university u. Then the statement is that there is some university u and some building on the campus of u such that every room in b is painted white. In symbols this is ∃u∃b(L(b, u) ∧ ∀r(I(r, b) → W(r))).

[原题](dm-1-review.md#b174)

<a id="b30"></a>

<strong>36.</strong> To say that there are exactly two elements that make the statement true is to say that two elements exist that make the statement true, and that every element that makes the statement true is one of these two elements. More compactly, we can phrase the last part by saying that an element makes the statement true if and only if it is one of these two elements. In symbols this is ∃x∃y(x ≠ y ∧ ∀z(P(z) ↔ (z = x ∨ z = y))). In English we might express the rule as follows. The hypotheses are that P(x) and P(y) are both true, that x ≠ y, and that every z that satisfies P(z) must be either x or y. The conclusion is that there are exactly two elements that make P true.

[原题](dm-1-review.md#b176)

<a id="b31"></a>

<strong>38.</strong> We give a proof by contraposition. If x is rational, then x = p/q for some integers p and q with q ≠ 0. Then x<sup>3</sup> = p<sup>3</sup>/q<sup>3</sup>, and we have expressed x<sup>3</sup> as the quotient of two integers, the second of which is not zero. This by definition means that x<sup>3</sup> is rational, and that completes the proof of the contrapositive of the original statement.

[原题](dm-1-review.md#b178)

<a id="b32"></a>

<strong>40.</strong> Let m be the square root of n, rounded down if it is not a whole number. (In the notation to be introduced in [Section 2.3](dm-2-3.md), we are letting $m=\lfloor \sqrt n\rfloor$.) We can see that this is the unique solution in a couple of ways. First, clearly the different choices of m correspond to a partition of <strong>N</strong>, namely into {0}, {1, 2, 3}, {4, 5, 6, 7, 8}, {9, 10, 11, 12, 13, 14, 15}, . . .. So every n is in exactly one of these sets. Alternatively, take the square root of the given inequalities to give $m\le \sqrt n<m+1$. That m is then the floor of $\sqrt n$ (and that m is unique) follows from statement (1a) of [Table 1](dm-2-3.md#b159) in [Section 2.3](dm-2-3.md).

[原题](dm-1-review.md#b180)

<a id="b33"></a>

<strong>42.</strong> A constructive proof seems indicated. We can look for examples by hand or with a computer program. The smallest ones to be found are 50 = 5<sup>2</sup> + 5<sup>2</sup> = 1<sup>2</sup> + 7<sup>2</sup> and 65 = 4<sup>2</sup> + 7<sup>2</sup> = 1<sup>2</sup> + 8<sup>2</sup>.

[原题](dm-1-review.md#b182)

<a id="b34"></a>

<strong>44.</strong> We claim that the number 7 is not the sum of at most two squares and a cube. The first two positive squares are 1 and 4, and the first positive cube is 1, and these are the only numbers that could be used in forming the sum. Clearly no sum of three or fewer of these is 7. This counterexample disproves the statement.

[原题](dm-1-review.md#b184)

<a id="b35"></a>

<strong>46.</strong> We give a proof by contradiction. If $\sqrt 2+\sqrt 3$ were rational, then so would be its square, which is $5+2\sqrt 6$. Subtracting 5 and dividing by 2 then shows that $\sqrt 6$ is rational, but this contradicts the theorem we are told to assume.

[原题](dm-1-review.md#b186)
