# 7.1 An Introduction to Discrete Probability

原版第 1–3 页 · [中文](../zh/dm-sup-7-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> The probability is 1/6 ≈ 0.17, since there are six equally likely outcomes.

[原题](dm-7-1.md#b78)

<a id="b1"></a>

<strong>4.</strong> Since April has 30 days, the answer is 30/366 = 5/61 ≈ 0.082.

[原题](dm-7-1.md#b80)

<a id="b2"></a>

<strong>6.</strong> There are 16 cards that qualify as being an ace or a heart, so the answer is 16/52 = 4/13 ≈ 0.31. We could also compute this from Theorem 2 as 4/52 + 13/52 − 1/52.

[原题](dm-7-1.md#b82)

<a id="b3"></a>

<strong>8.</strong> We saw in [Example 11](dm-6-3.md#b57) of [Section 6.3](dm-6-3.md) that there are C(52, 5) possible poker hands, and we assume by symmetry that they are all equally likely. In order to solve this problem, we need to compute the number of poker hands that contain the ace of hearts. There is no choice about choosing the ace of hearts. To form the rest of the hand, we need to choose 4 cards from the 51 remaining cards, so there are C(51, 4) hands containing the ace of hearts. Therefore the answer to the question is the ratio

[原题](dm-7-1.md#b84)

<a id="b4"></a>

$$
\frac{C(51,4)}{C(52,5)}=\frac5{52}\approx9.6\%.
$$

<a id="b5"></a>

<strong>10.</strong> This is similar to Exercise 8. We need to compute the number of poker hands that contain the two of diamonds and the three of spades. There is no choice about choosing these two cards. To form the rest of the hand, we need to choose 3 cards from the 50 remaining cards, so there are C(50, 3) hands containing these two specific cards. Therefore the answer to the question is the ratio

[原题](dm-7-1.md#b86)

<a id="b6"></a>

$$
\frac{C(50,3)}{C(52,5)}=\frac5{663}\approx0.0075.
$$

<a id="b7"></a>

<strong>12.</strong> There are 4 ways to specify the ace. Once the ace is chosen for the hand, there are C(48, 4) ways to choose nonaces for the remaining four cards. Therefore there are 4C(48, 4) hands with exactly one ace. Since there are C(52, 5) equally likely hands, the answer is the ratio

[原题](dm-7-1.md#b88)

<a id="b8"></a>

$$
\frac{4C(48,4)}{C(52,5)}\approx0.30.
$$

<a id="b9"></a>

<strong>14.</strong> We saw in [Example 11](dm-6-3.md#b57) of [Section 6.3](dm-6-3.md) that there are C(52, 5) = 2,598,960 different hands, and we assume by symmetry that they are all equally likely. We need to count the number of hands that have 5 different kinds (ranks). There are C(13, 5) ways to choose the kinds. For each card, there are then 4 ways to choose the suit. Therefore there are C(13, 5) · 4<sup>5</sup> = 1,317,888 ways to choose the hand. Thus the probability is 1317888/2598960 = 2112/4165 ≈ 0.51.

[原题](dm-7-1.md#b90)

<a id="b10"></a>

<strong>16.</strong> Of the C(52, 5) = 2,598,960 hands, 4 · C(13, 5) = 5148 are flushes, since we can specify a flush by choosing a suit and then choosing 5 cards from that suit. Therefore the answer is 5148/2598960 = 33/16660 ≈ 0.0020.

[原题](dm-7-1.md#b92)

<a id="b11"></a>

<strong>18.</strong> There are clearly only 10 · 4 = 40 straight flushes, since all we get to specify for a straight flush is the starting (lowest) kind in the straight (anything from ace up to ten) and the suit. Therefore the answer is 40/C(52, 5) = 40/2598960 = 1/64974.

[原题](dm-7-1.md#b94)

<a id="b12"></a>

<strong>20.</strong> There are 4 royal flushes, one in each suit. Therefore the answer is 4/C(52, 5) = 4/2598960 = 1/649740.

[原题](dm-7-1.md#b96)

<a id="b13"></a>

<strong>22.</strong> There are ⌊100/3⌋ = 33 multiples of 3 among the integers from 1 to 100 (inclusive), so the answer is 33/100 = 0.33.

[原题](dm-7-1.md#b98)

<a id="b14"></a>

<strong>24.</strong> In each case, if the numbers are chosen from the integers from 1 to n, then there are C(n, 6) possible entries, only one of which is the winning one, so the answer is 1/C(n, 6).

[原题](dm-7-1.md#b100)

<a id="b15"></a>

<strong>a)</strong>

$$
\frac{1}{C(30, 6)} = \frac{1}{593775} \approx 1.7 \times 10^{-6}
$$

<strong>b)</strong>

$$
\frac{1}{C(36, 6)} = \frac{1}{1947792} \approx 5.1 \times 10^{-7}
$$

<a id="b16"></a>

<strong>c)</strong>

$$
\frac{1}{C(42, 6)} = \frac{1}{5245786} \approx 1.9 \times 10^{-7}
$$

<strong>d)</strong>

$$
\frac{1}{C(48, 6)} = \frac{1}{12271512} \approx 8.1 \times 10^{-8}
$$

<a id="b17"></a>

<strong>26.</strong> In each case, if the numbers are chosen from the integers from 1 to n, then there are C(n, 6) possible entries. If we wish to avoid all the winning numbers, then we must make our choice from the n − 6 nonwinning numbers, and this can be done in C(n − 6, 6) ways. Therefore, since the winning numbers are picked at random, the probability is C(n − 6, 6)/C(n, 6).

[原题](dm-7-1.md#b110)

<a id="b18"></a>

<strong>a)</strong>

$$
\frac{C(34, 6)}{C(40, 6)} = \frac{1344904}{3838380} \approx 0.35
$$

<strong>b)</strong>

$$
\frac{C(42, 6)}{C(48, 6)} = \frac{5245786}{12271512} \approx 0.43
$$

<a id="b19"></a>

<strong>c)</strong>

$$
\frac{C(50, 6)}{C(56, 6)} = \frac{15890700}{32468436} \approx 0.49
$$

<strong>d)</strong>

$$
\frac{C(58, 6)}{C(64, 6)} = \frac{40475358}{74974368} \approx 0.54
$$

<a id="b20"></a>

<strong>28.</strong> We need to find the number of ways for the computer to select its 11 numbers, and we need to find the number of ways for it to select its 11 numbers so as to contain the 7 numbers that we chose. For the former, the number is clearly C(80, 11). For the latter, the computer must select four more numbers besides the ones we chose, from the 80 − 7 = 73 other numbers, so there are C(73, 4) ways to do this. Therefore the probability that we win is the ratio C(73, 4)/C(80, 11), which works out to 3/28879240, or about one chance in ten million (1.04 × 10<sup>−7</sup>). The same answer can be obtained by counting things in the other direction: the number of ways for us to choose 7 of the computer’s predestined 11 numbers divided by the number of ways for us to pick 7 numbers. This gives C(11, 7)/C(80, 7), which has the same value as before.

[原题](dm-7-1.md#b120)

<a id="b21"></a>

<strong>30.</strong> In order to specify a winning ticket, we must choose five of the six numbers to match (C(6, 5) = 6 ways to do so) and one number from among the remaining 34 numbers not to match (C(34, 1) = 34 ways to do so). Therefore there are 6·34 = 204 winning tickets. Since there are C(40, 6) = 3,838,380 tickets in all, the answer is 204/3838380 = 17/319865 ≈ 5.3 × 10<sup>−5</sup>, or about 1 chance in 19,000.

[原题](dm-7-1.md#b122)

<a id="b22"></a>

<strong>32.</strong> The number of ways for the drawing to turn out is 100 · 99 · 98. The number of ways of ways for the drawing to cause Kumar, Janice, and Pedro each to win a prize is 3 · 2 · 1 (three ways for one of these to be picked to win first prize, two ways for one of the others to win second prize, one way for the third to win third prize). Therefore the probability we seek is (3 · 2 · 1)/(100 · 99 · 98) = 1/161700.

[原题](dm-7-1.md#b124)

<a id="b23"></a>

<strong>34. a)</strong> There are 50 · 49 · 48 · 47 equally likely outcomes of the drawings. In only one of these do Bo, Colleen, Jeff, and Rohini win the first, second, third, and fourth prizes, respectively. Therefore the probability is 1/(50 · 49 · 48 · 47) = 1/5527200.

[原题](dm-7-1.md#b128)

<a id="b24"></a>

<strong>b)</strong> There are 50 · 50 · 50 · 50 equally likely outcomes of the drawings. In only one of these do Bo, Colleen, Jeff, and Rohini win the first, second, third, and fourth prizes, respectively. Therefore the probability is 1/50<sup>4</sup> = 1/6250000.

<a id="b25"></a>

<strong>36.</strong> Reasoning as in Example 2, we see that there are 5 ways to get a total of 8 when two dice are rolled: (6, 2), (5, 3), (4, 4), (3, 5), and (2, 6). There are 6<sup>2</sup> = 36 equally likely possible outcomes of the roll of two dice, so the probability of getting a total of 8 when two dice are rolled is 5/36 ≈ 0.139. For three dice, there are 6<sup>3</sup> = 216 equally likely possible outcomes, which we can represent as ordered triples (a, b, c). We need to enumerate the possibilities that give a total of 8. This is done in a more systematic way in [Section 6.5](dm-6-5.md), but we will do it here by brute force. The first die could turn out to be a 6, giving rise to the 1 triple (6, 1, 1). The first die could be a 5, giving rise to the 2 triples (5, 2, 1), and (5, 1, 2). Continuing in this way, we see that there are 3 triples giving a total of 8 when the first die shows a 4, 4 triples when it shows a 3, 5 triples when it shows a 2, and 6 triples when it shows a 1 (namely (1, 6, 1), (1, 5, 2), (1, 4, 3), (1, 3, 4), (1, 2, 5), and (1, 1, 6)). Therefore there are 1 + 2 + 3 + 4 + 5 + 6 = 21 possible outcomes giving a total of 8. This tells us that the probability of rolling a 8 when three dice are thrown is 21/216 ≈ 0.097, smaller than the corresponding value for two dice. Thus rolling a total of 8 is more likely when using two dice than when using three.

[原题](dm-7-1.md#b137)

<a id="b26"></a>

<strong>38.</strong> There are C(70, 5)·25 = 302,575,350 ways to choose five of the numbers between 1 and 70 and a sixth number between 1 and 25, so this is the size of the sample space.

[原题](dm-7-1.md#b139)

<a id="b27"></a>

<strong>a)</strong> There is only one way to win the jackpot, so the probability is 1/302,575,350 ≈ 3.3 × 10<sup>−9</sup>.

<a id="b28"></a>

<strong>b)</strong> There are 24 ways to match the first five numbers but not the sixth, so the probability is 24/302,575,350 = 4/50,429,225 ≈ 7.9 × 10<sup>−8</sup>.

<a id="b29"></a>

<strong>c)</strong> To count the number of ways to match four of the first five numbers, we first select four of the numbers to match, then we pick one of the 65 non-winning numbers and then one of the 24 non-winning sixth numbers, giving C(5, 4) · 65 · 24 = 7800, and the probability is 7800/302,575,350 = 52/2,017,169 ≈ 0.000026.

<a id="b30"></a>

<strong>d)</strong> The number of ways to match three of the first five numbers but not match the sixth is C(5, 3)·C(65, 2)·24 = 499,200 and the number of ways to match two of the first five and the sixth is C(5, 2) · C(65, 3) · 1 = 436,800. These are disjoint, so the probability of winning $10 is 936,000/302,575,350 = 6240/2,017,169 ≈ 0.0031.

<a id="b31"></a>

<strong>40.</strong> The size of the sample space is C(69, 5) · 26 = 292,201,338.

[原题](dm-7-1.md#b149)

<a id="b32"></a>

<strong>a)</strong> There is only one way to win the jackpot, so the probability is 1/292,201,338 ≈ 3.4 × 10<sup>−9</sup>.

<a id="b33"></a>

<strong>b)</strong> To match the first five numbers but not the sixth, the sixth number must be one of the other 25 possibilities and the probability is 25/292,201,338 ≈ 8.6 × 10<sup>−8</sup>.

<a id="b34"></a>

<strong>c)</strong> There are C(5, 3) · C(64, 2) = 20,160 ways to match three of the first five numbers and the sixth. There are C(5, 4) · 64 · 25 = 8000 ways to match four of the first five numbers but not the sixth. So the probability is 28,160/292,201,338 = 1280/13,281,879 ≈ 0.000096.

<a id="b35"></a>

<strong>d)</strong> There are C(5, 1) · C(64, 4) · 1 = 3,176,880 ways to match one of the first five numbers and the sixth and C(5, 0)·C(64, 5)·1 = 7,624,512 ways to match none of the first five numbers and the sixth. So the probability is 10,801,392/292,201,338 = 105,896/2,864,719 ≈ 0.037.

<a id="b36"></a>

<strong>42. a)</strong> Intuitively, these should be independent, since the first event seems to have no influence on the second. In fact we can compute as follows. First p(E<sub>1</sub>) = 1/2 and p(E<sub>2</sub>) = 1/2 by the symmetry of coin tossing. Furthermore, E<sub>1</sub>∩E<sub>2</sub> is the event that the first two coins come up tails and heads, respectively. Since there are four equally likely outcomes for the first two coins (HH , HT , TH, and TT ), p(E<sub>1</sub> ∩ E<sub>2</sub>) = 1/4. Therefore p(E<sub>1</sub> ∩ E<sub>2</sub>) = 1/4 = (1/2) · (1/2) = p(E<sub>1</sub>)p(E<sub>2</sub>), so the events are indeed independent.

[原题](dm-7-1.md#b159)

<a id="b37"></a>

<strong>b)</strong> Again p(E<sub>1</sub>) = 1/2. For E<sub>2</sub>, note that there are 8 equally likely outcomes for the three coins, and in 2 of these cases E<sub>2</sub> occurs (namely HHT and THH ); therefore p(E<sub>2</sub>) = 2/8 = 1/4. Thus p(E<sub>1</sub>)p(E<sub>2</sub>) = (1/2) · (1/4) = 1/8. Now E<sub>1</sub> ∩ E<sub>2</sub> is the event that the first coin comes up tails, and two but not three heads come up in a row. This occurs precisely when the outcome is THH, so the probability is 1/8. This is the same as p(E<sub>1</sub>)p(E<sub>2</sub>), so the events are independent.

<a id="b38"></a>

<strong>c)</strong> As in part (b), p(E<sub>1</sub>) = 1/2 and p(E<sub>2</sub>) = 1/4. This time p(E<sub>1</sub> ∩ E<sub>2</sub>) = 0, since there is no way to get two heads in a row if the second coin comes up tails. Since p(E<sub>1</sub>)p(E<sub>2</sub>) ≠ p(E<sub>1</sub> ∩ E<sub>2</sub>), the events are not independent.

<a id="b39"></a>

<strong>44.</strong> You had a 1/4 chance of winning with your original selection. Just as in the original problem, the host’s action did not change this, since he would act the same way regardless of whether your selection was a winner or a loser. Therefore you have a 1/4 chance of winning if you do not change. This implies that there is a 3/4 chance of the prize’s being behind one of the other doors. Since there are two such doors and by symmetry the probabilities for each of them must be the same, your chance of winning after switching is half of 3/4, or 3/8.

[原题](dm-7-1.md#b164)
