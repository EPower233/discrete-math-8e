# 13.3 无输出的有限状态机

原版第 9–14 页 · [English](../en/dm-sup-13-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 根据定义，A∅ = { xy | x ∈ A ∧ y ∈ ∅ }。由于空集中没有任何元素，所以这个集合为空集。同理，∅A = ∅.（这一结果也是练习 6 的推论，因为一个集合为空集当且仅当其基数为 0。）

[原题](dm-13-3.md#b112)

<a id="b1"></a>

<strong>4. a)</strong> 将任意多个空串连接起来，所得的仍是空串。

[原题](dm-13-3.md#b114)

<a id="b2"></a>

<strong>b)</strong> 显然 A<sup>∗</sup> ⊆ (A<sup>∗</sup>)<sup>∗</sup>，因为对任意集合 B 都有 B ⊆ B<sup>∗</sup>。为证明 (A<sup>∗</sup>)<sup>∗</sup> ⊆ A<sup>∗</sup>，任取 (A<sup>∗</sup>)<sup>∗</sup> 中的一个元素 w。则存在若干个串 w<sub>i</sub> ∈ A<sup>∗</sup>，使得 w = w<sub>1</sub>w<sub>2</sub> . . . w<sub>k</sub>。这意味着对每个这样的串，都存在若干个串 w<sub>ij</sub> ∈ A，使得 $w_i=w_{i1}w_{i2}\ldots w_{in_i}$。于是 $w=w_{11}w_{12}\ldots w_{1n_1}w_{21}w_{22}\ldots w_{2n_2}\ldots w_{k1}w_{k2}\ldots w_{kn_k}$，这是把 A 中的一些元素连接起来得到的，所以 w ∈ A<sup>∗</sup>。

<a id="b3"></a>

<strong>6.</strong> 对 A × B 中的每个元素，AB 中至多有一个相应的元素，即 uv ∈ AB 对应于 (u, v) ∈ A × B.（实际元素数可能更少，因为 AB 中的同一个串可能以两种不同的方式得到，即来自两个不同的有序对。）因此 |AB| ≤ |A × B| = |A||B|。

[原题](dm-13-3.md#b122)

<a id="b4"></a>

<strong>8. a)</strong> 命题为假。取 A = {1}，则 A<sup>2</sup> = {11}。

[原题](dm-13-3.md#b124)

<a id="b5"></a>

<strong>b)</strong> 取 A = ∅ 时命题不成立。若排除这种可能，则当 λ ∉ A 时，A<sup>2</sup> 中每个串的长度都大于 A 中最短串的长度。因此，A ≠ ∅ 时命题成立。

<a id="b6"></a>

<strong>c)</strong> 命题为真，因为对任意串都有 wλ = w。

<a id="b7"></a>

<strong>d)</strong> 这就是练习 4b。

<a id="b8"></a>

<strong>e)</strong> 若 λ ∉ A，则命题为假，因为这时右边包含空串而左边不包含。

<a id="b9"></a>

<strong>f)</strong> 命题为假。取 A = {0, λ}，则 A<sup>2</sup> = {λ, 0, 00}，所以 |A<sup>2</sup>| = 3 ≠ 4 = |A|<sup>2</sup>。

<a id="b10"></a>

<strong>10. a)</strong> 这个集合包含所有比特串，所以答案当然是肯定的。

[原题](dm-13-3.md#b138)

<a id="b11"></a>

<strong>b)</strong> 这个集合中的每个串，除了在最开头可能出现两个连续的 0 外，其他位置都不可能出现两个连续的 0。由于 01001 违反这一条件，它不在该集合中。

<a id="b12"></a>

<strong>c)</strong> 所给的串为 (010)<sup>1</sup>0<sup>1</sup>1，所以属于这个集合。

<a id="b13"></a>

<strong>d)</strong> 答案是肯定的。只需从第一个集合中取 010，从第二个集合中取 01。

<a id="b14"></a>

<strong>e)</strong> 这个集合中的每个串都必须以 00 开头。所给的串并非如此，所以不属于这个集合。

<a id="b15"></a>

<strong>f)</strong> 这个集合中的任何串都不能有两个连续的 0。由于 01001 违反这一条件，它不在该集合中。

<a id="b16"></a>

<strong>12. a)</strong> 第一个输入使机器停留在状态 s<sub>0</sub>。第二个输入使它转移到状态 s<sub>1</sub>。第三个输入使它回到状态 s<sub>0</sub>。由于这个状态 (s<sub>0</sub>) 是终态，该串被接受。

[原题](dm-13-3.md#b150)

<a id="b17"></a>

<strong>b)</strong> 输入串使机器依次进入状态 s<sub>1</sub>, s<sub>2</sub>, s<sub>0</sub> 和 s<sub>1</sub>。由于 s<sub>1</sub> 不是终态，这个串不被接受。

<a id="b18"></a>

<strong>c)</strong> 输入串使机器依次进入状态 s<sub>1</sub>, s<sub>2</sub>, s<sub>0</sub>, s<sub>1</sub>, s<sub>2</sub>, s<sub>0</sub> 和 s<sub>1</sub>。由于 s<sub>1</sub> 不是终态，这个串不被接受。

<a id="b19"></a>

<strong>d)</strong> 输入串使机器依次进入状态 s<sub>0</sub>, s<sub>1</sub>, s<sub>0</sub>, s<sub>1</sub>, s<sub>0</sub>, s<sub>1</sub>, s<sub>0</sub>, s<sub>1</sub> 和 s<sub>0</sub>。由于 s<sub>0</sub> 是终态，这个串被接受。

<a id="b20"></a>

<strong>14.</strong> 可用数学归纳法证明。对于 n = 0（基础步骤），要证明 f(s, λ) = s，这由例 4 后面递归定义的基础步骤可知。由于 x<sup>n+1</sup> = x<sup>n</sup>x，归纳步骤可直接由练习 15 得出。

[原题](dm-13-3.md#b162)

<a id="b21"></a>

<strong>16.</strong> 由于 s<sub>0</sub> 是终态，空串属于这台机器所识别的语言。注意，没有其他串能使机器到达 s<sub>0</sub>。另一个终态只有 s<sub>1</sub>，显然当输入串属于 {1}{0, 1}<sup>∗</sup> 或 {0}{1}<sup>∗</sup>{0}{0, 1}<sup>∗</sup> 时，就能到达该状态。因此答案可概括为 {λ} ∪ {1}{0, 1}<sup>∗</sup> ∪ {0}{1}<sup>∗</sup>{0}{0, 1}<sup>∗</sup>。

[原题](dm-13-3.md#b165)

<a id="b22"></a>

<strong>18.</strong> 由于状态 s<sub>0</sub> 是终态，空串被接受。除此之外，被接受的串只有那些使机器进入状态 s<sub>1</sub> 的串，即一个 0 后面跟着任意多个 1。因此答案为 {λ} ∪ { 01<sup>n</sup> | n ≥ 0 }。

[原题](dm-13-3.md#b169)

<a id="b23"></a>

<strong>20.</strong> 需要写出使机器进入状态 s<sub>1</sub> 或 s<sub>3</sub> 的串。不难看出，答案为 {1}<sup>∗</sup>{0}{0}<sup>∗</sup> ∪ {1}<sup>∗</sup>{0}{0}<sup>∗</sup>{10, 11}{0, 1}<sup>∗</sup>。

[原题](dm-13-3.md#b173)

<a id="b24"></a>

<strong>22.</strong> 需要写出使机器进入状态 s<sub>0</sub>, s<sub>1</sub> 或 s<sub>5</sub> 的串。不难看出，答案为 {0}<sup>∗</sup> ∪ {0}<sup>∗</sup>{1} ∪ {0}<sup>∗</sup>{100}{1}<sup>∗</sup> ∪ {0}<sup>∗</sup>{1110}{1}<sup>∗</sup>。更紧凑的写法是 {0}<sup>∗</sup>{λ, 1} ∪ {0}<sup>∗</sup>{100, 1110}{1}<sup>∗</sup>。

[原题](dm-13-3.md#b177)

<a id="b25"></a>

<strong>24.</strong> 需要用状态来记录最后输入的两个符号，因此设置四个状态 s<sub>0</sub>, s<sub>1</sub>, s<sub>2</sub> 和 s<sub>3</sub>，分别对应刚刚读到 00、01、10 和 11。只有 s<sub>2</sub> 是终态，因为我们恰好要接受所有以 10 结尾的串。将 s<sub>0</sub> 设为初态，实际上就相当于假定在开始接收输入之前，串的开头已经有两个 0，这并无妨碍。

[原题](dm-13-3.md#b180)

<a id="b26"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 10](../../assets/dm-sup/17-010-001.svg)

<a id="b27"></a>

<strong>26.</strong> 这与练习 29 很相似，只是 0 和 1 的作用互换了，而且我们恰好要接受练习 29 中不被接受的那些串。因此，取该题解答中给出的机器，将所有输入中的 0 和 1 互换，并把 s<sub>3</sub> 设为唯一的非终态（见练习 39）。

[原题](dm-13-3.md#b182)

<a id="b28"></a>

<strong>28.</strong> 设置四个状态：s<sub>0</sub>（初态）表示尚未读到 0，s<sub>1</sub> 表示恰好读到一个 0，s<sub>2</sub> 表示恰好读到两个 0，s<sub>3</sub> 表示已读到至少三个 0。只有状态 s<sub>3</sub> 是终态。转移方式很明显：输入 1 时，每个状态都转移到自身；输入 0 时，对于 i = 0, 1, 2，从 s<sub>i</sub> 转移到 s<sub>i+1</sub>，而从 s<sub>3</sub> 则转移到自身。

[原题](dm-13-3.md#b184)

<a id="b29"></a>

<strong>30.</strong> 设置五个状态：非终态 s<sub>0</sub>（初态）；终态 s<sub>1</sub>，表示串以 0 开头；非终态 s<sub>2</sub>，表示串的第一个符号为 1；终态 s<sub>3</sub>，表示串的前两个符号为 11；以及非终态 s<sub>4</sub>，这是一个陷阱状态。转移如下：输入 0 时从 s<sub>0</sub> 转移到 s<sub>1</sub>，输入 1 时从 s<sub>0</sub> 转移到 s<sub>2</sub>，输入 1 时从 s<sub>2</sub> 转移到 s<sub>3</sub>，输入 0 时从 s<sub>2</sub> 转移到 s<sub>4</sub>；无论输入哪个符号，状态 s<sub>1</sub>, s<sub>3</sub> 和 s<sub>4</sub> 都各自转移到自身。

[原题](dm-13-3.md#b186)

<a id="b30"></a>

<strong>32.</strong> 这与练习 33 很相似，只是 0 和 1 的作用互换了，而且我们恰好要接受练习 33 中不被接受的那些串。因此，取该题解答中给出的机器，将所有输入中的 0 和 1 互换，并把 s<sub>0</sub> 设为唯一的终态（见练习 39）。

[原题](dm-13-3.md#b188)

<a id="b31"></a>

<strong>34.</strong> 这与练习 36 完全相同，只是这里 s<sub>1</sub> 是唯一的终态。

[原题](dm-13-3.md#b190)

<a id="b32"></a>

<strong>36.</strong> 采用图中这台确定型机器是很自然的选择。上面一行表示已经读入偶数个 0（下面一行表示已经读入奇数个 0），左列表示已经读入偶数个 1（右列表示已经读入奇数个 1）。

[原题](dm-13-3.md#b192)

<a id="b33"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 11](../../assets/dm-sup/17-011-001.svg)

<a id="b34"></a>

<strong>38.</strong> 用反证法证明。假设存在这样的机器，初态为 s<sub>0</sub>。因为空串属于这个语言，所以 s<sub>0</sub> 必须是终态。对每个输入都必须有从 s<sub>0</sub> 出发的转移，但都不能转移到 s<sub>0</sub> 本身，因为串 0 和串 1 都不被接受。此外，从 s<sub>0</sub> 出发的两条转移不可能都到达同一个状态 s<sup>′</sup>，因为从 s<sup>′</sup> 出发、输入为 0 的转移必须到达一个接受状态（因为 00 属于这个语言），但这就会使机器也接受不属于这个语言的 10。因此必须有两个非终态 s<sub>1</sub> 和 s<sub>2</sub>，使得输入 0 时从 s<sub>0</sub> 转移到 s<sub>1</sub>，输入 1 时从 s<sub>0</sub> 转移到 s<sub>2</sub>。若机器只有三个状态，就没有其他状态了。由于串 00 被接受，输入 0 时必须有从 s<sub>1</sub> 到 s<sub>0</sub> 的转移。同理，由于串 11 被接受，输入 1 时必须有从 s<sub>2</sub> 到 s<sub>0</sub> 的转移。由于串 01 不被接受（但一些以它开头的更长的串被接受），所以输入 1 时，从 s<sub>1</sub> 出发必须转移到自身或 s<sub>2</sub>。若转移到 s<sub>1</sub>，机器就会接受本不应接受的 010；若转移到 s<sub>2</sub>，机器就会接受本不应接受的 011。 由此得到矛盾，所以不存在这样的有限自动机。

[原题](dm-13-3.md#b194)

<a id="b35"></a>

<strong>40.</strong> 根据练习 39 的解答，只需取例 6 相应各部分（(a)、(d) 和 (e)）中构造的确定性自动机，改变每个状态的性质（将终态改为非终态，将非终态改为终态）。

[原题](dm-13-3.md#b196)

<a id="b36"></a>

<strong>42.</strong> 采用与练习 29 完全相同的机器，只是把 s<sub>0</sub>, s<sub>1</sub> 和 s<sub>2</sub> 设为终态，把 s<sub>3</sub> 设为非终态。另见练习 26。

[原题](dm-13-3.md#b201)

<a id="b37"></a>

<strong>44.</strong> 由于初始状态是终态，所以空串被接受。没有其他串能使机器转移到状态 s<sub>0</sub>，所以其余被接受的串只能是那些能使机器转移到状态 s<sub>1</sub> 的串。显然，串 0 和 1 都能做到这一点。此外，每个由一个或多个 1 组成的串都能使机器转移到状态 s<sub>2</sub>，随后再输入一个 0 就会使它转移到状态 s<sub>1</sub>。因此，所有形如 1<sup>n</sup>0 且 n ≥ 1 的串也都被接受。于是答案为 {λ, 0, 1} ∪ { 1<sup>n</sup>0 | n ≥ 1 }.（这也可以写成 {λ, 1} ∪ { 1<sup>n</sup>0 | n ≥ 0 }，因为 0 = 1<sup>0</sup>0。）

[原题](dm-13-3.md#b205)

<a id="b38"></a>

<strong>46.</strong> 什么都不做就能停在状态 s<sub>0</sub>，读入一个 1 就能到达状态 s<sub>1</sub>。也可以先读入任意多次 {10}{0, 1}，再到达这些终态。因此答案为 ({10}{0, 1})<sup>∗</sup>{λ, 1}。

[原题](dm-13-3.md#b209)

<a id="b39"></a>

<strong>48.</strong> 只需写出到达状态 s<sub>0</sub> 的路径（即 {0}<sup>∗</sup>)，到达状态 s<sub>1</sub> 的路径（即 {0}<sup>∗</sup>{0, 1}{0}<sup>∗</sup>)，以及经 s<sub>3</sub> 到达状态 s<sub>4</sub> 的路径（即 {0}<sup>∗</sup>{0, 1}{0}<sup>∗</sup>{10}{0}<sup>∗</sup>) 或经 s<sub>2</sub> 到达该状态的路径（即 {0}<sup>∗</sup>{0, 1}{0}<sup>∗</sup>{1}{0}<sup>∗</sup>{0, 1}{0}<sup>∗</sup>)。最终答案就是这些集合的并，即

[原题](dm-13-3.md#b213)

<a id="b40"></a>

$$
\{ 0\} ^{\ast } \cup \{ 0\} ^{\ast }\{ 0, 1\} \{ 0\} ^{\ast } \cup \{ 0\} ^{\ast }\{ 0, 1\} \{ 0\} ^{\ast }\{ 10\} \{ 0\} ^{\ast } \cup \{ 0\} ^{\ast }\{ 0, 1\} \{ 0\} ^{\ast }\{ 1\} \{ 0\} ^{\ast }\{ 0, 1\} \{ 0\} ^{\ast }
$$

<a id="b41"></a>

<strong>50.</strong> 解练习 50–54 的一种方法是按照定理 1 的证明构造机器。这里利用练习 43–47 所得的答案，针对各题分别构造机器。由练习 43 的解答可知，这台机器识别的语言为 {0, 01, 11}。识别这个语言的一台确定性机器如下所示。注意，状态 s<sub>5</sub> 是死状态。

[原题](dm-13-3.md#b217)

<a id="b42"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 12](../../assets/dm-sup/17-012-001.svg)

<a id="b43"></a>

<strong>52.</strong> 本题与练习 44 类似，所求的机器如下所示。

[原题](dm-13-3.md#b219)

<a id="b44"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 12](../../assets/dm-sup/17-012-002.svg)

<a id="b45"></a>

<strong>54.</strong> 本题相当简单，因为这台非确定性机器几乎已经是确定性的了。事实上，只需删去输入 0 时从 s<sub>1</sub> 到死状态 s<sub>2</sub> 的转移，以及输入 0 时从 s<sub>3</sub> 到 s<sub>2</sub> 的转移。

[原题](dm-13-3.md#b221)

<a id="b46"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 12](../../assets/dm-sup/17-012-003.svg)

<a id="b47"></a>

<strong>56.</strong> 将练习 55 解答中的机器去掉死状态，就能满足本题的要求。

[原题](dm-13-3.md#b226)

<a id="b48"></a>

<strong>58. a)</strong> R<sub>k</sub> 的自反性不言自明，而 R<sub>k</sub> 的对称性由其定义的对称性显然可知。为说明 R<sub>k</sub> 具有传递性，假设 sR<sub>k</sub>t 且 tR<sub>k</sub>u，必须证明 sR<sub>k</sub>u。设 x 为长度至多为 k 的任意串。若 f(s, x) 为终态，则 f(t, x) 为终态，从而 f(u, x) 为终态。类似地，若 f(s, x) 为非终态，则 f(t, x) 为非终态，从而 f(u, x) 为非终态。这就是 tR<sub>k</sub>u 的定义。

[原题](dm-13-3.md#b229)

<a id="b49"></a>

<strong>b)</strong> 注意 R<sub>0</sub> ⊇ R<sub>1</sub> ⊇ R<sub>2</sub> ⊇ · · ·（见 (c) 部分），且 $R_\ast =\bigcap _{k=0}^\infty R_k$（见 (e) 部分）。要说明 R<sub>∗</sub> 具有自反性，只需注意对每个状态 s 和每个非负整数 k，都有 (s, s) ∈ R<sub>k</sub>，所以 (s, s) ∈ R<sub>∗</sub>。要说明 R<sub>∗</sub> 具有对称性，假设 sR<sub>∗</sub>t。则对每个 k 都有 sR<sub>k</sub>t，从而 tR<sub>k</sub>s，进而 tR<sub>∗</sub>s。要说明 R<sub>∗</sub> 具有传递性，假设 sR<sub>∗</sub>t 且 tR<sub>∗</sub>u。则对每个 k 都有 sR<sub>k</sub>t 和 tR<sub>k</sub>u。由 R<sub>k</sub> 的传递性得 sR<sub>k</sub>u，从而 sR<sub>∗</sub>u。

<a id="b50"></a>

<strong>c)</strong> 条件 sR<sub>k</sub>t 比条件 sR<sub>k−1</sub>t 强，因为考察 sR<sub>k−1</sub>t 时所涉及的所有串也都在考察 sR<sub>k</sub>t 时涉及的串之中。因此若 sR<sub>k</sub>t，则 sR<sub>k−1</sub>t。

<a id="b51"></a>

<strong>d)</strong> 这是[第 9.5 节](dm-9-5.md)[练习 54](dm-9-5.md#b237) 中所证明的一般结论的一个实例。

<a id="b52"></a>

<strong>e)</strong> 假设对每个 k，s 与 t 都是 k-等价的。设 x 为长度为 k 的一个串。那么 f(s, x) 与 f(t, x) 要么都是终态，要么都是非终态，因此根据定义，s 与 t 是 ∗-等价的。

<a id="b53"></a>

<strong>f)</strong> 若 s 与 t 是 ∗-等价的，则特别地，空串或者使二者都转移到终态，或者使二者都转移到非终态。但空串使状态转移到自身，结论即得。

<a id="b54"></a>

<strong>g)</strong> 必须证明 f(f(s, a), x) 和 f(f(t, a), x) 要么都是终态，要么都是非终态。由练习 15 可知 f(f(s, a), x) = f(s, ax) 且 f(f(t, a), x) = f(t, ax)。但由于 s 和 t 是 ∗-等价的，所以知道 f(s, ax) 和 f(t, ax) 要么都是终态，要么都是非终态。

<a id="b55"></a>

<strong>60. a)</strong> 若空串使两个状态都转移到终态或都转移到非终态，则它们是 0-等价的。但空串使状态转移到自身。因此，若两个状态都是终态或都是非终态，则它们是 0-等价的。于是 R<sub>0</sub> 的每个等价类都只含终态或只含非终态。由于 R<sub>∗</sub> 的等价类是对 R<sub>0</sub> 的等价类的细化，所以 R<sub>∗</sub> 的每个等价类也都只含终态或只含非终态。

[原题](dm-13-3.md#b239)

<a id="b56"></a>

<strong>b)</strong> 先假设 s 与 t 是 k-等价的。由练习 58c 可知，s 与 t 是 (k−1)-等价的。此外，若 f(s, a) 与 f(t, a) 不是 (k − 1)-等价的，则存在某个长度为 k − 1 的串 x，使 f(s, a) 和 f(t, a) 转移到不同类型的状态（一个是终态，另一个是非终态）。这意味着长度为 k 的串 ax 会使 s 和 t 转移到不同类型的状态，与 s 和 t 是 k-等价的这一事实矛盾。反过来，假设 s 和 t 是 (k−1)-等价的，且对每个 a ∈ I，f(s, a) 和 f(t, a) 都是 (k−1)-等价的。必须证明 s 和 t 是 k-等价的。由于 s 和 t 是 (k−1)-等价的，所以长度小于 k 的串会使二者转移到相同类型的状态。因此设 x = aw 是一个长度为 k 的串。那么 x 会使 s 和 t 转移到相同类型的状态，因为机器首先分别转移到 f(s, a) 和 f(t, a)，而已知 f(s, a) 和 f(t, a) 是 (k −1)-等价的。因此转移函数 $\overline f$ 的定义与等价类中代表元的选取无关，所以定义良好。

<a id="b57"></a>

<strong>c)</strong> 对每个 k，长度为 k 的串只有有限多个。因此只需跟踪所有可能的计算，就能在有限时间内检验两个状态是否 k-等价。若对 k = 0, 1, 2, . . . 依次进行这一操作，则由练习 59 可知，最终将不再有新发现，此时就确定了 R<sub>∗</sub> 的各个等价类。这就给出了 $\overline M$ 的各个状态，而本题前面的定义则给出了 $\overline M$ 的转移函数、初始状态和终态集。更多细节可参见 John E. Hopcroft、Rajeev Motwani 和 Jeffrey D. Ullman 所著的《自动机理论、语言和计算导论》（第 3 版，Addison Wesley，2008）等资料。

<a id="b58"></a>

<strong>62. a)</strong> 当 k = 0 时，唯一要考虑的是各状态是否为终态。因此一个等价类为 {s<sub>0</sub>, s<sub>1</sub>, s<sub>2</sub>, s<sub>4</sub>}（非终态），另一个为 {s<sub>3</sub>, s<sub>5</sub>, s<sub>6</sub>}（终态）。当 k = 1 时，需要考察长度为 1 的串使机器从给定状态转移到终态还是非终态，以此尝试细化这些等价类。串 0 使机器从 s<sub>0</sub> 转移到非终态，串 1 使机器从 s<sub>0</sub> 转移到非终态，所以称 s<sub>0</sub> 为 NN 型。接着可以看出，s<sub>1</sub> 为 FN 型，s<sub>2</sub> 为 FF 型，s<sub>4</sub> 为 FF 型。因此，s<sub>2</sub> 和 s<sub>4</sub> 仍等价（它们的类型相同，所以对长度为 1 的串，在是否转移到终态这一点上表现相同），但 s<sub>0</sub> 和 s<sub>1</sub> 既不与它们中的任何一个 1-等价，彼此也不 1-等价。类似地，状态 s<sub>3</sub>, s<sub>5</sub> 和 s<sub>6</sub> 分别为 FN 型、FN 型和 FF 型，所以 s<sub>3</sub> 与 s<sub>5</sub> 是 1-等价的，而 s<sub>6</sub> 与二者都不 1-等价。由此得到以下 1-等价类，即 {s<sub>0</sub>}, {s<sub>1</sub>}, {s<sub>2</sub>, s<sub>4</sub>}、{s<sub>3</sub>, s<sub>5</sub>} 和 {s<sub>6</sub>}。注意，s<sub>2</sub> 与 s<sub>4</sub> 1-等价，而且对所有 k，它们都将是 k-等价的，因为它们的转移完全相同（输入 0 时转移到 s<sub>5</sub>，输入 1 时转移到 s<sub>6</sub>）。s<sub>3</sub> 与 s<sub>5</sub> 的情况也一样。 因此，2-等价类与 1-等价类相同，对所有 k ≥ 1，这些类也就是 k-等价类，同时还是 ∗-等价类。

[原题](dm-13-3.md#b244)

<a id="b59"></a>

<strong>b)</strong> 将 s<sub>2</sub> 和 s<sub>4</sub> 合并成一个状态（下图中标为 s<sub>2</sub>），再将 s<sub>3</sub> 和 s<sub>5</sub> 合并成一个状态（下图中标为 s<sub>3</sub>）。转移可以照抄 M 的状态图。

<a id="b60"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 14](../../assets/dm-sup/17-014-001.svg)
