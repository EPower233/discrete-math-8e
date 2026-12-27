# 第 1 章复习与项目

原版第 139–144 页 · [English](../en/dm-1-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 1 章　关键术语和结论、复习题](../../references/dm.pdf#page=127)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

命题：或真或假的语句

<a id="b3"></a>

命题变量：表示命题的变量

<a id="b4"></a>

真值：真或假

<a id="b5"></a>

<strong>¬</strong> <strong><em>p</em></strong>（<strong><em>p</em></strong> 的否定）：真值与 <em>p</em> 的真值相反的命题

<a id="b6"></a>

逻辑运算符：用于组合命题的运算符

<a id="b7"></a>

复合命题：用逻辑运算符将命题组合起来构成的命题

<a id="b8"></a>

真值表：列出命题所有可能真值的表

<a id="b9"></a>

<strong><em>p</em></strong> <strong>∨</strong> <strong><em>q</em></strong>（<strong><em>p</em></strong> 和 <strong><em>q</em></strong> 的析取）：命题“<em>p</em> 或 <em>q</em>”，它为真当且仅当 <em>p</em> 和 <em>q</em> 中至少有一个为真

<a id="b10"></a>

<strong><em>p</em></strong> <strong>∧</strong> <strong><em>q</em></strong>（<strong><em>p</em></strong> 和 <strong><em>q</em></strong> 的合取）：命题“<em>p</em> 且 <em>q</em>”，它为真当且仅当 <em>p</em> 和 <em>q</em> 都为真

<a id="b11"></a>

<strong><em>p ⊕ q</em></strong>（<strong><em>p</em></strong> 和 <strong><em>q</em></strong> 的异或）：命题“<em>p</em> 异或 <em>q</em>”，当 <em>p</em> 和 <em>q</em> 中恰有一个为真时，它为真

<a id="b12"></a>

<strong><em>p</em></strong> <strong>→</strong> <strong><em>q</em></strong> <strong>(</strong><strong><em>p</em></strong> 蕴含 <strong><em>q</em></strong>)：命题“如果 <em>p</em>，那么 <em>q</em>”，它为假当且仅当 <em>p</em> 为真而 <em>q</em> 为假

<a id="b13"></a>

<strong><em>p</em></strong> <strong>→</strong> <strong><em>q</em></strong> 的逆命题：条件命题 <em>q</em> → <em>p</em>

<a id="b14"></a>

<strong><em>p</em></strong> <strong>→</strong> <strong><em>q</em></strong> 的逆否命题：条件命题 ¬<em>q</em> → ¬<em>p</em>

<a id="b15"></a>

<strong><em>p</em></strong> <strong>→</strong> <strong><em>q</em></strong> 的否命题：条件命题 ¬<em>p</em> → ¬<em>q</em>

<a id="b16"></a>

<strong><em>p</em></strong> <strong>↔</strong> <strong><em>q</em></strong>（双条件式）：命题“<em>p</em> 当且仅当 <em>q</em>”，它为真当且仅当 <em>p</em> 和 <em>q</em> 的真值相同

<a id="b17"></a>

比特：0 或 1

<a id="b18"></a>

布尔变量：取值为 0 或 1 的变量

<a id="b19"></a>

位运算：对一个或多个比特进行的运算

<a id="b20"></a>

比特串：由比特组成的列表

<a id="b21"></a>

逐位运算：对两个比特串进行的运算，将其中一个串的每一位与另一个串的对应位进行运算

<a id="b22"></a>

逻辑门：对一个或多个比特执行逻辑运算并产生一个输出比特的逻辑元件

<a id="b23"></a>

逻辑电路：由逻辑门组成、能产生一个或多个输出比特的开关电路

<a id="b24"></a>

永真式：总为真的复合命题

<a id="b25"></a>

矛盾式：总为假的复合命题

<a id="b26"></a>

偶然式：有时为真、有时为假的复合命题

<a id="b27"></a>

相容的复合命题：存在一种对变量的真值指派，使这些复合命题同时为真

<a id="b28"></a>

可满足的复合命题：存在一种对其变量的真值指派，使该复合命题为真

<a id="b29"></a>

逻辑等价的复合命题：真值总是相同的复合命题

<a id="b30"></a>

谓词：句子中描述主语具有某种性质的部分

<a id="b31"></a>

命题函数：含有一个或多个变量的语句，其中每个变量都被赋值或被量词约束后，该语句就成为命题

<a id="b32"></a>

论域（或全域）：命题函数中变量可以取的所有值

<a id="b33"></a>

<strong>∃</strong><strong><em>x P</em></strong><strong>(</strong><strong><em>x</em></strong>)（<strong><em>P</em></strong><strong>(</strong><strong><em>x</em></strong>) 的存在量化）：该命题为真当且仅当论域中存在某个 <em>x</em> 使 <em>P</em>(<em>x</em>) 为真

<a id="b34"></a>

<strong>∀</strong><strong><em>xP</em></strong><strong>(</strong><strong><em>x</em></strong>)（<strong><em>P</em></strong><strong>(</strong><strong><em>x</em></strong>) 的全称量化）：该命题为真当且仅当对论域中的每个 <em>x</em>，<em>P</em>(<em>x</em>) 都为真

<a id="b35"></a>

逻辑等价的表达式：无论采用什么命题函数和论域，真值都相同的表达式

<a id="b36"></a>

自由变量：命题函数中未被约束的变量

<a id="b37"></a>

约束变量：被量化的变量

<a id="b38"></a>

量词的辖域：语句中该量词约束其变量的部分

<a id="b39"></a>

论证：一系列语句

<a id="b40"></a>

论证形式：一系列涉及命题变量的复合命题

<a id="b41"></a>

前提：论证或论证形式中除最后一个语句以外的任一语句

<a id="b42"></a>

结论：论证或论证形式中的最后一个语句

<a id="b43"></a>

有效论证形式：一系列涉及命题变量的复合命题，其中所有前提为真蕴含结论为真

<a id="b44"></a>

有效论证：具有有效论证形式的论证

<a id="b45"></a>

推理规则：可用来说明论证有效的有效论证形式

<a id="b46"></a>

谬误：常被误用作推理规则的无效论证形式（有时更泛指错误的论证）

<a id="b47"></a>

循环论证或乞题：以待证语句为真作为一个或多个步骤的依据的推理

<a id="b48"></a>

<strong>定理：</strong> 可以证明为真的数学断言

<a id="b49"></a>

<strong>猜想：</strong> 被认为是真的、但尚未得到证明的数学断言

<a id="b50"></a>

<strong>证明：</strong> 说明定理为真的论证

<a id="b51"></a>

公理：假定为真、可用作证明定理的基础的语句

<a id="b52"></a>

<strong>引理：</strong> 用来证明其他定理的定理

<a id="b53"></a>

<strong>推论：</strong> 可作为刚刚证明的定理的推论而得到证明的命题

<a id="b54"></a>

空真证明：依据 <em>p</em> 为假这一事实，证明 <em>p</em> → <em>q</em> 为真

<a id="b55"></a>

平凡证明：依据 <em>q</em> 为真这一事实，证明 <em>p</em> → <em>q</em> 为真

<a id="b56"></a>

直接证明：通过说明当 <em>p</em> 为真时 <em>q</em> 必定为真，来证明 <em>p</em> → <em>q</em> 为真

<a id="b57"></a>

逆否证明法：通过说明当 <em>q</em> 为假时 <em>p</em> 必定为假，来证明 <em>p</em> → <em>q</em> 为真

<a id="b58"></a>

反证法：依据条件命题 ¬<em>p</em> → <em>q</em> 为真来证明 <em>p</em> 为真，其中 <em>q</em> 是矛盾式

<a id="b59"></a>

穷举证明：通过逐一检查所有可能的情形来确立一个结果的证明

<a id="b60"></a>

分情形证明：分成若干情形进行的证明，其中各情形涵盖所有可能性

<a id="b61"></a>

不失一般性：证明中所作的一种假设，借此可以减少需要考虑的情形，从而证明定理

<a id="b62"></a>

反例：使 <em>P</em>(<em>x</em>) 为假的元素 <em>x</em>

<a id="b63"></a>

构造性存在证明：通过明确找出一个具有指定性质的元素，来证明这样的元素存在

<a id="b64"></a>

非构造性存在证明：在不明确找出具有指定性质的元素的情况下，证明这样的元素存在

<a id="b65"></a>

有理数：可以表示为两个整数 <em>p</em> 和 <em>q</em> 之比的数，其中 <em>q</em> ≠ 0

<a id="b66"></a>

唯一性证明：证明恰好有一个元素满足指定的性质

<a id="b67"></a>

结果

<a id="b68"></a>

[第 1.3 节](dm-1-3.md)[表 6](dm-1-3.md#b30)、[表 7](dm-1-3.md#b36) 和[表 8](dm-1-3.md#b34) 中给出的逻辑等价式。

<a id="b69"></a>

量词的德摩根律。

<a id="b70"></a>

命题演算的推理规则。

<a id="b71"></a>

量化语句的推理规则。

<a id="b72"></a>

## 复习题

<a id="b73"></a>

<strong>1. a)</strong> 给出命题的否定的定义。

<a id="b74"></a>

<strong>b)</strong> “这门课很枯燥”的否定是什么？

<a id="b75"></a>

<strong>2. a)</strong> （用真值表）定义命题 <em>p</em> 和 <em>q</em> 的析取、合取、异或、条件式和双条件式。

<a id="b76"></a>

<strong>b)</strong> 命题“今晚我会去看电影”和“我会完成离散数学作业”的析取、合取、异或、条件式和双条件式分别是什么？

<a id="b77"></a>

<strong>3. a)</strong> 用英语写出条件命题 <em>p</em> → <em>q</em> 的至少五种不同表述。

<a id="b78"></a>

<strong>b)</strong> 给出条件语句的逆命题和逆否命题的定义。

<a id="b79"></a>

<strong>c)</strong> 写出条件语句“如果明天天晴，我就去树林里散步”的逆命题和逆否命题。

<a id="b80"></a>

<strong>4. a)</strong> 两个命题逻辑等价是什么意思？

<a id="b81"></a>

<strong>b)</strong> 说明证明两个复合命题逻辑等价的不同方法。

<a id="b82"></a>

<strong>c)</strong> 至少用两种不同的方法证明复合命题 ¬<em>p</em> ∨ (<em>r</em> → ¬<em>q</em>) 和 ¬<em>p</em> ∨ ¬<em>q</em> ∨ ¬<em>r</em> 等价。

<a id="b83"></a>

<strong>5.</strong> （需用到[第 1.3 节](dm-1-3.md)的习题）

<a id="b84"></a>

<strong>a)</strong> 给定一张真值表，说明如何利用析取范式构造一个以该表为真值表的复合命题。

<a id="b85"></a>

<strong>b)</strong> 解释为什么 (a) 说明运算符 ∧, ∨ 和 ¬ 构成函数完备集。

<a id="b86"></a>

<strong>c)</strong> 是否存在这样一个运算符，使得只包含它的集合就是函数完备的？

<a id="b87"></a>

<strong>6.</strong> 谓词 <em>P</em>(<em>x</em>) 的全称量化和存在量化分别是什么？它们的否定分别是什么？

<a id="b88"></a>

<strong>7. a)</strong> 设 <em>P</em>(<em>x, y</em>) 是谓词，量化式 ∃<em>x</em>∀<em>yP</em>(<em>x, y</em>) 和 ∀<em>y</em>∃<em>xP</em>(<em>x, y</em>) 有什么区别？

<a id="b89"></a>

<strong>b)</strong> 举出一个谓词 <em>P</em>(<em>x, y</em>) 的例子，使得 ∃<em>x</em>∀<em>yP</em>(<em>x, y</em>) 和 ∀<em>y</em>∃<em>xP</em>(<em>x, y</em>) 的真值不同。

<a id="b90"></a>

<strong>8.</strong> 说明命题逻辑中有效论证的含义，并证明下列论证有效：“如果地球是平的，那么你可以驾船驶出地球的边缘。”“你无法驾船驶出地球的边缘。”因此，“地球不是平的。”

<a id="b91"></a>

<strong>9.</strong> 用推理规则证明：如果前提“所有斑马都有条纹”和“马克是一匹斑马”为真，那么结论“马克有条纹”为真。

<a id="b92"></a>

<strong>10. a)</strong> 说明对条件语句 <em>p</em> → <em>q</em> 作直接证明、逆否证明和反证法证明各是什么意思。

<a id="b93"></a>

<strong>b)</strong> 分别用直接证明法、逆否证明法和反证法证明语句“如果 <em>n</em> 是偶数，那么 <em>n</em> + 4 是偶数”。

<a id="b94"></a>

<strong>11. a)</strong> 说明证明双条件语句 <em>p</em> ↔ <em>q</em> 的一种方法。

<a id="b95"></a>

<strong>b)</strong> 证明语句“整数 3<em>n</em> + 2 是奇数当且仅当整数 9<em>n</em> + 5 是偶数，其中 <em>n</em> 是整数”。

<a id="b96"></a>

<strong>12.</strong> 为证明语句 <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, <em>p</em><sub>3</sub> 和 <em>p</em><sub>4</sub> 等价，只证明条件语句 <em>p</em><sub>4</sub> → <em>p</em><sub>2</sub>, <em>p</em><sub>3</sub> → <em>p</em><sub>1</sub> 和 <em>p</em><sub>1</sub> → <em>p</em><sub>2</sub> 有效是否足够？若不够，另给出一组可用来证明这四个语句等价的条件语句。

<a id="b97"></a>

<strong>13. a)</strong> 假设形如 ∀<em>xP</em>(<em>x</em>) 的语句为假。怎样证明这一点？

<a id="b98"></a>

<strong>b)</strong> 证明语句“对每个正整数 <em>n</em>，都有 <em>n</em><sup>2</sup> ≥ 2<em>n</em>”为假。

<a id="b99"></a>

<strong>14.</strong> 构造性存在性证明和非构造性存在性证明有什么区别？各举一例。

<a id="b100"></a>

<strong>15.</strong> 设 <em>P</em>(<em>x</em>) 是命题函数。要证明存在唯一的元素 <em>x</em> 使得 <em>P</em>(<em>x</em>)，证明应包含哪些部分？

<a id="b101"></a>

<strong>16.</strong> 说明如何用分情形证明法证明有关绝对值的结论，例如对所有实数 <em>x</em> 和 <em>y</em> 都有 |<em>xy</em>| = |<em>x</em>||<em>y</em>|。

<a id="b102"></a>

## 补充练习

<a id="b103"></a>

<strong>1.</strong> 设 <em>p</em> 为命题“我会做本书的每一道练习题”，<em>q</em> 为命题“我这门课会得 A”。把下列各语句表示为 <em>p</em> 和 <em>q</em> 的组合。

[答案](dm-answers-1.md#b259)

<a id="b104"></a>

<strong>a)</strong> 只有做了本书的每一道练习题，我这门课才会得 A。

<a id="b105"></a>

<strong>b)</strong> 我这门课会得 A，而且我会做本书的每一道练习题。

<a id="b106"></a>

<strong>c)</strong> 我这门课不会得 A，或者我不会做完本书的所有练习题。

<a id="b107"></a>

<strong>d)</strong> 我这门课得 A 的充要条件是我做本书的每一道练习题。

<a id="b108"></a>

<strong>2.</strong> 列出复合命题 (<em>p</em> ∨ <em>q</em>) → (<em>p</em> ∧ ¬<em>r</em>) 的真值表。

[题解](dm-sup-1-supp.md#b0)

<a id="b109"></a>

<strong>3.</strong> 证明下列复合命题都是重言式。

[答案](dm-answers-1.md#b260)

<a id="b110"></a>

<strong>a)</strong> (¬<em>q</em> ∧ (<em>p</em> → <em>q</em>)) → ¬<em>p</em>

<a id="b111"></a>

<strong>b)</strong> ((<em>p</em> ∨ <em>q</em>) ∧ ¬<em>p</em>) → <em>q</em>

<a id="b112"></a>

<strong>4.</strong> 写出下列各条件语句的逆命题、逆否命题和否命题。

[题解](dm-sup-1-supp.md#b2)

<a id="b113"></a>

<strong>a)</strong> 如果今天下雨，我就开车去上班。

<a id="b114"></a>

<strong>b)</strong> 如果 |<em>x</em>| = <em>x</em>，那么 <em>x</em> ≥ 0。

<a id="b115"></a>

<strong>c)</strong> 如果 <em>n</em> 大于 3，那么 <em>n</em><sup>2</sup> 大于 9。

<a id="b116"></a>

<strong>5.</strong> 给定条件语句 <em>p</em> → <em>q</em>，求其否命题的逆命题、逆命题的逆命题和逆否命题的逆命题。

[答案](dm-answers-1.md#b261)

<a id="b117"></a>

<strong>6.</strong> 给定条件语句 <em>p</em> → <em>q</em>，求其否命题的否命题、逆命题的否命题和逆否命题的否命题。

[题解](dm-sup-1-supp.md#b5)

<a id="b118"></a>

<strong>7.</strong> 求一个含有命题变量 <em>p</em>, <em>q</em>, <em>r</em> 和 <em>s</em> 的复合命题，使它在这些命题变量中恰有三个为真时为真，其余情形下为假。

[答案](dm-answers-1.md#b262)

<a id="b119"></a>

<strong>8.</strong> 证明下列语句不相容：“如果谢尔盖接受这份工作，就会得到签约奖金。”“如果谢尔盖接受这份工作，就会得到更高的薪水。”“如果谢尔盖得到签约奖金，就不会得到更高的薪水。”“谢尔盖接受这份工作。”

[题解](dm-sup-1-supp.md#b6)

<a id="b120"></a>

<strong>9.</strong> 证明下列语句不相容：“如果米兰达不修离散数学课，就不能毕业。”“如果米兰达不能毕业，就没有资格做这份工作。”“如果米兰达读了这本书，就有资格做这份工作。”“米兰达不修离散数学课，但她读了这本书。”

[答案](dm-answers-1.md#b263)

<a id="b121"></a>

据说中世纪的教师使用一种称为 obligato 的游戏，测试学生当场运用命题逻辑的能力。游戏预先规定轮数，在每一轮中，教师依次向学生提出一些断言，学生必须在听到每个断言时立即表示接受或拒绝。学生接受一个断言时，就把这个断言加入他所承诺的命题之中；拒绝一个断言时，就把该断言的否定加入其中。若在整个测试过程中，学生承诺的所有命题始终保持一致，学生就通过了测试。

<a id="b122"></a>

<strong>10.</strong> 假设在一场三轮承诺游戏中，教师先向学生提出命题 <em>p</em> → <em>q</em>，接着提出命题 ¬(<em>p</em> ∨ <em>r</em>) ∨ <em>q</em>，最后提出命题 <em>q</em>。三次回答共有八种可能的序列，其中哪些能让学生通过测试？

[题解](dm-sup-1-supp.md#b7)

<a id="b123"></a>

<strong>11.</strong> 假设在一场四轮承诺游戏中，教师先向学生提出命题 ¬(<em>p</em> → (<em>q</em> ∧ <em>r</em>))，接着提出命题 <em>p</em> ∨ ¬<em>q</em>，再提出命题 ¬<em>r</em>，最后提出命题 (<em>p</em> ∧ <em>r</em>) ∨ (<em>q</em> → <em>p</em>)。四次回答共有 16 种可能的序列，其中哪些能让学生通过测试？

[答案](dm-answers-1.md#b264)

<a id="b124"></a>

<strong>12.</strong> 解释为什么每场承诺游戏都有必胜策略。

[题解](dm-sup-1-supp.md#b10)

<a id="b125"></a>

练习 13 和 14 的背景是[第 1.2 节](dm-1-2.md)[例 7](dm-1-2.md#b34) 中描述的骑士与无赖之岛。

<a id="b126"></a>

<strong>13.</strong> 假设你遇到阿伦、博汉和克里斯特尔三个人。阿伦说“我们都是无赖”，博汉说“我们中恰有一个无赖”。你能判定阿伦、博汉和克里斯特尔各是什么人吗？

[答案](dm-answers-1.md#b265)

<a id="b127"></a>

<strong>14.</strong> 假设你遇到安妮塔、鲍里斯和卡门三个人。如果安妮塔说“我是无赖，鲍里斯是骑士”，而鲍里斯说

[题解](dm-sup-1-supp.md#b11)

<a id="b128"></a>

> “我们三人中恰有一个骑士”，那么安妮塔、鲍里斯和卡门各是什么人？

<a id="b129"></a>

<strong>15.</strong> （改编自 \[Sm78\]）假设一个岛上有三类人：骑士、无赖和普通人（又称间谍）。骑士总说真话，无赖总说假话，普通人有时说假话，有时说真话。在调查一起案件时，侦探询问了岛上的三名居民——埃米、布伦达和克莱尔。侦探知道罪犯是三人中的一个，却不知道具体是谁。他们还知道罪犯是骑士，另外两人都不是骑士。此外，侦探记录了以下陈述。埃米说：“我是无辜的。”布伦达说：“埃米说的是真话。”克莱尔说：“布伦达不是普通人。”分析掌握的信息后，侦探确定了罪犯的身份。罪犯是谁？

[答案](dm-answers-1.md#b266)

<a id="b130"></a>

<strong>16.</strong> 设 <em>S</em> 是条件语句“如果 <em>S</em> 为真，那么独角兽就存在”。证明：如果 <em>S</em> 是命题，那么

[题解](dm-sup-1-supp.md#b12)

<a id="b131"></a>

> “独角兽存在”为真。证明由此可推出 <em>S</em> 不可能是一个命题。（这个悖论称为勒布悖论。）

<a id="b132"></a>

<strong>17.</strong> 证明以前提“牙仙是个真实存在的人”和“牙仙不是个真实存在的人”、结论“你可以在彩虹尽头找到黄金”构成的论证有效。这是否说明结论为真？

[答案](dm-answers-1.md#b267)

<a id="b133"></a>

<strong>18.</strong> 假设每当 <em>i</em> 为正奇数时，命题 <em>p</em><sub><em>i</em></sub> 的真值为 <strong>T</strong>，每当 <em>i</em> 为正偶数时，其真值为 <strong>F</strong>。求 $\bigvee^{100}_{i=1}(p_{i}\wedge p_{i+1})$ 和 $\bigwedge^{100}_{i=1}(p_{i}\vee p_{i+1})$ 的真值。

[题解](dm-sup-1-supp.md#b13)

<a id="b134"></a>

∗19. 将 16 × 16 的数独谜题（每宫为 4 × 4）建模为可满足性问题。

[答案](dm-answers-1.md#b268)

<a id="b135"></a>

<strong>20.</strong> 设 <em>P</em>(<em>x</em>) 表示语句“学生 <em>x</em> 懂微积分”，<em>Q</em>(<em>y</em>) 表示语句“班级 <em>y</em> 中有一名懂微积分的学生”。用 <em>P</em>(<em>x</em>) 和 <em>Q</em>(<em>y</em>) 的量化式表示下列各语句。

[题解](dm-sup-1-supp.md#b14)

<a id="b136"></a>

<strong>a)</strong> 有些学生懂微积分。

<a id="b137"></a>

<strong>b)</strong> 并非每个学生都懂微积分。

<a id="b138"></a>

<strong>c)</strong> 每个班都有一名懂微积分的学生。

<a id="b139"></a>

<strong>d)</strong> 每个班的每名学生都懂微积分。

<a id="b140"></a>

<strong>e)</strong> 至少有一个班没有懂微积分的学生。

<a id="b141"></a>

<strong>21.</strong> 设 <em>P</em>(<em>m, n</em>) 表示语句“<em>m</em> 整除 <em>n</em>”，两个变量的论域均为全体正整数。（“<em>m</em> 整除 <em>n</em>”是指存在某个整数 <em>k</em> 使得 <em>n</em> = <em>km</em>。）确定下列各语句的真值。

[答案](dm-answers-1.md#b269)

<a id="b142"></a>

<strong>a)</strong> <em>P</em>(4, 5)

<a id="b143"></a>

<strong>b)</strong> <em>P</em>(2, 4)

<a id="b144"></a>

<strong>c)</strong> ∀<em>m</em> ∀<em>n P</em>(<em>m, n</em>)

<a id="b145"></a>

<strong>d)</strong> ∃<em>m</em> ∀<em>n P</em>(<em>m, n</em>)

<a id="b146"></a>

<strong>e)</strong> ∃<em>n</em> ∀<em>m P</em>(<em>m, n</em>)

<a id="b147"></a>

<strong>f)</strong> ∀<em>n P</em>(1<em>, n</em>)

<a id="b148"></a>

<strong>22.</strong> 为 ∃<em>x</em>∃<em>y</em>(<em>x</em> ≠ <em>y</em> ∧ ∀<em>z</em>((<em>z</em> = <em>x</em>) ∨ (<em>z</em> = <em>y</em>))) 中的量词找出一个使该语句为真的论域。

[题解](dm-sup-1-supp.md#b17)

<a id="b149"></a>

<strong>23.</strong> 为 ∃<em>x</em>∃<em>y</em>(<em>x</em> ≠ <em>y</em> ∧ ∀<em>z</em>((<em>z</em> = <em>x</em>) ∨ (<em>z</em> = <em>y</em>))) 中的量词找出一个使该语句为假的论域。

[答案](dm-answers-1.md#b270)

<a id="b150"></a>

<strong>24.</strong> 用存在量词、全称量词和命题函数 <em>G</em>(<em>x, y</em>) 表示语句“没有人的祖母和外祖母合计超过三位”，其中该命题函数表示

[题解](dm-sup-1-supp.md#b18)

<a id="b151"></a>

> “<em>x</em> 是 <em>y</em> 的祖母或外祖母”。

<a id="b152"></a>

<strong>25.</strong> 用存在量词、全称量词和命题函数 <em>P</em>(<em>x, y</em>) 表示语句“每个人都恰有两位亲生父母”，其中该命题函数表示

[答案](dm-answers-1.md#b271)

<a id="b153"></a>

> “<em>x</em> 是 <em>y</em> 的亲生父亲或亲生母亲”。

<a id="b154"></a>

<strong>26.</strong> 量词 ∃<sub><em>n</em></sub> 表示“恰好存在 <em>n</em> 个”，因此 ∃<sub><em>n</em></sub><em>xP</em>(<em>x</em>) 意味着论域中恰有 <em>n</em> 个值使 <em>P</em>(<em>x</em>) 为真。以全体实数为论域，确定下列各语句的真值。

[题解](dm-sup-1-supp.md#b19)

<a id="b155"></a>

<strong>a)</strong> ∃<sub>0</sub><em>x</em>(<em>x</em><sup>2</sup> = −1)

<a id="b156"></a>

<strong>b)</strong> ∃<sub>1</sub><em>x</em>(|<em>x</em>| = 0)

<a id="b157"></a>

<strong>c)</strong> ∃<sub>2</sub><em>x</em>(<em>x</em><sup>2</sup> = 2)

<a id="b158"></a>

<strong>d)</strong> ∃<sub>3</sub><em>x</em>(<em>x</em> = |<em>x</em>|)

<a id="b159"></a>

<strong>27.</strong> 使用存在量词、全称量词和命题逻辑表示下列各语句，其中 ∃<sub><em>n</em></sub> 的定义见练习 26。

[答案](dm-answers-1.md#b272)

<a id="b160"></a>

<strong>a)</strong> ∃<sub>0</sub><em>xP</em>(<em>x</em>)

<a id="b161"></a>

<strong>b)</strong> ∃<sub>1</sub><em>xP</em>(<em>x</em>)

<a id="b162"></a>

<strong>c)</strong> ∃<sub>2</sub><em>xP</em>(<em>x</em>)

<a id="b163"></a>

<strong>d)</strong> ∃<sub>3</sub><em>xP</em>(<em>x</em>)

<a id="b164"></a>

<strong>28.</strong> 设 <em>P</em>(<em>x, y</em>) 是命题函数。证明 ∃<em>x</em> ∀<em>y P</em>(<em>x, y</em>) → ∀<em>y</em> ∃<em>x P</em>(<em>x, y</em>) 是重言式。

[题解](dm-sup-1-supp.md#b23)

<a id="b165"></a>

<strong>29.</strong> 设 <em>P</em>(<em>x</em>) 和 <em>Q</em>(<em>x</em>) 是命题函数。证明 ∃<em>x</em> (<em>P</em>(<em>x</em>) → <em>Q</em>(<em>x</em>)) 与 ∀<em>x P</em>(<em>x</em>) → ∃<em>x Q</em>(<em>x</em>) 总有相同的真值。

[答案](dm-answers-1.md#b273)

<a id="b166"></a>

<strong>30.</strong> 如果 ∀<em>y</em> ∃<em>x P</em>(<em>x, y</em>) 为真，是否必然能推出 ∃<em>x</em> ∀<em>y P</em>(<em>x, y</em>) 为真？

[题解](dm-sup-1-supp.md#b24)

<a id="b167"></a>

<strong>31.</strong> 如果 ∀<em>x</em> ∃<em>y P</em>(<em>x, y</em>) 为真，是否必然能推出 ∃<em>x</em> ∀<em>y P</em>(<em>x, y</em>) 为真？

[答案](dm-answers-1.md#b274)

<a id="b168"></a>

<strong>32.</strong> 求下列各语句的否定。

[题解](dm-sup-1-supp.md#b25)

<a id="b169"></a>

<strong>a)</strong> 如果今天下雪，我明天就去滑雪。

<a id="b170"></a>

<strong>b)</strong> 这个班的每个人都懂数学归纳法。

<a id="b171"></a>

<strong>c)</strong> 这个班里有些学生不喜欢离散数学。

<a id="b172"></a>

<strong>d)</strong> 每堂数学课上都有学生在老师讲课时睡着。

<a id="b173"></a>

<strong>33.</strong> 用量词表示语句“这个班的每名学生都在数学科学学院的每个系修过某门课”。

[答案](dm-answers-1.md#b275)

<a id="b174"></a>

<strong>34.</strong> 用量词表示语句“美国某所大学的校园里有一栋楼，楼里的每个房间都刷成了白色”。

[题解](dm-sup-1-supp.md#b29)

<a id="b175"></a>

<strong>35.</strong> 用唯一性量词表示语句“这个班恰好有一名学生在本校恰好修过一门数学课”。然后用量词表示这个语句，要求不使用唯一性量词。

[答案](dm-answers-1.md#b276)

<a id="b176"></a>

<strong>36.</strong> 描述一条推理规则，用来证明论域中恰好有两个元素 <em>x</em> 和 <em>y</em> 使得 <em>P</em>(<em>x</em>) 和 <em>P</em>(<em>y</em>) 为真。用英语语句表述这条推理规则。

[题解](dm-sup-1-supp.md#b30)

<a id="b177"></a>

<strong>37.</strong> 用推理规则证明：如果前提 ∀<em>x</em>(<em>P</em>(<em>x</em>) → <em>Q</em>(<em>x</em>)), ∀<em>x</em>(<em>Q</em>(<em>x</em>) → <em>R</em>(<em>x</em>)) 和 ¬<em>R</em>(<em>a</em>)（其中 <em>a</em> 属于论域）均为真，那么结论 ¬<em>P</em>(<em>a</em>) 为真。

[答案](dm-answers-1.md#b277)

<a id="b178"></a>

<strong>38.</strong> 证明：如果 <em>x</em><sup>3</sup> 是无理数，那么 <em>x</em> 是无理数。

[题解](dm-sup-1-supp.md#b31)

<a id="b179"></a>

<strong>39.</strong> 证明或否证：如果 <em>x</em><sup>2</sup> 是无理数，那么 <em>x</em><sup>3</sup> 是无理数。

[答案](dm-answers-1.md#b278)

<a id="b180"></a>

<strong>40.</strong> 证明：给定非负整数 <em>n</em>，存在唯一的非负整数 <em>m</em>，使得 <em>m</em><sup>2</sup> ≤ <em>n &lt;</em> (<em>m</em> + 1)<sup>2</sup>。

[题解](dm-sup-1-supp.md#b32)

<a id="b181"></a>

<strong>41.</strong> 证明存在整数 <em>m</em> 使得 <em>m</em><sup>2</sup> <em>&gt;</em> 10<sup>1000</sup>。你的证明是构造性的还是非构造性的？

[答案](dm-answers-1.md#b279)

<a id="b182"></a>

<strong>42.</strong> 证明存在一个正整数，它可以用两种不同的方式写成正整数的平方和。（用计算机或计算器加快计算速度。）

[题解](dm-sup-1-supp.md#b33)

<a id="b183"></a>

<strong>43.</strong> 否证下列语句：每个正整数都可写成八个非负整数的立方和。

[答案](dm-answers-1.md#b280)

<a id="b184"></a>

<strong>44.</strong> 否证下列语句：每个正整数都可以写成至多两个非负整数的平方与一个非负整数的立方之和。

[题解](dm-sup-1-supp.md#b34)

<a id="b185"></a>

<strong>45.</strong> 否证下列语句：每个正整数都可以写成 36 个非负整数的五次幂之和。

[答案](dm-answers-1.md#b281)

<a id="b186"></a>

<strong>46.</strong> 假定下述定理成立：只要正整数 <em>n</em> 不是完全平方数，$\sqrt{n}$ 就是无理数。证明 $\sqrt{2}+\sqrt{3}$ 是无理数。

[题解](dm-sup-1-supp.md#b35)

<a id="b187"></a>

## 上机项目

<a id="b188"></a>

> 根据指定的输入和输出编写程序。

<a id="b189"></a>

<strong>1.</strong> 给定命题 <em>p</em> 和 <em>q</em> 的真值，求这两个命题的合取、析取、异或、条件语句和双条件式的真值。

<a id="b190"></a>

<strong>2.</strong> 给定两个长度为 <em>n</em> 的比特串，求这两个串按位与、按位或以及按位异或的结果。

<a id="b191"></a>

∗3. 给定一个复合命题，检查其命题变量在所有可能的真值赋值下该复合命题的真值，判定它是否可满足。

<a id="b192"></a>

<strong>4.</strong> 给定模糊逻辑中命题 <em>p</em> 和 <em>q</em> 的真值，求 <em>p</em> 与 <em>q</em> 的析取和合取的真值（见[第 1.1 节](dm-1-1.md)[练习 50](dm-1-1.md#b471) 和 [51](dm-1-1.md#b473)）。

<a id="b193"></a>

∗5. 给定正整数 <em>m</em> 和 <em>n</em>，以交互方式玩吃饼干游戏（Chomp）。

<a id="b194"></a>

∗6. 给定棋盘的一部分，尝试用各种类型的多连方块铺满它，包括多米诺骨牌、两种三连方块以及更大的多连方块。

<a id="b195"></a>

## 计算与探索

<a id="b196"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b197"></a>

<strong>1.</strong> 寻找不能写成九个不同正整数的立方和的正整数。

<a id="b198"></a>

<strong>2.</strong> 寻找大于 79 且不能写成 18 个正整数的四次幂之和的正整数。

<a id="b199"></a>

<strong>3.</strong> 尽可能多地找出与 1729 具有下述共同性质的正整数：它们都能用两种不同的方式写成正整数的立方和。

<a id="b200"></a>

∗4. 对于吃饼干游戏中饼干的不同初始排列，尝试找出必胜策略。

<a id="b201"></a>

<strong>5.</strong> 构造 12 种不同的五连方块。五连方块是由五个正方形组成的多连方块。

<a id="b202"></a>

<strong>6.</strong> 找出所有由 60 个正方形组成、能用 12 种不同的五连方块各一块铺满的矩形。

<a id="b203"></a>

## 写作项目

<a id="b204"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b205"></a>

<strong>1.</strong> 讨论逻辑悖论，包括克里特人埃庇米尼得斯的悖论、茹尔丹的卡片悖论和理发师悖论，并说明如何消解这些悖论。

<a id="b206"></a>

<strong>2.</strong> 介绍模糊逻辑在实践中的应用。查阅一本或几本近期出版、面向普通读者的模糊逻辑书籍。

<a id="b207"></a>

<strong>3.</strong> 介绍一些可以建模为可满足性问题的实际问题。

<a id="b208"></a>

<strong>4.</strong> 解释如何利用可满足性为循环赛建模。

<a id="b209"></a>

<strong>5.</strong> 介绍为帮助人们不用计算机就能解出数独而设计的一些技巧。

<a id="b210"></a>

<strong>6.</strong> 描述莱曼·艾伦开发的现代逻辑游戏 WFF’N PROOF 的基本规则。举例说明 WFF’N PROOF 包含的几种游戏。

<a id="b211"></a>

<strong>7.</strong> 阅读刘易斯·卡罗尔关于符号逻辑的一些著作。详细介绍他用来表示逻辑论证的几种模型，以及他在这些论证中使用的推理规则。

<a id="b212"></a>

<strong>8.</strong> 扩展[第 1.4 节](dm-1-4.md)关于 Prolog 的讨论，更深入地解释 Prolog 如何运用归结法。

<a id="b213"></a>

<strong>9.</strong> 讨论计算逻辑中使用的一些技巧，包括斯科伦规则。

<a id="b214"></a>

<strong>10.</strong> “自动定理证明”是指用计算机机械地证明定理。讨论自动定理证明的目标和应用，以及自动定理证明器的研制进展。

<a id="b215"></a>

<strong>11.</strong> 介绍人们如何利用 DNA 计算求解可满足性问题的实例。

<a id="b216"></a>

<strong>12.</strong> 查找一些针对著名未解决问题以及 1970 年以来已获解决的悬案所给出的错误证明，说明每个证明犯了哪一类错误。

<a id="b217"></a>

<strong>13.</strong> 讨论关于 Chomp 游戏必胜策略的已知结果。

<a id="b218"></a>

<strong>14.</strong> 介绍乔治·波利亚在其关于推理的著作中讨论的证明策略的各个方面，参考文献包括 \[Po62\]、\[Po71\] 和 \[Po90\]。

<a id="b219"></a>

<strong>15.</strong> 介绍几个有关多格骨牌铺砌的问题和结果，例如 \[Go94\] 和 \[Ma91\] 中所述的那些。
