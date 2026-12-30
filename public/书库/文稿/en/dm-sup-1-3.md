# 1.3 Propositional Equivalences

原版第 10–15 页 · [中文](../zh/dm-sup-1-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> There are two cases. If p is true, then ¬(¬p) is the negation of a false proposition, hence true. Similarly, if p is false, then ¬(¬p) is also false. Therefore the two propositions are logically equivalent.

[原题](dm-1-3.md#b151)

<a id="b1"></a>

<strong>4. a)</strong> We construct the relevant truth table and note that the fifth and seventh columns are identical.

[原题](dm-1-3.md#b155)

<a id="b2"></a>

| p | q | r | p ∨ q | (p ∨ q) ∨ r | q ∨ r | p ∨ (q ∨ r) |
| --- | --- | --- | --- | --- | --- | --- |
| T | T | T | T | T | T | T |
| T | T | F | T | T | T | T |
| T | F | T | T | T | T | T |
| T | F | F | T | T | F | T |
| F | T | T | T | T | T | T |
| F | T | F | T | T | T | T |
| F | F | T | F | T | T | T |
| F | F | F | F | F | F | F |

<a id="b3"></a>

<strong>b)</strong> Again we construct the relevant truth table and note that the fifth and seventh columns are identical.

<a id="b4"></a>

| p | q | r | p ∧ q | (p ∧ q) ∧ r | q ∧ r | p ∧ (q ∧ r) |
| --- | --- | --- | --- | --- | --- | --- |
| T | T | T | T | T | T | T |
| T | T | F | T | F | F | F |
| T | F | T | F | F | F | F |
| T | F | F | F | F | F | F |
| F | T | T | F | F | T | F |
| F | T | F | F | F | F | F |
| F | F | T | F | F | F | F |
| F | F | F | F | F | F | F |

<a id="b5"></a>

<strong>6.</strong> We see that the fourth and seventh columns are identical.

[原题](dm-1-3.md#b159)

<a id="b6"></a>

| p | q | p ∧ q | ¬(p ∧ q) | ¬p | ¬q | ¬p ∨ ¬q |
| --- | --- | --- | --- | --- | --- | --- |
| T | T | T | F | F | F | F |
| T | F | F | T | F | T | T |
| F | T | F | T | T | F | T |
| F | F | F | T | T | T | T |

<a id="b7"></a>

<strong>8.</strong> We need to negate each part and swap “and” with “or.”

[原题](dm-1-3.md#b165)

<a id="b8"></a>

<strong>a)</strong> Kwame will not take a job in industry and will not go to graduate school.

<a id="b9"></a>

<strong>b)</strong> Yoshiko does not know Java or does not know calculus.

<a id="b10"></a>

<strong>c)</strong> James is not young, or he is not strong.

<a id="b11"></a>

<strong>d)</strong> Rita will not move to Oregon and will not move to Washington.

<a id="b12"></a>

<strong>10.</strong> We apply the equivalence p → q ≡ ¬p ∨ q to the conditionals in the original statements.

[原题](dm-1-3.md#b174)

<a id="b13"></a>

<strong>a)</strong>

$$
\neg p \to \neg q \equiv p \lor \neg q
$$

<a id="b14"></a>

<strong>b)</strong> (p ∨ q) → ¬p ≡ ¬(p ∨ q) ∨ ¬p by the conditional-disjunction equivalence

<a id="b15"></a>

|   |   |
| --- | --- |
| ≡ (¬p ∧ ¬q) ∨ ¬p | by the second De Morgan’s law |
| ≡ ¬p | by the first absorption law |

<a id="b16"></a>

<strong>c)</strong> (p → ¬q) → (¬p → q) ≡ ¬(p → ¬q) ∨ (¬p → q) by the conditional-disjunction equivalence

<a id="b17"></a>

|   |   |
| --- | --- |
| ≡ ¬(¬p ∨ ¬q) ∨ (¬¬p ∨ q) | by the conditional-disjunction equivalence |
| ≡ (p ∧ q) ∨ (p ∨ q) | by the double negation and De Morgan’s laws |
| ≡ (p ∧ q) ∨ p ∨ q | by the associative law |
| ≡ p ∨ q | by the absorbtion law |

<a id="b18"></a>

<strong>12.</strong> We construct a truth table for each conditional statement and note that the relevant column contains only T’s. For part (a) we have the following table.

[原题](dm-1-3.md#b185)

<a id="b19"></a>

| p | q | ¬p | p ∨ q | ¬p ∧ (p ∨ q) | \[¬p ∧ (p ∨ q)\] → q |
| --- | --- | --- | --- | --- | --- |
| T | T | F | T | F | T |
| T | F | F | T | F | T |
| F | T | T | T | T | T |
| F | F | T | F | F | T |

<a id="b20"></a>

For part (b) we have the following table.

<a id="b21"></a>

| p | q | r | p → q | q → r | (p → q) ∧ (q → r) | p → r | \[(p → q) ∧ (q → r)\] → (p → r) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T | T | T | T | T | T | T | T |
| T | T | F | T | F | F | F | T |
| T | F | T | F | T | F | T | T |
| T | F | F | F | T | F | F | T |
| F | T | T | T | T | T | T | T |
| F | T | F | T | F | F | T | T |
| F | F | T | T | T | T | T | T |
| F | F | F | T | T | T | T | T |

<a id="b22"></a>

For part (c) we have the following table.

<a id="b23"></a>

| p | q | p → q | p ∧ (p → q) | \[p ∧ (p → q)\] → q |
| --- | --- | --- | --- | --- |
| T | T | T | T | T |
| T | F | F | F | T |
| F | T | T | F | T |
| F | F | T | F | T |

<a id="b24"></a>

For part (d) we have the following table. We have omitted some intermediate steps to make the table fit.

<a id="b25"></a>

| p | q | r | (p ∨ q) ∧ (p → r) ∧ (p → r) | \[(p ∨ q) ∧ (p → r) ∧ (p → r)\] → r |
| --- | --- | --- | --- | --- |
| T | T | T | T | T |
| T | T | F | F | T |
| T | F | T | T | T |
| T | F | F | F | T |
| F | T | T | T | T |
| F | T | F | F | T |
| F | F | T | F | T |
| F | F | F | F | T |

<a id="b26"></a>

<strong>14.</strong> The instructions are to use the fact that the only way a conditional statement can be false is for the hypothesis to be true and the conclusion to be false; hence it is sufficient to show that it cannot be that the hypothesis is true and the conclusion is false.

[原题](dm-1-3.md#b191)

<a id="b27"></a>

<strong>a)</strong> If this were not a tautology, then ¬p ∧ (p ∨ q) would be true but q would be false. This cannot happen, because the truth of ¬p ∧ (p ∨ q) forces p to be false, which, when combined with the truth of p ∨ q, in turn forces q to be true, a contradiction.

<a id="b28"></a>

<strong>b)</strong> If this were not a tautology, then (p → q) ∧ (q → r) would be true but p → r would be false. For p → r to be false it must be that p is true and r is false. But p being true implies by the first expression that q is also true and hence that r is also true, a contradiction.

<a id="b29"></a>

<strong>c)</strong> If this were not a tautology, then p ∧ (p → q) would be true but q would be false. This cannot happen, because the first expression forces q to be true.

<a id="b30"></a>

<strong>d)</strong> If this were not a tautology, then (p∨q)∧(p → r)∧(q → r) would be true but r would be false. The first part of the hypothesis forces at least one of p and q to be true and the second and third parts then force r to be true, a contradiction.

<a id="b31"></a>

<strong>16.</strong> The solutions provided here use the conditional-disjunction equivalence as the initial step, but other approaches can be equally effective. Relevant equivalences are listed at each step, although commutativity and associativity are frequently used without comment.

[原题](dm-1-3.md#b193)

<a id="b32"></a>

<strong>a)</strong> \[¬p ∧ (p ∨ q)\] → q ≡ ¬\[¬p ∧ (p ∨ q)\] ∨ q by the conditional-disjunction equivalence

<a id="b33"></a>

|   |   |
| --- | --- |
| ≡ p ∨ ¬(p ∨ q) ∨ q | by a De Morgan’s law |
| ≡ (p ∨ q) ∨ ¬(p ∨ q) | by commutativity and associativity |
| ≡ <strong>T</strong> | by a negation law |

<a id="b34"></a>

<strong>b)</strong>

$$
[(p \to q) \land (q \to r)] \to (p \to r)
$$

<a id="b35"></a>

|   |   |
| --- | --- |
| ≡ ¬\[(p → q) ∧ (q → r)\] ∨ (p → r) | by the conditional-disjunction equivalence |
| ≡ ¬(p → q) ∨ ¬(q → r) ∨ (p → r) | by a De Morgan’s law |
| ≡ (p ∧ ¬q) ∨ (q ∧ ¬r) ∨ ¬p ∨ r | by the negation of conditionals and the conditional-disjunction equivalences |
| ≡ \[¬p ∨ (p ∧ ¬q)\] ∨ \[r ∨ (q ∧ ¬r)\] | by associativity |
| ≡ \[(¬p ∨ p) ∧ (¬p ∨ ¬q)\] ∨ \[(r ∨ q) ∧ (r ∨ ¬r)\] | by a distributive law |
| ≡ \[<strong>T</strong> ∧ (¬p ∨ ¬q)\] ∨ \[(r ∨ q) ∧ <strong>T</strong>\] | by a negation law |
| ≡ (¬p ∨ ¬q) ∨ (r ∨ q) | by an identity law |
| ≡ (¬p ∨ r) ∨ (¬q ∨ q) | by associativity |
| ≡ (¬p ∨ r) ∨ <strong>T</strong> | by a negation law |
| ≡ <strong>T</strong> | by a domination law |

<a id="b36"></a>

<strong>c)</strong> \[p ∧ (p → q)\] → q ≡ ¬\[p ∧ (p → q)\] ∨ q by the conditional-disjunction equivalence

<a id="b37"></a>

|   |   |
| --- | --- |
| ≡ ¬p ∨ ¬(p → q) ∨ q | by a De Morgan’s law |
| ≡ (¬p ∨ q) ∨ ¬(p → q) | by commutativity and associativity |
| ≡ (p → q) ∨ ¬(p → q) | by the conditional-disjunction equivalence |
| ≡ <strong>T</strong> | by a negation law |

<a id="b38"></a>

<strong>d)</strong>

$$
[(p \lor q) \land (p \to r) \land (q \to r)] \to r
$$

<a id="b39"></a>

|   |   |
| --- | --- |
| ≡ ¬\[(p ∨ q) ∧ (p → r) ∧ (q → r)\] ∨ r | by the conditional-disjunction equivalence |
| ≡ ¬(p ∨ q) ∨ ¬(p → r) ∨ ¬(q → r) ∨ r | by a De Morgan’s law |
| ≡ ¬(p ∨ q) ∨ \[(p ∧ ¬r) ∨ r\] ∨ \[(q ∧ ¬r) ∨ r\] | by an idempotent law, commutativity, and associativity |
| ≡ ¬(p ∨ q) ∨ \[(p ∨ r) ∧ (¬r ∨ r)\] ∨ \[(q ∨ r) ∧ (¬r ∨ r)\] | by a distributive law |
| ≡ ¬(p ∨ q) ∨ \[(p ∨ r) ∧ <strong>T</strong>\] ∨ \[(q ∨ r) ∧ <strong>T</strong>\] | by a negation law |
| ≡ ¬(p ∨ q) ∨ (p ∨ r) ∨ (q ∨ r) | by an identity law |
| ≡ ¬(p ∨ q) ∨ (p ∨ q) ∨ r | by associativity and an idempotent law |
| ≡ <strong>T</strong> ∨ r | by a negation law |
| ≡ <strong>T</strong> | by a domination law |

<a id="b40"></a>

<strong>18.</strong> This is not a tautology. It is saying that knowing that the hypothesis of an conditional statement is false allows us to conclude that the conclusion is also false, and we know that this is not valid reasoning. To show that it is not a tautology, we need to find truth assignments for p and q that make the entire proposition false. Since this is possible only if the conclusion if false, we want to let q be true; and since we want the hypothesis to be true, we must also let p be false. It is easy to check that if, indeed, p is false and q is true, then the conditional statement is false. Therefore it is not a tautology.

[原题](dm-1-3.md#b197)

<a id="b41"></a>

<strong>20.</strong> The first of these propositions is true if and only if p and q have the same truth value. The second is true if and only if either p and q are both true, or p and q are both false. Clearly these two conditions are saying the same thing.

[原题](dm-1-3.md#b200)

<a id="b42"></a>

<strong>22.</strong> It is easy to see from the definitions of conditional statement and negation that each of these propositions is false in the case in which p is true and q is false, and true in the other three cases. Therefore the two propositions are logically equivalent.

[原题](dm-1-3.md#b202)

<a id="b43"></a>

<strong>24.</strong> It is easy to see from the definitions of the logical operations involved here that each of these propositions is true in the cases in which p and q have the same truth value, and false in the cases in which p and q have opposite truth values. Therefore the two propositions are logically equivalent.

[原题](dm-1-3.md#b204)

<a id="b44"></a>

<strong>26.</strong> Suppose that (p → q) ∧ (p → r) is true. We want to show that p → (q ∧ r) is true, which means that we want to show that q ∧ r is true whenever p is true. If p is true, since we know that both p → q and p → r are true from our assumption, we can conclude that q is true and that r is true. Therefore q ∧ r is true, as desired. Conversely, suppose that p → (q ∧ r) is true. We need to show that p → q is true and that p → r is true, which means that if p is true, then so are q and r. But this follows from p → (q ∧ r).

[原题](dm-1-3.md#b206)

<a id="b45"></a>

<strong>28.</strong> We determine exactly which rows of the truth table will have T as their entries. Note (p → q) ∨ (p → r) will be true when either of the conditional statements is true. The conditional statement will be true if p is false, or if q in one case or r in the other case is true, i.e., when q ∨ r is true, which is precisely when p → (q ∨ r) is true. Since the two propositions are true in exactly the same situations, they are logically equivalent.

[原题](dm-1-3.md#b208)

<a id="b46"></a>

<strong>30.</strong> Applying the third and first equivalences in Table 7, we have ¬p → (q → r) ≡ p ∨ (q → r) ≡ p ∨ ¬q ∨ r. Applying the first equivalence in Table 7 to q → (p ∨ r) shows that ¬q ∨ p ∨ r is equivalent to it. But these are equivalent by the commutative and associative laws.

[原题](dm-1-3.md#b210)

<a id="b47"></a>

<strong>32.</strong> We know that p ↔ q is true precisely when p and q have the same truth value. But this happens precisely when ¬p and ¬q have the same truth value, that is, ¬p ↔ ¬q.

[原题](dm-1-3.md#b212)

<a id="b48"></a>

<strong>34.</strong> The conclusion q ∨ r will be true in every case except when q and r are both false. But if q and r are both false, then one of p ∨ q or ¬p ∨ r is false, because one of p or ¬p is false. Thus in this case the hypothesis (p ∨ q) ∧ (¬p ∨ r) is false. An conditional statement in which the conclusion is true or the hypothesis is false is true, and that completes the argument.

[原题](dm-1-3.md#b214)

<a id="b49"></a>

<strong>36.</strong> We just need to find an assignment of truth values that makes one of these propositions true and the other false. We can let p be true and the other two variables be false. Then the first statement will be <strong>F</strong> → <strong>F</strong>, which is true, but the second will be <strong>F</strong> ∧ <strong>T</strong>, which is false.

[原题](dm-1-3.md#b216)

<a id="b50"></a>

<strong>38.</strong> We apply the rules stated in the preamble.

[原题](dm-1-3.md#b219)

<a id="b51"></a>

<strong>a)</strong>

$$
p \land \neg q
$$

<strong>b)</strong>

$$
p \lor (q \land (r \lor \mathbf{F}))
$$

<strong>c)</strong>

$$
(p \lor \neg q) \land (q \lor \mathbf{T})
$$

<a id="b52"></a>

<strong>40.</strong> If s has any occurrences of ∧, ∨, <strong>T</strong>, or <strong>F</strong>, then the process of forming the dual will change it. Therefore s<sup>∗</sup> = s if and only if s is simply one propositional variable (like p). A more difficult question is to determine when s<sup>∗</sup> will be logically equivalent to s. For example, p∨<strong>F</strong> is logically equivalent to its dual p∧<strong>T</strong>, because both are logically equivalent to p.

[原题](dm-1-3.md#b227)

<a id="b53"></a>

<strong>42.</strong> The table is in fact displayed so as to exhibit the duality. The two identity laws are duals of each other, the two domination laws are duals of each other, etc. The only law not listed with another, the double negation law, is its own dual, since there are no occurrences of ∧, ∨, <strong>T</strong>, or <strong>F</strong> to replace.

[原题](dm-1-3.md#b229)

<a id="b54"></a>

<strong>44.</strong> Following the hint, we easily see that the answer is p ∧ q ∧ ¬r.

[原题](dm-1-3.md#b231)

<a id="b55"></a>

<strong>46.</strong> The statement of the problem is really the solution. Each line of the truth table corresponds to exactly one combination of truth values for the n atomic propositions involved. We can write down a conjunction that is true precisely in this case, namely the conjunction of all the atomic propositions that are true and the negations of all the atomic propositions that are false. If we do this for <em>each</em> line of the truth table for which the value of the compound proposition is to be true, and take the disjunction of the resulting propositions, then we have the desired proposition in its disjunctive normal form.

[原题](dm-1-3.md#b233)

<a id="b56"></a>

<strong>48.</strong> Given a compound proposition p, we can, by Exercise 47, write down a proposition q that is logically equivalent to p and uses only ¬, ∧, and ∨. Now by De Morgan’s law we can get rid of all the ∨’s by replacing each occurrence of p<sub>1</sub> ∨ p<sub>2</sub> ∨ · · · ∨ p<sub>n</sub> with ¬(¬p<sub>1</sub> ∧ ¬p<sub>2</sub> ∧ · · · ∧ ¬p<sub>n</sub>).

[原题](dm-1-3.md#b236)

<a id="b57"></a>

<strong>50.</strong> We write down the truth table corresponding to the definition.

[原题](dm-1-3.md#b239)

<a id="b58"></a>

| p | q | p \| q |
| --- | --- | --- |
| T | T | F |
| T | F | T |
| F | T | T |
| F | F | T |

<a id="b59"></a>

<strong>52.</strong> We write down the truth table corresponding to the definition.

[原题](dm-1-3.md#b241)

<a id="b60"></a>

| p | q | p ↓ q |
| --- | --- | --- |
| T | T | F |
| T | F | F |
| F | T | F |
| F | F | T |

<a id="b61"></a>

<strong>54. a)</strong> From the definition (or as seen in the truth table constructed in Exercise 52), p ↓ p is false when p is true and true when p is false, exactly as ¬p is; thus the two are logically equivalent.

[原题](dm-1-3.md#b243)

<a id="b62"></a>

<strong>b)</strong> The proposition (p ↓ q) ↓ (p ↓ q) is equivalent, by part (a), to ¬(p ↓ q), which from the definition (or truth table or Exercise 53) is equivalent to p ∨ q.

<a id="b63"></a>

<strong>c)</strong> By Exercise 49, every compound proposition is logically equivalent to one that uses only ¬ and ∨. But by parts (a) and (b) of the present exercise, we can get rid of all the negations and disjunctions by using <em>NOR</em>’s. Thus every compound proposition can be converted into a logically equivalent compound proposition involving only <em>NOR</em>’s.

<a id="b64"></a>

<strong>56.</strong> This exercise is similar to Exercise 54. First we can see from the truth tables that (p | p) ≡ (¬p) and that ((p | p) | (q | q)) ≡ (p∨q). Then we argue exactly as in part (c) of Exercise 54: by Exercise 49, every compound proposition is logically equivalent to one that uses only ¬ and ∨. But by our observations at the beginning of this solution, we can get rid of all the negations and disjunctions by using <em>NAND</em>’s. Thus every compound proposition can be converted into a logically equivalent compound proposition involving only <em>NAND</em>’s.

[原题](dm-1-3.md#b248)

<a id="b65"></a>

<strong>58.</strong> To show that these are <em>not</em> logically equivalent, we need only find one assignment of truth values to p, q, and r for which the truth values of p | (q | r) and (p | q) | r differ. One such assignment is T for p and F for q and r. Then computing from the truth tables (or definitions), we see that p | (q | r) is false and (p | q) | r is true.

[原题](dm-1-3.md#b250)

<a id="b66"></a>

<strong>60.</strong> To say that p and q are logically equivalent is to say that the truth tables for p and q are identical; similarly, to say that q and r are logically equivalent is to say that the truth tables for q and r are identical. Clearly if the truth tables for p and q are identical, and the truth tables for q and r are identical, then the truth tables for p and r are identical (this is a fundamental axiom of the notion of equality). Therefore p and r are logically equivalent. (We are assuming—and there is no loss of generality in doing so—that the same atomic variables appear in all three propositions.)

[原题](dm-1-3.md#b252)

<a id="b67"></a>

<strong>62.</strong> If we want the first two of these to be true, then p and q must have the same truth value. If q is true, then the third and fourth expressions will be true, and if r is false, the last expression will be true. So all five of these disjunctions will be true if we set p and q to be true, and r to be false.

[原题](dm-1-3.md#b254)

<a id="b68"></a>

<strong>64.</strong> These follow directly from the definitions. An unsatisfiable compound proposition is one that is true for no assignment of truth values to its variables, which is the same as saying that it is false for every assignment of truth values, which is the same same saying that its negation is true for every assignment of truth values. That is the definition of a tautology. Conversely, the negation of a tautology (i.e., a proposition that is true for every assignment of truth values to its variables) will be false for every assignment of truth values, and therefore will be unsatisfiable.

[原题](dm-1-3.md#b256)

<a id="b69"></a>

<strong>66.</strong> In each case we hunt for truth assignments that make all the disjunctions true.

[原题](dm-1-3.md#b261)

<a id="b70"></a>

<strong>a)</strong> Since p occurs in four of the five disjunctions, we can make p true, and then make q false (and make r and s anything we please). Thus this proposition is satisfiable.

<a id="b71"></a>

<strong>b)</strong> This is satisfiable by, for example, setting p to be false (that takes care of the first, second, and fourth disjunctions), s to be false (for the third and sixth disjunctions), q to be true (for the fifth disjunction), and r to be anything.

<a id="b72"></a>

<strong>c)</strong> It is not hard to find a satisfying truth assignment, such as p, q, and s true, and r false.

<a id="b73"></a>

<strong>68.</strong> Add a sixth clause, $Q_6=\bigwedge _{j=1}^{\lfloor n/2\rfloor }(\neg p(1,2j))$, which asserts that there is not a queen in the even numbered rows of the first column.

[原题](dm-1-3.md#b269)

<a id="b74"></a>

<strong>70.</strong> Recall that p(i, j, n) asserts that the cell in row i, column j contains the number n. Thus $\bigvee _{n=1}^9 p(i,j,n)$ asserts that this cell contains at least one number. To assert that every cell contains at least one number, we take the conjunction of these statements over all cells: $\bigwedge _{i=1}^9\bigwedge _{j=1}^9\bigvee _{n=1}^9 p(i,j,n)$.

[原题](dm-1-3.md#b271)

<a id="b75"></a>

<strong>72.</strong> There are nine blocks, in three rows and three columns. Let r and s index the row and column of the block, respectively, where we start counting at 0, so that 0 ≤ r ≤ 2 and 0 ≤ s ≤ 2. (For example, r = 0, s = 1 corresponds to the block in the first row of blocks and second column of blocks.) The key point is to notice that the block corresponding to the pair (r, s) contains the cells that are in rows 3r + 1, 3r + 2, and 3r + 3 and columns 3s + 1, 3s + 2, and 3s + 3. Therefore p(3r + i, 3s + j, n) asserts that a particular cell in this block contains the number n, where 1 ≤ i ≤ 3 and 1 ≤ j ≤ 3. If we take the disjunction over all these values of i and j, then we obtain $\bigvee _{i=1}^3\bigvee _{j=1}^3 p(3r+i,3s+j,n)$, asserting that some cell in this block contains the number n. Because we want this to be true for every number and for every block, we form the triply-indexed conjunction given in the text.

[原题](dm-1-3.md#b273)
