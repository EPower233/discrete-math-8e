# 1.6 Rules of Inference

原版第 26–29 页 · [中文](../zh/dm-sup-1-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> This is modus tollens. The first statement is p → q, where p is “George does not have eight legs” and q is “George is not a spider.” The second statement is ¬q. The third is ¬p. Modus tollens is valid. We can therefore conclude that the conclusion of the argument (third statement) is true, given that the hypotheses (the first two statements) are true.

[原题](dm-1-6.md#b109)

<a id="b1"></a>

<strong>4. a)</strong> We have taken the conjunction of two propositions and asserted one of them. This is, according to Table 1, simplification.

[原题](dm-1-6.md#b117)

<a id="b2"></a>

<strong>b)</strong> We have taken the disjunction of two propositions and the negation of one of them, and asserted the other. This is, according to Table 1, disjunctive syllogism. See Table 1 for the other parts of this exercise as well.

<a id="b3"></a>

<strong>c)</strong> modus ponens <strong>d)</strong> addition <strong>e)</strong> hypothetical syllogism

<a id="b4"></a>

<strong>6.</strong> Let r be the proposition “It rains,” let f be the proposition “It is foggy,” let s be the proposition “The sailing race will be held,” let l be the proposition “The life saving demonstration will go on,” and let t be the proposition “The trophy will be awarded.” We are given premises (¬r ∨ ¬f) → (s ∧ l), s → t, and ¬t. We want to conclude r. We set up the proof in two columns, with reasons, as in Example 6. Note that it is valid to replace subexpressions by other expressions logically equivalent to them.

[原题](dm-1-6.md#b125)

<a id="b5"></a>

| Step | Reason |
| --- | --- |
| 1. ¬t | Hypothesis |
| 2. s → t | Hypothesis |
| 3. ¬s | Modus tollens using (1) and (2) |
| 4. (¬r ∨ ¬f) → (s ∧ l) | Hypothesis |
| 5. (¬(s ∧ l)) → ¬(¬r ∨ ¬f) | Contrapositive of (4) |
| 6. (¬s ∨ ¬l) → (r ∧ f) | De Morgan’s law and double negative |
| 7. ¬s ∨ ¬l | Addition, using (3) |
| 8. r ∧ f | Modus ponens using (6) and (7) |
| 9. r | Simplification using (8) |

<a id="b6"></a>

<strong>8.</strong> First we use universal instantiation to conclude from “For all x, if x is a man, then x is not an island” the special case of interest, “If Manhattan is a man, then Manhattan is not an island.” Then we form the contrapositive (using also double negative): “If Manhattan is an island, then Manhattan is not a man.” Finally we use modus ponens to conclude that Manhattan is not a man. Alternatively, we could apply modus tollens.

[原题](dm-1-6.md#b128)

<a id="b7"></a>

<strong>10. a)</strong> If we use modus tollens starting from the back, then we conclude that I am not sore. Another application of modus tollens then tells us that I did not play hockey.

[原题](dm-1-6.md#b139)

<a id="b8"></a>

<strong>b)</strong> We really can’t conclude anything specific here.

<a id="b9"></a>

<strong>c)</strong> By universal instantiation, we conclude from the first conditional statement by modus ponens that dragonflies have six legs, and we conclude by modus tollens that spiders are not insects. We could say using existential generalization that, for example, there exists a non-six-legged creature that eats a six-legged creature, and that there exists a non-insect that eats an insect.

<a id="b10"></a>

<strong>d)</strong> We can apply universal instantiation to the conditional statement and conclude that if Homer (respectively, Maggie) is a student, then he (she) has an Internet account. Now modus tollens tells us that Homer is not a student. There are no conclusions to be drawn about Maggie.

<a id="b11"></a>

<strong>e)</strong> The first conditional statement is that if x is healthy to eat, then x does not taste good. Universal instantiation and modus ponens therefore tell us that tofu does not taste good. The third sentence says that if you eat x, then x tastes good. Therefore the fourth hypothesis already follows (by modus tollens) from the first three. No conclusions can be drawn about cheeseburgers from these statements.

<a id="b12"></a>

<strong>f)</strong> By disjunctive syllogism, the first two hypotheses allow us to conclude that I am hallucinating. Therefore by modus ponens we know that I see elephants running down the road.

<a id="b13"></a>

<strong>12.</strong> Applying Exercise 11, we want to show that the conclusion r follows from the five premises (p ∧ t) → (r ∨ s), q → (u ∧ t), u → p, ¬s, and q. From q and q → (u ∧ t) we get u ∧ t by modus ponens. From there we get both u and t by simplification (and the commutative law). From u and u → p we get p by modus ponens. From p and t we get p ∧ t by conjunction. From that and (p ∧ t) → (r ∨ s) we get r ∨ s by modus ponens. From that and ¬s we finally get r by disjunctive syllogism.

[原题](dm-1-6.md#b149)

<a id="b14"></a>

<strong>14.</strong> In each case we set up the proof in two columns, with reasons, as in Example 6.

[原题](dm-1-6.md#b155)

<a id="b15"></a>

<strong>a)</strong> Let c(x) be “x is in this class,” let r(x) be “x owns a red convertible,” and let t(x) be “x has gotten a speeding ticket.” We are given premises c(Linda), r(Linda), ∀x(r(x) → t(x)), and we want to conclude ∃x(c(x) ∧ t(x)).

<a id="b16"></a>

| Step | Reason |
| --- | --- |
| 1. ∀x(r(x) → t(x)) | Hypothesis |
| 2. r(Linda) → t(Linda) | Universal instantiation using (1) |
| 3. r(Linda) | Hypothesis |
| 4. t(Linda) | Modus ponens using (2) and (3) |
| 5. c(Linda) | Hypothesis |
| 6. c(Linda) ∧ t(Linda) | Conjunction using (4) and (5) |
| 7. ∃x(c(x) ∧ t(x)) | Existential generalization using (6) |

<a id="b17"></a>

<strong>b)</strong> Let r(x) be “r is one of the five roommates listed,” let d(x) be “x has taken a course in discrete mathematics,” and let a(x) be “x can take a course in algorithms.” We are given premises ∀x(r(x) → d(x)) and ∀x(d(x) → a(x)), and we want to conclude ∀x(r(x) → a(x)). In what follows y represents an arbitrary person.

<a id="b18"></a>

| Step | Reason |
| --- | --- |
| 1. ∀x(r(x) → d(x)) | Hypothesis |
| 2. r(y) → d(y) | Universal instantiation using (1) |
| 3. ∀x(d(x) → a(x)) | Hypothesis |
| 4. d(y) → a(y) | Universal instantiation using (3) |
| 5. r(y) → a(y) | Hypothetical syllogism using (2) and (4) |
| 6. ∀x(r(x) → a(x)) | Universal generalization using (5) |

<a id="b19"></a>

<strong>c)</strong> Let s(x) be “x is a movie produced by Sayles,” let c(x) be “x is a movie about coal miners,” and let w(x) be “movie x is wonderful.” We are given premises ∀x(s(x) → w(x)) and ∃x(s(x) ∧ c(x)), and we want to conclude ∃x(c(x) ∧ w(x)). In our proof, y represents an unspecified particular movie.

<a id="b20"></a>

| Step | Reason |
| --- | --- |
| 1. ∃x(s(x) ∧ c(x)) | Hypothesis |
| 2. s(y) ∧ c(y) | Existential instantiation using (1) |
| 3. s(y) | Simplification using (2) |
| 4. ∀x(s(x) → w(x)) | Hypothesis |
| 5. s(y) → w(y) | Universal instantiation using (4) |
| 6. w(y) | Modus ponens using (3) and (5) |
| 7. c(y) | Simplification using (2) |
| 8. w(y) ∧ c(y) | Conjunction using (6) and (7) |
| 9. ∃x(c(x) ∧ w(x)) | Existential generalization using (8) |

<a id="b21"></a>

<strong>d)</strong> Let c(x) be “x is in this class,” let f(x) be “x has been to France,” and let l(x) be “x has visited the Louvre.” We are given premises ∃x(c(x) ∧ f(x)), ∀x(f(x) → l(x)), and we want to conclude ∃x(c(x) ∧ l(x)). In our proof, y represents an unspecified particular person.

<a id="b22"></a>

| Step | Reason |
| --- | --- |
| 1. ∃x(c(x) ∧ f(x)) | Hypothesis |
| 2. c(y) ∧ f(y) | Existential instantiation using (1) |
| 3. f(y) | Simplification using (2) |
| 4. c(y) | Simplification using (2) |
| 5. ∀x(f(x) → l(x)) | Hypothesis |
| 6. f(y) → l(y) | Universal instantiation using (5) |
| 7. l(y) | Modus ponens using (3) and (6) |
| 8. c(y) ∧ l(y) | Conjunction using (4) and (7) |
| 9. ∃x(c(x) ∧ l(x)) | Existential generalization using (8) |

<a id="b23"></a>

<strong>16. a)</strong> This is correct, using universal instantiation and modus tollens.

[原题](dm-1-6.md#b165)

<a id="b24"></a>

<strong>b)</strong> This is not correct. After applying universal instantiation, it contains the fallacy of denying the hypothesis.

<a id="b25"></a>

<strong>c)</strong> After applying universal instantiation, it contains the fallacy of affirming the conclusion.

<a id="b26"></a>

<strong>d)</strong> This is correct, using universal instantiation and modus ponens.

<a id="b27"></a>

<strong>18.</strong> We know that <em>some</em> s exists that makes S(s, Max) true, but we cannot conclude that Max is one such s. Therefore this first step is invalid.

[原题](dm-1-6.md#b171)

<a id="b28"></a>

<strong>20. a)</strong> This is invalid. It is the fallacy of affirming the conclusion. Letting a = −2 provides a counterexample.

[原题](dm-1-6.md#b176)

<a id="b29"></a>

<strong>b)</strong> This is valid; it is modus ponens.

<a id="b30"></a>

<strong>22.</strong> We will give an argument establishing the conclusion. We want to show that all hummingbirds are small. Let Tweety be an arbitrary hummingbird. We must show that Tweety is small. The first premise implies that if Tweety is a hummingbird, then Tweety is richly colored. Therefore by (universal) modus ponens we can conclude that Tweety is richly colored. The third premise implies that if Tweety does not live on honey, then Tweety is not richly colored. Therefore by (universal) modus tollens we can now conclude that Tweety does live on honey. Finally, the second premise implies that if Tweety is a large bird, then Tweety does not live on honey. Therefore again by (universal) modus tollens we can now conclude that Tweety is not a large bird, i.e., that Tweety is small, as desired. Notice that we invoke universal generalization as the last step.

[原题](dm-1-6.md#b180)

<a id="b31"></a>

<strong>24.</strong> Steps 3 and 5 are incorrect; simplification applies to conjunctions, not disjunctions.

[原题](dm-1-6.md#b183)

<a id="b32"></a>

<strong>26.</strong> We want to show that the conditional statement P(a) → R(a) is true for all a in the domain; the desired conclusion then follows by universal generalization. Thus we want to show that if P(a) is true for a particular a, then R(a) is also true. For such an a, by universal modus ponens from the first premise we have Q(a), and then by universal modus ponens from the second premise we have R(a), as desired.

[原题](dm-1-6.md#b185)

<a id="b33"></a>

<strong>28.</strong> We want to show that the conditional statement ¬R(a) → P(a) is true for all a in the domain; the desired conclusion then follows by universal generalization. Thus we want to show that if ¬R(a) is true for a particular a, then P(a) is also true. For such an a, universal modus tollens applied to the second premise gives us ¬(¬P(a) ∧ Q(a)). By rules from propositional logic, this gives us P(a) ∨ ¬Q(a). By universal generalization from the first premise, we have P(a)∨Q(a). Now by resolution we can conclude P(a)∨P(a), which is logically equivalent to P(a), as desired.

[原题](dm-1-6.md#b187)

<a id="b34"></a>

<strong>30.</strong> Let a be “Allen is a good boy,” let h be “Hillary is a good girl,” and let d be “David is happy.” Then our assumptions are ¬a ∨ h and a ∨ d. Using resolution gives us h ∨ d, as desired.

[原题](dm-1-6.md#b189)

<a id="b35"></a>

<strong>32.</strong> We apply resolution to give the tautology (p ∨ <strong>F</strong>) ∧ (¬p ∨ <strong>F</strong>) → (<strong>F</strong> ∨ <strong>F</strong>). The left-hand side is equivalent to p∧¬p, since p∨<strong>F</strong> is equivalent to p, and ¬p∨<strong>F</strong> is equivalent to ¬p. The right-hand side is equivalent to <strong>F</strong>. Since the conditional statement is true, and the conclusion is false, it follows that the hypothesis, p ∧ ¬p, is false, as desired.

[原题](dm-1-6.md#b191)

<a id="b36"></a>

<strong>34.</strong> Let us use the following letters to stand for the relevant propositions: d for “logic is difficult,” s for “many students like logic,” and e for “mathematics is easy.” Then the assumptions are d ∨ ¬s and e → ¬d. Note that the first of these is equivalent to s → d, since both forms are false if and only if s is true and d is false. In addition, let us note that the second assumption is equivalent to its contrapositive, d → ¬e. And finally, by combining these two conditional statements, we see that s → ¬e also follows from our assumptions.

[原题](dm-1-6.md#b193)

<a id="b37"></a>

<strong>a)</strong> Here we are asked whether we can conclude that s → ¬e. As we noted above, the answer is yes, this conclusion is valid.

<a id="b38"></a>

<strong>b)</strong> The question concerns ¬e → ¬s. This is equivalent to its contrapositive, s → e. That doesn’t seem to follow from our assumptions, so let’s find a case in which the assumptions hold but this conditional statement does not. This conditional statement fails in the case in which s is true and e is false. If we take d to be true as well, then both of our assumptions are true. Therefore this conclusion is not valid.

<a id="b39"></a>

<strong>c)</strong> The issue is ¬e ∨ d, which is equivalent to the conditional statement e → d. This does <em>not</em> follow from our assumptions. If we take d to be false, e to be true, and s to be false, then this proposition is false but our assumptions are true.

<a id="b40"></a>

<strong>d)</strong> The issue is ¬d ∨ ¬e, which is equivalent to the conditional statement d → ¬e. We noted above that this validly follows from our assumptions.

<a id="b41"></a>

<strong>e)</strong> This sentence says ¬s → (¬e ∨ ¬d). The only case in which this is false is when s is false and both e and d are true. But in this case, our assumption e → ¬d is also violated. Therefore, in all cases in which the assumptions hold, this statement holds as well, so it <em>is</em> a valid conclusion.
