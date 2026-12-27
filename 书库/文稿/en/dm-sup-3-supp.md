# Supplementary Exercises for Chapter 3

原版第 17–22 页 · [中文](../zh/dm-sup-3-supp.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> We need to keep track of the first and second largest elements as we go along, updating as we look at the elements in the list.

[原题](dm-3-review.md#b64)

<a id="b1"></a>

```
procedure toptwo(a₁, a₂,..., a_{n} : integers)
largest := a₁
second := −∞
for i := 2 to n
    if a_{i} > second then second := a_{i}
    if a_{i} > largest then
        second := largest
        largest := a_{i}
{ largest and second are the required values}
```

<a id="b2"></a>

<strong>b)</strong> The loop is executed n − 1 times, and there are 2 comparisons per iteration. Therefore (ignoring bookkeeping) there are 2n − 2 comparisons.

<a id="b3"></a>

<strong>4. a)</strong> Since the list is in order, all the occurrences appear consecutively. Thus the output of our algorithm will be a pair of numbers, <em>first</em> and <em>last</em>, which give the first location and the last location of occurrences of x, respectively. All the numbers between <em>first</em> and <em>last</em> are also locations of appearances of x. If there are no appearances of x, we set <em>first</em> equal to 0 to indicate this fact.

[原题](dm-3-review.md#b68)

<a id="b4"></a>

```
procedure all(x, a₁, a₂,..., a_{n} : integers, with a₁ ≥ a₂ ≥ · · · ≥ a_{n})
i := 1
while i ≤ n and a_{i} < x
    i := i + 1
if i = n + 1 then first := 0
else if a_{i} > x then first := 0
else
    first := i
    i := i + 1
    while i ≤ n and a_{i} = x
        i := i + 1
    last := i − 1
{see above for the interpretation of the variables}
```

<a id="b5"></a>

<strong>b)</strong> The number of comparisons depends on the data. Roughly speaking, in the worst case we have to go all the way through the list. This requires that x be compared with each of the elements, a total of n comparisons (not including bookkeeping). The situation is really a bit more complicated than this, but in any case the answer is O(n).

<a id="b6"></a>

<strong>6. a)</strong> We follow the instructions given. If n is odd then we start the loop at i = 2, and if n is even then we start the loop at i = 3. Within the loop, we compare the next two elements to see which is larger and which is smaller. The larger is possibly the new maximum, and the smaller is possibly the new minimum.

[原题](dm-3-review.md#b73)

<a id="b7"></a>

<strong>b) procedure</strong> <em>clever smallest and largest</em>(a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>: integers)

<a id="b8"></a>

```
if n is odd then
    min := a₁
    max := a₁
else if a₁ < a₂ then
    min := a₁
    max := a₂
else
    min := a₂
    max := a₁
if n is odd then i := 2 else i := 3
while i < n
    if a_{i} < a_{i+1} then
        smaller := a_{i}
        bigger := a_{i+1}
    else
        smaller := a_{i+1}
        bigger := a_{i}
    if smaller < min then min := smaller
    if bigger > max then max := bigger
    i := i + 2
{ min is the smallest integer among the input, and max is the largest}
```

<a id="b9"></a>

<strong>c)</strong> If n is even, then pairs of elements are compared (first with second, third with fourth, and so on), which accounts for n/2 comparisons, and there are an additional 2((n/2) − 1) = n − 2 comparisons to determine whether to update min and max. This gives a total of (3n − 4)/2 comparisons. If n is odd, then there are (n − 1)/2 pairs to compare and 2((n − 1)/2) = n − 1 comparisons for the updates, for a total of (3n − 3)/2. Note that in either case, this total is ⌈3n/2⌉ − 2 (see Exercise 7).

<a id="b10"></a>

<strong>8.</strong> The naive approach would be to keep track of the largest element found so far and the second largest element found so far. Each new element is compared against the largest, and if it is smaller also compared against the second largest, and the “best-so-far” values are updated if necessary. This would require about 2n comparisons in all. We can do it more efficiently by taking Exercise 6 as a hint. If n is odd, set l to be the first element in the list, and set s to be −∞. If n is even, set l to be the larger of the first two elements and s to be the smaller. At each stage, l will be the largest element seen so far, and s the second largest. Now consider the remaining elements two by two. Compare them and set a to be the larger and b the smaller. Compare a with l. If a &gt; l, then a will be the new largest element seen so far, and the second largest element will be either l or b; compare them to find out which. If a &lt; l, then l is still the largest element, and we can compare a and s to determine the second largest. Thus it takes only three comparisons for every pair of elements, rather than the four needed with the naive approach. The counting of comparisons is exactly the same as in Exercise 6: ⌈3n/2⌉ − 2.

[原题](dm-3-review.md#b77)

<a id="b11"></a>

<strong>10.</strong> Following the hint, we first sort the list and call the resulting sorted list a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>. To find the last occurrence of a closest pair, we initialize <em>diff</em> to ∞ and then for i from 1 to n − 1 compute a<sub>i+1</sub> − a<sub>i</sub>. If this value is less than <em>diff</em>, then we reset <em>diff</em> to be this value and set k to equal i. Upon completion of this loop, a<sub>k</sub> and a<sub>k+1</sub> are a closest pair of integers in the list. Clearly the time complexity is O(n log n), the time needed for the sorting, because the rest of the procedure takes time O(n).

[原题](dm-3-review.md#b79)

<a id="b12"></a>

<strong>12.</strong> We start with the solution to [Exercise 39](dm-3-1.md#b176) in [Section 3.1](dm-3-1.md) and modify it to alternately examine the list from the front and from the back. The variables <em>front</em> and <em>back</em> will show what portion of the list still needs work. (After the k<sup>th</sup> pass from front to back, we know that the final k elements are in their correct positions, and after the k<sup>th</sup> pass from back to front, we know that the first k elements are in their correct positions.) The outer <strong>if</strong> statement takes care of changing directions each pass.

[原题](dm-3-review.md#b82)

<a id="b13"></a>

```
procedure shakersort(a₁,..., a_{n})
front := 1
back := n
still_interchanging := true
while front < back and still_interchanging
    if n + back + front is odd then {process from front to back}
        still_interchanging := false
        for j := front to back − 1
            if a_{j} > a_{j+1} then
                still_interchanging := true
                interchange a_{j} and a_{j+1}
        back := back − 1
    else {process from back to front}
        still_interchanging := false
        for j := back down to front + 1
            if a_{j−1} > a_{j} then
                still_interchanging := true
                interchange a_{j−1} and a_{j}
        front := front + 1
{ a₁,..., a_{n} is in nondecreasing order}
```

<a id="b14"></a>

<strong>14.</strong> Lists that are already in close to the correct order will have few items out of place. One pass through the shaker sort will then have a good chance of moving these items to their correct positions. If we are lucky, significantly fewer than n − 1 passes through the list will be needed.

[原题](dm-3-review.md#b84)

<a id="b15"></a>

<strong>16.</strong> Since 8x<sup>3</sup> + 12x + 100 log x ≤ 8x<sup>3</sup> + 12x<sup>3</sup> + 100x<sup>3</sup> = 120x<sup>3</sup> for all x &gt; 1, the conclusion follows by definition.

[原题](dm-3-review.md#b86)

<a id="b16"></a>

<strong>18.</strong> This is a sum of n things, each of which is no larger than 2n<sup>2</sup>. Therefore the sum is O(2n<sup>3</sup>), or more simply, O(n<sup>3</sup>). This is the “best” possible answer.

[原题](dm-3-review.md#b88)

<a id="b17"></a>

<strong>20.</strong> Let us look at the ratio n<sup>n</sup>/n!. We can write this as

[原题](dm-3-review.md#b90)

<a id="b18"></a>

$$
\frac nn\cdot\frac{n}{n-1}\cdot\frac{n}{n-2}\cdots\frac n2\cdot\frac n1.
$$

<a id="b19"></a>

Each factor is greater than or equal to 1, and the last factor is n. Therefore the ratio is greater than or equal to n. In particular, it cannot be bounded above by a constant C. Therefore the defining condition for n<sup>n</sup> being O(n!) cannot be met.

<a id="b20"></a>

<strong>22.</strong> By ignoring lower order terms, we see that the orders of these functions in simplest terms are 2<sup>n</sup>, n<sup>2</sup>, 4<sup>n</sup>, n!, 3<sup>n</sup>, and n<sup>4</sup>, respectively. None of them is of the same order as any of the others.

[原题](dm-3-review.md#b92)

<a id="b21"></a>

<strong>24.</strong> We know that any power of a logarithmic functions grows more slowly than any power function (with power greater than 0), so such a value of n must exist. Begin by squaring both sides, to give $(\log n)^{2^{101}}<n$, and then because of the logarithm, let n = 2<sup>k</sup>. This gives us $k^{2^{101}}<2^k$. Taking logs of both sides gives 2<sup>101</sup> log k &lt; k. Letting k = 2<sup>m</sup> gives 2<sup>101</sup> · m &lt; 2<sup>m</sup>. This is almost true when m = 101, but not quite; if we let m = 108, however, then the inequality is satisfied, because 2<sup>7</sup> &gt; 108. Thus our value of n is $2^{2^{108}}$, which is very big! Notice that there was not much wiggle room in our analysis, so something significantly smaller than this will not do.

[原题](dm-3-review.md#b94)

<a id="b22"></a>

<strong>26.</strong> The first five of these functions grow very rapidly, whereas the last four grow fairly slowly, so we can analyze each group separately. The value of n swamps the value of log n for large n, so among the last four, clearly n<sup>3/2</sup> is the fastest growing and n<sup>4/3</sup>(log n)<sup>2</sup> is next. The other two have a factor of n in common, so the issue is comparing log n log log n to (log n)<sup>3/2</sup>; because logs are much smaller than their argument, log log n is much smaller than log n, so the extra one-half power wins out. Therefore among these four, the desired order is log n log log n, (log n)<sup>3/2</sup>, n<sup>4/3</sup>(log n)<sup>2</sup>, n<sup>3/2</sup>. We now turn to the large functions in the list and take the logarithm of each in order to make comparison easier: 100n, n<sup>2</sup>, n!, 2<sup>n</sup>, and (log n)<sup>2</sup>. These are easily arranged in increasing big-<em>O</em> order, so our final answer is

[原题](dm-3-review.md#b96)

<a id="b23"></a>

<math><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi><mo>,</mo></math> <math><mo stretchy="false">(</mo><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi><msup><mo stretchy="false">)</mo><mrow><mn>3</mn><mo>/</mo><mn>2</mn></mrow></msup><mo>,</mo></math> <math><msup><mi>n</mi><mrow><mn>4</mn><mo>/</mo><mn>3</mn></mrow></msup><mo stretchy="false">(</mo><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi><msup><mo stretchy="false">)</mo><mn>2</mn></msup><mo>,</mo></math> <math><msup><mi>n</mi><mrow><mn>3</mn><mo>/</mo><mn>2</mn></mrow></msup><mo>,</mo></math> <math><msup><mi>n</mi><mrow><mo form="prefix" lspace=".15em" rspace=".15em">log</mo><mi>n</mi></mrow></msup><mo>,</mo></math> <math><msup><mn>2</mn><mrow><mn>100</mn><mi>n</mi></mrow></msup><mo>,</mo></math> <math><msup><mn>2</mn><mrow><msup><mi>n</mi><mn>2</mn></msup></mrow></msup><mo>,</mo></math> <math><msup><mn>2</mn><mrow><msup><mn>2</mn><mi>n</mi></msup></mrow></msup><mo>,</mo></math> <math><msup><mn>2</mn><mrow><mi>n</mi><mo>!</mo></mrow></msup><mo>.</mo></math>

<a id="b24"></a>

<strong>28.</strong> The greedy algorithm in this case will produce the base c expansion for the number of cents required (except that for amounts greater than or equal to c<sup>k+1</sup>, the c<sup>k</sup> coins must be used rather than nonexistent c<sup>i</sup> coins for i &gt; k). Since such expansions are unique if each digit (other than the digit in the c<sup>k</sup> place) is less than c, the only other ways to make change would involve using c or more coins of a given denomination, and this would obviously not be minimal, since c coins of denomination c<sup>i</sup> could be replaced by one coin of denomination c<sup>i+1</sup>.

[原题](dm-3-review.md#b98)

<a id="b25"></a>

<strong>30. a)</strong> We follow the hint, first sorting the sequence into a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>. We can then loop <strong>for</strong> i := 1 <strong>to</strong> n−1 and within that <strong>for</strong> j := i + 1 <strong>to</strong> n and for each such pair (i, j) use binary search to determine whether a<sub>j</sub> − a<sub>i</sub> is in the sorted sequence.

[原题](dm-3-review.md#b101)

<a id="b26"></a>

<strong>b)</strong> Recall that sorting can be done in O(n log n) time and that binary searching can be done in O(log n) time. Therefore the time inside the loops is O(n<sup>2</sup> log n), and the sorting adds nothing appreciable to this, so the efficiency is O(n<sup>2</sup> log n). This is better than the brute-force algorithm, which clearly takes time Ω(n<sup>3</sup>).

<a id="b27"></a>

<strong>32.</strong> We will prove this essentially by induction on the round in which the woman rejects the man under consideration. Suppose that the algorithm produces a matching that is not male optimal; in particular, suppose that Joe is not assigned the valid partner highest on his preference list. The way the algorithm works, Joe proposes first to his highest-ranked woman, say Rita. If she rejects him in the first round, it is because she prefers another man, say Sam, who has Rita as his first choice. This means that any matching in which Joe is married to Rita would not be stable, because Rita and Sam would each prefer each other to their spouses. Next suppose that Rita leaves Joe’s proposal pending in the first round but rejects him in favor of Ken in the second round. The reason that Ken proposed to Rita in the second round is that he was rejected in the first round, which as we have seen means that there is no stable matching in which Ken is married to his first choice. If Joe and Rita were to be married, then Rita and Ken would form an unstable pair. Therefore again Rita is not a valid partner for Joe. We can continue with this argument through all the rounds and conclude that Joe in fact got his highest choice among valid partners: Anyone who rejected him would have been part of an unstable pair if she had married him.

[原题](dm-3-review.md#b105)

<a id="b28"></a>

It remains to prove that the deferred acceptance algorithm in which the men do the proposing is female pessimal, that each woman ends up with the valid partner ranking lowest on her preference list. Suppose that Jan is matched with Ken by the algorithm, but that Jan ranks Ken higher than she ranks Jerry. We must show that Jerry is not a valid partner. Suppose there were a stable matching in which Jan was married to Jerry. Because Ken got the highest ranked valid partner he could, in this hypothetical situation he would be married to someone he liked less than Jan. But then Jan and Ken would be an unstable pair. So no such matching exists.

<a id="b29"></a>

<strong>34.</strong> This follows immediately from Exercise 32 because the roles of the sexes are reversed.

[原题](dm-3-review.md#b107)

<a id="b30"></a>

<strong>36.</strong> This exercise deals with a problem studied in the following paper: V. M. F. Dias, G. D. da Fonseca, C. M. H. de Figueiredo, and J. L. Szwarcfiter, “The stable marriage problem with restricted pairs,” <em>Theoretical</em> <em>Computer Science</em> <strong>306</strong> (2003), 391–405. See that article for details, which are too complex to present here.

[原题](dm-3-review.md#b113)

<a id="b31"></a>

<strong>38.</strong> Consider the situation in Exercise 37. We saw there that it is possible to achieve a maximum lateness of 5. If we schedule the jobs in order of increasing slackness, then Job 4 will be scheduled fourth and finish at time 65. This will give it a lateness of 10, which gives a maximum lateness worse than the previous schedule.

[原题](dm-3-review.md#b119)

<a id="b32"></a>

<strong>40.</strong> Clearly we cannot gain by leaving any idle time, so we may assume that the jobs are scheduled back-to-back. Furthermore, suppose that at some point in time, say t<sub>0</sub>, we have a choice between scheduling Job A, with time t<sub>A</sub> and deadline d<sub>A</sub>, and Job B, with time t<sub>B</sub> and deadline d<sub>B</sub>, such that d<sub>A</sub> &gt; d<sub>B</sub>, one after the other. We claim that there is no advantage in scheduling Job A first. Indeed, the lateness of any job other than A or B is independent of the order in which we schedule these two jobs. Suppose we schedule A first. Then its lateness, if any, is t<sub>0</sub> + t<sub>A</sub> − d<sub>A</sub>. This value is clearly exceeded by the lateness (if any) of B, which is t<sub>0</sub> + t<sub>A</sub> + t<sub>B</sub> − d<sub>B</sub>. This latter value is also greater than both t<sub>0</sub> + t<sub>B</sub> − d<sub>B</sub> (which is the lateness, if any, of B if we schedule B first) and t<sub>0</sub> + t<sub>A</sub> + t<sub>B</sub> −d<sub>A</sub> (which is the lateness, if any, of A if we schedule B first). Therefore the possible contribution toward maximum lateness is always worse if we schedule A first. It now follows that we can always get a better or equal schedule (in terms of minimizing maximum lateness) if we swap any two jobs that are out of order in terms of deadlines. Therefore we get the best schedule by scheduling the jobs in order of increasing deadlines.

[原题](dm-3-review.md#b121)

<a id="b33"></a>

<strong>42.</strong> We can assign Job 1 and Job 4 to Processor 1 (load 10), Job 2 and Job 3 to Processor 2 (load 9), and Job 5 to Processor 3 (load 8), for a makespan of 10. This is best possible, because to achieve a makespan of 9, all three processors would have to have a load of 9, and this clearly cannot be achieved with the given running times.

[原题](dm-3-review.md#b126)

<a id="b34"></a>

<strong>44.</strong> In the pseudocode below, we have reduced the finding of the smallest load at a certain point to one statement; in practice, of course, this can be done by looping through all p processors and finding the one with smallest L<sub>j</sub> (the current load). The input is as specified in the preamble.

[原题](dm-3-review.md#b130)

<a id="b35"></a>

```
procedure assign(p, t₁, t₂,..., t_{n})
for j := 1 to p
    L_{j} := 0
for i := 1 to n
    m := the value of j that minimizes L_{j}
    assign job i to processor m
    L_{m} := L_{m} + t_{i}
```

<a id="b36"></a>

<strong>46.</strong> From Exercise 43 we know that the minimum makespan L satisfies two conditions: L ≥ max<sub>j</sub> t<sub>j</sub> and L ≥ $\frac1p\sum _{j=1}^n t_j$. Suppose processor i<sup>∗</sup> is the one that ends up with the maximum load using this greedy algorithm, and suppose job j<sup>∗</sup> is the last job to be assigned to processor i<sup>∗</sup>, giving it a total load of $T_{i^\ast }$. We must show that $T_{i^\ast }\le 2L$. Now at the point at which job j<sup>∗</sup> was assigned to processor i<sup>∗</sup>, its load was $T_{i^\ast }-t_{j^\ast }$, and this was the smallest load at that time, meaning that every processor at that time had load at least $T_{i^\ast }-t_{j^\ast }$. Adding up the loads on all p processors we get $\sum _{i=1}^p T_i\ge p(T_{i^\ast }-t_{j^\ast })$, where T<sub>i</sub> is the load on processor i at that time. This is equivalent to $T_{i^\ast }-t_{j^\ast }\le \frac1p\sum _{i=1}^p T_i$. But $\sum _{i=1}^p T_i$ is the total load at that time, which is just the sum of the times of all the jobs considered so far, so it is less than or equal to $\sum _{j=1}^n t_j$. Combining this with the second inequality in the first sentence of this solution gives $T_{i^\ast }-t_{j^\ast }\le L$. It remains to figure in the contribution of job j<sup>∗</sup> to the load of processor i<sup>∗</sup>. By the first inequality in the first sentence of this solution, $t_{j^\ast }\le L$. Adding these two inequalities gives us $T_{i^\ast }\le 2L$, as desired.

[原题](dm-3-review.md#b133)
