# 1.5 Nested Quantifiers

原版第 21–26 页 · [中文](../zh/dm-sup-1-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> There exists a real number x such that for every real number y, xy = y. This is asserting the existence of a multiplicative identity for the real numbers, and the statement is true, since we can take x = 1.

[原题](dm-1-5.md#b129)

<a id="b1"></a>

<strong>b)</strong> For every real number x and real number y, if x is nonnegative and y is negative, then the difference x−y is positive. Or, more simply, a nonnegative number minus a negative number is positive (which is true).

<a id="b2"></a>

<strong>c)</strong> For every real number x and real number y, there exists a real number z such that x = y + z. This is a true statement, since we can take z = x − y in each case.

<a id="b3"></a>

<strong>4. a)</strong> Some student in your class has taken some computer science course.

[原题](dm-1-5.md#b140)

<a id="b4"></a>

<strong>b)</strong> There is a student in your class who has taken every computer science course.

<a id="b5"></a>

<strong>c)</strong> Every student in your class has taken at least one computer science course.

<a id="b6"></a>

<strong>d)</strong> There is a computer science course that every student in your class has taken.

<a id="b7"></a>

<strong>e)</strong> Every computer science course has been taken by at least one student in your class.

<a id="b8"></a>

<strong>f)</strong> Every student in your class has taken every computer science course.

<a id="b9"></a>

<strong>6. a)</strong> Randy Goldberg is enrolled in CS 252.

[原题](dm-1-5.md#b154)

<a id="b10"></a>

<strong>b)</strong> Someone is enrolled in Math 695.

<a id="b11"></a>

<strong>c)</strong> Carol Sitea is enrolled in some course.

<a id="b12"></a>

<strong>d)</strong> Some student is enrolled simultaneously in Math 222 and CS 252.

<a id="b13"></a>

<strong>e)</strong> There exist two distinct people, the second of whom is enrolled in every course that the first is enrolled in.

<a id="b14"></a>

<strong>f)</strong> There exist two distinct people enrolled in exactly the same courses.

<a id="b15"></a>

<strong>8. a)</strong> ∃x∃yQ(x, y)

[原题](dm-1-5.md#b168)

<a id="b16"></a>

<strong>b)</strong> This is the negation of part (a), and so could be written either ¬∃x∃yQ(x, y) or ∀x∀y¬Q(x, y).

<a id="b17"></a>

<strong>c)</strong> We assume from the wording that the statement means that the same person appeared on both shows: ∃x(Q(x, Jeopardy!) ∧ Q(x, Wheel of Fortune))

<a id="b18"></a>

<strong>d)</strong> ∀y∃xQ(x, y) <strong>e)</strong> ∃x<sub>1</sub>∃x<sub>2</sub>(Q(x<sub>1</sub>, Jeopardy!) ∧ Q(x<sub>2</sub>, Jeopardy!) ∧ x<sub>1</sub> ≠ x<sub>2</sub>)

<a id="b19"></a>

<strong>10. a)</strong> ∀xF(x, Fred) <strong>b)</strong> ∀yF(Evelyn, y) <strong>c)</strong> ∀x∃yF(x, y) <strong>d)</strong> ¬∃x∀yF(x, y) <strong>e)</strong> ∀y∃xF(x, y)

[原题](dm-1-5.md#b185)

<a id="b20"></a>

<strong>f)</strong> ¬∃x(F(x, Fred) ∧ F(x, Jerry))

<a id="b21"></a>

<strong>g)</strong> ∃y<sub>1</sub>∃y<sub>2</sub>(F(Nancy, y<sub>1</sub>) ∧ F(Nancy, y<sub>2</sub>) ∧ y<sub>1</sub> ≠ y<sub>2</sub> ∧ ∀y(F(Nancy, y) → (y = y<sub>1</sub> ∨ y = y<sub>2</sub>)))

<a id="b22"></a>

<strong>h)</strong> ∃y(∀xF(x, y) ∧ ∀z(∀xF(x, z) → z = y)) <strong>i)</strong> ¬∃xF(x, x)

<a id="b23"></a>

<strong>j)</strong> ∃x∃y(x ≠ y ∧ F(x, y) ∧ ∀z((F(x, z) ∧ z ≠ x) → z = y)) (We do not assume that this sentence is asserting that this person can or cannot fool her/himself.)

<a id="b24"></a>

<strong>12.</strong> The answers to this exercise are not unique; there are many ways of expressing the same propositions symbolically. Note that C(x, y) and C(y, x) say the same thing.

[原题](dm-1-5.md#b206)

<a id="b25"></a>

<strong>a)</strong> ¬I(Jerry) <strong>b)</strong> ¬C(Rachel, Chelsea) <strong>c)</strong> ¬C(Jan, Sharon) <strong>d)</strong> ¬∃x C(x, Bob)

<a id="b26"></a>

<strong>e)</strong> ∀x(x ≠ Joseph ↔ C(x, Sanjay)) <strong>f)</strong> ∃x ¬I(x) <strong>g)</strong> ¬∀x I(x) (same as (f))

<a id="b27"></a>

<strong>h)</strong> ∃x∀y(x = y ↔ I(y)) <strong>i)</strong> ∃x∀y(x ≠ y ↔ I(y)) <strong>j)</strong> ∀x(I(x) → ∃y(x ≠ y ∧ C(x, y)))

<a id="b28"></a>

<strong>k)</strong> ∃x(I(x) ∧ ∀y(x ≠ y → ¬C(x, y))) <strong>l)</strong> ∃x∃y(x ≠ y ∧ ¬C(x, y)) <strong>m)</strong> ∃x∀y C(x, y)

<a id="b29"></a>

<strong>n)</strong> ∃x∃y(x ≠ y ∧ ∀z ¬(C(x, z) ∧ C(y, z))) <strong>o)</strong> ∃x∃y(x ≠ y ∧ ∀z(C(x, z) ∨ C(y, z)))

<a id="b30"></a>

<strong>14.</strong> The answers to this exercise are not unique; there are many ways of expressing the same propositions symbolically. Our domain of discourse for persons here consists of people in this class. We need to make up a predicate in each case.

[原题](dm-1-5.md#b237)

<a id="b31"></a>

<strong>a)</strong> Let S(x, y) mean that person x can speak language y. Then our statement is ∃x S(x, Hindi).

<a id="b32"></a>

<strong>b)</strong> Let P(x, y) mean that person x plays sport y. Then our statement is ∀x∃y P(x, y).

<a id="b33"></a>

<strong>c)</strong> Let V (x, y) mean that person x has visited state y. Then our statement is ∃x(V (x, Alaska) ∧ ¬V (x, Hawaii)).

<a id="b34"></a>

<strong>d)</strong> Let L(x, y) mean that person x has learned programming language y. Then our statement is ∀x∃y L(x, y).

<a id="b35"></a>

<strong>e)</strong> Let T(x, y) mean that person x has taken course y, and let O(y, z) mean that course y is offered by department z. Then our statement is ∃x∃z∀y(O(y, z) → T(x, y)).

<a id="b36"></a>

<strong>f)</strong> Let G(x, y) mean that persons x and y grew up in the same town. Then our statement is ∃x∃y(x ≠ y ∧ G(x, y) ∧ ∀z(G(x, z) → (x = y ∨ x = z))).

<a id="b37"></a>

<strong>g)</strong> Let C(x, y, z) mean that persons x and y have chatted with each other in chat group z. Then our statement is ∀x∃y∃z(x ≠ y ∧ C(x, y, z)).

<a id="b38"></a>

<strong>16.</strong> We let P(s, c, m) be the statement that student s has class standing c and is majoring in m. The variable s ranges over students in the class, the variable c ranges over the four class standings, and the variable m ranges over all possible majors.

[原题](dm-1-5.md#b253)

<a id="b39"></a>

<strong>a)</strong> The proposition is ∃s∃mP(s, junior, m). It is true from the given information.

<a id="b40"></a>

<strong>b)</strong> The proposition is ∀s∃cP(s, c, computer science). This is false, since there are some mathematics majors.

<a id="b41"></a>

<strong>c)</strong> The proposition is $\exists s\exists c\exists m\bigl(P(s,c,m)\land (c\ne$ junior) ∧ (m ≠ mathematics)$\bigr)$. This is true, since there is a sophomore majoring in computer science.

<a id="b42"></a>

<strong>d)</strong> The proposition is $\forall s\bigl(\exists cP(s,c,$ computer science) ∨ ∃mP(s, sophomore$,m)\bigr)$. This is false, since there is a freshman mathematics major.

<a id="b43"></a>

<strong>e)</strong> The proposition is ∃m∀c∃sP(s, c, m). This is false. It cannot be that m is mathematics, since there is no senior mathematics major, and it cannot be that m is computer science, since there is no freshman computer science major. Nor, of course, can m be any other major.

<a id="b44"></a>

<strong>18. a)</strong> ∀f (H(f) → ∃c A(c)), where A(x) means that console x is accessible, and H(x) means that fault condition x is happening

[原题](dm-1-5.md#b263)

<a id="b45"></a>

<strong>b)</strong> (∀u∃m (A(m) ∧ S(u, m))) → ∀u R(u), where A(x) means that the archive contains message x, S(x, y) means that user x sent message y, and R(x) means that the e-mail address of user x can be retrieved

<a id="b46"></a>

<strong>c)</strong> (∀b∃m D(m, b)) ↔ ∃p ¬C(p), where D(x, y) means that mechanism x can detect breach y, and C(x) means that process x has been compromised

<a id="b47"></a>

<strong>d)</strong> ∀x∀y (x ≠ y → ∃p∃q (p ≠ q∧C(p, x, y)∧C(q, x, y))), where C(p, x, y) means that path p connects endpoint x to endpoint y

<a id="b48"></a>

<strong>e)</strong> ∀x ((∀u K(x, u)) ↔ x = SysAdm), where K(x, y) means that person x knows the password of user y

<a id="b49"></a>

<strong>20. a)</strong> ∀x∀y((x &lt; 0) ∧ (y &lt; 0) → (xy &gt; 0)) <strong>b)</strong> ∀x∀y((x &gt; 0) ∧ (y &gt; 0) → ((x + y)/2 &gt; 0))

[原题](dm-1-5.md#b274)

<a id="b50"></a>

<strong>c)</strong> What does “necessarily” mean in this context? The best explanation is to assert that a certain universal conditional statement is not true. So we have ¬∀x∀y((x &lt; 0) ∧ (y &lt; 0) → (x − y &lt; 0)). Note that we do not want to put the negation symbol inside (it is not true that the difference of two negative integers is never negative), nor do we want to negate just the conclusion (it is not true that the sum is always nonnegative). We could rewrite our solution by passing the negation inside, obtaining ∃x∃y((x &lt; 0)∧(y &lt; 0)∧(x−y ≥ 0)).

<a id="b51"></a>

<strong>d)</strong> ∀x∀y (|x + y| ≤ |x| + |y|)

<a id="b52"></a>

<strong>22.</strong> ∃x∀a∀b∀c ((x &gt; 0) ∧ x ≠ a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup>), where the domain of discourse consists of all integers

[原题](dm-1-5.md#b280)

<a id="b53"></a>

<strong>24. a)</strong> There exists an additive identity for the real numbers—a number that when added to every number does not change its value.

[原题](dm-1-5.md#b286)

<a id="b54"></a>

<strong>b)</strong> A nonnegative number minus a negative number is positive.

<a id="b55"></a>

<strong>c)</strong> The difference of two nonpositive numbers is not necessarily nonpositive.

<a id="b56"></a>

<strong>d)</strong> The product of two numbers is nonzero if and only if both factors are nonzero.

<a id="b57"></a>

<strong>26. a)</strong> This is false, since 1 + 1 ≠ 1 − 1. <strong>b)</strong> This is true, since 2 + 0 = 2 − 0.

[原题](dm-1-5.md#b296)

<a id="b58"></a>

<strong>c)</strong> This is false, since there are many values of y for which 1 + y ≠ 1 − y.

<a id="b59"></a>

<strong>d)</strong> This is false, since the equation x + 2 = x − 2 has no solution.

<a id="b60"></a>

<strong>e)</strong> This is true, since we can take x = y = 0. <strong>f)</strong> This is true, since we can take y = 0 for each x.

<a id="b61"></a>

<strong>g)</strong> This is true, since we can take y = 0. <strong>h)</strong> This is false, since part (d) was false.

<a id="b62"></a>

<strong>i)</strong> This is certainly false.

<a id="b63"></a>

<strong>28. a)</strong> This is true, since for a given real x, let y = x<sup>2</sup>.

[原题](dm-1-5.md#b316)

<a id="b64"></a>

<strong>b)</strong> This is false, since no such y exists if x is negative.

<a id="b65"></a>

<strong>c)</strong> This is true, since we can set x = 0.

<a id="b66"></a>

<strong>d)</strong> This is false, since the commutative law for addition always holds.

<a id="b67"></a>

<strong>e)</strong> This is true, since we can take y = 1/x.

<a id="b68"></a>

<strong>f)</strong> This is false, since the reciprocal of y depends on y—there is not one x that works for all y.

<a id="b69"></a>

<strong>g)</strong> This is true, since we can let y = 1 − x.

<a id="b70"></a>

<strong>h)</strong> This is false, since this system of equations is inconsistent.

<a id="b71"></a>

<strong>i)</strong> This is false, since this system has only one solution. If x = 0, for example, then no y satisfies y = 2 ∧ −y = 1.

<a id="b72"></a>

<strong>j)</strong> This is true, since we can let z = (x + y)/2).

<a id="b73"></a>

<strong>30.</strong> We need to use the transformations shown in [Table 2](dm-1-4.md#b162) of [Section 1.4](dm-1-4.md), replacing ¬∀ by ∃¬, and replacing ¬∃ by ∀¬. In other words, we push all the negation symbols inside the quantifiers, changing the sense of the quantifiers as we do so, because of the equivalences in [Table 2](dm-1-4.md#b162) of [Section 1.4](dm-1-4.md). In addition, we need to use De Morgan’s laws (in [Table 6](dm-1-3.md#b30) of [Section 1.3](dm-1-3.md)) to change the negation of a conjunction to the disjunction of the negations and to change the negation of a disjunction to the conjunction of the negations. We also use the fact that ¬¬p ≡ p.

[原题](dm-1-5.md#b332)

<a id="b74"></a>

<strong>a)</strong> ∀y∀x ¬P(x, y) <strong>b)</strong> ∃x∀y ¬P(x, y) <strong>c)</strong> ∀y(¬Q(y) ∨ ∃x R(x, y))

<a id="b75"></a>

<strong>d)</strong> ∀y(∀x ¬R(x, y) ∧ ∃x ¬S(x, y)) <strong>e)</strong> ∀y(∃x∀z ¬T(x, y, z) ∧ ∀x∃z ¬U(x, y, z))

<a id="b76"></a>

<strong>32.</strong> As we push the negation symbol toward the inside, each quantifier it passes must change its type. For logical connectives we either use De Morgan’s laws or recall that ¬(p → q) ≡ p ∧ ¬q ([Table 7](dm-1-3.md#b36) in [Section 1.3](dm-1-3.md)) and that ¬(p ↔ q) ≡ ¬p ↔ q ([Exercise 25](dm-1-3.md#b205) in [Section 1.3](dm-1-3.md)).

[原题](dm-1-5.md#b343)

<a id="b77"></a>

<strong>a)</strong> ¬∃z∀y∀x T(x, y, z) ≡ ∀z¬∀y∀x T(x, y, z)

<a id="b78"></a>

≡ ∀z∃y¬∀x T(x, y, z)<br>≡ ∀z∃y∃x ¬T(x, y, z)

<a id="b79"></a>

<strong>b)</strong> ¬(∃x∃y P(x, y) ∧ ∀x∀y Q(x, y)) ≡ ¬∃x∃y P(x, y) ∨ ¬∀x∀y Q(x, y)

<a id="b80"></a>

≡ ∀x¬∃y P(x, y) ∨ ∃x¬∀y Q(x, y)<br>≡ ∀x∀y ¬P(x, y) ∨ ∃x∃y ¬ Q(x, y)

<a id="b81"></a>

<strong>c)</strong> ¬∃x∃y(Q(x, y) ↔ Q(y, x)) ≡ ∀x¬∃y(Q(x, y) ↔ Q(y, x))

<a id="b82"></a>

≡ ∀x∀y¬(Q(x, y) ↔ Q(y, x))<br>≡ ∀x∀y(¬Q(x, y) ↔ Q(y, x))

<a id="b83"></a>

<strong>d)</strong> ¬∀y∃x∃z (T(x, y, z) ∨ Q(x, y)) ≡ ∃y¬∃x∃z (T(x, y, z) ∨ Q(x, y))

<a id="b84"></a>

≡ ∃y∀x¬∃z (T(x, y, z) ∨ Q(x, y))<br>≡ ∃y∀x∀z ¬(T(x, y, z) ∨ Q(x, y))<br>≡ ∃y∀x∀z (¬T(x, y, z) ∧ ¬Q(x, y))

<a id="b85"></a>

<strong>34.</strong> The logical expression is asserting that the domain consists of at most two members. (It is saying that whenever you have two unequal objects, any object has to be one of those two. Note that this is vacuously true for domains with one element.) Therefore any domain having one or two members will make it true (such as the female members of the United States Supreme Court in 2005), and any domain with more than two members will make it false (such as all members of the United States Supreme Court in 2005).

[原题](dm-1-5.md#b354)

<a id="b86"></a>

<strong>36.</strong> In each case we need to specify some predicates and identify the domain of discourse.

[原题](dm-1-5.md#b356)

<a id="b87"></a>

<strong>a)</strong> Let L(x, y) mean that person x has lost y dollars playing the lottery. The original statement is then ¬∃x∃y(y &gt; 1000 ∧ L(x, y)). Its negation of course is ∃x∃y(y &gt; 1000 ∧ L(x, y)); someone has lost more than $1000 playing the lottery.

<a id="b88"></a>

<strong>b)</strong> Let C(x, y) mean that person x has chatted with person y. The given statement is ∃x∃y(y ≠ x ∧ ∀z(z ≠ x → (z = y ↔ C(x, z)))). The negation is therefore ∀x∀y(y ≠ x → ∃z(z ≠ x ∧ ¬(z = y ↔ C(x, z)))). In English, everybody in this class has either chatted with no one else or has chatted with two or more others.

<a id="b89"></a>

<strong>c)</strong> Let E(x, y) mean that person x has sent e-mail to person y. The given statement is ¬∃x∃y∃z(y ≠ z∧x ≠ y ∧ x ≠ z ∧ ∀w(w ≠ x → (E(x, w) ↔ (w = y ∨ w = z)))). The negation is obviously ∃x∃y∃z(y ≠ z ∧ x ≠ y ∧ x ≠ z ∧ ∀w(w ≠ x → (E(x, w) ↔ (w = y ∨ w = z)))). In English, some student in this class has sent e-mail to exactly two other students in this class.

<a id="b90"></a>

<strong>d)</strong> Let S(x, y) mean that student x has solved exercise y. The statement is ∃x∀y S(x, y). The negation is ∀x∃y ¬S(x, y). In English, for every student in this class, there is some exercise that he or she has not solved. (One could also interpret the given statement as asserting that for every exercise, there exists a student— perhaps a different one for each exercise—who has solved it. In that case the order of the quantifiers would be reversed. Word order in English sometimes makes for a little ambiguity.)

<a id="b91"></a>

<strong>e)</strong> Let S(x, y) mean that student x has solved exercise y, and let B(y, z) mean that exercise y is in section z of the book. The statement is ¬∃x∀z∃y(B(y, z)∧S(x, y)). The negation is of course ∃x∀z∃y(B(y, z)∧S(x, y)). In English, some student has solved at least one exercise in every section of this book.

<a id="b92"></a>

<strong>38. a)</strong> In English, the negation is “Some student in this class does not like mathematics.” With the obvious propositional function, this is ∃x¬L(x).

[原题](dm-1-5.md#b367)

<a id="b93"></a>

<strong>b)</strong> In English, the negation is “Every student in this class has seen a computer.” With the obvious propositional function, this is ∀xS(x).

<a id="b94"></a>

<strong>c)</strong> In English, the negation is “For every student in this class, there is a mathematics course that this student has not taken.” With the obvious propositional function, this is ∀x∃c¬T(x, c).

<a id="b95"></a>

<strong>d)</strong> As in part (f) of Exercise 15, let P(z, y) be “Room z is in building y,” and let Q(x, z) be “Student x has been in room z.” Then the original statement is $\exists x\forall y\exists z\bigl(P(z,y)\land Q(x,z)\bigr)$. To form the negation, we change all the quantifiers and put the negation on the inside, then apply De Morgan’s law. The negation is therefore $\forall x\exists y\forall z\bigl(\neg P(z,y)\lor \neg Q(x,z)\bigr)$, which is also equivalent to $\forall x\exists y\forall z\bigl(P(z,y)\to \neg Q(x,z)\bigr)$. In English, this could be read, “For every student there is a building such that for every room in that building, the student has not been in that room.”

<a id="b96"></a>

<strong>40. a)</strong> There are many counterexamples. If x = 2, then there is no y among the integers such that 2 = 1/y, since the only solution of this equation is y = 1/2. Even if we were working in the domain of real numbers, x = 0 would provide a counterexample, since 0 = 1/y for no real number y.

[原题](dm-1-5.md#b376)

<a id="b97"></a>

<strong>b)</strong> We can rewrite y<sup>2</sup> − x &lt; 100 as y<sup>2</sup> &lt; 100 + x. Since squares can never be negative, no such y exists if x is, say, −200. This x provides a counterexample.

<a id="b98"></a>

<strong>c)</strong> This is not true, since sixth powers are both squares and cubes. Trivial counterexamples would include x = y = 0 and x = y = 1, but we can also take something like x = 27 and y = 9, since 27<sup>2</sup> = 3<sup>6</sup> = 9<sup>3</sup>.

<a id="b99"></a>

<strong>42.</strong> The distributive law is just the statement that x(y +z) = xy +xz for all real numbers. Therefore the expression we want is ∀x∀y∀z (x(y + z) = xy + xz), where the quantifiers are assumed to range over (i.e., the domain of discourse is) the real numbers.

[原题](dm-1-5.md#b381)

<a id="b100"></a>

<strong>44.</strong> We want to say that for each triple of coefficients (the a, b, and c in the expression ax<sup>2</sup> + bx + c, where we insist that a ≠ 0 so that this actually is quadratic), there are at most two values of x making that expression equal to 0. The domain here is all real numbers. We write <math><mo>∀</mo><mi>a</mi><mo>∀</mo><mi>b</mi><mo>∀</mo><mi>c</mi><mo stretchy="false">(</mo><mi>a</mi><mo lspace=".1em" rspace=".1em">≠</mo><mn>0</mn></math> <math><mo lspace=".1em" rspace=".1em">→</mo><mo>∀</mo><msub><mi>x</mi><mn>1</mn></msub><mo>∀</mo><msub><mi>x</mi><mn>2</mn></msub><mo>∀</mo><msub><mi>x</mi><mn>3</mn></msub><mo stretchy="false">(</mo></math> <math><mi>a</mi><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mi>b</mi><msub><mi>x</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mi>c</mi><mo lspace=".1em" rspace=".1em">=</mo></math> <math><mn>0</mn></math> <math><mo lspace=".1em" rspace=".1em">∧</mo><mi>a</mi><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mi>b</mi><msub><mi>x</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mi>c</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn></math> <math><mo lspace=".1em" rspace=".1em">∧</mo><mi>a</mi><msubsup><mi>x</mi><mn>3</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">+</mo><mi>b</mi><msub><mi>x</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">+</mo><mi>c</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn><mo stretchy="false">)</mo></math> <math><mo lspace=".1em" rspace=".1em">→</mo><mo stretchy="false">(</mo><msub><mi>x</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msub><mi>x</mi><mn>2</mn></msub></math> <math><mo lspace=".1em" rspace=".1em">∨</mo><msub><mi>x</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msub><mi>x</mi><mn>3</mn></msub></math> <math><mo lspace=".1em" rspace=".1em">∨</mo><msub><mi>x</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msub><mi>x</mi><mn>3</mn></msub><mo stretchy="false">)</mo><mo stretchy="false">)</mo></math>.

[原题](dm-1-5.md#b383)

<a id="b101"></a>

<strong>46.</strong> This statement says that there is a number that is less than or equal to all squares.

[原题](dm-1-5.md#b388)

<a id="b102"></a>

<strong>a)</strong> This is false, since no matter how small a positive number x we might choose, if we let $y=\sqrt {x/2}$, then x = 2y<sup>2</sup>, and it will not be true that x ≤ y<sup>2</sup>.

<a id="b103"></a>

<strong>b)</strong> This is true, since we can take x = −1, for example.

<a id="b104"></a>

<strong>c)</strong> This is true, since we can take x = −1, for example.

<a id="b105"></a>

<strong>48.</strong> We need to show that each of these propositions implies the other. Suppose that ∀xP(x)∨∀xQ(x) is true. We want to show that ∀x∀y(P(x)∨Q(y)) is true. By our hypothesis, one of two things must be true. Either P is universally true, or Q is universally true. In the first case, ∀x∀y(P(x)∨Q(y)) is true, since the first expression in the disjunction is true, no matter what x and y are; and in the second case, ∀x∀y(P(x) ∨ Q(y)) is also true, since now the second expression in the disjunction is true, no matter what x and y are. Next we need to prove the converse. So suppose that ∀x∀y(P(x) ∨ Q(y)) is true. We want to show that ∀xP(x) ∨ ∀xQ(x) is true. If ∀xP(x) is true, then we are done. Otherwise, P(x<sub>0</sub>) must be false for some x<sub>0</sub> in the domain of discourse. For this x<sub>0</sub>, then, the hypothesis tells us that P(x<sub>0</sub>) ∨ Q(y) is true, no matter what y is. Since P(x<sub>0</sub>) is false, it must be the case that Q(y) is true for each y. In other words, ∀yQ(y) is true, or, to change the name of the meaningless quantified variable, ∀xQ(x) is true. This certainly implies that ∀xP(x)∨∀xQ(x) is true, as desired.

[原题](dm-1-5.md#b393)

<a id="b106"></a>

<strong>50. a)</strong> By [Exercises 47](dm-1-4.md#b505) and [48b](dm-1-4.md#b507) in [Section 1.4](dm-1-4.md), we can simply bring the existential quantifier outside: ∃x(P(x) ∨ Q(x) ∨ A).

[原题](dm-1-5.md#b398)

<a id="b107"></a>

<strong>b)</strong> By Exercise 48 of the current section, the expression inside the parentheses is logically equivalent to ∀x∀y(P(x) ∨ Q(y)). Applying the negation operation, we obtain ∃x∃y¬(P(x) ∨ Q(y)).

<a id="b108"></a>

<strong>c)</strong> First we rewrite this using [Table 7](dm-1-3.md#b36) in [Section 1.3](dm-1-3.md) as ∃xQ(x) ∨ ¬∃xP(x), which is equivalent to ∃xQ(x) ∨ ∀x¬P(x). To combine the existential and universal statements we use part (b) of Exercise 49 of the current section, obtaining ∀x∃y(¬P(x) ∨ Q(y)), which is in prenex normal form.

<a id="b109"></a>

<strong>52.</strong> We simply want to say that there exists an x such that P(x) holds, and that every y such that P(y) holds must be this same x. Thus we write $\exists x\bigl(P(x)\land \forall y(P(y)\to y=x)\bigr)$. Even more compactly, we can write ∃x∀y(P(y) ↔ y = x).

[原题](dm-1-5.md#b403)
