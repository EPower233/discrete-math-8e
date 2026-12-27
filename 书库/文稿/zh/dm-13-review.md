# 第 13 章复习与项目

原版第 962–966 页 · [English](../en/dm-13-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 13 章　关键术语和结论、复习题](../../references/dm.pdf#page=827)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

字母表（或词汇表） 由用来构成串的元素组成的集合。

<a id="b3"></a>

语言 某个字母表上所有串组成的集合的一个子集。

<a id="b4"></a>

短语结构文法（<strong><em>V, T, S, P</em></strong>） 由字母表 <em>V</em>、终结符集 <em>T</em>、开始符号 <em>S</em> 和产生式集 <em>P</em> 构成的一种语言描述。

<a id="b5"></a>

产生式 <strong><em>w</em></strong> <strong>→</strong> <strong><em>w</em></strong><sub><strong>1</strong></sub> 每当 <em>w</em> 出现在该语言的串中时，就可以用 <em>w</em><sub>1</sub> 替换它。

<a id="b6"></a>

$\boldsymbol{w}_{\mathbf{1}}\Rightarrow\boldsymbol{w}_{\mathbf{2}}(\boldsymbol{w}_{\mathbf{2}}$ 可由 <strong><em>w</em></strong><sub><strong>1</strong></sub> 直接推导） 用一个产生式将 <em>w</em><sub>1</sub> 中的一个串替换为另一个串，即可从 <em>w</em><sub>1</sub> 得到 <em>w</em><sub>2</sub>。

<a id="b7"></a>

<strong><em>w</em></strong><sub><strong>1</strong></sub> $\overset{\ast}{\Rightarrow}\boldsymbol{w}_{\mathbf{2}}(\boldsymbol{w}_{\mathbf{2}}$ 可由 <strong><em>w</em></strong><sub><strong>1</strong></sub> 推导） 利用一系列产生式将串替换为其他串，就能从 <em>w</em><sub>1</sub> 得到 <em>w</em><sub>2</sub>。

<a id="b8"></a>

0 型文法 任意短语结构文法。

<a id="b9"></a>

1 型文法 每个产生式的形式均为 <em>w</em><sub>1</sub> → <em>w</em><sub>2</sub> 的短语结构文法。其中 <em>w</em><sub>1</sub> = lAr，<em>w</em><sub>2</sub> = lwr，且 <em>A</em> ∈ <em>N</em>, <em>l, r, w</em> ∈ (<em>N</em> ∪ <em>T</em>) ∗，<em>w</em> ≠ 𝜆；或者 <em>w</em><sub>1</sub> = <em>S</em> 且 <em>w</em><sub>2</sub> = 𝜆，条件是 <em>S</em> 不出现在其他产生式的右部。

<a id="b10"></a>

2 型文法或上下文无关文法 每个产生式的形式均为 <em>A</em> → <em>w</em><sub>1</sub> 的短语结构文法，其中 <em>A</em> 为非终结符。

<a id="b11"></a>

3 型文法或正则文法 每个产生式的形式均为 <em>A</em> → <em>aB</em>, <em>A</em> → <em>a</em> 或 <em>S</em> → 𝜆 的短语结构文法，其中 <em>A</em> 和 <em>B</em> 为非终结符，<em>S</em> 为开始符号，<em>a</em> 为终结符。

<a id="b12"></a>

推导树（或语法分析树） 一棵有序有根树，其根表示 2 型文法的开始符号，内部顶点表示非终结符，叶子表示终结符。每个内部顶点的子顶点从左到右依次表示某一产生式右部的各个符号，该产生式的左部就是其父顶点所表示的符号。

<a id="b13"></a>

巴科斯–瑙尔范式 描述上下文无关文法的一种形式。把所有左部为同一非终结符的产生式合并，各个不同的右部用竖线隔开，非终结符用尖括号括起，符号 → 用 ::= 代替。

<a id="b14"></a>

有限状态机（<strong><em>S, I, O, f, g, s</em></strong><sub><strong>0</strong></sub>）（或米利机） 由状态集 <em>S</em>、输入字母表 <em>I</em>、输出字母表 <em>O</em>、转移函数 <em>f</em>、输出函数 <em>g</em> 和初态 <em>s</em><sub>0</sub> 组成的六元组。对每个状态与输入的组合，转移函数指定一个下一状态，输出函数指定一个输出。

<a id="b15"></a>

<strong><em>AB</em></strong>（<strong><em>A</em></strong> 与 <strong><em>B</em></strong> 的连接） 从 <em>A</em> 和 <em>B</em> 中各取一个串，按此顺序连接所得的所有串组成的集合。

<a id="b16"></a>

<strong><em>A</em></strong><sup><strong>∗</strong></sup>（<strong><em>A</em></strong> 的克林闭包） 从 <em>A</em> 中取有限个串（可以是零个）连接起来所能得到的所有串的集合。

<a id="b17"></a>

确定性有限自动机（<strong><em>S, I, f, s</em></strong><sub><strong>0</strong></sub><strong><em>, F</em></strong>） 由状态集 <em>S</em>、输入字母表 <em>I</em>、转移函数 <em>f</em>、初态 <em>s</em><sub>0</sub> 和终态集 <em>F</em> 组成的五元组。转移函数为每个状态与输入的组合指定一个下一状态。

<a id="b18"></a>

非确定性有限自动机（<strong><em>S, I, f, s</em></strong><sub><strong>0</strong></sub><strong><em>, F</em></strong>） 由状态集 <em>S</em>、输入字母表 <em>I</em>、转移函数 <em>f</em>、初态 <em>s</em><sub>0</sub> 和终态集 <em>F</em> 组成的五元组。转移函数为每个状态与输入的组合指定一组可能的下一状态。

<a id="b19"></a>

自动机识别的语言 使自动机从初态到达某个终态的所有输入串组成的集合。

<a id="b20"></a>

正则表达式 按如下方式递归定义的表达式。∅, 𝜆 以及输入字母表中的每个 <em>x</em> 所对应的 <em>x</em> 都是正则表达式；若 <strong>A</strong> 和 <strong>B</strong> 是正则表达式，则 (<strong>AB</strong>), (<strong>A</strong> ∪ <strong>B</strong>) 和 <strong>A</strong><sup>∗</sup> 也是正则表达式。

<a id="b21"></a>

正则集 用正则表达式定义的集合（见第 820 页）。

> 校注　术语表所引的第 820 页与本版页码不符。本版第 13.4 节在印刷页 917 定义正则表达式，在印刷页 918 说明它所表示的集合称为正则集。

<a id="b22"></a>

图灵机 <strong><em>T</em></strong> <strong>= (</strong><strong><em>S, I, f, s</em></strong><sub><strong>0</strong></sub>) 由有限状态集 <em>S</em>、包含空白符号 <em>B</em> 的字母表 <em>I</em>、从 <em>S</em> × <em>I</em> 到 <em>S</em> × <em>I</em> × {<em>R, L</em>} 的偏函数 <em>f</em> 和初态 <em>s</em><sub>0</sub> 组成的四元组。

<a id="b23"></a>

非确定性图灵机 每一对（状态，纸带符号）都可能对应多条转移规则的图灵机。

<a id="b24"></a>

判定问题 询问某一类语句中的语句是否为真的问题。

<a id="b25"></a>

可解问题 存在能解决其所有实例的有效算法的问题。

<a id="b26"></a>

不可解问题 不存在能解决其所有实例的有效算法的问题。

<a id="b27"></a>

可计算函数 可以用图灵机计算其值的函数。

<a id="b28"></a>

不可计算函数 无法用图灵机计算其值的函数。

<a id="b29"></a>

<strong>P</strong>，多项式时间问题类 确定性图灵机能在关于输入规模的多项式时间内解决的所有问题组成的类。

<a id="b30"></a>

<strong>NP</strong>，非确定性多项式时间问题类 非确定性图灵机能在关于输入规模的多项式时间内解决的所有问题组成的类。

<a id="b31"></a>

<strong>NP</strong> 完全问题 NP 问题类的一个子集，只要其中任一问题属于 P 类，NP 中的所有问题就都属于 P 类。

<a id="b32"></a>

结果

<a id="b33"></a>

对于每个非确定性有限自动机，都存在一个识别同一集合的确定性有限自动机。

<a id="b34"></a>

克林定理 一个集合是正则集当且仅当存在识别该集合的有限自动机。

<a id="b35"></a>

一个集合是正则集当且仅当它可由正则文法生成。

<a id="b36"></a>

停机问题不可解。

<a id="b37"></a>

## 复习题

<a id="b38"></a>

<strong>1. a)</strong> 给出短语结构文法的定义。

<a id="b39"></a>

<strong>b)</strong> 一个串可由串 <em>w</em> 按短语结构文法 <em>G</em> 推导出来，这是什么意思？

<a id="b40"></a>

<strong>2. a)</strong> 什么是短语结构文法 <em>G</em> 生成的语言？

<a id="b41"></a>

<strong>b)</strong> 文法 <em>G</em> 的词汇表为 {<em>S,</em> 0, 1}，终结符集为 <em>T</em> = {0, 1}，开始符号为 <em>S</em>，产生式为 <em>S</em> → 000<em>S</em>, <em>S</em> → 1。它生成什么语言？

<a id="b42"></a>

<strong>c)</strong> 给出一个生成集合 {01<sup><em>n</em></sup> ∣ <em>n</em> = 0, 1, 2, … } 的短语结构文法。

<a id="b43"></a>

<strong>3. a)</strong> 给出 1 型文法的定义。

<a id="b44"></a>

<strong>b)</strong> 举出一个不属于 1 型文法的文法。

<a id="b45"></a>

<strong>c)</strong> 给出 2 型文法的定义。

<a id="b46"></a>

<strong>d)</strong> 举出一个属于 1 型文法但不属于 2 型文法的文法。

<a id="b47"></a>

<strong>e)</strong> 给出 3 型文法的定义。

<a id="b48"></a>

<strong>f)</strong> 举出一个属于 2 型文法但不属于 3 型文法的文法。

<a id="b49"></a>

<strong>4. a)</strong> 给出正则文法的定义。

<a id="b50"></a>

<strong>b)</strong> 给出正则语言的定义。

<a id="b51"></a>

<strong>c)</strong> 证明集合 {0<sup><em>m</em></sup>1<sup><em>n</em></sup> ∣ <em>m, n</em> = 0, 1, 2, … } 是正则语言。

<a id="b52"></a>

<strong>5. a)</strong> 什么是巴科斯–瑙尔范式？

<a id="b53"></a>

<strong>b)</strong> 自选英语的一个子集，举例说明如何用巴科斯–瑙尔范式表示它的文法。

<a id="b54"></a>

<strong>6. a)</strong> 什么是有限状态机？

<a id="b55"></a>

<strong>b)</strong> 一台自动售货机只接受 25 美分硬币，投入 75 美分后便售出一份软饮料。说明如何用有限状态机为它建模。

<a id="b56"></a>

<strong>7.</strong> 求图中确定性有限自动机识别的串的集合。

<a id="b57"></a>

![Figure · PDF 963](../../assets/dm/p0963-fig01.svg)

<a id="b58"></a>

<strong>8.</strong> 构造一个确定性有限自动机，识别所有以 1 开头且以 1 结尾的比特串组成的集合。

<a id="b59"></a>

<strong>9. a)</strong> 什么是串的集合的克林闭包？

<a id="b60"></a>

<strong>b)</strong> 求集合 {11, 0} 的克林闭包。

<a id="b61"></a>

<strong>10. a)</strong> 给出有限自动机的定义。

<a id="b62"></a>

<strong>b)</strong> 一个串被有限自动机识别是什么意思？

<a id="b63"></a>

<strong>11. a)</strong> 给出非确定性有限自动机的定义。

<a id="b64"></a>

<strong>b)</strong> 证明：给定一个非确定性有限自动机，必有一个确定性有限自动机能识别同一语言。

<a id="b65"></a>

<strong>12. a)</strong> 定义集合 <em>I</em> 上的正则表达式的集合。

<a id="b66"></a>

<strong>b)</strong> 说明如何用正则表达式表示正则集。

<a id="b67"></a>

<strong>13.</strong> 叙述克林定理。

<a id="b68"></a>

<strong>14.</strong> 证明一个集合由正则文法生成当且仅当它是正则集。

<a id="b69"></a>

<strong>15.</strong> 举出一个有限自动机无法识别的集合，并证明没有任何有限自动机能识别它。

<a id="b70"></a>

<strong>16.</strong> 给出图灵机的定义。

<a id="b71"></a>

<strong>17.</strong> 描述如何用图灵机识别集合。

<a id="b72"></a>

<strong>18.</strong> 描述如何用图灵机计算数论函数。

<a id="b73"></a>

<strong>19.</strong> 什么是不可解的判定问题？举出一个例子。

<a id="b74"></a>

## 补充练习

<a id="b75"></a>

∗1. 对下列每种语言，找出一个生成它的短语结构文法。

[答案](dm-answers-13.md#b127)

<a id="b76"></a>

<strong>a)</strong> 所有形如 0<sup>2</sup><sup><em>n</em></sup>1<sup>3</sup><sup><em>n</em></sup> 的比特串的集合，其中 <em>n</em> 是非负整数

<a id="b77"></a>

<strong>b)</strong> 所有 0 的个数是 1 的个数的 2 倍的比特串的集合

<a id="b78"></a>

<strong>c)</strong> 所有形如 <em>w</em><sup>2</sup> 的比特串的集合，其中 <em>w</em> 是比特串

<a id="b79"></a>

∗2. 找出一个生成集合 $\{0^{2^{n}}\mid n\geq0\}$ 的短语结构文法。

[题解](dm-sup-13-supp.md#b0)

<a id="b80"></a>

在习题 3 和 4 中，设 <em>G</em> = (<em>V, T, S, P</em>) 为上下文无关文法，其中 <em>V</em> = {(, )<em>, S, A, B</em>}, <em>T</em> = {(, )}，开始符号为 <em>S</em>，产生式为 <em>S</em> → <em>A</em>, <em>A</em> → <em>AB</em>, <em>A</em> → <em>B</em>, <em>B</em> → (<em>A</em>) 和 <em>B</em> → (), <em>S</em> → 𝜆。

<a id="b81"></a>

<strong>3.</strong> 构造下列各串的推导树。

[答案](dm-answers-13.md#b128)

<a id="b82"></a>

<strong>a)</strong> (())

<a id="b83"></a>

<strong>b)</strong> ()(())

<a id="b84"></a>

<strong>c)</strong> ((()()))

<a id="b85"></a>

∗4. 证明 <em>L</em>(<em>G</em>) 是所有平衡括号串的集合，平衡括号串的定义见[第 5 章](dm-5-intro.md)补充习题 [59](dm-5-review.md#b161) 前的说明。

[题解](dm-sup-13-supp.md#b1)

<a id="b86"></a>

对于一个上下文无关文法，若 <em>L</em>(<em>G</em>) 中存在一个词有两种推导，且两种推导产生的推导树作为有序根树彼此不同，就称该文法是有二义性的。

<a id="b87"></a>

<strong>5.</strong> 设文法 <em>G</em> = (<em>V, T, S, P</em>) 满足 <em>V</em> = {0<em>,S</em>}<em>, T</em> = {0}，初始状态为 <em>S</em>，产生式为 <em>S</em> → 0<em>S</em>、<em>S</em> → <em>S</em>0 和 <em>S</em> → 0。通过为 0<sup>3</sup> 构造两棵不同的推导树，证明该文法有二义性。

[答案](dm-answers-13.md#b130)

<a id="b88"></a>

<strong>6.</strong> 设文法 <em>G</em> = (<em>V, T, S, P</em>) 满足 <em>V</em> = {0<em>,S</em>}、<em>T</em> = {0}，初始状态为 <em>S</em>，产生式为 <em>S</em> → 0<em>S</em> 和 <em>S</em> → 0。证明这个文法无二义性。

[题解](dm-sup-13-supp.md#b2)

<a id="b89"></a>

<strong>7.</strong> 设 <em>A</em> 和 <em>B</em> 为 <em>V</em><sup>∗</sup> 的有限子集，其中 <em>V</em> 为字母表。是否一定有 |<em>AB</em>| = |<em>BA</em>|？

[答案](dm-answers-13.md#b132)

<a id="b90"></a>

<strong>8.</strong> 设 <em>V</em> 为字母表。对于 <em>V</em><sup>∗</sup> 的子集 <em>A</em>、<em>B</em> 和 <em>C</em>，分别证明或反驳下列命题。

[题解](dm-sup-13-supp.md#b3)

<a id="b91"></a>

<strong>a)</strong> <em>A</em>(<em>B</em> ∪ <em>C</em>) = <em>AB</em> ∪ <em>AC</em>

<a id="b92"></a>

<strong>b)</strong> <em>A</em>(<em>B</em> ∩ <em>C</em>) = <em>AB</em> ∩ <em>AC</em>

<a id="b93"></a>

<strong>c)</strong> (<em>AB</em>)<em>C</em> = <em>A</em>(<em>BC</em>)

<a id="b94"></a>

<strong>d)</strong> (<em>A</em> ∪ <em>B</em>)<sup>∗</sup> = <em>A</em><sup>∗</sup> ∪ <em>B</em><sup>∗</sup>

<a id="b95"></a>

<strong>9.</strong> 设 <em>A</em> 和 <em>B</em> 为 <em>V</em><sup>∗</sup> 的子集，其中 <em>V</em> 为字母表。若 <em>A</em><sup>∗</sup> <em>⊆ B</em><sup>∗</sup>，是否能推出 <em>A ⊆ B</em>？

[答案](dm-answers-13.md#b133)

<a id="b96"></a>

<strong>10.</strong> 正则表达式 (2<sup><strong>∗</strong></sup>)(0 ∪ (12<sup><strong>∗</strong></sup>))<sup><strong>∗</strong></sup> 表示由集合 {0, 1, 2} 中的符号构成的什么样的串的集合？

[题解](dm-sup-13-supp.md#b7)

<a id="b97"></a>

集合 <em>I</em> 上的正则表达式的星高 <em>h</em>(<strong>E</strong>) 递归定义如下

<a id="b98"></a>

<em>h</em>(∅) = 0；若 <strong>x</strong> ∈ <em>I</em>，则 <em>h</em>(<strong>x</strong>) = 0；若 <strong>E</strong><sub>1</sub> 和 <strong>E</strong><sub>2</sub> 是正则表达式，则 <em>h</em>((<strong>E</strong><sub>1</sub> ∪ <strong>E</strong><sub>2</sub>)) = <em>h</em>((<strong>E</strong><sub>1</sub><strong>E</strong><sub>2</sub>)) = max(<em>h</em>(<strong>E</strong><sub>1</sub>)<em>, h</em>(<strong>E</strong><sub>2</sub>))；若 <strong>E</strong> 是正则表达式，则 <em>h</em>(<strong>E</strong><sup>∗</sup>) = <em>h</em>(<strong>E</strong>) + 1。

<a id="b99"></a>

<strong>11.</strong> 求下列各正则表达式的星高。

[答案](dm-answers-13.md#b134)

<a id="b100"></a>

<strong>a) 0</strong> <sup><strong>∗</strong></sup><strong>1</strong>

<a id="b101"></a>

<strong>b) 0</strong> <sup><strong>∗</strong></sup><strong>1</strong><sup><strong>∗</strong></sup>

<a id="b102"></a>

<strong>c)</strong> (<strong>0</strong><sup><strong>∗</strong></sup><strong>01</strong>)<sup><strong>∗</strong></sup>

<a id="b103"></a>

<strong>d) ((0</strong> <sup><strong>∗</strong></sup><strong>1</strong>)<sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b104"></a>

<strong>e)</strong> (<strong>010</strong><sup><strong>∗</strong></sup>)(<strong>1</strong><sup><strong>∗</strong></sup><strong>01</strong><sup>∗</sup>)<sup><strong>∗</strong></sup>((<strong>01</strong>)<sup><strong>∗</strong></sup>(<strong>10</strong>)<sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b105"></a>

<strong>f)</strong> (((((<strong>0</strong><sup><strong>∗</strong></sup>)<strong>1</strong>)<sup><strong>∗</strong></sup><strong>0</strong>)<sup><strong>∗</strong></sup>)<strong>1</strong>)<sup><strong>∗</strong></sup>

<a id="b106"></a>

∗12. 对下列每个正则表达式，找出一个表示相同语言且星高最小的正则表达式。

[题解](dm-sup-13-supp.md#b8)

<a id="b107"></a>

<strong>a)</strong> (<strong>0</strong><sup><strong>∗</strong></sup><strong>1</strong><sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b108"></a>

<strong>b)</strong> (<strong>0</strong>(<strong>01</strong><sup><strong>∗</strong></sup><strong>0</strong>)<sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b109"></a>

<strong>c)</strong> (<strong>0</strong><sup><strong>∗</strong></sup> ∪ (<strong>01</strong>)<sup><strong>∗</strong></sup> ∪ <strong>1</strong><sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b110"></a>

<strong>13.</strong> 构造一个有输出的有限状态机，当迄今读入的比特串含有 4 个或更多的 1 时，输出 1。然后构造一个识别这个集合的确定性有限自动机。

[答案](dm-answers-13.md#b135)

<a id="b111"></a>

<strong>14.</strong> 构造一个有输出的有限状态机，当迄今读入的比特串含有 4 个或更多连续的 1 时，输出 1。然后构造一个识别这个集合的确定性有限自动机。

[题解](dm-sup-13-supp.md#b11)

<a id="b112"></a>

<strong>15.</strong> 构造一个有输出的有限状态机，当迄今读入的比特串以 4 个或更多连续的 1 结尾时，输出 1。然后构造一个识别这个集合的确定性有限自动机。

[答案](dm-answers-13.md#b137)

<a id="b113"></a>

<strong>16.</strong> 在有限状态机中，若存在输入串 <em>x</em> 使得 <em>f</em> (<em>s, x</em>) = <em>s</em><sup>′</sup>，就称状态 <em>s</em><sup>′</sup> 从状态 <em>s</em> 可达。若不存在满足 <em>f</em> (<em>s, x</em>) = <em>s</em> 的非空输入串 <em>x</em>，就称状态 <em>s</em> 为暂态。若对所有输入串 <em>x</em> 都有 <em>f</em> (<em>s, x</em>) = <em>s</em>，就称状态 <em>s</em> 为陷阱状态。对状态图如下所示的有限状态机，回答下列问题。

[题解](dm-sup-13-supp.md#b13)

<a id="b114"></a>

![Figure · PDF 964](../../assets/dm/p0964-fig01.svg)

<a id="b115"></a>

<strong>a)</strong> 从 <em>s</em><sub>0</sub> 能到达哪些状态？

<a id="b116"></a>

<strong>b)</strong> 从 <em>s</em><sub>2</sub> 能到达哪些状态？

<a id="b117"></a>

<strong>c)</strong> 哪些状态是暂态？

<a id="b118"></a>

<strong>d)</strong> 哪些状态是陷阱状态？

<a id="b119"></a>

∗17. 假设 <em>S</em>, <em>I</em> 和 <em>O</em> 为有限集合，且 |<em>S</em>| = <em>n</em>、|<em>I</em>| = <em>k</em>、|<em>O</em>| = <em>m</em>。

[答案](dm-answers-13.md#b139)

<a id="b120"></a>

<strong>a)</strong> 可以构造多少个不同的有限状态机（Mealy 机）<em>M</em> = (<em>S, I, O, f, g, s</em><sub>0</sub>)？其中初始状态 <em>s</em><sub>0</sub> 可以任意选取。

<a id="b121"></a>

<strong>b)</strong> 可以构造多少个不同的 Moore 机 <em>M</em> = (<em>S, I, O, f, g, s</em><sub>0</sub>)？其中初始状态 <em>s</em><sub>0</sub> 可以任意选取。

<a id="b122"></a>

∗18. 设 <em>S</em> 和 <em>I</em> 是满足 |<em>S</em>| = <em>n</em> 和 |<em>I</em>| = <em>k</em> 的有限集合。若初始状态 <em>s</em><sub>0</sub> 和由终态组成的 <em>S</em> 的子集 <em>F</em> 均可任意选取，在下列情形下有多少个不同的有限自动机 <em>M</em> = (<em>S, I, f, s</em><sub>0</sub><em>, F</em>)？

[题解](dm-sup-13-supp.md#b18)

<a id="b123"></a>

<strong>a)</strong> 如果自动机是确定性的？

<a id="b124"></a>

<strong>b)</strong> 如果自动机可以是非确定性的？（注意：这也包括确定性自动机。）

<a id="b125"></a>

<strong>19.</strong> 构造一个确定性有限自动机，使它与状态图如下所示的非确定性自动机等价。

[答案](dm-answers-13.md#b140)

<a id="b126"></a>

![Figure · PDF 964](../../assets/dm/p0964-fig02.svg)

<a id="b127"></a>

<strong>20.</strong> 习题 19 中的自动机所识别的语言是什么？

[题解](dm-sup-13-supp.md#b20)

<a id="b128"></a>

<strong>21.</strong> 分别构造能识别下列各集合的有限自动机。

[答案](dm-answers-13.md#b142)

<a id="b129"></a>

<strong>a) 0</strong> <sup><strong>∗</strong></sup>(<strong>10</strong>)<sup><strong>∗</strong></sup>

<a id="b130"></a>

<strong>b)</strong> (<strong>01</strong> ∪ <strong>111</strong>)<sup><strong>∗</strong></sup><strong>10</strong><sup><strong>∗</strong></sup>(<strong>0</strong> ∪ <strong>1</strong>)

<a id="b131"></a>

<strong>c)</strong> (<strong>001</strong> ∪ (<strong>11</strong>)<sup><strong>∗</strong></sup>)<sup><strong>∗</strong></sup>

<a id="b132"></a>

∗22. 求出表示由 0 和 1 组成且满足下列条件的所有串的集合的正则表达式。

[题解](dm-sup-13-supp.md#b21)

<a id="b133"></a>

<strong>a)</strong> 由若干个包含偶数个 1 的块组成，各块之间夹有奇数个 0。

<a id="b134"></a>

<strong>b)</strong> 至少含有两个连续的 0 或三个连续的 1。

<a id="b135"></a>

<strong>c)</strong> 既不含三个连续的 0，也不含两个连续的 1。

<a id="b136"></a>

∗23. 证明：若 <em>A</em> 是正则集，则 $\overline{A.}$ 也是正则集。

[答案](dm-answers-13.md#b144)

<a id="b137"></a>

∗24. 证明：若 <em>A</em> 和 <em>B</em> 都是正则集，则 <em>A</em> ∩ <em>B</em> 也是正则集。

[题解](dm-sup-13-supp.md#b25)

<a id="b138"></a>

∗25. 对下列由 0 和 1 构成的串的集合，分别求出能识别它的有限自动机。

[答案](dm-answers-13.md#b145)

<a id="b139"></a>

<strong>a)</strong> 开头连续的 0 不超过 3 个且至少含有两个连续的 1 的所有串的集合

<a id="b140"></a>

<strong>b)</strong> 符号个数为偶数且不含模式 101 的所有串的集合

<a id="b141"></a>

<strong>c)</strong> 至少含有 3 个由两个或更多个 1 组成的块，且至少含有两个 0 的所有串的集合

<a id="b142"></a>

∗26. 证明 $\{0^{2^{n}}|n\in\mathbf{N}\}$ 不是正则集。可以使用[第 13.4 节](dm-13-4.md)[习题 22](dm-13-4.md#b176) 中给出的泵引理。

[题解](dm-sup-13-supp.md#b26)

<a id="b143"></a>

∗27. 证明 {1<sup><em>p</em></sup> ∣ <em>p</em> 为素数} 不是正则集。可以使用[第 13.4 节](dm-13-4.md)[习题 22](dm-13-4.md#b176) 中给出的泵引理。

[答案](dm-answers-13.md#b148)

<a id="b144"></a>

∗28. 对于上下文无关语言，有一个类似于正则集的泵引理的结论。假设 <em>L</em>(<em>G</em>) 是由上下文无关语言 <em>G</em> 识别的语言。这个结论指出，存在一个常数 <em>N</em>，使得如果 <em>z</em> 是 <em>L</em>(<em>G</em>) 中满足 <em>l</em>(<em>z</em>) ≥ <em>N</em> 的一个词，则 <em>z</em> 可以写成 uvwxy，其中 <em>l</em>(vwx) ≤ <em>N</em>, <em>l</em>(<em>vx</em>) ≥ 1，并且对 <em>i</em> = 0, 1, 2, 3, …，<em>uv</em><sup><em>i</em></sup><em>wx</em><sup><em>i</em></sup><em>y</em> 都属于 <em>L</em>(<em>G</em>)。利用这一结论证明，不存在满足 <em>L</em>(<em>G</em>) = {0<sup><em>n</em></sup>1<sup><em>n</em></sup>2<sup><em>n</em></sup> ∣ <em>n</em> = 0, 1, 2, … } 的上下文无关文法 <em>G</em>。

[题解](dm-sup-13-supp.md#b27)

<a id="b145"></a>

∗29. 构造一台计算函数 <em>f</em> (<em>n</em><sub>1</sub><em>, n</em><sub>2</sub>) = max(<em>n</em><sub>1</sub><em>, n</em><sub>2</sub>) 的图灵机。

[答案](dm-answers-13.md#b149)

<a id="b146"></a>

∗30. 构造一台图灵机，计算如下定义的函数：若 <em>n</em><sub>2</sub> ≥ <em>n</em><sub>1</sub>，则 <em>f</em> (<em>n</em><sub>1</sub><em>, n</em><sub>2</sub>) = <em>n</em><sub>2</sub> − <em>n</em><sub>1</sub>；若 <em>n</em><sub>2</sub> <em>&lt; n</em><sub>1</sub>，则 <em>f</em> (<em>n</em><sub>1</sub><em>, n</em><sub>2</sub>) = 0。

[题解](dm-sup-13-supp.md#b28)

<a id="b147"></a>

## 上机项目

<a id="b148"></a>

> 按下列输入和输出要求编写程序。

<a id="b149"></a>

<strong>1.</strong> 给定一个短语结构文法的产生式，判断这个文法在乔姆斯基分类体系中属于哪一型。

<a id="b150"></a>

<strong>2.</strong> 给定一个短语结构文法的产生式，找出应用其产生式规则不超过 20 次所能生成的所有串。

<a id="b151"></a>

<strong>3.</strong> 给定一个 2 型文法的巴科斯–瑙尔范式，找出应用其定义规则不超过 20 次所能生成的所有串。

<a id="b152"></a>

∗4. 给定一个上下文无关文法的产生式和一个串，如果这个串属于该文法生成的语言，就构造出它的一棵推导树。

<a id="b153"></a>

<strong>5.</strong> 给定一台 Moore 机的状态表和一个输入串，给出这台机器生成的输出串。

<a id="b154"></a>

<strong>6.</strong> 给定一台 Mealy 机的状态表和一个输入串，给出这台机器生成的输出串。

<a id="b155"></a>

<strong>7.</strong> 给定一个确定性有限自动机的状态表和一个串，判断该自动机能否识别这个串。

<a id="b156"></a>

<strong>8.</strong> 给定一个非确定性有限自动机的状态表和一个串，判断该自动机能否识别这个串。

<a id="b157"></a>

∗9. 给定一个非确定性有限自动机的状态表，构造一个识别同一语言的确定性有限自动机的状态表。

<a id="b158"></a>

∗∗10. 给定一个正则表达式，构造一个非确定性有限自动机，识别该表达式所表示的集合。

<a id="b159"></a>

<strong>11.</strong> 给定一个正则文法，构造一个有限自动机，识别该文法生成的语言。

<a id="b160"></a>

<strong>12.</strong> 给定一个有限自动机，构造一个正则文法，生成这个自动机识别的语言。

<a id="b161"></a>

∗13. 给定一台图灵机，求给定输入串所产生的输出串。

<a id="b162"></a>

## 计算与探索

<a id="b163"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b164"></a>

<strong>1.</strong> 通过测试所有可能的具有 2 个状态且字母表为 {1<em>, B</em>} 的图灵机，解决 2 个状态的忙海狸问题。

<a id="b165"></a>

∗2. 通过测试所有可能的具有 3 个状态且字母表为 {1<em>, B</em>} 的图灵机，解决 3 个状态的忙海狸问题。

<a id="b166"></a>

∗∗3. 通过测试所有可能的具有 4 个状态且字母表为 {1<em>, B</em>} 的图灵机，找出一台具有 4 个状态的忙海狸机。

<a id="b167"></a>

∗∗4. 尽你所能，尝试找出一台具有 5 个状态的忙海狸机。

<a id="b168"></a>

∗∗5. 尽你所能，尝试找出一台具有 6 个状态的忙海狸机。

<a id="b169"></a>

## 写作项目

<a id="b170"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b171"></a>

<strong>1.</strong> 描述如何用林登迈尔系统为某些类型的植物的生长建模。这种系统采用一种文法，其产生式模拟植物可能采用的各种生长方式。

<a id="b172"></a>

<strong>2.</strong> 描述用来规定某种程序设计语言（如 Java、LISP 或 Ada）或数据库语言 SQL 的语法的巴科斯–瑙尔范式规则（以及扩展的巴科斯–瑙尔范式规则）。

<a id="b173"></a>

<strong>3.</strong> 说明拼写检查器如何使用有限状态机。

<a id="b174"></a>

<strong>4.</strong> 说明在网络协议研究中如何使用有限状态机。

<a id="b175"></a>

<strong>5.</strong> 说明语音识别程序如何使用有限状态机。

<a id="b176"></a>

<strong>6.</strong> 比较 Moore 机和 Mealy 机在硬件系统和计算机软件设计中的应用。

<a id="b177"></a>

<strong>7.</strong> 解释有限自动机最小化的概念，并给出实现这一最小化的算法。

<a id="b178"></a>

<strong>8.</strong> 给出元胞自动机的定义。以生命游戏为例说明其应用。

<a id="b179"></a>

<strong>9.</strong> 给出下推自动机的定义。说明如何用下推自动机识别集合。下推自动机能识别哪些集合？给出证明你的答案的思路。

<a id="b180"></a>

<strong>10.</strong> 给出线性有界自动机的定义。说明如何用线性有界自动机识别集合。线性有界自动机能识别哪些集合？给出证明你的答案的思路。

<a id="b181"></a>

<strong>11.</strong> 查阅图灵对我们今天称为图灵机的机器所作的最初定义。他定义这类机器的动机是什么？

<a id="b182"></a>

<strong>12.</strong> 介绍通用图灵机的概念。说明如何构造这样的机器。

<a id="b183"></a>

<strong>13.</strong> 说明在哪些类型的应用中会选用非确定性图灵机来代替确定性图灵机。

<a id="b184"></a>

<strong>14.</strong> 证明，图灵机可以模拟非确定性图灵机的任何动作。

<a id="b185"></a>

<strong>15.</strong> 证明，一个集合能被图灵机识别，当且仅当它能由短语结构文法生成。

<a id="b186"></a>

<strong>16.</strong> 介绍 λ 演算的基本概念，说明如何用它研究函数的可计算性。

<a id="b187"></a>

<strong>17.</strong> 证明，有 <em>n</em> 条纸带的图灵机能做的任何事情，本章定义的图灵机也都能做。

<a id="b188"></a>

<strong>18.</strong> 证明，纸带向两个方向无限延伸的图灵机能做的任何事情，纸带只向一个方向无限延伸的图灵机也都能做。
