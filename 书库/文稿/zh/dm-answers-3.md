# 第 3 章 · 答案

原版第 1009–1014 页 · [English](../en/dm-answers-3.md) · [目录](../目录.md)

<a id="b0"></a>

## [第 3.1 节](dm-3-1.md)

<a id="b1"></a>

<strong>1.</strong> <em>max</em> := 1, <em>i</em> := 2, <em>max</em> := 8, <em>i</em> := 3, <em>max</em> := 12, <em>i</em> := 4, <em>i</em> := 5, <em>i</em> := 6, <em>i</em> := 7, <em>max</em> := 14, <em>i</em> := 8, <em>i</em> := 9, <em>i</em> := 10, <em>i</em> := 11

[原题](dm-3-1.md#b127)

<a id="b2"></a>

<strong>3.</strong>

[原题](dm-3-1.md#b133)

<a id="b3"></a>

```
procedure AddUp(a₁, … , a_{n}: integers)
sum : = a₁
for i : = 2 to n
   sum := sum + a_{i}
return sum
```

<a id="b4"></a>

<strong>5.</strong>

[原题](dm-3-1.md#b135)

<a id="b5"></a>

```
procedure duplicates(a₁, a₂, … , a_{n}: integers in
   nondecreasing order)
k := 0 {this counts the duplicates}
j := 2
while j ≤ n
  if a_{j} = a_{j}_{−1} then
   k := k + 1
   c_{k} := a_{j}
   while j ≤ n and a_{j} = c_{k}
     j := j + 1
  j := j + 1
{c₁, c₂, … , c_{k} is the desired list}
```

<a id="b6"></a>

<strong>7.</strong>

[原题](dm-3-1.md#b137)

<a id="b7"></a>

```
procedure last even location(a₁,a₂, … ,a_{n}: integers)
k := 0
for i := 1 to n
  if a_{i} is even then k := i
return  if there are no evens
```

<a id="b8"></a>

<strong>9.</strong>

[原题](dm-3-1.md#b139)

<a id="b9"></a>

```
procedure palindrome check(a₁a₂ … a_{n}: string)
answer := true
for i := 1 to ⌊n∕2⌋
  if a_{i} ≠ a_{n}_{+1−}_{i} then answer := false
return answer
```

<a id="b10"></a>

<strong>11.</strong>

[原题](dm-3-1.md#b141)

<a id="b11"></a>

```
procedure interchange(x, y: real numbers)
z := x
x := y
y := z
```

<a id="b12"></a>

所需的赋值次数最少为 3。

<a id="b13"></a>

<strong>13.</strong> 线性查找：<em>i</em>:= 1, <em>i</em>:= 2, <em>i</em>:= 3, <em>i</em>:= 4, <em>i</em>:= 5, <em>i</em>:= 6，<em>i</em>:= 7，location := 7。二分查找：<em>i</em>:= 1, <em>j</em>:= 8, <em>m</em>:= 4，<em>i</em>:= 5, <em>m</em>:= 6, <em>i</em>:= 7, <em>m</em>:= 7, <em>j</em>:= 7，location := 7

[原题](dm-3-1.md#b143)

<a id="b14"></a>

<strong>15.</strong>

[原题](dm-3-1.md#b147)

<a id="b15"></a>

```
procedure insert(x, a₁, a₂, … , a_{n}: integers)
{the list is in order: a₁ ≤ a₂ ≤ ⋯ ≤ a_{n}}
a_{n}_{+1} := x + 1
i := 1
while x > a_{i}
  i := i + 1
for j := 0 to n − i
  a_{n}_{−}_{j}_{+1} := a_{n}_{−}_{j}
a_{i} := x
{x has been inserted into correct position}
```

<a id="b16"></a>

<strong>17.</strong>

[原题](dm-3-1.md#b149)

<a id="b17"></a>

```
procedure first largest(a₁, … , a_{n}: integers)
max := a₁
location := 1
for i := 2 to n
  if max < a_{i} then
   max := a_{i}
   location := i
return location
```

<a id="b18"></a>

<strong>19.</strong>

[原题](dm-3-1.md#b151)

<a id="b19"></a>

```
procedure mean-median-max-min(a, b, c: integers)
mean := (a + b + c)∕ 3
{the six different orderings of a, b, c with respect
  to ≥ will be handled separately}
if a ≥ b then
  if b ≥ c then median := b; max := a; min := c
  ⋮
```

<a id="b20"></a>

```

```

<a id="b21"></a>

（算法的其余部分类似。）

<a id="b22"></a>

<strong>21.</strong>

[原题](dm-3-1.md#b153)

<a id="b23"></a>

```
procedure first-three(a₁, a₂, … , a_{n}: integers)
if a₁ > a₂ then interchange a₁ and a₂
if a₂ > a₃ then interchange a₂ and a₃
if a₁ > a₂ then interchange a₁ and a₂
```

<a id="b24"></a>

<strong>23.</strong>

[原题](dm-3-1.md#b155)

<a id="b25"></a>

```
procedure onto( f : function from A to B, where
   A = {a₁, … , a_{n}}, B = {b₁, … , b_{m}}, a₁, … , a_{n},
   b₁, … , b_{m} are integers)
for i := 1 to m
  hit(b_{i}) := 0
count := 0
for j := 1 to n
  if hit( f (a_{j})) = 0 then
   hit( f (a_{j})) := 1
   count := count + 1
if count = m then return true else return false
```

<a id="b26"></a>

<strong>25.</strong>

[原题](dm-3-1.md#b157)

<a id="b27"></a>

```
procedure ones(a: bit string, a = a₁a₂ … a_{n})
count:= 0
for i := 1 to n
  if a_{i} := 1 then
   count := count + 1
return count
```

> 校注　第 3.1 节第 25 题要求检验每一位是否为 1。if 条件中的赋值符号 := 应为比较符号 =，即 if aᵢ = 1 then。

<a id="b28"></a>

<strong>27.</strong>

[原题](dm-3-1.md#b159)

<a id="b29"></a>

```
procedure ternary search(s: integer, a₁,a₂, … , a_{n}:
  increasing integers)
i := 1
j := n
while i < j − 1
  l := ⌊(i + j)∕3⌋
  u := ⌊2(i + j)∕3⌋
  if x > a_{u} then i := u + 1
  else if x > a_{l} then
   i := l + 1
   j := u
  else j := l
if x = a_{i} then location := i
else if x = a_{j} then location := j
else location := 0
return location  if not found
```

> 校注　第 3.1 节第 27 题的输入名 s 与比较时用的 x 应统一。三等分的是当前区间 \[i, j\]。原式在 i = 5、j = 7 时给出 l = 4、u = 8，两者均越界。可改为 l = i + ⌊(j − i)/3⌋、u = i + ⌊2(j − i)/3⌋。

<a id="b30"></a>

<strong>29.</strong>

[原题](dm-3-1.md#b162)

<a id="b31"></a>

```
procedure find a mode(a₁, a₂, … , a_{n}: nondecreasing
    integers)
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
   mode := value
return mode
```

> 校注　第 3.1 节第 29 题在进入内层循环前尚未移动 i，因此第一次迭代仍统计当前元素。count 的初值应为 0。原写法把每段长度都多算了 1，虽不影响选出的众数，计数本身却不准确。

<a id="b32"></a>

<strong>31.</strong> 假设输入为字符串 <em>a</em><sub>1</sub><em>a</em><sub>2</sub>…<em>a</em><sub><em>n</em></sub> 和 <em>b</em><sub>1</sub><em>b</em><sub>2</sub>…<em>b</em><sub><em>n</em></sub>，其中每个字符都是 A 到 Z 中的一个字母。还假设有函数 index，使得 index(<em>x</em>) 是字母 <em>x</em> 在字母表中的位置（index(‘A’) = 1，…，index(‘Z’) = 26）。a) 将 <em>a</em>-count 和 <em>b</em>-count 初始化为长度均为 26、各项值均为 0 的列表。让 <em>i</em> 从 1 取到 <em>n</em>，每次将 <em>a</em>-count(index(<em>a</em><sub><em>i</em></sub>)) 和 <em>b</em>-count(index(<em>b</em><sub><em>i</em></sub>)) 各加 1。若对从 1 到 26 的所有 <em>i</em> 都有 <em>a</em>-count(<em>i</em>) = <em>b</em>-count(<em>i</em>)，则返回“真”，否则返回“假”。b) 将两个字符串都按字母顺序排序。两个原字符串互为字母重排当且仅当排序后的字符串完全相同。

[原题](dm-3-1.md#b164)

<a id="b33"></a>

<strong>33.</strong>

[原题](dm-3-1.md#b170)

<a id="b34"></a>

```
procedure find duplicate(a₁, a₂, … , a_{n}: integers)
location := 0
i := 2
while i ≤ n and location = 0
  j := 1
  while j < i and location = 0
   if a_{i} = a_{j} then location := i
   else j := j + 1
  i := i + 1
return location
{location is the subscript of the first value that
 repeats a previous value in the sequence}
```

<a id="b35"></a>

<strong>35.</strong>

[原题](dm-3-1.md#b172)

<a id="b36"></a>

```
procedure find decrease(a₁, a₂, … , a_{n}: positive
   integers)
location := 0
i := 2
while i ≤ n and location = 0
  if a_{i} < a_{i}_{−1} then location := i
  else i := i + 1
return location
{location is the subscript of the first value less than
 the immediately preceding one}
```

<a id="b37"></a>

<strong>37.</strong> 第 1 趟结束时为 1, 3, 5, 4, 7。第 2 趟结束时为 1, 3, 4, 5, 7。第 3 趟结束时为 1, 3, 4, 5, 7。第 4 趟结束时为 1, 3, 4, 5, 7

[原题](dm-3-1.md#b174)

<a id="b38"></a>

<strong>39.</strong>

[原题](dm-3-1.md#b176)

<a id="b39"></a>

```
procedure better bubblesort(a₁, … , a_{n}: integers)
i : = 1; done : = false
while i < n and done = false
  done : = true
  for j : = 1 to n − i
   if a_{j} > a_{j}_{+1} then
     interchange a_{j} and a_{j}_{+1}
     done : = false
  i : = i + 1
{a₁, … , a_{n} is in increasing order}
```

<a id="b40"></a>

<strong>41.</strong> 第 1、2、3 趟结束时均为 1, 3, 5, 7, 4。第 4 趟结束时为 1, 3, 4, 5, 7

[原题](dm-3-1.md#b178)

<a id="b41"></a>

<strong>43.</strong> <strong>a)</strong> 1, 5, 4, 3, 2; 1, 2, 4, 3, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5 <strong>b)</strong> 1, 4, 3, 2, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5 <strong>c)</strong> 1, 2, 3, 4, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5

[原题](dm-3-1.md#b181)

<a id="b42"></a>

<strong>45.</strong> 执行本节算法 2 给出的线性查找算法，但将 <em>x</em> ≠ <em>a</em><sub><em>i</em></sub> 换成 <em>x &lt; a</em><sub><em>i</em></sub>，并将 else 子句换成 else location := <em>n</em> + 1。

> 校注　第 3.1 节第 45 题若按本节插入排序使用的递增顺序，扫描应跳过小于 x 的元素。因此算法 2 的循环条件应含 x &gt; aᵢ。原页写的 x &lt; aᵢ 适用于递减顺序。

[原题](dm-3-1.md#b186)

<a id="b43"></a>

<strong>47.</strong> 2 + 3 + 4 + ⋯ + <em>n</em> = (<em>n</em><sup>2</sup> +<em>n</em>−2)∕2

[原题](dm-3-1.md#b188)

<a id="b44"></a>

<strong>49.</strong> 在只含 3 的列表中找出 2 的位置（比较一次），将它插入 3 之前，此时列表为 2, 3, 4, 5, 1, 6。找出 4 的位置（先与 2 比较，再与 3 比较），将它插入，得到 2, 3, 4, 5, 1, 6。找出 5 的位置（先与 3 比较，再与 4 比较），将它插入，得到 2, 3, 4, 5, 1, 6。找出 1 的位置（先与 3 比较，再与 2 比较，然后再与 2 比较一次），将它插入，得到 1, 2, 3, 4, 5, 6。找出 6 的位置（依次与 3、4 和 5 比较），将它插入，得到最终答案 1, 2, 3, 4, 5, 6。

[原题](dm-3-1.md#b191)

<a id="b45"></a>

<strong>51.</strong>

[原题](dm-3-1.md#b193)

<a id="b46"></a>

```
procedure binary insertion sort(a₁, a₂, … , a_{n}:
   real numbers with n ≥ 2)
for j := 2 to n
  {binary search for insertion location i}
  left := 1
  right := j − 1
  while left < right
   middle := ⌊(left + right)∕2⌋
   if a_{j} > a_{middle} then left := middle + 1
   else right := middle
  if a_{j} < a_{left} then i := left else i := left + 1
  {insert a_{j} in location i by moving a_{i} through a_{j}_{−1}
     toward back of list}
  m := a_{j}
  for k := 0 to j − i − 1
   a_{j}_{−}_{k} := a_{j}_{−}_{k}_{−1}
  a_{i} := m
{a₁, a₂, … , a_{n} are sorted}
```

<a id="b47"></a>

<strong>53.</strong> 练习 52 中的变体

[原题](dm-3-1.md#b198)

<a id="b48"></a>

<strong>55.</strong> <em>m</em> = 3, <em>n</em> = 8。<em>s</em> = 0，<em>j</em> = 1，不匹配。<em>s</em> = 1, <em>j</em> = 1, <em>j</em> = 2, <em>j</em> = 3，不匹配。<em>s</em> = 2，<em>j</em> = 1，不匹配。<em>s</em> = 3, <em>j</em> = 1, <em>j</em> = 2，不匹配。<em>s</em> = 4，<em>j</em> = 1，不匹配。<em>s</em> = 5, <em>j</em> = 1, <em>j</em> = 2, <em>j</em> = 3, <em>j</em> = 4，“5 是有效位移”

[原题](dm-3-1.md#b200)

<a id="b49"></a>

<strong>57.</strong> a) 2 枚 25 美分、1 枚 1 美分 b) 2 枚 25 美分、1 枚 10 美分、1 枚 5 美分、4 枚 1 美分 c) 3 枚 25 美分、1 枚 1 美分 d) 2 枚 25 美分、1 枚 10 美分

[原题](dm-3-1.md#b206)

<a id="b50"></a>

<strong>59.</strong> 在 (a)、(c) 和 (d) 中，收银员算法使用的硬币数最少。a) 2 枚 25 美分、1 枚 1 美分 b) 2 枚 25 美分、1 枚 10 美分、9 枚 1 美分 c) 3 枚 25 美分、1 枚 1 美分 d) 2 枚 25 美分、1 枚 10 美分

[原题](dm-3-1.md#b212)

<a id="b51"></a>

<strong>61.</strong> 9:00–9:45、9:50–10:15、10:15–10:45 和 11:00–11:15 这四场报告

[原题](dm-3-1.md#b214)

<a id="b52"></a>

<strong>63.</strong> a) 将报告按开始时间排序。将报告厅依次编号为 1、2、3 等。对每场报告，都将其安排在当前空闲且编号最小的报告厅。b) 如果该算法用了 <em>n</em> 个报告厅，那么第一次分配第 <em>n</em> 个报告厅时就非用它不可（否则就会分配编号更小的报告厅），这意味着当时有 <em>n</em> 场报告同时进行（刚安排的这场报告和当时正在 1 至 <em>n</em> − 1 号报告厅进行的 <em>n</em> − 1 场报告）。

[原题](dm-3-1.md#b216)

<a id="b53"></a>

<strong>65.</strong> 这里假设男方求婚，女方接受求婚或拒绝求婚。

[原题](dm-3-1.md#b221)

<a id="b54"></a>

```
procedure stable(M₁, M₂, … , M_{s}, W₁, W₂, … , W_{s}:
  preference lists)
for i := 1 to s
  mark man i as rejected
for i := 1 to s
  set man i’s rejection list to be empty
for j := 1 to s
  set woman j’s proposal list to be empty
while rejected men remain
  for i := 1 to s
    if man i is marked rejected then add i to the
      proposal list for the woman j who ranks highest
      on his preference list but does not appear on his
      rejection list, and mark i as not rejected
  for j := 1 to s
    if woman j’s proposal list is nonempty then
      remove from j’s proposal list all men i
      except the man i₀ who ranks highest on her
      preference list, and for each such man i mark
      him as rejected and add j to his rejection list
for j := 1 to s
  match j with the one man on j’s proposal list
{This matching is stable.}
```

<a id="b55"></a>

```

```

<a id="b56"></a>

<strong>67.</strong> 如果配对不稳定，就存在一名男子 <em>m</em> 和一名女子 <em>w</em>，使得与自己配对的女子 <em>w</em><sup>′</sup> 相比，<em>m</em> 更喜欢 <em>w</em>，而与自己配对的男子相比，<em>w</em> 更喜欢 <em>m</em>。但 <em>m</em> 一定先向 <em>w</em> 求婚，然后才向 <em>w</em><sup>′</sup> 求婚，因为他更喜欢前者。由于 <em>m</em> 最终没有与 <em>w</em> 配对，她一定拒绝过他。女子只有在收到更满意的求婚时才会拒绝求婚者，最终也会与一名待定的求婚者配对，所以在 <em>w</em> 眼中，与她配对的人一定比 <em>m</em> 更好，这与最初的假设矛盾。因此，婚姻是稳定的。

[原题](dm-3-1.md#b223)

<a id="b57"></a>

<strong>69.</strong> a)（改编自维基百科）设 <em>m</em> 是多数元素。在算法的每一步，若多数元素的候选者为 <em>m</em>，就令 <em>n</em> 等于计数器的值，否则令其等于计数器值的相反数。这样，算法每遇到一个等于 <em>m</em> 的值，<em>n</em> 就会增加 1，每遇到一个不同的值，<em>n</em> 可能增加 1，也可能减少 1。如果 <em>m</em> 确实是多数元素，那么增加的次数就会多于减少的次数，算法结束时 <em>n</em> 就为正。但只有在最后存储的元素是多数元素 <em>m</em> 时，才可能出现这种情况。b) 一个反例是 ABABC。

[原题](dm-3-1.md#b229)

<a id="b58"></a>

<strong>71.</strong> 用两个程序各自的输入并发运行这两个程序，并报告哪个程序停机。

[原题](dm-3-1.md#b232)

<a id="b59"></a>

## [第 3.2 节](dm-3-2.md)

<a id="b60"></a>

<strong>1.</strong> <em>C</em> 和 <em>k</em> 的选取并不唯一。a) <em>C</em> = 1, <em>k</em> = 10 b) <em>C</em> = 4, <em>k</em> = 7 c) 否 d) <em>C</em> = 5, <em>k</em> = 1 e) <em>C</em> = 1, <em>k</em> = 0 f) <em>C</em> = 1, <em>k</em> = 2

[原题](dm-3-2.md#b178)

<a id="b61"></a>

<strong>3.</strong> 对所有 <em>x &gt;</em> 9 都有 <em>x</em><sup>4</sup> + 9<em>x</em><sup>3</sup> + 4<em>x</em> + 7 ≤ 4<em>x</em><sup>4</sup>，可取 <em>C</em> = 4, <em>k</em> = 9

[原题](dm-3-2.md#b192)

<a id="b62"></a>

<strong>5.</strong> 对所有 <em>x &gt;</em> 1 都有 (<em>x</em><sup>2</sup>+1)∕(<em>x</em>+1) = <em>x</em>−1+2∕(<em>x</em>+1) <em>&lt;</em> <em>x</em>，可取 <em>C</em> = 1, <em>k</em> = 1

[原题](dm-3-2.md#b194)

<a id="b63"></a>

<strong>7.</strong> <em>C</em> 和 <em>k</em> 的选取并不唯一。a) <em>n</em> = 3, <em>C</em> = 3, <em>k</em> = 1 b) <em>n</em> = 3，<em>C</em> = 4, <em>k</em> = 1 c) <em>n</em> = 1, <em>C</em> = 2, <em>k</em> = 1 d) <em>n</em> = 0, <em>C</em> = 2, <em>k</em> = 1

[原题](dm-3-2.md#b196)

<a id="b64"></a>

<strong>9.</strong> 对所有 <em>x &gt;</em> 17 都有 <em>x</em><sup>2</sup> + 4<em>x</em> + 17 ≤ 3<em>x</em><sup>3</sup>，所以 <em>x</em><sup>2</sup> + 4<em>x</em> + 17 是 <em>O</em>(<em>x</em><sup>3</sup>)，可取 <em>C</em> = 3, <em>k</em> = 17。然而，若 <em>x</em><sup>3</sup> 是 <em>O</em>(<em>x</em><sup>2</sup> + 4<em>x</em> + 17)，则存在某个 <em>C</em>，使得对所有充分大的 <em>x</em> 都有 <em>x</em><sup>3</sup> ≤ <em>C</em>(<em>x</em><sup>2</sup> + 4<em>x</em> + 17) ≤ 3<em>Cx</em><sup>2</sup>，这就意味着对所有充分大的 <em>x</em> 都有 <em>x</em> ≤ 3<em>C</em>，这是不可能的。因此，<em>x</em><sup>3</sup> 不是 <em>O</em>(<em>x</em><sup>2</sup> + 4<em>x</em> + 17)。

[原题](dm-3-2.md#b206)

<a id="b65"></a>

<strong>11.</strong> 对所有 <em>x &gt;</em> 1 都有 3<em>x</em><sup>4</sup> + 1 ≤ 4<em>x</em><sup>4</sup> = 8(<em>x</em><sup>4</sup>∕2)，所以 3<em>x</em><sup>4</sup> + 1 是 <em>O</em>(<em>x</em><sup>4</sup>∕2)，可取 <em>C</em> = 8，<em>k</em> = 1。又因为对所有 <em>x &gt;</em> 0 都有 <em>x</em><sup>4</sup>∕2 ≤ 3<em>x</em><sup>4</sup> + 1，所以 <em>x</em><sup>4</sup>∕2 是 <em>O</em>(3<em>x</em><sup>4</sup> + 1)，可取 <em>C</em> = 1, <em>k</em> = 0。

[原题](dm-3-2.md#b208)

<a id="b66"></a>

<strong>13.</strong> 由于对所有 <em>n &gt;</em> 0 都有 2<sup><em>n</em></sup> ≤ 3<sup><em>n</em></sup>，所以 2<sup><em>n</em></sup> 是 <em>O</em>(3<sup><em>n</em></sup>)，可取 <em>C</em> = 1, <em>k</em> = 0。然而，若 3<sup><em>n</em></sup> 是 <em>O</em>(2<sup><em>n</em></sup>)，则对某个 <em>C</em>, 3<sup><em>n</em></sup> ≤ <em>C</em> ⋅ 2<sup><em>n</em></sup> 对所有充分大的 <em>n</em> 都成立。这意味着对所有充分大的 <em>n</em> 都有 <em>C</em> ≥ (3∕2)<sup><em>n</em></sup>，这是不可能的。因此，3<sup><em>n</em></sup> 不是 <em>O</em>(2<sup><em>n</em></sup>)。

[原题](dm-3-2.md#b210)

<a id="b67"></a>

<strong>15.</strong> 所有满足下述条件的函数：存在实数 <em>k</em> 和 <em>C</em>，使得当 <em>x &gt; k</em> 时有 |<em>f</em> (<em>x</em>)| ≤ <em>C</em>。也就是说，这些函数 <em>f</em> (<em>x</em>) 对所有充分大的 <em>x</em> 都有界。

[原题](dm-3-2.md#b218)

<a id="b68"></a>

<strong>17.</strong> 存在常数 <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, <em>k</em><sub>1</sub> 和 <em>k</em><sub>2</sub>，使得对所有 <em>x &gt; k</em><sub>1</sub> 都有 |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)|，且对所有 <em>x</em> <em>&gt;</em> <em>k</em><sub>2</sub> 都有 |<em>g</em>(<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>h</em>(<em>x</em>)|。因此，当 <em>x</em> <em>&gt;</em> max(<em>k</em><sub>1</sub><em>, k</em><sub>2</sub>) 时，有 |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| ≤ <em>C</em><sub>1</sub><em>C</em><sub>2</sub>|<em>h</em>(<em>x</em>)|。这表明 <em>f</em> (<em>x</em>) 是 <em>O</em>(<em>h</em>(<em>x</em>))。

[原题](dm-3-2.md#b220)

<a id="b69"></a>

<strong>19.</strong> 2<sup><em>n</em></sup><sup>+1</sup> 是 <em>O</em>(2<sup><em>n</em></sup>)，2<sup>2</sup><sup><em>n</em></sup> 则不是。

[原题](dm-3-2.md#b222)

<a id="b70"></a>

<strong>21.</strong> 1000 log <em>n</em>; $\sqrt{n}$; <em>n</em> log <em>n</em>; <em>n</em><sup>2</sup>∕1,000,000; 2<sup><em>n</em></sup>; 3<sup><em>n</em></sup>; 2<em>n</em>!

[原题](dm-3-2.md#b224)

<a id="b71"></a>

<strong>23.</strong> 使用 <em>n</em> log <em>n</em> 次运算的算法

[原题](dm-3-2.md#b226)

<a id="b72"></a>

<strong>25.</strong> <strong>a)</strong> <em>O</em>(<em>n</em><sup>3</sup>) <strong>b)</strong> <em>O</em>(<em>n</em><sup>5</sup>) <strong>c)</strong> <em>O</em>(<em>n</em><sup>3</sup> ⋅ <em>n</em>!)

[原题](dm-3-2.md#b228)

<a id="b73"></a>

<strong>27.</strong> <strong>a)</strong> <em>O</em>(<em>n</em><sup>2</sup> log <em>n</em>) <strong>b)</strong> <em>O</em>(<em>n</em><sup>2</sup>(log <em>n</em>)<sup>2</sup>) <strong>c)</strong> $O(n^{2^{n}})$

[原题](dm-3-2.md#b236)

<a id="b74"></a>

<strong>29.</strong> a) 既不是 Θ(<em>x</em><sup>2</sup>)，也不是 Ω(<em>x</em><sup>2</sup>) b) 既是 Θ(<em>x</em><sup>2</sup>)，也是 Ω(<em>x</em><sup>2</sup>) c) 既不是 Θ(<em>x</em><sup>2</sup>)，也不是 Ω(<em>x</em><sup>2</sup>) d) 是 Ω(<em>x</em><sup>2</sup>)，但不是 Θ(<em>x</em><sup>2</sup>) e) 是 Ω(<em>x</em><sup>2</sup>)，但不是 Θ(<em>x</em><sup>2</sup>) f) 既是 Ω(<em>x</em><sup>2</sup>)，也是 Θ(<em>x</em><sup>2</sup>)

[原题](dm-3-2.md#b241)

<a id="b75"></a>

<strong>31.</strong> 若 <em>f</em> (<em>x</em>) 是 Θ(<em>g</em>(<em>x</em>))，则存在常数 <em>C</em><sub>1</sub> 和 <em>C</em><sub>2</sub>，使得 <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| ≤ |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)|。于是当 <em>x &gt; k</em> 时，|<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)| 且 |<em>g</em>(<em>x</em>)| ≤ (1∕<em>C</em><sub>1</sub>)|<em>f</em> (<em>x</em>)|。因此 <em>f</em> (<em>x</em>) 是 <em>O</em>(<em>g</em>(<em>x</em>))，且 <em>g</em>(<em>x</em>) 是 <em>O</em>(<em>f</em> (<em>x</em>))。反过来，假设 <em>f</em> (<em>x</em>) 是 <em>O</em>(<em>g</em>(<em>x</em>))，且 <em>g</em>(<em>x</em>) 是 <em>O</em>(<em>f</em> (<em>x</em>))。则存在常数 <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, <em>k</em><sub>1</sub> 和 <em>k</em><sub>2</sub>，使得当 <em>x &gt; k</em><sub>1</sub> 时有 |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)|，当 <em>x &gt; k</em><sub>2</sub> 时有 |<em>g</em>(<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>f</em> (<em>x</em>)|。不妨设 <em>C</em><sub>2</sub> <em>&gt;</em> 0（总可以把 <em>C</em><sub>2</sub> 取得更大）。于是当 <em>x &gt;</em> max(<em>k</em><sub>1</sub><em>, k</em><sub>2</sub>) 时，有 (1∕<em>C</em><sub>2</sub>)|<em>g</em>(<em>x</em>)| ≤ |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)|。因此 <em>f</em> (<em>x</em>) 是 Θ(<em>g</em>(<em>x</em>))。

[原题](dm-3-2.md#b248)

<a id="b76"></a>

<strong>33.</strong> 若 <em>f</em> (<em>x</em>) 是 Θ(<em>g</em>(<em>x</em>))，则 <em>f</em> (<em>x</em>) 既是 <em>O</em>(<em>g</em>(<em>x</em>)) 又是 Ω(<em>g</em>(<em>x</em>))。因此存在正常数 <em>C</em><sub>1</sub>, <em>k</em><sub>1</sub>, <em>C</em><sub>2</sub> 和 <em>k</em><sub>2</sub>，使得对所有 <em>x &gt; k</em><sub>2</sub> 均有 |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)|，且对所有 <em>x</em> <em>&gt;</em> <em>k</em><sub>1</sub> 均有 |<em>f</em> (<em>x</em>)| ≥ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)|。于是只要 <em>x &gt; k</em>，就有 <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| ≤ |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)|，其中 <em>k</em> = max(<em>k</em><sub>1</sub><em>,k</em><sub>2</sub>)。反过来，若存在正常数 <em>C</em><sub>1</sub>、<em>C</em><sub>2</sub> 和 <em>k</em>，使得当 <em>x &gt; k</em> 时有 <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| ≤ |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)|，则取 <em>k</em><sub>1</sub> = <em>k</em><sub>2</sub> = <em>k</em> 就可看出 <em>f</em> (<em>x</em>) 既是 <em>O</em>(<em>g</em>(<em>x</em>)) 又是 Θ(<em>g</em>(<em>x</em>))。

[原题](dm-3-2.md#b250)

<a id="b77"></a>

<strong>35.</strong>

[原题](dm-3-2.md#b253)

<a id="b78"></a>

![Solution · PDF 1012](../../assets/dm/p1012-fig01.svg)

<a id="b79"></a>

<strong>37.</strong> 若 <em>f</em> (<em>x</em>) 是 Θ(1)，则 |<em>f</em> (<em>x</em>)| 介于正常数 <em>C</em><sub>1</sub> 和 <em>C</em><sub>2</sub> 之间。换言之，<em>f</em> (<em>x</em>) 既不能大于某个固定的界，也不能小于该界的相反数，而且它与 0 的距离不能小于某个固定的正数。

[原题](dm-3-2.md#b255)

<a id="b80"></a>

<strong>39.</strong> 因为 <em>f</em> (<em>x</em>) 是 <em>O</em>(<em>g</em>(<em>x</em>))，所以存在常数 <em>C</em> 和 <em>k</em>，使得当 <em>x &gt; k</em> 时有 |<em>f</em> (<em>x</em>)| ≤ <em>C</em>|<em>g</em>(<em>x</em>)|。于是当 <em>x &gt; k</em> 时有 |<em>f</em><sup><em>n</em></sup>(<em>x</em>)| ≤ <em>C</em><sup><em>n</em></sup>|<em>g</em><sup><em>n</em></sup>(<em>x</em>)|，故取常数为 <em>C</em><sup><em>n</em></sup> 即知 <em>f</em><sup><em>n</em></sup>(<em>x</em>) 是 <em>O</em>(<em>g</em><sup><em>n</em></sup>(<em>x</em>))。

[原题](dm-3-2.md#b257)

<a id="b81"></a>

<strong>41.</strong> 因为 <em>f</em> (<em>x</em>) 和 <em>g</em>(<em>x</em>) 都是递增的无界函数，所以可以假设当 <em>x</em> 充分大时，<em>f</em> (<em>x</em>) ≥ 1 且 <em>g</em>(<em>x</em>) ≥ 1。

[原题](dm-3-2.md#b259)

<a id="b82"></a>

存在常数 <em>C</em> 和 <em>k</em>，使得当 <em>x &gt; k</em> 时有 <em>f</em> (<em>x</em>) ≤ <em>Cg</em>(<em>x</em>)。这就意味着当 <em>x</em> 充分大时有 log <em>f</em> (<em>x</em>) ≤ log <em>C</em> + log <em>g</em>(<em>x</em>) <em>&lt;</em> 2 log <em>g</em>(<em>x</em>)。因此 log <em>f</em> (<em>x</em>) 是 <em>O</em>(log <em>g</em>(<em>x</em>))。

<a id="b83"></a>

<strong>43.</strong> 根据定义，存在正常数 $C_{1},C^{\prime}_{1},C_{2},C^{\prime}_{2},k_{1}$、$k^{\prime}_{1},k_{2}$ 和 $k^{\prime}_{2}$，使得 <em>f</em><sub>1</sub>(<em>x</em>) ≥ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| 适用于所有 <em>x &gt; k</em><sub>1</sub>，$f_{1}(x)\leq C^{\prime}_{1}|g(x)|$ 适用于所有 $x>k^{\prime}_{1},f_{2}(x)\geq C_{2}|g(x)|$ 适用于所有 <em>x &gt; k</em><sub>2</sub>，$f_{2}(x)\leq C^{\prime}_{2}|g(x)|$ 适用于所有 $x>k^{\prime}_{2}$。将第一和第三个不等式相加可知，对所有 <em>x &gt; k</em> 都有 <em>f</em><sub>1</sub>(<em>x</em>) + <em>f</em><sub>2</sub>(<em>x</em>) ≥ (<em>C</em><sub>1</sub> + <em>C</em><sub>2</sub>)|<em>g</em>(<em>x</em>)|，其中 <em>k</em> = max(<em>k</em><sub>1</sub><em>, k</em><sub>2</sub>)。将第二和第四个不等式相加可知，对所有 <em>x &gt; k</em><sup>′</sup> 都有 $f_1(x)+f_2(x)\le(C'_1+C'_2)|g(x)|$，其中 $k^{\prime}=\max(k^{\prime}_{1},k^{\prime}_{2})$。因此 <em>f</em><sub>1</sub>(<em>x</em>) + <em>f</em><sub>2</sub>(<em>x</em>) 是 Θ(<em>g</em>(<em>x</em>))。若 <em>f</em><sub>1</sub> 和 <em>f</em><sub>2</sub> 可以取负值，则这一结论不再成立。

[原题](dm-3-2.md#b261)

<a id="b84"></a>

<strong>45.</strong> 该命题为假。令 <em>f</em><sub>1</sub> = <em>x</em><sup>2</sup> +2<em>x, f</em><sub>2</sub>(<em>x</em>) = <em>x</em><sup>2</sup> +<em>x</em>，<em>g</em>(<em>x</em>) = <em>x</em><sup>2</sup>。则 <em>f</em><sub>1</sub>(<em>x</em>) 和 <em>f</em><sub>2</sub>(<em>x</em>) 都是 <em>O</em>(<em>g</em>(<em>x</em>))，但 ( <em>f</em><sub>1</sub> −<em>f</em><sub>2</sub>)(<em>x</em>) 却不是。

[原题](dm-3-2.md#b263)

<a id="b85"></a>

<strong>47.</strong> 取函数 <em>f</em> (<em>n</em>)，使得当 <em>n</em> 为正奇数时 <em>f</em> (<em>n</em>) = <em>n</em>，当 <em>n</em> 为正偶数时 <em>f</em> (<em>n</em>) = 1。再取函数 <em>g</em>(<em>n</em>)，使得当 <em>n</em> 为正奇数时 <em>g</em>(<em>n</em>) = 1，当 <em>n</em> 为正偶数时 <em>g</em>(<em>n</em>) = <em>n</em>。

[原题](dm-3-2.md#b265)

<a id="b86"></a>

<strong>49.</strong> 存在正常数 $C_{1},C_{2},C^{\prime}_{1}$、$C^{\prime}_{2},k_{1},k^{\prime}_{1},k_{2}$ 和 $k^{\prime}_{2}$，使得 |<em>f</em><sub>1</sub>(<em>x</em>)| ≥ <em>C</em><sub>1</sub>|<em>g</em><sub>1</sub>(<em>x</em>)| 适用于所有 $x>k_{1},|f_{1}(x)|\leq C^{\prime}_{1}|g_{1}(x)|$ 适用于所有 $x\geq k^{\prime}_{1},|f_{2}(x)|>C_{2}|g_{2}(x)|$ 适用于所有 <em>x &gt; k</em><sub>2</sub>，$|f_{2}(x)|\leq C^{\prime}_{2}|g_{2}(x)|$ 适用于所有 $x>k^{\prime}_{2}$。因为 <em>f</em><sub>2</sub> 和 <em>g</em><sub>2</sub> 从不为零，所以最后两个不等式可以改写成对所有 <em>x &gt; k</em><sub>2</sub> 都有 |1∕<em>f</em><sub>2</sub>(<em>x</em>)| ≤ (1∕<em>C</em><sub>2</sub>)|1∕<em>g</em><sub>2</sub>(<em>x</em>)|，对所有 <em>x</em> <em>&gt;</em> $k^{\prime}_{2}$ 都有 |1∕<em>f</em><sub>2</sub>(<em>x</em>)| ≥ $(1/C^{\prime}_{2})|1/g_{2}(x)|$。将第一个不等式与改写后的第四个不等式相乘，得到对所有 $x>\max(k_{1},k^{\prime}_{2})$ 都有 $|f_1(x)/f_2(x)|\ge(C_1/C'_2)|g_1(x)/g_2(x)|$。将第二个不等式与改写后的第三个不等式相乘，得到对所有 <em>x &gt;</em> $\max(k^{\prime}_{1},k_{2})$ 都有 $|f_1(x)/f_2(x)|\le(C'_1/C_2)|g_1(x)/g_2(x)|$。由此可知 <em>f</em><sub>1</sub>∕<em>f</em><sub>2</sub> 与 <em>g</em><sub>1</sub>∕<em>g</em><sub>2</sub> 同阶。

[原题](dm-3-2.md#b267)

<a id="b87"></a>

<strong>51.</strong> 存在正常数 $C_{1},C_{2},k_{1},k_{2},k^{\prime}_{1},k^{\prime}_{2}$，使得对所有满足 <em>x &gt; k</em><sub>1</sub> 和 <em>y &gt; k</em><sub>2</sub> 的情形均有 |<em>f</em> (<em>x, y</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x, y</em>)|，且对所有满足 $x>k^{\prime}_{1}$ 和 $y>k^{\prime}_{2}$ 的情形均有 |<em>f</em> (<em>x, y</em>)| ≥ <em>C</em><sub>2</sub>|<em>g</em>(<em>x, y</em>)|。

[原题](dm-3-2.md#b270)

<a id="b88"></a>

<strong>53.</strong> 当 <em>x</em> <em>&gt;</em> 1 且 <em>y &gt;</em> 1 时，(<em>x</em><sup>2</sup> + <em>xy</em> + <em>x</em> log <em>y</em>)<sup>3</sup> <em>&lt;</em> (3<em>x</em><sup>2</sup><em>y</em><sup>3</sup>) = 27<em>x</em><sup>6</sup><em>y</em><sup>3</sup>，因为 <em>x</em><sup>2</sup> <em>&lt;</em> <em>x</em><sup>2</sup><em>y, xy</em> <em>&lt;</em> <em>x</em><sup>2</sup><em>y</em>，且 <em>x</em> log <em>y &lt; x</em><sup>2</sup><em>y</em>。因此 (<em>x</em><sup>2</sup> + <em>xy</em> + <em>x</em> log <em>y</em>)<sup>3</sup> 是 <em>O</em>(<em>x</em><sup>6</sup><em>y</em><sup>3</sup>)。

[原题](dm-3-2.md#b272)

<a id="b89"></a>

<strong>55.</strong> 对任意正实数 <em>x</em> 和 <em>y,</em> ⌊<em>xy</em>⌋ ≤ <em>xy</em>。因此取 <em>C</em> = 1 和 <em>k</em><sub>1</sub> = <em>k</em><sub>2</sub> = 0，由定义可知 ⌊<em>xy</em>⌋ 是 <em>O</em>(<em>xy</em>)。

[原题](dm-3-2.md#b274)

<a id="b90"></a>

<strong>57.</strong> 显然，对所有 <em>n</em> ≥ 2 都有 <em>n</em><sup><em>d</em></sup> <em>&lt; n</em><sup><em>c</em></sup>，故 <em>n</em><sup><em>d</em></sup> 是 <em>O</em>(<em>n</em><sup><em>c</em></sup>)。比值 <em>n</em><sup><em>d</em></sup>∕<em>n</em><sup><em>c</em></sup> = <em>n</em><sup><em>d</em></sup><sup>−</sup><sup><em>c</em></sup> 无界，所以不存在常数 <em>C</em> 使得 <em>n</em> 充分大时有 <em>n</em><sup><em>d</em></sup> ≤ <em>Cn</em><sup><em>c</em></sup>。

> 校注　第 3.2 节第 57 题给定 c &gt; d &gt; 0。答案后半段把两个指数写反了。无界的比值是 nᶜ/nᵈ = nᶜ⁻ᵈ。因此不存在常数 C 能使充分大的 n 都满足 nᶜ ≤ Cnᵈ。

[原题](dm-3-2.md#b276)

<a id="b91"></a>

<strong>59.</strong> 若 <em>f</em> 和 <em>g</em> 是正值函数，且 lim<sub><em>n</em></sub><sub>→∞</sub> <em>f</em> (<em>x</em>)∕<em>g</em>(<em>x</em>) = <em>C &lt;</em> ∞，则当 <em>x</em> 充分大时有 <em>f</em> (<em>x</em>) <em>&lt;</em> (<em>C</em> + 1)<em>g</em>(<em>x</em>)，故 <em>f</em> (<em>n</em>) 是 <em>O</em>(<em>g</em>(<em>n</em>))。若该极限为 ∞，则 <em>f</em> (<em>n</em>) 不是 <em>O</em>(<em>g</em>(<em>n</em>))。这里反复使用洛必达法则可得 lim<sub><em>x</em></sub><sub>→∞</sub> <em>x</em><sup><em>d</em></sup>∕<em>b</em><sup><em>x</em></sup> = 0 和 lim<sub><em>x</em></sub><sub>→∞</sub> <em>b</em><sup><em>x</em></sup>∕<em>x</em><sup><em>d</em></sup> = ∞。

> 校注　第 3.2 节第 59 题的第一个极限中，分子、分母都以 x 为变量，因此极限下标应为 x → ∞。也可把分子、分母统一写成 f(n)、g(n)，保留原来的 n → ∞。

[原题](dm-3-2.md#b278)

<a id="b92"></a>

<strong>61.</strong> 要证明 <em>c</em><sup><em>n</em></sup> 是 <em>O</em>(<em>n</em>!)，不妨假设 <em>c</em> 是大于 1 的整数。我们断言，若 <em>n</em> ≥ <em>c</em><sup>2</sup> +<em>c</em>，则 <em>n</em>! ≥ <em>c</em><sup><em>n</em></sup>。<em>n</em>! 和 <em>c</em><sup><em>n</em></sup> 都有 <em>n</em> 个因子。把 <em>n</em>! 中从 <em>c</em><sup>2</sup> + 1 到 <em>c</em><sup>2</sup> + <em>c</em> 的每一个因子都换成 <em>c</em><sup>2</sup>，只会使乘积变小。不过，此时可把每个这样的因子 <em>c</em><sup>2</sup> 分解为 <em>c</em> ⋅ <em>c</em>，再从中取出一个因子 <em>c</em>，分别与 <em>n</em>! 中从 1 到 <em>c</em> 的各个因子配对。这样一来，<em>n</em>! 的每个因子都大于或等于 <em>c</em>，所以乘积大于或等于 <em>c</em><sup><em>n</em></sup>。要证明 <em>n</em>! 不是 <em>O</em>(<em>c</em><sup><em>n</em></sup>)，考察比值 <em>n</em>!∕<em>c</em><sup><em>n</em></sup>，将其写为 (<em>c</em>!∕<em>c</em><sup><em>c</em></sup>)⋅((<em>c</em>+1)∕<em>c</em>)⋅((<em>c</em>+2)∕<em>c</em>)⋅((<em>c</em>+ 3)∕<em>c</em>) ⋯ ((2<em>c</em>)∕<em>c</em>)⋅((2<em>c</em>+1)∕<em>c</em>) ⋯ (<em>n</em>∕<em>c</em>)。把前 <em>c</em>+1 个因子的乘积视为常数，注意到其余各因子都大于 2。因此，当 <em>n</em> → ∞ 时，该乘积最终会超过 2 的任意大次幂，因而趋于 ∞。所以 <em>n</em>! 不可能以 <em>c</em><sup><em>n</em></sup> 的某个常数倍为上界。

[原题](dm-3-2.md#b280)

<a id="b93"></a>

<strong>63.</strong> a) lim<sub><em>x</em></sub><sub>→∞</sub> <em>x</em><sup>2</sup>∕<em>x</em><sup>3</sup> = lim<sub><em>x</em></sub><sub>→∞</sub> 1∕<em>x</em> = 0<br>b) $\lim_{x\to\infty}\frac{x\log x}{x^{2}}=$ $\lim\nolimits_{x\to\infty}\frac{\log x}{x}=\lim\nolimits_{x\to\infty}\frac{1}{x\ln2}=0$（用洛必达法则）<br>c) $\lim\nolimits_{x\to\infty}\frac{x^2}{2^x}=\lim\nolimits_{x\to\infty}\frac{2x}{2^x\cdot\ln2}=\lim\nolimits_{x\to\infty}$ $\frac{2}{2^{x}\cdot(\ln2)^{2}}=0$（用洛必达法则）<br>d) $\lim_{x\to\infty}\frac{x^{2}+x+1}{x^{2}}=\lim_{x\to\infty}$ $\Big(1+\frac{1}{x}+\frac{1}{x^{2}}\Big)$ = 1 ≠ 0

[原题](dm-3-2.md#b284)

<a id="b94"></a>

<strong>65.</strong>

[原题](dm-3-2.md#b292)

<a id="b95"></a>

![Solution · PDF 1013](../../assets/dm/p1013-fig01.svg)

<a id="b96"></a>

<strong>67.</strong> 否。取 <em>f</em> (<em>x</em>) = 1∕<em>x</em><sup>2</sup> 和 <em>g</em>(<em>x</em>) = 1∕<em>x</em>。

[原题](dm-3-2.md#b294)

<a id="b97"></a>

<strong>69.</strong> a) 因为当 <em>x</em> 充分大时有 lim<sub><em>x</em></sub><sub>→∞</sub> <em>f</em> (<em>x</em>)∕<em>g</em>(<em>x</em>) = 0, |<em>f</em> (<em>x</em>)|∕|<em>g</em>(<em>x</em>)| <em>&lt;</em> 1，所以存在常数 <em>k</em>，使得当 <em>x &gt; k</em> 时有 |<em>f</em> (<em>x</em>)| <em>&lt;</em> |<em>g</em>(<em>x</em>)|。因此 <em>f</em> (<em>x</em>) 是 <em>O</em>(<em>g</em>(<em>x</em>))。b) 令 <em>f</em> (<em>x</em>) = <em>g</em>(<em>x</em>) = <em>x</em>。则 <em>f</em> (<em>x</em>) 是 <em>O</em>(<em>g</em>(<em>x</em>))，但 <em>f</em> (<em>x</em>) 不是 <em>o</em>(<em>g</em>(<em>x</em>))，因为 <em>f</em> (<em>x</em>)∕<em>g</em>(<em>x</em>) = 1。

[原题](dm-3-2.md#b296)

<a id="b98"></a>

<strong>71.</strong> 因为 <em>f</em><sub>2</sub>(<em>x</em>) 是 <em>o</em>(<em>g</em>(<em>x</em>))，由练习 69(a) 可知 <em>f</em><sub>2</sub>(<em>x</em>) 是 <em>O</em>(<em>g</em>(<em>x</em>))。根据推论 1，<em>f</em><sub>1</sub>(<em>x</em>) + <em>f</em><sub>2</sub>(<em>x</em>) 是 <em>O</em>(<em>g</em>(<em>x</em>))。

[原题](dm-3-2.md#b300)

<a id="b99"></a>

<strong>73.</strong> 可以证明，对 <em>i</em> = 0,1, … <em>, n</em> − 1 有 (<em>n</em> − <em>i</em>)(<em>i</em> + 1) ≥ <em>n</em>。于是 (<em>n</em>!)<sup>2</sup> = (<em>n</em> ⋅ 1)((<em>n</em> − 1) ⋅ 2) ⋅ ((<em>n</em> − 2) ⋅ 3) ⋯ (2 ⋅ (<em>n</em> − 1)) ⋅ (1 ⋅ <em>n</em>) ≥ <em>n</em><sup><em>n</em></sup>。因此 2 log <em>n</em>! ≥ <em>n</em> log <em>n</em>。

[原题](dm-3-2.md#b306)

<a id="b100"></a>

<strong>75.</strong> 计算得 log 5! ≈ 6.9 和 (5 log 5)∕4 ≈ 2.9，所以当 <em>n</em> = 5 时不等式成立。假设 <em>n</em> ≥ 6。由于 <em>n</em>! 是从 <em>n</em> 递减到 1 的所有整数的乘积，所以 <em>n</em>! <em>&gt; n</em>(<em>n</em> − 1)(<em>n</em> − 2) ⋯ ⌈<em>n</em>∕2⌉（因为右边至少少了因子 2）。注意，这个乘积中有多于 <em>n</em>∕2 个因子，且每个因子都至少为 <em>n</em>∕2。因此该乘积大于 (<em>n</em>∕2)<sup>(</sup><sup><em>n</em></sup><sup>∕2)</sup>。对不等式两边取 log，得到 log <em>n</em>! <em>&gt;</em> $\log\left(\frac n2\right)^{n/2}=\frac n2\log\frac n2=\frac n2(\log n-1)>(n\log n)/4$，因为由 <em>n &gt;</em> 4 可知 log <em>n</em> − 1 <em>&gt;</em> (log <em>n</em>)∕2。

[原题](dm-3-2.md#b308)

<a id="b101"></a>

<strong>77.</strong> 全都不渐近等价。

[原题](dm-3-2.md#b315)

<a id="b102"></a>

## [第 3.3 节](dm-3-3.md)

<a id="b103"></a>

<strong>1.</strong> <em>O</em>(1)

[原题](dm-3-3.md#b114)

<a id="b104"></a>

<strong>3.</strong> <em>O</em>(<em>n</em><sup>2</sup>)

[原题](dm-3-3.md#b116)

<a id="b105"></a>

<strong>5.</strong> 2<em>n</em> − 1

[原题](dm-3-3.md#b120)

<a id="b106"></a>

<strong>7.</strong> 线性

[原题](dm-3-3.md#b123)

<a id="b107"></a>

<strong>9.</strong> <em>O</em>(<em>n</em>)

[原题](dm-3-3.md#b125)

<a id="b108"></a>

<strong>11.</strong>

[原题](dm-3-3.md#b130)

<a id="b109"></a>

```
a) procedure disjointpair(S₁, S₂, … , S_{n} :
    subsets of {1, 2, … , n})
  answer := false
  for i := 1 to n
    for j := i + 1 to n
      disjoint := true
      for k := 1 to n
        if k ∈ S_{i} and k ∈ S_{j} then disjoint := false
      if disjoint then answer := true
  return answer
```

<a id="b110"></a>

```

```

<a id="b111"></a>

<strong>b)</strong> <em>O</em>(<em>n</em><sup>3</sup>)

<a id="b112"></a>

<strong>13.</strong> a) power := 1<em>, y</em>:= 1；<em>i</em>:= 1，power := 2，<em>y</em>:= 3；<em>i</em>:= 2，power := 4<em>, y</em>:= 15<br>b) 2<em>n</em> 次乘法和 <em>n</em> 次加法

[原题](dm-3-3.md#b136)

<a id="b113"></a>

<strong>15.</strong> <strong>a)</strong> $2^{10^{9}}\approx10^{3\times10^{8}}$ <strong>b)</strong> 10<sup>9</sup> <strong>c)</strong> 3<em>.</em>96 × 10<sup>7</sup> <strong>d)</strong> 3<em>.</em>16 × 10<sup>4</sup> <strong>e)</strong> 29 <strong>f)</strong> 12

[原题](dm-3-3.md#b145)

<a id="b114"></a>

<strong>17.</strong> <strong>a)</strong> $2^{2^{60\cdot10^{12}}}$ <strong>b)</strong> $2^{60\cdot10^{12}}$ <strong>c)</strong> $\lfloor2^{\sqrt{60}\cdot10^{6}}\rfloor\approx2\times10^{2331768}$ <strong>d)</strong> 60<em>,</em>000<em>,</em>000 <strong>e)</strong> 7<em>,</em>745<em>,</em>966 <strong>f)</strong> 45 <strong>g)</strong> 6

[原题](dm-3-3.md#b161)

<a id="b115"></a>

<strong>19.</strong> a) 36 年 b) 13 天 c) 19 分钟

[原题](dm-3-3.md#b174)

<a id="b116"></a>

<strong>21.</strong> a) 增加不到 1 毫秒<br>b) 增加 100 毫秒<br>c) 增加 2<em>n</em> + 1 毫秒<br>d) 增加 3<em>n</em><sup>2</sup> + 3<em>n</em> + 1 毫秒<br>e) 所需时间加倍<br>f) 毫秒数变为原来的 2<sup>2</sup><sup><em>n</em></sup><sup>+1</sup> 倍<br>g) 毫秒数变为原来的 <em>n</em> + 1 倍

[原题](dm-3-3.md#b186)

<a id="b117"></a>

<strong>23.</strong> 平均比较次数为 (3<em>n</em>+ 4)∕2。

[原题](dm-3-3.md#b198)

<a id="b118"></a>

<strong>25.</strong> <em>O</em>(log <em>n</em>)

[原题](dm-3-3.md#b202)

<a id="b119"></a>

<strong>27.</strong> <em>O</em>(<em>n</em>)

[原题](dm-3-3.md#b204)

<a id="b120"></a>

<strong>29.</strong> <em>O</em>(<em>n</em><sup>2</sup>)

[原题](dm-3-3.md#b206)

<a id="b121"></a>

<strong>31.</strong> <em>O</em>(<em>n</em>)

[原题](dm-3-3.md#b208)

<a id="b122"></a>

<strong>33.</strong> <em>O</em>(<em>n</em>)

[原题](dm-3-3.md#b210)

<a id="b123"></a>

<strong>35.</strong> 比较 <em>O</em>(log <em>n</em>) 次，交换 <em>O</em>(<em>n</em><sup>2</sup>) 次

> 校注　第 3.3 节第 35 题问的是整个二分插入排序的最坏情形。O(log n) 只估计一次二分查找的比较次数。第 3.1 节第 51 题的外循环从 2 到 n，合计比较次数为 O(n log n)，移动次数为 O(n²)。

[原题](dm-3-3.md#b212)

<a id="b124"></a>

<strong>37.</strong> <em>O</em>(<em>m</em>(<em>n</em> − <em>m</em>))

> 校注　第 3.3 节第 37 题中，朴素匹配算法检查的偏移量从 0 到 n − m，共 n − m + 1 个。最坏情况下的比较次数应写成 O(m(n − m + 1))。当 n = m 时仍须检查一个位置，原式却给出 0。

[原题](dm-3-3.md#b214)

<a id="b125"></a>

<strong>39.</strong> <strong>a)</strong> <em>O</em>(<em>n</em><sup>2</sup>) <strong>b)</strong> <em>O</em>(<em>n</em> log <em>n</em>)

[原题](dm-3-3.md#b216)

<a id="b126"></a>

<strong>41.</strong> <em>O</em>(<em>n</em><sup>2</sup>2<sup><em>n</em></sup>)

[原题](dm-3-3.md#b219)

<a id="b127"></a>

<strong>43.</strong> a) 加倍 b) 增加 1

[原题](dm-3-3.md#b221)

<a id="b128"></a>

<strong>45.</strong> 使用算法 1，其中 <strong>A</strong> 和 <strong>B</strong> 现在是 <em>n</em> × <em>n</em> 上三角矩阵。将第 1 行的 <em>m</em> 换成 <em>n</em>，并将 <em>q</em> 的迭代范围从原来的 1 到 <em>k</em> 改为仅从 <em>i</em> 到 <em>j</em>。

[原题](dm-3-3.md#b230)

<a id="b129"></a>

<strong>47.</strong> <em>n</em>(<em>n</em> + 1)(<em>n</em> + 2)∕6

[原题](dm-3-3.md#b232)

<a id="b130"></a>

<strong>49.</strong> <strong>A</strong>((<strong>BC</strong>)<strong>D</strong>)

[原题](dm-3-3.md#b235)

<a id="b131"></a>

## 补充练习

<a id="b132"></a>

<strong>1.</strong>

[原题](dm-3-review.md#b62)

<a id="b133"></a>

```
a) procedure last max(a₁, … , a_{n}: integers)
   max := a₁
   last := 1
   i := 2
   while i ≤ n
     if a_{i} ≥ max then
      max := a_{i}
      last := i
     i := i + 1
   return last
```

<a id="b134"></a>

<strong>b)</strong> 比较 2<em>n</em> − 1 = <em>O</em>(<em>n</em>) 次

<a id="b135"></a>

<strong>3.</strong>

[原题](dm-3-review.md#b66)

<a id="b136"></a>

```
a) procedure pair zeros(b₁b₂ … b_{n}: bit string, n ≥ 2)
   x := b₁
   y := b₂
   k := 2
   while k < n and (x ≠ 0 or y ≠ 0)
     k := k + 1
     x := y
     y := b_{k}
   if x = 0 and y = 0 then print “YES”
   else print “NO”
```

<a id="b137"></a>

<strong>b)</strong> <em>O</em>(<em>n</em>)

<a id="b138"></a>

<strong>5.</strong> a) 和 b)

[原题](dm-3-review.md#b70)

<a id="b139"></a>

```
procedure smallest and largest(a₁, a₂, … , a_{n}: integers)
min := a₁
max := a₁
for i := 2 to n
  if a_{i} < min then min := a_{i}
  if a_{i} > max then max := a_{i}
{min is the smallest integer among the input, and max is the
  largest}
```

<a id="b140"></a>

```

```

<a id="b141"></a>

<strong>c)</strong> 2<em>n</em> − 2

<a id="b142"></a>

<strong>7.</strong> 在进行任何比较之前，每个元素都有可能是最大值，也都有可能是最小值。这意味着一共有 2<em>n</em> 种不同的可能性。由于我们要找出唯一的最大值和唯一的最小值，就必须通过比较元素排除其中的 2<em>n</em> − 2 种可能性。根据参与比较的两个元素是否都从未参加过比较，我们把两元素之间的比较分为“初次比较”和“非初次比较”。初次比较排除了较大者为最小值和较小者为最大值这两种可能性。可见，每次初次比较都排除两种可能性，显然也不可能排除更多。非初次比较必须在两个仍有可能为最大值的元素之间，或两个仍有可能为最小值的元素之间进行，且其中至少有一个元素已被排除在另一类候选者之外。例如，我们可能要比较 <em>x</em> 和 <em>y</em>，而已知的仅仅是 <em>x</em> 不可能为最小值。此时若发现 <em>x &gt; y</em>，就只排除了一种可能性，即现在知道 <em>y</em> 不是最大值。 因此，在最坏情况下，非初次比较只能排除一种可能性。（其他非初次比较的情形也类似。）两个从未参加过比较的元素之间的比较至多有 ⌊<em>n</em>∕2⌋ 次，每次排除两种可能性，共排除 2⌊<em>n</em>∕2⌋ 种可能性。因此，在最坏情况下，要得到答案，还需要进行 2<em>n</em>−2−2⌊<em>n</em>∕2⌋ 次比较。如前所述，这些比较每次都只能排除一种可能性，而我们一共需要排除

[原题](dm-3-review.md#b76)

<a id="b143"></a>

2<em>n</em> − 2 种可能性。这样总共需要比较 2<em>n</em> − 2 − 2⌊<em>n</em>∕2⌋ + ⌊<em>n</em>∕2⌋ 次。而 2<em>n</em> − 2 − 2⌊<em>n</em>∕2⌋ + ⌊<em>n</em>∕2⌋ = 2<em>n</em> − 2 − ⌊<em>n</em>∕2⌋ = 2<em>n</em> − 2 + ⌈−<em>n</em>∕2⌉ =⌈2<em>n</em> − <em>n</em>∕2⌉ − 2 = ⌈3<em>n</em>∕2⌉ − 2，正如所求。

<a id="b144"></a>

<strong>9.</strong> 以下算法的最坏情况复杂度为 <em>O</em>(<em>n</em><sup>4</sup>)。

[原题](dm-3-review.md#b78)

<a id="b145"></a>

```
procedure equal sums(a₁, a₂, … , a_{n})
for i := 1 to n
  for j := i + 1 to since we want 
   for k := 1 to n
     for l := k + 1 to since we want 
       if a_{i} + a_{j} = a_{k} + a_{l} and (i, j) ≠ (k, l)
          then output these pairs
```

<a id="b146"></a>

<strong>11.</strong> 第一趟结束时为 3, 1, 4, 5, 2, 6；第二趟结束时为 1, 3, 2, 4, 5, 6；第三趟结束时为 1, 2, 3, 4, 5, 6；第四趟发现无须交换，算法终止。

[原题](dm-3-review.md#b81)

<a id="b147"></a>

<strong>13.</strong> 可能需要遍历表多达 <em>n</em> 趟，每趟进行 <em>O</em>(<em>n</em>) 次比较。因此共进行 <em>O</em>(<em>n</em><sup>2</sup>) 次比较。

[原题](dm-3-review.md#b83)

<a id="b148"></a>

<strong>15.</strong> 因为 log <em>n &lt; n</em>，所以对所有 <em>n &gt;</em> 0 都有 (<em>n</em> log <em>n</em> + <em>n</em><sup>2</sup>)<sup>3</sup> ≤ (<em>n</em><sup>2</sup> + <em>n</em><sup>2</sup>)<sup>3</sup> ≤ (2<em>n</em><sup>2</sup>)<sup>3</sup> = 8<em>n</em><sup>6</sup>。这就证明了 (<em>n</em> log <em>n</em> + <em>n</em><sup>2</sup>)<sup>3</sup> 是 <em>O</em>(<em>n</em><sup>6</sup>)，见证常数为 <em>C</em> = 8 和 <em>k</em> = 0。

[原题](dm-3-review.md#b85)

<a id="b149"></a>

<strong>17.</strong> <em>O</em>(<em>x</em><sup>2</sup>2<sup><em>x</em></sup>)

[原题](dm-3-review.md#b87)

<a id="b150"></a>

<strong>19.</strong> 注意 $\frac{n!}{2^n}=\frac n2\cdot\frac{n-1}{2}\cdots\frac32\cdot\frac22\cdot\frac12>$ $\frac n2\cdot1\cdot1\cdots1\cdot\frac12=\frac n4$。

[原题](dm-3-review.md#b89)

<a id="b151"></a>

<strong>21.</strong> 这些函数全都同阶。

[原题](dm-3-review.md#b91)

<a id="b152"></a>

<strong>23.</strong> 2<sup>107</sup>

[原题](dm-3-review.md#b93)

<a id="b153"></a>

<strong>25.</strong> $(\log n)^2,\ 2^{\sqrt{\log_2 n}},\ n(\log n)^{1001}$, <em>n</em><sup>1</sup><sup>.</sup><sup>0001</sup>, 1<em>.</em>0001<sup><em>n</em></sup>, <em>n</em><sup><em>n</em></sup>

[原题](dm-3-review.md#b95)

<a id="b154"></a>

<strong>27.</strong> 例如，$f(n)=n^{2\lfloor n/2\rfloor+1}$ 和 $g(n)=n^{2\lceil n/2\rceil}$

[原题](dm-3-review.md#b97)

<a id="b155"></a>

<strong>29.</strong>

[原题](dm-3-review.md#b99)

<a id="b156"></a>

```
a) procedure brute(a₁, a₂, … , a_{n} : integers)
   for i := 1 to n − 1
     for j := i + 1 to n
       for k := 1 to n
        if a_{i} + a_{j} = a_{k} then return true
        else return false
```

<a id="b157"></a>

<strong>b)</strong> <em>O</em>(<em>n</em><sup>3</sup>)

<a id="b158"></a>

<strong>31.</strong> 对 <em>m</em><sub>1</sub> 而言是 <em>w</em><sub>1</sub> 和 <em>w</em><sub>2</sub>；对 <em>m</em><sub>2</sub> 而言是 <em>w</em><sub>1</sub> 和 <em>w</em><sub>3</sub>；对 <em>m</em><sub>3</sub> 而言是 <em>w</em><sub>2</sub> 和 <em>w</em><sub>3</sub>；对 <em>w</em><sub>1</sub> 而言是 <em>m</em><sub>1</sub> 和 <em>m</em><sub>2</sub>；对 <em>w</em><sub>2</sub> 而言是 <em>m</em><sub>1</sub> 和 <em>m</em><sub>3</sub>；对 <em>w</em><sub>3</sub> 而言是 <em>m</em><sub>2</sub> 和 <em>m</em><sub>3</sub>

[原题](dm-3-review.md#b104)

<a id="b159"></a>

<strong>33.</strong> 若在某个匹配中，每位女性分配到的都是在其偏好表中排名最高的有效伴侣，则称该匹配为女性最优匹配；若每位男性分配到的都是在其偏好表中排名最低的有效伴侣，则称该匹配为男性最劣匹配。

[原题](dm-3-review.md#b106)

<a id="b160"></a>

<strong>35.</strong> a) 修改[第 3.1 节](dm-3-1.md)[练习 64](dm-3-1.md#b219) 前的说明，使得有 <em>s</em> 位男性 <em>m</em><sub>1</sub><em>, m</em><sub>2</sub>, … <em>, m</em><sub><em>s</em></sub> 和 <em>t</em> 位女性 <em>w</em><sub>1</sub><em>, w</em><sub>2</sub>, … <em>, w</em><sub><em>t</em></sub>。一个匹配包含 min(<em>s, t</em>) 对夫妻。“稳定婚姻”的定义不变，但约定每个人都宁愿与任何一位伴侣配对，也不愿落单。b) 虚构 |<em>s</em>−<em>t</em>| 个人（男性和女性中哪一方人数较少就补充哪一方），使男女人数相同，并把这些虚构的人列在每个人偏好表的末尾。c) 由[第 3.1 节](dm-3-1.md)[练习 67](dm-3-1.md#b223) 立即可得。

[原题](dm-3-review.md#b109)

<a id="b161"></a>

<strong>37.</strong> 5; 15

[原题](dm-3-review.md#b118)

<a id="b162"></a>

<strong>39.</strong> 练习 37 中的第一种情形

[原题](dm-3-review.md#b120)

<a id="b163"></a>

<strong>41.</strong> a) 对 {1, 2, … <em>, n</em>} 的每个子集 <em>S</em>，计算 $\sum_{j\in S}w_{j}$。记录使这个和不超过 <em>W</em> 且尽可能大的子集，并返回该子集作为算法的输出。b) 食品包和便携炉

[原题](dm-3-review.md#b122)

<a id="b164"></a>

<strong>43.</strong> a) 总完工时间总是不小于承担耗时最长作业的处理器的负载，而该负载必定至少为 max<sub><em>j</em></sub><sub>=1</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>…</sub><sub><em>,n</em></sub> <em>t</em><sub><em>j</em></sub>。因此，最短总完工时间也满足此不等式。b) 各处理器完成所有作业所需的工作时间之和（总负载）为 $\sum^{n}_{j=1}t_{j}$。因此，每台处理器的平均负载为 $\frac{1}{p}\sum^{n}_{j=1}t_{j}$。最大负载不可能小于平均负载，所以最短总完工时间至少为这个数。

[原题](dm-3-review.md#b127)

<a id="b165"></a>

<strong>45.</strong> 处理器 1 负责作业 1、4；处理器 2 负责作业 2；处理器 3 负责作业 3、5。

[原题](dm-3-review.md#b131)
