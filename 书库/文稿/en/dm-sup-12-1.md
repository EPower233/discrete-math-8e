# 12.1 Boolean Functions

原版第 1–4 页 · [中文](../zh/dm-sup-12-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> Since x · 1 = x, the only solution is x = 0.

[原题](dm-12-1.md#b101)

<a id="b1"></a>

<strong>b)</strong> Since 0 + 0 = 0 and 1 + 1 = 1, the only solution is x = 0.

<a id="b2"></a>

<strong>c)</strong> Since this equation holds for all x, there are two solutions, x = 0 and x = 1.

<a id="b3"></a>

<strong>d)</strong> Since either x or x̅ must be 0, no matter what x is, there are no solutions.

<a id="b4"></a>

<strong>4. a)</strong> We compute (1̅ · 0̅) + (1 · 0̅) = (0 · 1) + (1 · 1) = 0 + 1 = 1.

[原题](dm-12-1.md#b108)

<a id="b5"></a>

<strong>b)</strong> Following the instructions, we have (¬<strong>T</strong> ∧ ¬<strong>F</strong>) ∨ (<strong>T</strong> ∧ ¬<strong>F</strong>) ≡ <strong>T</strong>.

<a id="b6"></a>

<strong>6.</strong> In each case, we compute the various components of the final expression and put them together as indicated. For part (a) we have simply

[原题](dm-12-1.md#b115)

<a id="b7"></a>

| x | y | z | z̅ |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 |
| 0 | 0 | 1 | 0 |
| 0 | 0 | 0 | 1 |

<a id="b8"></a>

For part (b) we have

<a id="b9"></a>

| x | y | z | x̅ | x̅ y | y̅ | y̅ z | x̅ y + y̅ z |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | 1 | 0 | 1 | 1 | 1 |
| 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 |

<a id="b10"></a>

For part (c) we have

<a id="b11"></a>

| x | y | z | y̅ | x y̅ z | xyz | $\overline{xyz}$ | $x\overline y z+\overline{xyz}$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |
| 0 | 0 | 0 | 1 | 0 | 0 | 1 | 1 |

<a id="b12"></a>

For part (d) we have

<a id="b13"></a>

| x | y | z | x̅ | y̅ | z̅ | xz | x̅ z̅ | xz + x̅ z̅ | y̅(xz + x̅ z̅) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 | 1 | 1 | 0 | 1 | 1 | 1 |

<a id="b14"></a>

<strong>8.</strong> In each case, we note from our solution to Exercise 6 which vertices need to be blackened in the cube, as in Figure 1.

[原题](dm-12-1.md#b121)

<a id="b15"></a>

![Diagram · 12.1 Boolean Functions · p. 2](../../assets/dm-sup/16-002-002.svg)

<a id="b16"></a>

![Diagram · 12.1 Boolean Functions · p. 2](../../assets/dm-sup/16-002-003.svg)

<a id="b17"></a>

<strong>10.</strong> There are $2^{2^n}$ different Boolean functions of degree n, so the answer is $2^{2^7}=2^{128}\approx 3.4\times 10^{38}$.

[原题](dm-12-1.md#b123)

<a id="b18"></a>

<strong>12.</strong> The only way for the sum to have the value 1 is for one of the summands to have the value 1, since 0+0+0 = 0. Each summand is 1 if and only if the two variables in the product making up that summand are both 1. The conclusion follows.

[原题](dm-12-1.md#b125)

<a id="b19"></a>

<strong>14.</strong> If x = 0, then $\overline{\overline{x}}=\overline{\overline{0}}=\overline{1}=0=x$. We obtain $\overline{\overline{1}}=1$ by a similar calculation. The relevant table, exhibiting this calculation, has only two rows.

[原题](dm-12-1.md#b128)

<a id="b20"></a>

<strong>16.</strong> We just plug in x = 0 and x = 1 and see that the equations hold in each case. The relevant tables, exhibiting these calculations, have only two rows.

[原题](dm-12-1.md#b130)

<a id="b21"></a>

<strong>18.</strong> We can make a table to list the four possible combinations of values for x and y in each case, and check that x + y = y + x and xy = yx. Alternatively, we simply note that x + y = 0 if and only if x = y = 0, and xy = 1 if and only if x = y = 1, and these statement are symmetric in the variables x and y.

[原题](dm-12-1.md#b132)

<a id="b22"></a>

<strong>20.</strong> We can make a table to list all the possibilities, but instead let us argue more directly. The left-hand side of this equation is 1 precisely when either x = 1 or both y and z are 1. In the former case, both x + y and x + z are 1, so their product is 1, and in the latter case both x + y and x + z are 1, so again their product is 1. Conversely, the left-hand side is 0 when x = 0 and at least one of y and z is 0. In this case, at least one of x + y and x + z is 0, so their product is 0.

[原题](dm-12-1.md#b134)

<a id="b23"></a>

<strong>22.</strong> The unit property states that x + x̅ = 1. There are only two things to check: 0 + 0̅ = 0 + 1 = 1 and 1 + 1̅ = 1 + 0 = 1. The relevant table, exhibiting this calculation, has only two rows.

[原题](dm-12-1.md#b136)

<a id="b24"></a>

<strong>24. a)</strong> Since 0 ⊕ 0 = 0 and 1 ⊕ 0 = 1, this expression simplifies to x.

[原题](dm-12-1.md#b139)

<a id="b25"></a>

<strong>b)</strong> Since 0 ⊕ 1 = 1 and 1 ⊕ 1 = 0, this expression simplifies to x̅.

<a id="b26"></a>

<strong>c)</strong> Looking at the definition, we see that x ⊕ x = 0 for all x.

<a id="b27"></a>

<strong>d)</strong> This is similar to part (c); this time the expression always equals 1.

<a id="b28"></a>

<strong>26.</strong> A glance at the definition shows that x ⊕ y = y ⊕ x for all four possibilities for x and y.

[原题](dm-12-1.md#b147)

<a id="b29"></a>

<strong>28.</strong> In each case we simply change each 0 to a 1 and vice versa, and change all the sums to products and vice versa.

[原题](dm-12-1.md#b152)

<a id="b30"></a>

<strong>a)</strong>

$$
xy
$$

<strong>b)</strong>

$$
\bar{x} + \bar{y}
$$

<strong>c)</strong>

$$
(x + y + z)(\bar{x} + \bar{y} + \bar{z})
$$

<strong>d)</strong>

$$
(x + \bar{z})(x + 1)(\bar{x} + 0)
$$

<a id="b31"></a>

<strong>30.</strong> By Exercise 29, what we are asked to show is equivalent to the statement that for all values of x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>n</sub>, we have $\overline{F(\overline x_1,\ldots,\overline x_n)}=\overline{G(\overline x_1,\ldots,\overline x_n)}$. Now this is clearly equivalent to F(x̅<sub>1</sub>, . . . , x̅<sub>n</sub>) = G(x̅<sub>1</sub>, . . . , x̅<sub>n</sub>). But the value of the n-tuple (x̅<sub>1</sub>, . . . , x̅<sub>n</sub>) ranges over all n-tuples of 0’s and 1’s as the value of (x<sub>1</sub>, . . . , x<sub>n</sub>) ranges over all n-tuples of 0’s and 1’s (albeit in a different order). Since we are given that F = G, the desired conclusion follows.

[原题](dm-12-1.md#b159)

<a id="b32"></a>

<strong>32.</strong> Suppose that you specify F(0, 0, 0). Then the equations determine F(0̅, 0̅, 0) = F(1, 1, 0) and F(0̅, 0, 0̅) = F(1, 0, 1). It also therefore determines F(1̅, 1, 0̅) = F(0, 1, 1), but nothing else. If we now also specify F(1, 1, 1) (and there are no restrictions imposed so far), then the equations tell us, in a similar way, what F(0, 0, 1), F(0, 1, 0), and F(1, 0, 0) are. This completes the definition of F. Since we had two choices in specifying F(0, 0, 0) and two choices in specifying F(1, 1, 1), the answer is 2 · 2 = 4.

[原题](dm-12-1.md#b161)

<a id="b33"></a>

<strong>34.</strong> We need to replace each 0 by <strong>F</strong>, 1 by <strong>T</strong>, + by ∨, · (or Boolean product implied by juxtaposition) by ∧, and ‾ by ¬. We also replace x by p and y by q so that the variables look like they represent propositions, and we replace the equals sign by the logical equivalence symbol. We also add parentheses for clarification. Thus for the first absorption law in Table 5, x + xy = x becomes p ∨ (p ∧ q) ≡ p, which is the first absorption law in [Table 6](dm-1-3.md#b30) of [Section 1.3](dm-1-3.md). Dually, x(x + y) = x becomes p ∧ (p ∨ q) ≡ p for the other absorption law.

[原题](dm-12-1.md#b163)

<a id="b34"></a>

<strong>36.</strong> To prove that the complement of x is unique, we suppose that y is a complement (i.e., x∨y = 1 and x∧y = 0) and play with the symbols (using the axioms in Definition 1) until we have y = x̅. The reason for each step in this proof is just one (or more) of these axioms.

[原题](dm-12-1.md#b166)

<a id="b35"></a>

$$
y = y \land 1 = y \land (x \lor \bar{x})
$$



$$
= (y \land x) \lor (y \land \bar{x})
$$



$$
= (x \land y) \lor (y \land \bar{x})
$$



$$
= 0 \lor (y \land \bar{x})
$$



$$
= y \land \bar{x}
$$



$$
= (y \land \bar{x}) \lor 0
$$



$$
= (y \land \bar{x}) \lor (x \land \bar{x})
$$



$$
= (\bar{x} \land y) \lor (\bar{x} \land x)
$$



$$
= \bar{x} \land (y \lor x)
$$



$$
= \bar{x} \land (x \lor y)
$$



$$
= \bar{x} \land 1 = \bar{x}
$$

<a id="b36"></a>

<strong>38.</strong> This follows from Exercise 36, where we showed that the complement of an element z is that unique element y such that z ∨ y = 1 and z ∧ y = 0. For this exercise, we just need to show that y = x fits this definition if we choose z = x̅. In other words, this will show that x is the complement of x̅. But plugging into our equations we have simply x̅ ∨ x = 1 and x̅ ∧ x = 0, which follow from the axioms (including commutativity).

[原题](dm-12-1.md#b168)

<a id="b37"></a>

<strong>40.</strong> We start with the left-hand side and try to obtain the right-hand side. We freely use the axioms from Definition 1 as well as the result in Exercise 35. For the first identity,

[原题](dm-12-1.md#b170)

<a id="b38"></a>

$$
x \land (y \lor (x \land z)) = (x \land y) \lor (x \land x \land z)
$$



$$
= (x \land y) \lor (x \land z).
$$

<a id="b39"></a>

The second proof is dual (interchange the roles of ∧ and ∨).

<a id="b40"></a>

<strong>42.</strong> Since all the axioms come in dual pairs, any proof of an identity can be transformed into a proof of the dual identity by interchanging ∨ with ∧ and interchanging 0 with 1. Hence if an identity is valid, so is its dual.

[原题](dm-12-1.md#b172)
