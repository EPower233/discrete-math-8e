# 2.5 Cardinality of Sets

原版第 23–26 页 · [中文](../zh/dm-sup-2-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> This set is countably infinite. The integers in the set are 11, 12, 13, 14, and so on. We can list these numbers in that order, thereby establishing the desired correspondence. In other words, the correspondence is given by 1 ↔ 11, 2 ↔ 12, 3 ↔ 13, and so on; in general n ↔ (n + 10).

[原题](dm-2-5.md#b94)

<a id="b1"></a>

<strong>b)</strong> This set is countably infinite. The integers in the set are −1, −3, −5, −7, and so on. We can list these numbers in that order, thereby establishing the desired correspondence. In other words, the correspondence is given by 1 ↔ −1, 2 ↔ −3, 3 ↔ −5, and so on; in general n ↔ −(2n − 1).

<a id="b2"></a>

<strong>c)</strong> This set is {−999,999, −999,998, . . . , −1, 0, 1, . . . , 999,999}. It is finite, with cardinality 1,999,999.

<a id="b3"></a>

<strong>d)</strong> This set is uncountable. We can prove it by the same diagonalization argument as was used to prove that the set of all reals is uncountable in Example 5.

<a id="b4"></a>

<strong>e)</strong> This set is countable. We can list its elements in the order (2, 1), (3, 1), (2, 2), (3, 2), (2, 3), (3, 3), . . ., giving us the one-to-one correspondence 1 ↔ (2, 1), 2 ↔ (3, 1), 3 ↔ (2, 2), 4 ↔ (3, 2), 5 ↔ (2, 3), 6 ↔ (3, 3), . . ..

<a id="b5"></a>

<strong>f)</strong> This set is countable. The integers in the set are 0, ±10, ±20, ±30, and so on. We can list these numbers in the order 0, 10, −10, 20, −20, 30, . . ., thereby establishing the desired correspondence. In other words, the correspondence is given by 1 ↔ 0, 2 ↔ 10, 3 ↔ −10, 4 ↔ 20, 5 ↔ −20, 6 ↔ 30, and so on.

<a id="b6"></a>

<strong>4. a)</strong> This set is countable. The integers in the set are ±1, ±2, ±4, ±5, ±7, and so on. We can list these numbers in the order 1, −1, 2, −2, 4, −4, 5, −5, 7, −7, . . ., thereby establishing the desired correspondence. In other words, the correspondence is given by 1 ↔ 1, 2 ↔ −1, 3 ↔ 2, 4 ↔ −2, 5 ↔ 4, and so on.

[原题](dm-2-5.md#b106)

<a id="b7"></a>

<strong>b)</strong> This is similar to part (a); we can simply list the elements of the set in order of increasing absolute value, listing each positive term before its corresponding negative: 5, −5, 10, −10, 15, −15, 20, −20, 25, −25, 30, −30, 40, −40, 45, −45, 50, −50, . . ..

<a id="b8"></a>

<strong>c)</strong> This set is countable but a little tricky. We can arrange the numbers in a 2-dimensional table as follows:

<a id="b9"></a>

|   |   |   |   |   |   |   |   |
| --- | --- | --- | --- | --- | --- | --- | --- |
| .1̅ | .1 | .11 | .111 | .1111 | .11111 | .111111 | . . . |
| 1.1̅ | 1 | 1.1 | 1.11 | 1.111 | 1.1111 | 1.11111 | . . . |
| 11.1̅ | 11 | 11.1 | 11.11 | 11.111 | 11.1111 | 11.11111 | . . . |
| 111.1̅ | 111 | 111.1 | 111.11 | 111.111 | 111.1111 | 111.11111 | . . . |
| ⋮ | ⋮ | ⋮ | ⋮ | ⋮ | ⋮ | ⋮ |   |

<a id="b10"></a>

Thus we have shown that our set is the countable union of countable sets (each of the countable sets is one row of this table). Therefore by Exercise 27, the entire set is countable. For an explicit correspondence with the positive integers, we can zigzag along the positive-sloping diagonals as in Figure 3: 1 ↔ .1̅, 2 ↔ 1.1̅, 3 ↔ .1, 4 ↔ .11, 5 ↔ 1, and so on.

<a id="b11"></a>

<strong>d)</strong> This set is not countable. We can prove it by the same diagonalization argument as was used to prove that the set of all reals is uncountable in Example 5. All we need to do is choose d<sub>i</sub> = 1 when d<sub>ii</sub> = 9 and choose d<sub>i</sub> = 9 when d<sub>ii</sub> = 1 or d<sub>ii</sub> is blank (if the decimal expansion is finite).

<a id="b12"></a>

<strong>6.</strong> We want a one-to-one function from the set of positive integers to the set of odd positive integers. The simplest one to use is f(n) = 2n − 1. We put the guest currently in Room n into Room (2n − 1). Thus the guest in Room 1 stays put, the guest in Room 2 moves to Room 3, the guest in Room 3 moves to Room 5, and so on.

[原题](dm-2-5.md#b112)

<a id="b13"></a>

<strong>8.</strong> First we can make the move explained in Exercise 6, which frees up all the even-numbered rooms. The new guests can go into those rooms (the first into Room 2, the second into Room 4, and so on).

[原题](dm-2-5.md#b114)

<a id="b14"></a>

<strong>10.</strong> In each case, let us take A to be the set of real numbers.

[原题](dm-2-5.md#b116)

<a id="b15"></a>

<strong>a)</strong> We can let B be the set of real numbers as well; then A − B = ∅, which is finite.

<a id="b16"></a>

<strong>b)</strong> We can let B be the set of real numbers that are not positive integers; in symbols, B = A − <strong>Z</strong><sup>+</sup>. Then A − B = <strong>Z</strong><sup>+</sup>, which is countably infinite.

<a id="b17"></a>

<strong>c)</strong> We can let B be the set of positive real numbers. Then A − B is the set of negative real numbers and 0, which is certainly uncountable.

<a id="b18"></a>

<strong>12.</strong> The definition of |A| ≤ |B| is that there is a one-to-one function from A to B. In this case the desired function is just f(x) = x for each x ∈ A.

[原题](dm-2-5.md#b124)

<a id="b19"></a>

<strong>14.</strong> If A and B have the same cardinality, then we have a one-to-one correspondence f : A → B. The function f meets the requirement of the definition that |A| ≤ |B|, and f<sup>−1</sup> meets the requirement of the definition that |B| ≤ |A|.

[原题](dm-2-5.md#b126)

<a id="b20"></a>

<strong>16.</strong> If a set A is countable, then we can list its elements, a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>, . . . , a<sub>n</sub>, . . . (possibly ending after a finite number of terms). Every subset of A consists of some (or none or all) of the items in this sequence, and we can list them in the same order in which they appear in the sequence. This gives us a sequence (again, infinite or finite) listing all the elements of the subset. Thus the subset is also countable.

[原题](dm-2-5.md#b128)

<a id="b21"></a>

<strong>18.</strong> The hypothesis gives us a one-to-one and onto function f from A to B. By [Exercise 16e](dm-2-review.md#b137) in the supplementary exercises for this chapter, the function S<sub>f</sub> from $\mathcal{P}(A)$ to $\mathcal{P}(B)$ defined by S<sub>f</sub>(X) = f(X) for all X ⊆ A is one-to-one and onto. Therefore $\mathcal{P}(A)$ and $\mathcal{P}(B)$ have the same cardinality.

[原题](dm-2-5.md#b130)

<a id="b22"></a>

<strong>20.</strong> By definition, we have one-to-one onto functions f : A → B and g : B → C. Then g ◦ f is a one-to-one onto function from A to C, so |A| = |C|.

[原题](dm-2-5.md#b132)

<a id="b23"></a>

<strong>22.</strong> If A = ∅, then the only way for the conditions to be met are that B = ∅ as well, and we are done. So assume that A is nonempty. Let f be the given onto function from A to B, and let g : <strong>Z</strong><sup>+</sup> → A be an onto function that establishes the countability of A. (If A is finite rather than countably infinite, say of cardinality k, then the function g will be defined so that g(1), g(2), . . . , g(k) will list the elements of A, and g(n) = g(1) for n &gt; k.) We need to find an onto function from <strong>Z</strong><sup>+</sup> to B. The function f ◦ g does the trick, because the composition of two onto functions is onto ([Exercise 33b](dm-2-3.md#b310) in [Section 2.3](dm-2-3.md)).

[原题](dm-2-5.md#b134)

<a id="b24"></a>

<strong>24.</strong> Because |A| &lt; |<strong>Z</strong><sup>+</sup>|, there is a one-to-one function f : A → <strong>Z</strong><sup>+</sup>. We are also given that A is infinite, so the range of f has to be infinite. We will construct a bijection g from <strong>Z</strong><sup>+</sup> to A. For each n ∈ <strong>Z</strong><sup>+</sup>, let m be the n<sup>th</sup> smallest element in the range of f. Then g(n) = f<sup>−1</sup>(m). The existence of g contradicts the definition of |A| &lt; |<strong>Z</strong><sup>+</sup>|, and our proof is complete.

[原题](dm-2-5.md#b136)

<a id="b25"></a>

<strong>26.</strong> We can label the rational numbers with strings from the set {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, /, −} by writing down the string that represents that rational number in its simplest form (no leading 0’s, denominator not 0, no common factors greater than 1 between numerator and denominator, and the minus sign in front if the number is negative). The labels are unique. It follows immediately from Exercise 25 that the set of rational numbers is countable.

[原题](dm-2-5.md#b138)

<a id="b26"></a>

<strong>28.</strong> We can think of <strong>Z</strong><sup>+</sup> × <strong>Z</strong><sup>+</sup> as the countable union of countable sets, where the i<sup>th</sup> set in the collection, for i ∈ <strong>Z</strong><sup>+</sup>, is {(i, n) | n ∈ <strong>Z</strong><sup>+</sup>}. The statement now follows from Exercise 27.

[原题](dm-2-5.md#b140)

<a id="b27"></a>

<strong>30.</strong> There are at most two real solutions of each quadratic equation, so the number of solutions is countable as long as the number of triples (a, b, c), with a, b, and c integers, is countable. But this follows from Exercise 27 in the following way. There are a countable number of pairs (b, c), since for each b (and there are countably many b’s) there are only a countable number of pairs with that b as its first coordinate. Now for each a (and there are countably many a’s) there are only a countable number of triples with that a as its first coordinate (since we just showed that there are only a countable number of pairs (b, c)). Thus again by Exercise 27 there are only countably many triples.

[原题](dm-2-5.md#b142)

<a id="b28"></a>

<strong>32.</strong> We saw in Exercise 31 that

[原题](dm-2-5.md#b144)

<a id="b29"></a>

$$
f(m,n)=\frac{(m+n-2)(m+n-1)}2+m
$$

<a id="b30"></a>

is a one-to-one function with domain <strong>Z</strong><sup>+</sup> × <strong>Z</strong><sup>+</sup>. We want to expand the domain to be <strong>Z</strong> × <strong>Z</strong>, so things need to be spread out a little if we are to keep it one-to-one. If we can find a one-to-one function g from <strong>Z</strong> × <strong>Z</strong> to <strong>Z</strong><sup>+</sup> × <strong>Z</strong><sup>+</sup>, then composing these two functions will be our desired one-to-one function from <strong>Z</strong> × <strong>Z</strong> to <strong>Z</strong> (we know from [Exercise 33a](dm-2-3.md#b310) in [Section 2.3](dm-2-3.md) that the composition of one-to-one functions is one-to-one). The function suggested here is g(m, n) = ((3m + 1)<sup>2</sup>, (3n + 1)<sup>2</sup>), so that the composed function is (f ◦ g)(m, n) = ((3m + 1)<sup>2</sup> + (3n + 1)<sup>2</sup> − 2)((3m + 1)<sup>2</sup> + (3n + 1)<sup>2</sup> − 1)/2 + (3m + 1)<sup>2</sup>. To see that g is one-to-one, first note that it is enough to show that the behavior in each coordinate is one-to-one; that is, the function that sends integer k to positive integer (3k + 1)<sup>2</sup> is one-to-one. To see this, first note that if k<sub>1</sub> ≠ k<sub>2</sub> and k<sub>1</sub> and k<sub>2</sub> are both positive or both negative, then (3k<sub>1</sub> + 1)<sup>2</sup> ≠ (3k<sub>2</sub> + 1)<sup>2</sup>. And if one is nonnegative and the other is negative, then they cannot have the same images under this function because the nonnegative integers are sent to squares of numbers that leave a remainder of 1 when divided by 3 (0 → 1<sup>2</sup>, 1 → 4<sup>2</sup>, 2 → 7<sup>2</sup>, . ..), but negative integers are sent to squares of numbers that leave a remainder of 2 when divided by 3 (−1 → 2<sup>2</sup>, −2 → 5<sup>2</sup>, −3 → 8<sup>2</sup>, . ..).

<a id="b31"></a>

<strong>34. a)</strong> The derivative with respect to x of $f(x)=\frac{2x-1}{2x(1-x)}$ is $f'(x)=\frac{x^2+(1-x)^2}{2x^2(1-x)^2}$, which is always positive, so f is a strictly increasing function and therefore one-to-one. It is also clear that the limit of f(x) as x approaches 1 from below is ∞, and the limit of f(x) as x approaches 0 from above is −∞, which shows that f is onto.

[原题](dm-2-5.md#b146)

<a id="b32"></a>

<strong>b)</strong> The function f(x) = x is an injection from (0, 1) to <strong>R</strong>, and the function $\frac{\arctan(x)+3}6$ is an injection from <strong>R</strong> to (0, 1). It then follows from the Schröder-Bernstein theorem that |(0, 1)| = |<strong>R</strong>|.

<a id="b33"></a>

<strong>36.</strong> We can encode subsets of the set of positive integers as strings of, say, 5’s and 6’s, where the i<sup>th</sup> symbol is a 5 if i is in the subset and a 6 otherwise. If we interpret this string as a real number by putting a 0 and a decimal point in front, then we have constructed a one-to-one function from $\mathcal{P}(\mathbf{Z}^+)$ to (0, 1). Also, we can construct a one-to-one function from (0, 1) to $\mathcal{P}(\mathbf{Z}^+)$ by sending the number whose binary expansion is 0.d<sub>1</sub>d<sub>2</sub>d<sub>3</sub> . . . to the set {i | d<sub>i</sub> = 1}. Therefore by the Schröder-Bernstein theorem we have $|\mathcal{P}(\mathbf{Z}^+)|=|(0,1)|$. By Exercise 34, |(0, 1)| = |<strong>R</strong>|, so we have shown that $|\mathcal{P}(\mathbf{Z}^+)|=|\mathbf{R}|.$ (We already know from Cantor’s diagonal argument that ℵ<sub>0</sub> &lt; |<strong>R</strong>|.) There is one technical point here. In order for our function from (0, 1) to $\mathcal{P}(\mathbf{Z}^+)$ to be well-defined, we must choose which of two equivalent expressions to represent numbers that have terminating binary expansions to use (for example, 0.100101̅ versus 0.100110̅); we can decide to always use the terminating form, i.e., the one ending in all 0’s.)

[原题](dm-2-5.md#b150)

<a id="b34"></a>

<strong>38.</strong> We know from Example 5 that the set of real numbers between 0 and 1 is uncountable. Let us associate to each real number in this range (including 0 but excluding 1) a function from the set of positive integers to the set {0, 1, 2, 3, 4, 5, 6, 7, 8, 9} as follows: If x is a real number whose decimal representation is 0.d<sub>1</sub>d<sub>2</sub>d<sub>3</sub> . . . (with ambiguity resolved by forbidding the decimal to end with an infinite string of 9’s), then we associate to x the function whose rule is given by f(n) = d<sub>n</sub>. Clearly this is a one-to-one function from the set of real numbers between 0 and 1 and a subset of the set of all functions from the set of positive integers to the set {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}. Two different real numbers must have different decimal representations, so the corresponding functions are different. (A few functions are left out, because of forbidding representations such as 0.239999 . . ..) Since the set of real numbers between 0 and 1 is uncountable, the subset of functions we have associated with them must be uncountable. But the set of all such functions has at least this cardinality, so it, too, must be uncountable (by Exercise 15).

[原题](dm-2-5.md#b152)

<a id="b35"></a>

<strong>40.</strong> We follow the hint. Suppose that f is a function from S to $\mathcal{P}(S)$. We must show that f is not onto. Let T = { s ∈ S | s ∉ f(s) }. We will show that T is not in the range of f. If it were, then we would have f(t) = T for some t ∈ S. Now suppose that t ∈ T. Then because t ∈ f(t), it follows from the definition of T that t ∉ T; this is a contradiction. On the other hand, suppose that t ∉ T. Then because t ∉ f(t), it follows from the definition of T that t ∈ T; this is again a contradiction. This completes our proof by contradiction that f is not onto. On the other hand, the function sending x to {x} for each x ∈ S is a one-to-one function from S to $\mathcal{P}(S)$, so by Definition $2\quad |S|\le |\mathcal{P}(S)|$. By the same definition, since $|S|=|\mathcal{P}(S)|$ (from what we have just proved and Definition 1), it follows that $|S|<|\mathcal{P}(S)|$.

> 校注　原解末段将 S 与其幂集的基数写成相等。前段已证不存在从 S 到其幂集的满射，因此此处应为不等号，结合前一式才可推出严格小于。

[原题](dm-2-5.md#b154)
