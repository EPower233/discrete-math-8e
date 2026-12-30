# Chapter 7 · Test 2 Solutions

原版第 29 页 · [中文](../zh/dm-sup-test-7-2-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-7-2-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> (a) The probability that a person chooses all six digits in the correct order is 1/10<sup>6</sup>.

[原题](dm-sup-test-7-2-q.md#b0)

<a id="b1"></a>

(b) The number of ways a person can choose exactly five digits correctly is the number of ways to choose one position to be incorrect, namely 6, times the number of ways to choose an incorrect digit for that position, namely 9, times the number of ways to choose the other digits, namely 1. Hence there are 54 ways to choose exactly five digits correctly. The probability is 54/10<sup>6</sup>.

<a id="b2"></a>

<strong>2.</strong> This is like the birthday problem, except that there are 26<sup>3</sup> = 17,576 possible triples of initials. Therefore the answer is

[原题](dm-sup-test-7-2-q.md#b3)

<a id="b3"></a>

$$
1-\frac{17575}{17576}\cdot\frac{17574}{17576}\cdots\frac{17377}{17576}.
$$

<a id="b4"></a>

This actually works out to about 68%.

<a id="b5"></a>

<strong>3.</strong> The expected value is $\displaystyle \frac16\cdot1+\frac26\cdot2+\frac36\cdot3=\frac{14}6$. To compute the variance we compute E(X<sup>2</sup>)−E(X)<sup>2</sup>, where X is the value on the slip. We have $\displaystyle E(X^2)=\frac16\cdot1+\frac26\cdot4+\frac36\cdot9=\frac{36}6=6$, so $\displaystyle V(X)=6-\left(\frac{14}6\right)^2=\frac59$.

[原题](dm-sup-test-7-2-q.md#b4)

<a id="b6"></a>

<strong>4.</strong> Let D be the event that the person has the disease, and let P be the event that the person tests positive. Then we are given p(D) = 0.01, p(P | D) = 0.95, and p(P | D̅) = 0.02. We are asked for p(D | P). We use Bayes’ theorem:

[原题](dm-sup-test-7-2-q.md#b5)

<a id="b7"></a>

$$
p(D\mid P)=\frac{p(P\mid D)p(D)}{p(P\mid D)p(D)+p(P\mid\overline D)p(\overline D)}=\frac{(0.95)(0.01)}{(0.95)(0.01)+(0.02)(0.99)}\approx0.324
$$

<a id="b8"></a>

<strong>5.</strong> (a) Half the time we select the first urn, in which case the probability that the two balls are both red is (6/9)(5/8) = 5/12. Half the time we select the second urn, in which case the probability that the two balls are both red is (5/13)(4/12) = 5/39. Therefore the answer is

[原题](dm-sup-test-7-2-q.md#b6)

<a id="b9"></a>

$$
\frac12\cdot\frac5{12}+\frac12\cdot\frac5{39}=\frac{85}{312}.
$$

<a id="b10"></a>

(b) Let F be the event that the first ball is red, and let S be the event that the second ball is red. We are asked for p(S | F). By definition, this is p(S ∩ F)/p(F). In part (a) we found that p(S ∩ F) = 85/312. By a simpler calculation, we see that

<a id="b11"></a>

$$
p(F)=\frac12\cdot\frac69+\frac12\cdot\frac58=\frac{31}{48}.
$$

<a id="b12"></a>

Thus the answer is

<a id="b13"></a>

$$
\frac{\frac{85}{312}}{\frac{31}{48}}=\frac{170}{403}.
$$
