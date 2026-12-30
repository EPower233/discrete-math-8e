# 5.1 Mathematical Induction

原版第 1–10 页 · [中文](../zh/dm-sup-5-1.md) · [目录](../目录.md)

<a id="b0"></a>

> <strong>Important note about notation for proofs by mathematical induction</strong><strong>:</strong> <em>In performing the inductive step,</em> <em>it really does not matter what letter we use. We see in the text the proof of</em> P(k) → P(k + 1)<em>; but it would be</em> <em>just as valid to prove</em> P(n) → P(n + 1)<em>, since the</em> k <em>in the first case and the</em> n <em>in the second case are just dummy</em> <em>variables. We will use both notations in this</em> Guide<em>; in particular, we will use</em> k <em>for the first few exercises but often</em> <em>use</em> n <em>afterwards.</em>

<a id="b1"></a>

<strong>2.</strong> We can prove this by mathematical induction. Let P(n) be the statement that the golfer plays hole n. We want to prove that P(n) is true for all positive integers n. For the basis step, we are told that P(1) is true. For the inductive step, we are told that P(k) implies P(k + 1) for each k ≥ 1. Therefore by the principle of mathematical induction, P(n) is true for all positive integers n.

[原题](dm-5-1.md#b258)

<a id="b2"></a>

<strong>4. a)</strong> Plugging in n = 1 we have that P(1) is the statement 1<sup>3</sup> = \[1 · (1 + 1)/2\]<sup>2</sup>.

[原题](dm-5-1.md#b266)

<a id="b3"></a>

<strong>b)</strong> Both sides of P(1) shown in part (a) equal 1.

<a id="b4"></a>

<strong>c)</strong> The inductive hypothesis is the statement that

<a id="b5"></a>

$$
1^3+2^3+\cdots+k^3=\left(\frac{k(k+1)}2\right)^2.
$$

<a id="b6"></a>

<strong>d)</strong> For the inductive step, we want to show for each k ≥ 1 that P(k) implies P(k + 1). In other words, we want to show that assuming the inductive hypothesis (see part (c)) we can prove

<a id="b7"></a>

$$
[1^3+2^3+\cdots+k^3]+(k+1)^3=\left(\frac{(k+1)(k+2)}2\right)^2.
$$

<a id="b8"></a>

<strong>e)</strong> Replacing the quantity in brackets on the left-hand side of part (d) by what it equals by virtue of the inductive hypothesis, we have

<a id="b9"></a>

$$
\left(\frac{k(k+1)}2\right)^2+(k+1)^3=(k+1)^2\left(\frac{k^2}{4}+k+1\right)=(k+1)^2\left(\frac{k^2+4k+4}{4}\right)=\left(\frac{(k+1)(k+2)}2\right)^2,
$$

<a id="b10"></a>

as desired.

<a id="b11"></a>

<strong>f)</strong> We have completed both the basis step and the inductive step, so by the principle of mathematical induction, the statement is true for every positive integer n.

<a id="b12"></a>

<strong>6.</strong> The basis step is clear, since 1 · 1! = 2! − 1. Assuming the inductive hypothesis, we then have

[原题](dm-5-1.md#b274)

<a id="b13"></a>

$$
1 \cdot 1! + 2 \cdot 2! + \cdot \cdot \cdot + k \cdot k! + (k + 1) \cdot (k + 1)! = (k + 1)! - 1 + (k + 1) \cdot (k + 1)!
$$



$$
= (k + 1)!(1 + k + 1) - 1 = (k + 2)! - 1 ,
$$

<a id="b14"></a>

as desired.

<a id="b15"></a>

<strong>8.</strong> The proposition to be proved is P(n):

[原题](dm-5-1.md#b276)

<a id="b16"></a>

$$
2-2\cdot7+2\cdot7^2-\cdots+2\cdot(-7)^n=\frac{1-(-7)^{n+1}}4.
$$

<a id="b17"></a>

In order to prove this for all integers n ≥ 0, we first prove the basis step P(0) and then prove the inductive step, that P(k) implies P(k + 1). Now in P(0), the left-hand side has just one term, namely 2, and the right-hand side is (1−(−7)<sup>1</sup>)/4 = 8/4 = 2. Since 2 = 2, we have verified that P(0) is true. For the inductive step, we <em>assume</em> that P(k) is true (i.e., the displayed equation above), and derive from it the truth of P(k + 1), which is the equation

<a id="b18"></a>

$$
2-2\cdot7+2\cdot7^2-\cdots+2\cdot(-7)^k+2\cdot(-7)^{k+1}=\frac{1-(-7)^{(k+1)+1}}4.
$$

<a id="b19"></a>

To prove an equation like this, it is usually best to start with the more complicated side and manipulate it until we arrive at the other side. In this case we start on the left. Note that all but the last term constitute precisely the left-hand side of P(k), and therefore by the inductive hypothesis, we can replace it by the right-hand side of P(k). The rest is algebra:

<a id="b20"></a>

$$
\begin{aligned}[2-2\cdot7+2\cdot7^2-\cdots+2\cdot(-7)^k]+2\cdot(-7)^{k+1}&=\frac{1-(-7)^{k+1}}4+2\cdot(-7)^{k+1}\\&=\frac{1-(-7)^{k+1}+8\cdot(-7)^{k+1}}4\\&=\frac{1+7\cdot(-7)^{k+1}}4\\&=\frac{1-(-7)\cdot(-7)^{k+1}}4\\&=\frac{1-(-7)^{(k+1)+1}}4.\end{aligned}
$$

<a id="b21"></a>

<strong>10. a)</strong> By computing the first few sums and getting the answers 1/2, 2/3, and 3/4, we guess that the sum is n/(n + 1).

[原题](dm-5-1.md#b279)

<a id="b22"></a>

<strong>b)</strong> We prove this by induction. It is clear for n = 1, since there is just one term, 1/2. Suppose that

<a id="b23"></a>

$$
\frac1{1\cdot2}+\frac1{2\cdot3}+\cdots+\frac1{k(k+1)}=\frac k{k+1}.
$$

<a id="b24"></a>

We want to show that

<a id="b25"></a>

$$
\left[\frac1{1\cdot2}+\frac1{2\cdot3}+\cdots+\frac1{k(k+1)}\right]+\frac1{(k+1)(k+2)}=\frac{k+1}{k+2}.
$$

<a id="b26"></a>

Starting from the left, we replace the quantity in brackets by k/(k + 1) (by the inductive hypothesis), and then do the algebra

<a id="b27"></a>

$$
\frac k{k+1}+\frac1{(k+1)(k+2)}=\frac{k^2+2k+1}{(k+1)(k+2)}=\frac{k+1}{k+2},
$$

<a id="b28"></a>

yielding the desired expression.

<a id="b29"></a>

<strong>12.</strong> We proceed by mathematical induction. The basis step (n = 0) is the statement that (−1/2)<sup>0</sup> = (2 + 1)/(3·1), which is the true statement that 1 = 1. Assume the inductive hypothesis, that

[原题](dm-5-1.md#b287)

<a id="b30"></a>

$$
\sum_{j=0}^k\left(-\frac12\right)^j=\frac{2^{k+1}+(-1)^k}{3\cdot2^k}.
$$

<a id="b31"></a>

We want to prove that

<a id="b32"></a>

$$
\sum_{j=0}^{k+1}\left(-\frac12\right)^j=\frac{2^{k+2}+(-1)^{k+1}}{3\cdot2^{k+1}}.
$$

<a id="b33"></a>

Split the summation into two parts, apply the inductive hypothesis, and do the algebra:

<a id="b34"></a>

$$
\begin{aligned}\sum_{j=0}^{k+1}\left(-\frac12\right)^j&=\sum_{j=0}^k\left(-\frac12\right)^j+\left(-\frac12\right)^{k+1}\\&=\frac{2^{k+1}+(-1)^k}{3\cdot2^k}+\frac{(-1)^{k+1}}{2^{k+1}}\\&=\frac{2^{k+2}+2(-1)^k}{3\cdot2^{k+1}}+\frac{3(-1)^{k+1}}{3\cdot2^{k+1}}\\&=\frac{2^{k+2}+(-1)^{k+1}}{3\cdot2^{k+1}}.\end{aligned}
$$

<a id="b35"></a>

For the last step, we used the fact that 2(−1)<sup>k</sup> = −2(−1)<sup>k+1</sup>.

<a id="b36"></a>

<strong>14.</strong> We proceed by induction. Notice that the letter k has been used in this problem as the dummy index of summation, so we cannot use it as the variable for the inductive step. We will use n instead. For the basis step we have 1·2<sup>1</sup> = (1−1)2<sup>1+1</sup> + 2, which is the true statement 2 = 2. We assume the inductive hypothesis, that

[原题](dm-5-1.md#b291)

<a id="b37"></a>

$$
\sum_{k=1}^n k\cdot2^k=(n-1)2^{n+1}+2,
$$

<a id="b38"></a>

and try to prove that

<a id="b39"></a>

$$
\sum_{k=1}^{n+1}k\cdot2^k=n\cdot2^{n+2}+2.
$$

<a id="b40"></a>

Splitting the left-hand side into its first n terms followed by its last term and invoking the inductive hypothesis, we have

<a id="b41"></a>

$$
\sum_{k=1}^{n+1}k\cdot2^k=\left(\sum_{k=1}^n k\cdot2^k\right)+(n+1)2^{n+1}=(n-1)2^{n+1}+2+(n+1)2^{n+1}=2n\cdot2^{n+1}+2=n\cdot2^{n+2}+2,
$$

<a id="b42"></a>

as desired.

<a id="b43"></a>

<strong>16.</strong> The basis step reduces to 6 = 6. Assuming the inductive hypothesis we have

[原题](dm-5-1.md#b293)

<a id="b44"></a>

$$
\begin{aligned}&1\cdot2\cdot3+2\cdot3\cdot4+\cdots+k(k+1)(k+2)+(k+1)(k+2)(k+3)\\&\qquad{}=\frac{k(k+1)(k+2)(k+3)}4+(k+1)(k+2)(k+3)\\&\qquad{}=(k+1)(k+2)(k+3)\left(\frac k4+1\right)\\&\qquad{}=\frac{(k+1)(k+2)(k+3)(k+4)}4.\end{aligned}
$$

<a id="b45"></a>

<strong>18. a)</strong> Plugging in n = 2, we see that P(2) is the statement 2! &lt; 2<sup>2</sup>.

[原题](dm-5-1.md#b296)

<a id="b46"></a>

<strong>b)</strong> Since 2! = 2, this is the true statement 2 &lt; 4.

<a id="b47"></a>

<strong>c)</strong> The inductive hypothesis is the statement that k! &lt; k<sup>k</sup>.

<a id="b48"></a>

<strong>d)</strong> For the inductive step, we want to show for each k ≥ 2 that P(k) implies P(k + 1). In other words, we want to show that assuming the inductive hypothesis (see part (c)) we can prove that (k + 1)! &lt; (k + 1)<sup>k+1</sup>.

<a id="b49"></a>

<strong>e)</strong>

$$
(k + 1)! = (k + 1)k! < (k + 1)k^{k} < (k + 1)(k + 1)^{k} = (k + 1)^{k+1}
$$

<a id="b50"></a>

<strong>f)</strong> We have completed both the basis step and the inductive step, so by the principle of mathematical induction, the statement is true for every positive integer n greater than 1.

<a id="b51"></a>

<strong>20.</strong> The basis step is n = 7, and indeed 3<sup>7</sup> &lt; 7!, since 2187 &lt; 5040. Assume the statement for k. Then 3<sup>k+1</sup> = 3 · 3<sup>k</sup> &lt; (k + 1) · 3<sup>k</sup> &lt; (k + 1) · k! = (k + 1)!, the statement for k + 1.

[原题](dm-5-1.md#b312)

<a id="b52"></a>

<strong>22.</strong> A little computation convinces us that the answer is that n<sup>2</sup> ≤ n! for n = 0, 1, and all n ≥ 4. (Clearly the inequality does not hold for n = 2 or n = 3.) We will prove by mathematical induction that the inequality holds for all n ≥ 4. The basis step is clear, since 16 ≤ 24. Now suppose that n<sup>2</sup> ≤ n! for a given n ≥ 4. We must show that (n + 1)<sup>2</sup> ≤ (n + 1)!. Expanding the left-hand side, applying the inductive hypothesis, and then invoking some valid bounds shows this:

[原题](dm-5-1.md#b314)

<a id="b53"></a>

$$
n^{2} + 2n + 1 \le n! + 2n + 1
$$



$$
\le n! + 2n + n = n! + 3n
$$



$$
\le n! + n \cdot n \le n! + n \cdot n!
$$



$$
= (n + 1)n! = (n + 1)!
$$

<a id="b54"></a>

<strong>24.</strong> The basis step is clear, since 1/2 ≤ 1/2. We assume the inductive hypothesis (the inequality shown in the exercise) and want to prove the similar inequality for n + 1. We proceed as follows, using the trick of writing 1/(2(n + 1)) in terms of 1/(2n) so that we can invoke the inductive hypothesis:

[原题](dm-5-1.md#b316)

<a id="b55"></a>

$$
\begin{aligned}\frac{1}{2(n+1)}&=\frac1{2n}\cdot\frac{2n}{2(n+1)}\\&\le\frac{1\cdot3\cdot5\cdots(2n-1)}{2\cdot4\cdots2n}\cdot\frac{2n}{2(n+1)}\\&\le\frac{1\cdot3\cdot5\cdots(2n-1)}{2\cdot4\cdots2n}\cdot\frac{2n+1}{2(n+1)}\\&=\frac{1\cdot3\cdot5\cdots(2n-1)\cdot(2n+1)}{2\cdot4\cdots2n\cdot2(n+1)}\end{aligned}
$$

<a id="b56"></a>

<strong>26.</strong> One can get to the proof of this by doing some algebraic tinkering. It turns out to be easier to think about the given statement as na<sup>n−1</sup>(a − b) ≥ a<sup>n</sup> − b<sup>n</sup>. The basis step (n = 1) is the true statement that a − b ≥ a − b. Assume the inductive hypothesis, that ka<sup>k−1</sup>(a−b) ≥ a<sup>k</sup>−b<sup>k</sup>; we must show that (k +1)a<sup>k</sup>(a−b) ≥ a<sup>k+1</sup>−b<sup>k+1</sup>. We have

[原题](dm-5-1.md#b318)

<a id="b57"></a>

$$
(k + 1)a^{k}(a - b) = k \cdot a \cdot a^{k-1}(a - b) + a^{k}(a - b)
$$



$$
\ge a(a^{k} - b^{k}) + a^{k}(a - b)
$$



$$
= a^{k+1} - ab^{k} + a^{k+1} - ba^{k} .
$$

<a id="b58"></a>

To complete the proof we want to show that a<sup>k+1</sup> − ab<sup>k</sup> + a<sup>k+1</sup> − ba<sup>k</sup> ≥ a<sup>k+1</sup> − b<sup>k+1</sup>. This inequality is equivalent to a<sup>k+1</sup> − ab<sup>k</sup> − ba<sup>k</sup> + b<sup>k+1</sup> ≥ 0, which factors into (a<sup>k</sup> − b<sup>k</sup>)(a − b) ≥ 0, and this is true, because we are given that a &gt; b.

<a id="b59"></a>

<strong>28.</strong> The base case is n = 3. We check that 4<sup>2</sup> −7·4 + 12 = 0 is nonnegative. Next suppose that n<sup>2</sup> −7n + 12 ≥ 0; we must show that (n + 1)<sup>2</sup> − 7(n + 1) + 12 ≥ 0. Expanding the left-hand side, we obtain n<sup>2</sup> + 2n + 1 − 7n − 7 + 12 = (n<sup>2</sup> − 7n + 12) + (2n − 6). The first of the parenthesized expressions is nonnegative by the inductive hypothesis; the second is clearly also nonnegative by the assumption that n is at least 3. Therefore their sum is nonnegative, and the inductive step is complete.

[原题](dm-5-1.md#b321)

<a id="b60"></a>

<strong>30.</strong> The statement is true for n = 1, since H<sub>1</sub> = 1 = 2·1−1. Assume the inductive hypothesis, that the statement is true for n. Then on the one hand we have

[原题](dm-5-1.md#b324)

<a id="b61"></a>

$$
\begin{aligned}H_1+H_2+\cdots+H_n+H_{n+1}&=(n+1)H_n-n+H_{n+1}\\&=(n+1)H_n-n+H_n+\frac1{n+1}\\&=(n+2)H_n-n+\frac1{n+1},\end{aligned}
$$

<a id="b62"></a>

and on the other hand

<a id="b63"></a>

$$
\begin{aligned}(n+2)H_{n+1}-(n+1)&=(n+2)\left(H_n+\frac1{n+1}\right)-(n+1)\\&=(n+2)H_n+\frac{n+2}{n+1}-(n+1)\\&=(n+2)H_n+1+\frac1{n+1}-n-1\\&=(n+2)H_n-n+\frac1{n+1}.\end{aligned}
$$

<a id="b64"></a>

That these two expressions are equal was precisely what we had to prove.

<a id="b65"></a>

<strong>32.</strong> The statement is true for the base case, n = 0, since 3 | 0. Suppose that 3 | (k<sup>3</sup> + 2k). We must show that $3\mid\bigl((k+1)^3+2(k+1)\bigr)$. If we expand the expression in question, we obtain k<sup>3</sup> + 3k<sup>2</sup> + 3k + 1 + 2k + 2 = (k<sup>3</sup> + 2k) + 3(k<sup>2</sup> + k + 1). By the inductive hypothesis, 3 divides k<sup>3</sup> + 2k, and certainly 3 divides 3(k<sup>2</sup> + k + 1), so 3 divides their sum, and we are done.

[原题](dm-5-1.md#b328)

<a id="b66"></a>

<strong>34.</strong> The statement is true for the base case, n = 0, since 6 | 0. Suppose that 6 | (n<sup>3</sup> − n). We must show that $6\mid\bigl((n+1)^3-(n+1)\bigr)$. If we expand the expression in question, we obtain n<sup>3</sup> + 3n<sup>2</sup> + 3n + 1 − n − 1 = (n<sup>3</sup> − n) + 3n(n + 1). By the inductive hypothesis, 6 divides the first term, n<sup>3</sup> − n. Furthermore clearly 3 divides the second term, and the second term is also even, since one of n and n + 1 is even; therefore 6 divides the second term as well. This tells us that 6 divides the given expression, as desired. (Note that here we have, as promised, used n as the dummy variable in the inductive step, rather than k.)

[原题](dm-5-1.md#b330)

<a id="b67"></a>

<strong>36.</strong> It is not easy to stumble upon the trick needed in the inductive step in this exercise, so do not feel bad if you did not find it. The form is straightforward. For the basis step (n = 1), we simply observe that 4<sup>1+1</sup> + 5<sup>2·1−1</sup> = 16 + 5 = 21, which is divisible by 21. Then we assume the inductive hypothesis, that 4<sup>n+1</sup> + 5<sup>2n−1</sup> is divisible by 21, and let us look at the expression when n + 1 is plugged in for n. We want somehow to manipulate it so that the expression for n appears. We have

[原题](dm-5-1.md#b332)

<a id="b68"></a>

$$
4^{(n+1)+1} + 5^{2(n+1)-1} = 4 \cdot 4^{n+1} + 25 \cdot 5^{2n-1}
$$



$$
= 4 \cdot 4^{n+1} + (4 + 21) \cdot 5^{2n-1}
$$



$$
= 4(4^{n+1} + 5^{2n-1}) + 21 \cdot 5^{2n-1} .
$$

<a id="b69"></a>

Looking at the last line, we see that the expression in parentheses is divisible by 21 by the inductive hypothesis, and obviously the second term is divisible by 21, so the entire quantity is divisible by 21, as desired.

<a id="b70"></a>

<strong>38.</strong> The basis step is trivial, as usual: A<sub>1</sub> ⊆ B<sub>1</sub> implies that $\bigcup _{j=1}^1 A_j\subseteq \bigcup _{j=1}^1 B_j$ because the union of one set is itself. Assume the inductive hypothesis that if A<sub>j</sub> ⊆ B<sub>j</sub> for j = 1, 2, . . . , k, then $\bigcup _{j=1}^k A_j\subseteq \bigcup _{j=1}^k B_j$. We want to show that if A<sub>j</sub> ⊆ B<sub>j</sub> for j = 1, 2, . . . , k + 1, then $\bigcup _{j=1}^{k+1}A_j\subseteq \bigcup _{j=1}^{k+1}B_j$. To show that one set is a subset of another we show that an arbitrary element of the first set must be an element of the second set. So let $x\in \bigcup _{j=1}^{k+1} A_j=\Bigl(\bigcup _{j=1}^k A_j\Bigr)\cup A_{k+1}$. Either $x\in \bigcup _{j=1}^k A_j$ or x ∈ A<sub>k+1</sub>. In the first case we know by the inductive hypothesis that $x\in \bigcup _{j=1}^k B_j$; in the second case, we know from the given fact that A<sub>k+1</sub> ⊆ B<sub>k+1</sub> that x ∈ B<sub>k+1</sub>. Therefore in either case $x\in \Bigl(\bigcup _{j=1}^k B_j\Bigr)\cup B_{k+1}=\bigcup _{j=1}^{k+1}B_j$.

[原题](dm-5-1.md#b335)

<a id="b71"></a>

This is really easier to do directly than by using the principle of mathematical induction. For a noninductive proof, suppose that $x\in \bigcup _{j=1}^n A_j$. Then x ∈ A<sub>j</sub> for some j between 1 and n, inclusive. Since A<sub>j</sub> ⊆ B<sub>j</sub>, we know that x ∈ B<sub>j</sub>. Therefore by definition, $x\in \bigcup _{j=1}^n B_j$.

<a id="b72"></a>

<strong>40.</strong> If n = 1 there is nothing to prove, and the n = 2 case is the distributive law (see [Table 1](dm-2-2.md#b52) in [Section 2.2](dm-2-2.md)). Those take care of the basis step. For the inductive step, assume that

[原题](dm-5-1.md#b339)

<a id="b73"></a>

$$
(A_{1} \cap A_{2} \cap \cdot \cdot \cdot \cap A_{n}) \cup B = (A_{1} \cup B) \cap (A_{2} \cup B) \cap \cdot \cdot \cdot \cap (A_{n} \cup B) ;
$$

<a id="b74"></a>

we must show that

<a id="b75"></a>

$$
(A_{1} \cap A_{2} \cap \cdot \cdot \cdot \cap A_{n} \cap A_{n+1}) \cup B = (A_{1} \cup B) \cap (A_{2} \cup B) \cap \cdot \cdot \cdot \cap (A_{n} \cup B) \cap (A_{n+1} \cup B) .
$$

<a id="b76"></a>

We have

<a id="b77"></a>

$$
(A_{1} \cap A_{2} \cap \cdot \cdot \cdot \cap A_{n} \cap A_{n+1}) \cup B = ((A_{1} \cap A_{2} \cap \cdot \cdot \cdot \cap A_{n}) \cap A_{n+1}) \cup B
$$



$$
= ((A_{1} \cap A_{2} \cap \cdot \cdot \cdot \cap A_{n}) \cup B) \cap (A_{n+1} \cup B)
$$



$$
= (A_{1} \cup B) \cap (A_{2} \cup B) \cap \cdot \cdot \cdot \cap (A_{n} \cup B) \cap (A_{n+1} \cup B) .
$$

<a id="b78"></a>

The second line follows from the distributive law, and the third line follows from the inductive hypothesis.

<a id="b79"></a>

<strong>42.</strong> If n = 1 there is nothing to prove, and the n = 2 case says that (A<sub>1</sub> ∩ B̅) ∩ (A<sub>2</sub> ∩ B̅) = (A<sub>1</sub> ∩ A<sub>2</sub>) ∩ B̅, which is certainly true, since an element is in each side if and only if it is in all three of the sets A<sub>1</sub>, A<sub>2</sub>, and B̅. Those take care of the basis step. For the inductive step, assume that

[原题](dm-5-1.md#b343)

<a id="b80"></a>

$$
(A_{1} - B) \cap (A_{2} - B) \cap \cdot \cdot \cdot \cap (A_{n} - B) = (A_{1} \cap A_{2} \cap \cdot \cdot \cdot \cap A_{n}) - B ;
$$

<a id="b81"></a>

we must show that

<a id="b82"></a>

$$
(A_{1} - B) \cap (A_{2} - B) \cap \cdot \cdot \cdot \cap (A_{n} - B) \cap (A_{n+1} - B) = (A_{1} \cap A_{2} \cap \cdot \cdot \cdot \cap A_{n} \cap A_{n+1}) - B .
$$

<a id="b83"></a>

We have

<a id="b84"></a>

$$
(A_{1} - B) \cap (A_{2} - B) \cap \cdot \cdot \cdot \cap (A_{n} - B) \cap (A_{n+1} - B)
$$



$$
= ((A_{1} - B) \cap (A_{2} - B) \cap \cdot \cdot \cdot \cap (A_{n} - B)) \cap (A_{n+1} - B)
$$



$$
= ((A_{1} \cap A_{2} \cap \cdot \cdot \cdot \cap A_{n}) - B) \cap (A_{n+1}) - B)
$$



$$
= (A_{1} \cap A_{2} \cap \cdot \cdot \cdot \cap A_{n} \cap A_{n+1}) - B .
$$

> 校注　教师手册第 122 页第 42 题第三行末项中，右圆括号在减号前后各出现了一次。依上一行的分组，减号前的右圆括号应略去。此处保留原式。

<a id="b85"></a>

The third line follows from the inductive hypothesis, and the fourth line follows from the n = 2 case.

<a id="b86"></a>

<strong>44.</strong> If n = 1 there is nothing to prove, and the n = 2 case says that (A<sub>1</sub> ∩ B̅) ∪ (A<sub>2</sub> ∩ B̅) = (A<sub>1</sub> ∪ A<sub>2</sub>) ∩ B̅, which is the distributive law (see [Table 1](dm-2-2.md#b52) in [Section 2.2](dm-2-2.md)). Those take care of the basis step. For the inductive step, assume that

[原题](dm-5-1.md#b347)

<a id="b87"></a>

$$
(A_{1} - B) \cup (A_{2} - B) \cup \cdot \cdot \cdot \cup (A_{n} - B) = (A_{1} \cup A_{2} \cup \cdot \cdot \cdot \cup A_{n}) - B ;
$$

<a id="b88"></a>

we must show that

<a id="b89"></a>

$$
(A_{1} - B) \cup (A_{2} - B) \cup \cdot \cdot \cdot \cup (A_{n} - B) \cup (A_{n+1} - B) = (A_{1} \cup A_{2} \cup \cdot \cdot \cdot \cup A_{n} \cup A_{n+1}) - B .
$$

<a id="b90"></a>

We have

<a id="b91"></a>

$$
(A_{1} - B) \cup (A_{2} - B) \cup \cdot \cdot \cdot \cup (A_{n} - B) \cup (A_{n+1} - B)
$$



$$
= ((A_{1} - B) \cup (A_{2} - B) \cup \cdot \cdot \cdot \cup (A_{n} - B)) \cup (A_{n+1} - B)
$$



$$
= ((A_{1} \cup A_{2} \cup \cdot \cdot \cdot \cup A_{n}) - B) \cup (A_{n+1}) - B)
$$



$$
= (A_{1} \cup A_{2} \cup \cdot \cdot \cdot \cup A_{n} \cup A_{n+1}) - B .
$$

> 校注　教师手册第 122 页第 44 题第三行末项中，右圆括号在减号前后各出现了一次。依上一行的分组，减号前的右圆括号应略去。此处保留原式。

<a id="b92"></a>

The third line follows from the inductive hypothesis, and the fourth line follows from the n = 2 case.

<a id="b93"></a>

<strong>46.</strong> This proof will be similar to the proof in Example 10. The basis step is clear, since for n = 3, the set has exactly one subset containing exactly three elements, and 3(3 − 1)(3 − 2)/6 = 1. Assume the inductive hypothesis, that a set with n elements has n(n − 1)(n − 2)/6 subsets with exactly three elements; we want to prove that a set S with n + 1 elements has (n + 1)n(n − 1)/6 subsets with exactly three elements. Fix an element a in S, and let T be the set of elements of S other than a. There are two varieties of subsets of S containing exactly three elements. First there are those that do not contain a. These are precisely the three-element subsets of T, and by the inductive hypothesis, there are n(n − 1)(n − 2)/6 of them. Second, there are those that contain a together with two elements of T. Therefore there are just as many of these subsets as there are two-element subsets of T. By Exercise 45, there are exactly n(n−1)/2 such subsets of T; therefore there are also n(n−1)/2 three-element subsets of S containing a. Thus the total number of subsets of S containing exactly three elements is (n(n − 1)(n − 2)/6) + n(n − 1)/2, which simplifies algebraically to (n + 1)n(n − 1)/6, as desired.

[原题](dm-5-1.md#b350)

<a id="b94"></a>

<strong>48.</strong> We will show that any minimum placement of towers can be transformed into the placement produced by the algorithm. Although it does not strictly have the form of a proof by mathematical induction, the spirit is the same. Let s<sub>1</sub> &lt; s<sub>2</sub> &lt; · · · &lt; s<sub>k</sub> be an optimal locations of the towers (i.e., so as to minimize k), and let t<sub>1</sub> &lt; t<sub>2</sub> &lt; · · · &lt; t<sub>l</sub> be the locations produced by the algorithm from Exercise 47. In order to serve the first building, we must have s<sub>1</sub> ≤ x<sub>1</sub> + 1 = t<sub>1</sub>. If s<sub>1</sub> ≠ t<sub>1</sub>, then we can move the first tower in the optimal solution to position t<sub>1</sub> without losing cell service for any building. Therefore we can assume that s<sub>1</sub> = t<sub>1</sub>. Let x<sub>j</sub> be smallest location of a building out of range of the tower at s<sub>1</sub>; thus x<sub>j</sub> &gt; s<sub>1</sub> + 1. In order to serve that building there must be a tower s<sub>i</sub> such that s<sub>i</sub> ≤ x<sub>j</sub> + 1 = t<sub>2</sub>. If i &gt; 2, then towers at positions s<sub>2</sub> through s<sub>i−1</sub> are not needed, a contradiction. As before, it then follows that we can move the second tower from s<sub>2</sub> to t<sub>2</sub>. We continue in this manner for all the towers in the given minimum solution; thus k = l. This proves that the algorithm produces a minimum solution.

[原题](dm-5-1.md#b353)

<a id="b95"></a>

<strong>50.</strong> When n = 1 the left-hand side is 1, and the right-hand side is $(1+\frac12)^2/2=9/8$. Thus the basis step was wrong.

[原题](dm-5-1.md#b358)

<a id="b96"></a>

<strong>52.</strong> We prove by mathematical induction that a function f : A → {1, 2, . . . , n} where |A| &gt; n cannot be one-to-one. For the basis step, n = 1 and |A| &gt; 1. Let x and y be distinct elements of A. Because the codomain has only one element, we must have f(x) = f(y), so by definition f is not one-to-one. Assume the inductive hypothesis that no function from any A to {1, 2, . . . , n} with |A| &gt; n is one-to-one, and let f be a function from A to {1, 2, . . . , n, n + 1}, where |A| &gt; n + 1. There are three cases. If n + 1 is not in the range of f, then the inductive hypothesis tells us that f is not one-to-one. If f(x) = n + 1 for more than one value of x ∈ A, then by definition f is not one-to-one. The only other case has f(a) = n + 1 for exactly one element a ∈ A. Let A<sup>′</sup> = A − {a}, and consider the function f<sup>′</sup> defined as f restricted to A<sup>′</sup>. Since |A<sup>′</sup>| &gt; n, by the inductive hypothesis f<sup>′</sup> is not one-to-one, and therefore neither is f.

[原题](dm-5-1.md#b366)

<a id="b97"></a>

<strong>54.</strong> The base case is n = 1. If we are given a set of two elements from {1, 2}, then indeed one of them divides the other. Assume the inductive hypothesis, and consider a set A of n + 2 elements from {1, 2, . . . , 2n, 2n + 1, 2n + 2}. We must show that at least one of these elements divides another. If as many as n + 1 of the elements of A are less than 2n + 1, then the desired conclusion follows immediately from the inductive hypothesis. Therefore we can assume that both 2n + 1 and 2n + 2 are in A, together with n smaller elements. If n + 1 is one of these smaller elements, then we are done, since n + 1 | 2n + 2. So we can assume that n + 1 ∉ A. Now apply the inductive hypothesis to B = A − {2n + 1, 2n + 2} ∪ {n + 1}. Since B is a collection of n + 1 numbers from {1, 2, . . . , 2n}, the inductive hypothesis guarantees that one element of B divides another. If n + 1 is not one of these two numbers, then we are done. So we can assume that n + 1 is one of these two numbers. Certainly n + 1 can’t be the divisor, since its smallest multiple is too big to be in B, so there is some k ∈ B that divides n + 1. But now k and 2n + 2 are numbers in A, with k dividing n + 2, and we are done. An alternative proof of this theorem is given in [Example 11](dm-6-2.md#b50) of [Section 6.2](dm-6-2.md).

> 校注　本段倒数第二句末尾漏印了系数 2。已知 k 整除 n + 1，所以 k 也整除 2n + 2，这正是集合 A 中选出的另一个数。

[原题](dm-5-1.md#b368)

<a id="b98"></a>

<strong>56.</strong> There is nothing to prove in the base case, n = 1, since <strong>A</strong> = <strong>A</strong>. For the inductive step we just invoke the inductive hypothesis and the definition of matrix multiplication:

[原题](dm-5-1.md#b370)

<a id="b99"></a>

$$
\begin{aligned}\boldsymbol{A}^{n+1}&=\boldsymbol A\boldsymbol A^n=\begin{bmatrix}a&0\\0&b\end{bmatrix}\begin{bmatrix}a^n&0\\0&b^n\end{bmatrix}\\&=\begin{bmatrix}a\cdot a^n+0\cdot0&a\cdot0+0\cdot b^n\\0\cdot a^n+b\cdot0&0\cdot0+b\cdot b^n\end{bmatrix}=\begin{bmatrix}a^{n+1}&0\\0&b^{n+1}\end{bmatrix}\end{aligned}
$$

<a id="b100"></a>

<strong>58.</strong> The basis step is trivial, since we are already given that <strong>AB</strong> = <strong>BA</strong>. Next we assume the inductive hypothesis, that <strong>AB</strong><sup>n</sup> = <strong>B</strong><sup>n</sup><strong>A</strong>, and try to prove that <strong>AB</strong><sup>n+1</sup> = <strong>B</strong><sup>n+1</sup><strong>A</strong>. We calculate as follows: <strong>AB</strong><sup>n+1</sup> = <strong>AB</strong><sup>n</sup><strong>B</strong> = <strong>B</strong><sup>n</sup><strong>AB</strong> = <strong>B</strong><sup>n</sup><strong>BA</strong> = <strong>B</strong><sup>n+1</sup><strong>A</strong>. Note that we used the definition of matrix powers (that <strong>B</strong><sup>n+1</sup> = <strong>B</strong><sup>n</sup><strong>B</strong>), the inductive hypothesis, and the basis step.

[原题](dm-5-1.md#b376)

<a id="b101"></a>

<strong>60.</strong> This is identical to Exercise 43, with ∨ replacing ∪, ∧ replacing ∩, and ¬ replacing complementation. The basis step is trivial, since it merely says that ¬p<sub>1</sub> is equivalent to itself. Assuming the inductive hypothesis, we look at ¬(p<sub>1</sub>∨p<sub>2</sub>∨· · ·∨p<sub>n</sub>∨p<sub>n+1</sub>). By De Morgan’s law (grouping all but the last term together) this is the same ¬(p<sub>1</sub>∨p<sub>2</sub>∨· · ·∨p<sub>n</sub>)∧¬p<sub>n+1</sub>. But by the inductive hypothesis, this equals, ¬p<sub>1</sub>∧¬p<sub>2</sub>∧· · ·∧¬p<sub>n</sub>∧¬p<sub>n+1</sub>, as desired.

[原题](dm-5-1.md#b378)

<a id="b102"></a>

<strong>62.</strong> The statement is true for n = 1, since 1 line separates the plane into 2 regions, and (1<sup>2</sup> + 1 + 2)/2 = 2. Assume the inductive hypothesis, that n lines of the given type separate the plane into (n<sup>2</sup> + n + 2)/2 regions. Consider an arrangement of n + 1 lines. Remove the last line. Then there are (n<sup>2</sup> + n + 2)/2 regions by the inductive hypothesis. Now we put the last line back in, drawing it slowly, and see what happens to the regions. As we come in “from infinity,” the line separates one infinite region into two (one on each side of it); this separation is complete as soon as the line hits one of the first n lines. Then, as we continue drawing from this first point of intersection to the second, the line again separates one region into two. We continue in this way. Every time we come to another point of intersection between the line we are drawing and the figure already present, we lop off another additional region. Furthermore, once we leave the last point of intersection and draw our line off to infinity again, we separate another region into two. Therefore the number of additional regions we formed is equal to the number of points of intersection plus one. Now there are n points of intersection, since our line must intersect each of the other lines in a distinct point (this is where the geometric assumptions get used). Therefore this arrangement has n + 1 more points of intersection than the arrangement of n lines, namely $\bigl((n^2+n+2)/2\bigr)+(n+1)$, which, after a bit of algebra, reduces to $\bigl((n+1)^2+(n+1)+2\bigr)/2$, exactly as desired.

[原题](dm-5-1.md#b381)

<a id="b103"></a>

<strong>64.</strong> For the base case n = 1 there is nothing to prove. Assume the inductive hypothesis, and suppose that we are given p | a<sub>1</sub>a<sub>2</sub> · · · a<sub>n</sub>a<sub>n+1</sub>. We must show that p | a<sub>i</sub> for some i. Let us look at gcd(p, a<sub>1</sub>a<sub>2</sub> · · · a<sub>n</sub>). Since the only divisors of p are 1 and p, this is either 1 or p. If it is 1, then by [Lemma 2](dm-4-3.md#b212) in [Section 4.3](dm-4-3.md), we have p | a<sub>n+1</sub> (here a = p, b = a<sub>1</sub>a<sub>2</sub> · · · a<sub>n</sub>, and c = a<sub>n+1</sub>), as desired. On the other hand, if the greatest common divisor is p, this means that p | a<sub>1</sub>a<sub>2</sub> · · · a<sub>n</sub>. Now by the inductive hypothesis, p | a<sub>i</sub> for some i ≤ n, again as desired.

[原题](dm-5-1.md#b387)

<a id="b104"></a>

<strong>66.</strong> Suppose that a statement ∀nP(n) has been proved by this method. Let S be the set of counterexamples to P, i.e., let S = { n | ¬P(n) }. We will show that S = ∅. If S ≠ ∅, then let n be the minimum element of S (which exists by the well-ordering property). Clearly n ≠ 1 and n ≠ 2, by the basis steps of our proof method. But since n is the least element of S and n ≥ 3, we know that P(n − 1) and P(n − 2) are true. Therefore by the inductive step of our proof method, we know that P(n) is also true. This contradicts the choice of n. Therefore S = ∅, as desired.

[原题](dm-5-1.md#b391)

<a id="b105"></a>

<strong>68.</strong> The basis step is n = 1 and n = 2. If there is one guest present, then he or she is vacuously a celebrity, and no questions are needed; this is consistent with the value of 3(n − 1). If there are two guests, then it is certainly true that we can determine who the celebrity is (or determine that neither of them is) with three questions. In fact, two questions suffice (ask each one if he or she knows the other). Assume the inductive hypothesis that if there are k guests present (k ≥ 2), then we can determine whether there is a celebrity with at most 3(k − 1) questions. We want to prove the statement for k + 1, namely, if there are k + 1 at the party, then we can find the celebrity (or determine that there is none) using 3k questions. Let Alex and Britney be two of the guests. Ask Alex whether he knows Britney. If he says yes, then we know that he is not a celebrity. If he says no, then we know that Britney is not a celebrity. Without loss of generality, assume that we have eliminated Alex as a possible celebrity. Now invoke the inductive hypothesis on the k guests excluding Alex, asking 3(k − 1) questions. If there is no celebrity, then we know that there is no celebrity at our party. If there is, suppose that it is person x (who might be Britney or might be someone else). We then ask two more questions to determine whether x is in fact a celebrity; namely ask Alex whether he knows x, and ask x whether s/he knows Alex. Based on the answers, we will now know whether x is a celebrity for the whole party or there is no celebrity present. We have asked a total of at most 1 + 3(k −1) + 2 = 3k questions. Note that in fact we did a little better than 3(n − 1); because only two questions were needed for n = 2, only 3(n − 1) − 1 = 3n − 4 questions are needed in the general case for n ≥ 2.

[原题](dm-5-1.md#b395)

<a id="b106"></a>

<strong>70.</strong> We prove this by mathematical induction. The basis step, G(4) = 2·4−4 = 4 was proved in Exercise 69. For the inductive step, suppose that when there are k callers, 2k − 4 calls suffice; we must show that when there are k + 1 callers, 2(k + 1) − 4 calls suffice, that is, two more calls. It is clear from the hint how to proceed. For the first extra call, have the (k + 1)<sup>st</sup> person exchange information with the k<sup>th</sup> person. Then use 2k − 4 calls for the first k people to exchange information. At that point, each of them knows all the gossip. Finally, have the (k + 1)<sup>st</sup> person again call the k<sup>th</sup> person, at which point he will learn the rest of the gossip.

[原题](dm-5-1.md#b398)

<a id="b107"></a>

<strong>72.</strong> We follow the hint. If the statement is true for some value of n, then it is also true for all smaller values of n, because we can use the same arrangement among those smaller numbers. Thus is suffices to prove the statement when n is a power of 2. We use mathematical induction to prove the result for 2<sup>k</sup>. If k = 0 or k = 1, there is nothing to prove. Notice that the arrangement 1324 works for k = 2. Assume that we can arrange the positive integers from 1 to 2<sup>k</sup> so that the average of any two of these numbers never appears between them. Arrange the numbers from 1 to 2<sup>k+1</sup> by taking the given arrangement of 2<sup>k</sup> numbers, replacing each number by its double, and then following this sequence with the sequence of 2<sup>k</sup> numbers obtained from these 2<sup>k</sup> even numbers by subtracting 1. Thus for k = 3 we use the sequence 1324 to form the sequence 26481537. This clearly is a list of the numbers from 1 to 2<sup>k+1</sup>. The average of an odd number and an even number is not an integer, so it suffices to shows that the average of two even numbers and the average of two odd numbers in our list never appears between the numbers being averaged. If the average of two even numbers, say 2a and 2b, whose average is a + b, appears between the numbers being averaged, then by the way we constructed the sequence, there would have been a similar violation in the 2<sup>k</sup> list, namely, (a + b)/2 would have appeared between a and b. Similarly, if the average of two odd numbers, say 2c − 1 and 2d − 1, whose average is c + d−1, appears between the numbers being averaged, then there would have been a similar violation in the 2<sup>k</sup> list, namely, (c + d)/2 would have appeared between c and d.

[原题](dm-5-1.md#b400)

<a id="b108"></a>

<strong>74.</strong> It does not follow from $\sum _{j=1}^k1/j^2<2$ that $\sum _{j=1}^{k+1}1/j^2<2$ because the amount by which $\sum _{j=1}^k1/j^2$ is less than 2 could be less than 1/(k + 1)<sup>2</sup>, the new term being added in. In Exercise 19, however, we showed that $\sum _{j=1}^n1/j^2<2-1/n$, and the current inequality follows immediately.

[原题](dm-5-1.md#b403)

<a id="b109"></a>

<strong>76. a)</strong> The basis step works, because for n = 1 the statement $1/2<1/\sqrt 3$ is true. The inductive step would require proving that

[原题](dm-5-1.md#b411)

<a id="b110"></a>

$$
\frac1{\sqrt{3n}}\cdot\frac{2n+1}{2n+2}<\frac1{\sqrt{3(n+1)}}.
$$

<a id="b111"></a>

Squaring both sides and clearing fractions, we see that this is equivalent to 4n<sup>2</sup> + 4n + 1 &lt; 4n<sup>2</sup> + 4n, which of course is not true.

<a id="b112"></a>

<strong>b)</strong> The basis step works, because the statement $3/8<1/\sqrt 7$ is true. The inductive step this time requires proving that

<a id="b113"></a>

$$
\frac1{\sqrt{3n+1}}\cdot\frac{2n+1}{2n+2}<\frac1{\sqrt{3(n+1)+1}}.
$$

<a id="b114"></a>

A little algebraic manipulation shows that this is equivalent to

<a id="b115"></a>

$$
12n^{3} + 28n^{2} + 19n + 4 < 12n^{3} + 28n^{2} + 20n + 4 ,
$$

<a id="b116"></a>

which is true.

<a id="b117"></a>

<strong>78.</strong> The upper left 4 × 4 quarter of the figure given in the solution to Exercise 79 gives such a tiling.

[原题](dm-5-1.md#b419)

<a id="b118"></a>

<strong>80. a)</strong> Every 3 × 2k board can be covered in an obvious way: put two pieces together to form a 3 × 2 rectangle, then lay the rectangles edge to edge. In particular, for all n ≥ 1 the 3 × 2<sup>n</sup> rectangle can be covered.

[原题](dm-5-1.md#b421)

<a id="b119"></a>

<strong>b)</strong> This is similar to part (a). For all k ≥ 1 it is easy to cover the 6 × 2k board, using two coverings of the 3 × 2k board from part (a), laid side by side.

<a id="b120"></a>

<strong>c)</strong> A little trial and error shows that the 3<sup>1</sup> × 3<sup>1</sup> board cannot be covered. Therefore not all such boards can be covered.

<a id="b121"></a>

<strong>d)</strong> All boards of this shape can be covered for n ≥ 1, using reasoning similar to parts (a) and (b).

<a id="b122"></a>

<strong>82.</strong> This is too complicated to discuss here. For a solution, see the article by I. P. Chu and R. Johnsonbaugh, “Tiling Deficient Boards with Trominoes,” <em>Mathematics Magazine</em> <strong>59</strong> (1986) 34–40. (Notice the variation in the spelling of this made-up word.)

[原题](dm-5-1.md#b427)

<a id="b123"></a>

<strong>84.</strong> In order to explain this argument, we label the squares in the 5 × 5 checkerboard 11, 12,..., 15, 21,..., 25, ..., 51,..., 55, where the first digit stands for the row number and the second digit stands for the column number. Also, in order to talk about the right triomino (L-shaped tile), think of it positioned to look like the letter L; then we call the square on top the head, the square in the lower right the tail, and the square in the corner the corner. We claim that the board with square 12 removed cannot be tiled. First note that in order to cover square 11, the position of one piece is fixed. Next we consider how to cover square 13. There are three possibilities. If we put a head there, then we are forced to put the corner of another piece in square 15. If we put a corner there, then we are forced to put the tail of another piece in 15, and if we put a tail there, then square 15 cannot be covered at all. So we conclude that squares 13, 14, 15, 23, 24, and 25 will have to be covered by two more pieces. By symmetry, the same argument shows that two more pieces must cover squares 31, 41, 51, 32, 42, and 52. This much has been forced, and now we are left with the 3 × 3 square in the lower left part of the checkerboard to cover with three more pieces. If we put a corner in 33, then we immediately run into an impasse in trying to cover 53 and 35. If we put a head in 33, then 53 cannot be covered; and if we put a tail in 33, then 35 cannot be covered. So we have reached a contradiction, and the desired covering does not exist.

[原题](dm-5-1.md#b429)
