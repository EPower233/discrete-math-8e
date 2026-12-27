# Chapter 12 review and projects

原版第 903–907 页 · [中文](../zh/dm-12-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 12 章　关键术语和结论、复习题](../../references/dm.pdf#page=774)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>Boolean variable:</strong> a variable that assumes only the values 0 and 1

<a id="b3"></a>

$\overline{\boldsymbol{x}}$ <strong>(complement of</strong> <strong><em>x</em></strong><strong>):</strong> an expression with the value 1 when <em>x</em> has the value 0 and the value 0 when <em>x</em> has the value 1

<a id="b4"></a>

<strong><em>x</em></strong> <strong>⋅</strong> <strong><em>y</em></strong> <strong>(</strong>or <strong><em>xy</em></strong><strong>) (Boolean product</strong> or <strong>conjunction of</strong> <strong><em>x</em></strong> <strong>and</strong> <strong><em>y</em></strong><strong>):</strong> an expression with the value 1 when both <em>x</em> and <em>y</em> have the value 1 and the value 0 otherwise

<a id="b5"></a>

<strong><em>x</em></strong> <strong>+</strong> <strong><em>y</em></strong> <strong>(Boolean sum</strong> or <strong>disjunction of</strong> <strong><em>x</em></strong> <strong>and</strong> <strong><em>y</em></strong><strong>):</strong> an expression with the value 1 when either <em>x</em> or <em>y</em>, or both, has the value 1, and 0 otherwise

<a id="b6"></a>

<strong>Boolean expressions:</strong> the expressions obtained recursively by specifying that 0, 1, <em>x</em><sub>1</sub>, … <em>, x</em><sub><em>n</em></sub> are Boolean expressions and $\overline{E}_{1},(E_{1}+E_{2})$, and (<em>E</em><sub>1</sub><em>E</em><sub>2</sub>) are Boolean expressions if <em>E</em><sub>1</sub> and <em>E</em><sub>2</sub> are

<a id="b7"></a>

<strong>dual of a Boolean expression:</strong> the expression obtained by interchanging + signs and ⋅ signs and interchanging 0s and 1s

<a id="b8"></a>

<strong>Boolean function of degree</strong> <strong><em>n</em></strong><strong>:</strong> a function from <em>B</em><sup><em>n</em></sup> to <em>B</em> where <em>B</em> = {0, 1}

<a id="b9"></a>

<strong>Boolean algebra:</strong> a set <em>B</em> with two binary operations ∨ and ∧, elements 0 and 1, and a complementation operator ¯ that satisfies the identity, complement, associative, commutative, and distributive laws

<a id="b10"></a>

<strong>literal of the Boolean variable</strong> <strong><em>x</em></strong><strong>:</strong> either <em>x</em> or $\overline{x}$

<a id="b11"></a>

<strong>minterm of</strong> <strong><em>x</em></strong><sub><strong>1</strong></sub><strong>,</strong> <strong><em>x</em></strong><sub><strong>2</strong></sub><strong>,</strong> <strong>…</strong> <strong><em>, x</em></strong><sub><strong><em>n</em></strong></sub><strong>:</strong> a Boolean product <em>y</em><sub>1</sub><em>y</em><sub>2</sub> ⋯ <em>y</em><sub><em>n</em></sub>, where each <em>y</em><sub><em>i</em></sub> is either <em>x</em><sub><em>i</em></sub> or $\overline{x}_{i}$

<a id="b12"></a>

<strong>sum-of-products expansion (</strong>or <strong>disjunctive normal form):</strong> the representation of a Boolean function as a disjunction of minterms

<a id="b13"></a>

<strong>functionally complete:</strong> a set of Boolean operators is called functionally complete if every Boolean function can be represented using these operators

<a id="b14"></a>

<strong><em>x</em></strong> <strong>∣</strong> <strong><em>y</em></strong> <strong>(</strong>or <strong><em>x</em></strong> <strong><em>NAND</em></strong> <strong><em>y</em></strong><strong>):</strong> the expression that has the value 0 when both <em>x</em> and <em>y</em> have the value 1 and the value 1 otherwise

<a id="b15"></a>

<strong><em>x</em></strong> <strong>↓</strong> <strong><em>y</em></strong> <strong>(</strong>or <strong><em>x</em></strong> <strong><em>NOR</em></strong> <strong><em>y</em></strong><strong>):</strong> the expression that has the value 0 when either <em>x</em> or <em>y</em> or both have the value 1 and the value 0 otherwise

> 校注　或非运算（NOR）定义末尾的“否则值为 0”应为“否则值为 1”。当且仅当两个输入都为 0 时，或非运算的结果为 1。

<a id="b16"></a>

<strong>inverter:</strong> a device that accepts the value of a Boolean variable as input and produces the complement of the input

<a id="b17"></a>

<strong>OR gate:</strong> a device that accepts the values of two or more Boolean variables as input and produces their Boolean sum as output

<a id="b18"></a>

<strong>AND gate:</strong> a device that accepts the values of two or more Boolean variables as input and produces their Boolean product as output

<a id="b19"></a>

<strong>half adder:</strong> a circuit that adds two bits, producing a sum bit and a carry bit

<a id="b20"></a>

<strong>full adder:</strong> a circuit that adds two bits and a carry, producing a sum bit and a carry bit

<a id="b21"></a>

<strong>K</strong><strong>-map for</strong> <strong><em>n</em></strong> <strong>variables:</strong> a rectangle divided into 2<sup><em>n</em></sup> cells where each cell represents a minterm in the variables

<a id="b22"></a>

<strong>minimization of a Boolean function:</strong> representing a Boolean function as the sum of the fewest products of literals such that these products contain the fewest literals possible among all sums of products that represent this Boolean function

<a id="b23"></a>

<strong>implicant of a Boolean function:</strong> a product of literals with the property that if this product has the value 1, then the value of this Boolean function is 1

<a id="b24"></a>

<strong>prime implicant of a Boolean function:</strong> a product of literals that is an implicant of the Boolean function and no product obtained by deleting a literal is also an implicant of this function

<a id="b25"></a>

<strong>essential prime implicant of a Boolean function:</strong> a prime implicant of the Boolean function that must be included in a minimization of this function

<a id="b26"></a>

<strong>don’t care condition:</strong> a combination of input values for a circuit that is not possible or never occurs

<a id="b27"></a>

<strong>RESULTS</strong>

<a id="b28"></a>

The identities for Boolean algebra (see [Table 5](dm-12-1.md#b53) in [Section 12.1](dm-12-1.md)).

<a id="b29"></a>

An identity between Boolean functions represented by Boolean expressions remains valid when the duals of both sides of the identity are taken.

<a id="b30"></a>

Every Boolean function can be represented by a sum-of-products expansion.

<a id="b31"></a>

Each of the sets {+,<sup>−</sup>} and {⋅,<sup>−</sup>} is functionally complete.

<a id="b32"></a>

Each of the sets { ↓ } and { | } is functionally complete.

<a id="b33"></a>

The use of K-maps to minimize Boolean expressions.

<a id="b34"></a>

The Quine–McCluskey method for minimizing Boolean expressions.

<a id="b35"></a>

## Review Questions

<a id="b36"></a>

<strong>1.</strong> Define a Boolean function of degree <em>n</em>.

<a id="b37"></a>

<strong>2.</strong> How many Boolean functions of degree two are there?

<a id="b38"></a>

<strong>3.</strong> Give a recursive definition of the set of Boolean expressions.

<a id="b39"></a>

<strong>4. a)</strong> What is the dual of a Boolean expression?

<a id="b40"></a>

<strong>b)</strong> What is the duality principle? How can it be used to find new identities involving Boolean expressions?

<a id="b41"></a>

<strong>5.</strong> Explain how to construct the sum-of-products expansion of a Boolean function.

<a id="b42"></a>

<strong>6. a)</strong> What does it mean for a set of operators to be functionally complete?

<a id="b43"></a>

<strong>b)</strong> Is the set {+, ⋅} functionally complete?

<a id="b44"></a>

<strong>c)</strong> Are there sets of a single operator that are functionally complete?

<a id="b45"></a>

<strong>7.</strong> Explain how to build a circuit for a light controlled by two switches using OR gates, AND gates, and inverters.

<a id="b46"></a>

<strong>8.</strong> Construct a half adder using OR gates, AND gates, and inverters.

<a id="b47"></a>

<strong>9.</strong> Is there a single type of logic gate that can be used to build all circuits that can be built using OR gates, AND gates, and inverters?

<a id="b48"></a>

<strong>10. a)</strong> Explain how K-maps can be used to simplify sum-of-products expansions in three Boolean variables.

<a id="b49"></a>

<strong>b)</strong> Use a K-map to simplify the sum-of-products expansion <em>xyz</em> $+x\overline{y}z+x\overline{y}\,\overline{z}+\overline{x}yz+\overline{x}\,\overline{y}\,\overline{z}$.

<a id="b50"></a>

<strong>11. a)</strong> Explain how K-maps can be used to simplify sum-of-products expansions in four Boolean variables.

<a id="b51"></a>

<strong>b)</strong> Use a K-map to simplify the sum-of-products expansion <em>wxyz</em> $+wxy\overline{z}+wx\overline{y}z+wx\overline{y}\,\overline{z}+w\overline{x}yz+w\overline{x}\,\overline{y}z+$ $\overline{w}xyz+\overline{w}\,\overline{x}yz+\overline{w}\,\overline{x}y\overline{z}$.

<a id="b52"></a>

<strong>12. a)</strong> What is a <em>don’t</em> <em>care</em> condition?

<a id="b53"></a>

<strong>b)</strong> Explain how <em>don’t</em> <em>care</em> conditions can be used to build a circuit using OR gates, AND gates, and inverters that produces an output of 1 if a decimal digit is 6 or greater, and an output of 0 if this digit is less than 6.

<a id="b54"></a>

<strong>13. a)</strong> Explain how to use the Quine–McCluskey method to simplify sum-of-products expansions.

<a id="b55"></a>

<strong>b)</strong> Use this method to simplify $xy\overline{z}+x\overline{y}\,\overline{z}+\overline{x}y\overline{z}+\overline{x}\,\overline{y}z+$ $\overline{x}\,\overline{y}\,\overline{z}$.

<a id="b56"></a>

## Supplementary Exercises

<a id="b57"></a>

<strong>1.</strong> For which values of the Boolean variables <em>x</em>, <em>y</em>, and <em>z</em> does

[答案](dm-answers-12.md#b106)

<a id="b58"></a>

<strong>a)</strong> <em>x</em> + <em>y</em> + <em>z</em> = <em>xyz</em>?

<a id="b59"></a>

<strong>b)</strong> <em>x</em>(<em>y</em> + <em>z</em>) = <em>x</em> + <em>yz</em>?

<a id="b60"></a>

<strong>c)</strong> $\overline{x}\,\overline{y}\,\overline{z}=x+y+z$?

<a id="b61"></a>

<strong>2.</strong> Let <em>x</em> and <em>y</em> belong to {0, 1}. Does it necessarily follow that <em>x</em> = <em>y</em> if there exists a value <em>z</em> in {0, 1} such that

[题解](dm-sup-12-supp.md#b0)

<a id="b62"></a>

<strong>a)</strong> <em>xz</em> = <em>yz</em>?

<a id="b63"></a>

<strong>b)</strong> <em>x</em> + <em>z</em> = <em>y</em> + <em>z</em>?

<a id="b64"></a>

<strong>c)</strong> <em>x ⊕ z</em> = <em>y ⊕ z</em>?

<a id="b65"></a>

<strong>d)</strong> <em>x</em> ↓ <em>z</em> = <em>y</em> ↓ <em>z</em>?

<a id="b66"></a>

<strong>e)</strong> <em>x</em> ∣ <em>z</em> = <em>y</em> ∣ <em>z</em>?

<a id="b67"></a>

A Boolean function <em>F</em> is called <strong>self-dual</strong> if and only if

<a id="b68"></a>

$F(x_{1},\ldots,x_{n})=\overline{F(\overline{x}_{1},\ldots,\overline{x}_{n})}$.

<a id="b69"></a>

<strong>3.</strong> Which of these functions are self-dual?

[答案](dm-answers-12.md#b107)

<a id="b70"></a>

<strong>a)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em>

<a id="b71"></a>

<strong>b)</strong> $F(x,y)=xy+\overline{x}\,\overline{y}$

<a id="b72"></a>

<strong>c)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> + <em>y</em>

<a id="b73"></a>

<strong>d)</strong> $F(x,y)=xy+\overline{x}y$

<a id="b74"></a>

<strong>4.</strong> Give an example of a self-dual Boolean function of three variables.

[题解](dm-sup-12-supp.md#b5)

<a id="b75"></a>

<strong>∗5.</strong> How many Boolean functions of degree <em>n</em> are self-dual?

[答案](dm-answers-12.md#b108)

<a id="b76"></a>

We define the relation ≤ on the set of Boolean functions of degree <em>n</em> so that <em>F</em> ≤ <em>G</em>, where <em>F</em> and <em>G</em> are Boolean functions if and only if <em>G</em>(<em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub>) = 1 whenever <em>F</em>(<em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>,</em> <em>x</em><sub><em>n</em></sub>) = 1.

<a id="b77"></a>

<strong>6.</strong> Determine whether <em>F</em> ≤ <em>G</em> or <em>G</em> ≤ <em>F</em> for the following pairs of functions.

[题解](dm-sup-12-supp.md#b6)

<a id="b78"></a>

<strong>a)</strong> <em>F</em>(<em>x, y</em>) = <em>x, G</em>(<em>x, y</em>) = <em>x</em> + <em>y</em>

<a id="b79"></a>

<strong>b)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> + <em>y, G</em>(<em>x, y</em>) = <em>xy</em>

<a id="b80"></a>

<strong>c)</strong> $F(x,y)=\overline{x},G(x,y)=x+y$

<a id="b81"></a>

<strong>7.</strong> Show that if <em>F</em> and <em>G</em> are Boolean functions of degree <em>n</em>, then

[答案](dm-answers-12.md#b109)

<a id="b82"></a>

<strong>a)</strong> <em>F</em> ≤ <em>F</em> + <em>G</em>.

<a id="b83"></a>

<strong>b)</strong> <em>FG</em> ≤ <em>F</em>.

<a id="b84"></a>

<strong>8.</strong> Show that if <em>F</em>, <em>G</em>, and <em>H</em> are Boolean functions of degree <em>n</em>, then <em>F</em> + <em>G</em> ≤ <em>H</em> if and only if <em>F</em> ≤ <em>H</em> and <em>G</em> ≤ <em>H</em>.

[题解](dm-sup-12-supp.md#b9)

<a id="b85"></a>

<strong>∗9.</strong> Show that the relation ≤ is a partial ordering on the set of Boolean functions of degree <em>n</em>.

[答案](dm-answers-12.md#b110)

<a id="b86"></a>

<strong>∗10.</strong> Draw the Hasse diagram for the poset consisting of the set of the 16 Boolean functions of degree two (shown in [Table 3](dm-12-1.md#b41) of [Section 12.1](dm-12-1.md)) with the partial ordering ≤.

[题解](dm-sup-12-supp.md#b11)

<a id="b87"></a>

<strong>∗11.</strong> For each of these equalities either prove it is an identity or find a set of values of the variables for which it does not hold.

[答案](dm-answers-12.md#b111)

<a id="b88"></a>

<strong>a)</strong> <em>x</em> ∣ (<em>y</em> ∣ <em>z</em>) = (<em>x</em> ∣ <em>y</em>) ∣ <em>z</em>

<a id="b89"></a>

<strong>b)</strong> <em>x</em> ↓ (<em>y</em> ↓ <em>z</em>) = (<em>x</em> ↓ <em>y</em>) ↓ (<em>x</em> ↓ <em>z</em>)

<a id="b90"></a>

<strong>c)</strong> <em>x</em> ↓ (<em>y</em> ∣ <em>z</em>) = (<em>x</em> ↓ <em>y</em>) ∣ (<em>x</em> ↓ <em>z</em>)

<a id="b91"></a>

Define the Boolean operator ⊙ as follows: 1 ⊙ 1 = 1, 1 ⊙ 0 = 0, 0 ⊙ 1 = 0, and 0 ⊙ 0 = 1.

<a id="b92"></a>

<strong>12.</strong> Show that $x\odot y=xy+\overline{x}\,\overline{y}$.

[题解](dm-sup-12-supp.md#b13)

<a id="b93"></a>

<strong>13.</strong> Show that $x\odot y=\overline{(x\oplus y)}$.

[答案](dm-answers-12.md#b112)

<a id="b94"></a>

<strong>14.</strong> Show that each of these identities holds.

[题解](dm-sup-12-supp.md#b14)

<a id="b95"></a>

<strong>a)</strong> <em>x ⊙ x</em> = 1

<a id="b96"></a>

<strong>b)</strong> $x\odot\overline{x}=0$

<a id="b97"></a>

<strong>c)</strong> <em>x ⊙ y</em> = <em>y ⊙ x</em>

<a id="b98"></a>

<strong>15.</strong> Is it always true that (<em>x ⊙ y</em>) <em>⊙ z</em> = <em>x ⊙</em> (<em>y ⊙ z</em>)?

[答案](dm-answers-12.md#b114)

<a id="b99"></a>

<strong>∗16.</strong> Determine whether the set {⊙} is functionally complete.

[题解](dm-sup-12-supp.md#b17)

<a id="b100"></a>

<strong>∗17.</strong> How many of the 16 Boolean functions in two variables <em>x</em> and <em>y</em> can be represented using only the given set of operators, variables <em>x</em> and <em>y</em>, and values 0 and 1?

[答案](dm-answers-12.md#b115)

<a id="b101"></a>

<strong>a)</strong> {¯}

<a id="b102"></a>

<strong>b)</strong> {⋅}

<a id="b103"></a>

<strong>c)</strong> {+}

<a id="b104"></a>

<strong>d)</strong> {⋅, +}

<a id="b105"></a>

The notation for an <strong>XOR gate</strong>, which produces the output <em>x ⊕ y</em> from <em>x</em> and <em>y</em>, is as follows:

<a id="b106"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig01.svg)

<a id="b107"></a>

<strong>18.</strong> Determine the output of each of these circuits.

[题解](dm-sup-12-supp.md#b18)

<a id="b108"></a>

<strong>a)</strong>

<a id="b109"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig02.svg)

<a id="b110"></a>

<strong>b)</strong>

<a id="b111"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig03.svg)

<a id="b112"></a>

<strong>19.</strong> Show how a half adder can be constructed using fewer gates than are used in [Figure 8](dm-12-3.md#b43) of [Section 12.3](dm-12-3.md) when XOR gates can be used in addition to OR gates, AND gates, and inverters.

[答案](dm-answers-12.md#b116)

<a id="b113"></a>

<strong>20.</strong> Design a circuit that determines whether three or more of four individuals on a committee vote yes on an issue, where each individual uses a switch for the voting.

[题解](dm-sup-12-supp.md#b20)

<a id="b114"></a>

A <strong>threshold gate</strong> produces an output <em>y</em> that is either 0 or 1 given a set of input values for the Boolean variables <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub>. A threshold gate has a <strong>threshold value</strong> <em>T</em>, which is a real number, and <strong>weights</strong> <em>w</em><sub>1</sub><em>, w</em><sub>2</sub>, … <em>, w</em><sub><em>n</em></sub>, each of which is a real number. The output <em>y</em> of the threshold gate is 1 if and only if <em>w</em><sub>1</sub><em>x</em><sub>1</sub> + <em>w</em><sub>2</sub><em>x</em><sub>2</sub> + ⋯ + <em>w</em><sub><em>n</em></sub><em>x</em><sub><em>n</em></sub> ≥ <em>T</em>. The threshold gate with threshold value <em>T</em> and weights <em>w</em><sub>1</sub><em>, w</em><sub>2</sub>, … <em>, w</em><sub><em>n</em></sub> is represented by the following diagram. Threshold gates are useful in modeling in neurophysiology and in artificial intelligence.

<a id="b115"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig04.svg)

<a id="b116"></a>

<strong>21.</strong> A threshold gate represents a Boolean function. Find a Boolean expression for the Boolean function represented by this threshold gate.

[答案](dm-answers-12.md#b118)

<a id="b117"></a>

![Figure · PDF 905](../../assets/dm/p0905-fig05.svg)

<a id="b118"></a>

<strong>22.</strong> A Boolean function that can be represented by a threshold gate is called a <strong>threshold function</strong>. Show that each of these functions is a threshold function.

[题解](dm-sup-12-supp.md#b22)

<a id="b119"></a>

<strong>a)</strong> $F(x)=\overline{x}$

<a id="b120"></a>

<strong>b)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> + <em>y</em>

<a id="b121"></a>

<strong>c)</strong> <em>F</em>(<em>x, y</em>) = <em>xy</em>

<a id="b122"></a>

<strong>d)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> ∣ <em>y</em>

<a id="b123"></a>

<strong>e)</strong> <em>F</em>(<em>x, y</em>) = <em>x</em> ↓ <em>y</em>

<a id="b124"></a>

<strong>f)</strong> <em>F</em>(<em>x, y, z</em>) = <em>x</em> + <em>yz</em>

<a id="b125"></a>

<strong>g)</strong> <em>F</em>(<em>w, x, y, z</em>) = <em>w</em> + <em>xy</em> + <em>z</em>

<a id="b126"></a>

<strong>h)</strong> <em>F</em>(<em>w, x, y, z</em>) = <em>wxz</em> $+x\overline{y}z$

<a id="b127"></a>

<strong>∗23.</strong> Show that <em>F</em>(<em>x, y</em>) = <em>x ⊕ y</em> is not a threshold function.

[答案](dm-answers-12.md#b119)

<a id="b128"></a>

<strong>∗24.</strong> Show that <em>F</em>(<em>w, x, y, z</em>) = <em>wx</em> + <em>yz</em> is not a threshold function.

[题解](dm-sup-12-supp.md#b31)

<a id="b129"></a>

## Computer Projects

<a id="b130"></a>

> <strong>Write programs with these input and output.</strong>

<a id="b131"></a>

<strong>1.</strong> Given the values of two Boolean variables <em>x</em> and <em>y</em>, find the values of <em>x</em> + <em>y</em>, <em>xy</em>, <em>x ⊕ y</em>, <em>x</em> ∣ <em>y</em>, and <em>x</em> ↓ <em>y</em>.

<a id="b132"></a>

<strong>2.</strong> Construct a table listing the set of values of all 256 Boolean functions of degree three.

<a id="b133"></a>

<strong>3.</strong> Given the values of a Boolean function in <em>n</em> variables, where <em>n</em> is a positive integer, construct the sum-of-products expansion of this function.

<a id="b134"></a>

<strong>4.</strong> Given the table of values of a Boolean function, express this function using only the operators ⋅ and ¯.

<a id="b135"></a>

<strong>5.</strong> Given the table of values of a Boolean function, express this function using only the operators + and ¯.

<a id="b136"></a>

<strong>∗6.</strong> Given the table of values of a Boolean function, express this function using only the operator | .

<a id="b137"></a>

<strong>∗7.</strong> Given the table of values of a Boolean function, express this function using only the operator ↓.

<a id="b138"></a>

<strong>8.</strong> Given the table of values of a Boolean function of degree three, construct its K-map.

<a id="b139"></a>

<strong>9.</strong> Given the table of values of a Boolean function of degree four, construct its K-map.

<a id="b140"></a>

<strong>∗∗10.</strong> Given the table of values of a Boolean function, use the Quine–McCluskey method to find a minimal sum-of-products representation of this function.

<a id="b141"></a>

<strong>11.</strong> Given a threshold value and a set of weights for a threshold gate and the values of the <em>n</em> Boolean variables in the input, determine the output of this gate.

<a id="b142"></a>

<strong>12.</strong> Given a positive integer <em>n</em>, construct a random Boolean expression in <em>n</em> variables in disjunctive normal form.

<a id="b143"></a>

## Computations and Explorations

<a id="b144"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b145"></a>

<strong>1.</strong> Compute the number of Boolean functions of degrees seven, eight, nine, and ten.

<a id="b146"></a>

<strong>2.</strong> Construct a table of the Boolean functions of degree three.

<a id="b147"></a>

<strong>3.</strong> Construct a table of the Boolean functions of degree four.

<a id="b148"></a>

<strong>4.</strong> Express each of the different Boolean expressions in three variables in disjunctive normal form with just the <em>NAND</em> operator, using as few <em>NAND</em> operators as possible. What is the largest number of <em>NAND</em> operators required?

<a id="b149"></a>

<strong>5.</strong> Express each of the different Boolean expressions in disjunctive normal form in four variables using just the <em>NOR</em> operator, with as few <em>NOR</em> operators as possible. What is the largest number of <em>NOR</em> operators required?

<a id="b150"></a>

<strong>6.</strong> Randomly generate 10 different Boolean expressions in four variables and determine the average number of steps required to minimize them using the Quine–McCluskey method.

<a id="b151"></a>

<strong>7.</strong> Randomly generate 10 different Boolean expressions in five variables and determine the average number of steps required to minimize them using the Quine–McCluskey method.

<a id="b152"></a>

## Writing Projects

<a id="b153"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b154"></a>

<strong>1.</strong> Describe some of the early machines devised to solve problems in logic, such as the Stanhope Demonstrator, Jevons’s Logic Machine, and the Marquand Machine.

<a id="b155"></a>

<strong>2.</strong> Explain the difference between combinational circuits and sequential circuits. Then explain how <em>flip-flops</em> are used to build sequential circuits.

<a id="b156"></a>

<strong>3.</strong> Define a <em>shift register</em> and discuss how shift registers are used. Show how to build shift registers using flip-flops and logic gates.

<a id="b157"></a>

<strong>4.</strong> Show how <em>multipliers</em> can be built using logic gates.

<a id="b158"></a>

<strong>5.</strong> Find out how logic gates are physically constructed. Discuss whether NAND and NOR gates are used in building circuits.

<a id="b159"></a>

<strong>6.</strong> Explain how <em>dependency notation</em> can be used to describe complicated switching circuits.

<a id="b160"></a>

<strong>7.</strong> Describe how multiplexers are used to build switching circuits.

<a id="b161"></a>

<strong>8.</strong> Explain the advantages of using threshold gates to construct switching circuits. Illustrate this by using threshold gates to construct half and full adders.

<a id="b162"></a>

<strong>9.</strong> Describe the concept of <em>hazard-free switching circuits</em> and give some of the principles used in designing such circuits.

<a id="b163"></a>

<strong>10.</strong> Explain how to use K-maps to minimize functions of six variables.

<a id="b164"></a>

<strong>11.</strong> Discuss the ideas used by newer methods for minimizing Boolean functions, such as Espresso. Explain how these methods can help solve minimization problems in as many as 25 variables.

<a id="b165"></a>

<strong>12.</strong> Describe what is meant by the <em>functional decomposition</em> of a Boolean function of <em>n</em> variables and discuss procedures for decomposing Boolean functions into a composition of Boolean functions with fewer variables.
