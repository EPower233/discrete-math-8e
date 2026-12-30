# 9.2 n-ary Relations and Their Applications

原版第 7–8 页 · [中文](../zh/dm-sup-9-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We have to find all the solutions to this equation, making sure to include all the permutations. The 4-tuples are (6, 1, 1, 1), (1, 6, 1, 1), (1, 1, 6, 1), (1, 1, 1, 6), (3, 2, 1, 1), (3, 1, 2, 1), (3, 1, 1, 2), (2, 3, 1, 1), (2, 1, 3, 1), (2, 1, 1, 3), (1, 3, 2, 1), (1, 3, 1, 2), (1, 2, 3, 1), (1, 2, 1, 3), (1, 1, 3, 2), and (1, 1, 2, 3).

[原题](dm-9-2.md#b109)

<a id="b1"></a>

<strong>4.</strong> Primary keys are the domains that have all different entries.

[原题](dm-9-2.md#b111)

<a id="b2"></a>

<strong>a)</strong> The only primary key is <em>Course</em>. <strong>b)</strong> The only primary key is <em>Course\_number</em>.

<a id="b3"></a>

<strong>c)</strong> The only primary key is <em>Course\_number</em>. <strong>d)</strong> The only primary key is <em>Departure\_time</em>.

<a id="b4"></a>

<strong>6.</strong> We see that the <em>Professor</em> field by itself is not a key, since there is more than one 5-tuple containing the same professor. We can make the identification of the tuple unique by including the course number as well, or by including the time as well. Thus either <em>Professor</em> –<em>Course\_number</em> or <em>Professor</em> –<em>Time</em> will work. Note, however, that either of these might not work if more data are added, since different departments can have the same course number, and a professor can be teaching two courses in the same room at the same time (e.g., a graduate course and the undergraduate version of that same course).

[原题](dm-9-2.md#b117)

<a id="b5"></a>

<strong>8. a)</strong> The ISBN is unique for each book, and it is probably the one and only primary key (and certainly the best one in any case).

[原题](dm-9-2.md#b122)

<a id="b6"></a>

<strong>b)</strong> This would work as long as there were not two books published the same year (date is usually given only as a year) with the same title. In practice, this could easily not happen.

<a id="b7"></a>

<strong>c)</strong> This would work as long as there were not two books with the same title and the same number of pages. In practice, this could possibly not happen, although it is perhaps less likely than in part (b).

<a id="b8"></a>

<strong>10.</strong> The selection operator picks out all the tuples that match the criteria. The 5-tuples in Table 7 that have A100 as their room are (Cruz, Zoology, 335, A100, 9: 00 A.M.), (Cruz, Zoology, 412, A100, 8: 00 A.M.), and (Farber, Psychology, 501, A100, 3: 00 P.M.).

[原题](dm-9-2.md#b130)

<a id="b9"></a>

<strong>12.</strong> The selection operator picks out all the tuples that match the criteria. There is only one 4-tuple in Table 12 that has a quantity of at least 50 and project number 2, namely (9191, 2, 80, 4).

[原题](dm-9-2.md#b132)

<a id="b10"></a>

<strong>14.</strong> We keep only the second, third, and fifth columns, obtaining (b, c, e).

[原题](dm-9-2.md#b134)

<a id="b11"></a>

<strong>16.</strong> The table uses columns 1, 2, and 4 of Table 8. We start by deleting columns 3 and 5 from Table 8. Since no rows are duplicates of earlier rows, this table is the answer.

[原题](dm-9-2.md#b136)

<a id="b12"></a>

| <em>Airline</em> | <em>Flight\_number</em> | <em>Destination</em> |
| --- | --- | --- |
| Nadir | 122 | Detroit |
| Acme | 221 | Denver |
| Acme | 122 | Anchorage |
| Acme | 323 | Honolulu |
| Nadir | 199 | Detroit |
| Acme | 222 | Denver |
| Nadir | 322 | Detroit |

<a id="b13"></a>

<strong>18.</strong> By definition, there are 5 + 8 − 3 = 10 components.

[原题](dm-9-2.md#b138)

<a id="b14"></a>

<strong>20.</strong> Both sides of this equation pick out the subset of R consisting of those n-tuples satisfying both conditions C<sub>1</sub> and C<sub>2</sub>. This follows immediately from the definitions of conjunction and the selection operator.

[原题](dm-9-2.md#b140)

<a id="b15"></a>

<strong>22.</strong> Both sides of this equation pick out the set of n-tuples that satisfy condition C, and furthermore are in R or S (or both, of course). This follows immediately from the definitions of union and the selection operator.

[原题](dm-9-2.md#b142)

<a id="b16"></a>

<strong>24.</strong> Both sides of this equation pick out the set of n-tuples that satisfy condition C, and are in R and are not in S. This follows immediately from the definitions of set difference and the selection operator.

[原题](dm-9-2.md#b144)

<a id="b17"></a>

<strong>26.</strong> Note that we lose information when we delete columns. Therefore we might have more in the second set than in the first, since it could be easier to be in the intersection in the second case. A simple example would be to let R = {(a, b)} and S = {(a, c)}, n = 2, m = 1, and i<sub>1</sub> = 1. Then R ∩ S = ∅, so P<sub>1</sub>(R ∩ S) = ∅. On the other hand, P<sub>1</sub>(R) = P<sub>1</sub>(S) = {(a)}, so P<sub>1</sub>(R) ∩ P<sub>1</sub>(S) = {(a)}.

[原题](dm-9-2.md#b146)

<a id="b18"></a>

<strong>28.</strong> This is similar to Example 13.

[原题](dm-9-2.md#b148)

<a id="b19"></a>

<strong>a)</strong> We apply the selection operator with the condition “1000 ≤ Part\_number ≤ 5000” to the 3-tuples given in Table 11, picking out those rows that have a part number in the indicated range. Then we choose the supplier field from those rows, and delete duplicates.

<a id="b20"></a>

<strong>b)</strong> Five of the 3-tuples in the joined database satisfy the condition, namely (23, 1092, 1), (23, 1101, 3), (31, 4975, 3), (31, 3477, 2), and (33, 1001, 1). The suppliers appearing here are 23, 31, 33.

<a id="b21"></a>

<strong>30.</strong> A primary key is a domain whose value determines the values of all the other domains. For this relation, this does not happen. The first domain is not a primary key, because, for example, the triples (1, 2, 3) and (1, 3, 5) are both in the relation (the terms form an arithmetic progression). Similarly, the triples (1, 3, 5) and (2, 3, 4) are both in the relation, so the second domain is not a key; and the triples (1, 3, 5) and (3, 4, 5) are both in the relation, so the third domain is not a key.

[原题](dm-9-2.md#b154)

<a id="b22"></a>

<strong>32.</strong> The primary key uniquely determines the n-tuple. Thus we can think of the n-tuple as a pair consisting of the primary key (in whichever field it lies) followed by the (n−1)-tuple consisting of the values from the other domains. The set of all such pairs is by definition the graph of the function from the subset of the domain of the primary key consisting of those values that appear, to the Cartesian product of the other n − 1 domains.

[原题](dm-9-2.md#b156)

<a id="b23"></a>

<strong>34. a)</strong> Neanderthal appears in five of the transactions, so the count is σ({Neanderthal}) = 5 and the support is support({Neanderthal}) = 5/8.

[原题](dm-9-2.md#b160)

<a id="b24"></a>

<strong>b)</strong> To achieve a threshold of 0.6 with 8 transactions, we are looking for itemsets that are found in at least 5 transactions. The individual key words that appear at least five times are evolution, Human, and Neanderthal. The count of {evolution, Human} is 3, the count of {evolution, Neanderthal} is 3, and the count of {Human, Neanderthal} is 5. So the itemsets with support at least 0.6 are {evolution}, {Human}, {Neanderthal}, and {Human, Neanderthal}.

<a id="b25"></a>

<strong>36.</strong> We count σ({human, DNA, Neanderthal}) = 3, σ({human, DNA}) = 3, and |T| = 8. So we have that support({human, DNA} → {Neanderthal}) = 3/8 and confidence({human, DNA} → {Neanderthal}) = 1.

[原题](dm-9-2.md#b164)

<a id="b26"></a>

<strong>38.</strong> The support in each case is σ(I ∪ J ∪ K)/|T|.

[原题](dm-9-2.md#b170)

<a id="b27"></a>

<strong>40.</strong> If an itemset I is a subset of a transaction, then every subset of I is also a subset of the transaction, by the transitivity of the subset relation. Therefore, the count of the subset is greater than or equal to the count of I. That is, if J ⊆ I, the σ(J) ≥ σ(I). Dividing by the number of transactions, we obtain $\frac{\sigma (J)}{|T|}\ge \frac{\sigma (I)}{|T|}$, which is to say that the support of I is less than or equal to the support of its subset J. Hence, if I is frequent, then so is every subset of I.

[原题](dm-9-2.md#b175)
