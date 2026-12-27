# 5.4 Recursive Algorithms

原版第 21–25 页 · [中文](../zh/dm-sup-5-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> First, we use the recursive step to write 6! = 6 · 5!. We then use the recursive step repeatedly to write 5! = 5 · 4!, 4! = 4 · 3!, 3! = 3 · 2!, 2! = 2 · 1!, and 1! = 1 · 0!. Inserting the value of 0! = 1, and working back through the steps, we see that 1! = 1·1 = 1, 2! = 2·1! = 2·1 = 2, 3! = 3·2! = 3·2 = 6, 4! = 4·3! = 4·6 = 24, 5! = 5 · 4! = 5 · 24 = 120, and 6! = 6 · 5! = 6 · 120 = 720.

[原题](dm-5-4.md#b118)

<a id="b1"></a>

<strong>4.</strong> First, because n = 10 is even, we use the <strong>else if</strong> clause to see that

[原题](dm-5-4.md#b120)

<a id="b2"></a>

mpower(2, 10, 7) = mpower(2, 5, 7)<sup>2</sup> <strong>mod</strong> 7 .

<a id="b3"></a>

We next use the <strong>else</strong> clause to see that

<a id="b4"></a>

mpower(2, 5, 7) = (mpower(2, 2, 7)<sup>2</sup> <strong>mod</strong> 7 · 2 <strong>mod</strong> 7) <strong>mod</strong> 7 .

<a id="b5"></a>

Then we use the <strong>else if</strong> clause again to see that

<a id="b6"></a>

mpower(2, 2, 7) = mpower(2, 1, 7)<sup>2</sup> <strong>mod</strong> 7 .

<a id="b7"></a>

Using the <strong>else</strong> clause again, we have

<a id="b8"></a>

mpower(2, 1, 7) = (mpower(2, 0, 7)<sup>2</sup> <strong>mod</strong> 7 · 2 <strong>mod</strong> 7) <strong>mod</strong> 7 .

<a id="b9"></a>

Finally, using the <strong>if</strong> clause, we see that <em>mpower</em>(2, 0, 7) = 1. Now we work backward: <em>mpower</em>(2, 1, 7) = (1<sup>2</sup> <strong>mod</strong> 7 · 2 <strong>mod</strong> 7) <strong>mod</strong> 7 = 2, <em>mpower</em>(2, 2, 7) = 2<sup>2</sup> <strong>mod</strong> 7 = 4, <em>mpower</em>(2, 5, 7) = (4<sup>2</sup> <strong>mod</strong> 7 · 2 <strong>mod</strong> 7) <strong>mod</strong> 7 = 4, and finally <em>mpower</em>(2, 10, 7) = 4<sup>2</sup> <strong>mod</strong> 7 = 2. We conclude that 2<sup>10</sup> <strong>mod</strong> 7 = 2.

<a id="b10"></a>

<strong>6.</strong> With this input, the algorithm uses the <strong>else</strong> clause to find that gcd(12, 17) = gcd(17 <strong>mod</strong> 12, 12) = gcd(5, 12). It uses this clause again to find that gcd(5, 12) = gcd(12 <strong>mod</strong> 5, 5) = gcd(2, 5), then to get gcd(2, 5) = gcd(5 <strong>mod</strong> 2, 2) = gcd(1, 2), and once more to get gcd(1, 2) = gcd(2 <strong>mod</strong> 1, 1) = gcd(0, 1). Finally, to find gcd(0, 1) it uses the first step with a = 0 to find that gcd(0, 1) = 1. Consequently, the algorithm finds that gcd(12, 17) = 1.

[原题](dm-5-4.md#b122)

<a id="b11"></a>

<strong>8.</strong> The sum of the first n positive integers is the sum of the first n − 1 positive integers plus n. This trivial observation leads to the recursive algorithm shown here.

[原题](dm-5-4.md#b124)

<a id="b12"></a>

```
procedure sum of first(n : positive integer)
if n = 1 then return 1
else return sum of first(n − 1) + n
```

<a id="b13"></a>

<strong>10.</strong> The recursive algorithm works by comparing the last element with the maximum of all but the last. We assume that the input is given as a sequence.

[原题](dm-5-4.md#b126)

<a id="b14"></a>

```
procedure max(a₁, a₂,..., a_{n} : integers)
if n = 1 then return a₁
else
    m := max(a₁, a₂,..., a_{n−1})
    if m > a_{n} then return m
    else return a_{n}
```

<a id="b15"></a>

<strong>12.</strong> This is the inefficient method.

[原题](dm-5-4.md#b128)

<a id="b16"></a>

```
procedure power(x, n, m : positive integers)
if n = 1 then return x mod m
else return (x · power(x, n − 1, m)) mod m
```

<a id="b17"></a>

<strong>14.</strong> This is actually quite subtle. The recursive algorithm will need to keep track not only of what the mode actually is, but also of how often the mode appears. We will describe this algorithm in words, rather than in pseudocode. The input is a list a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub> of integers. Call this list L. If n = 1 (the base case), then the output is that the mode is a<sub>1</sub> and it appears 1 time. For the recursive case (n &gt; 1), form a new list L<sup>′</sup> by deleting from L the term a<sub>n</sub> and all terms in L equal to a<sub>n</sub>. Let k be the number of terms deleted. If k = n (in other words, if L<sup>′</sup> is the empty list), then the output is that the mode is a<sub>n</sub> and it appears n times. Otherwise, apply the algorithm recursively to L<sup>′</sup>, obtaining a mode m, which appears t times. Now if t ≥ k, then the output is that the mode is m and it appears t times; otherwise the output is that the mode is a<sub>n</sub> and it appears k times.

[原题](dm-5-4.md#b130)

<a id="b18"></a>

<strong>16.</strong> The sum of the first one positive integer is 1, and that is the answer the recursive algorithm gives when n = 1, so the basis step is correct. Now assume that the algorithm works correctly for n = k. If n = k + 1, then the <strong>else</strong> clause of the algorithm is executed, and k + 1 is added to the (assumed correct) sum of the first k positive integers. Thus the algorithm correctly finds the sum of the first k + 1 positive integers.

[原题](dm-5-4.md#b132)

<a id="b19"></a>

<strong>18.</strong> We use mathematical induction on n. If n = 0, we know that 0! = 1 by definition, so the <strong>if</strong> clause handles this basis step correctly. Now fix k ≥ 0 and assume the inductive hypothesis—that the algorithm correctly computes k!. Consider what happens with input k + 1. Since k + 1 &gt; 0, the <strong>else</strong> clause is executed, and the answer is whatever the algorithm gives as output for input k, which by inductive hypothesis is k!, multiplied by k + 1. But by definition, k! · (k + 1) = (k + 1)!, so the algorithm works correctly on input k + 1.

[原题](dm-5-4.md#b134)

<a id="b20"></a>

<strong>20.</strong> Our induction is on the value of y. When y = 0, the product xy = 0, and the algorithm correctly returns that value. Assume that the algorithm works correctly for smaller values of y, and consider its performance on y. If y is even (and necessarily at least 2), then the algorithm computes 2 times the product of x and y/2. Since it does the product correctly (by the inductive hypothesis), this equals 2(x·y/2), which equals xy by the commutativity and associativity of multiplication. Similarly, when y is odd, the algorithm computes 2 times the product of x and (y − 1)/2 and then adds x. Since it does the product correctly (by the inductive hypothesis), this equals 2(x · (y − 1)/2) + x, which equals xy − x + x = xy, again by the rules of algebra.

[原题](dm-5-4.md#b136)

<a id="b21"></a>

<strong>22.</strong> The largest in a list of one integer is that one integer, and that is the answer the recursive algorithm gives when n = 1, so the basis step is correct. Now assume that the algorithm works correctly for n = k. If n = k + 1, then the <strong>else</strong> clause of the algorithm is executed. First, by the inductive hypothesis, the algorithm correctly sets m to be the largest among the first k integers in the list. Next it returns as the answer either that value or the (k + 1)st element, whichever is larger. This is clearly the largest element in the entire list. Thus the algorithm correctly finds the maximum of a given list of integers.

[原题](dm-5-4.md#b138)

<a id="b22"></a>

<strong>24.</strong> We use the hint.

[原题](dm-5-4.md#b140)

<a id="b23"></a>

```
procedure twopower(n : positive integer, a : real number)
if n = 1 then return a²
else return twopower(n − 1, a)²
```

<a id="b24"></a>

<strong>26.</strong> We use the idea in Exercise 24, together with the fact that a<sup>n</sup> = (a<sup>n/2</sup>)<sup>2</sup> if n is even, and a<sup>n</sup> = a · (a<sup>(n−1)/2</sup>)<sup>2</sup> if n is odd, to obtain the following recursive algorithm. In essence we are using the binary expansion of n implicitly.

[原题](dm-5-4.md#b142)

<a id="b25"></a>

```
procedure fastpower(n : positive integer, a : real number)
if n = 1 then return a
else if n is even then return fastpower(n/2, a)²
else return a · fastpower((n − 1)/2, a)²
```

<a id="b26"></a>

<strong>28.</strong> To compute f<sub>7</sub>, Algorithm 7 requires f<sub>8</sub> − 1 = 20 additions, and Algorithm 8 requires 7 − 1 = 6 additions.

[原题](dm-5-4.md#b144)

<a id="b27"></a>

<strong>30.</strong> This is essentially just Algorithm 8, with a different operation and different initial conditions.

[原题](dm-5-4.md#b146)

<a id="b28"></a>

```
procedure iterative(n : nonnegative integer)
if n = 0 then y := 1
else
    x := 1
    y := 2
    for i := 1 to n − 1
        z := x · y
        x := y
        y := z
return y {the n^{th} term of the sequence}
```

<a id="b29"></a>

<strong>32.</strong> This is very similar to the recursive procedure for computing the Fibonacci numbers. Note that we can combine the three base cases (stopping rules) into one.

[原题](dm-5-4.md#b148)

<a id="b30"></a>

```
procedure sequence(n : nonnegative integer)
if n < 3 then return n + 1
else return sequence(n − 1) + sequence(n − 2) + sequence(n − 3)
```

<a id="b31"></a>

<strong>34.</strong> The iterative algorithm is much more efficient here. If we compute with the recursive algorithm, we end up computing the small values (early terms in the sequence) over and over and over again (try it for n = 5).

[原题](dm-5-4.md#b150)

<a id="b32"></a>

<strong>36.</strong> We obtain the answer by computing P(m, m), where P is the following procedure, which we obtain simply by copying the recursive definition from [Exercise 49](dm-5-3.md#b301) in [Section 5.3](dm-5-3.md) into an algorithm.

[原题](dm-5-4.md#b152)

<a id="b33"></a>

```
procedure P(m, n : positive integers)
if m = 1 then return 1
else if n = 1 then return 1
else if m < n then return P(m, m)
else if m = n then return 1 + P(m, m − 1)
else return P(m, n − 1) + P(m − n, n)
```

<a id="b34"></a>

<strong>38.</strong> The following algorithm practically writes itself.

[原题](dm-5-4.md#b154)

<a id="b35"></a>

```
procedure power(w : bit string, i : nonnegative integer)
if i = 0 then return λ
else return w concatenated with power(w, i − 1)
```

<a id="b36"></a>

<strong>40.</strong> If i = 0, then by definition w<sup>i</sup> is no copies of w, so it is correct to output the empty string. Inductively, if the algorithm correctly returns the i<sup>th</sup> power of w, then it correctly returns the (i + 1)<sup>st</sup> power of w by concatenating one more copy of w.

[原题](dm-5-4.md#b156)

<a id="b37"></a>

<strong>42.</strong> If n = 3, then the polygon is already triangulated. Otherwise, by [Lemma 1](dm-5-2.md#b69) in [Section 5.2](dm-5-2.md), the polygon has a diagonal; draw it. This diagonal splits the polygon into two polygons, each of which has fewer than n vertices. Recursively apply this algorithm to triangulate each of these polygons. The result is a triangulation of the original polygon.

[原题](dm-5-4.md#b158)

<a id="b38"></a>

<strong>44.</strong> The procedure is the same as that given in the solution to Example 9. We will show the tree and inverted tree that indicate how the sequence is taken apart and put back together.

[原题](dm-5-4.md#b160)

<a id="b39"></a>

![Diagram · 5.4 Recursive Algorithms · p. 24](../../assets/dm-sup/09-024-001.svg)

<a id="b40"></a>

<strong>46.</strong> From the analysis given before the statement of Lemma 1, it follows that the number of comparisons is m + n − r, where the lists have m and n elements, respectively, and r is the number of elements remaining in one list at the point the other list is exhausted. In this exercise m = n = 5, so the answer is always 10 − r.

[原题](dm-5-4.md#b162)

<a id="b41"></a>

<strong>a)</strong> The answer is 10 − 1 = 9, since the second list has only 1 element when the first list has been emptied.

<a id="b42"></a>

<strong>b)</strong> The answer is 10 − 5 = 5, since the second list has 5 elements when the first list has been emptied.

<a id="b43"></a>

<strong>c)</strong> The answer is 10 − 2 = 8, since the second list has 2 elements when the first list has been emptied.

<a id="b44"></a>

<strong>48.</strong> In each case we need to show that a certain number of comparisons is necessary in the worst case, and then we need to give an algorithm that does the merging with this many comparisons.

[原题](dm-5-4.md#b167)

<a id="b45"></a>

<strong>a)</strong> There are 5 possible outcomes (the element of the first list can be greater than 0, 1, 2, 3, or 4 elements of the second list). Therefore by decision tree theory (see [Section 11.2](dm-11-2.md)), at least ⌈log 5⌉ = 3 comparisons are needed. We can achieve this with a binary search: first compare the element of the first list to the second element of the second, and then at most two comparisons are needed to find the correct place for this element.

<a id="b46"></a>

<strong>b)</strong> Algorithm 10 merges the lists with 5 comparisons. We must show that 5 are needed in the worst case. Naively applying decision tree theory does not help, since ⌈log 15⌉ = 4 (there are C(5 + 2 − 1, 2) = 15 ways to choose the places among the second list for the elements of the first list to go). Instead, suppose that the lists are a<sub>1</sub>, a<sub>2</sub> and b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>4</sub>, in order. Then without loss of generality assume that the first comparison is a<sub>1</sub> against b<sub>i</sub>. If i ≥ 2 and a<sub>1</sub> &lt; b<sub>i</sub>, then there are at least 9 outcomes still possible, requiring ⌈log 9⌉ = 4 more comparisons. If i = 1 and a<sub>1</sub> &gt; b<sub>1</sub>, then there are 10 outcomes, again requiring 4 more comparisons.

<a id="b47"></a>

<strong>c)</strong> There are C(5 + 3 − 1, 3) = 35 outcomes, so at least ⌈log 35⌉ = 6 comparisons are needed. On the other hand Algorithm 10 uses only 6 comparisons.

<a id="b48"></a>

<strong>d)</strong> There are C(5 + 4 − 1, 4) = 70 outcomes, so at least ⌈log 70⌉ = 7 comparisons are needed. On the other hand Algorithm 10 uses only 7 comparisons.

<a id="b49"></a>

<strong>50.</strong> On the first pass, we separate the list into two lists, the first being all the elements less than 3 (namely 1 and 2), and the second being all the elements greater than 3, namely 5, 7, 8, 9, 4, 6 (in that order). As soon as each of these two lists is sorted (recursively) by quick sort, we are done. We show the entire process in the following sequence of list. The numbers in parentheses are the numbers that are correctly placed by the algorithm on the current level of recursion, and the brackets are those elements that were correctly placed previously. Five levels of recursion are required. 12(3)578946, (1)2\[3\]4(5)7896, \[1\](2)\[3\](4)\[5\]6(7)89, \[1\]\[2\]\[3\]\[4\]\[5\](6)\[7\](8)9, \[1\]\[2\]\[3\]\[4\]\[5\]\[6\]\[7\]\[8\](9)

[原题](dm-5-4.md#b174)

<a id="b50"></a>

<strong>52.</strong> In practice, this algorithm is coded differently from what we show here, requiring more comparisons but being more efficient because the data structures are simpler (and the sorting is done in place). We denote the list a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub> by a, with similar notations for the other lists. Also, rather than putting a<sub>1</sub> at the end of the first sublist, we put it between the two sublists and do not have to deal with it in either sublist.

[原题](dm-5-4.md#b176)

<a id="b51"></a>

```
procedure quick(a₁, a₂,..., a_{n})
b := the empty list
c := the empty list
temp := a₁
for i := 2 to n
    if a_{i} < a₁ then adjoin a_{i} to the end of list b
    else adjoin a_{i} to the end of list c
{notation: m = length(b) and k = length(c) }
if m ≠ 0 then quick(b₁, b₂,..., b_{m})
if k ≠ 0 then quick(c₁, c₂,..., c_{k})
{now put the sorted lists back into a }
for i := 1 to m
    a_{i} := b_{i}
a_{m+1} := temp
for i := 1 to k
    a_{m+i+1} := c_{i}
{the list a is now sorted}
```

<a id="b52"></a>

<strong>54.</strong> In the best case, the initial split will require 3 comparisons and result in sublists of length 1 and 2 still to be sorted. These require 0 and 1 comparisons, respectively, and the list has been sorted. Therefore the answer is 3 + 0 + 1 = 4.

[原题](dm-5-4.md#b178)
