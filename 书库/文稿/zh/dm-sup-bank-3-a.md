# 第 3 章答案

原版第 33–35 页 · [English](../en/dm-sup-bank-3-a.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>1.</strong>

[原题](dm-sup-bank-3-q.md#b0)

<a id="b1"></a>

```
procedure greaterthanfive(a₁,..., a_{n} : integers)
answer := 0
for i := 1 to n
    if a_{i} > 5 then answer := answer + 1
return answer
```

<a id="b2"></a>

<strong>2.</strong>

[原题](dm-sup-bank-3-q.md#b1)

<a id="b3"></a>

```
procedure secondlargest(a₁,..., a_{n} : integers)
largest := a₁
secondlargest := a₂
if a₂ > a₁ then
    secondlargest := a₁
    largest := a₂
if n = 2 then
    return secondlargest
for i := 3 to n
    if a_{i} > largest then
        secondlargest := largest
        largest := a_{i}
    if (a_{i} > secondlargest and a_{i} ≤ largest) then
        secondlargest := a_{i}
return secondlargest
```

<a id="b4"></a>

<strong>3.</strong>

[原题](dm-sup-bank-3-q.md#b2)

<a id="b5"></a>

```
procedure lasteven(a₁,..., a_{n} : integers)
location := 0
for i := 1 to n
    if 2 | a_{i} then location := i
return location
```

<a id="b6"></a>

<strong>4.</strong>

[原题](dm-sup-bank-3-q.md#b3)

<a id="b7"></a>

```
procedure avgmaxmin(a₁,..., a_{n} : integers)
max := a₁
min := a₁
for i := 2 to n
    if a_{i} > max then max := a_{i}
    if a_{i} < min then min := a_{i}
return (max + min)/2
```

<a id="b8"></a>

<strong>5.</strong>

[原题](dm-sup-bank-3-q.md#b4)

<a id="b9"></a>

```
procedure secondmax(a₁, a₂,..., a_{n} : integers)
for i := 2 to n
    if a₁ < a_{i} then exchange a₁ and a_{i}
secondmax := a₂
for j := 3 to n
    if secondmax < a_{j} then secondmax := a_{j}
return secondmax {secondmax 是第二大的元素}
```

<a id="b10"></a>

<strong>6.</strong>

[原题](dm-sup-bank-3-q.md#b5)

<a id="b11"></a>

```
procedure largestproduct(a₁, a₂,..., a_{n}, N : realnumbers)
largestproduct := −∞
for i := 2 to n
    for j := 1 to i − 1
        if a_{i} · a_{j} < N then
            if a_{i} · a_{j} > largestproduct then largestproduct := a_{i} · a_{j}
return largestproduct {largestproduct is the largest product of two numbers in the list that
            is less than N, or − ∞ if all products are greater than or equal to N}
```

<a id="b12"></a>

<strong>7.</strong> 要在有序表 a<sub>1</sub>, . . . , a<sub>n</sub> 中查找 x，先找出表的“中点”，再选择表中适当的一半。照此继续，直到表中只剩一个元素。这个元素要么就是 x，要么 x 不在表中。

[原题](dm-sup-bank-3-q.md#b6)

<a id="b13"></a>

<strong>8.</strong> 依次选取的原表子表为 15, 21, 25, 31、25, 31 和 25。由于 27 ≠ 25，所以整数 25 不在表中。

[原题](dm-sup-bank-3-q.md#b7)

<a id="b14"></a>

<strong>9.</strong> 每次交换后的表用分号分隔，依次为 8, 20, 13, 16, 9；8, 13, 20, 16, 9；8, 13, 16, 20, 9；8, 13, 16, 9, 20；8, 13, 9, 16, 20；8, 9, 13, 16, 20。

[原题](dm-sup-bank-3-q.md#b8)

<a id="b15"></a>

<strong>10.</strong> 每次插入后的表用分号分隔，依次为 8, 20, 13, 16, 9；8, 13, 20, 16, 9；8, 13, 16, 20, 9；8, 9, 13, 16, 20。

[原题](dm-sup-bank-3-q.md#b9)

<a id="b16"></a>

<strong>11.</strong> 依次列出各步，用分号分隔。s = 0, j = 1，不匹配；s = 1, j = 1, j = 2，不匹配；s = 2, j = 1, j = 2, j = 3，“2 是有效位移”；s = 3, j = 1，不匹配；s = 4, j = 1, j = 2，不匹配；s = 5, j = 1, j = 2, j = 3，“5 是有效位移”。

[原题](dm-sup-bank-3-q.md#b10)

<a id="b17"></a>

<strong>12.</strong> 贪心算法先选一块长 12 英尺的木板，然后选三块长一英尺的木板。这需要四块木板。但其实只需三块木板，每块长五英尺即可。

[原题](dm-sup-bank-3-q.md#b11)

<a id="b18"></a>

<strong>13.</strong> 真。注意，每种面额都能整除比它大一级的面额。

[原题](dm-sup-bank-3-q.md#b12)

<a id="b19"></a>

<strong>14.</strong> 假。该算法用 20、1、1、1、1、1（共六枚硬币）找零 25，但也可以用 8、8、8、1（仅四枚硬币）做到。

[原题](dm-sup-bank-3-q.md#b13)

<a id="b20"></a>

<strong>15.</strong> 1<sup>2</sup> + 2<sup>2</sup> + · · · + n<sup>2</sup> ≤ n<sup>2</sup> + n<sup>2</sup> + · · · + n<sup>2</sup> = n · n<sup>2</sup> = n<sup>3</sup>

[原题](dm-sup-bank-3-q.md#b14)

<a id="b21"></a>

<strong>16.</strong> 当 n ≥ 1 时有 $\displaystyle\left|\frac{3n-8-4n^3}{2n-1}\right|\le \left|\frac{3n^3+8n^3+4n^3}{2n-n}\right|=\left|\frac{15n^3}n\right|=15n^2$

[原题](dm-sup-bank-3-q.md#b15)

<a id="b22"></a>

<strong>17.</strong> 1<sup>3</sup> + 2<sup>3</sup> + · · · + n<sup>3</sup> ≤ n<sup>3</sup> + n<sup>3</sup> + · · · + n<sup>3</sup> = n · n<sup>3</sup> = n<sup>4</sup>

[原题](dm-sup-bank-3-q.md#b16)

<a id="b23"></a>

<strong>18.</strong> 当 n ≥ 2 时有 $\displaystyle\left|\frac{6n+4n^5-4}{7n^2-3}\right|\le \left|\frac{6n^5+4n^5}{7n^2-n^2}\right|=\left|\frac{10n^5}{6n^2}\right|=\frac53|n^3|$

[原题](dm-sup-bank-3-q.md#b17)

<a id="b24"></a>

<strong>19.</strong> 1 · 2 + 2 · 3 + · · · + (n − 1) · n ≤ (n − 1) · n + (n − 1) · n + · · · + (n − 1) · n = (n − 1)<sup>2</sup> · n ≤ n<sup>3</sup>

[原题](dm-sup-bank-3-q.md#b18)

<a id="b25"></a>

<strong>20.</strong> 当 n ≥ 1 时有 f(n) ≤ 3n<sup>2</sup> + 8n<sup>2</sup> + 7n<sup>2</sup> = 18n<sup>2</sup>，因此可以取 C = 18 和 k = 1。

[原题](dm-sup-bank-3-q.md#b19)

<a id="b26"></a>

<strong>21.</strong> n<sup>2</sup>

[原题](dm-sup-bank-3-q.md#b22)

<a id="b27"></a>

<strong>22.</strong> n<sup>2</sup>

[原题](dm-sup-bank-3-q.md#b23)

<a id="b28"></a>

<strong>23.</strong> n

[原题](dm-sup-bank-3-q.md#b24)

<a id="b29"></a>

<strong>24.</strong> n<sup>4</sup>

[原题](dm-sup-bank-3-q.md#b25)

<a id="b30"></a>

<strong>25.</strong> n<sup>2</sup>

[原题](dm-sup-bank-3-q.md#b26)

<a id="b31"></a>

<strong>26.</strong> n<sup>4</sup>

[原题](dm-sup-bank-3-q.md#b27)

<a id="b32"></a>

<strong>27.</strong> $\displaystyle\sum _{j=1}^n(j^3+j)\le \sum _{j=1}^n(n^3+n^3)=n\cdot 2n^3=2n^4$

[原题](dm-sup-bank-3-q.md#b28)

<a id="b33"></a>

<strong>28.</strong> log<sub>2</sub>(x<sup>2</sup> + 1) 和 log<sub>2</sub>(x<sup>3</sup> + 1) 都是 O(log<sub>2</sub> x)。因此每一项都是 O(x log<sub>2</sub> x)，从而它们的和也是如此。

[原题](dm-sup-bank-3-q.md#b29)

<a id="b34"></a>

<strong>29.</strong> n<sup>3</sup>

[原题](dm-sup-bank-3-q.md#b30)

<a id="b35"></a>

<strong>30.</strong> x<sup>2</sup>

[原题](dm-sup-bank-3-q.md#b31)

<a id="b36"></a>

<strong>31.</strong> 5x<sup>4</sup> + 2x<sup>3</sup> − 1 是 O(x<sup>4</sup>)，因为 |5x<sup>4</sup> + 2x<sup>3</sup> − 1| ≤ |5x<sup>4</sup> + 2x<sup>4</sup>| ≤ 7|x<sup>4</sup>|（若 x ≥ 1)。此外，x<sup>4</sup> 是 O(5x<sup>4</sup> + 2x<sup>3</sup> − 1)，因为 |x<sup>4</sup>| ≤ |5x<sup>4</sup> + x<sup>3</sup>| ≤ |5x<sup>4</sup> + 2x<sup>3</sup> − 1|（若 x ≥ 1)。

[原题](dm-sup-bank-3-q.md#b32)

<a id="b37"></a>

<strong>32.</strong> $\displaystyle\frac{x^3+7x^2+3}{2x+1}$ 是 O(x<sup>2</sup>)，因为 $\displaystyle\frac{x^3+7x^2+3}{2x+1}\le \frac{x^3+7x^3+3x^3}{2x}=\frac{11x^3}{2x}=\frac{11}2x^2$（若 x ≥ 1)。此外，x<sup>2</sup> 是 $\displaystyle O\left(\frac{x^3+7x^2+3}{2x+1}\right)$，因为 $\displaystyle x^2=\frac{x^3}x\le \frac{x^3+7x}{2x}\le \frac{x^3+7x+3}{2x+1}\le \frac{x^3+7x^2+3}{2x+1}$（若 x ≥ 1)。

> 校注　原解第二串不等式有误。例如取 x = 3，首项为 9，下一项只有 8。所需的下界可直接由 x ≥ 1 时 (x³ + 7x² + 3)/(2x + 1) ≥ x³/(3x) = x²/3 得到。

[原题](dm-sup-bank-3-q.md#b33)

<a id="b38"></a>

<strong>33.</strong> x<sup>3</sup> + 7x + 2 ≥ 1 · x<sup>3</sup>（若 x ≥ 1)

[原题](dm-sup-bank-3-q.md#b34)

<a id="b39"></a>

<strong>34.</strong> log(n!), log(n<sup>n</sup>), n<sup>3/2</sup>, (n<sup>100</sup>)<sup>n</sup>

[原题](dm-sup-bank-3-q.md#b35)

<a id="b40"></a>

<strong>35.</strong> 10000, log n<sup>4</sup>, n<sup>2</sup> log n, n<sup>3</sup> + 88n<sup>2</sup> + 3, n · 2<sup>n</sup>, 3<sup>n</sup>

[原题](dm-sup-bank-3-q.md#b36)

<a id="b41"></a>

<strong>36.</strong> log log n, log n<sup>2</sup>, log(n<sup>2</sup> + 1), log 2<sup>n</sup>, n log n

[原题](dm-sup-bank-3-q.md#b37)

<a id="b42"></a>

<strong>37.</strong> (100n<sup>3</sup> + n<sup>2</sup>,n<sup>2</sup> + n<sup>3</sup>), (3n<sup>3</sup> + 2<sup>n</sup>, n<sup>2</sup> + 2<sup>n</sup>)

[原题](dm-sup-bank-3-q.md#b38)

<a id="b43"></a>

<strong>38.</strong> 随着 n 增大，第一个算法所需的运算次数较少。

[原题](dm-sup-bank-3-q.md#b39)

<a id="b44"></a>

<strong>39.</strong> log<sub>2</sub> n

[原题](dm-sup-bank-3-q.md#b42)

<a id="b45"></a>

<strong>40.</strong> n

[原题](dm-sup-bank-3-q.md#b43)

<a id="b46"></a>

<strong>41.</strong> n!

[原题](dm-sup-bank-3-q.md#b44)

<a id="b47"></a>

<strong>42.</strong> 2<sup>n</sup>

[原题](dm-sup-bank-3-q.md#b45)

<a id="b48"></a>

<strong>43.</strong> n<sup>2</sup>

[原题](dm-sup-bank-3-q.md#b46)

<a id="b49"></a>

<strong>44.</strong> log<sub>2</sub> n

[原题](dm-sup-bank-3-q.md#b48)

<a id="b50"></a>

<strong>45.</strong> n

[原题](dm-sup-bank-3-q.md#b50)

<a id="b51"></a>

<strong>46.</strong> n

[原题](dm-sup-bank-3-q.md#b51)

<a id="b52"></a>

<strong>47.</strong> n<sup>3</sup>

[原题](dm-sup-bank-3-q.md#b52)

<a id="b53"></a>

<strong>48.</strong> 1

[原题](dm-sup-bank-3-q.md#b53)

<a id="b54"></a>

<strong>49.</strong> n

[原题](dm-sup-bank-3-q.md#b54)

<a id="b55"></a>

<strong>50.</strong> O(n<sup>2</sup>)

[原题](dm-sup-bank-3-q.md#b55)

<a id="b56"></a>

<strong>51.</strong> O(n<sup>2</sup>)

[原题](dm-sup-bank-3-q.md#b57)

<a id="b57"></a>

<strong>52.</strong> <strong>A</strong><sub>1</sub>(<strong>A</strong><sub>2</sub><strong>A</strong><sub>3</sub>), 1750 次乘法

[原题](dm-sup-bank-3-q.md#b60)

<a id="b58"></a>

<strong>53.</strong> (<strong>A</strong><sub>1</sub><strong>A</strong><sub>2</sub>)<strong>A</strong><sub>3</sub>, 9000 次乘法

[原题](dm-sup-bank-3-q.md#b61)

<a id="b59"></a>

<strong>54.</strong> (<strong>AB</strong>)<strong>C</strong> 需要 2 · 5 · 7 + 2 · 7 · 3 = 112 次乘法，少于 <strong>A</strong>(<strong>BC</strong>) 所需的 5 · 7 · 3 + 2 · 5 · 3 = 135 次乘法。

[原题](dm-sup-bank-3-q.md#b62)

<a id="b60"></a>

<strong>55.</strong> (<strong>AB</strong>)<strong>C</strong> 需要 8·3·6 + 8·6·12 = 720 次乘法，多于 <strong>A</strong>(<strong>BC</strong>) 所需的 3·6·12 + 8·3·12 = 504 次乘法。

[原题](dm-sup-bank-3-q.md#b63)
