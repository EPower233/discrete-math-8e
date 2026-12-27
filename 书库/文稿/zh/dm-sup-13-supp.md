# 第 13 章补充练习

原版第 19–21 页 · [English](../en/dm-sup-13-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 我们要构造一个文法，使它先生成形如 DD . . . D0E 的串，左边有零个或多个 D，中间有一个 0，右边有一个 E。各个 D 将依次越过中间的 0，每越过一次就使现有的 0 的个数翻一番。当 D 到达右侧的 E 时，就会被吸收。因此，文法的规则如下。规则 S → A0E, A → AD 和 A → λ 生成上述形式的串。规则 D0 → 00D 使 0 的个数翻倍。规则 DE → E 吸收各个 D。最后还需加入规则 E → λ 来结束每个推导。

[原题](dm-13-review.md#b79)

<a id="b1"></a>

<strong>4.</strong> 对推导长度用归纳法，可以证明从 A 或 B 可推导出的每个终结符串都是合式括号串。由此可知，该文法生成的语言包含于合式括号串的集合中。反过来，对串的长度用归纳法，可以证明每个合式括号串都可以由这个文法推导出来。

[原题](dm-13-review.md#b85)

<a id="b2"></a>

<strong>6.</strong> 对每个 n，长度为 n 的推导只有一个，即 S ⇒ 0S ⇒ 00S ⇒ · · · ⇒ 0<sup>n−1</sup>S ⇒ 0<sup>n</sup>。因此推导树是唯一的。

[原题](dm-13-review.md#b88)

<a id="b3"></a>

<strong>8. a)</strong> 这个命题为真，因为 A(B ∪ C) = { ax | a ∈ A ∧ x ∈ B ∪ C } = { ax | a ∈ A ∧ (x ∈ B ∨ x ∈ C) } = { ax | (a ∈ A ∧ x ∈ B) ∨ (a ∈ A ∧ x ∈ C) } = { ax | a ∈ A ∧ x ∈ B } ∪ { ax | a ∈ A ∧ x ∈ C } = AB ∪ AC。

[原题](dm-13-review.md#b90)

<a id="b4"></a>

<strong>b)</strong> 这个命题也为真，证明与 (a) 部分类似。

<a id="b5"></a>

<strong>c)</strong> 这个命题为真，因为 (AB)C = { xc | x ∈ AB ∧ c ∈ C } = { abc | a ∈ A ∧ b ∈ B ∧ c ∈ C }，而 A(BC) 也等于同一个集合。

<a id="b6"></a>

<strong>d)</strong> 这个命题为假。设 A = {0} 且 B = {1}。则 01 属于左边的集合，但不属于右边的集合。

<a id="b7"></a>

<strong>10.</strong> 显然，这个正则表达式生成的串中没有紧挨在 2 前面的 0。反过来，任取一个具有这个性质的串，把连续的 2 分在一组，就能看出这个串可由该正则表达式生成（需要设想在每一对连续的 1 之间有一组含零个 2 的串）。

[原题](dm-13-review.md#b96)

<a id="b8"></a>

<strong>12. a)</strong> 这个正则表达式与 (<strong>0</strong> ∪ <strong>1</strong>)<sup>∗</sup> 等价，后者的星高为 1。显然不可能找到星高为 0 的等价表达式。

[原题](dm-13-review.md#b106)

<a id="b9"></a>

<strong>b)</strong> (<strong>AB</strong><sup>∗</sup>)<sup>∗</sup> 总是与 <strong>A</strong><sup>∗</sup> ∪<strong>A</strong>(<strong>A</strong>∪<strong>B</strong>)<sup>∗</sup> 等价。因此，可用星高为 2 的表达式 <strong>0</strong><sup>∗</sup> ∪ <strong>0</strong>(<strong>0</strong> ∪ <strong>01</strong><sup>∗</sup><strong>0</strong>)<sup>∗</sup> 代替原来星高为 3 的表达式。全由 0 或全由 1 组成的子串都可以任意长，但并非所有串都属于这个语言，因为相邻两个极大的全 1 子串之间至少要隔两个 0。因此，星高不能降到 1。

<a id="b10"></a>

<strong>c)</strong> 这个正则表达式与 (<strong>0</strong> ∪ <strong>1</strong>)<sup>∗</sup> 等价，后者的星高为 1。显然不可能找到星高为 0 的等价表达式。

<a id="b11"></a>

<strong>14.</strong> 本题只画出确定性有限自动机。有输出的有限状态机与之相同，只需规定输出为 1 当且仅当转移到图中的终态。这里的思路很简单，状态 s<sub>i</sub> 表示刚刚读到了连续 i 个 1。

[原题](dm-13-review.md#b111)

<a id="b12"></a>

![Diagram · Supplementary Exercises for Chapter 13 · p. 20](../../assets/dm-sup/17-020-001.svg)

<a id="b13"></a>

<strong>16.</strong> 若 x 是一个串，s 是一个状态，则 f(s, x) 表示当机器当前处于状态 s 时，串 x 使机器转移到的状态。

[原题](dm-13-review.md#b113)

<a id="b14"></a>

<strong>a)</strong> 显然，沿着适当的箭头，从状态 s<sub>0</sub> 可以到达除 s<sub>3</sub> 之外的所有状态，例如 f(s<sub>0</sub>, 01) = s<sub>5</sub> 和 f(s<sub>0</sub>, λ) = s<sub>0</sub>。显然，从任何其他状态都无法到达状态 s<sub>3</sub>。

<a id="b15"></a>

<strong>b)</strong> 显然，从状态 s<sub>2</sub> 出发只能到达状态 s<sub>2</sub> 和 s<sub>5</sub>。

<a id="b16"></a>

<strong>c)</strong> 暂态 s 是指不存在从 s 到自身的路径的状态。显然，一旦离开状态 s<sub>0</sub>、s<sub>1</sub>、s<sub>3</sub> 或 s<sub>6</sub>，就无法返回，所以这些状态是暂态。其他状态都有自环，所以不是暂态。（不过请注意，非暂态未必有自环。）

<a id="b17"></a>

<strong>d)</strong> 显然，只有 s<sub>4</sub> 和 s<sub>5</sub> 是汇点，因为其他状态都有从中引出的箭头。

<a id="b18"></a>

<strong>18. a)</strong> 要确定一个确定性自动机，需要选择初始状态 (n 种选法），选择终态集 (2<sup>n</sup> 种选法），还要为每个二元组（状态 , 输入）（共有 nk 个这样的二元组）选择转移到的状态 (n<sup>nk</sup> 种选法）。因此答案为 n2<sup>n</sup>n<sup>nk</sup> = 2<sup>n</sup>n<sup>nk+1</sup>。

[原题](dm-13-review.md#b122)

<a id="b19"></a>

<strong>b)</strong> 这与 (a) 部分相同，只是对每个二元组（状态 , 输入），都需要从状态集的 2<sup>n</sup> 个子集中选出一个。因此答案为 $n2^n(2^n)^{nk}=n2^{n+kn^2}$。

<a id="b20"></a>

<strong>20.</strong> 没有终态，所以不接受任何串。因此这台机器识别的语言为 ∅。

[原题](dm-13-review.md#b127)

<a id="b21"></a>

<strong>22. a)</strong> 偶数个 1（这里假设题意是指正偶数个）用 <strong>11</strong>(<strong>11</strong>)<sup>∗</sup> 表示。类似地，奇数个 0 用 <strong>0</strong>(<strong>00</strong>)<sup>∗</sup> 表示。如果将“穿插”理解为必须实际穿插在其间（要求串以 1 开头并以 1 结尾），则答案为

[原题](dm-13-review.md#b132)

<a id="b22"></a>

<strong>11</strong>(<strong>11</strong>)<sup>∗</sup>(<strong>0</strong>(<strong>00</strong>)<sup>∗</sup><strong>11</strong>(<strong>11</strong>)<sup>∗</sup>)<sup>∗</sup> .

<a id="b23"></a>

<strong>b)</strong> 本题很直接，答案为 (<strong>1</strong> ∪ <strong>0</strong>)<sup>∗</sup>(<strong>00</strong> ∪ <strong>111</strong>)(<strong>1</strong> ∪ <strong>0</strong>)<sup>∗</sup>。

<a id="b24"></a>

<strong>c)</strong> 为保证按要求穿插，这个表达式的中间部分必须是 (<strong>1</strong>(<strong>0</strong> ∪ <strong>00</strong>))<sup>∗</sup>。开头可以有至多两个 0，末尾可以有至多一个 1。因此答案为 (∅<sup>∗</sup> ∪ <strong>0</strong> ∪ <strong>00</strong>)(<strong>1</strong>(<strong>0</strong> ∪ <strong>00</strong>))<sup>∗</sup>(∅<sup>∗</sup> ∪ <strong>1</strong>)。

<a id="b25"></a>

<strong>24.</strong> 根据正则表达式所生成的集合的定义，显然两个正则集的并是正则集。由练习 23 可知，正则集的补集也是正则集。又有 $A\cap B=\overline{(\overline A\cup \overline B)}$，因此若 A 和 B 是正则集，则它们的交集也是正则集。

[原题](dm-13-review.md#b137)

<a id="b26"></a>

<strong>26.</strong> 证明与[第 13.4 节](dm-13-4.md)[练习 24](dm-13-4.md#b178) 的解答基本相同，因为相邻的两个 2 的幂之间的间距与相邻的两个平方数之间的间距一样，都会随着数的增大而增大。

[原题](dm-13-review.md#b142)

<a id="b27"></a>

<strong>28.</strong> 假设存在生成这个集合的上下文无关文法，应用与泵引理类似的结论，得到串 u, v, w, x 和 y，使得 v 和 x 不同时为空，且对所有 i，uv<sup>i</sup>wx<sup>i</sup>y 都具有 0<sup>n</sup>1<sup>n</sup>2<sup>n</sup> 的形式。此时若 v 或 x 中含有两种或三种不同的符号，那么 uv<sup>2</sup>wx<sup>2</sup>y 中符号的顺序就会出错。因此 vx 中至少缺少一种符号（不妨设为 0）。另一方面，vx 中至少出现一种符号（不妨设为 1）（因为 vx ≠ λ)。于是当 i 足够大时，uv<sup>i</sup>wx<sup>i</sup>y 中的 1 必定多于 0，矛盾。因此不存在这样的上下文无关文法。

[原题](dm-13-review.md#b144)

<a id="b28"></a>

<strong>30.</strong> 输入先是一个由 n<sub>1</sub> + 1 个 1 组成的串，接着是一个星号，然后是一个由 n<sub>2</sub> + 1 个 1 组成的串。读写头位于第一个参数最左边的 1 处。我们希望机器每在第一个参数中找到一个 1，就从第二个参数中擦去一个 1，使第二个串中剩下 n<sub>2</sub> − n<sub>1</sub> 个 1（在此过程中也擦去第一个参数中的 1），然后把星号换成 1。不过，若 n<sub>2</sub> &lt; n<sub>1</sub>，则希望机器停机时纸带上只留下一个 1（因为此时答案是数 0）。我们将采用递归的思路，因为擦除一次后，问题就变成了计算 f(n<sub>1</sub> − 1, n<sub>2</sub> − 1)，其答案与原问题相同。

[原题](dm-13-review.md#b146)

<a id="b29"></a>

在下面的图灵机元组中，各状态的作用如下。在 s<sub>0</sub> 中从 n<sub>1</sub> 中擦去一个 1（或发现任务基本完成）。在 s<sub>1</sub> 中向右扫描，寻找 n<sub>2</sub> 中最后一个 1。在 s<sub>2</sub> 中从 n<sub>2</sub> 中擦去一个 1（或发现 n<sub>2</sub> &lt; n<sub>1</sub>)。在 s<sub>3</sub> 中反向扫描，回到起始位置。s<sub>4</sub> 是处理 n<sub>2</sub> &lt; n<sub>1</sub> 这种情形的清理状态，s<sub>5</sub> 是停机状态。

<a id="b30"></a>

以下各元组应该就能完成任务，即 (s<sub>0</sub>, 1, s<sub>1</sub>, B, R), (s<sub>0</sub>, ∗, s<sub>5</sub>, 1, L), (s<sub>1</sub>, 1, s<sub>1</sub>, 1, R), (s<sub>1</sub>, ∗, s<sub>1</sub>, ∗, R)、(s<sub>1</sub>, B, s<sub>2</sub>, B, L), (s<sub>2</sub>, 1, s<sub>3</sub>, B, L), (s<sub>2</sub>, ∗, s<sub>4</sub>, B, L), (s<sub>3</sub>, 1, s<sub>3</sub>, 1, L), (s<sub>3</sub>, ∗, s<sub>3</sub>, ∗, L), (s<sub>3</sub>, B, s<sub>0</sub>, B, R)、(s<sub>4</sub>, 1, s<sub>4</sub>, B, L) 和 (s<sub>4</sub>, B, s<sub>5</sub>, 1, L)。
