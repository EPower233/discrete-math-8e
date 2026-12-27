# Appendix 2 Exponential and Logarithmic Functions

原版第 973–975 页 · [中文](../zh/dm-app-2.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 附录 B 指数与对数函数](../../references/dm.pdf#page=838)

<a id="b0"></a>

In this appendix we review some of the basic properties of exponential functions and logarithms. These properties are used throughout the text. Students requiring further review of this material should consult precalculus or calculus books, such as those mentioned in the Suggested Readings.

<a id="b1"></a>

## A2.1 Exponential Functions

<a id="b2"></a>

Let <em>n</em> be a positive integer, and let <em>b</em> be a fixed positive real number. The function <em>f</em><sub><em>b</em></sub>(<em>n</em>) = <em>b</em><sup><em>n</em></sup> is defined by

<a id="b3"></a>

<em>f</em><sub><em>b</em></sub>(<em>n</em>) = <em>b</em><sup><em>n</em></sup> = <em>b</em> ⋅ <em>b</em> ⋅ <em>b</em> ⋅ ⋯ ⋅ <em>b</em><em>,</em>

<a id="b4"></a>

where there are <em>n</em> factors of <em>b</em> multiplied together on the right-hand side of the equation.

<a id="b5"></a>

We can define the function <em>f</em><sub><em>b</em></sub>(<em>x</em>) = <em>b</em><sup><em>x</em></sup> for all real numbers <em>x</em> using techniques from calculus. The function <em>f</em><sub><em>b</em></sub>(<em>x</em>) = <em>b</em><sup><em>x</em></sup> is called the <strong>exponential function to the base</strong> <strong><em>b</em></strong>. We will not discuss how to find the values of exponential functions to the base <em>b</em> when <em>x</em> is not an integer.

<a id="b6"></a>

Two of the important properties satisfied by exponential functions are given in [Theorem 1](dm-app-2.md#b7). Proofs of these and other related properties can be found in calculus texts.

<a id="b7"></a>

> <strong>THEOREM 1</strong> Let <em>b</em> be a positive real number and <em>x</em> and <em>y</em> real numbers. Then

<a id="b8"></a>

1\. <em>b</em><sup><em>x</em></sup><sup>+</sup><sup><em>y</em></sup> = <em>b</em><sup><em>x</em></sup><em>b</em><sup><em>y</em></sup>, and

<a id="b9"></a>

2\. (<em>b</em><sup><em>x</em></sup>)<sup><em>y</em></sup> = <em>b</em><sup><em>xy</em></sup>.

<a id="b10"></a>

We display the graphs of some exponential functions in [Figure 1](dm-app-2.md#b19).

<a id="b11"></a>

## A2.2 Logarithmic Functions

<a id="b12"></a>

Suppose that <em>b</em> is a real number with <em>b &gt;</em> 1. Then the exponential function <em>b</em><sup><em>x</em></sup> is strictly increasing (a fact shown in calculus). It is a one-to-one correspondence from the set of real numbers to the set of nonnegative real numbers. Hence, this function has an inverse log<sub><em>b</em></sub> <em>x</em>, called the <strong>logarithmic function to the base</strong> <strong><em>b</em></strong>. In other words, if <em>b</em> is a real number greater than 1 and <em>x</em> is a positive real number, then

<a id="b13"></a>

$b^{\log_{b}x}=x$<em>.</em>

<a id="b14"></a>

The value of this function at <em>x</em> is called the <strong>logarithm of</strong> <strong><em>x</em></strong> <strong>to the base</strong> <strong><em>b</em></strong>.

<a id="b15"></a>

From the definition, it follows that

<a id="b16"></a>

log<sub><em>b</em></sub><em>b</em><sup><em>x</em></sup> = <em>x</em><em>.</em>

<a id="b17"></a>

We give several important properties of logarithms in [Theorem 2](dm-app-2.md#b20).

<a id="b18"></a>

![FIGURE 1 Graphs of the exponential functions to the bases ½, 2, and 5.](../../assets/dm/p0974-fig01.svg)

<a id="b19"></a>

<strong>FIGURE 1</strong> <strong>Graphs of the exponential functions to the bases ½, 2, and 5.</strong>

<a id="b20"></a>

> <strong>THEOREM 2</strong> Let <em>b</em> be a real number greater than 1. Then

<a id="b21"></a>

1\. log<sub><em>b</em></sub>(<em>xy</em>) = log<sub><em>b</em></sub> <em>x</em> + log<sub><em>b</em></sub> <em>y</em> whenever <em>x</em> and <em>y</em> are positive real numbers, and

<a id="b22"></a>

2\. log<sub><em>b</em></sub>(<em>x</em><sup><em>y</em></sup>) = <em>y</em> log<sub><em>b</em></sub> <em>x</em> whenever <em>x</em> is a positive real number and <em>y</em> is a real number.

<a id="b23"></a>

<strong><em>Proof:</em></strong> Because log<sub><em>b</em></sub>(<em>xy</em>) is the unique real number with $b^{\log_{b}(xy)}=xy$, to prove part 1 it suffices to show that $b^{\log_{b}x+\log_{b}y}=xy$. By part 1 of [Theorem 1](dm-app-2.md#b7), we have

<a id="b24"></a>

$b^{\log_b x+\log_b y}=b^{\log_b x}b^{\log_b y}$

<a id="b25"></a>

= <em>xy</em><em>.</em>

<a id="b26"></a>

To prove part 2, it suffices to show that $b^{y\log_{b}x}=x^{y}$. By part 2 of [Theorem 1](dm-app-2.md#b7), we have

<a id="b27"></a>

$b^{y\log_{b}x}=(b^{\log_{b}x})^{y}$

<a id="b28"></a>

= <em>x</em><sup><em>y</em></sup><em>.</em>

<a id="b29"></a>

The following theorem relates logarithms to two different bases.

<a id="b30"></a>

> <strong>THEOREM 3</strong> <strong>CHANGE OF BASE FORMULA FOR LOGARITHMS</strong> Let <em>a</em> and <em>b</em> be real numbers greater than 1, and let <em>x</em> be a positive real number. Then

<a id="b31"></a>

log<sub><em>a</em></sub> <em>x</em> = log<sub><em>b</em></sub> <em>x</em>∕log<sub><em>b</em></sub> <em>a</em><em>.</em>

<a id="b32"></a>

<strong><em>Proof:</em></strong> To prove this result, it suffices to show that

<a id="b33"></a>

$b^{\log_{a}x\cdot\log_{b}a}=x$<em>.</em>

<a id="b34"></a>

By part 2 of [Theorem 1](dm-app-2.md#b7), we have

<a id="b35"></a>

$b^{\log_a x\,\cdot\,\log_b a}=(b^{\log_b a})^{\log_a x}$

<a id="b36"></a>

$=a^{\log_{a}x}$

<a id="b37"></a>

= <em>x</em><em>.</em>

<a id="b38"></a>

This completes the proof.

<a id="b39"></a>

![FIGURE 2 The graph of f(x) = 𝐥𝐨𝐠 x.](../../assets/dm/p0975-fig01.svg)

<a id="b40"></a>

<strong>FIGURE 2</strong> <strong>The graph of</strong> <strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong><strong>)</strong> <strong>=</strong> <strong>𝐥𝐨𝐠</strong> <strong><em>x</em></strong><strong>.</strong>

<a id="b41"></a>

Because the base used most often for logarithms in this text is <em>b</em> = 2, the notation log <em>x</em> is used throughout the test to denote log<sub>2</sub> <em>x</em>.

<a id="b42"></a>

The graph of the function <em>f</em> (<em>x</em>) = log <em>x</em> is displayed in [Figure 2](dm-app-2.md#b40). From [Theorem 3](dm-app-2.md#b30), when a base <em>b</em> other than 2 is used, a function that is a constant multiple of the function log <em>x</em>, namely, (1∕ log <em>b</em>) log <em>x</em>, is obtained.

<a id="b43"></a>

## Exercises

<a id="b44"></a>

<strong>1.</strong> Express each of the following quantities as powers of 2.

[答案](dm-answers-a.md#b13)

<a id="b45"></a>

<strong>a)</strong> 2 ⋅ 2<sup>2</sup>

<a id="b46"></a>

<strong>b)</strong> (2<sup>2</sup>)<sup>3</sup>

<a id="b47"></a>

<strong>c)</strong> $2^{(2^{2})}$

<a id="b48"></a>

<strong>2.</strong> Find each of the following quantities.

[题解](dm-sup-a-2.md#b0)

<a id="b49"></a>

<strong>a)</strong> log<sub>2</sub> 1024

<a id="b50"></a>

<strong>b)</strong> log<sub>2</sub> 1∕4

<a id="b51"></a>

<strong>c)</strong> log<sub>4</sub> 8

<a id="b52"></a>

<strong>3.</strong> Suppose that log<sub>4</sub> <em>x</em> = <em>y</em>, where <em>x</em> is a positive real number. Find each of the following quantities.

[答案](dm-answers-a.md#b14)

<a id="b53"></a>

<strong>a)</strong> log<sub>2</sub> <em>x</em>

<a id="b54"></a>

<strong>b)</strong> log<sub>8</sub> <em>x</em>

<a id="b55"></a>

<strong>c)</strong> log<sub>16</sub> <em>x</em>

<a id="b56"></a>

☞ <strong>4.</strong> Let <em>a</em>, <em>b</em>, and <em>c</em> be positive real numbers. Show that $a^{\log_{b}c}=$ $c^{\log_{b}a}$.

[题解](dm-sup-a-2.md#b3)

<a id="b57"></a>

<strong>5.</strong> Draw the graph of <em>f</em> (<em>x</em>) = <em>b</em><sup><em>x</em></sup> for all real numbers <em>x</em> if <em>b</em> is

[答案](dm-answers-a.md#b15)

<a id="b58"></a>

<strong>a)</strong> 3.

<a id="b59"></a>

<strong>b)</strong> 1∕3.

<a id="b60"></a>

<strong>c)</strong> 1.

<a id="b61"></a>

<strong>6.</strong> Draw the graph of <em>f</em> (<em>x</em>) = log<sub><em>b</em></sub> <em>x</em> for positive real numbers <em>x</em> if <em>b</em> is

[题解](dm-sup-a-2.md#b5)

<a id="b62"></a>

<strong>a)</strong> 4.

<a id="b63"></a>

<strong>b)</strong> 100.

<a id="b64"></a>

<strong>c)</strong> 1000.
