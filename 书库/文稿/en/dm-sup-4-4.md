# 4.4 Solving Congruences

原版第 15–20 页 · [中文](../zh/dm-sup-4-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We need to show that 13 · 937 ≡ 1 (mod 2436), or in other words, that 13 · 937 − 1 = 12180 is divisible by 2436. A calculator shows that it is, since 12180 = 2436 · 5.

[原题](dm-4-4.md#b148)

<a id="b1"></a>

<strong>4.</strong> We need a number that when multiplied by 2 gives a number congruent to 1 modulo 17. Since 18 ≡ 1 (mod 17) and 2 · 9 = 18, it follows that 9 is an inverse of 2 modulo 17.

[原题](dm-4-4.md#b150)

<a id="b2"></a>

<strong>6. a)</strong> The first step of the procedure in Example 1 yields 17 = 8 · 2 + 1, which means that 17 − 8 · 2 = 1, so −8 is an inverse. We can also report this as 9, because −8 ≡ 9 (mod 17).

[原题](dm-4-4.md#b156)

<a id="b3"></a>

<strong>b)</strong> We need to find s and t such that 34s + 89t = 1. Then s will be the desired inverse, since 34s ≡ 1 (mod 89) (i.e., 34s−1 = −89t is divisible by 89). To do so, we proceed as in Example 2. First we go through the Euclidean algorithm computation that gcd(34, 89) = 1:

<a id="b4"></a>

89 = 2 · 34 + 21<br>34 = 21 + 13<br>21 = 13 + 8<br>13 = 8 + 5<br>8 = 5 + 3<br>5 = 3 + 2<br>3 = 2 + 1

<a id="b5"></a>

Then we reverse our steps and write 1 as the desired linear combination:

<a id="b6"></a>

1 = 3 − 2<br>= 3 − (5 − 3) = 2 · 3 − 5<br>= 2 · (8 − 5) − 5 = 2 · 8 − 3 · 5<br>= 2 · 8 − 3 · (13 − 8) = 5 · 8 − 3 · 13<br>= 5 · (21 − 13) − 3 · 13 = 5 · 21 − 8 · 13<br>= 5 · 21 − 8 · (34 − 21) = 13 · 21 − 8 · 34<br>= 13 · (89 − 2 · 34) − 8 · 34 = 13 · 89 − 34 · 34

<a id="b7"></a>

Thus s = −34, so an inverse of 34 modulo 89 is −34, which can also be written as 55.

<a id="b8"></a>

<strong>c)</strong> We need to find s and t such that 144s + 233t = 1. Then clearly s will be the desired inverse, since 144s ≡ 1 (mod 233) (i.e., 144s − 1 = −233t is divisible by 233). To do so, we proceed as in Example 2. In fact, once we get to a certain point below, all the work was already done in part (b). First we go through the Euclidean algorithm computation that gcd(144, 233) = 1:

<a id="b9"></a>

233 = 144 + 89<br>144 = 89 + 55<br>89 = 55 + 34<br>55 = 34 + 21<br>34 = 21 + 13<br>21 = 13 + 8<br>13 = 8 + 5<br>8 = 5 + 3<br>5 = 3 + 2<br>3 = 2 + 1

<a id="b10"></a>

Then we reverse our steps and write 1 as the desired linear combination:

<a id="b11"></a>

1 = 3 − 2<br>= 3 − (5 − 3) = 2 · 3 − 5<br>= 2 · (8 − 5) − 5 = 2 · 8 − 3 · 5<br>= 2 · 8 − 3 · (13 − 8) = 5 · 8 − 3 · 13<br>= 5 · (21 − 13) − 3 · 13 = 5 · 21 − 8 · 13<br>= 5 · 21 − 8 · (34 − 21) = 13 · 21 − 8 · 34<br>= 13 · (55 − 34) − 8 · 34 = 13 · 55 − 21 · 34<br>= 13 · 55 − 21 · (89 − 55) = 34 · 55 − 21 · 89<br>= 34 · (144 − 89) − 21 · 89 = 34 · 144 − 55 · 89<br>= 34 · 144 − 55 · (233 − 144) = 89 · 144 − 55 · 233

<a id="b12"></a>

Thus s = 89, so an inverse of 144 modulo 233 is 89, since 144 · 89 = 12816 ≡ 1 (mod 233).

<a id="b13"></a>

<strong>d)</strong> The first step in the Euclidean algorithm calculation is 1001 = 5 · 200 + 1. Thus −5 · 200 + 1001 = 1, and −5 (or 996) is the desired inverse.

<a id="b14"></a>

<strong>8.</strong> If x is an inverse of a modulo m, then by definition ax − 1 = tm for some integer t. If a and m in this equation both have a common divisor greater than 1, then 1 must also have this same common divisor, since 1 = ax − tm. This is absurd, since the only positive divisor of 1 is 1. Therefore no such x exists.

[原题](dm-4-4.md#b162)

<a id="b15"></a>

<strong>10.</strong> We know from Exercise 6 that 9 is an inverse of 2 modulo 17. Therefore if we multiply both sides of this equation by 9 we will get x ≡ 9 · 7 (mod 17). Since 63 <strong>mod</strong> 17 = 12, the solutions are all integers congruent to 12 modulo 17, such as 12, 29, and −5. We can check, for example, that 2 · 12 = 24 ≡ 7 (mod 17). This answer can also be stated as all integers of the form 12 + 17k for k ∈ <strong>Z</strong>.

[原题](dm-4-4.md#b164)

<a id="b16"></a>

<strong>12.</strong> In each case we multiply both sides of the congruence by the inverse found in Exercise 6 and simplify. Our answers are not unique, of course—anything in the same congruence class works just as well.

[原题](dm-4-4.md#b169)

<a id="b17"></a>

<strong>a)</strong> We found that 55 is an inverse of 34 modulo 89, so x ≡ 77 · 55 = 4235 ≡ 52 (mod 89). Check: 34 · 52 = 1768 ≡ 77 (mod 89).

<a id="b18"></a>

<strong>b)</strong> We found that 89 is an inverse of 144 modulo 233, so x ≡ 4 · 89 = 356 ≡ 123 (mod 233). Check: 144 · 123 = 17712 ≡ 4 (mod 233).

<a id="b19"></a>

<strong>c)</strong> We found that −5 is an inverse of 200 modulo 1001, so x ≡ 13 · (−5) = −65 ≡ 936 (mod 1001). (We could also leave the answer as −65.) Check: 200 · 936 = 187200 ≡ 13 (mod 1001).

<a id="b20"></a>

<strong>14.</strong> Adding 12 to both sides of the congruence yields 12x<sup>2</sup> + 25x + 12 ≡ 0 (mod 11). (We chose something to add that would make the left-hand side easily factorable and the right-hand side equal to 0.) This is equivalent to (3x + 4)(4x + 3) ≡ 0 (mod 11). Because there are no non-zero divisors of 0 modulo 11, this congruence is true if and only if either 3x + 4 ≡ 0 (mod 11) or 4x + 3 ≡ 0 (mod 11). (This would have been more complicated modulo a non-prime modulus, because there would be nonzero divisors of 0.) We solve these linear congruences by inspection (guess and check) or using the Euclidean algorithm to find inverses of 3 and 4 (or using computer algebra software), to yield x = 6 or x = 2. In fact, typing “`msolve(12^2+25x=10,11)`” into <em>Maple</em> produces this solution set.

[原题](dm-4-4.md#b174)

<a id="b21"></a>

<strong>16. a)</strong> We can find inverses using the technique shown in Example 2. With a little work (or trial and error, which is actually faster in this case), we find that 2 · 6 ≡ 1 (mod 11), 3 · 4 ≡ 1 (mod 11), 5 · 9 ≡ 1 (mod 11), and 7 · 8 ≡ 1 (mod 11). Actually, the problem does not ask us to show these pairs explicitly, only to show that they exist. The general argument given in Exercise 18 shows this.

[原题](dm-4-4.md#b176)

<a id="b22"></a>

<strong>b)</strong> In this specific case we can compute 10! = 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 9 · 10 = 1 · (2 · 6) · (3 · 4) · (5 · 9) · (7 · 8) · 10 ≡ 1 · 1 · 1 · 1 · 10 = 10 ≡ −1 (mod 11). Alternatively, we can use the proof in Exercise 18.

<a id="b23"></a>

<strong>18. a)</strong> Every positive integer less than p has an inverse modulo p, and by Exercise 7 this inverse is unique among positive integers less than p. This follows from Theorem 1, since every number less than p must be relatively prime to p (because p is prime it has no smaller divisors). We can group each positive integer less than p with its inverse. The only issue is whether some numbers are their own inverses, in which case this grouping does not produce pairs. By Exercise 17 only 1 and −1 (which is the same as p − 1 modulo p) are their own inverses. Therefore all the other positive integers less than p can be grouped into pairs consisting of inverses of each other, and there are clearly (p − 1 − 2)/2 = (p − 3)/2 such pairs.

[原题](dm-4-4.md#b179)

<a id="b24"></a>

<strong>b)</strong> When we compute (p − 1)!, we can write the product by grouping the pairs of inverses modulo p. Each such pair produces the product 1 modulo p, so modulo p the entire product is the same as the product of the only unpaired elements, namely 1·(p−1) = p−1. Since this equals −1 modulo p, our proof is complete.

<a id="b25"></a>

<strong>c)</strong> By the contrapositive of what we have just proved, we can conclude that if (n − 1)! ≢ −1 (mod n) then n is not prime.

<a id="b26"></a>

<strong>20.</strong> Since 3, 4, and 5 are pairwise relatively prime, we can use the Chinese remainder theorem. The answer will be unique modulo 3 · 4 · 5 = 60. Using the notation in the text, we have a<sub>1</sub> = 2, m<sub>1</sub> = 3, a<sub>2</sub> = 1, m<sub>2</sub> = 4, a<sub>3</sub> = 3, m<sub>3</sub> = 5, m = 60, M<sub>1</sub> = 60/3 = 20, M<sub>2</sub> = 60/4 = 15, M<sub>3</sub> = 60/5 = 12. Then we need to find inverses y<sub>i</sub> of M<sub>i</sub> modulo m<sub>i</sub> for i = 1, 2, 3. This can be done by inspection (trial and error), since the moduli here are so small, or systematically using the Euclidean algorithm (as in Example 2); we find that y<sub>1</sub> = 2, y<sub>2</sub> = 3, and y<sub>3</sub> = 3. Thus our solution is x = 2 · 20 · 2 + 1 · 15 · 3 + 3 · 12 · 3 = 233 ≡ 53 (mod 60). So the solutions are all integers of the form 53 + 60k, where k is an integer.

[原题](dm-4-4.md#b188)

<a id="b27"></a>

<strong>22.</strong> By definition, the first congruence can be written as x = 6t + 3 where t is an integer. Substituting this expression for x into the second congruence tells us that 6t + 3 ≡ 4 (mod 7), which can easily be solved to show that t ≡ 6 (mod 7). From this we can write t = 7u + 6 for some integer u. Thus x = 6t + 3 = 6(7u + 6) + 3 = 42u + 39. Thus our answer is all numbers congruent to 39 modulo 42. We check our answer by confirming that 39 ≡ 3 (mod 6) and 39 ≡ 4 (mod 7).

[原题](dm-4-4.md#b190)

<a id="b28"></a>

<strong>24.</strong> By definition, the first congruence can be written as x = 2t + 1 where t is an integer. Substituting this expression for x into the second congruence tells us that 2t + 1 ≡ 2 (mod 3), which can easily be solved to show that t ≡ 2 (mod 3). From this we can write t = 3u + 2 for some integer u. Thus x = 2t + 1 = 2(3u + 2) + 1 = 6u + 5. Next we have 6u + 5 ≡ 3 (mod 5), which we solve to get u ≡ 3 (mod 5), so u = 5v + 3. Thus x = 6(5v + 3) + 5 = 30v + 23. For the last congruence we have 30v + 23 ≡ 4 (mod 11); solving this is a little harder but trial and error or the applying the methods of Example 2 and Example 3 shows that v ≡ 10 (mod 11). Therefore x = 30(11w + 10) + 23 = 330w + 323. So our solution is all integers congruent to 323 modulo 330. We check our answer by confirming that 323 ≡ 1 (mod 2), 323 ≡ 2 (mod 3), 323 ≡ 3 (mod 5), and 323 ≡ 4 (mod 11).

[原题](dm-4-4.md#b192)

<a id="b29"></a>

<strong>26.</strong> We cannot apply the Chinese remainder theorem directly, since the moduli are not pairwise relatively prime. However, we can, using the Chinese remainder theorem, translate these congruences into a set of congruences that together are equivalent to the given congruence. Since we want x ≡ 5 (mod 6), we must have x ≡ 5 ≡ 1 (mod 2) and x ≡ 5 ≡ 2 (mod 3). Similarly, from the second congruence we must have x ≡ 1 (mod 2) and x ≡ 3 (mod 5); and from the third congruence we must have x ≡ 2 (mod 3) and x ≡ 3 (mod 5). Since these six statements are consistent, we see that our system is equivalent to the system x ≡ 1 (mod 2), x ≡ 2 (mod 3), x ≡ 3 (mod 5). These can be solved using the Chinese remainder theorem (see Example 5) to yield x ≡ 23 (mod 30). Therefore the solutions are all integers of the form 23 + 30k, where k is an integer.

[原题](dm-4-4.md#b194)

<a id="b30"></a>

<strong>28.</strong> This is just a restatement of the Chinese remainder theorem. Given any such a we can certainly compute a <strong>mod</strong> m<sub>1</sub>, a <strong>mod</strong> m<sub>2</sub>, . . . , a <strong>mod</strong> m<sub>n</sub> to represent it. The Chinese remainder theorem says that there is only one nonnegative integer less than m yielding each n-tuple, so the representation is unique.

[原题](dm-4-4.md#b196)

<a id="b31"></a>

<strong>30.</strong> We follow the hint and suppose that there are two solutions to the set of congruences. Thus suppose that x ≡ a<sub>i</sub> (mod m<sub>i</sub>) and y ≡ a<sub>i</sub> (mod m<sub>i</sub>) for each i. We want to show that these solutions are the same modulo m; this will guarantee that there is only one nonnegative solution less than m. The assumption certainly implies that x ≡ y (mod m<sub>i</sub>) for each i. But then Exercise 29 tells us that x ≡ y (mod m), as desired.

[原题](dm-4-4.md#b198)

<a id="b32"></a>

<strong>32.</strong> We are asked to solve x ≡ 0 (mod 5) and x ≡ 1 (mod 3). We know from the Chinese remainder theorem that there is a unique answer modulo 15. It is probably quickest just to look for it by dividing each multiple of 5 by 3, and we see immediately that x = 10 satisfies the condition. Thus the solutions are all integers congruent to 10 modulo 15. If the numbers involved were larger, then we could use the technique implicit in the proof of Theorem 2 (see Exercise 53).

[原题](dm-4-4.md#b200)

<a id="b33"></a>

<strong>34.</strong> Fermat’s little theorem tells us that 23<sup>40</sup> ≡ 1 (mod 41). Therefore

[原题](dm-4-4.md#b202)

<a id="b34"></a>

$$
23^{1002}=(23^{40})^{25}\cdot23^2\equiv1^{25}\cdot529=529\equiv37\pmod{41}.
$$

<a id="b35"></a>

<strong>36.</strong> By Exercise 35, an inverse of 5 modulo 41 is 5<sup>39</sup>. We can stop there, but presumably we’d like a simpler answer. This could be calculated using modular exponentiation (or, from a practical point of view, with computer algebra software). The simplest form of this is 33, and it is easy to check that 5 · 33 = 165 ≡ 1 (mod 41).

[原题](dm-4-4.md#b204)

<a id="b36"></a>

<strong>38. a)</strong> By Fermat’s little theorem we know that 3<sup>4</sup> ≡ 1 (mod 5); therefore 3<sup>300</sup> = (3<sup>4</sup>)<sup>75</sup> ≡ 1<sup>75</sup> ≡ 1 (mod 5), and so 3<sup>302</sup> = 3<sup>2</sup> · 3<sup>300</sup> ≡ 9 · 1 = 9 (mod 5), so 3<sup>302</sup> <strong>mod</strong> 5 = 4. Similarly, 3<sup>6</sup> ≡ 1 (mod 7); therefore 3<sup>300</sup> = (3<sup>6</sup>)<sup>50</sup> ≡ 1 (mod 5), and so 3<sup>302</sup> = 3<sup>2</sup> · 3<sup>300</sup> ≡ 9 (mod 7), so 3<sup>302</sup> <strong>mod</strong> 7 = 2. Finally, 3<sup>10</sup> ≡ 1 (mod 11); therefore 3<sup>300</sup> = (3<sup>10</sup>)<sup>30</sup> ≡ 1 (mod 11), and so 3<sup>302</sup> = 3<sup>2</sup> · 3<sup>300</sup> ≡ 9 (mod 11), so 3<sup>302</sup> <strong>mod</strong> 11 = 9.

[原题](dm-4-4.md#b208)

<a id="b37"></a>

<strong>b)</strong> Since 3<sup>302</sup> is congruent to 9 modulo 5, 7, and 11, it is also congruent to 9 modulo 385. (This was a particularly trivial application of the Chinese remainder theorem.)

<a id="b38"></a>

<strong>40.</strong> Note that the prime factorization of 42 is 2·3·7. So it suffices to show that 2 | n<sup>7</sup>−n, 3 | n<sup>7</sup>−n, and 7 | n<sup>7</sup>−n. The first is trivial (n<sup>7</sup> − n is either “odd minus odd” or“even minus even,” both of which are even), and each of the other two follows immediately from Fermat’s little theorem, because n<sup>7</sup>−n ≡ (n<sup>2</sup>)<sup>3</sup>·n−n ≡ 1·n−n = 0 (mod 3) and n<sup>7</sup> − n ≡ n − n = 0 (mod 7).

[原题](dm-4-4.md#b212)

<a id="b39"></a>

<strong>42.</strong> To decide whether 2<sup>13</sup> −1 = 8191 is prime, we need only look for a prime factor not exceeding $\sqrt {8191}\approx 90.5$. By Exercise 41 every such prime divisor must be of the form 26k + 1. The only candidates are therefore 53 and 79. We easily check that neither is a divisor, and so we conclude that 8191 is prime.

[原题](dm-4-4.md#b214)

<a id="b40"></a>

We can take the same approach for 2<sup>23</sup> − 1 = 8,388,607, but we might worry that there will be far too many potential divisors to test, since we must go as far as 2896. By Exercise 41 every prime divisor of 2<sup>23</sup> −1 must be of the form 46k + 1. The first candidate divisor is therefore 47. Luckily 47 | 8,388,607, so we conclude that this Mersenne number is not prime.

<a id="b41"></a>

<strong>44.</strong> Let <img src="../../assets/dm-sup/08-019-001.svg" alt="Formula" width="180" style="width: 10.5627em; height: auto; vertical-align: -0.208em; max-width: 100%;">, for k = 0, 1, 2, . . . , s. Because n is prime and n ∤ b, Fermat’s little theorem tells us that x<sub>0</sub> = b<sup>n−1</sup> ≡ 1 (mod n). By Exercise 17, because <img src="../../assets/dm-sup/08-019-003.svg" alt="Formula" width="269" style="width: 15.7942em; height: auto; vertical-align: -0.301em; --legible: 11.214em; max-width: 100%;">, either x<sub>1</sub> ≡ −1 (mod n) or x<sub>1</sub> ≡ 1 (mod n). If x<sub>1</sub> ≡ 1 (mod n), because <img src="../../assets/dm-sup/08-019-004.svg" alt="Formula" width="162" style="width: 9.5585em; height: auto; vertical-align: -0.301em; max-width: 100%;">, either x<sub>2</sub> ≡ −1 (mod n) or x<sub>2</sub> ≡ 1 (mod n). In general, if we have found that x<sub>0</sub> ≡ x<sub>1</sub> ≡ x<sub>2</sub> ≡ · · · ≡ x<sub>k</sub> ≡ 1 (mod n), with k &lt; s, then, because <img src="../../assets/dm-sup/08-019-005.svg" alt="Formula" width="181" style="width: 10.6277em; height: auto; vertical-align: -0.417em; max-width: 100%;">, we know that either x<sub>k+1</sub> ≡ −1 (mod n) or x<sub>k+1</sub> ≡ 1 (mod n). Continuing this procedure for k = 1, 2, . . . , s, we find that either x<sub>s</sub> = b<sup>t</sup> ≡ 1 (mod n), or x<sub>k</sub> ≡ −1 (mod n) for some integer k with 0 ≤ k ≤ s. Hence, n passes Miller’s test for the base b.

[原题](dm-4-4.md#b217)

<a id="b42"></a>

<strong>46.</strong> This follows from Exercise 49, taking m = 1. Alternatively, we can argue directly as follows. Factor 1729 = 7 · 13 · 19. We must show that this number meets the definition of Carmichael number, namely that b<sup>1728</sup> ≡ 1 (mod 1729) for all b relatively prime to 1729. Note that if gcd(b, 1729) = 1, then gcd(b, 7) = gcd(b, 13) = gcd(b, 19) = 1. Using Fermat’s little theorem we find that b<sup>6</sup> ≡ 1 (mod 7), b<sup>12</sup> ≡ 1 (mod 13), and b<sup>18</sup> ≡ 1 (mod 19). It follows that b<sup>1728</sup> = (b<sup>6</sup>)<sup>288</sup> ≡ 1 (mod 7), b<sup>1728</sup> = (b<sup>12</sup>)<sup>144</sup> ≡ 1 (mod 13), and b<sup>1728</sup> = (b<sup>18</sup>)<sup>96</sup> ≡ 1 (mod 19). By Exercise 29 (or the Chinese remainder theorem) it follows that b<sup>1728</sup> ≡ 1 (mod 1729), as desired.

[原题](dm-4-4.md#b219)

<a id="b43"></a>

<strong>48.</strong> Let b be a positive integer with gcd(b, n) = 1. The gcd(b, p<sub>j</sub>) = 1 for j = 1, 2, . . . , k, and hence, by Fermat’s little theorem, <img src="../../assets/dm-sup/08-019-006.svg" alt="Formula" width="148" style="width: 8.7286em; height: auto; vertical-align: -0.343em; max-width: 100%;"> for j = 1, 2, . . . , k. Because p<sub>j</sub> − 1 | n − 1, there are integers t<sub>j</sub> with t<sub>j</sub>(p<sub>j</sub> − 1) = n − 1. Hence for each j we know that <img src="../../assets/dm-sup/08-019-007.svg" alt="Formula" width="326" style="width: 19.1967em; height: auto; vertical-align: -0.343em; --legible: 13.630em; max-width: 100%;">. Therefore b<sup>n−1</sup> ≡ 1 (mod n), as desired.

[原题](dm-4-4.md#b221)

<a id="b44"></a>

<strong>50.</strong> We could use the technique shown in the proof of Theorem 2 to solve each part, or use the approach in our solution to Exercise 32, but since there are so many to do here, it is simpler just to write out all the representations of 0 through 27 and find those given in each part. This task is easily done, since the pattern is clear:

[原题](dm-4-4.md#b224)

<a id="b45"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 0 = (0, 0) | 7 = (3, 0) | 14 = (2, 0) | 21 = (1, 0) |
| 1 = (1, 1) | 8 = (0, 1) | 15 = (3, 1) | 22 = (2, 1) |
| 2 = (2, 2) | 9 = (1, 2) | 16 = (0, 2) | 23 = (3, 2) |
| 3 = (3, 3) | 10 = (2, 3) | 17 = (1, 3) | 24 = (0, 3) |
| 4 = (0, 4) | 11 = (3, 4) | 18 = (2, 4) | 25 = (1, 4) |
| 5 = (1, 5) | 12 = (0, 5) | 19 = (3, 5) | 26 = (2, 5) |
| 6 = (2, 6) | 13 = (1, 6) | 20 = (0, 6) | 27 = (3, 6) |

<a id="b46"></a>

Now we can read off the answers.

<a id="b47"></a>

<strong>a)</strong> 0 <strong>b)</strong> 21 <strong>c)</strong> 1 <strong>d)</strong> 22 <strong>e)</strong> 2 <strong>f)</strong> 24 <strong>g)</strong> 14 <strong>h)</strong> 19 <strong>i)</strong> 27

<a id="b48"></a>

<strong>52.</strong> To add 4 and 7 we first find that 4 is represented by (1, 4) and that 7 is represented by (1, 2). Adding coordinate-wise, we see that the sum is represented by (1 + 1, 4 + 2) = (2, 6) = (2, 1); we are working modulo 5 in the second coordinate. Then we find (2, 1) in the table and see that it represents 11. Therefore we conclude that 4 + 7 = 11. Note that we can only compute answers less than 3 · 5 = 15 using this method.

[原题](dm-4-4.md#b235)

<a id="b49"></a>

<strong>54.</strong> We calculate 2<sup>i</sup> <strong>mod</strong> 19 for i = 1, 2, . . . , 18 and see that we get 18 different values. The values are 2, 4, 8, 16, 13, 7, 14, 9, 18, 17, 15, 11, 3, 6, 12, 5, 10, 1.

[原题](dm-4-4.md#b237)

<a id="b50"></a>

<strong>56.</strong> The proof is the same as the proof for the corresponding identity for the real numbers. To show that log<sub>r</sub>(ab) ≡ log<sub>r</sub> a + log<sub>r</sub> b (mod p − 1), it suffices (by definition) to show that <img src="../../assets/dm-sup/08-019-009.svg" alt="Formula" width="234" style="width: 13.7436em; height: auto; vertical-align: -0.3em; max-width: 100%;">. But <img src="../../assets/dm-sup/08-019-010.svg" alt="Formula" width="354" style="width: 20.8199em; height: auto; vertical-align: -0.3em; --legible: 14.782em; max-width: 100%;">.

[原题](dm-4-4.md#b239)

<a id="b51"></a>

<strong>58.</strong> We square the first five positive integers and reduce modulo 11, obtaining 1, 4, 9, 5, 3. The squares of the next five are necessarily the same set of numbers modulo 11, since (−x)<sup>2</sup> = x<sup>2</sup>, so we are done. Therefore the quadratic residues modulo 11 are all integers congruent to 1, 3, 4, 5, or 9 modulo 11.

[原题](dm-4-4.md#b242)

<a id="b52"></a>

<strong>60.</strong> Consider the list x<sup>2</sup> <strong>mod</strong> p as x runs from 1 to p − 1 inclusive. This gives us p − 1 numbers between 1 and p − 1 inclusive. By Exercise 59 every a that appears in this list appears exactly twice. Therefore exactly half of the p − 1 numbers must appear in the list (i.e., be quadratic residues).

[原题](dm-4-4.md#b244)

<a id="b53"></a>

<strong>62.</strong> First assume that $\bigl(\frac ap\bigr)=1$. Then the congruence x<sup>2</sup> ≡ a (mod p) has a solution, say x = s. By Fermat’s little theorem a<sup>(p−1)/2</sup> = (s<sup>2</sup>)<sup>(p−1)/2</sup> = s<sup>p−1</sup> ≡ 1 (mod p), as desired. Next consider the case $\bigl(\frac ap\bigr)=-1$. Then the congruence x<sup>2</sup> ≡ a (mod p) has no solution. Let i be an integer between 1 and p−1, inclusive. By Theorem 1, i has an inverse i<sup>′</sup> modulo p, and therefore there is an integer j, namely i<sup>′</sup>a, such that ij ≡ a (mod p). Furthermore, since the congruence x<sup>2</sup> ≡ a (mod p) has no solution, j ≠ i. Thus we can group the integers from 1 to p − 1 into (p − 1)/2 pairs each with the product a. Multiplying these pairs together, we find that (p − 1)! ≡ a<sup>(p−1)/2</sup> (mod p). But now Wilson’s theorem (see Exercise 18) tells us that this latter value is −1, again as desired.

[原题](dm-4-4.md#b249)

<a id="b54"></a>

<strong>64.</strong> If p ≡ 1 (mod 4), then (p−1)/2 is even, so the right-hand side of the equivalence in Exercise 62 with a = −1 is +1, that is, −1 is a quadratic residue. Conversely, if p ≡ 3 (mod 4), then (p−1)/2 is odd, so the right-hand side of the equivalence in Exercise 62 with a = −1 is −1, that is, −1 is not a quadratic residue.

[原题](dm-4-4.md#b254)

<a id="b55"></a>

<strong>66.</strong> We follow the hint. Working modulo 3, we want to solve x<sup>2</sup> ≡ 16 ≡ 1. It is easy to see that there are exactly two solutions modulo 3, namely x = 1 and x = 2. Similarly we find the solutions x = 1 and x = 4 to x<sup>2</sup> ≡ 16 ≡ 1 (mod 5); and the solutions x = 3 and x = 4 to x<sup>2</sup> ≡ 16 ≡ 2 (mod 7). Therefore we want to find values of x modulo 3 · 5 · 7 = 105 such that x ≡ 1 or 2 (mod 3), x ≡ 1 or 4 (mod 5) and x ≡ 3 or 4 (mod 7). We can do this by applying the Chinese remainder theorem (as in Example 5) eight times, for the eight combinations of these values. For example, to solve x ≡ 1 (mod 3), x ≡ 1 (mod 5), and x ≡ 3 (mod 7), we find that m = 105, M<sub>1</sub> = 35, M<sub>2</sub> = 21, M<sub>3</sub> = 15, y<sub>1</sub> = 2, y<sub>2</sub> = 1, y<sub>3</sub> = 1, so x ≡ 1 · 35 · 2 + 1 · 21 · 1 + 3 · 15 · 1 = 136 ≡ 31 (mod 105). Doing the similar calculation with the other seven possibilities yields the other solutions modulo 105: x = 4, x = 11, x = 46, x = 59, x = 74, x = 94 and x = 101.

[原题](dm-4-4.md#b256)
