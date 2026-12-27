# 7.2 Probability Theory

原版第 4–8 页 · [中文](../zh/dm-sup-7-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We are told that p(3) = 2p(x) for each x ≠ 3, but it is implied that p(1) = p(2) = p(4) = p(5) = p(6). We also know that the sum of these six numbers must be 1. It follows easily by algebra that p(3) = 2/7 and p(x) = 1/7 for x = 1, 2, 4, 5, 6.

[原题](dm-7-2.md#b188)

<a id="b1"></a>

<strong>4.</strong> If outcomes are equally likely, then the probability of each outcome is 1/n, where n is the number of outcomes. Clearly this quantity is between 0 and 1 (inclusive), so (<em>i</em>) is satisfied. Furthermore, there are n outcomes, and the probability of each is 1/n, so the sum shown in (<em>ii</em>) must equal n · (1/n) = 1.

[原题](dm-7-2.md#b190)

<a id="b2"></a>

<strong>6.</strong> We can exploit symmetry in answering these.

[原题](dm-7-2.md#b192)

<a id="b3"></a>

<strong>a)</strong> Since 1 has either to precede 3 or to follow it, and there is no reason that one of these should be any more likely than the other, we immediately see that the answer is 1/2. We could also simply list all 6 permutations and count that 3 of them have 1 preceding 3, namely 123, 132, and 213.

<a id="b4"></a>

<strong>b)</strong> By the same reasoning as in part (a), the answer is again 1/2.

<a id="b5"></a>

<strong>c)</strong> The stated conditions force 3 to come first, so only 312 and 321 are allowed. Therefore the answer is 2/6 = 1/3.

<a id="b6"></a>

<strong>8.</strong> We exploit symmetry in answering many of these.

[原题](dm-7-2.md#b202)

<a id="b7"></a>

<strong>a)</strong> Since 1 has either to precede 2 or to follow it, and there is no reason that one of these should be any more likely than the other, we immediately see that the answer is 1/2.

<a id="b8"></a>

<strong>b)</strong> By the same reasoning as in part (a), the answer is again 1/2.

<a id="b9"></a>

<strong>c)</strong> For 1 immediately to precede 2, we can think of these two numbers as glued together in forming the permutation. Then we are really permuting n − 1 numbers—the single numbers from 3 through n and the one glued object, 12. There are (n−1)! ways to do this. Since there are n! permutations in all, the probability of randomly selecting one of these is (n − 1)!/n! = 1/n.

<a id="b10"></a>

<strong>d)</strong> Half of the permutations have n preceding 1. Of these permutations, half of them have n−1 preceding 2. Therefore one fourth of the permutations satisfy these conditions, so the probability is 1/4.

<a id="b11"></a>

<strong>e)</strong> Looking at the relative placements of 1, 2, and n, we see that one third of the time, n will come first. Therefore the answer is 1/3.

<a id="b12"></a>

<strong>10.</strong> Note that there are 26! permutations of the letters, so the denominator in all of our answers is 26!. To find the numerator, we have to count the number of ways that the given event can happen. Alternatively, in some cases we may be able to exploit symmetry.

[原题](dm-7-2.md#b215)

<a id="b13"></a>

<strong>a)</strong> There are 13! possible arrangements of the first 13 letters of the permutation, and in only one of these are they in alphabetical order. Therefore the answer is 1/13!.

<a id="b14"></a>

<strong>b)</strong> Once these two conditions are met, there are 24! ways to choose the remaining letters for positions 2 through 25. Therefore the answer is 24!/26! = 1/650.

<a id="b15"></a>

<strong>c)</strong> In effect we are forming a permutation of 25 items—the letters b through y and the double letter combination az or za. There are 25! ways to permute these items, and for each of these permutations there are two choices as to whether a or z comes first. Thus there are 2 · 25! ways for form such a permutation, and therefore the answer is 2 · 25!/26! = 1/13.

<a id="b16"></a>

<strong>d)</strong> By part (c), the probability that a and b <em>are</em> next to each other is 1/13. Therefore the probability that a and b are <em>not</em> next to each other is 12/13.

<a id="b17"></a>

<strong>e)</strong> There are six ways this can happen: ax<sup>24</sup>z, zx<sup>24</sup>a, xax<sup>23</sup>z, xzx<sup>23</sup>a, ax<sup>23</sup>zx, and zx<sup>23</sup>ax, where x stands for any letter other than a and z (but of course all the x’s are different in each permutation). In each of these there are 24! ways to permute the letters other than a and z, so there are 24! permutations of each type. This gives a total of 6 · 24! permutations meeting the conditions, so the answer is (6 · 24!)/26! = 3/325.

<a id="b18"></a>

<strong>f)</strong> Looking at the relative placements of z, a, and b, we see that one third of the time, z will come first. Therefore the answer is 1/3.

<a id="b19"></a>

<strong>12.</strong> Clearly p(E ∪ F) ≥ p(E) = 0.8. Also, p(E ∪ F) ≤ 1. If we apply [Theorem 2](dm-7-1.md#b57) from [Section 7.1](dm-7-1.md), we can rewrite this as p(E) + p(F) − p(E ∩ F) ≤ 1, or 0.8 + 0.6 − p(E ∩ F) ≤ 1. Solving for p(E ∩ F) gives p(E ∩ F) ≥ 0.4.

[原题](dm-7-2.md#b223)

<a id="b20"></a>

<strong>14.</strong> The basis step n = 1 is the trivial statement that p(E<sub>1</sub>) ≥ p(E<sub>1</sub>), and the case n = 2 was done in Exercise 13. Assume the inductive hypothesis:

[原题](dm-7-2.md#b225)

<a id="b21"></a>

p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub>) ≥ p(E<sub>1</sub>) + p(E<sub>2</sub>) + · · · + p(E<sub>n</sub>) − (n − 1)

<a id="b22"></a>

Now let E = E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub> and let F = E<sub>n+1</sub>, and apply Exercise 13. We obtain

<a id="b23"></a>

p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub> ∩ E<sub>n+1</sub>) ≥ p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub>) + p(E<sub>n+1</sub>) − 1 .

<a id="b24"></a>

Substituting from the inductive hypothesis we have

<a id="b25"></a>

p(E<sub>1</sub> ∩ E<sub>2</sub> ∩ · · · ∩ E<sub>n</sub> ∩ E<sub>n+1</sub>) ≥ p(E<sub>1</sub>) + p(E<sub>2</sub>) + · · · + p(E<sub>n</sub>) − (n − 1) + p(E<sub>n+1</sub>) − 1<br>= p(E<sub>1</sub>) + p(E<sub>2</sub>) + · · · + p(E<sub>n</sub>) + p(E<sub>n+1</sub>) − ((n + 1) − 1) ,

<a id="b26"></a>

as desired.

<a id="b27"></a>

<strong>16.</strong> By definition, to say that E̅ and $\overline F$ are independent is to say that $p(\overline E\cap \overline F)=p(\overline E)\cdot p(\overline F)$. By De Morgan’s Law, $\overline E\cap \overline F=\overline{E\cup F}$. Therefore

[原题](dm-7-2.md#b229)

<a id="b28"></a>

$$
\begin{aligned}p(\overline E\cap\overline F)&=p(\overline{E\cup F})=1-p(E\cup F)\\&=1-(p(E)+p(F)-p(E\cap F))\\&=1-p(E)-p(F)+p(E\cap F)\\&=1-p(E)-p(F)+p(E)\cdot p(F)\\&=(1-p(E))\cdot(1-p(F))=p(\overline E)\cdot p(\overline F).\end{aligned}
$$

<a id="b29"></a>

(We used the two facts presented in the subsection on combinations of events.)

<a id="b30"></a>

<strong>18.</strong> As instructed, we assume that births are independent and the probability of a birth in each day is 1/7. (This is not exactly true; for example, doctors tend to schedule C-sections on weekdays.)

[原题](dm-7-2.md#b232)

<a id="b31"></a>

<strong>a)</strong> The probability that the second person has the same birth day-of-the-week as the first person (whatever that was) is 1/7.

<a id="b32"></a>

<strong>b)</strong> We proceed as in Example 13. The probability that all the birth days-of-the-week are different is

<a id="b33"></a>

$$
p_n=\frac67\cdot\frac57\cdot\ldots\cdot\frac{8-n}7
$$

<a id="b34"></a>

since each person after the first must have a different birth day-of-the-week from all the previous people in the group. Note that if n ≥ 8, then p<sub>n</sub> = 0 since the seventh fraction is 0 (this also follows from the pigeonhole principle). The probability that at least two are born on the same day of the week is therefore 1 − p<sub>n</sub>.

<a id="b35"></a>

<strong>c)</strong> We compute 1−p<sub>n</sub> for n = 2, 3, . . . and find that the first time this exceeds 1/2 is when n = 4, so that is our answer. With four people, the probability that at least two will share a birth day-of-the-week is 223/343, or about 65%.

<a id="b36"></a>

<strong>20.</strong> If n people are chosen at random (and we assume 366 equally likely and independent birthdays, as instructed), then the probability that none of them has a birthday today is (365/366)<sup>n</sup>. The question asks for the smallest n such that this quantity is less than 1/2. We can determine this by trial and error, or we can solve the equation (365/366)<sup>n</sup> = 1/2 using logarithms. In either case, we find that for n ≤ 253, (365/366)<sup>n</sup> &gt; 1/2, but (365/366)<sup>254</sup> ≈ .4991. Therefore the answer is 254.

[原题](dm-7-2.md#b238)

<a id="b37"></a>

<strong>22. a)</strong> Given that we are no longer close to the year 1900, which was not a leap year, let us assume that February 29 occurs one time every four years, and that every other date occurs four times every four years. A cycle of four years contains 4 · 365 + 1 = 1461 days. Therefore the probability that a randomly chosen day is February 29 is 1/1461, and the probability that a randomly chosen day is any of the other 365 dates is each 4/1461.

[原题](dm-7-2.md#b240)

<a id="b38"></a>

<strong>b)</strong> We need to compute the probability that in a group of n people, all of them have different birthdays. Rather than compute probabilities at each stage, let us count the number of ways to choose birthdays from the four-year cycle so that all n people have distinct birthdays. There are two cases to consider, depending on whether the group contains a person born on February 29. Let us suppose that there is such a leap-day person; there are n ways to specify which person he is to be. Then there are 1460 days on which the second person can be born so as not to have the same birthday; then there are 1456 days on which the third person can be born so as not to have the same birthday as either of the first two, as so on, until there are 1468 − 4n days on which the n<sup>th</sup> person can be born so as not to have the same birthday as any of the others. This gives a total of

<a id="b39"></a>

n · 1460 · 1456 · · · (1468 − 4n)

<a id="b40"></a>

ways in all. The other case is that in which there is no leap-day birthday. Then there are 1460 possible birthdays for the first person, 1456 for the second, and so on, down to 1464 − 4n for the n<sup>th</sup>. Thus the total number of ways to choose birthdays without including February 29 is

<a id="b41"></a>

1460 · 1456 · · · (1464 − 4n) .

<a id="b42"></a>

The sum of these two numbers is the numerator of the fraction giving the probability that all the birthdays are distinct. The denominator is 1461<sup>n</sup>, since each person can have any birthday within the four-year cycle. Putting this all together, we see that the probability that there are at least two people with the same birthday is

<a id="b43"></a>

$$
1-\frac{n\cdot1460\cdot1456\cdots(1468-4n)+1460\cdot1456\cdots(1464-4n)}{1461^n}.
$$

<a id="b44"></a>

<strong>24.</strong> There are 16 equally likely outcomes of flipping a fair coin five times in which the first flip comes up tails (each of the other flips can be either heads or tails). Of these only one will result in four heads appearing, namely THHHH. Therefore the answer is 1/16.

[原题](dm-7-2.md#b244)

<a id="b45"></a>

<strong>26.</strong> Intuitively the answer should be yes, because the parity of the number of 1’s is a fifty-fifty proposition totally determined by any one of the flips (for example, the last flip). What happened on the other flips is really rather irrelevant. Let us be more rigorous, though. There are 8 bit strings of length 3, and 4 of them contain an odd number of 1’s (namely 001, 010, 100, and 111). Therefore p(E) = 4/8 = 1/2. Since 4 bit strings of length 3 start with a 1 (namely 100, 101, 110, and 111), we see that p(F) = 4/8 = 1/2 as well. Furthermore, since there are 2 strings that start with a 1 and contain an odd number of 1’s (namely 100 and 111), we see that p(E ∩ F) = 2/8 = 1/4. Then since p(E) · p(F) = (1/2) · (1/2) = 1/4 = p(E ∩ F), we conclude from the definition that E and F are independent.

[原题](dm-7-2.md#b246)

<a id="b46"></a>

<strong>28.</strong> These questions are applications of the binomial distribution. Following the lead of King Henry VIII, we call having a boy success. Then p = 0.51 and n = 5 for this problem.

[原题](dm-7-2.md#b251)

<a id="b47"></a>

<strong>a)</strong> We are asked for the probability that k = 3. By Theorem 2 the answer is C(5, 3)0.51<sup>3</sup>0.49<sup>2</sup> ≈ 0.32.

<a id="b48"></a>

<strong>b)</strong> There will be at least one boy if there are not all girls. The probability of all girls is 0.49<sup>5</sup>, so the answer is 1 − 0.49<sup>5</sup> ≈ 0.972.

<a id="b49"></a>

<strong>c)</strong> This is just like part (b): The probability of all boys is 0.51<sup>5</sup>, so the answer is 1 − 0.51<sup>5</sup> ≈ 0.965.

<a id="b50"></a>

<strong>d)</strong> There are two ways this can happen. The answer is clearly 0.51<sup>5</sup> + 0.49<sup>5</sup> ≈ 0.063.

<a id="b51"></a>

<strong>30. a)</strong> The probability that all bits are a 1 is (1/2)<sup>10</sup> = 1/1024. This is what is being asked for.

[原题](dm-7-2.md#b257)

<a id="b52"></a>

<strong>b)</strong> This is the same as part (a), except that the probability of a 1 bit is 0.6 rather than 1/2. Thus the answer is 0.6<sup>10</sup> ≈ 0.0060.

<a id="b53"></a>

<strong>c)</strong> We need to multiply the probabilities of each bit being a 1, so the answer is

<a id="b54"></a>

$$
\frac12\cdot\frac1{2^2}\cdots\frac1{2^{10}}=\frac1{2^{1+2+\cdots+10}}=\frac1{2^{55}}\approx2.8\times10^{-17}.
$$

<a id="b55"></a>

Note that this is essentially 0.

<a id="b56"></a>

<strong>32.</strong> Let E be the event that the bit string begins with a 1, and let F be the event that it ends with 00. In each case we need to calculate the probability p(E ∪ F), which is the same as p(E) + p(F) − p(E) · p(F). (The fact that p(E ∩ F) = p(E) · p(F) follows from the obvious independence of E and F.) So for each part we will compute p(E) and p(F) and then plug into this formula.

[原题](dm-7-2.md#b265)

<a id="b57"></a>

<strong>a)</strong> We have p(E) = 1/2 and p(F) = (1/2) · (1/2) = 1/4. Therefore the answer is

<a id="b58"></a>

$$
\frac12+\frac14-\frac12\cdot\frac14=\frac58.
$$

<a id="b59"></a>

<strong>b)</strong> We have p(E) = 0.6 and p(F) = (0.4) · (0.4) = 0.16. Therefore the answer is

<a id="b60"></a>

0.6 + 0.16 − 0.6 · 0.16 = 0.664 .

<a id="b61"></a>

<strong>c)</strong> We have p(E) = 1/2 and

<a id="b62"></a>

$$
p(F)=\left(1-\frac1{2^9}\right)\cdot\left(1-\frac1{2^{10}}\right)=1-\frac1{2^9}-\frac1{2^{10}}+\frac1{2^{19}}.
$$

<a id="b63"></a>

Therefore the answer is

<a id="b64"></a>

<math style="padding-block:.18em"><mfrac><mn>1</mn><mrow><mn>2</mn></mrow></mfrac><mo lspace=".1em" rspace=".1em">+</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mn>9</mn></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>10</mn></mrow></msup></mrow></mfrac><mo lspace=".1em" rspace=".1em">+</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>19</mn></mrow></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><mn>2</mn></mrow></mfrac><mo lspace=".1em" rspace=".1em">·</mo><mo stretchy="false">(</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mn>9</mn></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>10</mn></mrow></msup></mrow></mfrac><mo lspace=".1em" rspace=".1em">+</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>19</mn></mrow></msup></mrow></mfrac><mo stretchy="false">)</mo></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">=</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mn>9</mn></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">+</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>11</mn></mrow></msup></mrow></mfrac><mo lspace=".1em" rspace=".1em">+</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>19</mn></mrow></msup></mrow></mfrac></math> <math style="padding-block:.18em"><mo lspace=".1em" rspace=".1em">−</mo><mfrac><mn>1</mn><mrow><msup><mn>2</mn><mrow><mn>20</mn></mrow></msup></mrow></mfrac><mo>.</mo></math>

<a id="b65"></a>

<strong>34.</strong> We need to use the binomial distribution, which tells us that the probability of k successes is

[原题](dm-7-2.md#b267)

<a id="b66"></a>

b(k; n, p) = C(n, k)p<sup>k</sup>(1 − p)<sup>n−k</sup> .

<a id="b67"></a>

<strong>a)</strong> Here k = 0, since we want all the trials to result in failure. Plugging in and computing, we have b(0; n, p) = 1 · p<sup>0</sup> · (1 − p)<sup>n</sup> = (1 − p)<sup>n</sup>.

<a id="b68"></a>

<strong>b)</strong> There is at least one success if and only if it is not the case that there are no successes. Thus we obtain the answer by subtracting the probability in part (a) from 1, namely 1 − (1 − p)<sup>n</sup>.

<a id="b69"></a>

<strong>c)</strong> There are two ways in which there can be at most one success: no successes or one success. We already computed that the probability of no successes is (1−p)<sup>n</sup>. Plugging in k = 1, we compute that the probability of exactly one success is b(1; n, p) = n · p<sup>1</sup> · (1 − p)<sup>n−1</sup>. Therefore the answer is (1 − p)<sup>n</sup> + np(1 − p)<sup>n−1</sup>. This formula only makes sense if n &gt; 0, of course; if n = 0, then the answer is clearly 1.

<a id="b70"></a>

<strong>d)</strong> Since this event is just that the event in part (c) does not happen, the answer is 1−\[(1−p)<sup>n</sup> + np(1−p)<sup>n−1</sup>\]. Again, this is for n &gt; 0; the probability is clearly 0 if n = 0.

<a id="b71"></a>

<strong>36.</strong> The basis case here can be taken to be n = 2, in which case we have p(E<sub>1</sub> ∪ E<sub>2</sub>) = p(E<sub>1</sub>) + p(E<sub>2</sub>). The left-hand side is the sum of p(x) for all x ∈ E<sub>1</sub> ∪ E<sub>2</sub>. Since E<sub>1</sub> and E<sub>2</sub> are disjoint, this is the sum of p(x) for all x ∈ E<sub>1</sub> added to the sum of p(x) for all x ∈ E<sub>2</sub>, which is the right-hand side. Assume the strong inductive hypothesis that the statement is true for n ≤ k, and consider the statement for n = k + 1, namely $p\bigl(\bigcup _{i=1}^{k+1}E_i\bigr)=\sum _{i=1}^{k+1}p(E_i)$. Let $F=\Bigl(\bigcup _{i=1}^k E_i\Bigr)$. Then we can rewrite the left-hand side as p(F ∪E<sub>k+1</sub>). By the inductive hypothesis for n = 2 (since F ∩ E<sub>k+1</sub> = ∅) this equals p(F) + p(E<sub>k+1</sub>). Then by the inductive hypothesis for n = k (since the E<sub>i</sub>’s are pairwise disjoint), this equals $\sum _{i=1}^k p(E_i)+p(E_{k+1})=\sum _{i=1}^{k+1}p(E_i)$, as desired.

[原题](dm-7-2.md#b277)

<a id="b72"></a>

<strong>38. a)</strong> We assume that the observer was instructed ahead of time to tell us whether or not at least one die came up 6 and to provide no more information than that. If we do not make such an assumption, then the following analysis would not be valid. We use the notation (i, j) to represent that the first die came up i and the second die came up j. Note that there are 36 equally likely outcomes.

[原题](dm-7-2.md#b279)

<a id="b73"></a>

Let S be the event that at least one die came up 6, and let T be the event that sum of the dice is 7. We want p(T | S). By Definition 3, this equals p(S ∩ T)/p(S). The outcomes in S ∩ T are (1, 6) and (6, 1), so p(S ∩ T) = 2/36. There are 5<sup>2</sup> = 25 outcomes in S̅ (five ways to choose what happened on each die), so p(S) = (36 − 25)/36 = 11/36. Therefore the answer is (2/36)/(11/36) = 2/11.

<a id="b74"></a>

<strong>b)</strong> The analysis is exactly the same as in part (a), so the answer is again 2/11.

<a id="b75"></a>

<strong>40.</strong> We assume that n is much greater than k, since otherwise, we could simply compare each element with its successor in the list and know for sure whether or not the list is sorted. We choose two distinct random integers i and j from 1 to n, and we compare the i<sup>th</sup> and j<sup>th</sup> elements of the given list; if they are in correct order relative to each other, then we answer “unknown” at this step and proceed. If not, then we answer “true” (i.e., the list is not sorted) and halt. We repeat this for k steps (or until we have found elements out of order), choosing new random indices each time. If we have not found any elements out of order after k steps, we halt and answer “false” (i.e., the original list is probably sorted). Since in a random list the probability that two randomly chosen elements are in correct order relative to each other is 1/2, the probability that we wrongly answer “false” will be about 1/2<sup>k</sup> if the list is a random permutation. If k is large, this will be very small; for example, if k = 100, then this will be less than one chance in 10<sup>30</sup>.

[原题](dm-7-2.md#b288)
