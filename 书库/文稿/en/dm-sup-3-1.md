# 3.1 Algorithms

原版第 1–8 页 · [中文](../zh/dm-sup-3-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> This procedure is not finite, since execution of the <strong>while</strong> loop continues forever.

[原题](dm-3-1.md#b128)

<a id="b1"></a>

<strong>b)</strong> This procedure is not effective, because the step m := 1/n cannot be performed when n = 0, which will eventually be the case.

<a id="b2"></a>

<strong>c)</strong> This procedure lacks definiteness, since the value of i is never set.

<a id="b3"></a>

<strong>d)</strong> This procedure lacks definiteness, since the statement does not tell whether x is to be set equal to a or to b.

<a id="b4"></a>

<strong>4.</strong> Set the answer to be −∞. For i going from 1 through n − 1, compute the value of the (i + 1)<sup>st</sup> element in the list minus the i<sup>th</sup> element in the list. If this is larger than the answer, reset the answer to be this value.

[原题](dm-3-1.md#b134)

<a id="b5"></a>

<strong>6.</strong> We need to go through the list and count the negative entries.

[原题](dm-3-1.md#b136)

<a id="b6"></a>

```
procedure negatives(a₁, a₂,..., a_{n} : integers)
k := 0
for i := 1 to n
    if a_{i} < 0 then k := k + 1
return k {the number of negative integers in the list}
```

<a id="b7"></a>

<strong>8.</strong> This is similar to Exercise 7, modified to keep track of the largest even integer we encounter.

[原题](dm-3-1.md#b138)

<a id="b8"></a>

```
procedure largest even location(a₁, a₂,..., a_{n} : integers)
k := 0
largest := −∞
for i := 1 to n
    if (a_{i} is even and a_{i} > largest) then
        k := i
        largest := a_{i}
return k {the desired location (or 0 if there are no evens)}
```

<a id="b9"></a>

<strong>10.</strong> We assume that if the input x = 0, then n &gt; 0, since otherwise x<sup>n</sup> is not defined. In our procedure, we let m = |n| and compute x<sup>m</sup> in the obvious way. Then if n is negative, we replace the answer by its reciprocal.

[原题](dm-3-1.md#b140)

<a id="b10"></a>

```
procedure power(x : real number, n : integer)
m := |n|
power := 1
for i := 1 to m
    power := power · x
if n < 0 then power := 1/power
return power { power = x^{n} }
```

<a id="b11"></a>

<strong>12.</strong> Four assignment statements are needed, one for each of the variables and a temporary assignment to get started so that we do not lose one of the original values.

[原题](dm-3-1.md#b142)

<a id="b12"></a>

```
temp := x
x := y
y := z
z := temp
```

<a id="b13"></a>

<strong>14. a)</strong> With linear search we start at the beginning of the list, and compare 7 successively with 1, 3, 4, 5, 6, 8, 9, and 11. When we come to the end of the list and still have not found 7, we conclude that it is not in the list.

[原题](dm-3-1.md#b146)

<a id="b14"></a>

<strong>b)</strong> We begin the search on the entire list, with i = 1 and j = n = 8. We set m := 4 and compare 7 to the fourth element of the list. Since 7 &gt; 5, we next restrict the search to the second half of the list, with i = 5 and j = 8. This time we set m := 6 and compare 7 to the sixth element of the list. Since 7 ≯ 8, we next restrict ourselves to the first half of the second half of the list, with i = 5 and j = 6. This time we set m := 5, and compare 7 to the fifth element. Since 7 &gt; 6, we now restrict ourselves to the portion of the list between i = 6 and j = 6. Since at this point i ≮ j, we exit the loop. Since the sixth element of the list is not equal to 7, we conclude that 7 is not in the list.

<a id="b15"></a>

<strong>16.</strong> We let min be the smallest element found so far. At the end, it is the smallest element, since we update it as necessary as we scan through the list.

[原题](dm-3-1.md#b148)

<a id="b16"></a>

```
procedure smallest(a₁, a₂,..., a_{n} : natural numbers)
min := a₁
for i := 2 to n
    if a_{i} < min then min := a_{i}
return min {the smallest integer among the input}
```

<a id="b17"></a>

<strong>18.</strong> This is similar to Exercise 17.

[原题](dm-3-1.md#b150)

<a id="b18"></a>

```
procedure last smallest(a₁, a₂,..., a_{n} : integers)
min := a₁
location := 1
for i := 2 to n
    if min ≥ a_{i} then
        min := a_{i}
        location := i
return location {the location of the last occurrence of the smallest element in the list}
```

<a id="b19"></a>

<strong>20.</strong> We just combine procedures for finding the largest and smallest elements.

[原题](dm-3-1.md#b152)

<a id="b20"></a>

```
procedure smallest and largest(a₁, a₂,..., a_{n} : integers)
min := a₁
max := a₁
for i := 2 to n
    if a_{i} < min then min := a_{i}
    if a_{i} > max then max := a_{i}
{ min is the smallest integer among the input, and max is the largest}
```

<a id="b21"></a>

<strong>22.</strong> We assume that the input is a sequence of symbols, a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub>, each of which is either a letter or a blank. We build up the longest word in <em>word</em>; its length is <em>length</em>. We denote the empty word by λ.

[原题](dm-3-1.md#b154)

<a id="b22"></a>

```
procedure longest word(a₁, a₂,..., a_{n} : symbols)
maxlength := 0
maxword := λ
i := 1
while i ≤ n
    word := λ
    length := 0
    while a_{i} ≠ blank and i ≤ n
        length := length + 1
        word := concatenation of word and a_{i}
        i := i + 1
    if length > max then
        maxlength := length
        maxword := word
    i := i + 1
return maxword {the longest word in the sentence}
```

<a id="b23"></a>

<strong>24.</strong> This is similar to Exercise 23. We let the array <em>hit</em> keep track of which elements of the codomain B have already been found to be images of elements of the domain A. When we find an element that has already been hit being hit again, we conclude that the function is not one-to-one.

[原题](dm-3-1.md#b156)

<a id="b24"></a>

```
procedure one_one(f : function, a₁, a₂,..., a_{n}, b₁, b₂,..., b_{m} : integers)
for i := 1 to m
    hit(b_{i}) := 0
one_one := true
for j := 1 to n
    if hit(f(a_{j})) = 0 then hit(f(a_{j})) := 1
    else one_one := false
return one_one
```

<a id="b25"></a>

<strong>26.</strong> There are two changes. First, we need to test x = a<sub>m</sub> (right after the computation of m) and take appropriate action if equality holds (what we do is set i and j both to be m). Second, if x ≯ a<sub>m</sub>, then instead of setting j equal to m, we can set j equal to m − 1. The advantages are that this allows the size of the “half” of the list being looked at to shrink slightly faster, and it allows us to stop essentially as soon as we have found the element we are looking for.

[原题](dm-3-1.md#b158)

<a id="b26"></a>

<strong>28.</strong> This could be thought of as just doing two iterations of binary search at once. We compare the sought-after element to the middle element in the still-active portion of the list, and then to the middle element of either the top half or the bottom half. This will restrict the subsequent search to one of four sublists, each about one-quarter the size of the previous list. We need to stop when the list has length three or less and make explicit checks. Here is the pseudocode.

[原题](dm-3-1.md#b160)

<a id="b27"></a>

```
procedure tetrary search(x : integer, a₁, a₂,..., a_{n} : increasing integers)
i := 1
j := n
while i < j − 2
    l := ⌊(i + j)/4⌋
    m := ⌊(i + j)/2⌋
    u := ⌊3(i + j)/4⌋
    if x > a_{m} then if x ≤ a_{u} then
            i := m + 1
            j := u
        else i := u + 1
    else if x > a_{l} then
            i := l + 1
            j := m
        else j := l
if x = a_{i} then location := i
else if x = a_{j} then location := j
else if x = a_{⌊(i+j)/2⌋} then l := ocation⌊(i + j)/2⌋
else location := 0
return location {the subscript of the term equal to x (0 if not found)}
```

<a id="b28"></a>

<strong>30.</strong> The following algorithm will find all modes in the sequence and put them into a list L. At each point in the execution of this algorithm, <em>modecount</em> is the number of occurrences of the elements found to occur most often so far (the elements in L). Whenever a more frequently occurring element is found (the main inner loop), <em>modecount</em> and L are updated; whenever an element is found with this same count, it is added to L.

[原题](dm-3-1.md#b163)

<a id="b29"></a>

```
procedure find all modes(a₁, a₂,..., a_{n} : nondecreasing integers)
modecount := 0
i := 1
while i ≤ n
    value := a_{i}
    count := 1
    while i ≤ n and a_{i} = value
        count := count + 1
        i := i + 1
    if count > modecount then
        modecount := count
        set L to consist just of value
    else if count = modecount then add value to L
return L {the list of all the values occurring most often, namely modecount times}
```

<a id="b30"></a>

<strong>32.</strong> The first algorithm below sets min equal to the distance between the first pair of numbers and sets a and b equal to those values. It then loops through all 1 ≤ i &lt; j ≤ n and updates the tentative solution whenever a smaller distance is found. The second algorithm sorts the values so that only the distances between successive values need to be computed.

[原题](dm-3-1.md#b167)

<a id="b31"></a>

<strong>a) procedure</strong> <em>find closest a</em>(x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>n</sub>: real numbers)

<a id="b32"></a>

```
min := |x₁ − x₂|
a := x₁
b := x₂
for i := 1 to n − 1
    for j := i + 1 to n
        if |x_{i} − x_{j}| < min then
            min := |x_{i} − x_{j}|
            a := x_{i}
            b := x_{j}
return a, b {the two values that are closest together }
```

<a id="b33"></a>

<strong>b) procedure</strong> <em>find closest b</em>(x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>n</sub>: real numbers)

<a id="b34"></a>

```
sort x₁, x₂,..., x_{n} {after the sort, x₁ ≤ x₂ ≤ · · · ≤ x_{n}}
min := |x₁ − x₂|
k := 2
for i := 3 to n
    if |x_{k−1} − x_{k}| < min then
        min := |x_{k−1} − x_{k}|
        k := i
return x_{k−1}, x_{k} {the two values that are closest together }
```

<a id="b35"></a>

<strong>34.</strong> The following algorithm will find all terms of a finite sequence of integers that are greater than the sum of all the previous terms. We put them into a list L, but one could just as easily have them printed out, if that were desired. It might be more useful to put the <em>indices</em> of these terms into L, rather than the terms themselves (i.e., their values), but we take the former approach for variety. As usual, the empty list is considered to have sum 0, so the first term in the sequence is included in L if and only if it positive.

[原题](dm-3-1.md#b171)

<a id="b36"></a>

```
procedure find all biggies(a₁, a₂,..., a_{n} : integers)
set L to be the empty list
sum := 0
i := 1
while i ≤ n
    if a_{i} > sum then append a_{i} to L
    sum := sum + a_{i}
    i := i + 1
return L {the list of all the values that exceed the sum of all the previous terms in the sequence}
```

<a id="b37"></a>

<strong>36.</strong> There are five passes through the list. After one pass the list reads 2, 3, 1, 5, 4, 6, since the 6 is compared and moved at each stage. During the next pass, the 2 and the 3 are not interchanged, but the 3 and the 1 are, as are the 5 and the 4, yielding 2, 1, 3, 4, 5, 6. On the third pass, the 2 and the 1 are interchanged, yielding 1, 2, 3, 4, 5, 6. There are two more passes, but no further interchanges are made, since the list is now in order.

[原题](dm-3-1.md#b173)

<a id="b38"></a>

<strong>38.</strong> The process is the same as that given in the solution to Exercise 37. We will exhibit the lists obtained after each step, with all the lists obtained during one pass on the same line. <em>dfkmab</em>, <em>dfkmab</em>, <em>dfkmab</em>, <em>dfkamb</em>, <em>dfkabm</em> <em>dfkabm</em>, <em>dfkabm</em>, <em>dfakbm</em>, <em>dfabkm</em> <em>dfabkm</em>, <em>dafbkm</em>, <em>dabfkm</em> <em>adbfkm</em>, <em>abdfkm</em> <em>abdfkm</em>

[原题](dm-3-1.md#b175)

<a id="b39"></a>

<strong>40.</strong> We start with 6, 2, 3, 1, 5, 4. The first step inserts 2 correctly into the sorted list 6, producing 2, 6, 3, 1, 5, 4. Next 3 is inserted into 2, 6, and the list reads 2, 3, 6, 1, 5, 4. Next 1 is inserted into 2, 3, 6, and the list reads 1, 2, 3, 6, 5, 4. Next 5 is inserted into 1, 2, 3, 6, and the list reads 1, 2, 3, 5, 6, 4. Finally 4 is inserted into 1, 2, 3, 5, 6, and the list reads 1, 2, 3, 4, 5, 6. At each insertion, the element to be inserted is compared with the elements already sorted, starting from the beginning, until its correct spot is found, and then the previously sorted elements beyond that spot are each moved one position toward the back of the list.

[原题](dm-3-1.md#b177)

<a id="b40"></a>

<strong>42.</strong> We start with d, f, k, m, a, b. The first step inserts f correctly into the sorted list d, producing no change. Similarly, no change results when k and m are inserted into the sorted lists d, f and d, f, k, respectively. Next a is inserted into d, f, k, m, and the list reads a, d, f, k, m, b. Finally b is inserted into a, d, f, k, m, and the list reads a, b, d, f, k, m. At each insertion, the element to be inserted is compared with the elements already sorted, starting from the beginning, until its correct spot is found, and then the previously sorted elements beyond that spot are each moved one position toward the back of the list.

[原题](dm-3-1.md#b179)

<a id="b41"></a>

<strong>44.</strong> We let <em>minspot</em> be the place at which the minimum remaining element is found. After we find it on the i<sup>th</sup> pass, we just have to interchange the elements in location <em>minspot</em> and location i.

[原题](dm-3-1.md#b185)

<a id="b42"></a>

```
procedure selection(a₁, a₂,..., a_{n})
for i := 1 to n − 1
    minspot := i
    for j := i + 1 to n
        if a_{j} < a_{minspot} then minspot := j
    interchange a_{minspot} and a_{i}
{the list is now in order}
```

<a id="b43"></a>

<strong>46.</strong> We carry out the binary search algorithm given as Algorithm 3 in this section, except that we replace the final check with <strong>if</strong> x &lt; a<sub>i</sub> <strong>then</strong> <em>location</em>:= i <strong>else</strong> <em>location</em>:= i + 1.

[原题](dm-3-1.md#b187)

<a id="b44"></a>

<strong>48.</strong> We are counting just the comparisons of the numbers in the list, not any comparisons needed for the bookkeeping in the <strong>for</strong> loop. The second element in the list must be compared only with the first (in other words, when j = 2 in Algorithm 5, i takes the values 1 before we drop out of the <strong>while</strong> loop). Similarly, the third element must be compared only with the first. We continue in this way, until finally the nth element must be compared only with the first. So the total number of comparisons is n − 1. This is the best case for insertion sort in terms of the number of comparisons, but moving the elements to do the insertions requires much more effort.

[原题](dm-3-1.md#b189)

<a id="b45"></a>

<strong>50.</strong> For the insertion sort, one comparison is needed to find the correct location of the 4, one for the 3, four for the 8, one for the 1, four for the 5, and two for the 2. This is a total of 13 comparisons. For the binary insertion sort, one comparison is needed to find the correct location of the 4, two for the 3, two for the 8, three for the 1, three for the 5, and four for the 2. This is a total of 15 comparisons. If the list were long (and not almost in decreasing order to begin with), we would use many fewer comparisons using binary insertion sort. The reason that the answer came out “wrong” here is that the list is so short that the binary search was not efficient.

[原题](dm-3-1.md#b192)

<a id="b46"></a>

<strong>52. a)</strong> This is essentially the same as Algorithm 5, but working from the other end. However, we can do the moving while we do the searching for the correct insertion spot, so the pseudocode has only one section.

[原题](dm-3-1.md#b194)

<a id="b47"></a>

```
procedure backward insertion sort(a₁, a₂,..., a_{n} : real numbers with n ≥ 2)
for j := 2 to n
    m := a_{j}
    i := j − 1
    while (m < a_{i} and i > 0)
        a_{i+1} := a_{i}
        i := i − 1
    a_{i+1} := m
{ a₁, a₂,..., a_{n} are sorted}
```

<a id="b48"></a>

<strong>b)</strong> On the first pass the 2 is compared to the 3 and found to be less, so the 3 moves to the right. We have reached the beginning of the list, so the loop terminates (i = 0), and the 2 is inserted, yielding 2, 3, 4, 5, 1, 6. On the second pass the 4 is compared to the 3, and since 4 &gt; 3, the <strong>while</strong> loop terminates and nothing changes. Similarly, no changes are made as the 5 is inserted. One the fourth pass, the 1 is compared all the way to the front of the list, with each element moving toward the back of the list as the comparisons go on, and finally the 1 is inserted in its correct position, yielding 1, 2, 3, 4, 5, 6. The final pass produces no change.

<a id="b49"></a>

<strong>c)</strong> Only one comparison is used during each pass, since the condition m &lt; a<sub>i</sub> is immediately false. Therefore a total of n − 1 comparisons are used.

<a id="b50"></a>

<strong>d)</strong> The j<sup>th</sup> pass requires j − 1 comparisons of elements, so the total number of comparisons is 1 + 2 + · · · + (n − 1) = n(n − 1)/2.

<a id="b51"></a>

<strong>54.</strong> The input to <em>string match</em> is m = 2, n = 7, T = COVFEFE, and P = FE. The steps are listed, delimited by semicolons: s = 0, j = 1, no match; s = 1, j = 1, no match; s = 2, j = 1, no match; s = 3, j = 1, j = 2, j = 3, “3 is a valid shift”; s = 4, j = 1, no match; s = 5, j = 1, j = 2, j = 3, “5 is a valid shift.”

[原题](dm-3-1.md#b199)

<a id="b52"></a>

<strong>56.</strong> In each case we use as many quarters as we can, then as many dimes to achieve the remaining amount, then as many nickels, then as many pennies.

[原题](dm-3-1.md#b201)

<a id="b53"></a>

<strong>a)</strong> The algorithm uses the maximum number of quarters, three, leaving 12 cents. It then uses the maximum number of dimes (one) and nickels (none), before using two pennies.

<a id="b54"></a>

<strong>b)</strong> The algorithm uses one quarter, leaving 24 cents, then two dimes, leaving 4 cents, then four pennies.

<a id="b55"></a>

<strong>c)</strong> The algorithm uses three quarters, leaving 24 cents, then two dimes, leaving 4 cents, then four pennies.

<a id="b56"></a>

<strong>d)</strong> The algorithm uses one quarter, leaving 8 cents, then one nickel and three pennies.

<a id="b57"></a>

<strong>58. a)</strong> The algorithm uses the maximum number of quarters, three, leaving 12 cents. It then uses the maximum number of dimes (one), and then two pennies. The cashier’s algorithm worked, since we got the same answer as in Exercise 56.

[原题](dm-3-1.md#b211)

<a id="b58"></a>

<strong>b)</strong> The algorithm uses one quarter, leaving 24 cents, then two dimes, leaving 4 cents, then four pennies. The cashier’s algorithm worked, since we got the same answer as in Exercise 56.

<a id="b59"></a>

<strong>c)</strong> The algorithm uses three quarters, leaving 24 cents, then two dimes, leaving 4 cents, then four pennies. The cashier’s algorithm worked, since we got the same answer as in Exercise 56.

<a id="b60"></a>

<strong>d)</strong> The cashier’s algorithm would have us use one quarter, leaving 8 cents, then eight pennies, a total of nine coins. However, we could have used three dimes and three pennies, a total of six coins. Thus the cashier’s algorithm does not use the fewest coins for this set of coins.

<a id="b61"></a>

<strong>60.</strong> One approach is to come up with an example in which using the 12-cent coin before using dimes or nickels would be inefficient. A dime and a nickel together are worth 15 cents, but the cashier’s algorithm would have us use four coins (a 12-cent coin and three pennies) rather than two. An alternative example would be 29 cents, in which case the cashier’s algorithm would use a quarter and four pennies, but we could have done better using two 12-cent coins and a nickel.

[原题](dm-3-1.md#b213)

<a id="b62"></a>

<strong>62.</strong> Here is one counterexample, using 11 talks. Suppose the start and end times are as follows: A 1–3, B 3–5, C 5–7, D 7–9, E 2–4, F 2–4, G 2–4, H 4–6, J 6–8, K 6–8, L 6–8. The optimal schedule is talks A, B, C, and D. However, the talk with the fewest overlaps with other talks is H, which overlaps only with B and C (all the other talks overlap with three or four other talks). However, once we have decided to include talk H, we can no longer schedule four talks, so this algorithm will not produce an optimum solution.

[原题](dm-3-1.md#b215)

<a id="b63"></a>

<strong>64.</strong> If all the men get their first choices, then the matching will be stable, because no man will be part of an unstable pair, preferring another woman to his assigned partner. Thus the pairing (m<sub>1</sub>w<sub>3</sub>, m<sub>2</sub>w<sub>1</sub>, m<sub>3</sub>w<sub>2</sub>) is stable. Similarly, if all the women get their first choices, then the matching will be stable, because no woman will be part of an unstable pair, preferring another man to her assigned partner. Thus the matching (m<sub>1</sub>w<sub>1</sub>, m<sub>2</sub>w<sub>2</sub>, m<sub>3</sub>w<sub>3</sub>) is stable. Two of the other four matchings pair m<sub>1</sub> with w<sub>2</sub>, and this cannot be stable, because m<sub>1</sub> prefers w<sub>1</sub> to w<sub>2</sub>, his assigned partner, and w<sub>1</sub> prefers m<sub>1</sub> to her assigned partner, whoever it is, because m<sub>1</sub> is her favorite. In a similar way, the matching (m<sub>1</sub>w<sub>3</sub>, m<sub>2</sub>w<sub>2</sub>, m<sub>3</sub>w<sub>1</sub>) is unstable because of the unhappy unmatched pair m<sub>3</sub>w<sub>3</sub> (each preferring the other to his or her assigned partner). Finally, the matching (m<sub>1</sub>w<sub>1</sub>, m<sub>2</sub>w<sub>3</sub>, m<sub>3</sub>w<sub>2</sub>) is stable, because each couple has a reason not to break up: w<sub>1</sub> got her favorite and so is content, m<sub>3</sub> got his favorite and so is content, and w<sub>3</sub> only prefers m<sub>3</sub> to her assigned partner but he doesn’t prefer her to his assigned partner.

[原题](dm-3-1.md#b219)

<a id="b64"></a>

<strong>66.</strong> The algorithm given in the solution to Exercise 65 will terminate if at some point at the conclusion of the <strong>while</strong> loop, no man is rejected. If this happens, then that must mean that each man has one and only one proposal pending with some woman, because he proposed to only one in that round, and since he was not rejected, his proposal is the only one pending with that woman. It follows that at that point there are s pending proposals, one from each man, so each woman will be matched with a unique man. Finally, we argue that there are at most s<sup>2</sup> iterations of the <strong>while</strong> loop, so the algorithm must terminate. Indeed, if at the conclusion of the <strong>while</strong> loop rejected men remain, then some man must have been rejected, because no man is marked as rejected at the conclusion of the proposal phase (first <strong>for</strong> loop inside the <strong>while</strong> loop). If a man is rejected, then his rejection list grows. Thus each pass through the <strong>while</strong> loop, at least one more of the s<sup>2</sup> possible rejections will have been recorded, unless the loop is about to terminate. (Actually there will be fewer than s<sup>2</sup> iterations, because no man is rejected by the woman with whom he is eventually matched.) There is one more subtlety we need to address. Is it possible that at the end of some round, some man has been rejected by <em>every</em> woman and therefore the algorithm cannot continue? We claim not. If at the end of some round some man has been rejected by every woman, then every woman has one pending proposal at the completion of that round (from someone she likes better—otherwise she never would have rejected that poor man), and of course these proposals are all from different men because a man proposes only once in each round. That means s men have pending proposals, so in fact our poor universally-rejected man does not exist.

[原题](dm-3-1.md#b222)

<a id="b65"></a>

<strong>68. a)</strong> A majority element is more than half the elements of the sequence; if there were two majority elements, then the portion of the sequence occupied by a majority element would be greater than 1 (the sum of two fractions each greater than 1/2), an absurdity.

[原题](dm-3-1.md#b225)

<a id="b66"></a>

<strong>b)</strong> The steps are listed, delimited by semicolons: <em>majority candidate</em> = 2, <em>counter</em> = 1; <em>counter</em> = 0; <em>majority candidate</em> = 3, <em>counter</em> = 1; <em>counter</em> = 2; <em>counter</em> = 1; <em>counter</em> = 2.

<a id="b67"></a>

<strong>c) procedure</strong> <em>majority</em> (x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>n</sub>, where n is a positive integer)

<a id="b68"></a>

```
MC := x₁
c := 1
for i := 2 to n
    if c = 0 then
        MC := x_{i}
        c := 1
    else if x_{i} = MC then c := c + 1
    else c := c − 1
return MC
{ MC is the majority element if there is a majority element}
```

<a id="b69"></a>

<strong>d)</strong> Go through the list and count the number of occurrences of MC in the list; if the count is greater than n/2, then MC is the majority element, otherwise there is no majority element.

<a id="b70"></a>

<strong>70.</strong> Suppose we had a program S that could tell whether a program with its given input ever prints the digit 1. Here is an algorithm for solving the halting problem: Given a program P and its input I, construct a program P<sup>′</sup>, which is just like P but never prints anything (even if P did print something) except that if and when it is about to halt, it prints a 1 and halts. Then P halts on an input if and only if P<sup>′</sup> ever prints a 1 on that same input. Feed P<sup>′</sup> and I to S, and that will tell us whether or not P halts on input I. Since we know that the halting problem is in fact not solvable, we have a contradiction. Therefore no such program S exists.

[原题](dm-3-1.md#b231)

<a id="b71"></a>

<strong>72.</strong> The decision problem has no input. The answer is either always yes or always no, depending on whether or not the specific program with its specific input halts or not. In the former case, the decision procedure is “say yes,” and in the latter case it is “say no.”

[原题](dm-3-1.md#b233)
