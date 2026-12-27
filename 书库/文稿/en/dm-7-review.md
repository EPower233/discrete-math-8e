# Chapter 7 review and projects

原版第 544–550 页 · [中文](../zh/dm-7-review.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 第 7 章　关键术语和结论、复习题](../../references/dm.pdf#page=466)

<a id="b0"></a>

## Key Terms and Results

<a id="b1"></a>

<strong>TERMS</strong>

<a id="b2"></a>

<strong>sample space:</strong> the set of possible outcomes of an experiment

<a id="b3"></a>

<strong>event:</strong> a subset of the sample space of an experiment

<a id="b4"></a>

<strong>probability of an event (Laplace’s definition):</strong> the number of successful outcomes of this event divided by the number of possible outcomes

<a id="b5"></a>

<strong>probability distribution:</strong> a function <em>p</em> from the set of all outcomes of a sample space <em>S</em> for which 0 ≤ <em>p</em>(<em>x</em><sub><em>i</em></sub>) ≤ 1 for <em>i</em> = 1, 2, … <em>, n</em> and $\sum^{n}_{i=1}p(x_{i})=1$, where <em>x</em><sub>1</sub>, … <em>, x</em><sub><em>n</em></sub> are the possible outcomes

<a id="b6"></a>

<strong>probability of an event</strong> <strong><em>E</em></strong><strong>:</strong> the sum of the probabilities of the outcomes in <em>E</em>

<a id="b7"></a>

<strong><em>p</em></strong><strong>(</strong><strong><em>E</em></strong><strong>∣</strong><strong><em>F</em></strong><strong>) (conditional probability of</strong> <strong><em>E</em></strong> <strong>given</strong> <strong><em>F</em></strong><strong>):</strong> the ratio <em>p</em>(<em>E</em> ∩ <em>F</em>)∕<em>p</em>(<em>F</em>)

<a id="b8"></a>

<strong>independent events:</strong> events <em>E</em> and <em>F</em> such that <em>p</em>(<em>E</em> ∩ <em>F</em>) = <em>p</em>(<em>E</em>)<em>p</em>(<em>F</em>)

<a id="b9"></a>

<strong>pairwise independent events:</strong> events <em>E</em><sub>1</sub><em>, E</em><sub>2</sub>, … <em>, E</em><sub><em>n</em></sub> such that <em>p</em>(<em>E</em><sub><em>i</em></sub> ∩ <em>E</em><sub><em>j</em></sub>) = <em>p</em>(<em>E</em><sub><em>i</em></sub>)<em>p</em>(<em>E</em><sub><em>j</em></sub>) for all pairs of integers <em>i</em> and <em>j</em> with 1 ≤ <em>j &lt; k</em> ≤ <em>n</em>

> 校注　定义中事件的下标是 i 和 j，末尾的 1 ≤ j &lt; k ≤ n 应为 1 ≤ i &lt; j ≤ n。

<a id="b10"></a>

<strong>mutually independent events:</strong> events <em>E</em><sub>1</sub><em>, E</em><sub>2</sub>, … <em>, E</em><sub><em>n</em></sub> such that $p(E_{i_1}\cap E_{i_2}\cap\cdots\cap E_{i_m})=p(E_{i_1})p(E_{i_2})\cdots p(E_{i_m})$ whenever <em>i</em><sub><em>j</em></sub><em>, j</em> = 1, 2, … <em>, m</em>, are integers with 1 ≤ <em>i</em><sub>1</sub> <em>&lt; i</em><sub>2</sub> <em>&lt;</em> ⋯ <em>&lt;</em> <em>i</em><sub><em>m</em></sub> ≤ <em>n</em> and <em>m</em> ≥ 2

<a id="b11"></a>

<strong>random variable:</strong> a function that assigns a real number to each possible outcome of an experiment

<a id="b12"></a>

<strong>distribution of a random variable</strong> <strong><em>X</em></strong><strong>:</strong> the set of pairs (<em>r, p</em>(<em>X</em> = <em>r</em>)) for <em>r</em> ∈ <em>X</em>(<em>S</em>)

<a id="b13"></a>

<strong>uniform distribution:</strong> the assignment of equal probabilities to the elements of a finite set

<a id="b14"></a>

<strong>expected value of a random variable:</strong> the weighted average of a random variable, with values of the random variable weighted by the probability of outcomes, that is, <em>E</em>(<em>X</em>) = $\sum_{s\in S}p(s)X(s)$

<a id="b15"></a>

<strong>geometric distribution:</strong> the distribution of a random variable <em>X</em> such that <em>p</em>(<em>X</em> = <em>k</em>) = (1 − <em>p</em>)<sup><em>k</em></sup><sup>−1</sup><em>p</em> for <em>k</em> = 1, 2, … for some real number <em>p</em> with 0 ≤ <em>p</em> ≤ 1

> 校注　与第 7.4 节定义 2 一样，这里的参数范围应为 0 &lt; p ≤ 1。取 p = 0 时，所列概率之和为 0。

<a id="b16"></a>

<strong>independent random variables:</strong> random variables <em>X</em> and <em>Y</em> such that <em>p</em>(<em>X</em> = <em>r</em><sub>1</sub> and <em>Y</em> = <em>r</em><sub>2</sub>) = <em>p</em>(<em>X</em> = <em>r</em><sub>1</sub>)<em>p</em>(<em>Y</em> = <em>r</em><sub>2</sub>) for all real numbers <em>r</em><sub>1</sub> and <em>r</em><sub>2</sub>

<a id="b17"></a>

<strong>variance of a random variable</strong> <strong><em>X</em></strong><strong>:</strong> the weighted average of the square of the difference between the value of <em>X</em> and its expected value <em>E</em>(<em>X</em>), with weights given by the probability of outcomes, that is, $V(X)=\textstyle\sum_{s\in S}(X(s)-E(X))^2p(s)$

<a id="b18"></a>

<strong>standard deviation of a random variable</strong> <strong><em>X</em></strong><strong>:</strong> the square root of the variance of <em>X</em>, that is, $\sigma(X)=\sqrt{V(X)}$

<a id="b19"></a>

<strong>Bernoulli trial:</strong> an experiment with two possible outcomes

<a id="b20"></a>

<strong>probabilistic (or Monte Carlo) algorithm:</strong> an algorithm in which random choices are made at one or more steps

<a id="b21"></a>

<strong>probabilistic method:</strong> a technique for proving the existence of objects in a set with certain properties that proceeds by assigning probabilities to objects and showing that the probability that an object has these properties is positive

<a id="b22"></a>

<strong>RESULTS</strong>

<a id="b23"></a>

The probability of exactly <em>k</em> successes when <em>n</em> independent Bernoulli trials are carried out equals <em>C</em>(<em>n, k</em>)<em>p</em><sup><em>k</em></sup><em>q</em><sup><em>n</em></sup><sup>−</sup><sup><em>k</em></sup>, where <em>p</em> is the probability of success and <em>q</em> = 1 − <em>p</em> is the probability of failure.

<a id="b24"></a>

<strong>Bayes’ theorem:</strong> If <em>E</em> and <em>F</em> are events from a sample space <em>S</em> such that <em>p</em>(<em>E</em>) ≠ 0 and <em>p</em>(<em>F</em>) ≠ 0, then

<a id="b25"></a>

$p(F\mid E)=\dfrac{p(E\mid F)p(F)}{p(E\mid F)p(F)+p(E\mid\overline F)p(\overline F)}$<em>.</em>

<a id="b26"></a>

$E(X)=\sum_{r\in X(S)}p(X=r)r$.

<a id="b27"></a>

<strong>linearity of expectations:</strong> <em>E</em>(<em>X</em><sub>1</sub> + <em>X</em><sub>2</sub> + ⋯ + <em>X</em><sub><em>n</em></sub>) = <em>E</em>(<em>X</em><sub>1</sub>) + <em>E</em>(<em>X</em><sub>2</sub>) + ⋯ + <em>E</em>(<em>X</em><sub><em>n</em></sub>) if <em>X</em><sub>1</sub>, <em>X</em><sub>2</sub>, … <em>, X</em><sub><em>n</em></sub> are random variables.

<a id="b28"></a>

If <em>X</em> and <em>Y</em> are independent random variables, then <em>E</em>(<em>XY</em>) = <em>E</em>(<em>X</em>)<em>E</em>(<em>Y</em>).

<a id="b29"></a>

<strong>Bienaymé’s formula:</strong> If <em>X</em><sub>1</sub><em>, X</em><sub>2</sub>, … <em>, X</em><sub><em>n</em></sub> are independent random variables, then <em>V</em>(<em>X</em><sub>1</sub> + <em>X</em><sub>2</sub> + ⋯ + <em>X</em><sub><em>n</em></sub>) = <em>V</em>(<em>X</em><sub>1</sub>) + <em>V</em>(<em>X</em><sub>2</sub>) + ⋯ + <em>V</em>(<em>X</em><sub><em>n</em></sub>).

<a id="b30"></a>

<strong>Chebyshev’s</strong> <strong>inequality:</strong> <em>p</em>(|<em>X</em>(<em>s</em>) − <em>E</em>(<em>X</em>)| ≥ <em>r</em>) ≤ <em>V</em>(<em>X</em>)∕<em>r</em><sup>2</sup>, where <em>X</em> is a random variable with probability function <em>p</em> and <em>r</em> is a positive real number.

<a id="b31"></a>

## Review Questions

<a id="b32"></a>

<strong>1. a)</strong> Define the probability of an event when all outcomes are equally likely.

<a id="b33"></a>

<strong>b)</strong> What is the probability that you select the six winning numbers in a lottery if the six different winning numbers are selected from the first 50 positive integers?

<a id="b34"></a>

<strong>2. a)</strong> What conditions should be met by the probabilities assigned to the outcomes from a finite sample space?

<a id="b35"></a>

<strong>b)</strong> What probabilities should be assigned to the outcome of heads and the outcome of tails if heads comes up three times as often as tails?

<a id="b36"></a>

<strong>3. a)</strong> Define the conditional probability of an event <em>E</em> given an event <em>F</em>.

<a id="b37"></a>

<strong>b)</strong> Suppose <em>E</em> is the event that when a die is rolled it comes up an even number, and <em>F</em> is the event that when a die is rolled it comes up 1, 2, or 3. What is the probability of <em>F</em> given <em>E</em>?

<a id="b38"></a>

<strong>4. a)</strong> When are two events <em>E</em> and <em>F</em> independent?

<a id="b39"></a>

<strong>b)</strong> Suppose <em>E</em> is the event that an even number appears when a fair die is rolled, and <em>F</em> is the event that a 5 or 6 comes up. Are <em>E</em> and <em>F</em> independent?

<a id="b40"></a>

<strong>5. a)</strong> What is a random variable?

<a id="b41"></a>

<strong>b)</strong> What are the possible values assigned by the random variable <em>X</em> that assigns to a roll of two dice the larger number that appears on the two dice?

<a id="b42"></a>

<strong>6. a)</strong> Define the expected value of a random variable <em>X</em>.

<a id="b43"></a>

<strong>b)</strong> What is the expected value of the random variable <em>X</em> that assigns to a roll of two dice the larger number that appears on the two dice?

<a id="b44"></a>

<strong>7. a)</strong> Explain how the average-case computational complexity of an algorithm, with finitely many possible input values, can be interpreted as an expected value.

<a id="b45"></a>

<strong>b)</strong> What is the average-case computational complexity of the linear search algorithm, if the probability that the element for which we search is in the list is 1∕3, and it is equally likely that this element is any of the <em>n</em> elements in the list?

<a id="b46"></a>

<strong>8. a)</strong> What is meant by a Bernoulli trial?

<a id="b47"></a>

<strong>b)</strong> What is the probability of <em>k</em> successes in <em>n</em> independent Bernoulli trials?

<a id="b48"></a>

<strong>c)</strong> What is the expected value of the number of successes in <em>n</em> independent Bernoulli trials?

<a id="b49"></a>

<strong>9. a)</strong> What does the linearity of expectations of random variables mean?

<a id="b50"></a>

<strong>b)</strong> How can the linearity of expectations help us find the expected number of people who receive the correct hat when a hatcheck person returns hats at random?

<a id="b51"></a>

<strong>10. a)</strong> How can probability be used to solve a decision problem, if a small probability of error is acceptable?

<a id="b52"></a>

<strong>b)</strong> How can we quickly determine whether a positive integer is prime, if we are willing to accept a small probability of making an error?

<a id="b53"></a>

<strong>11.</strong> State Bayes’ theorem and use it to find <em>p</em>(<em>F</em> ∣ <em>E</em>) if $p(E\mid F)=1/3,p(E\mid\overline{F})=1/4$, and <em>p</em>(<em>F</em>) = 2∕3, where <em>E</em> and <em>F</em> are events from a sample space <em>S</em>.

<a id="b54"></a>

<strong>12. a)</strong> What does it mean to say that a random variable has a geometric distribution with parameter <em>p</em>?

<a id="b55"></a>

<strong>b)</strong> What is the mean of a geometric distribution with parameter <em>p</em>?

<a id="b56"></a>

<strong>13. a)</strong> What is the variance of a random variable?

<a id="b57"></a>

<strong>b)</strong> What is the variance of a Bernoulli trial with probability <em>p</em> of success?

<a id="b58"></a>

<strong>14. a)</strong> What is the variance of the sum of <em>n</em> independent random variables?

<a id="b59"></a>

<strong>b)</strong> What is the variance of the number of successes when <em>n</em> independent Bernoulli trials, each with probability <em>p</em> of success, are carried out?

<a id="b60"></a>

<strong>15.</strong> What does Chebyshev’s inequality tell us about the probability that a random variable deviates from its mean by more than a specified amount?

<a id="b61"></a>

## Supplementary Exercises

<a id="b62"></a>

<strong>1.</strong> What is the probability that six consecutive integers will be chosen as the winning numbers in a lottery where each number chosen is an integer between 1 and 40 (inclusive)?

[答案](dm-answers-7.md#b91)

<a id="b63"></a>

<strong>2.</strong> In 2012, a player in the Mega Millions lottery picks five different integers between 1 and 56, inclusive, and a sixth integer between 1 and 46, which may duplicate one of the earlier five integers. The player wins the jackpot if the first five numbers picked match the first five numbers drawn and the sixth number matches the sixth number drawn.

[题解](dm-sup-7-supp.md#b0)

<a id="b64"></a>

<strong>a)</strong> What is the probability that a player wins the jackpot?

<a id="b65"></a>

<strong>b)</strong> What is the probability that a player wins $250,000, which is the prize for matching the first five numbers, but not the sixth number, drawn?

<a id="b66"></a>

<strong>c)</strong> What is the probability that a player wins $150 by matching exactly three of the first five numbers and the sixth number or by matching four of the first five numbers but not the sixth number?

<a id="b67"></a>

<strong>d)</strong> What is the probability that a player wins a prize, if a prize is given when the player matches at least three of the first five numbers or the last number.

<a id="b68"></a>

<strong>3.</strong> In 2012, a player in the Powerball lottery picks five different integers between 1 and 59, inclusive, and a sixth integer between 1 and 39, which may duplicate one of the earlier five integers. The player wins the jackpot if the first five numbers picked match the first five number drawn and the sixth number matches the sixth number drawn.

[答案](dm-answers-7.md#b92)

<a id="b69"></a>

<strong>a)</strong> What is the probability that a player wins the jackpot?

<a id="b70"></a>

<strong>b)</strong> What is the probability that a player wins $200,000, which is the prize for matching the first five numbers, but not the sixth number, drawn?

<a id="b71"></a>

<strong>c)</strong> What is the probability that a player wins $100 by matching exactly three of the first five and the sixth numbers or four of the first five numbers but not the sixth number?

<a id="b72"></a>

<strong>d)</strong> What is the probability that a player wins a prize, if a prize is given when the player matches at least three of the first five numbers or the last number.

<a id="b73"></a>

<strong>4.</strong> What is the probability that a hand of 13 cards contains no pairs?

[题解](dm-sup-7-supp.md#b7)

<a id="b74"></a>

<strong>5.</strong> What is the probability that a 13-card bridge hand contains

[答案](dm-answers-7.md#b93)

<a id="b75"></a>

<strong>a)</strong> all 13 hearts?

<a id="b76"></a>

<strong>b)</strong> 13 cards of the same suit?

<a id="b77"></a>

<strong>c)</strong> seven spades and six clubs?

<a id="b78"></a>

<strong>d)</strong> seven cards of one suit and six cards of a second suit?

<a id="b79"></a>

<strong>e)</strong> four diamonds, six hearts, two spades, and one club?

<a id="b80"></a>

<strong>f)</strong> four cards of one suit, six cards of a second suit, two cards of a third suit, and one card of the fourth suit?

<a id="b81"></a>

<strong>6.</strong> What is the probability that a seven-card poker hand contains

[题解](dm-sup-7-supp.md#b8)

<a id="b82"></a>

<strong>a)</strong> four cards of one kind and three cards of a second kind?

<a id="b83"></a>

<strong>b)</strong> three cards of one kind and pairs of each of two different kinds?

<a id="b84"></a>

<strong>c)</strong> pairs of each of three different kinds and a single card of a fourth kind?

<a id="b85"></a>

<strong>d)</strong> pairs of each of two different kinds and three cards of a third, fourth, and fifth kind?

<a id="b86"></a>

<strong>e)</strong> cards of seven different kinds?

<a id="b87"></a>

<strong>f)</strong> a seven-card flush?

<a id="b88"></a>

<strong>g)</strong> a seven-card straight?

<a id="b89"></a>

<strong>h)</strong> a seven-card straight flush?

<a id="b90"></a>

An <strong>octahedral die</strong> has eight faces that are numbered 1 through 8.

<a id="b91"></a>

<strong>7. a)</strong> What is the expected value of the number that comes up when a fair octahedral die is rolled?

[答案](dm-answers-7.md#b94)

<a id="b92"></a>

<strong>b)</strong> What is the variance of the number that comes up when a fair octahedral die is rolled?

<a id="b93"></a>

A <strong>dodecahedral die</strong> has 12 faces that are numbered 1 through 12.

<a id="b94"></a>

<strong>8. a)</strong> What is the expected value of the number that comes up when a fair dodecahedral die is rolled?

[题解](dm-sup-7-supp.md#b17)

<a id="b95"></a>

<strong>b)</strong> What is the variance of the number that comes up when a fair dodecahedral die is rolled?

<a id="b96"></a>

<strong>9.</strong> Suppose that a pair of fair octahedral dice is rolled.

[答案](dm-answers-7.md#b95)

<a id="b97"></a>

<strong>a)</strong> What is the expected value of the sum of the numbers that come up?

<a id="b98"></a>

<strong>b)</strong> What is the variance of the sum of the numbers that come up?

<a id="b99"></a>

<strong>10.</strong> Suppose that a pair of fair dodecahedral dice is rolled.

[题解](dm-sup-7-supp.md#b19)

<a id="b100"></a>

<strong>a)</strong> What is the expected value of the sum of the numbers that come up?

<a id="b101"></a>

<strong>b)</strong> What is the variance of the sum of the numbers that come up?

<a id="b102"></a>

<strong>11.</strong> Suppose that a fair standard (cubic) die and a fair octahedral die are rolled together.

[答案](dm-answers-7.md#b96)

<a id="b103"></a>

<strong>a)</strong> What is the expected value of the sum of the numbers that come up?

<a id="b104"></a>

<strong>b)</strong> What is the variance of the sum of the numbers that come up?

<a id="b105"></a>

<strong>12.</strong> Suppose that a fair octahedral die and a fair dodecahedral die are rolled together.

[题解](dm-sup-7-supp.md#b21)

<a id="b106"></a>

<strong>a)</strong> What is the expected value of the sum of the numbers that come up?

<a id="b107"></a>

<strong>b)</strong> What is the variance of the sum of the numbers that come up?

<a id="b108"></a>

<strong>13.</strong> Suppose <em>n</em> people, <em>n</em> ≥ 3, play “odd person out” to decide who will buy the next round of refreshments. The <em>n</em> people each flip a fair coin simultaneously. If all the coins but one come up the same, the person whose coin comes up different buys the refreshments. Otherwise, the people flip the coins again and continue until just one coin comes up different from all the others.

[答案](dm-answers-7.md#b97)

<a id="b109"></a>

<strong>a)</strong> What is the probability that the odd person out is decided in just one coin flip?

<a id="b110"></a>

<strong>b)</strong> What is the probability that the odd person out is decided with the <em>k</em>th flip?

<a id="b111"></a>

<strong>c)</strong> What is the expected number of flips needed to decide odd person out with <em>n</em> people?

<a id="b112"></a>

<strong>14.</strong> Suppose that <em>p</em> and <em>q</em> are primes and <em>n</em> = <em>pq</em>. What is the probability that a randomly chosen positive integer less than <em>n</em> is not divisible by either <em>p</em> or <em>q</em>?

[题解](dm-sup-7-supp.md#b23)

<a id="b113"></a>

<strong>∗15.</strong> Suppose that <em>m</em> and <em>n</em> are positive integers. What is the probability that a randomly chosen positive integer less than <em>mn</em> is not divisible by either <em>m</em> or <em>n</em>?

[答案](dm-answers-7.md#b98)

<a id="b114"></a>

<strong>16.</strong> Suppose that <em>E</em><sub>1</sub><em>, E</em><sub>2</sub>, … <em>, E</em><sub><em>n</em></sub> are <em>n</em> events with <em>p</em>(<em>E</em><sub><em>i</em></sub>) <em>&gt;</em> 0 for <em>i</em> = 1, 2, … <em>, n</em>. Show that

[题解](dm-sup-7-supp.md#b24)

<a id="b115"></a>

<em>p</em>(<em>E</em><sub>1</sub> ∩ <em>E</em><sub>2</sub> ∩ ⋯ ∩ <em>E</em><sub><em>n</em></sub>) = <em>p</em>(<em>E</em><sub>1</sub>)<em>p</em>(<em>E</em><sub>2</sub> ∣ <em>E</em><sub>1</sub>)<em>p</em>(<em>E</em><sub>3</sub> ∣ <em>E</em><sub>1</sub> ∩ <em>E</em><sub>2</sub>) ⋯ <em>p</em>(<em>E</em><sub><em>n</em></sub> ∣ <em>E</em><sub>1</sub> ∩ <em>E</em><sub>2</sub> ∩ ⋯ ∩ <em>E</em><sub><em>n</em></sub><sub>−1</sub>)<em>.</em>

<a id="b116"></a>

<strong>17.</strong> There are three cards in a box. Both sides of one card are black, both sides of one card are red, and the third card has one black side and one red side. We pick a card at random and observe only one side.

[答案](dm-answers-7.md#b100)

<a id="b117"></a>

<strong>a)</strong> If the side is black, what is the probability that the other side is also black?

<a id="b118"></a>

<strong>b)</strong> What is the probability that the opposite side is the same color as the one we observed?

<a id="b119"></a>

<strong>18.</strong> What is the probability that when a fair coin is flipped <em>n</em> times an equal number of heads and tails appear?

[题解](dm-sup-7-supp.md#b26)

<a id="b120"></a>

<strong>19.</strong> What is the probability that a randomly selected bit string of length 10 is a palindrome?

[答案](dm-answers-7.md#b101)

<a id="b121"></a>

<strong>20.</strong> What is the probability that a randomly selected bit string of length 11 is a palindrome?

[题解](dm-sup-7-supp.md#b27)

<a id="b122"></a>

<strong>21.</strong> Consider the following game. A person flips a coin repeatedly until a head comes up. This person receives a payment of 2<sup><em>n</em></sup> dollars if the first head comes up at the <em>n</em>th flip.

[答案](dm-answers-7.md#b102)

<a id="b123"></a>

<strong>a)</strong> Let <em>X</em> be a random variable equal to the amount of money the person wins. Show that the expected value of <em>X</em> does not exist (that is, it is infinite). Show that a rational gambler, that is, someone willing to pay to play the game as long as the price to play is not more than the expected payoff, should be willing to wager any amount of money to play this game. (This is known as the <strong>St</strong><strong>. Petersburg paradox</strong>. Why do you suppose it is called a paradox?)

<a id="b124"></a>

<strong>b)</strong> Suppose that the person receives 2<sup><em>n</em></sup> dollars if the first head comes up on the <em>n</em>th flip where <em>n &lt;</em> 8 and 2<sup>8</sup> = 256 dollars if the first head comes up on or after the eighth flip. What is the expected value of the amount of money the person wins? How much money should a person be willing to pay to play this game?

<a id="b125"></a>

<strong>22.</strong> Suppose that <em>n</em> balls are tossed into <em>b</em> bins so that each ball is equally likely to fall into any of the bins and that the tosses are independent.

[题解](dm-sup-7-supp.md#b28)

<a id="b126"></a>

<strong>a)</strong> Find the probability that a particular ball lands in a specified bin.

<a id="b127"></a>

<strong>b)</strong> What is the expected number of balls that land in a particular bin?

<a id="b128"></a>

<strong>c)</strong> What is the expected number of balls tossed until a particular bin contains a ball? <strong>∗d)</strong> What is the expected number of balls tossed until all bins contain a ball? \[<em>Hint:</em> Let <em>X</em><sub><em>i</em></sub> denote the number of tosses required to have a ball land in an <em>i</em>th bin once <em>i</em> − 1 bins contain a ball. Find <em>E</em>(<em>X</em><sub><em>i</em></sub>) and use the linearity of expectations.\]

<a id="b129"></a>

<strong>23.</strong> Suppose that <em>A</em> and <em>B</em> are events with probabilities <em>p</em>(<em>A</em>) = 3∕4 and <em>p</em>(<em>B</em>) = 1∕3.

[答案](dm-answers-7.md#b103)

<a id="b130"></a>

<strong>a)</strong> What is the largest <em>p</em>(<em>A</em> ∩ <em>B</em>) can be? What is the smallest it can be? Give examples to show that both extremes for <em>p</em>(<em>A</em> ∩ <em>B</em>) are possible.

<a id="b131"></a>

<strong>b)</strong> What is the largest <em>p</em>(<em>A</em> ∪ <em>B</em>) can be? What is the smallest it can be? Give examples to show that both extremes for <em>p</em>(<em>A</em> ∪ <em>B</em>) are possible.

<a id="b132"></a>

<strong>24.</strong> Suppose that <em>A</em> and <em>B</em> are events with probabilities <em>p</em>(<em>A</em>) = 2∕3 and <em>p</em>(<em>B</em>) = 1∕2.

[题解](dm-sup-7-supp.md#b32)

<a id="b133"></a>

<strong>a)</strong> What is the largest <em>p</em>(<em>A</em> ∩ <em>B</em>) can be? What is the smallest it can be? Give examples to show that both extremes for <em>p</em>(<em>A</em> ∩ <em>B</em>) are possible.

<a id="b134"></a>

<strong>b)</strong> What is the largest <em>p</em>(<em>A</em> ∪ <em>B</em>) can be? What is the smallest it can be? Give examples to show that both extremes for <em>p</em>(<em>A</em> ∪ <em>B</em>) are possible.

<a id="b135"></a>

<strong>25.</strong> Recall from [Definition 5](dm-7-2.md#b96) in [Section 7.2](dm-7-2.md) that the events <em>E</em><sub>1</sub><em>, E</em><sub>2</sub>, … <em>, E</em><sub><em>n</em></sub> are <strong>mutually independent</strong> if $p(E_{i_1}\cap E_{i_2}\cap\cdots\cap E_{i_m})=p(E_{i_1})p(E_{i_2})\cdots p(E_{i_m})$ whenever <em>i</em><sub><em>j</em></sub><em>, j</em> = 1, 2, … <em>, m</em>, are integers with 1 ≤ <em>i</em><sub>1</sub> <em>&lt; i</em><sub>2</sub> <em>&lt;</em> ⋯ <em>&lt;</em> <em>i</em><sub><em>m</em></sub> ≤ <em>n</em> and <em>m</em> ≥ 2.

[答案](dm-answers-7.md#b105)

<a id="b136"></a>

<strong>a)</strong> Write out the conditions required for three events <em>E</em><sub>1</sub><em>, E</em><sub>2</sub><em>,</em> and <em>E</em><sub>3</sub> to be mutually independent.

<a id="b137"></a>

<strong>b)</strong> Let <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub>, and <em>E</em><sub>3</sub> be the events that the first flip comes up heads, that the second flip comes up tails, and that the third flip comes up tails, respectively, when a fair coin is flipped three times. Are <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub>, and <em>E</em><sub>3</sub> mutually independent?

<a id="b138"></a>

<strong>c)</strong> Let <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub>, and <em>E</em><sub>3</sub> be the events that the first flip comes up heads, that the third flip comes up heads, and that an even number of heads come up, respectively, when a fair coin is flipped three times. Are <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub>, and <em>E</em><sub>3</sub> pairwise independent? Are they mutually independent?

<a id="b139"></a>

<strong>d)</strong> Let <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub>, and <em>E</em><sub>3</sub> be the events that the first flip comes up heads, that the third flip comes up heads, and that exactly one of the first flip and third flip come up heads, respectively, when a fair coin is flipped three times. Are <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub>, and <em>E</em><sub>3</sub> pairwise independent? Are they mutually independent?

<a id="b140"></a>

<strong>e)</strong> How many conditions must be checked to show that <em>n</em> events are mutually independent?

<a id="b141"></a>

<strong>26.</strong> Suppose that <em>A</em> and <em>B</em> are events from a sample space <em>S</em> such that <em>p</em>(<em>A</em>) ≠ 0 and <em>p</em>(<em>B</em>) ≠ 0. Show that if <em>p</em>(<em>B</em> ∣ <em>A</em>) <em>&lt; p</em>(<em>B</em>), then <em>p</em>(<em>A</em> ∣ <em>B</em>) <em>&lt; p</em>(<em>A</em>).

[题解](dm-sup-7-supp.md#b34)

<a id="b142"></a>

In Exercise 27 we consider the <strong>two children problem</strong>, introduced in 1959 by Martin Garnder is his Mathematical Games column in <em>Scientific American</em>. A version of the puzzle asks: “We meet Mr. Smith as he is walking down the street with a young child whom he introduces as his son. He also tells us that he has two children. What is the probability that his other child is a son?” We will show that this puzzle is ambiguous, leading to a paradox, by showing that there are two reasonable answers to this problem and we will describe how to make the puzzle unambiguous.

<a id="b143"></a>

<strong>∗27. a)</strong> Solve this puzzle in two different ways. First, answer the problem by considering the probability of the gender of the second child. Then, determine the probability differently, by considering the four different possibilities for a family of two children.

[答案](dm-answers-7.md#b106)

<a id="b144"></a>

<strong>b)</strong> Show that the answer to the puzzle becomes unambiguous if we also know that Mr. Smith chose his walking companion at random from his two children.

<a id="b145"></a>

<strong>c)</strong> Another variation of this puzzle asks “When we meet Mr. Smith, he tells us that he has two children and at least one is a son. What is the probability that his other child is a son?” Solve this variation of the puzzle, explaining why it is unambiguous.

<a id="b146"></a>

<strong>28.</strong> In 2010, the puzzle designer Gary Foshee posed this problem: “Mr. Smith has two children, one of whom is a son born on a Tuesday. What is the probability that Mr. Smith has two sons?” Show that there are two different answers to this puzzle, depending on whether Mr. Smith specifically mentioned his son because he was born on a Tuesday or whether he randomly chose a child and reported its gender and birth day of the week. \[<em>Hint:</em> For the first possibility, enumerate all the equally likely possibilities for the gender and birth day of the week of the other child. To do, this consider first the cases where the older child is a boy born on a Tuesday and then the case where the older child is not a boy born on a Tuesday.\]

[题解](dm-sup-7-supp.md#b35)

<a id="b147"></a>

<strong>29.</strong> Let <em>X</em> be a random variable on a sample space <em>S</em>. Show that <em>V</em>(<em>aX</em> + <em>b</em>) = <em>a</em><sup>2</sup><em>V</em>(<em>X</em>) whenever <em>a</em> and <em>b</em> are real numbers.

[答案](dm-answers-7.md#b107)

<a id="b148"></a>

<strong>30.</strong> Use Chebyshev’s inequality to show that the probability that more than 10 people get the correct hat back when a hatcheck person returns hats at random does not exceed 1∕100 no matter how many people check their hats. \[<em>Hint:</em> Use [Example 6](dm-7-4.md#b62) and [Exercise 43](dm-7-4.md#b301) in [Section 7.4](dm-7-4.md).\]

[题解](dm-sup-7-supp.md#b36)

<a id="b149"></a>

<strong>31.</strong> Suppose that at least one of the events <em>E</em><sub><em>j</em></sub>, <em>j</em> = 1, 2, … <em>, m</em>, is guaranteed to occur and no more than two can occur. Show that if <em>p</em>(<em>E</em><sub><em>j</em></sub>) = <em>q</em> for <em>j</em> = 1, 2, … <em>, m</em> and <em>p</em>(<em>E</em><sub><em>j</em></sub> ∩ <em>E</em><sub><em>k</em></sub>) = <em>r</em> for 1 ≤ <em>j &lt; k</em> ≤ <em>m</em>, then <em>q</em> ≥ 1∕<em>m</em> and <em>r</em> ≤ 2∕<em>m</em>.

[答案](dm-answers-7.md#b108)

<a id="b150"></a>

<strong>32.</strong> Show that if <em>m</em> is a positive integer, then the probability that the <em>m</em>th success occurs on the (<em>m</em> + <em>n</em>)th trial when independent Bernoulli trials, each with probability <em>p</em> of success, are run, is $\binom{n+m-1}{n}q^{n}p^{m}$.

[题解](dm-sup-7-supp.md#b37)

<a id="b151"></a>

<strong>33.</strong> There are <em>n</em> different types of collectible cards you can get as prizes when you buy a particular product. Suppose that every time you buy this product it is equally likely that you get any type of these cards. Let <em>X</em> be the random variable equal to the number of products that need to be purchased to obtain at least one of each type of card and let <em>X</em><sub><em>j</em></sub> be the random variable equal to the number of additional products that must be purchased after <em>j</em> different cards have been collected until a new card is obtained for <em>j</em> = 0, 1, … <em>, n</em> − 1.

[答案](dm-answers-7.md#b109)

<a id="b152"></a>

<strong>a)</strong> Show that $X=\sum^{n-1}_{j=0}X_{j}$.

<a id="b153"></a>

<strong>b)</strong> Show that after <em>j</em> distinct types of cards have been obtained, the card obtained with the next purchase will be a card of a new type with probability (<em>n</em> − <em>j</em>)∕<em>n</em>.

<a id="b154"></a>

<strong>c)</strong> Show that <em>X</em><sub><em>j</em></sub> has a geometric distribution with parameter (<em>n</em> − <em>j</em>)∕<em>n</em>.

<a id="b155"></a>

<strong>d)</strong> Use parts (a) and (c) to show that $E(X)=n\sum^{n}_{j=1}1/j$.

<a id="b156"></a>

<strong>e)</strong> Use the approximation $\sum^{n}_{j=1}1/j\approx\ln n+\gamma$, where 𝛾 = 0<em>.</em>57721 … is Euler’s constant, to find the expected number of products that you need to buy to get one card of each type if there are 50 different types of cards.

<a id="b157"></a>

<strong>34.</strong> The <strong>maximum satisfiability problem</strong> asks for an assignment of truth values to the variables in a compound proposition in conjunctive normal form (which expresses a compound proposition as the conjunction of clauses where each clause is the disjunction of two or more variables or their negations) that makes as many of these clauses true as possible. For example, three but not four of the clauses in

[题解](dm-sup-7-supp.md#b38)

<a id="b158"></a>

(<em>p</em> ∨ <em>q</em>) ∧ (<em>p</em> ∨ ¬<em>q</em>) ∧ (¬<em>p</em> ∨ <em>r</em>) ∧ (¬<em>p</em> ∨ ¬<em>r</em>)

<a id="b159"></a>

can be made true by an assignment of truth values to <em>p</em>, <em>q</em>, and <em>r</em>. We will show that probabilistic methods can provide a lower bound for the number of clauses that can be made true by an assignment of truth values to the variables.

<a id="b160"></a>

<strong>a)</strong> Suppose that there are <em>n</em> variables in a compound proposition in conjunctive normal form. If we pick a truth value for each variable randomly by flipping a coin and assigning true to the variable if the coin comes up heads and false if it comes up tails, what is the probability of each possible assignment of truth values to the <em>n</em> variables?

<a id="b161"></a>

<strong>b)</strong> Assuming that each clause is the disjunction of exactly two distinct variables or their negations, what is the probability that a given clause is true, given the random assignment of truth values from part (a)?

<a id="b162"></a>

<strong>c)</strong> Suppose that there are <em>D</em> clauses in the compound proposition. What is the expected number of these clauses that are true, given the random assignment of truth values of the variables?

<a id="b163"></a>

<strong>d)</strong> Use part (c) to show that for every compound proposition in conjunctive normal form there is an assignment of truth values to the variables that makes at least 3/4 of the clauses true.

<a id="b164"></a>

<strong>35.</strong> What is the probability that each player has a hand containing an ace when the 52 cards of a standard deck are dealt to four players?

[答案](dm-answers-7.md#b110)

<a id="b165"></a>

<strong>∗36.</strong> The following method can be used to generate a random permutation of a sequence of <em>n</em> terms. First, interchange the <em>n</em>th term and the <em>r</em>(<em>n</em>)th term where <em>r</em>(<em>n</em>) is a randomly selected integer with 1 ≤ <em>r</em>(<em>n</em>) ≤ <em>n</em>. Next, interchange the (<em>n</em> − 1)st term of the resulting sequence with its <em>r</em>(<em>n</em> − 1)st term where <em>r</em>(<em>n</em> − 1) is a randomly selected integer with 1 ≤ <em>r</em>(<em>n</em> − 1) ≤ <em>n</em> − 1. Continue this process until <em>j</em> = <em>n</em>, where at the <em>j</em>th step you interchange the (<em>n</em> − <em>j</em> + 1)st term of the resulting sequence with its <em>r</em>(<em>n</em> − <em>j</em> + 1)st term, where <em>r</em>(<em>n</em> − <em>j</em> + 1) is a randomly selected integer with 1 ≤ <em>r</em>(<em>n</em> − <em>j</em> + 1) ≤ <em>n</em> − <em>j</em> + 1. Show that when this method is followed, each of the <em>n</em>! different permutations of the terms of the sequence is equally likely to be generated. \[<em>Hint:</em> Use mathematical induction, assuming that the probability that each of the permutations of <em>n</em> − 1 terms produced by this procedure for a sequence of <em>n</em> − 1 terms is 1∕(<em>n</em> − 1)!<em>.</em>\]

[题解](dm-sup-7-supp.md#b42)

<a id="b166"></a>

## Computer Projects

<a id="b167"></a>

> <strong>Write programs with these input and output.</strong>

<a id="b168"></a>

<strong>1.</strong> Given a real number <em>p</em> with 0 ≤ <em>p</em> ≤ 1, generate random numbers taken from a Bernoulli distribution with probability <em>p</em>.

<a id="b169"></a>

<strong>2.</strong> Given a positive integer <em>n</em>, generate a random permutation of the set {1, 2, 3, … <em>, n</em>}. (See [Exercise 36](dm-7-review.md#b165) in the Supplementary Exercises.)

<a id="b170"></a>

<strong>3.</strong> Given positive integers <em>m</em> and <em>n</em>, generate <em>m</em> random permutations of the first <em>n</em> positive integers. Find the number of inversions in each permutation and determine the average number of these inversions.

<a id="b171"></a>

<strong>4.</strong> Given a positive integer <em>n</em>, simulate <em>n</em> repeated flips of a biased coin with probability <em>p</em> of heads and determine the number of heads that come up. Display the cumulative results.

<a id="b172"></a>

<strong>5.</strong> Given positive integers <em>n</em> and <em>m</em>, generate <em>m</em> random permutations of the first <em>n</em> positive integers. Sort each permutation using the insertion sort, counting the number of comparisons used. Determine the average number of comparisons used over all <em>m</em> permutations.

<a id="b173"></a>

<strong>6.</strong> Given positive integers <em>n</em> and <em>m</em>, generate <em>m</em> random permutations of the first <em>n</em> positive integers. Sort each permutation using the version of the bubble sort that terminates when a pass has been made with no interchanges, counting the number of comparisons used. Determine the average number of comparisons used over all <em>m</em> permutations.

<a id="b174"></a>

<strong>7.</strong> Given a positive integer <em>m</em>, simulate the collection of cards that come with the purchase of products to find the number of products that must be purchased to obtain a full set of <em>m</em> different collector cards. (See Supplementary [Exercise 33](dm-7-review.md#b151).)

<a id="b175"></a>

<strong>8.</strong> Given positive integers <em>m</em> and <em>n</em>, simulate the placement of <em>n</em> keys, where a record with key <em>k</em> is placed at location <em>h</em>(<em>k</em>) = <em>k</em> <strong>mod</strong> <em>m</em> and determine whether there is at least one collision.

<a id="b176"></a>

<strong>9.</strong> Given a positive integer <em>n</em>, find the probability of selecting the six integers from the set {1, 2, … <em>, n</em>} that were mechanically selected in a lottery.

<a id="b177"></a>

<strong>10.</strong> Simulate repeated trials of the Monty Hall Three-Door problem ([Example 10](dm-7-1.md#b72) in [Section 7.1](dm-7-1.md)) to calculate the probability of winning with each strategy.

<a id="b178"></a>

<strong>11.</strong> Given a list of words and the empirical probabilities they occur in spam e-mails and in e-mails that are not spam, determine the probability that a new e-mail message is spam.

<a id="b179"></a>

## Computations and Explorations

<a id="b180"></a>

> <strong>Use a computational program or programs you have written to do these exercises.</strong>

<a id="b181"></a>

<strong>1.</strong> Find the probabilities of each type of hand in five-card poker and rank the types of hands by their probability.

<a id="b182"></a>

<strong>2.</strong> Find some conditions such that the expected value of buying a $1 lottery ticket in the New Jersey Pick-6 lottery has an expected value of more than $1. To win you have to select the six numbers drawn, where order does not matter, from the positive integers 1 to 49, inclusive. The winnings are split evenly among holders of winning tickets. Be sure to consider the total size of the pot going into the drawing and the number of people buying tickets.

<a id="b183"></a>

<strong>3.</strong> Estimate the probability that two integers selected at random are relatively prime by testing a large number of randomly selected pairs of integers. Look up the theorem that gives this probability and compare your results with the correct probability.

<a id="b184"></a>

<strong>4.</strong> Determine the number of people needed to ensure that the probability at least two of them have the same day of the year as their birthday is at least 70%, at least 80%, at least 90%, at least 95%, at least 98%, and at least 99%.

<a id="b185"></a>

<strong>5.</strong> Generate a list of 100 randomly selected permutations of the set of the first 100 positive integers. (See [Exercise 36](dm-7-review.md#b165) in the Supplementary Exercises.)

<a id="b186"></a>

<strong>6.</strong> Given a collection of e-mail messages, each determined to be spam or not to be spam, develop a Bayesian filter based on the appearance of particular words in these messages.

<a id="b187"></a>

<strong>7.</strong> Simulate the odd-person-out procedure (described in [Exercise 13](dm-7-review.md#b108) of the Supplementary Exercises) for <em>n</em> people with 3 ≤ <em>n</em> ≤ 10. Run a large number of trials for each value of <em>n</em> and use the results to estimate the expected number of flips needed to find the odd person out. Does your result agree with that found in [Exercise 29](dm-7-2.md#b256) in [Section 7.2](dm-7-2.md)? Vary the problem by supposing that exactly one person has a biased coin with probability of heads <em>p</em> ≠ 0<em>.</em>5.

<a id="b188"></a>

<strong>8.</strong> Given a positive integer <em>n</em>, simulate a hatcheck person randomly giving hats back to people. Determine the number of people who get the correct hat back.

<a id="b189"></a>

## Writing Projects

<a id="b190"></a>

> <strong>Respond to these with essays using outside sources.</strong>

<a id="b191"></a>

<strong>1.</strong> Describe the origins of probability theory and the first uses of this theory, including those by Cardano, Pascal, and Laplace.

<a id="b192"></a>

<strong>2.</strong> Describe the different bets you can make when you play roulette. Find the probability of each of these bets in the American version where the wheel contains the numbers 0 and 00. Which is the best bet and which is the worst for you?

<a id="b193"></a>

<strong>3.</strong> Discuss the probability of winning when you play the game of blackjack versus a casino. Is there a winning strategy for the person playing against the house?

<a id="b194"></a>

<strong>4.</strong> Investigate the game of craps and discuss the probability that the shooter wins and how close to a fair game it is.

<a id="b195"></a>

<strong>5.</strong> Discuss issues involved in developing successful spam filters and the current situation in the war between spammers and people trying to filter spam out.

<a id="b196"></a>

<strong>6.</strong> Discuss the history and solution of what is known as the Newton–Pepys problem, which asks which is most likely: rolling at least one six when six dice are rolled, rolling at least two sixes when 12 dice are rolled, or rolling at least three sixes when 18 dice are rolled.

<a id="b197"></a>

<strong>7.</strong> Explain how Erdős and Rényi first used the probabilistic method and describe some other applications of this method.

<a id="b198"></a>

<strong>8.</strong> Discuss the different types of probabilistic algorithms and describe some examples of each type.
