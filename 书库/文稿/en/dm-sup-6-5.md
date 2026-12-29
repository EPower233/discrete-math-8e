# 6.5 Generalized Permutations and Combinations

原版第 16–20 页 · [中文](../zh/dm-sup-6-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> There are 5 choices each of 5 times, so the answer is 5<sup>5</sup> = 3125.

[原题](dm-6-5.md#b119)

<a id="b1"></a>

<strong>4.</strong> There are 6 choices each of 7 times, so the answer is 6<sup>7</sup> = 279,936.

[原题](dm-6-5.md#b121)

<a id="b2"></a>

<strong>6.</strong> By Theorem 2 the answer is C(3 + 5 − 1, 5) = C(7, 5) = C(7, 2) = 21.

[原题](dm-6-5.md#b123)

<a id="b3"></a>

<strong>8.</strong> By Theorem 2 the answer is C(21 + 12 − 1, 12) = C(32, 12) = 225,792,840.

[原题](dm-6-5.md#b125)

<a id="b4"></a>

<strong>10. a)</strong>

$$
C(6 + 12 - 1, 12) = C(17, 12) = 6188
$$

<strong>b)</strong>

$$
C(6 + 36 - 1, 36) = C(41, 36) = 749, 398
$$

[原题](dm-6-5.md#b132)

<a id="b5"></a>

<strong>c)</strong> If we first pick the two of each kind, then we have picked 2·6 = 12 croissants. This leaves one dozen left to pick without restriction, so the answer is the same as in part (a), namely C(6 + 12−1, 12) = C(17, 12) = 6188.

<a id="b6"></a>

<strong>d)</strong> We first compute the number of ways to violate the restriction, by choosing at least three broccoli croissants. This can be done in C(6 + 21 − 1, 21) = C(26, 21) = 65780 ways, since once we have picked the three broccoli croissants there are 21 left to pick without restriction. Since there are C(6 + 24−1, 24) = C(29, 24) = 118755 ways to pick 24 croissants without any restriction, there must be 118755 − 65780 = 52,975 ways to choose two dozen croissants with no more than two broccoli.

<a id="b7"></a>

<strong>e)</strong> Eight croissants are specified, so this problem is the same as choosing 24 − 8 = 16 croissants without restriction, which can be done in C(6 + 16 − 1, 16) = C(21, 16) = 20,349 ways.

<a id="b8"></a>

<strong>f)</strong> First let us include all the lower bound restrictions. If we choose the required 9 croissants, then there are 24 − 9 = 15 left to choose, and if there were no restriction on the broccoli croissants then there would be C(6 + 15−1, 15) = C(20, 15) = 15504 ways to make the selections. If in addition we were to violate the broccoli restriction by choosing at least four broccoli croissants, there would be C(6 + 11 − 1, 11) = C(16, 11) = 4368 choices. So the number of ways to make the selection without violating the restriction is 15504−4368 = 11,136.

<a id="b9"></a>

<strong>12.</strong> There are 5 things to choose from, repetitions allowed, and we want to choose 20 things, order not important. Therefore by Theorem 2 the answer is C(5 + 20 − 1, 20) = C(24, 20) = C(24, 4) = 10,626.

[原题](dm-6-5.md#b140)

<a id="b10"></a>

<strong>14.</strong> By Theorem 2 the answer is C(4 + 17 − 1, 17) = C(20, 17) = C(20, 3) = 1140.

[原题](dm-6-5.md#b142)

<a id="b11"></a>

<strong>16. a)</strong> We require each x<sub>i</sub> ≥ 2. This uses up 12 of the 29 total required, so the problem is the same as finding the number of solutions to $x'_1+x'_2+x'_3+x'_4+x'_5+x'_6=17$ with each $x'_i$ a nonnegative integer. The number of solutions is therefore C(6 + 17 − 1, 17) = C(22, 17) = 26,334.

[原题](dm-6-5.md#b152)

<a id="b12"></a>

<strong>b)</strong> The restrictions use up 22 of the total, leaving a free total of 7. Therefore the answer is C(6 + 7 − 1, 7) = C(12, 7) = 792.

<a id="b13"></a>

<strong>c)</strong> The number of solutions without restriction is C(6 + 29 − 1, 29) = C(34, 29) = 278256. The number of solution violating the restriction by having x<sub>1</sub> ≥ 6 is C(6 + 23 − 1, 23) = C(28, 23) = 98280. Therefore the answer is 278256 − 98280 = 179,976.

<a id="b14"></a>

<strong>d)</strong> The number of solutions with x<sub>2</sub> ≥ 9 (as required) but without the restriction on x<sub>1</sub> is C(6 + 20 − 1, 20) = C(25, 20) = 53130. The number of solution violating the additional restriction by having x<sub>1</sub> ≥ 8 is C(6 + 12 − 1, 12) = C(17, 12) = 6188. Therefore the answer is 53130 − 6188 = 46,942.

<a id="b15"></a>

<strong>18.</strong> It follows directly from Theorem 3 that the answer is

[原题](dm-6-5.md#b160)

<a id="b16"></a>

$$
\frac{20!}{2!4!3!1!2!3!2!3!}\approx5.9\times10^{13}.
$$

<a id="b17"></a>

<strong>20.</strong> We introduce the nonnegative slack variable x<sub>4</sub>, and our problem becomes the same as the problem of counting the number of nonnegative integer solutions to x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> = 11. By Theorem 2 the answer is C(4 + 11 − 1, 11) = C(14, 11) = C(14, 3) = 364.

[原题](dm-6-5.md#b162)

<a id="b18"></a>

<strong>22.</strong> The goal is to select 5 of the 31 days of October so that there is at least one day between the selected days. To count this efficiently, we consider the lengths of the gaps between flights, that is, the numbers of consecutive days during October that the pilot does not fly. Let x<sub>0</sub> be the number of days in October before the pilot’s first flight, let x<sub>i</sub> for i = 1, 2, 3, 4 be the number of days between the pilot’s i th and (i + 1)st flights, and let x<sub>5</sub> be the number of days in October following the final flight of the month. Then x<sub>0</sub> + x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> + x<sub>5</sub> = 31 − 5. The condition that there must be at least one day between flights corresponds to the condition that x<sub>i</sub> ≥ 1 for i = 1, 2, 3, 4, or equivalently, that x<sub>i</sub> − 1 ≥ 0 for i = 1, 2, 3, 4. So we can write x<sub>0</sub> + (x<sub>1</sub> − 1) + (x<sub>2</sub> − 1) + (x<sub>3</sub> − 1) + (x<sub>4</sub> − 1) + x<sub>5</sub> = 22. This is solved by a selection of six nonnegative integers whose sum is 22, which, by Example 5, can be computed as C(6 + 22 − 1, 22) = 80,730.

[原题](dm-6-5.md#b170)

<a id="b19"></a>

<strong>24.</strong> If we think of the balls as doing the choosing, then this is asking for the number of ways to choose 12 bins from the six given bins, with repetition allowed. (The number of times each bin is chosen is the number of balls in that bin.) By Theorem 2 with n = 6 and r = 12, this choice can be made in C(6 + 12 − 1, 12) = C(17, 12) = 6188 ways.

[原题](dm-6-5.md#b172)

<a id="b20"></a>

<strong>26.</strong> We assume that this problem leaves us free to pick which boxes get which numbers of balls. There are several ways to count this. Here is one. Line up the 15 objects in a row (15! ways to do that), and line up the five boxes in a row (5! ways to do that). Now put the first object into the first box, the next two into the second box, the next three into the third box, and so on. This overcounts by a factor of 1! · 2! · 3! · 4! · 5!, since there are that many ways to swap objects in the permutation without affecting the result. Therefore the answer is 15! · 5!/(1! · 2! · 3! · 4! · 5!) = 4,540,536,000.

[原题](dm-6-5.md#b174)

<a id="b21"></a>

<strong>28.</strong> We can model this problem by letting x<sub>i</sub> be the i<sup>th</sup> digit of the number for i = 1, 2, 3, 4, 5, 6, and asking for the number of solutions to the equation x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> + x<sub>5</sub> + x<sub>6</sub> = 13, where each x<sub>i</sub> is between 0 and 8, inclusive, except that one of them equals 9. First, there are 6 ways to decide which of the digits is 9. Without loss of generality assume that x<sub>6</sub> = 9. Then the number of ways to choose the remaining digits is the number of nonnegative integer solutions to x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> + x<sub>5</sub> = 4 (note that the restriction that each x<sub>i</sub> ≤ 8 was moot, since the sum was only 4). By Theorem 2 there are C(5 + 4 − 1, 4) = C(8, 4) = 70 solutions. Therefore the answer is 6 · 70 = 420.

[原题](dm-6-5.md#b176)

<a id="b22"></a>

<strong>30.</strong> (Note that the roles of the letters n and r here are reversed from the usual roles, as, for example, in Theorem 2.) We can choose the required objects first, and there are q<sub>1</sub> + q<sub>2</sub> + · · · + q<sub>r</sub> of these. Then n−(q<sub>1</sub> + q<sub>2</sub> + · · · + q<sub>r</sub>) = n − q<sub>1</sub> − q<sub>2</sub> − · · · − q<sub>r</sub> objects remain to be chosen. There are still r types. Therefore by Theorem 2, the number of ways to make this choice is C(r + (n − q<sub>1</sub> − q<sub>2</sub> − · · · − q<sub>r</sub>) − 1, (n − q<sub>1</sub> − q<sub>2</sub> − · · · − q<sub>r</sub>)) = C(n + r − q<sub>1</sub> − q<sub>2</sub> − · · · − q<sub>r</sub> − 1, n − q<sub>1</sub> − q<sub>2</sub> − · · · − q<sub>r</sub>).

[原题](dm-6-5.md#b178)

<a id="b23"></a>

<strong>32.</strong> By Theorem 3 the answer is 11!/(4!4!2!) = 34,650.

[原题](dm-6-5.md#b180)

<a id="b24"></a>

<strong>34.</strong> We can treat the 3 consecutive A’s as one letter. Thus we have 6 letters, of which 2 are the same (the two R’s), so by Theorem 3 the answer is 6!/2! = 360.

[原题](dm-6-5.md#b182)

<a id="b25"></a>

<strong>36.</strong> We need to calculate separately, using Theorem 3, the number of strings of length 5, 6, and 7. There are 7!/(3!3!1!) = 140 strings of length 7. For strings of length 6, we can omit the R and form 6!/(3!3!) = 20 string; omit an E and form 6!/(3!2!1!) = 60 strings, or omit an S and also form 60 strings. This gives a total of 140 strings of length 6. For strings of length 5, we can omit two E’s or two S’s, each giving 5!/(3!1!1!) = 20 strings; we can omit one E and one S (5!/(2!2!1!) = 30 strings); or we can omit the R and either an E or an S (5!/(3!2!) = 10 strings each). This gives a total of 90 strings of length 5, for a grand total of 370 strings of length 5 or greater.

[原题](dm-6-5.md#b184)

<a id="b26"></a>

<strong>38.</strong> We simply need to choose the 6 positions, out of the 14 available, to make 1’s. There are C(14, 6) = 3003 ways to do so.

[原题](dm-6-5.md#b186)

<a id="b27"></a>

<strong>40.</strong> We assume that the forty issues are distinguishable.

[原题](dm-6-5.md#b188)

<a id="b28"></a>

<strong>a)</strong> Theorem 4 says that the answer is 40!/10!<sup>4</sup> ≈ 4.7 × 10<sup>21</sup>.

<a id="b29"></a>

<strong>b)</strong> Each distribution into identical boxes gives rise to 4! = 24 distributions into labeled boxes, since once we have made the distribution into unlabeled boxes we can arbitrarily label the boxes. Therefore the answer is the same as the answer in part (a) divided by 24, namely (40!/10!<sup>4</sup>)/4! ≈ 2.0 × 10<sup>20</sup>.

<a id="b30"></a>

<strong>42.</strong> We can describe any such travel in a unique way by a sequence of 4 x’s, 3 y’s, 5 z’s, and 4 w’s. By Theorem 3, there are

[原题](dm-6-5.md#b192)

<a id="b31"></a>

$$
\frac{16!}{4!3!5!4!}=50{,}450{,}400
$$

<a id="b32"></a>

such sequences.

<a id="b33"></a>

<strong>44.</strong> Theorem 4 says that the answer is 52!/13!<sup>4</sup> ≈ 5.4 × 10<sup>28</sup>, since each player gets 13 cards.

[原题](dm-6-5.md#b194)

<a id="b34"></a>

<strong>46. a)</strong> All that matters is the number of books on each shelf, so the answer is the number of solutions to x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> + x<sub>4</sub> = 12, where x<sub>i</sub> is being viewed as the number of books on shelf i. The answer is therefore C(4 + 12 − 1, 12) = C(15, 12) = 455.

[原题](dm-6-5.md#b196)

<a id="b35"></a>

<strong>b)</strong> No generality is lost if we number the books b<sub>1</sub>, b<sub>2</sub>, . . . , b<sub>12</sub> and think of placing book b<sub>1</sub>, then placing b<sub>2</sub>, and so on. There are clearly 4 ways to place b<sub>1</sub>, since we can put it as the first book (for now) on any of the shelves. After b<sub>1</sub> is placed, there are 5 ways to place b<sub>2</sub>, since it can go to the right of b<sub>1</sub> or it can be the first book on any of the shelves. We continue in this way: there are 6 ways to place b<sub>3</sub> (to the right of b<sub>1</sub>, to the right of b<sub>2</sub>, or as the first book on any of the shelves), 7 ways to place b<sub>4</sub>, . . . , 15 ways to place b<sub>12</sub>. Therefore the answer is the product of these numbers 4 · 5 · · · 15 = 217,945,728,000.

<a id="b36"></a>

<strong>48.</strong> We follow the hint. There are 5 bars (chosen books), and therefore there are 6 places where the 7 stars (nonchosen books) can fit (before the first bar, between the first and second bars,..., after the fifth bar). Each of the second through fifth of these slots must have at least one star in it, so that adjacent books are not chosen. Once we have placed these 4 stars, there are 3 stars left to be placed in 6 slots. The number of ways to do this is therefore C(6 + 3 − 1, 3) = C(8, 3) = 56.

[原题](dm-6-5.md#b202)

<a id="b37"></a>

<strong>50.</strong> We can think of the n distinguishable objects to be distributed into boxes as numbered from 1 to n. Since such a distribution is completely determined by assigning a box number (from 1 to k) to each object, we can think of a distribution simply as a sequence of box numbers a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>, where a<sub>i</sub> is the box into which object i goes. Furthermore, since we want n<sub>i</sub> objects to go into box i, this sequence must contain n<sub>i</sub> copies of the number i (for each i from 1 to k). But this is precisely a permutation of n objects (namely, numbers) with n<sub>i</sub> indistinguishable objects of type i (namely, n<sub>i</sub> copies of the number i). Thus we have established the desired one-to-one correspondence. Since Theorem 3 tells us that there are n!/(n<sub>1</sub>!n<sub>2</sub>! · · · n<sub>k</sub>!) permutations, there must also be this many ways to do the distribution into boxes, and the proof of Theorem 4 is complete.

[原题](dm-6-5.md#b204)

<a id="b38"></a>

<strong>52.</strong> This is actually a problem about partitions of sets. Let us call the set of 5 objects {a, b, c, d, e}. We want to partition this set into three pairwise disjoint subsets (some possibly empty). We count in a fairly ad hoc way. First, we could put all five objects into one subset (i.e., all five objects go into one box, with the other two boxes empty). Second, we could put four of the objects into one subset and one into another, such as {a, b, c, d} together with {e}. There are 5 ways to do this, since each of the five objects can be the singleton. Third, we could put three of the objects into one set (box) and two into another; there are C(5, 2) = 10 ways to do this, since there are that many ways to choose which objects are to be the doubleton. Similarly, there are 10 ways to distribute the elements so that three go into one set and one each into the other two sets (for example, {a, b, c}, {d}, and {e}). Finally, we could put two items into one set, two into another, and one into the third (for example, {a, b}, {c, d}, and {e}). Here we need to choose the singleton (5 ways), and then we need to choose one of the 3 ways to separate the remaining four elements into pairs; this gives a total of 15 partitions. In all we have 41 different partitions.

[原题](dm-6-5.md#b209)

<a id="b39"></a>

This can also be solved by using the formulae given in the text in a discussion of Stirling numbers of the second kind (this follows Example 10):

<a id="b40"></a>

$$
\begin{gathered}S(5,1)=\frac{1}{1!}\left(\binom{1}{0}1^5\right)=\frac{1}{1!}(1)=1\\[5pt]S(5,2)=\frac{1}{2!}\left(\binom{2}{0}2^5-\binom{2}{1}1^5\right)=\frac{1}{2!}(32-2)=15\\[5pt]S(5,3)=\frac{1}{3!}\left(\binom{3}{0}3^5-\binom{3}{1}2^5+\binom{3}{2}1^5\right)=\frac{1}{3!}(243-96+3)=25\\[5pt]\sum_{j=1}^3S(5,j)=1+15+25=41\end{gathered}
$$

<a id="b41"></a>

<strong>54.</strong> This is similar to Exercise 50, with 3 replaced by 4. We compute this using the formulae:

[原题](dm-6-5.md#b211)

<a id="b42"></a>

$$
\begin{gathered}S(5,1)=\frac{1}{1!}\left(\binom{1}{0}1^5\right)=\frac{1}{1!}(1)=1\\[5pt]S(5,2)=\frac{1}{2!}\left(\binom{2}{0}2^5-\binom{2}{1}1^5\right)=\frac{1}{2!}(32-2)=15\\[5pt]S(5,3)=\frac{1}{3!}\left(\binom{3}{0}3^5-\binom{3}{1}2^5+\binom{3}{2}1^5\right)=\frac{1}{3!}(243-96+3)=25\\[5pt]S(5,4)=\frac{1}{4!}\left(\binom{4}{0}4^5-\binom{4}{1}3^5+\binom{4}{2}2^5-\binom{4}{3}1^5\right)=\frac{1}{4!}(1024-972+192-4)=10\\[5pt]\sum_{j=1}^4S(5,j)=1+15+25+10=51\end{gathered}
$$

<a id="b43"></a>

<strong>56.</strong> We are asked for the partitions of 5 into at most 3 parts; notice that we are not required to use all three boxes. We can easily list these partitions explicitly: 5 = 5, 5 = 4 + 1, 5 = 3 + 2, 5 = 3 + 1 + 1, and 5 = 2 + 2 + 1. Therefore the answer is 5.

[原题](dm-6-5.md#b213)

<a id="b44"></a>

<strong>58.</strong> This is similar to Exercise 57. Since each box has to contain at least one object, we might as well put one object into each box to begin with. This leaves us with just three more objects, and there are only three choices: we can put them all into the same box (so that the partition we end up with is 8 = 4 + 1 + 1 + 1 + 1), or we can put them into three different boxes (so that the partition we end up with is 8 = 2 + 2 + 2 + 1 + 1), or we can put two into one box and the last into another (so that the partition we end up with is 8 = 3 + 2 + 1 + 1 + 1). So the answer is 3.

[原题](dm-6-5.md#b215)

<a id="b45"></a>

<strong>60. a)</strong> This is a straightforward application of the product rule: There are 7 choices for the first ball, 6 choices for the second ball, and so on, for an answer of 7 · 6 · 5 · 4 · 3 = 2520.

[原题](dm-6-5.md#b217)

<a id="b46"></a>

<strong>b)</strong> Since each ball must be in a separate box and the boxes are unlabeled, there is only one way to do this.

<a id="b47"></a>

<strong>c)</strong> This is just a matter of choosing which five boxes to put balls into, so the answer is C(7, 5) = 21.

<a id="b48"></a>

<strong>d)</strong> As noted in part (b), there is only one way to do this.

<a id="b49"></a>

<strong>62.</strong> There are 31 other teams to play, and we can denote these with the symbols x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>31</sub>. We are asked for a list of 4 · 4 + 11 · 3 + 16 · 2 = 81 of these symbols that contains exactly 4 copies of each of x<sub>1</sub> through x<sub>4</sub>, exactly 3 copies of each of x<sub>5</sub> through x<sub>15</sub>, and exactly 2 copies of each of x<sub>16</sub> through x<sub>31</sub>. Theorem 3 tells us that the number of possible lists is

[原题](dm-6-5.md#b227)

<a id="b50"></a>

$$
\frac{81!}{(4!)^4\cdot(3!)^{11}\cdot(2!)^{16}}\approx7.35\times10^{101}.
$$

<a id="b51"></a>

(The arithmetic was done with <em>Maple</em>.)

<a id="b52"></a>

<strong>64.</strong> Each term must be of the form $Cx_1^{n_1}x_2^{n_2}\cdots x_m^{n_m}$, where the n<sub>i</sub>’s are nonnegative integers whose sum is n. The number of ways to specify a term, then, is the number of nonnegative integer solutions to n<sub>1</sub> +n<sub>2</sub> +· · ·+n<sub>m</sub> = n, which by Theorem 2 is C(m + n − 1, n). Note that the coefficients C for these terms can be computed using Theorem 3—see Exercise 65.

[原题](dm-6-5.md#b229)

<a id="b53"></a>

<strong>66.</strong> From Exercise 64, we know that there are C(3 + 4 − 1, 4) = C(6, 4) = 15 terms, and the coefficients come from Exercise 65. The answer is x<sup>4</sup> + y<sup>4</sup> + z<sup>4</sup> + 4x<sup>3</sup>y + 4xy<sup>3</sup> + 4x<sup>3</sup>z + 4xz<sup>3</sup> + 4y<sup>3</sup>z + 4yz<sup>3</sup> + 6x<sup>2</sup>y<sup>2</sup> + 6x<sup>2</sup>z<sup>2</sup> + 6y<sup>2</sup>z<sup>2</sup> + 12x<sup>2</sup>yz + 12xy<sup>2</sup>z + 12xyz<sup>2</sup>.

[原题](dm-6-5.md#b236)

<a id="b54"></a>

<strong>68.</strong> By Exercise 64, the answer is C(3 + 100 − 1, 100) = C(102, 100) = C(102, 2) = 5151.

[原题](dm-6-5.md#b238)
