# 第 10 章 · 答案

原版第 1049–1060 页 · [English](../en/dm-answers-10.md) · [目录](../目录.md)

<a id="b0"></a>

## [第 10.1 节](dm-10-1.md)

<a id="b1"></a>

<strong>1.</strong>

[原题](dm-10-1.md#b93)

<a id="b2"></a>

![Solution · PDF 1049](../../assets/dm/p1049-fig01.svg)

<a id="b3"></a>

<strong>3.</strong> 简单图

[原题](dm-10-1.md#b104)

<a id="b4"></a>

<strong>5.</strong> 伪图

[原题](dm-10-1.md#b108)

<a id="b5"></a>

<strong>7.</strong> 有向图

[原题](dm-10-1.md#b112)

<a id="b6"></a>

<strong>9.</strong> 有向多重图

[原题](dm-10-1.md#b116)

<a id="b7"></a>

<strong>11.</strong> 若 uRv，则有一条边与 {<em>u, v</em>} 对应。但 {<em>u, v</em>} = {<em>v, u</em>}，所以这条边也与 {<em>v, u</em>} 对应，因而 vRu。因此，按定义 <em>R</em> 是对称关系。简单图不允许有自环，所以 uRu 永远不成立，故按定义 <em>R</em> 是反自反的。

[原题](dm-10-1.md#b119)

<a id="b8"></a>

<strong>13.</strong>

[原题](dm-10-1.md#b121)

<a id="b9"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig01.svg)

<a id="b10"></a>

<strong>15.</strong>

[原题](dm-10-1.md#b126)

<a id="b11"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig02.svg)

<a id="b12"></a>

<strong>17.</strong>

[原题](dm-10-1.md#b128)

<a id="b13"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig03.svg)

<a id="b14"></a>

<strong>19.</strong>

[原题](dm-10-1.md#b130)

<a id="b15"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig04.svg)

<a id="b16"></a>

<strong>21.</strong>

[原题](dm-10-1.md#b132)

<a id="b17"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig05.svg)

<a id="b18"></a>

<strong>23.</strong>

[原题](dm-10-1.md#b134)

<a id="b19"></a>

![Solution · PDF 1050](../../assets/dm/p1050-fig06.svg)

<a id="b20"></a>

<strong>25.</strong> 找出出现在 2 月的通话图中却没有出现在 1 月的通话图中的电话号码，反过来也找一遍。对找到的每个号码，利用通话图中的边列出它拨过的号码以及给它打过电话的号码。检查这些列表，在 2 月的新号码中找出通话模式与 1 月后停用的号码相似的号码。

[原题](dm-10-1.md#b136)

<a id="b21"></a>

<strong>27.</strong> 我们采用如下图模型。顶点表示电子邮件地址，每发送一封邮件，就从发件人的电子邮件地址向收件人的电子邮件地址画一条边。对每个电子邮件地址，可以列出它发过邮件的其他地址以及给它发过邮件的其他地址。如果两个电子邮件地址的收发模式几乎相同，就可以推测这两个地址可能属于同一个人，此人最近换了电子邮件地址。

[原题](dm-10-1.md#b139)

<a id="b22"></a>

<strong>29.</strong> 设 <em>V</em> 为参加聚会的人的集合，<em>E</em> 为 <em>V</em> × <em>V</em> 中满足 <em>u</em> 知道 <em>v</em> 的名字的所有有序对 (<em>u, v</em>) 组成的集合。边是有向的，但不允许有多重边。按字面意思，每个顶点都有一个自环，不过为简单起见，模型中可以略去自环。

[原题](dm-10-1.md#b141)

<a id="b23"></a>

<strong>31.</strong> 顶点表示课程，边是有向的。边 <em>uv</em> 表示课程 <em>u</em> 是课程 <em>v</em> 的先修课。没有先修课的课程对应入度为 0 的顶点，不是任何其他课程的先修课的课程对应出度为 0 的顶点。

[原题](dm-10-1.md#b143)

<a id="b24"></a>

<strong>33.</strong> 以一群人为顶点集，如果两个人曾经结过婚，就在相应的两个顶点之间连一条边。略去复杂情况，这个图具有如下性质：顶点分为两类（男性和女性），每条边都连接不同类型的两个顶点。

[原题](dm-10-1.md#b145)

<a id="b25"></a>

<strong>35.</strong>

[原题](dm-10-1.md#b147)

<a id="b26"></a>

![Solution · PDF 1051](../../assets/dm/p1051-fig01.svg)

<a id="b27"></a>

<strong>37.</strong> 用顶点表示这群人中的各个人。对每个有序顶点对，在图中放入一条有向边。对于从代表 <em>A</em> 的顶点到代表 <em>B</em> 的顶点的边，若 <em>A</em> 喜欢 <em>B</em>，则标上 +（正号），若 <em>A</em> 不喜欢 <em>B</em>，则标上 −（负号），若 <em>A</em> 对 <em>B</em> 的态度中立，则标上 0。

[原题](dm-10-1.md#b149)

<a id="b28"></a>

## [第 10.2 节](dm-10-2.md)

<a id="b29"></a>

<strong>1.</strong> <em>v</em> = 6，<em>e</em> = 6，deg(<em>a</em>) = 2, deg(<em>b</em>) = 4, deg(<em>c</em>) = 1，deg(<em>d</em>) = 0, deg(<em>e</em>) = 2, deg(<em>f</em> ) = 3。<em>c</em> 是悬挂顶点，<em>d</em> 是孤立顶点。

[原题](dm-10-2.md#b170)

<a id="b30"></a>

<strong>3.</strong> <em>v</em> = 9，<em>e</em> = 12，deg(<em>a</em>) = 3, deg(<em>b</em>) = 2, deg(<em>c</em>) = 4，deg(<em>d</em>) = 0, deg(<em>e</em>) = 6, deg(<em>f</em> ) = 0，deg(<em>g</em>) = 4，deg(<em>h</em>) = 2，deg(<em>i</em>) = 3。<em>d</em> 和 <em>f</em> 是孤立顶点。

[原题](dm-10-2.md#b174)

<a id="b31"></a>

<strong>5.</strong> 否

[原题](dm-10-2.md#b177)

<a id="b32"></a>

<strong>7.</strong> <em>v</em> = 4; <em>e</em> = 7; deg<sup>−</sup>(<em>a</em>) = 3, deg<sup>−</sup>(<em>b</em>) = 1, deg<sup>−</sup>(<em>c</em>) = 2, deg<sup>−</sup>(<em>d</em>) = 1, deg<sup>+</sup>(<em>a</em>) = 1, deg<sup>+</sup>(<em>b</em>) = 2, deg<sup>+</sup>(<em>c</em>) = 1, deg<sup>+</sup>(<em>d</em>) = 3

[原题](dm-10-2.md#b180)

<a id="b33"></a>

<strong>9.</strong> 5 个顶点，13 条边。deg<sup>−</sup>(<em>a</em>) = 6, deg<sup>+</sup>(<em>a</em>) = 1, deg<sup>−</sup>(<em>b</em>) = 1，deg<sup>+</sup>(<em>b</em>) = 5, deg<sup>−</sup>(<em>c</em>) = 2, deg<sup>+</sup>(<em>c</em>) = 5, deg<sup>−</sup>(<em>d</em>) = 4，deg<sup>+</sup>(<em>d</em>) = 2, deg<sup>−</sup>(<em>e</em>) = 0, deg<sup>+</sup>(<em>e</em>) = 0

[原题](dm-10-2.md#b184)

<a id="b34"></a>

<strong>11.</strong>

[原题](dm-10-2.md#b187)

<a id="b35"></a>

![Solution · PDF 1051](../../assets/dm/p1051-fig02.svg)

<a id="b36"></a>

<strong>13.</strong> 此人的合著者人数，此人的合著者，没有合著者的人，只有一位合著者的人

[原题](dm-10-2.md#b189)

<a id="b37"></a>

<strong>15.</strong> 在有向图中，deg<sup>−</sup>(<em>v</em>) = <em>v</em> 接到的电话数，deg<sup>+</sup>(<em>v</em>) = <em>v</em> 拨出的电话数。在无向图中，deg(<em>v</em>) 为 <em>v</em> 拨出或接到的电话总数。

[原题](dm-10-2.md#b191)

<a id="b38"></a>

<strong>17.</strong> (deg<sup>+</sup>(<em>v</em>), deg<sup>−</sup>(<em>v</em>)) 是 <em>v</em> 的胜负记录。

[原题](dm-10-2.md#b193)

<a id="b39"></a>

<strong>19.</strong> 在用顶点表示这群人中的各个人、当两人是朋友时相应顶点相邻的无向图模型中，一个顶点的度就是相应的人在这群人中的朋友数。根据练习 18，有两个顶点的度相同，这意味着这群人中有两个人在群体内的朋友数相同。

[原题](dm-10-2.md#b195)

<a id="b40"></a>

<strong>21.</strong> 是二分图

[原题](dm-10-2.md#b204)

<a id="b41"></a>

<strong>23.</strong> 不是二分图

[原题](dm-10-2.md#b208)

<a id="b42"></a>

<strong>25.</strong> 不是二分图

[原题](dm-10-2.md#b212)

<a id="b43"></a>

<strong>27.</strong> a) 两部分为 {<em>h, s, n, w</em>} 和 {<em>P, Q, R, S</em>}, <em>E</em> = {{<em>P, n</em>}, {<em>P, w</em>}, {<em>Q, s</em>}, {<em>Q, n</em>}, {<em>R, n</em>}, {<em>R, w</em>}, {<em>S, h</em>}, {<em>S, s</em>}}<br>b) 存在。c) 例如 {<em>Pw, Qs, Rn, Sh</em>}

[原题](dm-10-2.md#b219)

<a id="b44"></a>

<strong>29.</strong> 愿意娶乌玛的只有巴里，愿意娶夏的也只有巴里。

[原题](dm-10-2.md#b227)

<a id="b45"></a>

<strong>31.</strong> 用无向二分图为这个问题建模，当一名男子和一名女子愿意互相结婚时，就在他们之间连一条边。

[原题](dm-10-2.md#b233)

<a id="b46"></a>

根据霍尔定理，只需证明对于任意一个女子集合 <em>S</em>，愿意与其中至少一名女子结婚的男子所组成的集合 <em>N</em>(<em>S</em>) 的基数至少为 |<em>S</em>|。设 <em>m</em> 为 <em>S</em> 和 <em>N</em>(<em>S</em>) 之间的边数。由于 <em>S</em> 中的每个顶点的度都为 <em>k</em>，因此 <em>m</em> = <em>k</em>|<em>S</em>|。又因为这些边与 <em>N</em>(<em>S</em>) 中的顶点关联，所以 <em>m</em> ≤ <em>k</em>|<em>N</em>(<em>S</em>)|。因此 <em>k</em>|<em>S</em>| ≤ <em>k</em>|<em>N</em>(<em>S</em>)|，从而 |<em>N</em>(<em>S</em>)| ≥ |<em>S</em>|。

<a id="b47"></a>

<strong>33.</strong> 用二分图为这个问题建模。其中 <em>V</em><sub>1</sub> = {(<em>p, i</em>) ∣ <em>p</em> 是获奖者且 <em>i</em> = 1, 2} 是每位获奖者都出现两次的集合，<em>V</em><sub>2</sub> 是奖品集，一条边表示一名选手想要一件奖品。由于每位获奖者都想要全部 2<em>m</em> 件奖品，因此对任意 <em>A</em> ⊆ <em>V</em><sub>1</sub>, <em>N</em>(<em>A</em>) = <em>V</em><sub>2</sub>。于是 |<em>N</em>(<em>A</em>)| = 2<em>m</em> = |<em>V</em><sub>1</sub>| ≥ |<em>A</em>|，可以应用霍尔定理。

[原题](dm-10-2.md#b235)

<a id="b48"></a>

<strong>35.</strong> <strong>a)</strong> ({<em>a, b, c, f</em> }, {{<em>a, b</em>}, {<em>a, f</em> }, {<em>b, c</em>}, {<em>b, f</em> }}) <strong>b)</strong> ({<em>a, x, c, f</em> }, {{<em>a, x</em>}, {<em>c, x</em>}, {<em>e, x</em>}})

[原题](dm-10-2.md#b237)

<a id="b49"></a>

<strong>37.</strong> a) <em>n</em> 个顶点，<em>n</em>(<em>n</em> − 1)∕2 条边<br>b) <em>n</em> 个顶点，<em>n</em> 条边<br>c) <em>n</em> + 1 个顶点，2<em>n</em> 条边<br>d) <em>m</em>+<em>n</em> 个顶点，<em>mn</em> 条边<br>e) 2<sup><em>n</em></sup> 个顶点，<em>n</em>2<sup><em>n</em></sup><sup>−1</sup> 条边

[原题](dm-10-2.md#b241)

<a id="b50"></a>

<strong>39.</strong> <strong>a)</strong> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3 <strong>b)</strong> 2<em>,</em> 2<em>,</em> 2<em>,</em> 2 <strong>c)</strong> 4<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3 <strong>d)</strong> 3<em>,</em> 3<em>,</em> 2<em>,</em> 2<em>,</em> 2 <strong>e)</strong> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3<em>,</em> 3

[原题](dm-10-2.md#b249)

<a id="b51"></a>

<strong>41.</strong> <em>n</em> 个顶点中的每一个都与其余 <em>n</em> − 1 个顶点中的每一个相邻，所以度序列为 <em>n</em> − 1<em>, n</em> − 1, … <em>, n</em> − 1 (<em>n</em> 项)。

[原题](dm-10-2.md#b256)

<a id="b52"></a>

<strong>43.</strong> 7

[原题](dm-10-2.md#b258)

<a id="b53"></a>

![Solution · PDF 1051](../../assets/dmfig/p1051-fig03.svg)

<a id="b54"></a>

<strong>45.</strong>

[原题](dm-10-2.md#b268)

<a id="b55"></a>

<strong>a)</strong> 是 ![Solution · PDF 1051](../../assets/dm-verified/p1051-fig04-a.svg) <br> b) 否 c) 否 d) 否<br> e) 是 ![Solution · PDF 1051](../../assets/dm-verified/p1051-fig04-e.svg) <br> f) 否

<a id="b56"></a>

<strong>47.</strong> 首先假设 <em>d</em><sub>1</sub><em>, d</em><sub>2</sub>, … <em>, d</em><sub><em>n</em></sub> 可图化。必须证明，把各项为 <em>d</em><sub>2</sub> −1, <em>d</em><sub>3</sub> −1，…，$d_{d_{1}+1}-1,d_{d_{1}+2},d_{d_{1}+3}$，…，<em>d</em><sub><em>n</em></sub> 的序列按非递增顺序排列后，所得序列可图化。练习 46 证明，如果原序列可图化，就存在一个以它为度序列的图，其中度为 <em>d</em><sub>1</sub> 的顶点与度分别为 <em>d</em><sub>2</sub>, <em>d</em><sub>3</sub>，…，$d_{d_{1}+1}$ 的顶点相邻。从这个图中删去度最大的顶点 (<em>d</em><sub>1</sub>)，所得到的图就具有所要求的度序列。反过来，设 <em>d</em><sub>1</sub>，<em>d</em><sub>2</sub>，…，<em>d</em><sub><em>n</em></sub> 是一个非递增序列，并且将序列 <em>d</em><sub>2</sub> − 1, <em>d</em><sub>3</sub> − 1，…，$d_{d_{1}+1}-1,d_{d_{1}+2},d_{d_{1}+3}$，…，<em>d</em><sub><em>n</em></sub> 按非递增顺序排列后，所得序列可图化。取一个以后一个序列为度序列的图，其中对 2 ≤ <em>i</em> ≤ <em>d</em><sub>1</sub> + 1，顶点 <em>v</em><sub><em>i</em></sub> 的度为 <em>d</em><sub><em>i</em></sub> − 1，对 <em>d</em><sub>1</sub> + 2 ≤ <em>i</em> ≤ <em>n</em>，顶点 <em>v</em><sub><em>i</em></sub> 的度为 <em>d</em><sub><em>i</em></sub>。添加一个新顶点（记作 <em>v</em><sub>1</sub>），并在 <em>v</em><sub>1</sub> 与各顶点 <em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>，…，$v_{d_{1}+1}$ 之间各连一条边。所得图的度序列为 <em>d</em><sub>1</sub>, <em>d</em><sub>2</sub>，…，<em>d</em><sub><em>n</em></sub>。

[原题](dm-10-2.md#b276)

<a id="b57"></a>

<strong>49.</strong> 设 <em>d</em><sub>1</sub>, <em>d</em><sub>2</sub>，…，<em>d</em><sub><em>n</em></sub> 为和是偶数的非负整数的非递增序列。按如下方式构造图。取顶点 <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>，…，<em>v</em><sub><em>n</em></sub>，对 <em>i</em> = 1, 2, … <em>, n</em>，在顶点 <em>v</em><sub><em>i</em></sub> 处放置 ⌊<em>d</em><sub><em>i</em></sub>∕2⌋ 个自环。现在对每个 <em>i</em>，顶点 <em>v</em><sub><em>i</em></sub> 的度为 <em>d</em><sub><em>i</em></sub> 或 <em>d</em><sub><em>i</em></sub> − 1。由于原序列的和为偶数，满足 deg(<em>v</em><sub><em>i</em></sub>) = <em>d</em><sub><em>i</em></sub> − 1 的顶点数是偶数。把这些顶点任意两两配对，在每对顶点之间连一条边。

[原题](dm-10-2.md#b278)

<a id="b58"></a>

<strong>51.</strong> 17

[原题](dm-10-2.md#b280)

<a id="b59"></a>

<strong>53.</strong>

[原题](dm-10-2.md#b282)

<a id="b60"></a>

![Solution · PDF 1052](../../assets/dm/p1052-fig01.svg)

<a id="b61"></a>

<strong>55.</strong> a) 对所有 <em>n</em> ≥ 1 b) 对所有 <em>n</em> ≥ 3 c) 当 <em>n</em> = 3 时 d) 对所有 <em>n</em> ≥ 0

[原题](dm-10-2.md#b288)

<a id="b62"></a>

<strong>57.</strong> 5

[原题](dm-10-2.md#b294)

<a id="b63"></a>

<strong>59.</strong>

[原题](dm-10-2.md#b298)

<a id="b64"></a>

![Solution · PDF 1052](../../assets/dm/p1052-fig02.svg)

<a id="b65"></a>

<strong>61.</strong> a) 有 <em>n</em> 个顶点而没有边的图。b) <em>K</em><sub><em>m</em></sub> 与 <em>K</em><sub><em>n</em></sub> 的不交并。c) 顶点集为 {<em>v</em><sub>1</sub>, … <em>, v</em><sub><em>n</em></sub>} 的图，除非 <em>i</em> ≡ <em>j</em> ± 1 (mod <em>n</em>)，否则 <em>v</em><sub><em>i</em></sub> 和 <em>v</em><sub><em>j</em></sub> 之间有一条边。d) 顶点用长度为 <em>n</em> 的比特串表示的图，若两个顶点对应的比特串有不止一位不同，就在这两个顶点之间连一条边。

[原题](dm-10-2.md#b302)

<a id="b66"></a>

<strong>63.</strong> <em>v</em>(<em>v</em> − 1)∕2 − <em>e</em>

[原题](dm-10-2.md#b308)

<a id="b67"></a>

<strong>65.</strong> <em>n</em>−1−<em>d</em><sub><em>n</em></sub>, <em>n</em>−1−<em>d</em><sub><em>n</em></sub><sub>−1</sub>,..., <em>n</em>−1−<em>d</em><sub>2</sub>, <em>n</em>−1−<em>d</em><sub>1</sub>

[原题](dm-10-2.md#b310)

<a id="b68"></a>

<strong>67.</strong> <em>G</em> 与 $\overline{G}$ 的并在这 <em>n</em> 个顶点的每一对之间都有一条边。因此，这个并图为 <em>K</em><sub><em>n</em></sub>。

[原题](dm-10-2.md#b312)

<a id="b69"></a>

<strong>69.</strong> 练习 7：

[原题](dm-10-2.md#b315)

<a id="b70"></a>

![Solution · PDF 1052](../../assets/dm-verified/p1052-fig03-seven.svg)

<a id="b71"></a>

下图左侧对应练习 8，右侧对应练习 9。

<a id="b72"></a>

![Solution · PDF 1052](../../assets/dm/p1052-fig04.svg)

<a id="b73"></a>

<strong>71.</strong> 有向图 <em>G</em> = (<em>V, E</em>) 与其反向图相同，当且仅当它满足如下条件：(<em>u, v</em>) ∈ <em>E</em> 当且仅当 (<em>v, u</em>) ∈ <em>E</em>。这恰好就是相应的关系具有对称性所必须满足的条件。

[原题](dm-10-2.md#b317)

<a id="b74"></a>

<strong>73.</strong>

[原题](dm-10-2.md#b319)

<a id="b75"></a>

![Solution · PDF 1052](../../assets/dm/p1052-fig05.svg)

<a id="b76"></a>

<strong>75.</strong> 可以先用 |<em>i</em> − <em>k</em>| 跳连接 <em>P</em>(<em>i, j</em>) 和 <em>P</em>(<em>k, j</em>)，再用 |<em>j</em>−<em>l</em>| 跳连接 <em>P</em>(<em>k, j</em>) 和 <em>P</em>(<em>k, l</em>)，从而连接 <em>P</em>(<em>i, j</em>) 和 <em>P</em>(<em>k, l</em>)。因此，连接 <em>P</em>(<em>i, j</em>) 和 <em>P</em>(<em>k, l</em>) 所需的总跳数不超过 |<em>i</em> − <em>k</em>| + |<em>j</em> − <em>l</em>|。这个数小于或等于 <em>m</em> + <em>m</em> = 2<em>m</em>，即为 <em>O</em>(<em>m</em>)。

[原题](dm-10-2.md#b321)

<a id="b77"></a>

## [第 10.3 节](dm-10-3.md)

<a id="b78"></a>

<strong>1.</strong>

[原题](dm-10-3.md#b106)

<a id="b79"></a>

| 顶点 | 相邻顶点 |
| --- | --- |
| <em>a</em> | <em>b, c, d</em> |
| <em>b</em> | <em>a, d</em> |
| <em>c</em> | <em>a, d</em> |
| <em>d</em> | <em>a, b, c</em> |

<a id="b80"></a>

<strong>3.</strong>

[原题](dm-10-3.md#b110)

<a id="b81"></a>

| 顶点 | 终点 |
| --- | --- |
| <em>a</em> | <em>a, b, c, d</em> |
| <em>b</em> | <em>d</em> |
| <em>c</em> | <em>a, b</em> |
| <em>d</em> | <em>b, c, d</em> |

<a id="b82"></a>

<strong>5.</strong>

[原题](dm-10-3.md#b114)

<a id="b83"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1052-eq01" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.065em 0.248em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.065em 0.248em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.248em 0.065em 0.248em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.572em 0.248em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.248em 0.065em 0.248em 0.572em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b84"></a>

<strong>7.</strong>

[原题](dm-10-3.md#b116)

<a id="b85"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1052-eq02" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b86"></a>

<strong>9.</strong>

[原题](dm-10-3.md#b118)

<a id="b87"></a>

$$
\begin{array}{ll}\textbf{a)}\enspace \begin{bmatrix}0&1&1&1\\1&0&1&1\\1&1&0&1\\1&1&1&0\end{bmatrix}&\\[-7pt]&\\\textbf{b)}\enspace \begin{bmatrix}0&1&1&1&1\\1&0&0&0&0\\1&0&0&0&0\\1&0&0&0&0\\1&0&0&0&0\end{bmatrix}&\textbf{c)}\enspace \begin{bmatrix}0&0&1&1&1\\0&0&1&1&1\\1&1&0&0&0\\1&1&0&0&0\\1&1&0&0&0\end{bmatrix}\\[-7pt]&\\\textbf{d)}\enspace \begin{bmatrix}0&1&0&1\\1&0&1&0\\0&1&0&1\\1&0&1&0\end{bmatrix}&\textbf{e)}\enspace \begin{bmatrix}0&1&0&1&1\\1&0&1&0&1\\0&1&0&1&1\\1&0&1&0&1\\1&1&1&1&0\end{bmatrix}\end{array}
$$

<a id="b88"></a>

$$
\textbf{f)}\enspace \begin{bmatrix}0&1&1&0&1&0&0&0\\1&0&0&1&0&1&0&0\\1&0&0&1&0&0&1&0\\0&1&1&0&0&0&0&1\\1&0&0&0&0&1&1&0\\0&1&0&0&1&0&0&1\\0&0&1&0&1&0&0&1\\0&0&0&1&0&1&1&0\end{bmatrix}
$$

<a id="b89"></a>

<strong>11.</strong>

[原题](dm-10-3.md#b128)

<a id="b90"></a>

![Solution · PDF 1053](../../assets/dm/p1053-fig01.svg)

<a id="b91"></a>

<strong>13.</strong>

[原题](dm-10-3.md#b133)

<a id="b92"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq02" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b93"></a>

<strong>15.</strong>

[原题](dm-10-3.md#b137)

<a id="b94"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq03" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b95"></a>

<strong>17.</strong>

[原题](dm-10-3.md#b142)

<a id="b96"></a>

![Solution · PDF 1053](../../assets/dm/p1053-fig02.svg)

<a id="b97"></a>

<strong>19.</strong>

[原题](dm-10-3.md#b147)

<a id="b98"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq04" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b99"></a>

<strong>21.</strong>

[原题](dm-10-3.md#b151)

<a id="b100"></a>

<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq05" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>2</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>2</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math>

<a id="b101"></a>

<strong>23.</strong>

[原题](dm-10-3.md#b156)

<a id="b102"></a>

![Solution · PDF 1053](../../assets/dm/p1053-fig03.svg)

<a id="b103"></a>

<strong>25.</strong> <strong>a)</strong> 3∕7 <strong>b)</strong> 5∕24 <strong>c)</strong> 19∕36

[原题](dm-10-3.md#b163)

<a id="b104"></a>

<strong>27.</strong> a) 稠密 b) 稀疏 c) 稠密 d) 稀疏 e) 稀疏 f) 稀疏

[原题](dm-10-3.md#b171)

<a id="b105"></a>

<strong>29.</strong> 是

[原题](dm-10-3.md#b183)

<a id="b106"></a>

<strong>31.</strong>

[原题](dm-10-3.md#b185)

<a id="b107"></a>

练习 13：<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq06-13" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:.96em;margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math> <br> 练习 14：<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline" data-grid="p1053-eq06-14" style="font-family:Cambria Math,STIX Two Math,math;white-space:nowrap;line-height:1;font-size:min(.96em,5.2vw);margin-inline:.08em"><mrow><mrow><mo stretchy="true" symmetric="true" form="prefix" lspace="0em" rspace="0em">[</mo><mtable style="border-spacing:0"><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>0</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr><mtr><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.065em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>0</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.572em 0.249em 0.572em"><mn>1</mn></mtd><mtd style="text-align:right;padding:0.249em 0.065em 0.249em 0.572em"><mn>1</mn></mtd></mtr></mtable><mo stretchy="true" symmetric="true" form="postfix" lspace="0em" rspace="0em">]</mo></mrow></mrow></math> <br> 练习 15：$\begin{bmatrix}1&1&1&1&0&0&0&0&0&0\\0&0&0&0&1&1&1&1&0&0\\0&1&1&0&0&1&0&0&1&0\\0&0&0&1&0&0&1&1&0&1\end{bmatrix}$

<a id="b108"></a>

<strong>33.</strong> deg(<em>v</em>) − <em>v</em> 处的自环数，deg<sup>−</sup>(<em>v</em>)

[原题](dm-10-3.md#b187)

<a id="b109"></a>

<strong>35.</strong> 若 <em>e</em> 不是自环则为 2，若 <em>e</em> 是自环则为 1

[原题](dm-10-3.md#b189)

<a id="b110"></a>

<strong>37.</strong>

[原题](dm-10-3.md#b196)

<a id="b111"></a>

$$
\textbf{a)}\enspace \begin{bmatrix}1&1&\cdots&1&0&\cdots&0\\1&0&\cdots&0&1&\cdots&0\\0&1&\cdots&0&1&\cdots&0\\\vdots&\vdots&{}&\vdots&\vdots&{}&\vdots\\0&0&\cdots&0&0&\cdots&1\\0&0&\cdots&1&0&\cdots&1\end{bmatrix}
$$

<a id="b112"></a>

<strong>b)</strong> $\begin{bmatrix}1&0&\cdots&0&1\\1&1&\cdots&0&0\\0&1&\cdots&0&0\\\vdots&\vdots&&\vdots&\vdots\\0&0&\cdots&1&0\\0&0&\cdots&1&1\end{bmatrix}$ <br> c) $\begin{bmatrix}0&0&\cdots&0&1&1&\cdots&1\\&&&&1&0&\cdots&0\\&&\mathbf B&&0&1&\cdots&0\\&&&&\vdots&\vdots&&\vdots\\&&&&0&0&\cdots&1\end{bmatrix}$ <br> 其中 <strong>B</strong> 是 (b) 的答案。<br> d) $\begin{bmatrix}1&1&\cdots&1&0&\cdots&0\\0&0&\cdots&0&1&\cdots&0\\\vdots&\vdots&&\vdots&\vdots&&\vdots\\0&0&\cdots&0&0&\cdots&1\\1&0&\cdots&0&1&\cdots&0\\0&1&\cdots&0&0&\cdots&1\\\vdots&\vdots&&\vdots&\vdots&&\vdots\\0&0&\cdots&1&0&\cdots&0\end{bmatrix}$

<a id="b113"></a>

<strong>39.</strong> 同构

[原题](dm-10-3.md#b200)

<a id="b114"></a>

<strong>41.</strong> 同构

[原题](dm-10-3.md#b204)

<a id="b115"></a>

<strong>43.</strong> 同构

[原题](dm-10-3.md#b208)

<a id="b116"></a>

<strong>45.</strong> 不同构

[原题](dm-10-3.md#b212)

<a id="b117"></a>

<strong>47.</strong> 同构

[原题](dm-10-3.md#b216)

<a id="b118"></a>

<strong>49.</strong> 通过恒等函数，<em>G</em> 与自身同构，所以同构关系具有自反性。假设 <em>G</em> 与 <em>H</em> 同构，则存在从 <em>G</em> 到 <em>H</em> 的一一对应 <em>f</em>，保持邻接关系和非邻接关系。由此可知，<em>f</em><sup>−1</sup> 是从 <em>H</em> 到 <em>G</em> 的一一对应，也保持邻接关系和非邻接关系。因此，同构关系具有对称性。若 <em>G</em> 与 <em>H</em> 同构，且 <em>H</em> 与 <em>K</em> 同构，则分别存在从 <em>G</em> 到 <em>H</em> 的一一对应 <em>f</em> 和从 <em>H</em> 到 <em>K</em> 的一一对应 <em>g</em>，它们都保持邻接关系和非邻接关系。由此可知，<em>g</em> ◦ <em>f</em> 是从 <em>G</em> 到 <em>K</em> 的一一对应，也保持邻接关系和非邻接关系。因此，同构关系具有传递性。

[原题](dm-10-3.md#b220)

<a id="b119"></a>

<strong>51.</strong> 全为零

[原题](dm-10-3.md#b222)

<a id="b120"></a>

<strong>53.</strong> 依次给顶点编号，使顶点集的划分中第一个集合的所有顶点都排在最前面。由于没有边连接这一划分中同一集合内的两个顶点，矩阵就具有所要求的形式。

[原题](dm-10-3.md#b224)

<a id="b121"></a>

<strong>55.</strong> <em>C</em><sub>5</sub>

[原题](dm-10-3.md#b230)

<a id="b122"></a>

<strong>57.</strong> 仅当 <em>n</em> = 5 时

[原题](dm-10-3.md#b232)

<a id="b123"></a>

<strong>59.</strong> 4

[原题](dm-10-3.md#b237)

<a id="b124"></a>

<strong>61.</strong> 2

[原题](dm-10-3.md#b239)

<a id="b125"></a>

<strong>63.</strong> a) 是 b) 否 c) 否

[原题](dm-10-3.md#b241)

<a id="b126"></a>

<strong>65.</strong> <em>G</em> = (<em>V</em><sub>1</sub><em>, E</em><sub>1</sub>) 与 <em>H</em> = (<em>V</em><sub>2</sub><em>, E</em><sub>2</sub>) 同构，当且仅当存在从 <em>V</em><sub>1</sub> 到 <em>V</em><sub>2</sub> 的函数 <em>f</em> 和从 <em>E</em><sub>1</sub> 到 <em>E</em><sub>2</sub> 的函数 <em>g</em>，二者都是一一对应，并且对 <em>E</em><sub>1</sub> 中的每条边 <em>e</em>，若 <em>v</em> 和 <em>w</em> 是 <em>e</em> 的端点，则 <em>g</em>(<em>e</em>) 的端点为 <em>f</em> (<em>v</em>) 和 <em>f</em> (<em>w</em>)。

[原题](dm-10-3.md#b248)

<a id="b127"></a>

<strong>67.</strong> 是

[原题](dm-10-3.md#b251)

<a id="b128"></a>

<strong>69.</strong> 是

[原题](dm-10-3.md#b255)

<a id="b129"></a>

<strong>71.</strong> 若 <em>f</em> 是从有向图 <em>G</em> 到有向图 <em>H</em> 的同构映射，则 <em>f</em> 也是从 <em>G</em><sup><em>conv</em></sup> 到 <em>H</em><sup><em>conv</em></sup> 的同构映射。要说明这一点，只需注意，(<em>u, v</em>) 是 <em>G</em><sup><em>conv</em></sup> 的边当且仅当 (<em>v, u</em>) 是 <em>G</em> 的边，这又当且仅当 (<em>f</em> (<em>v</em>)<em>, f</em> (<em>u</em>)) 是 <em>H</em> 的边，进而当且仅当 (<em>f</em> (<em>u</em>)<em>, f</em> (<em>v</em>)) 是 <em>H</em><sup><em>conv</em></sup> 的边。

[原题](dm-10-3.md#b259)

<a id="b130"></a>

<strong>73.</strong> 有许多种答案，例如 <em>C</em><sub>6</sub> 和 <em>C</em><sub>3</sub> ∪ <em>C</em><sub>3</sub>。

[原题](dm-10-3.md#b261)

<a id="b131"></a>

<strong>75.</strong> 乘积为 \[<em>a</em><sub><em>ij</em></sub>\]，其中当 <em>i</em> ≠ <em>j</em> 时，<em>a</em><sub><em>ij</em></sub> 是从 <em>v</em><sub><em>i</em></sub> 到 <em>v</em><sub><em>j</em></sub> 的边数，<em>a</em><sub><em>ii</em></sub> 是与 <em>v</em><sub><em>i</em></sub> 关联的边数。

[原题](dm-10-3.md#b266)

<a id="b132"></a>

<strong>77.</strong> 练习 45 中的两个图就是一对魔鬼图。

[原题](dm-10-3.md#b272)

<a id="b133"></a>

## [第 10.4 节](dm-10-4.md)

<a id="b134"></a>

<strong>1.</strong> a) 长为 4 的路径，既不是回路，也不是简单路径 b) 不是路径 c) 不是路径 d) 长为 5 的简单回路

[原题](dm-10-4.md#b117)

<a id="b135"></a>

<strong>3.</strong> 否

[原题](dm-10-4.md#b130)

<a id="b136"></a>

<strong>5.</strong> 否

[原题](dm-10-4.md#b134)

<a id="b137"></a>

<strong>7.</strong> 满足下述性质的极大人群，其中任意两人之间都能找到一串相识的人，将两人联系起来

[原题](dm-10-4.md#b137)

<a id="b138"></a>

<strong>9.</strong> 若某人的埃尔德什数为 <em>n</em>，则合作图中有一条从此人到埃尔德什的长为 <em>n</em> 的路径，所以由定义可知，此人与埃尔德什属于同一个连通分量。若某人与埃尔德什属于同一个连通分量，则有从此人到埃尔德什的路径，其中最短的路径的长度就是此人的埃尔德什数。

[原题](dm-10-4.md#b139)

<a id="b139"></a>

<strong>11.</strong> a) 弱连通 b) 弱连通 c) 既不强连通也不弱连通

[原题](dm-10-4.md#b141)

<a id="b140"></a>

<strong>13.</strong> 任意两个不同号码之间都存在从一个到另一个及反向的有向路径的极大电话号码集合

[原题](dm-10-4.md#b150)

<a id="b141"></a>

<strong>15.</strong> <strong>a)</strong> {<em>a, b, f</em> }, {<em>c, d, e</em>} <strong>b)</strong> {<em>a, b, c, d, e, h</em>}, {<em>f</em> }, {<em>g</em>} <strong>c)</strong> {<em>a, b, d, e, f, g, h, i</em>}, {<em>c</em>}

[原题](dm-10-4.md#b153)

<a id="b142"></a>

<strong>17.</strong> 假设 <em>u</em> 和 <em>v</em> 所在的强连通分量有交集，设顶点 <em>w</em> 同时属于这两个分量。设 <em>x</em> 是 <em>u</em> 所在强连通分量中的一个顶点。那么 <em>x</em> 也属于 <em>v</em> 所在的强连通分量，因为有一条从 <em>x</em> 到 <em>v</em> 的路径（即先走从 <em>x</em> 到 <em>u</em> 的路径，再走从 <em>u</em> 到 <em>w</em> 的路径，最后走从 <em>w</em> 到 <em>v</em> 的路径），反过来也有路径。因此，<em>x</em> 属于 <em>v</em> 所在的强连通分量。这说明 <em>u</em> 所在的强连通分量是 <em>v</em> 所在的强连通分量的子图，由对称性可知两者相等。

[原题](dm-10-4.md#b157)

<a id="b143"></a>

<strong>19.</strong> <strong>a)</strong> 2 <strong>b)</strong> 7 <strong>c)</strong> 20 <strong>d)</strong> 61

[原题](dm-10-4.md#b159)

<a id="b144"></a>

<strong>21.</strong> 不同构（<em>G</em> 中有三角形，<em>H</em> 中没有）

[原题](dm-10-4.md#b166)

<a id="b145"></a>

<strong>23.</strong> 同构（路径 <em>u</em><sub>1</sub><em>, u</em><sub>2</sub><em>, u</em><sub>7</sub><em>, u</em><sub>6</sub><em>, u</em><sub>5</sub><em>, u</em><sub>4</sub><em>, u</em><sub>3</sub><em>, u</em><sub>8</sub><em>, u</em><sub>1</sub> 对应于路径 <em>v</em><sub>1</sub><em>, v</em><sub>2</sub><em>, v</em><sub>3</sub><em>, v</em><sub>4</sub><em>, v</em><sub>5</sub><em>, v</em><sub>8</sub><em>, v</em><sub>7</sub><em>, v</em><sub>6</sub><em>, v</em><sub>1</sub>）

[原题](dm-10-4.md#b170)

<a id="b146"></a>

<strong>25.</strong> <strong>a)</strong> 3 <strong>b)</strong> 0 <strong>c)</strong> 27 <strong>d)</strong> 0

[原题](dm-10-4.md#b173)

<a id="b147"></a>

<strong>27.</strong> <strong>a)</strong> 1 <strong>b)</strong> 0 <strong>c)</strong> 2 <strong>d)</strong> 1 <strong>e)</strong> 5 <strong>f)</strong> 3

[原题](dm-10-4.md#b181)

<a id="b148"></a>

<strong>29.</strong> 由定义可知 <em>R</em> 具有自反性。假设 (<em>u, v</em>) ∈ <em>R</em>，则有一条从 <em>u</em> 到 <em>v</em> 的路径。于是 (<em>v, u</em>) ∈ <em>R</em>，因为有一条从 <em>v</em> 到 <em>u</em> 的路径，即把从 <em>u</em> 到 <em>v</em> 的路径反向走一遍。假设 (<em>u, v</em>) ∈ <em>R</em> 且 (<em>v, w</em>) ∈ <em>R</em>，则有从 <em>u</em> 到 <em>v</em> 和从 <em>v</em> 到 <em>w</em> 的路径。把这两条路径接起来，便得到一条从 <em>u</em> 到 <em>w</em> 的路径。因此 (<em>u, w</em>) ∈ <em>R</em>。由此可知 <em>R</em> 具有传递性。

[原题](dm-10-4.md#b189)

<a id="b149"></a>

<strong>31.</strong> <em>c</em>

[原题](dm-10-4.md#b192)

<a id="b150"></a>

<strong>33.</strong> <em>b, c, e, i</em>

[原题](dm-10-4.md#b196)

<a id="b151"></a>

<strong>35.</strong> 一个悬挂顶点显然不是割点。所以，如果一条割边的某个端点是割点，它就不是悬挂顶点。删去一条割边后，所得图的连通分量比原图多。如果一条割边的某个端点不是悬挂顶点，那么删去这条割边后，该端点所在的连通分量中不止这一个顶点。因此，删去该顶点及与它关联的所有边（包括原来的割边）后，所得图的连通分量比原图多。所以，割边的端点只要不是悬挂顶点，就是割点。

[原题](dm-10-4.md#b199)

<a id="b152"></a>

<strong>37.</strong> 假设存在一个连通图 <em>G</em>，至多只有一个顶点不是割点。把顶点 <em>u</em> 和 <em>v</em> 之间的距离记为 <em>d</em>(<em>u, v</em>)，定义为 <em>G</em> 中 <em>u</em> 和 <em>v</em> 之间最短路径的长度。选取 <em>G</em> 中使 <em>d</em>(<em>s, t</em>) 达到最大值的顶点 <em>s</em> 和 <em>t</em>。<em>s</em> 和 <em>t</em> 中至少有一个是割点，不失一般性，假设 <em>s</em> 是割点。从 <em>G</em> 中删去 <em>s</em> 以及与 <em>s</em> 关联的所有边，设 <em>w</em> 属于所得图中不包含 <em>t</em> 的一个连通分量。因为从 <em>w</em> 到 <em>t</em> 的每条路径都经过 <em>s</em>，所以 <em>d</em>(<em>w, t</em>) <em>&gt; d</em>(<em>s, t</em>)，矛盾。

[原题](dm-10-4.md#b201)

<a id="b153"></a>

<strong>39.</strong> a) 丹佛–芝加哥，波士顿–纽约 b) 西雅图–波特兰，波特兰–旧金山，盐湖城–丹佛，纽约–波士顿，波士顿–伯灵顿，波士顿–班戈

[原题](dm-10-4.md#b203)

<a id="b154"></a>

<strong>41.</strong> 合起来能（直接或间接地）影响所有人的一个极小人员集合，{黛博拉}

[原题](dm-10-4.md#b210)

<a id="b155"></a>

<strong>43.</strong> 一条边不可能连接不同连通分量中的两个顶点。由于有 <em>n</em><sub><em>i</em></sub> 个顶点的连通分量中至多有 <em>C</em>(<em>n</em><sub><em>i</em></sub>, 2) 条边，所以整个图中至多有 $\sum^{k}_{i=1}C(n_{i},2)$ 条边。

[原题](dm-10-4.md#b212)

<a id="b156"></a>

<strong>45.</strong> 假设 <em>G</em> 不连通。则对某个 <em>k</em>, 1 ≤ <em>k</em> ≤ <em>n</em> − 1，它有一个包含 <em>k</em> 个顶点的连通分量。<em>G</em> 的边数至多为 <em>C</em>(<em>k,</em> 2) + <em>C</em>(<em>n</em> − <em>k,</em> 2) = \[<em>k</em>(<em>k</em> − 1) + (<em>n</em> − <em>k</em>)(<em>n</em> − <em>k</em> − 1)\]∕2 = <em>k</em><sup>2</sup> − <em>nk</em> + (<em>n</em><sup>2</sup> − <em>n</em>)∕2。这个关于 <em>f</em> 的二次函数在 <em>k</em> = <em>n</em>∕2 时取最小值，在 <em>k</em> = 1 或 <em>k</em> = <em>n</em> − 1 时取最大值。因此，若 <em>G</em> 不连通，其边数就不超过该函数在 1 和 <em>n</em> − 1 处的值，即 (<em>n</em> − 1)(<em>n</em> − 2)∕2。

[原题](dm-10-4.md#b217)

<a id="b157"></a>

<strong>47.</strong> <strong>a)</strong> 1 <strong>b)</strong> 2 <strong>c)</strong> 6 <strong>d)</strong> 21

[原题](dm-10-4.md#b219)

<a id="b158"></a>

<strong>49.</strong> a) 从一个环中删去一条边后剩下一条路径，仍然连通。b) 从轮图的环上删去一条边，环上剩余的部分仍然连通，中心顶点也仍与它相连。删去一条辐条，环保持完整，中心顶点也仍与它相连。c) 从二部划分的两部分中各任取两个顶点，这四个顶点由一个 4 元环连接。删去一条边不会使它们失去连通性。d) 删去连接 (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 0<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … <em>, b</em><sub><em>n</em></sub>) 和 (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 1<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … <em>, b</em><sub><em>n</em></sub>) 的边不会使图不连通，因为当 <em>n &lt;</em> 2 且 <em>b</em><sub><em>n</em></sub> = 0 时，这两个顶点仍可通过路径 (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 0<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … , 0)，(<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 0<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … , 1), (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 1，<em>b</em><sub><em>i</em></sub><sub>+1</sub>, … , 1), (<em>b</em><sub>1</sub><em>, b</em><sub>2</sub>, … <em>, b</em><sub><em>i</em></sub><sub>−1</sub>, 1<em>, b</em><sub><em>i</em></sub><sub>+1</sub>, … , 0) 相连，其他三种情形也类似。

[原题](dm-10-4.md#b229)

<a id="b159"></a>

<strong>51.</strong> 如果 <em>G</em> 是完全图，那么逐个删去顶点，每一步剩下的仍是完全图，所以始终不会得到不连通图。反过来，若 <em>G</em> 中缺少边 <em>uv</em>，则删去除 <em>u</em> 和 <em>v</em> 以外的所有顶点，就得到一个不连通图。

[原题](dm-10-4.md#b232)

<a id="b160"></a>

<strong>53.</strong> 两者都等于 min(<em>m, n</em>)。

[原题](dm-10-4.md#b236)

<a id="b161"></a>

<strong>55.</strong> 设 <em>G</em> 是有 <em>n</em> 个顶点的图，则 𝜅(<em>G</em>) ≤ <em>n</em> − 1。设 <em>C</em> 为一个最小边割，删去它后，<em>G</em> 的顶点集的一个非空真子集 <em>S</em> 与其补集 <em>S</em><sup>′</sup> = <em>V</em> − <em>S</em> 不再连通。若对每个 <em>x</em> ∈ <em>S</em> 和 <em>y</em> ∈ <em>S</em><sup>′</sup>，<em>xy</em> 都是 <em>G</em> 的边，则 <em>C</em> 的大小为 |<em>S</em>||<em>S</em><sup>′</sup>|，至少为 <em>n</em> − 1，所以 𝜅(<em>G</em>) ≤ 𝜆(<em>G</em>)。否则，取两个不相邻的顶点 <em>x</em> ∈ <em>S</em> 和 <em>y</em> ∈ <em>S</em><sup>′</sup>。令 <em>T</em> 由 <em>x</em> 在 <em>S</em><sup>′</sup> 中的所有邻点以及 <em>S</em> − {<em>x</em>} 中在 <em>S</em><sup>′</sup> 内有邻点的所有顶点组成。则 <em>T</em> 是一个点割，因为它把 <em>x</em> 和 <em>y</em> 分开。现在考虑从 <em>x</em> 到 <em>T</em> ∩ <em>S</em><sup>′</sup> 的所有边，再从 <em>T</em> ∩ <em>S</em> 中的每个顶点到 <em>S</em><sup>′</sup> 各取一条边。这样就得到了 <em>C</em> 中 |<em>T</em>| 条不同的边，所以 𝜆(<em>G</em>) = |<em>C</em>| ≥ |<em>T</em>| ≥ 𝜅(<em>G</em>)。

[原题](dm-10-4.md#b238)

<a id="b162"></a>

<strong>57.</strong> 2

[原题](dm-10-4.md#b240)

<a id="b163"></a>

<strong>59.</strong> 设简单路径 <em>P</em><sub>1</sub> 和 <em>P</em><sub>2</sub> 分别为 <em>u</em> = <em>x</em><sub>0</sub><em>, x</em><sub>1</sub>, … <em>, x</em><sub><em>n</em></sub> = <em>v</em> 和 <em>u</em> = <em>y</em><sub>0</sub><em>, y</em><sub>1</sub>, … <em>, y</em><sub><em>m</em></sub> = <em>v</em>。两条路径由同一个顶点出发。由于它们所含的边集不同，最终一定会分岔。如果直到一条路径结束才分岔，那么另一条路径的剩余部分就是一条从 <em>v</em> 到 <em>v</em> 的简单回路。否则，可以假设 <em>x</em><sub>0</sub> = <em>y</em><sub>0</sub>, <em>x</em><sub>1</sub> = <em>y</em><sub>1</sub>，…，<em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>i</em></sub>，但 <em>x</em><sub><em>i</em></sub><sub>+1</sub> ≠ <em>y</em><sub><em>i</em></sub><sub>+1</sub>。为了构造简单回路，沿着路径 <em>y</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub><sub>+1</sub>, <em>y</em><sub><em>i</em></sub><sub>+2</sub> 这样一直走下去，直到第一次重新遇到 <em>P</em><sub>1</sub> 上的顶点为止（最早可能是 <em>y</em><sub><em>i</em></sub><sub>+1</sub>，最迟不会晚于 <em>y</em><sub><em>m</em></sub>）。一旦回到 <em>P</em><sub>1</sub> 上，就沿这条路径按需要向前或向后走，回到 <em>x</em><sub><em>i</em></sub>。由于 <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>i</em></sub>，这样当然构成一条回路。这必是一条简单回路，因为各 <em>x</em><sub><em>k</em></sub> 之间或各 <em>y</em><sub><em>l</em></sub> 之间的边都不会重复（根据假设，<em>P</em><sub>1</sub> 和 <em>P</em><sub>2</sub> 都是简单路径），而且各 <em>x</em><sub><em>k</em></sub> 之间的边也不可能等于我们用过的各 <em>y</em><sub><em>l</em></sub> 之间的某条边，因为一遇到 <em>P</em><sub>1</sub> 就离开 <em>P</em><sub>2</sub> 转而沿 <em>P</em><sub>1</sub> 行进。

[原题](dm-10-4.md#b242)

<a id="b164"></a>

<strong>61.</strong> 图 <em>G</em> 连通当且仅当 <strong>A</strong> + <strong>A</strong><sup>2</sup> + <strong>A</strong><sup>3</sup> + ⋯ + <strong>A</strong><sup><em>n</em></sup><sup>−1</sup> 的每个非对角元都为正，其中 <strong>A</strong> 是 <em>G</em> 的邻接矩阵。

[原题](dm-10-4.md#b244)

<a id="b165"></a>

<strong>63.</strong> 若图为二分图，设其两部分为 <em>A</em> 和 <em>B</em>，则每条路径上的顶点必定交替地落在 <em>A</em> 和 <em>B</em> 中。因此，假如一条路径从 <em>A</em> 中的顶点出发，那么走奇数步将到达 <em>B</em> 中的顶点，走偶数步将到达 <em>A</em> 中的顶点。由于回路的终点与起点相同，其长度必为偶数。反过来，假设所有回路的长度都为偶数，必须证明该图是二分图。可以假设图是连通的，因为若图不连通，只要逐个处理其连通分量即可。设 <em>v</em> 是图的一个顶点，令 <em>A</em> 为从 <em>v</em> 出发沿奇数长度的路径可达的所有顶点构成的集合，令 <em>B</em> 为从 <em>v</em> 出发沿偶数长度的路径可达的所有顶点构成的集合。由于该分量连通，每个顶点都属于 <em>A</em> 或 <em>B</em>。没有顶点能同时属于 <em>A</em> 和 <em>B</em>，否则，从 <em>v</em> 出发沿奇数长度的路径到达该顶点，再沿偶数长度的路径从该顶点回到 <em>v</em>，就会得到一个奇数长度的回路，与假设矛盾。这样便把顶点集划分成了两个集合。为了证明每条边的端点分属不同的部分，设 <em>xy</em> 是一条边，其中 <em>x</em> ∈ <em>A</em>。 那么，在从 <em>v</em> 到 <em>x</em> 的奇数长度的路径后面接上 <em>xy</em>，就得到一条从 <em>v</em> 到 <em>y</em> 的偶数长度的路径，所以 <em>y</em> ∈ <em>B</em>。（若 <em>x</em> ∈ <em>B</em>，同理。）

[原题](dm-10-4.md#b246)

<a id="b166"></a>

<strong>65.</strong> (<em>H</em><sub>1</sub><em>W</em><sub>1</sub><em>H</em><sub>2</sub><em>W</em><sub>2</sub>⟨船⟩, ∅) → (<em>H</em><sub>2</sub><em>W</em><sub>2</sub><em>, H</em><sub>1</sub><em>W</em><sub>1</sub>⟨船⟩) → (<em>H</em><sub>1</sub><em>H</em><sub>2</sub><em>W</em><sub>2</sub>⟨船⟩<em>, W</em><sub>1</sub>) → (<em>W</em><sub>2</sub><em>, H</em><sub>1</sub><em>W</em><sub>1</sub><em>H</em><sub>2</sub>⟨船⟩) → (<em>H</em><sub>2</sub><em>W</em><sub>2</sub>⟨船⟩<em>, H</em><sub>1</sub><em>W</em><sub>1</sub>) → (∅<em>, H</em><sub>1</sub><em>W</em><sub>1</sub><em>H</em><sub>2</sub><em>W</em><sub>2</sub>⟨船⟩)

[原题](dm-10-4.md#b253)

<a id="b167"></a>

## [第 10.5 节](dm-10-5.md)

<a id="b168"></a>

<strong>1.</strong> 既没有欧拉回路，也没有欧拉路径

[原题](dm-10-5.md#b115)

<a id="b169"></a>

<strong>3.</strong> 没有欧拉回路。一条欧拉路径为 <em>a, e, c, e, b, e, d, b, a, c, d</em>

[原题](dm-10-5.md#b119)

<a id="b170"></a>

<strong>5.</strong> <em>a, b, c, d, c, e, d, b, e, a, e, a</em>

[原题](dm-10-5.md#b123)

<a id="b171"></a>

<strong>7.</strong> <em>a, i, h, g, d, e, f, g, c, e, h, d</em><em>,</em> <em>c, a, b, i, c, b, h, a</em>

[原题](dm-10-5.md#b127)

<a id="b172"></a>

<strong>9.</strong> 不能，<em>A</em> 的度仍为奇数。

[原题](dm-10-5.md#b131)

<a id="b173"></a>

<strong>11.</strong> 当以顶点表示交叉路口、以边表示街道的图中存在欧拉路径时

[原题](dm-10-5.md#b134)

<a id="b174"></a>

<strong>13.</strong> 是

[原题](dm-10-5.md#b137)

<a id="b175"></a>

<strong>15.</strong> 否

[原题](dm-10-5.md#b141)

<a id="b176"></a>

<strong>17.</strong> 若存在欧拉路径，那么沿这条路径行进时，除起点和终点外，每个顶点的入度和出度必定相等，因为每当沿一条边到达某个顶点时，都会沿另一条边离开它。起点的出度必须比入度大 1，因为开始时用了一条从该顶点出发的边，此后每次再经过它时，都会用一条进入它的边和一条离开它的边。类似地，终点的入度必须比出度大 1。由于去掉欧拉路径上的方向后，底层无向图中任意两个顶点之间都有路径，所以原图弱连通。反过来，假设图满足所述的度数条件。如果从出度不足的顶点向入度不足的顶点再添加一条边，那么图中每个顶点的入度和出度都相等。由于图仍然弱连通，根据练习 16，新图有欧拉回路。现在删去新增的边，即可得到欧拉路径。

[原题](dm-10-5.md#b144)

<a id="b177"></a>

<strong>19.</strong> 既没有欧拉回路，也没有欧拉路径

[原题](dm-10-5.md#b148)

<a id="b178"></a>

<strong>21.</strong> 没有欧拉回路。一条欧拉路径为 <em>a, d, e, d, b, a, e, c, e, b, c, b, e</em>

[原题](dm-10-5.md#b152)

<a id="b179"></a>

<strong>23.</strong> 既没有欧拉回路，也没有欧拉路径

[原题](dm-10-5.md#b156)

<a id="b180"></a>

<strong>25.</strong> 采用与算法 1 相同的步骤，注意要沿边的方向行进。

[原题](dm-10-5.md#b159)

<a id="b181"></a>

<strong>27.</strong> a) <em>n</em> = 2 b) 无 c) 无 d) <em>n</em> = 1

[原题](dm-10-5.md#b165)

<a id="b182"></a>

<strong>29.</strong> 练习 1：1 次。练习 2–7：0 次

[原题](dm-10-5.md#b169)

<a id="b183"></a>

<strong>31.</strong> <em>a, b, c, d, e, a</em> 是一条哈密顿回路。

[原题](dm-10-5.md#b173)

<a id="b184"></a>

<strong>33.</strong> 不存在哈密顿回路，因为假想的回路一旦到达 <em>e</em>，便无路可走。

[原题](dm-10-5.md#b177)

<a id="b185"></a>

<strong>35.</strong> 不存在哈密顿回路，因为图中的每条边都与一个度为 2 的顶点关联，因而都必须包含在回路中。

[原题](dm-10-5.md#b181)

<a id="b186"></a>

<strong>37.</strong> <em>a, b</em>，<em>c, f, d, e</em> 是一条哈密顿路径。

[原题](dm-10-5.md#b185)

<a id="b187"></a>

<strong>39.</strong> <em>f, e, d, a, b, c</em> 是一条哈密顿路径。

[原题](dm-10-5.md#b187)

<a id="b188"></a>

<strong>41.</strong> 不存在哈密顿路径。度为 2 的顶点有 8 个，其中只有两个能作为路径的端点。对于另外 6 个顶点，与每个顶点关联的两条边都必须在路径中。不难看出，若有哈密顿路径，则内侧角上的顶点中必须恰有一个是路径的端点，而这是不可能的。

[原题](dm-10-5.md#b189)

<a id="b189"></a>

<strong>43.</strong> <em>a, b, c, f, i, h</em>，<em>g, d, e</em> 是一条哈密顿路径。

[原题](dm-10-5.md#b191)

<a id="b190"></a>

<strong>45.</strong> <em>m</em> = <em>n</em> ≥ 2

[原题](dm-10-5.md#b193)

<a id="b191"></a>

<strong>47.</strong> a) (i) 否，(ii) 否，(iii) 是 b) (i) 否，(ii) 否，(iii) 是 c) (i) 是，(ii) 是，(iii) 是 d) (i) 是，(ii) 是，(iii) 是

[原题](dm-10-5.md#b196)

<a id="b192"></a>

<strong>49.</strong> 当 <em>n</em> = 1 时，结论显然成立，编码为 0, 1。假设已有一个 <em>n</em> 阶格雷码。设 <em>c</em><sub>1</sub>, … <em>, c</em><sub><em>k</em></sub><em>, k</em> = 2<sup><em>n</em></sup> 为这样的一个码。则 0<em>c</em><sub>1</sub>, … , 0<em>c</em><sub><em>k</em></sub>, 1<em>c</em><sub><em>k</em></sub>, … , 1<em>c</em><sub>1</sub> 是一个 <em>n</em> + 1 阶格雷码。

[原题](dm-10-5.md#b199)

<a id="b193"></a>

<strong>51.</strong>

[原题](dm-10-5.md#b202)

<a id="b194"></a>

```
procedure Fleury(G = (V, E): connected multigraph
  with the degrees of all vertices even, V = {v₁, … , v_{n}})
v := v₁
circuit := v
H := G
 while H has edges
   e := first edge with endpoint v in H (with respect to
   listing of V) such that e is not a cut edge of H, if
   one exists, and simply the first edge in H with
   endpoint v otherwise
   w := other endpoint of e
   circuit := circuit with e, w added
   v := w
   H := H − e
 return circuit {circuit is an Euler circuit}
```

<a id="b195"></a>

<strong>53.</strong> 若 <em>G</em> 有欧拉回路，则它也有欧拉路径。否则，在两个奇数度顶点之间添加一条边，再应用该算法求出一条欧拉回路，然后删去新加的边。

[原题](dm-10-5.md#b204)

<a id="b196"></a>

<strong>55.</strong> 设 <em>G</em> = (<em>V, E</em>) 是二分图，<em>V</em> = <em>V</em><sub>1</sub> ∪ <em>V</em><sub>2</sub>，其中 <em>V</em><sub>1</sub> ∩ <em>V</em><sub>2</sub> = ∅，且没有边连接 <em>V</em><sub>1</sub> 中的顶点和 <em>V</em><sub>2</sub> 中的顶点。假设 <em>G</em> 有哈密顿回路。这样的回路必具有形式 <em>a</em><sub>1</sub><em>, b</em><sub>1</sub><em>, a</em><sub>2</sub><em>, b</em><sub>2</sub>, … <em>, a</em><sub><em>k</em></sub><em>, b</em><sub><em>k</em></sub><em>, a</em><sub>1</sub>，其中对 <em>i</em> = 1, 2, … <em>, k</em> 都有 <em>a</em><sub><em>i</em></sub> ∈ <em>V</em><sub>1</sub> 且 <em>b</em><sub><em>i</em></sub> ∈ <em>V</em><sub>2</sub>。由于哈密顿回路除起点兼终点 <em>v</em><sub>1</sub> 外，恰好经过每个顶点一次，故图中的顶点数为 2<em>k</em>，是偶数。因此，顶点数为奇数的二分图不可能有哈密顿回路。

> 校注　第 10.5 节第 55 题把二分图的条件写反了。每条边都连接 V₁ 中的一个顶点和 V₂ 中的一个顶点，因而回路上的顶点交替属于这两个集合。回路首尾重复的顶点按所列序列应为 a₁，原页写作 v₁。

[原题](dm-10-5.md#b206)

<a id="b197"></a>

<strong>57.</strong>

[原题](dm-10-5.md#b211)

<a id="b198"></a>

![Solution · PDF 1056](../../assets/dm/p1056-fig01.svg)

<a id="b199"></a>

<strong>59.</strong> 将 3 × 4 棋盘上的方格编号如下：

[原题](dm-10-5.md#b214)

<a id="b200"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 1 | 2 | 3 | 4 |
| 5 | 6 | 7 | 8 |
| 9 | 10 | 11 | 12 |

<a id="b201"></a>

按 8, 10, 1, 7, 9, 2, 11, 5, 3, 12, 6, 4 的顺序走，即可完成马的周游。

<a id="b202"></a>

<strong>61.</strong> 将 4 × 4 棋盘上的方格编号如下：

[原题](dm-10-5.md#b216)

<a id="b203"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 1 | 2 | 3 | 4 |
| 5 | 6 | 7 | 8 |
| 9 | 10 | 11 | 12 |
| 13 | 14 | 15 | 16 |

<a id="b204"></a>

从四个角上的任一方格出发，都只有两种走法。如果把边 1–10、1–7、16–10 和 16–7 全部选入，就会过早形成回路，所以至少要舍去其中一条边。不失一般性，假设路径开始的几步是 1–10、10–16、16–7。现在，从方格 3 只能走到方格 5、10 和 12，而方格 10 已经与两条边关联。因此，哈密顿回路必须包含 3–5 和 3–12。同理，回路也必须包含边 8–2 和 8–15。现在，从方格 9 只能走到方格 2、7 和 15。如果方格 9 到方格 2 和 15 的两条边都选入，就会过早形成回路。因此，回路必须包含边 9–7，这样方格 7 所需的边就齐了。但此时方格 14 只能与方格 5 和 12 相连，又过早形成了回路（5–14–12–3–5）。这一矛盾表明，4 × 4 棋盘上不存在马的周游路线。

<a id="b205"></a>

<strong>63.</strong> 因为 <em>m</em>×<em>n</em> 棋盘上共有 <em>mn</em> 个方格，所以若 <em>m</em> 和 <em>n</em> 都是奇数，方格数也是奇数。由练习 62 可知相应的图是二分图，再由练习 55 可知它没有哈密顿回路。因此，不存在马的闭合周游路线。

[原题](dm-10-5.md#b218)

<a id="b206"></a>

<strong>65.</strong> a) 若 <em>G</em> 没有哈密顿回路，就逐条添加缺少的边，同时保持所得图没有哈密顿回路，直到无法继续为止。这个过程不可能无限进行下去，因为一旦把所有缺少的边都补上，所得的完全图就有哈密顿回路。当这个过程停止时，就得到了具有所需性质的图 <em>H</em>（它必定不是完全图）。b) 给 <em>H</em> 再添加一条边。这样就产生了一条经过新加边的哈密顿回路。从这条回路中去掉新加的边，所得路径就是 <em>H</em> 中的一条哈密顿路径。c) 显然，<em>v</em><sub>1</sub> 和 <em>v</em><sub><em>n</em></sub> 在 <em>H</em> 中不相邻，因为 <em>H</em> 没有哈密顿回路。因此，它们在 <em>G</em> 中也不相邻。但根据假设，<em>G</em> 中不相邻的两个顶点的度数之和至少为 <em>n</em>。此不等式可改写成 <em>n</em> − deg(<em>v</em><sub><em>n</em></sub>) ≤ deg(<em>v</em><sub>1</sub>)。而 <em>n</em> − deg(<em>v</em><sub><em>n</em></sub>) 正是不与 <em>v</em><sub><em>n</em></sub> 相邻的顶点数。d) 由于哈密顿路径中 <em>v</em><sub><em>n</em></sub> 之后没有顶点，所以 <em>v</em><sub><em>n</em></sub> 不在 <em>S</em> 中。与 <em>v</em><sub>1</sub> 相邻的 deg(<em>v</em><sub>1</sub>) 个顶点各对应 <em>S</em> 中的一个元素，所以 <em>S</em> 含有 deg(<em>v</em><sub>1</sub>) 个顶点。e) 由 (c) 可知，除 <em>v</em><sub><em>n</em></sub> 外，不与 <em>v</em><sub><em>n</em></sub> 相邻的顶点至多有 deg(<em>v</em><sub>1</sub>)−1 个。由 (d) 可知，<em>S</em> 中有 deg(<em>v</em><sub>1</sub>) 个顶点，其中没有一个是 <em>v</em><sub><em>n</em></sub>。因此，<em>S</em> 中至少有一个顶点与 <em>v</em><sub><em>n</em></sub> 相邻。 根据定义，若 <em>v</em><sub><em>k</em></sub> 是这个顶点，则 <em>H</em> 包含边 <em>v</em><sub><em>k</em></sub><em>v</em><sub><em>n</em></sub> 和 <em>v</em><sub>1</sub><em>v</em><sub><em>k</em></sub><sub>+1</sub>，其中 1 <em>&lt; k &lt; n</em> − 1。f) 此时 <em>v</em><sub>1</sub><em>, v</em><sub>2</sub>, … <em>, v</em><sub><em>k</em></sub><sub>−1</sub><em>, v</em><sub><em>k</em></sub><em>, v</em><sub><em>n</em></sub><em>, v</em><sub><em>n</em></sub><sub>−1</sub>, … <em>, v</em><sub><em>k</em></sub><sub>+1</sub><em>, v</em><sub>1</sub> 是 <em>H</em> 中的一条哈密顿回路，这与 <em>H</em> 的构造方式矛盾。因此，最初假设 <em>G</em> 没有哈密顿回路是错误的，反证完毕。

[原题](dm-10-5.md#b220)

<a id="b207"></a>

<strong>67.</strong> 假设存在哈密顿回路 <em>H</em>。先假设边 <em>aj</em> ∉ <em>H</em>。则边 <em>ab</em>, <em>ai</em>, <em>jk</em> 和 <em>jl</em> 都必须在 <em>H</em> 中，这意味着 <em>kl</em> ∉ <em>H</em>，进而 <em>gk</em> 和 <em>dl</em> 都在 <em>H</em> 中。若 <em>ch</em> 不在 <em>H</em> 中，则 <em>bc</em>, <em>cd</em>, <em>gh</em> 和 <em>hi</em> 都必须在 <em>H</em> 中，这样就形成了一条未经过所有顶点的回路。因此，<em>ch</em> ∈ <em>H</em>。若 <em>bc</em> 和 <em>cd</em> 都在 <em>H</em> 中，或 <em>gh</em> 和 <em>hi</em> 都在 <em>H</em> 中，就会过早形成回路。因此，由对称性，不失一般性地假设 <em>cd</em> ∈ <em>H</em> 且 <em>hi</em> ∈ <em>H</em>，另两条边均不在回路中。于是必有 <em>bf</em> ∈ <em>H</em> 且 <em>fg</em> ∈ <em>H</em>，这就形成了一条未经过顶点 <em>e</em> 的回路。回到开始的假设，现在知道 <em>aj</em> ∈ <em>H</em>。由于该图具有 120<sup>◦</sup> 旋转对称性，可知 <em>dl</em> 和 <em>gk</em> 也在 <em>H</em> 中。此时显然不可能把 <em>i</em>, <em>j</em> 和 <em>k</em> 这三个顶点全都包含在哈密顿回路中，反证完毕。

[原题](dm-10-5.md#b233)

<a id="b208"></a>

## [第 10.6 节](dm-10-6.md)

<a id="b209"></a>

<strong>1.</strong> a) 顶点表示车站，边连接相邻车站，权表示相邻车站之间的行驶时间。b) 与 (a) 相同，但权表示相邻车站之间的距离。c) 与 (a) 相同，但权表示车站之间的票价。

[原题](dm-10-6.md#b65)

<a id="b210"></a>

<strong>3.</strong> 16

[原题](dm-10-6.md#b72)

<a id="b211"></a>

<strong>5.</strong> 练习 2：<em>a, b, e, d, z</em>。练习 3：<em>a, c</em>，<em>d, e, g, z</em>。练习 4：<em>a, b, e, h, l, m, p, s, z</em>

[原题](dm-10-6.md#b76)

<a id="b212"></a>

<strong>7.</strong> <strong>a)</strong> <em>a, c, d</em> <strong>b)</strong> <em>a, c</em><em>,</em> <em>d, f</em> <strong>c)</strong> <em>c, d, f</em> <strong>e)</strong> <em>b, d, e, g, z</em>

[原题](dm-10-6.md#b82)

<a id="b213"></a>

<strong>9.</strong> a) 直达 b) 经纽约 c) 经亚特兰大和芝加哥 d) 经纽约

[原题](dm-10-6.md#b88)

<a id="b214"></a>

<strong>11.</strong> a) 经芝加哥 b) 经芝加哥 c) 经洛杉矶 d) 经芝加哥

[原题](dm-10-6.md#b90)

<a id="b215"></a>

<strong>13.</strong> a) 经芝加哥 b) 经芝加哥 c) 经洛杉矶 d) 经芝加哥

[原题](dm-10-6.md#b96)

<a id="b216"></a>

<strong>15.</strong> 将 <em>z</em> 加入集合 <em>S</em> 时，继续运行算法。

[原题](dm-10-6.md#b98)

<a id="b217"></a>

<strong>17.</strong> a) 经伍德布里奇，经伍德布里奇和卡姆登 b) 经伍德布里奇，经伍德布里奇和卡姆登

[原题](dm-10-6.md#b100)

<a id="b218"></a>

<strong>19.</strong> 例如，观光游览、街道清扫

[原题](dm-10-6.md#b105)

<a id="b219"></a>

<strong>21.</strong>

[原题](dm-10-6.md#b108)

<a id="b220"></a>

|   | <strong><em>a</em></strong> | <strong><em>b</em></strong> | <strong><em>c</em></strong> | <strong><em>d</em></strong> | <strong><em>e</em></strong> | <strong><em>z</em></strong> |
| --- | --- | --- | --- | --- | --- | --- |
| <strong><em>a</em></strong> | 4 | 3 | 2 | 8 | 10 | 13 |
| <strong><em>b</em></strong> | 3 | 2 | 1 | 5 | 7 | 10 |
| <strong><em>c</em></strong> | 2 | 1 | 2 | 6 | 8 | 11 |
| <strong><em>d</em></strong> | 8 | 5 | 6 | 4 | 2 | 5 |
| <strong><em>e</em></strong> | 10 | 7 | 8 | 2 | 4 | 3 |
| <strong><em>z</em></strong> | 13 | 10 | 11 | 5 | 3 | 6 |

<a id="b221"></a>

<strong>23.</strong> <em>O</em>(<em>n</em><sup>3</sup>)

[原题](dm-10-6.md#b110)

<a id="b222"></a>

<strong>25.</strong> <em>a</em>–<em>c</em>–<em>b</em>–<em>d</em>–<em>a</em>（也可以沿同一回路从其他顶点出发，或按相反顺序经过各顶点，或同时做这两种改动）

[原题](dm-10-6.md#b114)

<a id="b223"></a>

<strong>27.</strong> 旧金山–丹佛–底特律–纽约–洛杉矶–旧金山（也可以沿同一回路从其他顶点出发，或按相反顺序经过各顶点，或同时做这两种改动）

[原题](dm-10-6.md#b118)

<a id="b224"></a>

<strong>29.</strong> 考虑下图：

[原题](dm-10-6.md#b122)

<a id="b225"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig01.svg)

<a id="b226"></a>

回路 <em>a</em>-<em>b</em>-<em>a</em>-<em>c</em>-<em>a</em> 至少经过每个顶点一次（经过顶点 <em>a</em> 两次），总权为 6。每条哈密顿回路的总权均为 103。

<a id="b227"></a>

<strong>31.</strong> 设 <em>v</em><sub>1</sub><em>, v</em><sub>2</sub>, … <em>, v</em><sub><em>n</em></sub> 是给定有向无环图的顶点的一个拓扑排序。设 <em>w</em>(<em>i, j</em>) 是边 <em>v</em><sub><em>i</em></sub><em>v</em><sub><em>j</em></sub> 的权。用迭代法定义 <em>P</em>(<em>i</em>) 和 <em>C</em>(<em>i</em>)，使前者表示以 <em>v</em><sub><em>i</em></sub> 为终点的最长路径的权，后者表示某条这样的最长路径上 <em>v</em><sub><em>i</em></sub> 的前一个顶点。让 <em>i</em> 从 1 取到 <em>n</em>，对使 <em>v</em><sub><em>j</em></sub><em>v</em><sub><em>i</em></sub> 为该有向图的一条边的所有 <em>j &lt; i</em>，取 <em>P</em>( <em>j</em>) + <em>w</em>( <em>j, i</em>) 的最大值作为 <em>P</em>(<em>i</em>)（若这样的 <em>j</em> 存在，则令 <em>C</em>(<em>i</em>) 为使该式达到最大值的一个 <em>j</em> 值）。若不存在这样的 <em>j</em> 值，则令 <em>P</em>(<em>i</em>) = 0。循环结束时，选取使 <em>P</em>(<em>i</em>) 最大的 <em>i</em>，再沿着 <em>C</em> 给出的链接回溯到路径起点，即可找到一条最长路径。

[原题](dm-10-6.md#b124)

<a id="b228"></a>

## [第 10.7 节](dm-10-7.md)

<a id="b229"></a>

<strong>1.</strong> 是

[原题](dm-10-7.md#b94)

<a id="b230"></a>

<strong>3.</strong>

[原题](dm-10-7.md#b98)

<a id="b231"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig02.svg)

<a id="b232"></a>

<strong>5.</strong> 否

[原题](dm-10-7.md#b103)

<a id="b233"></a>

<strong>7.</strong> 是

[原题](dm-10-7.md#b107)

<a id="b234"></a>

![Solution · PDF 1057](../../assets/dm-verified/p1057-fig03-yes.svg)

<a id="b235"></a>

<strong>9.</strong> 否

[原题](dm-10-7.md#b111)

<a id="b236"></a>

<strong>11.</strong> 在 <em>K</em><sub>5</sub> 中，由连接 <em>v</em><sub>1</sub>、<em>v</em><sub>2</sub> 和 <em>v</em><sub>3</sub> 的边组成的子图，其平面表示构成一个三角形。顶点 <em>v</em><sub>4</sub> 必须放在这个三角形内部或外部。我们只考虑 <em>v</em><sub>4</sub> 在三角形内部的情形，另一种情形类似。画出从 <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub> 和 <em>v</em><sub>3</sub> 到 <em>v</em><sub>4</sub> 的三条边，就形成了四个区域。无论 <em>v</em><sub>5</sub> 在这四个区域中的哪一个，它都只能与其余四个顶点中的三个相连，无法与四个顶点都相连。

[原题](dm-10-7.md#b114)

<a id="b237"></a>

<strong>13.</strong> 8

[原题](dm-10-7.md#b116)

<a id="b238"></a>

<strong>15.</strong> 由于没有自环、重边或长度为 3 的简单回路，且无界区域的度至少为 4，所以每个区域的度都至少为 4。于是 2<em>e</em> ≥ 4<em>r</em>，即 <em>r</em> ≤ <em>e</em>∕2。但 <em>r</em> = <em>e</em> − <em>v</em> + 2，故有 <em>e</em> − <em>v</em> + 2 ≤ <em>e</em>∕2，进而 <em>e</em> ≤ 2<em>v</em> − 4。

[原题](dm-10-7.md#b118)

<a id="b239"></a>

<strong>17.</strong> 与推论 1 的证明类似，有 2<em>e</em> ≥ 5<em>r</em> 和 <em>r</em> = <em>e</em> − <em>v</em> + 2。于是，<em>e</em> − <em>v</em> + 2 ≤ 2<em>e</em> /5，从而 <em>e</em> ≤ (5∕3)<em>v</em> − (10∕3)。

[原题](dm-10-7.md#b120)

<a id="b240"></a>

<strong>19.</strong> 只有 (a) 和 (c)

[原题](dm-10-7.md#b122)

<a id="b241"></a>

<strong>21.</strong> 与 <em>K</em><sub>3</sub><sub>,</sub><sub>3</sub> 不同胚

[原题](dm-10-7.md#b130)

<a id="b242"></a>

<strong>23.</strong> 是平面图

[原题](dm-10-7.md#b135)

<a id="b243"></a>

<strong>25.</strong> 不是平面图

[原题](dm-10-7.md#b139)

<a id="b244"></a>

<strong>27.</strong> <strong>a)</strong> 1 <strong>b)</strong> 3 <strong>c)</strong> 9 <strong>d)</strong> 2 <strong>e)</strong> 4 <strong>f)</strong> 16

[原题](dm-10-7.md#b143)

<a id="b245"></a>

<strong>29.</strong> 按提示画出 <em>K</em><sub><em>m,n</em></sub>。交叉点总数是第一象限内交叉点数的 4 倍。<em>x</em> 轴上原点右侧的顶点为 (1, 0), (2, 0), … , (<em>m</em>∕2, 0)，<em>y</em> 轴上原点上方的顶点为 (0, 1), (0, 2), … , (0<em>, n</em>∕2)。任取满足 1 ≤ <em>a</em> <em>&lt;</em> <em>b</em> ≤ <em>m</em>∕2 的两个数 <em>a</em> 和 <em>b</em>，以及满足 1 ≤ <em>r &lt; s</em> ≤ <em>n</em>∕2 的两个数 <em>r</em> 和 <em>s</em>，连接 (<em>a,</em> 0) 与 (0<em>, s</em>) 的边和连接 (<em>b,</em> 0) 与 (0<em>, r</em>) 的边就恰好有一个交叉点。用这种方式可以得到所有交叉点。因此，第一象限内的交叉点数为 $C\Big(\frac{m}{2},2\Big)\cdot C\Big(\frac{n}{2},2\Big)$ = $\frac{(m/2)(m/2-1)}2\ \cdot\ \frac{(n/2)(n/2-1)}2$。于是交叉点总数为 4 ⋅ <em>mn</em>(<em>m</em> − 2)(<em>n</em> − 2)∕64 = <em>mn</em>(<em>m</em> − 2)(<em>n</em> − 2)∕16。

[原题](dm-10-7.md#b151)

<a id="b246"></a>

<strong>31.</strong> <strong>a)</strong> 2 <strong>b)</strong> 2 <strong>c)</strong> 2 <strong>d)</strong> 2 <strong>e)</strong> 2 <strong>f)</strong> 2

[原题](dm-10-7.md#b154)

<a id="b247"></a>

<strong>33.</strong> 当 <em>n</em> ≤ 4 时，公式成立。若 <em>n &gt;</em> 4，则由练习 32 可知，<em>K</em><sub><em>n</em></sub> 的厚度至少为 $C(n,2)/(3n-6)=(n+1+\frac2{n-2})/6$ 向上取整所得的值。由于取整前的这个量不可能是整数，所以向上取整的结果等于 ⌊(<em>n</em> + 7)∕6⌋。

[原题](dm-10-7.md#b156)

<a id="b248"></a>

<strong>35.</strong> 由练习 34 即得此结论，因为 <em>K</em><sub><em>m,n</em></sub> 有 <em>mn</em> 条边和 <em>m</em> + <em>n</em> 个顶点，且它是二分图，因而没有三角形。

[原题](dm-10-7.md#b158)

<a id="b249"></a>

<strong>37.</strong>

[原题](dm-10-7.md#b160)

<a id="b250"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig04.svg)

<a id="b251"></a>

## [第 10.8 节](dm-10-8.md)

<a id="b252"></a>

<strong>1.</strong> 4 种颜色

[原题](dm-10-8.md#b64)

<a id="b253"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig05.svg)

<a id="b254"></a>

<strong>3.</strong> 3 种颜色

[原题](dm-10-8.md#b68)

<a id="b255"></a>

![Solution · PDF 1057](../../assets/dm/p1057-fig06.svg)

<a id="b256"></a>

<strong>5.</strong> 3

[原题](dm-10-8.md#b73)

<a id="b257"></a>

<strong>7.</strong> 3

[原题](dm-10-8.md#b77)

<a id="b258"></a>

<strong>9.</strong> 2

[原题](dm-10-8.md#b81)

<a id="b259"></a>

<strong>11.</strong> 3

[原题](dm-10-8.md#b85)

<a id="b260"></a>

<strong>13.</strong> 没有边的图

[原题](dm-10-8.md#b88)

<a id="b261"></a>

<strong>15.</strong> 若 <em>n</em> 为偶数，则为 3。若 <em>n</em> 为奇数，则为 4

[原题](dm-10-8.md#b90)

<a id="b262"></a>

<strong>17.</strong> 第 1 时段：数学 115、数学 185。第 2 时段：数学 116、计算机科学 473。第 3 时段：数学 195、计算机科学 101。第 4 时段：计算机科学 102。第 5 时段：计算机科学 273

[原题](dm-10-8.md#b92)

<a id="b263"></a>

<strong>19.</strong> 5

[原题](dm-10-8.md#b95)

<a id="b264"></a>

<strong>21.</strong> 练习 5：3 练习 6：6 练习 7：3 练习 8：4 练习 9：3 练习 10：6 练习 11：4

[原题](dm-10-8.md#b98)

<a id="b265"></a>

<strong>23.</strong> a) 若 <em>n</em> 为偶数，则为 2。若 <em>n</em> 为奇数，则为 3。b) <em>n</em>

[原题](dm-10-8.md#b100)

<a id="b266"></a>

<strong>25.</strong> 颜色相同的两条边没有公共端点。因此，若涂成同一种颜色的边超过 <em>n</em>∕2 条，图中的顶点就会超过 2(<em>n</em>∕2) = <em>n</em> 个。

[原题](dm-10-8.md#b104)

<a id="b267"></a>

<strong>27.</strong> 5

[原题](dm-10-8.md#b106)

<a id="b268"></a>

<strong>29.</strong> 颜色 1：<em>e, f, d</em>。颜色 2：<em>c, a, i, g</em>。颜色 3：<em>h, b, j</em>

[原题](dm-10-8.md#b109)

<a id="b269"></a>

<strong>31.</strong> 给 <em>C</em><sub>6</sub> 着色

[原题](dm-10-8.md#b112)

<a id="b270"></a>

<strong>33.</strong> 当 <em>n</em> 是大于 1 的奇数时，给 <em>W</em><sub><em>n</em></sub> 着色需要 4 种颜色，因为轮缘需要 3 种颜色（见例 4），而中心顶点与轮缘上所有顶点都相邻，所以需要第 4 种颜色。要说明从 <em>W</em><sub><em>n</em></sub> 中删去一条边后得到的图可以用 3 种颜色着色，分两种情形考虑。若删去一条轮缘边，则可从所删边的一个端点出发，沿着剩余轮缘交替使用两种颜色，给轮缘着色。再给中心顶点涂上第 3 种颜色。若删去一条辐条边，则可把所删边在轮缘上的端点涂成 1 号色，再给轮缘上的其余顶点交替涂上 2 号色和 3 号色，最后给中心顶点涂上 1 号色。

[原题](dm-10-8.md#b115)

<a id="b271"></a>

<strong>35.</strong> 假设 <em>G</em> 是 <em>k</em> 色临界图，却有一个顶点 <em>v</em> 的度不超过 <em>k</em> − 2。从 <em>G</em> 中删去一条与 <em>v</em> 关联的边。由“<em>k</em> 色临界”的定义，所得图可以用 <em>k</em> − 1 种颜色着色。现在恢复删去的边，并对除 <em>v</em> 外的所有顶点沿用这一着色。由于原来对较小的图所作的着色是正常着色，这些顶点中没有两个相邻顶点同色。此外，<em>v</em> 至多有 <em>k</em>−2 个邻点，因此可以给 <em>v</em> 涂上邻点未用过的一种颜色，从而得到 <em>G</em> 的一个正常 (<em>k</em>−1) 着色。这与 <em>G</em> 的色数为 <em>k</em> 矛盾。因此假设有误，<em>G</em> 的每个顶点的度必定至少为 <em>k</em> − 1。

[原题](dm-10-8.md#b117)

<a id="b272"></a>

<strong>37.</strong> <strong>a)</strong> 6 <strong>b)</strong> 7 <strong>c)</strong> 9 <strong>d)</strong> 11

[原题](dm-10-8.md#b129)

<a id="b273"></a>

<strong>39.</strong> 用颜色表示频率，顶点表示区域。若两个顶点所代表的区域会相互干扰，就用一条边连接这两个顶点。于是，<em>k</em> 重着色恰好对应于一种避免干扰的频率分配方案。

[原题](dm-10-8.md#b135)

<a id="b274"></a>

<strong>41.</strong> 对图的顶点数使用归纳法。顶点数不超过五的图都可以用不超过五种颜色着色，因为可以给每个顶点涂上不同的颜色。这就完成了基础步骤。现假设有 <em>k</em> 个顶点的图都可以用 5 种颜色着色，考虑一个有 <em>k</em> + 1 个顶点的图 <em>G</em>。由 10.7 节[推论 2](dm-10-7.md#b52)，<em>G</em> 有一个度至多为 5 的顶点 <em>v</em>。删去 <em>v</em>，得到图 <em>G</em><sup>′</sup>。因为 <em>G</em><sup>′</sup> 只有 <em>k</em> 个顶点，所以由归纳假设，可以用 5 种颜色给它着色。若 <em>v</em> 的邻点没有用尽五种颜色，就可以给 <em>v</em> 涂上其邻点都没有用过的一种颜色，从而得到 <em>G</em> 的一个 5 着色。困难在于 <em>v</em> 恰有五个邻点，且在 <em>G</em><sup>′</sup> 的 5 着色中这五个邻点的颜色各不相同的情形。设 <em>v</em> 的邻点绕 <em>v</em> 按顺时针方向依次为 <em>a</em>, <em>b</em>, <em>c</em>, <em>m</em> 和 <em>p</em>。（这个次序由表示与 <em>v</em> 关联的各条边的曲线的顺时针次序决定。）设这些邻点的颜色依次为天蓝色、蓝色、黄绿色、品红色和紫色。考虑天蓝色与黄绿色构成的子图（即 <em>G</em> 中所有天蓝色或黄绿色顶点及它们之间的所有边）。 若 <em>a</em> 和 <em>c</em> 不在该图的同一连通分量中，则可以在包含 <em>a</em> 的分量中交换这两种颜色（把天蓝色顶点改为黄绿色，黄绿色顶点改为天蓝色），所得仍是 <em>G</em><sup>′</sup> 的正常着色。这样，<em>a</em> 就变成黄绿色了，现在可将 <em>v</em> 涂为天蓝色，于是得到了 <em>G</em> 的正常着色。若 <em>a</em> 和 <em>c</em> 在同一分量中，则有一条顶点交替着天蓝色和黄绿色的路径连接 <em>a</em> 和 <em>c</em>。这条路径与边 <em>av</em> 和 <em>vc</em> 一起把平面分成两个区域，<em>b</em> 在其中一个区域内，<em>m</em> 在另一个区域内。若在与 <em>b</em> 同处一个区域的所有顶点上交换蓝色和品红色，所得仍是 <em>G</em><sup>′</sup> 的正常着色，而现在可以把 <em>v</em> 涂为蓝色。这种情况下也找到了 <em>G</em> 的正常着色。归纳步骤完成，定理得证。

[原题](dm-10-8.md#b137)

<a id="b275"></a>

<strong>43.</strong> 按提示来做。五边形的内角和为 540<sup>◦</sup>，所以大于 180<sup>◦</sup> 的内角（优角）不可能多达三个。若没有优角，则五边形为凸多边形，在任意一个顶点安排一名警卫就能看到所有点。若有一个优角，则五边形的形状必定与下图 (a) 大致相同，站在顶点 <em>v</em> 的警卫能看到所有点。若有两个优角，它们可能相邻，也可能不相邻［图 (b) 和 (c)］。无论哪种情况，站在顶点 <em>v</em> 的警卫都能看到所有点。［在图 (c) 中，选择离底边较近的那个优角的顶点。］因此，对任何五边形，一名警卫就够了，故 <em>g</em>(5) = 1。

[原题](dm-10-8.md#b140)

<a id="b276"></a>

![Solution · PDF 1058](../../assets/dm/p1058-fig01.svg)

<a id="b277"></a>

<strong>45.</strong> 提示中的图形（对任意 <em>k</em> ≥ 1，推广为有 <em>k</em> 个尖齿的情形）有 3<em>k</em> 个顶点。能看到不同齿尖的位置所组成的集合互不相交。因此，<em>k</em> 个尖齿中的每一个都需要单独安排一名警卫，所以至少需要 <em>k</em> 名警卫。这就表明 <em>g</em>(3<em>k</em>) ≥ <em>k</em> = ⌊3<em>k</em>∕3⌋。若 <em>n</em> = 3<em>k</em> + <em>i</em>，其中 0 ≤ <em>i</em> ≤ 2，则 <em>g</em>(<em>n</em>) ≥ <em>g</em>(3<em>k</em>) ≥ <em>k</em> = ⌊<em>n</em>∕3⌋。

[原题](dm-10-8.md#b142)

<a id="b278"></a>

## 补充练习

<a id="b279"></a>

<strong>1.</strong> 2500

[原题](dm-10-review.md#b125)

<a id="b280"></a>

<strong>3.</strong> 是

[原题](dm-10-review.md#b128)

<a id="b281"></a>

<strong>5.</strong> 是

[原题](dm-10-review.md#b132)

<a id="b282"></a>

<strong>7.</strong> $\sum^{m}_{i=1}n_{i}$ 个顶点，$\sum_{t<j}n_{i}n_{j}$ 条边

[原题](dm-10-review.md#b139)

<a id="b283"></a>

<strong>9.</strong> a) 若 <em>x</em> ∈ <em>N</em>(<em>A</em> ∪ <em>B</em>)，则 <em>x</em> 与某个顶点 <em>v</em> ∈ <em>A</em> ∪ <em>B</em> 相邻。不失一般性，设 <em>v</em> ∈ <em>A</em>，则 <em>x</em> ∈ <em>N</em>(<em>A</em>)，因而也属于 <em>N</em>(<em>A</em>)∪<em>N</em>(<em>B</em>)。反过来，若 <em>x</em> ∈ <em>N</em>(<em>A</em>)∪<em>N</em>(<em>B</em>)，则不失一般性，设 <em>x</em> ∈ <em>N</em>(<em>A</em>)。于是 <em>x</em> 与某个顶点 <em>v</em> ∈ <em>A ⊆ A</em> ∪ <em>B</em> 相邻，故 <em>x</em> ∈ <em>N</em>(<em>A</em> ∪ <em>B</em>)。b) 若 <em>x</em> ∈ <em>N</em>(<em>A</em> ∩ <em>B</em>)，则 <em>x</em> 与某个顶点 <em>v</em> ∈ <em>A</em> ∩ <em>B</em> 相邻。因为 <em>v</em> ∈ <em>A</em> 且 <em>v</em> ∈ <em>B</em>，所以 <em>x</em> ∈ <em>N</em>(<em>A</em>) 且 <em>x</em> ∈ <em>N</em>(<em>B</em>)，从而 <em>x</em> ∈ <em>N</em>(<em>A</em>) ∩ <em>N</em>(<em>B</em>)。作为反例，令 <em>G</em> = ({<em>u, v, w</em>}, {{<em>u, v</em>}, {<em>v, w</em>}}), <em>A</em> = {<em>u</em>}，<em>B</em> = {<em>w</em>}。

[原题](dm-10-review.md#b141)

<a id="b284"></a>

<strong>11.</strong> (<em>c, a, p, x, n, m</em>) 等，答案很多。

[原题](dm-10-review.md#b148)

<a id="b285"></a>

<strong>13.</strong> (<em>c, d, a, b</em>) 等，答案很多。

[原题](dm-10-review.md#b150)

<a id="b286"></a>

<strong>15.</strong> 三角形个数的 6 倍除以长度为 2 的路径条数

[原题](dm-10-review.md#b154)

<a id="b287"></a>

<strong>17.</strong> a) 随机选一名演员，与其同演过电影的两名演员彼此也同演过电影的概率。b) 随机选一个人，他的两名脸书好友彼此也是脸书好友的概率。c) 随机选一个人，他的两名合著者彼此也合著过作品的概率。d) 随机选一种蛋白质，分别与其相互作用的两种蛋白质彼此也相互作用的概率。e) 随机选一台路由器，分别与它有通信链路的两台路由器之间也有链路的概率。

[原题](dm-10-review.md#b156)

<a id="b288"></a>

<strong>19.</strong> 包含下列各顶点集的完全子图，即 {<em>b, c, e, f</em> }, {<em>a, b, g</em>}, {<em>a, d, g</em>}，{<em>d, e, g</em>}, {<em>b, e, g</em>}

[原题](dm-10-review.md#b164)

<a id="b289"></a>

<strong>21.</strong> 包含下列各顶点集的完全子图，即 {<em>b, c, d, j, k</em>}, {<em>a, b, j, k</em>}, {<em>e, f, g, i</em>}，{<em>a, b, i</em>}, {<em>a, i, j</em>}, {<em>b, d, e</em>}, {<em>b, e, i</em>}, {<em>b, i, j</em>}, {<em>g, h, i</em>}, {<em>h, i, j</em>}

[原题](dm-10-review.md#b168)

<a id="b290"></a>

<strong>23.</strong> {<em>c, d</em>} 是一个最小支配集。

[原题](dm-10-review.md#b173)

<a id="b291"></a>

<strong>25.</strong>

[原题](dm-10-review.md#b179)

<a id="b292"></a>

![Solution · PDF 1059](../../assets/dm/p1059-fig01.svg)

<a id="b293"></a>

<strong>27.</strong> <strong>a)</strong> 1 <strong>b)</strong> 2 <strong>c)</strong> 3

[原题](dm-10-review.md#b183)

<a id="b294"></a>

<strong>29.</strong> a) 图 <em>G</em> 中从 <em>u</em> 到 <em>v</em> 的一条路径在同构图 <em>H</em> 中诱导出一条从 <em>f</em> (<em>u</em>) 到 <em>f</em> (<em>v</em>) 的路径。b) 设 <em>f</em> 是从 <em>G</em> 到 <em>H</em> 的同构。若 <em>v</em><sub>0</sub><em>, v</em><sub>1</sub>, …，<em>v</em><sub><em>n</em></sub><em>, v</em><sub>0</sub> 是 <em>G</em> 中的一条哈密顿回路，则 <em>f</em> (<em>v</em><sub>0</sub>)<em>, f</em> (<em>v</em><sub>1</sub>), … <em>, f</em> (<em>v</em><sub><em>n</em></sub>)，<em>f</em> (<em>v</em><sub>0</sub>) 必为 <em>H</em> 中的一条哈密顿回路，因为它仍是回路，且对 0 ≤ <em>i &lt; j</em> ≤ <em>n</em> 有 <em>f</em> (<em>v</em><sub><em>i</em></sub>) ≠ <em>f</em> (<em>v</em><sub><em>j</em></sub>)。c) 设 <em>f</em> 是从 <em>G</em> 到 <em>H</em> 的同构。若 <em>v</em><sub>0</sub><em>, v</em><sub>1</sub>, … <em>, v</em><sub><em>n</em></sub><em>, v</em><sub>0</sub> 是 <em>G</em> 中的一条欧拉回路，则 <em>f</em> (<em>v</em><sub>0</sub>)<em>, f</em> (<em>v</em><sub>1</sub>), … <em>, f</em> (<em>v</em><sub><em>n</em></sub>)<em>, f</em> (<em>v</em><sub>0</sub>) 必为 <em>H</em> 中的一条欧拉回路，因为它是恰好经过每条边一次的回路。d) 两个同构图在平面上可以画得完全一样，因此交叉数必然相同。e) 设 <em>f</em> 是从 <em>G</em> 到 <em>H</em> 的同构。则 <em>v</em> 是 <em>G</em> 中的孤立顶点当且仅当 <em>f</em> (<em>v</em>) 是 <em>H</em> 中的孤立顶点。因此两个图的孤立顶点数必定相同。f) 设 <em>f</em> 是从 <em>G</em> 到 <em>H</em> 的同构。若 <em>G</em> 是二分图，则 <em>G</em> 的顶点集可划分为

[原题](dm-10-review.md#b188)

<a id="b295"></a>

<em>V</em><sub>1</sub> 和 <em>V</em><sub>2</sub>，且 <em>V</em><sub>1</sub> 内部和 <em>V</em><sub>2</sub> 内部都没有边连接其中的顶点。于是 <em>H</em> 的顶点集可划分为 <em>f</em> (<em>V</em><sub>1</sub>) 和 <em>f</em> (<em>V</em><sub>2</sub>)，且 <em>f</em> (<em>V</em><sub>1</sub>) 内部和 <em>f</em> (<em>V</em><sub>2</sub>) 内部都没有边连接其中的顶点。

<a id="b296"></a>

<strong>31.</strong> 3

[原题](dm-10-review.md#b196)

<a id="b297"></a>

<strong>33.</strong> a) 是 b) 否

[原题](dm-10-review.md#b202)

<a id="b298"></a>

<strong>35.</strong> 否

[原题](dm-10-review.md#b209)

<a id="b299"></a>

<strong>37.</strong> 是

[原题](dm-10-review.md#b213)

<a id="b300"></a>

<strong>39.</strong> 若 <em>e</em> 是以 <em>u</em> 和 <em>v</em> 为端点的割边，将 <em>e</em> 定向为从 <em>u</em> 到 <em>v</em> 后，有向图中便不存在从 <em>v</em> 到 <em>u</em> 的路径，否则 <em>e</em> 就不是割边了。若将 <em>e</em> 定向为从 <em>v</em> 到 <em>u</em>，可作类似推理。

[原题](dm-10-review.md#b216)

<a id="b301"></a>

<strong>41.</strong> <em>n</em> − 1

[原题](dm-10-review.md#b219)

<a id="b302"></a>

<strong>43.</strong> 用顶点表示鸡。当且仅当鸡 <em>u</em> 支配鸡 <em>v</em> 时，在图中加入边 (<em>u, v</em>)。

[原题](dm-10-review.md#b221)

<a id="b303"></a>

<strong>45.</strong> 由握手定理，顶点的平均度为 2<em>m</em>∕<em>n</em>，恰好等于最小度，因此所有顶点的度都相等。

[原题](dm-10-review.md#b224)

<a id="b304"></a>

<strong>47.</strong> <em>K</em><sub>3</sub><sub>,</sub><sub>3</sub> 和三棱柱的骨架

[原题](dm-10-review.md#b229)

<a id="b305"></a>

<strong>49.</strong> a) 图中的一条哈密顿回路恰好对应于骑士们围圆桌而坐且相邻骑士都是朋友的一种坐法。b) 该图中每个顶点的度至少为 2<em>n</em>−1−(<em>n</em>−1) = <em>n</em> ≥ (2<em>n</em>∕2)，因此由狄拉克定理，该图有哈密顿回路。c) <em>a, b, d, f, g, z</em>

[原题](dm-10-review.md#b232)

<a id="b306"></a>

<strong>51.</strong> <strong>a)</strong> 4 <strong>b)</strong> 2 <strong>c)</strong> 3 <strong>d)</strong> 4 <strong>e)</strong> 4 <strong>f)</strong> 2

[原题](dm-10-review.md#b235)

<a id="b307"></a>

<strong>53.</strong> a) 设 <em>G</em> = (<em>V, E</em>)。取 <em>a, b</em> ∈ <em>V</em>。需证 <em>a</em> 和 <em>b</em> 在 $\overline{G}$ 中的距离至多为 2。若 {<em>a, b</em>} ∉ <em>E</em>，则该距离为 1，故设 {<em>a, b</em>} ∈ <em>E</em>。由于 <em>G</em> 的直径大于 3，存在顶点 <em>u</em> 和 <em>v</em>，使得在 <em>G</em> 中 <em>u</em> 与 <em>v</em> 的距离大于 3。<em>u</em> 和 <em>v</em> 中至少有一个不属于集合 {<em>a, b</em>}。设 <em>u</em> 与 <em>a</em> 和 <em>b</em> 都不同。{<em>a, u</em>} 和 {<em>b, u</em>} 中至少有一个属于 <em>E</em>，否则 <em>a, u, b</em> 就是 $\overline{G}$ 中一条长度为 2 的路径。故不失一般性，设 {<em>a, u</em>} ∈ <em>E</em>。于是 <em>v</em> 既不能是 <em>a</em> 也不能是 <em>b</em>，同理可知 {<em>a, v</em>} ∈ <em>E</em> 或 {<em>b, v</em>} ∈ <em>E</em>。无论哪种情形，在 <em>G</em> 中都得到了一条从 <em>u</em> 到 <em>v</em>、长度不超过 3 的路径，矛盾。b) 设 <em>G</em> = (<em>V, E</em>)。取 <em>a, b</em> ∈ <em>V</em>。需证 <em>a</em> 和 <em>b</em> 在 $\overline{G}$ 中的距离不超过 3。若 {<em>a, b</em>} ∉ <em>E</em>，结论成立，故设 {<em>a, b</em>} ∈ <em>E</em>。由于 <em>G</em> 的直径大于或等于 3，存在顶点 <em>u</em> 和 <em>v</em>，使得在 <em>G</em> 中 <em>u</em> 和 <em>v</em> 的距离大于或等于 3。<em>u</em> 和 <em>v</em> 中至少有一个不属于集合 {<em>a, b</em>}。设 <em>u</em> 与 <em>a</em> 和 <em>b</em> 都不同。必有 {<em>a, u</em>} ∈ <em>E</em> 或 {<em>b, u</em>} ∈ <em>E</em>，否则 <em>a, u, b</em> 就是 $\overline{G}$ 中一条长度为 2 的路径。故不失一般性，设 {<em>a, u</em>} ∈ <em>E</em>。于是 <em>v</em> 与 <em>a</em> 和 <em>b</em> 都不同。 若 {<em>a, v</em>} ∈ <em>E</em>，则 <em>u, a, v</em> 是 <em>G</em> 中一条长度为 2 的路径，故 {<em>a, v</em>} ∉ <em>E</em>，从而 {<em>b, v</em>} ∈ <em>E</em>（否则 $\overline{G}$ 中就有长度为 2 的路径 <em>a, v, b</em>）。因此 {<em>u, b</em>} ∉ <em>E</em>，否则 <em>u, b, v</em> 就是 <em>G</em> 中一条长度为 2 的路径。于是 <em>a, v, u, b</em> 是 $\overline{G}$ 中一条长度为 3 的路径，得证。

[原题](dm-10-review.md#b247)

<a id="b308"></a>

<strong>55.</strong> <em>a, b, e, z</em>

[原题](dm-10-review.md#b250)

<a id="b309"></a>

<strong>57.</strong> <em>a, c, d, f, g, z</em>

[原题](dm-10-review.md#b252)

<a id="b310"></a>

<strong>59.</strong> 若 <em>G</em> 是平面图，则由 <em>e</em> ≤ 3<em>v</em> − 6, <em>G</em> 至多有 27 条边。（若 <em>G</em> 不连通，边数还要少。）同理，$\overline{G}$ 至多有 27 条边。但 <em>G</em> 和 $\overline{G}$ 的并是 <em>K</em><sub>11</sub>，它有 55 条边，而 55 <em>&gt;</em> 27 + 27。

[原题](dm-10-review.md#b254)

<a id="b311"></a>

<strong>61.</strong> 假设用 <em>k</em> 种颜色给 <em>G</em> 着色，且该图的独立数为 <em>i</em>。由于每个色类必为独立集，所以每个色类至多有 <em>i</em> 个元素。因此顶点数至多为 <em>ki</em>。

[原题](dm-10-review.md#b261)

<a id="b312"></a>

<strong>63.</strong> a) <em>C</em>(<em>n, m</em>)<em>p</em><sup><em>m</em></sup>(1 − <em>p</em>)<sup><em>n</em></sup><sup>−</sup><sup><em>m</em></sup> b) <em>np</em> c) 要生成标号图 <em>G</em>，对每对顶点应用这一过程时，所选的随机数 <em>x</em> 必须满足以下条件。若 <em>G</em> 中这对顶点之间有边，则该数小于或等于 1∕2，若 <em>G</em> 中这对顶点之间没有边，则该数大于 1∕2。因此，对每条可能的边作出正确选择的概率为 1∕2，全部选择都正确的概率为 1∕2<sup><em>C</em></sup><sup>(</sup><sup><em>n,</em></sup><sup>2)</sup>。故所有标号图出现的概率相等。

> 校注　第 10 章补充练习 63 的 (a)、(b) 把顶点数当成了可能的边数。按题设，独立试验次数为 N = C(n, 2)，故 (a) 中恰有 m 条边的概率为 C(N, m) pᵐ (1 − p)ᴺ⁻ᵐ，(b) 中边数的期望为 Np。

[原题](dm-10-review.md#b263)

<a id="b313"></a>

<strong>65.</strong> 假设 <em>P</em> 是单调递增的。如果从简单图中删边并不总能保持“不具有 <em>P</em>”这一性质，那么就存在一个不具有 <em>P</em> 的简单图 <em>G</em>，以及另一个具有 <em>P</em> 的简单图 <em>G</em><sup>′</sup>，后者与 <em>G</em> 的顶点相同，只是少了若干条边。但 <em>P</em> 是单调递增的，故既然 <em>G</em><sup>′</sup> 具有 <em>P</em>，给 <em>G</em><sup>′</sup> 加边所得的 <em>G</em> 也具有这一性质。这就产生了矛盾。逆命题的证明类似。

[原题](dm-10-review.md#b277)
