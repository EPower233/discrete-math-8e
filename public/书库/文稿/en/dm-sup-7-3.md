# 7.3 Bayes’ Theorem

原版第 8–10 页 · [中文](../zh/dm-sup-7-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We know that p(E | F) = p(E ∩ F)/p(F), so we need to find those two quantities. We are given p(F) = 3/4. To compute p(E ∩F), we can use the fact that p(E ∩F) = p(E)p(F | E). We are given that p(E) = 2/3 and that p(F | E) = 5/8; therefore p(F ∩ E) = (2/3)(5/8) = 5/12. Putting this together, we have p(E | F) = (5/12)/(3/4) = 5/9.

[原题](dm-7-3.md#b87)

<a id="b1"></a>

<strong>4.</strong> Let F be the event that Ann picks the second box. Thus we know that $p(F)=p(\overline F)=1/2$. Let B be the event that Frida picks an orange ball. Because of the contents of the boxes, we know that p(B | F) = 5/11 (five of the eleven balls in the second box are orange) and $p(B\mid\overline F)=3/7$. We are asked for p(F | B). We use Bayes’ theorem:

[原题](dm-7-3.md#b89)

<a id="b2"></a>

$$
p(F\mid B)=\frac{p(B\mid F)p(F)}{p(B\mid F)p(F)+p(B\mid \overline F)p(\overline F)}=\frac{\left(\frac{5}{11}\right)\left(\frac{1}{2}\right)}{\left(\frac{5}{11}\right)\left(\frac{1}{2}\right)+\left(\frac{3}{7}\right)\left(\frac{1}{2}\right)}=\frac{35}{68}
$$

<a id="b3"></a>

<strong>6.</strong> Let S be the event that a randomly chosen soccer player uses steroids. We know that p(S) = 0.05 and therefore p(S̅) = 0.95. Let P be the event that a randomly chosen person tests positive for steroid use. We are told that p(P | S) = 0.98 and p(P | S̅) = 0.12 (this is a “false positive” test result). We are asked for p(S | P). We use Bayes’ theorem:

[原题](dm-7-3.md#b91)

<a id="b4"></a>

$$
p(S\mid P)=\frac{p(P\mid S)p(S)}{p(P\mid S)p(S)+p(P\mid \overline S)p(\overline S)}=\frac{(0.98)(0.05)}{(0.98)(0.05)+(0.12)(0.95)}\approx0.301
$$

<a id="b5"></a>

<strong>8.</strong> Let D be the event that a randomly chosen person has the rare genetic disease. We are told that p(D) = 1/10000 = 0.0001 and therefore p(D̅) = 0.9999. Let P be the event that a randomly chosen person tests positive for the disease. We are told that p(P | D) = 0.999 (“true positive”) and that p(P | D̅) = 0.0002 (“false positive”). From these we can conclude that $p(\overline P\mid D)=0.001$ (“false negative”) and $p(\overline P\mid\overline D)=0.9998$ (“true negative”).

[原题](dm-7-3.md#b95)

<a id="b6"></a>

<strong>a)</strong> We are asked for p(D | P). We use Bayes’ theorem:

<a id="b7"></a>

$$
p(D\mid P)=\frac{p(P\mid D)p(D)}{p(P\mid D)p(D)+p(P\mid \overline D)p(\overline D)}=\frac{(0.999)(0.0001)}{(0.999)(0.0001)+(0.0002)(0.9999)}\approx0.333
$$

<a id="b8"></a>

<strong>b)</strong> We are asked for $p(\overline D\mid\overline P)$. We use Bayes’ theorem:

<a id="b9"></a>

$$
p(\overline D\mid \overline P)=\frac{p(\overline P\mid \overline D)p(\overline D)}{p(\overline P\mid \overline D)p(\overline D)+p(\overline P\mid D)p(D)}=\frac{(0.9998)(0.9999)}{(0.9998)(0.9999)+(0.001)(0.0001)}\approx1.000
$$

<a id="b10"></a>

(This last answer is exactly 49985001/49985006 ≈ 0.99999989997.)

<a id="b11"></a>

<strong>10.</strong> Let A be the event that a randomly chosen person in the clinic is infected with avian influenza. We are told that p(A) = 0.04 and therefore p(A̅) = 0.96. Let P be the event that a randomly chosen person tests positive for avian influenza on the blood test. We are told that p(P | A) = 0.97 and p(P | A̅) = 0.02 (“false positive”). From these we can conclude that $p(\overline P\mid A)=0.03$ (“false negative”) and $p(\overline P\mid\overline A)=0.98$.

[原题](dm-7-3.md#b103)

<a id="b12"></a>

<strong>a)</strong> We are asked for p(A | P). We use Bayes’ theorem:

<a id="b13"></a>

$$
p(A\mid P)=\frac{p(P\mid A)p(A)}{p(P\mid A)p(A)+p(P\mid \overline A)p(\overline A)}=\frac{(0.97)(0.04)}{(0.97)(0.04)+(0.02)(0.96)}\approx0.669
$$

<a id="b14"></a>

<strong>b)</strong> In part (a) we found p(A | P). Here we are asked for the probability of the complementary event (given a positive test result). Therefore we have simply p(A̅ | P) = 1 − p(A | P) ≈ 1 − 0.669 = 0.331.

<a id="b15"></a>

<strong>c)</strong> We are asked for $p(A\mid\overline P)$. We use Bayes’ theorem:

<a id="b16"></a>

$$
p(A\mid \overline P)=\frac{p(\overline P\mid A)p(A)}{p(\overline P\mid A)p(A)+p(\overline P\mid \overline A)p(\overline A)}=\frac{(0.03)(0.04)}{(0.03)(0.04)+(0.98)(0.96)}\approx0.001
$$

<a id="b17"></a>

<strong>d)</strong> In part (c) we found $p(A\mid\overline P)$. Here we are asked for the probability of the complementary event (given a negative test result). Therefore we have simply $p(\overline A\mid\overline P)=1-p(A\mid\overline P)\approx 1-0.001=0.999$.

<a id="b18"></a>

<strong>12.</strong> Let E be the event that a 0 was received; let F<sub>1</sub> be the event that a 0 was sent; and let F<sub>2</sub> be the event that a 1 was sent. Note that $F_2=\overline F_1$. Then we are told that p(F<sub>2</sub>) = 1/3, p(F<sub>1</sub>) = 2/3, p(E | F<sub>1</sub>) = 0.9, and p(E | F<sub>2</sub>) = 0.2.

[原题](dm-7-3.md#b109)

<a id="b19"></a>

<strong>a)</strong>

$$
p(E) = p(E | F_{1})p(F_{1}) + p(E | F_{2})p(F_{2}) = 0.9 \cdot \left(\frac{2}{3}\right) + 0.2 \cdot \left(\frac{1}{3}\right) = \frac{2}{3}.
$$

<a id="b20"></a>

<strong>b)</strong> We use Bayes’ theorem:

<a id="b21"></a>

$$
p(F_1\mid E)=\frac{p(E\mid F_1)p(F_1)}{p(E\mid F_1)p(F_1)+p(E\mid F_2)p(F_2)}=\frac{0.9\cdot\left(\frac{2}{3}\right)}{0.9\cdot\left(\frac{2}{3}\right)+0.2\cdot\left(\frac{1}{3}\right)}=\frac{0.6}{\frac{2}{3}}=0.9
$$

<a id="b22"></a>

<strong>14.</strong> By the generalized version of Bayes’ theorem,

[原题](dm-7-3.md#b113)

<a id="b23"></a>

$$
\begin{aligned}p(F_2\mid E)&=\frac{p(E\mid F_2)p(F_2)}{p(E\mid F_1)p(F_1)+p(E\mid F_2)p(F_2)+p(E\mid F_3)p(F_3)}\\&=\frac{\left(\frac{3}{8}\right)\left(\frac{1}{2}\right)}{\left(\frac{2}{7}\right)\left(\frac{1}{6}\right)+\left(\frac{3}{8}\right)\left(\frac{1}{2}\right)+\left(\frac{1}{2}\right)\left(\frac{1}{3}\right)}=\frac7{15}.\end{aligned}
$$

<a id="b24"></a>

<strong>16.</strong> Let L be the event that Ramesh is late, and let B, C, and O (standing for “omnibus”) be the events that he went by bicycle, car, and bus, respectively. We are told that p(L | B) = 0.05, p(L | C) = 0.50, and p(L | O) = 0.20. We are asked to find p(C | L).

[原题](dm-7-3.md#b119)

<a id="b25"></a>

<strong>a)</strong> We are to assume here that p(B) = p(C) = p(O) = 1/3. Then by the generalized version of Bayes’ theorem,

<a id="b26"></a>

$$
\begin{aligned}p(C\mid L)&=\frac{p(L\mid C)p(C)}{p(L\mid B)p(B)+p(L\mid C)p(C)+p(L\mid O)p(O)}\\&=\frac{(0.50)\left(\frac{1}{3}\right)}{(0.05)\left(\frac{1}{3}\right)+(0.50)\left(\frac{1}{3}\right)+(0.20)\left(\frac{1}{3}\right)}=\frac23.\end{aligned}
$$

<a id="b27"></a>

<strong>b)</strong> Now we are to assume here that p(B) = 0.60, p(C) = 0.30, p(O) = 0.10. Then by the generalized version of Bayes’ theorem,

<a id="b28"></a>

$$
\begin{aligned}p(C\mid L)&=\frac{p(L\mid C)p(C)}{p(L\mid B)p(B)+p(L\mid C)p(C)+p(L\mid O)p(O)}\\&=\frac{(0.50)(0.30)}{(0.05)(0.60)+(0.50)(0.30)+(0.20)(0.10)}=\frac34.\end{aligned}
$$

<a id="b29"></a>

<strong>18.</strong> We follow the procedure in Example 3. We first compute that p(exciting) = 40/500 = 0.08 and q(exciting) = 25/200 = 0.125. Then we compute that

[原题](dm-7-3.md#b125)

<a id="b30"></a>

$$
r(\text{exciting})=\frac{p(\text{exciting})}{p(\text{exciting})+q(\text{exciting})}=\frac{0.08}{0.08+0.125}\approx0.390.
$$

<a id="b31"></a>

Because r(exciting) is less than the threshold 0.9, an incoming message containing “exciting” would not be rejected.

<a id="b32"></a>

<strong>20. a)</strong> We follow the procedure in Example 3. In Example 4 we found p(undervalued) = 0.1 and q(undervalued) = 0.025. So we compute that

[原题](dm-7-3.md#b127)

<a id="b33"></a>

$$
r(\text{undervalued})=\frac{p(\text{undervalued})}{p(\text{undervalued})+q(\text{undervalued})}=\frac{0.01}{0.01+0.025}\approx0.286.
$$

> 校注　第 20 题 (a) 中，按教材例 4，p(undervalued) = 200/2000 = 0.1。代入应得 0.1/(0.1 + 0.025) = 0.8，仍低于拒收阈值 0.9。

<a id="b34"></a>

Because r(undervalued) is less than the threshold 0.9, an incoming message containing “undervalued” would not be rejected.

<a id="b35"></a>

<strong>b)</strong> This is similar to part (a), where p(stock) = 0.2 and q(stock) = 0.06. Then we compute that

<a id="b36"></a>

$$
r(\text{stock})=\frac{p(\text{stock})}{p(\text{stock})+q(\text{stock})}=\frac{0.2}{0.2+0.06}\approx0.769.
$$

<a id="b37"></a>

Because r(stock) is less than the threshold 0.9, an incoming message containing “stock” would not be rejected. Notice that each event alone was not enough to cause rejection, but both events together were enough (see Example 4).

<a id="b38"></a>

<strong>22. a)</strong> Out of a total of s + h messages, s are spam, so p(S) = s/(s + h). Similarly, p(S̅) = h/(s + h).

[原题](dm-7-3.md#b132)

<a id="b39"></a>

<strong>b)</strong> Let W be the event that an incoming message contains the word w. We are told that p(W | S) = p(w) and p(W | S̅) = q(w). We want to find p(S | W). We use Bayes’ theorem:

<a id="b40"></a>

$$
p(S\mid W)=\frac{p(W\mid S)p(S)}{p(W\mid S)p(S)+p(W\mid\overline S)p(\overline S)}=\frac{p(w)\frac{s}{(s+h)}}{p(w)\frac{s}{(s+h)}+q(w)\frac{h}{(s+h)}}=\frac{p(w)s}{p(w)s+q(w)h}
$$

<a id="b41"></a>

The assumption made in this section was that s = h, so those factors cancel out of this answer to give the formula for r(w) obtained in the text.
