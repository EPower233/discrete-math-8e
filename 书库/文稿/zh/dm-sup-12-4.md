# 12.4 电路最小化

原版第 9–14 页 · [English](../en/dm-sup-12-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 只需写出对应方格中填有 1 的最小项，再用 + 将它们连接起来。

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

<strong>4. a)</strong> 卡诺图如下所示。两个 1 合并成表示表达式 x̅ 的较大方块。因此答案为 x̅。

[原题](dm-12-4.md#b130)

<a id="b3"></a>

|   | $y$ | $\overline{y}$ |
| --- | --- | --- |
| $x$ |   |   |
| $\overline{x}$ | 1 | 1 |

<a id="b4"></a>

<strong>b)</strong> 卡诺图如下所示。两个 1 合并成表示表达式 x 的较大方块。因此答案为 x。

<a id="b5"></a>

|   | $y$ | $\overline{y}$ |
| --- | --- | --- |
| $x$ | 1 | 1 |
| $\overline{x}$ |   |   |

<a id="b6"></a>

<strong>c)</strong> 全部四个 1 合并成表示项 1 的较大方块，这就是答案。

<a id="b7"></a>

|   | $y$ | $\overline{y}$ |
| --- | --- | --- |
| $x$ | 1 | 1 |
| $\overline{x}$ | 1 | 1 |

<a id="b8"></a>

<strong>6. a)</strong> 给出的函数已经是积之和的形式，因此很容易画出下面的卡诺图。

[原题](dm-12-4.md#b136)

<a id="b9"></a>

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ | 1 |   |   |   |
| $\overline{x}$ | 1 |   |   |   |

<a id="b10"></a>

图中的分组表明，最简单的布尔表达式就是 y z。因此下图所示的电路就是本题的答案。

<a id="b11"></a>

![Diagram · 12.4 Minimization of Circuits · p. 9](../../assets/dm-sup/16-009-010.svg)

<a id="b12"></a>

<strong>b)</strong> 本题与 (a) 部分类似。卡诺图如下所示。

<a id="b13"></a>

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ |   | 1 | 1 |   |
| $\overline{x}$ |   | 1 | 1 |   |

<a id="b14"></a>

一个大方块就足够了，所以最简单的布尔表达式就是 z̅。因此下图所示的电路就是本题的答案。

<a id="b15"></a>

![Diagram · 12.4 Minimization of Circuits · p. 9](../../assets/dm-sup/16-009-013.svg)

<a id="b16"></a>

<strong>c)</strong> 首先必须将乘积展开，把表达式化成积之和的形式。有

<a id="b17"></a>

$$
\begin{aligned}\overline{x}\,y\,z\bigl((x+\overline{z})+(\overline{y}+\overline{z})\bigr)&=\overline{x}\,y\,z\,(x+\overline{y}+\overline{z})\\&=\overline{x}\,x\,y\,z+\overline{x}\,y\,\overline{y}\,z+\overline{x}\,y\,z\,\overline{z}\\&=0+0+0=0.\end{aligned}
$$

<a id="b18"></a>

由此可知，该电路的输出恒为 0。从某种意义上说，最简单的电路是不含任何门的电路，但如果一定要使用一些门，就可以利用 x x̅ = 0 这一事实构造下面的电路。

<a id="b19"></a>

![Diagram · 12.4 Minimization of Circuits · p. 10](../../assets/dm-sup/16-010-002.svg)

<a id="b20"></a>

<strong>8.</strong> 下图中画出了卡诺图。例如，由于有一项是 xz，就在地址中包含 x 和 z 的每个单元格中填入 1。注意，这涉及两个单元格，一个对应 y，另一个对应 y̅。每个填有 1 的单元格都是一个蕴涵项，构成方块的每对单元格也是蕴涵项，即 xy, xz 和 yz。由于每个单元格本身都包含在一个有两个单元格的方块中，所以它们都不是质蕴涵项。上述每个含两个单元格的方块都是质蕴涵项，因为它们都不包含在更大的方块中。此外，每个这样的方块都是必要的，因为每个方块都含有某个其他质蕴涵项都不包含的单元格，即 xy 包含 xyz̅, xz 包含 xy̅z，而 yz 包含 x̅yz。

[原题](dm-12-4.md#b147)

<a id="b21"></a>

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ | 1 | 1 |   | 1 |
| $\overline{x}$ | 1 |   |   |   |

<a id="b22"></a>

<strong>10.</strong> 下图给出了按要求加上标号的 3 维立方体 Q<sub>3</sub>。请与[第 12.1 节](dm-12-1.md)[图 1](dm-12-1.md#b36) 比较。取补的布尔变元对应于 0，未取补的布尔变元对应于 1。顶面这个 2 维立方体对应于 x，因为它的所有顶点都标有 x。类似地，后面这个 2 维立方体表示 y，右面这个 2 维立方体表示 z。相对的面，即底面、前面和左面，分别表示 x̅、y̅ 和 z̅。

[原题](dm-12-4.md#b149)

<a id="b23"></a>

![Diagram · 12.4 Minimization of Circuits · p. 10](../../assets/dm-sup/16-010-011.svg)

<a id="b24"></a>

<strong>12.</strong> 每种情形都给出了卡诺图、所有极大分组和最简展开式。注意，(c) 和 (d) 部分的答案不唯一，因为覆盖所有填有 1 的方格的最小覆盖不止一种。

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

同一字母表示同一组。<br>$\overline{x}z+x\overline{z}+x\overline{y}$ 或 $\overline{x}z+x\overline{z}+\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ |   | 1<sup>B</sup> | 1<sup>BC</sup> | 1<sup>CD</sup> |
| $\overline{x}$ | 1<sup>A</sup> |   |   | 1<sup>AD</sup> |

<a id="b31"></a>

<strong>d)</strong>

<a id="b32"></a>

同一字母表示同一组。<br>$yz+\overline{x}\overline{z}+x\overline{y}$ 或 $\overline{x}z+x\overline{z}+\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $x$ | 1<sup>AD</sup> |   | 1<sup>CF</sup> | 1<sup>CD</sup> |
| $\overline{x}$ | 1<sup>AE</sup> | 1<sup>BE</sup> | 1<sup>BF</sup> |   |

> 校注　第 12 题 (d) 的第一式与图相符，第二式误用了 (c) 的答案。按图中另外三组取项，另一种最简展开式为 xz + x̅y + y̅z̅。

<a id="b33"></a>

<strong>14.</strong> 每种情形都给出了卡诺图、得出答案的分组和最简展开式。

[原题](dm-12-4.md#b158)

<a id="b34"></a>

<strong>a)</strong>

<a id="b35"></a>

同一字母表示同一组。<br>$w\overline{x}y\overline{z}+wxz+wx\overline{y}+w\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | 1<sup>B</sup> |   | 1<sup>C</sup> | 1<sup>BCD</sup> |
| $w\overline{x}$ |   | 1<sup>A</sup> |   | 1<sup>D</sup> |
| $\overline{w}\overline{x}$ |   |   |   |   |
| $\overline{w}x$ |   |   |   |   |

<a id="b36"></a>

<strong>b)</strong>

<a id="b37"></a>

同一字母表示同一组。<br>$wxy\overline{z}+w\overline{x}yz+\overline{w}\overline{x}y\overline{z}+\overline{w}\overline{y}z+x\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ |   | 1<sup>A</sup> |   | 1<sup>E</sup> |
| $w\overline{x}$ | 1<sup>B</sup> |   |   |   |
| $\overline{w}\overline{x}$ |   | 1<sup>C</sup> |   | 1<sup>D</sup> |
| $\overline{w}x$ |   |   |   | 1<sup>DE</sup> |

<a id="b38"></a>

<strong>c)</strong>

<a id="b39"></a>

同一字母表示同一组。<br>$\overline{y}z+w\overline{x}\overline{y}+wxy+\overline{w}\overline{x}y\overline{z}$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | 1<sup>CE</sup> | 1<sup>C</sup> |   | 1<sup>AE</sup> |
| $w\overline{x}$ |   |   | 1<sup>B</sup> | 1<sup>AB</sup> |
| $\overline{w}\overline{x}$ |   | 1<sup>D</sup> |   | 1<sup>A</sup> |
| $\overline{w}x$ |   |   |   | 1<sup>A</sup> |

<a id="b40"></a>

<strong>d)</strong>

<a id="b41"></a>

同一字母表示同一组。<br>$yz+\overline{x}y+wy+wxz+\overline{w}\overline{x}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | 1<sup>ACD</sup> | 1<sup>C</sup> |   | 1<sup>D</sup> |
| $w\overline{x}$ | 1<sup>ABC</sup> | 1<sup>BC</sup> |   |   |
| $\overline{w}\overline{x}$ | 1<sup>ABE</sup> | 1<sup>B</sup> |   | 1<sup>E</sup> |
| $\overline{w}x$ | 1<sup>A</sup> |   |   |   |

<a id="b42"></a>

<strong>16.</strong> 为表示 x<sub>1</sub>，需要用到一半单元格，因为一半对应于 x<sub>1</sub>，另一半对应于 x̅<sub>1</sub>。由于共有 2<sup>6</sup> = 64 个单元格，所以需要使用其中的 2<sup>5</sup> = 32 个。事实上，一般结论（在下面的练习 33 中正式表述）是，含 k 个文字的项对应于 n 维立方体的一个 (n − k) 维子立方体，因而有 2<sup>n−k</sup> 个单元格填有 1。由此可知，x̅<sub>1</sub>x<sub>6</sub> 需要 2<sup>6−2</sup> = 16 个单元格，x̅<sub>1</sub>x<sub>2</sub>x̅<sub>6</sub> 需要 2<sup>6−3</sup> = 8 个单元格，x<sub>2</sub>x<sub>3</sub>x<sub>4</sub>x<sub>5</sub> 需要 2<sup>6−4</sup> = 4 个单元格，x<sub>1</sub>x̅<sub>2</sub>x<sub>4</sub>x̅<sub>5</sub> 也需要 4 个单元格。

[原题](dm-12-4.md#b170)

<a id="b43"></a>

<strong>18.</strong> 参见练习 15 解答中的五变元卡诺图。仅在 x<sub>1</sub> 是否取补这一点上不同的最小项，对应于第二行与第三行或首行与末行（视为相邻）中的相邻单元格。仅在 x<sub>2</sub> 是否取补这一点上不同的最小项，对应于第一行与第二行或第三行与第四行中的相邻单元格。仅在 x<sub>3</sub> 是否取补这一点上不同的最小项，对应于第四列与第五列、第一列与第八列（视为相邻）、第二列与第七列（视为相邻）或第三列与第六列（视为相邻）中的相邻单元格。仅在 x<sub>4</sub> 是否取补这一点上不同的最小项，对应于第二列与第三列、第六列与第七列、第一列与第四列（视为相邻）或第五列与第八列（视为相邻）中的相邻单元格。仅在 x<sub>5</sub> 是否取补这一点上不同的最小项，对应于第一列与第二列、第三列与第四列、第五列与第六列或第七列与第八列中的相邻单元格。

[原题](dm-12-4.md#b173)

<a id="b44"></a>

<strong>20.</strong> 对每种情形都画出卡诺图，将要求取值为 1 的方格标上 1，将无关条件标为 d。所求展开式如图所示。

[原题](dm-12-4.md#b175)

<a id="b45"></a>

<strong>a)</strong>

<a id="b46"></a>

同一字母表示同一组。<br>$z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | <em>d</em><sup>A</sup> | <em>d</em> | <em>d</em> | <em>d</em><sup>A</sup> |
| $w\overline{x}$ | <em>d</em><sup>A</sup> | <em>d</em> |   | 1<sup>A</sup> |
| $\overline{w}\overline{x}$ | 1<sup>A</sup> |   |   | 1<sup>A</sup> |
| $\overline{w}x$ | 1<sup>A</sup> |   |   | 1<sup>A</sup> |

<a id="b47"></a>

<strong>b)</strong>

<a id="b48"></a>

同一字母表示同一组。<br>$w\overline{z}+x\overline{y}+xz+\overline{x}y\overline{z}+\overline{w}\overline{y}z$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | <em>d</em><sup>C</sup> | <em>d</em><sup>A</sup> | <em>d</em><sup>AB</sup> | <em>d</em><sup>BC</sup> |
| $w\overline{x}$ | <em>d</em> | <em>d</em><sup>AD</sup> | 1<sup>A</sup> |   |
| $\overline{w}\overline{x}$ |   | 1<sup>D</sup> |   | 1<sup>E</sup> |
| $\overline{w}x$ | 1<sup>C</sup> |   | 1<sup>B</sup> | 1<sup>BCE</sup> |

<a id="b49"></a>

<strong>c)</strong>

<a id="b50"></a>

同一字母表示同一组。<br>$\overline{x}+yz$

|   | $yz$ | $y\overline{z}$ | $\overline{y}\overline{z}$ | $\overline{y}z$ |
| --- | --- | --- | --- | --- |
| $wx$ | <em>d</em><sup>B</sup> | <em>d</em> | <em>d</em> | <em>d</em> |
| $w\overline{x}$ | <em>d</em><sup>AB</sup> | <em>d</em><sup>A</sup> | 1<sup>A</sup> | 1<sup>A</sup> |
| $\overline{w}\overline{x}$ | 1<sup>AB</sup> | 1<sup>A</sup> | 1<sup>A</sup> | 1<sup>A</sup> |
| $\overline{w}x$ | 1<sup>B</sup> |   |   |   |

<a id="b51"></a>

<strong>22.</strong> 按照正文中的方式组织计算。

[原题](dm-12-4.md#b180)

<a id="b52"></a>

<strong>a)</strong> 步骤 1

<a id="b53"></a>

|   | 项 | 字符串 | 项 | 字符串 |
| --- | --- | --- | --- | --- |
| 1 | x y z̅ | 110 | (1, 3) x z̅ | 1−0 |
| 2 | x̅ y z | 011 | (3, 4) y̅ z̅ | −00 |
| 3 | x y̅ z̅ | 100 |   |   |
| 4 | x̅ y̅ z̅ | 000 |   |   |

<a id="b54"></a>

最后一列中的各积项与最小项 #2 就是用来覆盖这四个最小项的积项。每一项都不可缺少，需要用 x z̅ 覆盖最小项 #1，用 y̅ z̅ 覆盖最小项 #4，用最小项 #2 覆盖它本身。因此答案为 x z̅ + y̅ z̅ + x̅ y z。

<a id="b55"></a>

<strong>b)</strong> 步骤 1 步骤 2

<a id="b56"></a>

|   | 项 | 字符串 | 项 | 字符串 | 项 | 字符串 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | x y̅ z | 101 | (1, 3) x y̅ | 10− | (1, 3, 4, 5) y̅ | −0− |
| 2 | x̅ y z | 011 | (1, 4) y̅ z | −01 |   |   |
| 3 | x y̅ z̅ | 100 | (2, 4) x̅ z | 0−1 |   |   |
| 4 | x̅ y̅ z | 001 | (3, 5) y̅ z̅ | −00 |   |   |
| 5 | x̅ y̅ z̅ | 000 | (4, 5) x̅ y̅ | 00− |   |   |

<a id="b57"></a>

最后一列中的积项 y̅ 覆盖了除 #2 外的所有最小项，而步骤 1 (x̅ z) 中的第三个积项覆盖了 #2。因此答案为 y̅ + x̅ z。

<a id="b58"></a>

<strong>c)</strong> 步骤 1 步骤 2

<a id="b59"></a>

|   | 项 | 字符串 | 项 | 字符串 | 项 | 字符串 |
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

要覆盖这些最小项，最后一列中的三个积项全都必不可少，且这三项就足够了。注意到从 1 到 7 的所有数都包含在这些项对应的 4 元组中，就能看出充分性。注意到只有第一项覆盖 #2，只有第二项覆盖 #4，只有第三项覆盖 #7，就能看出必要性。因此答案为 x + y̅ + z。

<a id="b61"></a>

<strong>d)</strong> 步骤 1

<a id="b62"></a>

|   | 项 | 字符串 | 项 | 字符串 |
| --- | --- | --- | --- | --- |
| 1 | x y z̅ | 110 | (1, 2) x z̅ | 1−0 |
| 2 | x y̅ z̅ | 100 | (3, 4) x̅ y̅ | 00− |
| 3 | x̅ y̅ z | 001 |   |   |
| 4 | x̅ y̅ z̅ | 000 |   |   |

<a id="b63"></a>

显然，要覆盖这些最小项，最后一列的两个积项缺一不可，且这两项就足够了。因此答案为 x z̅ + x̅ y̅。

<a id="b64"></a>

<strong>24.</strong> 采用正文中给出的步骤和记号。

[原题](dm-12-4.md#b182)

<a id="b65"></a>

<strong>a)</strong> 步骤 1

<a id="b66"></a>

|   | 项 | 字符串 | 项 | 字符串 |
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

最后一列中的八个积项以及最小项 #6 都可能是所求展开式中的积项，因为它们不包含在任何其他积项中。列出一张表，说明每个积项覆盖了哪些原来的最小项。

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

由于这些项中只有最后一项覆盖最小项 6，必须将其选入。同理，倒数第二个乘积项也必须选入，因为只有它覆盖最小项 9。此时其余最小项都不只由一个乘积项覆盖，所以必须找出一个最小覆盖。还剩六个最小项需要覆盖，每个乘积项只能覆盖其中两个。因此至少需要三个乘积项。事实上，三个就够了，例如可以取第一、第四和第六行。因此一个可能的答案为 w x y + w x̅ z + w y̅ z̅ + w̅ x̅ y + w̅ x y̅ z。

<a id="b70"></a>

<strong>b)</strong> 步骤 1 步骤 2

<a id="b71"></a>

|   | 项 | 字符串 | 项 | 字符串 | 项 | 字符串 |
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

最后一列中的两个乘积项以及步骤 1 中的第一个乘积项，都可以作为所求展开式中的乘积项，因为它们都不包含在任何其他乘积项中。此外，要覆盖所有最小项，恰好需要这三个乘积项（它们之所以必不可少，分别是因为最小项 2、6 和 1）。因此答案为 y̅ z̅ + x̅ z̅ + w x̅ y。

<a id="b73"></a>

<strong>c)</strong> 这道题需要三步，两步还不够，而版面宽度不足以展示全部过程。这里只需指出，共有 11 个最小项、16 个由三个文字组成的乘积、7 个由两个文字组成的乘积，以及一个只含一个文字的“乘积”，即 z̅。未被其他乘积取代的乘积为 z̅、w̅ x 和 w x̅ y，要覆盖这些文字，恰好需要这三个乘积。因此答案为 z̅ + w̅ x + w x̅ y。

<a id="b74"></a>

<strong>26.</strong> 使用与三变元积之和展开式相同的图，只是顶部的标记改用和来代替积，即 y + z, y + z̅、y̅ + z̅ 和 y̅ + z。在与展开式中各最大项对应的方格内填入 0。例如，若有最大项 x + y + z，就在左上角填入 0。然后完全按照通常的卡诺图方法，将方格合并成更大的块。选取足以覆盖所有 0 的块，将它们对应的和相乘，就得到所求的和之积展开式。具体例子见练习 27 的解答。

[原题](dm-12-4.md#b184)

<a id="b75"></a>

<strong>28.</strong> 画成立体透视图会很难看清，所以这里只画出平面图。如果把通常的图形（见图 8）想象成左边卷过去与右边粘合，同时上边卷过去与下边粘合，得到的就是一个环面。

[原题](dm-12-4.md#b187)

<a id="b76"></a>

<strong>30.</strong> 需要找出覆盖所有 1 的块，至于 d 是否被覆盖则无关紧要。显然应选取一个覆盖卡诺图中间两整列的大矩形块，其最小项为 z̅。只剩右上角的一个 1 需要覆盖，覆盖它的最大块是整个第一行，其最小项为 w x。因此答案为 z̅ + w x。碰巧所有的 d 也都被覆盖了。

[原题](dm-12-4.md#b190)

<a id="b77"></a>

<strong>32.</strong> 需要找出覆盖所有 1 的块，至于 d 是否被覆盖则无关紧要。覆盖最下面一行中所有 1 的最佳方法是选取整个底行，其最小项为 w̅ x。要覆盖余下的 1，最大的块是图中右上方的四分之一区域，其最小项为 w y̅。因此最小积之和展开式为 w̅ x + w y̅。有些 d 没有被覆盖也无关紧要。

[原题](dm-12-4.md#b194)
