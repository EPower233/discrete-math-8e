# 6.6 Generating Permutations and Combinations

原版第 20–21 页 · [中文](../zh/dm-sup-6-6.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 156423, 165432, 231456, 231465, 234561, 314562, 432561, 435612, 541236, 543216, 654312, 654321

[原题](dm-6-6.md#b33)

<a id="b1"></a>

<strong>4.</strong> Our list will have 3<sup>3</sup> · 2<sup>2</sup> = 108 items in it. Here it is in lexicographic order: 000aa, 000ab, 000ba, 000bb, 001aa, 001ab, 001ba, 001bb, 002aa, 002ab, 002ba, 002bb, 010aa, 010ab, 010ba, 010bb, 011aa, 011ab, 011ba, 011bb, 012aa, 012ab, 012ba, 012bb, 020aa, 020ab, 020ba, 020bb, 021aa, 021ab, 021ba, 021bb, 022aa, 022ab, 022ba, 022bb, 100aa, 100ab, 100ba, 100bb, 101aa, 101ab, 101ba, 101bb, 102aa, 102ab, 102ba, 102bb, 110aa, 110ab, 110ba, 110bb, 111aa, 111ab, 111ba, 111bb, 112aa, 112ab, 112ba, 112bb, 120aa, 120ab, 120ba, 120bb, 121aa, 121ab, 121ba, 121bb, 122aa, 122ab, 122ba, 122bb, 200aa, 200ab, 200ba, 200bb, 201aa, 201ab, 201ba, 201bb, 202aa, 202ab, 202ba, 202bb, 210aa, 210ab, 210ba, 210bb, 211aa, 211ab, 211ba, 211bb, 212aa, 212ab, 212ba, 212bb, 220aa, 220ab, 220ba, 220bb, 221aa, 221ab, 221ba, 221bb, 222aa, 222ab, 222ba, 222bb.

[原题](dm-6-6.md#b35)

<a id="b2"></a>

<strong>6.</strong> These can be done using Algorithm 1 or Example 2. This will be explained in detail for part (a); the others are similar. In the last four parts of this exercise, the next permutation exchanges only the last two elements.

[原题](dm-6-6.md#b43)

<a id="b3"></a>

<strong>a)</strong> The last pair of integers a<sub>j</sub> and a<sub>j+1</sub> where a<sub>j</sub> &lt; a<sub>j+1</sub> is a<sub>2</sub> = 3 and a<sub>3</sub> = 4. The least integer to the right of 3 that is greater than 3 is 4. Hence 4 is placed in the second position. The integers 2 and 3 are then placed in order in the last two positions, giving the permutation 1423.

<a id="b4"></a>

<strong>b)</strong> 51234 <strong>c)</strong> 13254 <strong>d)</strong> 612354 <strong>e)</strong> 1623574 <strong>f)</strong> 23587461

<a id="b5"></a>

<strong>8.</strong> The first subset corresponds to the bit string 0000, namely the empty set. The next subset corresponds to the bit string 0001, namely the set {4}. The next bit string is 0010, corresponding to the set {3}, and then 0011, which corresponds to the set {3, 4}. We continue in this manner, giving the remaining sets: {2}, {2, 4}, {2, 3}, {2, 3, 4}, {1}, {1, 4}, {1, 3}, {1, 3, 4}, {1, 2}, {1, 2, 4}, {1, 2, 3}, {1, 2, 3, 4}.

[原题](dm-6-6.md#b51)

<a id="b6"></a>

<strong>10.</strong> Since the new permutation agrees with the old one in positions 1 to j − 1, and since the new permutation has a<sub>k</sub> in position j, whereas the old one had a<sub>j</sub>, with a<sub>k</sub> &gt; a<sub>j</sub>, the new permutation succeeds the old one in lexicographic order. Furthermore the new permutation is the first one (in lexicographic order) with a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>j−1</sub>, a<sub>k</sub> in positions 1 to j, and the old permutation was the last one with a<sub>1</sub>, a<sub>2</sub>, . . . , a<sub>j−1</sub>, a<sub>j</sub> in those positions. Since a<sub>k</sub> was picked to be the smallest number greater than a<sub>j</sub> among a<sub>j+1</sub>, a<sub>j+2</sub>, . . . , a<sub>n</sub>, there can be no permutation between these two.

[原题](dm-6-6.md#b53)

<a id="b7"></a>

<strong>12.</strong> One algorithm would combine Algorithm 3 and Algorithm 1. Using Algorithm 3, we generate all the r-combinations of the set with n elements. At each stage, after we have found each r-combination, we use Algorithm 1, with n = r (and a different collection to be permuted than {1, 2, . . . , n}), to generate all the permutations of the elements in this combination. See the solution to Exercise 13 for an example.

[原题](dm-6-6.md#b55)

<a id="b8"></a>

<strong>14. a)</strong> We find that a<sub>1</sub> = 1, a<sub>2</sub> = 1, a<sub>3</sub> = 2, a<sub>4</sub> = 2, and a<sub>5</sub> = 3. Therefore the number is 1 · 1! + 1 · 2! + 2 · 3! + 2 · 4! + 3 · 5! = 1 + 2 + 12 + 48 + 360 = 423.

[原题](dm-6-6.md#b60)

<a id="b9"></a>

<strong>b)</strong> Each a<sub>k</sub> = 0, so the number is 0.

<a id="b10"></a>

<strong>c)</strong> We find that a<sub>1</sub> = 1, a<sub>2</sub> = 2, a<sub>3</sub> = 3, a<sub>4</sub> = 4, and a<sub>5</sub> = 5. Therefore the number is 1 · 1! + 2 · 2! + 3 · 3! + 4 · 4! + 5 · 5! = 1 + 4 + 18 + 96 + 600 = 719 = 6! − 1, as expected, since this is the last permutation.

<a id="b11"></a>

<strong>16. a)</strong> We find the Cantor expansion of 3 to be 1 · 1! + 1 · 2!. Therefore we know that a<sub>4</sub> = 0, a<sub>3</sub> = 0, a<sub>2</sub> = 1, and a<sub>1</sub> = 1. Following the algorithm given in the solution to Exercise 15, we put 5 in position 5 − 0 = 5, put 4 in position 4 − 0 = 4, put 3 in position 3 − 1 = 2, and put 2 in the position that is 1 from the rightmost available position, namely position 1. Therefore the answer is 23145.

[原题](dm-6-6.md#b65)

<a id="b12"></a>

<strong>b)</strong> We find that 89 = 1 · 1! + 2 · 2! + 2 · 3! + 3 · 4!. Therefore we insert 5, 4, 3, and 2, in order, skipping 3, 2, 2, and 1 positions from the right among the available positions, obtaining 35421.

<a id="b13"></a>

<strong>c)</strong> We find that 111 = 1 · 1! + 1 · 2! + 2 · 3! + 4 · 4!. Therefore we insert 5, 4, 3, and 2, in order, skipping 4, 2, 1, and 1 positions from the right among the available positions, obtaining 52431.
