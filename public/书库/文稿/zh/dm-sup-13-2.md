# 13.2 有输出的有限状态机

原版第 5–8 页 · [English](../en/dm-sup-13-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 每种情形下都需要把图中箭头所包含的全部信息写入一张表中。例如，在 (a) 部分中，有从状态 s<sub>1</sub> 到 s<sub>1</sub>、标为 1, 0 的箭头，以及从 s<sub>1</sub> 到 s<sub>2</sub>、标为 0, 0 的箭头。因此，在该机器的表中，给出从 s<sub>1</sub> 出发的转移信息的那一行表明，输入 1 时转移到状态 s<sub>1</sub>，输出 0，输入 0 时转移到状态 s<sub>2</sub>，输出 0。

[原题](dm-13-2.md#b68)

<a id="b1"></a>

<table><thead><tr><th><strong>a)</strong> </th><th colspan="2">下一状态</th><th colspan="2">输出</th></tr><tr><th>状态</th><th>0</th><th>1</th><th>0</th><th>1</th></tr></thead><tbody><tr><th><span>s<sub>0</sub></span></th><td><span>s<sub>1</sub></span></td><td><span>s<sub>2</sub></span></td><td><span>0</span></td><td><span>1</span></td></tr><tr><th><span>s<sub>1</sub></span></th><td><span>s<sub>2</sub></span></td><td><span>s<sub>1</sub></span></td><td><span>0</span></td><td><span>0</span></td></tr><tr><th><span>s<sub>2</sub></span></th><td><span>s<sub>2</sub></span></td><td><span>s<sub>0</sub></span></td><td><span>1</span></td><td><span>0</span></td></tr></tbody></table>

<a id="b2"></a>

<table><thead><tr><th><strong>b)</strong> </th><th colspan="2">下一状态</th><th colspan="2">输出</th></tr><tr><th>状态</th><th>0</th><th>1</th><th>0</th><th>1</th></tr></thead><tbody><tr><th><span>s<sub>0</sub></span></th><td><span>s<sub>1</sub></span></td><td><span>s<sub>2</sub></span></td><td><span>1</span></td><td><span>0</span></td></tr><tr><th><span>s<sub>1</sub></span></th><td><span>s<sub>0</sub></span></td><td><span>s<sub>3</sub></span></td><td><span>1</span></td><td><span>0</span></td></tr><tr><th><span>s<sub>2</sub></span></th><td><span>s<sub>3</sub></span></td><td><span>s<sub>0</sub></span></td><td><span>0</span></td><td><span>0</span></td></tr><tr><th><span>s<sub>3</sub></span></th><td><span>s<sub>1</sub></span></td><td><span>s<sub>2</sub></span></td><td><span>1</span></td><td><span>1</span></td></tr></tbody></table>

<a id="b3"></a>

<table><thead><tr><th><strong>c)</strong> </th><th colspan="2">下一状态</th><th colspan="2">输出</th></tr><tr><th>状态</th><th>0</th><th>1</th><th>0</th><th>1</th></tr></thead><tbody><tr><th><span>s<sub>0</sub></span></th><td><span>s<sub>3</sub></span></td><td><span>s<sub>1</sub></span></td><td><span>0</span></td><td><span>1</span></td></tr><tr><th><span>s<sub>1</sub></span></th><td><span>s<sub>0</sub></span></td><td><span>s<sub>1</sub></span></td><td><span>0</span></td><td><span>1</span></td></tr><tr><th><span>s<sub>2</sub></span></th><td><span>s<sub>3</sub></span></td><td><span>s<sub>1</sub></span></td><td><span>0</span></td><td><span>1</span></td></tr><tr><th><span>s<sub>3</sub></span></th><td><span>s<sub>1</sub></span></td><td><span>s<sub>3</sub></span></td><td><span>0</span></td><td><span>0</span></td></tr></tbody></table>

<a id="b4"></a>

<strong>4. a)</strong> 机器从状态 s<sub>0</sub> 开始。输入 1 时转移到状态 s<sub>2</sub>，输出 0。接下来的三个输入（全为 0）使机器先转移到 s<sub>3</sub>，再到 s<sub>1</sub>，然后回到 s<sub>0</sub>，输出为 011。最后一个 1 使它回到 s<sub>2</sub>，再次输出 0。所以产生的输出是 00110。

[原题](dm-13-2.md#b80)

<a id="b5"></a>

<strong>b)</strong> 机器从状态 s<sub>0</sub> 开始。输入 1 时转移到状态 s<sub>2</sub>，输出 1。接下来的三个输入（全为 0）使机器停留在 s<sub>2</sub>，每次输出 1。最后一个 1 使它回到 s<sub>0</sub>，输出 0。所以产生的输出是 11110。

<a id="b6"></a>

<strong>c)</strong> 机器从状态 s<sub>0</sub> 开始。由于第一个输入符号为 1，机器转移到状态 s<sub>1</sub>，输出 1。下一个输入符号为 0，所以机器回到状态 s<sub>0</sub>，输出 0。第三个输入为 0，所以机器转移到状态 s<sub>3</sub>，输出 0。第四个输入为 0，所以机器转移到状态 s<sub>1</sub>，输出 0。第五个输入为 1，所以机器停留在状态 s<sub>1</sub>，输出 1。因此输出为 10001。

<a id="b7"></a>

<strong>6. a)</strong> 机器从状态 s<sub>0</sub> 开始。输入 0 时转移到状态 s<sub>1</sub>，输出 1。接下来的三个输入都使机器停留在状态 s<sub>1</sub>，输出 1。因此输出为 1111。

[原题](dm-13-2.md#b88)

<a id="b8"></a>

<strong>b)</strong> 机器从状态 s<sub>0</sub> 开始。输入 1 时转移到状态 s<sub>3</sub>，输出 0。然后下一个输入为 0，机器转移到状态 s<sub>1</sub>，输出 0。接下来的四次转移依次到达状态 s<sub>2</sub>, s<sub>3</sub>, s<sub>0</sub> 和 s<sub>1</sub>，输出为 1001。因此答案为 001001。

<a id="b9"></a>

<strong>c)</strong> 思路与其他各部分相同。答案为 00110000110。

<a id="b10"></a>

<strong>8.</strong> 需要 9 个状态。图中中间一行的状态对应于尚未投入 25 美分或 5 美分硬币的情形。最上面一行处理已投入一枚 5 美分硬币的情形，最下面一行处理已投入一枚 25 美分硬币的情形。各列记录 10 美分硬币的枚数（0、1 或 2）。为了使图面清晰，转回状态 s<sub>0</sub> 的箭头画成指向空白处的箭头。出于同一原因，还省略了六个自环，即状态 s<sub>3</sub>, s<sub>4</sub> 和 s<sub>5</sub> 在输入 N 时的自环（因为不记录多投的 5 美分硬币），以及状态 s<sub>6</sub>, s<sub>7</sub> 和 s<sub>8</sub> 在输入 Q 时的自环（因为不记录多投的 25 美分硬币）。图中没有标出输出，因为只有转回状态 s<sub>0</sub> 的那些转移才有输出，输出为“打开门锁”。各字母代表的硬币不言自明。

[原题](dm-13-2.md#b93)

<a id="b11"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 6](../../assets/dm-sup/17-006-001.svg)

<a id="b12"></a>

<strong>10.</strong> 只需要两个状态，因为所采取的动作只取决于迄今为止已读入的比特数的奇偶性。在读入奇数位的比特时从状态 s<sub>0</sub> 转移到状态 s<sub>1</sub>，此时输出与输入相同的比特。在读入偶数位的比特时转回 s<sub>0</sub>，此时输出与输入相反的比特。

[原题](dm-13-2.md#b95)

<a id="b13"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 6](../../assets/dm-sup/17-006-002.svg)

<a id="b14"></a>

<strong>12.</strong> 为避免机器过于复杂，采用一个很简单的模型，假设锁打开当且仅当输入为 (10, R, 1)(8, L, 2)(37, R, 1)。在图中，“输入”A 代表除图示引向其他位置的输入外的所有输入。输出 0 表示什么也不发生，输出 U 表示锁已打开。若希望模型更贴近实际，例如可以允许输入 (10, R, 1)(8, L, 1)(8, L, 1)(37, R, 1) 也能打开锁，还可以允许诸如 (10, R, 1)(8, L, 2)(30, R, 1)(37, R, 1) 这样的输入也能打开锁（假定刻度盘上的数字按逆时针方向排列）。

[原题](dm-13-2.md#b97)

<a id="b15"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 7](../../assets/dm-sup/17-007-001.svg)

<a id="b16"></a>

<strong>14.</strong> 这台机器有 25 个状态，画出它的图会有些繁琐。这里用文字描述这台机器。假设可能的输入为数字 0 到 9。以 s<sub>0</sub> 为初始状态。状态 s<sub>1</sub>, s<sub>2</sub>, s<sub>3</sub> 和 s<sub>4</sub> 分别为用户依次输入正确口令的各位数字后到达的状态，所以从 s<sub>3</sub> 转移到 s<sub>4</sub> 时，输出为欢迎屏幕。从 s<sub>0</sub> 到 s<sub>1</sub>、从 s<sub>1</sub> 到 s<sub>2</sub> 或从 s<sub>2</sub> 到 s<sub>3</sub> 的转移均无输出。状态 s<sub>11</sub>, s<sub>12</sub>, s<sub>13</sub> 和 s<sub>14</sub> 对应于输入数字有误的情形。因此若第一位数字错误，就从 s<sub>0</sub> 转移到 s<sub>11</sub>，若第二位数字错误，就从 s<sub>1</sub> 转移到 s<sub>12</sub>，依此类推。对所有输入，都有从 s<sub>11</sub> 到 s<sub>12</sub>、再到 s<sub>13</sub>、再到 s<sub>14</sub> 的转移。转移到 s<sub>11</sub>, s<sub>12</sub> 或 s<sub>13</sub> 时没有输出。转移到 s<sub>14</sub> 时给出一条错误消息。

[原题](dm-13-2.md#b99)

<a id="b17"></a>

现在状态 s<sub>14</sub> 起到 s<sub>0</sub> 的作用，另用八个状态处理用户第二次尝试输入正确口令的过程，结果要么成功登录（比如到达状态 s<sub>104</sub>)，要么再次失败（比如到达状态 s<sub>114</sub>)。然后再用另一组八个状态处理第三次尝试。状态 s<sub>214</sub> 表示尝试次数已达上限，转移到该状态时会告知用户账户已锁定。

<a id="b18"></a>

<strong>16.</strong> 只需三个状态，用来记录到目前为止已读入的比特数除以 3 所得的余数。进入状态 s<sub>0</sub>（余数等于 0）时输出 1。

[原题](dm-13-2.md#b102)

<a id="b19"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 7](../../assets/dm-sup/17-007-002.svg)

<a id="b20"></a>

<strong>18.</strong> 这里只需记录最近连续读入了多少个 1。

[原题](dm-13-2.md#b104)

<a id="b21"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 8](../../assets/dm-sup/17-008-001.svg)

<a id="b22"></a>

<strong>20.</strong> 画图的方法与画有输出的有限状态机的图相同，只是每条转移上只标一个输入（因为转移不关联输出），而每个状态都标上一个输出。例如，由表可知状态 s<sub>2</sub> 的输出为 1，所以在状态 s<sub>2</sub> 旁写一个 1；又因为从状态 s<sub>3</sub> 读入 1 时转移到状态 s<sub>0</sub>，所以从 s<sub>3</sub> 向 s<sub>0</sub> 画一条标有 1 的箭头。

[原题](dm-13-2.md#b107)

<a id="b23"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 8](../../assets/dm-sup/17-008-002.svg)

<a id="b24"></a>

<strong>22.</strong> 注意，摩尔机的输出比输入长一个比特。输出总是以状态 s<sub>0</sub> 的输出开头（对于这台机器，该输出为 0）。

[原题](dm-13-2.md#b111)

<a id="b25"></a>

<strong>a)</strong> 在 s<sub>0</sub> 之后依次经过的状态为 s<sub>0</sub>, s<sub>2</sub>, s<sub>2</sub> 和 s<sub>1</sub>。因此输出为 00111。

<a id="b26"></a>

<strong>b)</strong> 在初始状态之后依次访问的状态为 s<sub>2</sub>, s<sub>1</sub>, s<sub>0</sub>, s<sub>2</sub>, s<sub>1</sub>, s<sub>0</sub>。因此输出为 0110110。

<a id="b27"></a>

<strong>c)</strong> 方法与其他几部分相似。答案为 011001100110。

<a id="b28"></a>

<strong>24.</strong> 这台机器如图所示。注意，状态 s<sub>i</sub> 表示到目前为止读入的符号数与 i 模 4 同余。因此令状态 s<sub>0</sub> 的输出为 1，其他每个状态的输出为 0。每条标有 0, 1 的箭头代表两条起点和终点都相同的箭头，一条标有 0，另一条标有 1。

[原题](dm-13-2.md#b116)

<a id="b29"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 8](../../assets/dm-sup/17-008-003.svg)
