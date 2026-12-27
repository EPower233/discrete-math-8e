# 附录 2 · 指数函数与对数函数

原版第 973–975 页 · [English](../en/dm-app-2.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 附录 B 指数与对数函数](../../references/dm.pdf#page=838)

<a id="b0"></a>

本附录回顾指数函数和对数的一些基本性质。这些性质在全书各处都会用到。需要进一步复习这些内容的同学可以查阅微积分预备课程教材或微积分教材，例如“推荐读物”中提到的那些书。

<a id="b1"></a>

## A2.1 指数函数

<a id="b2"></a>

设 <em>n</em> 是正整数，<em>b</em> 是固定的正实数。函数 <em>f</em><sub><em>b</em></sub>(<em>n</em>) = <em>b</em><sup><em>n</em></sup> 定义如下：

<a id="b3"></a>

<em>f</em><sub><em>b</em></sub>(<em>n</em>) = <em>b</em><sup><em>n</em></sup> = <em>b</em> ⋅ <em>b</em> ⋅ <em>b</em> ⋅ ⋯ ⋅ <em>b</em><em>,</em>

<a id="b4"></a>

其中等式右边是 <em>n</em> 个因子 <em>b</em> 相乘。

<a id="b5"></a>

利用微积分的方法，可以对所有实数 <em>x</em> 定义函数 <em>f</em><sub><em>b</em></sub>(<em>x</em>) = <em>b</em><sup><em>x</em></sup>。函数 <em>f</em><sub><em>b</em></sub>(<em>x</em>) = <em>b</em><sup><em>x</em></sup> 称为以 <strong><em>b</em></strong> 为底的指数函数。当 <em>x</em> 不是整数时，如何求以 <em>b</em> 为底的指数函数的值，这里不作讨论。

<a id="b6"></a>

[定理 1](dm-app-2.md#b7) 给出了指数函数满足的两条重要性质。这两条性质和其他相关性质的证明可以在微积分教材中找到。

<a id="b7"></a>

> <strong>定理 1</strong> 设 <em>b</em> 为正实数，<em>x</em> 和 <em>y</em> 为实数。则

<a id="b8"></a>

1\. <em>b</em><sup><em>x</em></sup><sup>+</sup><sup><em>y</em></sup> = <em>b</em><sup><em>x</em></sup><em>b</em><sup><em>y</em></sup>，且

<a id="b9"></a>

2\. (<em>b</em><sup><em>x</em></sup>)<sup><em>y</em></sup> = <em>b</em><sup><em>xy</em></sup>.

<a id="b10"></a>

[图 1](dm-app-2.md#b19) 给出了几个指数函数的图像。

<a id="b11"></a>

## A2.2 对数函数

<a id="b12"></a>

假设 <em>b</em> 是满足 <em>b &gt;</em> 1 的实数。则指数函数 <em>b</em><sup><em>x</em></sup> 是严格递增的（这一事实可在微积分中证明）。它是从实数集到非负实数集的一一对应。因此，这个函数有反函数 log<sub><em>b</em></sub> <em>x</em>，称为以 <strong><em>b</em></strong> 为底的对数函数。换句话说，若 <em>b</em> 是大于 1 的实数，<em>x</em> 是正实数，则

<a id="b13"></a>

$b^{\log_{b}x}=x$<em>.</em>

<a id="b14"></a>

这个函数在 <em>x</em> 处的值称为 <strong><em>x</em></strong> 以 <strong><em>b</em></strong> 为底的对数。

<a id="b15"></a>

由定义可得

<a id="b16"></a>

log<sub><em>b</em></sub><em>b</em><sup><em>x</em></sup> = <em>x</em><em>.</em>

<a id="b17"></a>

[定理 2](dm-app-2.md#b20) 给出了对数的几条重要性质。

<a id="b18"></a>

![FIGURE 1 Graphs of the exponential functions to the bases ½, 2, and 5.](../../assets/dm/p0974-fig01.svg)

<a id="b19"></a>

<strong>图 1</strong> 分别以 ½、2 和 5 为底的指数函数的图像。

<a id="b20"></a>

> <strong>定理 2</strong> 设 <em>b</em> 是大于 1 的实数。则

<a id="b21"></a>

1\. 只要 <em>x</em> 和 <em>y</em> 都是正实数，就有 log<sub><em>b</em></sub>(<em>xy</em>) = log<sub><em>b</em></sub> <em>x</em> + log<sub><em>b</em></sub> <em>y</em>，且

<a id="b22"></a>

2\. 只要 <em>x</em> 是正实数、<em>y</em> 是实数，就有 log<sub><em>b</em></sub>(<em>x</em><sup><em>y</em></sup>) = <em>y</em> log<sub><em>b</em></sub> <em>x</em>。

<a id="b23"></a>

证明：由于 log<sub><em>b</em></sub>(<em>xy</em>) 是满足 $b^{\log_{b}(xy)}=xy$ 的唯一实数，要证明第 1 部分，只需证明 $b^{\log_{b}x+\log_{b}y}=xy$。由[定理 1](dm-app-2.md#b7) 的第 1 部分，有

<a id="b24"></a>

$b^{\log_b x+\log_b y}=b^{\log_b x}b^{\log_b y}$

<a id="b25"></a>

= <em>xy</em><em>.</em>

<a id="b26"></a>

要证明第 2 部分，只需证明 $b^{y\log_{b}x}=x^{y}$。由[定理 1](dm-app-2.md#b7) 的第 2 部分，有

<a id="b27"></a>

$b^{y\log_{b}x}=(b^{\log_{b}x})^{y}$

<a id="b28"></a>

= <em>x</em><sup><em>y</em></sup><em>.</em>

<a id="b29"></a>

下一个定理给出了不同底数的对数之间的关系。

<a id="b30"></a>

> <strong>定理 3</strong> 对数换底公式 设 <em>a</em> 和 <em>b</em> 是大于 1 的实数，<em>x</em> 是正实数。则

<a id="b31"></a>

log<sub><em>a</em></sub> <em>x</em> = log<sub><em>b</em></sub> <em>x</em>∕log<sub><em>b</em></sub> <em>a</em><em>.</em>

<a id="b32"></a>

证明：要证明这个结论，只需证明

<a id="b33"></a>

$b^{\log_{a}x\cdot\log_{b}a}=x$<em>.</em>

<a id="b34"></a>

由[定理 1](dm-app-2.md#b7) 的第 2 部分，有

<a id="b35"></a>

$b^{\log_a x\,\cdot\,\log_b a}=(b^{\log_b a})^{\log_a x}$

<a id="b36"></a>

$=a^{\log_{a}x}$

<a id="b37"></a>

= <em>x</em><em>.</em>

<a id="b38"></a>

证毕。

<a id="b39"></a>

![FIGURE 2 The graph of f(x) = 𝐥𝐨𝐠 x.](../../assets/dm/p0975-fig01.svg)

<a id="b40"></a>

<strong>图 2</strong> <strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong>) <strong>=</strong> 𝐥𝐨𝐠 <strong><em>x</em></strong> 的图像。

<a id="b41"></a>

由于本书最常用的对数底数为 <em>b</em> = 2，因此全书都用记号 log <em>x</em> 表示 log<sub>2</sub> <em>x</em>。

<a id="b42"></a>

[图 2](dm-app-2.md#b40) 给出了函数 <em>f</em> (<em>x</em>) = log <em>x</em> 的图像。由[定理 3](dm-app-2.md#b30) 可知，若使用异于 2 的底数 <em>b</em>，所得函数就是函数 log <em>x</em> 的常数倍，即 (1∕ log <em>b</em>) log <em>x</em>。

<a id="b43"></a>

## 练习

<a id="b44"></a>

<strong>1.</strong> 把下列各量表示为 2 的幂。

[答案](dm-answers-a.md#b13)

<a id="b45"></a>

<strong>a)</strong> 2 ⋅ 2<sup>2</sup>

<a id="b46"></a>

<strong>b)</strong> (2<sup>2</sup>)<sup>3</sup>

<a id="b47"></a>

<strong>c)</strong> $2^{(2^{2})}$

<a id="b48"></a>

<strong>2.</strong> 求下列各量的值。

[题解](dm-sup-a-2.md#b0)

<a id="b49"></a>

<strong>a)</strong> log<sub>2</sub> 1024

<a id="b50"></a>

<strong>b)</strong> log<sub>2</sub> 1∕4

<a id="b51"></a>

<strong>c)</strong> log<sub>4</sub> 8

<a id="b52"></a>

<strong>3.</strong> 假设 log<sub>4</sub> <em>x</em> = <em>y</em>，其中 <em>x</em> 是正实数。求下列各量的值。

[答案](dm-answers-a.md#b14)

<a id="b53"></a>

<strong>a)</strong> log<sub>2</sub> <em>x</em>

<a id="b54"></a>

<strong>b)</strong> log<sub>8</sub> <em>x</em>

<a id="b55"></a>

<strong>c)</strong> log<sub>16</sub> <em>x</em>

<a id="b56"></a>

☞ 4. 设 <em>a</em>, <em>b</em> 和 <em>c</em> 为正实数。证明 $a^{\log_{b}c}=$ $c^{\log_{b}a}$。

[题解](dm-sup-a-2.md#b3)

<a id="b57"></a>

<strong>5.</strong> 当 <em>b</em> 分别取下列值时，对所有实数 <em>x</em> 画出 <em>f</em> (<em>x</em>) = <em>b</em><sup><em>x</em></sup> 的图像。

[答案](dm-answers-a.md#b15)

<a id="b58"></a>

<strong>a)</strong> 3.

<a id="b59"></a>

<strong>b)</strong> 1∕3.

<a id="b60"></a>

<strong>c)</strong> 1.

<a id="b61"></a>

<strong>6.</strong> 当 <em>b</em> 分别取下列值时，对正实数 <em>x</em> 画出 <em>f</em> (<em>x</em>) = log<sub><em>b</em></sub> <em>x</em> 的图像。

[题解](dm-sup-a-2.md#b5)

<a id="b62"></a>

<strong>a)</strong> 4.

<a id="b63"></a>

<strong>b)</strong> 100.

<a id="b64"></a>

<strong>c)</strong> 1000.
