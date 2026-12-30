# 13.5 图灵机

原版第 17–19 页 · [English](../en/dm-sup-13-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 按照练习 1 解答中的说明，我们用形如 0\[s<sub>2</sub>\]1B1 的记法表示图灵机的格局。（这表示机器处于状态 s<sub>2</sub>，纸带除写有 01B1 的一段以外均为空白，读写头指向最左边的 1。）用箭头表示相继出现的格局。

[原题](dm-13-5.md#b99)

<a id="b1"></a>

<strong>a)</strong> 初始格局为 \[s<sub>0</sub>\]0101。应用第一个五元组，机器接着进入格局 0\[s<sub>1</sub>\]101。此后的运行过程为 0\[s<sub>1</sub>\]101 → 01\[s<sub>1</sub>\]01 → 011\[s<sub>2</sub>\]1。由于没有适用于这一组合（在状态 s<sub>2</sub> 读到 1）的五元组，机器停机。因此最终纸带上非空白部分的内容为 0111。

<a id="b2"></a>

<strong>b)</strong> \[s<sub>0</sub>\]111 → \[s<sub>1</sub>\]B011 → 0\[s<sub>2</sub>\]011 → 停机，最终纸带内容为 0011

<a id="b3"></a>

<strong>c)</strong> \[s<sub>0</sub>\]00B00 → 0\[s<sub>1</sub>\]0B00 → 01\[s<sub>2</sub>\]B00 → 010\[s<sub>3</sub>\]00 → 停机，最终纸带内容为 01000

<a id="b4"></a>

<strong>d)</strong> \[s<sub>0</sub>\]B → 1\[s<sub>1</sub>\]B → 10\[s<sub>2</sub>\]B → 100\[s<sub>3</sub>\]B → 停机，最终纸带内容为 100

<a id="b5"></a>

<strong>4. a)</strong> 机器从状态 s<sub>0</sub> 开始，读到第一个 1。因此，按第一个五元组，它将 1 换成 1（即保持不变），向右移动，并保持在状态 s<sub>0</sub>。现在读到 0，于是按第二个五元组，将 0 换成 1，向右移动，并保持在状态 s<sub>0</sub>。读到第二个 1 时，再次保持该符号不变，向右移动，并保持在状态 s<sub>0</sub>。现在读到空白，于是按第三个五元组，保留空白，向左移动，进入状态 s<sub>1</sub>。此时读到 1，便将它保留并进入状态 s<sub>2</sub>（应用第四个五元组）。由于没有五元组规定机器在状态 s<sub>2</sub> 下该做什么，机器停机。注意，此时纸带上写有 111，且由于 s<sub>2</sub> 是终态，输入被接受。

[原题](dm-13-5.md#b111)

<a id="b6"></a>

<strong>b)</strong> 这与 (a) 部分基本相同。纸带上所有的 0 都被改成 1（原有的 1 保持不变），输入被接受。（唯一的例外是，若最初输入为空白，则经过一次转移，机器就会在状态 s<sub>1</sub> 读到空白，且没有适用的五元组。因此它会停机而不接受输入。）

<a id="b7"></a>

<strong>6.</strong> 需要从左向右扫描，保持各符号不变，直到遇到空白。五元组 (s<sub>0</sub>, 0, s<sub>0</sub>, 0, R) 和 (s<sub>0</sub>, 1, s<sub>0</sub>, 1, R) 可以做到这一点。再用一个五元组就能添上新的比特：(s<sub>0</sub>, B, s<sub>1</sub>, 1, R)。

[原题](dm-13-5.md#b117)

<a id="b8"></a>

<strong>8.</strong> 只用一个状态即可。五元组为 (s<sub>0</sub>, 0, s<sub>0</sub>, 1, R) 和 (s<sub>0</sub>, 1, s<sub>0</sub>, 1, R)。输入读完时，机器就停机。

[原题](dm-13-5.md#b119)

<a id="b9"></a>

<strong>10.</strong> 需要让机器寻找两个连续的 1。下列五元组可以做到这一点：(s<sub>0</sub>, 0, s<sub>0</sub>, 0, R), (s<sub>0</sub>, 1, s<sub>1</sub>, 1, R), (s<sub>1</sub>, 0, s<sub>0</sub>, 0, R) 和 (s<sub>1</sub>, 1, s<sub>2</sub>, 0, L)。机器一进入状态 s<sub>2</sub>，就已经把第一对连续的 1 中的第二个 1 换成了 0，并退回到这一对中的第一个 1 处。因此再用五元组 (s<sub>2</sub>, 1, s<sub>3</sub>, 0, R) 就能完成任务。

[原题](dm-13-5.md#b121)

<a id="b10"></a>

<strong>12.</strong> 可以保持在状态 s<sub>0</sub> 直到遇到第一个 1，然后保持在状态 s<sub>1</sub> 直到遇到第二个 1。这时就可以进入状态 s<sub>2</sub>，把它设为接受状态。若读到末尾的空白时仍在状态 s<sub>0</sub> 或 s<sub>1</sub>，就不接受输入。所需的五元组就是 (s<sub>0</sub>, 0, s<sub>0</sub>, 0, R), (s<sub>0</sub>, 1, s<sub>1</sub>, 1, R)、(s<sub>1</sub>, 0, s<sub>1</sub>, 0, R) 和 (s<sub>1</sub>, 1, s<sub>2</sub>, 1, R)。

[原题](dm-13-5.md#b123)

<a id="b11"></a>

<strong>14.</strong> 采用练习 2 的解答中提到的记法。去掉每个格局中的状态，余下的符号就是纸带的内容。

[原题](dm-13-5.md#b125)

<a id="b12"></a>

<strong>a)</strong> \[s<sub>0</sub>\]0011 → M\[s<sub>1</sub>\]011 → M0\[s<sub>1</sub>\]11 → M01\[s<sub>1</sub>\]1 → M011\[s<sub>1</sub>\]B → M01\[s<sub>2</sub>\]1 → M0\[s<sub>3</sub>\]1M → M\[s<sub>3</sub>\]01M → \[s<sub>4</sub>\]M01M → M\[s<sub>0</sub>\]01M → MM\[s<sub>1</sub>\]1M → MM1\[s<sub>1</sub>\]M → MM\[s<sub>2</sub>\]1M → M\[s<sub>3</sub>\]MMM → MM\[s<sub>5</sub>\]MM → MMM\[s<sub>6</sub>\]M → 停机并接受

<a id="b13"></a>

<strong>b)</strong> \[s<sub>0</sub>\]00011 → M\[s<sub>1</sub>\]0011 → M0\[s<sub>1</sub>\]011 → M00\[s<sub>1</sub>\]11 → M001\[s<sub>1</sub>\]1 → M0011\[s<sub>1</sub>\]B → M001\[s<sub>2</sub>\]1 → M00\[s<sub>3</sub>\]1M → M0\[s<sub>3</sub>\]01M → M\[s<sub>4</sub>\]001M → \[s<sub>4</sub>\]M001M → M\[s<sub>0</sub>\]001M → MM\[s<sub>1</sub>\]01M → MM0\[s<sub>1</sub>\]1M → MM01\[s<sub>1</sub>\]M → MM0\[s<sub>2</sub>\]1M → MM\[s<sub>3</sub>\]0MM → M\[s<sub>4</sub>\]M0MM → MM\[s<sub>0</sub>\]0MM → MMM\[s<sub>1</sub>\]MM → MM\[s<sub>2</sub>\]MMM → 停机并拒绝

<a id="b14"></a>

<strong>c)</strong> \[s<sub>0</sub>\]101100 → 停机并拒绝

<a id="b15"></a>

<strong>d)</strong> \[s<sub>0</sub>\]000111 → M\[s<sub>1</sub>\]00111 → M0\[s<sub>1</sub>\]0111 → M00\[s<sub>1</sub>\]111 → M001\[s<sub>1</sub>\]11 → M0011\[s<sub>1</sub>\]1 → M00111\[s<sub>1</sub>\]B → M0011\[s<sub>2</sub>\]1 → M001\[s<sub>3</sub>\]1M → M00\[s<sub>3</sub>\]11M → M0\[s<sub>3</sub>\]011M → M\[s<sub>4</sub>\]0011M → \[s<sub>4</sub>\]M0011M → M\[s<sub>0</sub>\]0011M → MM\[s<sub>1</sub>\]011M → MM0\[s<sub>1</sub>\]11M → MM01\[s<sub>1</sub>\]1M → MM011\[s<sub>1</sub>\]M → MM01\[s<sub>2</sub>\]1M → MM0\[s<sub>3</sub>\]1MM → MM\[s<sub>3</sub>\]01MM → M\[s<sub>4</sub>\]M01MM → MM\[s<sub>0</sub>\]01MM → MMM\[s<sub>1</sub>\]1MM → MMM1\[s<sub>1</sub>\]MM → MMM\[s<sub>2</sub>\]1MM → MM\[s<sub>3</sub>\]MMMM → MMM\[s<sub>5</sub>\]MMM → MMMM\[s<sub>6</sub>\]MM → 停机并接受

<a id="b16"></a>

<strong>16.</strong> 这个任务与例 3 中完成的任务类似。有一方面更简单：由于允许 n = 0，无须专门设法拒绝空串。当然，也有一方面更难，即右边每把一个 1 改成 M，左边就要把两个 0 改成 M。下列五元组应当能完成这一任务：(s<sub>0</sub>, 0, s<sub>1</sub>, M, R)、(s<sub>0</sub>, B, s<sub>5</sub>, B, R), (s<sub>0</sub>, M, s<sub>5</sub>, M, R), (s<sub>1</sub>, 0, s<sub>2</sub>, M, R), (s<sub>2</sub>, 0, s<sub>2</sub>, 0, R), (s<sub>2</sub>, 1, s<sub>2</sub>, 1, R), (s<sub>2</sub>, M, s<sub>3</sub>, M, L)、(s<sub>2</sub>, B, s<sub>3</sub>, B, L), (s<sub>3</sub>, 1, s<sub>4</sub>, M, L), (s<sub>4</sub>, 0, s<sub>4</sub>, 0, L), (s<sub>4</sub>, 1, s<sub>4</sub>, 1, L), (s<sub>4</sub>, M, s<sub>0</sub>, M, R)。

[原题](dm-13-5.md#b131)

<a id="b17"></a>

<strong>18.</strong> 这很简单，因为只需再添两个 1。下列五元组即可完成任务：(s<sub>0</sub>, 1, s<sub>1</sub>, 1, L), (s<sub>1</sub>, B, s<sub>2</sub>, 1, L), (s<sub>2</sub>, B, s<sub>3</sub>, 1, L)。

[原题](dm-13-5.md#b133)

<a id="b18"></a>

<strong>20.</strong> 只要还剩至少四个 1，就要每三个一组地擦去 1。可以先检查是否有四个 1，然后执行擦除操作，再重新定位读写头以重复这一过程。下列五元组即可完成任务：(s<sub>0</sub>, 1, s<sub>1</sub>, 1, R), (s<sub>1</sub>, 1, s<sub>2</sub>, 1, R), (s<sub>2</sub>, 1, s<sub>3</sub>, 1, R)、(s<sub>3</sub>, 1, s<sub>4</sub>, 1, L), (s<sub>4</sub>, 1, s<sub>5</sub>, B, L), (s<sub>5</sub>, 1, s<sub>6</sub>, B, L), (s<sub>6</sub>, 1, s<sub>7</sub>, B, R), (s<sub>7</sub>, B, s<sub>8</sub>, B, R), (s<sub>8</sub>, B, s<sub>0</sub>, B, R)。

[原题](dm-13-5.md#b135)

<a id="b19"></a>

<strong>22.</strong> 初始时有一个由 n + 1 1 组成的串，目标是得到一个由 2n + 1 1 组成的串。思路是把最后一个 1 换成 0，然后对这个 0 左边的每个 1，都在 0 右边写一个新的 1。为了记录哪些 1 已经处理过，每处理左边的一个 1，就将它改成 0。最后把所有的 0 都改回 1。各状态的含义大致如下（“第一个”指“最先遇到的一个”）：s<sub>0</sub>，向右扫描寻找最后一个 1；s<sub>1</sub>，将最后一个 1 改成 0；s<sub>2</sub>，向左扫描直到遇到第一个 1；s<sub>3</sub>，向右扫描寻找纸带内容的末尾（出发处的 1 已换成 0），并在末尾加一个 1；s<sub>4</sub>，向左扫描直到遇到第一个 0；s<sub>5</sub>，将剩下的 0 都换成 1；s<sub>6</sub>，停机。

[原题](dm-13-5.md#b137)

<a id="b20"></a>

所需的五元组如下：(s<sub>0</sub>, 1, s<sub>0</sub>, 1, R), (s<sub>0</sub>, B, s<sub>1</sub>, B, L), (s<sub>1</sub>, 1, s<sub>2</sub>, 0, L), (s<sub>2</sub>, 0, s<sub>2</sub>, 0, L)、(s<sub>2</sub>, 1, s<sub>3</sub>, 0, R), (s<sub>2</sub>, B, s<sub>5</sub>, B, R), (s<sub>3</sub>, 0, s<sub>3</sub>, 0, R), (s<sub>3</sub>, 1, s<sub>3</sub>, 1, R), (s<sub>3</sub>, B, s<sub>4</sub>, 1, L), (s<sub>4</sub>, 1, s<sub>4</sub>, 1, L)、(s<sub>4</sub>, 0, s<sub>2</sub>, 0, L), (s<sub>5</sub>, 0, s<sub>5</sub>, 1, R), (s<sub>5</sub>, 1, s<sub>6</sub>, 1, R), (s<sub>5</sub>, B, s<sub>6</sub>, B, R)。

<a id="b21"></a>

<strong>24.</strong> 需要擦去第一个输入，再将星号换成 1，并多写一个 1。用下列五元组就可以完成这个简单的任务：(s<sub>0</sub>, 1, s<sub>0</sub>, B, R), (s<sub>0</sub>, ∗, s<sub>1</sub>, 1, L), (s<sub>1</sub>, B, s<sub>2</sub>, 1, L)。

[原题](dm-13-5.md#b139)

<a id="b22"></a>

<strong>26.</strong> 由于数 n 用 n + 1 1 来表示，这里需要稍加小心。最直接的办法是将中间的星号换成 1，并从输入的两端各擦去一个 1。下列五元组即可完成任务：(s<sub>0</sub>, 1, s<sub>1</sub>, B, R), (s<sub>1</sub>, 1, s<sub>1</sub>, 1, R), (s<sub>1</sub>, ∗, s<sub>2</sub>, 1, R), (s<sub>2</sub>, 1, s<sub>2</sub>, 1, R), (s<sub>2</sub>, B, s<sub>3</sub>, B, L)、(s<sub>3</sub>, 1, s<sub>4</sub>, B, R)。

[原题](dm-13-5.md#b141)

<a id="b23"></a>

<strong>28.</strong> 题前的讨论说明了如何用练习 18 和 23 中的机器构造一台新机器。唯一需要注意的是，读写头必须回到最左边的 1 处。设 s<sub>m</sub> 是练习 18 中的图灵机完成任务后停机时所处的状态，其中 m 为最大的下标，并假设设计这台机器时已使读写头在停机时正好读到答案中最左边的 1。然后给练习 23 中机器的各个状态重新编号，方法是将每个下标都加上 m，再取两个五元组集合的并集。

[原题](dm-13-5.md#b144)

<a id="b24"></a>

<strong>30.</strong> 判定问题是答案为“是/否”的问题。除 (c) 部分外，这些都是判定问题；(c) 部分的答案是一个顶点编号，而不是“是”或“否”。

[原题](dm-13-5.md#b150)

<a id="b25"></a>

<strong>32.</strong> 这里的技术细节相当繁琐。读者可参阅 A. K. Dewdney 所著《新图灵集：计算机科学 66 讲》（Freeman，1993 年）中关于忙海狸问题的文章，文中还列出了进一步的参考资料。

[原题](dm-13-5.md#b158)
