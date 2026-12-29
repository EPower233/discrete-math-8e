# Questions for Chapter 3

原版第 30–33 页 · [中文](../zh/dm-sup-bank-3-q.md) · [目录](../目录.md)

[教材](dm-3-intro.md#b0) · [题库答案](dm-sup-bank-3-a.md#b0)

<a id="b0"></a>

<strong>1.</strong> Describe an algorithm that takes a list of n integers a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub> and finds the number of integers each greater than five in the list.

[答案](dm-sup-bank-3-a.md#b0)

<a id="b1"></a>

<strong>2.</strong> Describe an algorithm that takes a list of integers a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub> (n ≥ 2) and finds the second-largest integer in the sequence by going through the list and keeping track of the largest and second-largest integer encountered.

[答案](dm-sup-bank-3-a.md#b2)

<a id="b2"></a>

<strong>3.</strong> Describe an algorithm that takes a list of n integers (n ≥ 1) and finds the location of the last even integer in the list, and returns 0 if there are no even integers in the list.

[答案](dm-sup-bank-3-a.md#b4)

<a id="b3"></a>

<strong>4.</strong> Describe an algorithm that takes a list of n integers (n ≥ 1) and finds the average of the largest and smallest integers in the list.

[答案](dm-sup-bank-3-a.md#b6)

<a id="b4"></a>

<strong>5.</strong> Express a brute-force algorithm that finds the second largest element in a list a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub> (n ≥ 2) of distinct integers by finding the largest element, placing it at the beginning of the sequence, then finding the largest element of the remaining sequence.

[答案](dm-sup-bank-3-a.md#b8)

<a id="b5"></a>

<strong>6.</strong> Express a brute-force algorithm that finds the largest product of two numbers in a list a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>n</sub> (n ≥ 2) that is less than a threshold N.

[答案](dm-sup-bank-3-a.md#b10)

<a id="b6"></a>

<strong>7.</strong> Describe in words how the binary search works.

[答案](dm-sup-bank-3-a.md#b12)

<a id="b7"></a>

<strong>8.</strong> List all the steps the binary search algorithm uses to search for 27 in the following list: 5, 6, 8, 12, 15, 21, 25, 31.

[答案](dm-sup-bank-3-a.md#b13)

<a id="b8"></a>

<strong>9.</strong> List all the steps that bubble sort uses to sort 8, 20, 13, 16, 9

[答案](dm-sup-bank-3-a.md#b14)

<a id="b9"></a>

<strong>10.</strong> List all the steps that insertion sort uses to sort 8, 20, 13, 16, 9

[答案](dm-sup-bank-3-a.md#b15)

<a id="b10"></a>

<strong>11.</strong> List all the steps that the naive string matcher uses to match the pattern xy in the text yxyxxy.

[答案](dm-sup-bank-3-a.md#b16)

<a id="b11"></a>

<strong>12.</strong> You have supplies of boards that are one foot, five feet, seven feet, and twelve feet long. You need to lay pieces end-to-end to make a molding 15 feet long and wish to do this using the fewest number of pieces possible. Explain why the greedy algorithm of taking boards of the longest length at each stage (so long as the total length of the boards selected does not exceed 15 feet) does not give the fewest number of boards possible.

[答案](dm-sup-bank-3-a.md#b17)

<a id="b12"></a>

<strong>13.</strong> Prove or disprove that the cashier’s algorithm for making change always uses the fewest coins possible when the denominations available are pennies (1-cent coins), nickels (5-cent coins), and quarters (25-cent coins).

[答案](dm-sup-bank-3-a.md#b18)

<a id="b13"></a>

<strong>14.</strong> Prove or disprove that the cashier’s algorithm for making change always uses the fewest coins possible when the denominations available are 1-cent coins, 8-cent coins, and 20-cent coins.

[答案](dm-sup-bank-3-a.md#b19)

<a id="b14"></a>

<strong>15.</strong> Use the definition of big-O to prove that 1<sup>2</sup> + 2<sup>2</sup> + · · · + n<sup>2</sup> is O(n<sup>3</sup>).

[答案](dm-sup-bank-3-a.md#b20)

<a id="b15"></a>

<strong>16.</strong> Use the definition of big-O to prove that $\displaystyle\frac{3n-8-4n^3}{2n-1}$ is O(n<sup>2</sup>).

[答案](dm-sup-bank-3-a.md#b21)

<a id="b16"></a>

<strong>17.</strong> Use the definition of big-O to prove that 1<sup>3</sup> + 2<sup>3</sup> + · · · + n<sup>3</sup> is O(n<sup>4</sup>).

[答案](dm-sup-bank-3-a.md#b22)

<a id="b17"></a>

<strong>18.</strong> Use the definition of big-O to prove that $\displaystyle\frac{6n+4n^5-4}{7n^2-3}$ is O(n<sup>3</sup>).

[答案](dm-sup-bank-3-a.md#b23)

<a id="b18"></a>

<strong>19.</strong> Use the definition of big-O to prove that 1 · 2 + 2 · 3 + 3 · 4 + · · · + (n − 1) · n is O(n<sup>3</sup>).

[答案](dm-sup-bank-3-a.md#b24)

<a id="b19"></a>

<strong>20.</strong> Let f(n) = 3n<sup>2</sup> + 8n + 7. Show that f(n) is O(n<sup>2</sup>). Find C and k from the definition.

[答案](dm-sup-bank-3-a.md#b25)

<a id="b20"></a>

In questions 21–26 find the best big-O function for the function. Choose your answer from among the following:

<a id="b21"></a>

$$
1, \log _{2} n, n, n \log _{2} n, n^{2}, n^{3}, . . . , 2^{n}, n!.
$$

<a id="b22"></a>

<strong>21.</strong>

$$
f(n) = 1 + 4 + 7 + \cdot \cdot \cdot + (3n + 1)
$$

[答案](dm-sup-bank-3-a.md#b26)

<a id="b23"></a>

<strong>22.</strong>

$$
g(n) = 1 + 3 + 5 + 7 + \cdot \cdot \cdot + (2n - 1)
$$

[答案](dm-sup-bank-3-a.md#b27)

<a id="b24"></a>

<strong>23.</strong>

$$
\frac{3-2n^4-4n}{2n^3-3n}
$$

[答案](dm-sup-bank-3-a.md#b28)

<a id="b25"></a>

<strong>24.</strong>

$$
f(n) = 1 + 2 + 3 + \cdot \cdot \cdot + (n^{2} - 1) + n^{2}
$$

[答案](dm-sup-bank-3-a.md#b29)

<a id="b26"></a>

<strong>25.</strong>

$$
\lceil n + 2\rceil \cdot \left\lceil \frac{n}{3}\right\rceil
$$

[答案](dm-sup-bank-3-a.md#b30)

<a id="b27"></a>

<strong>26.</strong>

$$
3n^{4} + \log _{2} n^{8}
$$

[答案](dm-sup-bank-3-a.md#b31)

<a id="b28"></a>

<strong>27.</strong> Show that $\displaystyle\sum _{j=1}^n(j^3+j)$ is O(n<sup>4</sup>).

[答案](dm-sup-bank-3-a.md#b32)

<a id="b29"></a>

<strong>28.</strong> Show that f(x) = (x + 2) log<sub>2</sub>(x<sup>2</sup> + 1) + log<sub>2</sub>(x<sup>3</sup> + 1) is O(x log<sub>2</sub> x).

[答案](dm-sup-bank-3-a.md#b33)

<a id="b30"></a>

<strong>29.</strong> Find the best big-O function for n<sup>3</sup> + sin n<sup>7</sup>.

[答案](dm-sup-bank-3-a.md#b34)

<a id="b31"></a>

<strong>30.</strong> Find the best big-O function for $\displaystyle\frac{x^3+7x}{3x+1}$.

[答案](dm-sup-bank-3-a.md#b35)

<a id="b32"></a>

<strong>31.</strong> Prove that 5x<sup>4</sup> + 2x<sup>3</sup> − 1 is Θ(x<sup>4</sup>).

[答案](dm-sup-bank-3-a.md#b36)

<a id="b33"></a>

<strong>32.</strong> Prove that $\displaystyle\frac{x^3+7x^2+3}{2x+1}$ is Θ(x<sup>2</sup>).

[答案](dm-sup-bank-3-a.md#b37)

<a id="b34"></a>

<strong>33.</strong> Prove that x<sup>3</sup> + 7x + 2 is Ω(x<sup>3</sup>).

[答案](dm-sup-bank-3-a.md#b38)

<a id="b35"></a>

<strong>34.</strong> Arrange the functions n<sup>3/2</sup>, log(n<sup>n</sup>), (n<sup>100</sup>)<sup>n</sup> and log(n!) in a list so that each function is big-O of the next function.

[答案](dm-sup-bank-3-a.md#b39)

<a id="b36"></a>

<strong>35.</strong> Arrange the following functions in a list so each is big-O of the next one in the list: n<sup>3</sup> + 88n<sup>2</sup> + 3, log n<sup>4</sup>, 3<sup>n</sup>, n<sup>2</sup> log n, n · 2<sup>n</sup>, 10000

[答案](dm-sup-bank-3-a.md#b40)

<a id="b37"></a>

<strong>36.</strong> Arrange the following functions in a list so each is big-O of the next one in the list: log n<sup>2</sup>, log log n, n log n, log(n<sup>2</sup> + 1), log 2<sup>n</sup>

[答案](dm-sup-bank-3-a.md#b41)

<a id="b38"></a>

<strong>37.</strong> Find all pairs of functions in this list that are of the same order: n<sup>2</sup> + log n, 2<sup>n</sup> + 3<sup>n</sup>, 100n<sup>3</sup> + n<sup>2</sup>, n<sup>2</sup> + 2<sup>n</sup>, n<sup>2</sup> + n<sup>3</sup>, 3n<sup>3</sup> + 2<sup>n</sup>.

[答案](dm-sup-bank-3-a.md#b42)

<a id="b39"></a>

<strong>38.</strong> Suppose you have two different algorithms for solving a problem. To solve a problem of size n, the first algorithm uses exactly $n\sqrt n$ operations and the second algorithm uses exactly n<sup>2</sup> log n operations. As n grows, which algorithm uses fewer operations?

[答案](dm-sup-bank-3-a.md#b43)

<a id="b40"></a>

In questions 39–49 find the “best” big-O notation to describe the complexity of the algorithm. Choose your answers from the following:

<a id="b41"></a>

$$
1, \log _{2} n, n, n \log _{2} n, n^{2}, n^{3}, . . . , 2^{n}, n! .
$$

<a id="b42"></a>

<strong>39.</strong> A binary search of n elements.

[答案](dm-sup-bank-3-a.md#b44)

<a id="b43"></a>

<strong>40.</strong> A linear search to find the smallest number in a list of n numbers.

[答案](dm-sup-bank-3-a.md#b45)

<a id="b44"></a>

<strong>41.</strong> An algorithm that lists all ways to put the numbers 1, 2, 3, . . . , n in a row.

[答案](dm-sup-bank-3-a.md#b46)

<a id="b45"></a>

<strong>42.</strong> An algorithm that prints all bit strings of length n.

[答案](dm-sup-bank-3-a.md#b47)

<a id="b46"></a>

<strong>43.</strong> The number of print statements in the following:

[答案](dm-sup-bank-3-a.md#b48)

<a id="b47"></a>

```
i := 1, j := 1
while i ≤ n
    while j ≤ i
        print “hello”;
        j := j + 1
    i := i + 1
```

<a id="b48"></a>

<strong>44.</strong> The number of print statements in the following:

[答案](dm-sup-bank-3-a.md#b49)

<a id="b49"></a>

```
while n > 1
    print “hello”;
    n := ⌊n/2⌋
```

<a id="b50"></a>

<strong>45.</strong> An iterative algorithm to compute n!, (counting the number of multiplications)

[答案](dm-sup-bank-3-a.md#b50)

<a id="b51"></a>

<strong>46.</strong> An algorithm that finds the average of n numbers by adding them and dividing by n

[答案](dm-sup-bank-3-a.md#b51)

<a id="b52"></a>

<strong>47.</strong> An algorithm that prints all subsets of size three of the set {1, 2, 3, . . . , n}

[答案](dm-sup-bank-3-a.md#b52)

<a id="b53"></a>

<strong>48.</strong> The best-case analysis of a linear search of a list of size n (counting the number of comparisons)

[答案](dm-sup-bank-3-a.md#b53)

<a id="b54"></a>

<strong>49.</strong> The worst-case analysis of a linear search of a list of size n (counting the number of comparisons)

[答案](dm-sup-bank-3-a.md#b54)

<a id="b55"></a>

<strong>50.</strong> Give a big-O estimate for the number of operations (where an operation is an addition or a multiplication) used in this segment of an algorithm:

[答案](dm-sup-bank-3-a.md#b55)

<a id="b56"></a>

```
t := 1
for i := n to n²
    t := t + 2it
```

<a id="b57"></a>

<strong>51.</strong> Give a big-O estimate for the number of operations (where an operation is an addition or a multiplication) used in this segment of an algorithm:

[答案](dm-sup-bank-3-a.md#b56)

<a id="b58"></a>

```
t := 0
for i := 1 to n
    for j := 1 to n
        t := (it + jt + 1)²
```

<a id="b59"></a>

In 52–55 assume that the number of multiplications of entries used to multiply a p × q and a q × r matrix is pqr.

<a id="b60"></a>

<strong>52.</strong> What is the most efficient way to multiply the matrices <strong>A</strong><sub>1</sub>, <strong>A</strong><sub>2</sub>, <strong>A</strong><sub>3</sub> of sizes 20 × 5, 5 × 50, 50 × 5?

[答案](dm-sup-bank-3-a.md#b57)

<a id="b61"></a>

<strong>53.</strong> What is the most efficient way to multiply the matrices <strong>A</strong><sub>1</sub>, <strong>A</strong><sub>2</sub>, <strong>A</strong><sub>3</sub> of sizes 10 × 50, 50 × 10, 10 × 40?

[答案](dm-sup-bank-3-a.md#b58)

<a id="b62"></a>

<strong>54.</strong> What is the best order to form the product <strong>ABC</strong> if <strong>A</strong>, <strong>B</strong> and <strong>C</strong> are matrices with dimensions 2 × 5, 5 × 7 and 7 × 3, respectively?

[答案](dm-sup-bank-3-a.md#b59)

<a id="b63"></a>

<strong>55.</strong> What is the best order to form the product <strong>ABC</strong> if <strong>A</strong>, <strong>B</strong> and <strong>C</strong> are matrices with dimensions 8 × 3, 3 × 6 and 6 × 12, respectively?

[答案](dm-sup-bank-3-a.md#b60)
