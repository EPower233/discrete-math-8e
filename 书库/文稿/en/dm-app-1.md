# Appendix 1 Axioms for the Real Numbers and the Positive Integers

原版第 967–972 页 · [中文](../zh/dm-app-1.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 附录 A 实数和正整数的公理](../../references/dm.pdf#page=833)

<a id="b0"></a>

In this book we have assumed an explicit set of axioms for the set of real numbers and for the set of positive integers. In this appendix we will list these axioms and we will illustrate how basic facts, also used without proof in the text, can be derived using them.

<a id="b1"></a>

## A1.1 Axioms for Real Numbers

<a id="b2"></a>

The standard axioms for real numbers include both the <strong>field (</strong>or <strong>algebraic) axioms</strong>, used to specify rules for basic arithmetic operations, and the <strong>order axioms</strong>, used to specify properties of the ordering of real numbers.

<a id="b3"></a>

### THE FIELD AXIOMS

<a id="b4"></a>

We begin with the field axioms. As usual, we denote the sum and product of two real numbers <em>x</em> and <em>y</em> by <em>x</em> + <em>y</em> and <em>x</em> ⋅ <em>y</em>, respectively. (Note that the product of <em>x</em> and <em>y</em> is often denoted by <em>xy</em> without the use of the dot to indicate multiplication. We will not use this abridged notation in this appendix, but will within the text.) Also, by convention, we perform multiplications before additions unless parentheses are used. Although these statements are axioms, they are commonly called <em>laws</em> or <em>rules</em>. The first two of these axioms tell us that when we add or multiply two real numbers, the result is again a real number; these are the <em>closure laws</em>.

<a id="b5"></a>

<sup>▶</sup> <strong>Closure law for addition</strong> For all real numbers <em>x</em> and <em>y</em>, <em>x</em> + <em>y</em> is a real number.

<a id="b6"></a>

<sup>▶</sup> <strong>Closure law for multiplication</strong> For all real numbers <em>x</em> and <em>y</em>, <em>x</em> ⋅ <em>y</em> is a real number.

<a id="b7"></a>

The next two axioms tell us that when we add or multiply three real numbers, we get the same result regardless of the order of operations; these are the <em>associative laws</em>.

<a id="b8"></a>

<sup>▶</sup> <strong>Associative law for addition</strong> For all real numbers <em>x</em>, <em>y</em>, and <em>z</em>, (<em>x</em> + <em>y</em>) + <em>z</em> = <em>x</em> + (<em>y</em> + <em>z</em>).

<a id="b9"></a>



<a id="b10"></a>

<sup>▶</sup> <strong>Associative law for multiplication</strong> For all real numbers <em>x</em>, <em>y</em>, and <em>z</em>, (<em>x</em> ⋅ <em>y</em>) ⋅ <em>z</em> = <em>x</em> ⋅ (<em>y</em> ⋅ <em>z</em>).

<a id="b11"></a>



<a id="b12"></a>

Two additional algebraic axioms tell us that the order in which we add or multiply two numbers does not matter; these are the <em>commutative laws</em>.

<a id="b13"></a>

<sup>▶</sup> <strong>Commutative law for addition</strong> For all real numbers <em>x</em> and <em>y</em>, <em>x</em> + <em>y</em> = <em>y</em> + <em>x</em>.

<a id="b14"></a>

<sup>▶</sup> <strong>Commutative law for multiplication</strong> For all real numbers <em>x</em> and <em>y</em>, <em>x</em> ⋅ <em>y</em> = <em>y</em> ⋅ <em>x</em>.

<a id="b15"></a>

The next two axioms tell us that 0 and 1 are additive and multiplicative identities for the set of real numbers. That is, when we add 0 to a real number or multiply a real number by 1 we do not change this real number. These laws are called <em>identity laws</em>.

<a id="b16"></a>

<sup>▶</sup> <strong>Additive identity law</strong> For every real number <em>x</em>, <em>x</em> + 0 = 0 + <em>x</em> = <em>x</em>.

<a id="b17"></a>

<sup>▶</sup> <strong>Multiplicative identity law</strong> For every real number <em>x</em>, <em>x</em> ⋅ 1 = 1 ⋅ <em>x</em> = <em>x</em>.

<a id="b18"></a>

Although it seems obvious, we also need the following axiom.

<a id="b19"></a>

<sup>▶</sup> <strong>Identity elements axiom</strong> The additive identity 0 and the multiplicative identity 1 are distinct, that is 0 ≠ 1.

<a id="b20"></a>

Two additional axioms tell us that for every real number, there is a real number that can be added to this number to produce 0, and for every nonzero real number, there is a real number by which it can be multiplied to produce 1. These are the <em>inverse laws</em>.

<a id="b21"></a>

<sup>▶</sup> <strong>Inverse law for addition</strong> For every real number <em>x</em>, there exists a real number −<em>x</em> (called the <em>additive inverse</em> of <em>x</em>) such that <em>x</em> + (−<em>x</em>) = (−<em>x</em>) + <em>x</em> = 0.

<a id="b22"></a>

<sup>▶</sup> <strong>Inverse law for multiplication</strong> For every nonzero real number <em>x</em>, there exists a real number 1∕<em>x</em> (called the <em>multiplicative inverse</em> of <em>x</em>) such that <em>x</em> ⋅ (1∕<em>x</em>) = (1∕<em>x</em>) ⋅ <em>x</em> = 1.

<a id="b23"></a>

The final algebraic axioms for real numbers are the <em>distributive laws</em>, which tell us that multiplication distributes over addition; that is, that we obtain the same result when we first add a pair of real numbers and then multiply by a third real number or when we multiply each of these two real numbers by the third real number and then add the two products.

<a id="b24"></a>

<sup>▶</sup> <strong>Distributive laws</strong> For all real numbers <em>x</em>, <em>y</em>, and <em>z</em>, <em>x</em> ⋅ (<em>y</em> + <em>z</em>) = <em>x</em> ⋅ <em>y</em> + <em>x</em> ⋅ <em>z</em> and

<a id="b25"></a>

(<em>x</em> + <em>y</em>) ⋅ <em>z</em> = <em>x</em> ⋅ <em>z</em> + <em>y</em> ⋅ <em>z</em>.

<a id="b26"></a>

### ORDER AXIOMS

<a id="b27"></a>

Next, we will state the <em>order axioms</em> for the real numbers, which specify properties of the “greater than” relation, denoted by <em>&gt;</em>, on the set of real numbers. We write <em>x &gt; y</em> (and <em>y &lt; x</em>) when <em>x</em> is greater than <em>y</em>, and we write <em>x</em> ≥ <em>y</em> (and <em>y</em> ≤ <em>x</em>) when <em>x &gt; y</em> or <em>x</em> = <em>y</em>. The first of these axioms tells us that given two real numbers, exactly one of three possibilities occurs: the two numbers are equal, the first is greater than the second, or the second is greater than the first. This rule is called the <em>trichotomy law</em>.

<a id="b28"></a>

<sup>▶</sup> <strong>Trichotomy law</strong> For all real numbers <em>x</em> and <em>y</em>, exactly one of <em>x</em> = <em>y</em>, <em>x &gt; y</em>, or <em>y &gt; x</em> is true.

<a id="b29"></a>



<a id="b30"></a>

Next, we have an axiom, called <em>the transitivity law</em>, which tells us that if one number is greater than a second number and this second number is greater than a third, then the first number is greater than the third.

<a id="b31"></a>

<sup>▶</sup> <strong>Transitivity law</strong> For all real numbers <em>x</em>, <em>y</em>, and <em>z</em>, if <em>x &gt; y</em> and <em>y &gt; z</em>, then <em>x &gt; z</em><em>.</em>

<a id="b32"></a>

We also have two <em>compatibility laws</em>, which tell us that when we add a number to both sides in a greater than relationship, the greater than relationship is preserved, and when we multiply both sides of a greater than relationship by a <em>positive real number</em> (that is, a real number <em>x</em> with <em>x &gt;</em> 0), the greater than relationship is preserved.

<a id="b33"></a>

<sup>▶</sup> <strong>Additive compatibility law</strong> For all real numbers <em>x, y</em>, and <em>z</em>, if <em>x &gt; y</em>, then <em>x</em> + <em>z &gt; y</em> + <em>z</em><em>.</em>

<a id="b34"></a>

<sup>▶</sup> <strong>Multiplicative compatibility law</strong> For all real numbers <em>x, y</em><em>,</em> and <em>z</em>, if <em>x &gt; y</em> and <em>z &gt;</em> 0,

<a id="b35"></a>

then <em>x</em> ⋅ <em>z &gt; y</em> ⋅ <em>z</em><em>.</em>

<a id="b36"></a>

We leave it to the reader (see [Exercise 15](dm-app-1.md#b97)) to prove that for all real numbers <em>x</em>, <em>y</em>, and <em>z</em>, if <em>x &gt; y</em> and <em>z &lt;</em> 0, then <em>x</em> ⋅ <em>z &lt; y</em> ⋅ <em>z</em>. That is, multiplication of an inequality by a negative real number reverses the direction of the inequality.

<a id="b37"></a>

The final axiom for the set of real numbers is the <em>completeness property</em>. Before we state this axiom, we need some definitions. First, given a nonempty set <em>A</em> of real numbers, we say that the real number <em>b</em> is an <strong>upper bound</strong> of <em>A</em> if for every real number <em>a</em> in <em>A</em>, <em>b</em> ≥ <em>a</em>. A real number <em>s</em> is a <strong>least upper bound</strong> of <em>A</em> if <em>s</em> is an upper bound of <em>A</em> and whenever <em>t</em> is an upper bound of <em>A</em>, then we have <em>s</em> ≤ <em>t</em>.

<a id="b38"></a>

<sup>▶</sup> <strong>Completeness property</strong> Every nonempty set of real numbers that is bounded above has a least upper bound.

<a id="b39"></a>

## A1.2 Using Axioms to Prove Basic Facts

<a id="b40"></a>

The axioms we have listed can be used to prove many properties that are often used without explicit mention. We give several examples of results we can prove using axioms and leave the proof of a variety of other properties as exercises. Although the results we will prove seem quite obvious, proving them using only the axioms we have stated can be challenging.

<a id="b41"></a>

> <strong>THEOREM 1</strong> The additive identity element 0 of the real numbers is unique.

<a id="b42"></a>

<strong><em>Proof:</em></strong> To show that the additive identity element 0 of the real numbers is unique, suppose that 0<sup>′</sup> is also an additive identity for the real numbers. This means that 0<sup>′</sup> + <em>x</em> = <em>x</em> + 0<sup>′</sup> = <em>x</em> whenever <em>x</em> is a real number. By the additive identity law, it follows that 0 + 0<sup>′</sup> = 0<sup>′</sup>. Because 0<sup>′</sup> is an additive identity, we know that 0 + 0<sup>′</sup> = 0. It follows that 0 = 0<sup>′</sup>, because both equal 0 + 0<sup>′</sup>. This shows that 0 is the unique additive identity for the real numbers.

<a id="b43"></a>

> <strong>THEOREM 2</strong> The additive inverse of a real number <em>x</em> is unique.

<a id="b44"></a>

<strong><em>Proof:</em></strong> Let <em>x</em> be a real number. Suppose that <em>y</em> and <em>z</em> are both additive inverses of <em>x</em>. Then,

<a id="b45"></a>

<em>y</em> = 0 + <em>y</em> by the additive identity law

<a id="b46"></a>

= (<em>z</em> + <em>x</em>) + <em>y</em> because <em>z</em> is an additive inverse of <em>x</em>

<a id="b47"></a>

= <em>z</em> + (<em>x</em> + <em>y</em>) by the associative law for addition

<a id="b48"></a>

= <em>z</em> + 0 because <em>y</em> is an additive inverse of <em>x</em>

<a id="b49"></a>

= <em>z</em> by the additive identity law.

<a id="b50"></a>

It follows that <em>y</em> = <em>z</em>.

<a id="b51"></a>

Theorems 1 and 2 tell us that the additive identity and additive inverses are unique. Theorems 3 and 4 tell us that the multiplicative identity and multiplicative inverses of nonzero real numbers are also unique. We leave their proofs as exercises.

<a id="b52"></a>

> <strong>THEOREM 3</strong> The multiplicative identity element 1 of the real numbers is unique.

<a id="b53"></a>

> <strong>THEOREM 4</strong> The multiplicative inverse of a nonzero real number <em>x</em> is unique.

<a id="b54"></a>

> <strong>THEOREM 5</strong> For every real number <em>x</em>, <em>x</em> ⋅ 0 = 0.

<a id="b55"></a>

<strong><em>Proof:</em></strong> Suppose that <em>x</em> is a real number. By the additive inverse law, there is a real number <em>y</em> that is the additive inverse of <em>x</em> ⋅ 0, so we have <em>x</em> ⋅ 0 + <em>y</em> = 0. By the additive identity law, 0 + 0 = 0. Using the distributive law, we see that <em>x</em> ⋅ 0 = <em>x</em> ⋅ (0 + 0) = <em>x</em> ⋅ 0 + <em>x</em> ⋅ 0. It follows that

<a id="b56"></a>

0 = <em>x</em> ⋅ 0 + <em>y</em> = (<em>x</em> ⋅ 0 + <em>x</em> ⋅ 0) + <em>y</em><em>.</em>

<a id="b57"></a>

Next, note that by the associative law for addition and because <em>x</em> ⋅ 0 + <em>y</em> = 0, it follows that

<a id="b58"></a>

(<em>x</em> ⋅ 0 + <em>x</em> ⋅ 0) + <em>y</em> = <em>x</em> ⋅ 0 + (<em>x</em> ⋅ 0 + <em>y</em>) = <em>x</em> ⋅ 0 + 0<em>.</em>

<a id="b59"></a>

Finally, by the additive identity law, we know that <em>x</em> ⋅ 0 + 0 = <em>x</em> ⋅ 0<em>.</em> Consequently, <em>x</em> ⋅ 0 = 0.

<a id="b60"></a>

> <strong>THEOREM 6</strong> For all real numbers <em>x</em> and <em>y</em>, if <em>x</em> ⋅ <em>y</em> = 0, then <em>x</em> = 0 or <em>y</em> = 0.

<a id="b61"></a>

<strong><em>Proof:</em></strong> Suppose that <em>x</em> and <em>y</em> are real numbers and <em>x</em> ⋅ <em>y</em> = 0. If <em>x</em> ≠ 0, then, by the multiplicative inverse law, <em>x</em> has a multiplicative inverse 1∕<em>x</em>, such that <em>x</em> ⋅ (1∕<em>x</em>) = (1∕<em>x</em>) ⋅ <em>x</em> = 1. Because <em>x</em> ⋅ <em>y</em> = 0, we have (1∕<em>x</em>) ⋅ (<em>x</em> ⋅ <em>y</em>) = (1∕<em>x</em>) ⋅ 0 = 0 by [Theorem 5](dm-app-1.md#b54). Using the associate law for multiplication, we have ((1∕<em>x</em>) ⋅ <em>x</em>) ⋅ <em>y</em> = 0. This means that 1 ⋅ <em>y</em> = 0. By the multiplicative identity rule, we see that 1 ⋅ <em>y</em> = <em>y</em>, so <em>y</em> = 0. Consequently, either <em>x</em> = 0 or <em>y</em> = 0.

<a id="b62"></a>

> <strong>THEOREM 7</strong> The multiplicative identity element 1 in the set of real numbers is greater than the additive identity element 0.

<a id="b63"></a>

<strong><em>Proof:</em></strong> By the trichotomy law, either 0 = 1, 0 <em>&gt;</em> 1, or 1 <em>&gt;</em> 0. We know by the identity elements axiom that 0 ≠ 1.

<a id="b64"></a>

So, assume that 0 <em>&gt;</em> 1. We will show that this assumption leads to a contradiction. By the additive inverse law, 1 has an additive inverse −1 with 1 + (−1) = 0. The additive compatibility law tells us that 0 + (−1) <em>&gt;</em> 1 + (−1) = 0; the additive identity law tells us that 0 + (−1) = −1. Consequently, −1 <em>&gt;</em> 0, and by the multiplicative compatibility law, (−1) ⋅ (−1) <em>&gt;</em> (−1) ⋅ 0. By [Theorem 5](dm-app-1.md#b54), the right-hand side of last inequality is 0. By the distributive law, (−1) ⋅ (−1) + (−1) ⋅ 1 = (−1) ⋅ (−1 + 1) = (−1) ⋅ 0 = 0. Hence, the left-hand side of this last inequality, (−1) ⋅ (−1), is the unique additive inverse of −1, so this side of the inequality equals 1. Consequently, this last inequality becomes 1 <em>&gt;</em> 0, contradicting the trichotomy law because we had assumed that 0 <em>&gt;</em> 1.

<a id="b65"></a>

Because we know that 0 ≠ 1 and that it is impossible for 0 <em>&gt;</em> 1, by the trichotomy law, we conclude that 1 <em>&gt;</em> 0.

<a id="b66"></a>

![ARCHIMEDES (287 B.C.E.–212 B.C.E.)](../../assets/dmfig/p0970-photo01.png)

<a id="b67"></a>

> ©  <em>Hulton-Deutsch/Hulton-</em><em>Deutsch Collection/Corbis</em> <em>via Getty Images</em>

<a id="b68"></a>

> ARCHIMEDES (287 B.C.E.–212 B.C.E.) Archimedes was one of the greatest scientists and mathematicians of ancient times. He was born in Syracuse, a Greek city-state in Sicily. His father, Phidias, was an astronomer. Archimedes was educated in Alexandria, Egypt. After completing his studies, he returned to Syracuse, where he spent the rest of his life. Little is known about his personal life; we do not know whether he was ever married or had children. Archimedes was killed in 212 B.C.E. by a Roman soldier when the Romans overran Syracuse. Archimedes made many important discoveries in geometry. His method for computing the area under a curve was described two thousand years before his ideas were re-invented as part of integral calculus. Archimedes also developed a method for expressing large integers inexpressible by the usual Greek method. He discovered a method for computing the volume of a sphere, as well as of other solids, and he calculated an approximation of 𝜋. Archimedes was also an accomplished engineer and inventor; his machine for pumping water, now called <em>Archimedes’ screw</em>, is still in use today. Perhaps his best known discovery is the <em>principle of buoyancy</em>, which tells us that an object submerged in liquid becomes lighter by an amount equal to the weight it displaces. Some histories tell us that Archimedes was an early streaker, running naked through the streets of Syracuse shouting “Eureka” (which means “I have found it”) when he made this discovery. He is also known for his clever use of machines that held off Roman forces sieging Syracuse for several years during the Second Punic War.

<a id="b69"></a>

The next theorem tells us that for every real number there is an integer (where by an <em>integer</em>, we mean 0, the sum of any number of 1s, and the additive inverses of these sums) greater than this real number. This result is attributed to the Greek mathematician Archimedes. The result can be found in Book V of Euclid’s <em>Elements</em>.

<a id="b70"></a>

> <strong>THEOREM 8</strong> <strong>ARCHIMEDEAN PROPERTY</strong> For every real number <em>x</em> there exists an integer <em>n</em> such that <em>n &gt; x</em>.

<a id="b71"></a>

<strong><em>Proof:</em></strong> Suppose that <em>x</em> is a real number such that <em>n</em> ≤ <em>x</em> for every integer <em>n</em>. Then <em>x</em> is an upper bound of the set of integers. By the completeness property it follows that the set of integers has a least upper bound <em>M</em>. Because <em>M</em> − 1 <em>&lt; M</em> and <em>M</em> is a least upper bound of the set of integers, <em>M</em> − 1 is not an upper bound of the set of integers. This means that there is an integer <em>n</em> with <em>n &gt; M</em> − 1. This implies that <em>n</em> + 1 <em>&gt; M</em>, contradicting the fact that <em>M</em> is an upper bound of the set of integers.

<a id="b72"></a>

## A1.3 Axioms for the Set of Positive Integers

<a id="b73"></a>

The axioms we now list specify the set of positive integers as the subset of the set of integers satisfying four key properties. We assume the truth of these axioms in this textbook.

<a id="b74"></a>

<sup>▶</sup> <strong>Axiom 1</strong> The number 1 is a positive integer.

<a id="b75"></a>

<sup>▶</sup> <strong>Axiom 2</strong> If <em>n</em> is a positive integer, then <em>n</em> + 1, the <em>successor</em> of <em>n</em>, is also a positive integer.

<a id="b76"></a>

<sup>▶</sup> <strong>Axiom 3</strong> Every positive integer other than 1 is the successor of a positive integer.

<a id="b77"></a>

<sup>▶</sup> <strong>Axiom 4 The Well-Ordering Property</strong> Every nonempty subset of the set of positive integers has a least element.

<a id="b78"></a>

In [Sections 5.1](dm-5-1.md) and [5.2](dm-5-2.md) it is shown that the well-ordering principle is equivalent to the principle of mathematical induction.

<a id="b79"></a>

<sup>▶</sup> <strong>Mathematical induction axiom</strong> If <em>S</em> is a set of positive integers such that 1 ∈ <em>S</em> and for all positive integers <em>n</em> if <em>n</em> ∈ <em>S</em>, then <em>n</em> + 1 ∈ <em>S</em>, then <em>S</em> is the set of positive integers.

<a id="b80"></a>

Most mathematicians take the real number system as already existing, with the real numbers satisfying the axioms we have listed in this appendix. However, mathematicians in the nineteenth century developed techniques to construct the set of real numbers, starting with more basic sets of numbers. (The process of constructing the real numbers is sometimes studied in advanced undergraduate mathematics classes. A treatment of this can be found in \[Mo91\], for instance.) The first step in the process is the construction of the set of positive integers using axioms 1–3 and either the well-ordering property or the mathematical induction axiom. Then, the operations of addition and multiplication of positive integers are defined. Once this has been done, the set of integers can be constructed using equivalence classes of pairs of positive integers, where (<em>a, b</em>) ∼ (<em>c, d</em>) if and only if <em>a</em> + <em>d</em> = <em>b</em> + <em>c</em>; addition and multiplication of integers can be defined using these pairs (see [Exercise 21](dm-app-1.md#b104)). (Equivalence relations and equivalence classes are discussed in [Chapter 9](dm-9-intro.md).) Next, the set of rational numbers can be constructed using the equivalence classes of pairs of integers where the second integer in the pair is not zero, where (<em>a, b</em>) ≈ (<em>c, d</em>) if and only if <em>a</em> ⋅ <em>d</em> = <em>b</em> ⋅ <em>c</em>; addition and multiplication of rational numbers can be defined in terms of these pairs (see [Exercise 22](dm-app-1.md#b105)). Using infinite sequences, the set of real numbers can then be constructed from the set of rational numbers. The interested reader will find it worthwhile to read through the many details of the steps of this construction.

<a id="b81"></a>

## Exercises

<a id="b82"></a>

Use only the axioms and theorems in this appendix in the proofs in your answers to these exercises.

<a id="b83"></a>

<strong>1.</strong> Prove [Theorem 3](dm-app-1.md#b52), which states that the multiplicative identity element of the real numbers is unique.

[答案](dm-answers-a.md#b1)

<a id="b84"></a>

<strong>2.</strong> Prove [Theorem 4](dm-app-1.md#b53), which states that for every nonzero real number <em>x</em>, the multiplicative inverse of <em>x</em> is unique.

[题解](dm-sup-a-1.md#b0)

<a id="b85"></a>

<strong>3.</strong> Prove that for all real numbers <em>x</em> and <em>y</em>, (−<em>x</em>) ⋅ <em>y</em> = <em>x</em> ⋅ (−<em>y</em>) = −(<em>x</em> ⋅ <em>y</em>).

[答案](dm-answers-a.md#b2)

<a id="b86"></a>

<strong>4.</strong> Prove that for all real numbers <em>x</em> and <em>y</em>, −(<em>x</em> + <em>y</em>) = (−<em>x</em>) + (−<em>y</em>).

[题解](dm-sup-a-1.md#b3)

<a id="b87"></a>

<strong>5.</strong> Prove that for all real numbers <em>x</em> and <em>y</em>, (−<em>x</em>) ⋅ (−<em>y</em>) = <em>x</em> ⋅ <em>y</em>.

[答案](dm-answers-a.md#b3)

<a id="b88"></a>

<strong>6.</strong> Prove that for all real numbers <em>x</em>, <em>y</em>, and <em>z</em>, if <em>x</em> + <em>z</em> = <em>y</em> + <em>z</em>, then <em>x</em> = <em>y</em>.

[题解](dm-sup-a-1.md#b6)

<a id="b89"></a>

<strong>7.</strong> Prove that for every real number <em>x</em>, −(−<em>x</em>) = <em>x</em>. Define the <strong>difference</strong> <em>x</em> − <em>y</em> of real numbers <em>x</em> and <em>y</em> by <em>x</em> − <em>y</em> = <em>x</em> + (−<em>y</em>), where −<em>y</em> is the additive inverse of <em>y</em>, and the <strong>quotient</strong> <em>x</em>∕<em>y</em>, where <em>y</em> ≠ 0, by <em>x</em>∕<em>y</em> = <em>x</em> ⋅ (1∕<em>y</em>), where 1∕<em>y</em> is the multiplicative inverse of <em>y</em>.

[答案](dm-answers-a.md#b4)

<a id="b90"></a>

<strong>8.</strong> Prove that for all real numbers <em>x</em> and <em>y</em>, <em>x</em> = <em>y</em> if and only if <em>x</em> − <em>y</em> = 0.

[题解](dm-sup-a-1.md#b7)

<a id="b91"></a>

<strong>9.</strong> Prove that for all real numbers <em>x</em> and <em>y,</em> −<em>x</em> − <em>y</em> = −(<em>x</em> + <em>y</em>).

[答案](dm-answers-a.md#b5)

<a id="b92"></a>

<strong>10.</strong> Prove that for all nonzero real numbers <em>x</em> and <em>y</em>, 1∕(<em>x</em>∕<em>y</em>) = <em>y</em>∕<em>x</em>, where 1∕(<em>x</em>∕<em>y</em>) is the multiplicative inverse of <em>x</em>∕<em>y</em>.

[题解](dm-sup-a-1.md#b8)

<a id="b93"></a>

<strong>11.</strong> Prove that for all real numbers <em>w</em>, <em>x</em>, <em>y</em>, and <em>z</em>, if <em>x</em> ≠ 0 and <em>z</em> ≠ 0, then (<em>w</em>∕<em>x</em>) + (<em>y</em>∕<em>z</em>) = (<em>w</em> ⋅ <em>z</em> + <em>x</em> ⋅ <em>y</em>)∕(<em>x</em> ⋅ <em>z</em>).

[答案](dm-answers-a.md#b6)

<a id="b94"></a>

<strong>12.</strong> Prove that for every positive real number <em>x</em>, 1∕<em>x</em> is also a positive real number.

[题解](dm-sup-a-1.md#b9)

<a id="b95"></a>

<strong>13.</strong> Prove that for all positive real numbers <em>x</em> and <em>y</em>, <em>x</em> ⋅ <em>y</em> is also a positive real number.

[答案](dm-answers-a.md#b7)

<a id="b96"></a>

<strong>14.</strong> Prove that for all real numbers <em>x</em> and <em>y</em>, if <em>x &gt;</em> 0 and <em>y &lt;</em> 0, then <em>x</em> ⋅ <em>y &lt;</em> 0.

[题解](dm-sup-a-1.md#b10)

<a id="b97"></a>

<strong>15.</strong> Prove that for all real numbers <em>x</em>, <em>y</em>, and <em>z</em>, if <em>x &gt; y</em> and <em>z &lt;</em> 0, then <em>x</em> ⋅ <em>z &lt; y</em> ⋅ <em>z</em>.

[答案](dm-answers-a.md#b8)

<a id="b98"></a>

<strong>16.</strong> Prove that for every real number <em>x</em>, <em>x</em> ≠ 0 if and only if <em>x</em><sup>2</sup> <em>&gt;</em> 0.

[题解](dm-sup-a-1.md#b11)

<a id="b99"></a>

<strong>17.</strong> Prove that for all real numbers <em>w</em>, <em>x</em>, <em>y</em>, and <em>z</em>, if <em>w &lt; x</em> and <em>y &lt; z</em>, then <em>w</em> + <em>y &lt; x</em> + <em>z</em>.

[答案](dm-answers-a.md#b9)

<a id="b100"></a>

<strong>18.</strong> Prove that for all positive real numbers <em>x</em> and <em>y</em>, if <em>x &lt; y</em>, then 1∕<em>x &gt;</em> 1∕<em>y</em>.

[题解](dm-sup-a-1.md#b12)

<a id="b101"></a>

<strong>19.</strong> Prove that for every positive real number <em>x</em>, there exists a positive integer <em>n</em> such that <em>n</em> ⋅ <em>x &gt;</em> 1.

[答案](dm-answers-a.md#b10)

<a id="b102"></a>

<strong>∗20.</strong> Prove that between every two distinct real numbers there is a rational number (that is, a number of the form <em>x</em>∕<em>y</em>, where <em>x</em> and <em>y</em> are integers with <em>y</em> ≠ 0).

[题解](dm-sup-a-1.md#b13)

<a id="b103"></a>

Exercises 21 and 22 involve the notion of an equivalence relation, discussed in [Chapter 9](dm-9-intro.md) of the text.

<a id="b104"></a>

<strong>∗21.</strong> Define a relation ∼ on the set of ordered pairs of positive integers by (<em>w, x</em>) ∼ (<em>y, z</em>) if and only if <em>w</em> + <em>z</em> = <em>x</em> + <em>y</em>. Show that the operations \[(<em>w, x</em>)\]<sub>∼</sub> + \[(<em>y, z</em>)\]<sub>∼</sub> = \[(<em>w</em> + <em>y, x</em> + <em>z</em>)\]<sub>∼</sub> and \[(<em>w, x</em>)\]<sub>∼</sub> ⋅ \[(<em>y, z</em>)\]<sub>∼</sub> = \[(<em>w</em> ⋅ <em>y</em> + <em>x</em> ⋅ <em>z, x</em> ⋅ <em>y</em> + <em>w</em> ⋅ <em>z</em>)\]<sub>∼</sub> are well-defined, that is, they do not depend on the representative of the equivalence classes chosen for the computation.

[答案](dm-answers-a.md#b11)

<a id="b105"></a>

<strong>∗22.</strong> Define a relation ≈ on ordered pairs of integers with second entry nonzero by (<em>w, x</em>) ≈ (<em>y, z</em>) if and only if <em>w</em> ⋅ <em>z</em> = <em>x</em> ⋅ <em>y</em>. Show that the operations \[(<em>w, x</em>)\]<sub>≈</sub> + \[(<em>y, z</em>)\]<sub>≈</sub> = \[(<em>w</em>⋅<em>z</em> + <em>x</em>⋅<em>y, x</em>⋅<em>z</em>)\]<sub>≈</sub> and \[(<em>w, x</em>)\]<sub>≈</sub> ⋅ \[(<em>y, z</em>)\]<sub>≈</sub> = \[(<em>w</em>⋅<em>y, x</em> ⋅ <em>z</em>)\]<sub>≈</sub> are well-defined, that is, they do not depend on the representative of the equivalence classes chosen for the computation.

[题解](dm-sup-a-1.md#b14)
