# 第 4 章复习与项目

原版第 348–353 页 · [English](../en/dm-4-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 4 章　关键术语和结论、复习题](../../references/dm.pdf#page=302)

<a id="b0"></a>

## 关键术语与主要结论

<a id="b1"></a>

术语

<a id="b2"></a>

<strong><em>a</em></strong> <strong>∣</strong> <strong><em>b</em></strong> <strong>(</strong><strong><em>a</em></strong> 整除 <strong><em>b</em></strong>)：存在整数 <em>c</em> 使得 <em>b</em> = <em>ac</em>

<a id="b3"></a>

<strong><em>a</em></strong> 与 <strong><em>b</em></strong> 模 <strong><em>m</em></strong> 同余：<strong><em>m</em></strong> 整除 <strong><em>a</em></strong> <strong>−</strong> <strong><em>b</em></strong>

<a id="b4"></a>

模运算：以整数 <em>m</em> ≥ 2 为模进行的算术运算

<a id="b5"></a>

素数：恰有两个正整数因数的大于 1 的整数

<a id="b6"></a>

合数：大于 1 且不是素数的整数

<a id="b7"></a>

梅森素数：形如 2<sup><em>p</em></sup> − 1 的素数，其中 <em>p</em> 是素数

<a id="b8"></a>

<strong>gcd(</strong><strong><em>a, b</em></strong>)（<strong><em>a</em></strong> 与 <strong><em>b</em></strong> 的最大公因数）：能同时整除 <em>a</em> 和 <em>b</em> 的最大整数

<a id="b9"></a>

互素的整数：满足 gcd(<em>a, b</em>) = 1 的整数 <em>a</em> 和 <em>b</em>

<a id="b10"></a>

两两互素的整数：一组整数，其中任意两个整数都互素

<a id="b11"></a>

<strong>lcm(</strong><strong><em>a, b</em></strong>)（<strong><em>a</em></strong> 与 <strong><em>b</em></strong> 的最小公倍数）：能同时被 <em>a</em> 和 <em>b</em> 整除的最小正整数

<a id="b12"></a>

<strong><em>a</em></strong> <strong>mod</strong> <strong><em>b</em></strong>：整数 <em>a</em> 除以正整数 <em>b</em> 所得的余数

<a id="b13"></a>

<strong><em>a</em></strong> <strong>≡</strong> <strong><em>b</em></strong> <strong>(mod</strong> <strong><em>m</em></strong>)（<strong><em>a</em></strong> 与 <strong><em>b</em></strong> 模 <strong><em>m</em></strong> 同余）：<em>a</em> − <em>b</em> 能被 <em>m</em> 整除

<a id="b14"></a>

<strong><em>n</em></strong> <strong>= (</strong><strong><em>a</em></strong><sub><strong><em>k</em></strong></sub><strong><em>a</em></strong><sub><strong><em>k</em></strong></sub><sub><strong>−1</strong></sub> <strong>…</strong> <strong><em>a</em></strong><sub><strong>1</strong></sub><strong><em>a</em></strong><sub><strong>0</strong></sub>)<sub><strong><em>b</em></strong></sub>：<em>n</em> 的 <em>b</em> 进制表示

<a id="b15"></a>

二进制表示：整数以 2 为基数的表示

<a id="b16"></a>

八进制表示：整数以 8 为基数的表示

<a id="b17"></a>

十六进制表示：整数以 16 为基数的表示

<a id="b18"></a>

<strong><em>a</em></strong> 与 <strong><em>b</em></strong> 的整系数线性组合：形如 <em>sa</em> + <em>tb</em> 的表达式，其中 <em>s</em> 和 <em>t</em> 是整数

<a id="b19"></a>

<strong><em>a</em></strong> 和 <strong><em>b</em></strong> 的贝祖系数是使贝祖等式 <em>sa</em> + <em>tb</em> = gcd(<em>a, b</em>) 成立的整数 <em>s</em> 和 <em>t</em>。

<a id="b20"></a>

<strong><em>a</em></strong> 模 <strong><em>m</em></strong> 的逆元：满足 $\overline{a}a\equiv1\pmod{m}$ 的整数 $\overline{a}$

<a id="b21"></a>

线性同余方程：形如 <em>ax</em> ≡ <em>b</em> (mod <em>m</em>) 的同余方程，其中 <em>x</em> 是整数变量

<a id="b22"></a>

以 <strong><em>b</em></strong> 为底的伪素数：满足 <em>b</em><sup><em>n</em></sup><sup>−1</sup> ≡ 1 (mod <em>n</em>) 的合数 <em>n</em>

<a id="b23"></a>

卡迈克尔数：这样的合数 <em>n</em>，对所有满足 gcd(<em>b, n</em>) = 1 的正整数 <em>b</em>，<em>n</em> 都是以 <em>b</em> 为底的伪素数

<a id="b24"></a>

素数 <strong><em>p</em></strong> 的原根：<strong>Z</strong><sub><em>p</em></sub> 中的整数 <em>r</em>，使每个不能被 <em>p</em> 整除的整数都与 <em>r</em> 的某个幂模 <em>p</em> 同余

<a id="b25"></a>

<strong><em>a</em></strong> 模 <strong><em>p</em></strong> 以 <strong><em>r</em></strong> 为底的离散对数：满足 0 ≤ <em>e</em> ≤ <em>p</em> − 1 且使 <em>r</em><sup><em>e</em></sup> ≡ <em>a</em> (mod <em>p</em>) 成立的整数 <em>e</em>

<a id="b26"></a>

加密：使消息保密的过程

<a id="b27"></a>

解密：将保密消息还原为原来形式的过程

<a id="b28"></a>

加密密钥：用于确定采用某个加密函数族中哪个函数的值

<a id="b29"></a>

移位密码：将明文字母 <em>p</em> 加密为 (<em>p</em> + <em>k</em>) <strong>mod</strong> <em>m</em> 的密码，其中 <em>k</em> 是整数

<a id="b30"></a>

仿射密码：将明文字母 <em>p</em> 加密为 (<em>ap</em> + <em>b</em>) <strong>mod</strong> <em>m</em> 的密码，其中 <em>a</em> 和 <em>b</em> 是满足 gcd(<em>a,</em> 26) = 1 的整数

<a id="b31"></a>

字符密码：逐个字符加密的密码

<a id="b32"></a>

分组密码：按固定大小的字符块进行加密的密码

<a id="b33"></a>

密码分析：在不知道加密方法，或虽知道加密方法却不知道密钥的情况下，从密文恢复明文的过程

<a id="b34"></a>

密码系统：一个五元组 $(\mathcal{P},\mathcal{C},\mathcal{K},\mathcal{E},\mathcal{D})$，其中 $\mathcal{P}$ 是明文消息的集合，$\mathcal{C}$ 是密文消息的集合，$\mathcal{K}$ 是密钥的集合，$\mathcal{E}$ 是加密函数的集合，$\mathcal{D}$ 是解密函数的集合

<a id="b35"></a>

私钥加密：加密密钥和解密密钥都必须保密的加密方式

<a id="b36"></a>

公钥加密：加密密钥公开而解密密钥保密的加密方式

<a id="b37"></a>

RSA 密码系统：在这种密码系统中，$\mathcal{P}$ 和 $\mathcal{C}$ 均为 $\mathbf{Z}_{26},\mathcal{K}$，密钥集合由数对 <em>k</em> = (<em>n, e</em>) 组成，其中 <em>n</em> = <em>pq</em>，<em>p</em> 和 <em>q</em> 是大素数，<em>e</em> 是正整数，<em>E</em><sub><em>k</em></sub>(<em>p</em>) = <em>p</em><sup><em>e</em></sup> <strong>mod</strong> <em>n</em> 且 <em>D</em><sub><em>k</em></sub>(<em>c</em>) = <em>c</em><sup><em>d</em></sup> <strong>mod</strong> <em>n</em>，其中 <em>d</em> 是 <em>e</em> 模 (<em>p</em> − 1)(<em>q</em> − 1) 的逆元

<a id="b38"></a>

密钥交换协议：通信双方用来生成共享密钥的协议

<a id="b39"></a>

数字签名：接收者用来确定消息确由其声称的发送者发出的方法

<a id="b40"></a>

全同态密码系统：允许对加密数据进行任意计算的密码系统，其输出等于对未加密的输入进行相同计算后再将所得结果加密得到的密文

<a id="b41"></a>

结果

<a id="b42"></a>

带余除法定理：设 <em>a</em> 和 <em>d</em> 是整数，且 <em>d</em> 为正。则存在唯一的一对整数 <em>q</em> 和 <em>r</em> 满足 0 ≤ <em>r &lt; d</em>，且 <em>a</em> = <em>dq</em> + <em>r</em>。

<a id="b43"></a>

设 <em>b</em> 是大于 1 的整数。若 <em>n</em> 是正整数，则它可以唯一地表示为 <em>n</em> = <em>a</em><sub><em>k</em></sub><em>b</em><sup><em>k</em></sup> + <em>a</em><sub><em>k</em></sub><sub>−1</sub><em>b</em><sup><em>k</em></sup><sup>−1</sup> + ⋯ + <em>a</em><sub>1</sub><em>b</em> + <em>a</em><sub>0</sub> 的形式。

<a id="b44"></a>

求整数的 <em>b</em> 进制展开式的算法（见[第 4.2 节](dm-4-2.md)[算法 1](dm-4-2.md#b56)）

<a id="b45"></a>

整数加法和乘法的常规算法（见[第 4.2 节](dm-4-2.md)）

<a id="b46"></a>

快速模幂运算算法（见[第 4.2 节](dm-4-2.md)[算法 5](dm-4-2.md#b134)）

<a id="b47"></a>

欧几里得算法：通过反复使用带余除法求最大公因数的算法（见[第 4.3 节](dm-4-3.md)[算法 1](dm-4-3.md#b166)）

<a id="b48"></a>

贝祖定理 若 <em>a</em> 和 <em>b</em> 为正整数，则 gcd(<em>a, b</em>) 是 <em>a</em> 和 <em>b</em> 的线性组合。

<a id="b49"></a>

埃拉托斯特尼筛法：[第 4.3 节](dm-4-3.md)介绍的一种找出不超过指定数 <em>n</em> 的所有素数的方法。

<a id="b50"></a>

算术基本定理：每个正整数都可以唯一地写成素数的乘积，其中各素因子按从小到大的顺序排列。

<a id="b51"></a>

若 <em>a</em> 和 <em>b</em> 是正整数，则 <em>ab</em> = gcd(<em>a, b</em>)⋅ lcm(<em>a, b</em>)。

<a id="b52"></a>

若 <em>m</em> 是正整数且 gcd(<em>a, m</em>) = 1，则 <em>a</em> 模 <em>m</em> 的逆元唯一。

<a id="b53"></a>

中国剩余定理：若一次同余式组的模数两两互素，则该同余式组在模这些模数之积的意义下有唯一解。

<a id="b54"></a>

费马小定理：若 <em>p</em> 是素数且 $p\nmid a$，则 <em>a</em><sup><em>p</em></sup><sup>−1</sup> ≡ 1 (mod <em>p</em>)。

<a id="b55"></a>

## 复习题

<a id="b56"></a>

<strong>1.</strong> 求 210 <strong>div</strong> 17 和 210 <strong>mod</strong> 17。

<a id="b57"></a>

<strong>2. a)</strong> 给出 <em>a</em> 和 <em>b</em> 模 7 同余的定义。

<a id="b58"></a>

<strong>b)</strong> 整数 −11, −8, −7, −1, 0, 3 和 17 中，哪些数对模 7 同余？

<a id="b59"></a>

<strong>c)</strong> 证明若 <em>a</em> 和 <em>b</em> 模 7 同余，则 10<em>a</em> + 13 和 −4<em>b</em> + 20 也模 7 同余。

<a id="b60"></a>

<strong>3.</strong> 证明若 <em>a</em> ≡ <em>b</em> (mod <em>m</em>) 且 <em>c</em> ≡ <em>d</em> (mod <em>m</em>)，则 <em>a</em> + <em>c</em> ≡ <em>b</em> + <em>d</em> (mod <em>m</em>)。

<a id="b61"></a>

<strong>4.</strong> 说明把整数的十进制（以 10 为基数）展开式转换为十六进制展开式的步骤。

<a id="b62"></a>

<strong>5.</strong> 将 (1101 1001 0101 1011)<sub>2</sub> 转换为八进制和十六进制表示。

<a id="b63"></a>

<strong>6.</strong> 将 (7206)<sub>8</sub> 和 (A0EB)<sub>16</sub> 转换为二进制表示。

<a id="b64"></a>

<strong>7.</strong> 叙述算术基本定理。

<a id="b65"></a>

<strong>8. a)</strong> 说明将整数分解为素因子乘积的步骤。

<a id="b66"></a>

<strong>b)</strong> 用这一方法将 80,707 分解为素因子的乘积。

<a id="b67"></a>

<strong>9. a)</strong> 给出两个整数的最大公因数的定义。

<a id="b68"></a>

<strong>b)</strong> 至少介绍三种求两个整数最大公因数的不同方法。每种方法在什么情况下最适用？

<a id="b69"></a>

<strong>c)</strong> 求 1,234,567 和 7,654,321 的最大公因数。

<a id="b70"></a>

<strong>d)</strong> 求 2<sup>3</sup>3<sup>5</sup>5<sup>7</sup>7<sup>9</sup>11 和 2<sup>9</sup>3<sup>7</sup>5<sup>5</sup>7<sup>3</sup>13 的最大公因数。

<a id="b71"></a>

<strong>10. a)</strong> 怎样才能找到两个整数的一个整系数线性组合，使其等于这两个整数的最大公因数？

<a id="b72"></a>

<strong>b)</strong> 将 gcd(84, 119) 表示为 84 和 119 的线性组合。

<a id="b73"></a>

<strong>11. a)</strong> 称 $\overline{a}$ 是 <em>a</em> 模 <em>m</em> 的一个逆元是什么意思？

<a id="b74"></a>

<strong>b)</strong> 当 <em>m</em> 是正整数且 gcd(<em>a, m</em>) = 1 时，如何求 <em>a</em> 模 <em>m</em> 的一个逆元？

<a id="b75"></a>

<strong>c)</strong> 求 7 模 19 的一个逆元。

<a id="b76"></a>

<strong>12. a)</strong> 当 gcd(<em>a, m</em>) = 1 时，如何利用 <em>a</em> 模 <em>m</em> 的一个逆元来解同余式 <em>ax</em> ≡ <em>b</em> (mod <em>m</em>)？

<a id="b77"></a>

<strong>b)</strong> 解一次同余式 7<em>x</em> ≡ 13 (mod 19)。

<a id="b78"></a>

<strong>13. a)</strong> 叙述中国剩余定理。

<a id="b79"></a>

<strong>b)</strong> 求同余式组 <em>x</em> ≡ 1 (mod 4), <em>x</em> ≡ 2 (mod 5) 和 <em>x</em> ≡ 3 (mod 7) 的解。

<a id="b80"></a>

<strong>14.</strong> 假设 2<sup><em>n</em></sup><sup>−1</sup> ≡ 1 (mod <em>n</em>)。<em>n</em> 一定是素数吗？

<a id="b81"></a>

<strong>15.</strong> 利用费马小定理计算 9<sup>200</sup> <strong>mod</strong> 19。

<a id="b82"></a>

<strong>16.</strong> 说明如何求 10 位 ISBN 的校验位。

<a id="b83"></a>

<strong>17.</strong> 用密钥为 <em>k</em> = 13 的移位密码加密消息 APPLES AND ORANGES。

<a id="b84"></a>

<strong>18. a)</strong> 公钥密码体制和私钥密码体制有何区别？

<a id="b85"></a>

<strong>b)</strong> 说明为什么使用移位密码的系统属于私钥密码体制。

<a id="b86"></a>

<strong>c)</strong> 说明为什么 RSA 密码体制属于公钥密码体制。

<a id="b87"></a>

<strong>19.</strong> 说明 RSA 密码体制如何进行加密和解密。

<a id="b88"></a>

<strong>20.</strong> 说明双方如何利用迪菲–赫尔曼密钥交换协议共享一个秘密密钥。

<a id="b89"></a>

## 补充练习

<a id="b90"></a>

<strong>1.</strong> 某辆汽车的里程表每满 100,000 英里就归零。现车主买下这辆车时，里程表读数为 43,179 英里。现在他想卖掉这辆车。你打算买车，在看车时发现里程表读数为 89,697 英里。假设里程表一直工作正常，你能推断出这位车主开了多少英里？

[答案](dm-answers-4.md#b175)

<a id="b91"></a>

<strong>2. a)</strong> 说明为什么 <em>n</em> <strong>div</strong> 7 等于 <em>n</em> 天中所含的完整周数。

[题解](dm-sup-4-supp.md#b0)

<a id="b92"></a>

<strong>b)</strong> 说明为什么 <em>n</em> <strong>div</strong> 24 等于 <em>n</em> 小时中所含的完整天数。

<a id="b93"></a>

<strong>3.</strong> 找出四个与 5 模 17 同余的数。

[答案](dm-answers-4.md#b176)

<a id="b94"></a>

<strong>4.</strong> 证明若 <em>a</em> 和 <em>d</em> 是正整数，则存在整数 <em>q</em> 和 <em>r</em> 使得 <em>a</em> = <em>dq</em> + <em>r</em>，其中 −<em>d</em>∕2 <em>&lt; r</em> ≤ <em>d</em>∕2。

[题解](dm-sup-4-supp.md#b2)

<a id="b95"></a>

∗5. 设 <em>a, b, c</em> 和 <em>m</em> 是整数，且 <em>m &gt;</em> 2，<em>d</em> = gcd(<em>m, c</em>)。证明若 <em>ac</em> ≡ <em>bc</em> (mod <em>m</em>)，则 <em>a</em> ≡ <em>b</em> (mod <em>m</em>∕<em>d</em>)。

[答案](dm-answers-4.md#b177)

<a id="b96"></a>

<strong>6.</strong> 证明两个奇数的平方和不可能是整数的平方。

[题解](dm-sup-4-supp.md#b3)

<a id="b97"></a>

<strong>7.</strong> 设 <em>n</em> 是整数。证明若 <em>n</em><sup>2</sup> + 1 是完全平方数，则 <em>n</em> 是偶数。

[答案](dm-answers-4.md#b178)

<a id="b98"></a>

<strong>8.</strong> 证明方程 <em>x</em><sup>2</sup> − 5<em>y</em><sup>2</sup> = 2 没有整数解 <em>x</em> 和 <em>y</em>。\[提示：考虑这个方程模 5 的情形。\]

[题解](dm-sup-4-supp.md#b4)

<a id="b99"></a>

<strong>9.</strong> 根据 <em>n</em> 的二进制展开式，给出判断正整数 <em>n</em> 能否被 8 整除的方法。

[答案](dm-answers-4.md#b179)

<a id="b100"></a>

<strong>10.</strong> 根据 <em>n</em> 的二进制展开式，给出判断正整数 <em>n</em> 能否被 3 整除的方法。

[题解](dm-sup-4-supp.md#b5)

<a id="b101"></a>

<strong>11.</strong> 设计一个算法，通过依次猜测二进制展开式中的每一位，猜出 1 到 2<sup><em>n</em></sup> − 1 之间的一个数。

[答案](dm-answers-4.md#b180)

<a id="b102"></a>

<strong>12.</strong> 通过依次猜测二进制展开式中的各位来确定 1 到 2<sup><em>n</em></sup> − 1 之间的一个数。以猜测次数为度量，确定这种方法的复杂度。

[题解](dm-sup-4-supp.md#b8)

<a id="b103"></a>

<strong>13.</strong> 证明一个整数能被 9 整除，当且仅当它的十进制各位数字之和能被 9 整除。

[答案](dm-answers-4.md#b181)

<a id="b104"></a>

∗∗14. 证明若 <em>a</em> 和 <em>b</em> 是满足 1∕<em>a</em> + 1∕<em>b</em> = 1 的正无理数，则每个正整数都能唯一地表示为 ⌊<em>ka</em>⌋ 或 ⌊<em>kb</em>⌋，其中 <em>k</em> 是某个正整数。

[题解](dm-sup-4-supp.md#b9)

<a id="b105"></a>

<strong>15.</strong> 证明当 <em>n</em> 是正整数时，<em>Q</em><sub><em>n</em></sub> = <em>n</em>! + 1 必有一个大于 <em>n</em> 的素因子，从而证明素数有无穷多个。

[答案](dm-answers-4.md#b182)

<a id="b106"></a>

<strong>16.</strong> 找出一个正整数 <em>n</em>，使得 <em>Q</em><sub><em>n</em></sub> = <em>n</em>! + 1 不是素数。

[题解](dm-sup-4-supp.md#b12)

<a id="b107"></a>

<strong>17.</strong> 狄利克雷定理指出，凡满足 gcd(<em>a, b</em>) = 1 的等差数列 <em>ak</em> + <em>b</em> 都含有无穷多个素数。利用该定理证明，十进制展开式以 1 结尾的素数有无穷多个。

[答案](dm-answers-4.md#b183)

<a id="b108"></a>

<strong>18.</strong> 证明若 <em>n</em> 是正整数，且 <em>n</em> 的所有因子之和为 <em>n</em> + 1，则 <em>n</em> 是素数。

[题解](dm-sup-4-supp.md#b13)

<a id="b109"></a>

∗19. 证明每个大于 11 的整数都能写成两个合数之和。

[答案](dm-answers-4.md#b184)

<a id="b110"></a>

<strong>20.</strong> 找出最小的五个连续合数。

[题解](dm-sup-4-supp.md#b14)

<a id="b111"></a>

<strong>21.</strong> 哥德巴赫猜想断言每个大于 2 的偶数都是两个素数之和。证明这个猜想等价于以下命题：每个大于 5 的整数都是三个素数之和。

[答案](dm-answers-4.md#b185)

<a id="b112"></a>

<strong>22.</strong> 找出一个首项为 7、共有六项且各项均为素数的等差数列。

[题解](dm-sup-4-supp.md#b15)

<a id="b113"></a>

∗23. 证明若 <em>f</em> (<em>x</em>) 是非常数的整系数多项式，则存在整数 <em>y</em> 使得 <em>f</em> (<em>y</em>) 是合数。\[提示：假设 <em>f</em> (<em>x</em><sub>0</sub>) = <em>p</em> 是素数。证明对所有整数 <em>k</em>，<em>p</em> 都整除 <em>f</em> (<em>x</em><sub>0</sub> + <em>kp</em>)。由此导出矛盾，因为一个 <em>n</em> 次多项式（<em>n &gt;</em> 1）对每个值至多取到 <em>n</em> 次。\]

[答案](dm-answers-4.md#b186)

<a id="b114"></a>

∗24. (100<sub>10</sub>)! 的二进制展开式末尾有多少个零？

[题解](dm-sup-4-supp.md#b16)

<a id="b115"></a>

<strong>25.</strong> 用欧几里得算法求 10,223 和 33,341 的最大公因数。

[答案](dm-answers-4.md#b187)

<a id="b116"></a>

<strong>26.</strong> 用欧几里得算法求 gcd(144, 233) 需要做几次除法？

[题解](dm-sup-4-supp.md#b17)

<a id="b117"></a>

<strong>27.</strong> 求 gcd(2<em>n</em> + 1, 3<em>n</em> + 2)，其中 <em>n</em> 是正整数。\[提示：使用欧几里得算法。\]

[答案](dm-answers-4.md#b188)

<a id="b118"></a>

<strong>28. a)</strong> 设 <em>a</em> 和 <em>b</em> 是满足 <em>a</em> ≥ <em>b</em> 的正整数。证明以下各式：若 <em>a</em> = <em>b</em>，则 gcd(<em>a, b</em>) = <em>a</em>；若 <em>a</em> 和 <em>b</em> 都是偶数，则 gcd(<em>a, b</em>) = 2 gcd(<em>a</em>∕2<em>, b</em>∕2)；若 <em>a</em> 是偶数而 <em>b</em> 是奇数，则 gcd(<em>a, b</em>) = gcd(<em>a</em>∕2<em>, b</em>)；若 <em>a</em> 和 <em>b</em> 都是奇数，则 gcd(<em>a, b</em>) = gcd(<em>a</em> − <em>b, b</em>)。

[题解](dm-sup-4-supp.md#b18)

<a id="b119"></a>

<strong>b)</strong> 说明如何利用 (a) 构造一个算法，只用比较、减法和二进制移位就能求出两个正整数的最大公因数，无须做除法。

<a id="b120"></a>

<strong>c)</strong> 用这一算法求 gcd(1202, 4848)。

<a id="b121"></a>

<strong>29.</strong> 改写素数有无穷多个的证明（[第 4.3 节](dm-4-3.md)的[定理 3](dm-4-3.md#b40)），证明等差数列 6<em>k</em> + 5（<em>k</em> = 1, 2, …）中有无穷多个素数。

[答案](dm-answers-4.md#b189)

<a id="b122"></a>

<strong>30.</strong> 说明为什么不能直接改写素数有无穷多个的证明（[第 4.3 节](dm-4-3.md)的[定理 3](dm-4-3.md#b40)），来证明等差数列 3<em>k</em> + 1, <em>k</em> = 1, 2, … 中有无穷多个素数。

[题解](dm-sup-4-supp.md#b22)

<a id="b123"></a>

<strong>31.</strong> 说明为什么不能直接改写素数有无穷多个的证明（[第 4.3 节](dm-4-3.md)的[定理 3](dm-4-3.md#b40)），来证明等差数列 4<em>k</em> + 1, <em>k</em> = 1, 2, … 中有无穷多个素数。

[答案](dm-answers-4.md#b190)

<a id="b124"></a>

<strong>32.</strong> 证明若正整数 <em>n</em> 的最小素因子 <em>p</em> 大于 $\sqrt[3]{n}$，则 <em>n</em>∕<em>p</em> 是素数或等于 1。

[题解](dm-sup-4-supp.md#b23)

<a id="b125"></a>

若一组整数的最大公因数为 1，则称这组整数整体互素。

<a id="b126"></a>

<strong>33.</strong> 判断下列各集合中的整数是否整体互素。

[答案](dm-answers-4.md#b191)

<a id="b127"></a>

<strong>a)</strong> 8, 10, 12

<a id="b128"></a>

<strong>b)</strong> 12, 15, 25

<a id="b129"></a>

<strong>c)</strong> 15, 21, 28

<a id="b130"></a>

<strong>d)</strong> 21, 24, 28, 32

<a id="b131"></a>

<strong>34.</strong> 找出一个由四个整数组成的集合，使这四个数整体互素，但其中任意两个数都不互素。

[题解](dm-sup-4-supp.md#b24)

<a id="b132"></a>

∗35. 对哪些正整数 <em>n</em>，<em>n</em><sup>4</sup> + 4<sup><em>n</em></sup> 是素数？

[答案](dm-answers-4.md#b192)

<a id="b133"></a>

<strong>36.</strong> 证明同余式组 <em>x</em> ≡ 2 (mod 6) 和 <em>x</em> ≡ 3 (mod 9) 无解。

[题解](dm-sup-4-supp.md#b25)

<a id="b134"></a>

<strong>37.</strong> 求同余式组 <em>x</em> ≡ 4 (mod 6) 和 <em>x</em> ≡ 13 (mod 15) 的所有解。

[答案](dm-answers-4.md#b193)

<a id="b135"></a>

∗38. a) 设 <em>a</em><sub>1</sub><em>, a</em><sub>2</sub><em>, m</em><sub>1</sub> 和 <em>m</em><sub>2</sub> 为整数，且 <em>m</em><sub>1</sub> <em>&gt;</em> 0，<em>m</em><sub>2</sub> <em>&gt;</em> 0。证明同余式组 <em>x</em> ≡ <em>a</em><sub>1</sub>(mod <em>m</em><sub>1</sub>) 和 <em>x</em> ≡ <em>a</em><sub>2</sub> (mod <em>m</em><sub>2</sub>) 有解当且仅当 gcd(<em>m</em><sub>1</sub><em>, m</em><sub>2</sub>) ∣ <em>a</em><sub>1</sub> − <em>a</em><sub>2</sub>。

[题解](dm-sup-4-supp.md#b26)

<a id="b136"></a>

<strong>b)</strong> 证明若 (a) 中的同余式组有解，则解在模 lcm(<em>m</em><sub>1</sub><em>, m</em><sub>2</sub>) 的意义下唯一。

<a id="b137"></a>

<strong>39.</strong> 证明对每个非负整数 <em>n</em>，30 都整除 <em>n</em><sup>9</sup> − <em>n</em>。

[答案](dm-answers-4.md#b194)

<a id="b138"></a>

<strong>40.</strong> 证明对每个满足 gcd(<em>n,</em> 35) = 1 的整数 <em>n</em>，<em>n</em><sup>12</sup> − 1 都能被 35 整除。

[题解](dm-sup-4-supp.md#b28)

<a id="b139"></a>

<strong>41.</strong> 证明若 <em>p</em> 和 <em>q</em> 是不同的素数，则 <em>p</em><sup><em>q</em></sup><sup>−1</sup> + <em>q</em><sup><em>p</em></sup><sup>−1</sup> ≡ 1 (mod <em>pq</em>)。

[答案](dm-answers-4.md#b195)

<a id="b140"></a>

若 ISBN-13 的前几位为 <em>a</em><sub>1</sub><em>a</em><sub>2</sub> … <em>a</em><sub>12</sub>，则校验位 <em>a</em><sub>13</sub> 由同余式 (<em>a</em><sub>1</sub> + <em>a</em><sub>3</sub> + ⋯ + <em>a</em><sub>13</sub>) + 3(<em>a</em><sub>2</sub> + <em>a</em><sub>4</sub> + ⋯ + <em>a</em><sub>12</sub>) ≡ 0 (mod 10) 确定。

<a id="b141"></a>

<strong>42.</strong> 判断下列各个 13 位数是否为有效的 ISBN-13。

[题解](dm-sup-4-supp.md#b29)

<a id="b142"></a>

<strong>a)</strong> 978-0-073-20679-1

<a id="b143"></a>

<strong>b)</strong> 978-0-45424-521-1

<a id="b144"></a>

<strong>c)</strong> 978-3-16-148410-0

<a id="b145"></a>

<strong>d)</strong> 978-0-201-10179-9

<a id="b146"></a>

<strong>43.</strong> 证明 ISBN-13 的校验位总能检测出单个数字的错误。

[答案](dm-answers-4.md#b196)

<a id="b147"></a>

<strong>44.</strong> 证明交换某些位置上的两个数字所造成的错误不能被 ISBN-13 检测出来。

[题解](dm-sup-4-supp.md#b34)

<a id="b148"></a>

银行路由号码（RTN）是美国使用的一种银行代码，印在支票底部。最常见的 RTN 有九位，最后一位是校验位。如果 <em>d</em><sub>1</sub><em>d</em><sub>2</sub> … <em>d</em><sub>9</sub> 是有效的 RTN，则同余式 3(<em>d</em><sub>1</sub> + <em>d</em><sub>4</sub> + <em>d</em><sub>7</sub>) + 7(<em>d</em><sub>2</sub> + <em>d</em><sub>5</sub> + <em>d</em><sub>8</sub>) + (<em>d</em><sub>3</sub> + <em>d</em><sub>6</sub> + <em>d</em><sub>9</sub>) ≡ 0 (mod 10) 必须成立。

<a id="b149"></a>

<strong>45.</strong> 证明若 <em>d</em><sub>1</sub><em>d</em><sub>2</sub> … <em>d</em><sub>9</sub> 是有效的 RTN，则 <em>d</em><sub>9</sub> = 7(<em>d</em><sub>1</sub> + <em>d</em><sub>4</sub> + <em>d</em><sub>7</sub>) + 3(<em>d</em><sub>2</sub> + <em>d</em><sub>5</sub> + <em>d</em><sub>8</sub>) + 9(<em>d</em><sub>3</sub> + <em>d</em><sub>6</sub>) <strong>mod</strong>10。再利用这个公式，求出有效 RTN 中紧随前八位数字 11100002 之后的校验位。

[答案](dm-answers-4.md#b197)

<a id="b150"></a>

<strong>46.</strong> 证明 RTN 的校验位能检测出所有单个错误，并确定 RTN 的校验位能检测出哪些换位错误，不能检测出哪些换位错误。

[题解](dm-sup-4-supp.md#b35)

<a id="b151"></a>

<strong>47.</strong> 一条消息加密后为 LJMKG MGMXF QEXMW。若加密时使用的仿射密码为 <em>f</em> (<em>p</em>) = (7<em>p</em> + 10) <strong>mod</strong> 26，原始消息是什么？

[答案](dm-answers-4.md#b198)

<a id="b152"></a>

在自动密钥密码中，明文的第 <em>n</em> 个字母按密钥流第 <em>n</em> 个字母所对应的数值移位。密钥流以一个种子字母开头，后续字母由明文或密文构造而成。使用明文时，密钥流从第二个字符起，每个字符都是明文中前一位置的字母。使用密文时，密钥流从第二个字符起，每个字符都是已算出的密文中前一位置的字母。两种情形下，加密明文字母时，都是将每个字符按密钥流中相应字母所对应的数值移位。

<a id="b153"></a>

<strong>48.</strong> 分别采用下列密钥流，用自动密钥密码加密消息 NOW IS THE TIME TO DECIDE（忽略空格）。

[题解](dm-sup-4-supp.md#b36)

<a id="b154"></a>

<strong>a)</strong> 以 X 为种子，后接明文字母的密钥流。

<a id="b155"></a>

<strong>b)</strong> 以 X 为种子，后接密文字母的密钥流。

<a id="b156"></a>

<strong>49.</strong> 分别采用下列密钥流，用自动密钥密码加密消息 THE DREAM OF REASON（忽略空格）。

[答案](dm-answers-4.md#b199)

<a id="b157"></a>

<strong>a)</strong> 以 X 为种子，后接明文字母的密钥流。

<a id="b158"></a>

<strong>b)</strong> 以 X 为种子，后接密文字母的密钥流。

<a id="b159"></a>

## 上机项目

<a id="b160"></a>

> 编写具有下列输入和输出的程序。

<a id="b161"></a>

<strong>1.</strong> 给定均大于 1 的整数 <em>n</em> 和 <em>b</em>，求前一个整数的 <em>b</em> 进制展开式。

<a id="b162"></a>

<strong>2.</strong> 给定正整数 <em>a, b</em> 和 <em>m</em>，其中 <em>m &gt;</em> 1，求 <em>a</em><sup><em>b</em></sup> <strong>mod</strong> <em>m</em>。

<a id="b163"></a>

<strong>3.</strong> 给定一个正整数，求它的康托尔展开式（见[第 4.2 节](dm-4-2.md)[习题 54](dm-4-2.md#b268) 前的说明）。

<a id="b164"></a>

<strong>4.</strong> 给定一个正整数，用试除法判定它是否为素数。

<a id="b165"></a>

<strong>5.</strong> 给定一个正整数，求出它的素因数分解。

<a id="b166"></a>

<strong>6.</strong> 给定两个正整数，用欧几里得算法求它们的最大公因数。

<a id="b167"></a>

<strong>7.</strong> 给定两个正整数，求它们的最小公倍数。

<a id="b168"></a>

<strong>8.</strong> 给定正整数 <em>a</em> 和 <em>b</em>，求 <em>a</em> 和 <em>b</em> 的贝祖系数 <em>s</em> 和 <em>t</em>。

<a id="b169"></a>

<strong>9.</strong> 给定互素的正整数 <em>a</em> 和 <em>b</em>，求 <em>a</em> 模 <em>b</em> 的一个逆元。

<a id="b170"></a>

<strong>10.</strong> 给定 <em>n</em> 个模数两两互素的线性同余方程，以这些模数的乘积为模，求这些同余方程的公共解。

<a id="b171"></a>

<strong>11.</strong> 给定正整数 <em>N</em>、模数 <em>m</em>、乘数 <em>a</em>、增量 <em>c</em> 和种子 <em>x</em><sub>0</sub>，其中 0 ≤ <em>a &lt; m</em>, 0 ≤ <em>c &lt;</em> <em>m</em>，且 0 ≤ <em>x</em><sub>0</sub> <em>&lt; m</em>。用线性同余生成器 <em>x</em><sub><em>n</em></sub><sub>+1</sub> = (<em>ax</em><sub><em>n</em></sub> + <em>c</em>) <strong>mod</strong> <em>m</em> 生成一个包含 <em>N</em> 个伪随机数的序列。

<a id="b172"></a>

<strong>12.</strong> 给定一组标识号码，用散列函数为它们分配存储位置，可用的存储位置共有 <em>k</em> 个。

<a id="b173"></a>

<strong>13.</strong> 给定 ISBN-10 的前九位数字，计算校验位。

<a id="b174"></a>

<strong>14.</strong> 给定一条消息和一个小于 26 的正整数 <em>k</em>，用密钥为 <em>k</em> 的移位密码加密这条消息。再给定一条用密钥为 <em>k</em> 的移位密码加密的消息，将其解密。

<a id="b175"></a>

<strong>15.</strong> 给定一条消息和小于 26 的正整数 <em>a</em> 和 <em>b</em>，且有 gcd(<em>a,</em> 26)，用密钥为 (<em>a, b</em>) 的仿射密码加密这条消息。再给定一条用密钥为 (<em>a, b</em>) 的仿射密码加密的消息，先求出解密密钥，再应用相应的解密变换将消息解密。

<a id="b176"></a>

<strong>16.</strong> Find the original plaintext message from the ciphertext message produced by encrypting the plaintext message using a shift cipher. Do this using a frequency count of letters in the ciphertext.

<a id="b177"></a>

∗17. 找出两个各有 200 位的素数 <em>p</em> 和 <em>q</em>，以及一个与 (<em>p</em> − 1)(<em>q</em> − 1) 互素的整数 <em>e &gt;</em> 1，从而构造一个有效的 RSA 加密密钥。

<a id="b178"></a>

<strong>18.</strong> 给定一条消息、整数 <em>n</em> = <em>pq</em>（其中 <em>p</em> 和 <em>q</em> 是奇素数）以及与 (<em>p</em> − 1)(<em>q</em> − 1) 互素的整数 <em>e &gt;</em> 1，用密钥为 (<em>n, e</em>) 的 RSA 密码体制加密这条消息。

<a id="b179"></a>

<strong>19.</strong> 给定有效的 RSA 密钥 (<em>n, e</em>) 以及满足 <em>n</em> = <em>pq</em> 的素数 <em>p</em> 和 <em>q</em>，求对应的解密密钥 <em>d</em>。

<a id="b180"></a>

<strong>20.</strong> 给定一条使用密钥为 (<em>n, e</em>) 的 RSA 密码体制加密的消息及相应的解密密钥 <em>d</em>，将这条消息解密。

<a id="b181"></a>

<strong>21.</strong> 使用迪菲–赫尔曼密钥交换协议生成一个共享密钥。

<a id="b182"></a>

<strong>22.</strong> 给定通信双方的 RSA 公钥和私钥，从其中一方向另一方发送一条带签名的秘密消息。

<a id="b183"></a>

## 计算与探索

<a id="b184"></a>

> 使用计算软件或自己编写的程序完成下列练习。

<a id="b185"></a>

<strong>1.</strong> 对每个不超过 100 的素数，判定 2<sup><em>p</em></sup> − 1 是否为素数。

<a id="b186"></a>

<strong>2.</strong> 检验一系列较大的梅森数 2<sup><em>p</em></sup> − 1，判定它们是否为素数。（可以考虑使用 GIMPS 项目提供的软件。）

<a id="b187"></a>

<strong>3.</strong> 设 <em>p</em><sub>1</sub><em>, p</em><sub>2</sub>, … <em>, p</em><sub><em>n</em></sub> 为最小的 <em>n</em> 个素数。对尽可能多的正整数 <em>n</em>，判定 <em>Q</em><sub><em>n</em></sub> = <em>p</em><sub>1</sub><em>p</em><sub>2</sub> ⋯ <em>p</em><sub><em>n</em></sub> + 1 是否为素数。

<a id="b188"></a>

<strong>4.</strong> 寻找在一长串连续整数处的取值均为素数的一元多项式。

<a id="b189"></a>

<strong>5.</strong> 尽可能多地找出形如 <em>n</em><sup>2</sup> + 1 的素数，其中 <em>n</em> 是正整数。目前还不知道这样的素数是否有无穷多个。

<a id="b190"></a>

<strong>6.</strong> 找出 10 个互不相同的 100 位素数。

<a id="b191"></a>

<strong>7.</strong> 小于 1,000,000、小于 10,000,000 和小于 100,000,000 的素数各有多少个？当 <em>x</em> 为正整数时，能否给出小于 <em>x</em> 的素数个数的估计？

<a id="b192"></a>

<strong>8.</strong> Find a prime factor of each of 10 different 20-digit odd integers, selected at random. Keep track of how long it takes to find a factor of each of these integers. Do the same thing for 10 different 30-digit odd integers, 10 different 40-digit odd integers, and so on, continuing as long as possible.

<a id="b193"></a>

<strong>9.</strong> 找出所有不超过 10,000 的以 2 为底的伪素数。

<a id="b194"></a>

## 写作项目

<a id="b195"></a>

> 查阅课外资料，撰写短文回答下列问题。

<a id="b196"></a>

<strong>1.</strong> 描述判定梅森数是否为素数的卢卡斯–莱默检验，讨论 GIMPS 项目使用这一检验寻找梅森素数的进展。

<a id="b197"></a>

<strong>2.</strong> 解释在实践中如何使用概率素性检验生成几乎可以肯定是素数的极大整数。这样的检验是否存在潜在的缺点？

<a id="b198"></a>

<strong>3.</strong> 卡迈克尔数是否有无穷多个这一问题悬而未决 75 年有余，直到最近才得到解决。介绍证明这类数有无穷多个所用的主要方法和结果。

<a id="b199"></a>

<strong>4.</strong> Summarize the current status of factoring algorithms in terms of their complexity and the size of numbers that can currently be factored. When do you think that it will be feasible to factor 200-digit numbers?

<a id="b200"></a>

<strong>5.</strong> 介绍现代计算机实际采用的正整数加、减、乘、除算法。

<a id="b201"></a>

<strong>6.</strong> 介绍中国剩余定理的历史。介绍中国和印度文献中提出的一些相关问题，以及如何对这些问题应用中国剩余定理。

<a id="b202"></a>

<strong>7.</strong> 一个序列中的数在什么情况下才是真正的随机数，而非伪随机数？在使用伪随机数的模拟和实验中，人们观察到了哪些不足？伪随机数可能具有哪些随机数不应具有的性质？

<a id="b203"></a>

<strong>8.</strong> 解释如何求国际银行账号（IBAN）的校验位，并讨论利用这个校验位能检测出哪些类型的错误。

<a id="b204"></a>

<strong>9.</strong> 介绍计算信用卡号校验位的卢恩算法，并讨论利用这个校验位能检测出哪些类型的错误。

<a id="b205"></a>

<strong>10.</strong> 说明如何用同余式确定任意给定日期是星期几。

<a id="b206"></a>

<strong>11.</strong> 介绍公钥密码技术的应用现状。考虑到因数分解算法的现状，这些应用方式安全吗？如今用公钥密码技术保护的信息将来会变得不安全吗？

<a id="b207"></a>

<strong>12.</strong> 介绍如何使用公钥密码技术生成带签名的秘密消息，让接收者有相当大的把握确信消息确实由预期的发送者发出。

<a id="b208"></a>

<strong>13.</strong> 介绍拉宾公钥密码体制，解释如何加密和解密消息，以及它为什么适合用作公钥密码体制。

<a id="b209"></a>

<strong>∗14.</strong> Explain why it would be unsuitable to use <em>p</em>, where <em>p</em> is a large prime, as the modulus for encryption in the RSA cryptosystem. That is, explain how someone could, without excessive computation, find a private key from the corresponding public key if the modulus were a large prime, rather than the product of two large primes.

<a id="b210"></a>

<strong>15.</strong> 解释密码散列函数的含义。这样的函数必须具备哪些重要性质？

<a id="b211"></a>

∗16. 解释金特里构造全同态密码体制所用的步骤。
