# 12.2 布尔函数的表示

原版第 4–5 页 · [English](../en/dm-sup-12-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 可将其改写为 F(x, y) = x̅ · 1 + y̅ · 1 = x̅(y + y̅) + y(x + x̅)。展开后应用交换律和幂等律，化简得 x̅ y + x̅ y̅ + x y。

[原题](dm-12-2.md#b44)

<a id="b1"></a>

<strong>b)</strong> 这已经是积之和的形式。

<a id="b2"></a>

<strong>c)</strong> 需要写出所有乘积的和，答案为 x y + x y̅ + x̅ y + x̅ y̅。

<a id="b3"></a>

<strong>d)</strong> 与 (a) 部分类似，有 F(x, y) = 1 · y̅ = (x + x̅)y = x y + x̅ y。

<a id="b4"></a>

<strong>4. a)</strong> 需要写出所有包含 x̅ 的项。因此答案为 x̅ y z + x̅ y z̅ + x̅ y̅ z + x̅ y̅ z̅。

[原题](dm-12-2.md#b54)

<a id="b5"></a>

<strong>b)</strong> 需要写出所有包含 x̅ 或 y̅ 的项。因此答案为 x y̅ z + x y̅ z̅ + x̅ y z + x̅ y z̅ + x̅ y̅ z + x̅ y̅ z̅。

<a id="b6"></a>

<strong>c)</strong> 需要纳入所有同时包含 x̅ 和 y̅ 的项。因此答案为 x̅ y̅ z + x̅ y̅ z̅。

<a id="b7"></a>

<strong>d)</strong> 需要纳入所有至少包含 x̅、y̅ 和 z̅ 之一的项。这就是除 x y z 以外的所有项，所以答案为 x y z̅ + x y̅ z + x y̅ z̅ + x̅ y z + x̅ y z̅ + x̅ y̅ z + x̅ y̅ z̅。

<a id="b8"></a>

<strong>6.</strong> 需要包括所有至少有三个变元以未取补形式出现的项。这样共有 1 + 5 + 10 = 16 项。答案为

[原题](dm-12-2.md#b60)

<a id="b9"></a>

x<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x̅<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x̅<sub>4</sub> x<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x̅<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x<sub>1</sub> x̅<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x̅<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x<sub>5</sub><br>+ x<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x̅<sub>4</sub> x̅<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x̅<sub>3</sub> x<sub>4</sub> x̅<sub>5</sub> + x<sub>1</sub> x<sub>2</sub> x̅<sub>3</sub> x̅<sub>4</sub> x<sub>5</sub> + x<sub>1</sub> x̅<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x̅<sub>5</sub> + x<sub>1</sub> x̅<sub>2</sub> x<sub>3</sub> x̅<sub>4</sub> x<sub>5</sub><br>+ x<sub>1</sub> x̅<sub>2</sub> x̅<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x̅<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x̅<sub>5</sub> + x̅<sub>1</sub> x<sub>2</sub> x<sub>3</sub> x̅<sub>4</sub> x<sub>5</sub> + x̅<sub>1</sub> x<sub>2</sub> x̅<sub>3</sub> x<sub>4</sub> x<sub>5</sub> + x̅<sub>1</sub> x̅<sub>2</sub> x<sub>3</sub> x<sub>4</sub> x<sub>5</sub> .

<a id="b10"></a>

<strong>8.</strong> 按照提示，构造乘积 (x̅ + y̅ + z)(x + y + z)(x + y̅ + z)。只要有一个因子的值为 0，这个乘积的值就为 0。

[原题](dm-12-2.md#b66)

<a id="b11"></a>

<strong>10.</strong> 按照提示，对使函数值为 0 的每一种变元取值组合，都在这个积中纳入一个相应的最大项（见练习 9）。由于一个积为 0 当且仅当至少有一个因子为 0，所以这个和具有所需的值。

[原题](dm-12-2.md#b68)

<a id="b12"></a>

<strong>12.</strong> 需要利用德摩根律，把每一处 s + t 都换成 $\overline{(\overline{s}\,\overline{t})}$，并在可能时用双重取补律化简。

[原题](dm-12-2.md#b70)

<a id="b13"></a>

<strong>a)</strong> $(x+y)+z=\overline{(\overline{(x+y)}\,\overline{z})}=\overline{(\overline{x}\,\overline{y}\,\overline{z})}$ <strong>b)</strong> $x+\overline{y}(\overline{x}+z)=\overline{(\overline{x}\,\overline{(\overline{y}(\overline{x}+z))})}=\overline{(\overline{x}\,\overline{(\overline{y}\,\overline{(x\overline{z})})})}$

<a id="b14"></a>

<strong>c)</strong> 在这种情形下，直接应用德摩根律就得到 $\overline{x}\,\overline{\overline{y}}=\overline{x}y$。

<a id="b15"></a>

<strong>d)</strong> 第二个因子的变换方法与 (a) 部分类似。因此答案为 $\overline{x}\,\overline{(\overline{x}yz)}$。

<a id="b16"></a>

<strong>14. a)</strong> 使用 | 的定义。若 x = 1，则 x | x = 0；若 x = 0，则 x | x = 1。这些恰好是 x̅ 的相应取值。

[原题](dm-12-2.md#b76)

<a id="b17"></a>

<strong>b)</strong> 可以如下列表考察全部四种情形。由于第四列和第五列相同，所以这两个表达式等价。

<a id="b18"></a>

| x | y | x \| y | (x \| y) \| (x \| y) | xy |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 |

<a id="b19"></a>

<strong>c)</strong> 可以列出下表考察全部四种情形。由于第五列与第六列相同，所以这两个表达式等价。

<a id="b20"></a>

| x | y | x \| x | y \| y | (x \| x) \| (y \| y) | x + y |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 0 | 1 | 1 | 0 | 0 |

<a id="b21"></a>

<strong>16.</strong> 已知取补、求和与求积这三种运算合在一起是功能完备的，又由练习 15 知道如何只用 ↓ 表示这些运算，所以每个布尔函数都可以只用 ↓ 表示。

[原题](dm-12-2.md#b84)

<a id="b22"></a>

<strong>18.</strong> 使用练习 15 的结果。

[原题](dm-12-2.md#b86)

<a id="b23"></a>

<strong>a)</strong> (x + y) + z = ((x + y) ↓ z) ↓ ((x + y) ↓ z) = (((x ↓ y) ↓ (x ↓ y)) ↓ z) ↓ (((x ↓ y) ↓ (x ↓ y)) ↓ z)

<a id="b24"></a>

<strong>b)</strong> (x + z)y = ((x + z) ↓ (x + z)) ↓ (y ↓ y) = (((x ↓ z) ↓ (x ↓ z)) ↓ ((x ↓ z) ↓ (x ↓ z))) ↓ (y ↓ y)

<a id="b25"></a>

<strong>c)</strong> 这已经是所需的形式，因为其中没有运算符。

<a id="b26"></a>

<strong>d)</strong> xy̅ = (x ↓ x) ↓ (y̅ ↓ y̅) = (x ↓ x) ↓ ((y ↓ y) ↓ (y ↓ y))

<a id="b27"></a>

<strong>20.</strong> 这里假定不能使用常量 0 和 1（若允许使用常量，(a) 和 (c) 部分的答案就会不同）。

[原题](dm-12-2.md#b88)

<a id="b28"></a>

<strong>a)</strong> 注意 0 + 0 = 0 ⊕ 0 = 0。这意味着只使用这两种运算的每个函数在输入全为 0 时的值都必定为 0。因此只用这两种运算，无法构造对所有输入都取值 1 的布尔函数。

<a id="b29"></a>

<strong>b)</strong> 这个集合不具备功能完备性。首先注意 $\overline{(x\oplus y)}=\overline{x}\oplus y$。因此，涉及这两种运算以及 x 和 y 的每个表达式都能化为文字 x、x̅, y 和 y̅ 的异或。注意，⊕ 满足交换律和结合律，所以可以重新排列这种表达式，按方便的方式分组。此外，由于 x⊕x = 0, x⊕x̅ = 1, x⊕1 = x̅ 且 x⊕0 = x，而 y 也有类似的等式（见[第 12.1 节](dm-12-1.md)[练习 24](dm-12-1.md#b139)），所以所有这样的表达式都可化为 0, 1, x, y、x̅、y̅, x⊕y, x⊕y̅、x̅⊕y 或 x̅⊕y̅ 中的一个表达式。由于其中没有一个与 x + y 的值表相同，所以这个集合不具备功能完备性。

<a id="b30"></a>

<strong>c)</strong> 本题与 (a) 部分类似。这次注意到 0 · 0 = 0 ⊕ 0 = 0。这同样意味着只使用这两种运算的每个函数在输入全为 0 时的值都必定为 0。因此只用这两种运算，无法构造对所有输入都取值 1 的布尔函数。
