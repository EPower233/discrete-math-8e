# 8.1 Applications of Recurrence Relations

原版第 1–8 页 · [中文](../zh/dm-sup-8-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> A permutation of a set with n elements consists of a choice of a first element (which can be done in n ways), followed by a permutation of a set with n − 1 elements. Therefore P<sub>n</sub> = nP<sub>n−1</sub>. Note that P<sub>0</sub> = 1, since there is just one permutation of a set with no objects, namely the empty sequence.

[原题](dm-8-1.md#b101)

<a id="b1"></a>

<strong>b)</strong> P<sub>n</sub> = nP<sub>n−1</sub> = n(n − 1)P<sub>n−2</sub> = · · · = n(n − 1) · · · 2 · 1 · P<sub>0</sub> = n!

<a id="b2"></a>

<strong>4.</strong> This is similar to Exercise 3 and solved in exactly the same way. The recurrence relation is a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + 2a<sub>n−5</sub> + 2a<sub>n−10</sub> + a<sub>n−20</sub> + a<sub>n−50</sub> + a<sub>n−100</sub>. It would be quite tedious to write down the 100 initial conditions.

[原题](dm-8-1.md#b107)

<a id="b3"></a>

<strong>6. a)</strong> Let s<sub>n</sub> be the number of such sequences. A string ending in n must consist of a string ending in something less than n, followed by an n as the last term. Therefore the recurrence relation is s<sub>n</sub> = s<sub>n−1</sub> + s<sub>n−2</sub> + · · · + s<sub>2</sub> + s<sub>1</sub>. Here is another approach, with a more compact form of the answer. A sequence ending in n is either a sequence ending in n − 1, followed by n (and there are clearly s<sub>n−1</sub> of these), or else it does not contain n − 1 as a term at all, in which case it is <em>identical</em> to a sequence ending in n − 1 in which the n − 1 has been replaced by an n (and there are clearly s<sub>n−1</sub> of these as well). Therefore s<sub>n</sub> = 2s<sub>n−1</sub>. Finally we notice that we can derive the second form from the first (or vice versa) algebraically (for example, s<sub>4</sub> = 2s<sub>3</sub> = s<sub>3</sub> + s<sub>3</sub> = s<sub>3</sub> + s<sub>2</sub> + s<sub>2</sub> = s<sub>3</sub> + s<sub>2</sub> + s<sub>1</sub>).

[原题](dm-8-1.md#b109)

<a id="b4"></a>

<strong>b)</strong> We need two initial conditions if we use the second formulation above, s<sub>1</sub> = 1 and s<sub>2</sub> = 1 (otherwise, our argument is invalid, because the first and last terms are the same). There is one sequence ending in 1, namely the sequence with just this 1 in it, and there is only the sequence 1, 2 ending in 2. If we use the first formulation above, then we can get by with just the initial condition s<sub>1</sub> = 1.

<a id="b5"></a>

<strong>c)</strong> Clearly the solution to this recurrence relation and initial condition is s<sub>n</sub> = 2<sup>n−2</sup> for all n ≥ 2.

<a id="b6"></a>

<strong>8.</strong> This is very similar to Exercise 7, except that we need to go one level deeper.

[原题](dm-8-1.md#b115)

<a id="b7"></a>

<strong>a)</strong> Let a<sub>n</sub> be the number of bit strings of length n containing three consecutive 0’s. In order to construct a bit string of length n containing three consecutive 0’s we could start with 1 and follow with a string of length n − 1 containing three consecutive 0’s, or we could start with a 01 and follow with a string of length n − 2 containing three consecutive 0’s, or we could start with a 001 and follow with a string of length n−3 containing three consecutive 0’s, or we could start with a 000 and follow with any string of length n − 3. These four cases are mutually exclusive and exhaust the possibilities for how the string might start. From this analysis we can immediately write down the recurrence relation, valid for all n ≥ 3: a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + a<sub>n−3</sub> + 2<sup>n−3</sup>.

<a id="b8"></a>

<strong>b)</strong> There are no bit strings of length 0, 1, or 2 containing three consecutive 0’s, so the initial conditions are a<sub>0</sub> = a<sub>1</sub> = a<sub>2</sub> = 0.

<a id="b9"></a>

<strong>c)</strong> We will compute a<sub>3</sub> through a<sub>7</sub> using the recurrence relation:

<a id="b10"></a>

a<sub>3</sub> = a<sub>2</sub> + a<sub>1</sub> + a<sub>0</sub> + 2<sup>0</sup> = 0 + 0 + +0 + 1 = 1<br>a<sub>4</sub> = a<sub>3</sub> + a<sub>2</sub> + a<sub>1</sub> + 2<sup>1</sup> = 1 + 0 + 0 + 2 = 3<br>a<sub>5</sub> = a<sub>4</sub> + a<sub>3</sub> + a<sub>2</sub> + 2<sup>2</sup> = 3 + 1 + 0 + 4 = 8<br>a<sub>6</sub> = a<sub>5</sub> + a<sub>4</sub> + a<sub>3</sub> + 2<sup>3</sup> = 8 + 3 + 1 + 8 = 20<br>a<sub>7</sub> = a<sub>6</sub> + a<sub>5</sub> + a<sub>4</sub> + 2<sup>4</sup> = 20 + 8 + 3 + 16 = 47

<a id="b11"></a>

Thus there are 47 bit strings of length 7 containing three consecutive 0’s.

<a id="b12"></a>

<strong>10.</strong> First let us solve this problem without using recurrence relations at all. It is clear that the only strings that do not contain the string 01 are those that consist of a string of 1’s follows by a string of 0’s. The string can consist of anywhere from 0 to n 1’s, so the number of such strings is n + 1. All the rest have at least one occurrence of 01. Therefore the number of bit strings that contain 01 is 2<sup>n</sup> −(n + 1). However, this approach does not meet the instructions of this exercise.

[原题](dm-8-1.md#b121)

<a id="b13"></a>

<strong>a)</strong> Let a<sub>n</sub> be the number of bit strings of length n that contain 01. If we want to construct such a string, we could start with a 1 and follow it with a bit string of length n − 1 that contains 01, and there are a<sub>n−1</sub> of these. Alternatively, for any k from 1 to n − 1, we could start with k 0’s, follow this by a 1, and then follow this by any n − k − 1 bits. For each such k there are 2<sup>n−k−1</sup> such strings, since the final bits are free. Therefore the number of such strings is 2<sup>0</sup> + 2<sup>1</sup> + 2<sup>2</sup> + · · · + 2<sup>n−2</sup>, which equals 2<sup>n−1</sup> −1. Thus our recurrence relation is a<sub>n</sub> = a<sub>n−1</sub> + 2<sup>n−1</sup> − 1. It is valid for all n ≥ 2.

<a id="b14"></a>

<strong>b)</strong> The initial conditions are a<sub>0</sub> = a<sub>1</sub> = 0, since no string of length less than 2 can have 01 in it.

<a id="b15"></a>

<strong>c)</strong> We will compute a<sub>2</sub> through a<sub>7</sub> using the recurrence relation:

<a id="b16"></a>

a<sub>2</sub> = a<sub>1</sub> + 2<sup>1</sup> − 1 = 0 + 2 − 1 = 1<br>a<sub>3</sub> = a<sub>2</sub> + 2<sup>2</sup> − 1 = 1 + 4 − 1 = 4<br>a<sub>4</sub> = a<sub>3</sub> + 2<sup>3</sup> − 1 = 4 + 8 − 1 = 11<br>a<sub>5</sub> = a<sub>4</sub> + 2<sup>4</sup> − 1 = 11 + 16 − 1 = 26<br>a<sub>6</sub> = a<sub>5</sub> + 2<sup>5</sup> − 1 = 26 + 32 − 1 = 57<br>a<sub>7</sub> = a<sub>6</sub> + 2<sup>6</sup> − 1 = 57 + 64 − 1 = 120

<a id="b17"></a>

Thus there are 120 bit strings of length 7 containing 01. Note that this agrees with our nonrecursive analysis, since 2<sup>7</sup> − (7 + 1) = 120.

<a id="b18"></a>

<strong>12.</strong> This is identical to Exercise 11, one level deeper.

[原题](dm-8-1.md#b127)

<a id="b19"></a>

<strong>a)</strong> Let a<sub>n</sub> be the number of ways to climb n stairs. In order to climb n stairs, a person must either start with a step of one stair and then climb n − 1 stairs (and this can be done in a<sub>n−1</sub> ways) or else start with a step of two stairs and then climb n − 2 stairs (and this can be done in a<sub>n−2</sub> ways) or else start with a step of three stairs and then climb n − 3 stairs (and this can be done in a<sub>n−3</sub> ways). From this analysis we can immediately write down the recurrence relation, valid for all n ≥ 3: a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub> + a<sub>n−3</sub>.

<a id="b20"></a>

<strong>b)</strong> The initial conditions are a<sub>0</sub> = 1, a<sub>1</sub> = 1, and a<sub>2</sub> = 2, since there is one way to climb no stairs (do nothing), clearly only one way to climb one stair, and two ways to climb two stairs (one step twice or two steps at once). Note that the recurrence relation is the same as that for Exercise 9.

<a id="b21"></a>

<strong>c)</strong> Each term in our sequence {a<sub>n</sub>} is the sum of the previous three terms, so the sequence begins a<sub>0</sub> = 1, a<sub>1</sub> = 1, a<sub>2</sub> = 2, a<sub>3</sub> = 4, a<sub>4</sub> = 7, a<sub>5</sub> = 13, a<sub>6</sub> = 24, a<sub>7</sub> = 44, a<sub>8</sub> = 81. Thus a person can climb a flight of 8 stairs in 81 ways under the restrictions in this problem.

<a id="b22"></a>

<strong>14. a)</strong> Let a<sub>n</sub> be the number of ternary strings that contain two consecutive 0’s. To construct such a string we could start with either a 1 or a 2 and follow with a string containing two consecutive 0’s (and this can be done in 2a<sub>n−1</sub> ways), or we could start with 01 or 02 and follow with a string containing two consecutive 0’s (and this can be done in 2a<sub>n−2</sub> ways), we could start with 00 and follow with any ternary string of length n − 2 (of which there are clearly 3<sup>n−2</sup>). Therefore the recurrence relation, valid for all n ≥ 2, is a<sub>n</sub> = 2a<sub>n−1</sub> + 2a<sub>n−2</sub> + 3<sup>n−2</sup>.

[原题](dm-8-1.md#b134)

<a id="b23"></a>

<strong>b)</strong> Clearly a<sub>0</sub> = a<sub>1</sub> = 0.

<a id="b24"></a>

<strong>c)</strong> We will compute a<sub>2</sub> through a<sub>6</sub> using the recurrence relation:

<a id="b25"></a>

a<sub>2</sub> = 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>0</sup> = 2 · 0 + 2 · 0 + 1 = 1<br>a<sub>3</sub> = 2a<sub>2</sub> + 2a<sub>1</sub> + 3<sup>1</sup> = 2 · 1 + 2 · 0 + 3 = 5<br>a<sub>4</sub> = 2a<sub>3</sub> + 2a<sub>2</sub> + 3<sup>2</sup> = 2 · 5 + 2 · 1 + 9 = 21

<a id="b26"></a>

a<sub>5</sub> = 2a<sub>4</sub> + 2a<sub>3</sub> + 3<sup>3</sup> = 2 · 21 + 2 · 5 + 27 = 79<br>a<sub>6</sub> = 2a<sub>5</sub> + 2a<sub>4</sub> + 3<sup>4</sup> = 2 · 79 + 2 · 21 + 81 = 281

<a id="b27"></a>

Thus there are 281 bit strings of length 6 containing two consecutive 0’s.

<a id="b28"></a>

<strong>16. a)</strong> Let a<sub>n</sub> be the number of ternary strings that contain either two consecutive 0’s or two consecutive 1’s. To construct such a string we could start with a 2 and follow with a string containing either two consecutive 0’s or two consecutive 1’s, and this can be done in a<sub>n−1</sub> ways. There are other possibilities, however. For each k from 0 to n − 2, the string could start with n − 1 − k alternating 0’s and 1’s, followed by a 2, and then be followed by a string of length k containing either two consecutive 0’s or two consecutive 1’s. The number of such strings is 2a<sub>k</sub>, since there are two ways for the initial part to alternate. The other possibility is that the string has no 2’s at all. Then it must consist n − k − 2 alternating 0’s and 1’s, followed by a pair of 0’s or 1’s, followed by any string of length k. There are 2 · 3<sup>k</sup> such strings. Now the sum of these quantities as k runs from 0 to n − 2 is (since this is a geometric progression) 3<sup>n−1</sup> − 1. Putting this all together, we have the following recurrence relation, valid for all n ≥ 2: a<sub>n</sub> = a<sub>n−1</sub> + 2a<sub>n−2</sub> + 2a<sub>n−3</sub> + · · · + 2a<sub>0</sub> + 3<sup>n−1</sup> − 1. (By subtracting this recurrence relation from the same relation with n − 1 substituted for n, we can obtain the following closed form recurrence relation for this problem: a<sub>n</sub> = 2a<sub>n−1</sub> + a<sub>n−2</sub> + 2 · 3<sup>n−2</sup>.)

[原题](dm-8-1.md#b140)

<a id="b29"></a>

<strong>b)</strong> Clearly a<sub>0</sub> = a<sub>1</sub> = 0.

<a id="b30"></a>

<strong>c)</strong> We will compute a<sub>2</sub> through a<sub>6</sub> using the recurrence relation:

<a id="b31"></a>

a<sub>2</sub> = a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>1</sup> − 1 = 0 + 2 · 0 + 3 − 1 = 2<br>a<sub>3</sub> = a<sub>2</sub> + 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>2</sup> − 1 = 2 + 2 · 0 + 2 · 0 + 9 − 1 = 10<br>a<sub>4</sub> = a<sub>3</sub> + 2a<sub>2</sub> + 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>3</sup> − 1 = 10 + 2 · 2 + 2 · 0 + 2 · 0 + 27 − 1 = 40<br>a<sub>5</sub> = a<sub>4</sub> + 2a<sub>3</sub> + 2a<sub>2</sub> + 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>4</sup> − 1 = 40 + 2 · 10 + 2 · 2 + 2 · 0 + 2 · 0 + 81 − 1 = 144<br>a<sub>6</sub> = a<sub>5</sub> + 2a<sub>4</sub> + 2a<sub>3</sub> + 2a<sub>2</sub> + 2a<sub>1</sub> + 2a<sub>0</sub> + 3<sup>5</sup> − 1<br>= 144 + 2 · 40 + 2 · 10 + 2 · 2 + 2 · 0 + 2 · 0 + 243 − 1 = 490

<a id="b32"></a>

Thus there are 490 ternary strings of length 6 containing two consecutive 0’s or two consecutive 1’s.

<a id="b33"></a>

<strong>18. a)</strong> Let a<sub>n</sub> be the number of ternary strings that contain two consecutive symbols that are the same. We will develop a recurrence relation for a<sub>n</sub> by exploiting the symmetry among the three symbols. In particular, it must be the case that a<sub>n</sub>/3 such strings start with each of the three symbols. Now let us see how we might specify a string of length n satisfying the condition. We can choose the first symbol in any of three ways. We can follow this by a string that starts with a different symbol but has in it a pair of consecutive symbols; by what we have just said, there are 2a<sub>n−1</sub>/3 such strings. Alternatively, we can follow the initial symbol by another copy of itself and then any string of length n − 2; there are clearly 3<sup>n−2</sup> such strings. Thus the recurrence relation is a<sub>n</sub> = 3 · ((2a<sub>n−1</sub>/3) + 3<sup>n−2</sup>) = 2a<sub>n−1</sub> + 3<sup>n−1</sup>. It is valid for all n ≥ 2.

[原题](dm-8-1.md#b146)

<a id="b34"></a>

<strong>b)</strong> Clearly a<sub>0</sub> = a<sub>1</sub> = 0.

<a id="b35"></a>

<strong>c)</strong> We will compute a<sub>2</sub> through a<sub>6</sub> using the recurrence relation:

<a id="b36"></a>

a<sub>2</sub> = 2a<sub>1</sub> + 3<sup>1</sup> = 2 · 0 + 3 = 3<br>a<sub>3</sub> = 2a<sub>2</sub> + 3<sup>2</sup> = 2 · 3 + 9 = 15<br>a<sub>4</sub> = 2a<sub>3</sub> + 3<sup>3</sup> = 2 · 15 + 27 = 57<br>a<sub>5</sub> = 2a<sub>4</sub> + 3<sup>4</sup> = 2 · 57 + 81 = 195<br>a<sub>6</sub> = 2a<sub>5</sub> + 3<sup>5</sup> = 2 · 195 + 243 = 633

<a id="b37"></a>

Thus there are 633 bit strings of length 6 containing two consecutive 0’s, 1’s, or 2’s.

<a id="b38"></a>

<strong>20.</strong> We let a<sub>n</sub> be the number of ways to pay a toll of 5n cents. (Obviously there is no way to pay a toll that is not a multiple of 5 cents.)

[原题](dm-8-1.md#b153)

<a id="b39"></a>

<strong>a)</strong> This problem is isomorphic to Exercise 11, so the answer is the same: a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub>, with a<sub>0</sub> = a<sub>1</sub> = 1.

<a id="b40"></a>

<strong>b)</strong> Iterating, we find that a<sub>9</sub> = 55.

<a id="b41"></a>

<strong>22. a)</strong> We start by computing the first few terms to get an idea of what’s happening. Clearly R<sub>1</sub> = 2, since the equator, say, splits the sphere into two hemispheres. Also, R<sub>2</sub> = 4 and R<sub>3</sub> = 8. Let’s try to analyze what happens when the n<sup>th</sup> great circle is added. It must intersect each of the other circles twice (at diametrically opposite points), and each such intersection results in one prior region being split into two regions, as in Exercise 21. There are n − 1 previous great circles, and therefore 2(n − 1) new regions. Therefore R<sub>n</sub> = R<sub>n−1</sub> + 2(n − 1). If we impose the initial condition R<sub>1</sub> = 2, then our values of R<sub>2</sub> and R<sub>3</sub> found above are consistent with this recurrence. Note that R<sub>4</sub> = 14, R<sub>5</sub> = 22, and so on.

[原题](dm-8-1.md#b158)

<a id="b42"></a>

<strong>b)</strong> We follow the usual technique, as in [Exercise 17](dm-2-4.md#b277) in [Section 2.4](dm-2-4.md). In the last line we use the familiar formula for the sum of the first n − 1 positive integers. Note that the formula agrees with the values computed above.

<a id="b43"></a>

R<sub>n</sub> = 2(n − 1) + R<sub>n−1</sub><br>= 2(n − 1) + 2(n − 2) + R<sub>n−2</sub><br>= 2(n − 1) + 2(n − 2) + 2(n − 3) + R<sub>n−3</sub><br>⋮<br>= 2(n − 1) + 2(n − 2) + 2(n − 3) + 2 · 1 + R<sub>1</sub><br>= n(n − 1) + 2 = n<sup>2</sup> − n + 2

<a id="b44"></a>

<strong>24.</strong> Let e<sub>n</sub> be the number of bit sequences of length n with an even number of 0’s. Note that therefore there are 2<sup>n</sup> − e<sub>n</sub> bit sequences with an odd number of 0’s. There are two ways to get a bit string of length n with an even number of 0’s. It can begin with a 1 and be followed by a bit string of length n − 1 with an even number of 0’s, and there are e<sub>n−1</sub> of these; or it can begin with a 0 and be followed by a bit string of length n − 1 with an odd number of 0’s, and there are 2<sup>n−1</sup> − e<sub>n−1</sub> of these. Therefore e<sub>n</sub> = e<sub>n−1</sub> + 2<sup>n−1</sup> − e<sub>n−1</sub>, or simply e<sub>n</sub> = 2<sup>n−1</sup>. See also [Exercise 35](dm-6-4.md#b168) in [Section 6.4](dm-6-4.md).

[原题](dm-8-1.md#b162)

<a id="b45"></a>

<strong>26.</strong> Let a<sub>n</sub> be the number of coverings.

[原题](dm-8-1.md#b164)

<a id="b46"></a>

<strong>a)</strong> We follow the hint. If the right-most domino is positioned vertically, then we have a covering of the leftmost n − 1 columns, and this can be done in a<sub>n−1</sub> ways. If the right-most domino is positioned horizontally, then there must be another domino directly beneath it, and these together cover the last two columns. The first n−2 columns therefore will need to contain a covering by dominoes, and this can be done in a<sub>n−2</sub> ways. Thus we obtain the Fibonacci recurrence a<sub>n</sub> = a<sub>n−1</sub> + a<sub>n−2</sub>.

<a id="b47"></a>

<strong>b)</strong> Clearly a<sub>1</sub> = 1 and a<sub>2</sub> = 2.

<a id="b48"></a>

<strong>c)</strong> The sequence we obtain is just the Fibonacci sequence, shifted by one. The sequence is thus 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584,..., so the answer to this part is 2584.

<a id="b49"></a>

<strong>28.</strong> The initial conditions are of course true. We prove the recurrence relation by induction on n, starting with base cases n = 5 and n = 6, in which cases we find 5f<sub>1</sub> + 3f<sub>0</sub> = 5 = f<sub>5</sub> and 5f<sub>2</sub> + 3f<sub>1</sub> = 8 = f<sub>6</sub>. Assume the inductive hypothesis. Then we have 5f<sub>n−4</sub> + 3f<sub>n−5</sub> = 5(f<sub>n−5</sub> + f<sub>n−6</sub>) + 3(f<sub>n−6</sub> + f<sub>n−7</sub>) = (5f<sub>n−5</sub> +3f<sub>n−6</sub>)+(5f<sub>n−6</sub> +3f<sub>n−7</sub>) = f<sub>n−1</sub> +f<sub>n−2</sub> = f<sub>n</sub> (we used both the inductive hypothesis and the recursive definition of the Fibonacci numbers). Finally, we prove that f<sub>5n</sub> is divisible by 5 by induction on n. It is true for n = 1, since f<sub>5</sub> = 5 is divisible by 5. Assume that it is true for f<sub>5n</sub>. Then f<sub>5(n+1)</sub> = f<sub>5n+5</sub> = 5f<sub>5n+1</sub> + 3f<sub>5n</sub> is divisible by 5, since both summands in this expression are divisible by 5.

[原题](dm-8-1.md#b170)

<a id="b50"></a>

<strong>30. a)</strong> We do this systematically, based on the position of the outermost dot, working from left to right:

[原题](dm-8-1.md#b174)

<a id="b51"></a>

x<sub>0</sub> · (x<sub>1</sub> · (x<sub>2</sub> · (x<sub>3</sub> · x<sub>4</sub>)))<br>x<sub>0</sub> · (x<sub>1</sub> · ((x<sub>2</sub> · x<sub>3</sub>) · x<sub>4</sub>))

<a id="b52"></a>

x<sub>0</sub> · ((x<sub>1</sub> · x<sub>2</sub>) · (x<sub>3</sub> · x<sub>4</sub>))<br>x<sub>0</sub> · ((x<sub>1</sub> · (x<sub>2</sub> · x<sub>3</sub>)) · x<sub>4</sub>)<br>x<sub>0</sub> · (((x<sub>1</sub> · x<sub>2</sub>) · x<sub>3</sub>) · x<sub>4</sub>)<br>(x<sub>0</sub> · x<sub>1</sub>) · (x<sub>2</sub> · (x<sub>3</sub> · x<sub>4</sub>))<br>(x<sub>0</sub> · x<sub>1</sub>) · ((x<sub>2</sub> · x<sub>3</sub>) · x<sub>4</sub>)<br>(x<sub>0</sub> · (x<sub>1</sub> · x<sub>2</sub>)) · (x<sub>3</sub> · x<sub>4</sub>)<br>((x<sub>0</sub> · x<sub>1</sub>) · x<sub>2</sub>) · (x<sub>3</sub> · x<sub>4</sub>)<br>(x<sub>0</sub> · (x<sub>1</sub> · (x<sub>2</sub> · x<sub>3</sub>))) · x<sub>4</sub><br>(x<sub>0</sub> · ((x<sub>1</sub> · x<sub>2</sub>) · x<sub>3</sub>)) · x<sub>4</sub><br>((x<sub>0</sub> · x<sub>1</sub>) · (x<sub>2</sub> · x<sub>3</sub>)) · x<sub>4</sub><br>((x<sub>0</sub> · (x<sub>1</sub> · x<sub>2</sub>)) · x<sub>3</sub>) · x<sub>4</sub><br>(((x<sub>0</sub> · x<sub>1</sub>) · x<sub>2</sub>) · x<sub>3</sub>) · x<sub>4</sub>

<a id="b53"></a>

<strong>b)</strong> We know from Example 5 that C<sub>0</sub> = 1, C<sub>1</sub> = 1, and C<sub>3</sub> = 5. It is also easy to see that C<sub>2</sub> = 2, since there are only two ways to parenthesize the product of three numbers. Therefore the recurrence relation tells us that C<sub>4</sub> = C<sub>0</sub>C<sub>3</sub> + C<sub>1</sub>C<sub>2</sub> + C<sub>2</sub>C<sub>1</sub> + C<sub>3</sub>C<sub>0</sub> = 1 · 5 + 1 · 2 + 2 · 1 + 5 · 1 = 14. We have the correct number of solutions listed above.

<a id="b54"></a>

<strong>c)</strong> Here n = 4, so the formula gives $\frac15 C(8,4)=\frac15\cdot 8\cdot 7\cdot 6\cdot 5/4!=14$.

<a id="b55"></a>

<strong>32.</strong> We let a<sub>n</sub> be the number of moves required for this puzzle.

[原题](dm-8-1.md#b179)

<a id="b56"></a>

<strong>a)</strong> In order to move the bottom disk off peg 1, we must have transferred the other n − 1 disks to peg 3 (since we must move the bottom disk to peg 2); this will require a<sub>n−1</sub> steps. Then we can move the bottom disk to peg 2 (one more step). Our goal, though, was to move it to peg 3, so now we must move the other n − 1 disks from peg 3 back to peg 1, leaving the bottom disk quietly resting on peg 2. By symmetry, this again takes a<sub>n−1</sub> steps. One more step lets us move the bottom disk from peg 2 to peg 3. Now it takes a<sub>n−1</sub> steps to move the remaining disks from peg 1 to peg 3. So our recurrence relation is a<sub>n</sub> = 3a<sub>n−1</sub> + 2. The initial condition is of course that a<sub>0</sub> = 0.

<a id="b57"></a>

<strong>b)</strong> Computing the first few values, we find that a<sub>1</sub> = 2, a<sub>2</sub> = 8, a<sub>3</sub> = 26, and a<sub>4</sub> = 80. It appears that a<sub>n</sub> = 3<sup>n</sup> − 1. This is easily verified by induction: The base case is a<sub>0</sub> = 3<sup>0</sup> − 1 = 1 − 1 = 0, and 3a<sub>n−1</sub> + 2 = 3 · (3<sup>n−1</sup> − 1) + 2 = 3<sup>n</sup> − 3 + 2 = 3<sup>n</sup> − 1 = a<sub>n</sub>.

<a id="b58"></a>

<strong>c)</strong> The only choice in distributing the disks is which peg each disk goes on, since the order of the disks on a given peg is fixed. Since there are three choices for each disk, the answer is 3<sup>n</sup>.

<a id="b59"></a>

<strong>d)</strong> The puzzle involves 1 + a<sub>n</sub> = 3<sup>n</sup> arrangements of disks during its solution—the initial arrangement and the arrangement after each move. None of these arrangements can repeat a previous arrangement, since if it did so, there would have been no point in making the moves between the two occurrences of the same arrangement. Therefore these 3<sup>n</sup> arrangements are all distinct. We saw in part (c) that there are exactly 3<sup>n</sup> arrangements, so every arrangement was used.

<a id="b60"></a>

<strong>34.</strong> If we follow the hint, then it certainly looks as if J(n) = 2k + 1, where k is the amount left over after the largest possible power of 2 has been subtracted from n (i.e., n = 2<sup>m</sup> + k and k &lt; 2<sup>m</sup>).

[原题](dm-8-1.md#b186)

<a id="b61"></a>

<strong>36.</strong> The basis step is trivial, since when n = 1 = 2<sup>0</sup> + 0, the conjecture in Exercise 34 states that J(n) = 2 · 0 + 1 = 1, which is correct. For the inductive step, we look at two cases, depending on whether there are an even or an odd number of players. If there are 2n players, suppose that 2n = 2<sup>m</sup> + k, as in the hint for Exercise 34. Then k must be even and we can write n = 2<sup>m−1</sup> + (k/2), and k/2 &lt; 2<sup>m−1</sup>. By the inductive hypothesis, J(n) = 2(k/2) + 1 = k + 1. Then by the recurrence relation from Exercise 35, J(2n) = 2J(n) − 1 = 2(k + 1) − 1 = 2k + 1, as desired. For the other case, assume that there are 2n + 1 players, and again write 2n + 1 = 2<sup>m</sup> + k, as in the hint for Exercise 34. Then k must be odd and we can write n = 2<sup>m−1</sup> + (k − 1)/2, where (k − 1)/2 &lt; 2<sup>m−1</sup>. By the inductive hypothesis, J(n) = 2((k − 1)/2) + 1 = k. Then by the recurrence relation from Exercise 35, J(2n + 1) = 2J(n) + 1 = 2k + 1, as desired.

[原题](dm-8-1.md#b188)

<a id="b62"></a>

<strong>38.</strong> Since we can only move one disk at a time, we need one move to lift the smallest disk off the middle disk, and another to lift the middle disk off the largest. Similarly, we need two moves to rejoin these disks. And of course we need at least one move to get the largest disk off peg 1. Therefore we can do no better than five moves. To see that this is possible, we just make the obvious moves (disk 1 is the smallest, and $a\xrightarrow{b}c$ means to move disk b from peg a to peg $c\colon\ 1\xrightarrow{1}2,1\xrightarrow{2}3,1\xrightarrow{3}4,3\xrightarrow{2}4,2\xrightarrow{1}4$.

[原题](dm-8-1.md#b191)

<a id="b63"></a>

<strong>40.</strong> In our notation (see Exercise 38), disk 1 is the smallest, disk n is the largest, and $a\xrightarrow{b}c$ means to move disk b from peg a to peg c.

[原题](dm-8-1.md#b193)

<a id="b64"></a>

<strong>a)</strong> According to the algorithm, we take k = 3, since 5 is between the triangular numbers t<sub>2</sub> = 3 and t<sub>3</sub> = 6. The moves are to first move 5 − 3 = 2 disks from peg 1 to peg $2\ (1\xrightarrow{1}3,1\xrightarrow{2}2,3\xrightarrow{1}2)$, then working with pegs 1, 3, and 4 move disks 3, 4, and 5 to peg $4\ (1\xrightarrow{3}4,1\xrightarrow{4}3,4\xrightarrow{3}3,1\xrightarrow{5}4,3\xrightarrow{3}1,3\xrightarrow{4}4,1\xrightarrow{3}4)$, and then move disks 1 and 2 from peg 2 to peg $4\ (2\xrightarrow{1}3,2\xrightarrow{2}4,3\xrightarrow{1}4)$. Note that this took 13 moves in all.

<a id="b65"></a>

<strong>b)</strong> According to the algorithm, we take k = 3, since 6 is between the triangular numbers t<sub>2</sub> = 3 and t<sub>3</sub> = 6. The moves are to first move 6−3 = 3 disks from peg 1 to peg $2\ (1\xrightarrow{1}3,1\xrightarrow{2}4,1\xrightarrow{3}2,4\xrightarrow{2}2,3\xrightarrow{1}2)$, then working with pegs 1, 3, and 4 move disks 4, 5, and 6 to peg $4\ (1\xrightarrow{4}4,1\xrightarrow{5}3,4\xrightarrow{4}3,1\xrightarrow{6}4,3\xrightarrow{4}1,3\xrightarrow{5}4$, $1\xrightarrow{4}4)$, and then move disks 1, 2, and 3 from peg 2 to peg $4\ (2\xrightarrow{1}3,2\xrightarrow{2}1,2\xrightarrow{3}4,1\xrightarrow{2}4,3\xrightarrow{1}4)$. Note that this took 17 moves in all.

<a id="b66"></a>

<strong>c)</strong> According to the algorithm, we take k = 4, since 7 is between the triangular numbers t<sub>3</sub> = 6 and t<sub>4</sub> = 10. The moves are to first move 7 − 4 = 3 disks from peg 1 to peg 2 (five moves, as in part (b)), then working with pegs 1, 3, and 4 move disks 4, 5, 6, and 7 to peg 4 (15 moves, using the usual Tower of Hanoi algorithm), and then move disks 1, 2, and 3 from peg 2 to peg 4 (again five moves, as in part (b)). Note that this took 25 moves in all.

<a id="b67"></a>

<strong>d)</strong> According to the algorithm, we take k = 4, since 8 is between the triangular numbers t<sub>3</sub> = 6 and t<sub>4</sub> = 10. The moves are to first move 8 − 4 = 4 disks from peg 1 to peg 2 (nine moves, as in Exercise 39, with peg 2 playing the role of peg 4), then working with pegs 1, 3, and 4 move disks 5, 6, 7, and 8 to peg 4 (15 moves, using the usual Tower of Hanoi algorithm), and then move disks 1, 2, 3, and 4 from peg 2 to peg 4 (again nine moves, as above). Note that this took 33 moves in all.

<a id="b68"></a>

<strong>42.</strong> To clarify the problem, we note that k is chosen to be the smallest nonnegative integer such that n ≤ k(k+1)/2. If n − 1 ≠ k(k − 1)/2, then this same value of k applies to n − 1 as well; otherwise the value for n − 1 is k − 1. If n − 1 ≠ k(k − 1)/2, it also follows by subtracting k from both sides of the inequality that the smallest nonnegative integer m such that n − k ≤ m(m + 1)/2 is m = k − 1, so k − 1 is the value selected by the Frame–Stewart algorithm for n − k. Now we proceed by induction, the basis steps being trivial. There are two cases for the inductive step. If n − 1 ≠ k(k − 1)/2, then we have from the recurrence relation in Exercise 41 that R(n) = 2R(n − k) + 2<sup>k</sup> − 1 and R(n − 1) = 2R(n − k − 1) + 2<sup>k</sup> − 1. Subtracting yields R(n) − R(n − 1) = 2(R(n − k) − R(n − k − 1)). Since k − 1 is the value selected for n − k, the inductive hypothesis tells us that this difference is 2·2<sup>k−2</sup> = 2<sup>k−1</sup>, as desired. On the other hand, if n−1 = k(k −1)/2, then R(n) − R(n − 1) = 2R(n − k) + 2<sup>k</sup> − 1 − (2R(n − 1 − (k − 1)) + 2<sup>k−1</sup> − 1 = 2<sup>k−1</sup>.

[原题](dm-8-1.md#b199)

<a id="b69"></a>

<strong>44.</strong> Since the Frame–Stewart algorithm solves the puzzle, the number of moves it uses, R(n), is an upper bound to the number of moves needed to solve the puzzle. By Exercise 43 we have a recurrence or formula for these numbers. The table below shows n, the corresponding k and t<sub>k</sub>, and R(n).

[原题](dm-8-1.md#b202)

<a id="b70"></a>

| n | k | t<sub>k</sub> | R(n) |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 2 | 2 | 3 | 3 |
| 3 | 2 | 3 | 5 |
| 4 | 3 | 6 | 9 |

<a id="b71"></a>

| n | k | t<sub>k</sub> | R(n) |
| --- | --- | --- | --- |
| 5 | 3 | 6 | 13 |
| 6 | 3 | 6 | 17 |
| 7 | 4 | 10 | 25 |
| 8 | 4 | 10 | 33 |
| 9 | 4 | 10 | 41 |
| 10 | 4 | 10 | 49 |
| 11 | 5 | 15 | 65 |
| 12 | 5 | 15 | 81 |
| 13 | 5 | 15 | 97 |
| 14 | 5 | 15 | 113 |
| 15 | 5 | 15 | 129 |
| 16 | 6 | 21 | 161 |
| 17 | 6 | 21 | 193 |
| 18 | 6 | 21 | 225 |
| 19 | 6 | 21 | 257 |
| 20 | 6 | 21 | 289 |
| 21 | 6 | 21 | 321 |
| 22 | 7 | 28 | 353 |
| 23 | 7 | 28 | 417 |
| 24 | 7 | 28 | 481 |
| 25 | 7 | 28 | 545 |

<a id="b72"></a>

<strong>46. a)</strong> ∇a<sub>n</sub> = 4 − 4 = 0 <strong>b)</strong> ∇a<sub>n</sub> = 2n − 2(n − 1) = 2

[原题](dm-8-1.md#b208)

<a id="b73"></a>

<strong>c)</strong> ∇a<sub>n</sub> = n<sup>2</sup> − (n − 1)<sup>2</sup> = 2n − 1 <strong>d)</strong> ∇a<sub>n</sub> = 2<sup>n</sup> − 2<sup>n−1</sup> = 2<sup>n−1</sup>

<a id="b74"></a>

<strong>48.</strong> This follows immediately (by algebra) from the definition.

[原题](dm-8-1.md#b214)

<a id="b75"></a>

<strong>50.</strong> We prove this by induction on k. The case k = 1 was Exercise 48. Assume the inductive hypothesis, that a<sub>n−k</sub> can be expressed in terms of a<sub>n</sub>, ∇a<sub>n</sub>, . . . , ∇<sup>k</sup>a<sub>n</sub>, for all n. We will show that a<sub>n−(k+1)</sub> can be expressed in terms of a<sub>n</sub>, ∇a<sub>n</sub>, . . . , ∇<sup>k</sup>a<sub>n</sub>, ∇<sup>k+1</sup>a<sub>n</sub>. Note from the definitions that a<sub>n−1</sub> = a<sub>n</sub>−∇a<sub>n</sub> and that ∇<sup>i</sup>a<sub>n−1</sub> = ∇<sup>i</sup>a<sub>n</sub>−∇<sup>i+1</sup>a<sub>n</sub> for all i. By the inductive hypothesis, we know that a<sub>(n−1)−k</sub> (which is just a<sub>n−(k+1)</sub> rewritten) can be expressed as f(a<sub>n−1</sub>, ∇a<sub>n−1</sub>, . . . , ∇<sup>k</sup>a<sub>n−1</sub>) = f(a<sub>n</sub>−∇a<sub>n</sub>, ∇a<sub>n</sub>−∇<sup>2</sup>a<sub>n</sub>, . . . , ∇<sup>k</sup>a<sub>n</sub>−∇<sup>k+1</sup>a<sub>n</sub>)— exactly what we wished to show. Note that in fact all the equations involved are linear.

[原题](dm-8-1.md#b216)

<a id="b76"></a>

<strong>52.</strong> By Exercise 50, each a<sub>n−i</sub> can be so expressed (as a linear function), so the entire recurrence relation a<sub>n</sub> = c<sub>1</sub>a<sub>n−1</sub> + c<sub>2</sub>a<sub>n−2</sub> + · · · + c<sub>k</sub>a<sub>n−k</sub> can be written as a<sub>n</sub> = c<sub>1</sub>f<sub>1</sub> + c<sub>2</sub>f<sub>2</sub> + · · · + c<sub>k</sub>f<sub>k</sub>, where each f<sub>i</sub> is a linear expression involving a<sub>n</sub>, ∇a<sub>n</sub>, . . . , ∇<sup>k</sup>a<sub>n</sub>. This gives us the desired difference equation.

[原题](dm-8-1.md#b218)

<a id="b77"></a>

<strong>54.</strong> This problem is solved as part of Exercise 55.

[原题](dm-8-1.md#b220)

<a id="b78"></a>

<strong>56. a)</strong> If all the terms are nonnegative, then the more terms we have, the larger the sum. A sequence such as 5, −2 shows that the maximum might not be achieved by taking all the terms if some are negative; in this example the maximum is achieved by taking just the first term, and taking all the terms gives a smaller sum.

[原题](dm-8-1.md#b226)

<a id="b79"></a>

<strong>b)</strong> If the string of consecutive terms must end at a<sub>k</sub>, then either it consists just of a<sub>k</sub> or it consists of a string of consecutive terms ending at a<sub>k−1</sub> followed by a<sub>k</sub>. If we want the largest such sum in the second case, then we must take the largest sum of consecutive terms ending at a<sub>k−1</sub>. Therefore the given recurrence relation must hold.

<a id="b80"></a>

<strong>c)</strong> We compute and store the values M(k) using the recurrence relation in part (b). We could also store, for each k, the starting point of the string of numbers ending at position k that achieves the maximum sum. This would not only give us the sum but also tell us which terms to add to achieve it. Note also that the max function will choose the first argument if and only if M(k − 1) is positive (or nonnegative).

<a id="b81"></a>

```
procedure max sum(a₁, a₂,..., a_{n} : real numbers)
M (1) := a₁
for k := 2 to n
    M (k) := max(M(k − 1) + a_{k}, a_{k})
return M(n)
```

<a id="b82"></a>

<strong>d)</strong> The successive values for M(k) are 2, −1 (because −3 + 2 &gt; −3), 4 (because 4 &gt; −1 + 4), 5 (because 4 + 1 &gt; 1), 3 (because 5 + (−2) &gt; −2), and 6 (because 3 + 3 &gt; 3).

<a id="b83"></a>

<strong>e)</strong> The algorithm has just the one loop containing a few arithmetic steps, iterated O(n) times.
