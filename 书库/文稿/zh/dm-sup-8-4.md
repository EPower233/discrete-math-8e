# 8.4 生成函数

原版第 17–28 页 · [English](../en/dm-sup-8-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 生成函数为 f(x) = 1 + 4x + 16x<sup>2</sup> + 64x<sup>3</sup> + 256x<sup>4</sup>。由于当 0 ≤ i ≤ 4 时，这个序列的第 i 项（即相应的系数，所对应的幂为 x<sup>i</sup>) 等于 4<sup>i</sup>，也可以把生成函数写成

[原题](dm-8-4.md#b185)

<a id="b1"></a>

$$
f(x)=\sum_{i=0}^4(4x)^i=\frac{1-(4x)^5}{1-4x}.
$$

<a id="b2"></a>

<strong>4.</strong> 本题的解答中会多次使用表 1。

[原题](dm-8-4.md#b196)

<a id="b3"></a>

<strong>a)</strong> 看来，除列出的七个 −1 外，所有项都为 0。因此 f(x) = −1−x−x<sup>2</sup>−x<sup>3</sup>−x<sup>4</sup>−x<sup>5</sup>−x<sup>6</sup>。这已经是闭形式，不过利用例 2 中的恒等式，还可更简洁地写成 f(x) = −(1 − x<sup>7</sup>)/(1 − x)。

<a id="b4"></a>

<strong>b)</strong> 这个序列符合表 1 中 1/(1 − ax) 在 a = 3 时的模式。因此生成函数为 1/(1 − 3x)。

<a id="b5"></a>

<strong>c)</strong> 可以提出公因子 3x<sup>2</sup>，再次利用表 1 中的恒等式，将生成函数写成 3x<sup>2</sup>(1 − x + x<sup>2</sup> − x<sup>3</sup> + · · · ) = 3x<sup>2</sup>/(1 + x)。

<a id="b6"></a>

<strong>d)</strong> 除了多出的一项 x（x 的系数由 1 变为 2）外，生成函数就是 1/(1 − x)。因此答案为 x + (1/(1 − x))。

<a id="b7"></a>

<strong>e)</strong> 由表 1 可知，这里可以应用二项式定理，将其写成 (1 + 2x)<sup>7</sup>。

<a id="b8"></a>

<strong>f)</strong> 可以提出公因子 −3，利用表 1 中的恒等式，将生成函数写成 −3(1 − x + x<sup>2</sup> − x<sup>3</sup> + · · · ) = −3/(1 + x)。

<a id="b9"></a>

<strong>g)</strong> 可以提出公因子 x，在表 1 的第六个恒等式中取 a = −2，将生成函数写成 x(1 − 2x + 4x<sup>2</sup> − 8x<sup>3</sup> + · · · ) = x/(1 + 2x)。

<a id="b10"></a>

<strong>h)</strong> 由表 1 可知，这里的生成函数为 1/(1 − x<sup>2</sup>)。

<a id="b11"></a>

<strong>6. a)</strong> 由于对所有 n 都满足 a<sub>n</sub> = 1 的序列的生成函数为 1/(1 − x)，所以本序列的生成函数为 −1/(1 − x)。

[原题](dm-8-4.md#b212)

<a id="b12"></a>

<strong>b)</strong> 根据表 1，对所有 n 都满足 a<sub>n</sub> = 2<sup>n</sup> 的序列的生成函数为 1/(1 − 2x)。这里可以减去缺少的常数项（因为 a<sub>0</sub> = 0)，也可以提出公因子 2x。因此答案可写成 1/(1−2x)−1 或 2x/(1−2x)，这两种形式在代数上当然是等价的。

<a id="b13"></a>

<strong>c)</strong> 需要把它拆成两部分。由于知道序列 {n + 1} 的生成函数为 1/(1 − x)<sup>2</sup>，我们写出 n − 1 = (n + 1) − 2。因此生成函数为 (1/(1 − x)<sup>2</sup>) − (2/(1 − x))。也可以合并各项，将这个函数写成 (2x−1)/(1−x)<sup>2</sup>，不过一般没有特别的理由偏好这种形式。

<a id="b14"></a>

<strong>d)</strong> 函数 e<sup>x</sup> 的幂级数为 $\sum _{n=0}^\infty x^n/n!$。这与这里的式子几乎相同，区别在于这里的分母是 (n + 1)!，原来的分母是 n!。因此有

<a id="b15"></a>

$$
\sum_{n=0}^{\infty}\frac{x^n}{(n+1)!}=\frac1x\sum_{n=0}^{\infty}\frac{x^{n+1}}{(n+1)!}=\frac1x\sum_{n=1}^{\infty}\frac{x^n}{n!}
$$

<a id="b16"></a>

这里作了变量代换。最后这个和式等于 e<sup>x</sup> − 1（只缺第一项），所以答案为 (e<sup>x</sup> − 1)/x。

<a id="b17"></a>

<strong>e)</strong> 设 f(x) 为所求的生成函数。由表 1 可知 $1/(1-x)^3=\sum _{n=0}^\infty C(n+2,2)x^n$，这与这里的式子几乎相同。为将其化为 f(x)，需要提出公因子 x<sup>2</sup> 并变换求和变量

<a id="b18"></a>

$$
\frac1{(1-x)^3}=\sum_{n=0}^{\infty} C(n+2,2)x^n=\frac1{x^2}\sum_{n=0}^{\infty} C(n+2,2)x^{n+2}=\frac1{x^2}\sum_{n=2}^{\infty} C(n,2)x^n=\frac1{x^2}\cdot(f(x)-f(0)-f(1))
$$

> 校注　第 6 题 (e) 中，略去的两项是 a₀ 和 a₁x，均为 0。末式括号内应写成 f(x) − a₀ − a₁x。下文的 f(0) = f(1) = 0 应为 a₀ = a₁ = 0，生成函数在 x = 1 处并不收敛。

<a id="b19"></a>

注意到根据定义有 f(0) = f(1) = 0，得到 f(x) = x<sup>2</sup>/(1 − x)<sup>3</sup>。

<a id="b20"></a>

<strong>f)</strong> 再次利用表 1，得到

<a id="b21"></a>

$$
\sum_{n=0}^{\infty} C(10,n+1)x^n=\sum_{n=1}^{\infty} C(10,n)x^{n-1}=\frac1x\sum_{n=1}^{\infty} C(10,n)x^n=\frac1x((1+x)^{10}-1)
$$

<a id="b22"></a>

<strong>8. a)</strong> 由二项式定理（表 1 第三行），当 n = 0, 1, 2, 3 时有 a<sub>2n</sub> = C(3, n)，其余系数全为 0。也可以直接将这个有限多项式乘开，读出各个非零系数 a<sub>0</sub> = 1, a<sub>2</sub> = 3, a<sub>4</sub> = 3, a<sub>6</sub> = 1。

[原题](dm-8-4.md#b228)

<a id="b23"></a>

<strong>b)</strong> 与 (a) 小题类似。先提出公因子 −1，将原式写成 −(1 − 3x)<sup>3</sup>。然后由二项式定理（表 1 第二行）可知，当 n = 0, 1, 2, 3 时有 a<sub>n</sub> = −C(3, n)(−3)<sup>n</sup>，其余系数全为 0。也可以直接把这个有限多项式乘开（手算或使用 Maple），读出各个非零系数 a<sub>0</sub> = −1, a<sub>1</sub> = 9, a<sub>2</sub> = −27, a<sub>3</sub> = 27。

<a id="b24"></a>

<strong>c)</strong> 本题需要综合运用表 1 中第六个和第七个恒等式的结果。x<sup>2n</sup> 的系数为 2<sup>n</sup>，所有奇次幂的系数均为 0。

<a id="b25"></a>

<strong>d)</strong> 已知 <math><msup><mi>x</mi><mn>2</mn></msup><mo>/</mo><mo stretchy="false">(</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">−</mo><mi>x</mi><msup><mo stretchy="false">)</mo><mn>3</mn></msup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mi>x</mi><mn>2</mn></msup><msubsup><mo>∑</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn></mrow><mo>∞</mo></msubsup></math> <math><mi>C</mi><mo stretchy="false">(</mo><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy="false">)</mo><msup><mi>x</mi><mi>n</mi></msup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mo>∑</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>0</mn></mrow><mo>∞</mo></msubsup></math> <math><mi>C</mi><mo stretchy="false">(</mo><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy="false">)</mo><msup><mi>x</mi><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">+</mo><mn>2</mn></mrow></msup></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mo>∑</mo><mrow><mi>n</mi><mo lspace=".1em" rspace=".1em">=</mo><mn>2</mn></mrow><mo>∞</mo></msubsup><mi>C</mi><mo stretchy="false">(</mo><mi>n</mi><mo>,</mo><mn>2</mn><mo stretchy="false">)</mo><msup><mi>x</mi><mi>n</mi></msup></math>。因此，当 n ≥ 2 时有 a<sub>n</sub> = C(n, 2) = n(n− 1)/2，另有 a<sub>0</sub> = a<sub>1</sub> = 0.（事实上，由于 C(0, 2) = C(1, 2) = 0，无须单独说明 n &lt; 2 的情形。）

<a id="b26"></a>

<strong>e)</strong> 根据表 1，由最后一项可得 a<sub>n</sub> = 3<sup>n</sup>。由于还有前两项，需对 n = 0 和 n = 1 时的结果作调整。因此 a<sub>0</sub> = −1 + 3<sup>0</sup> = 0，且 a<sub>1</sub> = 1 + 3<sup>1</sup> = 4。

<a id="b27"></a>

<strong>f)</strong> 将它拆成两部分，再按 (d) 小题的方法处理

<a id="b28"></a>

$$
\begin{aligned}\frac1{(1+x)^3}+\frac{x^3}{(1+x)^3}&=\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^n+x^3\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^n\\&=\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^n+\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^{n+3}\\&=\sum_{n=0}^{\infty}(-1)^n C(n+2,2)x^n+\sum_{n=3}^\infty(-1)^{n-3}C(n-1,2)x^n\end{aligned}
$$

<a id="b29"></a>

注意 n 和 n − 3 的奇偶性相反。因此，当 n ≥ 3 时有 a<sub>n</sub> = (−1)<sup>n</sup>C(n + 2, 2) + (−1)<sup>n−3</sup>C(n − 1, 2) = (−1)<sup>n</sup>(C(n + 2, 2) − C(n − 1, 2)) = (−1)<sup>n</sup>3n，当 n &lt; 3 时有 a<sub>n</sub> = (−1)<sup>n</sup>C(n + 2, 2) = (−1)<sup>n</sup>(n + 2)(n + 1)/2。可使用 Maple 中的 `series` 命令验证这个答案。

<a id="b30"></a>

<strong>g)</strong> 这里的关键是回想起代数恒等式 1 − x<sup>3</sup> = (1 − x)(1 + x + x<sup>2</sup>)。因此给定的函数可以改写为 x(1 − x)/(1 − x<sup>3</sup>)，再拆成 x/(1 − x<sup>3</sup>) 与 −x<sup>2</sup>/(1 − x<sup>3</sup>) 之和。由表 1 可知 1/(1 − x<sup>3</sup>) = 1 + x<sup>3</sup> + x<sup>6</sup> + x<sup>9</sup> + · · ·。因此 x/(1 − x<sup>3</sup>) = x + x<sup>4</sup> + x<sup>7</sup> + x<sup>10</sup> + · · ·，且 −x<sup>2</sup>/(1 − x<sup>3</sup>) = −x<sup>2</sup> − x<sup>5</sup> − x<sup>8</sup> − x<sup>11</sup> − · · ·。由此可见，n 是 3 的倍数时，a<sub>n</sub> 为 0，n 比 3 的某个倍数大 1 时，它为 1，n 比 3 的某个倍数大 2 时，它为 −1。可以用 Maple 验证这个答案。

<a id="b31"></a>

<strong>h)</strong> 由表 1 可知 e<sup>x</sup> = 1 + x + x<sup>2</sup>/2! + x<sup>3</sup>/3! + · · ·。于是有

<a id="b32"></a>

$$
e^{3x^2}=1+3x^2+\frac{(3x^2)^2}{2!}+\frac{(3x^2)^3}{3!}+\cdots.
$$

<a id="b33"></a>

因此可以直接读出 $e^{3x^2}-1$ 的生成函数的各项系数。首先，显然 a<sub>0</sub> = 0。其次，若 n 为奇数，则 a<sub>n</sub> = 0。最后，若 n 为偶数，则 a<sub>2m</sub> = 3<sup>m</sup>/m!。

<a id="b34"></a>

<strong>10.</strong> 可以用不同的方法得到这些答案。可以直接做代数运算，把所有因子乘开，手算或使用 Maple 等计算机代数软件均可。也可以把题目看成求解某个具体的组合问题，用其他方法求解（如列出所有可能的情形）。还可以利用本节介绍的生成函数理论，求出系数的闭形式表达式。

[原题](dm-8-4.md#b242)

<a id="b35"></a>

<strong>a)</strong> 先从组合的角度考虑。直接枚举可以列出将这个乘积展开时得到 x<sup>9</sup> 的十种方式（这里“ijk”表示从第一个因子中选取 x<sup>i</sup> 项，从第二个因子中选取 x<sup>j</sup> 项，从第三个因子中选取 x<sup>k</sup> 项），即 009、036、063、090、306、333、360、603、630、900。第二种方法，显然可以将本题看成求 (1 + x + x<sup>2</sup> + x<sup>3</sup> + · · · )<sup>3</sup> 中 x<sup>3</sup> 的系数，因为原式中的每个 x<sup>3</sup> 都相当于这里的 x。由于 $(1+x+x^2+x^3+\cdots)^3=1/(1-x)^3=\sum _{n=0}^\infty C(n+2,2)x^n$，答案显然为 C(3 + 2, 2) = C(5, 2) = 10。第三种方法是让 Maple 展开 (1 + x<sup>3</sup> + x<sup>6</sup> + x<sup>9</sup>)<sup>3</sup>，查看 x<sup>9</sup> 的系数，结果为 10。注意，每个因子都只需取到 x<sup>9</sup>，因为更高次项对结果中的 x<sup>9</sup> 项没有贡献。

<a id="b36"></a>

<strong>b)</strong> 从每个因子中提出 x<sup>2</sup>，就可以将原式写成 x<sup>6</sup>(1 + x + x<sup>2</sup> + · · · )<sup>3</sup>。因此要求的是 $(1+x+x^2+\cdots)^3=\sum _{n=0}^\infty C(n+2,2)x^n$ 中 x<sup>3</sup> 的系数，所以答案为 C(3 + 2, 2) = 10。(a) 小题中介绍的另外两种方法在这里也适用。

<a id="b37"></a>

<strong>c)</strong> 若从每个因子中尽可能提出 x 的最高次幂，就可以将原式写成

<a id="b38"></a>

x<sup>7</sup>(1 + x<sup>2</sup> + x<sup>3</sup>)(1 + x)(1 + x + x<sup>2</sup> + x<sup>3</sup> + · · · ) ,

<a id="b39"></a>

因此要求 (1 + x<sup>2</sup> + x<sup>3</sup>)(1 + x)(1 + x + x<sup>2</sup> + x<sup>3</sup> + · · · ) 中 x<sup>2</sup> 的系数。可以用穷举法，不过这里试用更偏重分析的方法。将表达式写成闭形式，得到

<a id="b40"></a>

$$
\frac{(1+x^2+x^3)(1+x)}{1-x}=\frac{1+x+x^2+\text{高次项}}{1-x}=\frac1{1-x}+x\cdot\frac1{1-x}+x^2\cdot\frac1{1-x}+\text{无关项}.
$$

<a id="b41"></a>

这个幂级数中 x<sup>2</sup> 的系数有三个来源，分别是上面最后一个表达式第一项中 x<sup>2</sup> 的系数、第二项的第二个因子中 x<sup>1</sup> 的系数以及第三项的第二个因子中 x<sup>0</sup> 的系数。这些系数都为 1，所以答案为 3。也可以用 Maple 将原式乘开（使用“`expand`”命令）来验证（最后一个因子截断到 x<sup>3</sup>)。

<a id="b42"></a>

<strong>d)</strong> 这里最简单的方法是注意到，只有两种项的组合会在乘积中产生 x<sup>9</sup> 项，即 x · x<sup>8</sup> 和 x<sup>7</sup> · x<sup>2</sup>。所以答案为 2。

<a id="b43"></a>

<strong>e)</strong> 这个表达式乘开后，x 的最高次幂为 x<sup>6</sup>。因此答案为 0。

<a id="b44"></a>

<strong>12.</strong> 这些结果都可以用 Maple 中的 `series` 命令验证。

[原题](dm-8-4.md#b254)

<a id="b45"></a>

<strong>a)</strong> 根据表 1，这个幂级数中 x<sup>n</sup> 的系数为 (−3)<sup>n</sup>。因此答案为 (−3)<sup>12</sup> = 531,441。

<a id="b46"></a>

<strong>b)</strong> 根据表 1，这个幂级数中 x<sup>n</sup> 的系数为 2<sup>n</sup>C(n + 1, 1)。因此答案为 2<sup>12</sup>C(12 + 1, 1) = 53,248。

<a id="b47"></a>

<strong>c)</strong> 根据表 1，这个幂级数中 x<sup>n</sup> 的系数为 (−1)<sup>n</sup>C(n + 7, 7)。因此答案为 (−1)<sup>12</sup>C(12 + 7, 7) = 50,388。

<a id="b48"></a>

<strong>d)</strong> 根据表 1，这个幂级数中 x<sup>n</sup> 的系数为 4<sup>n</sup>C(n + 2, 2)。因此答案为 4<sup>12</sup>C(12 + 2, 2) = 1,526,726,656。

<a id="b49"></a>

<strong>e)</strong> 这里实际要求的是 1/(1 + 4x)<sup>2</sup> 中 x<sup>9</sup> 的系数。沿用 (d) 小题的思路，可知答案为 (−4)<sup>9</sup>C(9 + 1, 1) = −2,621,440。

<a id="b50"></a>

<strong>14.</strong> 每个孩子对应生成函数中的一个因子。每个孩子可分到 0、1、2 或 3 个玩偶，因此每个孩子的生成函数为 1 + x + x<sup>2</sup> + x<sup>3</sup>。要求的是 (1 + x + x<sup>2</sup> + x<sup>3</sup>)<sup>5</sup> 的展开式中 x<sup>12</sup> 的系数。可以将它乘开（最好用 Maple 这样的计算机代数软件），得到 x<sup>12</sup> 的系数为 35。若要用解析方法求解，将生成函数写成

[原题](dm-8-4.md#b261)

<a id="b51"></a>

$$
\left(\frac{1-x^4}{1-x}\right)^5=\frac{1-5x^4+10x^8-10x^{12}+\text{高次项}}{(1-x)^5}.
$$

<a id="b52"></a>

从 1/(1 − x)<sup>5</sup> 的幂级数中可以找出对 x<sup>12</sup> 的系数有贡献的四项，分别对应于分子的各项。由于 1/(1 − x)<sup>5</sup> 中 x<sup>n</sup> 的系数为 C(n + 4, 4)，答案为 C(12 + 4, 4) − 5C(8 + 4, 4) + 10C(4 + 4, 4) − 10C(0 + 4, 4) = 1820 − 2475 + 700 − 10 = 35。

<a id="b53"></a>

<strong>16.</strong> 在生成函数中，选择鸡蛋贝果和原味贝果对应的因子都是 x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + · · ·。选择咸味贝果对应的因子为 x<sup>2</sup> + x<sup>3</sup>。因此本题的生成函数为 (x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + · · · )<sup>2</sup>(x<sup>2</sup> + x<sup>3</sup>)。由于要选 12 个贝果，需要求 x<sup>12</sup> 的系数。这等价于求 (1 + x + x<sup>2</sup> + · · · )<sup>2</sup>(1 + x) 中 x<sup>6</sup> 的系数。这个函数等于 (1 + x)/(1 − x)<sup>2</sup>，所以要求的是 1/(1 − x)<sup>2</sup> 中 x<sup>6</sup> 的系数 7 加上 1/(1 − x)<sup>2</sup> 中 x<sup>5</sup> 的系数 6。因此答案为 13。

[原题](dm-8-4.md#b263)

<a id="b54"></a>

<strong>18.</strong> 在不改变答案的前提下，可以假定罐子中每种颜色的球都有无限多个，这样可以简化代数运算。红球和绿球的生成函数都是 1 + x + x<sup>2</sup> + · · ·，而蓝球的生成函数为 x<sup>3</sup> + x<sup>4</sup> + · · · + x<sup>10</sup>，所以整个问题的生成函数为 (1 + x + x<sup>2</sup> + · · · )<sup>2</sup>(x<sup>3</sup> + x<sup>4</sup> + · · · + x<sup>10</sup>)。要求的是 x<sup>14</sup> 的系数，这与下式中 x<sup>11</sup> 的系数相同

[原题](dm-8-4.md#b265)

<a id="b55"></a>

$$
(1+x+x^2+\cdots)^2(1+x+\cdots+x^7)=\frac{1-x^8}{(1-x)^3}.
$$

<a id="b56"></a>

由于 1/(1 − x)<sup>3</sup> 中 x<sup>n</sup> 的系数为 C(n + 2, 2)，且根据分子可知有两项对所求系数有贡献，所以答案为 C(11 + 2, 2) − C(3 + 2, 2) = 68。

<a id="b57"></a>

<strong>20.</strong> 我们希望 x<sup>k</sup> 的系数等于凑出 k 比索的找零方法数。每张 10 比索的纸币使 x 的指数增加 10。因此可以用从 1 + x<sup>10</sup> + x<sup>20</sup> + x<sup>30</sup> + · · · 中选出一项来表示选择 10 比索纸币的张数。每张 20 比索的纸币使 x 的指数增加 20，因此可以用从 1 + x<sup>20</sup> + x<sup>40</sup> + x<sup>60</sup> + · · · 中选出一项来表示选择 20 比索纸币的张数。同理，每张 50 比索的纸币使 x 的指数增加 50，所以可以用从 1 + x<sup>50</sup> + x<sup>100</sup> + x<sup>150</sup> + · · · 中选出一项来表示选择 50 比索纸币的张数。100 比索的纸币也可作类似推理。因此生成函数为 f(x) = (1 + x<sup>10</sup> + x<sup>20</sup> + x<sup>30</sup> + · · · )(1 + x<sup>20</sup> + x<sup>40</sup> + x<sup>60</sup> + · · · )(1 + x<sup>50</sup> + x<sup>100</sup> + x<sup>150</sup> + · · · )(1 + x<sup>100</sup> + x<sup>200</sup> + x<sup>300</sup> + · · · )，还可写成

[原题](dm-8-4.md#b267)

<a id="b58"></a>

$$
f(x)=\frac1{(1-x^{10})(1-x^{20})(1-x^{50})(1-x^{100})}
$$

<a id="b59"></a>

这里用到了表 1。注意，除非 k 是 10 的倍数，否则 c<sub>k</sub> = 0，而且幂级数中没有指数不是 10 的幂的项。

<a id="b60"></a>

<strong>22.</strong> 对 i = 1, 2, . . . , n，令 e<sub>i</sub> 为构成展开式中的 x<sup>6</sup> 项时从第 i 个因子中选取的项中 x 的指数。于是 e<sub>1</sub> + e<sub>2</sub> + · · · + e<sub>n</sub> = 6。因此 x<sup>6</sup> 的系数就是这个方程的非负整数解的个数，由[第 6.5 节](dm-6-5.md)可知，它等于 C(n + 6 − 1, 6) = C(n + 5, 6)。其值当然取决于 n。

[原题](dm-8-4.md#b269)

<a id="b61"></a>

<strong>24. a)</strong> 对 x<sub>1</sub> 的限制给出因子 x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + · · ·，对 x<sub>2</sub> 的限制给出因子 x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup>，对 x<sub>3</sub> 的限制给出因子 1 + x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup>，对 x<sub>4</sub> 的限制给出因子 x + x<sup>2</sup> + x<sup>3</sup> + · · ·。因此答案为这些因子的乘积：

[原题](dm-8-4.md#b272)

<a id="b62"></a>

(x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + · · · )(x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup>)(1 + x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup>)(x + x<sup>2</sup> + x<sup>3</sup> + · · · )

<a id="b63"></a>

经代数变换，可以将它改写为闭式 x<sup>5</sup>(1 + x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup>)<sup>2</sup>/(1 − x)<sup>2</sup>。

<a id="b64"></a>

<strong>b)</strong> 要求的是这个级数中 x<sup>7</sup> 的系数，它等于下式的级数展开式中 x<sup>2</sup> 的系数：

<a id="b65"></a>

$$
\frac{(1+x+x^2+x^3+x^4)^2}{(1-x)^2}=\frac{1+2x+3x^2+\text{高次项}}{(1-x)^2}.
$$

<a id="b66"></a>

由于 1/(1 − x)<sup>2</sup> 中 x<sup>n</sup> 的系数为 n + 1，答案为 1 · 3 + 2 · 2 + 3 · 1 = 10。

<a id="b67"></a>

<strong>26. a)</strong> 仿照例 12，生成函数为

[原题](dm-8-4.md#b279)

<a id="b68"></a>

$$
\begin{aligned}&(1+x^2+x^4+x^6+\cdots)(1+x^7+x^{14}+x^{21}+\cdots)(1+x^{13}+x^{26}+x^{39}+\cdots)(1+x^{32}+x^{64}+x^{96}+\cdots)\\&\qquad=1/\big((1-x^2)(1-x^7)(1-x^{13})(1-x^{32})\big)\\&\qquad=1+x^2+x^4+x^6+x^7+x^8+x^9+x^{10}+x^{11}+x^{12}+2x^{13}+\cdots+12x^{49}+\cdots.\end{aligned}
$$

<a id="b69"></a>

x<sup>r</sup> 的系数就是在不考虑顺序时，往信封上贴邮票凑出 r 美分邮资的方式数。

<a id="b70"></a>

<strong>b)</strong> 仍以例 12 为范例，生成函数为

<a id="b71"></a>

$$
\begin{aligned}\sum_{n=0}^{\infty}\left(x^2+x^7+x^{13}+x^{32}\right)^n&=1/\big(1-(x^2+x^7+x^{13}+x^{32})\big)\\&=1+x^2+x^4+x^6+x^7+x^8+2x^9+x^{10}+3x^{11}+x^{12}+5x^{13}+\cdots+3901x^{49}+\cdots.\end{aligned}
$$

<a id="b72"></a>

x<sup>r</sup> 的系数就是在考虑顺序时，凑出 r 美分邮资的方式数。

<a id="b73"></a>

<strong>c)</strong> 12

<a id="b74"></a>

<strong>d)</strong> 3901

<a id="b75"></a>

<strong>28. a)</strong> 每次掷骰子可以得到一点、两点、……、六点。因此每次掷骰子的生成函数为 x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + x<sup>6</sup>。x 的指数表示点数。若想在 n 次投掷中得到总点数 k，就需要求 (x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + x<sup>6</sup>)<sup>n</sup> 中 x<sup>k</sup> 的系数。由于这里 n 可以自由变化，必须将 n 的所有可能取值所对应的生成函数相加。因此本题的生成函数为 $\sum _{n=0}^\infty (x+x^2+x^3+x^4+x^5+x^6)^n$。由等比级数求和公式，这等于 1/(1 − (x + x<sup>2</sup> + x<sup>3</sup> + x<sup>4</sup> + x<sup>5</sup> + x<sup>6</sup>)) = 1/(1 − x − x<sup>2</sup> − x<sup>3</sup> − x<sup>4</sup> − x<sup>5</sup> − x<sup>6</sup>)。

[原题](dm-8-4.md#b287)

<a id="b76"></a>

<strong>b)</strong> 要求的是 (a) 小题答案的幂级数展开式中 x<sup>8</sup> 的系数。最好的方法大概是让 Maple 或其他计算机代数软件求出这个幂级数，软件很可能会用到微积分。这样得到的答案是 125（级数的开头几项为 1 + x + 2x<sup>2</sup> + 4x<sup>3</sup> + 8x<sup>4</sup> + 16x<sup>5</sup> + 32x<sup>6</sup> + 63x<sup>7</sup> + 125x<sup>8</sup> + 248x<sup>9</sup>)。

<a id="b77"></a>

<strong>30.</strong> 各小题中，选择 1 美分硬币的生成函数都是 1 + x + x<sup>2</sup> + · · · = 1/(1 − x)，或根据所用 1 美分硬币的数量限制取其中一部分。类似地，选择 5 美分硬币的生成函数为 1 + x<sup>5</sup> + x<sup>10</sup> + · · · = 1/(1−x<sup>5</sup>)（或其中一部分），10 美分和 25 美分硬币的情形也类似。对每个小题，先写出生成函数（各种硬币各自的生成函数之积），再利用计算机代数系统求出答案。

[原题](dm-8-4.md#b294)

<a id="b78"></a>

<strong>a)</strong> 1 美分硬币的生成函数为 1 + x + x<sup>2</sup> + · · · + x<sup>10</sup> = (1 − x<sup>11</sup>)/(1 − x)。因此总的生成函数为

<a id="b79"></a>

$$
\frac{1-x^{11}}{1-x}\cdot\frac1{1-x^5}\cdot\frac1{1-x^{10}}\cdot\frac1{1-x^{25}}.
$$

<a id="b80"></a>

Maple 算出其中 x<sup>100</sup> 的系数为 79。

<a id="b81"></a>

<strong>b)</strong> 这与 (a) 小题相同，只是现在的生成函数为

<a id="b82"></a>

$$
\frac{1-x^{11}}{1-x}\cdot\frac{1-(x^5)^{11}}{1-x^5}\cdot\frac1{1-x^{10}}\cdot\frac1{1-x^{25}}.
$$

<a id="b83"></a>

这一次 Maple 给出的答案为 58。

<a id="b84"></a>

<strong>c)</strong> 本题可以用二元生成函数求解，一个变量表示硬币的个数（设为 y)，另一个表示币值（设为 x)。这样一来，例如 5 美分硬币的生成函数为

<a id="b85"></a>

$$
1+x^5y+x^{10}y^2+\cdots=\frac1{1-x^5y}.
$$

<a id="b86"></a>

将四种不同面额对应的四个生成函数相乘，得到一个关于 x 和 y 的函数。然后让 Maple 将其展开为幂级数，求出 x<sup>100</sup> 的系数。这个系数是关于 y 的多项式。让 Maple 提取并化简这个多项式，结果为 y<sup>4</sup> + y<sup>6</sup> + 2y<sup>7</sup> + 2y<sup>8</sup> + 2y<sup>9</sup> + 4y<sup>10</sup> 再加上一些不需要的高次项，因为我们要求硬币个数（由 y 的指数给出）小于 11。由于这些系数之和为 12，答案就是 12，用穷举法也可以验证。

<a id="b87"></a>

<strong>32. a)</strong> 即使对于无穷和，乘法对加法也满足分配律，所以生成函数就是 2G(x)。

[原题](dm-8-4.md#b302)

<a id="b88"></a>

<strong>b)</strong> 原来 x<sup>0</sup> 的系数现在成了 x<sup>1</sup> 的系数，其他项也类似。这是把整个级数乘以 x 的结果。因此，这个级数的生成函数为 xG(x)。用符号表示为

<a id="b89"></a>

a<sub>0</sub>x + a<sub>1</sub>x<sup>2</sup> + a<sub>2</sub>x<sup>3</sup> + · · · = x(a<sub>0</sub> + a<sub>1</sub>x + a<sub>2</sub>x<sup>2</sup> + · · · ) = xG(x) .

<a id="b90"></a>

<strong>c)</strong> 含 a<sub>0</sub> 和 a<sub>1</sub> 的项被去掉了，得到 G(x) − a<sub>0</sub> − a<sub>1</sub>x = a<sub>2</sub>x<sup>2</sup> + a<sub>3</sub>x<sup>3</sup> + · · ·。不过，这里需要让 a<sub>2</sub> 成为 x<sup>4</sup> 的系数，而非 x<sup>2</sup> 的系数（其他幂也类似），因此必须再乘一个因子。故答案为 x<sup>2</sup>(G(x) − a<sub>0</sub> − a<sub>1</sub>x)。

<a id="b91"></a>

<strong>d)</strong> 这与 (c) 小题类似，只是要将各项的幂次往下移。因此答案为 (G(x) − a<sub>0</sub> − a<sub>1</sub>x)/x<sup>2</sup>。

<a id="b92"></a>

<strong>e)</strong> 按照提示，对 $G(x)=\sum _{n=0}^\infty a_nx^n$ 求导得到 $G'(x)=\sum _{n=0}^\infty n\,a_n x^{n-1}$。作变量代换得到 $\sum _{n=0}^\infty (n+1)a_{n+1}x^n=a_1+2a_2x+3a_3 x^2+\cdots$，这恰好是给定序列的生成函数。因此，G<sup>′</sup>(x) 就是这个序列的生成函数。

<a id="b93"></a>

<strong>f)</strong> 查看定理 1，不难发现这里给出的序列恰好是 G(x) · G(x) 的系数序列。

<a id="b94"></a>

<strong>34.</strong> 本题与例 16 类似。先令 $G(x)=\sum _{k=0}^\infty a_k x^k$。则 $xG(x)=\sum _{k=0}^\infty a_k x^{k+1}=\sum _{k=1}^\infty a_{k-1}x^k$（将变量 k 换成 k + 1)。因此

[原题](dm-8-4.md#b316)

<a id="b95"></a>

$$
G(x)-7xG(x)=\sum_{k=0}^{\infty} a_k x^k-\sum_{k=1}^{\infty} 7a_{k-1}x^k=a_0+\sum_{k=1}^{\infty}(a_k-7a_{k-1})x^k=a_0+0=5,
$$

<a id="b96"></a>

这里使用了给定的递推关系和初始条件。于是 G(x)(1 − 7x) = 5，故 G(x) = 5/(1 − 7x)。再由表 1 可知 a<sub>k</sub> = 5 · 7<sup>k</sup>。

<a id="b97"></a>

<strong>36.</strong> 令 $G(x)=\sum _{k=0}^\infty a_k x^k$。则 $xG(x)=\sum _{k=0}^\infty a_k x^{k+1}=\sum _{k=1}^\infty a_{k-1}x^k$（将变量 k 换成 k + 1)。因此

[原题](dm-8-4.md#b318)

<a id="b98"></a>

$$
\begin{aligned}G(x)-3xG(x)&=\sum_{k=0}^{\infty} a_k x^k-\sum_{k=1}^{\infty} 3a_{k-1}x^k=a_0+\sum_{k=1}^{\infty}(a_k-3a_{k-1})x^k=1+\sum_{k=1}^{\infty}4^{k-1}x^k\\&=1+x\sum_{k=1}^{\infty}4^{k-1}x^{k-1}=1+x\sum_{k=0}^{\infty}4^k x^k=1+x\cdot\frac1{1-4x}=\frac{1-3x}{1-4x}.\end{aligned}
$$

<a id="b99"></a>

于是 G(x)(1 − 3x) = (1 − 3x)/(1 − 4x)，故 G(x) = 1/(1 − 4x)。因此，由表 1 得 a<sub>k</sub> = 4<sup>k</sup>。

<a id="b100"></a>

<strong>38.</strong> 令 $G(x)=\sum _{k=0}^\infty a_k x^k$。则 $xG(x)=\sum _{k=0}^\infty a_k x^{k+1}=\sum _{k=1}^\infty a_{k-1}x^k$（将变量 k 换成 k + 1)，且 $x^2G(x)=\sum _{k=0}^\infty a_kx^{k+2}=\sum _{k=2}^\infty a_{k-2}x^k$。因此

[原题](dm-8-4.md#b320)

<a id="b101"></a>

$$
\begin{aligned}G(x)-xG(x)-2x^2G(x)&=\sum_{k=0}^{\infty} a_k x^k-\sum_{k=1}^{\infty} a_{k-1}x^k-\sum_{k=2}^{\infty} 2a_{k-2}x^k=a_0+a_1x-a_0x+\sum_{k=2}^{\infty} 2^k\cdot x^k\\&=4+8x+\frac1{1-2x}-1-2x=\frac{4-12x^2}{1-2x},\end{aligned}
$$

<a id="b102"></a>

这里利用了给定的递推关系、初始条件和表 1，并作了代数运算。由于这个等式的左边可因式分解为 G(x)(1 − 2x)(1 + x)，有 G(x) = (4 − 12x<sup>2</sup>)/((1 + x)(1 − 2x)<sup>2</sup>)。现在必须利用部分分式分解来拆开分母。令

<a id="b103"></a>

$$
\frac{4-12x^2}{(1+x)(1-2x)^2}=\frac A{1+x}+\frac B{1-2x}+\frac C{(1-2x)^2},
$$

<a id="b104"></a>

两边同乘公分母，比较系数，得到 A = −8/9, B = 38/9 和 C = 2/3。因此

<a id="b105"></a>

$$
G(x)=\frac{-8/9}{1+x}+\frac{38/9}{1-2x}+\frac{2/3}{(1-2x)^2}=\sum_{k=0}^{\infty}\left(-\frac89(-1)^k+\frac{38}9\cdot2^k+\frac23(k+1)2^k\right)x^k
$$

<a id="b106"></a>

（由表 1 得）。所以 a<sub>k</sub> = (−8/9)(−1)<sup>k</sup> + (38/9)2<sup>k</sup> + (2/3)(k + 1)2<sup>k</sup>。顺便说一句，最好检验一下答案，可以使用计算机代数软件，也可以分别用递推关系和公式计算序列的下一项（这里两种方法都得到 a<sub>2</sub> = 24）。

<a id="b107"></a>

<strong>40.</strong> 令 $G(x)=\sum _{k=0}^\infty a_k x^k$。则 $xG(x)=\sum _{k=0}^\infty a_k x^{k+1}=\sum _{k=1}^\infty a_{k-1}x^k$（将变量 k 换成 k + 1)，类似地有 $x^2G(x)=\sum _{k=0}^\infty a_kx^{k+2}=\sum _{k=2}^\infty a_{k-2}x^k$。因此

[原题](dm-8-4.md#b322)

<a id="b108"></a>

$$
\begin{aligned}G(x)-2xG(x)-3x^2G(x)&=\sum_{k=0}^{\infty} a_k x^k-\sum_{k=1}^{\infty}2a_{k-1}x^k-\sum_{k=2}^{\infty}3a_{k-2}x^k=a_0+a_1x-2a_0x+\sum_{k=2}^{\infty}(4^k+6)\cdot x^k\\&=20+20x+\frac1{1-4x}+\frac6{1-x}-7-10x=13+10x+\frac1{1-4x}+\frac6{1-x}\\&=\frac{20-80x+2x^2+40x^3}{(1-4x)(1-x)},\end{aligned}
$$

<a id="b109"></a>

这里使用了给定的递推关系、初始条件和表 1。由于这个等式的左边可因式分解为 G(x)(1 − 3x)(1 + x)，故有

<a id="b110"></a>

$$
G(x)=\frac{20-80x+2x^2+40x^3}{(1-4x)(1-x)(1+x)(1-3x)}.
$$

<a id="b111"></a>

现在必须利用部分分式分解来拆开分母。令最后这个表达式等于

<a id="b112"></a>

$$
\frac A{1-4x}+\frac B{1-x}+\frac C{1+x}+\frac D{1-3x},
$$

<a id="b113"></a>

两边同乘公分母，比较系数，得到 A = 16/5, B = −3/2, C = 31/20 和 D = 67/4。因此

<a id="b114"></a>

$$
G(x)=\frac{16/5}{1-4x}+\frac{-3/2}{1-x}+\frac{31/20}{1+x}+\frac{67/4}{1-3x}=\sum_{k=0}^{\infty}\left(\frac{16}5\cdot4^k-\frac32+\frac{31}{20}(-1)^k+\frac{67}4\cdot3^k\right)x^k
$$

<a id="b115"></a>

（由表 1 得）。所以 a<sub>k</sub> = (16/5)4<sup>k</sup> − (3/2) + (31/20)(−1)<sup>k</sup> + (67/4)3<sup>k</sup>。分别用递推关系和公式计算序列的下一项来检验答案（这里两种方法都得到 a<sub>2</sub> = 202）。也可以让 Maple 求解：

<a id="b116"></a>

```
rsolve({a(k)=2*a(k-1)+3*a(k-2)+4^k+6,a(0)=20,a(1)=60},a(k));
```

<a id="b117"></a>

<strong>42. a)</strong> 根据定义，

[原题](dm-8-4.md#b324)

<a id="b118"></a>

$$
\begin{aligned}\binom{-1/2}{n}&=\frac{(-1/2)(-3/2)(-5/2)\cdots(-(2n-1)/2)}{n!}\\&=(-1)^n\frac{1\cdot3\cdot5\cdots(2n-1)}{2^n\,n!}\\&=(-1)^n\frac{1\cdot3\cdot5\cdots(2n-1)}{2^n\,n!}\cdot\frac{2\cdot4\cdot6\cdot(2n)}{2^n\,n!}\\&=(-1)^n\frac{(2n)!}{n!\,n!\,4^n}\\&=(-1)^n\binom{2n}{n}\frac1{4^n}=\binom{2n}{n}\frac1{(-4)^n}\end{aligned}
$$

> 校注　第 42 题 (a) 第三行的偶数乘积漏了省略号，应为 2 · 4 · 6 ··· (2n) = 2ⁿn!，这样乘入的分数才等于 1。

<a id="b119"></a>

<strong>b)</strong> 在广义二项式定理（定理 2）中，用 −4x 替换 x，取 u = −1/2，得到

<a id="b120"></a>

$$
(1-4x)^{-1/2}=\sum_{n=0}^{\infty}\binom{-1/2}{n}(-4x)^n=\sum_{n=0}^{\infty}\frac{\binom{2n}{n}}{(-4)^n}(-4x)^n=\sum_{n=0}^{\infty}\binom{2n}{n}x^n.
$$

<a id="b121"></a>

<strong>44.</strong> 按照提示，首先注意到 (1 + x)<sup>n</sup> = (1 + x)(1 + x)<sup>n−1</sup> = (1 + x)<sup>n−1</sup> + x(1 + x)<sup>n−1</sup>。利用二项式定理展开此等式的两边，得到

[原题](dm-8-4.md#b335)

<a id="b122"></a>

$$
\begin{aligned}\sum_{r=0}^n C(n,r)x^r&=\sum_{r=0}^{n-1}C(n-1,r)x^r+\sum_{r=0}^{n-1}C(n-1,r)x^{r+1}\\&=\sum_{r=0}^{n-1}C(n-1,r)x^r+\sum_{r=1}^n C(n-1,r-1)x^r.\end{aligned}
$$

<a id="b123"></a>

因此

<a id="b124"></a>

$$
1+\left(\sum_{r=1}^{n-1}C(n,r)x^r\right)+x^n=1+\left(\sum_{r=1}^{n-1}(C(n-1,r)+C(n-1,r-1))x^r\right)+x^n.
$$

<a id="b125"></a>

逐项比较这两个表达式的系数，可知当 1 ≤ r ≤ n − 1 时，C(n, r) 必等于 C(n−1, r) + C(n− 1, r − 1)，即得所证。

<a id="b126"></a>

<strong>46.</strong> 设 $G(x)=\sum _{n=0}^\infty a_nx^n$ 为序列 {a<sub>n</sub>} 的生成函数，其中 a<sub>n</sub> = 1<sup>2</sup> + 2<sup>2</sup> + 3<sup>2</sup> + · · · + n<sup>2</sup>。

[原题](dm-8-4.md#b337)

<a id="b127"></a>

<strong>a)</strong> 用生成函数法，根据所给序列满足的递推关系 a<sub>n</sub> = a<sub>n−1</sub> + n<sup>2</sup> 和初始条件 a<sub>0</sub> = 0 求解（例如，可参照练习 36）：

<a id="b128"></a>

$$
G(x)-xG(x)=\sum_{n=0}^{\infty} a_n x^n-\sum_{n=1}^{\infty} a_{n-1}x^n=\sum_{n=0}^{\infty} n^2 x^n.
$$

<a id="b129"></a>

由练习 39 可知，{n<sup>2</sup>} 的生成函数为

<a id="b130"></a>

$$
\frac2{(1-x)^3}-\frac3{(1-x)^2}+\frac1{1-x}=\frac{x^2+x}{(1-x)^3},
$$

<a id="b131"></a>

因此 (1 − x)G(x) = (x<sup>2</sup> + x)/(1 − x)<sup>3</sup>。等式两边同除以 1 − x，得到 G(x) 的所求表达式。

<a id="b132"></a>

<strong>b)</strong> 将求得的 $G(x)=\sum _{n=0}^\infty a_nx^n$ 的生成函数分成两部分，再利用表 1：

<a id="b133"></a>

$$
\begin{aligned}\frac{x^2}{(1-x)^4}+\frac{x}{(1-x)^4}&=\sum_{n=0}^{\infty} C(n+3,3)x^{n+2}+\sum_{n=0}^{\infty} C(n+3,3)x^{n+1}\\&=\sum_{n=0}^{\infty} C(n+1,3)x^n+\sum_{n=0}^{\infty} C(n+2,3)x^n\\&=\sum_{n=0}^{\infty}\frac{(n+1)n(n-1)+(n+2)(n+1)n}6x^n\\&=\sum_{n=0}^{\infty}\frac{n(n+1)(2n+1)}6x^n,\end{aligned}
$$

<a id="b134"></a>

即得所证。（注意，由于 C(1, 3) = C(2, 3) = 0，第三行无须改变求和上下限。）

<a id="b135"></a>

<strong>48.</strong> 下面将反复使用恒等式 $\displaystyle e^x=\sum _{n=0}^\infty \frac1{n!}x^n$。

> 校注　第 48 题 a) 中间一式的求和号前多印了一个 2。取 x = 0，两端的值均为 1，按原式中间项则为 2。

[原题](dm-8-4.md#b349)

<a id="b136"></a>

<strong>a)</strong> $\displaystyle\sum _{n=0}^\infty \frac{(-2)^n}{n!}x^n=2\sum _{n=0}^\infty \frac1{n!}(-2x)^n=e^{-2x}$

<a id="b137"></a>

<strong>b)</strong> $\displaystyle\sum _{n=0}^\infty \frac{-1}{n!}x^n=-\sum _{n=0}^\infty \frac1{n!}x^n=-e^x$

<a id="b138"></a>

<strong>c)</strong> 作变量代换，得到 $\displaystyle\sum _{n=0}^\infty \frac n{n!}x^n=\sum _{n=1}^\infty \frac{x^n}{(n-1)!}=x\sum _{n=0}^\infty \frac{x^n}{n!}=xe^x$。（也可以用微积分求解。）

<a id="b139"></a>

<strong>d)</strong> 这个生成函数既可以用微积分求出，也可以不用微积分求出。不用微积分时，作变量代换，写成 $\displaystyle\sum _{n=0}^\infty n(n-1)\frac{x^n}{n!}=\sum _{n=2}^\infty \frac{x^n}{(n-2)!}=x^2\sum _{n=0}^\infty \frac{x^n}{n!}=x^2e^x$。用微积分时，从 $\displaystyle e^x=\sum _{n=0}^\infty \frac{x^n}{n!}$ 出发，两边各求两次导数得到 $\displaystyle e^x=\sum _{n=0}^\infty \frac{n(n-1)}{n!}x^{n-2}=\frac1{x^2}\sum _{n=0}^\infty n(n-1)\frac{x^n}{n!}$。因此 $\displaystyle \sum _{n=0}^\infty n(n-1)\frac{x^n}{n!}=x^2e^x$。

<a id="b140"></a>

<strong>e)</strong> 这个生成函数既可以用微积分求出，也可以不用微积分求出。不用微积分时，写成

<a id="b141"></a>

$$
\sum_{n=0}^{\infty}\frac1{(n+1)(n+2)}\cdot\frac{x^n}{n!}=\sum_{n=0}^{\infty}\frac{x^n}{(n+2)!}=\frac1{x^2}\sum_{n=0}^{\infty}\frac{x^{n+2}}{(n+2)!}=\frac1{x^2}\sum_{n=2}^{\infty}\frac{x^n}{n!}=\frac1{x^2}(e^x-x-1).
$$

<a id="b142"></a>

用微积分时，将 $\displaystyle e^s=\sum _{n=0}^\infty \frac{s^n}{n!}$ 从 0 到 t 积分，得到

<a id="b143"></a>

$$
e^t-1=\sum_{n=0}^{\infty}\frac{t^{n+1}}{n+1}\cdot\frac1{n!}.
$$

<a id="b144"></a>

再从 0 到 x 求导，得到

<a id="b145"></a>

$$
e^x-x-1=\sum_{n=0}^{\infty}\frac{x^{n+2}}{(n+2)(n+1)n!}=x^2\sum_{n=0}^{\infty}\frac{x^n}{(n+2)(n+1)n!}.
$$

<a id="b146"></a>

因此 $\displaystyle \sum _{n=0}^\infty \frac1{(n+1)(n+2)}\cdot \frac{x^n}{n!}=(e^x-x-1)/x^2$。

<a id="b147"></a>

<strong>50.</strong> 其中许多小题只需将 e 的指数代入 e<sup>x</sup> 的生成函数即可。令 a<sub>n</sub> 表示给定生成函数所对应的序列的第 n 项。

[原题](dm-8-4.md#b363)

<a id="b148"></a>

<strong>a)</strong> 生成函数为 $\displaystyle e^{3x}=\sum _{n=0}^\infty \frac{(3x)^n}{n!}=\sum _{n=0}^\infty 3^n\frac{x^n}{n!}$，所以序列为 a<sub>n</sub> = 3<sup>n</sup>。

<a id="b149"></a>

<strong>b)</strong> 生成函数为 $\displaystyle 2e^{-3x+1}=(2e)e^{-3x}=2e\sum _{n=0}^\infty \frac{(-3x)^n}{n!}=\sum _{n=0}^\infty (2e(-3)^n)\frac{x^n}{n!}$，所以序列为 a<sub>n</sub> = 2e(−3)<sup>n</sup>。

<a id="b150"></a>

<strong>c)</strong> 生成函数为 $\displaystyle e^{4x}+e^{-4x}=\sum _{n=0}^\infty \frac{(4x)^n}{n!}+\sum _{n=0}^\infty \frac{(-4x)^n}{n!}=\sum _{n=0}^\infty (4^n+(-4)^n)\frac{x^n}{n!}$，所以序列为 a<sub>n</sub> = 4<sup>n</sup> + (−4)<sup>n</sup>。

<a id="b151"></a>

<strong>d)</strong> 与 (a) 小题一样，以 e<sup>3x</sup> 为指数生成函数的序列显然是 {3<sup>n</sup>}。由于

<a id="b152"></a>

$$
1+2x=\frac1{0!}x^0+\frac2{1!}x^1+\sum_{n=2}^{\infty}\frac0{n!}x^n,
$$

<a id="b153"></a>

可知当 n ≥ 2 时，a<sub>n</sub> = 3<sup>n</sup>，另有 a<sub>1</sub> = 3<sup>1</sup> + 2 = 5 和 a<sub>0</sub> = 3<sup>0</sup> + 1 = 2。

<a id="b154"></a>

<strong>e)</strong> 我们知道

<a id="b155"></a>

$$
\frac1{1+x}=\sum_{n=0}^{\infty}(-1)^n x^n=\sum_{n=0}^{\infty}\frac{(-1)^n n!}{n!}x^n,
$$

<a id="b156"></a>

所以，以 1/(1 + x) 为指数生成函数的序列为 {(−1)<sup>n</sup>n!}。将其与函数的其余部分（对应的序列就是 {1}) 结合，得到 a<sub>n</sub> = 1 − (−1)<sup>n</sup>n!。

<a id="b157"></a>

<strong>f)</strong> 注意

<a id="b158"></a>

$$
xe^x=\sum_{n=0}^{\infty} x\cdot\frac{x^n}{n!}=\sum_{n=0}^{\infty}\frac{x^{n+1}}{n!}=\sum_{n=1}^{\infty}\frac{x^n}{(n-1)!}=\sum_{n=1}^{\infty} n\cdot\frac{x^n}{n!}=\sum_{n=0}^{\infty} n\cdot\frac{x^n}{n!}.
$$

<a id="b159"></a>

（中间作了变量代换。）因此 a<sub>n</sub> = n，与练习 48c 相同。

<a id="b160"></a>

<strong>g)</strong> 首先注意到

<a id="b161"></a>

$$
\begin{aligned}e^{x^3}=\sum_{n=0}^{\infty}\frac{(x^3)^n}{n!}&=1+\frac{x^3}{1!}+\frac{x^6}{2!}+\frac{x^9}{3!}+\cdots\\&=\frac{x^0}{0!}\cdot\frac{0!}{0!}+\frac{x^3}{3!}\cdot\frac{3!}{1!}+\frac{x^6}{6!}\cdot\frac{6!}{2!}+\frac{x^9}{9!}\cdot\frac{9!}{3!}+\cdots.\end{aligned}
$$

<a id="b162"></a>

因此可知，若 n 不是 3 的倍数，则 a<sub>n</sub> = 0；若 n 是 3 的倍数，则 a<sub>n</sub> = n!/(n/3)!。

<a id="b163"></a>

<strong>52. a)</strong> 由于长度为 n 的全部 4<sup>n</sup> 个四进制串都属于由 a<sub>n</sub>, b<sub>n</sub>, c<sub>n</sub> 和 d<sub>n</sub> 分别计数的四类之一，显然 d<sub>n</sub> = 4<sup>n</sup> − a<sub>n</sub> − b<sub>n</sub> − c<sub>n</sub>。下面看看，如何在长度为 n 的串后添加一位数字，得到各种类型的长度为 n + 1 的串。要得到长度为 n + 1 且 0 和 1 的个数均为偶数的串，可以取一个长度为 n 且 0 和 1 的个数具有相同奇偶性要求的串，在末尾加上 2 或 3（因此这类串有 2a<sub>n</sub> 个）；也可以取一个长度为 n、含偶数个 0 和奇数个 1 的串，在末尾加上 1（因此这类串有 b<sub>n</sub> 个）；还可以取一个长度为 n、含奇数个 0 和偶数个 1 的串，在末尾加上 0（因此这类串有 c<sub>n</sub> 个）。所以有 a<sub>n+1</sub> = 2a<sub>n</sub> + b<sub>n</sub> + c<sub>n</sub>。同样地得到 b<sub>n+1</sub> = 2b<sub>n</sub> + a<sub>n</sub> + d<sub>n</sub>，代入本解答开头的恒等式，它就等于 b<sub>n</sub> − c<sub>n</sub> + 4<sup>n</sup>。类似地，c<sub>n+1</sub> = 2c<sub>n</sub> + a<sub>n</sub> + d<sub>n</sub> = c<sub>n</sub> − b<sub>n</sub> + 4<sup>n</sup>。

[原题](dm-8-4.md#b375)

<a id="b164"></a>

<strong>b)</strong> 长度为 1 的串有 0、1、2 和 3。所以显然 a<sub>1</sub> = 2, b<sub>1</sub> = c<sub>1</sub> = 1 且 d<sub>1</sub> = 0.（注意，0 是偶数。）事实上，还可以说 a<sub>0</sub> = 1（空串），且 b<sub>0</sub> = c<sub>0</sub> = d<sub>0</sub> = 0。

<a id="b165"></a>

<strong>c)</strong> 将 (a) 小题中的递推关系应用两次：

<a id="b166"></a>

|   |   |
| --- | --- |
| a<sub>2</sub> = 2 · 2 + 1 + 1 = 6 | a<sub>3</sub> = 2 · 6 + 4 + 4 = 20 |
| b<sub>2</sub> = 1 − 1 + 4 = 4 | b<sub>3</sub> = 4 + 16 − 4 = 16 |
| c<sub>2</sub> = 1 − 1 + 4 = 4 | c<sub>3</sub> = 4 + 16 − 4 = 16 |
| d<sub>2</sub> = 16 − 6 − 4 − 4 = 2 | d<sub>3</sub> = 64 − 20 − 16 − 16 = 12 |

<a id="b167"></a>

<strong>d)</strong> 在按题目要求继续之前，先指出一种简便方法。由对称性，b<sub>n</sub> 必定等于 c<sub>n</sub>。将其代入递推关系，立即得到当 n ≥ 1 时 b<sub>n</sub> = c<sub>n</sub> = 4<sup>n−1</sup>。因此 a<sub>n</sub> = 2a<sub>n−1</sub> + 2 · 4<sup>n−2</sup>。用本节或[第 8.2 节](dm-8-2.md)的方法，都可以根据这个递推关系及初始条件 a<sub>1</sub> = 2 轻松求得 a<sub>n</sub> = 2<sup>n−1</sup> + 4<sup>n−1</sup>。不过，下面仍按题目要求继续。

<a id="b168"></a>

设 A(x), B(x) 和 C(x) 为所求的生成函数。则 $xA(x)=\sum _{n=0}^\infty a_n x^{n+1}=$ $\sum _{n=1}^\infty a_{n-1}x^n$，对 B 和 C 也有类似结果，因此得到

<a id="b169"></a>

$$
A(x)-xB(x)-xC(x)-2xA(x)=\sum_{n=0}^{\infty} a_n x^n-\sum_{n=1}^{\infty} b_{n-1}x^n-\sum_{n=1}^{\infty} c_{n-1}x^n-\sum_{n=1}^{\infty}2a_{n-1}x^n=a_0=1.
$$

<a id="b170"></a>

类似地，

<a id="b171"></a>

$$
\begin{aligned}B(x)-xB(x)+xC(x)&=\sum_{n=0}^{\infty} b_n x^n-\sum_{n=1}^{\infty} b_{n-1}x^n+\sum_{n=1}^{\infty} c_{n-1}x^n\\&=b_0+\sum_{n=1}^{\infty}4^{n-1}x^n=0+x\sum_{n=0}^{\infty}4^n x^n=\frac{x}{1-4x}.\end{aligned}
$$

<a id="b172"></a>

显然 C 满足相同的方程。因此，三个方程组成的方程组为（省略自变量的函数是 A, B 和 C )

<a id="b173"></a>

$$
\begin{aligned}(1-2x)A-xB-xC&=1\\(1-x)B+xC&=\frac{x}{1-4x}\\xB+(1-x)C&=\frac{x}{1-4x}.\end{aligned}
$$

<a id="b174"></a>

<strong>e)</strong> 用 (d) 小题中的第二个方程减去第三个方程，得到 B = C，再将其代回第二个方程，立即得到

<a id="b175"></a>

$$
B(x)=C(x)=\frac{x}{1-4x}.
$$

<a id="b176"></a>

将这些结果代入第一个方程，得到

<a id="b177"></a>

$$
(1-2x)A-2x\cdot\frac{x}{1-4x}=1,
$$

<a id="b178"></a>

解出 A，得到

<a id="b179"></a>

$$
A(x)=\frac{1-4x+2x^2}{(1-2x)(1-4x)}.
$$

<a id="b180"></a>

知道生成函数后，就可以求出各项系数。对于 B 和 C，利用表 1 立即得到，对所有 n ≥ 1，系数均为 4<sup>n−1</sup>，另有 b<sub>0</sub> = c<sub>0</sub> = 0。将 A(x) 分解成部分分式，写为

<a id="b181"></a>

$$
A(x)=\frac14+\frac{1/2}{1-2x}+\frac{1/4}{1-4x},
$$

<a id="b182"></a>

所以当 n ≥ 1 时有 $a_n=\frac12\cdot 2^n+\frac14\cdot 4^n=2^{n-1}+4^{n-1}$，另有 $a_0=\frac14+\frac12+\frac14=1$。

<a id="b183"></a>

<strong>54.</strong> 要将 n 分拆成若干个奇数之和，必须选取若干个 1、若干个 3、若干个 5，依此类推。选取 1 的生成函数为

[原题](dm-8-4.md#b383)

<a id="b184"></a>

$$
1+x+x^2+x^3+\cdots=\frac1{1-x}
$$

<a id="b185"></a>

（指数表示这样选取得到的数）。类似地，选取 3 的生成函数为

<a id="b186"></a>

$$
1+x^3+x^6+x^9+\cdots=\frac1{1-x^3}
$$

<a id="b187"></a>

（指数仍表示这样选取得到的数）。其他选择也有类似的生成函数。因此，整个问题的生成函数为下面的无穷乘积，其中 x<sup>n</sup> 的系数就是 p<sub>o</sub>(n)，即将 n 分拆成奇数之和的方式数：

<a id="b188"></a>

$$
\frac1{1-x}\cdot\frac1{1-x^3}\cdot\frac1{1-x^5}\cdots.
$$

<a id="b189"></a>

<strong>56.</strong> 为避免遗漏任何分拆，需要有条理地列举。每种情形都先从最大的部分开始。对于 n = 1，两类分拆都只有 1 = 1，故 p<sub>o</sub>(1) = p<sub>d</sub>(1) = 1。对于 n = 2，分拆成互不相同的数只有 2 = 2，分拆成奇数只有 2 = 1 + 1，故 p<sub>o</sub>(1) = p<sub>d</sub>(1) = 1。对于 n = 3，分拆成互不相同的数只有 3 = 3 和 3 = 2 + 1，分拆成奇数只有 3 = 3 和 3 = 1 + 1 + 1，故 p<sub>o</sub>(1) = p<sub>d</sub>(1) = 2。对于 n = 4，分拆成互不相同的数只有 4 = 4 和 4 = 3 + 1，分拆成奇数只有 4 = 3 + 1 和 4 = 1 + 1 + 1 + 1，故 p<sub>o</sub>(1) = p<sub>d</sub>(1) = 2。对于 n = 5，分拆成互不相同的数只有 5 = 5, 5 = 4 + 1 和 5 = 3 + 2，分拆成奇数只有 5 = 5, 5 = 3 + 1 + 1 和 5 = 1 + 1 + 1 + 1 + 1，故 p<sub>o</sub>(1) = p<sub>d</sub>(1) = 3。对于 n = 6，分拆成互不相同的数只有 6 = 6, 6 = 5 + 1, 6 = 4 + 2 和 6 = 3 + 2 + 1，分拆成奇数只有 6 = 5 + 1, 6 = 3 + 3, 6 = 3 + 1 + 1 + 1 和 6 = 1 + 1 + 1 + 1 + 1 + 1，故 p<sub>o</sub>(1) = p<sub>d</sub>(1) = 4。对于 n = 7，分拆成互不相同的数只有 7 = 7, 7 = 6 + 1, 7 = 5 + 2, 7 = 4 + 3 和 7 = 4 + 2 + 1，分拆成奇数只有 7 = 7, 7 = 5 + 1 + 1, 7 = 3 + 3 + 1, 7 = 3 + 1 + 1 + 1 + 1 和 7 = 1 + 1 + 1 + 1 + 1 + 1 + 1，故 p<sub>o</sub>(1) = p<sub>d</sub>(1) = 5。最后，对于 n = 8，分拆成互不相同的数只有 8 = 8, 8 = 7 + 1, 8 = 6 + 2、8 = 5 + 3, 8 = 5 + 2 + 1 和 8 = 4 + 3 + 1，分拆成奇数只有 8 = 7 + 1, 8 = 5 + 3、8 = 5 + 1 + 1 + 1, 8 = 3 + 3 + 1 + 1, 8 = 3 + 1 + 1 + 1 + 1 + 1 和 8 = 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1，故 p<sub>o</sub>(1) = p<sub>d</sub>(1) = 6。正如将在练习 57 中证明的，这些数目一一相等并非巧合。

[原题](dm-8-4.md#b385)

<a id="b190"></a>

<strong>58.</strong> 这道题很难。一种解法可见乔治·安德鲁斯的《整数划分理论》（艾迪生–韦斯利出版社，1976 年）[第 6 章](dm-6-intro.md)。

[原题](dm-8-4.md#b387)

<a id="b191"></a>

<strong>60. a)</strong> 若要第一次成功出现在第 n 次试验（其中 n ≥ 1），就必须先失败 n − 1 次，再成功一次。因此 p(X = n) = q<sup>n−1</sup>p，其中 p 为成功概率，q = 1 − p 为失败概率。于是概率生成函数为

[原题](dm-8-4.md#b394)

<a id="b192"></a>

$$
G(x)=\sum_{n=1}^{\infty} q^{n-1}px^n=px\sum_{n=1}^{\infty}(qx)^{n-1}=px\sum_{n=0}^{\infty}(qx)^n=\frac{px}{1-qx}.
$$

<a id="b193"></a>

<strong>b)</strong> 根据练习 59, E(X) 是 G(x) 在 x = 1 处的导数。这里有

<a id="b194"></a>

$$
G'(x)=\frac p{(1-qx)^2},\quad\text{所以}\quad G'(1)=\frac p{(1-q)^2}=\frac p{p^2}=\frac1p.
$$

<a id="b195"></a>

由同一练习还知道方差为 G<sup>′′</sup>(1) + G<sup>′</sup>(1) − G<sup>′</sup>(1)<sup>2</sup>，因此计算如下

<a id="b196"></a>

$$
G''(x)=\frac{2pq}{(1-qx)^3},\quad\text{所以}\quad G''(1)=\frac{2pq}{(1-q)^3}=\frac{2pq}{p^3}=\frac{2q}{p^2},
$$

<a id="b197"></a>

所以

<a id="b198"></a>

$$
V(X)=G''(1)+G'(1)-G'(1)^2=\frac{2q}{p^2}+\frac1p-\frac1{p^2}=\frac q{p^2}.
$$

<a id="b199"></a>

<strong>62.</strong> 先从定义出发，再利用以下事实。两个非负整数之和为 k 的唯一可能是其中一个为 i，另一个为 k − i，其中 i 为 0 到 k 之间（含两端）的某个整数。接着利用独立性，最后利用无穷级数乘法的定义，得到

[原题](dm-8-4.md#b400)

<a id="b200"></a>

$$
\begin{aligned}G_{X+Y}(x)&=\sum_{k=0}^{\infty} p(X+Y=k)x^k\\&=\sum_{k=0}^{\infty}\left(\sum_{i=0}^k p(X=i\text{ 且 }Y=k-i)\right)x^k\\&=\sum_{k=0}^{\infty}\left(\sum_{i=0}^k p(X=i)\cdot p(Y=k-i)\right)x^k\\&=G_X(x)\cdot G_Y(x)\end{aligned}
$$
