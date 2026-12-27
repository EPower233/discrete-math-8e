# 8.2 求解线性递推关系

原版第 8–14 页 · [English](../en/dm-sup-8-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> 二阶常系数线性齐次递推关系

[原题](dm-8-2.md#b194)

<a id="b1"></a>

<strong>b)</strong> 常系数线性非齐次递推关系

<a id="b2"></a>

<strong>c)</strong> 非线性递推关系

<a id="b3"></a>

<strong>d)</strong> 三阶常系数线性齐次递推关系

<a id="b4"></a>

<strong>e)</strong> 线性齐次递推关系，但系数不是常数

<a id="b5"></a>

<strong>f)</strong> 常系数线性非齐次递推关系

<a id="b6"></a>

<strong>g)</strong> 七阶常系数线性齐次递推关系

<a id="b7"></a>

<strong>4.</strong> 对每道题，先写出特征方程，求出它的根，据此写出通解。再代入初始条件，得到一个线性方程组。解这个方程组以确定通解中的任意常数，最后写出唯一的答案。

[原题](dm-8-2.md#b210)

<a id="b8"></a>

<strong>a)</strong> r<sup>2</sup> − r − 6 = 0 r = −2, 3

<a id="b9"></a>

a<sub>n</sub> = α<sub>1</sub>(−2)<sup>n</sup> + α<sub>2</sub>3<sup>n</sup><br>3 = α<sub>1</sub> + α<sub>2</sub><br>6 = −2α<sub>1</sub> + 3α<sub>2</sub><br>α<sub>1</sub> = 3/5 α<sub>2</sub> = 12/5<br>a<sub>n</sub> = (3/5)(−2)<sup>n</sup> + (12/5)3<sup>n</sup>

<a id="b10"></a>

<strong>b)</strong> r<sup>2</sup> − 7r + 10 = 0 r = 2, 5

<a id="b11"></a>

a<sub>n</sub> = α<sub>1</sub>2<sup>n</sup> + α<sub>2</sub>5<sup>n</sup><br>2 = α<sub>1</sub> + α<sub>2</sub><br>1 = 2α<sub>1</sub> + 5α<sub>2</sub><br>α<sub>1</sub> = 3 α<sub>2</sub> = −1<br>a<sub>n</sub> = 3 · 2<sup>n</sup> − 5<sup>n</sup>

<a id="b12"></a>

<strong>c)</strong> r<sup>2</sup> − 6r + 8 = 0 r = 2, 4

<a id="b13"></a>

a<sub>n</sub> = α<sub>1</sub>2<sup>n</sup> + α<sub>2</sub>4<sup>n</sup><br>4 = α<sub>1</sub> + α<sub>2</sub><br>10 = 2α<sub>1</sub> + 4α<sub>2</sub><br>α<sub>1</sub> = 3 α<sub>2</sub> = 1<br>a<sub>n</sub> = 3 · 2<sup>n</sup> + 4<sup>n</sup>

<a id="b14"></a>

<strong>d)</strong> r<sup>2</sup> − 2r + 1 = 0 r = 1, 1

<a id="b15"></a>

a<sub>n</sub> = α<sub>1</sub>1<sup>n</sup> + α<sub>2</sub>n1<sup>n</sup> = α<sub>1</sub> + α<sub>2</sub>n<br>4 = α<sub>1</sub><br>1 = α<sub>1</sub> + α<sub>2</sub><br>α<sub>1</sub> = 4 α<sub>2</sub> = −3<br>a<sub>n</sub> = 4 − 3n

<a id="b16"></a>

<strong>e)</strong> r<sup>2</sup> − 1 = 0 r = −1, 1

<a id="b17"></a>

a<sub>n</sub> = α<sub>1</sub>(−1)<sup>n</sup> + α<sub>2</sub>1<sup>n</sup> = α<sub>1</sub>(−1)<sup>n</sup> + α<sub>2</sub><br>5 = α<sub>1</sub> + α<sub>2</sub><br>− 1 = −α<sub>1</sub> + α<sub>2</sub><br>α<sub>1</sub> = 3 α<sub>2</sub> = 2<br>a<sub>n</sub> = 3 · (−1)<sup>n</sup> + 2

<a id="b18"></a>

<strong>f)</strong> r<sup>2</sup> + 6r + 9 = 0 r = −3, −3

<a id="b19"></a>

a<sub>n</sub> = α<sub>1</sub>(−3)<sup>n</sup> + α<sub>2</sub>n(−3)<sup>n</sup><br>3 = α<sub>1</sub><br>− 3 = −3α<sub>1</sub> − 3α<sub>2</sub><br>α<sub>1</sub> = 3 α<sub>2</sub> = −2<br>a<sub>n</sub> = 3(−3)<sup>n</sup> − 2n(−3)<sup>n</sup> = (3 − 2n)(−3)<sup>n</sup>

<a id="b20"></a>

<strong>g)</strong> r<sup>2</sup> + 4r − 5 = 0 r = −5, 1

<a id="b21"></a>

a<sub>n</sub> = α<sub>1</sub>(−5)<sup>n</sup> + α<sub>2</sub>1<sup>n</sup> = α<sub>1</sub>(−5)<sup>n</sup> + α<sub>2</sub><br>2 = α<sub>1</sub> + α<sub>2</sub><br>8 = −5α<sub>1</sub> + α<sub>2</sub><br>α<sub>1</sub> = −1 α<sub>2</sub> = 3<br>a<sub>n</sub> = − (−5)<sup>n</sup> + 3

<a id="b22"></a>

<strong>6.</strong> 模型为递推关系 a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + a<sub>n−2</sub> = a<sub>n−1</sub> + 2a<sub>n−2</sub>，初始条件为 a<sub>0</sub> = a<sub>1</sub> = 1（见[第 8.1 节](dm-8-1.md)[练习 19](dm-8-1.md#b149) 的方法）。为求解这个递推关系，使用特征方程 r<sup>2</sup> − r − 2 = 0，其根为 −1 和 2。因此通解为 a<sub>n</sub> = α<sub>1</sub>(−1)<sup>n</sup> + α<sub>2</sub>2<sup>n</sup>。代入初始条件得到方程 1 = α<sub>1</sub> + α<sub>2</sub> 和 1 = −α<sub>1</sub> + 2α<sub>2</sub>，解得 α<sub>1</sub> = 1/3，α<sub>2</sub> = 2/3。因此在 n 微秒内可以传输 (1/3)(−1)<sup>n</sup> + (2/3)2<sup>n</sup> 种消息。

[原题](dm-8-2.md#b219)

<a id="b23"></a>

<strong>8. a)</strong> 根据平均数的定义，递推关系为 L<sub>n</sub> = (1/2)L<sub>n−1</sub> + (1/2)L<sub>n−2</sub>。

[原题](dm-8-2.md#b221)

<a id="b24"></a>

<strong>b)</strong> 特征方程为 r<sup>2</sup> − (1/2)r − (1/2) = 0，解得 r = −1/2 和 r = 1。因此通解为 L<sub>n</sub> = α<sub>1</sub>(−1/2)<sup>n</sup> + α<sub>2</sub>。代入初始条件 L<sub>1</sub> = 100000 和 L<sub>2</sub> = 300000，得到 100000 = (−1/2)α<sub>1</sub> + α<sub>2</sub> 和 300000 = (1/4)α<sub>1</sub> + α<sub>2</sub>。解得 α<sub>1</sub> = 800000/3 和 α<sub>2</sub> = 700000/3。因此答案为 L<sub>n</sub> = (800000/3)(−1/2)<sup>n</sup> + (700000/3)。

<a id="b25"></a>

<strong>10.</strong> 证明可见刘炯朗的《组合数学导论》（麦格劳–希尔出版社，1968 年）[第 3 章](dm-3-intro.md)等教材。证明与定理 1 的证明类似。

[原题](dm-8-2.md#b227)

<a id="b26"></a>

<strong>12.</strong> 特征方程为 r<sup>3</sup> − 2r<sup>2</sup> − r + 2 = 0。分解因式得 (r − 1)(r + 1)(r − 2) = 0，所以根为 1, −1 和 2。因此通解为 a<sub>n</sub> = α<sub>1</sub> + α<sub>2</sub>(−1)<sup>n</sup> + α<sub>3</sub>2<sup>n</sup>。代入初始条件得到 3 = α<sub>1</sub> + α<sub>2</sub> + α<sub>3</sub>, 6 = α<sub>1</sub> − α<sub>2</sub> + 2α<sub>3</sub> 和 0 = α<sub>1</sub> + α<sub>2</sub> + 4α<sub>3</sub>。解这个方程组得 α<sub>1</sub> = 6, α<sub>2</sub> = −2，α<sub>3</sub> = −1。因此答案为 a<sub>n</sub> = 6 − 2(−1)<sup>n</sup> − 2<sup>n</sup>。

[原题](dm-8-2.md#b233)

<a id="b27"></a>

<strong>14.</strong> 特征方程为 r<sup>4</sup>−5r<sup>2</sup> + 4 = 0。分解因式得 (r<sup>2</sup>−1)(r<sup>2</sup>−4) = (r−1)(r + 1)(r−2)(r + 2) = 0，所以根为 1, −1, 2 和 −2。因此通解为 a<sub>n</sub> = α<sub>1</sub> + α<sub>2</sub>(−1)<sup>n</sup> + α<sub>3</sub>2<sup>n</sup> + α<sub>4</sub>(−2)<sup>n</sup>。代入初始条件得到 3 = α<sub>1</sub> + α<sub>2</sub> + α<sub>3</sub> + α<sub>4</sub>, 2 = α<sub>1</sub> −α<sub>2</sub> + 2α<sub>3</sub> −2α<sub>4</sub>, 6 = α<sub>1</sub> + α<sub>2</sub> + 4α<sub>3</sub> + 4α<sub>4</sub> 和 8 = α<sub>1</sub> − α<sub>2</sub> + 8α<sub>3</sub> − 8α<sub>4</sub>。解这个方程组得 α<sub>1</sub> = α<sub>2</sub> = α<sub>3</sub> = 1，α<sub>4</sub> = 0。因此答案为 a<sub>n</sub> = 1 + (−1)<sup>n</sup> + 2<sup>n</sup>。

[原题](dm-8-2.md#b235)

<a id="b28"></a>

<strong>16.</strong> 这里需要一些线性代数知识，但基本思路与定理 1 的证明相同。可参阅刘炯朗的《组合数学导论》（麦格劳–希尔出版社，1968 年）[第 3 章](dm-3-intro.md)等教材。

[原题](dm-8-2.md#b237)

<a id="b29"></a>

<strong>18.</strong> 这是三阶递推关系。特征方程为 r<sup>3</sup> − 6r<sup>2</sup> + 12r − 8 = 0。根据有理根判别法，可能的有理根为 ±1, ±2, ±4。可以发现 r = 2 是一个根。用 r − 2 除 r<sup>3</sup> −6r<sup>2</sup> + 12r −8，得到 r<sup>3</sup> −6r<sup>2</sup> + 12r −8 = (r −2)(r<sup>2</sup> −4r + 4)。通过观察将剩余部分分解因式，得到 r<sup>3</sup> − 6r<sup>2</sup> + 12r − 8 = (r − 2)<sup>3</sup>。因此唯一的根是 2，重数为 3，所以通解为（根据定理 4) a<sub>n</sub> = α<sub>1</sub>2<sup>n</sup> + α<sub>2</sub>n2<sup>n</sup> + α<sub>3</sub>n<sup>2</sup>2<sup>n</sup>。为确定这些系数，代入初始条件

[原题](dm-8-2.md#b241)

<a id="b30"></a>

−5 = a<sub>0</sub> = α<sub>1</sub><br>4 = a<sub>1</sub> = 2α<sub>1</sub> + 2α<sub>2</sub> + 2α<sub>3</sub><br>88 = a<sub>2</sub> = 4α<sub>1</sub> + 8α<sub>2</sub> + 16α<sub>3</sub> .

<a id="b31"></a>

解这个方程组，得到 α<sub>1</sub> = −5, α<sub>2</sub> = 1/2 和 α<sub>3</sub> = 13/2。因此答案为 a<sub>n</sub> = −5 · 2<sup>n</sup> + (n/2) · 2<sup>n</sup> + (13n<sup>2</sup>/2) · 2<sup>n</sup> = −5 · 2<sup>n</sup> + n · 2<sup>n−1</sup> + 13n<sup>2</sup> · 2<sup>n−1</sup>。

<a id="b32"></a>

<strong>20.</strong> 这是四阶递推关系。特征多项式为 r<sup>4</sup> − 8r<sup>2</sup> + 16。根据练习 27, r = ±2 是仅有的两个根，重数均为 2。因此可以照常写出通解 a<sub>n</sub> = α<sub>1</sub>2<sup>n</sup> + α<sub>2</sub>n · 2<sup>n</sup> + α<sub>3</sub>(−2)<sup>n</sup> + α<sub>4</sub>n · (−2)<sup>n</sup>。

[原题](dm-8-2.md#b243)

<a id="b33"></a>

<strong>22.</strong> 这与例 7 类似。利用定理 4 可以立即写出通解。这里有四个不同的根，所以 t = 4。各根的重数分别为 3、2、2 和 1。因此通解为 a<sub>n</sub> = (α<sub>1,0</sub> + α<sub>1,1</sub>n + α<sub>1,2</sub>n<sup>2</sup>)(−1)<sup>n</sup> + (α<sub>2,0</sub> + α<sub>2,1</sub>n)2<sup>n</sup> + (α<sub>3,0</sub> + α<sub>3,1</sub>n)5<sup>n</sup> + α<sub>4,0</sub>7<sup>n</sup>。

[原题](dm-8-2.md#b245)

<a id="b34"></a>

<strong>24. a)</strong> 计算递推关系的右边，得到 2(n − 1)2<sup>n−1</sup> + 2<sup>n</sup> = (n − 1)2<sup>n</sup> + 2<sup>n</sup> = n2<sup>n</sup>，这正是左边。

[原题](dm-8-2.md#b250)

<a id="b35"></a>

<strong>b)</strong> 相应的齐次方程 a<sub>n</sub> = 2a<sub>n−1</sub> 很容易解出，其解为 a<sub>n</sub> = α2<sup>n</sup>。因此非齐次方程的通解为 a<sub>n</sub> = α2<sup>n</sup> + n2<sup>n</sup>。

<a id="b36"></a>

<strong>c)</strong> 代入 a<sub>0</sub> = 2，得到 α = 2。因此解为 a<sub>n</sub> = 2 · 2<sup>n</sup> + n2<sup>n</sup> = (n + 2)2<sup>n</sup>。

<a id="b37"></a>

<strong>26.</strong> 需要应用定理 6，因此要找出相应齐次递推关系的特征多项式的根。特征方程为 r<sup>3</sup> − 6r<sup>2</sup> + 12r − 8 = 0。根据练习 18, r = 2 是唯一的根，重数为 3。

[原题](dm-8-2.md#b257)

<a id="b38"></a>

<strong>a)</strong> 由于 1 不是相应齐次递推关系的特征多项式的根，根据定理 6，特解具有 p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub> 的形式。沿用定理 6 的记号，这里有 s = 1。

<a id="b39"></a>

<strong>b)</strong> 由于 2 是相应齐次递推关系的特征多项式的三重根，由定理 6 可知，特解形如 n<sup>3</sup>p<sub>0</sub>2<sup>n</sup>。

<a id="b40"></a>

<strong>c)</strong> 由于 2 是相应齐次递推关系的特征多项式的三重根，由定理 6 可知，特解形如 n<sup>3</sup>(p<sub>1</sub>n + p<sub>0</sub>)2<sup>n</sup>。

<a id="b41"></a>

<strong>d)</strong> 由于 −2 不是相应齐次递推关系的特征多项式的根，由定理 6 可知，特解形如 p<sub>0</sub>(−2)<sup>n</sup>。

<a id="b42"></a>

<strong>e)</strong> 由于 2 是相应齐次递推关系的特征多项式的三重根，由定理 6 可知，特解形如 n<sup>3</sup>(p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub>)2<sup>n</sup>。

<a id="b43"></a>

<strong>f)</strong> 由于 −2 不是相应齐次递推关系的特征多项式的根，由定理 6 可知，特解形如 (p<sub>3</sub>n<sup>3</sup> + p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub>)(−2)<sup>n</sup>。

<a id="b44"></a>

<strong>g)</strong> 由于 1 不是相应齐次递推关系的特征多项式的根，根据定理 6，特解具有 p<sub>0</sub> 的形式。沿用定理 6 的记号，这里有 s = 1。

<a id="b45"></a>

<strong>28. a)</strong> 相应的齐次递推关系为 a<sub>n</sub> = 2a<sub>n−1</sub>，很容易解得 $a_n^{(h)}=\alpha 2^n$。接下来需要求给定递推关系的一个特解。根据定理 6，要找的函数形如 a<sub>n</sub> = p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub>.（注意，这里 s = 1，且 1 不是特征多项式的根。）代入递推关系，得到 p<sub>2</sub>n<sup>2</sup> + p<sub>1</sub>n + p<sub>0</sub> = 2(p<sub>2</sub>(n − 1)<sup>2</sup> + p<sub>1</sub>(n − 1) + p<sub>0</sub>) + 2n<sup>2</sup>。按 n 的同次幂合并各项，得到 (−p<sub>2</sub> − 2)n<sup>2</sup> + (4p<sub>2</sub> − p<sub>1</sub>)n + (−2p<sub>2</sub> + 2p<sub>1</sub> − p<sub>0</sub>) = 0。要使这个等式对所有 n 成立，必须有 p<sub>2</sub> = −2, 4p<sub>2</sub> = p<sub>1</sub> 和 −2p<sub>2</sub> + 2p<sub>1</sub> − p<sub>0</sub> = 0。由此可知 p<sub>1</sub> = −8 且 p<sub>0</sub> = −12。因此所求特解为 $a_n^{(p)}=-2n^2-8n-12$。于是通解为齐次递推关系的通解与这个特解之和，即 a<sub>n</sub> = α2<sup>n</sup> − 2n<sup>2</sup> − 8n − 12。

[原题](dm-8-2.md#b273)

<a id="b46"></a>

<strong>b)</strong> 把初始条件代入 (a) 小题求出的解，得到 4 = a<sub>1</sub> = 2α −2−8−12。由此可知 α = 13。所以解为 a<sub>n</sub> = 13 · 2<sup>n</sup> − 2n<sup>2</sup> − 8n − 12。

<a id="b47"></a>

<strong>30. a)</strong> 相应的齐次递推关系为 a<sub>n</sub> = −5a<sub>n−1</sub> − 6a<sub>n−2</sub>。为求解，先写出特征方程 r<sup>2</sup> + 5r + 6 = 0，求得其根为 r = −2 和 r = −3，从而得到齐次递推关系的通解 $a_n^{(h)}=\alpha (-2)^n+\beta (-3)^n$。接下来需要求给定递推关系的一个特解。根据定理 6，要找的函数形如 a<sub>n</sub> = c · 4<sup>n</sup>。代入递推关系，得到 c · 4<sup>n</sup> = −5c · 4<sup>n−1</sup> − 6c · 4<sup>n−2</sup> + 42 · 4<sup>n</sup>。两边同除以 4<sup>n−2</sup>，得到 16c = −20c−6c + 42·16，稍作代数运算即得 c = 16。因此所求特解为 $a_n^{(p)}=16\cdot 4^n=4^{n+2}$。于是通解为齐次递推关系的通解与这个特解之和，即 a<sub>n</sub> = α(−2)<sup>n</sup> + β(−3)<sup>n</sup> + 4<sup>n+2</sup>。

[原题](dm-8-2.md#b277)

<a id="b48"></a>

<strong>b)</strong> 把初始条件代入 (a) 小题求出的解，得到 56 = a<sub>1</sub> = −2α−3β + 64 和 278 = a<sub>2</sub> = 4α + 9β + 256。稍作代数运算即得 α = 1 和 β = 2。所以解为 a<sub>n</sub> = (−2)<sup>n</sup> + 2(−3)<sup>n</sup> + 4<sup>n+2</sup>。

<a id="b49"></a>

<strong>32.</strong> 相应的齐次递推关系为 a<sub>n</sub> = 2a<sub>n−1</sub>，很容易解得 $a_n^{(h)}=\alpha 2^n$。接下来需要求给定递推关系的一个特解。根据定理 6，要找的函数形如 a<sub>n</sub> = cn·2<sup>n</sup>。代入递推关系，得到 cn·2<sup>n</sup> = 2c(n−1)2<sup>n−1</sup> + 3·2<sup>n</sup>。两边同除以 2<sup>n−1</sup>，得到 2cn = 2c(n − 1) + 6，稍作代数运算即得 c = 3。因此所求特解为 $a_n^{(p)}=3n\cdot 2^n$。于是通解为齐次递推关系的通解与这个特解之和，即 a<sub>n</sub> = α2<sup>n</sup> + 3n · 2<sup>n</sup> = (3n + α)2<sup>n</sup>。

[原题](dm-8-2.md#b280)

<a id="b50"></a>

<strong>34.</strong> 相应的齐次递推关系为 a<sub>n</sub> = 7a<sub>n−1</sub> − 16a<sub>n−2</sub> + 12a<sub>n−3</sub>。为求解，先写出特征方程 r<sup>3</sup> −7r<sup>2</sup> + 16r−12 = 0。用有理根判别法很快就能发现 r = 2 是一个根，将方程分解因式得 (r−2)<sup>2</sup>(r−3) = 0。因此齐次递推关系的通解为 $a_n^{(h)}=\alpha 2^n+\beta n\cdot 2^n+\gamma 3^n$。接下来需要求给定递推关系的一个特解。根据定理 6，要找的函数形如 a<sub>n</sub> = (cn + d)4<sup>n</sup>，因为给定递推关系中 4<sup>n</sup> 的系数是 n 的一次函数，而且 4 不是特征方程的根。代入递推关系，得到 (cn + d)4<sup>n</sup> = 7(cn−c + d)4<sup>n−1</sup>−16(cn−2c + d)4<sup>n−2</sup> + 12(cn−3c + d)4<sup>n−3</sup> + n·4<sup>n</sup>。两边同除以 4<sup>n−2</sup>，展开并合并同类项（这一步确实颇为繁琐），得到 (c−16)n + (5c + d) = 0。因此 c = 16 且 d = −80，所求特解为 $a_n^{(p)}=(16n-80)4^n$。于是通解为齐次递推关系的通解与这个特解之和，即 a<sub>n</sub> = α2<sup>n</sup> + βn·2<sup>n</sup> + γ3<sup>n</sup> + (16n−80)4<sup>n</sup>。接下来代入初始条件，得到 −2 = a<sub>0</sub> = α + γ − 80, 0 = a<sub>1</sub> = 2α + 2β + 3γ − 256 和 5 = a<sub>2</sub> = 4α + 8β + 9γ−768。用常规方法解这个三元一次方程组，得到 α = 17, β = 39/2 和 γ = 61。所以解为 a<sub>n</sub> = 17 · 2<sup>n</sup> + 39n · 2<sup>n−1</sup> + 61 · 3<sup>n</sup> + (16n − 80)4<sup>n</sup>。为验算结果（这么长的代数运算要想每次都不出错，未免期望过高），可分别用递推关系和所得的解计算 a<sub>3</sub>，发现两种方法都得到 a<sub>3</sub> = 203。

[原题](dm-8-2.md#b282)

<a id="b51"></a>

<strong>36.</strong> 显然，序列的第 n 项由第 (n−1) 项加上 n<sup>2</sup> 得到，用符号表示即为 a<sub>n−1</sub> + n<sup>2</sup> = $\bigl(\sum _{k=1}^{n-1}k^2\bigr)+n^2=\sum _{k=1}^n k^2=a_n$。另外，只有第一个平方数时，和显然是 1。求解这个递推关系时，很容易看出齐次递推关系的通解为 a<sub>n</sub> = α。由于非齐次项是二次多项式，需要一个形如 a<sub>n</sub> = cn<sup>3</sup> + dn<sup>2</sup> + en 的特解。代入递推关系，得到 cn<sup>3</sup> + dn<sup>2</sup> + en = c(n − 1)<sup>3</sup> + d(n − 1)<sup>2</sup> + e(n − 1) + n<sup>2</sup>。展开并合并同类项，得 (3c − 1)n<sup>2</sup> + (−3c + 2d)n + (c − d + e) = 0，由此可得 c = 1/3, d = 1/2 和 e = 1/6。因此 $a_n^{(h)}=\frac13 n^3+\frac12 n^2+\frac16 n$。于是通解为 $a_n=\alpha +\frac13 n^3+\frac12 n^2+\frac16 n$。现在只需代入初始条件，就可得 α = 0。注意，通分后可以将解写成熟悉的形式 a<sub>n</sub> = n(n + 1)(2n + 1)/6，[第 2.4 节](dm-2-4.md)[表 2](dm-2-4.md#b169) 中已列出该公式，[第 5.1 节](dm-5-1.md)[练习 3](dm-5-1.md#b259) 中也已用数学归纳法证明。

> 校注　给出三次多项式的这一行，上标 (h) 应为 (p)。它是非齐次递推关系的特解，相应齐次方程的通解为常数 α。

[原题](dm-8-2.md#b284)

<a id="b52"></a>

<strong>38. a)</strong> 特征方程为 r<sup>2</sup> − 2r + 2 = 0，根据一元二次方程求根公式，其根为 $1\pm \sqrt {-1}$，即 1 + i 和 1 − i。

[原题](dm-8-2.md#b286)

<a id="b53"></a>

<strong>b)</strong> 根据 (a) 小题，通解为 a<sub>n</sub> = α<sub>1</sub>(1 + i)<sup>n</sup> + α<sub>2</sub>(1 − i)<sup>n</sup>。代入初始条件，得到 1 = α<sub>1</sub> + α<sub>2</sub> 和 2 = (1 + i)α<sub>1</sub> + (1 − i)α<sub>2</sub>。解这两个线性方程，得到 $\alpha _1=\frac12-\frac12 i$ 和 $\alpha _2=\frac12+\frac12 i$。因此解为 $a_n=(\frac12-\frac12 i)(1+i)^n+(\frac12+\frac12 i)(1-i)^n$。

<a id="b54"></a>

<strong>40.</strong> 先将这个方程组化为只涉及 a<sub>n</sub> 的递推关系和初始条件。将两式相减，得到 a<sub>n</sub> − b<sub>n</sub> = 2a<sub>n−1</sub>，从而 b<sub>n</sub> = a<sub>n</sub> − 2a<sub>n−1</sub>。代回第一个方程，得到 a<sub>n</sub> = 3a<sub>n−1</sub> + 2(a<sub>n−1</sub> − 2a<sub>n−2</sub>) = 5a<sub>n−1</sub> − 4a<sub>n−2</sub>，这就是所需的单变量递推关系。还要注意，由原方程组的第一个方程可得所需的第二个初始条件，即 a<sub>1</sub> = 3a<sub>0</sub> + 2b<sub>0</sub> = 7。现在用通常的方法求解 {a<sub>n</sub>}。特征方程 r<sup>2</sup> −5r + 4 = 0 的根为 1 和 4，求出任意常数后得到解 a<sub>n</sub> = −1 + 2 · 4<sup>n</sup>。最后代回方程 b<sub>n</sub> = a<sub>n</sub> − 2a<sub>n−1</sub>，求得 b<sub>n</sub> = 1 + 4<sup>n</sup>。

[原题](dm-8-2.md#b290)

<a id="b55"></a>

<strong>42.</strong> 可以对 n 作归纳证明。若 n = 1，则断言为 a<sub>1</sub> = s · f<sub>0</sub> + t · f<sub>1</sub> = s · 0 + t · 1 = t，这是已知条件；若 n = 2，则断言为 a<sub>2</sub> = s · f<sub>1</sub> + t · f<sub>2</sub> = s · 1 + t · 1 = s + t，由于 a<sub>2</sub> = a<sub>1</sub> + a<sub>0</sub> = t + s，这也成立。处理完基础情形后，假定归纳假设成立，即对小于 n 的取值，陈述为真。于是 a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> = (sf<sub>n−2</sub> + tf<sub>n−1</sub>) + (sf<sub>n−3</sub> + tf<sub>n−2</sub>) = s(f<sub>n−2</sub> + f<sub>n−3</sub>) + t(f<sub>n−1</sub> + f<sub>n−2</sub>) = sf<sub>n−1</sub> + tf<sub>n</sub>，即得所证。

[原题](dm-8-2.md#b298)

<a id="b56"></a>

<strong>44.</strong> 可以手算前几项。当 n = 1 时，矩阵只含数 2，故 d<sub>1</sub> = 2。当 n = 2 时，矩阵为 $\begin{bmatrix}2&1\\1&2\end{bmatrix}$，其行列式显然为 d<sub>2</sub> = 4 − 1 = 3。当 n = 3 时，矩阵为

[原题](dm-8-2.md#b300)

<a id="b57"></a>

$$
\begin{bmatrix}2&1&0\\1&2&1\\0&1&2\end{bmatrix},
$$

<a id="b58"></a>

稍作计算得到 d<sub>3</sub> = 4。对于一般情形，所考虑的矩阵为

<a id="b59"></a>

$$
\boldsymbol A_n=\begin{bmatrix}2&1&0&0&\ldots&0\\1&2&1&0&\ldots&0\\0&1&2&1&\ldots&0\\0&0&1&2&\ldots&0\\\vdots&\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&0&\ldots&2\end{bmatrix}.
$$

<a id="b60"></a>

为计算行列式，沿第一行展开。结果为删去第一行和第一列所得矩阵的行列式的 2 倍，减去删去第一行和第二列所得矩阵的行列式。第一个小矩阵正是 <strong>A</strong><sub>n−1</sub>，行列式为 d<sub>n−1</sub>。第二个小矩阵第一列中只有一个非零元素，因此沿第一列展开其行列式，可知它等于 d<sub>n−2</sub>。于是递推关系为 d<sub>n</sub> = 2d<sub>n−1</sub> − d<sub>n−2</sub>，初始条件如本解答开头所算。再算几项，就会猜想 d<sub>n</sub> = n + 1。只要证明它满足递推关系，就证明了它确实是所求的解。果然，n + 1 = 2n − (n − 1).（当然，也可以搬出本节的一整套方法，根据递推关系和初始条件求解。）

<a id="b61"></a>

<strong>46.</strong> 令 a<sub>n</sub> 表示第 n 年年初岛上山羊的数量。

[原题](dm-8-2.md#b304)

<a id="b62"></a>

<strong>a)</strong> 初始条件为 a<sub>1</sub> = 2，因为题中已知第一年年初有两只山羊。此后每一年（第 n 年，其中 n ≥ 2)，岛上的山羊数量都在前一年的基础上翻一番（前一年的序号为 n − 1)，另外再增加 100 只山羊。所以 a<sub>n</sub> = 2a<sub>n−1</sub> + 100。

<a id="b63"></a>

<strong>b)</strong> 对应的齐次递推关系为 a<sub>n</sub> = 2a<sub>n−1</sub>，解为 $a_n^{(h)}=\alpha 2^n$。特解是零次多项式，即常数，设为 a<sub>n</sub> = c。将其代入递推关系得 c = 2c + 100，从而 c = −100。因此特解为 $a_n^{(p)}=-100$，通解为 a<sub>n</sub> = α2<sup>n</sup> − 100。代入初始条件求 α，得到 2 = 2α − 100，即 α = 51。故所求的公式为 a<sub>n</sub> = 51 · 2<sup>n</sup> − 100。第 n 年年初，岛上有 51 · 2<sup>n</sup> − 100 只山羊。

<a id="b64"></a>

<strong>c)</strong> 已知 a<sub>1</sub> = 2，但这并不是这里需要的初始条件。由于头两年情况特殊（没有移走山羊），所需的初始条件是 a<sub>2</sub> = 4。此后每一年（第 n 年，其中 n ≥ 3)，岛上的山羊数量都在前一年的基础上翻一番（前一年的序号为 n − 1)，再移走 n 只山羊。所以 a<sub>n</sub> = 2a<sub>n−1</sub> − n.（假设先翻一番再移走山羊；如果假设先移走山羊，就必须写成 a<sub>n</sub> = 2(a<sub>n−1</sub> − n) = 2a<sub>n−1</sub> − 2n。）

<a id="b65"></a>

<strong>d)</strong> 对应的齐次递推关系为 a<sub>n</sub> = 2a<sub>n−1</sub>，解为 $a_n^{(h)}=\alpha 2^n$。特解是一次多项式，设为 a<sub>n</sub> = cn + d。将其代入递推关系并合并同类项，得到 (−c + 1)n + (2c − d) = 0，从而 c = 1 且 d = 2。因此特解为 $a_n^{(p)}=n+2$，通解为 a<sub>n</sub> = α2<sup>n</sup> + n + 2。代入初始条件 a<sub>2</sub> = 4 求 α，得到 4 = 4α + 4，即 α = 0。故所求的公式就是对所有 n ≥ 2 有 a<sub>n</sub> = n + 2（另有 a<sub>1</sub> = 2)。对所有 n ≥ 2，第 n 年年初岛上都有 n + 2 只山羊。

<a id="b66"></a>

<strong>48. a)</strong> 这里只需弄清所有符号的含义。首先注意到 Q(n + 1) = Q(n)f(n)/g(n + 1)。现在所求等式的左边为 b<sub>n</sub> = g(n + 1)Q(n + 1)a<sub>n</sub> = Q(n)f(n)a<sub>n</sub>，右边为 b<sub>n−1</sub> + Q(n)h(n) = g(n)Q(n)a<sub>n−1</sub> + Q(n)h(n) = Q(n)(g(n)a<sub>n−1</sub> + h(n))。由原递推关系 f(n)a<sub>n</sub> = g(n)a<sub>n−1</sub> + h(n) 即可得出两边相等。注意，{b<sub>n</sub>} 的初始条件是 b<sub>0</sub> = g(1)Q(1)a<sub>0</sub> = g(1)(1/g(1))a<sub>0</sub> = a<sub>0</sub> = C，因为按惯例，空积的值为 1。

[原题](dm-8-2.md#b313)

<a id="b67"></a>

<strong>b)</strong> 由于 {b<sub>n</sub>} 满足 (a) 小题所示的简单递推关系，立即可知

<a id="b68"></a>

$$
\begin{aligned}b_n&=Q(n)h(n)+b_{n-1}=Q(n)h(n)+Q(n-1)h(n-1)+b_{n-2}=\cdots\\&=\sum_{i=1}^n Q(i)h(i)+b_0=\sum_{i=1}^n Q(i)h(i)+C.\end{aligned}
$$

<a id="b69"></a>

由 (a) 小题中给出的 b<sub>n</sub> 的定义即可得到 a<sub>n</sub> 的值。

<a id="b70"></a>

<strong>50. a)</strong> 只需证明 nC<sub>n</sub> −(n + 1)C<sub>n−1</sub> = 2n 即可说明这一点。利用给定的递推关系，计算如下：

[原题](dm-8-2.md#b322)

<a id="b71"></a>

$$
\begin{aligned}nC_n-(n+1)C_{n-1}&=nC_n-(n-1)C_{n-1}-2C_{n-1}\\&=n^2+n+2\sum_{k=0}^{n-1}C_k-(n-1)\left(n+\frac2{n-1}\sum_{k=0}^{n-2}C_k\right)-2C_{n-1}\\&=n^2+n+2\sum_{k=0}^{n-2}C_k+2C_{n-1}-n^2+n-2\sum_{k=0}^{n-2}C_k-2C_{n-1}=2n.\end{aligned}
$$

<a id="b72"></a>

<strong>b)</strong> 使用练习 48 中给出的公式。先注意到 f(n) = n, g(n) = n + 1 且 h(n) = 2n。因此 $Q(n)=\frac{(n-1)!}{(n+1)!}=\frac1{n(n+1)}$。将其代入公式，得到

<a id="b73"></a>

$$
\frac{0+\sum_{i=1}^n\dfrac{2i}{i(i+1)}}{(n+2)\cdot\dfrac1{(n+1)(n+2)}}=2(n+1)\sum_{i=1}^n\frac1{i+1}.
$$

<a id="b74"></a>

这个和（调和级数）没有简洁的闭式表示，不过可以验证，当 n 较小时，这个公式与递推关系给出的 C<sub>n</sub> 值相同（即 C<sub>1</sub> = 2, C<sub>2</sub> = 5, C<sub>3</sub> = 26/3，等等）。

<a id="b75"></a>

<strong>52.</strong> 这个定理的证明可参阅有关教材，例如 H. E. Mattson, Jr. 的《离散数学及其应用》（Wiley，1993 年）[第 11 章](dm-11-intro.md)。

[原题](dm-8-2.md#b328)
