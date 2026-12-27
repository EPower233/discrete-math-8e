# Chapter 3 review and projects

原版第 268–273 页 · [中文](../zh/dm-3-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 3 章　关键术语和结论、复习题](../../references/dm.pdf#page=238)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>algorithm:</strong> a finite sequence of precise instructions for performing a computation or solving a problem

<a id="b3"></a>

<strong>searching algorithm:</strong> the problem of locating an element in a list

<a id="b4"></a>

<strong>linear search algorithm:</strong> a procedure for searching a list element by element

<a id="b5"></a>

<strong>binary search algorithm:</strong> a procedure for searching an ordered list by successively splitting the list in half

<a id="b6"></a>

<strong>sorting:</strong> the reordering of the elements of a list into prescribed order

<a id="b7"></a>

<strong>string searching:</strong> given a string, determining all the occurrences where this string occurs within a longer string

<a id="b8"></a>

<strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong><strong>) is</strong> <strong><em>O</em></strong><strong>(</strong><strong><em>g</em></strong><strong>(</strong><strong><em>x</em></strong><strong>)):</strong> the fact that |<em>f</em> (<em>x</em>)| ≤ <em>C</em>|<em>g</em>(<em>x</em>)| for all <em>x &gt; k</em> for some constants <em>C</em> and <em>k</em>

<a id="b9"></a>

<strong>witness to the relationship</strong> <strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong><strong>) is</strong> <strong><em>O</em></strong><strong>(</strong><strong><em>g</em></strong><strong>(</strong><strong><em>x</em></strong><strong>)):</strong> a pair <em>C</em> and <em>k</em> such that |<em>f</em> (<em>x</em>)| ≤ <em>C</em>|<em>g</em>(<em>x</em>)| whenever <em>x &gt; k</em>

<a id="b10"></a>

<strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong><strong>) is</strong> <strong>𝛀(</strong><strong><em>g</em></strong><strong>(</strong><strong><em>x</em></strong><strong>)):</strong> the fact that |<em>f</em> (<em>x</em>)| ≥ <em>C</em>|<em>g</em>(<em>x</em>)| for all <em>x &gt; k</em> for some positive constants <em>C</em> and <em>k</em>

<a id="b11"></a>

<strong><em>f</em></strong><strong>(</strong><strong><em>x</em></strong><strong>) is</strong> <strong>𝚯(</strong><strong><em>g</em></strong><strong>(</strong><strong><em>x</em></strong><strong>)):</strong> the fact that <em>f</em> (<em>x</em>) is both <em>O</em>(<em>g</em>(<em>x</em>)) and Ω(<em>g</em>(<em>x</em>))

<a id="b12"></a>

<strong>time complexity:</strong> the amount of time required for an algorithm to solve a problem

<a id="b13"></a>

<strong>space complexity:</strong> the amount of space in computer memory required for an algorithm to solve a problem

<a id="b14"></a>

<strong>worst-case time complexity:</strong> the greatest amount of time required for an algorithm to solve a problem of a given size

<a id="b15"></a>

<strong>average-case time complexity:</strong> the average amount of time required for an algorithm to solve a problem of a given size

<a id="b16"></a>

<strong>algorithmic paradigm:</strong> a general approach for constructing algorithms based on a particular concept

<a id="b17"></a>

<strong>brute force:</strong> the algorithmic paradigm based on constructing algorithms for solving problems in a naive manner from the statement of the problem and definitions

<a id="b18"></a>

<strong>greedy algorithm:</strong> an algorithm that makes the best choice at each step according to some specified condition

<a id="b19"></a>

<strong>tractable problem:</strong> a problem for which there is a worst-case polynomial-time algorithm that solves it

<a id="b20"></a>

<strong>intractable problem:</strong> a problem for which no worst-case polynomial-time algorithm exists for solving it

<a id="b21"></a>

<strong>solvable problem:</strong> a problem that can be solved by an algorithm

<a id="b22"></a>

<strong>unsolvable problem:</strong> a problem that cannot be solved by an algorithm

<a id="b23"></a>

<strong>RESULTS</strong>

<a id="b24"></a>

<strong>linear and binary search algorithms:</strong> (given in [Section 3.1](dm-3-1.md))

<a id="b25"></a>

<strong>bubble sort:</strong> a sorting that uses passes where successive items are interchanged if they are in the wrong order

<a id="b26"></a>

<strong>insertion sort:</strong> a sorting that at the <em>j</em>th step inserts the <em>j</em>th element into the correct position in the list, when the first <em>j</em> − 1 elements of the list are already sorted

<a id="b27"></a>

The linear search has <em>O</em>(<em>n</em>) worst case time complexity.

<a id="b28"></a>

The binary search has <em>O</em>(log <em>n</em>) worst case time complexity.

<a id="b29"></a>

The bubble and insertion sorts have <em>O</em>(<em>n</em><sup>2</sup>) worst case time complexity.

<a id="b30"></a>

log <em>n</em>! is <em>O</em>(<em>n</em> log <em>n</em>).

<a id="b31"></a>

If <em>f</em><sub>1</sub>(<em>x</em>) is <em>O</em>(<em>g</em><sub>1</sub>(<em>x</em>)) and <em>f</em><sub>2</sub>(<em>x</em>) is <em>O</em>(<em>g</em><sub>2</sub>(<em>x</em>)), then ( <em>f</em><sub>1</sub> + <em>f</em><sub>2</sub>)(<em>x</em>) is <em>O</em>(max(<em>g</em><sub>1</sub>(<em>x</em>), <em>g</em><sub>2</sub>(<em>x</em>))) and ( <em>f</em><sub>1</sub><em>f</em><sub>2</sub>)(<em>x</em>) is <em>O</em>((<em>g</em><sub>1</sub><em>g</em><sub>2</sub>(<em>x</em>)).

<a id="b32"></a>

If <em>a</em><sub>0</sub><em>, a</em><sub>1</sub>, … <em>, a</em><sub><em>n</em></sub> are real numbers with <em>a</em><sub><em>n</em></sub> ≠ 0, then <em>a</em><sub><em>n</em></sub><em>x</em><sup><em>n</em></sup> + <em>a</em><sub><em>n</em></sub><sub>−1</sub><em>x</em><sup><em>n</em></sup><sup>−1</sup> + ⋯ + <em>a</em><sub>1</sub><em>x</em> + <em>a</em><sub>0</sub> is Θ(<em>x</em><sup><em>n</em></sup>), and hence <em>O</em>(<em>n</em>) and Ω(<em>n</em>).

<a id="b33"></a>

## Review Questions

<a id="b34"></a>

<strong>1. a)</strong> Define the term <em>algorithm</em>.

<a id="b35"></a>

<strong>b)</strong> What are the different ways to describe algorithms?

<a id="b36"></a>

<strong>c)</strong> What is the difference between an algorithm for solving a problem and a computer program that solves this problem?

<a id="b37"></a>

<strong>2. a)</strong> Describe, using English, an algorithm for finding the largest integer in a list of <em>n</em> integers.

<a id="b38"></a>

<strong>b)</strong> Express this algorithm in pseudocode.

<a id="b39"></a>

<strong>c)</strong> How many comparisons does the algorithm use?

<a id="b40"></a>

<strong>3. a)</strong> State the definition of the fact that <em>f</em> (<em>n</em>) is <em>O</em>(<em>g</em>(<em>n</em>)), where <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) are functions from the set of positive integers to the set of real numbers.

<a id="b41"></a>

<strong>b)</strong> Use the definition of the fact that <em>f</em> (<em>n</em>) is <em>O</em>(<em>g</em>(<em>n</em>)) directly to prove or disprove that <em>n</em><sup>2</sup> + 18<em>n</em> + 107 is <em>O</em>(<em>n</em><sup>3</sup>).

<a id="b42"></a>

<strong>c)</strong> Use the definition of the fact that <em>f</em> (<em>n</em>) is <em>O</em>(<em>g</em>(<em>n</em>)) directly to prove or disprove that <em>n</em><sup>3</sup> is <em>O</em>(<em>n</em><sup>2</sup> + 18<em>n</em> + 107).

<a id="b43"></a>

<strong>4.</strong> List these functions so that each function is big-<em>O</em> of the next function in the list: $(\log n)^{3},n^{3}/1,000,000,\sqrt{n}$, 100<em>n</em> + 101, 3<sup><em>n</em></sup>, <em>n</em>!, 2<sup><em>n</em></sup><em>n</em><sup>2</sup>.

<a id="b44"></a>

<strong>5. a)</strong> How can you produce a big-<em>O</em> estimate for a function that is the sum of different terms where each term is the product of several functions?

<a id="b45"></a>

<strong>b)</strong> Give a big-<em>O</em> estimate for the function <em>f</em> (<em>n</em>) = (<em>n</em>! + 1)(2<sup><em>n</em></sup> + 1) + (<em>n</em><sup><em>n</em></sup><sup>−2</sup> + 8<em>n</em><sup><em>n</em></sup><sup>−3</sup>)(<em>n</em><sup>3</sup> + 2<sup><em>n</em></sup>). For the function <em>g</em> in your estimate <em>f</em> (<em>x</em>) is <em>O</em>(<em>g</em>(<em>x</em>)), use a simple function of smallest possible order.

<a id="b46"></a>

<strong>6. a)</strong> Define what the worst-case time complexity, average-case time complexity, and best-case time complexity (in terms of comparisons) mean for an algorithm that finds the smallest integer in a list of <em>n</em> integers.

<a id="b47"></a>

<strong>b)</strong> What are the worst-case, average-case, and best-case time complexities, in terms of comparisons, of the algorithm that finds the smallest integer in a list of <em>n</em> integers by comparing each of the integers with the smallest integer found so far?

<a id="b48"></a>

<strong>7. a)</strong> Describe the linear search and binary search algorithm for finding an integer in a list of integers in increasing order.

<a id="b49"></a>

<strong>b)</strong> Compare the worst-case time complexities of these two algorithms.

<a id="b50"></a>

<strong>c)</strong> Is one of these algorithms always faster than the other (measured in terms of comparisons)?

<a id="b51"></a>

<strong>8. a)</strong> Describe the bubble sort algorithm.

<a id="b52"></a>

<strong>b)</strong> Use the bubble sort algorithm to sort the list 5, 2, 4, 1, 3.

<a id="b53"></a>

<strong>c)</strong> Give a big-<em>O</em> estimate for the number of comparisons used by the bubble sort.

<a id="b54"></a>

<strong>9. a)</strong> Describe the insertion sort algorithm.

<a id="b55"></a>

<strong>b)</strong> Use the insertion sort algorithm to sort the list 2, 5, 1, 4, 3.

<a id="b56"></a>

<strong>c)</strong> Give a big-<em>O</em> estimate for the number of comparisons used by the insertion sort.

<a id="b57"></a>

<strong>10. a)</strong> Explain the concept of a greedy algorithm.

<a id="b58"></a>

<strong>b)</strong> Provide an example of a greedy algorithm that produces an optimal solution and explain why it produces an optimal solution.

<a id="b59"></a>

<strong>c)</strong> Provide an example of a greedy algorithm that does not always produce an optimal solution and explain why it fails to do so.

<a id="b60"></a>

<strong>11.</strong> Define what it means for a problem to be tractable and what it means for a problem to be solvable.

<a id="b61"></a>

## Supplementary Exercises

<a id="b62"></a>

<strong>1. a)</strong> Describe an algorithm for locating the last occurrence of the largest number in a list of integers.

[答案](dm-answers-3.md#b132)

<a id="b63"></a>

<strong>b)</strong> Estimate the number of comparisons used.

<a id="b64"></a>

<strong>2. a)</strong> Describe an algorithm for finding the first and second largest elements in a list of integers.

[题解](dm-sup-3-supp.md#b0)

<a id="b65"></a>

<strong>b)</strong> Estimate the number of comparisons used.

<a id="b66"></a>

<strong>3. a)</strong> Give an algorithm to determine whether a bit string contains a pair of consecutive zeros.

[答案](dm-answers-3.md#b135)

<a id="b67"></a>

<strong>b)</strong> How many comparisons does the algorithm use?

<a id="b68"></a>

<strong>4. a)</strong> Suppose that a list contains integers that are in order of largest to smallest and an integer can appear repeatedly in this list. Devise an algorithm that locates all occurrences of an integer <em>x</em> in the list.

[题解](dm-sup-3-supp.md#b3)

<a id="b69"></a>

<strong>b)</strong> Estimate the number of comparisons used.

<a id="b70"></a>

<strong>5. a)</strong> Adapt [Algorithm 1](dm-3-1.md#b21) in [Section 3.1](dm-3-1.md) to find the maximum and the minimum of a sequence of <em>n</em> elements by employing a temporary maximum and a temporary minimum that is updated as each successive element is examined.

[答案](dm-answers-3.md#b138)

<a id="b71"></a>

<strong>b)</strong> Describe the algorithm from part (a) in pseudocode.

<a id="b72"></a>

<strong>c)</strong> How many comparisons of elements in the sequence are carried out by this algorithm? (Do not count comparisons used to determine whether the end of the sequence has been reached.)

<a id="b73"></a>

<strong>6. a)</strong> Describe in detail (and in English) the steps of an algorithm that finds the maximum and minimum of a sequence of <em>n</em> elements by examining pairs of successive elements, keeping track of a temporary maximum and a temporary minimum. If <em>n</em> is odd, both the temporary maximum and temporary minimum should initially equal the first term, and if <em>n</em> is even, the temporary minimum and temporary maximum should be found by comparing the initial two elements. The temporary maximum and temporary minimum should be updated by comparing them with the maximum and minimum of the pair of elements being examined.

[题解](dm-sup-3-supp.md#b6)

<a id="b74"></a>

<strong>b)</strong> Express the algorithm described in part (a) in pseudocode.

<a id="b75"></a>

<strong>c)</strong> How many comparisons of elements of the sequence are carried out by this algorithm? (Do not count comparisons used to determine whether the end of the sequence has been reached.) How does this compare to the number of comparisons used by the algorithm in Exercise 5?

<a id="b76"></a>

<strong>∗7.</strong> Show that the worst-case complexity in terms of comparisons of an algorithm that finds the maximum and minimum of <em>n</em> elements is at least ⌈3<em>n</em>∕2⌉ − 2.

[答案](dm-answers-3.md#b142)

<a id="b77"></a>

<strong>8.</strong> Devise an efficient algorithm for finding the second largest element in a sequence of <em>n</em> elements and determine the worst-case complexity of your algorithm.

[题解](dm-sup-3-supp.md#b10)

<a id="b78"></a>

<strong>9.</strong> Devise an algorithm that finds all equal pairs of sums of two terms of a sequence of <em>n</em> numbers, and determine the worst-case complexity of your algorithm.

[答案](dm-answers-3.md#b144)

<a id="b79"></a>

<strong>10.</strong> Devise an algorithm that finds the closest pair of integers in a sequence of <em>n</em> integers, and determine the worst-case complexity of your algorithm. \[<em>Hint:</em> Sort the sequence. Use the fact that sorting can be done with worst-case time complexity <em>O</em>(<em>n</em> log <em>n</em>).\]

[题解](dm-sup-3-supp.md#b11)

<a id="b80"></a>

The <strong>shaker sort</strong> (or <strong>bidirectional bubble sort</strong>) successively compares pairs of adjacent elements, exchanging them if they are out of order, and alternately passing through the list from the beginning to the end and then from the end to the beginning until no exchanges are needed.

<a id="b81"></a>

<strong>11.</strong> Show the steps used by the shaker sort to sort the list 3, 5, 1, 4, 6, 2.

[答案](dm-answers-3.md#b146)

<a id="b82"></a>

<strong>12.</strong> Express the shaker sort in pseudocode.

[题解](dm-sup-3-supp.md#b12)

<a id="b83"></a>

<strong>13.</strong> Show that the shaker sort has <em>O</em>(<em>n</em><sup>2</sup>) complexity measured in terms of the number of comparisons it uses.

[答案](dm-answers-3.md#b147)

<a id="b84"></a>

<strong>14.</strong> Explain why the shaker sort is efficient for sorting lists that are already in close to the correct order.

[题解](dm-sup-3-supp.md#b14)

<a id="b85"></a>

<strong>15.</strong> Show that (<em>n</em> log <em>n</em> + <em>n</em><sup>2</sup>)<sup>3</sup> is <em>O</em>(<em>n</em><sup>6</sup>).

[答案](dm-answers-3.md#b148)

<a id="b86"></a>

<strong>16.</strong> Show that 8<em>x</em><sup>3</sup> + 12<em>x</em> + 100 log <em>x</em> is <em>O</em>(<em>x</em><sup>3</sup>).

[题解](dm-sup-3-supp.md#b15)

<a id="b87"></a>

<strong>17.</strong> Give a big-<em>O</em> estimate for (<em>x</em><sup>2</sup> + <em>x</em>(log <em>x</em>)<sup>3</sup>) ⋅ (2<sup><em>x</em></sup> + <em>x</em><sup>3</sup>).

[答案](dm-answers-3.md#b149)

<a id="b88"></a>

<strong>18.</strong> Find a big-<em>O</em> estimate for $\sum^{n}_{j=1}j(j+1)$.

[题解](dm-sup-3-supp.md#b16)

<a id="b89"></a>

<strong>∗19.</strong> Show that <em>n</em>! is not <em>O</em>(2<sup><em>n</em></sup>).

[答案](dm-answers-3.md#b150)

<a id="b90"></a>

<strong>∗20.</strong> Show that <em>n</em><sup><em>n</em></sup> is not <em>O</em>(<em>n</em>!).

[题解](dm-sup-3-supp.md#b17)

<a id="b91"></a>

<strong>21.</strong> Find all pairs of functions of the same order in this list of functions: <em>n</em><sup>2</sup> + (log <em>n</em>)<sup>2</sup>, <em>n</em><sup>2</sup> + <em>n</em>, <em>n</em><sup>2</sup> + log 2<sup><em>n</em></sup> + 1, (<em>n</em> + 1)<sup>3</sup> − (<em>n</em> − 1)<sup>3</sup>, and (<em>n</em> + log <em>n</em>)<sup>2</sup>.

[答案](dm-answers-3.md#b151)

<a id="b92"></a>

<strong>22.</strong> Find all pairs of functions of the same order in this list of functions <em>n</em><sup>2</sup> + 2<sup><em>n</em></sup>, <em>n</em><sup>2</sup> + 2<sup>100</sup>, <em>n</em><sup>2</sup> + 2<sup>2</sup><sup><em>n</em></sup>, <em>n</em><sup>2</sup> + <em>n</em>!, <em>n</em><sup>2</sup> + 3<sup><em>n</em></sup>, and (<em>n</em><sup>2</sup> + 1)<sup>2</sup>.

[题解](dm-sup-3-supp.md#b20)

<a id="b93"></a>

<strong>23.</strong> Find an integer <em>n</em> with <em>n &gt;</em> 2 for which $n^{2^{100}}<2^{n}$.

[答案](dm-answers-3.md#b152)

<a id="b94"></a>

<strong>24.</strong> Find an integer <em>n</em> with <em>n &gt;</em> 2 for which $(\log n)^{2^{100}}<\sqrt{n}$.

[题解](dm-sup-3-supp.md#b21)

<a id="b95"></a>

<strong>∗25.</strong> Arrange the functions <em>n</em><sup><em>n</em></sup>, (log <em>n</em>)<sup>2</sup>, <em>n</em><sup>1</sup><sup>.</sup><sup>0001</sup>, (1<em>.</em>0001)<sup><em>n</em></sup>, $2^{\sqrt{\log_{2}n}}$, and <em>n</em>(log <em>n</em>)<sup>1001</sup> in a list so that each function is big-<em>O</em> of the next function. \[<em>Hint:</em> To determine the relative size of some of these functions, take logarithms.\]

[答案](dm-answers-3.md#b153)

<a id="b96"></a>

<strong>∗26.</strong> Arrange the function 2<sup>100</sup><sup><em>n</em></sup>, $2^{n^{2}}$ , 2<sup><em>n</em></sup><sup>!</sup>, $2^{2^{n}}$ , <em>n</em><sup>log</sup><sup><em>n</em></sup>, <em>n</em> log <em>n</em> log log <em>n</em>, <em>n</em><sup>3∕2</sup>, <em>n</em>(log <em>n</em>)<sup>3∕2</sup>, and <em>n</em><sup>4∕3</sup>(log <em>n</em>)<sup>2</sup> in a list so that each function is big-<em>O</em> of the next function. \[<em>Hint:</em> To determine the relative size of some of these functions, take logarithms.\]

[题解](dm-sup-3-supp.md#b22)

<a id="b97"></a>

<strong>∗27.</strong> Give an example of two increasing functions <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) from the set of positive integers to the set of positive integers such that neither <em>f</em> (<em>n</em>) is <em>O</em>(<em>g</em>(<em>n</em>)) nor <em>g</em>(<em>n</em>) is <em>O</em>( <em>f</em> (<em>n</em>)).

[答案](dm-answers-3.md#b154)

<a id="b98"></a>

<strong>28.</strong> Show that if the denominations of coins are <em>c</em><sup>0</sup><em>, c</em><sup>1</sup>, … <em>, c</em><sup><em>k</em></sup>, where <em>k</em> is a positive integer and <em>c</em> is a positive integer, <em>c &gt;</em> 1, the greedy algorithm always produces change using the fewest coins possible.

[题解](dm-sup-3-supp.md#b24)

<a id="b99"></a>

<strong>29. a)</strong> Use pseudocode to specify a brute-force algorithm that determines when given as input a sequence of <em>n</em> positive integers whether there are two distinct terms of the sequence that have as sum a third term. The algorithm should loop through all triples of terms of the sequence, checking whether the sum of the first two terms equals the third.

[答案](dm-answers-3.md#b155)

<a id="b100"></a>

<strong>b)</strong> Give a big-<em>O</em> estimate for the complexity of the brute-force algorithm from part (a).

<a id="b101"></a>

<strong>30. a)</strong> Devise a more efficient algorithm for solving the problem described in Exercise 29 that first sorts the input sequence and then checks for each pair of terms whether their difference is in the sequence.

[题解](dm-sup-3-supp.md#b25)

<a id="b102"></a>

<strong>b)</strong> Give a big-<em>O</em> estimate for the complexity of this algorithm. Is it more efficient than the brute-force algorithm from Exercise 29?

<a id="b103"></a>

Suppose we have <em>s</em> men and <em>s</em> women each with their preference lists for the members of the opposite gender, as described in the preamble to [Exercise 64](dm-3-1.md#b219) in [Section 3.1](dm-3-1.md). We say that a woman <em>w</em> is a <strong>valid partner</strong> for a man <em>m</em> if there is some stable matching in which they are paired. Similarly, a man <em>m</em> is a <strong>valid partner</strong> for a woman <em>w</em> if there is some stable matching in which they are paired. A matching in which each man is assigned his valid partner ranking highest on his preference list is called <strong>male optimal</strong>, and a matching in which each woman is assigned her valid partner ranking lowest on her preference list is called <strong>female pessimal</strong>.

<a id="b104"></a>

<strong>31.</strong> Find all valid partners for each man and each woman if there are three men <em>m</em><sub>1</sub>, <em>m</em><sub>2</sub>, and <em>m</em><sub>3</sub> and three women <em>w</em><sub>1</sub>, <em>w</em><sub>2</sub>, <em>w</em><sub>3</sub> with these preference rankings of the men for the women, from highest to lowest: <em>m</em><sub>1</sub>: <em>w</em><sub>3</sub>, <em>w</em><sub>1</sub>, <em>w</em><sub>2</sub>; <em>m</em><sub>2</sub>: <em>w</em><sub>3</sub>, <em>w</em><sub>2</sub>, <em>w</em><sub>1</sub>; <em>m</em><sub>3</sub>: <em>w</em><sub>2</sub>, <em>w</em><sub>3</sub>, <em>w</em><sub>1</sub>; and with these preference rankings of the women for the men, from highest to lowest: <em>w</em><sub>1</sub>: <em>m</em><sub>3</sub>, <em>m</em><sub>2</sub>, <em>m</em><sub>1</sub>; <em>w</em><sub>2</sub>: <em>m</em><sub>1</sub>, <em>m</em><sub>3</sub>, <em>m</em><sub>2</sub>; <em>w</em><sub>3</sub>: <em>m</em><sub>3</sub>, <em>m</em><sub>2</sub>, <em>m</em><sub>1</sub>.

[答案](dm-answers-3.md#b158)

<a id="b105"></a>

<strong>∗32.</strong> Show that the deferred acceptance algorithm given in the preamble to [Exercise 65](dm-3-1.md#b221) of [Section 3.1](dm-3-1.md), always produces a male optimal and female pessimal matching.

[题解](dm-sup-3-supp.md#b27)

<a id="b106"></a>

<strong>33.</strong> Define what it means for a matching to be female optimal and for a matching to be male pessimal.

[答案](dm-answers-3.md#b159)

<a id="b107"></a>

<strong>∗34.</strong> Show that when woman do the proposing in the deferred acceptance algorithm, the matching produced is female optimal and male pessimal.

[题解](dm-sup-3-supp.md#b29)

<a id="b108"></a>

In Exercises 35 and 36 we consider variations on the problem of finding stable matchings of men and women described in the preamble to [Exercise 65](dm-3-1.md#b221) in [Section 3.1](dm-3-1.md).

<a id="b109"></a>

<strong>∗35.</strong> In this exercise we consider matching problems where there may be different numbers of men and women, so that it is impossible to match everyone with a member of the opposite gender.

[答案](dm-answers-3.md#b160)

<a id="b110"></a>

<strong>a)</strong> Extend the definition of a stable matching from that given in the preamble to [Exercise 64](dm-3-1.md#b219) in [Section 3.1](dm-3-1.md) to cover the case where there are unequal numbers of men and women. Avoid all cases where a man and a woman would prefer each other to their current situation, including those involving unmatched people. (Assume that an unmatched person prefers a match with a member of the opposite gender to remaining unmatched.)

<a id="b111"></a>

<strong>b)</strong> Adapt the deferred acceptance algorithm to find stable matchings, using the definition of stable matchings from part (a), when there are different numbers of men and women.

<a id="b112"></a>

<strong>c)</strong> Prove that all matchings produced by the algorithm from part (b) are stable, according to the definition from part (a).

<a id="b113"></a>

<strong>∗36.</strong> In this exercise we consider matching problems where some man-woman pairs are not allowed.

[题解](dm-sup-3-supp.md#b30)

<a id="b114"></a>

<strong>a)</strong> Extend the definition of a stable matching to cover the situation where there are the same number of men and women, but certain pairs of men and women are forbidden. Avoid all cases where a man and a woman would prefer each other to their current situation, including those involving unmatched people.

<a id="b115"></a>

<strong>b)</strong> Adapt the deferred acceptance algorithm to find stable matchings when there are the same number of men and women, but certain man-woman pairs are forbidden. Be sure to consider people who are unmatched at the end of the algorithm. (Assume that an unmatched person prefers a match with a member of the opposite gender who is not a forbidden partner to remaining unmatched.)

<a id="b116"></a>

<strong>c)</strong> Prove that all matchings produced by the algorithm from (b) are stable, according to the definition in part (a).

<a id="b117"></a>

Exercises 37–40 deal with the problem of scheduling <em>n</em> jobs on a single processor. To complete job <em>j</em>, the processor must run job <em>j</em> for time <em>t</em><sub><em>j</em></sub> without interruption. Each job has a deadline <em>d</em><sub><em>j</em></sub>. If we start job <em>j</em> at time <em>s</em><sub><em>j</em></sub>, it will be completed at time <em>e</em><sub><em>j</em></sub> = <em>s</em><sub><em>j</em></sub> + <em>t</em><sub><em>j</em></sub>. The <strong>lateness</strong> of the job measures how long it finishes after its deadline, that is, the lateness of job <em>j</em> is max(0<em>, e</em><sub><em>j</em></sub> − <em>d</em><sub><em>j</em></sub>). We wish to devise a greedy algorithm that minimizes the maximum lateness of a job among the <em>n</em> jobs.

<a id="b118"></a>

<strong>37.</strong> Suppose we have five jobs with specified required times and deadlines: <em>t</em><sub>1</sub> = 25, <em>d</em><sub>1</sub> = 50; <em>t</em><sub>2</sub> = 15, <em>d</em><sub>2</sub> = 60; <em>t</em><sub>3</sub> = 20, <em>d</em><sub>3</sub> = 60; <em>t</em><sub>4</sub> = 5, <em>d</em><sub>4</sub> = 55; <em>t</em><sub>5</sub> = 10, <em>d</em><sub>5</sub> = 75. Find the maximum lateness of any job when the jobs are scheduled in this order (and they start at time 0): Job 3, Job 1, Job 4, Job 2, Job 5. Answer the same question for the schedule Job 5, Job 4, Job 3, Job 1, Job 2.

[答案](dm-answers-3.md#b161)

<a id="b119"></a>

<strong>38.</strong> The <strong>slackness</strong> of a job requiring time <em>t</em> and with deadline <em>d</em> is <em>d</em> − <em>t</em>, the difference between its deadline and the time it requires. Find an example that shows that scheduling jobs by increasing slackness does not always yield a schedule with the smallest possible maximum lateness.

[题解](dm-sup-3-supp.md#b31)

<a id="b120"></a>

<strong>39.</strong> Find an example that shows that scheduling jobs in order of increasing time required does not always yield a schedule with the smallest possible maximum lateness.

[答案](dm-answers-3.md#b162)

<a id="b121"></a>

<strong>∗40.</strong> Prove that scheduling jobs in order of increasing deadlines always produces a schedule that minimizes the maximum lateness of a job. \[<em>Hint:</em> First show that for a schedule to be optimal, jobs must be scheduled with no idle time between them and so that no job is scheduled before another with an earlier deadline.\]

[题解](dm-sup-3-supp.md#b32)

<a id="b122"></a>

<strong>41.</strong> Suppose that we have a knapsack with total capacity of <em>W</em> kg. We also have <em>n</em> items where item <em>j</em> has mass <em>w</em><sub><em>j</em></sub>. The <strong>knapsack problem</strong> asks for a subset of these <em>n</em> items with the largest possible total mass not exceeding <em>W</em>.

[答案](dm-answers-3.md#b163)

<a id="b123"></a>

<strong>a)</strong> Devise a brute-force algorithm for solving the knapsack problem.

<a id="b124"></a>

<strong>b)</strong> Solve the knapsack problem when the capacity of the knapsack is 18 kg and there are five items: a 5-kg sleeping bag, an 8-kg tent, a 7-kg food pack, a 4-kg container of water, and an 11-kg portable stove.

<a id="b125"></a>

In Exercises 42–46 we will study the problem of load balancing. The input to the problem is a collection of <em>p</em> processors and <em>n</em> jobs, <em>t</em><sub><em>j</em></sub> is the time required to run job <em>j</em>, jobs run without interruption on a single machine until finished, and a processor can run only one job at a time. The <strong>load</strong> <em>L</em><sub><em>k</em></sub> of processor <em>k</em> is the sum over all jobs assigned to processor <em>k</em> of the times required to run these jobs. The <strong>makespan</strong> is the maximum load over all the <em>p</em> processors. The load balancing problem asks for an assignment of jobs to processors to minimize the makespan.

<a id="b126"></a>

<strong>42.</strong> Suppose we have three processors and five jobs requiring times <em>t</em><sub>1</sub> = 3, <em>t</em><sub>2</sub> = 5, <em>t</em><sub>3</sub> = 4, <em>t</em><sub>4</sub> = 7, and <em>t</em><sub>5</sub> = 8. Solve the load balancing problem for this input by finding the assignment of the five jobs to the three processors that minimizes the makespan.

[题解](dm-sup-3-supp.md#b33)

<a id="b127"></a>

<strong>43.</strong> Suppose that <em>L</em><sup>∗</sup> is the minimum makespan when <em>p</em> processors are given <em>n</em> jobs, where <em>t</em><sub><em>j</em></sub> is the time required to run job <em>j</em>.

[答案](dm-answers-3.md#b164)

<a id="b128"></a>

<strong>a)</strong> Show that <em>L</em><sup>∗</sup> ≥ max<sub><em>j</em></sub><sub>=1</sub><sub>,</sub><sub>2</sub><sub>,</sub><sub>…</sub><sub><em>,n</em></sub> <em>t</em><sub><em>j</em></sub>.

<a id="b129"></a>

<strong>b)</strong> Show that $L^{\ast}\geq\frac{1}{p}\sum^{n}_{j=1}t_{j}$.

<a id="b130"></a>

<strong>44.</strong> Write out in pseudocode the greedy algorithm that goes through the jobs in order and assigns each job to the processor with the smallest load at that point in the algorithm.

[题解](dm-sup-3-supp.md#b34)

<a id="b131"></a>

<strong>45.</strong> Run the algorithm from Exercise 44 on the input given in Exercise 42.

[答案](dm-answers-3.md#b165)

<a id="b132"></a>

An <strong>approximation algorithm</strong> for an optimization problem produces a solution guaranteed to be close to an optimal solution. More precisely, suppose that the optimization problem asks for an input <em>S</em> that minimizes <em>F</em>(<em>X</em>) where <em>F</em> is some function of the input <em>X</em>. If an algorithm always finds an input <em>T</em> with <em>F</em>(<em>T</em>) ≤ <em>cF</em>(<em>S</em>), where <em>c</em> is a fixed positive real number, the algorithm is called a <strong><em>c</em></strong>-<strong>approximation algorithm</strong> for the problem.

<a id="b133"></a>

<strong>∗46.</strong> Prove that the algorithm from Exercise 44 is a 2-approximation algorithm for the load balancing problem. \[<em>Hint:</em> Use both parts of Exercise 43.\]

[题解](dm-sup-3-supp.md#b36)

<a id="b134"></a>

## Computer Projects

<a id="b135"></a>

> <strong>Write programs with these inputs and outputs.</strong>

<a id="b136"></a>

<strong>1.</strong> Given a list of <em>n</em> integers, find the largest integer in the list.

<a id="b137"></a>

<strong>2.</strong> Given a list of <em>n</em> integers, find the first and last occurrences of the largest integer in the list.

<a id="b138"></a>

<strong>3.</strong> Given a list of <em>n</em> distinct integers, determine the position of an integer in the list using a linear search.

<a id="b139"></a>

<strong>4.</strong> Given an ordered list of <em>n</em> distinct integers, determine the position of an integer in the list using a binary search.

<a id="b140"></a>

<strong>5.</strong> Given a list of <em>n</em> integers, sort them using a bubble sort.

<a id="b141"></a>

<strong>6.</strong> Given a list of <em>n</em> integers, sort them using an insertion sort.

<a id="b142"></a>

<strong>7.</strong> Given two strings of characters use the naive string matching algorithm to determine whether the shorter string occurs in the longer string.

<a id="b143"></a>

<strong>8.</strong> Given an integer <em>n</em>, use the cashier’s algorithm to find the change for <em>n</em> cents using quarters, dimes, nickels, and pennies.

<a id="b144"></a>

<strong>9.</strong> Given the starting and ending times of <em>n</em> talks, use the appropriate greedy algorithm to schedule the most talks possible in a single lecture hall.

<a id="b145"></a>

<strong>10.</strong> Given an ordered list of <em>n</em> integers and an integer <em>x</em> in the list, find the number of comparisons used to determine the position of <em>x</em> in the list using a linear search and using a binary search.

<a id="b146"></a>

<strong>11.</strong> Given a list of integers, determine the number of comparisons used by the bubble sort and by the insertion sort to sort this list.

<a id="b147"></a>

## Computations and Explorations

<a id="b148"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b149"></a>

<strong>1.</strong> We know that <em>n</em><sup><em>b</em></sup> is <em>O</em>(<em>d</em><sup><em>n</em></sup>) when <em>b</em> and <em>d</em> are positive numbers with <em>d</em> ≥ 2. Give values of the constants <em>C</em> and <em>k</em> such that <em>n</em><sup><em>b</em></sup> ≤ <em>Cd</em><sup><em>n</em></sup> whenever <em>x &gt; k</em> for each of these sets of values: <em>b</em> = 10, <em>d</em> = 2; <em>b</em> = 20, <em>d</em> = 3; <em>b</em> = 1000, <em>d</em> = 7.

<a id="b150"></a>

<strong>2.</strong> Compute the change for different values of <em>n</em> with coins of different denominations using the cashier’s algorithm and determine whether the smallest number of coins was used. Can you find conditions so that the cashier’s algorithm is guaranteed to use the fewest coins possible?

<a id="b151"></a>

<strong>3.</strong> Using a generator of random orderings of the integers 1, 2, … <em>, n</em>, find the number of comparisons used by the bubble sort, insertion sort, binary insertion sort, and selection sort to sort these integers.

<a id="b152"></a>

<strong>4.</strong> Collect experimental evidence comparing the number of comparisons used by the sorting algorithms in Question 3 when used to sort sequences that only have a small fraction of terms out of order.

<a id="b153"></a>

<strong>∗5.</strong> Write a program that animates the progress of all the sorting algorithms in Question 3 when given the numbers from 1 to 100 in random order.

<a id="b154"></a>

## Writing Projects

<a id="b155"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b156"></a>

<strong>1.</strong> Examine the history of the word <em>algorithm</em> and describe the use of this word in early writings.

<a id="b157"></a>

<strong>2.</strong> Look up Bachmann’s original introduction of big-<em>O</em> notation. Explain how he and others have used this notation.

<a id="b158"></a>

<strong>3.</strong> Explain how sorting algorithms can be classified into a taxonomy based on the underlying principle on which they are based.

<a id="b159"></a>

<strong>4.</strong> Describe the radix sort algorithm.

<a id="b160"></a>

<strong>5.</strong> Describe some of the different algorithms for string matching.

<a id="b161"></a>

<strong>6.</strong> Describe some of the different applications of string matching in bioinformatics.

<a id="b162"></a>

<strong>7.</strong> Describe the historic trends in how quickly processors can perform operations and use these trends to estimate how quickly processors will be able to perform operations in the next 20 years.

<a id="b163"></a>

<strong>8.</strong> Develop a detailed list of algorithmic paradigms and provide examples using each of these paradigms.

<a id="b164"></a>

<strong>9.</strong> Explain what the Turing Award is and describe the criteria used to select winners. List six past winners of the award and why they received the award.

<a id="b165"></a>

<strong>10.</strong> Describe what is meant by a parallel algorithm. Explain how the pseudocode used in this book can be extended to handle parallel algorithms.

<a id="b166"></a>

<strong>11.</strong> Explain how the complexity of parallel algorithms can be measured. Give some examples to illustrate this concept, showing how a parallel algorithm can work more quickly than one that does not operate in parallel.

<a id="b167"></a>

<strong>12.</strong> Describe six different NP-complete problems.

<a id="b168"></a>

<strong>13.</strong> Demonstrate how one of the many different NP-complete problems can be reduced to the satisfiability problem.
