# 12.2 Representing Boolean Functions

原版第 4–5 页 · [中文](../zh/dm-sup-12-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> We can rewrite this as F(x, y) = x̅ · 1 + y̅ · 1 = x̅(y + y̅) + y(x + x̅). Expanding and using the commutative and idempotent laws, this simplifies to x̅ y + x̅ y̅ + x y.

[原题](dm-12-2.md#b44)

<a id="b1"></a>

<strong>b)</strong> This is already in sum-of-products form.

<a id="b2"></a>

<strong>c)</strong> We need to write the sum of all products; the answer is x y + x y̅ + x̅ y + x̅ y̅.

<a id="b3"></a>

<strong>d)</strong> As in part (a), we have F(x, y) = 1 · y̅ = (x + x̅)y = x y + x̅ y.

<a id="b4"></a>

<strong>4. a)</strong> We need to write all the terms that have x̅ in them. Thus the answer is x̅ y z + x̅ y z̅ + x̅ y̅ z + x̅ y̅ z̅.

[原题](dm-12-2.md#b54)

<a id="b5"></a>

<strong>b)</strong> We need to write all the terms that include either x̅ or y̅. Thus the answer is x y̅ z + x y̅ z̅ + x̅ y z + x̅ y z̅ + x̅ y̅ z + x̅ y̅ z̅.

<a id="b6"></a>

<strong>c)</strong> We need to include all the terms that have both x̅ and y̅. Thus the answer is x̅ y̅ z + x̅ y̅ z̅.

<a id="b7"></a>

<strong>d)</strong> We need to include all the terms that have at least one of x̅, y̅, and z̅. This is all the terms except x y z, so the answer is x y z̅ + x y̅ z + x y̅ z̅ + x̅ y z + x̅ y z̅ + x̅ y̅ z + x̅ y̅ z̅.

<a id="b8"></a>

<strong>6.</strong> We need to include all terms that have three or more of the variables in their uncomplemented form. This will give us a total of 1 + 5 + 10 = 16 terms. The answer is

[原题](dm-12-2.md#b60)

<a id="b9"></a>

x<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x̅<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x̅<sub>4</sub> x<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x̅<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x<sub>1</sub> x̅<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x̅<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x<sub>5</sub><br>+ x<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x̅<sub>4</sub> x̅<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x̅<sub>3</sub> x<sub>4</sub> x̅<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x̅<sub>3</sub> x̅<sub>4</sub> x<sub>5</sub> + x<sub>1</sub> x̅<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x̅<sub>5</sub> + x<sub>1</sub> x̅<sub>2</sub> x<sub>3</sub> x̅<sub>4</sub> x<sub>5</sub><br>+ x<sub>1</sub> x̅<sub>2</sub> x̅<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x̅<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x̅<sub>5</sub> + x̅<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x̅<sub>4</sub> x<sub>5</sub> + x̅<sub>1</sub> x<sub>2</sub> x̅<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x̅<sub>1</sub> x̅<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x<sub>5</sub> .

<a id="b10"></a>

<strong>8.</strong> We follow the hint and form the product (x̅ + y̅ + z)(x + y + z)(x + y̅ + z). It will have the value 0 as long as one of the factors has the value 0.

[原题](dm-12-2.md#b66)

<a id="b11"></a>

<strong>10.</strong> We follow the hint and include one maxterm in this product for each combination of variables for which the function has the value 0 (see Exercise 9). Since a product is 0 if and only if at least one of the factors is 0, this sum has the desired value.

[原题](dm-12-2.md#b68)

<a id="b12"></a>

<strong>12.</strong> We need to use De Morgan’s law to replace each occurrence of s + t by $\overline{(\overline{s}\,\overline{t})}$, simplifying by use of the double complement law if possible.

[原题](dm-12-2.md#b70)

<a id="b13"></a>

<strong>a)</strong> $(x+y)+z=\overline{(\overline{(x+y)}\,\overline{z})}=\overline{(\overline{x}\,\overline{y}\,\overline{z})}$ <strong>b)</strong> $x+\overline{y}(\overline{x}+z)=\overline{(\overline{x}\,\overline{(\overline{y}(\overline{x}+z))})}=\overline{(\overline{x}\,\overline{(\overline{y}\,\overline{(x\overline{z})})})}$

<a id="b14"></a>

<strong>c)</strong> In this case we can just apply De Morgan’s law directly, to obtain $\overline{x}\,\overline{\overline{y}}=\overline{x}y$.

<a id="b15"></a>

<strong>d)</strong> The second factor is changed in a manner similar to part (a). Thus the answer is $\overline{x}\,\overline{(\overline{x}yz)}$.

<a id="b16"></a>

<strong>14. a)</strong> We use the definition of |. If x = 1, then x | x = 0; and if x = 0, then x | x = 1. These are precisely the corresponding values of x̅.

[原题](dm-12-2.md#b76)

<a id="b17"></a>

<strong>b)</strong> We can construct a table to look at all four cases, as follows. Since the fourth and fifth columns are equal, the expressions are equivalent.

<a id="b18"></a>

| x | y | x \| y | (x \| y) \| (x \| y) | xy |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 |

<a id="b19"></a>

<strong>c)</strong> We can construct a table to look at all four cases, as follows. Since the fifth and sixth columns are equal, the expressions are equivalent.

<a id="b20"></a>

| x | y | x \| x | y \| y | (x \| x) \| (y \| y) | x + y |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 0 | 1 | 1 | 0 | 0 |

<a id="b21"></a>

<strong>16.</strong> Since we already know that complementation, sum and product together are functionally complete, and since Exercise 15 tells us how to write all of these operations totally in terms of ↓, we can write every Boolean function totally in terms of ↓.

[原题](dm-12-2.md#b84)

<a id="b22"></a>

<strong>18.</strong> We use the results of Exercise 15.

[原题](dm-12-2.md#b86)

<a id="b23"></a>

<strong>a)</strong> (x + y) + z = ((x + y) ↓ z) ↓ ((x + y) ↓ z) = (((x ↓ y) ↓ (x ↓ y)) ↓ z) ↓ (((x ↓ y) ↓ (x ↓ y)) ↓ z)

<a id="b24"></a>

<strong>b)</strong> (x + z)y = ((x + z) ↓ (x + z)) ↓ (y ↓ y) = (((x ↓ z) ↓ (x ↓ z)) ↓ ((x ↓ z) ↓ (x ↓ z))) ↓ (y ↓ y)

<a id="b25"></a>

<strong>c)</strong> This is already in the desired form, since it has no operators.

<a id="b26"></a>

<strong>d)</strong> xy̅ = (x ↓ x) ↓ (y̅ ↓ y̅) = (x ↓ x) ↓ ((y ↓ y) ↓ (y ↓ y))

<a id="b27"></a>

<strong>20.</strong> We assume here that the constants 0 and 1 cannot be used (the answers to parts (a) and (c) are different if constants are allowed).

[原题](dm-12-2.md#b88)

<a id="b28"></a>

<strong>a)</strong> Note that 0 + 0 = 0 ⊕ 0 = 0. This means that every function that uses only these two operations must have the value 0 when the inputs are all 0. Therefore using only these two operations, we cannot construct the Boolean function that is 1 for all inputs.

<a id="b29"></a>

<strong>b)</strong> This set is not functionally complete. Note first that $\overline{(x\oplus y)}=\overline{x}\oplus y$. Thus every expression involving these two operations and x and y can be reduced to an <em>XOR</em> of the literals x, x̅, y, and y̅. Note that ⊕ is commutative and associative, so that we can rearrange such expressions to group things conveniently. Also, since x⊕x = 0, x⊕x̅ = 1, x⊕1 = x̅ and x⊕0 = x, and similarly for y (see [Exercise 24](dm-12-1.md#b139) in [Section 12.1](dm-12-1.md)), we can reduce all such expressions to one of the expressions 0, 1, x, y, x̅, y̅, x⊕y, x⊕y̅, x̅⊕y, or x̅⊕y̅. Since none of these has the same table of values as x + y, we conclude that the set is not functionally complete.

<a id="b30"></a>

<strong>c)</strong> This is similar to part (a). This time we note that 0 · 0 = 0 ⊕ 0 = 0. Again this means that every function that uses only these two operations must have the value 0 when the inputs are all 0. Therefore using only these two operations, we cannot construct the Boolean function that is 1 for all inputs.
