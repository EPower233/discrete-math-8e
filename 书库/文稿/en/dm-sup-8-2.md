# 8.2 Solving Linear Recurrence Relations

原版第 8–14 页 · [中文](../zh/dm-sup-8-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> linear, homogeneous, with constant coefficients; degree 2

[原题](dm-8-2.md#b194)

<a id="b1"></a>

<strong>b)</strong> linear with constant coefficients but not homogeneous

<a id="b2"></a>

<strong>c)</strong> not linear

<a id="b3"></a>

<strong>d)</strong> linear, homogeneous, with constant coefficients; degree 3

<a id="b4"></a>

<strong>e)</strong> linear and homogeneous, but not with constant coefficients

<a id="b5"></a>

<strong>f)</strong> linear with constant coefficients, but not homogeneous

<a id="b6"></a>

<strong>g)</strong> linear, homogeneous, with constant coefficients; degree 7

<a id="b7"></a>

<strong>4.</strong> For each problem, we first write down the characteristic equation and find its roots. Using this we write down the general solution. We then plug in the initial conditions to obtain a system of linear equations. We solve these equations to determine the arbitrary constants in the general solution, and finally we write down the unique answer.

[原题](dm-8-2.md#b210)

<a id="b8"></a>

<strong>a)</strong> r<sup>2</sup> − r − 6 = 0 r = −2, 3

<a id="b9"></a>

a<sub>n</sub> = α<sub>1</sub>(−2)<sup>n</sup> + α<sub>2</sub>3<sup>n</sup><br>3 = α<sub>1</sub> + α<sub>2</sub><br>6 = −2α<sub>1</sub> + 3α<sub>2</sub><br>α<sub>1</sub> = 3/5 α<sub>2</sub> = 12/5<br>a<sub>n</sub> = (3/5)(−2)<sup>n</sup> + (12/5)3<sup>n</sup>

<a id="b10"></a>

<strong>b)</strong> r<sup>2</sup> − 7r + 10 = 0 r = 2, 5

<a id="b11"></a>

a<sub>n</sub> = α<sub>1</sub>2<sup>n</sup> + α<sub>2</sub>5<sup>n</sup><br>2 = α<sub>1</sub> + α<sub>2</sub><br>1 = 2α<sub>1</sub> + 5α<sub>2</sub><br>α<sub>1</sub> = 3 α<sub>2</sub> = −1<br>a<sub>n</sub> = 3 · 2<sup>n</sup> − 5<sup>n</sup>

<a id="b12"></a>

<strong>c)</strong> r<sup>2</sup> − 6r + 8 = 0 r = 2, 4

<a id="b13"></a>

a<sub>n</sub> = α<sub>1</sub>2<sup>n</sup> + α<sub>2</sub>4<sup>n</sup><br>4 = α<sub>1</sub> + α<sub>2</sub><br>10 = 2α<sub>1</sub> + 4α<sub>2</sub><br>α<sub>1</sub> = 3 α<sub>2</sub> = 1<br>a<sub>n</sub> = 3 · 2<sup>n</sup> + 4<sup>n</sup>

<a id="b14"></a>

<strong>d)</strong> r<sup>2</sup> − 2r + 1 = 0 r = 1, 1

<a id="b15"></a>

a<sub>n</sub> = α<sub>1</sub>1<sup>n</sup> + α<sub>2</sub>n1<sup>n</sup> = α<sub>1</sub> + α<sub>2</sub>n<br>4 = α<sub>1</sub><br>1 = α<sub>1</sub> + α<sub>2</sub><br>α<sub>1</sub> = 4 α<sub>2</sub> = −3<br>a<sub>n</sub> = 4 − 3n

<a id="b16"></a>

<strong>e)</strong> r<sup>2</sup> − 1 = 0 r = −1, 1

<a id="b17"></a>

a<sub>n</sub> = α<sub>1</sub>(−1)<sup>n</sup> + α<sub>2</sub>1<sup>n</sup> = α<sub>1</sub>(−1)<sup>n</sup> + α<sub>2</sub><br>5 = α<sub>1</sub> + α<sub>2</sub><br>− 1 = −α<sub>1</sub> + α<sub>2</sub><br>α<sub>1</sub> = 3 α<sub>2</sub> = 2<br>a<sub>n</sub> = 3 · (−1)<sup>n</sup> + 2

<a id="b18"></a>

<strong>f)</strong> r<sup>2</sup> + 6r + 9 = 0 r = −3, −3

<a id="b19"></a>

a<sub>n</sub> = α<sub>1</sub>(−3)<sup>n</sup> + α<sub>2</sub>n(−3)<sup>n</sup><br>3 = α<sub>1</sub><br>− 3 = −3α<sub>1</sub> − 3α<sub>2</sub><br>α<sub>1</sub> = 3 α<sub>2</sub> = −2<br>a<sub>n</sub> = 3(−3)<sup>n</sup> − 2n(−3)<sup>n</sup> = (3 − 2n)(−3)<sup>n</sup>

<a id="b20"></a>

<strong>g)</strong> r<sup>2</sup> + 4r − 5 = 0 r = −5, 1

<a id="b21"></a>

a<sub>n</sub> = α<sub>1</sub>(−5)<sup>n</sup> + α<sub>2</sub>1<sup>n</sup> = α<sub>1</sub>(−5)<sup>n</sup> + α<sub>2</sub><br>2 = α<sub>1</sub> + α<sub>2</sub><br>8 = −5α<sub>1</sub> + α<sub>2</sub><br>α<sub>1</sub> = −1 α<sub>2</sub> = 3<br>a<sub>n</sub> = − (−5)<sup>n</sup> + 3

<a id="b22"></a>

<strong>6.</strong> The model is the recurrence relation a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + a<sub>n−2</sub> = a<sub>n−1</sub> + 2a<sub>n−2</sub>, with a<sub>0</sub> = a<sub>1</sub> = 1 (see the technique of [Exercise 19](dm-8-1.md#b149) in [Section 8.1](dm-8-1.md)). To solve this, we use the characteristic equation r<sup>2</sup> − r − 2 = 0, which has roots −1 and 2. Therefore the general solution is a<sub>n</sub> = α<sub>1</sub>(−1)<sup>n</sup> + α<sub>2</sub>2<sup>n</sup>. Plugging in the initial conditions gives the equations 1 = α<sub>1</sub> + α<sub>2</sub> and 1 = −α<sub>1</sub> + 2α<sub>2</sub>, which solve to α<sub>1</sub> = 1/3 and α<sub>2</sub> = 2/3. Therefore in n microseconds (1/3)(−1)<sup>n</sup> + (2/3)2<sup>n</sup> messages can be transmitted.

[原题](dm-8-2.md#b219)

<a id="b23"></a>

<strong>8. a)</strong> The recurrence relation is, by the definition of average, L<sub>n</sub> = (1/2)L<sub>n−1</sub> + (1/2)L<sub>n−2</sub>.

[原题](dm-8-2.md#b221)

<a id="b24"></a>

<strong>b)</strong> The characteristic equation is r<sup>2</sup> − (1/2)r − (1/2) = 0, which gives us r = −1/2 and r = 1. Therefore the general solution is L<sub>n</sub> = α<sub>1</sub>(−1/2)<sup>n</sup> + α<sub>2</sub>. Plugging in the initial conditions L<sub>1</sub> = 100000 and L<sub>2</sub> = 300000 gives 100000 = (−1/2)α<sub>1</sub> + α<sub>2</sub> and 300000 = (1/4)α<sub>1</sub> + α<sub>2</sub>. Solving these yields α<sub>1</sub> = 800000/3 and α<sub>2</sub> = 700000/3. Therefore the answer is L<sub>n</sub> = (800000/3)(−1/2)<sup>n</sup> + (700000/3).

<a id="b25"></a>

<strong>10.</strong> The proof may be found in textbooks such as <em>Introduction to Combinatorial Mathematics</em> by C. L. Liu (McGraw-Hill, 1968), [Chapter 3](dm-3-intro.md). It is similar to the proof of Theorem 1.

[原题](dm-8-2.md#b227)

<a id="b26"></a>

<strong>12.</strong> The characteristic equation is r<sup>3</sup> − 2r<sup>2</sup> − r + 2 = 0. This factors as (r − 1)(r + 1)(r − 2) = 0, so the roots are 1, −1, and 2. Therefore the general solution is a<sub>n</sub> = α<sub>1</sub> + α<sub>2</sub>(−1)<sup>n</sup> + α<sub>3</sub>2<sup>n</sup>. Plugging in initial conditions gives 3 = α<sub>1</sub> + α<sub>2</sub> + α<sub>3</sub>, 6 = α<sub>1</sub> − α<sub>2</sub> + 2α<sub>3</sub>, and 0 = α<sub>1</sub> + α<sub>2</sub> + 4α<sub>3</sub>. The solution to this system of equations is α<sub>1</sub> = 6, α<sub>2</sub> = −2, and α<sub>3</sub> = −1. Therefore the answer is a<sub>n</sub> = 6 − 2(−1)<sup>n</sup> − 2<sup>n</sup>.

[原题](dm-8-2.md#b233)

<a id="b27"></a>

<strong>14.</strong> The characteristic equation is r<sup>4</sup>−5r<sup>2</sup> + 4 = 0. This factors as (r<sup>2</sup>−1)(r<sup>2</sup>−4) = (r−1)(r + 1)(r−2)(r + 2) = 0, so the roots are 1, −1, 2, and −2. Therefore the general solution is a<sub>n</sub> = α<sub>1</sub> + α<sub>2</sub>(−1)<sup>n</sup> + α<sub>3</sub>2<sup>n</sup> + α<sub>4</sub>(−2)<sup>n</sup>. Plugging in initial conditions gives 3 = α<sub>1</sub> + α<sub>2</sub> + α<sub>3</sub> + α<sub>4</sub>, 2 = α<sub>1</sub> −α<sub>2</sub> + 2α<sub>3</sub> −2α<sub>4</sub>, 6 = α<sub>1</sub> + α<sub>2</sub> + 4α<sub>3</sub> + 4α<sub>4</sub>, and 8 = α<sub>1</sub> − α<sub>2</sub> + 8α<sub>3</sub> − 8α<sub>4</sub>. The solution to this system of equations is α<sub>1</sub> = α<sub>2</sub> = α<sub>3</sub> = 1 and α<sub>4</sub> = 0. Therefore the answer is a<sub>n</sub> = 1 + (−1)<sup>n</sup> + 2<sup>n</sup>.

[原题](dm-8-2.md#b235)

<a id="b28"></a>

<strong>16.</strong> This requires some linear algebra, but follows the same basic idea as the proof of Theorem 1. See textbooks such as <em>Introduction to Combinatorial Mathematics</em> by C. L. Liu (McGraw-Hill, 1968), [Chapter 3](dm-3-intro.md).

[原题](dm-8-2.md#b237)

<a id="b29"></a>

<strong>18.</strong> This is a third degree recurrence relation. The characteristic equation is r<sup>3</sup> − 6r<sup>2</sup> + 12r − 8 = 0. By the rational root test, the possible rational roots are ±1, ±2, ±4. We find that r = 2 is a root. Dividing r − 2 into r<sup>3</sup> −6r<sup>2</sup> + 12r −8, we find that r<sup>3</sup> −6r<sup>2</sup> + 12r −8 = (r −2)(r<sup>2</sup> −4r + 4). By inspection we factor the rest, obtaining r<sup>3</sup> − 6r<sup>2</sup> + 12r − 8 = (r − 2)<sup>3</sup>. Hence the only root is 2, with multiplicity 3, so the general solution is (by Theorem 4) a<sub>n</sub> = α<sub>1</sub>2<sup>n</sup> + α<sub>2</sub>n2<sup>n</sup> + α<sub>3</sub>n<sup>2</sup>2<sup>n</sup>. To find these coefficients, we plug in the initial conditions:

[原题](dm-8-2.md#b241)

<a id="b30"></a>

−5 = a<sub>0</sub> = α<sub>1</sub><br>4 = a<sub>1</sub> = 2α<sub>1</sub> + 2α<sub>2</sub> + 2α<sub>3</sub><br>88 = a<sub>2</sub> = 4α<sub>1</sub> + 8α<sub>2</sub> + 16α<sub>3</sub> .

<a id="b31"></a>

Solving this system of equations, we get α<sub>1</sub> = −5, α<sub>2</sub> = 1/2, and α<sub>3</sub> = 13/2. Therefore the answer is a<sub>n</sub> = −5 · 2<sup>n</sup> + (n/2) · 2<sup>n</sup> + (13n<sup>2</sup>/2) · 2<sup>n</sup> = −5 · 2<sup>n</sup> + n · 2<sup>n−1</sup> + 13n<sup>2</sup> · 2<sup>n−1</sup>.

<a id="b32"></a>

<strong>20.</strong> This is a fourth degree recurrence relation. The characteristic polynomial is r<sup>4</sup> − 8r<sup>2</sup> + 16, and as we see in Exercise 27, r = ±2 are the only roots, each with multiplicity 2. Thus we can write down the general solution as usual: a<sub>n</sub> = α<sub>1</sub>2<sup>n</sup> + α<sub>2</sub>n · 2<sup>n</sup> + α<sub>3</sub>(−2)<sup>n</sup> + α<sub>4</sub>n · (−2)<sup>n</sup>.

[原题](dm-8-2.md#b243)

<a id="b33"></a>

<strong>22.</strong> This is similar to Example 7. We can immediately write down the general solution using Theorem 4. In this case there are four distinct roots, so t = 4. The multiplicities are 3, 2, 2, and 1. So the general solution is a<sub>n</sub> = (α<sub>1,0</sub> + α<sub>1,1</sub>n + α<sub>1,2</sub>n<sup>2</sup>)(−1)<sup>n</sup> + (α<sub>2,0</sub> + α<sub>2,1</sub>n)2<sup>n</sup> + (α<sub>3,0</sub> + α<sub>3,1</sub>n)5<sup>n</sup> + α<sub>4,0</sub>7<sup>n</sup>.

[原题](dm-8-2.md#b245)

<a id="b34"></a>

<strong>24. a)</strong> We compute the right-hand side of the recurrence relation: 2(n − 1)2<sup>n−1</sup> + 2<sup>n</sup> = (n − 1)2<sup>n</sup> + 2<sup>n</sup> = n2<sup>n</sup>, which is the left-hand side.

[原题](dm-8-2.md#b250)

<a id="b35"></a>

<strong>b)</strong> The solution of the associated homogeneous equation a<sub>n</sub> = 2a<sub>n−1</sub> is easily found to be a<sub>n</sub> = α2<sup>n</sup>. Therefore the general solution of the inhomogeneous equation is a<sub>n</sub> = α2<sup>n</sup> + n2<sup>n</sup>.

<a id="b36"></a>

<strong>c)</strong> Plugging in a<sub>0</sub> = 2, we obtain α = 2. Therefore the solution is a<sub>n</sub> = 2 · 2<sup>n</sup> + n2<sup>n</sup> = (n + 2)2<sup>n</sup>.

<a id="b37"></a>

<strong>26.</strong> We need to use Theorem 6, and so we need to find the roots of the characteristic polynomial of the associated homogeneous recurrence relation. The characteristic equation is r<sup>3</sup> − 6r<sup>2</sup> + 12r − 8 = 0, and as we saw in Exercise 18, r = 2 is the only root, and it has multiplicity 3.

[原题](dm-8-2.md#b257)

<a id="b38"></a>

<strong>a)</strong> Since 1 is not a root of the characteristic polynomial of the associated homogeneous recurrence relation, Theorem 6 tells us that the particular solution will be of the form p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub>. In the notation of Theorem 6, s = 1 here.

<a id="b39"></a>

<strong>b)</strong> Since 2 is a root with multiplicity 3 of the characteristic polynomial of the associated homogeneous recurrence relation, Theorem 6 tells us that the particular solution will be of the form n<sup>3</sup>p<sub>0</sub>2<sup>n</sup>.

<a id="b40"></a>

<strong>c)</strong> Since 2 is a root with multiplicity 3 of the characteristic polynomial of the associated homogeneous recurrence relation, Theorem 6 tells us that the particular solution will be of the form n<sup>3</sup>(p<sub>1</sub>n + p<sub>0</sub>)2<sup>n</sup>.

<a id="b41"></a>

<strong>d)</strong> Since −2 is not a root of the characteristic polynomial of the associated homogeneous recurrence relation, Theorem 6 tells us that the particular solution will be of the form p<sub>0</sub>(−2)<sup>n</sup>.

<a id="b42"></a>

<strong>e)</strong> Since 2 is a root with multiplicity 3 of the characteristic polynomial of the associated homogeneous recurrence relation, Theorem 6 tells us that the particular solution will be of the form n<sup>3</sup>(p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub>)2<sup>n</sup>.

<a id="b43"></a>

<strong>f)</strong> Since −2 is not a root of the characteristic polynomial of the associated homogeneous recurrence relation, Theorem 6 tells us that the particular solution will be of the form (p<sub>3</sub>n<sup>3</sup> + p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub>)(−2)<sup>n</sup>.

<a id="b44"></a>

<strong>g)</strong> Since 1 is not a root of the characteristic polynomial of the associated homogeneous recurrence relation, Theorem 6 tells us that the particular solution will be of the form p<sub>0</sub>. In the notation of Theorem 6, s = 1 here.

<a id="b45"></a>

<strong>28. a)</strong> The associated homogeneous recurrence relation is a<sub>n</sub> = 2a<sub>n−1</sub>. We easily solve it to obtain $a_n^{(h)}=\alpha 2^n$. Next we need a particular solution to the given recurrence relation. By Theorem 6 we want to look for a function of the form a<sub>n</sub> = p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub>. (Note that s = 1 here, and 1 is not a root of the characteristic polynomial.) We plug this into our recurrence relation and obtain p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub> = 2(p<sub>2</sub>(n − 1)<sup>2</sup> + p<sub>1</sub>(n − 1) + p<sub>0</sub>) + 2n<sup>2</sup>. We rewrite this by grouping terms with equal powers of n, obtaining (−p<sub>2</sub> − 2)n<sup>2</sup> + (4p<sub>2</sub> − p<sub>1</sub>)n + (−2p<sub>2</sub> + 2p<sub>1</sub> − p<sub>0</sub>) = 0. In order for this equation to be true for all n, we must have p<sub>2</sub> = −2, 4p<sub>2</sub> = p<sub>1</sub>, and −2p<sub>2</sub> + 2p<sub>1</sub> − p<sub>0</sub> = 0. This tells us that p<sub>1</sub> = −8 and p<sub>0</sub> = −12. Therefore the particular solution we seek is $a_n^{(p)}=-2n^2-8n-12$. So the general solution is the sum of the homogeneous solution and this particular solution, namely a<sub>n</sub> = α2<sup>n</sup> − 2n<sup>2</sup> − 8n − 12.

[原题](dm-8-2.md#b273)

<a id="b46"></a>

<strong>b)</strong> We plug the initial condition into our solution from part (a) to obtain 4 = a<sub>1</sub> = 2α −2−8−12. This tells us that α = 13. So the solution is a<sub>n</sub> = 13 · 2<sup>n</sup> − 2n<sup>2</sup> − 8n − 12.

<a id="b47"></a>

<strong>30. a)</strong> The associated homogeneous recurrence relation is a<sub>n</sub> = −5a<sub>n−1</sub> − 6a<sub>n−2</sub>. To solve it we find the characteristic equation r<sup>2</sup> + 5r + 6 = 0, find that r = −2 and r = −3 are its solutions, and therefore obtain the homogeneous solution $a_n^{(h)}=\alpha (-2)^n+\beta (-3)^n$. Next we need a particular solution to the given recurrence relation. By Theorem 6 we want to look for a function of the form a<sub>n</sub> = c · 4<sup>n</sup>. We plug this into our recurrence relation and obtain c · 4<sup>n</sup> = −5c · 4<sup>n−1</sup> − 6c · 4<sup>n−2</sup> + 42 · 4<sup>n</sup>. We divide through by 4<sup>n−2</sup>, obtaining 16c = −20c−6c + 42·16, whence with a little simple algebra c = 16. Therefore the particular solution we seek is $a_n^{(p)}=16\cdot 4^n=4^{n+2}$. So the general solution is the sum of the homogeneous solution and this particular solution, namely a<sub>n</sub> = α(−2)<sup>n</sup> + β(−3)<sup>n</sup> + 4<sup>n+2</sup>.

[原题](dm-8-2.md#b277)

<a id="b48"></a>

<strong>b)</strong> We plug the initial conditions into our solution from part (a) to obtain 56 = a<sub>1</sub> = −2α−3β + 64 and 278 = a<sub>2</sub> = 4α + 9β + 256. A little algebra yields α = 1 and β = 2. So the solution is a<sub>n</sub> = (−2)<sup>n</sup> + 2(−3)<sup>n</sup> + 4<sup>n+2</sup>.

<a id="b49"></a>

<strong>32.</strong> The associated homogeneous recurrence relation is a<sub>n</sub> = 2a<sub>n−1</sub>. We easily solve it to obtain $a_n^{(h)}=\alpha 2^n$. Next we need a particular solution to the given recurrence relation. By Theorem 6 we want to look for a function of the form a<sub>n</sub> = cn·2<sup>n</sup>. We plug this into our recurrence relation and obtain cn·2<sup>n</sup> = 2c(n−1)2<sup>n−1</sup> + 3·2<sup>n</sup>. We divide through by 2<sup>n−1</sup>, obtaining 2cn = 2c(n − 1) + 6, whence with a little simple algebra c = 3. Therefore the particular solution we seek is $a_n^{(p)}=3n\cdot 2^n$. So the general solution is the sum of the homogeneous solution and this particular solution, namely a<sub>n</sub> = α2<sup>n</sup> + 3n · 2<sup>n</sup> = (3n + α)2<sup>n</sup>.

[原题](dm-8-2.md#b280)

<a id="b50"></a>

<strong>34.</strong> The associated homogeneous recurrence relation is a<sub>n</sub> = 7a<sub>n−1</sub> − 16a<sub>n−2</sub> + 12a<sub>n−3</sub>. To solve it we find the characteristic equation r<sup>3</sup> −7r<sup>2</sup> + 16r−12 = 0. By the rational root test we soon discover that r = 2 is a root and factor our equation into (r−2)<sup>2</sup>(r−3) = 0. Therefore the general solution of the homogeneous relation is $a_n^{(h)}=\alpha 2^n+\beta n\cdot 2^n+\gamma 3^n$. Next we need a particular solution to the given recurrence relation. By Theorem 6 we want to look for a function of the form a<sub>n</sub> = (cn + d)4<sup>n</sup>, since the coefficient of 4<sup>n</sup> in our given relation is a linear function of n, and 4 is not a root of the characteristic equation. We plug this into our recurrence relation and obtain (cn + d)4<sup>n</sup> = 7(cn−c + d)4<sup>n−1</sup>−16(cn−2c + d)4<sup>n−2</sup> + 12(cn−3c + d)4<sup>n−3</sup> + n·4<sup>n</sup>. We divide through by 4<sup>n−2</sup>, expand and collect terms (a tedious process, to be sure), obtaining (c−16)n + (5c + d) = 0. Therefore c = 16 and d = −80, so the particular solution we seek is $a_n^{(p)}=(16n-80)4^n$. Thus the general solution is the sum of the homogeneous solution and this particular solution, namely a<sub>n</sub> = α2<sup>n</sup> + βn·2<sup>n</sup> + γ3<sup>n</sup> + (16n−80)4<sup>n</sup>. Next we plug in the initial conditions to obtain −2 = a<sub>0</sub> = α + γ − 80, 0 = a<sub>1</sub> = 2α + 2β + 3γ − 256, and 5 = a<sub>2</sub> = 4α + 8β + 9γ−768. We solve this system of three linear equations in three unknowns by standard methods to obtain α = 17, β = 39/2, and γ = 61. So the solution is a<sub>n</sub> = 17 · 2<sup>n</sup> + 39n · 2<sup>n−1</sup> + 61 · 3<sup>n</sup> + (16n − 80)4<sup>n</sup>. As a check of our work (it would be too much to hope that we could always get this far without making an algebraic error), we can compute a<sub>3</sub> both from the recurrence and from the solution, and we find that a<sub>3</sub> = 203 both ways.

[原题](dm-8-2.md#b282)

<a id="b51"></a>

<strong>36.</strong> Obviously the n<sup>th</sup> term of the sequence comes from the (n−1)<sup>st</sup> term by adding n<sup>2</sup>; in symbols, a<sub>n−1</sub> + n<sup>2</sup> = $\bigl(\sum _{k=1}^{n-1}k^2\bigr)+n^2=\sum _{k=1}^n k^2=a_n$. Also, the sum of the first square is clearly 1. To solve this recurrence relation, we easily see that the homogeneous solution is a<sub>n</sub> = α, so since the nonhomogeneous term is a second degree polynomial, we need a particular solution of the form a<sub>n</sub> = cn<sup>3</sup> + dn<sup>2</sup> + en. Plugging this into the recurrence relation gives cn<sup>3</sup> + dn<sup>2</sup> + en = c(n − 1)<sup>3</sup> + d(n − 1)<sup>2</sup> + e(n − 1) + n<sup>2</sup>. Expanding and collecting terms, we have (3c − 1)n<sup>2</sup> + (−3c + 2d)n + (c − d + e) = 0, whence c = 1/3, d = 1/2, and e = 1/6. Thus $a_n^{(h)}=\frac13 n^3+\frac12 n^2+\frac16 n$. So the general solution is $a_n=\alpha +\frac13 n^3+\frac12 n^2+\frac16 n$. It is now a simple matter to plug in the initial condition to see that α = 0. Note that we can find a common denominator and write our solution in the familiar form a<sub>n</sub> = n(n + 1)(2n + 1)/6, as was noted in [Table 2](dm-2-4.md#b169) of [Section 2.4](dm-2-4.md) and proved by mathematical induction in [Exercise 3](dm-5-1.md#b259) of [Section 5.1](dm-5-1.md).

> 校注　给出三次多项式的这一行，上标 (h) 应为 (p)。它是非齐次递推关系的特解，相应齐次方程的通解为常数 α。

[原题](dm-8-2.md#b284)

<a id="b52"></a>

<strong>38. a)</strong> The characteristic equation is r<sup>2</sup> − 2r + 2 = 0, whose roots are, by the quadratic formula, $1\pm \sqrt {-1}$, in other words, 1 + i and 1 − i.

[原题](dm-8-2.md#b286)

<a id="b53"></a>

<strong>b)</strong> The general solution is, by part (a), a<sub>n</sub> = α<sub>1</sub>(1 + i)<sup>n</sup> + α<sub>2</sub>(1 − i)<sup>n</sup>. Plugging in the initial conditions gives us 1 = α<sub>1</sub> + α<sub>2</sub> and 2 = (1 + i)α<sub>1</sub> + (1 − i)α<sub>2</sub>. Solving these linear equations tells us that $\alpha _1=\frac12-\frac12 i$ and $\alpha _2=\frac12+\frac12 i$. Therefore the solution is $a_n=(\frac12-\frac12 i)(1+i)^n+(\frac12+\frac12 i)(1-i)^n$.

<a id="b54"></a>

<strong>40.</strong> First we reduce this system to a recurrence relation and initial conditions involving only a<sub>n</sub>. If we subtract the two equations, we obtain a<sub>n</sub> − b<sub>n</sub> = 2a<sub>n−1</sub>, which gives us b<sub>n</sub> = a<sub>n</sub> − 2a<sub>n−1</sub>. We plug this back into the first equation to get a<sub>n</sub> = 3a<sub>n−1</sub> + 2(a<sub>n−1</sub> − 2a<sub>n−2</sub>) = 5a<sub>n−1</sub> − 4a<sub>n−2</sub>, our desired recurrence relation in one variable. Note also that the first of the original equations gives us the necessary second initial condition, namely a<sub>1</sub> = 3a<sub>0</sub> + 2b<sub>0</sub> = 7. We now solve this problem for {a<sub>n</sub>} in the usual way. The roots of the characteristic equation r<sup>2</sup> −5r + 4 = 0 are 1 and 4, and the solution, after solving for the arbitrary constants, is a<sub>n</sub> = −1 + 2 · 4<sup>n</sup>. Finally, we plug this back into the equation b<sub>n</sub> = a<sub>n</sub> − 2a<sub>n−1</sub> to find that b<sub>n</sub> = 1 + 4<sup>n</sup>.

[原题](dm-8-2.md#b290)

<a id="b55"></a>

<strong>42.</strong> We can prove this by induction on n. If n = 1, then the assertion is a<sub>1</sub> = s · f<sub>0</sub> + t · f<sub>1</sub> = s · 0 + t · 1 = t, which is given; and if n = 2, then the assertion is a<sub>2</sub> = s · f<sub>1</sub> + t · f<sub>2</sub> = s · 1 + t · 1 = s + t, which is true, since a<sub>2</sub> = a<sub>1</sub> + a<sub>0</sub> = t + s. Having taken care of the base cases, we assume the inductive hypothesis, that the statement is true for values less than n. Then a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> = (sf<sub>n−2</sub> + tf<sub>n−1</sub>) + (sf<sub>n−3</sub> + tf<sub>n−2</sub>) = s(f<sub>n−2</sub> + f<sub>n−3</sub>) + t(f<sub>n−1</sub> + f<sub>n−2</sub>) = sf<sub>n−1</sub> + tf<sub>n</sub>, as desired.

[原题](dm-8-2.md#b298)

<a id="b56"></a>

<strong>44.</strong> We can compute the first few terms by hand. For n = 1, the matrix is just the number 2, so d<sub>1</sub> = 2. For n = 2, the matrix is $\begin{bmatrix}2&1\\1&2\end{bmatrix}$, and its determinant is clearly d<sub>2</sub> = 4 − 1 = 3. For n = 3 the matrix is

[原题](dm-8-2.md#b300)

<a id="b57"></a>

$$
\begin{bmatrix}2&1&0\\1&2&1\\0&1&2\end{bmatrix},
$$

<a id="b58"></a>

and we get d<sub>3</sub> = 4 after a little arithmetic. For the general case, our matrix is

<a id="b59"></a>

$$
\boldsymbol A_n=\begin{bmatrix}2&1&0&0&\ldots&0\\1&2&1&0&\ldots&0\\0&1&2&1&\ldots&0\\0&0&1&2&\ldots&0\\\vdots&\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&0&\ldots&2\end{bmatrix}.
$$

<a id="b60"></a>

To compute the determinant, we expand along the top row. This gives us a value of 2 times the determinant of the matrix obtained by deleting the first row and first column minus the determinant of the matrix obtained by deleting the first row and second column. The first of these smaller matrices is just <strong>A</strong><sub>n−1</sub>, with determinant d<sub>n−1</sub>. The second of these smaller matrices has just one nonzero entry in its first column, so we expand its determinant along the first column and see that it equals d<sub>n−2</sub>. Therefore our recurrence relation is d<sub>n</sub> = 2d<sub>n−1</sub> − d<sub>n−2</sub>, with initial conditions as computed at the start of this solution. If we compute a few more terms we are led to the conjecture that d<sub>n</sub> = n + 1. If we show that this satisfies the recurrence, then we have proved that it is indeed the solution. And sure enough, n + 1 = 2n − (n − 1). (Of course, we could have also dragged out the machinery of this section to solve the recurrence relation and initial conditions.)

<a id="b61"></a>

<strong>46.</strong> Let a<sub>n</sub> represent the number of goats on the island at the start of the n<sup>th</sup> year.

[原题](dm-8-2.md#b304)

<a id="b62"></a>

<strong>a)</strong> The initial condition is a<sub>1</sub> = 2; we are told that at the beginning of the first year there are two goats. During each subsequent year (year n, with n ≥ 2), the goats who were on the island the year before (year n − 1) double in number, and an extra 100 goats are added in. So a<sub>n</sub> = 2a<sub>n−1</sub> + 100.

<a id="b63"></a>

<strong>b)</strong> The associated homogeneous recurrence relation is a<sub>n</sub> = 2a<sub>n−1</sub>, whose solution is $a_n^{(h)}=\alpha 2^n$. The particular solution is a polynomial of degree 0, namely a constant, a<sub>n</sub> = c. Plugging this into the recurrence relation gives c = 2c + 100, whence c = −100. So the particular solution is $a_n^{(p)}=-100$ and the general solution is a<sub>n</sub> = α2<sup>n</sup> − 100. Plugging in the initial condition and solving for α gives us 2 = 2α − 100, or α = 51. Hence the desired formula is a<sub>n</sub> = 51 · 2<sup>n</sup> − 100. There are 51 · 2<sup>n</sup> − 100 goats on the island at the start of the n<sup>th</sup> year.

<a id="b64"></a>

<strong>c)</strong> We are told that a<sub>1</sub> = 2, but that is not the relevant initial condition. Instead, since the first two years are special (no goats are removed), the relevant initial condition is a<sub>2</sub> = 4. During each subsequent year (year n, with n ≥ 3), the goats who were on the island the year before (year n − 1) double in number, and n goats are removed. So a<sub>n</sub> = 2a<sub>n−1</sub> − n. (We assume that the removal occurs after the doubling has occurred; if we assume that the removal takes place first, then we’d have to write a<sub>n</sub> = 2(a<sub>n−1</sub> − n) = 2a<sub>n−1</sub> − 2n.)

<a id="b65"></a>

<strong>d)</strong> The associated homogeneous recurrence relation is a<sub>n</sub> = 2a<sub>n−1</sub>, whose solution is $a_n^{(h)}=\alpha 2^n$. The particular solution is a polynomial of degree 1, say a<sub>n</sub> = cn + d. Plugging this into the recurrence relation and grouping like terms gives (−c + 1)n + (2c − d) = 0, whence c = 1 and d = 2. So the particular solution is $a_n^{(p)}=n+2$ and the general solution is a<sub>n</sub> = α2<sup>n</sup> + n + 2. Plugging in the initial condition a<sub>2</sub> = 4 and solving for α gives us 4 = 4α + 4, or α = 0. Hence the desired formula is simply a<sub>n</sub> = n + 2 for all n ≥ 2 (and a<sub>1</sub> = 2). There are n + 2 goats on the island at the start of the n<sup>th</sup> year, for all n ≥ 2.

<a id="b66"></a>

<strong>48. a)</strong> This is just a matter of keeping track of what all the symbols mean. First note that Q(n + 1) = Q(n)f(n)/g(n + 1). Now the left-hand side of the desired equation is b<sub>n</sub> = g(n + 1)Q(n + 1)a<sub>n</sub> = Q(n)f(n)a<sub>n</sub>. The right-hand side is b<sub>n−1</sub> + Q(n)h(n) = g(n)Q(n)a<sub>n−1</sub> + Q(n)h(n) = Q(n)(g(n)a<sub>n−1</sub> + h(n)). That the two sides are the same now follows from the original recurrence relation, f(n)a<sub>n</sub> = g(n)a<sub>n−1</sub> + h(n). Note that the initial condition for {b<sub>n</sub>} is b<sub>0</sub> = g(1)Q(1)a<sub>0</sub> = g(1)(1/g(1))a<sub>0</sub> = a<sub>0</sub> = C, since it is conventional to view an empty product as the number 1.

[原题](dm-8-2.md#b313)

<a id="b67"></a>

<strong>b)</strong> Since {b<sub>n</sub>} satisfies the trivial recurrence relation shown in part (a), we see immediately that

<a id="b68"></a>

$$
\begin{aligned}b_n&=Q(n)h(n)+b_{n-1}=Q(n)h(n)+Q(n-1)h(n-1)+b_{n-2}=\cdots\\&=\sum_{i=1}^n Q(i)h(i)+b_0=\sum_{i=1}^n Q(i)h(i)+C.\end{aligned}
$$

<a id="b69"></a>

The value of a<sub>n</sub> follows from the definition of b<sub>n</sub> given in part (a).

<a id="b70"></a>

<strong>50. a)</strong> We can show this by proving that nC<sub>n</sub> −(n + 1)C<sub>n−1</sub> = 2n, so let us calculate, using the given recurrence:

[原题](dm-8-2.md#b322)

<a id="b71"></a>

$$
\begin{aligned}nC_n-(n+1)C_{n-1}&=nC_n-(n-1)C_{n-1}-2C_{n-1}\\&=n^2+n+2\sum_{k=0}^{n-1}C_k-(n-1)\left(n+\frac2{n-1}\sum_{k=0}^{n-2}C_k\right)-2C_{n-1}\\&=n^2+n+2\sum_{k=0}^{n-2}C_k+2C_{n-1}-n^2+n-2\sum_{k=0}^{n-2}C_k-2C_{n-1}=2n.\end{aligned}
$$

<a id="b72"></a>

<strong>b)</strong> We use the formula given in Exercise 48. Note first that f(n) = n, g(n) = n + 1, and h(n) = 2n. Thus $Q(n)=\frac{(n-1)!}{(n+1)!}=\frac1{n(n+1)}$. Plugging this into the formula gives

<a id="b73"></a>

$$
\frac{0+\sum_{i=1}^n\dfrac{2i}{i(i+1)}}{(n+2)\cdot\dfrac1{(n+1)(n+2)}}=2(n+1)\sum_{i=1}^n\frac1{i+1}.
$$

<a id="b74"></a>

There is no nice closed form way to write this sum (the harmonic series), but we can check that both this formula and the recurrence yield the same values of C<sub>n</sub> for small n (namely, C<sub>1</sub> = 2, C<sub>2</sub> = 5, C<sub>3</sub> = 26/3, and so on).

<a id="b75"></a>

<strong>52.</strong> A proof of this theorem can be found in textbooks such as <em>Discrete Mathematics with Applications</em> by H. E. Mattson, Jr. (Wiley, 1993), [Chapter 11](dm-11-intro.md).

[原题](dm-8-2.md#b328)
