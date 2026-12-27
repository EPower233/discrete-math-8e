# 5.3 Recursive Definitions and Structural Induction

原版第 16–21 页 · [中文](../zh/dm-sup-5-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> f(1) = −2f(0) = −2 · 3 = −6, f(2) = −2f(1) = −2 · (−6) = 12, f(3) = −2f(2) = −2 · 12 = −24, f(4) = −2f(3) = −2 · (−24) = 48, f(5) = −2f(4) = −2 · 48 = −96

[原题](dm-5-3.md#b177)

<a id="b1"></a>

<strong>b)</strong> f(1) = 3f(0) + 7 = 3 · 3 + 7 = 16, f(2) = 3f(1) + 7 = 3 · 16 + 7 = 55, f(3) = 3f(2) + 7 = 3 · 55 + 7 = 172, f(4) = 3f(3) + 7 = 3 · 172 + 7 = 523, f(5) = 3f(4) + 7 = 3 · 523 + 7 = 1576

<a id="b2"></a>

<strong>c)</strong> f(1) = f(0)<sup>2</sup> − 2f(0) − 2 = 3<sup>2</sup> − 2 · 3 − 2 = 1, f(2) = f(1)<sup>2</sup> − 2f(1) − 2 = 1<sup>2</sup> − 2 · 1 − 2 = −3, f(3) = f(2)<sup>2</sup> − 2f(2) − 2 = (−3)<sup>2</sup> − 2 · (−3) − 2 = 13, f(4) = f(3)<sup>2</sup> − 2f(3) − 2 = 13<sup>2</sup> − 2 · 13 − 2 = 141, f(5) = f(4)<sup>2</sup> − 2f(4) − 2 = 141<sup>2</sup> − 2 · 141 − 2 = 19,597

<a id="b3"></a>

<strong>d)</strong> First note that f(1) = 3<sup>f(0)/3</sup> = 3<sup>3/3</sup> = 3 = f(0). In the same manner, f(n) = 3 for all n.

<a id="b4"></a>

<strong>4. a)</strong> f(2) = f(1) − f(0) = 1 − 1 = 0, f(3) = f(2) − f(1) = 0 − 1 = −1, f(4) = f(3) − f(2) = −1 − 0 = −1, f(5) = f(4) − f(3) = −1 − 1 = 0

[原题](dm-5-3.md#b187)

<a id="b5"></a>

<strong>b)</strong> Clearly f(n) = 1 for all n, since 1 · 1 = 1.

<a id="b6"></a>

<strong>c)</strong> f(2) = f(1)<sup>2</sup> +f(0)<sup>3</sup> = 1<sup>2</sup> +1<sup>3</sup> = 2, f(3) = f(2)<sup>2</sup> +f(1)<sup>3</sup> = 2<sup>2</sup> +1<sup>3</sup> = 5, f(4) = f(3)<sup>2</sup> +f(2)<sup>3</sup> = 5<sup>2</sup> +2<sup>3</sup> = 33, f(5) = f(4)<sup>2</sup> + f(3)<sup>3</sup> = 33<sup>2</sup> + 5<sup>3</sup> = 1214

<a id="b7"></a>

<strong>d)</strong> Clearly f(n) = 1 for all n, since 1/1 = 1.

<a id="b8"></a>

<strong>6. a)</strong> This is valid, since we are provided with the value at n = 0, and each subsequent value is determined by the previous one. Since all that changes from one value to the next is the sign, we conjecture that f(n) = (−1)<sup>n</sup>. This is true for n = 0, since (−1)<sup>0</sup> = 1. If it is true for n = k, then we have f(k + 1) = −f(k + 1 − 1) = −f(k) = −(−1)<sup>k</sup> by the inductive hypothesis, whence f(k + 1) = (−1)<sup>k+1</sup>.

[原题](dm-5-3.md#b198)

<a id="b9"></a>

<strong>b)</strong> This is valid, since we are provided with the values at n = 0, 1, and 2, and each subsequent value is determined by the value that occurred three steps previously. We compute the first several terms of the sequence: 1, 0, 2, 2, 0, 4, 4, 0, 8,.... We conjecture the formula f(n) = 2<sup>n/3</sup> when n ≡ 0 (mod 3), f(n) = 0 when n ≡ 1 (mod 3), f(n) = 2<sup>(n+1)/3</sup> when n ≡ 2 (mod 3). To prove this, first note that in the base cases we have f(0) = 1 = 2<sup>0/3</sup>, f(1) = 0, and f(2) = 2 = 2<sup>(2+1)/3</sup>. Assume the inductive hypothesis that the formula is valid for smaller inputs. Then for n ≡ 0 (mod 3) we have f(n) = 2f(n−3) = 2·2<sup>(n−3)/3</sup> = 2 · 2<sup>n/3</sup> · 2<sup>−1</sup> = 2<sup>n/3</sup>, as desired. For n ≡ 1 (mod 3) we have f(n) = 2f(n − 3) = 2 · 0 = 0, as desired. And for n ≡ 2 (mod 3) we have f(n) = 2f(n − 3) = 2 · 2<sup>(n−3+1)/3</sup> = 2 · 2<sup>(n+1)/3</sup> · 2<sup>−1</sup> = 2<sup>(n+1)/3</sup>, as desired.

<a id="b10"></a>

<strong>c)</strong> This is invalid. We are told that f(2) is defined in terms of f(3), but f(3) has not been defined.

<a id="b11"></a>

<strong>d)</strong> This is invalid, because the value at n = 1 is defined in two conflicting ways—first as f(1) = 1 and then as f(1) = 2f(1 − 1) = 2f(0) = 2 · 0 = 0.

<a id="b12"></a>

<strong>e)</strong> This appears syntactically to be not valid, since we have conflicting instruction for odd n ≥ 3. On the one hand f(3) = f(2), but on the other hand f(3) = 2f(1). However, we notice that f(1) = f(0) = 2 and f(2) = 2f(0) = 4, so these apparently conflicting rules tell us that f(3) = 4 on the one hand and f(3) = 2 · 2 = 4 on the other hand. Thus we got the same answer either way. Let us show that in fact this definition is valid because the rules coincide.

<a id="b13"></a>

We compute the first several terms of the sequence: 2, 2, 4, 4, 8, 8,.... We conjecture the formula f(n) = 2<sup>⌈(n+1)/2⌉</sup>. To prove this inductively, note first that f(0) = 2 = 2<sup>⌈(0+1)/2⌉</sup>. For larger values we have for n odd using the first part of the recursive step that f(n) = f(n − 1) = 2<sup>⌈(n−1+1)/2⌉</sup> = 2<sup>⌈n/2⌉</sup> = 2<sup>⌈(n+1)/2⌉</sup>, since n/2 is not an integer. For n ≥ 2, whether even or odd, using the second part of the recursive step we have f(n) = 2f(n − 2) = 2 · 2<sup>⌈(n−2+1)/2⌉</sup> = 2 · 2<sup>⌈(n+1)/2⌉−1</sup> = 2 · 2<sup>⌈(n+1)/2⌉</sup> · 2<sup>−1</sup> = 2<sup>⌈(n+1)/2⌉</sup>, as desired.

<a id="b14"></a>

<strong>8.</strong> Many answers are possible.

[原题](dm-5-3.md#b209)

<a id="b15"></a>

<strong>a)</strong> Each term is 4 more than the term before it. We can therefore define the sequence by a<sub>1</sub> = 2 and a<sub>n+1</sub> = a<sub>n</sub> + 4 for all n ≥ 1.

<a id="b16"></a>

<strong>b)</strong> We note that the terms alternate: 0, 2, 0, 2, and so on. Thus we could define the sequence by a<sub>1</sub> = 0, a<sub>2</sub> = 2, and a<sub>n</sub> = a<sub>n−2</sub> for all n ≥ 3.

<a id="b17"></a>

<strong>c)</strong> The sequence starts out 2, 6, 12, 20, 30, and so on. The differences between successive terms are 4, 6, 8, 10, and so on. Thus the n<sup>th</sup> term is 2n greater than the term preceding it; in symbols: a<sub>n</sub> = a<sub>n−1</sub> + 2n. Together with the initial condition a<sub>1</sub> = 2, this defines the sequence recursively.

<a id="b18"></a>

<strong>d)</strong> The sequence starts out 1, 4, 9, 16, 25, and so on. The differences between successive terms are 3, 5, 7, 9, and so on—the odd numbers. Thus the n<sup>th</sup> term is 2n − 1 greater than the term preceding it; in symbols: a<sub>n</sub> = a<sub>n−1</sub> + 2n − 1. Together with the initial condition a<sub>1</sub> = 1, this defines the sequence recursively.

<a id="b19"></a>

<strong>10.</strong> The base case is that S<sub>m</sub>(0) = m. The recursive part is that S<sub>m</sub>(n + 1) is the successor of S<sub>m</sub>(n) (i.e., the integer that follows S<sub>m</sub>(n), namely S<sub>m</sub>(n) + 1).

[原题](dm-5-3.md#b215)

<a id="b20"></a>

<strong>12.</strong> The basis step (n = 1) is clear, since $f_1^2=f_1f_2=1$. Assume the inductive hypothesis. Then $f_1^2+f_2^2+\cdots+$ $f_n^2+f_{n+1}^2=f_n f_{n+1}+f_{n+1}^2=f_{n+1}(f_n+f_{n+1})=f_{n+1}f_{n+2}$, as desired.

[原题](dm-5-3.md#b218)

<a id="b21"></a>

<strong>14.</strong> The basis step (n = 1) is clear, since $f_2f_0-f_1^2=1\cdot 0-1^2=-1=(-1)^1$. Assume the inductive hypothesis. Then we have

[原题](dm-5-3.md#b220)

<a id="b22"></a>

$$
\begin{aligned}f_{n+2}f_n-f_{n+1}^2&=(f_{n+1}+f_n)f_n-f_{n+1}^2\\&=f_{n+1}f_n+f_n^2-f_{n+1}^2\\&=-f_{n+1}(f_{n+1}-f_n)+f_n^2\\&=-f_{n+1}f_{n-1}+f_n^2\\&=-(f_{n+1}f_{n-1}-f_n^2)\\&=-(-1)^n=(-1)^{n+1}.\end{aligned}
$$

<a id="b23"></a>

<strong>16.</strong> The basis step (n = 1) is clear, since f<sub>0</sub> − f<sub>1</sub> + f<sub>2</sub> = 0 − 1 + 1 = 0, and f<sub>1</sub> − 1 = 0 as well. Assume the inductive hypothesis. Then we have (substituting using the defining relation for the Fibonacci sequence where appropriate)

[原题](dm-5-3.md#b222)

<a id="b24"></a>

f<sub>0</sub> − f<sub>1</sub> + f<sub>2</sub> − · · · − f<sub>2n−1</sub> + f<sub>2n</sub> − f<sub>2n+1</sub> + f<sub>2n+2</sub> = f<sub>2n−1</sub> − 1 − f<sub>2n+1</sub> + f<sub>2n+2</sub><br>= f<sub>2n−1</sub> − 1 + f<sub>2n</sub><br>= f<sub>2n+1</sub> − 1<br>= f<sub>2(n+1)−1</sub> − 1 .

<a id="b25"></a>

<strong>18.</strong> We prove this by induction on n. Clearly $\boldsymbol A^1=\boldsymbol A=\begin{bmatrix}f_2&f_1\\f_1&f_0\end{bmatrix}$. Assume the inductive hypothesis. Then

[原题](dm-5-3.md#b224)

<a id="b26"></a>

$$
\boldsymbol A^{n+1}=\boldsymbol A\boldsymbol A^n=\begin{bmatrix}1&1\\1&0\end{bmatrix}\begin{bmatrix}f_{n+1}&f_n\\f_n&f_{n-1}\end{bmatrix}=\begin{bmatrix}f_{n+1}+f_n&f_n+f_{n-1}\\f_{n+1}&f_n\end{bmatrix}=\begin{bmatrix}f_{n+2}&f_{n+1}\\f_{n+1}&f_n\end{bmatrix},
$$

<a id="b27"></a>

as desired.

<a id="b28"></a>

<strong>20.</strong> The max or min of one number is itself; max(a<sub>1</sub>, a<sub>2</sub>) = a<sub>1</sub> if a<sub>1</sub> ≥ a<sub>2</sub> and a<sub>2</sub> if a<sub>1</sub> &lt; a<sub>2</sub>, whereas min(a<sub>1</sub>, a<sub>2</sub>) = a<sub>2</sub> if a<sub>1</sub> ≥ a<sub>2</sub> and a<sub>1</sub> if a<sub>1</sub> &lt; a<sub>2</sub>; and for n ≥ 2,

[原题](dm-5-3.md#b230)

<a id="b29"></a>

max(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n+1</sub>) = max(max(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>), a<sub>n+1</sub>)

<a id="b30"></a>

and

<a id="b31"></a>

min(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n+1</sub>) = min(min(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>), a<sub>n+1</sub>) .

<a id="b32"></a>

<strong>22.</strong> Clearly only positive integers can be in S, since 1 is a positive integer, and the sum of two positive integers is again a positive integer. To see that all positive integers are in S, we proceed by induction. Obviously 1 ∈ S. Assuming that n ∈ S, we get that n + 1 is in S by applying the recursive part of the definition with s = n and t = 1. Thus S is precisely the set of positive integers.

[原题](dm-5-3.md#b235)

<a id="b33"></a>

<strong>24. a)</strong> Odd integers are obtained from other odd integers by adding 2. Thus we can define this set S as follows: 1 ∈ S; and if n ∈ S, then n + 2 ∈ S.

[原题](dm-5-3.md#b237)

<a id="b34"></a>

<strong>b)</strong> Powers of 3 are obtained from other powers of 3 by multiplying by 3. Thus we can define this set S as follows: 3 ∈ S (this is 3<sup>1</sup>, the power of 3 using the smallest positive integer exponent); and if n ∈ S, then 3n ∈ S.

<a id="b35"></a>

<strong>c)</strong> There are several ways to do this. One that is suggested by Horner’s method is as follows. We will assume that the variable for these polynomials is the letter x. All integers are in S (this base case gives us all the constant polynomials); if p(x) ∈ S and n is any integer, then xp(x) + n is in S. Another method constructs the polynomials term by term. Its base case is to let 0 be in S; and its inductive step is to say that if p(x) ∈ S, c is an integer, and n is a nonnegative integer, then p(x) + cx<sup>n</sup> is in S.

<a id="b36"></a>

<strong>26. a)</strong> The basis step is the observation that 1 ≡ 1 (mod 4). For the inductive step, if n ≡ 1 (mod 4), then 3n + 2 ≡ 3 · 1 + 2 = 5 ≡ 1 (mod 4) and n<sup>2</sup> ≡ 1<sup>2</sup> = 1 (mod 4).

[原题](dm-5-3.md#b245)

<a id="b37"></a>

<strong>b)</strong> One example is that 9 ∉ S. Because 9 is not of the form 3n + 2, the only way 9 could have gotten into S would be via 9 = 3<sup>2</sup>, but 3 ∉ S because 3 ≢ 1 (mod 4).

<a id="b38"></a>

<strong>28. a)</strong> If we apply each of the recursive step rules to the only element given in the basis step, we see that (2, 3) and (3, 2) are in S. If we apply the recursive step to these we add (4, 6), (5, 5), and (6, 4). The next round gives us (6, 9), (7, 8), (8, 7), and (9, 6). A fourth set of applications adds (8, 12), (9, 11), (10, 10), (11, 9), and (12, 8); and a fifth set of applications adds (10, 15), (11, 14), (12, 13), (13, 12), (14, 11), and (15, 10).

[原题](dm-5-3.md#b253)

<a id="b39"></a>

<strong>b)</strong> Let P(n) be the statement that 5 | a + b whenever (a, b) ∈ S is obtained by n applications of the recursive step. For the basis step, P(0) is true, since the only element of S obtained with no applications of the recursive step is (0, 0), and indeed 5 | 0 + 0. Assume the strong inductive hypothesis that 5 | a + b whenever (a, b) ∈ S is obtained by k or fewer applications of the recursive step, and consider an element obtained with k + 1 applications of the recursive step. Since the final application of the recursive step to an element (a, b) must be applied to an element obtained with fewer applications of the recursive step, we know that 5 | a + b. So we just need to check that this inequality implies 5 | a + 2 + b + 3 and 5 | a + 3 + b + 2. But this is clear, since each is equivalent to 5 | a + b + 5, and 5 divides both a + b and 5.

<a id="b40"></a>

<strong>c)</strong> This holds for the basis step, since 5 | 0 + 0. If this holds for (a, b), then it also holds for the elements obtained from (a, b) in the recursive step by the same argument as in part (b).

<a id="b41"></a>

<strong>30. a)</strong> The simplest elements of S are (1, 2) and (2, 1). That is the basis step. To get new elements of S from old ones, we need to maintain the parity of the sum, so we either increase the first coordinate by 2, increase the second coordinate by 2, or increase each coordinate by 1. Thus our recursive step is that if (a, b) ∈ S, then (a + 2, b) ∈ S, (a, b + 2) ∈ S, and (a + 1, b + 1) ∈ S.

[原题](dm-5-3.md#b263)

<a id="b42"></a>

<strong>b)</strong> The statement here is that b is a multiple of a. One approach is to have an infinite number of base cases to take care of the fact that every element is a multiple of itself. So we have (n, n) ∈ S for all n ∈ <strong>Z</strong><sup>+</sup>. If one objects to having an infinite number of base cases, then we can start with (1, 1) ∈ S and a recursive rule that if (a, a) ∈ S, then (a + 1, a + 1) ∈ S. Larger multiples of a can be obtained by adding a to a known multiple of a, so our recursive step is that if (a, b) ∈ S, then (a, a + b) ∈ S.

<a id="b43"></a>

<strong>c)</strong> The smallest pairs in which the sum of the coordinates is a multiple of 3 are (1, 2) and (2, 1). So our basis step is (1, 2) ∈ S and (2, 1) ∈ S. If we start with a point for which the sum of the coordinates is a multiple of 3 and want to maintain this divisibility condition, then we can add 3 to the first coordinate, or add 3 to the second coordinate, or add 1 to the one of the coordinates and 2 to the other. Thus our recursive step is that if (a, b) ∈ S, then (a + 3, b) ∈ S, (a, b + 3) ∈ S, (a + 1, b + 2) ∈ S, and (a + 2, b + 1) ∈ S.

<a id="b44"></a>

<strong>32.</strong> Since we are concerned only with the substrings 01 and 10, all we care about are the changes from 0 to 1 or 1 to 0 as we move from left to right through the string. For example, we view 0011110110100 as a block of 0’s followed by a block of 1’s followed by a block of 0’s followed by a block of 1’s followed by a block of 0’s followed by a block of 1’s followed by a block of 0’s. There is one occurrence of 01 or 10 at the start of each block other than the first, and the occurrences alternate between 01 and 10. If the string has an odd number of blocks (or the string is empty), then there will be an equal number of 01’s and 10’s. If the string has an even number of blocks, then the string will have one more 01 than 10 if the first block is 0’s, and one more 10 than 01 if the first block is 1’s. (One could also give an inductive proof, based on the length of the string, but a stronger statement is needed: that if the string ends in a 1 then 01 occurs at most one more time than 10, but that if the string ends in a 0, then 01 occurs at most as often as 10.)

[原题](dm-5-3.md#b271)

<a id="b45"></a>

<strong>34. a)</strong> <em>ones</em>(λ) = 0 and <em>ones</em>(wx) = x + <em>ones</em>(w), where w is a bit string and x is a bit (viewed as an integer when being added)

[原题](dm-5-3.md#b273)

<a id="b46"></a>

<strong>b)</strong> The basis step is when t = λ, in which case we have <em>ones</em>(sλ) = <em>ones</em>(s) = <em>ones</em>(s) + 0 = <em>ones</em>(s) +<em>ones</em>(λ). For the inductive step, write t = wx, where w is a bit string and x is a bit. Then we have <em>ones</em>(s(wx)) = <em>ones</em>((sw)x) = x + <em>ones</em>(sw) by the recursive definition, which is x + <em>ones</em>(s) + <em>ones</em>(w) by the inductive hypothesis, which is <em>ones</em>(s) + (x + <em>ones</em>(w)) by commutativity and associativity of addition, which finally equals <em>ones</em>(s) + <em>ones</em>(wx) by the recursive definition.

<a id="b47"></a>

<strong>36. a)</strong> 1010 <strong>b)</strong> 1 1011 <strong>c)</strong> 1110 1001 0001

[原题](dm-5-3.md#b278)

<a id="b48"></a>

<strong>38.</strong> We induct on w<sub>2</sub>. The basis step is $(w_1 \lambda )^R=w_1^R=\lambda w_1^R=\lambda ^R w_1^R$. For the inductive step, assume that w<sub>2</sub> = w<sub>3</sub>x, where w<sub>3</sub> is a string of length one less than the length of w<sub>2</sub>, and x is a symbol (the last symbol of w<sub>2</sub>). Then we have (w<sub>1</sub>w<sub>2</sub>)<sup>R</sup> = (w<sub>1</sub>w<sub>3</sub>x)<sup>R</sup> = x(w<sub>1</sub>w<sub>3</sub>)<sup>R</sup> (by the recursive definition given in the solution to Exercise 37). This in turn equals $xw_3^R w_1^R$ by the inductive hypothesis, which is $(w_3x)^R w_1^R$ (again by the definition). Finally, this equals $w_2^R w_1^R$, as desired.

[原题](dm-5-3.md#b283)

<a id="b49"></a>

<strong>40.</strong> There are two types of palindromes, so we need two base cases, namely λ is a palindrome, and x is a palindrome for every symbol x. The recursive step is that if α is a palindrome and x is a symbol, then xαx is a palindrome.

[原题](dm-5-3.md#b285)

<a id="b50"></a>

<strong>42.</strong> The key fact here is that if a bit string of length greater than 1 has more 0’s than 1’s, then either it is the concatenation of two such strings, or else it is the concatenation of two such strings with one 1 inserted either before the first, between them, or after the last. This can be proved by looking at the running count of the excess of 0’s over 1’s as we read the string from left to right. Therefore one recursive definition is that 0 is in the set, and if x and y are in the set, then so are xy, 1xy, x1y, and xy1.

[原题](dm-5-3.md#b289)

<a id="b51"></a>

<strong>44.</strong> Recall from the solution to Exercise 39 the recursive definition of the i<sup>th</sup> power of a string. We also will use the result of Exercise 38 and the following lemma: w<sup>i+1</sup> = w<sup>i</sup>w for all i ≥ 0, which is clear (or can be proved by induction on i, using the associativity of concatenation).

[原题](dm-5-3.md#b291)

<a id="b52"></a>

Now to prove that (w<sup>R</sup>)<sup>i</sup> = (w<sup>i</sup>)<sup>R</sup>, we use induction on i. It is clear for i = 0, since (w<sup>R</sup>)<sup>0</sup> = λ = λ<sup>R</sup> = (w<sup>i</sup>)<sup>R</sup>. Assuming the inductive hypothesis, we have (w<sup>R</sup>)<sup>i+1</sup> = w<sup>R</sup>(w<sup>R</sup>)<sup>i</sup> = w<sup>R</sup>(w<sup>i</sup>)<sup>R</sup> = (w<sup>i</sup>w)<sup>R</sup> = (w<sup>i+1</sup>)<sup>R</sup>, as desired.

<a id="b53"></a>

<strong>46.</strong> For the basis step we have the tree consisting of just the root, so there is one leaf and there are no internal vertices, and l(T) = i(T) + 1 holds. For the recursive step, assume that this relationship holds for T<sub>1</sub> and T<sub>2</sub>, and consider the tree with a new root, whose children are the roots of T<sub>1</sub> and T<sub>2</sub>. The new root is an internal vertex of T, and every internal vertex in T<sub>1</sub> or T<sub>2</sub> is an internal vertex of T, so i(T) = i(T<sub>1</sub>) + i(T<sub>2</sub>) + 1. Similarly, the leaves of T<sub>1</sub> and T<sub>2</sub> are the leaves of T, so l(T) = l(T<sub>1</sub>) + l(T<sub>2</sub>). Thus we have l(T) = l(T<sub>1</sub>) + l(T<sub>2</sub>) = i(T<sub>1</sub>) + 1 + i(T<sub>2</sub>) + 1 by the inductive hypothesis, which equals (i(T<sub>1</sub>) + i(T<sub>2</sub>) + 1) + 1 = i(T) + 1, as desired.

[原题](dm-5-3.md#b296)

<a id="b54"></a>

<strong>48.</strong> The basis step requires that we show that this formula holds when (m, n) = (1, 1). The induction step requires that we show that if the formula holds for all pairs smaller than (m, n) in the lexicographic ordering of <strong>Z</strong><sup>+</sup> ×<strong>Z</strong><sup>+</sup>, then it also holds for (m, n). For the basis step we have a<sub>1,1</sub> = 5 = 2(1 + 1) + 1. For the inductive step, assume that $a_{m',n'}=2(m'+n')+1$ whenever (m<sup>′</sup>, n<sup>′</sup>) is less than (m, n) in the lexicographic ordering of <strong>Z</strong><sup>+</sup> ×<strong>Z</strong><sup>+</sup>. By the recursive definition, if n = 1 then a<sub>m,n</sub> = a<sub>m−1,n</sub> + 2; since (m−1, n) is smaller than (m, n), the induction hypothesis tells us that a<sub>m−1,n</sub> = 2(m−1 + n) + 1, so a<sub>m,n</sub> = 2(m−1 + n) + 1 + 2 = 2(m + n) + 1, as desired. Now suppose that n &gt; 1, so a<sub>m,n</sub> = a<sub>m,n−1</sub> + 2. Again we have a<sub>m,n−1</sub> = 2(m + n − 1) + 1, so a<sub>m,n</sub> = 2(m + n − 1) + 1 + 2 = 2(m + n) + 1, and the proof is complete.

[原题](dm-5-3.md#b299)

<a id="b55"></a>

<strong>50. a)</strong> A(1, 0) = 0 by the second line of the definition.

[原题](dm-5-3.md#b309)

<a id="b56"></a>

<strong>b)</strong> A(0, 1) = 2 by the first line of the definition.

<a id="b57"></a>

<strong>c)</strong> A(1, 1) = 2 by the third line of the definition.

<a id="b58"></a>

<strong>d)</strong> A(2, 2) = A(1, A(2, 1)) = A(1, 2) = A(0, A(1, 1)) = A(0, 2) = 4

<a id="b59"></a>

<strong>52.</strong> We prove this by induction on n. It is clear for n = 1, since A(1, 1) = 2 = 2<sup>1</sup>. Assume that A(1, n) = 2<sup>n</sup>. Then A(1, n + 1) = A(0, A(1, n)) = A(0, 2<sup>n</sup>) = 2 · 2<sup>n</sup> = 2<sup>n+1</sup>, as desired.

[原题](dm-5-3.md#b315)

<a id="b60"></a>

<strong>54.</strong> This is impossible to compute, if by compute we mean write down a nice numeral for the answer. As explained in the solution to Exercise 53, one can show by induction that A(2, n) is equal to $2^{2^{\cdot ^{\cdot ^{\cdot ^2}}}}$, with n 2’s in the tower. To compute A(3, 4) we use the definition to write A(3, 4) = A(2, A(3, 3)). We saw in the solution to Exercise 53, however, that A(3, 3) = 65536, so A(3, 4) = A(2, 65536). Thus A(3, 4) is a tower of 2’s with 65536 2’s in the tower. There is no nicer way to write or describe this number—it is too big.

[原题](dm-5-3.md#b318)

<a id="b61"></a>

<strong>56.</strong> We use a double induction here, inducting first on m and then on n. The outside base case is m = 0 (with n arbitrary). Then A(m, n) = 2n for all n. Also A(m + 1, n) = 2n for n = 0 and n = 1, and 2n ≥ 2n in those cases; and A(m + 1, n) = 2<sup>n</sup> for all n &gt; 1 (by Exercise 52), and in those cases 2<sup>n</sup> ≥ 2n as well. Now we assume the inductive hypothesis, that A(m + 1, t) ≥ A(m, t) for all t. We will show by induction on n that A(m + 2, n) ≥ A(m + 1, n). For n = 0 this reduces to 0 ≥ 0, and for n = 1 it reduces to 2 ≥ 2. Assume the inner inductive hypothesis, that A(m + 2, n) ≥ A(m + 1, n). Then

[原题](dm-5-3.md#b320)

<a id="b62"></a>

|   |   |
| --- | --- |
| A(m + 2, n + 1) = A(m + 1, A(m + 2, n)) |   |
| ≥ A(m + 1, A(m + 1, n)) | (using the inductive hypothesis and Exercise 55) |
| ≥ A(m, A(m + 1, n)) | (by the inductive hypothesis on <em>m</em>) |
| = A(m + 1, n + 1) . |   |

<a id="b63"></a>

<strong>58.</strong> Let P(n) be the statement “F is well-defined at n.” Then P(0) is true, since F(0) is specified. Assume that P(n) is true. Then F is also well-defined at n + 1, since F(n + 1) is given in terms of F(n). Therefore by mathematical induction, P(n) is true for all n, i.e., F is well-defined as a function on the set of all nonnegative integers.

[原题](dm-5-3.md#b322)

<a id="b64"></a>

<strong>60. a)</strong> This would be a proper definition if the recursive part were stated to hold for n ≥ 2. As it stands, however, F(1) is ambiguous, and F(0) is undefined.

[原题](dm-5-3.md#b324)

<a id="b65"></a>

<strong>b)</strong> This definition makes no sense as it stands; F(3) is not defined, since F(0) isn’t. Also, F(2) is ambiguous.

<a id="b66"></a>

<strong>c)</strong> For n = 3, the recursive part makes no sense, since we would have to know F(3/2). Also, F(2) is ambiguous.

<a id="b67"></a>

<strong>d)</strong> The definition is ambiguous about n = 1, since both the second clause and the third clause seem to apply. This would be a valid definition if the third clause applied only to odd n ≥ 3.

<a id="b68"></a>

<strong>e)</strong> We note that F(1) is defined explicitly, F(2) is defined in terms of F(1), F(4) is defined in terms of F(2), and F(3) is defined in terms of F(8), which is defined in terms of F(4). So far, so good. However, let us see what the definition says to do with F(5):

<a id="b69"></a>

F(5) = F(14) = 1 + F(7) = 1 + F(20) = 1 + 1 + F(10) = 1 + 1 + 1 + F(5) .

<a id="b70"></a>

This not only leaves us begging the question as to what F(5) is, but is a contradiction, since 0 ≠ 3. (If we replace “3n − 1” by “3n + 1” in this problem, then it is an unsolved problem—the Collatz conjecture—as to whether F is well-defined; see [Example 23](dm-1-8.md#b173) in [Section 1.8](dm-1-8.md).)

<a id="b71"></a>

<strong>62.</strong> In each case we will apply the definition. Note that log<sup>(1)</sup> n = log n (for n &gt; 0). Similarly, log<sup>(2)</sup> n = log(log n) as long as it is defined (which is when n &gt; 1), log<sup>(3)</sup> n = log(log(log n)) as long as it is defined (which is when n &gt; 2), and so on. Normally the parentheses are understood and omitted.

[原题](dm-5-3.md#b339)

<a id="b72"></a>

<strong>a)</strong> log<sup>(2)</sup> 16 = log log 16 = log 4 = 2, since 2<sup>4</sup> = 16 and 2<sup>2</sup> = 4

<a id="b73"></a>

<strong>b)</strong> log<sup>(3)</sup> 256 = log log log 256 = log log 8 = log 3 ≈ 1.585

<a id="b74"></a>

<strong>c)</strong> log<sup>(3)</sup> 2<sup>65536</sup> = log log log 2<sup>65536</sup> = log log 65536 = log 16 = 4

<a id="b75"></a>

<strong>d)</strong> $\log^{(4)}2^{2^{65536}}=\log\log\log\log2^{2^{65536}}=\log\log\log2^{65536}=4$ by part (c)

<a id="b76"></a>

<strong>64.</strong> Note that $\log^{(1)}2=1,\ \log^{(2)}2^2=1,\ \log^{(3)}2^{2^2}=1,\ \log^{(4)}2^{2^{2^2}}=1$, and so on. In general log<sup>(k)</sup> n = 1 when n is a tower of k 2s; once n exceeds a tower of k 2s, log<sup>(k)</sup> n &gt; 1. Therefore the largest n such that log<sup>∗</sup> n = k is a tower of k 2s. Here k = 5, so the answer is $2^{2^{2^{2^2}}}=2^{65536}$. This number overflows most calculators. In order to determine the number of decimal digits it has, we recall that the number of decimal digits of a positive integer x is ⌊log<sub>10</sub> x⌋ + 1. Therefore the number of decimal digits of 2<sup>65536</sup> is ⌊log<sub>10</sub> 2<sup>65536</sup>⌋ + 1 = ⌊65536 log<sub>10</sub> 2⌋ + 1 = 19,729.

[原题](dm-5-3.md#b352)

<a id="b77"></a>

<strong>66.</strong> Each application of the function f divides its argument by 2. Therefore iterating this function k times (which is what f<sup>(k)</sup> does) has the effect of dividing by 2<sup>k</sup>. Therefore f<sup>(k)</sup>(n) = n/2<sup>k</sup>. Now $f_1^\ast (n)$ is the smallest k such that f<sup>(k)</sup>(n) ≤ 1, that is, n/2<sup>k</sup> ≤ 1. Solving this for k easily yields k ≥ log n, where logarithm is taken to the base 2. Thus $f_1^\ast (n)=\lceil \log n\rceil$ (we need to take the ceiling function because k must be an integer).

[原题](dm-5-3.md#b356)
