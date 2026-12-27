# 8.1 递推关系的应用

原版第 1–8 页 · [English](../en/dm-sup-8-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 要排列一个有 n 个元素的集合，先选出第一个元素（有 n 种选法），再排列由余下 n − 1 个元素组成的集合。因此 P<sub>n</sub> = nP<sub>n−1</sub>。注意 P<sub>0</sub> = 1，因为空集只有一种排列，即空序列。

[原题](dm-8-1.md#b101)

<a id="b1"></a>

<strong>b)</strong> P<sub>n</sub> = nP<sub>n−1</sub> = n(n − 1)P<sub>n−2</sub> = · · · = n(n − 1) · · · 2 · 1 · P<sub>0</sub> = n!

<a id="b2"></a>

<strong>4.</strong> 这与练习 3 类似，解法完全相同。递推关系为 a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + 2a<sub>n−5</sub> + 2a<sub>n−10</sub> + a<sub>n−20</sub> + a<sub>n−50</sub> + a<sub>n−100</sub>。写出全部 100 个初始条件会相当繁琐。

[原题](dm-8-1.md#b107)

<a id="b3"></a>

<strong>6. a)</strong> 设 s<sub>n</sub> 为这类序列的个数。以 n 结尾的串一定是由一个以小于 n 的数结尾的串再接上最后一项 n 构成的。因此递推关系为 s<sub>n</sub> = s<sub>n−1</sub> + s<sub>n−2</sub> + · · · + s<sub>2</sub> + s<sub>1</sub>。还有另一种方法，所得答案形式更简洁。以 n 结尾的序列或者是以 n − 1 结尾的序列后面接上 n（显然有 s<sub>n−1</sub> 个这样的序列），或者根本不含 n − 1 这一项，后一种序列恰好可以由以 n − 1 结尾的序列将其中的 n − 1 换成 n 得到（显然也有 s<sub>n−1</sub> 个这样的序列）。因此 s<sub>n</sub> = 2s<sub>n−1</sub>。最后还可以注意到，通过代数运算可由第一种形式推出第二种形式，反过来也可以（例如 s<sub>4</sub> = 2s<sub>3</sub> = s<sub>3</sub> + s<sub>3</sub> = s<sub>3</sub> + s<sub>2</sub> + s<sub>2</sub> = s<sub>3</sub> + s<sub>2</sub> + s<sub>1</sub>)。

[原题](dm-8-1.md#b109)

<a id="b4"></a>

<strong>b)</strong> 若使用上面的第二种形式，就需要两个初始条件 s<sub>1</sub> = 1 和 s<sub>2</sub> = 1（否则，由于首尾两项相同，我们的论证就不成立）。以 1 结尾的序列只有一个，即只含这个 1 的序列。以 2 结尾的也只有序列 1, 2。若使用上面的第一种形式，只需初始条件 s<sub>1</sub> = 1 即可。

<a id="b5"></a>

<strong>c)</strong> 显然，满足这个递推关系和初始条件的解为，对所有 n ≥ 2 都有 s<sub>n</sub> = 2<sup>n−2</sup>。

<a id="b6"></a>

<strong>8.</strong> 这与练习 7 非常相似，只是需要再深入一层。

[原题](dm-8-1.md#b115)

<a id="b7"></a>

<strong>a)</strong> 设 a<sub>n</sub> 为长度为 n 且含三个连续的 0 的比特串个数。要构造一个长度为 n 且含三个连续的 0 的比特串，可以先写 1，再接一个长度为 n − 1 且含三个连续的 0 的串，或者先写 01，再接一个长度为 n − 2 且含三个连续的 0 的串，或者先写 001，再接一个长度为 n−3 且含三个连续的 0 的串，或者先写 000，再接任意一个长度为 n − 3 的串。这四种情形互斥，且穷尽了串的所有可能开头。根据分析，可以立即写出递推关系及其适用范围，n ≥ 3: a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + a<sub>n−3</sub> + 2<sup>n−3</sup>。

<a id="b8"></a>

<strong>b)</strong> 长度为 0、1 或 2 的比特串都不可能含有三个连续的 0，所以初始条件为 a<sub>0</sub> = a<sub>1</sub> = a<sub>2</sub> = 0。

<a id="b9"></a>

<strong>c)</strong> 利用递推关系计算从 a<sub>3</sub> 到 a<sub>7</sub> 的各项

<a id="b10"></a>

a<sub>3</sub> = a<sub>2</sub> + a<sub>1</sub> + a<sub>0</sub> + 2<sup>0</sup> = 0 + 0 + +0 + 1 = 1<br>a<sub>4</sub> = a<sub>3</sub> + a<sub>2</sub> + a<sub>1</sub> + 2<sup>1</sup> = 1 + 0 + 0 + 2 = 3<br>a<sub>5</sub> = a<sub>4</sub> + a<sub>3</sub> + a<sub>2</sub> + 2<sup>2</sup> = 3 + 1 + 0 + 4 = 8<br>a<sub>6</sub> = a<sub>5</sub> + a<sub>4</sub> + a<sub>3</sub> + 2<sup>3</sup> = 8 + 3 + 1 + 8 = 20<br>a<sub>7</sub> = a<sub>6</sub> + a<sub>5</sub> + a<sub>4</sub> + 2<sup>4</sup> = 20 + 8 + 3 + 16 = 47

<a id="b11"></a>

因此，长度为 7 且含三个连续 0 的比特串有 47 个。

<a id="b12"></a>

<strong>10.</strong> 我们先完全不用递推关系来解这道题。显然，不含串 01 的比特串只能由一串 1 后接一串 0 构成。其中 1 的个数可以是从 0 到 n 的任意整数，因此这样的串共有 n + 1 个。其余的串都至少出现一次 01。因此，含有 01 的比特串共有 2<sup>n</sup> −(n + 1) 个。不过，这种解法不符合本题的要求。

[原题](dm-8-1.md#b121)

<a id="b13"></a>

<strong>a)</strong> 设 a<sub>n</sub> 为长度为 n 且含有 01 的比特串的个数。要构造这样的串，可以先写一个 1，后接一个长度为 n − 1 且含有 01 的比特串，这样的串有 a<sub>n−1</sub> 个。另一种方法是对从 1 到 n − 1 的任意 k，先写 k 个 0，后接一个 1，再接任意 n − k − 1 个比特。对每个这样的 k，由于最后几个比特可任意选取，所以有 2<sup>n−k−1</sup> 个这样的串。因此，后一类串的个数为 2<sup>0</sup> + 2<sup>1</sup> + 2<sup>2</sup> + · · · + 2<sup>n−2</sup>，即 2<sup>n−1</sup> −1。于是得到递推关系 a<sub>n</sub> = a<sub>n−1</sub> + 2<sup>n−1</sup> − 1，它对所有 n ≥ 2 都成立。

<a id="b14"></a>

<strong>b)</strong> 初始条件为 a<sub>0</sub> = a<sub>1</sub> = 0，因为长度小于 2 的串不可能含有 01。

<a id="b15"></a>

<strong>c)</strong> 利用递推关系计算从 a<sub>2</sub> 到 a<sub>7</sub> 的各项

<a id="b16"></a>

a<sub>2</sub> = a<sub>1</sub> + 2<sup>1</sup> − 1 = 0 + 2 − 1 = 1<br>a<sub>3</sub> = a<sub>2</sub> + 2<sup>2</sup> − 1 = 1 + 4 − 1 = 4<br>a<sub>4</sub> = a<sub>3</sub> + 2<sup>3</sup> − 1 = 4 + 8 − 1 = 11<br>a<sub>5</sub> = a<sub>4</sub> + 2<sup>4</sup> − 1 = 11 + 16 − 1 = 26<br>a<sub>6</sub> = a<sub>5</sub> + 2<sup>5</sup> − 1 = 26 + 32 − 1 = 57<br>a<sub>7</sub> = a<sub>6</sub> + 2<sup>6</sup> − 1 = 57 + 64 − 1 = 120

<a id="b17"></a>

因此，长度为 7 且含有 01 的比特串有 120 个。注意，这与非递归的分析结果相符，因为 2<sup>7</sup> − (7 + 1) = 120。

<a id="b18"></a>

<strong>12.</strong> 这与练习 11 完全相同，只是又深入了一层。

[原题](dm-8-1.md#b127)

<a id="b19"></a>

<strong>a)</strong> 设 a<sub>n</sub> 为登上 n 级台阶的方法数。要登上 n 级台阶，第一步可以迈一级，再登上 n − 1 级（有 a<sub>n−1</sub> 种方法），或者第一步迈两级，再登上 n − 2 级（有 a<sub>n−2</sub> 种方法），或者第一步迈三级，再登上 n − 3 级（有 a<sub>n−3</sub> 种方法）。根据分析，可以立即写出递推关系及其适用范围，n ≥ 3: a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + a<sub>n−3</sub>。

<a id="b20"></a>

<strong>b)</strong> 初始条件为 a<sub>0</sub> = 1, a<sub>1</sub> = 1 和 a<sub>2</sub> = 2，因为登上零级台阶有一种方法（什么也不做），登上一级台阶显然只有一种方法，而登上两级台阶有两种方法（每次迈一级，迈两次，或一次迈两级）。注意，这个递推关系与练习 9 中的相同。

<a id="b21"></a>

<strong>c)</strong> 序列 {a<sub>n</sub>} 的每一项都是前三项之和，因此序列的开头为 a<sub>0</sub> = 1，a<sub>1</sub> = 1, a<sub>2</sub> = 2, a<sub>3</sub> = 4, a<sub>4</sub> = 7, a<sub>5</sub> = 13, a<sub>6</sub> = 24, a<sub>7</sub> = 44, a<sub>8</sub> = 81。由此可知，在本题的限制条件下，登上 8 级台阶共有 81 种方法。

<a id="b22"></a>

<strong>14. a)</strong> 设 a<sub>n</sub> 为含两个连续的 0 的三进制串个数。要构造这种串，可以先写 1 或 2，再接一个含两个连续的 0 的串（有 2a<sub>n−1</sub> 种方法），也可以先写 01 或 02，再接一个含两个连续的 0 的串（有 2a<sub>n−2</sub> 种方法），还可以先写 00，再接任意一个长度为 n − 2 的三进制串（这样的串显然有 3<sup>n−2</sup>)。因此对所有 n ≥ 2，递推关系为 a<sub>n</sub> = 2a<sub>n−1</sub> + 2a<sub>n−2</sub> + 3<sup>n−2</sup>。

[原题](dm-8-1.md#b134)

<a id="b23"></a>

<strong>b)</strong> 显然 a<sub>0</sub> = a<sub>1</sub> = 0。

<a id="b24"></a>

<strong>c)</strong> 利用递推关系计算从 a<sub>2</sub> 到 a<sub>6</sub> 的各项

<a id="b25"></a>

a<sub>2</sub> = 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>0</sup> = 2 · 0 + 2 · 0 + 1 = 1<br>a<sub>3</sub> = 2a<sub>2</sub> + 2a<sub>1</sub> + 3<sup>1</sup> = 2 · 1 + 2 · 0 + 3 = 5<br>a<sub>4</sub> = 2a<sub>3</sub> + 2a<sub>2</sub> + 3<sup>2</sup> = 2 · 5 + 2 · 1 + 9 = 21

<a id="b26"></a>

a<sub>5</sub> = 2a<sub>4</sub> + 2a<sub>3</sub> + 3<sup>3</sup> = 2 · 21 + 2 · 5 + 27 = 79<br>a<sub>6</sub> = 2a<sub>5</sub> + 2a<sub>4</sub> + 3<sup>4</sup> = 2 · 79 + 2 · 21 + 81 = 281

<a id="b27"></a>

因此，长度为 6 且含有两个连续的 0 的比特串有 281 个。

<a id="b28"></a>

<strong>16. a)</strong> 令 a<sub>n</sub> 为含有两个连续的 0 或两个连续的 1 的三进制串的个数。构造这样的串时，可以以 2 开头，后接一个含有两个连续的 0 或两个连续的 1 的串，这有 a<sub>n−1</sub> 种方式。不过还有其他可能性。对从 0 到 n − 2 的每个 k，串可以以 n − 1 − k 个交替出现的 0 和 1 开头，后接一个 2，再接一个长度为 k 且含有两个连续的 0 或两个连续的 1 的串。这样的串有 2a<sub>k</sub> 个，因为开头部分有两种交替方式。另一种可能是串中根本没有 2。此时它必定先有 n − k − 2 个交替出现的 0 和 1，接着是一对 0 或一对 1，然后是长度为 k 的任意串。这样的串有 2 · 3<sup>k</sup> 个。现在让 k 从 0 取到 n − 2，把这些数量相加，所得的和为 3<sup>n−1</sup> − 1（因为这是一个等比数列）。综合以上结果，得到下列递推关系，其适用范围为 n ≥ 2: a<sub>n</sub> = a<sub>n−1</sub> + 2a<sub>n−2</sub> + 2a<sub>n−3</sub> + · · · + 2a<sub>0</sub> + 3<sup>n−1</sup> − 1.（在这个递推关系中用 n − 1 替换 n，再用所得递推关系与原式作差，就得到本题如下闭式递推关系：a<sub>n</sub> = 2a<sub>n−1</sub> + a<sub>n−2</sub> + 2 · 3<sup>n−2</sup>。）

[原题](dm-8-1.md#b140)

<a id="b29"></a>

<strong>b)</strong> 显然 a<sub>0</sub> = a<sub>1</sub> = 0。

<a id="b30"></a>

<strong>c)</strong> 利用递推关系计算从 a<sub>2</sub> 到 a<sub>6</sub> 的各项

<a id="b31"></a>

a<sub>2</sub> = a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>1</sup> − 1 = 0 + 2 · 0 + 3 − 1 = 2<br>a<sub>3</sub> = a<sub>2</sub> + 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>2</sup> − 1 = 2 + 2 · 0 + 2 · 0 + 9 − 1 = 10<br>a<sub>4</sub> = a<sub>3</sub> + 2a<sub>2</sub> + 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>3</sup> − 1 = 10 + 2 · 2 + 2 · 0 + 2 · 0 + 27 − 1 = 40<br>a<sub>5</sub> = a<sub>4</sub> + 2a<sub>3</sub> + 2a<sub>2</sub> + 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>4</sup> − 1 = 40 + 2 · 10 + 2 · 2 + 2 · 0 + 2 · 0 + 81 − 1 = 144<br>a<sub>6</sub> = a<sub>5</sub> + 2a<sub>4</sub> + 2a<sub>3</sub> + 2a<sub>2</sub> + 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>5</sup> − 1<br>= 144 + 2 · 40 + 2 · 10 + 2 · 2 + 2 · 0 + 2 · 0 + 243 − 1 = 490

<a id="b32"></a>

因此，长度为 6 且含有两个连续的 0 或两个连续的 1 的三进制串有 490 个。

<a id="b33"></a>

<strong>18. a)</strong> 设 a<sub>n</sub> 为含有两个连续相同符号的三进制串的个数。我们将利用三个符号之间的对称性来推导 a<sub>n</sub> 的递推关系。具体来说，以这三个符号中的每一个开头的这类串都必定有 a<sub>n</sub>/3 个。现在看看怎样确定一个满足条件的长度为 n 的串。首符号有三种选法。可以在其后接一个以不同符号开头但含有一对连续相同符号的串；根据刚才的讨论，这样的串有 2a<sub>n−1</sub>/3 个。也可以在首符号后再接一个相同的符号，然后接一个长度为 n − 2 的任意串；这样的串显然有 3<sup>n−2</sup> 个。因此递推关系为 a<sub>n</sub> = 3 · ((2a<sub>n−1</sub>/3) + 3<sup>n−2</sup>) = 2a<sub>n−1</sub> + 3<sup>n−1</sup>，对所有 n ≥ 2 都成立。

[原题](dm-8-1.md#b146)

<a id="b34"></a>

<strong>b)</strong> 显然 a<sub>0</sub> = a<sub>1</sub> = 0。

<a id="b35"></a>

<strong>c)</strong> 利用递推关系计算从 a<sub>2</sub> 到 a<sub>6</sub> 的各项

<a id="b36"></a>

a<sub>2</sub> = 2a<sub>1</sub> + 3<sup>1</sup> = 2 · 0 + 3 = 3<br>a<sub>3</sub> = 2a<sub>2</sub> + 3<sup>2</sup> = 2 · 3 + 9 = 15<br>a<sub>4</sub> = 2a<sub>3</sub> + 3<sup>3</sup> = 2 · 15 + 27 = 57<br>a<sub>5</sub> = 2a<sub>4</sub> + 3<sup>4</sup> = 2 · 57 + 81 = 195<br>a<sub>6</sub> = 2a<sub>5</sub> + 3<sup>5</sup> = 2 · 195 + 243 = 633

<a id="b37"></a>

因此，长度为 6 且含有两个连续的 0、两个连续的 1 或两个连续的 2 的比特串有 633 个。

<a id="b38"></a>

<strong>20.</strong> 设 a<sub>n</sub> 为支付 5n 美分通行费的方式数。（显然，若通行费不是 5 美分的整数倍，就无法支付。）

[原题](dm-8-1.md#b153)

<a id="b39"></a>

<strong>a)</strong> 本题与练习 11 同构，所以答案相同，即 a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub>，初始条件为 a<sub>0</sub> = a<sub>1</sub> = 1。

<a id="b40"></a>

<strong>b)</strong> 迭代得到 a<sub>9</sub> = 55。

<a id="b41"></a>

<strong>22. a)</strong> 先计算前几项，了解一下变化规律。显然 R<sub>1</sub> = 2，因为比如赤道就把球面分成两个半球面。还有 R<sub>2</sub> = 4 和 R<sub>3</sub> = 8。试分析加入第 n 个大圆时会发生什么。它必定与其余每个大圆相交两次（交点位于同一直径的两端），而每次相交都使原来的一个区域分成两个区域，如练习 21 所示。原来有 n − 1 个大圆，因而新增 2(n − 1) 个区域。因此 R<sub>n</sub> = R<sub>n−1</sub> + 2(n − 1)。若规定初始条件为 R<sub>1</sub> = 2，则上面求得的 R<sub>2</sub> 和 R<sub>3</sub> 的值与此递推关系一致。注意，R<sub>4</sub> = 14, R<sub>5</sub> = 22，依此类推。

[原题](dm-8-1.md#b158)

<a id="b42"></a>

<strong>b)</strong> 采用常用的方法，如[第 2.4 节](dm-2-4.md)[练习 17](dm-2-4.md#b277) 所示。最后一行用到了熟悉的前 n − 1 个正整数的求和公式。注意，所得公式与上面算出的值一致。

<a id="b43"></a>

R<sub>n</sub> = 2(n − 1) + R<sub>n−1</sub><br>= 2(n − 1) + 2(n − 2) + R<sub>n−2</sub><br>= 2(n − 1) + 2(n − 2) + 2(n − 3) + R<sub>n−3</sub><br>⋮<br>= 2(n − 1) + 2(n − 2) + 2(n − 3) + 2 · 1 + R<sub>1</sub><br>= n(n − 1) + 2 = n<sup>2</sup> − n + 2

<a id="b44"></a>

<strong>24.</strong> 令 e<sub>n</sub> 为长度为 n 且含偶数个 0 的比特序列的个数。由此可知，含奇数个 0 的比特序列有 2<sup>n</sup> − e<sub>n</sub> 个。构造长度为 n 且含偶数个 0 的比特串有两种方式。可以以 1 开头，后接长度为 n − 1 且含偶数个 0 的比特串，这样的串有 e<sub>n−1</sub> 个；也可以以 0 开头，后接长度为 n − 1 且含奇数个 0 的比特串，这样的串有 2<sup>n−1</sup> − e<sub>n−1</sub> 个。因此 e<sub>n</sub> = e<sub>n−1</sub> + 2<sup>n−1</sup> − e<sub>n−1</sub>，化简得 e<sub>n</sub> = 2<sup>n−1</sup>。另见[第 6.4 节](dm-6-4.md)[练习 35](dm-6-4.md#b168)。

[原题](dm-8-1.md#b162)

<a id="b45"></a>

<strong>26.</strong> 设 a<sub>n</sub> 为铺法数。

[原题](dm-8-1.md#b164)

<a id="b46"></a>

<strong>a)</strong> 按照提示求解。若最右边的多米诺骨牌竖放，则左边 n − 1 列也由骨牌铺满，有 a<sub>n−1</sub> 种铺法。若最右边的骨牌横放，则在它正下方还必须有一块骨牌，两块骨牌一起铺满最后两列。因此前 n−2 列也需要用骨牌铺满，有 a<sub>n−2</sub> 种铺法。于是得到斐波那契递推关系 a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub>。

<a id="b47"></a>

<strong>b)</strong> 显然 a<sub>1</sub> = 1 且 a<sub>2</sub> = 2。

<a id="b48"></a>

<strong>c)</strong> 所得数列就是将斐波那契数列平移一项得到的数列。因此数列为 1、2、3、5、8、13、21、34、55、89、144、233、377、610、987、1597、2584、……，所以本小题的答案为 2584。

<a id="b49"></a>

<strong>28.</strong> 初始条件当然成立。对 n 作归纳证明递推关系，先从基础情形 n = 5 和 n = 6 开始，此时分别有 5f<sub>1</sub> + 3f<sub>0</sub> = 5 = f<sub>5</sub> 和 5f<sub>2</sub> + 3f<sub>1</sub> = 8 = f<sub>6</sub>。假定归纳假设成立，则有 5f<sub>n−4</sub> + 3f<sub>n−5</sub> = 5(f<sub>n−5</sub> + f<sub>n−6</sub>) + 3(f<sub>n−6</sub> + f<sub>n−7</sub>) = (5f<sub>n−5</sub> +3f<sub>n−6</sub>)+(5f<sub>n−6</sub> +3f<sub>n−7</sub>) = f<sub>n−1</sub> +f<sub>n−2</sub> = f<sub>n</sub>（这里同时用到了归纳假设和斐波那契数的递归定义）。最后，对 n 作归纳，证明 f<sub>5n</sub> 能被 5 整除。当 n = 1 时结论成立，因为 f<sub>5</sub> = 5 能被 5 整除。假设 f<sub>5n</sub> 能被 5 整除。则 f<sub>5(n+1)</sub> = f<sub>5n+5</sub> = 5f<sub>5n+1</sub> + 3f<sub>5n</sub> 能被 5 整除，因为这个表达式中的两个加数都能被 5 整除。

[原题](dm-8-1.md#b170)

<a id="b50"></a>

<strong>30. a)</strong> 按最外层乘号所在的位置，从左到右系统地列出各种情形：

[原题](dm-8-1.md#b174)

<a id="b51"></a>

x<sub>0</sub> · (x<sub>1</sub> · (x<sub>2</sub> · (x<sub>3</sub> · x<sub>4</sub>)))<br>x<sub>0</sub> · (x<sub>1</sub> · ((x<sub>2</sub> · x<sub>3</sub>) · x<sub>4</sub>))

<a id="b52"></a>

x<sub>0</sub> · ((x<sub>1</sub> · x<sub>2</sub>) · (x<sub>3</sub> · x<sub>4</sub>))<br>x<sub>0</sub> · ((x<sub>1</sub> · (x<sub>2</sub> · x<sub>3</sub>)) · x<sub>4</sub>)<br>x<sub>0</sub> · (((x<sub>1</sub> · x<sub>2</sub>) · x<sub>3</sub>) · x<sub>4</sub>)<br>(x<sub>0</sub> · x<sub>1</sub>) · (x<sub>2</sub> · (x<sub>3</sub> · x<sub>4</sub>))<br>(x<sub>0</sub> · x<sub>1</sub>) · ((x<sub>2</sub> · x<sub>3</sub>) · x<sub>4</sub>)<br>(x<sub>0</sub> · (x<sub>1</sub> · x<sub>2</sub>)) · (x<sub>3</sub> · x<sub>4</sub>)<br>((x<sub>0</sub> · x<sub>1</sub>) · x<sub>2</sub>) · (x<sub>3</sub> · x<sub>4</sub>)<br>(x<sub>0</sub> · (x<sub>1</sub> · (x<sub>2</sub> · x<sub>3</sub>))) · x<sub>4</sub><br>(x<sub>0</sub> · ((x<sub>1</sub> · x<sub>2</sub>) · x<sub>3</sub>)) · x<sub>4</sub><br>((x<sub>0</sub> · x<sub>1</sub>) · (x<sub>2</sub> · x<sub>3</sub>)) · x<sub>4</sub><br>((x<sub>0</sub> · (x<sub>1</sub> · x<sub>2</sub>)) · x<sub>3</sub>) · x<sub>4</sub><br>(((x<sub>0</sub> · x<sub>1</sub>) · x<sub>2</sub>) · x<sub>3</sub>) · x<sub>4</sub>

<a id="b53"></a>

<strong>b)</strong> 由例 5 可知 C<sub>0</sub> = 1, C<sub>1</sub> = 1 且 C<sub>3</sub> = 5。又因三个数的乘积只有两种加括号的方法，很容易看出 C<sub>2</sub> = 2。因此由递推关系得到 C<sub>4</sub> = C<sub>0</sub>C<sub>3</sub> + C<sub>1</sub>C<sub>2</sub> + C<sub>2</sub>C<sub>1</sub> + C<sub>3</sub>C<sub>0</sub> = 1 · 5 + 1 · 2 + 2 · 1 + 5 · 1 = 14。上面列出的解的个数正确。

<a id="b54"></a>

<strong>c)</strong> 这里 n = 4，所以由公式得 $\frac15 C(8,4)=\frac15\cdot 8\cdot 7\cdot 6\cdot 5/4!=14$。

<a id="b55"></a>

<strong>32.</strong> 令 a<sub>n</sub> 为解开这个谜题所需的移动次数。

[原题](dm-8-1.md#b179)

<a id="b56"></a>

<strong>a)</strong> 为了将最底下的圆盘从柱 1 上移走，必须先把其余 n − 1 个圆盘移到柱 3 上（因为必须把最底下的圆盘移到柱 2 上），这需要 a<sub>n−1</sub> 步。接着可以将最底下的圆盘移到柱 2 上（再用一步）。但目标是将它移到柱 3 上，所以现在必须把其余 n − 1 个圆盘从柱 3 移回柱 1，暂时让最底下的圆盘留在柱 2 上。由对称性，这又需要 a<sub>n−1</sub> 步。再用一步就能将最底下的圆盘从柱 2 移到柱 3。现在还需 a<sub>n−1</sub> 步将剩余圆盘从柱 1 移到柱 3。因此递推关系为 a<sub>n</sub> = 3a<sub>n−1</sub> + 2。初始条件当然是 a<sub>0</sub> = 0。

<a id="b57"></a>

<strong>b)</strong> 计算前几项得到 a<sub>1</sub> = 2, a<sub>2</sub> = 8, a<sub>3</sub> = 26 和 a<sub>4</sub> = 80。看起来 a<sub>n</sub> = 3<sup>n</sup> − 1。用归纳法很容易验证这一点，基础情形为 a<sub>0</sub> = 3<sup>0</sup> − 1 = 1 − 1 = 0，而 3a<sub>n−1</sub> + 2 = 3 · (3<sup>n−1</sup> − 1) + 2 = 3<sup>n</sup> − 3 + 2 = 3<sup>n</sup> − 1 = a<sub>n</sub>。

<a id="b58"></a>

<strong>c)</strong> 分配圆盘时，只需选择每个圆盘放在哪根柱子上，因为同一根柱子上的圆盘顺序是固定的。由于每个圆盘都有三种选择，答案为 3<sup>n</sup>。

<a id="b59"></a>

<strong>d)</strong> 解这个谜题的过程中共有 1 + a<sub>n</sub> = 3<sup>n</sup> 种圆盘布局，即初始布局和每次移动后的布局。各次布局都不可能与先前的布局重复，否则同一布局两次出现之间的那些移动就毫无意义。因此，这 3<sup>n</sup> 种布局各不相同。由 (c) 小题可知，恰好共有 3<sup>n</sup> 种布局，所以每一种布局都出现过。

<a id="b60"></a>

<strong>34.</strong> 按照提示操作，看来确实有 J(n) = 2k + 1，其中 k 是从 n 中减去不超过它的最大的 2 的幂后剩下的数（即 n = 2<sup>m</sup> + k 且 k &lt; 2<sup>m</sup>)。

[原题](dm-8-1.md#b186)

<a id="b61"></a>

<strong>36.</strong> 基础步骤很简单，因为当 n = 1 = 2<sup>0</sup> + 0 时，练习 34 中的猜想说的是 J(n) = 2 · 0 + 1 = 1，这显然正确。在归纳步骤中，按参加者人数是偶数还是奇数分两种情形。若有 2n 人，按照练习 34 的提示设 2n = 2<sup>m</sup> + k。于是 k 必为偶数，可写成 n = 2<sup>m−1</sup> + (k/2)，且 k/2 &lt; 2<sup>m−1</sup>。由归纳假设得 J(n) = 2(k/2) + 1 = k + 1。再由练习 35 的递推关系得 J(2n) = 2J(n) − 1 = 2(k + 1) − 1 = 2k + 1，即得所证。对于另一种情形，设有 2n + 1 人，仍按照练习 34 的提示写成 2n + 1 = 2<sup>m</sup> + k。于是 k 必为奇数，可写成 n = 2<sup>m−1</sup> + (k − 1)/2，其中 (k − 1)/2 &lt; 2<sup>m−1</sup>。由归纳假设得 J(n) = 2((k − 1)/2) + 1 = k。再由练习 35, J(2n + 1) = 2J(n) + 1 = 2k + 1，即得所证。

[原题](dm-8-1.md#b188)

<a id="b62"></a>

<strong>38.</strong> 由于一次只能移动一个圆盘，把最小的圆盘从中等圆盘上移走需要一步，把中等圆盘从最大圆盘上移走又需要一步。类似地，将这些圆盘重新叠在一起也需要两步。当然，还至少需要一步把最大圆盘从柱 1 上移走。因此，最少也需要五步。要看出五步确实可行，只需按显而易见的方式移动（圆盘 1 最小，$a\xrightarrow{b}c$ 表示将圆盘 b 从柱 a 移到柱 $c\colon\ 1\xrightarrow{1}2,1\xrightarrow{2}3,1\xrightarrow{3}4,3\xrightarrow{2}4,2\xrightarrow{1}4$。

[原题](dm-8-1.md#b191)

<a id="b63"></a>

<strong>40.</strong> 按照我们的记号（见练习 38），圆盘 1 最小，圆盘 n 最大，$a\xrightarrow{b}c$ 表示将圆盘 b 从柱 a 移到柱 c。

[原题](dm-8-1.md#b193)

<a id="b64"></a>

<strong>a)</strong> 根据算法，由于 5 在三角数 t<sub>2</sub> = 3 和 t<sub>3</sub> = 6 之间，取 k = 3。移动步骤是，先将 5 − 3 = 2 个圆盘从柱 1 移到柱 $2\ (1\xrightarrow{1}3,1\xrightarrow{2}2,3\xrightarrow{1}2)$，再利用柱 1、3 和 4 将圆盘 3、4 和 5 移到柱 $4\ (1\xrightarrow{3}4,1\xrightarrow{4}3,4\xrightarrow{3}3,1\xrightarrow{5}4,3\xrightarrow{3}1,3\xrightarrow{4}4,1\xrightarrow{3}4)$，然后将圆盘 1 和 2 从柱 2 移到柱 $4\ (2\xrightarrow{1}3,2\xrightarrow{2}4,3\xrightarrow{1}4)$。注意，一共移动了 13 次。

<a id="b65"></a>

<strong>b)</strong> 根据算法，由于 6 在三角数 t<sub>2</sub> = 3 和 t<sub>3</sub> = 6 之间，取 k = 3。移动步骤是，先将 6−3 = 3 个圆盘从柱 1 移到柱 $2\ (1\xrightarrow{1}3,1\xrightarrow{2}4,1\xrightarrow{3}2,4\xrightarrow{2}2,3\xrightarrow{1}2)$，再利用柱 1、3 和 4 将圆盘 4、5 和 6 移到柱 $4\ (1\xrightarrow{4}4,1\xrightarrow{5}3,4\xrightarrow{4}3,1\xrightarrow{6}4,3\xrightarrow{4}1,3\xrightarrow{5}4$，$1\xrightarrow{4}4)$，然后将圆盘 1、2 和 3 从柱 2 移到柱 $4\ (2\xrightarrow{1}3,2\xrightarrow{2}1,2\xrightarrow{3}4,1\xrightarrow{2}4,3\xrightarrow{1}4)$。注意，一共移动了 17 次。

<a id="b66"></a>

<strong>c)</strong> 根据算法，由于 7 在三角数 t<sub>3</sub> = 6 和 t<sub>4</sub> = 10 之间，取 k = 4。先将 7 − 4 = 3 个圆盘从柱 1 移到柱 2（与 (b) 小题一样，移动五次），再利用柱 1、3 和 4 将圆盘 4、5、6 和 7 移到柱 4（用通常的汉诺塔算法，移动 15 次），然后将圆盘 1、2 和 3 从柱 2 移到柱 4（与 (b) 小题一样，再移动五次）。注意，一共移动了 25 次。

<a id="b67"></a>

<strong>d)</strong> 根据算法，由于 8 在三角数 t<sub>3</sub> = 6 和 t<sub>4</sub> = 10 之间，取 k = 4。先将 8 − 4 = 4 个圆盘从柱 1 移到柱 2（与练习 39 一样，移动九次，只是这里用柱 2 代替柱 4），再利用柱 1、3 和 4 将圆盘 5、6、7 和 8 移到柱 4（用通常的汉诺塔算法，移动 15 次），然后将圆盘 1、2、3 和 4 从柱 2 移到柱 4（同上，再移动九次）。注意，一共移动了 33 次。

<a id="b68"></a>

<strong>42.</strong> 为了明确问题，注意所选的 k 是满足 n ≤ k(k+1)/2 的最小非负整数。若 n − 1 ≠ k(k − 1)/2，则同一个 k 值也适用于 n − 1；否则为 n − 1 选取的值是 k − 1。若 n − 1 ≠ k(k − 1)/2，在不等式两边减去 k，还可得出满足 n − k ≤ m(m + 1)/2 的最小非负整数 m 为 m = k − 1，因此 k − 1 是弗雷姆–斯图尔特算法为 n − k 选取的值。现在用归纳法证明，基础步骤显然成立。归纳步骤分两种情形。若 n − 1 ≠ k(k − 1)/2，则由练习 41 的递推关系得 R(n) = 2R(n − k) + 2<sup>k</sup> − 1 和 R(n − 1) = 2R(n − k − 1) + 2<sup>k</sup> − 1。两式相减得 R(n) − R(n − 1) = 2(R(n − k) − R(n − k − 1))。由于 k − 1 是为 n − k 选取的值，根据归纳假设，这个差为 2·2<sup>k−2</sup> = 2<sup>k−1</sup>，即得所证。另一方面，若 n−1 = k(k −1)/2，则 R(n) − R(n − 1) = 2R(n − k) + 2<sup>k</sup> − 1 − (2R(n − 1 − (k − 1)) + 2<sup>k−1</sup> − 1 = 2<sup>k−1</sup>。

[原题](dm-8-1.md#b199)

<a id="b69"></a>

<strong>44.</strong> 由于弗雷姆–斯图尔特算法能解开这个谜题，它所用的移动次数 R(n) 就是解开谜题所需移动次数的一个上界。由练习 43 可知这些数的递推关系或公式。下表列出了 n、相应的 k 和 t<sub>k</sub>，以及 R(n)。

[原题](dm-8-1.md#b202)

<a id="b70"></a>

| n | k | t<sub>k</sub> | R(n) |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 2 | 2 | 3 | 3 |
| 3 | 2 | 3 | 5 |
| 4 | 3 | 6 | 9 |

<a id="b71"></a>

| n | k | t<sub>k</sub> | R(n) |
| --- | --- | --- | --- |
| 5 | 3 | 6 | 13 |
| 6 | 3 | 6 | 17 |
| 7 | 4 | 10 | 25 |
| 8 | 4 | 10 | 33 |
| 9 | 4 | 10 | 41 |
| 10 | 4 | 10 | 49 |
| 11 | 5 | 15 | 65 |
| 12 | 5 | 15 | 81 |
| 13 | 5 | 15 | 97 |
| 14 | 5 | 15 | 113 |
| 15 | 5 | 15 | 129 |
| 16 | 6 | 21 | 161 |
| 17 | 6 | 21 | 193 |
| 18 | 6 | 21 | 225 |
| 19 | 6 | 21 | 257 |
| 20 | 6 | 21 | 289 |
| 21 | 6 | 21 | 321 |
| 22 | 7 | 28 | 353 |
| 23 | 7 | 28 | 417 |
| 24 | 7 | 28 | 481 |
| 25 | 7 | 28 | 545 |

<a id="b72"></a>

<strong>46. a)</strong> ∇a<sub>n</sub> = 4 − 4 = 0 <strong>b)</strong> ∇a<sub>n</sub> = 2n − 2(n − 1) = 2

[原题](dm-8-1.md#b208)

<a id="b73"></a>

<strong>c)</strong> ∇a<sub>n</sub> = n<sup>2</sup> − (n − 1)<sup>2</sup> = 2n − 1 <strong>d)</strong> ∇a<sub>n</sub> = 2<sup>n</sup> − 2<sup>n−1</sup> = 2<sup>n−1</sup>

<a id="b74"></a>

<strong>48.</strong> 由定义作代数运算即可立即得出结论。

[原题](dm-8-1.md#b214)

<a id="b75"></a>

<strong>50.</strong> 对 k 作归纳证明。k = 1 的情形已在练习 48 中证明。假定归纳假设成立，即对所有 n，a<sub>n−k</sub> 都可用 a<sub>n</sub>, ∇a<sub>n</sub>, . . . , ∇<sup>k</sup>a<sub>n</sub> 表示。我们将证明 a<sub>n−(k+1)</sub> 可用 a<sub>n</sub>, ∇a<sub>n</sub>, . . . , ∇<sup>k</sup>a<sub>n</sub>, ∇<sup>k+1</sup>a<sub>n</sub> 表示。由定义可知 a<sub>n−1</sub> = a<sub>n</sub>−∇a<sub>n</sub>，且对所有 i 都有 ∇<sup>i</sup>a<sub>n−1</sub> = ∇<sup>i</sup>a<sub>n</sub>−∇<sup>i+1</sup>a<sub>n</sub>。根据归纳假设可知，a<sub>(n−1)−k</sub>（即 a<sub>n−(k+1)</sub> 的另一种写法）可以表示为 f(a<sub>n−1</sub>, ∇a<sub>n−1</sub>, . . . , ∇<sup>k</sup>a<sub>n−1</sub>) = f(a<sub>n</sub>−∇a<sub>n</sub>, ∇a<sub>n</sub>−∇<sup>2</sup>a<sub>n</sub>, . . . , ∇<sup>k</sup>a<sub>n</sub>−∇<sup>k+1</sup>a<sub>n</sub>)，这正是所要证明的结论。注意，这里涉及的所有方程实际上都是线性的。

[原题](dm-8-1.md#b216)

<a id="b76"></a>

<strong>52.</strong> 由练习 50 可知，每个 a<sub>n−i</sub> 都可以这样表示（表示成线性函数），所以整个递推关系 a<sub>n</sub> = c<sub>1</sub>a<sub>n−1</sub> + c<sub>2</sub>a<sub>n−2</sub> + · · · + c<sub>k</sub>a<sub>n−k</sub> 可以写成 a<sub>n</sub> = c<sub>1</sub>f<sub>1</sub> + c<sub>2</sub>f<sub>2</sub> + · · · + c<sub>k</sub>f<sub>k</sub>，其中每个 f<sub>i</sub> 都是关于 a<sub>n</sub>, ∇a<sub>n</sub>, . . . , ∇<sup>k</sup>a<sub>n</sub> 的线性表达式。这样就得到了所需的差分方程。

[原题](dm-8-1.md#b218)

<a id="b77"></a>

<strong>54.</strong> 本题的解答包含在练习 55 的解答中。

[原题](dm-8-1.md#b220)

<a id="b78"></a>

<strong>56. a)</strong> 若各项均非负，则所取的项越多，和就越大。像 5, −2 这样的序列表明，若有些项为负，取所有项时和未必达到最大值。在这个例子中，只取第一项时和最大，取所有项得到的和反而较小。

[原题](dm-8-1.md#b226)

<a id="b79"></a>

<strong>b)</strong> 若一段连续项必须以 a<sub>k</sub> 结尾，那么它或者仅含 a<sub>k</sub> 一项，或者由一段以 a<sub>k−1</sub> 结尾的连续项再接上 a<sub>k</sub> 构成。在第二种情形下，要使这样的和最大，就必须取以 a<sub>k−1</sub> 结尾的连续项的最大和。因此给出的递推关系必然成立。

<a id="b80"></a>

<strong>c)</strong> 利用 (b) 小题中的递推关系计算并存储 M(k) 的各个值。还可以对每个 k，存下以位置 k 结尾且达到最大和的那段连续数的起始位置。这样既能得到和，也能知道将哪些项相加可以得到这个和。还要注意，max 函数选择第一个参数当且仅当 M(k − 1) 为正（或非负）。

<a id="b81"></a>

```
procedure max sum(a₁, a₂,..., a_{n} : real numbers)
M (1) := a₁
for k := 2 to n
    M (k) := max(M(k − 1) + a_{k}, a_{k})
return M(n)
```

<a id="b82"></a>

<strong>d)</strong> M(k) 的值依次为 2, −1（因为 −3 + 2 &gt; −3), 4（因为 4 &gt; −1 + 4), 5（因为 4 + 1 &gt; 1), 3（因为 5 + (−2) &gt; −2)，以及 6（因为 3 + 3 &gt; 3)。

<a id="b83"></a>

<strong>e)</strong> 该算法只有一个循环，其中包含少量算术运算，共迭代 O(n) 次。
