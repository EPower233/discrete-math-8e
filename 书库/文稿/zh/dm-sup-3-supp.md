# 第 3 章补充练习

原版第 17–22 页 · [English](../en/dm-sup-3-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 需要在逐一查看列表元素的过程中，随时记录和更新目前为止最大的元素和第二大的元素。

[原题](dm-3-review.md#b64)

<a id="b1"></a>

```
procedure toptwo(a₁, a₂,..., a_{n} : integers)
largest := a₁
second := −∞
for i := 2 to n
    if a_{i} > second then second := a_{i}
    if a_{i} > largest then
        second := largest
        largest := a_{i}
{largest 和 second 为所求的值}
```

<a id="b2"></a>

<strong>b)</strong> 循环执行 n − 1 次，每次迭代做 2 次比较。因此（不计维护循环变量等辅助操作）共有 2n − 2 次比较。

<a id="b3"></a>

<strong>4. a)</strong> 由于列表有序，同一个值的所有出现位置必定相连。因此算法输出一对数 first 和 last，分别给出 x 第一次和最后一次出现的位置。first 与 last 之间的所有数也都是 x 出现的位置。如果 x 没有出现，就令 first 等于 0 来表明这一点。

[原题](dm-3-review.md#b68)

<a id="b4"></a>

```
procedure all(x, a₁, a₂,..., a_{n} : integers, with a₁ ≥ a₂ ≥ · · · ≥ a_{n})
i := 1
while i ≤ n and a_{i} < x
    i := i + 1
if i = n + 1 then first := 0
else if a_{i} > x then first := 0
else
    first := i
    i := i + 1
    while i ≤ n and a_{i} = x
        i := i + 1
    last := i − 1
{变量的含义见上文}
```

<a id="b5"></a>

<strong>b)</strong> 比较次数取决于数据。粗略地说，最坏情况下必须遍历整个列表。这需要将 x 与每个元素都比较一次，共做 n 次比较（不计辅助操作）。实际情况比这稍微复杂一些，但无论如何答案都是 O(n)。

<a id="b6"></a>

<strong>6. a)</strong> 按题意，若 n 为奇数，就从 i = 2 开始循环，若 n 为偶数，就从 i = 3 开始循环。在循环中，比较接下来的两个元素，确定哪个较大、哪个较小。较大者可能是新的最大值，较小者可能是新的最小值。

[原题](dm-3-review.md#b73)

<a id="b7"></a>

b) 过程 巧求最小值和最大值(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>：整数）

<a id="b8"></a>

```
if n is odd then
    min := a₁
    max := a₁
else if a₁ < a₂ then
    min := a₁
    max := a₂
else
    min := a₂
    max := a₁
if n is odd then i := 2 else i := 3
while i < n
    if a_{i} < a_{i+1} then
        smaller := a_{i}
        bigger := a_{i+1}
    else
        smaller := a_{i+1}
        bigger := a_{i}
    if smaller < min then min := smaller
    if bigger > max then max := bigger
    i := i + 2
{min 是输入中的最小整数，max 是最大整数}
```

<a id="b9"></a>

<strong>c)</strong> 若 n 为偶数，则将元素两两比较（第一个与第二个比较，第三个与第四个比较，依此类推），这需要 n/2 次比较，此外还需 2((n/2) − 1) = n − 2 次比较来判断是否更新 min 和 max。这样总共要做 (3n − 4)/2 次比较。若 n 为奇数，则有 (n − 1)/2 对元素要比较，更新时还需做 2((n − 1)/2) = n − 1 次比较，总计 (3n − 3)/2 次。注意，这两种情形下的总次数都可写成 ⌈3n/2⌉ − 2（见练习 7）。

<a id="b10"></a>

<strong>8.</strong> 朴素的做法是随时记录到目前为止找到的最大元素和第二大元素。将每个新元素与最大元素比较，若它较小，再与第二大元素比较，必要时更新记录的这两个值。这样总共约需 2n 次比较。借鉴练习 6，可以提高效率。若 n 为奇数，令 l 为列表的第一个元素，令 s 为 −∞。若 n 为偶数，令 l 为前两个元素中较大者，s 为较小者。在每个阶段，l 都是到目前为止见到的最大元素，s 是第二大元素。现在将剩余元素两两分组处理。比较每组的两个元素，令 a 为较大者，b 为较小者。比较 a 与 l。若 a &gt; l，则 a 是到目前为止见到的新的最大元素，第二大元素是 l 或 b，比较二者即可确定。若 a &lt; l，则 l 仍为最大元素，比较 a 和 s 即可确定第二大元素。这样，每对元素只需做三次比较，而朴素做法需要四次。比较次数的计算与练习 6: ⌈3n/2⌉ − 2 完全相同。

[原题](dm-3-review.md#b77)

<a id="b11"></a>

<strong>10.</strong> 按照提示，先将列表排序，把排好序的列表记为 a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>。为了找出最后出现的一对最接近的数，将 diff 初始化为 ∞，然后让 i 从 1 取到 n − 1，依次计算 a<sub>i+1</sub> − a<sub>i</sub>。若该值小于 diff，就把 diff 更新为该值，并令 k 等于 i。循环结束后，a<sub>k</sub> 和 a<sub>k+1</sub> 就是列表中一对最接近的整数。显然，时间复杂度为 O(n log n)，即排序所需的时间，因为过程的其余部分只需要 O(n) 时间。

[原题](dm-3-review.md#b79)

<a id="b12"></a>

<strong>12.</strong> 从[第 3.1 节](dm-3-1.md)[练习 39](dm-3-1.md#b176) 的解答出发，将算法修改为交替从前往后、从后往前检查列表。变量 front 和 back 指明列表中还有哪一部分需要处理。（从前往后第 k 趟扫描结束后，可知最后 k 个元素已在正确位置上，从后往前第 k 趟扫描结束后，可知前 k 个元素已在正确位置上。）外层 if 语句负责在每趟扫描时切换方向。

[原题](dm-3-review.md#b82)

<a id="b13"></a>

```
procedure shakersort(a₁,..., a_{n})
front := 1
back := n
still_interchanging := true
while front < back and still_interchanging
    if n + back + front is odd then {从前向后处理}
        still_interchanging := false
        for j := front to back − 1
            if a_{j} > a_{j+1} then
                still_interchanging := true
                interchange a_{j} and a_{j+1}
        back := back − 1
    else {从后向前处理}
        still_interchanging := false
        for j := back down to front + 1
            if a_{j−1} > a_{j} then
                still_interchanging := true
                interchange a_{j−1} and a_{j}
        front := front + 1
{a₁,..., a_{n} 按非递减顺序排列}
```

<a id="b14"></a>

<strong>14.</strong> 对于已经接近有序的列表，位置不对的元素很少。这时，用摇摆排序扫描一趟就很可能把这些元素移到正确的位置。运气好的话，所需的扫描趟数会远少于 n − 1。

[原题](dm-3-review.md#b84)

<a id="b15"></a>

<strong>16.</strong> 由于对所有 x &gt; 1 都有 8x<sup>3</sup> + 12x + 100 log x ≤ 8x<sup>3</sup> + 12x<sup>3</sup> + 100x<sup>3</sup> = 120x<sup>3</sup>，根据定义即得结论。

[原题](dm-3-review.md#b86)

<a id="b16"></a>

<strong>18.</strong> 这是 n 项之和，每项都不大于 2n<sup>2</sup>。因此这个和为 O(2n<sup>3</sup>)，或者更简单地写成 O(n<sup>3</sup>)。这是能得到的“最佳”答案。

[原题](dm-3-review.md#b88)

<a id="b17"></a>

<strong>20.</strong> 考察比值 n<sup>n</sup>/n!。可将其写成

[原题](dm-3-review.md#b90)

<a id="b18"></a>

$$
\frac nn\cdot\frac{n}{n-1}\cdot\frac{n}{n-2}\cdots\frac n2\cdot\frac n1.
$$

<a id="b19"></a>

每个因子都大于或等于 1，且最后一个因子是 n。因此比值大于或等于 n。特别地，它不可能以常数 C 为上界。因此无法满足 n<sup>n</sup> 是 O(n!) 的定义条件。

<a id="b20"></a>

<strong>22.</strong> 忽略低阶项，可以看出这些函数的阶用最简形式表示分别为 2<sup>n</sup>, n<sup>2</sup>, 4<sup>n</sup>, n!、3<sup>n</sup> 和 n<sup>4</sup>。它们当中没有两个函数同阶。

[原题](dm-3-review.md#b92)

<a id="b21"></a>

<strong>24.</strong> 我们知道，对数函数的任意次幂都比任何指数大于 0 的幂函数增长得慢，所以这样的 n 值必定存在。先将两边平方，得到 $(\log n)^{2^{101}}<n$，再考虑到式中含有对数，令 n = 2<sup>k</sup>。这样就得到 $k^{2^{101}}<2^k$。两边取对数，得到 2<sup>101</sup> log k &lt; k。令 k = 2<sup>m</sup>，得到 2<sup>101</sup> · m &lt; 2<sup>m</sup>。当 m = 101 时，这个不等式还差一点才能成立。不过，若令 m = 108，则不等式成立，因为 2<sup>7</sup> &gt; 108。因此我们找到的 n 值为 $2^{2^{108}}$，这是一个非常大的数！注意，在分析中我们留下的余地并不多，所以比它小得多的数不可能符合要求。

[原题](dm-3-review.md#b94)

<a id="b22"></a>

<strong>26.</strong> 这些函数中，前五个增长很快，后四个增长较慢，因此可以分两组来分析。当 n 很大时，n 的值远大于 log n 的值，所以在后四个函数中，显然 n<sup>3/2</sup> 增长最快，n<sup>4/3</sup>(log n)<sup>2</sup> 次之。另两个函数有公因子 n，所以问题归结为比较 log n log log n 与 (log n)<sup>3/2</sup>。由于对数远小于其真数，log log n 远小于 log n，因此多出的二分之一次幂占了上风。于是这四个函数的所求顺序为 log n log log n, (log n)<sup>3/2</sup>, n<sup>4/3</sup>(log n)<sup>2</sup>, n<sup>3/2</sup>。再来看列表中增长较快的函数。为方便比较，分别取对数，得到 100n, n<sup>2</sup>, n!, 2<sup>n</sup> 和 (log n)<sup>2</sup>。很容易将它们按大 <em>O</em> 的阶从小到大排列，所以最终答案为

[原题](dm-3-review.md#b96)

<a id="b23"></a>

<math><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi><mo>,</mo></math> <math><mo stretchy="false">(</mo><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi><msup><mo stretchy="false">)</mo><mrow><mn>3</mn><mo>/</mo><mn>2</mn></mrow></msup><mo>,</mo></math> <math><msup><mi>n</mi><mrow><mn>4</mn><mo>/</mo><mn>3</mn></mrow></msup><mo stretchy="false">(</mo><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi><msup><mo stretchy="false">)</mo><mn>2</mn></msup><mo>,</mo></math> <math><msup><mi>n</mi><mrow><mn>3</mn><mo>/</mo><mn>2</mn></mrow></msup><mo>,</mo></math> <math><msup><mi>n</mi><mrow><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi></mrow></msup><mo>,</mo></math> <math><msup><mn>2</mn><mrow><mn>100</mn><mi>n</mi></mrow></msup><mo>,</mo></math> <math><msup><mn>2</mn><mrow><msup><mi>n</mi><mn>2</mn></msup></mrow></msup><mo>,</mo></math> <math><msup><mn>2</mn><mrow><msup><mn>2</mn><mi>n</mi></msup></mrow></msup><mo>,</mo></math> <math><msup><mn>2</mn><mrow><mi>n</mi><mo>!</mo></mrow></msup><mo>.</mo></math>

<a id="b24"></a>

<strong>28.</strong> 这里的贪心算法会给出所需美分数的 c 进制展开式（不过，当金额大于或等于 c<sup>k+1</sup> 时，必须使用面值为 c<sup>k</sup> 的硬币，因为不存在面值为 c<sup>i</sup> 的硬币，其中 i &gt; k)。只要每一位上的数字（c<sup>k</sup> 位上的数字除外）都小于 c，这样的展开式就是唯一的。因此，其他找零方案必然对某个面值使用至少 c 枚硬币。这样的方案显然不可能使硬币总数最少，因为可以用一枚面值为 c<sup>i+1</sup> 的硬币替换 c 枚面值为 c<sup>i</sup> 的硬币。

[原题](dm-3-review.md#b98)

<a id="b25"></a>

<strong>30. a)</strong> 根据提示，先将序列排序，得到 a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>。然后设置从 i := 1 到 n−1 的外层循环，并在其中设置从 j := i + 1 到 n 的内层循环，对每一对这样的 (i, j)，使用二分查找来确定 a<sub>j</sub> − a<sub>i</sub> 是否在排好序的序列中。

[原题](dm-3-review.md#b101)

<a id="b26"></a>

<strong>b)</strong> 回顾一下，排序可在 O(n log n) 时间内完成，二分查找可在 O(log n) 时间内完成。因此循环内所需的时间为 O(n<sup>2</sup> log n)，排序增加的时间可以忽略不计，所以算法的效率为 O(n<sup>2</sup> log n)。这优于蛮力算法，后者显然需要 Ω(n<sup>3</sup>) 的时间。

<a id="b27"></a>

<strong>32.</strong> 我们的证明实质上是对女士拒绝所考察的男士的轮次作归纳。假设算法产生的匹配对男方并非最优；具体来说，假设乔没有与他偏好表上排名最高的可行配偶配对。按照算法，乔首先向他排名最靠前的女士求婚，设这位女士叫丽塔。若她在第一轮拒绝了乔，那是因为她更喜欢另一位男士，设他叫萨姆，而萨姆的首选就是丽塔。这意味着任何让乔与丽塔结婚的匹配都不稳定，因为丽塔和萨姆都会更喜欢对方，胜过各自的配偶。接着，假设丽塔在第一轮暂时保留了乔的求婚请求，但在第二轮为了肯而拒绝乔。肯之所以在第二轮向丽塔求婚，是因为他在第一轮遭到了拒绝。正如我们已经看到的，这意味着不存在使肯与他的首选结婚的稳定匹配。若乔与丽塔结婚，则丽塔和肯就会构成不稳定对。因此，丽塔仍不是乔的可行配偶。 把这个论证逐轮继续下去，就能断定乔事实上与可行配偶中排名最高的人配了对，因为任何拒绝过他的女士若与他结婚，都会成为某个不稳定对的一员。

[原题](dm-3-review.md#b105)

<a id="b28"></a>

还需证明，由男士求婚的延迟接受算法对女方最不利，即每位女士最终都与她偏好表上排名最低的可行配偶配对。假设算法让简与肯配对，而简对肯的排名高于杰里。必须证明杰里不是简的可行配偶。假设存在一种稳定匹配，使简与杰里结婚。由于肯在算法中已经与排名最高的可行配偶配对，因此在这一假设的匹配中，他的妻子必定不如简那样受他喜欢。但这样一来，简和肯就构成了不稳定对。因此不存在这样的匹配。

<a id="b29"></a>

<strong>34.</strong> 由于男女双方的角色互换，这个结论可由练习 32 立即推出。

[原题](dm-3-review.md#b107)

<a id="b30"></a>

<strong>36.</strong> 本题涉及下列论文所研究的问题：V. M. F. Dias、G. D. da Fonseca、C. M. H. de Figueiredo 和 J. L. Szwarcfiter，《配对受限的稳定婚姻问题》，《理论计算机科学》<strong>306</strong> (2003), 391–405。细节过于复杂，这里不作介绍，请参阅该文。

[原题](dm-3-review.md#b113)

<a id="b31"></a>

<strong>38.</strong> 考虑练习 37 的情形。由该题可知，最大延迟时间可以做到 5。若按松弛时间递增的顺序调度作业，则作业 4 将排在第四位，于时刻 65 完成。它的延迟时间将为 10，因而最大延迟时间比前一种调度方案的还要长。

[原题](dm-3-review.md#b119)

<a id="b32"></a>

<strong>40.</strong> 显然，留出任何空闲时间都不会带来好处，因此可以假设各作业紧接着执行。再假设在某个时刻 t<sub>0</sub>，要连续安排两个作业，可以选择它们的先后顺序。作业 A 的处理时间为 t<sub>A</sub>，截止时间为 d<sub>A</sub>；作业 B 的处理时间为 t<sub>B</sub>，截止时间为 d<sub>B</sub>，且 d<sub>A</sub> &gt; d<sub>B</sub>。我们断言，先安排作业 A 没有好处。事实上，除 A 和 B 外，其他作业的延迟时间都与这两个作业的先后顺序无关。假设先安排 A，则它的延迟时间（若有延迟）为 t<sub>0</sub> + t<sub>A</sub> − d<sub>A</sub>。B 的延迟时间（若有延迟）为 t<sub>0</sub> + t<sub>A</sub> + t<sub>B</sub> − d<sub>B</sub>，显然超过前一个值。后一个值也大于 t<sub>0</sub> + t<sub>B</sub> − d<sub>B</sub>（先安排 B 时 B 的延迟时间，若有延迟）和 t<sub>0</sub> + t<sub>A</sub> + t<sub>B</sub> −d<sub>A</sub>（先安排 B 时 A 的延迟时间，若有延迟）。因此，就这两个作业对最大延迟时间可能产生的影响而言，先安排 A 总是更差。由此可见，交换任意两个未按截止时间先后排列的作业，总能得到更好或同样好的调度方案（以最小化最大延迟时间为目标）。因此，按截止时间递增的顺序安排作业，就能得到最优调度方案。

[原题](dm-3-review.md#b121)

<a id="b33"></a>

<strong>42.</strong> 可以将作业 1 和作业 4 分配给处理器 1（负载为 10），将作业 2 和作业 3 分配给处理器 2（负载为 9），将作业 5 分配给处理器 3（负载为 8），这样总完工时间为 10。这已是最优结果，因为要使总完工时间为 9，三个处理器的负载就必须都是 9，而由给定的运行时间显然无法做到这一点。

[原题](dm-3-review.md#b126)

<a id="b34"></a>

<strong>44.</strong> 下面的伪代码把求某一时刻最小负载的操作简写成一条语句。实际执行时，当然可以循环遍历所有 p 个处理器，找出 L<sub>j</sub>（当前负载）最小的一个。输入如题前说明所述。

[原题](dm-3-review.md#b130)

<a id="b35"></a>

```
procedure assign(p, t₁, t₂,..., t_{n})
for j := 1 to p
    L_{j} := 0
for i := 1 to n
    m := the value of j that minimizes L_{j}
    assign job i to processor m
    L_{m} := L_{m} + t_{i}
```

<a id="b36"></a>

<strong>46.</strong> 由练习 43 可知，最小总完工时间 L 满足两个条件：L ≥ max<sub>j</sub> t<sub>j</sub> 和 L ≥ $\frac1p\sum _{j=1}^n t_j$。假设采用这个贪心算法后，处理器 i<sup>∗</sup> 的最终负载最大，并设作业 j<sup>∗</sup> 是最后一个分配给处理器 i<sup>∗</sup> 的作业，使其总负载达到 $T_{i^\ast }$。必须证明 $T_{i^\ast }\le 2L$。当作业 j<sup>∗</sup> 分配给处理器 i<sup>∗</sup> 时，该处理器原有负载为 $T_{i^\ast }-t_{j^\ast }$，这是当时的最小负载，意味着当时每个处理器的负载都至少为 $T_{i^\ast }-t_{j^\ast }$。将所有 p 个处理器的负载相加，得到 $\sum _{i=1}^p T_i\ge p(T_{i^\ast }-t_{j^\ast })$，其中 T<sub>i</sub> 是处理器 i 当时的负载。此式等价于 $T_{i^\ast }-t_{j^\ast }\le \frac1p\sum _{i=1}^p T_i$。但 $\sum _{i=1}^p T_i$ 是当时的总负载，恰好等于迄今已考虑的所有作业的处理时间之和，故它小于或等于 $\sum _{j=1}^n t_j$。将这一点与本解答首句中的第二个不等式结合，得到 $T_{i^\ast }-t_{j^\ast }\le L$。剩下的就是计入作业 j<sup>∗</sup> 对处理器 i<sup>∗</sup> 负载的贡献。由本解答首句中的第一个不等式可知，$t_{j^\ast }\le L$。将这两个不等式相加，得到 $T_{i^\ast }\le 2L$，即得所证。

[原题](dm-3-review.md#b133)
