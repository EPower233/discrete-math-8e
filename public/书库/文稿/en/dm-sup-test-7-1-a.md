# Chapter 7 · Test 1 Solutions

原版第 27 页 · [中文](../zh/dm-sup-test-7-1-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-7-1-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> There are 2<sup>5</sup> possible outcomes of five flips. The number of possible ways to have the coin come up heads four times is the number of ways to pick four flips out of five. This can be done in C(5, 4) = 5 ways. Hence the probability that the coin lands heads four times out of five flips is 5/2<sup>5</sup> = 5/32.

[原题](dm-sup-test-7-1-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> There are 99 choices for the integer. Only 11, 22, 33,..., 99 do not have distinct digits. The remaining 90 integers do have distinct digits. Therefore the answer is 90/99.

[原题](dm-sup-test-7-1-q.md#b1)

<a id="b2"></a>

<strong>3.</strong> The probability that the first card has a number on it is 36/52, since 4 · 9 = 36 cards have numbers. At that point the deck has 51 remaining cards, and 3 of them have the same number as the first card drawn. Therefore the final answer is (36/52)(3/51) = 36/884.

[原题](dm-sup-test-7-1-q.md#b2)

<a id="b3"></a>

<strong>4.</strong> Let X<sub>r</sub> and X<sub>b</sub> be the random variables for the numbers shown on the dice. We are asked for E(X<sub>r</sub> + 3X<sub>b</sub>). Since these dice are fair, we know that E(X<sub>r</sub>) = E(X<sub>b</sub>) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5. By linearity of expectation, we have E(X<sub>r</sub> + 3X<sub>b</sub>) = 3.5 + 3 · 3.5 = 14.

[原题](dm-sup-test-7-1-q.md#b3)

<a id="b4"></a>

<strong>5.</strong> Let U be the event that the urn with 6 red balls was chosen. Then $p(U)=p(\overline{U})=1/2$. Let R be the event that a red ball was drawn. Because of the contents of the urns, we have p(R | U) = 6/9 and $p(R\mid\overline{U})=5/13$. Therefore by Bayes’ theorem

[原题](dm-sup-test-7-1-q.md#b4)

<a id="b5"></a>

$$
p(U\mid R)=\frac{p(R\mid U)p(U)}{p(R\mid U)p(U)+p(R\mid\overline{U})p(\overline{U})}=\frac{\left(\frac{6}{9}\right)\left(\frac{1}{2}\right)}{\left(\frac{6}{9}\right)\left(\frac{1}{2}\right)+\left(\frac{5}{13}\right)\left(\frac{1}{2}\right)}=\frac{26}{41}.
$$
