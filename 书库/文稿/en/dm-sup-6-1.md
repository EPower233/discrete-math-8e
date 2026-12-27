# 6.1 The Basics of Counting

原版第 1–6 页 · [中文](../zh/dm-sup-6-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> By the product rule there are 27 · 37 = 999 offices.

[原题](dm-6-1.md#b139)

<a id="b1"></a>

<strong>4.</strong> By the product rule there are 12 · 2 · 3 = 72 different types of shirt.

[原题](dm-6-1.md#b143)

<a id="b2"></a>

<strong>6.</strong> By the product rule there are 4 · 6 = 24 routes.

[原题](dm-6-1.md#b145)

<a id="b3"></a>

<strong>8.</strong> There are 26 choices for the first initial, then 25 choices for the second, if no letter is to be repeated, then 24 choices for the third. (We interpret “repeated” broadly, so that a string like RWR, for example, is prohibited, as well as a string like RRW.) Therefore by the product rule the answer is 26 · 25 · 24 = 15,600.

[原题](dm-6-1.md#b147)

<a id="b4"></a>

<strong>10.</strong> We have two choices for each bit, so there are 2<sup>8</sup> = 256 bit strings.

[原题](dm-6-1.md#b149)

<a id="b5"></a>

<strong>12.</strong> We use the sum rule, adding the number of bit strings of each length up to 6. If we include the empty string, then we get 2<sup>0</sup> + 2<sup>1</sup> + 2<sup>2</sup> + 2<sup>3</sup> + 2<sup>4</sup> + 2<sup>5</sup> + 2<sup>6</sup> = 2<sup>7</sup> − 1 = 127 (using the formula for the sum of a geometric progression—see [Theorem 1](dm-2-4.md#b135) in [Section 2.4](dm-2-4.md)).

[原题](dm-6-1.md#b151)

<a id="b6"></a>

<strong>14.</strong> If n = 0, then the empty string—vacuously—satisfies the condition (or does not, depending on how one views it). If n = 1, then there is one, namely the string 1. If n ≥ 2, then such a string is determined by specifying the n − 2 bits between the first bit and the last, so there are 2<sup>n−2</sup> such strings.

[原题](dm-6-1.md#b153)

<a id="b7"></a>

<strong>16.</strong> We can subtract from the number of strings of length 4 of lower case letters the number of strings of length 4 of lower case letters other than x. Thus the answer is 26<sup>4</sup> − 25<sup>4</sup> = 66,351.

[原题](dm-6-1.md#b155)

<a id="b8"></a>

<strong>18.</strong> Recall that a DNA sequence is a sequence of letters, each of which is one of A, C, G, or T. Thus by the product rule there are 4<sup>5</sup> = 1024 DNA sequences of length five if we impose no restrictions.

[原题](dm-6-1.md#b157)

<a id="b9"></a>

<strong>a)</strong> If the sequence must end with A, then there are only four positions at which to make a choice, so the answer is 4<sup>4</sup> = 256.

<a id="b10"></a>

<strong>b)</strong> If the sequence must start with T and end with G, then there are only three positions at which to make a choice, so the answer is 4<sup>3</sup> = 64.

<a id="b11"></a>

<strong>c)</strong> If only two letters can be used rather than four, the number of choices is 2<sup>5</sup> = 32.

<a id="b12"></a>

<strong>d)</strong> As in part (c), there are 3<sup>5</sup> = 243 sequences that do not contain C.

<a id="b13"></a>

<strong>20.</strong> Because neither 5 nor 31 is divisible by either 3 or 4, whether the ranges are meant to be inclusive or exclusive of their endpoints is moot.

[原题](dm-6-1.md#b167)

<a id="b14"></a>

<strong>a)</strong> There are ⌊31/3⌋ = 10 integers less than 31 that are divisible by 3, and ⌊5/3⌋ = 1 of them is less than 5 as well. This leaves 10 − 1 = 9 numbers between 5 and 31 that are divisible by 3. They are 6, 9, 12, 15, 18, 21, 24, 27, and 30.

<a id="b15"></a>

<strong>b)</strong> There are ⌊31/4⌋ = 7 integers less than 31 that are divisible by 4, and ⌊5/4⌋ = 1 of them is less than 5 as well. This leaves 7 − 1 = 6 numbers between 5 and 31 that are divisible by 4. They are 8, 12, 16, 20, 24, and 28.

<a id="b16"></a>

<strong>c)</strong> A number is divisible by both 3 and 4 if and only if it is divisible by their least common multiple, which is 12. Obviously there are two such numbers between 5 and 31, namely 12 and 24. We could also work this out as we did in the previous parts: ⌊31/12⌋ − ⌊5/12⌋ = 2 − 0 = 2. Note also that the intersection of the sets we found in the previous two parts is precisely what we are looking for here.

<a id="b17"></a>

<strong>22. a)</strong> Every seventh number is divisible by 7. Therefore there are ⌊999/7⌋ = 142 such numbers. Note that we use the floor function, because the k<sup>th</sup> multiple of 7 does not occur until the number 7k has been reached.

[原题](dm-6-1.md#b175)

<a id="b18"></a>

<strong>b)</strong> For solving this part and the next four parts, we need to use the principle of inclusion–exclusion. Just as in part (a), there are ⌊999/11⌋ = 90 numbers in our range divisible by 11, and there are ⌊999/77⌋ = 12 numbers in our range divisible by both 7 and 11 (the multiples of 77 are the numbers we seek). If we take these 12 numbers away from the 142 numbers divisible by 7, we see that there are 130 numbers in our range divisible by 7 but not 11.

<a id="b19"></a>

<strong>c)</strong> As explained in part (b), the answer is 12.

<a id="b20"></a>

<strong>d)</strong> By the principle of inclusion–exclusion, the answer, using the data from part (b), is 142 + 90 − 12 = 220.

<a id="b21"></a>

<strong>e)</strong> If we subtract from the answer to part (d) the number of numbers divisible by both 7 and 11, we will have the number of numbers divisible by neither of them; so the answer is 220 − 12 = 208.

> 校注　原页把 (e) 和 (f) 的文字结论互换了。第 (e) 问从并集中去掉交集，220 − 12 = 208 是恰好能被 7 和 11 中一个数整除的正整数个数。

<a id="b22"></a>

<strong>f)</strong> If we subtract the answer to part (d) from the total number of positive integers less than 1000, we will have the number of numbers divisible by exactly one of them; so the answer is 999 − 220 = 779.

> 校注　第 (f) 问取并集的补集，999 − 220 = 779 是既不能被 7 整除也不能被 11 整除的正整数个数。原页误用了第 (e) 问的文字结论。

<a id="b23"></a>

<strong>g)</strong> If we assume that numbers are written without leading 0’s, then we should break the problem down into three cases—one-digit numbers, two-digit numbers and three-digit numbers. Clearly there are 9 one-digit numbers, and each of them has distinct digits. There are 90 two-digit numbers (10 through 99), and all but 9 of them have distinct digits, so there are 81 two-digit numbers with distinct digits. An alternative way to compute this is to note that the first digit must be 1 through 9 (9 choices), and the second digit must be something different from the first digit (9 choices out of the 10 possible digits), so by the product rule, we get 9 · 9 = 81 choices in all. This approach also tells us that there are 9 · 9 · 8 = 648 three-digit numbers with distinct digits (again, work from left to right—in the ones place, only 8 digits are left to choose from). So the final answer is 9 + 81 + 648 = 738.

<a id="b24"></a>

<strong>h)</strong> It turns out to be easier to count the odd numbers with distinct digits and subtract from our answer to part (g), so let us proceed that way. There are 5 odd one-digit numbers. For two-digit numbers, first choose the ones digit (5 choices), then choose the tens digit (8 choices), since neither the ones digit value nor 0 is available); therefore there are 40 such two-digit numbers. (Note that this is not exactly half of 81.) For the three-digit numbers, first choose the ones digit (5 choices), then the hundreds digit (8 choices), then the tens digit (8 choices, giving us 320 in all. So there are 5 + 40 + 320 = 365 odd numbers with distinct digits. Thus the final answer is 738 − 365 = 373.

<a id="b25"></a>

<strong>24.</strong> It will be useful to note first that there are exactly 9000 numbers in this range.

[原题](dm-6-1.md#b193)

<a id="b26"></a>

<strong>a)</strong> Every ninth number is divisible by 9, so the answer is one ninth of 9000 or 1000.

<a id="b27"></a>

<strong>b)</strong> Every other number is even, so the answer is one half of 9000 or 4500.

<a id="b28"></a>

<strong>c)</strong> We can reason from left to right. There are 9 choices for the first (left-most) digit (since it cannot be a 0), then 9 choices for the second digit (since it cannot equal the first digit), then, in a similar way, 8 choices for the third digit, and 7 choices for the right-most digit. Therefore there are 9 · 9 · 8 · 7 = 4536 ways to specify such a number. In other words, there are 4536 such numbers. Note that this coincidentally turns out to be almost exactly half of the numbers in the range.

<a id="b29"></a>

<strong>d)</strong> Every third number is divisible by 3, so one third of 9000 or 3000 numbers in this range are divisible by 3. The remaining 6000 are not.

<a id="b30"></a>

<strong>e)</strong> For this and the next three parts we need to note first that one fifth of the numbers in this range, or 1800 of them, are divisible by 5, and one seventh of them, or 1286 are divisible by 7. \[This last calculation is a little more subtle than we let on, since 9000 is not divisible by 7 (the quotient is 1285.71 . . .). But 1001 is divisible by 7, and 1001 + 1285·7 = 9996, so there are indeed 1286, and not 1285 such multiples. (By contrast, in the range 1002 to 10001, inclusive, which also includes 9000 numbers, there are only 1285 multiples of 7.)\] We also need to know how many of these numbers are divisible by both 5 and 7, which means divisible by 35. The answer, by the similar reasoning, is 257, namely those multiples from 29 · 35 = 1015 to 285 · 35 = 9975. \[One more note: We could also have come up with these numbers more formally, using the ideas in [Section 8.5](dm-8-5.md), especially [Example 2](dm-8-5.md#b13). We could find the number of multiples less than 10,000 and subtract the number of multiples less than 1000.\] Now to the problem at hand. The number of numbers divisible by 5 or 7 is the number of numbers divisible by 5, plus the number of numbers divisible by 7, minus (because of having overcounted) the number of numbers divisible by both. So our answer is 1800 + 1286 − 257 = 2829.

<a id="b31"></a>

<strong>f)</strong> Since we just found that 2829 of these numbers are divisible by either 5 or 7, it follows that the rest of them, 9000 − 2829 = 6171, are not.

<a id="b32"></a>

<strong>g)</strong> We noted in the solution to part (e) that 1800 numbers are divisible by 5, and 257 of these are also divisible by 7. Therefore 1800 − 257 = 1543 numbers in our range are divisible by 5 but not by 7.

<a id="b33"></a>

<strong>h)</strong> We found this as part of our solution to part (e), namely 257.

<a id="b34"></a>

<strong>26. a)</strong> There are 10 ways to choose the first digit, 9 ways to choose the second, and so on; therefore the answer is 10 · 9 · 8 · 7 = 5040.

[原题](dm-6-1.md#b206)

<a id="b35"></a>

<strong>b)</strong> There are 10 ways to choose each of the first three digits and 5 ways to choose the last; therefore the answer is 10<sup>3</sup> · 5 = 5000.

<a id="b36"></a>

<strong>c)</strong> There are 4 ways to choose the position that is to be different from 9, and 9 ways to choose the digit to go there. Therefore there are 4 · 9 = 36 such strings.

<a id="b37"></a>

<strong>28.</strong> 10<sup>3</sup>26<sup>3</sup> + 26<sup>3</sup>10<sup>3</sup> = 35,152,000

[原题](dm-6-1.md#b211)

<a id="b38"></a>

<strong>30.</strong> 26<sup>3</sup>10<sup>3</sup> + 26<sup>4</sup>10<sup>2</sup> = 63,273,600

[原题](dm-6-1.md#b213)

<a id="b39"></a>

<strong>32. a)</strong> By the product rule, the answer is 26<sup>8</sup> = 208,827,064,576.

[原题](dm-6-1.md#b215)

<a id="b40"></a>

<strong>b)</strong> By the product rule, the answer is 26 · 25 · 24 · 23 · 22 · 21 · 20 · 19 = 62,990,928,000.

<a id="b41"></a>

<strong>c)</strong> This is the same as part (a), except that there are only seven slots to fill, so the answer is 26<sup>7</sup> = 8,031,810,176.

<a id="b42"></a>

<strong>d)</strong> This is similar to (b), except that there is only one choice in the first slot, rather than 26, so the answer is 1 · 25 · 24 · 23 · 22 · 21 · 20 · 19 = 2,422,728,000.

<a id="b43"></a>

<strong>e)</strong> This is the same as part (c), except that there are only six slots to fill, so the answer is 26<sup>6</sup> = 308,915,776.

<a id="b44"></a>

<strong>f)</strong> This is the same as part (e); again there are six slots to fill, so the answer is 26<sup>6</sup> = 308,915,776.

<a id="b45"></a>

<strong>g)</strong> This is the same as part (f), except that there are only four slots to fill, so the answer is 26<sup>4</sup> = 456,976. We are assuming that the question means that the legal strings are BO????BO, where any letters can fill the middle four slots.

<a id="b46"></a>

<strong>h)</strong> By part (f), there are 26<sup>6</sup> strings that start with the letters BO in that order. By the same argument, there are 26<sup>6</sup> strings that end that way. By part (g), there are 26<sup>4</sup> strings that both start and end with the letters BO in that order. Therefore by the inclusion–exclusion principle, the answer is 26<sup>6</sup> + 26<sup>6</sup> −26<sup>4</sup> = 617,374,576.

<a id="b47"></a>

<strong>34.</strong> In each case the answer is n<sup>10</sup>, where n is the number of elements in the codomain, since there are n choices for a function value for each of the 10 elements in the domain.

[原题](dm-6-1.md#b233)

<a id="b48"></a>

<strong>a)</strong> 2<sup>10</sup> = 1024 <strong>b)</strong> 3<sup>10</sup> = 59,049 <strong>c)</strong> 4<sup>10</sup> = 1,048,576 <strong>d)</strong> 5<sup>10</sup> = 9,765,625

<a id="b49"></a>

<strong>36.</strong> There are 2<sup>n</sup> such functions, since there is a choice of 2 function values for each element of the domain.

[原题](dm-6-1.md#b243)

<a id="b50"></a>

<strong>38.</strong> By our solution to Exercise 39, the answer is (n + 1)<sup>5</sup> in each case, where n is the number of elements in the codomain.

[原题](dm-6-1.md#b248)

<a id="b51"></a>

<strong>a)</strong> 2<sup>5</sup> = 32 <strong>b)</strong> 3<sup>5</sup> = 243 <strong>c)</strong> 6<sup>5</sup> = 7776 <strong>d)</strong> 10<sup>5</sup> = 100,000

<a id="b52"></a>

<strong>40.</strong> We know that there are 2<sup>100</sup> subsets in all. Clearly 101 of them do not have more than one element, namely the empty set and the 100 sets consisting of 1 element. Therefore the answer is 2<sup>100</sup> − 101 ≈ 1.3 × 10<sup>30</sup>.

[原题](dm-6-1.md#b254)

<a id="b53"></a>

<strong>42.</strong> Recall that a DNA sequence is a sequence of letters, each of which is one of A, C, G, or T. Thus by the product rule there are 4<sup>4</sup> = 256 DNA sequences of length four if we impose no restrictions.

[原题](dm-6-1.md#b256)

<a id="b54"></a>

<strong>a)</strong> If the letter T cannot be used, then the number of choices is 3<sup>4</sup> = 81.

<a id="b55"></a>

<strong>b)</strong> The sequence must be either ACG<em>x</em> or <em>x</em>ACG, where <em>x</em> is one of the four letters. These two cases do not overlap, so the answer is 4 + 4 = 8.

<a id="b56"></a>

<strong>c)</strong> There are four positions and four letters, each used exactly once. There are 4 choices for the first position, then 3 for the second, 2 for the third, and 1 for the fourth. Therefore the answer is 4 · 3 · 2 · 1 = 24.

<a id="b57"></a>

<strong>d)</strong> There are four ways to choose which letter is to be occur twice and three ways to decide which of the other letters to leave out, so there are 4 · 3 = 12 choices of the letters for the sequence. There are 4 positions the first (alphabetically) of the single-use letters can occupy, and then 3 positions for the second single-use letter, a total of 4 · 3 = 12 different sequences once we have determined the letters and their frequencies. Therefore the answer is 12 · 12 = 144.

<a id="b58"></a>

<strong>44.</strong> This question can be solved via the division rule, framed in terms of the sizes of sets. The division rule asserts that n = |A|/d, where A is the union of n disjoint subsets, each of size d. The set A is the set of company communications and has size 4642. Each of the subsets is the communications sent to an individual employee. Since every employee receives one communication on each of the 22 work days in the month, the size of each subset is 22. So the number of communications sent each day is 4642/22 = 211.

[原题](dm-6-1.md#b266)

<a id="b59"></a>

<strong>46.</strong> If we ignore the fact that the table is round and just count ordered arrangements of length 4 from the 10 people, then we get 10 · 9 · 8 · 7 = 5040 arrangements. However, we can rotate the people around the table in 4 ways and get the same seating arrangement, so this overcounts by a factor of 4. (For example, the sequence Mary– Debra–Cristina–Julie gives the same circular seating as the sequence Julie–Mary–Debra–Cristina.) Therefore the answer is 5040/4 = 1260.

[原题](dm-6-1.md#b268)

<a id="b60"></a>

<strong>48. a)</strong> We first place the bride in any of the 6 positions. Then, from left to right in the remaining positions, we choose the other five people to be in the picture; this can be done in 9 · 8 · 7 · 6 · 5 = 15120 ways. Therefore the answer is 6 · 15120 = 90,720.

[原题](dm-6-1.md#b270)

<a id="b61"></a>

<strong>b)</strong> We first place the bride in any of the 6 positions, and then place the groom in any of the 5 remaining positions. Then, from left to right in the remaining positions, we choose the other four people to be in the picture; this can be done in 8 · 7 · 6 · 5 = 1680 ways. Therefore the answer is 6 · 5 · 1680 = 50,400.

<a id="b62"></a>

<strong>c)</strong> From part (a) there are 90720 ways for the bride to be in the picture. There are (from part (b)) 50400 ways for both the bride and groom to be in the picture. Therefore there are 90720 − 50400 = 40320 ways for just the bride to be in the picture. Symmetrically, there are 40320 ways for just the groom to be in the picture. Therefore the answer is 40320 + 40320 = 80,640.

<a id="b63"></a>

<strong>50.</strong> There are 2<sup>5</sup> strings that begin with two 0’s (since there are two choices for each of the last five bits). Similarly there are 2<sup>4</sup> strings that end with three 1’s. Furthermore, there are 2<sup>2</sup> strings that both begin with two 0’s and end with three 1’s (since only bits 3 and 4 are free to be chosen). By the inclusion–exclusion principle, there are 2<sup>5</sup> + 2<sup>4</sup> − 2<sup>2</sup> = 44 such strings in all.

[原题](dm-6-1.md#b278)

<a id="b64"></a>

<strong>52.</strong> First we count the number of bit strings of length 10 that contain five consecutive 0’s. We will base the count on where the string of five or more consecutive 0’s starts. If it starts in the first bit, then the first five bits are all 0’s, but there is free choice for the last five bits; therefore there are 2<sup>5</sup> = 32 such strings. If it starts in the second bit, then the first bit must be a 1, the next five bits are all 0’s, but there is free choice for the last four bits; therefore there are 2<sup>4</sup> = 16 such strings. If it starts in the third bit, then the second bit must be a 1 but the first bit and the last three bits are arbitrary; therefore there are 2<sup>4</sup> = 16 such strings. Similarly, there are 16 such strings that have the consecutive 0’s starting in each of positions four, five, and six. This gives us a total of 32 + 5 · 16 = 112 strings that contain five consecutive 0’s. Symmetrically, there are 112 strings that contain five consecutive 1’s. Clearly there are exactly two strings that contain both (0000011111 and 1111100000). Therefore by the inclusion–exclusion principle, the answer is 112 + 112 − 2 = 222.

[原题](dm-6-1.md#b280)

<a id="b65"></a>

<strong>54.</strong> This is a straightforward application of the inclusion–exclusion principle: 38 + 23−7 = 54 (we need to subtract the 7 double majors counted twice in the sum).

[原题](dm-6-1.md#b282)

<a id="b66"></a>

<strong>56.</strong> Order matters here, since the initials RSZ, for example, are different from the initials SRZ. By the sum rule we can add the number of initials formable with two, three, four, and five letters. By the product rule, these are 26<sup>2</sup>, 26<sup>3</sup>, 26<sup>4</sup>, and 26<sup>5</sup>, respectively, so the answer is 676 + 17576 + 456976 + 11881376 = 12,356,604.

[原题](dm-6-1.md#b284)

<a id="b67"></a>

<strong>58.</strong> We need to compute the number of variable names of length i for i = 1, 2, . . . , 8, and add. A variable name of length i is specified by choosing a first character, which can be done in 53 ways (2 · 26 letters and 1 underscore to choose from), and i − 1 other characters, each of which can be done in 53 + 10 = 63 ways. Therefore the answer is

[原题](dm-6-1.md#b289)

<a id="b68"></a>

$$
\sum_{i=1}^8 52\cdot63^{i-1}=52\cdot\frac{63^8-1}{63-1}\approx2.1\times10^{14}.
$$

> 校注　第 58 题中，首字符可选 52 个英文字母或下划线，共 53 种。式中两处系数 52 均应为 53，准确计数为 212,133,167,002,880。

<a id="b69"></a>

<strong>60.</strong> There are 10 − 1 = 9 country codes of length 1, 10<sup>2</sup> = 100 of length 2, and 10<sup>3</sup> = 1000 of length 3, for a total of 1109 country codes. The number of numbers following the country code is 10 + 10<sup>2</sup> + 10<sup>3</sup> + · · · + 10<sup>15</sup>; by the formula for a geometric series ([Theorem 1](dm-2-4.md#b135) in [Section 2.4](dm-2-4.md)), this equals

[原题](dm-6-1.md#b291)

<a id="b70"></a>

$$
\frac{10(10^{15}-1)}{10-1}=1{,}111{,}111{,}111{,}111{,}110.
$$

<a id="b71"></a>

Therefore there are 1109 · 1,111,111,111,111,110 = 1,232,222,222,222,220,990 possible numbers.

<a id="b72"></a>

<strong>62.</strong> By the sum and product rules, the answer is 26<sup>3</sup> + 26<sup>4</sup> + 26<sup>5</sup> + 26<sup>6</sup> = 321,271,704.

[原题](dm-6-1.md#b293)

<a id="b73"></a>

<strong>64.</strong> Let P be the set of numbers in {1, 2, 3, . . . , n} that are divisible by p, and similarly define the set Q. We want to count the numbers not divisible by either p or q, so we want n − |P ∪ Q|. By the principle of inclusion–exclusion, |P ∪ Q| = |P| + |Q| − |P ∩ Q|. Every p<sup>th</sup> number is divisible by p, so |P| = ⌊n/p⌋. Similarly |Q| = ⌊n/q⌋. Clearly n is the only positive integer not exceeding n that is divisible by both p and q, so |P ∩ Q| = 1. Therefore the number of positive integers not exceeding n that are relatively prime to n is n − (⌊n/p⌋ + ⌊n/q⌋ − 1) = n − ⌊n/p⌋ − ⌊n/q⌋ + 1.

[原题](dm-6-1.md#b295)

<a id="b74"></a>

<strong>66.</strong> We draw the tree, with its root at the top. We show a branch for each of the possibilities 0 and 1, for each bit in order, except that we do not allow three consecutive 0’s. Since there are 13 leaves, the answer is 13.

[原题](dm-6-1.md#b297)

<a id="b75"></a>

![Diagram · 6.1 The Basics of Counting · p. 5](../../assets/dm-sup/10-005-003.svg)

<a id="b76"></a>

<strong>68.</strong> The tree is a bit too large to draw in its entirety. We show only half of it, namely the half corresponding to the National League team’s having won the first game. By symmetry, the final answer will be twice the number computed with this tree. A branch to the left indicates a win by the National League team; a branch to the right, a win by the American league team. No further branching occurs whenever one team has won four games. Since we see 35 leaves, the answer is 70.

[原题](dm-6-1.md#b299)

<a id="b77"></a>

![Diagram · 6.1 The Basics of Counting · p. 6](../../assets/dm-sup/10-006-001.svg)

<a id="b78"></a>

<strong>70. a)</strong> It is more convenient to branch on bottle size first. Note that there are a different number of branches coming off each of the nodes at the second level. The number of leaves in the tree is 17, which is the answer.

[原题](dm-6-1.md#b301)

<a id="b79"></a>

![Diagram · 6.1 The Basics of Counting · p. 6](../../assets/dm-sup/10-006-002.svg)

<a id="b80"></a>

<strong>b)</strong> We can add the number of different varieties for each of the sizes. The 12-ounce bottle has 6, the 20-ounce bottle has 5, the 32-once bottle has 2, and the 64-ounce bottle has 4. Therefore 6 + 5 + 2 + 4 = 17 different types of bottles need to be stocked.

<a id="b81"></a>

<strong>72.</strong> Since each match eliminates one player and the tournament ends when all but one player has been eliminated, the number of matches played is n − 1.

[原题](dm-6-1.md#b305)

<a id="b82"></a>

<strong>74.</strong> There are 2<sup>n</sup> lines in the truth table, since each of the n propositions can have 2 truth values. Each line can be filled in with T or F, so there are a total of $2^{2^n}$ possibilities.

[原题](dm-6-1.md#b307)

<a id="b83"></a>

<strong>76.</strong> We want to show that a procedure consisting of m tasks can be done in n<sub>1</sub>n<sub>2</sub> · · · n<sub>m</sub> ways, if the i<sup>th</sup> task can be done in n<sub>i</sub> ways. The product rule stated in the text is the basis step, m = 2. Assume the inductive hypothesis. Then to do the procedure we have to do each of the first m tasks, which by the inductive hypothesis can be done in n<sub>1</sub>n<sub>2</sub> · · · n<sub>m</sub> ways, and then the (m + 1)<sup>st</sup> task, so there are (n<sub>1</sub>n<sub>2</sub> · · · n<sub>m</sub>)n<sub>m+1</sub> possibilities, as desired.

[原题](dm-6-1.md#b309)

<a id="b84"></a>

<strong>78. a)</strong> The largest value of TOTAL LENGTH is 2<sup>16</sup> − 1, since this would be the number represented by a string of 16 1’s. So the maximum length of a datagram is 65,535 octets (or bytes).

[原题](dm-6-1.md#b311)

<a id="b85"></a>

<strong>b)</strong> The largest value of HLEN is 2<sup>4</sup> − 1 = 15, since this would be the number represented by a string of four 1’s. So the maximum length of a header is 15 32-bit blocks. Since there are four 8-bit octets (or bytes) in a block, the maximum length of the header is 4 · 15 = 60 octets.

<a id="b86"></a>

<strong>c)</strong> We saw in part (a) that the maximum total length is 65,535 octets. If at least 20 of these must be devoted to the header, the data area can be at most 65,515 octets long.

<a id="b87"></a>

<strong>d)</strong> There are 2<sup>8</sup> = 256 different octets, since each bit of an octet can be 0 or 1. In part (c) we saw that the data area could be at most 65,515 octets long. So the answer is 256<sup>65515</sup>, which is a huge number (approximately 7 × 10<sup>157775</sup>, according to a computer algebra system).
