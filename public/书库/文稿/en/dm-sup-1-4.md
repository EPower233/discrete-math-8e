# 1.4 Predicates and Quantifiers

原版第 16–21 页 · [中文](../zh/dm-sup-1-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> This is true, since there is an a in <em>orange</em>. <strong>b)</strong> This is false, since there is no a in <em>lemon</em>.

[原题](dm-1-4.md#b263)

<a id="b1"></a>

<strong>c)</strong> This is false, since there is no a in <em>true</em>. <strong>d)</strong> This is true, since there is an a in <em>false</em>.

<a id="b2"></a>

<strong>4. a)</strong> Here x is still equal to 0, since the condition is false.

[原题](dm-1-4.md#b273)

<a id="b3"></a>

<strong>b)</strong> Here x is still equal to 1, since the condition is false.

<a id="b4"></a>

<strong>c)</strong> This time x is equal to 1 at the end, since the condition is true, so the statement x := 1 is executed.

<a id="b5"></a>

<strong>6.</strong> The answers given here are not unique, but care must be taken not to confuse nonequivalent sentences. Parts (c) and (f) are equivalent; and parts (d) and (e) are equivalent. But these two pairs are not equivalent to each other.

[原题](dm-1-4.md#b282)

<a id="b6"></a>

<strong>a)</strong> Some student in the school has visited North Dakota. (Alternatively, there exists a student in the school who has visited North Dakota.)

<a id="b7"></a>

<strong>b)</strong> Every student in the school has visited North Dakota. (Alternatively, all students in the school have visited North Dakota.)

<a id="b8"></a>

<strong>c)</strong> This is the negation of part (a): No student in the school has visited North Dakota. (Alternatively, there does not exist a student in the school who has visited North Dakota.)

<a id="b9"></a>

<strong>d)</strong> Some student in the school has not visited North Dakota. (Alternatively, there exists a student in the school who has not visited North Dakota.)

<a id="b10"></a>

<strong>e)</strong> This is the negation of part (b): It is not true that every student in the school has visited North Dakota. (Alternatively, not all students in the school have visited North Dakota.)

<a id="b11"></a>

<strong>f)</strong> All students in the school have not visited North Dakota. (This is technically the correct answer, although common English usage takes this sentence to mean—incorrectly—the answer to part (e). To be perfectly clear, one could say that every student in this school has failed to visit North Dakota, or simply that no student has visited North Dakota.)

<a id="b12"></a>

<strong>8.</strong> Note that part (b) and part (c) are not the sorts of things one would normally say.

[原题](dm-1-4.md#b294)

<a id="b13"></a>

<strong>a)</strong> If an animal is a rabbit, then that animal hops. (Alternatively, every rabbit hops.)

<a id="b14"></a>

<strong>b)</strong> Every animal is a rabbit and hops.

<a id="b15"></a>

<strong>c)</strong> There exists an animal such that if it is a rabbit, then it hops. (Note that this is trivially true, satisfied, for example, by lions, so it is not the sort of thing one would say.)

<a id="b16"></a>

<strong>d)</strong> There exists an animal that is a rabbit and hops. (Alternatively, some rabbits hop. Alternatively, some hopping animals are rabbits.)

<a id="b17"></a>

<strong>10. a)</strong> We assume that this means that one student has all three animals: ∃x(C(x) ∧ D(x) ∧ F(x)).

[原题](dm-1-4.md#b304)

<a id="b18"></a>

<strong>b)</strong>

$$
\forall x(C(x) \lor D(x) \lor F(x))
$$

<strong>c)</strong>

$$
\exists x(C(x) \land F(x) \land \neg D(x))
$$

<a id="b19"></a>

<strong>d)</strong> This is the negation of part (a): ¬∃x(C(x) ∧ D(x) ∧ F(x)).

<a id="b20"></a>

<strong>e)</strong> Here the owners of these pets can be different: (∃x C(x))∧(∃x D(x))∧(∃x F(x)). There is no harm in using the same dummy variable, but this could also be written, for example, as (∃x C(x)) ∧ (∃y D(y)) ∧ (∃z F(z)).

<a id="b21"></a>

<strong>12. a)</strong> Since 0 + 1 &gt; 2 · 0, we know that Q(0) is true.

[原题](dm-1-4.md#b317)

<a id="b22"></a>

<strong>b)</strong> Since (−1) + 1 &gt; 2 · (−1), we know that Q(−1) is true.

<a id="b23"></a>

<strong>c)</strong> Since 1 + 1 ≯ 2 · 1, we know that Q(1) is false.

<a id="b24"></a>

<strong>d)</strong> From part (a) we know that there is at least one x that makes Q(x) true, so ∃x Q(x) is true.

<a id="b25"></a>

<strong>e)</strong> From part (c) we know that there is at least one x that makes Q(x) false, so ∀x Q(x) is false.

<a id="b26"></a>

<strong>f)</strong> From part (c) we know that there is at least one x that makes Q(x) false, so ∃x ¬Q(x) is true.

<a id="b27"></a>

<strong>g)</strong> From part (a) we know that there is at least one x that makes Q(x) true, so ∀x ¬Q(x) is false.

<a id="b28"></a>

<strong>14. a)</strong> Since (−1)<sup>3</sup> = −1, this is true.

[原题](dm-1-4.md#b330)

<a id="b29"></a>

<strong>b)</strong> Since $(\frac12)^4<(\frac12)^2$, this is true.

<a id="b30"></a>

<strong>c)</strong> Since (−x)<sup>2</sup> = ((−1)x)<sup>2</sup> = (−1)<sup>2</sup>x<sup>2</sup> = x<sup>2</sup>, we know that ∀x((−x)<sup>2</sup> = x<sup>2</sup>) is true.

<a id="b31"></a>

<strong>d)</strong> Twice a positive number is larger than the number, but this inequality is not true for negative numbers or 0. Therefore ∀x(2x &gt; x) is false.

<a id="b32"></a>

<strong>16. a)</strong> True $(x=\sqrt 2)$ <strong>b)</strong> False $(\sqrt {-1}$ is not a real number)

[原题](dm-1-4.md#b340)

<a id="b33"></a>

<strong>c)</strong> True (the left-hand side is always at least 2) <strong>d)</strong> False (not true for x = 1 or x = 0)

<a id="b34"></a>

<strong>18.</strong> Existential quantifiers are like disjunctions, and universal quantifiers are like conjunctions. See Examples 15 and 16.

[原题](dm-1-4.md#b352)

<a id="b35"></a>

<strong>a)</strong> We want to assert that P(x) is true for some x in the domain, so either P(−2) is true or P(−1) is true or P(0) is true or P(1) is true or P(2) is true. Thus the answer is P(−2)∨P(−1)∨P(0)∨P(1)∨P(2). The other parts of this exercise are similar. Note that by De Morgan’s laws, the expression in part (c) is logically equivalent to the expression in part (f), and the expression in part (d) is logically equivalent to the expression in part (e).

<a id="b36"></a>

<strong>b)</strong>

$$
P(-2) \land P(-1) \land P(0) \land P(1) \land P(2)
$$

<a id="b37"></a>

<strong>c)</strong>

$$
\neg P(-2) \lor \neg P(-1) \lor \neg P(0) \lor \neg P(1) \lor \neg P(2)
$$

<a id="b38"></a>

<strong>d)</strong>

$$
\neg P(-2) \land \neg P(-1) \land \neg P(0) \land \neg P(1) \land \neg P(2)
$$

<a id="b39"></a>

<strong>e)</strong> This is just the negation of part (a): ¬(P(−2) ∨ P(−1) ∨ P(0) ∨ P(1) ∨ P(2))

<a id="b40"></a>

<strong>f)</strong> This is just the negation of part (b): ¬(P(−2) ∧ P(−1) ∧ P(0) ∧ P(1) ∧ P(2))

<a id="b41"></a>

<strong>20.</strong> Existential quantifiers are like disjunctions, and universal quantifiers are like conjunctions. See Examples 15 and 16.

[原题](dm-1-4.md#b365)

<a id="b42"></a>

<strong>a)</strong> We want to assert that P(x) is true for some x in the domain, so either P(−5) is true or P(−3) is true or P(−1) is true or P(1) is true or P(3) is true or P(5) is true. Thus the answer is P(−5)∨P(−3)∨P(−1)∨ P(1) ∨ P(3) ∨ P(5).

<a id="b43"></a>

<strong>b)</strong>

$$
P(-5) \land P(-3) \land P(-1) \land P(1) \land P(3) \land P(5)
$$

<a id="b44"></a>

<strong>c)</strong> The formal translation is as follows: ((−5 ≠ 1) → P(−5)) ∧ ((−3 ≠ 1) → P(−3)) ∧ ((−1 ≠ 1) → P(−1)) ∧ ((1 ≠ 1) → P(1)) ∧ ((3 ≠ 1) → P(3)) ∧ ((5 ≠ 1) → P(5)). However, since the hypothesis x ≠ 1 is false when x is 1 and true when x is anything other than 1, we have more simply P(−5)∧P(−3)∧P(−1)∧P(3)∧P(5).

<a id="b45"></a>

<strong>d)</strong> The formal translation is as follows: ((−5 ≥ 0)∧P(−5))∨((−3 ≥ 0)∧P(−3))∨((−1 ≥ 0)∧P(−1))∨((1 ≥ 0) ∧ P(1)) ∨ ((3 ≥ 0) ∧ P(3)) ∨ ((5 ≥ 0) ∧ P(5)). Since only three of the x’s in the domain meet the condition, the answer is equivalent to P(1) ∨ P(3) ∨ P(5).

<a id="b46"></a>

<strong>e)</strong> For the second part we again restrict the domain: (¬P(−5)∨¬P(−3)∨¬P(−1)∨¬P(1)∨¬P(3)∨¬P(5))∧ (P(−1) ∧ P(−3) ∧ P(−5)). This is equivalent to (¬P(1) ∨ ¬P(3) ∨ ¬P(5)) ∧ (P(−1) ∧ P(−3) ∧ P(−5)).

<a id="b47"></a>

<strong>22.</strong> Many answer are possible in each case.

[原题](dm-1-4.md#b376)

<a id="b48"></a>

<strong>a)</strong> A domain consisting of a few adults in certain parts of India would make this true. If the domain were all residents of the United States, then this is certainly false.

<a id="b49"></a>

<strong>b)</strong> If the domain is all residents of the United States, then this is true. If the domain is the set of pupils in a first grade class, it is false.

<a id="b50"></a>

<strong>c)</strong> If the domain consists of all the United States Presidents whose last name is Bush, then the statement is true. If the domain consists of all United States Presidents, then the statement is false.

<a id="b51"></a>

<strong>d)</strong> If the domain were all residents of the United States, then this is certainly true. If the domain consists of all babies born in the last five minutes, one would expect the statement to be false (it’s not even clear that these babies “know” their mothers yet).

<a id="b52"></a>

<strong>24.</strong> In order to do the translation the second way, we let C(x) be the propositional function “x is in your class.” Note that for the second way, we always want to use conditional statements with universal quantifiers and conjunctions with existential quantifiers.

[原题](dm-1-4.md#b387)

<a id="b53"></a>

<strong>a)</strong> Let P(x) be “x has a cellular phone.” Then we have ∀x P(x) the first way, or ∀x(C(x) → P(x)) the second way.

<a id="b54"></a>

<strong>b)</strong> Let F(x) be “x has seen a foreign movie.” Then we have ∃x F(x) the first way, or ∃x(C(x) ∧ F(x)) the second way.

<a id="b55"></a>

<strong>c)</strong> Let S(x) be “x can swim.” Then we have ∃x ¬S(x) the first way, or ∃x(C(x) ∧ ¬S(x)) the second way.

<a id="b56"></a>

<strong>d)</strong> Let Q(x) be “x can solve quadratic equations.” Then we have ∀x Q(x) the first way, or ∀x(C(x) → Q(x)) the second way.

<a id="b57"></a>

<strong>e)</strong> Let R(x) be “x wants to be rich.” Then we have ∃x ¬R(x) the first way, or ∃x(C(x)∧¬R(x)) the second way.

<a id="b58"></a>

<strong>26.</strong> In all of these, we will let Y (x) be the propositional function that x is in your school or class, as appropriate.

[原题](dm-1-4.md#b400)

<a id="b59"></a>

<strong>a)</strong> If we let U(x) be “x has visited Uzbekistan,” then we have ∃x U(x) if the domain is just your schoolmates, or ∃x(Y (x) ∧ U(x)) if the domain is all people. If we let V (x, y) mean that person x has visited country y, then we can rewrite this last one as ∃x(Y (x) ∧ V (x, Uzbekistan)).

<a id="b60"></a>

<strong>b)</strong> If we let C(x) and P(x) be the propositional functions asserting that x has studied calculus and C++, respectively, then we have ∀x(C(x)∧P(x)) if the domain is just your schoolmates, or ∀x(Y (x) → (C(x)∧P(x))) if the domain is all people. If we let S(x, y) mean that person x has studied subject y, then we can rewrite this last one as ∀x(Y (x) → (S(x, calculus) ∧ S(x, C++))).

<a id="b61"></a>

<strong>c)</strong> If we let B(x) and M(x) be the propositional functions asserting that x owns a bicycle and a motorcycle, respectively, then we have ∀x(¬(B(x)∧M(x))) if the domain is just your schoolmates, or ∀x(Y (x) → ¬(B(x)∧ M(x))) if the domain is all people. Note that “no one” became “for all... not.” If we let O(x, y) mean that person x owns item y, then we can rewrite this last one as ∀x(Y (x) → ¬(O(x, bicycle) ∧ O(x, motorcycle))).

<a id="b62"></a>

<strong>d)</strong> If we let H(x) be “x is happy,” then we have ∃x ¬H(x) if the domain is just your schoolmates, or ∃x(Y (x)∧¬H(x)) if the domain is all people. If we let E(x, y) mean that person x is in mental state y, then we can rewrite this last one as ∃x(Y (x) ∧ ¬E(x, happy)).

<a id="b63"></a>

<strong>e)</strong> If we let T(x) be “x was born in the twentieth century,” then we have ∀x T(x) if the domain is just your schoolmates, or ∀x(Y (x) → T(x)) if the domain is all people. If we let B(x, y) mean that person x was born in the y<sup>th</sup> century, then we can rewrite this last one as ∀x(Y (x) → B(x, 20)).

<a id="b64"></a>

<strong>28.</strong> Let R(x) be “x is in the correct place,” let E(x) be “x is in excellent condition,” let T(x) be “x is a \[or your\] tool,” and let the domain of discourse be all things.

[原题](dm-1-4.md#b412)

<a id="b65"></a>

<strong>a)</strong> There exists something not in the correct place: ∃x ¬R(x).

<a id="b66"></a>

<strong>b)</strong> If something is a tool, then it is in the correct place place and in excellent condition: ∀x (T(x) → (R(x) ∧ E(x))).

<a id="b67"></a>

<strong>c)</strong>

$$
\forall x (R(x) \land E(x))
$$

<a id="b68"></a>

<strong>d)</strong> This is saying that everything fails to satisfy the condition: ∀x ¬(R(x) ∧ E(x)).

<a id="b69"></a>

<strong>e)</strong> There exists a tool with this property: ∃x (T(x) ∧ ¬R(x) ∧ E(x)).

<a id="b70"></a>

<strong>30. a)</strong>

$$
P(1, 3) \lor P(2, 3) \lor P(3, 3)
$$

<strong>b)</strong>

$$
P(1, 1) \land P(1, 2) \land P(1, 3)
$$

[原题](dm-1-4.md#b423)

<a id="b71"></a>

<strong>c)</strong>

$$
\neg P(2, 1) \lor \neg P(2, 2) \lor \neg P(2, 3)
$$

<strong>d)</strong>

$$
\neg P(1, 2) \land \neg P(2, 2) \land \neg P(3, 2)
$$

<a id="b72"></a>

<strong>32.</strong> In each case we need to specify some propositional functions (predicates) and identify the domain of discourse.

[原题](dm-1-4.md#b433)

<a id="b73"></a>

<strong>a)</strong> Let F(x) be “x has fleas,” and let the domain of discourse be dogs. Our original statement is ∀x F(x). Its negation is ∃x ¬F(x). In English this reads “There is a dog that does not have fleas.”

<a id="b74"></a>

<strong>b)</strong> Let H(x) be “x can add,” where the domain of discourse is horses. Then our original statement is ∃x H(x). Its negation is ∀x ¬H(x). In English this is rendered most simply as “No horse can add.”

<a id="b75"></a>

<strong>c)</strong> Let C(x) be “x can climb,” and let the domain of discourse be koalas. Our original statement is ∀x C(x). Its negation is ∃x ¬C(x). In English this reads “There is a koala that cannot climb.”

<a id="b76"></a>

<strong>d)</strong> Let F(x) be “x can speak French,” and let the domain of discourse be monkeys. Our original statement is ¬∃x F(x) or ∀x ¬F(x). Its negation is ∃x F(x). In English this reads “There is a monkey that can speak French.”

<a id="b77"></a>

<strong>e)</strong> Let S(x) be “x can swim” and let C(x) be “x can catch fish,” where the domain of discourse is pigs. Then our original statement is ∃x (S(x) ∧ C(x)). Its negation is ∀x ¬(S(x) ∧ C(x)), which could also be written ∀x (¬S(x) ∨ ¬C(x)) by De Morgan’s law. In English this is “No pig can both swim and catch fish,” or “Every pig either is unable to swim or is unable to catch fish.”

<a id="b78"></a>

<strong>34. a)</strong> Let S(x) be “x obeys the speed limit,” where the domain of discourse is drivers. The original statement is ∃x ¬S(x), the negation is ∀x S(x), “All drivers obey the speed limit.”

[原题](dm-1-4.md#b445)

<a id="b79"></a>

<strong>b)</strong> Let S(x) be “x is serious,” where the domain of discourse is Swedish movies. The original statement is ∀x S(x), the negation is ∃x ¬S(x), “Some Swedish movies are not serious.”

<a id="b80"></a>

<strong>c)</strong> Let S(x) be “x can keep a secret,” where the domain of discourse is people. The original statement is ¬∃x S(x), the negation is ∃x S(x), “Some people can keep a secret.”

<a id="b81"></a>

<strong>d)</strong> Let A(x) be “x has a good attitude,” where the domain of discourse is people in this class. The original statement is ∃x ¬A(x), the negation is ∀x A(x), “Everyone in this class has a good attitude.”

<a id="b82"></a>

<strong>36. a)</strong>

$$
\exists x((x \le -2) \lor (x \ge 3))
$$

<strong>b)</strong>

$$
\exists x((x < 0) \lor (x \ge 5))
$$

<strong>c)</strong>

$$
\forall x((x < -4) \lor (x > 1))
$$

[原题](dm-1-4.md#b457)

<a id="b83"></a>

<strong>d)</strong>

$$
\forall x((x \le -5) \lor (x \ge -1))
$$

<a id="b84"></a>

<strong>38. a)</strong> Since 1<sup>2</sup> = 1, this statement is false; x = 1 is a counterexample. So is x = 0 (these are the only two counterexamples).

[原题](dm-1-4.md#b466)

<a id="b85"></a>

<strong>b)</strong> There are two counterexamples: $x=\sqrt 2$ and $x=-\sqrt 2$.

<a id="b86"></a>

<strong>c)</strong> There is one counterexample: x = 0.

<a id="b87"></a>

<strong>40. a)</strong> Some system is open. <strong>b)</strong> Every system is either malfunctioning or in a diagnostic state.

[原题](dm-1-4.md#b476)

<a id="b88"></a>

<strong>c)</strong> Some system is open, or some system is in a diagnostic state. <strong>d)</strong> Some system is unavailable.

<a id="b89"></a>

<strong>e)</strong> No system is working. (We could also say “Every system is not working,” as long as we understood that this is different from “Not every system is working.”)

<a id="b90"></a>

<strong>42.</strong> There are many ways to write these, depending on what we use for predicates.

[原题](dm-1-4.md#b488)

<a id="b91"></a>

<strong>a)</strong> Let F(x) be “There is less than x megabytes free on the hard disk,” with the domain of discourse being positive numbers, and let W(x) be “User x is sent a warning message.” Then we have F(30) → ∀x W(x).

<a id="b92"></a>

<strong>b)</strong> Let O(x) be “Directory x can be opened,” let C(x) be “File x can be closed,” and let E be the proposition “System errors have been detected.” Then we have E → ((∀x ¬O(x)) ∧ (∀x ¬C(x))).

<a id="b93"></a>

<strong>c)</strong> Let B be the proposition “The file system can be backed up,” and let L(x) be “User x is currently logged on.” Then we have (∃x L(x)) → ¬B.

<a id="b94"></a>

<strong>d)</strong> Let D(x) be “Product x can be delivered,” and let M(x) be “There are at least x megabytes of memory available” and S(x) be “The connection speed is at least x kilobits per second,” where the domain of discourse for the last two propositional functions are positive numbers. Then we have (M(8) ∧ S(56)) → D(video on demand).

<a id="b95"></a>

<strong>44.</strong> There are many ways to write these, depending on what we use for predicates.

[原题](dm-1-4.md#b498)

<a id="b96"></a>

<strong>a)</strong> Let A(x) be “User x has access to an electronic mailbox.” Then we have ∀x A(x).

<a id="b97"></a>

<strong>b)</strong> Let A(x, y) be “Group member x can access resource y,” and let S(x, y) be “System x is in state y.” Then we have S(file system, locked) → ∀x A(x, system mailbox).

<a id="b98"></a>

<strong>c)</strong> Let S(x, y) be “System x is in state y.” Recalling that “only if” indicates a necessary condition, we have S(firewall, diagnostic) → S(proxy server, diagnostic).

<a id="b99"></a>

<strong>d)</strong> Let T(x) be “The throughput is at least x kbps,” where the domain of discourse is positive numbers, let M(x, y) be “Resource x is in mode y,” and let S(x, y) be “Router x is in state y.” Then we have (T(100) ∧ ¬T(500) ∧ ¬M(proxy server, diagnostic)) → ∃x S(x, normal).

<a id="b100"></a>

<strong>46.</strong> We want propositional functions P and Q that are sometimes, but not always, true (so that the second biconditional is <strong>F</strong> ↔ <strong>F</strong> and hence true), but such that there is an x making one true and the other false. For example, we can take P(x) to mean that x is an even number (a multiple of 2) and Q(x) to mean that x is a multiple of 3. Then an example like x = 4 or x = 9 shows that ∀x(P(x) ↔ Q(x)) is false.

[原题](dm-1-4.md#b504)

<a id="b101"></a>

<strong>48. a)</strong> There are two cases. If A is true, then (∀xP(x)) ∨ A is true, and since P(x) ∨ A is true for all x, ∀x(P(x)∨A) is also true. Thus both sides of the logical equivalence are true (hence equivalent). Now suppose that A is false. If P(x) is true for all x, then the left-hand side is true. Furthermore, the right-hand side is also true (since P(x) ∨ A is true for all x). On the other hand, if P(x) is false for some x, then both sides are false. Therefore again the two sides are logically equivalent.

[原题](dm-1-4.md#b507)

<a id="b102"></a>

<strong>b)</strong> There are two cases. If A is true, then (∃xP(x)) ∨ A is true, and since P(x) ∨ A is true for some (really all) x, ∃x(P(x) ∨ A) is also true. Thus both sides of the logical equivalence are true (hence equivalent). Now suppose that A is false. If P(x) is true for at least one x, then the left-hand side is true. Furthermore, the right-hand side is also true (since P(x) ∨ A is true for that x). On the other hand, if P(x) is false for all x, then both sides are false. Therefore again the two sides are logically equivalent.

<a id="b103"></a>

<strong>50. a)</strong> There are two cases. If A is false, then both sides of the equivalence are true, because a conditional statement with a false hypothesis is true. If A is true, then A → P(x) is equivalent to P(x) for each x, so the left-hand side is equivalent to ∀x P(x), which is equivalent to the right-hand side.

[原题](dm-1-4.md#b513)

<a id="b104"></a>

<strong>b)</strong> There are two cases. If A is false, then both sides of the equivalence are true, because a conditional statement with a false hypothesis is true (and we are assuming that the domain is nonempty). If A is true, then A → P(x) is equivalent to P(x) for each x, so the left-hand side is equivalent to ∃x P(x), which is equivalent to the right-hand side.

<a id="b105"></a>

<strong>52.</strong> It is enough to find a counterexample. It is intuitively clear that the first proposition is asserting much more than the second. It is saying that one of the two predicates, P or Q, is universally true; whereas the second proposition is simply saying that for every x either P(x) or Q(x) holds, but which it is may well depend on x. As a simple counterexample, let P(x) be the statement that x is odd, and let Q(x) be the statement that x is even. Let the domain of discourse be the positive integers. The second proposition is true, since every positive integer is either odd or even. But the first proposition is false, since it is neither the case that all positive integers are odd nor the case that all of them are even.

[原题](dm-1-4.md#b519)

<a id="b106"></a>

<strong>54. a)</strong> This is false, since there are many values of x that make x &gt; 1 true.

[原题](dm-1-4.md#b521)

<a id="b107"></a>

<strong>b)</strong> This is false, since there are two values of x that make x<sup>2</sup> = 1 true.

<a id="b108"></a>

<strong>c)</strong> This is true, since by algebra we see that the unique solution to the equation is x = 3.

<a id="b109"></a>

<strong>d)</strong> This is false, since there are no values of x that make x = x + 1 true.

<a id="b110"></a>

<strong>56.</strong> There are only three cases in which ∃!x P(x) is true, so we form the disjunction of these three cases. The answer is thus (P(1) ∧ ¬P(2) ∧ ¬P(3)) ∨ (¬P(1) ∧ P(2) ∧ ¬P(3)) ∨ (¬P(1) ∧ ¬P(2) ∧ P(3)).

[原题](dm-1-4.md#b531)

<a id="b111"></a>

<strong>58.</strong> A Prolog query returns a yes/no answer if there are no variables in the query, and it returns the values that make the query true if there are.

[原题](dm-1-4.md#b538)

<a id="b112"></a>

<strong>a)</strong> None of the facts was that Kevin was enrolled in EE 222. So the response is `no`.

<a id="b113"></a>

<strong>b)</strong> One of the facts was that Kiko was enrolled in Math 273. So the response is `yes`.

<a id="b114"></a>

<strong>c)</strong> Prolog returns the names of the courses for which Grossman is the instructor, namely just `cs301`.

<a id="b115"></a>

<strong>d)</strong> Prolog returns the names of the instructor for CS 301, namely `grossman`.

<a id="b116"></a>

<strong>e)</strong> Prolog returns the names of the instructors teaching any course that Kevin is enrolled in, namely `chan`, since Chan is the instructor in Math 273, the only course Kevin is enrolled in.

<a id="b117"></a>

<strong>60.</strong> Following the idea and syntax of Example 28, we have the following rule: `grandfather(X,Y):- father(X,Z), father(Z,Y); father(X,Z), mother(Z,Y)`. Note that we used the comma to mean “and” and the semicolon to mean “or.” For `X` to be the grandfather of `Y`, `X` must be either `Y`’s father’s father or `Y`’s mother’s father.

[原题](dm-1-4.md#b545)

<a id="b118"></a>

<strong>62. a)</strong>

$$
\forall x(P(x) \to Q(x))
$$

<strong>b)</strong>

$$
\exists x(R(x) \land \neg Q(x))
$$

<strong>c)</strong>

$$
\exists x(R(x) \land \neg P(x))
$$

[原题](dm-1-4.md#b552)

<a id="b119"></a>

<strong>d)</strong> Yes. The unsatisfactory excuse guaranteed by part (b) cannot be a clear explanation by part (a).

<a id="b120"></a>

<strong>64. a)</strong>

$$
\forall x(P(x) \to \neg S(x))
$$

<strong>b)</strong>

$$
\forall x(R(x) \to S(x))
$$

<strong>c)</strong>

$$
\forall x(Q(x) \to P(x))
$$

<strong>d)</strong>

$$
\forall x(Q(x) \to \neg R(x))
$$

[原题](dm-1-4.md#b561)

<a id="b121"></a>

<strong>e)</strong> Yes. If x is one of my poultry, then he is a duck (by part (c)), hence not willing to waltz (part (a)). Since officers are always willing to waltz (part (b)), x is not an officer.
