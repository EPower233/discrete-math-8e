# Supplementary Exercises for Chapter 2

原版第 28–30 页 · [中文](../zh/dm-sup-2-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We are given that A ⊆ B. We want to prove that the power set of A is a subset of the power set of B, which means that if C ⊆ A then C ⊆ B. But this follows directly from [Exercise 17](dm-2-1.md#b227) in [Section 2.1](dm-2-1.md).

[原题](dm-2-review.md#b112)

<a id="b1"></a>

<strong>4. a)</strong> <strong>Z</strong> <strong>b)</strong> ∅ <strong>c)</strong> <strong>O</strong> <strong>d)</strong> <strong>E</strong>

[原题](dm-2-review.md#b114)

<a id="b2"></a>

<strong>6.</strong> If A ⊆ B, then every element in A is also in B, so clearly A ∩ B = A. Conversely, if A ∩ B = A, then every element of A must also be in A ∩ B, and hence in B. Therefore A ⊆ B.

[原题](dm-2-review.md#b120)

<a id="b3"></a>

<strong>8.</strong> This identity is true, so we must show that every element in the left-hand side is also an element in the right-hand side and conversely. Let x ∈ (A − B) − C. Then x ∈ A − B but x ∉ C. This means that x ∈ A, but x ∉ B and x ∉ C. Therefore x ∈ A − C, and therefore x ∈ (A − C) − B. The converse is proved in exactly the same way.

[原题](dm-2-review.md#b122)

<a id="b4"></a>

<strong>10.</strong> The inequality follows from the obvious fact that A ∩ B ⊆ A ∪ B. Equality can hold only if there are no elements in either A or B that are not in both A and B, and this can happen only if A = B.

[原题](dm-2-review.md#b124)

<a id="b5"></a>

<strong>12.</strong> Since $\overline A\cap \overline B=\overline{(A\cup B)}$, we are asked to show that $|\overline{(A\cup B)}|=|U|-(|A|+|B|-|A\cap B|)$. This follows immediately from the facts that |X̅| = |U| − |X| (which is clear from the definitions) and (see the discussion following [Example 5](dm-2-2.md#b20) in [Section 2.2](dm-2-2.md)) that |A ∪ B| = |A| + |B| − |A ∩ B|.

[原题](dm-2-review.md#b128)

<a id="b6"></a>

<strong>14.</strong> Define a function g : f(S) → S by choosing, for each element x in f(S), an element g(x) ∈ S such that f(g(x)) = x. Clearly g is one-to-one, so |f(S)| ≤ |S|. Note that we do not need the hypothesis that A and B are finite.

[原题](dm-2-review.md#b133)

<a id="b7"></a>

<strong>16. a)</strong> We are given that f is one-to-one, and we must show that S<sub>f</sub> is one-to-one. So suppose that X<sub>1</sub> ≠ X<sub>2</sub>, where these are subsets of A. We have to show that S<sub>f</sub>(X<sub>1</sub>) ≠ S<sub>f</sub>(X<sub>2</sub>). Without loss of generality there is an element a ∈ X<sub>1</sub> − X<sub>2</sub>. This means that f(a) ∈ S<sub>f</sub>(X<sub>1</sub>). If f(a) were also an element of S<sub>f</sub>(X<sub>2</sub>), then we would need an element a<sup>′</sup> ∈ X<sub>2</sub> such that f(a<sup>′</sup>) = f(a). But since f is one-to-one, this forces a<sup>′</sup> = a, which is impossible, because a ∉ X<sub>2</sub>. Therefore f(a) ∈ S<sub>f</sub>(X<sub>1</sub>) − S<sub>f</sub>(X<sub>2</sub>), so S<sub>f</sub>(X<sub>1</sub>) ≠ S<sub>f</sub>(X<sub>2</sub>).

[原题](dm-2-review.md#b137)

<a id="b8"></a>

<strong>b)</strong> We are given that f is onto, and we must show that S<sub>f</sub> is onto. So suppose that Y ⊆ B. We have to find X ⊆ A such that S<sub>f</sub>(X) = Y. Let X = { x ∈ A | f(x) ∈ Y }. We claim that S<sub>f</sub>(X) = Y. Clearly S<sub>f</sub>(X) ⊆ Y. To see that Y ⊆ S<sub>f</sub>(X), suppose that b ∈ Y. Then because f is onto, there is some a ∈ A such that f(a) = b. By our definition of X , a ∈ X. Therefore by definition b ∈ S<sub>f</sub>(X).

<a id="b9"></a>

<strong>c)</strong> We are given that f is onto, and we must show that $S_{f^{-1}}$ is one-to-one. So suppose that Y<sub>1</sub> ≠ Y<sub>2</sub>, where these are subsets of B. We have to show that $S_{f^{-1}}(Y_1)\ne S_{f^{-1}}(Y_2)$. Without loss of generality there is an element b ∈ Y<sub>1</sub> − Y<sub>2</sub>. Because f is onto, there is an a ∈ A such that f(a) = b. Therefore $a\in S_{f^{-1}}(Y_1)$. But we also know that $a\notin S_{f^{-1}}(Y_2)$, because if a were an element of $S_{f^{-1}}(Y_2)$, then we would have b = f(a) ∈ Y<sub>2</sub>, contrary to our choice of b. The existence of this a shows that $S_{f^{-1}}(Y_1)\ne S_{f^{-1}}(Y_2)$.

<a id="b10"></a>

<strong>d)</strong> We are given that f is one-to-one, and we must show that $S_{f^{-1}}$ is onto. So suppose that X ⊆ A. We have to find Y ⊆ B such that $S_{f^{-1}}(Y)=X$. Let Y = S<sub>f</sub>(X). In other words, Y = { f(x) | x ∈ X }. We must show that $S_{f^{-1}}(Y)=X$, which means that we must show that { u ∈ A | f(u) ∈ { f(x) | x ∈ X } } = X (we changed the dummy variable to u for clarity). That the right-hand side is a subset of the left-hand side is immediate, because if u ∈ X, then f(u) is an f(x) for some x ∈ X. Conversely, suppose that u is in the left-hand side. Thus f(u) = f(x<sub>0</sub>) for some x<sub>0</sub> ∈ X. But because f is one-to-one, we know that u = x<sub>0</sub>; that is u ∈ X.

<a id="b11"></a>

<strong>e)</strong> This follows immediately from the earlier parts, because to be a one-to-one correspondence means to be one-to-one and onto.

<a id="b12"></a>

<strong>18.</strong> If n is even, then n/2 is an integer, so ⌈n/2⌉ + ⌊n/2⌋ = (n/2) + (n/2) = n. If n is odd, then ⌈n/2⌉ = (n + 1)/2 and ⌊n/2⌋ = (n − 1)/2, so again the sum is n.

[原题](dm-2-review.md#b144)

<a id="b13"></a>

<strong>20.</strong> This is certainly true if either x or y is an integer, since then this equation is equivalent to the identity (4b) in [Table 1](dm-2-3.md#b159) of [Section 2.3](dm-2-3.md). Otherwise, write x and y in terms of their integer and fractional parts: x = n + ϵ and y = m + δ, where n = ⌊x⌋, 0 &lt; ϵ &lt; 1, m = ⌊y⌋, and 0 &lt; δ &lt; 1. If δ + ϵ &gt; 1, then the equation is true, since both sides equal m + n + 2; if δ + ϵ ≤ 1, then the equation is false, since the left-hand side equals m + n + 1, but the right-hand side equals m + n + 2. To summarize: the equation is true if and only if either at least one of x and y is an integer or the sum of the fractional parts of x and y exceeds 1.

[原题](dm-2-review.md#b146)

<a id="b14"></a>

<strong>22.</strong> The values of the floor and ceiling function will depend on whether their arguments are integral or not. So there seem to be two cases here. First let us suppose that n is even. Then n/2 is an integer, and n<sup>2</sup>/4 is also an integer, so the equation is a simple algebraic fact. The second case is harder. Suppose that n is odd, say n = 2k + 1. Then $n/2=k+\frac12$. Therefore the left-hand side gives us k(k + 1) = k<sup>2</sup> + k, since we have to round down for the first factor and round up for the second. What about the right-hand side? n<sup>2</sup> = (2k + 1)<sup>2</sup> = 4k<sup>2</sup> + 4k + 1, so $n^2/4=k^2+k+\frac14$. Therefore the floor function gives us k<sup>2</sup> + k, and the proof is completed.

[原题](dm-2-review.md#b148)

<a id="b15"></a>

<strong>24.</strong> Since we are dividing by 4, let us write x = 4n − k, where 0 ≤ k &lt; 4. In other words, write x in terms of how much it is less than the smallest multiple of 4 not less than it. There are three cases. If k = 0, then x is already a multiple of 4, so both sides equal n. If 0 &lt; k ≤ 2, then ⌊x/2⌋ = 2n − 1, so the left-hand side is $\lfloor n-\frac12\rfloor =n-1$. Of course the right-hand side is n − 1 as well, so again the two sides agree. Finally, suppose that 2 &lt; k &lt; 4. Then ⌊x/2⌋ = 2n − 2, and the left-hand side is ⌊n − 1⌋ = n − 1; of course the right-hand side is still n − 1, as well. Since we proved that the two sides are equal in all cases, the proof is complete.

[原题](dm-2-review.md#b150)

<a id="b16"></a>

<strong>26.</strong> If x is an integer, then of course the two sides are identical. So suppose that x = k + ϵ, where k is an integer and ϵ is a real number with 0 &lt; ϵ &lt; 1. Then the values of the left-hand side, which is ⌊(k + n)/m⌋, and the right-hand side, which is ⌊(k + n + ϵ)/m⌋, are the same, since adding a number strictly between 0 and 1 to the numerator of a fraction whose numerator and denominator are integers cannot cause the fraction to reach the next higher integer value (the numerator cannot reach the next multiple of m).

[原题](dm-2-review.md#b152)

<a id="b17"></a>

<strong>28. a)</strong> 1, 2, 3, 4, 6, 8, 11, 13, 16, 18, 26, 28, 36, 38, 47, 48, 53, 57, 62, 69

[原题](dm-2-review.md#b156)

<a id="b18"></a>

<strong>b)</strong> Suppose there were only a finite set of Ulam numbers, say u<sub>1</sub> &lt; u<sub>2</sub> &lt; · · · &lt; u<sub>n</sub>. Then it is clear that u<sub>n−1</sub> + u<sub>n</sub> can be written uniquely as the sum of two distinct Ulam numbers, so this is an Ulam number larger than u<sub>n</sub>, a contradiction. Therefore there are an infinite number of Ulam numbers.

<a id="b19"></a>

<strong>30.</strong> If we work at this long enough, we might notice that each term after the first three is the sum of the previous three terms. With this rule the next four terms will be 169, 311, 572, 1052. One way to use the power of technology here is to submit the given sequence to The On-Line Encyclopedia of Integer Sequences (`oeis.org`).

[原题](dm-2-review.md#b160)

<a id="b20"></a>

<strong>32.</strong> We know that the set of rational numbers is countable. If the set of irrational numbers were also countable, then the union of these two sets would also be countable by [Theorem 1](dm-2-5.md#b58) in [Section 2.5](dm-2-5.md). But their union, the set of real numbers, is known to be uncountable. This contradiction tells us that the set of irrational numbers is not countable.

[原题](dm-2-review.md#b162)

<a id="b21"></a>

<strong>34.</strong> A finite subset of <strong>Z</strong><sup>+</sup> has a largest element and therefore is a subset of {1, 2, 3, . . . , n} for some positive integer n. Let S<sub>n</sub> be the set of subsets of {1, 2, 3, . . . , n}. It is finite and therefore countable; in fact |S<sub>n</sub>| = 2<sup>n</sup>. The set of all finite subsets of <strong>Z</strong><sup>+</sup> is the union $\bigcup _{n=1}^\infty S_n$. Being a countable union of countable sets, it is countable by [Exercise 27](dm-2-5.md#b139) in [Section 2.5](dm-2-5.md).

[原题](dm-2-review.md#b164)

<a id="b22"></a>

<strong>36.</strong> This follows immediately from Exercise 35, because <strong>C</strong> can be identified with <strong>R</strong> × <strong>R</strong> by sending the complex number a + bi, where a and b are real numbers, to the ordered pair (a, b).

[原题](dm-2-review.md#b166)

<a id="b23"></a>

<strong>38.</strong> Since <strong>A</strong> is the matrix defined by a<sub>ii</sub> = c and a<sub>ij</sub> = 0 for i ≠ j, it is easy to see from the definition of multiplication that <strong>AB</strong> and <strong>BA</strong> are both the same as <strong>B</strong> except that every entry has been multiplied by c. Therefore these two matrices are equal.

[原题](dm-2-review.md#b169)

<a id="b24"></a>

<strong>40.</strong> We simply need to show that the alleged inverse of <strong>AB</strong> has the correct defining property—that its product with <strong>AB</strong> (on either side) is the identity. Thus we compute

[原题](dm-2-review.md#b171)

<a id="b25"></a>

(<strong>AB</strong>)(<strong>B</strong><sup>−1</sup><strong>A</strong><sup>−1</sup>) = <strong>A</strong>(<strong>BB</strong><sup>−1</sup>)<strong>A</strong><sup>−1</sup> = <strong>AIA</strong><sup>−1</sup> = <strong>AA</strong><sup>−1</sup> = <strong>I</strong> ,

<a id="b26"></a>

and similarly (<strong>B</strong><sup>−1</sup><strong>A</strong><sup>−1</sup>)(<strong>AB</strong>) = <strong>I</strong>. Therefore (<strong>AB</strong>)<sup>−1</sup> = <strong>B</strong><sup>−1</sup><strong>A</strong><sup>−1</sup>. (Note that the indicated matrix multiplications were all defined, since the hypotheses implied that both <strong>A</strong> and <strong>B</strong> were n × n matrices for some (and the same) n.)
