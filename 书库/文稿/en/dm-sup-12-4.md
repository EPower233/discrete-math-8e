# 12.4 Minimization of Circuits

原版第 9–14 页 · [中文](../zh/dm-sup-12-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We just write down the minterms for which there is a 1 in the corresponding box, and join them with +.

[原题](dm-12-4.md#b124)

<a id="b1"></a>

<strong>a)</strong>

$$
x y + \bar{x} y + \bar{x} \bar{y}
$$

<strong>b)</strong>

$$
x y + x \bar{y}
$$

<strong>c)</strong>

$$
x y + x \bar{y} + \bar{x} y + \bar{x} \bar{y}
$$

<a id="b2"></a>

<strong>4. a)</strong> The K-map is shown here. The two 1’s combine into the larger block representing the expression x̅. Therefore the answer is x̅.

[原题](dm-12-4.md#b130)

<a id="b3"></a>

|   | $y$ | $\overline{y}$ |
| --- | --- | --- |
| $x$ |   |   |
| $\overline{x}$ | 1 | 1 |

<a id="b4"></a>

<strong>b)</strong> The K-map is as shown here. The two 1’s combine into the larger block representing the expression x. Therefore the answer is x.

<a id="b5"></a>

|   | $y$ | $\overline{y}$ |
| --- | --- | --- |
| $x$ | 1 | 1 |
| $\overline{x}$ |   |   |

<a id="b6"></a>

<strong>c)</strong> All four 1’s combine to form the larger block which represents the term 1; this is the answer.

<a id="b7"></a>

|   | $y$ | $\overline{y}$ |
| --- | --- | --- |
| $x$ | 1 | 1 |
| $\overline{x}$ | 1 | 1 |

<a id="b8"></a>

<strong>6. a)</strong> The function is already presented in its sum-of-products form, so we easily draw the following K-map.

[原题](dm-12-4.md#b136)

<a id="b9"></a>

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ | 1 |   |   |   |
| $\overline{x}$ | 1 |   |   |   |

<a id="b10"></a>

The grouping shown here tells us that the simplest Boolean expression is just y z. Therefore the circuit shown below answers this exercise.

<a id="b11"></a>

![Diagram · 12.4 Minimization of Circuits · p. 9](../../assets/dm-sup/16-009-010.svg)

<a id="b12"></a>

<strong>b)</strong> This is similar to part (a). The K-map is as shown here.

<a id="b13"></a>

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ |   | 1 | 1 |   |
| $\overline{x}$ |   | 1 | 1 |   |

<a id="b14"></a>

One large block suffices, so the simplest Boolean expression is just z̅. Therefore the circuit shown below answers this exercise.

<a id="b15"></a>

![Diagram · 12.4 Minimization of Circuits · p. 9](../../assets/dm-sup/16-009-013.svg)

<a id="b16"></a>

<strong>c)</strong> First we must put the expression in its sum-of-products form, by “multiplying out.” We have

<a id="b17"></a>

$$
\begin{aligned}\overline{x}\,y\,z\bigl((x+\overline{z})+(\overline{y}+\overline{z})\bigr)&=\overline{x}\,y\,z\,(x+\overline{y}+\overline{z})\\&=\overline{x}\,x\,y\,z+\overline{x}\,y\,\overline{y}\,z+\overline{x}\,y\,z\,\overline{z}\\&=0+0+0=0.\end{aligned}
$$

<a id="b18"></a>

This tells us that the circuit always has the output 0. In some sense the simplest circuit is the one with no gates, but if we insist on using some gates, then we can use the fact that x x̅ = 0 and construct the following circuit.

<a id="b19"></a>

![Diagram · 12.4 Minimization of Circuits · p. 10](../../assets/dm-sup/16-010-002.svg)

<a id="b20"></a>

<strong>8.</strong> In the figure below we have drawn the K-map. For example, since one of the terms was xz, we put a 1 in each cell whose address contained x and z. Note that this meant two cells, one for y and one for y̅. Each cell with a 1 in it is an implicant, as are the pairs of cells that form blocks, namely xy, xz, and yz. Since each cell by itself is contained in a block with two cells, none of them is prime. Each of the mentioned blocks with two cells is prime, since none is contained in a larger block. Furthermore, each of these blocks is essential, since each contains a cell that no other prime implicant contains: xy contains xyz̅, xz contains xy̅z, and yz contains x̅yz.

[原题](dm-12-4.md#b147)

<a id="b21"></a>

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ | 1 | 1 |   | 1 |
| $\overline{x}$ | 1 |   |   |   |

<a id="b22"></a>

<strong>10.</strong> The figure below shows the 3-cube Q<sub>3</sub>, labeled as requested. Compare with [Figure 1](dm-12-1.md#b36) in [Section 12.1](dm-12-1.md). A complemented Boolean variable corresponds to 0, and an uncomplemented Boolean variable corresponds to 1. The top face 2-cube corresponds to x, since all of its vertices are labeled x. Similarly, the back face 2-cube represents y, and the right face 2-cube represents z. The opposing faces—bottom, front, and left—represent x̅, y̅, and z̅, respectively.

[原题](dm-12-4.md#b149)

<a id="b23"></a>

![Diagram · 12.4 Minimization of Circuits · p. 10](../../assets/dm-sup/16-010-011.svg)

<a id="b24"></a>

<strong>12.</strong> In each case the K-map is shown, together with all the maximal groupings and the minimal expansion. Note that in parts (c) and (d) the answer is not unique, since there is more than one minimal covering of all the squares with 1’s in them.

[原题](dm-12-4.md#b151)

<a id="b25"></a>

<strong>a)</strong>

<a id="b26"></a>

$\overline{x}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ |   |   |   |   |
| $\overline{x}$ | 1 |   |   | 1 |

<a id="b27"></a>

<strong>b)</strong>

<a id="b28"></a>

$y$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ | 1 | 1 |   |   |
| $\overline{x}$ | 1 | 1 |   |   |

<a id="b29"></a>

<strong>c)</strong>

<a id="b30"></a>

Matching letters identify a group.<br>$\overline{x}z+x\overline{z}+x\overline{y}$ or $\overline{x}z+x\overline{z}+\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ |   | 1<sup>B</sup> | 1<sup>BC</sup> | 1<sup>CD</sup> |
| $\overline{x}$ | 1<sup>A</sup> |   |   | 1<sup>AD</sup> |

<a id="b31"></a>

<strong>d)</strong>

<a id="b32"></a>

Matching letters identify a group.<br>$yz+\overline{x}\overline{z}+x\overline{y}$ or $\overline{x}z+x\overline{z}+\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ | 1<sup>AD</sup> |   | 1<sup>CF</sup> | 1<sup>CD</sup> |
| $\overline{x}$ | 1<sup>AE</sup> | 1<sup>BE</sup> | 1<sup>BF</sup> |   |

> 校注　第 12 题 (d) 的第一式与图相符，第二式误用了 (c) 的答案。按图中另外三组取项，另一种最简展开式为 xz + x̅y + y̅z̅。

<a id="b33"></a>

<strong>14.</strong> In each case the K-map is shown, together with the grouping that gives the answer, and the minimal expansion.

[原题](dm-12-4.md#b158)

<a id="b34"></a>

<strong>a)</strong>

<a id="b35"></a>

Matching letters identify a group.<br>$w\overline{x}y\overline{z}+wxz+wx\overline{y}+w\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | 1<sup>B</sup> |   | 1<sup>C</sup> | 1<sup>BCD</sup> |
| $w\overline{x}$ |   | 1<sup>A</sup> |   | 1<sup>D</sup> |
| $\overline{w}\overline{x}$ |   |   |   |   |
| $\overline{w}x$ |   |   |   |   |

<a id="b36"></a>

<strong>b)</strong>

<a id="b37"></a>

Matching letters identify a group.<br>$wxy\overline{z}+w\overline{x}yz+\overline{w}\overline{x}y\overline{z}+\overline{w}\overline{y}z+x\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ |   | 1<sup>A</sup> |   | 1<sup>E</sup> |
| $w\overline{x}$ | 1<sup>B</sup> |   |   |   |
| $\overline{w}\overline{x}$ |   | 1<sup>C</sup> |   | 1<sup>D</sup> |
| $\overline{w}x$ |   |   |   | 1<sup>DE</sup> |

<a id="b38"></a>

<strong>c)</strong>

<a id="b39"></a>

Matching letters identify a group.<br>$\overline{y}z+w\overline{x}\overline{y}+wxy+\overline{w}\overline{x}y\overline{z}$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | 1<sup>CE</sup> | 1<sup>C</sup> |   | 1<sup>AE</sup> |
| $w\overline{x}$ |   |   | 1<sup>B</sup> | 1<sup>AB</sup> |
| $\overline{w}\overline{x}$ |   | 1<sup>D</sup> |   | 1<sup>A</sup> |
| $\overline{w}x$ |   |   |   | 1<sup>A</sup> |

<a id="b40"></a>

<strong>d)</strong>

<a id="b41"></a>

Matching letters identify a group.<br>$yz+\overline{x}y+wy+wxz+\overline{w}\overline{x}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | 1<sup>ACD</sup> | 1<sup>C</sup> |   | 1<sup>D</sup> |
| $w\overline{x}$ | 1<sup>ABC</sup> | 1<sup>BC</sup> |   |   |
| $\overline{w}\overline{x}$ | 1<sup>ABE</sup> | 1<sup>B</sup> |   | 1<sup>E</sup> |
| $\overline{w}x$ | 1<sup>A</sup> |   |   |   |

<a id="b42"></a>

<strong>16.</strong> To represent x<sub>1</sub>, we need to use half the cells—half correspond to x<sub>1</sub> and half correspond to x̅<sub>1</sub>. Since there are 2<sup>6</sup> = 64 cells in all, we need to use 2<sup>5</sup> = 32 of them. In fact, the general statement (made formal in Exercise 33 below) is that a term that involves k literals corresponds to an (n − k)-dimensional subcube of the n-cube, and so will have 1’s in 2<sup>n−k</sup> cells. Thus we see that x̅<sub>1</sub>x<sub>6</sub> needs 2<sup>6−2</sup> = 16 cells, x̅<sub>1</sub>x<sub>2</sub>x̅<sub>6</sub> needs 2<sup>6−3</sup> = 8 cells, x<sub>2</sub>x<sub>3</sub>x<sub>4</sub>x<sub>5</sub> needs 2<sup>6−4</sup> = 4 cells, and x<sub>1</sub>x̅<sub>2</sub>x<sub>4</sub>x̅<sub>5</sub> also needs 4 cells.

[原题](dm-12-4.md#b170)

<a id="b43"></a>

<strong>18.</strong> See the K-map shown for five variables given in the solution for Exercise 15. Minterms that differ only in their treatment of x<sub>1</sub> are adjacent cells in the second and third rows, or in the top and bottom rows (which are to be considered adjacent). Minterms that differ only in their treatment of x<sub>2</sub> are adjacent cells in the first and second rows, or in the third and fourth rows. Minterms that differ only in their treatment of x<sub>3</sub> are adjacent cells in the fourth and fifth columns, or in the first and eighth columns (which are to be considered adjacent), or in the second and seventh columns (which are to be considered adjacent), or in the third and sixth columns (which are to be considered adjacent). Minterms that differ only in their treatment of x<sub>4</sub> are adjacent cells in the second and third columns, or in the sixth and seventh columns, or in the first and fourth columns (which are to be considered adjacent), or in the fifth and eighth columns (which are to be considered adjacent). Minterms that differ only in their treatment of x<sub>5</sub> are adjacent cells in the first and second columns, or in the third and fourth columns, or in the fifth and sixth columns, or in the seventh and eighth columns.

[原题](dm-12-4.md#b173)

<a id="b44"></a>

<strong>20.</strong> In each case we draw the K-map, with the required squares marked by a 1 and the don’t care conditions marked with a d. The required expansion is shown.

[原题](dm-12-4.md#b175)

<a id="b45"></a>

<strong>a)</strong>

<a id="b46"></a>

Matching letters identify a group.<br>$z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | <em>d</em><sup>A</sup> | <em>d</em> | <em>d</em> | <em>d</em><sup>A</sup> |
| $w\overline{x}$ | <em>d</em><sup>A</sup> | <em>d</em> |   | 1<sup>A</sup> |
| $\overline{w}\overline{x}$ | 1<sup>A</sup> |   |   | 1<sup>A</sup> |
| $\overline{w}x$ | 1<sup>A</sup> |   |   | 1<sup>A</sup> |

<a id="b47"></a>

<strong>b)</strong>

<a id="b48"></a>

Matching letters identify a group.<br>$w\overline{z}+x\overline{y}+xz+\overline{x}y\overline{z}+\overline{w}\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | <em>d</em><sup>C</sup> | <em>d</em><sup>A</sup> | <em>d</em><sup>AB</sup> | <em>d</em><sup>BC</sup> |
| $w\overline{x}$ | <em>d</em> | <em>d</em><sup>AD</sup> | 1<sup>A</sup> |   |
| $\overline{w}\overline{x}$ |   | 1<sup>D</sup> |   | 1<sup>E</sup> |
| $\overline{w}x$ | 1<sup>C</sup> |   | 1<sup>B</sup> | 1<sup>BCE</sup> |

<a id="b49"></a>

<strong>c)</strong>

<a id="b50"></a>

Matching letters identify a group.<br>$\overline{x}+yz$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | <em>d</em><sup>B</sup> | <em>d</em> | <em>d</em> | <em>d</em> |
| $w\overline{x}$ | <em>d</em><sup>AB</sup> | <em>d</em><sup>A</sup> | 1<sup>A</sup> | 1<sup>A</sup> |
| $\overline{w}\overline{x}$ | 1<sup>AB</sup> | 1<sup>A</sup> | 1<sup>A</sup> | 1<sup>A</sup> |
| $\overline{w}x$ | 1<sup>B</sup> |   |   |   |

<a id="b51"></a>

<strong>22.</strong> We organize our work as in the text.

[原题](dm-12-4.md#b180)

<a id="b52"></a>

<strong>a)</strong> Step 1

<a id="b53"></a>

|   | Term | String | Term | String |
| --- | --- | --- | --- | --- |
| 1 | x y z̅ | 110 | (1, 3) x z̅ | 1−0 |
| 2 | x̅ y z | 011 | (3, 4) y̅ z̅ | −00 |
| 3 | x y̅ z̅ | 100 |   |   |
| 4 | x̅ y̅ z̅ | 000 |   |   |

<a id="b54"></a>

The products in the last column, together with minterm #2, are the products that are to be used to cover the four minterms. Each is required: x z̅ to cover minterm #1, y̅ z̅ to cover minterm #4, and minterm #2 to cover itself. Therefore the answer is x z̅ + y̅ z̅ + x̅ y z.

<a id="b55"></a>

<strong>b)</strong> Step 1 Step 2

<a id="b56"></a>

|   | Term | String | Term | String | Term | String |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | x y̅ z | 101 | (1, 3) x y̅ | 10− | (1, 3, 4, 5) y̅ | −0− |
| 2 | x̅ y z | 011 | (1, 4) y̅ z | −01 |   |   |
| 3 | x y̅ z̅ | 100 | (2, 4) x̅ z | 0−1 |   |   |
| 4 | x̅ y̅ z | 001 | (3, 5) y̅ z̅ | −00 |   |   |
| 5 | x̅ y̅ z̅ | 000 | (4, 5) x̅ y̅ | 00− |   |   |

<a id="b57"></a>

The product y̅ in the last column covers all the minterms except #2, and the third product in Step 1 (x̅ z) covers it. Thus the answer is y̅ + x̅ z.

<a id="b58"></a>

<strong>c)</strong> Step 1 Step 2

<a id="b59"></a>

|   | Term | String | Term | String | Term | String |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | x y z | 111 | (1, 2) x y | 11− | (1, 2, 3, 5) x | 1−− |
| 2 | x y z̅ | 110 | (1, 3) x z | 1−1 | (1, 3, 4, 6) z | −−1 |
| 3 | x y̅ z | 101 | (1, 4) y z | −11 | (3, 5, 6, 7) y̅ | −0− |
| 4 | x̅ y z | 011 | (2, 5) x z̅ | 1−0 |   |   |
| 5 | x y̅ z̅ | 100 | (3, 5) x y̅ | 10− |   |   |
| 6 | x̅ y̅ z | 001 | (3, 6) y̅ z | −01 |   |   |
| 7 | x̅ y̅ z̅ | 000 | (4, 6) x̅ z | 0−1 |   |   |
|   |   |   | (5, 7) y̅ z̅ | −00 |   |   |
|   |   |   | (6, 7) x̅ y̅ | 00− |   |   |

<a id="b60"></a>

All three products in the last column are necessary and sufficient to cover the minterms. Sufficiency is seen by noticing that all the numbers from 1 to 7 are included in the 4-tuples for these terms. Necessity is seen by noticing that only the first of them covers #2, only the second covers #4, and only the third covers #7. Thus the answer is x + y̅ + z.

<a id="b61"></a>

<strong>d)</strong> Step 1

<a id="b62"></a>

|   | Term | String | Term | String |
| --- | --- | --- | --- | --- |
| 1 | x y z̅ | 110 | (1, 2) x z̅ | 1−0 |
| 2 | x y̅ z̅ | 100 | (3, 4) x̅ y̅ | 00− |
| 3 | x̅ y̅ z | 001 |   |   |
| 4 | x̅ y̅ z̅ | 000 |   |   |

<a id="b63"></a>

Clearly both products in the last column are necessary and sufficient to cover the minterms. Thus the answer is x z̅ + x̅ y̅.

<a id="b64"></a>

<strong>24.</strong> We follow the procedure and notation given in the text.

[原题](dm-12-4.md#b182)

<a id="b65"></a>

<strong>a)</strong> Step 1

<a id="b66"></a>

|   | Term | String | Term | String |
| --- | --- | --- | --- | --- |
| 1 | w x y z | 1111 | (1, 2) w x y | 111− |
| 2 | w x y z̅ | 1110 | (1, 3) w y z | 1−11 |
| 3 | w x̅ y z | 1011 | (2, 4) w x z̅ | 11−0 |
| 4 | w x y̅ z̅ | 1100 | (3, 5) w x̅ z | 10−1 |
| 5 | w x̅ y̅ z | 1001 | (3, 7) x̅ y z | −011 |
| 6 | w̅ x y̅ z | 0101 | (4, 8) w y̅ z̅ | 1−00 |
| 7 | w̅ x̅ y z | 0011 | (5, 8) w x̅ y̅ | 100− |
| 8 | w x̅ y̅ z̅ | 1000 | (7, 9) w̅ x̅ y | 001− |
| 9 | w̅ x̅ y z̅ | 0010 |   |   |

<a id="b67"></a>

The eight products in the last column as well as minterm #6 are possible products in the desired expansion, since they are not contained in any other product. We make a table of which products cover which of the original minterms.

<a id="b68"></a>

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| w x y | X | X |   |   |   |   |   |   |   |
| w y z | X |   | X |   |   |   |   |   |   |
| w x z̅ |   | X |   | X |   |   |   |   |   |
| w x̅ z |   |   | X |   | X |   |   |   |   |
| x̅ y z |   |   | X |   |   |   | X |   |   |
| w y̅ z̅ |   |   |   | X |   |   |   | X |   |
| w x̅ y̅ |   |   |   |   | X |   |   | X |   |
| w̅ x̅ y |   |   |   |   |   |   | X |   | X |
| w̅ x y̅ z |   |   |   |   |   | X |   |   |   |

<a id="b69"></a>

Since only the last of these terms covers minterm #6, it must be included. Similarly, the next to last product must be included, since it is the only one that covers minterms #9. At this point no other minterm is covered by a unique product, so we have to figure out a minimum covering. There are six minterms left to be covered, and each product covers only two of them. Therefore we need at least three products. In fact three products will suffice, if, for instance, we take the first, fourth, and sixth rows. Therefore one possible answer is w x y + w x̅ z + w y̅ z̅ + w̅ x̅ y + w̅ x y̅ z.

<a id="b70"></a>

<strong>b)</strong> Step 1 Step 2

<a id="b71"></a>

|   | Term | String | Term | String | Term | String |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | w x̅ y z | 1011 | (1, 3) w x̅ y | 101− | (2, 4, 5, 7) y̅ z̅ | −−00 |
| 2 | w x y̅ z̅ | 1100 | (2, 4) w y̅ z̅ | 1−00 | (3, 4, 6, 7) x̅ z̅ | −0−0 |
| 3 | w x̅ y z̅ | 1010 | (2, 5) x y̅ z̅ | −100 |   |   |
| 4 | w x̅ y̅ z̅ | 1000 | (3, 4) w x̅ z̅ | 10−0 |   |   |
| 5 | w̅ x y̅ z̅ | 0100 | (3, 6) x̅ y z̅ | −010 |   |   |
| 6 | w̅ x̅ y z̅ | 0010 | (4, 7) x̅ y̅ z̅ | −000 |   |   |
| 7 | w̅ x̅ y̅ z̅ | 0000 | (5, 7) w̅ y̅ z̅ | 0−00 |   |   |
|   |   |   | (6, 7) w̅ x̅ z̅ | 00−0 |   |   |

<a id="b72"></a>

The two products in the last column, as well as the first product in Step 1 are possible products in the desired expansion, since they are not contained in any other product. Furthermore they are necessary and sufficient to cover all the minterms (they are necessary because of minterms #2, #6, and #1, respectively). Therefore the answer is y̅ z̅ + x̅ z̅ + w x̅ y.

<a id="b73"></a>

<strong>c)</strong> This problem requires three steps, rather than just two, and there is not enough room across the page to show all the work. Suffice it to say that there are 11 minterms, 16 products of three literals, 7 products of two literals, and one “product” of one literal, namely z̅. The products that are not superseded by other products are z̅, w̅ x, and w x̅ y, and all of them are necessary and sufficient to cover the literals. Therefore the answer is z̅ + w̅ x + w x̅ y.

<a id="b74"></a>

<strong>26.</strong> We use the same picture as for the sum-of-products expansion with three variables, except that the labels across the top are sums, rather than products: y + z, y + z̅, y̅ + z̅, and y̅ + z. We put a 0 in each square that corresponds to a maxterm in the expansion. For example, if the maxterm x + y + z is present, we put a 0 in the upper left-hand corner. Then we combine the squares to produce larger blocks, exactly as in the usual K-map procedure. The product of enough corresponding sums to cover all the 0’s is the desired product-of-sums expansion. See the solution to Exercise 27 for a worked example.

[原题](dm-12-4.md#b184)

<a id="b75"></a>

<strong>28.</strong> It would be hard to see the picture in three-dimensional perspective, so we content ourselves with a planar view. The usual drawing (see Figure 8) <em>is</em> a torus, if we think of the left-hand edge as wrapped around and glued to the right-hand edge, and simultaneously the top edge wrapped around and glued to the bottom edge.

[原题](dm-12-4.md#b187)

<a id="b76"></a>

<strong>30.</strong> We need to find blocks that cover all the 1’s, and we do not care whether the d’s are covered. It is clear that we want to include a large rectangular block covering the entire middle two columns of the K-map; its minterm is z̅. The only other 1 needing coverage is in the upper right-hand corner, and the largest block covering it would be the entire first row, whose minterm is w x. Therefore the answer is z̅ + w x. It happened that all the d’s were covered as well.

[原题](dm-12-4.md#b190)

<a id="b77"></a>

<strong>32.</strong> We need to find blocks that cover all the 1’s, and we do not care whether the d’s are covered. The best way to cover the 1’s in the bottom row is to take the entire bottom row, whose minterm is w̅ x. To cover the remaining 1’s, the largest block would be the upper right-hand quarter of the diagram, whose minterm is w y̅. Therefore the minimal sum-of-products expansion is w̅ x + w y̅. It did not matter that some of the d’s remained uncovered.

[原题](dm-12-4.md#b194)
