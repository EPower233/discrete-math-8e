# 2.6 Matrices

原版第 26–28 页 · [中文](../zh/dm-sup-2-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We just add entry by entry.

[原题](dm-2-6.md#b92)

<a id="b1"></a>

<strong>a)</strong>

$$
\begin{bmatrix}0&3&9\\1&4&-1\\2&-5&-3\end{bmatrix}
$$

<a id="b2"></a>

<strong>b)</strong>

$$
\begin{bmatrix}-4&9&2&10\\-4&-5&4&0\end{bmatrix}
$$

<a id="b3"></a>

<strong>4.</strong> To multiply matrices <strong>A</strong> and <strong>B</strong>, we compute the (i, j)<sup>th</sup> entry of the product <strong>AB</strong> by adding all the products of elements from the i<sup>th</sup> row of <strong>A</strong> with the corresponding element in the j<sup>th</sup> column of <strong>B</strong>, that is $\sum _{k=1}^n a_{ik}b_{kj}$. This can only be done, of course, when the number of columns of <strong>A</strong> equals the number of rows of <strong>B</strong> (called n in the formula shown here).

[原题](dm-2-6.md#b99)

<a id="b4"></a>

<strong>a)</strong>

$$
\begin{bmatrix}-1&1&0\\0&1&-1\\1&-2&1\end{bmatrix}
$$

<a id="b5"></a>

<strong>b)</strong>

$$
\begin{bmatrix}4&-1&-7&6\\-7&-5&8&5\\4&0&7&3\end{bmatrix}
$$

<a id="b6"></a>

<strong>c)</strong>

$$
\begin{bmatrix}2&0&-3&-4&-1\\24&-7&20&29&2\\-10&4&-17&-24&-3\end{bmatrix}
$$

<a id="b7"></a>

<strong>6.</strong> First note that <strong>A</strong> must be a 3×3 matrix in order for the sizes to work out as shown. If we name the elements of <strong>A</strong> in the usual way as \[a<sub>ij</sub>\], then the given equation is really nine equations in the nine unknowns a<sub>ij</sub>, obtained simply by writing down what the matrix multiplication on the left means:

[原题](dm-2-6.md#b106)

<a id="b8"></a>

$$
1 \cdot a_{11} + 3 \cdot a_{21} + 2 \cdot a_{31} = 7
$$



$$
1 \cdot a_{12} + 3 \cdot a_{22} + 2 \cdot a_{32} = 1
$$



$$
1 \cdot a_{13} + 3 \cdot a_{23} + 2 \cdot a_{33} = 3
$$



$$
2 \cdot a_{11} + 1 \cdot a_{21} + 1 \cdot a_{31} = 1
$$



$$
2 \cdot a_{12} + 1 \cdot a_{22} + 1 \cdot a_{32} = 0
$$



$$
2 \cdot a_{13} + 1 \cdot a_{23} + 1 \cdot a_{33} = 3
$$



$$
4 \cdot a_{11} + 0 \cdot a_{21} + 3 \cdot a_{31} = -1
$$



$$
4 \cdot a_{12} + 0 \cdot a_{22} + 3 \cdot a_{32} = -3
$$



$$
4 \cdot a_{13} + 0 \cdot a_{23} + 3 \cdot a_{33} = 7
$$

<a id="b9"></a>

This is really not as bad as it looks, since each variable only appears in three equations. For example, the first, fourth, and seventh equations are a system of three equations in the three variables a<sub>11</sub>, a<sub>21</sub>, and a<sub>31</sub>. We can solve them using standard algebraic techniques to obtain a<sub>11</sub> = −1, a<sub>21</sub> = 2 and a<sub>31</sub> = 1. By similar reasoning we also obtain a<sub>12</sub> = 0, a<sub>22</sub> = 1 and a<sub>32</sub> = −1; and a<sub>13</sub> = 1, a<sub>23</sub> = 0 and a<sub>33</sub> = 1. Thus our answer is

<a id="b10"></a>

$$
\boldsymbol{A}=\begin{bmatrix}-1&0&1\\2&1&0\\1&-1&1\end{bmatrix}.
$$

<a id="b11"></a>

As a check we can carry out the matrix multiplication and verify that we obtain the given right-hand side.

<a id="b12"></a>

<strong>8.</strong> Since the entries of <strong>A</strong> + <strong>B</strong> are a<sub>ij</sub> + b<sub>ij</sub> and the entries of <strong>B</strong> + <strong>A</strong> are b<sub>ij</sub> + a<sub>ij</sub>, that <strong>A</strong> + <strong>B</strong> = <strong>B</strong> + <strong>A</strong> follows from the commutativity of addition of real numbers.

[原题](dm-2-6.md#b109)

<a id="b13"></a>

<strong>10. a)</strong> This product is a 3 × 5 matrix.

[原题](dm-2-6.md#b111)

<a id="b14"></a>

<strong>b)</strong> This is not defined since the number of columns of <strong>B</strong> does not equal the number of rows of <strong>A</strong>.

<a id="b15"></a>

<strong>c)</strong> This product is a 3 × 4 matrix.

<a id="b16"></a>

<strong>d)</strong> This is not defined since the number of columns of <strong>C</strong> does not equal the number of rows of <strong>A</strong>.

<a id="b17"></a>

<strong>e)</strong> This is not defined since the number of columns of <strong>B</strong> does not equal the number of rows of <strong>C</strong>.

<a id="b18"></a>

<strong>f)</strong> This product is a 4 × 5 matrix.

<a id="b19"></a>

<strong>12.</strong> We use the definition of matrix addition and multiplication. All summations here are from 1 to k.

[原题](dm-2-6.md#b119)

<a id="b20"></a>

<strong>a)</strong>

$$
{(\boldsymbol{A}+\boldsymbol{B})\boldsymbol{C}} {=[\sum (a_{iq}+b_{iq})c_{qj}]} {=[\sum a_{iq}c_{qj}} {+\sum b_{iq}c_{qj}]} {=\boldsymbol{A}\boldsymbol{C}+\boldsymbol{B}\boldsymbol{C}}
$$

<a id="b21"></a>

<strong>b)</strong>

$$
{\boldsymbol{C}(\boldsymbol{A}+\boldsymbol{B})} {=[\sum c_{iq}(a_{qj}+b_{qj})]} {=[\sum c_{iq}a_{qj}} {+\sum c_{iq}b_{qj}]} {=\boldsymbol{C}\boldsymbol{A}+\boldsymbol{C}\boldsymbol{B}}
$$

<a id="b22"></a>

<strong>14.</strong> Let <strong>A</strong> and <strong>B</strong> be two diagonal n × n matrices. Let <strong>C</strong> = \[c<sub>ij</sub>\] be the product <strong>AB</strong>. From the definition of matrix multiplication, $c_{ij}=\sum a_{iq}b_{qj}$. Now all the terms a<sub>iq</sub> in this expression are 0 except for q = i, so c<sub>ij</sub> = a<sub>ii</sub>b<sub>ij</sub>. But b<sub>ij</sub> = 0 unless i = j, so the only nonzero entries of <strong>C</strong> are the diagonal entries c<sub>ii</sub> = a<sub>ii</sub>b<sub>ii</sub>.

[原题](dm-2-6.md#b123)

<a id="b23"></a>

<strong>16.</strong> The (i, j)<sup>th</sup> entry of (<strong>A</strong><sup>t</sup>)<sup>t</sup> is the (j, i)<sup>th</sup> entry of <strong>A</strong><sup>t</sup>, which is the (i, j)<sup>th</sup> entry of <strong>A</strong>.

[原题](dm-2-6.md#b127)

<a id="b24"></a>

<strong>18.</strong> We need to multiply these two matrices together in both directions and check that both products are <strong>I</strong><sub>3</sub>. Indeed, they are.

[原题](dm-2-6.md#b132)

<a id="b25"></a>

<strong>20. a)</strong> Using Exercise 19, noting that ad − bc = −5, we write down the inverse immediately:

[原题](dm-2-6.md#b140)

<a id="b26"></a>

$$
\begin{bmatrix}-\frac{3}{5}&\frac{2}{5}\\\frac{1}{5}&\frac{1}{5}\end{bmatrix}.
$$

<a id="b27"></a>

<strong>b)</strong> We multiply to obtain ${\boldsymbol{A}}^{2}=\begin{bmatrix}3&4\\2&11\end{bmatrix}$ and then ${\boldsymbol{A}}^{3}=\begin{bmatrix}1&18\\9&37\end{bmatrix}$.

<a id="b28"></a>

<strong>c)</strong> We multiply to obtain $(\boldsymbol{A}^{-1})^2=\begin{bmatrix}11/25&-4/25\\-2/25&3/25\end{bmatrix}$ and then $(\boldsymbol{A}^{-1})^3=\begin{bmatrix}-37/125&18/125\\9/125&-1/125\end{bmatrix}$.

<a id="b29"></a>

<strong>d)</strong> Applying the method of Exercise 19 for obtaining inverses to the answer in part (b), we obtain the answer in part (c). Therefore (<strong>A</strong><sup>3</sup>)<sup>−1</sup> = (<strong>A</strong><sup>−1</sup>)<sup>3</sup>.

<a id="b30"></a>

<strong>22.</strong> A matrix is symmetric if and only if it equals its transpose. So let us compute the transpose of <strong>AA</strong><sup>t</sup> and see if we get this matrix back. Using Exercise 17b and then Exercise 16, we have $(\boldsymbol{A}\boldsymbol{A}^t)^t=\bigl((\boldsymbol{A}^t)^t\bigr)\boldsymbol{A}^t=\boldsymbol{A}\boldsymbol{A}^t$, as desired.

[原题](dm-2-6.md#b147)

<a id="b31"></a>

<strong>24. a)</strong> We simply note that under the given definitions of <strong>A</strong>, <strong>X</strong>, and <strong>B</strong>, the definition of matrix multiplication is exactly the system of equations shown.

[原题](dm-2-6.md#b149)

<a id="b32"></a>

<strong>b)</strong> The given system is the matrix equation <strong>AX</strong> = <strong>B</strong>. If <strong>A</strong> is invertible with inverse <strong>A</strong><sup>−1</sup>, then we can multiply both sides of this equation by <strong>A</strong><sup>−1</sup> to obtain <strong>A</strong><sup>−1</sup><strong>AX</strong> = <strong>A</strong><sup>−1</sup><strong>B</strong>. The left-hand side simplifies to <strong>IX</strong>, however, by the definition of inverse, and this is simply <strong>X</strong>. Thus the given system is equivalent to the system <strong>X</strong> = <strong>A</strong><sup>−1</sup><strong>B</strong>, which obviously tells us exactly what <strong>X</strong> is (and therefore what all the values x<sub>i</sub> are).

<a id="b33"></a>

<strong>26.</strong> We follow the definitions.

[原题](dm-2-6.md#b158)

<a id="b34"></a>

<strong>a)</strong>

$$
\begin{bmatrix}1&1\\1&1\end{bmatrix}
$$

<a id="b35"></a>

<strong>b)</strong>

$$
\begin{bmatrix}0&1\\0&0\end{bmatrix}
$$

<a id="b36"></a>

<strong>c)</strong>

$$
\begin{bmatrix}1&1\\1&0\end{bmatrix}
$$

<a id="b37"></a>

<strong>28.</strong> We follow the definition and obtain $\begin{bmatrix}1&0\\1&1\\1&1\end{bmatrix}$.

[原题](dm-2-6.md#b170)

<a id="b38"></a>

<strong>30. a)</strong>

$$
\mathbf{A} \lor \mathbf{A} = [a_{ij} \lor a_{ij}] = [a_{ij}] = \mathbf{A}
$$

<strong>b)</strong>

$$
\mathbf{A} \land \mathbf{A} = [a_{ij} \land a_{ij}] = [a_{ij}] = \mathbf{A}
$$

[原题](dm-2-6.md#b178)

<a id="b39"></a>

<strong>32. a)</strong>

$$
(\mathbf{A} \lor \mathbf{B}) \lor \mathbf{C} = [(a_{ij} \lor b_{ij}) \lor c_{ij}] = [a_{ij} \lor (b_{ij} \lor c_{ij})] = \mathbf{A} \lor (\mathbf{B} \lor \mathbf{C})
$$

[原题](dm-2-6.md#b184)

<a id="b40"></a>

<strong>b)</strong> This is identical to part (a), with ∧ replacing ∨.

<a id="b41"></a>

<strong>34.</strong> Since the i<sup>th</sup> row of <strong>I</strong> consists of all 0’s except for a 1 in the (i, i)<sup>th</sup> position, we have <strong>I</strong> ⊙ <strong>A</strong> = \[(0 ∧ a<sub>1j</sub>) ∨ · · · ∨ (1 ∧ a<sub>ij</sub>) ∨ · · · ∨ (0 ∧ a<sub>nj</sub>)\] = \[a<sub>ij</sub>\] = <strong>A</strong>. Similarly, since the j<sup>th</sup> column of <strong>I</strong> consists of all 0’s except for a 1 in the (j, j)<sup>th</sup> position, we have <strong>A</strong> ⊙ <strong>I</strong> = \[(a<sub>i1</sub> ∧ 0) ∨ · · · ∨ (a<sub>ij</sub> ∧ 1) ∨ · · · ∨ (a<sub>in</sub> ∧ 0)\] = \[a<sub>ij</sub>\] = <strong>A</strong>.

[原题](dm-2-6.md#b190)
