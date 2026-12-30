# 1.8 Proof Methods and Strategy

原版第 32–35 页 · [中文](../zh/dm-sup-1-8.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We must show that for all positive integers x, it is not true that x<sup>2</sup> = 10. Consider the two cases described in the hint. Case (i): If 1 ≤ x ≤ 3, then x<sup>2</sup> ≤ 9, so x<sup>2</sup> ≠ 10. Case (ii): If x ≥ 4, then x<sup>2</sup> ≥ 16, so x<sup>2</sup> ≠ 10. The two cases represent all possible values of x, and in neither case is x<sup>2</sup> = 10, so 10 is not the square of an integer.

[原题](dm-1-8.md#b191)

<a id="b1"></a>

<strong>4.</strong> The cubes that might go into the sum are 1, 8, 27, 64, 125, 216, 343, 512, and 729. We must show that no two of these sum to a number on this list. If we try the 45 combinations (1 + 1, 1 + 8, . . . , 1 + 729, 8 + 8, 8 + 27, . . . 8 + 729, . . . , 729 + 729), we see that none of them works. Having exhausted the possibilities, we conclude that no cube less than 1000 is the sum of two cubes.

[原题](dm-1-8.md#b193)

<a id="b2"></a>

<strong>6.</strong> There are three main cases, depending on which of the three numbers is smallest. If a is smallest (or tied for smallest), then clearly a ≤ min(b, c), and so the left-hand side equals a. On the other hand, for the right-hand side we have min(a, c) = a as well. In the second case, b is smallest (or tied for smallest). The same reasoning shows us that the right-hand side equals b; and the left-hand side is min(a, b) = b as well. In the final case, in which c is smallest (or tied for smallest), the left-hand side is min(a, c) = c, whereas the right-hand side is clearly also c. Since one of the three has to be smallest we have taken care of all the cases.

[原题](dm-1-8.md#b195)

<a id="b3"></a>

<strong>8.</strong> Because x and y are of opposite parities, we can assume, without loss of generality, that x is even and y is odd. This tells us that x = 2m for some integer m and y = 2n + 1 for some integer n. Then 5x + 5y = 5(2m) + 5(2n + 1) = 10m + 10n + 1 = 10(m + n) + 1 = 2·5(m + n) + 1, which satisfies the definition of being an odd number.

[原题](dm-1-8.md#b197)

<a id="b4"></a>

<strong>10.</strong> The number 1 has this property, since the only positive integer not exceeding 1 is 1 itself, and therefore the sum is 1. This is a constructive proof.

[原题](dm-1-8.md#b199)

<a id="b5"></a>

<strong>12.</strong> The only perfect squares that differ by 1 are 0 and 1. Therefore these two consecutive integers cannot both be perfect squares. This is a nonconstructive proof—we do not know which of them meets the requirement. (In fact, a computer algebra system will tell us that neither of them is a perfect square.)

[原题](dm-1-8.md#b201)

<a id="b6"></a>

<strong>14.</strong> Of these three numbers, at least two must have the same sign (both positive or both negative), since there are only two signs. (It is conceivable that some of them are zero, but we view zero as positive for the purposes of this problem.) The product of two with the same sign is nonnegative. This was a nonconstructive proof, since we have not identified which product is nonnegative. (In fact, a computer algebra system will tell us that all three are positive, so all three products are positive.)

[原题](dm-1-8.md#b203)

<a id="b7"></a>

<strong>16.</strong> An assertion like this one is implicitly universally quantified—it means that <em>for all</em> rational numbers a and b, a<sup>b</sup> is rational. To disprove such a statement it suffices to provide one counterexample. Take a = 2 and b = 1/2. Then $a^b=2^{1/2}=\sqrt 2$, and we know from [Example 11](dm-1-7.md#b65) in [Section 1.7](dm-1-7.md) that $\sqrt 2$ is not rational.

[原题](dm-1-8.md#b205)

<a id="b8"></a>

<strong>18.</strong> We know from algebra that the following equations are equivalent: ax + b = c, ax = c − b. x = (c − b)/a. This shows, constructively, what the unique solution of the given equation is.

[原题](dm-1-8.md#b210)

<a id="b9"></a>

<strong>20.</strong> Given r, let a be the closest integer to r less than r, and let b be the closest integer to r greater than r. In the notation to be introduced in [Section 2.3](dm-2-3.md), a = ⌊r⌋ and b = ⌈r⌉. In fact, b = a + 1. Clearly the distance between r and any integer other than a or b is greater than 1 so cannot be less than 1/2. Furthermore, since r is irrational, it cannot be exactly half-way between a and b, so exactly one of r − a &lt; 1/2 and b − r &lt; 1/2 holds.

[原题](dm-1-8.md#b212)

<a id="b10"></a>

<strong>22.</strong> Given x, let n be the greatest integer less than or equal to x, and let ϵ = x − n. In the notation to be introduced in Section 2.3, n = ⌊x⌋. Clearly 0 ≤ ϵ &lt; 1, and ϵ is unique for this n. Any other choice of n would cause the required ϵ to be less than 0 or greater than or equal to 1, so n is unique as well.

[原题](dm-1-8.md#b214)

<a id="b11"></a>

<strong>24.</strong> We follow the hint. The square of every real number is nonnegative, so (x − 1/x)<sup>2</sup> ≥ 0. Multiplying this out and simplifying, we obtain x<sup>2</sup> − 2 + 1/x<sup>2</sup> ≥ 0, so x<sup>2</sup> + 1/x<sup>2</sup> ≥ 2, as desired.

[原题](dm-1-8.md#b216)

<a id="b12"></a>

<strong>26.</strong> Let x = 1 and y = 10. Then their arithmetic mean is 5.5 and their quadratic mean is $\sqrt {50.5}\approx 7.11$. Similarly, if x = 5 and y = 8, then the arithmetic mean is (5 + 8)/2 = 6.5 and the quadratic mean is $\sqrt {(5^2+8^2)/2}\approx 6.67$. So we conjecture that the quadratic mean is always greater than or equal to the arithmetic mean. Thus we want to prove that

[原题](dm-1-8.md#b218)

<a id="b13"></a>

$$
\sqrt{\frac{x^2+y^2}{2}}\ge\frac{x+y}{2}
$$

<a id="b14"></a>

for all positive real numbers x and y. Doing some algebra, we find that this inequality is equivalent to the true statement that (x − y)<sup>2</sup> ≥ 0:

<a id="b15"></a>

$$
\begin{aligned}\sqrt{\frac{x^2+y^2}{2}}&\ge\frac{x+y}{2}\\2x^2+2y^2&\ge x^2+2xy+y^2\\x^2-2xy+y^2&\ge0\\(x-y)^2&\ge0\end{aligned}
$$

<a id="b16"></a>

In fact, our argument also shows that equality holds if and only if x = y.

<a id="b17"></a>

<strong>28.</strong> If we were to end up with nine 0’s, then in the step before this we must have had either nine 0’s or nine 1’s, since each adjacent pair of bits must have been equal and therefore all the bits must have been the same. Thus if we are to start with something other than nine 0’s and yet end up with nine 0’s, we must have had nine 1’s at some point. But in the step before that each adjacent pair of bits must have been different; in other words, they must have alternated 0, 1, 0, 1, and so on. This is impossible with an odd number of bits. This contradiction shows that we can never get nine 0’s.

[原题](dm-1-8.md#b220)

<a id="b18"></a>

<strong>30.</strong> Clearly only the last two digits of n contribute to the last two digits of n<sup>2</sup>. So we can compute 0<sup>2</sup>, 1<sup>2</sup>, 2<sup>2</sup>, 3<sup>2</sup>, . . . , 99<sup>2</sup>, and record the last two digits, omitting repetitions. We obtain 00, 01, 04, 09, 16, 25, 36, 49, 64, 81, 21, 44, 69, 96, 56, 89, 24, 61, 41, 84, 29, 76. From that point on, the list repeats in reverse order (as we take the squares from 25<sup>2</sup> to 49<sup>2</sup>, and then it all repeats again as we take the squares from 50<sup>2</sup> to 99<sup>2</sup>). The reason for these last two statements are that (50 − n)<sup>2</sup> = 2500 − 100n + n<sup>2</sup>, so (50 − n)<sup>2</sup> and n<sup>2</sup> have the same two final digits, and (50 + n)<sup>2</sup> = 2500 + 100n + n<sup>2</sup>, so (50 + n)<sup>2</sup> and n<sup>2</sup> have the same two final digits. Thus our list (which contains 22 numbers) is complete.

[原题](dm-1-8.md#b222)

<a id="b19"></a>

<strong>32.</strong> If |y| ≥ 2, then 2x<sup>2</sup> + 5y<sup>2</sup> ≥ 2x<sup>2</sup> + 20 ≥ 20, so the only possible values of y to try are 0 and ±1. In the former case we would be looking for solutions to 2x<sup>2</sup> = 14 and in the latter case to 2x<sup>2</sup> = 9. Clearly there are no integer solutions to these equations, so there are no solutions to the original equation.

[原题](dm-1-8.md#b224)

<a id="b20"></a>

<strong>34.</strong> Following the hint, we let x = m<sup>2</sup> − n<sup>2</sup>, y = 2mn, and z = m<sup>2</sup> + n<sup>2</sup>. Then x<sup>2</sup> + y<sup>2</sup> = (m<sup>2</sup> − n<sup>2</sup>)<sup>2</sup> + (2mn)<sup>2</sup> = m<sup>4</sup> − 2m<sup>2</sup>n<sup>2</sup> + n<sup>4</sup> + 4m<sup>2</sup>n<sup>2</sup> = m<sup>4</sup> + 2m<sup>2</sup>n<sup>2</sup> + n<sup>4</sup> = (m<sup>2</sup> + n<sup>2</sup>)<sup>2</sup> = z<sup>2</sup>. Thus we have found infinitely many solutions, since m and n can be arbitrarily large.

[原题](dm-1-8.md#b226)

<a id="b21"></a>

<strong>36.</strong> One proof that $\sqrt [3]2$ is irrational is similar to the proof that $\sqrt 2$ is irrational, given in [Example 11](dm-1-7.md#b65) in [Section 1.7](dm-1-7.md). It is a proof by contradiction. Suppose that 2<sup>1/3</sup> (or $\sqrt [3]2$, which is the same thing) is the rational number p/q, where p and q are positive integers with no common factors (the fraction is in lowest terms). Cubing, we see that 2 = p<sup>3</sup>/q<sup>3</sup>, or, equivalently, p<sup>3</sup> = 2q<sup>3</sup>. Thus p<sup>3</sup> is even. Since the product of odd numbers is odd, this means that p is even, so we can write p = 2s. Substituting into the equation p<sup>3</sup> = 2q<sup>3</sup>, we obtain 8s<sup>3</sup> = 2q<sup>3</sup>, which simplifies to 4s<sup>3</sup> = q<sup>3</sup>.

[原题](dm-1-8.md#b229)

<a id="b22"></a>

Now we play the same game with q. Since q<sup>3</sup> is even, q must be even. We have now concluded that p and q are both even, that is, that 2 is a common divisor of p and q. This contradicts the choice of p/q to be in lowest terms. Therefore our original assumption—that $\sqrt [3]2$ is rational—is in error, so we have proved that $\sqrt [3]2$ is irrational.

<a id="b23"></a>

<strong>38.</strong> The average of two different numbers is certainly always between the two numbers. Furthermore, the average a of rational number x and irrational number y must be irrational, because the equation a = (x + y)/2 leads to y = 2a − x, which would be rational if a were rational.

[原题](dm-1-8.md#b231)

<a id="b24"></a>

<strong>40.</strong> The solution is not unique, but here is one way to measure out four gallons. Fill the 5-gallon jug from the 8-gallon jug, leaving the contents (3, 5, 0), where we are using the ordered triple to record the amount of water in the 8-gallon jug, the 5-gallon jug, and the 3-gallon jug, respectively. Next fill the 3-gallon jug from the 5-gallon jug, leaving (3, 2, 3). Pour the contents of the 3-gallon jug back into the 8-gallon jug, leaving (6, 2, 0). Empty the 5-gallon jug’s contents into the 3-gallon jug, leaving (6, 0, 2), and then fill the 5-gallon jug from the 8-gallon jug, producing (1, 5, 2). Finally, top off the 3-gallon jug from the 5-gallon jug, and we’ll have (1, 4, 3), with four gallons in the 5-gallon jug.

[原题](dm-1-8.md#b235)

<a id="b25"></a>

<strong>42. a)</strong>

$$
16 \to 8 \to 4 \to 2 \to 1
$$

[原题](dm-1-8.md#b241)

<a id="b26"></a>

<strong>b)</strong>

$$
11 \to 34 \to 17 \to 52 \to 26 \to 13 \to 40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1
$$

<a id="b27"></a>

<strong>c)</strong>

$$
35 \to 106 \to 53 \to 160 \to 80 \to 40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1
$$

<a id="b28"></a>

<strong>d)</strong>

$$
113 \to 340 \to 170 \to 85 \to 256 \to 128 \to 64 \to 32 \to 16 \to 8 \to 4 \to 2 \to 1
$$

<a id="b29"></a>

<strong>44.</strong> This is easily done, by laying the dominoes horizontally, three in the first and last rows and four in each of the other six rows.

[原题](dm-1-8.md#b247)

<a id="b30"></a>

<strong>46.</strong> Without loss of generality, we number the squares from 1 to 25, starting in the top row and proceeding left to right in each row; and we assume that squares 5 (upper right corner), 21 (lower left corner), and 25 (lower right corner) are the missing ones. We argue that there is no way to cover the remaining squares with dominoes.

[原题](dm-1-8.md#b249)

<a id="b31"></a>

By symmetry we can assume that there is a domino placed in 1-2 (using the obvious notation). If square 3 is covered by 3-8, then the following dominoes are forced in turn: 4-9, 10-15, 19-20, 23-24, 17-22, and 13-18, and now no domino can cover square 14. Therefore we must use 3-4 along with 1-2. If we use all of 17-22, 18-23, and 19-24, then we are again quickly forced into a sequence of placements that lead to a contradiction. Therefore without loss of generality, we can assume that we use 22-23, which then forces 19-24, 15-20, 9-10, 13-14, 7-8, 6-11, and 12-17, and we are stuck once again. This completes the proof by contradiction that no placement is possible.

<a id="b32"></a>

<strong>48.</strong> The barriers shown in the diagram split the board into one continuous closed path of 64 squares, each adjacent to the next (for example, start at the upper left corner, go all the way to the right, then all the way down, then all the way to the left, and then weave your way back up to the starting point). Because each square in the path is adjacent to its neighbors, the colors alternate. Therefore, if we remove one black square and one white square, this closed path decomposes into two paths, each of which starts in one color and ends in the other color (and therefore has even length). Clearly each such path can be covered by dominoes by starting at one end. This completes the proof.

[原题](dm-1-8.md#b251)

<a id="b33"></a>

<strong>50.</strong> If we study Figure 7, we see that by rotating or reflecting the board, we can make any square we wish nonwhite, with the exception of the squares with coordinates (3, 3), (3, 6), (6, 3), and (6, 6). Therefore the same argument as was used in Example 22 shows that we cannot tile the board using straight triominoes if any one of those other 60 squares is removed. The following drawing (rotated as necessary) shows that we can tile the board using straight triominoes if one of those four squares is removed.

[原题](dm-1-8.md#b254)

<a id="b34"></a>

![Diagram · 1.8 Proof Methods and Strategy · p. 35](../../assets/dm-sup/05-035-001.svg)

<a id="b35"></a>

<strong>52.</strong> We will use a coloring of the 10 × 10 board with four colors as the basis for a proof by contradiction showing that no such tiling exists. Assume that 25 straight tetrominoes can cover the board. Some will be placed horizontally and some vertically. Because there is an odd number of tiles, the number placed horizontally and the number placed vertically cannot both be odd, so assume without loss of generality that an even number of tiles are placed horizontally. Color the squares in order using the colors red, blue, green, yellow in that order repeatedly, starting in the upper left corner and proceeding row by row, from left to right in each row. Then it is clear that every horizontally placed tile covers one square of each color and each vertically placed tile covers either zero or two squares of each color. It follows that in this tiling an even number of squares of each color are covered. But this contradicts the fact that there are 25 squares of each color. Therefore no such coloring exists.

[原题](dm-1-8.md#b257)
