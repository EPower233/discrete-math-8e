# 4.2 整数的表示与相关算法

原版第 4–8 页 · [English](../en/dm-sup-4-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 从十进制转换为二进制时，反复除以 2。将依次得到的余数从右向左写下来，就得到给定数的二进制表示。

[原题](dm-4-2.md#b148)

<a id="b1"></a>

<strong>a)</strong> 由于 321/2 得 160 余 1，最右边的一位为 1。再由 160/2 得 80 余 0，右起第二位为 0。照此继续，依次得到商 40、20、10、5、2、1、0，余数依次为 0、0、0、0、1、0、1。把所有余数依次从右向左排列，得到二进制表示 (1 0100 0001)<sub>2</sub>。作为验算，可以把这个二进制数展开，得到 2<sup>0</sup> + 2<sup>6</sup> + 2<sup>8</sup> = 1 + 64 + 256 = 321。

<a id="b2"></a>

<strong>b)</strong> 可以按 (a) 小题的步骤计算。也可以注意到 1023 = 1024−1 = 2<sup>10</sup> −1。因此其二进制表示比 (100 0000 0000)<sub>2</sub> 小 1，显然就是 (11 1111 1111)<sub>2</sub>。

<a id="b3"></a>

<strong>c)</strong> 反复除以 2，依次得到商 50316、25158、12579、6289、3144、1572、786、393、196、98、49、24、12、6、3、1、0，余数依次为 0、0、0、1、1、0、0、0、1、0、0、1、0、0、0、1、1。将余数从右向左依次排列，得到 (1 1000 1001 0001 1000)<sub>2</sub>。

<a id="b4"></a>

<strong>4. a)</strong> 1 + 2 + 8 + 16 = 27 <strong>b)</strong> 1 + 4 + 16 + 32 + 128 + 512 = 693

[原题](dm-4-2.md#b157)

<a id="b5"></a>

<strong>c)</strong> 2 + 4 + 8 + 16 + 32 + 128 + 256 + 512 = 958

<a id="b6"></a>

<strong>d)</strong> 1 + 2 + 4 + 8 + 16 + 1024 + 2048 + 4096 + 8192 + 16384 = 31775

<a id="b7"></a>

<strong>6.</strong> 按照例 7 的步骤计算。

[原题](dm-4-2.md#b167)

<a id="b8"></a>

<strong>a)</strong> (1111 0111)<sub>2</sub> = (011 110 111)<sub>2</sub> = (367)<sub>8</sub>

<a id="b9"></a>

<strong>b)</strong> (1010 1010 1010)<sub>2</sub> = (101 010 101 010)<sub>2</sub> = (5252)<sub>8</sub>

<a id="b10"></a>

<strong>c)</strong> (111 0111 0111 0111)<sub>2</sub> = (111 011 101 110 111)<sub>2</sub> = (73567)<sub>8</sub>

<a id="b11"></a>

<strong>d)</strong> (101 0101 0101 0101)<sub>2</sub> = (101 010 101 010 101)<sub>2</sub> = (52525)<sub>8</sub>

<a id="b12"></a>

<strong>8.</strong> 按照例 7，只需写出每一位数字对应的二进制表示。由于 (A)<sub>16</sub> = (1010)<sub>2</sub>, (B)<sub>16</sub> = (1011)<sub>2</sub>, (C)<sub>16</sub> = (1100)<sub>2</sub>, (D)<sub>16</sub> = (1101)<sub>2</sub>, (E)<sub>16</sub> = (1110)<sub>2</sub>，且 (F)<sub>16</sub> = (1111)<sub>2</sub>，所以有 (BADFACED)<sub>16</sub> = (10111010110111111010110011101101)<sub>2</sub>。按照练习 3 中每四位二进制数字分为一组的惯例，可将其写成更易读的形式 1011 1010 1101 1111 1010 1100 1110 1101。

[原题](dm-4-2.md#b177)

<a id="b13"></a>

<strong>10.</strong> 按照例 7 的步骤计算。

[原题](dm-4-2.md#b179)

<a id="b14"></a>

<strong>a)</strong> (1111 0111)<sub>2</sub> = (F7)<sub>16</sub> b) (1010 1010 1010)<sub>2</sub> = (AAA)<sub>16</sub>

<a id="b15"></a>

<strong>c)</strong> (111 0111 0111 0111)<sub>2</sub> = (7777)<sub>16</sub> <strong>d)</strong> (101 0101 0101 0101)<sub>2</sub> = (5555)<sub>16</sub>

<a id="b16"></a>

<strong>12.</strong> 按照例 7，只需写出每组四位二进制数字对应的十六进制数字。注意，我们从右向左分组，所以最左边一组只有一个 1，要补成 0001。于是得到 (0001 1000 0110 0011)<sub>2</sub> = (1863)<sub>16</sub>。

[原题](dm-4-2.md#b181)

<a id="b17"></a>

<strong>14.</strong> 设 (. . . h<sub>2</sub>h<sub>1</sub>h<sub>0</sub>)<sub>16</sub> 为某个正整数的十六进制展开式。于是该整数的值为 h<sub>0</sub> + h<sub>1</sub> · 16 + h<sub>2</sub> · 16<sup>2</sup> + · · · = h<sub>0</sub> + h<sub>1</sub> · 2<sup>4</sup> + h<sub>2</sub> · 2<sup>8</sup> + · · ·。若将每个十六进制数字 h<sub>i</sub> 替换为其二进制展开式 (b<sub>i3</sub>b<sub>i2</sub>b<sub>i1</sub>b<sub>i0</sub>)<sub>2</sub>，则 h<sub>i</sub> = b<sub>i0</sub> + 2b<sub>i1</sub> + 4b<sub>i2</sub> + 8b<sub>i3</sub>。因此整个数的值为 b<sub>00</sub> + 2b<sub>01</sub> + 4b<sub>02</sub> + 8b<sub>03</sub> + (b<sub>10</sub> + 2b<sub>11</sub> + 4b<sub>12</sub> + 8b<sub>13</sub>) · 2<sup>4</sup> + (b<sub>20</sub> + 2b<sub>21</sub> + 4b<sub>22</sub> + 8b<sub>23</sub>) · 2<sup>8</sup> + · · · = b<sub>00</sub> + 2b<sub>01</sub> + 4b<sub>02</sub> + 8b<sub>03</sub> + 2<sup>4</sup>b<sub>10</sub> + 2<sup>5</sup>b<sub>11</sub> + 2<sup>6</sup>b<sub>12</sub> + 2<sup>7</sup>b<sub>13</sub> + 2<sup>8</sup>b<sub>20</sub> + 2<sup>9</sup>b<sub>21</sub> + 2<sup>10</sup>b<sub>22</sub> + 2<sup>11</sup>b<sub>23</sub> + · · ·，这正是二进制展开式 (. . . b<sub>23</sub>b<sub>22</sub>b<sub>21</sub>b<sub>20</sub>b<sub>13</sub>b<sub>12</sub>b<sub>11</sub>b<sub>10</sub>b<sub>03</sub>b<sub>02</sub>b<sub>01</sub>b<sub>00</sub>)<sub>2</sub> 的值。

[原题](dm-4-2.md#b183)

<a id="b18"></a>

<strong>16.</strong> 设 (. . . d<sub>2</sub>d<sub>1</sub>d<sub>0</sub>)<sub>8</sub> 为某个正整数的八进制展开式。于是该整数的值为

[原题](dm-4-2.md#b185)

<a id="b19"></a>

d<sub>0</sub> + d<sub>1</sub> · 8 + d<sub>2</sub> · 8<sup>2</sup> + · · · = d<sub>0</sub> + d<sub>1</sub> · 2<sup>3</sup> + d<sub>2</sub> · 2<sup>6</sup> + · · · .

<a id="b20"></a>

若将每个八进制数字 d<sub>i</sub> 替换为其二进制展开式 (b<sub>i2</sub>b<sub>i1</sub>b<sub>i0</sub>)<sub>2</sub>，则 d<sub>i</sub> = b<sub>i0</sub> + 2b<sub>i1</sub> + 4b<sub>i2</sub>。因此整个数的值为

<a id="b21"></a>

b<sub>00</sub> + 2b<sub>01</sub> + 4b<sub>02</sub> + (b<sub>10</sub> + 2b<sub>11</sub> + 4b<sub>12</sub>) · 2<sup>3</sup> + (b<sub>20</sub> + 2b<sub>21</sub> + 4b<sub>22</sub>) · 2<sup>6</sup> + · · ·<br>= b<sub>00</sub> + 2b<sub>01</sub> + 4b<sub>02</sub> + 2<sup>3</sup>b<sub>10</sub> + 2<sup>4</sup>b<sub>11</sub> + 2<sup>5</sup>b<sub>12</sub> + 2<sup>6</sup>b<sub>20</sub> + 2<sup>6</sup>b<sub>21</sub> + 2<sup>8</sup>b<sub>22</sub> + · · · ,

<a id="b22"></a>

这正是二进制展开式 (. . . b<sub>22</sub>b<sub>21</sub>b<sub>20</sub>b<sub>12</sub>b<sub>11</sub>b<sub>10</sub>b<sub>02</sub>b<sub>01</sub>b<sub>00</sub>)<sub>2</sub> 的值。

<a id="b23"></a>

<strong>18.</strong> 由于我们已经有了八进制、十六进制分别与二进制相互转换的方法（例 7），要从十六进制转换为八进制，只需先把十六进制转换为二进制，再把二进制转换为八进制。

[原题](dm-4-2.md#b187)

<a id="b24"></a>

<strong>20.</strong> 注意 64 = 2<sup>6</sup> = 8<sup>2</sup>。六十四进制需要 64 个符号，从 0 一直到某个表示 63 的符号（例如，可以先用 0 到 9 的数字，再用从 a 到 Z 的小写和大写字母，最后用符号 @ 和 $ 表示 62 和 63）。每个这样的符号都对应一个六位二进制串，从 0 对应的 000000 开始，依次有 a 对应 001010，z 对应 100011，A 对应 100100，Z 对应 111101，@ 对应 111110，$ 对应 111111。从二进制转换为六十四进制时，将二进制数字从右向左每 6 位分为一组，再根据对应表将每组六位替换为一位六十四进制数字。从六十四进制转换为二进制时，只需将每个六十四进制数字替换为对应的六位二进制数字。

[原题](dm-4-2.md#b189)

<a id="b25"></a>

要在八进制和六十四进制之间转换，先把表中的二进制串改为八进制串，即将每个 6 位二进制串换成与之等值的 2 位八进制串，再按上述步骤在六十四进制数字和 2 位八进制串之间相互转换。

<a id="b26"></a>

<strong>22.</strong> 只需采用小学学过的加法和乘法算法（从右边开始逐列计算），使用三进制加法表和乘法表（例如 2 + 1 = 10 和 2 · 2 = 11)。当某一位的计算结果大到一位写不下时（即大于 2 时），就向下一列“进位”。注意，可以把所有数都转换为十进制来验算（下文在括号中给出验算结果）。用计算器或计算机代数系统进行转换就不会太麻烦。为方便起见，下面一律省略下标“3”。

[原题](dm-4-2.md#b195)

<a id="b27"></a>

<strong>a)</strong> 112 + 210 = 1022（十进制为 14 + 21 = 35)

<a id="b28"></a>

112 · 210 = 101,220（十进制为 14 · 21 = 294）

<a id="b29"></a>

<strong>b)</strong> 2112 + 12021 = 21,210（十进制为 68 + 142 = 210)

<a id="b30"></a>

2112 · 12021 = 111,020,122（十进制为 68 · 142 = 9656）

<a id="b31"></a>

<strong>c)</strong> 20001 + 1111 = 21,112（十进制为 163 + 40 = 203)

<a id="b32"></a>

20001 · 1111 = 22,221,111（十进制为 163 · 40 = 6520）

<a id="b33"></a>

<strong>d)</strong> 120021 + 2002 = 122,100（十进制为 412 + 56 = 468)

<a id="b34"></a>

120021 · 2002 = 1,011,122,112（十进制为 412 · 56 = 23,072）

<a id="b35"></a>

<strong>24.</strong> 只需采用小学学过的加法和乘法算法（从右边开始逐列计算），使用十六进制加法表和乘法表（例如 7 + 8 = F 和 7 · 8 = 38)。当某一位的计算结果大到一位写不下时（即大于 F 时），就向下一列“进位”。注意，可以把所有数都转换为十进制来验算（下文在括号中给出验算结果）。用计算器或计算机代数系统进行转换就不会太麻烦，尤其是使用内置转换函数时。为方便起见，下面一律省略下标“16”。

[原题](dm-4-2.md#b205)

<a id="b36"></a>

<strong>a)</strong> 1AB + BBC = D67（十进制为 427 + 3004 = 3431)

<a id="b37"></a>

1AB · BBC = 139,294（十进制为 427 · 3004 = 1,282,708）

<a id="b38"></a>

<strong>b)</strong> 20CBA + A01 = 21,6 BB（十进制为 134,330 + 2561 = 136,891)

<a id="b39"></a>

20CBA · A01 = 14,815,0 BA（十进制为 134,330 · 2561 = 344,019,130）

<a id="b40"></a>

<strong>c)</strong> ABCDE + 1111 = AC, DEF（十进制为 703,710 + 4369 = 708,079)

<a id="b41"></a>

ABCDE · 1111 = B7,414,8 BE（十进制为 703,710 · 4369 = 3,074,508,990）

<a id="b42"></a>

<strong>d)</strong> E0000E + BAAA = E0B, AB8（十进制为 14,680,078 + 47,786 = 14,727,864)

<a id="b43"></a>

E0000E · BAAA = A,354, CA3,54 C（十进制为 14,680,078 · 47,786 = 701,502,207,308）

<a id="b44"></a>

<strong>26.</strong> 实际上，这个算法先计算 11 <strong>mod</strong> 645, 11<sup>2</sup> <strong>mod</strong> 645, 11<sup>4</sup> <strong>mod</strong> 645, 11<sup>8</sup> <strong>mod</strong> 645, 11<sup>16</sup> <strong>mod</strong> 645，…，再将所需的值相乘（模 645）。由于 644 = (1010000100)<sub>2</sub>，需要将 11<sup>4</sup> <strong>mod</strong> 645, 11<sup>128</sup> <strong>mod</strong> 645 和 11<sup>512</sup> <strong>mod</strong> 645 相乘，每一步都对 645 取模。通过反复平方，算得 11<sup>2</sup> <strong>mod</strong> 645 = 121, 11<sup>4</sup> <strong>mod</strong> 645 = 121<sup>2</sup> <strong>mod</strong> 645 = 14641 <strong>mod</strong> 645 = 451，11<sup>8</sup> <strong>mod</strong> 645 = 451<sup>2</sup> <strong>mod</strong> 645 = 203401 <strong>mod</strong> 645 = 226, 11<sup>16</sup> <strong>mod</strong> 645 = 226<sup>2</sup> <strong>mod</strong> 645 = 51076 <strong>mod</strong> 645 = 121。此时注意到 121 在前面的计算中已经出现过，所以有 11<sup>32</sup> <strong>mod</strong> 645 = 121<sup>2</sup> <strong>mod</strong> 645 = 451, 11<sup>64</sup> <strong>mod</strong> 645 = 451<sup>2</sup> <strong>mod</strong> 645 = 226, 11<sup>128</sup> <strong>mod</strong> 645 = 226<sup>2</sup> <strong>mod</strong> 645 = 121，11<sup>256</sup> <strong>mod</strong> 645 = 451 和 11<sup>512</sup> <strong>mod</strong> 645 = 226。因此最终答案就是 451、121 和 226 的乘积对 645 取模的结果。逐次计算，得 451 · 121 <strong>mod</strong> 645 = 54571 <strong>mod</strong> 645 = 391 和 391·226 <strong>mod</strong> 645 = 88366 <strong>mod</strong> 645 = 1。所以 11<sup>644</sup> <strong>mod</strong> 645 = 1。可以用计算机代数系统来验证这一结果，例如在 Maple 中使用命令“`1 &^ 644` mod `645;`”。这里的 &amp; 符号告诉 Maple 使用模幂运算，省去先算出整数 11<sup>644</sup> 的步骤。这个整数有 600 多位，当然，若要求 Maple 算出来，它也能做到。关键是模幂运算快得多，还能避免处理如此大的数。

[原题](dm-4-2.md#b211)

<a id="b45"></a>

<strong>28.</strong> 实际上，这个算法先计算各个幂 123 <strong>mod</strong> 101, 123<sup>2</sup> <strong>mod</strong> 101, 123<sup>4</sup> <strong>mod</strong> 101, 123<sup>8</sup> <strong>mod</strong> 101、123<sup>16</sup> <strong>mod</strong> 101, . . .，再将所需的值相乘（模 101）。由于 1001 = (1111101001)<sub>2</sub>，需要将 123 <strong>mod</strong> 101, 123<sup>8</sup> <strong>mod</strong> 101, 123<sup>32</sup> <strong>mod</strong> 101, 123<sup>64</sup> <strong>mod</strong> 101, 123<sup>128</sup> <strong>mod</strong> 101、123<sup>256</sup> <strong>mod</strong> 101 和 123<sup>512</sup> <strong>mod</strong> 101 相乘，每一步都对 101 取模。通过反复平方，算得 123 <strong>mod</strong> 101 = 22, 123<sup>2</sup> <strong>mod</strong> 101 = 22<sup>2</sup> <strong>mod</strong> 101 = 484 <strong>mod</strong> 101 = 80, 123<sup>4</sup> <strong>mod</strong> 101 = 80<sup>2</sup> <strong>mod</strong> 101 = 6400 <strong>mod</strong> 101 = 37, 123<sup>8</sup> <strong>mod</strong> 101 = 37<sup>2</sup> <strong>mod</strong> 101 = 1369 <strong>mod</strong> 101 = 56, 123<sup>16</sup> <strong>mod</strong> 101 = 56<sup>2</sup> <strong>mod</strong> 101 = 3136 <strong>mod</strong> 101 = 5, 123<sup>32</sup> <strong>mod</strong> 101 = 5<sup>2</sup> <strong>mod</strong> 101 = 25, 123<sup>64</sup> <strong>mod</strong> 101 = 25<sup>2</sup> <strong>mod</strong> 101 = 625 <strong>mod</strong> 101 = 19, 123<sup>128</sup> <strong>mod</strong> 101 = 19<sup>2</sup> <strong>mod</strong> 101 = 361 <strong>mod</strong> 101 = 58, 123<sup>256</sup> <strong>mod</strong> 101 = 58<sup>2</sup> <strong>mod</strong> 101 = 3364 <strong>mod</strong> 101 = 31，以及 123<sup>512</sup> <strong>mod</strong> 101 = 31<sup>2</sup> <strong>mod</strong> 101 = 961 <strong>mod</strong> 101 = 52。因此，最终答案就是 22、56、25、19、58、31 和 52 在模运算下的乘积。我们逐次计算这些乘积，所取的模为 101: 22·56 得 20, 20·25 得 96, 96·19 得 6, 6·58 得 45, 45·31 得 82，最后 82·52 得 22。所以 123<sup>1001</sup> <strong>mod</strong> 101 = 22。

[原题](dm-4-2.md#b213)

<a id="b46"></a>

<strong>30. a)</strong> 5 = 9 − 3 − 1 <strong>b)</strong> 13 = 9 + 3 + 1 <strong>c)</strong> 37 = 27 + 9 + 1 <strong>d)</strong> 79 = 81 − 3 + 1

[原题](dm-4-2.md#b215)

<a id="b47"></a>

<strong>32.</strong> 这里的关键在于 10 ≡ −1 (mod 11)，因而 10<sup>k</sup> ≡ (−1)<sup>k</sup> (mod 11)。因此，若 k 为偶数，则 10<sup>k</sup> 与 1 同余，若 k 为奇数，则与 −1 同余。设整数 a 的十进制展开式为 (a<sub>n−1</sub>a<sub>n−2</sub> . . . a<sub>3</sub>a<sub>2</sub>a<sub>1</sub>a<sub>0</sub>)<sub>10</sub>。于是 a = 10<sup>n−1</sup>a<sub>n−1</sub> + 10<sup>n−2</sup>a<sub>n−2</sub> + · · · + 10a<sub>1</sub> + a<sub>0</sub>。由于 10<sup>k</sup> ≡ (−1)<sup>k</sup> (mod 11)，有 a ≡ ±a<sub>n−1</sub> ∓ a<sub>n−2</sub> + · · · − a<sub>3</sub> + a<sub>2</sub> − a<sub>1</sub> + a<sub>0</sub> (mod 11)，其中正负号交替出现，取决于 n 的奇偶性。因此，a ≡ 0 (mod 11) 当且仅当将偶数下标项和奇数下标项分别合并所得的 (a<sub>0</sub> + a<sub>2</sub> + a<sub>4</sub> + · · · ) − (a<sub>1</sub> + a<sub>3</sub> + a<sub>5</sub> + · · · ) 与 0 (mod 11) 同余。由于能被 11 整除等价于与 0 (mod 11) 同余，我们就证明了一个正整数能被 11 整除，当且仅当其十进制展开式中偶数位上的数字之和减去奇数位上的数字之和所得的差能被 11 整除。

[原题](dm-4-2.md#b223)

<a id="b48"></a>

<strong>34. a)</strong> n 能被 2 整除当且仅当其十进制展开式最右边的数字是 0、2、4、6 或 8。

[原题](dm-4-2.md#b225)

<a id="b49"></a>

<strong>b)</strong> n 能被 5 整除当且仅当其十进制展开式最右边的数字是 0 或 5。

<a id="b50"></a>

<strong>c)</strong> n 能被 10 整除当且仅当其十进制展开式最右边的数字是 0。

<a id="b51"></a>

<strong>36. a)</strong> (a<sub>m</sub>a<sub>m−1</sub> . . . a<sub>1</sub>a<sub>0</sub>0)<sub>b</sub>

[原题](dm-4-2.md#b233)

<a id="b52"></a>

<strong>b)</strong> (a<sub>m</sub>a<sub>m−1</sub> . . . a<sub>1</sub>a<sub>0</sub>00)<sub>b</sub>

<a id="b53"></a>

<strong>c)</strong> (a<sub>m</sub>a<sub>m−1</sub> . . . a<sub>1</sub>)<sub>b</sub>

<a id="b54"></a>

<strong>d)</strong> (a<sub>m</sub>a<sub>m−1</sub> . . . a<sub>2</sub>)<sub>b</sub>

<a id="b55"></a>

<strong>38.</strong> $(111\ldots111)_7=\sum _{k=0}^{n-1}1\cdot 7^k=\frac{7^n-1}6$

[原题](dm-4-2.md#b239)

<a id="b56"></a>

<strong>40. a)</strong> 由于 22 的二进制表示为 10110，所以其六位反码表示为 010110。

[原题](dm-4-2.md#b242)

<a id="b57"></a>

<strong>b)</strong> 由于 31 的二进制表示为 11111，所以其六位反码表示为 011111。

<a id="b58"></a>

<strong>c)</strong> 由于 7 的二进制表示为 111，将 000111 逐位取反得到 111000，这就是 −7 的反码表示。

<a id="b59"></a>

<strong>d)</strong> 由于 19 的二进制表示为 10011，将 010011 逐位取反得到 101100，这就是 −19 的反码表示。

<a id="b60"></a>

<strong>42.</strong> 把每个 1 变成 0，每个 0 变成 1。

[原题](dm-4-2.md#b252)

<a id="b61"></a>

<strong>44.</strong> 只需把练习 42 和 43 中的两种思路结合起来。要求 a−b，就计算 a + (−b)，利用练习 41 求 −b，再利用练习 43 求和。

[原题](dm-4-2.md#b254)

<a id="b62"></a>

<strong>46.</strong> 根据定义，求正数的补码展开式，只需用六位二进制数表示它。求负数 −x 的补码展开式，则先用五位二进制数表示 2<sup>5</sup> − x，再在前面加上一个 1。

[原题](dm-4-2.md#b257)

<a id="b63"></a>

<strong>a)</strong> 由于 22 是正数，二进制展开式为 10110，所以答案为 010110。

<a id="b64"></a>

<strong>b)</strong> 由于 31 是正数，二进制展开式为 11111，所以答案为 011111。

<a id="b65"></a>

<strong>c)</strong> 由于 −7 是负数，先求出 2<sup>5</sup> − 7 = 25 的 5 位二进制展开式，即 11001，再在前面加上一个 1，得到 111001。

<a id="b66"></a>

<strong>d)</strong> 由于 −19 是负数，先求出 2<sup>5</sup> −19 = 13 的 5 位二进制展开式，即 01101，再在前面加上一个 1，得到 101101。

<a id="b67"></a>

<strong>48.</strong> 稍作尝试就能找到一种方便的算法。在练习 46 中我们看到，−7 的展开式为 111001，而 7 的展开式当然是 000111。看来要由 m 的展开式求 −m 的展开式，只需将每一位取反，再按二进制加 1。同样，−8 的展开式为 111000，而 8 的展开式为 001000，仍有 110111 + 1 = 111000。再看两端的情形（使用六位）。1 用 000001 表示，所以 −1 用 111110 + 1 = 111111 表示。31 用 011111 表示，所以 −31 用 100000 + 1 = 100001 表示。

[原题](dm-4-2.md#b259)

<a id="b68"></a>

<strong>50.</strong> 只需把练习 48 和 49 中的两种思路结合起来。要求 a−b，就计算 a + (−b)，利用练习 48 求 −b，再利用练习 49 求和。

[原题](dm-4-2.md#b261)

<a id="b69"></a>

<strong>52.</strong> 若这个数为正（即最左位为 0），两种展开式相同。若这个数为负（即最左位为 1），就将其反码表示按二进制加 1。例如，由练习 40 可知，−19 的六位反码表示为 101100。加 1 得到 101101，由练习 46 可知，这正是 −19 的六位补码表示。

[原题](dm-4-2.md#b263)

<a id="b70"></a>

<strong>54.</strong> 我们从高位到低位求这些展开式。例如，在 (e) 小题中，算得 7! &gt; 1000，但 6! ≤ 1000，因此展开式中出现的最高阶乘为 6! = 720。用带余除法求出 1000 除以 720 的商和余数，分别为 1 和 280。因此展开式的第一项为 1 · 6!，接下来是 280 的展开式，可用相同的方法求出。

[原题](dm-4-2.md#b268)

<a id="b71"></a>

<strong>a)</strong> 2 = 2! <strong>b)</strong> 7 = 3! + 1! <strong>c)</strong> 19 = 3 · 3! + 1! <strong>d)</strong> 87 = 3 · 4! + 2 · 3! + 2! + 1!

<a id="b72"></a>

<strong>e)</strong> 1000 = 6! + 2 · 5! + 4! + 2 · 3! + 2 · 2! <strong>f)</strong> 1000000 = 2 · 9! + 6 · 8! + 6 · 7! + 2 · 6! + 5 · 5! + 4! + 2 · 3! + 2 · 2!

<a id="b73"></a>

<strong>56.</strong> 这个算法与小学里通常使用的加法算法基本相同。从右向左逐列相加，必要时向下一列进位。每当表示 i! 的那一列所得的和大于 i 时，就需要进位。此时从该位的值中减去 i + 1，并向下一列进 1（因为 (i + 1)! = (i + 1) · i!)。

[原题](dm-4-2.md#b276)

<a id="b74"></a>

<strong>58.</strong> 两个部分积为 11100 和 1110000，分别是将 1110 左移一位和三位所得的结果。把这两个数相加，得到 10001100。

[原题](dm-4-2.md#b278)

<a id="b75"></a>

<strong>60.</strong> 减法其实与加法很相似，因此所需的位运算次数应当相当，即 O(n)。更具体地说，分析练习 59 的算法可以看出，循环执行 n 次，每一趟都只执行少数几次运算。

[原题](dm-4-2.md#b280)

<a id="b76"></a>

<strong>62.</strong> 在最坏情况下，a 的每一位都要与 b 的相应位比较，因此需要 O(n) 次比较。精确分析练习 61 的解答所给的过程可知，假设 while 循环中的逻辑「与」条件按从左到右的顺序高效求值（因而在那里不会比较 a<sub>0</sub> 和 b<sub>0</sub>），那么在最坏情况下需要进行 n + 1 次位比较。

[原题](dm-4-2.md#b282)

<a id="b77"></a>

<strong>64.</strong> 做一次模 m 的乘法，需要先将两个长度至多为 log m 位的整数相乘（因为它们都小于 m)，再除以 m，其长度也是 log m 位。因此，由例 11 及正文中提到的对算法 4 的分析可知，这需要 (log m)<sup>2</sup> 次位运算。这就是算法 5 的循环体内所做的运算。循环迭代 log n 次。因此，位运算总次数为 O((log m)<sup>2</sup> log n)。

[原题](dm-4-2.md#b284)
