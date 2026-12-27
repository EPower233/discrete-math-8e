# Chapter 3 · Answers

原版第 1009–1014 页 · [中文](../zh/dm-answers-3.md) · [目录](../目录.md)

<a id="b0"></a>

## [Section 3.1](dm-3-1.md)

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

The minimum number of assignments needed is three.

<a id="b13"></a>

<strong>13.</strong> Linear search: <em>i</em> := 1, <em>i</em> := 2, <em>i</em> := 3, <em>i</em> := 4, <em>i</em> := 5, <em>i</em> := 6, <em>i</em> := 7, <em>location</em> := 7; binary search: <em>i</em> := 1, <em>j</em> := 8, <em>m</em> := 4, <em>i</em> := 5, <em>m</em> := 6, <em>i</em> := 7, <em>m</em> := 7, <em>j</em> := 7, <em>location</em> := 7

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

(The rest of the algorithm is similar.)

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

<strong>31.</strong> Assume the input is strings <em>a</em><sub>1</sub><em>a</em><sub>2</sub>…<em>a</em><sub><em>n</em></sub> and <em>b</em><sub>1</sub><em>b</em><sub>2</sub>…<em>b</em><sub><em>n</em></sub>, where each character is a letter, A through Z. Assume also that a function <em>index</em> is available, such that <em>index</em>(<em>x</em>) is the position of the letter <em>x</em> in the alphabet (<em>index</em>(‘A’) = 1, ..., <em>index</em>(‘Z’) = 26). <strong>a)</strong> Initialize <em>a</em><em>-count</em> and <em>b</em><em>-count</em> to be lists of length 26 with all values equal to 0. For <em>i</em> from 1 to <em>n</em> increment <em>a</em><em>-count</em>(<em>index</em>(<em>a</em><sub><em>i</em></sub>)) and <em>b</em><em>-count</em>(<em>index</em>(<em>b</em><sub><em>i</em></sub>)). If <em>a</em><em>-count</em>(<em>i</em>) = <em>b</em><em>-count</em>(<em>i</em>) for all <em>i</em> from 1 to 26, then return “true”; otherwise return “false.” <strong>b)</strong> Sort both strings into alphabetical order. Then the two original strings were anagrams if and only if the sorted strings are identical.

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

<strong>37.</strong> At the end of the first pass: 1, 3, 5, 4, 7; at the end of the second pass: 1, 3, 4, 5, 7; at the end of the third pass: 1, 3, 4, 5, 7; at the end of the fourth pass: 1, 3, 4, 5, 7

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

<strong>41.</strong> At the end of the first, second, and third passes: 1<em>,</em> 3<em>,</em> 5<em>,</em> 7<em>,</em> 4; at the end of the fourth pass: 1<em>,</em> 3<em>,</em> 4<em>,</em> 5<em>,</em> 7

[原题](dm-3-1.md#b178)

<a id="b41"></a>

<strong>43.</strong> <strong>a)</strong> 1, 5, 4, 3, 2; 1, 2, 4, 3, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5 <strong>b)</strong> 1, 4, 3, 2, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5 <strong>c)</strong> 1, 2, 3, 4, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5; 1, 2, 3, 4, 5

[原题](dm-3-1.md#b181)

<a id="b42"></a>

<strong>45.</strong> We carry out the linear search algorithm given as Algorithm 2 in this section, except that we replace <em>x</em> ≠ <em>a</em><sub><em>i</em></sub> by <em>x &lt; a</em><sub><em>i</em></sub>, and we replace the <strong>else</strong> clause with <strong>else</strong> <em>location</em> := <em>n</em> + 1.

> 校注　第 3.1 节第 45 题若按本节插入排序使用的递增顺序，扫描应跳过小于 x 的元素。因此算法 2 的循环条件应含 x &gt; aᵢ。原页写的 x &lt; aᵢ 适用于递减顺序。

[原题](dm-3-1.md#b186)

<a id="b43"></a>

<strong>47.</strong> 2 + 3 + 4 + ⋯ + <em>n</em> = (<em>n</em><sup>2</sup> +<em>n</em>−2)∕2

[原题](dm-3-1.md#b188)

<a id="b44"></a>

<strong>49.</strong> Find the location for the 2 in the list 3 (one comparison), and insert it in front of the 3, so the list now reads 2<em>,</em> 3<em>,</em> 4<em>,</em> 5<em>,</em> 1<em>,</em> 6. Find the location for the 4 (compare it to the 2 and then the 3), and insert it, leaving 2<em>,</em> 3<em>,</em> 4<em>,</em> 5<em>,</em> 1<em>,</em> 6. Find the location for the 5 (compare it to the 3 and then the 4), and insert it, leaving 2<em>,</em> 3<em>,</em> 4<em>,</em> 5<em>,</em> 1<em>,</em> 6. Find the location for the 1 (compare it to the 3 and then the 2 and then the 2 again), and insert it, leaving 1<em>,</em> 2<em>,</em> 3<em>,</em> 4<em>,</em> 5<em>,</em> 6. Find the location for the 6 (compare it to the 3 and then the 4 and then the 5), and insert it, giving the final answer 1<em>,</em> 2<em>,</em> 3<em>,</em> 4<em>,</em> 5<em>,</em> 6.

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

<strong>53.</strong> The variation from Exercise 52

[原题](dm-3-1.md#b198)

<a id="b48"></a>

<strong>55.</strong> <em>m</em> = 3, <em>n</em> = 8; <em>s</em> = 0, <em>j</em> = 1, no match; <em>s</em> = 1, <em>j</em> = 1, <em>j</em> = 2, <em>j</em> = 3, no match; <em>s</em> = 2, <em>j</em> = 1, no match; <em>s</em> = 3, <em>j</em> = 1, <em>j</em> = 2, no match; <em>s</em> = 4, <em>j</em> = 1, no match; <em>s</em> = 5, <em>j</em> = 1, <em>j</em> = 2, <em>j</em> = 3, <em>j</em> = 4, “5 is a valid shift”

[原题](dm-3-1.md#b200)

<a id="b49"></a>

<strong>57.</strong> <strong>a)</strong> Two quarters, one penny <strong>b)</strong> Two quarters, one dime, one nickel, four pennies <strong>c)</strong> Three quarters, one penny <strong>d)</strong> Two quarters, one dime

[原题](dm-3-1.md#b206)

<a id="b50"></a>

<strong>59.</strong> Cashier’s algorithm uses fewest coins in parts (a), (c), and (d). <strong>a)</strong> Two quarters, one penny <strong>b)</strong> Two quarters, one dime, nine pennies <strong>c)</strong> Three quarters, one penny <strong>d)</strong> Two quarters, one dime

[原题](dm-3-1.md#b212)

<a id="b51"></a>

<strong>61.</strong> The 9:00–9:45 talk, the 9:50–10:15 talk, the 10:15–10:45 talk, the 11:00–11:15 talk

[原题](dm-3-1.md#b214)

<a id="b52"></a>

<strong>63.</strong> <strong>a)</strong> Order the talks by starting time. Number the lecture halls 1, 2, 3, and so on. For each talk, assign it to lowest numbered lecture hall that is currently available. <strong>b)</strong> If this algorithm uses <em>n</em> lecture halls, then at the point the <em>n</em>th hall was first assigned, it <em>had</em> to be used (otherwise a lower-numbered hall would have been assigned), which means that <em>n</em> talks were going on simultaneously (this talk just assigned and the <em>n</em> − 1 talks currently in halls 1 through <em>n</em> − 1).

[原题](dm-3-1.md#b216)

<a id="b53"></a>

<strong>65.</strong> Here we assume that the men are the suitors and the women the suitees.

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

<strong>67.</strong> If the assignment is not stable, then there is a man <em>m</em> and a woman <em>w</em> such that <em>m</em> prefers <em>w</em> to the woman <em>w</em><sup>′</sup> with whom he is matched, and <em>w</em> prefers <em>m</em> to the man with whom she is matched. But <em>m</em> must have proposed to <em>w</em> before he proposed to <em>w</em><sup>′</sup>, because he prefers the former. Because <em>m</em> did not end up matched with <em>w</em>, she must have rejected him. Women reject a suitor only when they get a better proposal, and they eventually get matched with a pending suitor, so the woman with whom <em>w</em> is matched must be better in her eyes than <em>m</em>, contradicting our original assumption. Therefore, the marriage is stable.

[原题](dm-3-1.md#b223)

<a id="b57"></a>

<strong>69.</strong> <strong>a)</strong> (adapted from Wikipedia) Let <em>m</em> be the majority element. Let <em>n</em> be a number defined at any step of the algorithm to be either the counter, if the majority candidate is <em>m</em>, or the negative of the counter otherwise. Then at each step in which the algorithm encounters a value equal to <em>m</em>, the value of <em>n</em> will increase by 1, and at each step at which it encounters a different value, the value of <em>n</em> may either increase or decrease by one. If <em>m</em> truly is the majority element, there will be more increases than decreases, and <em>n</em> will be positive at the end of the algorithm. But this can be true only when the final stored element is <em>m</em>, the majority element. <strong>b)</strong> A counterexample is ABABC.

[原题](dm-3-1.md#b229)

<a id="b58"></a>

<strong>71.</strong> Run the two programs on their inputs concurrently and report which one halts.

[原题](dm-3-1.md#b232)

<a id="b59"></a>

## [Section 3.2](dm-3-2.md)

<a id="b60"></a>

<strong>1.</strong> The choices of <em>C</em> and <em>k</em> are not unique. <strong>a)</strong> <em>C</em> = 1, <em>k</em> = 10 <strong>b)</strong> <em>C</em> = 4, <em>k</em> = 7 <strong>c)</strong> No <strong>d)</strong> <em>C</em> = 5, <em>k</em> = 1 <strong>e)</strong> <em>C</em> = 1, <em>k</em> = 0 <strong>f)</strong> <em>C</em> = 1, <em>k</em> = 2

[原题](dm-3-2.md#b178)

<a id="b61"></a>

<strong>3.</strong> <em>x</em><sup>4</sup> + 9<em>x</em><sup>3</sup> + 4<em>x</em> + 7 ≤ 4<em>x</em><sup>4</sup> for all <em>x &gt;</em> 9; witnesses <em>C</em> = 4, <em>k</em> = 9

[原题](dm-3-2.md#b192)

<a id="b62"></a>

<strong>5.</strong> (<em>x</em><sup>2</sup>+1)∕(<em>x</em>+1) = <em>x</em>−1+2∕(<em>x</em>+1) <em>&lt;</em> <em>x</em> for all <em>x &gt;</em> 1; witnesses <em>C</em> = 1, <em>k</em> = 1

[原题](dm-3-2.md#b194)

<a id="b63"></a>

<strong>7.</strong> The choices of <em>C</em> and <em>k</em> are not unique. <strong>a)</strong> <em>n</em> = 3, <em>C</em> = 3, <em>k</em> = 1 <strong>b)</strong> <em>n</em> = 3, <em>C</em> = 4, <em>k</em> = 1 <strong>c)</strong> <em>n</em> = 1, <em>C</em> = 2, <em>k</em> = 1 <strong>d)</strong> <em>n</em> = 0, <em>C</em> = 2, <em>k</em> = 1

[原题](dm-3-2.md#b196)

<a id="b64"></a>

<strong>9.</strong> <em>x</em><sup>2</sup> + 4<em>x</em> + 17 ≤ 3<em>x</em><sup>3</sup> for all <em>x &gt;</em> 17, so <em>x</em><sup>2</sup> + 4<em>x</em> + 17 is <em>O</em>(<em>x</em><sup>3</sup>), with witnesses <em>C</em> = 3, <em>k</em> = 17. However, if <em>x</em><sup>3</sup> were <em>O</em>(<em>x</em><sup>2</sup> + 4<em>x</em> + 17), then <em>x</em><sup>3</sup> ≤ <em>C</em>(<em>x</em><sup>2</sup> + 4<em>x</em> + 17) ≤ 3<em>Cx</em><sup>2</sup> for some <em>C</em>, for all sufficiently large <em>x</em>, which implies that <em>x</em> ≤ 3<em>C</em> for all sufficiently large <em>x</em>, which is impossible. Hence, <em>x</em><sup>3</sup> is not <em>O</em>(<em>x</em><sup>2</sup> + 4<em>x</em> + 17).

[原题](dm-3-2.md#b206)

<a id="b65"></a>

<strong>11.</strong> 3<em>x</em><sup>4</sup> + 1 ≤ 4<em>x</em><sup>4</sup> = 8(<em>x</em><sup>4</sup>∕2) for all <em>x &gt;</em> 1, so 3<em>x</em><sup>4</sup> + 1 is <em>O</em>(<em>x</em><sup>4</sup>∕2), with witnesses <em>C</em> = 8, <em>k</em> = 1. Also <em>x</em><sup>4</sup>∕2 ≤ 3<em>x</em><sup>4</sup> + 1 for all <em>x &gt;</em> 0, so <em>x</em><sup>4</sup>∕2 is <em>O</em>(3<em>x</em><sup>4</sup> + 1), with witnesses <em>C</em> = 1, <em>k</em> = 0.

[原题](dm-3-2.md#b208)

<a id="b66"></a>

<strong>13.</strong> Because 2<sup><em>n</em></sup> ≤ 3<sup><em>n</em></sup> for all <em>n &gt;</em> 0, it follows that 2<sup><em>n</em></sup> is <em>O</em>(3<sup><em>n</em></sup>), with witnesses <em>C</em> = 1, <em>k</em> = 0. However, if 3<sup><em>n</em></sup> were <em>O</em>(2<sup><em>n</em></sup>), then for some <em>C</em>, 3<sup><em>n</em></sup> ≤ <em>C</em> ⋅ 2<sup><em>n</em></sup> for all sufficiently large <em>n</em>. This says that <em>C</em> ≥ (3∕2)<sup><em>n</em></sup> for all sufficiently large <em>n</em>, which is impossible. Hence, 3<sup><em>n</em></sup> is not <em>O</em>(2<sup><em>n</em></sup>).

[原题](dm-3-2.md#b210)

<a id="b67"></a>

<strong>15.</strong> All functions for which there exist real numbers <em>k</em> and <em>C</em> with |<em>f</em> (<em>x</em>)| ≤ <em>C</em> for <em>x &gt; k</em>. These are the functions <em>f</em> (<em>x</em>) that are bounded for all sufficiently large <em>x</em>.

[原题](dm-3-2.md#b218)

<a id="b68"></a>

<strong>17.</strong> There are constants <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, <em>k</em><sub>1</sub>, and <em>k</em><sub>2</sub> such that |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| for all <em>x &gt; k</em><sub>1</sub> and |<em>g</em>(<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>h</em>(<em>x</em>)| for all <em>x</em> <em>&gt;</em> <em>k</em><sub>2</sub>. Hence, for <em>x</em> <em>&gt;</em> max(<em>k</em><sub>1</sub><em>, k</em><sub>2</sub>) it follows that |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| ≤ <em>C</em><sub>1</sub><em>C</em><sub>2</sub>|<em>h</em>(<em>x</em>)|. This shows that <em>f</em> (<em>x</em>) is <em>O</em>(<em>h</em>(<em>x</em>)).

[原题](dm-3-2.md#b220)

<a id="b69"></a>

<strong>19.</strong> 2<sup><em>n</em></sup><sup>+1</sup> is <em>O</em>(2<sup><em>n</em></sup>); 2<sup>2</sup><sup><em>n</em></sup> is not.

[原题](dm-3-2.md#b222)

<a id="b70"></a>

<strong>21.</strong> 1000 log <em>n</em>; $\sqrt{n}$; <em>n</em> log <em>n</em>; <em>n</em><sup>2</sup>∕1,000,000; 2<sup><em>n</em></sup>; 3<sup><em>n</em></sup>; 2<em>n</em>!

[原题](dm-3-2.md#b224)

<a id="b71"></a>

<strong>23.</strong> The algorithm that uses <em>n</em> log <em>n</em> operations

[原题](dm-3-2.md#b226)

<a id="b72"></a>

<strong>25.</strong> <strong>a)</strong> <em>O</em>(<em>n</em><sup>3</sup>) <strong>b)</strong> <em>O</em>(<em>n</em><sup>5</sup>) <strong>c)</strong> <em>O</em>(<em>n</em><sup>3</sup> ⋅ <em>n</em>!)

[原题](dm-3-2.md#b228)

<a id="b73"></a>

<strong>27.</strong> <strong>a)</strong> <em>O</em>(<em>n</em><sup>2</sup> log <em>n</em>) <strong>b)</strong> <em>O</em>(<em>n</em><sup>2</sup>(log <em>n</em>)<sup>2</sup>) <strong>c)</strong> $O(n^{2^{n}})$

[原题](dm-3-2.md#b236)

<a id="b74"></a>

<strong>29.</strong> <strong>a)</strong> Neither Θ(<em>x</em><sup>2</sup>) nor Ω(<em>x</em><sup>2</sup>) <strong>b)</strong> Θ(<em>x</em><sup>2</sup>) and Ω(<em>x</em><sup>2</sup>) <strong>c)</strong> Neither Θ(<em>x</em><sup>2</sup>) nor Ω(<em>x</em><sup>2</sup>) <strong>d)</strong> Ω(<em>x</em><sup>2</sup>), but not Θ(<em>x</em><sup>2</sup>) <strong>e)</strong> Ω(<em>x</em><sup>2</sup>), but not Θ(<em>x</em><sup>2</sup>) <strong>f)</strong> Ω(<em>x</em><sup>2</sup>) and Θ(<em>x</em><sup>2</sup>)

[原题](dm-3-2.md#b241)

<a id="b75"></a>

<strong>31.</strong> If <em>f</em> (<em>x</em>) is Θ(<em>g</em>(<em>x</em>)), then there exist constants <em>C</em><sub>1</sub> and <em>C</em><sub>2</sub> with <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| ≤ |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)|. It follows that |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)| and |<em>g</em>(<em>x</em>)| ≤ (1∕<em>C</em><sub>1</sub>)|<em>f</em> (<em>x</em>)| for <em>x &gt; k</em>. Thus, <em>f</em> (<em>x</em>) is <em>O</em>(<em>g</em>(<em>x</em>)) and <em>g</em>(<em>x</em>) is <em>O</em>(<em>f</em> (<em>x</em>)). Conversely, suppose that <em>f</em> (<em>x</em>) is <em>O</em>(<em>g</em>(<em>x</em>)) and <em>g</em>(<em>x</em>) is <em>O</em>(<em>f</em> (<em>x</em>)). Then there are constants <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, <em>k</em><sub>1</sub>, and <em>k</em><sub>2</sub> such that |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| for <em>x &gt; k</em><sub>1</sub> and |<em>g</em>(<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>f</em> (<em>x</em>)| for <em>x &gt; k</em><sub>2</sub>. We can assume that <em>C</em><sub>2</sub> <em>&gt;</em> 0 (we can always make <em>C</em><sub>2</sub> larger). Then we have (1∕<em>C</em><sub>2</sub>)|<em>g</em>(<em>x</em>)| ≤ |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| for <em>x &gt;</em> max(<em>k</em><sub>1</sub><em>, k</em><sub>2</sub>). Hence, <em>f</em> (<em>x</em>) is Θ(<em>g</em>(<em>x</em>)).

[原题](dm-3-2.md#b248)

<a id="b76"></a>

<strong>33.</strong> If <em>f</em> (<em>x</em>) is Θ(<em>g</em>(<em>x</em>)), then <em>f</em> (<em>x</em>) is both <em>O</em>(<em>g</em>(<em>x</em>)) and Ω(<em>g</em>(<em>x</em>)). Hence, there are positive constants <em>C</em><sub>1</sub>, <em>k</em><sub>1</sub>, <em>C</em><sub>2</sub>, and <em>k</em><sub>2</sub> such that |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)| for all <em>x &gt; k</em><sub>2</sub> and |<em>f</em> (<em>x</em>)| ≥ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| for all <em>x</em> <em>&gt;</em> <em>k</em><sub>1</sub>. It follows that <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| ≤ |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)| whenever <em>x &gt; k</em>, where <em>k</em> = max(<em>k</em><sub>1</sub><em>,k</em><sub>2</sub>). Conversely, if there are positive constants <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, and <em>k</em> such that <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| ≤ |<em>f</em> (<em>x</em>)| ≤ <em>C</em><sub>2</sub>|<em>g</em>(<em>x</em>)| for <em>x &gt; k</em>, then taking <em>k</em><sub>1</sub> = <em>k</em><sub>2</sub> = <em>k</em> shows that <em>f</em> (<em>x</em>) is both <em>O</em>(<em>g</em>(<em>x</em>)) and Θ(<em>g</em>(<em>x</em>)).

[原题](dm-3-2.md#b250)

<a id="b77"></a>

<strong>35.</strong>

[原题](dm-3-2.md#b253)

<a id="b78"></a>

![Solution · PDF 1012](../../assets/dm/p1012-fig01.svg)

<a id="b79"></a>

<strong>37.</strong> If <em>f</em> (<em>x</em>) is Θ(1), then |<em>f</em> (<em>x</em>)| is bounded between positive constants <em>C</em><sub>1</sub> and <em>C</em><sub>2</sub>. In other words, <em>f</em> (<em>x</em>) cannot grow larger than a fixed bound or smaller than the negative of this bound and must not get closer to 0 than some fixed bound.

[原题](dm-3-2.md#b255)

<a id="b80"></a>

<strong>39.</strong> Because <em>f</em> (<em>x</em>) is <em>O</em>(<em>g</em>(<em>x</em>)), there are constants <em>C</em> and <em>k</em> such that |<em>f</em> (<em>x</em>)| ≤ <em>C</em>|<em>g</em>(<em>x</em>)| for <em>x &gt; k</em>. Hence, |<em>f</em><sup><em>n</em></sup>(<em>x</em>)| ≤ <em>C</em><sup><em>n</em></sup>|<em>g</em><sup><em>n</em></sup>(<em>x</em>)| for <em>x &gt; k</em>, so <em>f</em><sup><em>n</em></sup>(<em>x</em>) is <em>O</em>(<em>g</em><sup><em>n</em></sup>(<em>x</em>)) by taking the constant to be <em>C</em><sup><em>n</em></sup>.

[原题](dm-3-2.md#b257)

<a id="b81"></a>

<strong>41.</strong> Because <em>f</em> (<em>x</em>) and <em>g</em>(<em>x</em>) are increasing and unbounded, we can assume <em>f</em> (<em>x</em>) ≥ 1 and <em>g</em>(<em>x</em>) ≥ 1 for sufficiently large <em>x</em>.

[原题](dm-3-2.md#b259)

<a id="b82"></a>

There are constants <em>C</em> and <em>k</em> with <em>f</em> (<em>x</em>) ≤ <em>Cg</em>(<em>x</em>) for <em>x &gt; k</em>. This implies that log <em>f</em> (<em>x</em>) ≤ log <em>C</em> + log <em>g</em>(<em>x</em>) <em>&lt;</em> 2 log <em>g</em>(<em>x</em>) for sufficiently large <em>x</em>. Hence, log <em>f</em> (<em>x</em>) is <em>O</em>(log <em>g</em>(<em>x</em>)).

<a id="b83"></a>

<strong>43.</strong> By definition there are positive constraints $C_{1},C^{\prime}_{1},C_{2},C^{\prime}_{2},k_{1}$, $k^{\prime}_{1},k_{2}$, and $k^{\prime}_{2}$ such that <em>f</em><sub>1</sub>(<em>x</em>) ≥ <em>C</em><sub>1</sub>|<em>g</em>(<em>x</em>)| for all <em>x &gt; k</em><sub>1</sub>, $f_{1}(x)\leq C^{\prime}_{1}|g(x)|$ for all $x>k^{\prime}_{1},f_{2}(x)\geq C_{2}|g(x)|$ for all <em>x &gt; k</em><sub>2</sub>, and $f_{2}(x)\leq C^{\prime}_{2}|g(x)|$ for all $x>k^{\prime}_{2}$. Adding the first and third inequalities shows that <em>f</em><sub>1</sub>(<em>x</em>) + <em>f</em><sub>2</sub>(<em>x</em>) ≥ (<em>C</em><sub>1</sub> + <em>C</em><sub>2</sub>)|<em>g</em>(<em>x</em>)| for all <em>x &gt; k</em> where <em>k</em> = max(<em>k</em><sub>1</sub><em>, k</em><sub>2</sub>). Adding the second and fourth inequalities shows that $f_1(x)+f_2(x)\le(C'_1+C'_2)|g(x)|$ for all <em>x &gt; k</em><sup>′</sup> where $k^{\prime}=\max(k^{\prime}_{1},k^{\prime}_{2})$. Hence, <em>f</em><sub>1</sub>(<em>x</em>) + <em>f</em><sub>2</sub>(<em>x</em>) is Θ(<em>g</em>(<em>x</em>)). This is no longer true if <em>f</em><sub>1</sub> and <em>f</em><sub>2</sub> can assume negative values.

[原题](dm-3-2.md#b261)

<a id="b84"></a>

<strong>45.</strong> This is false. Let <em>f</em><sub>1</sub> = <em>x</em><sup>2</sup> +2<em>x, f</em><sub>2</sub>(<em>x</em>) = <em>x</em><sup>2</sup> +<em>x</em>, and <em>g</em>(<em>x</em>) = <em>x</em><sup>2</sup>. Then <em>f</em><sub>1</sub>(<em>x</em>) and <em>f</em><sub>2</sub>(<em>x</em>) are both <em>O</em>(<em>g</em>(<em>x</em>)), but ( <em>f</em><sub>1</sub> −<em>f</em><sub>2</sub>)(<em>x</em>) is not.

[原题](dm-3-2.md#b263)

<a id="b85"></a>

<strong>47.</strong> Take <em>f</em> (<em>n</em>) to be the function with <em>f</em> (<em>n</em>) = <em>n</em> if <em>n</em> is an odd positive integer and <em>f</em> (<em>n</em>) = 1 if <em>n</em> is an even positive integer and <em>g</em>(<em>n</em>) to be the function with <em>g</em>(<em>n</em>) = 1 if <em>n</em> is an odd positive integer and <em>g</em>(<em>n</em>) = <em>n</em> if <em>n</em> is an even positive integer.

[原题](dm-3-2.md#b265)

<a id="b86"></a>

<strong>49.</strong> There are positive constants $C_{1},C_{2},C^{\prime}_{1}$, $C^{\prime}_{2},k_{1},k^{\prime}_{1},k_{2}$, and $k^{\prime}_{2}$ such that |<em>f</em><sub>1</sub>(<em>x</em>)| ≥ <em>C</em><sub>1</sub>|<em>g</em><sub>1</sub>(<em>x</em>)| for all $x>k_{1},|f_{1}(x)|\leq C^{\prime}_{1}|g_{1}(x)|$ for all $x\geq k^{\prime}_{1},|f_{2}(x)|>C_{2}|g_{2}(x)|$ for all <em>x &gt; k</em><sub>2</sub>, and $|f_{2}(x)|\leq C^{\prime}_{2}|g_{2}(x)|$ for all $x>k^{\prime}_{2}$. Because <em>f</em><sub>2</sub> and <em>g</em><sub>2</sub> are never zero, the last two inequalities can be rewritten as |1∕<em>f</em><sub>2</sub>(<em>x</em>)| ≤ (1∕<em>C</em><sub>2</sub>)|1∕<em>g</em><sub>2</sub>(<em>x</em>)| for all <em>x &gt; k</em><sub>2</sub> and |1∕<em>f</em><sub>2</sub>(<em>x</em>)| ≥ $(1/C^{\prime}_{2})|1/g_{2}(x)|$ for all <em>x</em> <em>&gt;</em> $k^{\prime}_{2}$. Multiplying the first and rewritten fourth inequalities shows that $|f_1(x)/f_2(x)|\ge(C_1/C'_2)|g_1(x)/g_2(x)|$ for all $x>\max(k_{1},k^{\prime}_{2})$, and multiplying the second and rewritten third inequalities gives $|f_1(x)/f_2(x)|\le(C'_1/C_2)|g_1(x)/g_2(x)|$ for all <em>x &gt;</em> $\max(k^{\prime}_{1},k_{2})$. It follows that <em>f</em><sub>1</sub>∕<em>f</em><sub>2</sub> is big-Theta of <em>g</em><sub>1</sub>∕<em>g</em><sub>2</sub>.

[原题](dm-3-2.md#b267)

<a id="b87"></a>

<strong>51.</strong> There exist positive constants $C_{1},C_{2},k_{1},k_{2},k^{\prime}_{1},k^{\prime}_{2}$ such that |<em>f</em> (<em>x, y</em>)| ≤ <em>C</em><sub>1</sub>|<em>g</em>(<em>x, y</em>)| for all <em>x &gt; k</em><sub>1</sub> and <em>y &gt; k</em><sub>2</sub> and |<em>f</em> (<em>x, y</em>)| ≥ <em>C</em><sub>2</sub>|<em>g</em>(<em>x, y</em>)| for all $x>k^{\prime}_{1}$ and $y>k^{\prime}_{2}$.

[原题](dm-3-2.md#b270)

<a id="b88"></a>

<strong>53.</strong> (<em>x</em><sup>2</sup> + <em>xy</em> + <em>x</em> log <em>y</em>)<sup>3</sup> <em>&lt;</em> (3<em>x</em><sup>2</sup><em>y</em><sup>3</sup>) = 27<em>x</em><sup>6</sup><em>y</em><sup>3</sup> for <em>x</em> <em>&gt;</em> 1 and <em>y &gt;</em> 1, because <em>x</em><sup>2</sup> <em>&lt;</em> <em>x</em><sup>2</sup><em>y, xy</em> <em>&lt;</em> <em>x</em><sup>2</sup><em>y</em>, and <em>x</em> log <em>y &lt; x</em><sup>2</sup><em>y</em>. Hence, (<em>x</em><sup>2</sup> + <em>xy</em> + <em>x</em> log <em>y</em>)<sup>3</sup> is <em>O</em>(<em>x</em><sup>6</sup><em>y</em><sup>3</sup>).

[原题](dm-3-2.md#b272)

<a id="b89"></a>

<strong>55.</strong> For all positive real numbers <em>x</em> and <em>y,</em> ⌊<em>xy</em>⌋ ≤ <em>xy</em><em>.</em> Hence, ⌊<em>xy</em>⌋ is <em>O</em>(<em>xy</em>) from the definition, taking <em>C</em> = 1 and <em>k</em><sub>1</sub> = <em>k</em><sub>2</sub> = 0<em>.</em>

[原题](dm-3-2.md#b274)

<a id="b90"></a>

<strong>57.</strong> Clearly <em>n</em><sup><em>d</em></sup> <em>&lt; n</em><sup><em>c</em></sup> for all <em>n</em> ≥ 2; therefore, <em>n</em><sup><em>d</em></sup> is <em>O</em>(<em>n</em><sup><em>c</em></sup>). The ratio <em>n</em><sup><em>d</em></sup>∕<em>n</em><sup><em>c</em></sup> = <em>n</em><sup><em>d</em></sup><sup>−</sup><sup><em>c</em></sup> is unbounded so there is no constant <em>C</em> such that <em>n</em><sup><em>d</em></sup> ≤ <em>Cn</em><sup><em>c</em></sup> for large <em>n</em>.

> 校注　第 3.2 节第 57 题给定 c &gt; d &gt; 0。答案后半段把两个指数写反了。无界的比值是 nᶜ/nᵈ = nᶜ⁻ᵈ。因此不存在常数 C 能使充分大的 n 都满足 nᶜ ≤ Cnᵈ。

[原题](dm-3-2.md#b276)

<a id="b91"></a>

<strong>59.</strong> If <em>f</em> and <em>g</em> are positive-valued functions such that lim<sub><em>n</em></sub><sub>→∞</sub> <em>f</em> (<em>x</em>)∕<em>g</em>(<em>x</em>) = <em>C &lt;</em> ∞, then <em>f</em> (<em>x</em>) <em>&lt;</em> (<em>C</em> + 1)<em>g</em>(<em>x</em>) for large enough <em>x</em>, so <em>f</em> (<em>n</em>) is <em>O</em>(<em>g</em>(<em>n</em>)). If that limit is ∞, then <em>f</em> (<em>n</em>) is not <em>O</em>(<em>g</em>(<em>n</em>)). Here repeated applications of L’Hôpital’s rule shows that lim<sub><em>x</em></sub><sub>→∞</sub> <em>x</em><sup><em>d</em></sup>∕<em>b</em><sup><em>x</em></sup> = 0 and lim<sub><em>x</em></sub><sub>→∞</sub> <em>b</em><sup><em>x</em></sup>∕<em>x</em><sup><em>d</em></sup> = ∞.

> 校注　第 3.2 节第 59 题的第一个极限中，分子、分母都以 x 为变量，因此极限下标应为 x → ∞。也可把分子、分母统一写成 f(n)、g(n)，保留原来的 n → ∞。

[原题](dm-3-2.md#b278)

<a id="b92"></a>

<strong>61.</strong> To show that <em>c</em><sup><em>n</em></sup> is <em>O</em>(<em>n</em>!), assume WLOG that <em>c</em> is an integer greater than 1. Claim that if <em>n</em> ≥ <em>c</em><sup>2</sup> +<em>c</em>, then <em>n</em>! ≥ <em>c</em><sup><em>n</em></sup>. Both <em>n</em>! and <em>c</em><sup><em>n</em></sup> have <em>n</em> factors. Replacing each of the factors from <em>c</em><sup>2</sup> + 1 to <em>c</em><sup>2</sup> + <em>c</em> in <em>n</em>! by <em>c</em><sup>2</sup> only makes the product smaller. But then each of these factors <em>c</em><sup>2</sup> can be factored as <em>c</em> ⋅ <em>c</em> and one of those factors of <em>c</em> moved to pair with the factors 1 through <em>c</em> in <em>n</em>!. At this point every factor of <em>n</em>! is greater than or equal to <em>c</em>, so the product is greater than or equal to <em>c</em><sup><em>n</em></sup>. To show that <em>n</em>! is not <em>O</em>(<em>c</em><sup><em>n</em></sup>), look at the ratio <em>n</em>!∕<em>c</em><sup><em>n</em></sup> and write this as (<em>c</em>!∕<em>c</em><sup><em>c</em></sup>)⋅((<em>c</em>+1)∕<em>c</em>)⋅((<em>c</em>+2)∕<em>c</em>)⋅((<em>c</em>+ 3)∕<em>c</em>) ⋯ ((2<em>c</em>)∕<em>c</em>)⋅((2<em>c</em>+1)∕<em>c</em>) ⋯ (<em>n</em>∕<em>c</em>). Treat the product of the first <em>c</em>+1 factors as a constant and note that every other factor is greater than 2. Thus, the product is greater than an arbitrarily large power of 2 as <em>n</em> → ∞, which therefore approaches ∞. Therefore, <em>n</em>! cannot be bounded by a constant times <em>c</em><sup><em>n</em></sup>.

[原题](dm-3-2.md#b280)

<a id="b93"></a>

<strong>63.</strong> <strong>a)</strong> lim<sub><em>x</em></sub><sub>→∞</sub> <em>x</em><sup>2</sup>∕<em>x</em><sup>3</sup> = lim<sub><em>x</em></sub><sub>→∞</sub> 1∕<em>x</em> = 0<br><strong>b)</strong> $\lim_{x\to\infty}\frac{x\log x}{x^{2}}=$ $\lim\nolimits_{x\to\infty}\frac{\log x}{x}=\lim\nolimits_{x\to\infty}\frac{1}{x\ln2}=0$ (using L’Hôpital’s rule)<br><strong>c)</strong> $\lim\nolimits_{x\to\infty}\frac{x^2}{2^x}=\lim\nolimits_{x\to\infty}\frac{2x}{2^x\cdot\ln2}=\lim\nolimits_{x\to\infty}$ $\frac{2}{2^{x}\cdot(\ln2)^{2}}=0$ (using L’Hôpital’s rule)<br><strong>d)</strong> $\lim_{x\to\infty}\frac{x^{2}+x+1}{x^{2}}=\lim_{x\to\infty}$ $\Big(1+\frac{1}{x}+\frac{1}{x^{2}}\Big)$ = 1 ≠ 0

[原题](dm-3-2.md#b284)

<a id="b94"></a>

<strong>65.</strong>

[原题](dm-3-2.md#b292)

<a id="b95"></a>

![Solution · PDF 1013](../../assets/dm/p1013-fig01.svg)

<a id="b96"></a>

<strong>67.</strong> No. Take <em>f</em> (<em>x</em>) = 1∕<em>x</em><sup>2</sup> and <em>g</em>(<em>x</em>) = 1∕<em>x</em>.

[原题](dm-3-2.md#b294)

<a id="b97"></a>

<strong>69.</strong> <strong>a)</strong> Because lim<sub><em>x</em></sub><sub>→∞</sub> <em>f</em> (<em>x</em>)∕<em>g</em>(<em>x</em>) = 0, |<em>f</em> (<em>x</em>)|∕|<em>g</em>(<em>x</em>)| <em>&lt;</em> 1 for sufficiently large <em>x</em>. Hence, |<em>f</em> (<em>x</em>)| <em>&lt;</em> |<em>g</em>(<em>x</em>)| for <em>x &gt; k</em> for some constant <em>k</em>. Therefore, <em>f</em> (<em>x</em>) is <em>O</em>(<em>g</em>(<em>x</em>)). <strong>b)</strong> Let <em>f</em> (<em>x</em>) = <em>g</em>(<em>x</em>) = <em>x</em>. Then <em>f</em> (<em>x</em>) is <em>O</em>(<em>g</em>(<em>x</em>)), but <em>f</em> (<em>x</em>) is not <em>o</em>(<em>g</em>(<em>x</em>)) because <em>f</em> (<em>x</em>)∕<em>g</em>(<em>x</em>) = 1.

[原题](dm-3-2.md#b296)

<a id="b98"></a>

<strong>71.</strong> Because <em>f</em><sub>2</sub>(<em>x</em>) is <em>o</em>(<em>g</em>(<em>x</em>)), from Exercise 69(a) it follows that <em>f</em><sub>2</sub>(<em>x</em>) is <em>O</em>(<em>g</em>(<em>x</em>)). By Corollary 1, we have <em>f</em><sub>1</sub>(<em>x</em>) + <em>f</em><sub>2</sub>(<em>x</em>) is <em>O</em>(<em>g</em>(<em>x</em>)).

[原题](dm-3-2.md#b300)

<a id="b99"></a>

<strong>73.</strong> We can show that (<em>n</em> − <em>i</em>)(<em>i</em> + 1) ≥ <em>n</em> for <em>i</em> = 0,1, … <em>, n</em> − 1. Hence, (<em>n</em>!)<sup>2</sup> = (<em>n</em> ⋅ 1)((<em>n</em> − 1) ⋅ 2) ⋅ ((<em>n</em> − 2) ⋅ 3) ⋯ (2 ⋅ (<em>n</em> − 1)) ⋅ (1 ⋅ <em>n</em>) ≥ <em>n</em><sup><em>n</em></sup>. Therefore, 2 log <em>n</em>! ≥ <em>n</em> log <em>n</em>.

[原题](dm-3-2.md#b306)

<a id="b100"></a>

<strong>75.</strong> Compute that log 5! ≈ 6<em>.</em>9 and (5 log 5)∕4 ≈ 2<em>.</em>9, so the inequality holds for <em>n</em> = 5. Assume <em>n</em> ≥ 6. Because <em>n</em>! is the product of all the integers from <em>n</em> down to 1, we have <em>n</em>! <em>&gt; n</em>(<em>n</em> − 1)(<em>n</em> − 2) ⋯ ⌈<em>n</em>∕2⌉ (because at least the term 2 is missing). Note that there are more than <em>n</em>∕2 terms in this product, and each term is at least as big as <em>n</em>∕2. Therefore, the product is greater than (<em>n</em>∕2)<sup>(</sup><sup><em>n</em></sup><sup>∕2)</sup>. Taking the log of both sides of the inequality, we have log <em>n</em>! <em>&gt;</em> $\log\left(\frac n2\right)^{n/2}=\frac n2\log\frac n2=\frac n2(\log n-1)>(n\log n)/4$, because <em>n &gt;</em> 4 implies log <em>n</em> − 1 <em>&gt;</em> (log <em>n</em>)∕2.

[原题](dm-3-2.md#b308)

<a id="b101"></a>

<strong>77.</strong> All are not asymptotic.

[原题](dm-3-2.md#b315)

<a id="b102"></a>

## [Section 3.3](dm-3-3.md)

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

<strong>7.</strong> Linear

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

<strong>13.</strong> <strong>a)</strong> <em>power</em> := 1<em>, y</em> := 1; <em>i</em> := 1, <em>power</em> := 2, <em>y</em> := 3; <em>i</em> := 2, <em>power</em> := 4<em>, y</em> := 15<br><strong>b)</strong> 2<em>n</em> multiplications and <em>n</em> additions

[原题](dm-3-3.md#b136)

<a id="b113"></a>

<strong>15.</strong> <strong>a)</strong> $2^{10^{9}}\approx10^{3\times10^{8}}$ <strong>b)</strong> 10<sup>9</sup> <strong>c)</strong> 3<em>.</em>96 × 10<sup>7</sup> <strong>d)</strong> 3<em>.</em>16 × 10<sup>4</sup> <strong>e)</strong> 29 <strong>f)</strong> 12

[原题](dm-3-3.md#b145)

<a id="b114"></a>

<strong>17.</strong> <strong>a)</strong> $2^{2^{60\cdot10^{12}}}$ <strong>b)</strong> $2^{60\cdot10^{12}}$ <strong>c)</strong> $\lfloor2^{\sqrt{60}\cdot10^{6}}\rfloor\approx2\times10^{2331768}$ <strong>d)</strong> 60<em>,</em>000<em>,</em>000 <strong>e)</strong> 7<em>,</em>745<em>,</em>966 <strong>f)</strong> 45 <strong>g)</strong> 6

[原题](dm-3-3.md#b161)

<a id="b115"></a>

<strong>19.</strong> <strong>a)</strong> 36 years <strong>b)</strong> 13 days <strong>c)</strong> 19 minutes

[原题](dm-3-3.md#b174)

<a id="b116"></a>

<strong>21.</strong> <strong>a)</strong> Less than 1 millisecond more<br><strong>b)</strong> 100 milliseconds more<br><strong>c)</strong> 2<em>n</em> + 1 milliseconds more<br><strong>d)</strong> 3<em>n</em><sup>2</sup> + 3<em>n</em> + 1 milliseconds more<br><strong>e)</strong> Twice as much time<br><strong>f)</strong> 2<sup>2</sup><sup><em>n</em></sup><sup>+1</sup> times as many milliseconds<br><strong>g)</strong> <em>n</em> + 1 times as many milliseconds

[原题](dm-3-3.md#b186)

<a id="b117"></a>

<strong>23.</strong> The average number of comparisons is (3<em>n</em>+ 4)∕2.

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

<strong>35.</strong> <em>O</em>(log <em>n</em>) comparisons; <em>O</em>(<em>n</em><sup>2</sup>) swaps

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

<strong>43.</strong> <strong>a)</strong> doubles <strong>b)</strong> increases by 1

[原题](dm-3-3.md#b221)

<a id="b128"></a>

<strong>45.</strong> Use Algorithm 1, where <strong>A</strong> and <strong>B</strong> are now <em>n</em> × <em>n</em> upper triangular matrices, by replacing <em>m</em> by <em>n</em> in line 1, and having <em>q</em> iterate only from <em>i</em> to <em>j</em>, rather than from 1 to <em>k</em>.

[原题](dm-3-3.md#b230)

<a id="b129"></a>

<strong>47.</strong> <em>n</em>(<em>n</em> + 1)(<em>n</em> + 2)∕6

[原题](dm-3-3.md#b232)

<a id="b130"></a>

<strong>49.</strong> <strong>A</strong>((<strong>BC</strong>)<strong>D</strong>)

[原题](dm-3-3.md#b235)

<a id="b131"></a>

## Supplementary Exercises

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

<strong>b)</strong> 2<em>n</em> − 1 = <em>O</em>(<em>n</em>) comparisons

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

<strong>5.</strong> <strong>a)</strong> and <strong>b)</strong>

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

<strong>7.</strong> Before any comparisons are done, there is a possibility that each element could be the maximum and a possibility that it could be the minimum. This means that there are 2<em>n</em> different possibilities, and 2<em>n</em> − 2 of them have to be eliminated through comparisons of elements, because we need to find the unique maximum and the unique minimum. We classify comparisons of two elements as “virgin” or “nonvirgin,” depending on whether or not both elements being compared have been in any previous comparison. A virgin comparison eliminates the possibility that the larger one is the minimum and that the smaller one is the maximum; thus, each virgin comparison eliminates two possibilities, but it clearly cannot do more. A nonvirgin comparison must be between two elements that are still in the running to be the maximum or two elements that are still in the running to be the minimum, and at least one of these elements must <em>not</em> be in the running for the other category. For example, we might be comparing <em>x</em> and <em>y</em>, where all we know is that <em>x</em> has been eliminated as the minimum. If we find that <em>x &gt; y</em> in this case, then only one possibility has been ruled out—we now know that <em>y</em> is not the maximum. Thus, in the worst case, a nonvirgin comparison eliminates only one possibility. (The cases of other nonvirgin comparisons are similar.) Now there are at most ⌊<em>n</em>∕2⌋ comparisons of elements that have not been compared before, each removing two possibilities; they remove 2⌊<em>n</em>∕2⌋ possibilities altogether. Therefore, we need 2<em>n</em>−2−2⌊<em>n</em>∕2⌋ more comparisons that, as we have argued, can remove only one possibility each, in order to find the answers in the worst case, because

[原题](dm-3-review.md#b76)

<a id="b143"></a>

2<em>n</em> − 2 possibilities have to be eliminated. This gives us a total of 2<em>n</em> − 2 − 2⌊<em>n</em>∕2⌋ + ⌊<em>n</em>∕2⌋ comparisons in all. But 2<em>n</em> − 2 − 2⌊<em>n</em>∕2⌋ + ⌊<em>n</em>∕2⌋ = 2<em>n</em> − 2 − ⌊<em>n</em>∕2⌋ = 2<em>n</em> − 2 + ⌈−<em>n</em>∕2⌉ =⌈2<em>n</em> − <em>n</em>∕2⌉ − 2 = ⌈3<em>n</em>∕2⌉ − 2, as desired.

<a id="b144"></a>

<strong>9.</strong> The following algorithm has worst-case complexity <em>O</em>(<em>n</em><sup>4</sup>).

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

<strong>11.</strong> At end of first pass: 3<em>,</em> 1<em>,</em> 4<em>,</em> 5<em>,</em> 2<em>,</em> 6; at end of second pass: 1<em>,</em> 3<em>,</em> 2<em>,</em> 4<em>,</em> 5<em>,</em> 6; at end of third pass: 1<em>,</em> 2<em>,</em> 3<em>,</em> 4<em>,</em> 5<em>,</em> 6; fourth pass finds nothing to exchange and algorithm terminates

[原题](dm-3-review.md#b81)

<a id="b147"></a>

<strong>13.</strong> There are possibly as many as <em>n</em> passes through the list, and each pass uses <em>O</em>(<em>n</em>) comparisons. Thus, there are <em>O</em>(<em>n</em><sup>2</sup>) comparisons in all.

[原题](dm-3-review.md#b83)

<a id="b148"></a>

<strong>15.</strong> Because log <em>n &lt; n</em>, we have (<em>n</em> log <em>n</em> + <em>n</em><sup>2</sup>)<sup>3</sup> ≤ (<em>n</em><sup>2</sup> + <em>n</em><sup>2</sup>)<sup>3</sup> ≤ (2<em>n</em><sup>2</sup>)<sup>3</sup> = 8<em>n</em><sup>6</sup> for all <em>n &gt;</em> 0. This proves that (<em>n</em> log <em>n</em> + <em>n</em><sup>2</sup>)<sup>3</sup> is <em>O</em>(<em>n</em><sup>6</sup>), with witnesses <em>C</em> = 8 and <em>k</em> = 0.

[原题](dm-3-review.md#b85)

<a id="b149"></a>

<strong>17.</strong> <em>O</em>(<em>x</em><sup>2</sup>2<sup><em>x</em></sup>)

[原题](dm-3-review.md#b87)

<a id="b150"></a>

<strong>19.</strong> Note that $\frac{n!}{2^n}=\frac n2\cdot\frac{n-1}{2}\cdots\frac32\cdot\frac22\cdot\frac12>$ $\frac n2\cdot1\cdot1\cdots1\cdot\frac12=\frac n4$.

[原题](dm-3-review.md#b89)

<a id="b151"></a>

<strong>21.</strong> All of these functions are of the same order.

[原题](dm-3-review.md#b91)

<a id="b152"></a>

<strong>23.</strong> 2<sup>107</sup>

[原题](dm-3-review.md#b93)

<a id="b153"></a>

<strong>25.</strong> $(\log n)^2,\ 2^{\sqrt{\log_2 n}},\ n(\log n)^{1001}$, <em>n</em><sup>1</sup><sup>.</sup><sup>0001</sup>, 1<em>.</em>0001<sup><em>n</em></sup>, <em>n</em><sup><em>n</em></sup>

[原题](dm-3-review.md#b95)

<a id="b154"></a>

<strong>27.</strong> For example, $f(n)=n^{2\lfloor n/2\rfloor+1}$ and $g(n)=n^{2\lceil n/2\rceil}$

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

<strong>31.</strong> For <em>m</em><sub>1</sub>: <em>w</em><sub>1</sub> and <em>w</em><sub>2</sub>; for <em>m</em><sub>2</sub>: <em>w</em><sub>1</sub> and <em>w</em><sub>3</sub>; for <em>m</em><sub>3</sub>: <em>w</em><sub>2</sub> and <em>w</em><sub>3</sub>; for <em>w</em><sub>1</sub>: <em>m</em><sub>1</sub> and <em>m</em><sub>2</sub>; for <em>w</em><sub>2</sub>: <em>m</em><sub>1</sub> and <em>m</em><sub>3</sub>; for <em>w</em><sub>3</sub>: <em>m</em><sub>2</sub> and <em>m</em><sub>3</sub>

[原题](dm-3-review.md#b104)

<a id="b159"></a>

<strong>33.</strong> A matching in which each woman is assigned her valid partner ranking highest on her preference list is female optimal; a matching in which each man is assigned his valid partner ranking lowest on his preference list is male pessimal.

[原题](dm-3-review.md#b106)

<a id="b160"></a>

<strong>35.</strong> <strong>a)</strong> Modify the preamble to [Exercise 64](dm-3-1.md#b219) in [Section 3.1](dm-3-1.md) so that there are <em>s</em> men <em>m</em><sub>1</sub><em>, m</em><sub>2</sub>, … <em>, m</em><sub><em>s</em></sub> and <em>t</em> women <em>w</em><sub>1</sub><em>, w</em><sub>2</sub>, … <em>, w</em><sub><em>t</em></sub>. A matching will contain min(<em>s, t</em>) marriages. The definition of “stable marriage” is the same, with the understanding that each person prefers any mate to being unmatched. <strong>b)</strong> Create |<em>s</em>−<em>t</em>| fictitious people (men or women, whichever is in shorter supply) so that the number of men and the number of women become the same, and put these fictitious people at the bottom of everyone’s preference lists. <strong>c)</strong> This follows immediately from [Exercise 67](dm-3-1.md#b223) in [Section 3.1](dm-3-1.md).

[原题](dm-3-review.md#b109)

<a id="b161"></a>

<strong>37.</strong> 5; 15

[原题](dm-3-review.md#b118)

<a id="b162"></a>

<strong>39.</strong> The first situation in Exercise 37

[原题](dm-3-review.md#b120)

<a id="b163"></a>

<strong>41.</strong> <strong>a)</strong> For each subset <em>S</em> of {1, 2, … <em>, n</em>}, compute $\sum_{j\in S}w_{j}$. Keep track of the subset giving the largest such sum that is less than or equal to <em>W</em>, and return that subset as the output of the algorithm. <strong>b)</strong> The food pack and the portable stove

[原题](dm-3-review.md#b122)

<a id="b164"></a>

<strong>43.</strong> <strong>a)</strong> The makespan is always at least as large as the load on the processor assigned to do the lengthiest job, which must be at least max<sub><em>j</em></sub><sub>=1</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>…</sub><sub><em>,n</em></sub> <em>t</em><sub><em>j</em></sub>. Therefore, the minimum makespan satisfies this inequality. <strong>b)</strong> The total amount of time the processors need to spend working on the jobs (the total load) is $\sum^{n}_{j=1}t_{j}$. Therefore, the average load per processor is $\frac{1}{p}\sum^{n}_{j=1}t_{j}$. The maximum load cannot be any smaller than the average, so the minimum makespan is always at least this large.

[原题](dm-3-review.md#b127)

<a id="b165"></a>

<strong>45.</strong> Processor 1: jobs 1, 4; processor 2: job 2; processor 3: jobs 3, 5

[原题](dm-3-review.md#b131)
