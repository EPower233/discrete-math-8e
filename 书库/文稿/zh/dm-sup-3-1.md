# 3.1 算法

原版第 1–8 页 · [English](../en/dm-sup-3-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 这个过程不具有有穷性，因为 while 循环会一直执行下去。

[原题](dm-3-1.md#b128)

<a id="b1"></a>

<strong>b)</strong> 这个过程不具有有效性，因为当 n = 0 时，步骤 m := 1/n 无法执行，而这种情况最终必然发生。

<a id="b2"></a>

<strong>c)</strong> 这个过程缺乏确定性，因为始终没有给 i 赋值。

<a id="b3"></a>

<strong>d)</strong> 这个过程缺乏确定性，因为语句没有说明应将 x 赋值为 a 还是 b。

<a id="b4"></a>

<strong>4.</strong> 将答案设为 −∞。令 i 从 1 取到 n − 1，计算表中第 (i + 1) 个元素减去第 i 个元素的差。若该差大于当前答案，就把答案更新为这个差。

[原题](dm-3-1.md#b134)

<a id="b5"></a>

<strong>6.</strong> 需要遍历整个表，统计负数的个数。

[原题](dm-3-1.md#b136)

<a id="b6"></a>

```
procedure negatives(a₁, a₂,..., a_{n} : integers)
k := 0
for i := 1 to n
    if a_{i} < 0 then k := k + 1
return k {表中负整数的个数}
```

<a id="b7"></a>

<strong>8.</strong> 本题类似于练习 7，只需稍作修改，以便记录遇到的最大偶数。

[原题](dm-3-1.md#b138)

<a id="b8"></a>

```
procedure largest even location(a₁, a₂,..., a_{n} : integers)
k := 0
largest := −∞
for i := 1 to n
    if (a_{i} is even and a_{i} > largest) then
        k := i
        largest := a_{i}
return k {所求的位置（若没有偶数则为 0）}
```

<a id="b9"></a>

<strong>10.</strong> 假设当输入 x = 0 时有 n &gt; 0，否则 x<sup>n</sup> 无定义。在这个过程中，令 m = |n|，再按显而易见的方法计算 x<sup>m</sup>。然后，若 n 为负数，就用所得结果的倒数替换原结果。

[原题](dm-3-1.md#b140)

<a id="b10"></a>

```
procedure power(x : real number, n : integer)
m := |n|
power := 1
for i := 1 to m
    power := power · x
if n < 0 then power := 1/power
return power {power = x^{n}}
```

<a id="b11"></a>

<strong>12.</strong> 需要四条赋值语句，每个变量各用一条，开始时还要用一条给临时变量赋值，以免丢失某个原始值。

[原题](dm-3-1.md#b142)

<a id="b12"></a>

```
temp := x
x := y
y := z
z := temp
```

<a id="b13"></a>

<strong>14. a)</strong> 用线性查找时，从表头开始，依次将 7 与 1、3、4、5、6、8、9 和 11 比较。到达表尾仍未找到 7，就断定 7 不在表中。

[原题](dm-3-1.md#b146)

<a id="b14"></a>

<strong>b)</strong> 开始时在整个列表中查找，此时 i = 1，j = n = 8。令 m := 4，将 7 与列表的第四个元素比较。由于 7 &gt; 5，接下来将查找范围限制到列表的后半部分，令 i = 5，j = 8。这次令 m := 6，将 7 与列表的第六个元素比较。由于 7 ≯ 8，接下来将查找范围限制到后半部分的前一半，令 i = 5，j = 6。这次令 m := 5，将 7 与第五个元素比较。由于 7 &gt; 6，现在将查找范围限制到 i = 6 和 j = 6 之间的部分。由于此时 i ≮ j，退出循环。列表的第六个元素不等于 7，所以断定 7 不在列表中。

<a id="b15"></a>

<strong>16.</strong> 用 min 表示迄今找到的最小元素。扫描整个表的过程中，我们会根据需要更新它，因此最后它就是表中的最小元素。

[原题](dm-3-1.md#b148)

<a id="b16"></a>

```
procedure smallest(a₁, a₂,..., a_{n} : natural numbers)
min := a₁
for i := 2 to n
    if a_{i} < min then min := a_{i}
return min {输入中最小的整数}
```

<a id="b17"></a>

<strong>18.</strong> 本题与练习 17 类似。

[原题](dm-3-1.md#b150)

<a id="b18"></a>

```
procedure last smallest(a₁, a₂,..., a_{n} : integers)
min := a₁
location := 1
for i := 2 to n
    if min ≥ a_{i} then
        min := a_{i}
        location := i
return location {表中最小元素最后一次出现的位置}
```

<a id="b19"></a>

<strong>20.</strong> 只需把求最大元素和求最小元素的过程合并起来。

[原题](dm-3-1.md#b152)

<a id="b20"></a>

```
procedure smallest and largest(a₁, a₂,..., a_{n} : integers)
min := a₁
max := a₁
for i := 2 to n
    if a_{i} < min then min := a_{i}
    if a_{i} > max then max := a_{i}
{min 是输入中的最小整数，max 是最大整数}
```

<a id="b21"></a>

<strong>22.</strong> 假设输入是一个符号序列 a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>，其中每个符号要么是字母，要么是空格。用 word 逐步构造最长的单词，用 length 记录其长度。用 λ 表示空单词。

[原题](dm-3-1.md#b154)

<a id="b22"></a>

```
procedure longest word(a₁, a₂,..., a_{n} : symbols)
maxlength := 0
maxword := λ
i := 1
while i ≤ n
    word := λ
    length := 0
    while a_{i} ≠ blank and i ≤ n
        length := length + 1
        word := concatenation of word and a_{i}
        i := i + 1
    if length > max then
        maxlength := length
        maxword := word
    i := i + 1
return maxword {句子中最长的单词}
```

<a id="b23"></a>

<strong>24.</strong> 本题与练习 23 类似。用数组 hit 记录陪域 B 中哪些元素已经被确定为定义域 A 中某个元素的像。若发现已被命中过的元素再次被命中，就断定这个函数不是单射。

[原题](dm-3-1.md#b156)

<a id="b24"></a>

```
procedure one_one(f : function, a₁, a₂,..., a_{n}, b₁, b₂,..., b_{m} : integers)
for i := 1 to m
    hit(b_{i}) := 0
one_one := true
for j := 1 to n
    if hit(f(a_{j})) = 0 then hit(f(a_{j})) := 1
    else one_one := false
return one_one
```

<a id="b25"></a>

<strong>26.</strong> 有两处改动。第一，需要检验 x = a<sub>m</sub> 是否成立（就在算出中点之后，中点下标为 m)，若相等就采取相应行动（即将 i 和 j 都设为 m)。第二，若 x ≯ a<sub>m</sub>，可以把 j 设为 m − 1，原来则是把 j 设为 m。这样做的好处是使每次所考察的“半个”列表缩小得稍快一些，而且基本上一找到所要查找的元素就能停止。

[原题](dm-3-1.md#b158)

<a id="b26"></a>

<strong>28.</strong> 可以把这种方法看作一次完成二分查找的两轮迭代。先将待查元素与表中当前搜索范围的中间元素比较，再与前半部分或后半部分的中间元素比较。这样，下一步只需搜索四个子表之一，每个子表的长度约为原表的四分之一。当表长不超过三时，需要停止迭代并逐一检查。伪代码如下。

[原题](dm-3-1.md#b160)

<a id="b27"></a>

```
procedure tetrary search(x : integer, a₁, a₂,..., a_{n} : increasing integers)
i := 1
j := n
while i < j − 2
    l := ⌊(i + j)/4⌋
    m := ⌊(i + j)/2⌋
    u := ⌊3(i + j)/4⌋
    if x > a_{m} then if x ≤ a_{u} then
            i := m + 1
            j := u
        else i := u + 1
    else if x > a_{l} then
            i := l + 1
            j := m
        else j := l
if x = a_{i} then location := i
else if x = a_{j} then location := j
else if x = a_{⌊(i+j)/2⌋} then l := ocation⌊(i + j)/2⌋
else location := 0
return location {等于 x 的那一项的下标（未找到时为 0）}
```

<a id="b28"></a>

<strong>30.</strong> 下面的算法找出序列中的所有众数，并把它们放入表 L。在算法执行的任何时刻，modecount 都是迄今发现的出现次数最多的元素的出现次数（这些元素保存在表 L)。每当发现出现次数更多的元素时（在主要的内层循环中），就更新 modecount 和 L；每当发现出现次数与当前记录相同的元素时，就将它加入 L。

[原题](dm-3-1.md#b163)

<a id="b29"></a>

```
procedure find all modes(a₁, a₂,..., a_{n} : nondecreasing integers)
modecount := 0
i := 1
while i ≤ n
    value := a_{i}
    count := 1
    while i ≤ n and a_{i} = value
        count := count + 1
        i := i + 1
    if count > modecount then
        modecount := count
        set L to consist just of value
    else if count = modecount then add value to L
return L {所有出现次数最多的值组成的表，它们各出现 modecount 次}
```

<a id="b30"></a>

<strong>32.</strong> 下面的第一个算法把 min 设为第一对数之间的距离，把 a 和 b 分别设为这两个数。然后循环遍历所有满足 1 ≤ i &lt; j ≤ n 的下标对，每当发现更小的距离时，就更新暂定解。第二个算法先将各数排序，这样就只需计算相邻两数之间的距离。

[原题](dm-3-1.md#b167)

<a id="b31"></a>

a) 过程 find closest a(x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>n</sub>：实数)

<a id="b32"></a>

```
min := |x₁ − x₂|
a := x₁
b := x₂
for i := 1 to n − 1
    for j := i + 1 to n
        if |x_{i} − x_{j}| < min then
            min := |x_{i} − x_{j}|
            a := x_{i}
            b := x_{j}
return a, b {彼此最接近的两个值}
```

<a id="b33"></a>

b) 过程 find closest b(x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>n</sub>：实数)

<a id="b34"></a>

```
sort x₁, x₂,..., x_{n} {排序后，x₁ ≤ x₂ ≤ · · · ≤ x_{n}}
min := |x₁ − x₂|
k := 2
for i := 3 to n
    if |x_{k−1} − x_{k}| < min then
        min := |x_{k−1} − x_{k}|
        k := i
return x_{k−1}, x_{k} {彼此最接近的两个值}
```

<a id="b35"></a>

<strong>34.</strong> 下面的算法找出有限整数序列中所有大于此前各项之和的项。我们把它们放入表 L，若有需要，也可以很容易地将它们直接输出。把这些项的下标放入 L，或许比存放这些项本身（即它们的值）更有用，不过为了使做法有所变化，这里仍采用最初的方案。按惯例，空表的元素之和视为 0，因此序列首项被放入 L 当且仅当它为正。

[原题](dm-3-1.md#b171)

<a id="b36"></a>

```
procedure find all biggies(a₁, a₂,..., a_{n} : integers)
set L to be the empty list
sum := 0
i := 1
while i ≤ n
    if a_{i} > sum then append a_{i} to L
    sum := sum + a_{i}
    i := i + 1
return L {序列中所有大于此前各项之和的值组成的表}
```

<a id="b37"></a>

<strong>36.</strong> 总共要扫描五趟。第一趟结束后，表变为 2, 3, 1, 5, 4, 6，因为每一步都会比较并移动 6。第二趟中，2 和 3 不交换，但 3 和 1 交换，5 和 4 也交换，得到 2, 1, 3, 4, 5, 6。第三趟中，2 和 1 交换，得到 1, 2, 3, 4, 5, 6。还要扫描两趟，但这时表已有序，不再发生交换。

[原题](dm-3-1.md#b173)

<a id="b38"></a>

<strong>38.</strong> 过程与练习 37 的解答中给出的相同。下面列出每一步得到的表，同一趟中得到的各表列在同一行。dfkmab, dfkmab, dfkmab, dfkamb, dfkabm　dfkabm, dfkabm, dfakbm, dfabkm　dfabkm, dafbkm, dabfkm　adbfkm, abdfkm　abdfkm

[原题](dm-3-1.md#b175)

<a id="b39"></a>

<strong>40.</strong> 从 6, 2, 3, 1, 5, 4 开始。第一步将 2 插入有序表 6 中的正确位置，得到 2, 6, 3, 1, 5, 4。接着将 3 插入 2, 6，表变为 2, 3, 6, 1, 5, 4。再将 1 插入 2, 3, 6，表变为 1, 2, 3, 6, 5, 4。接着将 5 插入 1, 2, 3, 6，表变为 1, 2, 3, 5, 6, 4。最后将 4 插入 1, 2, 3, 5, 6，表变为 1, 2, 3, 4, 5, 6。每次插入时，从头开始将待插入元素与已排好序的元素逐一比较，直到找到正确的插入位置，然后将从该位置起已排好序的各个元素向表尾移动一个位置。

[原题](dm-3-1.md#b177)

<a id="b40"></a>

<strong>42.</strong> 从 d, f, k, m, a, b 开始。第一步将 f 插入有序表 d 中的正确位置，表不变。类似地，将 k 和 m 分别插入有序表 d, f 和 d, f, k 时，表也不变。接着将 a 插入 d, f, k, m，表变为 a, d, f, k, m, b。最后将 b 插入 a, d, f, k, m，表变为 a, b, d, f, k, m。每次插入时，从头开始将待插入元素与已排好序的元素逐一比较，直到找到正确的插入位置，然后将从该位置起已排好序的各个元素向表尾移动一个位置。

[原题](dm-3-1.md#b179)

<a id="b41"></a>

<strong>44.</strong> 用 minspot 表示剩余元素中最小元素的位置。第 i 趟找到这个位置后，只需交换位置 minspot 与位置 i 处的元素。

[原题](dm-3-1.md#b185)

<a id="b42"></a>

```
procedure selection(a₁, a₂,..., a_{n})
for i := 1 to n − 1
    minspot := i
    for j := i + 1 to n
        if a_{j} < a_{minspot} then minspot := j
    interchange a_{minspot} and a_{i}
{现在表已有序}
```

<a id="b43"></a>

<strong>46.</strong> 执行本节算法 3 给出的二分查找算法，只把最后的检验改为 if x &lt; a<sub>i</sub> then location := i else location := i + 1。

[原题](dm-3-1.md#b187)

<a id="b44"></a>

<strong>48.</strong> 这里只统计表中各数之间的比较，忽略 for 循环为控制迭代所做的比较。表中第二个元素只需与第一个元素比较（换句话说，在算法 5 中，当 j = 2 时，i 只取值 1 就会退出 while 循环）。同样，第三个元素也只需与第一个元素比较。依此类推，直到第 n 个元素也只需与第一个元素比较。因此，比较总次数为 n − 1。就比较次数而言，这是插入排序的最佳情形，但为完成插入而移动元素却要花费多得多的功夫。

[原题](dm-3-1.md#b189)

<a id="b45"></a>

<strong>50.</strong> 对于插入排序，确定 4 的正确位置需要比较一次，3 需要一次，8 需要四次，1 需要一次，5 需要四次，2 需要两次。共比较 13 次。对于二分插入排序，确定 4 的正确位置需要比较一次，3 需要两次，8 需要两次，1 需要三次，5 需要三次，2 需要四次。共比较 15 次。若表很长（且起初并非近乎按递减顺序排列），使用二分插入排序所需的比较次数就会少得多。这里答案看起来「不对」，是因为表太短，二分查找发挥不出效率。

[原题](dm-3-1.md#b192)

<a id="b46"></a>

<strong>52. a)</strong> 这与算法 5 基本相同，只是从另一端开始处理。不过，寻找正确插入位置的同时就可以移动元素，所以伪代码只有一段。

[原题](dm-3-1.md#b194)

<a id="b47"></a>

```
procedure backward insertion sort(a₁, a₂,..., a_{n} : real numbers with n ≥ 2)
for j := 2 to n
    m := a_{j}
    i := j − 1
    while (m < a_{i} and i > 0)
        a_{i+1} := a_{i}
        i := i − 1
    a_{i+1} := m
{a₁, a₂,..., a_{n} 已排好序}
```

<a id="b48"></a>

<strong>b)</strong> 第一趟将 2 与 3 比较，发现 2 较小，因此将 3 向右移动。此时已到表头，循环结束 (i = 0)，插入 2，得到 2, 3, 4, 5, 1, 6。第二趟将 4 与 3 比较，由于 4 &gt; 3，while 循环结束，表不变。类似地，插入 5 时表也不变。第四趟将 1 逐个与前面的元素比较，一直比到表头，每比较一次，就把相应元素向表尾移动，最后将 1 插入正确位置，得到 1, 2, 3, 4, 5, 6。最后一趟表不变。

<a id="b49"></a>

<strong>c)</strong> 由于条件 m &lt; a<sub>i</sub> 一开始就为假，每趟只需比较一次。因此总共比较 n − 1 次。

<a id="b50"></a>

<strong>d)</strong> 第 j 趟需要进行 j − 1 次元素比较，因此比较总次数为 1 + 2 + · · · + (n − 1) = n(n − 1)/2。

<a id="b51"></a>

<strong>54.</strong> 字符串匹配算法的输入为 m = 2, n = 7, T = COVFEFE 和 P = FE。各步如下，用分号分隔：s = 0, j = 1，不匹配；s = 1, j = 1，不匹配；s = 2, j = 1，不匹配；s = 3, j = 1，j = 2, j = 3，「3 是有效移位」；s = 4, j = 1，不匹配；s = 5, j = 1, j = 2, j = 3，「5 是有效移位」。

[原题](dm-3-1.md#b199)

<a id="b52"></a>

<strong>56.</strong> 各小题中都先尽可能多地使用 25 美分硬币，再对余额尽可能多地使用 10 美分硬币，接着是 5 美分硬币，最后是 1 美分硬币。

[原题](dm-3-1.md#b201)

<a id="b53"></a>

<strong>a)</strong> 算法先尽可能多地使用 25 美分硬币，共用三枚，剩下 12 美分。然后尽可能多地使用 10 美分硬币（一枚）和 5 美分硬币（零枚），最后使用两枚 1 美分硬币。

<a id="b54"></a>

<strong>b)</strong> 算法先使用一枚 25 美分硬币，剩下 24 美分，再使用两枚 10 美分硬币，剩下 4 美分，最后使用四枚 1 美分硬币。

<a id="b55"></a>

<strong>c)</strong> 算法先使用三枚 25 美分硬币，剩下 24 美分，再使用两枚 10 美分硬币，剩下 4 美分，最后使用四枚 1 美分硬币。

<a id="b56"></a>

<strong>d)</strong> 算法先使用一枚 25 美分硬币，剩下 8 美分，再使用一枚 5 美分硬币和三枚 1 美分硬币。

<a id="b57"></a>

<strong>58. a)</strong> 算法先尽可能多地使用 25 美分硬币，共用三枚，剩下 12 美分。然后尽可能多地使用 10 美分硬币（一枚），最后使用两枚 1 美分硬币。收银员算法奏效了，因为所得答案与练习 56 相同。

[原题](dm-3-1.md#b211)

<a id="b58"></a>

<strong>b)</strong> 算法先使用一枚 25 美分硬币，剩下 24 美分，再使用两枚 10 美分硬币，剩下 4 美分，最后使用四枚 1 美分硬币。收银员算法奏效了，因为所得答案与练习 56 相同。

<a id="b59"></a>

<strong>c)</strong> 算法先使用三枚 25 美分硬币，剩下 24 美分，再使用两枚 10 美分硬币，剩下 4 美分，最后使用四枚 1 美分硬币。收银员算法奏效了，因为所得答案与练习 56 相同。

<a id="b60"></a>

<strong>d)</strong> 收银员算法会先用一枚 25 美分硬币，剩下 8 美分，再用八枚 1 美分硬币，共九枚硬币。但我们本可以用三枚 10 美分硬币和三枚 1 美分硬币，共六枚硬币。因此，对于这组硬币，收银员算法使用的硬币数并非最少。

<a id="b61"></a>

<strong>60.</strong> 一种思路是举出一个例子，使得先用 12 美分硬币再用 10 美分或 5 美分硬币的做法效率不高。一枚 10 美分硬币和一枚 5 美分硬币合计 15 美分，但收银员算法会用四枚硬币（一枚 12 美分硬币和三枚 1 美分硬币），而非两枚。另一个例子是 29 美分。此时收银员算法会使用一枚 25 美分硬币和四枚 1 美分硬币，改用两枚 12 美分硬币和一枚 5 美分硬币就能做得更好。

[原题](dm-3-1.md#b213)

<a id="b62"></a>

<strong>62.</strong> 下面给出一个有 11 场报告的反例。假设各场报告的起止时间如下：A 1–3，B 3–5，C 5–7，D 7–9，E 2–4，F 2–4，G 2–4，H 4–6，J 6–8，K 6–8，L 6–8。最优安排是报告 A、B、C 和 D。然而，与其他报告时间重叠次数最少的是 H，它只与 B 和 C 重叠（其余每场报告都与另外三场或四场报告重叠）。一旦决定选入报告 H，就再也无法安排四场报告了，因此这个算法不能得到最优解。

[原题](dm-3-1.md#b215)

<a id="b63"></a>

<strong>64.</strong> 如果每位男士都与自己的首选配对，匹配就稳定，因为没有男士会比起自己的配偶更喜欢另一位女士，从而成为不稳定对的一员。因此匹配 (m<sub>1</sub>w<sub>3</sub>, m<sub>2</sub>w<sub>1</sub>, m<sub>3</sub>w<sub>2</sub>) 是稳定的。类似地，如果每位女士都与自己的首选配对，匹配也稳定，因为没有女士会比起自己的配偶更喜欢另一位男士，从而成为不稳定对的一员。因此匹配 (m<sub>1</sub>w<sub>1</sub>, m<sub>2</sub>w<sub>2</sub>, m<sub>3</sub>w<sub>3</sub>) 是稳定的。其余四种匹配中有两种让 m<sub>1</sub> 和 w<sub>2</sub> 配成一对，这不可能稳定，因为 m<sub>1</sub> 喜欢 w<sub>1</sub> 胜过自己的配偶 w<sub>2</sub>，而 w<sub>1</sub> 无论与谁配对，都会更喜欢 m<sub>1</sub>，因为 m<sub>1</sub> 是她的首选。类似地，匹配 (m<sub>1</sub>w<sub>3</sub>, m<sub>2</sub>w<sub>2</sub>, m<sub>3</sub>w<sub>1</sub>) 不稳定，因为存在一对未能如愿配对的男女 m<sub>3</sub>w<sub>3</sub>（双方都更喜欢对方，胜过各自的配偶）。最后，匹配 (m<sub>1</sub>w<sub>1</sub>, m<sub>2</sub>w<sub>3</sub>, m<sub>3</sub>w<sub>2</sub>) 是稳定的，因为每一对都有不拆散的理由：w<sub>1</sub> 与自己的首选配对，因而很满意；m<sub>3</sub> 与自己的首选配对，也很满意；w<sub>3</sub> 只对 m<sub>3</sub> 的偏爱超过自己的配偶，但这位男士喜欢自己的配偶胜过她。

[原题](dm-3-1.md#b219)

<a id="b64"></a>

<strong>66.</strong> 如果某轮 while 循环结束时没有男士被拒绝，练习 65 的解答中给出的算法就会终止。如果出现这种情形，就意味着每位男士恰好有一份求婚请求由某位女士暂时保留，因为他在该轮只向一位女士求婚，而他没有被拒绝，因此他的求婚请求是这位女士唯一暂时保留的请求。由此可知，此时共有 s 份暂时保留的求婚请求，每位男士各一份，所以每位女士都将与唯一的一位男士配对。最后，我们论证 while 循环最多迭代 s<sup>2</sup> 次，因此算法必定终止。事实上，如果一轮 while 循环结束时仍有标记为被拒绝的男士，那么这一轮中一定有男士被拒绝了，因为在求婚阶段（while 循环内的第一个 for 循环）结束时，没有男士被标记为被拒绝。若有男士被拒绝，他的拒绝名单就会增长。因此，除非循环即将终止，否则每执行一轮 while 循环，s<sup>2</sup> 种可能的拒绝中就至少会多出一种被记录下来。（实际上，迭代次数会少于 s<sup>2</sup>，因为没有男士会被最终与他配对的女士拒绝。）还有一个细节需要处理。 有没有可能在某一轮结束时，有一名男士已被所有女士拒绝，导致算法无法继续？我们断言不会。如果某一轮结束时，一名男士已被所有女士拒绝，那么这一轮结束时每位女士手中都有一个暂时保留的求婚请求（来自一位她更喜欢的男士，否则她绝不会拒绝那位可怜的男士）。当然，这些请求都来自不同的男士，因为每位男士在每一轮只求一次婚。这意味着有 s 名男士的求婚请求被暂时保留，所以那位被所有人拒绝的可怜男士实际上并不存在。

[原题](dm-3-1.md#b222)

<a id="b65"></a>

<strong>68. a)</strong> 多数元素占序列全部元素的一半以上。若有两个多数元素，则多数元素在序列中所占的比例就会大于 1（两个分数之和，每个分数都大于 1/2)，这显然不可能。

[原题](dm-3-1.md#b225)

<a id="b66"></a>

<strong>b)</strong> 各步结果如下，用分号隔开。候选多数元素 = 2，计数器 = 1；计数器 = 0；候选多数元素 = 3，计数器 = 1；计数器 = 2；计数器 = 1；计数器 = 2。

<a id="b67"></a>

c) 过程 majority (x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>n</sub>，其中 n 是正整数）

<a id="b68"></a>

```
MC := x₁
c := 1
for i := 2 to n
    if c = 0 then
        MC := x_{i}
        c := 1
    else if x_{i} = MC then c := c + 1
    else c := c − 1
return MC
{若存在多数元素，则 MC 就是该多数元素}
```

<a id="b69"></a>

<strong>d)</strong> 遍历列表，统计 MC 在表中的出现次数。若次数大于 n/2，则 MC 是多数元素，否则不存在多数元素。

<a id="b70"></a>

<strong>70.</strong> 假设有一个程序 S，能够判定一个程序在给定输入下是否会打印数字 1。下面给出一个解决停机问题的算法。给定程序 P 及其输入 I，构造一个程序 P<sup>′</sup>，它与 P 一样，只是从不打印任何东西（即使 P 打印了某些东西），唯一的例外是，如果它即将停机，就在此时打印一个 1，然后停机。于是，P 在某输入下停机当且仅当 P<sup>′</sup> 在同一输入下会打印一个 1。将 P<sup>′</sup> 和 I 输入 S，就能得知 P 在输入 I 下是否停机。由于我们知道停机问题实际上不可解，这就产生了矛盾。因此这样的程序 S 不存在。

[原题](dm-3-1.md#b231)

<a id="b71"></a>

<strong>72.</strong> 这个判定问题没有输入。答案要么总是肯定的，要么总是否定的，取决于那个特定程序在特定输入下是否停机。在前一种情形下，判定过程是“回答是”，在后一种情形下则是“回答否”。

[原题](dm-3-1.md#b233)
