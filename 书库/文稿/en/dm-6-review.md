# Chapter 6 review and projects

原版第 485–491 页 · [中文](../zh/dm-6-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 6 章　关键术语和结论、复习题](../../references/dm.pdf#page=419)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>combinatorics:</strong> the study of arrangements of objects

<a id="b3"></a>

<strong>enumeration:</strong> the counting of arrangements of objects

<a id="b4"></a>

<strong>tree diagram:</strong> a diagram made up of a root, branches leaving the root, and other branches leaving some of the endpoints of branches

<a id="b5"></a>

<strong>permutation:</strong> an ordered arrangement of the elements of a set

<a id="b6"></a>

<strong><em>r</em></strong><strong>-permutation:</strong> an ordered arrangement of <em>r</em> elements of a set

<a id="b7"></a>

<strong><em>P</em></strong><strong>(</strong><strong><em>n,r</em></strong><strong>):</strong> the number of <em>r</em>-permutations of a set with <em>n</em> elements

<a id="b8"></a>

<strong><em>r</em></strong><strong>-combination:</strong> an unordered selection of <em>r</em> elements of a set

<a id="b9"></a>

<strong><em>C</em></strong><strong>(</strong><strong><em>n,r</em></strong><strong>):</strong> the number of <em>r</em>-combinations of a set with <em>n</em> elements

<a id="b10"></a>

<strong>binomial coefficient</strong> $\boldsymbol{\dbinom{n}{r}}$<strong>:</strong> also the number of <em>r</em>-combinations

<a id="b11"></a>

of a set with <em>n</em> elements

<a id="b12"></a>

<strong>combinatorial proof:</strong> a proof that uses counting arguments rather than algebraic manipulation to prove a result

<a id="b13"></a>

<strong>Pascal’s triangle:</strong> a representation of the binomial coefficients where the <em>i</em>th row of the triangle contains $\binom{i}{j}$ for <em>j</em> = 0, 1, 2, … <em>, i</em>

<a id="b14"></a>

<strong><em>S</em></strong><strong>(</strong><strong><em>n, j</em></strong><strong>):</strong> the Stirling number of the second kind denoting the number of ways to distribute <em>n</em> distinguishable objects into <em>j</em> indistinguishable boxes so that no box is empty

<a id="b15"></a>

<strong>RESULTS</strong>

<a id="b16"></a>

<strong>product rule for counting:</strong> The number of ways to do a procedure that consists of two tasks is the product of the number of ways to do the first task and the number of ways to do the second task after the first task has been done.

<a id="b17"></a>

<strong>product rule for sets:</strong> The number of elements in the Cartesian product of finite sets is the product of the number of elements in each set.

<a id="b18"></a>

<strong>sum rule for counting:</strong> The number of ways to do a task in one of two ways is the sum of the number of ways to do these tasks if they cannot be done simultaneously.

<a id="b19"></a>

<strong>sum rule for sets:</strong> The number of elements in the union of pairwise disjoint finite sets is the sum of the numbers of elements in these sets.

<a id="b20"></a>

<strong>subtraction rule for counting</strong> or <strong>inclusion–exclusion for</strong> <strong>sets:</strong> If a task can be done in either <em>n</em><sub>1</sub> ways or <em>n</em><sub>2</sub> ways, then the number of ways to do the task is <em>n</em><sub>1</sub> + <em>n</em><sub>2</sub> minus the number of ways to do the task that are common to the two different ways.

<a id="b21"></a>

<strong>subtraction rule</strong> or <strong>inclusion–exclusion for sets:</strong> The number of elements in the union of two sets is the sum of the number of elements in these sets minus the number of elements in their intersection.

<a id="b22"></a>

<strong>division rule for counting:</strong> There are <em>n</em>∕<em>d</em> ways to do a task if it can be done using a procedure that can be carried out in <em>n</em> ways, and for every way <em>w</em>, exactly <em>d</em> of the <em>n</em> ways correspond to way <em>w</em>.

<a id="b23"></a>

<strong>division rule for sets:</strong> Suppose that a finite set <em>A</em> is the union of <em>n</em> disjoint subsets each with <em>d</em> elements. Then <em>n</em> = |<em>A</em>|∕<em>d</em>.

<a id="b24"></a>

<strong>the pigeonhole principle:</strong> When more than <em>k</em> objects are placed in <em>k</em> boxes, there must be a box containing more than one object.

<a id="b25"></a>

<strong>the generalized pigeonhole principle:</strong> When <em>N</em> objects are placed in <em>k</em> boxes, there must be a box containing at least ⌈<em>N</em>∕<em>k</em>⌉ objects.

<a id="b26"></a>

$P(n,r)=\dfrac{n!}{(n-r)!}$

<a id="b27"></a>

$C(n,r)=\dbinom{n}{r}=\dfrac{n!}{r!(n-r)!}$

<a id="b28"></a>

<strong>Pascal’s identity:</strong> $\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$

<a id="b29"></a>

<strong>the binomial theorem:</strong> $(x+y)^{n}=\sum^{n}_{k=0}\binom{n}{k}x^{n-k}y^{k}$

<a id="b30"></a>

There are <em>n</em><sup><em>r</em></sup> <em>r</em>-permutations of a set with <em>n</em> elements when repetition is allowed.

<a id="b31"></a>

There are <em>C</em>(<em>n</em> + <em>r</em> − 1<em>, r</em>) <em>r</em>-combinations of a set with <em>n</em> elements when repetition is allowed.

<a id="b32"></a>

There are <em>n</em>!∕(<em>n</em><sub>1</sub>! <em>n</em><sub>2</sub>! ⋯ <em>n</em><sub><em>k</em></sub>!) permutations of <em>n</em> objects of <em>k</em> types where there are <em>n</em><sub><em>i</em></sub> indistinguishable objects of type <em>i</em> for <em>i</em> = 1, 2, 3, … <em>, k</em>.

<a id="b33"></a>

the algorithm for generating the permutations of the set {1, 2, … <em>, n</em>}

<a id="b34"></a>

## Review Questions

<a id="b35"></a>

<strong>1.</strong> Explain how the sum and product rules can be used to find the number of bit strings with a length not exceeding 10.

<a id="b36"></a>

<strong>2.</strong> Explain how to find the number of bit strings of length not exceeding 10 that have at least one 0 bit.

<a id="b37"></a>

<strong>3. a)</strong> How can the product rule be used to find the number of functions from a set with <em>m</em> elements to a set with <em>n</em> elements?

<a id="b38"></a>

<strong>b)</strong> How many functions are there from a set with five elements to a set with 10 elements?

<a id="b39"></a>

<strong>c)</strong> How can the product rule be used to find the number of one-to-one functions from a set with <em>m</em> elements to a set with <em>n</em> elements?

<a id="b40"></a>

<strong>d)</strong> How many one-to-one functions are there from a set with five elements to a set with 10 elements?

<a id="b41"></a>

<strong>e)</strong> How many onto functions are there from a set with five elements to a set with 10 elements?

<a id="b42"></a>

<strong>4.</strong> How can you find the number of possible outcomes of a playoff between two teams where the first team that wins four games wins the playoff?

<a id="b43"></a>

<strong>5.</strong> How can you find the number of bit strings of length ten that either begin with 101 or end with 010?

<a id="b44"></a>

<strong>6. a)</strong> State the pigeonhole principle.

<a id="b45"></a>

<strong>b)</strong> Explain how the pigeonhole principle can be used to show that among any 11 integers, at least two must have the same last digit.

<a id="b46"></a>

<strong>7. a)</strong> State the generalized pigeonhole principle.

<a id="b47"></a>

<strong>b)</strong> Explain how the generalized pigeonhole principle can be used to show that among any 91 integers, there are at least ten that end with the same digit.

<a id="b48"></a>

<strong>8. a)</strong> What is the difference between an <em>r</em>-combination and an <em>r</em>-permutation of a set with <em>n</em> elements?

<a id="b49"></a>

<strong>b)</strong> Derive an equation that relates the number of <em>r</em>-combinations and the number of <em>r</em>-permutations of a set with <em>n</em> elements.

<a id="b50"></a>

<strong>c)</strong> How many ways are there to select six students from a class of 25 to serve on a committee?

<a id="b51"></a>

<strong>d)</strong> How many ways are there to select six students from a class of 25 to hold six different executive positions on a committee?

<a id="b52"></a>

<strong>9. a)</strong> What is Pascal’s triangle?

<a id="b53"></a>

<strong>b)</strong> How can a row of Pascal’s triangle be produced from the one above it?

<a id="b54"></a>

<strong>10.</strong> What is meant by a combinatorial proof of an identity? How is such a proof different from an algebraic one?

<a id="b55"></a>

<strong>11.</strong> Explain how to prove Pascal’s identity using a combinatorial argument.

<a id="b56"></a>

<strong>12. a)</strong> State the binomial theorem.

<a id="b57"></a>

<strong>b)</strong> Explain how to prove the binomial theorem using a combinatorial argument.

<a id="b58"></a>

<strong>c)</strong> Find the coefficient of <em>x</em><sup>100</sup><em>y</em><sup>101</sup> in the expansion of (2<em>x</em> + 5<em>y</em>)<sup>201</sup>.

<a id="b59"></a>

<strong>13. a)</strong> Explain how to find a formula for the number of ways to select <em>r</em> objects from <em>n</em> objects when repetition is allowed and order does not matter.

<a id="b60"></a>

<strong>b)</strong> How many ways are there to select a dozen objects from among objects of five different types if objects of the same type are indistinguishable?

<a id="b61"></a>

<strong>c)</strong> How many ways are there to select a dozen objects from these five different types if there must be at least three objects of the first type?

<a id="b62"></a>

<strong>d)</strong> How many ways are there to select a dozen objects from these five different types if there cannot be more than four objects of the first type?

<a id="b63"></a>

<strong>e)</strong> How many ways are there to select a dozen objects from these five different types if there must be at least two objects of the first type, but no more than three objects of the second type?

<a id="b64"></a>

<strong>14. a)</strong> Let <em>n</em> and <em>r</em> be positive integers. Explain why the number of solutions of the equation <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + ⋯ + <em>x</em><sub><em>n</em></sub> = <em>r</em>,

<a id="b65"></a>

where <em>x</em><sub><em>i</em></sub> is a nonnegative integer for <em>i</em> = 1, 2, 3, … <em>, n</em>, equals the number of <em>r</em>-combinations of a set with <em>n</em> elements.

> 校注　复习题 14(a) 漏了“允许重复”。每个 xᵢ 表示第 i 个元素入选的次数，可以大于 1，因此这里指的是允许重复的 r 组合。

<a id="b66"></a>

<strong>b)</strong> How many solutions in nonnegative integers are there to the equation <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + <em>x</em><sub>3</sub> + <em>x</em><sub>4</sub> = 17?

<a id="b67"></a>

<strong>c)</strong> How many solutions in positive integers are there to the equation in part (b)?

<a id="b68"></a>

<strong>15. a)</strong> Derive a formula for the number of permutations of <em>n</em> objects of <em>k</em> different types, where there are <em>n</em><sub>1</sub> indistinguishable objects of type one, <em>n</em><sub>2</sub> indistinguishable objects of type two<em>,</em> … <em>,</em> and <em>n</em><sub><em>k</em></sub> indistinguishable objects of type <em>k</em>.

<a id="b69"></a>

<strong>b)</strong> How many ways are there to order the letters of the word <em>INDISCREETNESS</em>?

<a id="b70"></a>

<strong>16.</strong> Describe an algorithm for generating all the permutations of the set of the <em>n</em> smallest positive integers.

<a id="b71"></a>

<strong>17. a)</strong> How many ways are there to deal hands of five cards to six players from a standard 52-card deck?

<a id="b72"></a>

<strong>b)</strong> How many ways are there to distribute <em>n</em> distinguishable objects into <em>k</em> distinguishable boxes so that <em>n</em><sub><em>i</em></sub> objects are placed in box <em>i</em>?

<a id="b73"></a>

<strong>18.</strong> Describe an algorithm for generating all the combinations of the set of the <em>n</em> smallest positive integers.

<a id="b74"></a>

## Supplementary Exercises

<a id="b75"></a>

<strong>1.</strong> How many ways are there to choose 6 items from 10 distinct items when

[答案](dm-answers-6.md#b167)

<a id="b76"></a>

<strong>a)</strong> the items in the choices are ordered and repetition is not allowed?

<a id="b77"></a>

<strong>b)</strong> the items in the choices are ordered and repetition is allowed?

<a id="b78"></a>

<strong>c)</strong> the items in the choices are unordered and repetition is not allowed?

<a id="b79"></a>

<strong>d)</strong> the items in the choices are unordered and repetition is allowed?

<a id="b80"></a>

<strong>2.</strong> How many ways are there to choose 10 items from 6 distinct items when

[题解](dm-sup-6-supp.md#b0)

<a id="b81"></a>

<strong>a)</strong> the items in the choices are ordered and repetition is not allowed?

<a id="b82"></a>

<strong>b)</strong> the items in the choices are ordered and repetition is allowed?

<a id="b83"></a>

<strong>c)</strong> the items in the choices are unordered and repetition is not allowed?

<a id="b84"></a>

<strong>d)</strong> the items in the choices are unordered and repetition is allowed?

<a id="b85"></a>

<strong>3.</strong> A test contains 100 true/false questions. How many different ways can a student answer the questions on the test, if answers may be left blank?

[答案](dm-answers-6.md#b168)

<a id="b86"></a>

<strong>4.</strong> How many strings of length 10 either start with 000 or end with 1111?

[题解](dm-sup-6-supp.md#b3)

<a id="b87"></a>

<strong>5.</strong> How many bit strings of length 10 over the alphabet {<em>a, b, c</em>} have either exactly three <em>a</em>s or exactly four <em>b</em>s?

> 校注　补充练习 5 给出的字母表 {a, b, c} 含有三个字符，题中的“比特串”应读作“字符串”。

[答案](dm-answers-6.md#b169)

<a id="b88"></a>

<strong>6.</strong> The internal telephone numbers in the phone system on a campus consist of five digits, with the first digit not equal to zero. How many different numbers can be assigned in this system?

[题解](dm-sup-6-supp.md#b4)

<a id="b89"></a>

<strong>7.</strong> An ice cream parlor has 28 different flavors, 8 different kinds of sauce, and 12 toppings.

[答案](dm-answers-6.md#b170)

<a id="b90"></a>

<strong>a)</strong> In how many different ways can a dish of three scoops of ice cream be made where each flavor can be used more than once and the order of the scoops does not matter?

<a id="b91"></a>

<strong>b)</strong> How many different kinds of small sundaes are there if a small sundae contains one scoop of ice cream, a sauce, and a topping?

<a id="b92"></a>

<strong>c)</strong> How many different kinds of large sundaes are there if a large sundae contains three scoops of ice cream, where each flavor can be used more than once and the order of the scoops does not matter; two kinds of sauce, where each sauce can be used only once and the order of the sauces does not matter; and three toppings, where each topping can be used only once and the order of the toppings does not matter?

<a id="b93"></a>

<strong>8.</strong> How many positive integers less than 1000

[题解](dm-sup-6-supp.md#b5)

<a id="b94"></a>

<strong>a)</strong> have exactly three decimal digits?

<a id="b95"></a>

<strong>b)</strong> have an odd number of decimal digits?

<a id="b96"></a>

<strong>c)</strong> have at least one decimal digit equal to 9?

<a id="b97"></a>

<strong>d)</strong> have no odd decimal digits?

<a id="b98"></a>

<strong>e)</strong> have two consecutive decimal digits equal to 5?

<a id="b99"></a>

<strong>f)</strong> are palindromes (that is, read the same forward and backward)?

<a id="b100"></a>

<strong>9.</strong> When the numbers from 1 to 1000 are written out in decimal notation, how many of each of these digits are used?

[答案](dm-answers-6.md#b171)

<a id="b101"></a>

<strong>a)</strong> 0

<a id="b102"></a>

<strong>b)</strong> 1

<a id="b103"></a>

<strong>c)</strong> 2

<a id="b104"></a>

<strong>d)</strong> 9

<a id="b105"></a>

<strong>10.</strong> There are 12 signs of the zodiac. How many people are needed to guarantee that at least six of these people have the same sign?

[题解](dm-sup-6-supp.md#b11)

<a id="b106"></a>

<strong>11.</strong> A fortune cookie company makes 213 different fortunes. A student eats at a restaurant that uses fortunes from this company and gives each customer one fortune cookie at the end of a meal. What is the largest possible number of times that the student can eat at the restaurant without getting the same fortune four times?

[答案](dm-answers-6.md#b172)

<a id="b107"></a>

<strong>12.</strong> How many people are needed to guarantee that at least two were born on the same day of the week and in the same month (perhaps in different years)?

[题解](dm-sup-6-supp.md#b12)

<a id="b108"></a>

<strong>13.</strong> Show that given any set of 10 positive integers not exceeding 50 there exist at least two different five-element subsets of this set that have the same sum.

[答案](dm-answers-6.md#b173)

<a id="b109"></a>

<strong>14.</strong> A package of baseball cards contains 20 cards. How many packages must be purchased to ensure that two cards in these packages are identical if there are a total of 550 different cards?

[题解](dm-sup-6-supp.md#b13)

<a id="b110"></a>

<strong>15. a)</strong> How many cards must be chosen from a standard deck of 52 cards to guarantee that at least two of the four aces are chosen?

[答案](dm-answers-6.md#b174)

<a id="b111"></a>

<strong>b)</strong> How many cards must be chosen from a standard deck of 52 cards to guarantee that at least two of the four aces and at least two of the 13 kinds are chosen?

<a id="b112"></a>

<strong>c)</strong> How many cards must be chosen from a standard deck of 52 cards to guarantee that there are at least two cards of the same kind?

<a id="b113"></a>

<strong>d)</strong> How many cards must be chosen from a standard deck of 52 cards to guarantee that there are at least two cards of each of two different kinds?

<a id="b114"></a>

<strong>∗16.</strong> Show that in any set of <em>n</em> + 1 positive integers not exceeding 2<em>n</em> there must be two that are relatively prime.

[题解](dm-sup-6-supp.md#b14)

<a id="b115"></a>

<strong>∗17.</strong> Show that in a sequence of <em>m</em> integers there exists one or more consecutive terms with a sum divisible by <em>m</em>.

[答案](dm-answers-6.md#b175)

<a id="b116"></a>

<strong>18.</strong> Show that if five points are picked in the interior of a square with a side length of 2, then at least two of these points are no farther than $\sqrt{2}$ apart.

[题解](dm-sup-6-supp.md#b15)

<a id="b117"></a>

<strong>19.</strong> Show that the decimal expansion of a rational number must repeat itself from some point onward.

[答案](dm-answers-6.md#b176)

<a id="b118"></a>

<strong>20.</strong> Once a computer worm infects a personal computer via an infected e-mail message, it sends a copy of itself to 100 e-mail addresses it finds in the electronic message mailbox on this personal computer. What is the maximum number of different computers this one computer can infect in the time it takes for the infected message to be forwarded five times?

[题解](dm-sup-6-supp.md#b16)

<a id="b119"></a>

<strong>21.</strong> How many ways are there to choose a dozen donuts from 20 varieties

[答案](dm-answers-6.md#b177)

<a id="b120"></a>

<strong>a)</strong> if there are no two donuts of the same variety?

<a id="b121"></a>

<strong>b)</strong> if all donuts are of the same variety?

<a id="b122"></a>

<strong>c)</strong> if there are no restrictions?

<a id="b123"></a>

<strong>d)</strong> if there are at least two varieties among the dozen donuts chosen?

<a id="b124"></a>

<strong>e)</strong> if there must be at least six blueberry-filled donuts?

<a id="b125"></a>

<strong>f)</strong> if there can be no more than six blueberry-filled donuts?

<a id="b126"></a>

<strong>22.</strong> Find <em>n</em> if

[题解](dm-sup-6-supp.md#b17)

<a id="b127"></a>

<strong>a)</strong> <em>P</em>(<em>n,</em> 2) = 110.

<a id="b128"></a>

<strong>b)</strong> <em>P</em>(<em>n, n</em>) = 5040.

<a id="b129"></a>

<strong>c)</strong> <em>P</em>(<em>n,</em> 4) = 12<em>P</em>(<em>n,</em> 2).

<a id="b130"></a>

<strong>23.</strong> Find <em>n</em> if

[答案](dm-answers-6.md#b178)

<a id="b131"></a>

<strong>a)</strong> <em>C</em>(<em>n,</em> 2) = 45.

<a id="b132"></a>

<strong>b)</strong> <em>C</em>(<em>n,</em> 3) = <em>P</em>(<em>n,</em> 2).

<a id="b133"></a>

<strong>c)</strong> <em>C</em>(<em>n,</em> 5) = <em>C</em>(<em>n,</em> 2).

<a id="b134"></a>

<strong>24.</strong> Show that if <em>n</em> and <em>r</em> are nonnegative integers and <em>n</em> ≥ <em>r</em>, then <em>P</em>(<em>n</em> + 1<em>, r</em>) = <em>P</em>(<em>n, r</em>)(<em>n</em> + 1)∕(<em>n</em> + 1 − <em>r</em>)<em>.</em>

[题解](dm-sup-6-supp.md#b20)

<a id="b135"></a>

<strong>∗25.</strong> Suppose that <em>S</em> is a set with <em>n</em> elements. How many ordered pairs (<em>A, B</em>) are there such that <em>A</em> and <em>B</em> are subsets of <em>S</em> with <em>A ⊆ B</em>? \[<em>Hint:</em> Show that each element of <em>S</em> belongs to <em>A</em>, <em>B</em> − <em>A</em>, or <em>S</em> − <em>B</em>.\]

[答案](dm-answers-6.md#b179)

<a id="b136"></a>

<strong>26.</strong> Give a combinatorial proof of [Corollary 2](dm-6-4.md#b41) of [Section 6.4](dm-6-4.md) by setting up a correspondence between the subsets of a set with an even number of elements and the subsets of this set with an odd number of elements. \[<em>Hint:</em> Take an element <em>a</em> in the set. Set up the correspondence by putting <em>a</em> in the subset if it is not already in it and taking it out if it is in the subset.\]

[题解](dm-sup-6-supp.md#b21)

<a id="b137"></a>

<strong>27.</strong> Let <em>n</em> and <em>r</em> be integers with 1 ≤ <em>r &lt; n</em>. Show that

[答案](dm-answers-6.md#b180)

<a id="b138"></a>

<em>C</em>(<em>n, r</em> − 1) = <em>C</em>(<em>n</em> + 2<em>, r</em> + 1) − 2<em>C</em>(<em>n</em> + 1<em>, r</em> + 1) + <em>C</em>(<em>n, r</em> + 1)<em>.</em>

<a id="b139"></a>

<strong>28.</strong> Prove using mathematical induction that $\sum^{n}_{j=2}C(j,2)=$ <em>C</em>(<em>n</em> + 1, 3) whenever <em>n</em> is an integer greater than 1.

[题解](dm-sup-6-supp.md#b22)

<a id="b140"></a>

<strong>29.</strong> Show that if <em>n</em> is an integer then

[答案](dm-answers-6.md#b181)

<a id="b141"></a>

$\sum\limits^{n}_{k=0}3^{k}\dbinom{n}{k}=4^{n}$<em>.</em>

<a id="b142"></a>

<strong>30.</strong> Show that $\sum^{n-1}_{i=1}\sum^{n}_{j=i+1}1=\binom{n}{2}$ if <em>n</em> is an integer with <em>n</em> ≥ 2.

[题解](dm-sup-6-supp.md#b25)

<a id="b143"></a>

<strong>31.</strong> Show that $\textstyle\sum_{i=1}^{n-2}\sum_{j=i+1}^{n-1}\sum_{k=j+1}^n1=\binom n3$ if <em>n</em> is an integer with <em>n</em> ≥ 3.

[答案](dm-answers-6.md#b182)

<a id="b144"></a>

<strong>32.</strong> In this exercise we will derive a formula for the sum of the squares of the <em>n</em> smallest positive integers. We will count the number of triples (<em>i, j, k</em>) where <em>i</em>, <em>j</em>, and <em>k</em> are integers such that 0 ≤ <em>i &lt; k</em>, 0 ≤ <em>j &lt; k</em>, and 1 ≤ <em>k</em> ≤ <em>n</em> in two ways.

[题解](dm-sup-6-supp.md#b26)

<a id="b145"></a>

<strong>a)</strong> Show that there are <em>k</em><sup>2</sup> such triples with a fixed <em>k</em>. Deduce that there are $\sum^{n}_{k=1}k^{2}$ such triples.

<a id="b146"></a>

<strong>b)</strong> Show that the number of such triples with 0 ≤ <em>i &lt; j &lt; k</em> and the number of such triples with 0 ≤ <em>j &lt; i &lt; k</em> both equal <em>C</em>(<em>n</em> + 1, 3).

<a id="b147"></a>

<strong>c)</strong> Show that the number of such triples with 0 ≤ <em>i</em> = <em>j &lt;</em> <em>k</em> equals <em>C</em>(<em>n</em> + 1, 2).

<a id="b148"></a>

<strong>d)</strong> Combining part (a) with parts (b) and (c), conclude that

<a id="b149"></a>

$\displaystyle\sum_{k=1}^n k^2=2C(n+1,3)+C(n+1,2)$

<a id="b150"></a>

= <em>n</em>(<em>n</em> + 1)(2<em>n</em> + 1)∕6<em>.</em>

<a id="b151"></a>

<strong>∗33.</strong> How many bit strings of length <em>n</em>, where <em>n</em> ≥ 4, contain exactly two occurrences of 01?

[答案](dm-answers-6.md#b183)

<a id="b152"></a>

<strong>34.</strong> Let <em>S</em> be a set. We say that a collection of subsets <em>A</em><sub>1</sub><em>, A</em><sub>2</sub>, … <em>, A</em><sub><em>n</em></sub> each containing <em>d</em> elements, where <em>d</em> ≥ 2, is 2-<em>colorable</em> if it is possible to assign to each element of <em>S</em> one of two different colors so that in every subset <em>A</em><sub><em>i</em></sub> there are elements that have been assigned each color. Let <em>m</em>(<em>d</em>) be the largest integer such that every collection of fewer than <em>m</em>(<em>d</em>) sets each containing <em>d</em> elements is 2-colorable.

[题解](dm-sup-6-supp.md#b30)

<a id="b153"></a>

<strong>a)</strong> Show that the collection of all subsets with <em>d</em> elements of a set <em>S</em> with 2<em>d</em> − 1 elements is not 2-colorable.

<a id="b154"></a>

<strong>b)</strong> Show that <em>m</em>(2) = 3. <strong>∗∗c)</strong> Show that <em>m</em>(3) = 7. \[<em>Hint:</em> Show that the collection {1, 3, 5}, {1, 2, 6}, {1, 4, 7}, {2, 3, 4}, {2, 5, 7}, {3, 6, 7}, {4, 5, 6} is not 2-colorable. Then show that all collections of six sets with three elements each are 2-colorable.\]

<a id="b155"></a>

<strong>35.</strong> A professor writes 20 multiple-choice questions, each with the possible answer <em>a</em>, <em>b</em>, <em>c</em>, or <em>d</em>, for a discrete mathematics test. If the number of questions with <em>a</em>, <em>b</em>, <em>c</em>, and <em>d</em> as their answer is 8, 3, 4, and 5, respectively, how many different answer keys are possible, if the questions can be placed in any order?

[答案](dm-answers-6.md#b184)

<a id="b156"></a>

<strong>36.</strong> How many different arrangements are there of eight people seated at a round table, where two arrangements are considered the same if one can be obtained from the other by a rotation?

[题解](dm-sup-6-supp.md#b33)

<a id="b157"></a>

<strong>37.</strong> How many ways are there to assign 24 students to five faculty advisors?

[答案](dm-answers-6.md#b185)

<a id="b158"></a>

<strong>38.</strong> How many ways are there to choose a dozen apples from a bushel containing 20 indistinguishable Delicious apples, 20 indistinguishable Macintosh apples, and 20 indistinguishable Granny Smith apples, if at least three of each kind must be chosen?

[题解](dm-sup-6-supp.md#b34)

<a id="b159"></a>

<strong>39.</strong> How many solutions are there to the equation <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + <em>x</em><sub>3</sub> = 17, where <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, and <em>x</em><sub>3</sub> are nonnegative integers with

[答案](dm-answers-6.md#b186)

<a id="b160"></a>

<strong>a)</strong> <em>x</em><sub>1</sub> <em>&gt;</em> 1, <em>x</em><sub>2</sub> <em>&gt;</em> 2, and <em>x</em><sub>3</sub> <em>&gt;</em> 3?

<a id="b161"></a>

<strong>b)</strong> <em>x</em><sub>1</sub> <em>&lt;</em> 6 and <em>x</em><sub>3</sub> <em>&gt;</em> 5?

<a id="b162"></a>

<strong>c)</strong> <em>x</em><sub>1</sub> <em>&lt;</em> 4, <em>x</em><sub>2</sub> <em>&lt;</em> 3, and <em>x</em><sub>3</sub> <em>&gt;</em> 5?

<a id="b163"></a>

<strong>40. a)</strong> How many different strings can be made from the word <em>PEPPERCORN</em> when all the letters are used?

[题解](dm-sup-6-supp.md#b35)

<a id="b164"></a>

<strong>b)</strong> How many of these strings start and end with the letter <em>P</em>?

<a id="b165"></a>

<strong>c)</strong> In how many of these strings are the three letter <em>P</em>s consecutive?

<a id="b166"></a>

<strong>41.</strong> How many subsets of a set with ten elements

[答案](dm-answers-6.md#b187)

<a id="b167"></a>

<strong>a)</strong> have fewer than five elements?

<a id="b168"></a>

<strong>b)</strong> have more than seven elements?

<a id="b169"></a>

<strong>c)</strong> have an odd number of elements?

<a id="b170"></a>

<strong>42.</strong> A witness to a hit-and-run accident tells the police that the license plate of the car in the accident, which contains three letters followed by three digits, starts with the letters <em>AS</em> and contains both the digits 1 and 2. How many different license plates can fit this description?

[题解](dm-sup-6-supp.md#b38)

<a id="b171"></a>

<strong>43.</strong> How many ways are there to put <em>n</em> identical objects into <em>m</em> distinct containers so that no container is empty?

[答案](dm-answers-6.md#b188)

<a id="b172"></a>

<strong>44.</strong> How many ways are there to seat six boys and eight girls in a row of chairs so that no two boys are seated next to each other?

[题解](dm-sup-6-supp.md#b39)

<a id="b173"></a>

<strong>45.</strong> How many ways are there to distribute six objects to five boxes if

[答案](dm-answers-6.md#b189)

<a id="b174"></a>

<strong>a)</strong> both the objects and boxes are labeled?

<a id="b175"></a>

<strong>b)</strong> the objects are labeled, but the boxes are unlabeled?

<a id="b176"></a>

<strong>c)</strong> the objects are unlabeled, but the boxes are labeled?

<a id="b177"></a>

<strong>d)</strong> both the objects and the boxes are unlabeled?

<a id="b178"></a>

<strong>46.</strong> How many ways are there to distribute five objects into six boxes if

[题解](dm-sup-6-supp.md#b40)

<a id="b179"></a>

<strong>a)</strong> both the objects and boxes are labeled?

<a id="b180"></a>

<strong>b)</strong> the objects are labeled, but the boxes are unlabeled?

<a id="b181"></a>

<strong>c)</strong> the objects are unlabeled, but the boxes are labeled?

<a id="b182"></a>

<strong>d)</strong> both the objects and the boxes are unlabeled?

<a id="b183"></a>

The <strong>signless Stirling number of the first kind</strong> <em>c</em>(<em>n, k</em>), where <em>k</em> and <em>n</em> are integers with 1 ≤ <em>k</em> ≤ <em>n</em>, equals the number of ways to arrange <em>n</em> people around <em>k</em> circular tables with at least one person seated at each table, where two seatings of <em>m</em> people around a circular table are considered the same if everyone has the same left neighbor and the same right neighbor.

<a id="b184"></a>

<strong>47.</strong> Find these signless Stirling numbers of the first kind.

[答案](dm-answers-6.md#b190)

<a id="b185"></a>

<strong>a)</strong> <em>c</em>(3, 2)

<a id="b186"></a>

<strong>b)</strong> <em>c</em>(4, 2)

<a id="b187"></a>

<strong>c)</strong> <em>c</em>(4, 3)

<a id="b188"></a>

<strong>d)</strong> <em>c</em>(5, 4)

<a id="b189"></a>

<strong>48.</strong> Show that if <em>n</em> is a positive integer, then $\sum^{n}_{j=1}c(n,j)=n!$.

[题解](dm-sup-6-supp.md#b46)

<a id="b190"></a>

<strong>49.</strong> Show that if <em>n</em> is a positive integer with <em>n</em> ≥ 3, then <em>c</em>(<em>n, n</em> − 2) = (3<em>n</em> − 1)<em>C</em>(<em>n,</em> 3)∕4.

[答案](dm-answers-6.md#b191)

<a id="b191"></a>

<strong>∗50.</strong> Show that if <em>n</em> and <em>k</em> are integers with 1 ≤ <em>k &lt; n</em>, then <em>c</em>(<em>n</em> + 1<em>, k</em>) = <em>c</em>(<em>n, k</em> − 1) + <em>nc</em>(<em>n, k</em>).

[题解](dm-sup-6-supp.md#b47)

<a id="b192"></a>

<strong>51.</strong> Give a combinatorial proof that 2<sup><em>n</em></sup> divides <em>n</em>! whenever <em>n</em> is an even positive integer. \[<em>Hint:</em> Use [Theorem 3](dm-6-5.md#b72) in [Section 6.5](dm-6-5.md) to count the number of permutations of 2<em>n</em> objects where there are two indistinguishable objects of <em>n</em> different types.\]

[答案](dm-answers-6.md#b192)

<a id="b193"></a>

<strong>52.</strong> How many 11-element RNA sequences consist of 4 As, 3 Cs, 2 Us, and 2 Gs, and end with CAA?

[题解](dm-sup-6-supp.md#b48)

<a id="b194"></a>

Exercises 53 and 54 are based on a discussion in \[RoTe09\]. A method used in the 1960s for sequencing RNA chains used enzymes to break chains after certain links. Some enzymes break RNA chains after each G link, while others break them after each C or U link. Using these enzymes it is sometimes possible to correctly sequence all the bases in an RNA chain.

<a id="b195"></a>

<strong>∗53.</strong> Suppose that when an enzyme that breaks RNA chains after each G link is applied to a 12-link chain, the fragments obtained are G, CCG, AAAG, and UCCG, and when an enzyme that breaks RNA chains after each C or U link is applied, the fragments obtained are C, C, C, C, GGU, and GAAAG. Can you determine the entire 12-link RNA chain from these two sets of fragments? If so, what is this RNA chain?

[答案](dm-answers-6.md#b193)

<a id="b196"></a>

<strong>∗54.</strong> Suppose that when an enzyme that breaks RNA chains after each G link is applied to a 12-link chain, the fragments obtained are AC, UG, and ACG and when an enzyme that breaks RNA chains after each C or U link is applied, the fragments obtained are U, GAC, and GAC. Can you determine the entire RNA chain from these two sets of fragments? If so, what is this RNA chain?

> 校注　补充练习 54 中，两组片段的长度之和分别为 2 + 2 + 3 = 7 和 1 + 3 + 3 = 7，均与题干的 12 不符。按所列片段，链长应为 7。

[题解](dm-sup-6-supp.md#b49)

<a id="b197"></a>

<strong>55.</strong> Devise an algorithm for generating all the <em>r</em>-permutations of a finite set when repetition is allowed.

[答案](dm-answers-6.md#b194)

<a id="b198"></a>

<strong>56.</strong> Devise an algorithm for generating all the <em>r</em>-combinations of a finite set when repetition is allowed.

[题解](dm-sup-6-supp.md#b50)

<a id="b199"></a>

<strong>∗57.</strong> Show that if <em>m</em> and <em>n</em> are integers with <em>m</em> ≥ 3 and <em>n</em> ≥ 3, then <em>R</em>(<em>m, n</em>) ≤ <em>R</em>(<em>m, n</em> − 1) + <em>R</em>(<em>m</em> − 1<em>, n</em>).

[答案](dm-answers-6.md#b196)

<a id="b200"></a>

<strong>∗58.</strong> Show that <em>R</em>(3, 4) ≥ 7 by showing that in a group of six people, where any two people are friends or enemies, there are not necessarily three mutual friends or four mutual enemies.

[题解](dm-sup-6-supp.md#b52)

<a id="b201"></a>

## Computer Projects

<a id="b202"></a>

> <strong>Write programs with these input and output.</strong>

<a id="b203"></a>

<strong>1.</strong> Given a positive integer <em>n</em> and a nonnegative integer not exceeding <em>n</em>, find the number of <em>r</em>-permutations and <em>r</em>-combinations of a set with <em>n</em> elements.

<a id="b204"></a>

<strong>2.</strong> Given positive integers <em>n</em> and <em>r</em>, find the number of <em>r</em>-permutations when repetition is allowed and <em>r</em>-combinations when repetition is allowed of a set with <em>n</em> elements.

<a id="b205"></a>

<strong>3.</strong> Given a sequence of positive integers, find the longest increasing and the longest decreasing subsequence of the sequence.

<a id="b206"></a>

<strong>∗4.</strong> Given an equation <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + ⋯ + <em>x</em><sub><em>n</em></sub> = <em>C</em>, where <em>C</em> is a constant, and <em>x</em><sub>1</sub><em>, x</em><sub>2</sub>, … <em>, x</em><sub><em>n</em></sub> are nonnegative integers, list all the solutions.

<a id="b207"></a>

<strong>5.</strong> Given a positive integer <em>n</em>, list all the permutations of the set {1, 2, 3, … <em>, n</em>} in lexicographic order.

<a id="b208"></a>

<strong>6.</strong> Given a positive integer <em>n</em> and a nonnegative integer <em>r</em> not exceeding <em>n</em>, list all the <em>r</em>-combinations of the set {1, 2, 3, … <em>, n</em>} in lexicographic order.

<a id="b209"></a>

<strong>7.</strong> Given a positive integer <em>n</em> and a nonnegative integer <em>r</em> not exceeding <em>n</em>, list all the <em>r</em>-permutations of the set {1, 2, 3, … <em>, n</em>} in lexicographic order.

<a id="b210"></a>

<strong>8.</strong> Given a positive integer <em>n</em>, list all the combinations of the set {1, 2, 3, … <em>, n</em>}.

<a id="b211"></a>

<strong>9.</strong> Given positive integers <em>n</em> and <em>r</em>, list all the <em>r</em>-permutations, with repetition allowed, of the set {1, 2, 3, … <em>, n</em>}.

<a id="b212"></a>

<strong>10.</strong> Given positive integers <em>n</em> and <em>r</em>, list all the <em>r</em>-combinations, with repetition allowed, of the set {1, 2, 3, … <em>, n</em>}.

<a id="b213"></a>

## Computations and Explorations

<a id="b214"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b215"></a>

<strong>1.</strong> Find the number of possible outcomes in a two-team playoff when the winner is the first team to win 5 out of 9, 6 out of 11, 7 out of 13, and 8 out of 15.

<a id="b216"></a>

<strong>2.</strong> Which binomial coefficients are odd? Can you formulate a conjecture based on numerical evidence?

<a id="b217"></a>

<strong>3.</strong> Verify that <em>C</em>(2<em>n, n</em>) is divisible by the square of a prime, when <em>n</em> ≠ 1, 2<em>,</em> or 4, for as many positive integers <em>n</em> as you can. \[That <em>C</em>(2<em>n, n</em>) is divisible by the square of a prime with <em>n</em> ≠ 1, 2<em>,</em> or 4 was proved in 1996 by Andrew Granville and Olivier Ramaré, settling a conjecture made in 1980 by Paul Erdős and Ron Graham.\]

<a id="b218"></a>

<strong>4.</strong> Find as many odd integers <em>n</em> less than 200 as you can for which <em>C</em>(<em>n,</em> ⌊<em>n</em>∕2⌋) is not divisible by the square of a prime. Formulate a conjecture based on your evidence.

<a id="b219"></a>

<strong>∗5.</strong> For each integer less than 100 determine whether <em>C</em>(2<em>n, n</em>) is divisible by 3. Can you formulate a conjecture that tells us for which integers <em>n</em> the binomial coefficient <em>C</em>(2<em>n, n</em>) is divisible by 3 based on the digits in the base three expansion of <em>n</em>?

<a id="b220"></a>

<strong>6.</strong> Generate all the permutations of a set with eight elements.

<a id="b221"></a>

<strong>7.</strong> Generate all the 6-permutations of a set with nine elements.

<a id="b222"></a>

<strong>8.</strong> Generate all combinations of a set with eight elements.

<a id="b223"></a>

<strong>9.</strong> Generate all 5-combinations with repetition allowed of a set with seven elements.

<a id="b224"></a>

## Writing Projects

<a id="b225"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b226"></a>

<strong>1.</strong> Describe some of the earliest uses of the pigeonhole principle by Dirichlet and other mathematicians.

<a id="b227"></a>

<strong>2.</strong> Discuss ways in which the current telephone numbering plan can be extended to accommodate the rapid demand for more telephone numbers. (See if you can find some of the proposals coming from the telecommunications industry.) For each new numbering plan you discuss, show how to find the number of different telephone numbers it supports.

<a id="b228"></a>

<strong>3.</strong> Discuss the importance of combinatorial reasoning in gene sequencing and related problems involving genomes.

<a id="b229"></a>

<strong>4.</strong> Many combinatorial identities are described in this book. Find some sources of such identities and describe important combinatorial identities besides those already introduced in this book. Give some representative proofs, including combinatorial ones, of some of these identities.

<a id="b230"></a>

<strong>5.</strong> Describe the different models used to model the distribution of particles in statistical mechanics, including

<a id="b231"></a>

Maxwell–Boltzmann, Bose–Einstein, and Fermi–Dirac statistics. In each case, describe the counting techniques used in the model.

<a id="b232"></a>

<strong>6.</strong> Define the Stirling numbers of the first kind and describe some of their properties and the identities they satisfy.

<a id="b233"></a>

<strong>7.</strong> Describe some of the properties and the identities that Stirling numbers of the second kind satisfy, including the connection between Stirling numbers of the first and second kinds.

<a id="b234"></a>

<strong>8.</strong> Describe the latest discoveries of values and bounds for Ramsey numbers.

<a id="b235"></a>

<strong>9.</strong> Describe additional ways to generate all the permutations of a set with <em>n</em> elements besides those found in [Section 6.6](dm-6-6.md). Compare these algorithms and the algorithms described in the text and exercises of [Section 6.6](dm-6-6.md) in terms of their computational complexity.

<a id="b236"></a>

<strong>10.</strong> Describe at least one way to generate all the partitions of a positive integer <em>n</em>. (See [Exercise 49](dm-5-3.md#b301) in [Section 5.3](dm-5-3.md).)
