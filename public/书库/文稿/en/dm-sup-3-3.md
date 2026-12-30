# 3.3 Complexity of Algorithms

原版第 14–17 页 · [中文](../zh/dm-sup-3-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> The statement t := t + i + j is executed n<sup>2</sup> times, so the number of operations is O(n<sup>2</sup>). (Specifically, 2n<sup>2</sup> additions are used, not counting any arithmetic needed for bookkeeping in the loops.)

[原题](dm-3-3.md#b115)

<a id="b1"></a>

<strong>4.</strong> The value of i keeps doubling, so the loop terminates after k iterations as soon as 2<sup>k</sup> &gt; n. The value of k that makes this happen is O(log n), because 2<sup>logn</sup> = n. Within the loop there are two additions or multiplications, so the answer to the question is O(log n).

[原题](dm-3-3.md#b118)

<a id="b2"></a>

<strong>6. a)</strong> We can sort the first four elements by copying the steps in [Algorithm 5](dm-3-1.md#b81) of [Section 3.1](dm-3-1.md) but only up to j = 4.

[原题](dm-3-3.md#b121)

<a id="b3"></a>

```
procedure sort four(a₁, a₂,..., a_{n} : real numbers)
for j := 2 to 4
    i := 1
    while a_{j} > a_{i}
        i := i + 1
    m := a_{j}
    for k := 0 to j − i − 1
        a_{j−k} := a_{j−k−1}
    a_{i} := m
```

<a id="b4"></a>

<strong>b)</strong> Only a (small) finite number of steps are performed here, regardless of the length of the list, so this algorithm has complexity O(1).

<a id="b5"></a>

<strong>8.</strong> If we successively square k times, then we have computed $x^{2^k}$. Thus we can compute $x^{2^k}$ with only k multiplications, rather than the 2<sup>k</sup> −1 multiplications that the naive algorithm would require, so this method is much more efficient.

[原题](dm-3-3.md#b124)

<a id="b6"></a>

<strong>10. a)</strong> By the way that S − 1 is defined, it is clear that S ∧ (S − 1) is the same as S except that the rightmost 1 bit has been changed to a 0. Thus we add 1 to <em>count</em> for every one bit (since we stop as soon as S = 0, i.e., as soon as S consists of just 0 bits).

[原题](dm-3-3.md#b126)

<a id="b7"></a>

<strong>b)</strong> Obviously the number of bitwise <em>AND</em> operations is equal to the final value of <em>count</em>, i.e., the number of one bits in S.

<a id="b8"></a>

<strong>12. a)</strong> There are three loops, each nested inside the next. The outer loop is executed n times, the middle loop is executed at most n times, and the inner loop is executed at most n times. Therefore the number of times the one statement inside the inner loop is executed is at most n<sup>3</sup>. This statement requires one comparison, so the total number of comparisons is O(n<sup>3</sup>).

[原题](dm-3-3.md#b132)

<a id="b9"></a>

<strong>b)</strong> We follow the hint, not worrying about the fractions that might result from roundoff when dividing by 2 or 4 (these don’t affect the final answer in big-Omega terms). The outer loop is executed at least n/4 times, once for each value of i from 1 to n/4 (we ignore the rest of the values of i). The middle loop is executed at least n/4 times, once for each value of j from 3n/4 to n. The inner loop for these values of i and j is executed at least (3n/4) − (n/4) = n/2 times. Therefore the statement within the inner loop, which requires one comparison, is executed at least (n/4)(n/4)(n/2) = n<sup>3</sup>/32 times, which is Ω(n<sup>3</sup>). The second statement follows by definition.

> 校注　三个循环次数相乘应得 (n/4)(n/4)(n/2) = n³/32，原页右端漏印了指数 3。后面的 Ω(n³) 正确。

<a id="b10"></a>

<strong>14. a)</strong> Initially y := 3. For i = 1 we set y to 3 · 2 + 1 = 7. For i = 2 we set y to 7 · 2 + 1 = 15, and we are done.

[原题](dm-3-3.md#b141)

<a id="b11"></a>

<strong>b)</strong> There is one multiplication and one addition for each of the n passes through the loop, so there are n multiplications and n additions in all.

<a id="b12"></a>

<strong>16.</strong> If each bit operation takes 10<sup>−11</sup> second, then we can carry out 10<sup>11</sup> bit operations per second, and therefore 60 · 60 · 24 · 10<sup>11</sup> = 864 · 10<sup>13</sup> bit operations per day. Therefore in each case we want to solve the inequality f(n) = 864 · 10<sup>13</sup> for n and round down to an integer. Obviously a calculator or computer software will come in handy here.

[原题](dm-3-3.md#b152)

<a id="b13"></a>

<strong>a)</strong> If log n = 864 · 10<sup>13</sup>, then $n=2^{864\cdot 10^{13}}$, which is an unfathomably huge number.

<a id="b14"></a>

<strong>b)</strong> If 1000n = 864 · 10<sup>13</sup>, then n = 864 · 10<sup>10</sup>, which is still a very large number.

<a id="b15"></a>

<strong>c)</strong> If n<sup>2</sup> = 864 · 10<sup>13</sup>, then $n=\sqrt {864\cdot 10^{13}}$, which works out to about 9.3 · 10<sup>7</sup>.

<a id="b16"></a>

<strong>d)</strong> If 1000n<sup>2</sup> = 864 · 10<sup>13</sup>, then $n=\sqrt {864\cdot 10^{10}}$, which works out to about 2.9 · 10<sup>6</sup>.

<a id="b17"></a>

<strong>e)</strong> If n<sup>3</sup> = 864 · 10<sup>13</sup>, then n = (864 · 10<sup>13</sup>)<sup>1/3</sup>, which works out to about 2.1 · 10<sup>5</sup>.

<a id="b18"></a>

<strong>f)</strong> If 2<sup>n</sup> = 864 · 10<sup>13</sup>, then n = ⌊log(864 · 10<sup>13</sup>)⌋ = 52. (Remember, we are taking log to the base 2.)

<a id="b19"></a>

<strong>g)</strong> If 2<sup>2n</sup> = 864 · 10<sup>13</sup>, then n = ⌊log(864 · 10<sup>13</sup>)/2⌋ = 26.

<a id="b20"></a>

<strong>h)</strong> If $2^{2^n}=864\cdot 10^{13}$, then n = ⌊log(log(864 · 10<sup>13</sup>))⌋ = 5.

<a id="b21"></a>

<strong>18.</strong> We are asked to compute (2n<sup>2</sup> + 2<sup>n</sup>) · 10<sup>−9</sup> for each of these values of n. When appropriate, we change the units from seconds to some larger unit of time.

[原题](dm-3-3.md#b169)

<a id="b22"></a>

<strong>a)</strong> 1.224 × 10<sup>−6</sup> seconds <strong>b)</strong> approximately 1.05 × 10<sup>−3</sup> seconds

<a id="b23"></a>

<strong>c)</strong> approximately 1.13 × 10<sup>6</sup> seconds, which is about 13 days (nonstop)

<a id="b24"></a>

<strong>d)</strong> approximately 1.27 × 10<sup>21</sup> seconds, which is about 4 × 10<sup>13</sup> years (nonstop)

<a id="b25"></a>

<strong>20.</strong> In each case we want to compare the function evaluated at 2n to the function evaluated at n. The most desirable form of the comparison (subtraction or division) will vary.

[原题](dm-3-3.md#b178)

<a id="b26"></a>

<strong>a)</strong> Notice that

<a id="b27"></a>

$$
\log\log 2n-\log\log n=\log\frac{\log 2+\log n}{\log n}=\log\frac{1+\log n}{\log n}.
$$

<a id="b28"></a>

If n is large, the fraction in this expression is approximately equal to 1, and therefore the expression is approximately equal to 0. In other words, hardly any extra time is required. For example, in going from n = 1024 to n = 2048, the number of extra milliseconds is log 11/10 ≈ 0.14.

<a id="b29"></a>

<strong>b)</strong> Here we have $\log 2n-\log n=\log\frac{2n}{n}=\log2=1$. One extra millisecond is required, independent of n.

<a id="b30"></a>

<strong>c)</strong> This time it makes more sense to use a ratio comparison, rather than a difference comparison. Because 100(2n)/(100n) = 2, we conclude that twice as much time is needed for the larger problem.

<a id="b31"></a>

<strong>d)</strong> The controlling factor here is n, rather than log n, so again we look at the ratio:

<a id="b32"></a>

$$
\frac{2n\log(2n)}{n\log n}=2\cdot\frac{1+\log n}{\log n}
$$

<a id="b33"></a>

For large n, the final fraction is approximately 1, so we can say that the time required for 2n is a bit more than twice what it is for n.

<a id="b34"></a>

<strong>e)</strong> Because (2n)<sup>2</sup>/n<sup>2</sup> = 4, we see that four times as much time is required for the larger problem.

<a id="b35"></a>

<strong>f)</strong> Because (3n)<sup>2</sup>/n<sup>2</sup> = 9, we see that nine times as much time is required for the larger problem.

<a id="b36"></a>

<strong>g)</strong> The relevant ratio is 2<sup>2n</sup>/2<sup>n</sup>, which equals 2<sup>n</sup>. If n is large, then this is a huge number. For example, in going from n = 10 to n = 20, the number of milliseconds increases over 1000-fold.

<a id="b37"></a>

<strong>22. a)</strong> The number of comparisons does not depend on the values of a<sub>1</sub> through a<sub>n</sub>. Exactly 2n−1 comparisons are used, as was determined in Example 1. In other words, the best case performance is O(n).

[原题](dm-3-3.md#b194)

<a id="b38"></a>

<strong>b)</strong> In the best case x = a<sub>1</sub>. We saw in Example 4 that three comparisons are used in that case. The best case performance, then, is O(1).

<a id="b39"></a>

<strong>c)</strong> It is hard to give an exact answer, since it depends on the binary representation of the number n, among other things. In any case, the best case performance is really not much different from the worst case performance, namely O(log n), since the list is essentially cut in half at each iteration, and the algorithm does not stop until the list has only one element left in it.

<a id="b40"></a>

<strong>24. a)</strong> In order to find the maximum element of a list of n elements, we need to make at least n−1 comparisons, one to rule out each of the other elements. Since [Algorithm 1](dm-3-1.md#b21) in [Section 3.1](dm-3-1.md) used just this number (not counting bookkeeping), it is optimal.

[原题](dm-3-3.md#b199)

<a id="b41"></a>

<strong>b)</strong> Linear search is not optimal, since we found that binary search was more efficient. This assumes that we can be given the list already sorted into increasing order.

<a id="b42"></a>

<strong>26.</strong> We will count comparisons of elements in the list to x. (This ignores comparisons of subscripts, but since we are only interested in a big-<em>O</em> analysis, no harm is done.) Furthermore, we will assume that the number of elements in the list is a power of 4, say n = 4<sup>k</sup>. Just as in the case of binary search, we need to determine the maximum number of times the <strong>while</strong> loop is iterated. Each pass through the loop cuts the number of elements still being considered (those whose subscripts are from i to j) by a factor of 4. Therefore after k iterations, the active portion of the list will have length 1; that is, we will have i = j. The loop terminates at this point. Now each iteration of the loop requires two comparisons in the worst case (one with a<sub>m</sub> and one with either a<sub>l</sub> or a<sub>u</sub>). Three more comparisons are needed at the end. Therefore the number of comparisons is 2k + 3, which is O(k). But k = log<sub>4</sub> n, which is O(log n) since logarithms to different bases differ only by multiplicative constants, so the time complexity of this algorithm (in all cases, not just the worst case) is O(log n).

[原题](dm-3-3.md#b203)

<a id="b43"></a>

<strong>28.</strong> The algorithm we gave for finding all the modes essentially just goes through the list once, doing a little bookkeeping at each step. In particular, between any two successive executions of the statement <em>i</em>:= i + 1 there are at most about eight operations (such as comparing <em>count</em> with <em>modecount</em>, or reinitializing <em>value</em>). Therefore at most about 8n steps are done in all, so the time complexity in all cases is O(n).

[原题](dm-3-3.md#b205)

<a id="b44"></a>

<strong>30.</strong> The algorithm we gave is clearly of linear time complexity, i.e., O(n), since we were able to keep updating the sum of previous terms, rather than recomputing it each time. This applies in all cases, not just the worst case.

[原题](dm-3-3.md#b207)

<a id="b45"></a>

<strong>32.</strong> The algorithm read through the list once and did a bounded amount of work on each term. Looked at another way, only a bounded amount of work was done between increments of j in the algorithm given in the solution. Thus the complexity is O(n).

[原题](dm-3-3.md#b209)

<a id="b46"></a>

<strong>34.</strong> It takes n−1 comparisons to find the least element in the list, then n−2 comparisons to find the least element among the remaining elements, and so on. Thus the total number of comparisons is (n−1)+(n−2)+· · ·+2+1 = n(n − 1)/2, which is O(n<sup>2</sup>).

[原题](dm-3-3.md#b211)

<a id="b47"></a>

<strong>36.</strong> The index variable for the outer loop, s, takes on n − m + 1 values. Note that since the first character of the pattern does not occur in the text, the <strong>while</strong> loop is never repeated. So each time through the outer loop, we need a comparison to see if the <strong>for</strong> loop is complete, two comparisons to test the condition on the <strong>while</strong> loop, and then one comparison to test the <strong>if</strong> statement. So the total number of comparisons is 4(n − m + 1).

[原题](dm-3-3.md#b213)

<a id="b48"></a>

<strong>38. a)</strong> The first of the algorithms for testing whether two strings are anagrams looped through each character of the strings and incremented a count of the number of times the letter appears. The ‘<em>index</em>’ procedure and updating the count require constant time for each character in the strings, so the first step of the algorithm is O(n). The second step is constant time, since it compares the count for each letter of the alphabet. So the whole algorithm is O(n).

[原题](dm-3-3.md#b215)

<a id="b49"></a>

<strong>b)</strong> The second algorithm sorts the characters of the string, which is at best O(n log n), and then compares the alphabetized strings, which is O(n). So the algorithm is O(n log n).

<a id="b50"></a>

<strong>40.</strong> Each iteration (determining whether we can use a coin of a given denomination) takes a bounded amount of time, and there are at most n iterations, since each iteration decreases the number of cents remaining. Therefore there are O(n) comparisons.

[原题](dm-3-3.md#b217)

<a id="b51"></a>

<strong>42.</strong> First we sort the talks by earliest end time; this takes O(n log n) time if there are n talks. We initialize a variable <em>opentime</em> to be 0; it will be updated whenever we schedule another talk to be the time at which that talk ends. Next we go through the list of talks in order, and for each talk we see whether its start time does not precede <em>opentime</em> (we already know that its ending time exceeds <em>opentime</em>). If so, then we schedule that talk and update <em>opentime</em> to be its ending time. This all takes O(1) time per talk, so the entire process after the initial sort has time complexity O(n). Combining this with the initial sort, we get an overall time complexity of O(n log n).

[原题](dm-3-3.md#b220)

<a id="b52"></a>

<strong>44. a)</strong> The bubble sort algorithm uses about n<sup>2</sup>/2 comparisons for a list of length n, and (2n)<sup>2</sup>/2 = 2n<sup>2</sup> comparisons for a list of length 2n. Therefore the number of comparisons goes up by a factor of 4.

[原题](dm-3-3.md#b224)

<a id="b53"></a>

<strong>b)</strong> The analysis is the same as for bubble sort.

<a id="b54"></a>

<strong>c)</strong> The analysis is the same as for bubble sort.

<a id="b55"></a>

<strong>d)</strong> The binary insertion sort algorithm uses about Cn log n comparisons for a list of length n, where C is a constant. Therefore it uses about C · 2n log 2n = C · 2n log 2 + C · 2n log n = C · 2n + C · 2n log n comparisons for a list of length 2n. Therefore the number of comparisons increases by about a factor of 2 (for large n, the first term is small compared to the second and can be ignored).

<a id="b56"></a>

<strong>46.</strong> In an n×n upper-triangular matrix, all entries a<sub>ij</sub> are zero unless i ≤ j. Therefore we can store such matrices in about half the space that would be required to store an ordinary n×n matrix. In implementing something like Algorithm 1, then, we need only do the computations for those values of the indices that can produce nonzero entries. The following algorithm does this. We follow the usual notation: <strong>A</strong> = \[a<sub>ij</sub>\] and <strong>B</strong> = \[b<sub>ij</sub>\].

[原题](dm-3-3.md#b231)

<a id="b57"></a>

```
procedure triangular matrix multiplication(A, B : upper-triangular matrices)
for i := 1 to n
    for j := i to n {since we want j ≥ i }
        c_{ij} := 0
        for k := i to j {the only relevant part}
            c_{ij} := c_{ij} + a_{ik}b_{kj}
{the upper-triangular matrix C = [c_{ij}] is the product of A and B }
```

<a id="b58"></a>

<strong>48.</strong> We have two choices: (<strong>AB</strong>)<strong>C</strong> or <strong>A</strong>(<strong>BC</strong>). For the first choice, it takes 3 · 9 · 4 = 144 multiplications to form the 3 × 4 matrix <strong>AB</strong>, and then 3 · 4 · 2 = 24 multiplications to get the final answer, for a total of 168 multiplications. For the second choice, it takes 9 · 4 · 2 = 72 multiplications to form the 9 × 2 matrix <strong>BC</strong>, and then 3 · 9 · 2 = 54 multiplications to get the final answer, for a total of 126 multiplications. The second method uses fewer multiplications and so is the better choice.

[原题](dm-3-3.md#b234)
