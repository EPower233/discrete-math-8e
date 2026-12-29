# 8.3 Divide-and-Conquer Algorithms and Recurrence Relations

原版第 14–17 页 · [中文](../zh/dm-sup-8-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> The recurrence relation here is f(n) = 2f(n/2) + 2, where f(1) = 0, since no comparisons are needed for a set with 1 element. Iterating, we find that f(2) = 2 · 0 + 2 = 2, f(4) = 2 · 2 + 2 = 6, f(8) = 2 · 6 + 2 = 14, f(16) = 2 · 14 + 2 = 30, f(32) = 2 · 30 + 2 = 62, f(64) = 2 · 62 + 2 = 126, and f(128) = 2 · 126 + 2 = 254.

[原题](dm-8-3.md#b106)

<a id="b1"></a>

<strong>4.</strong> In this algorithm we assume that a = (a<sub>2n−1</sub>a<sub>2n−2</sub> . . . a<sub>1</sub>a<sub>0</sub>)<sub>2</sub> and b = (b<sub>2n−1</sub>b<sub>2n−2</sub> . . . b<sub>1</sub>b<sub>0</sub>)<sub>2</sub>.

[原题](dm-8-3.md#b108)

<a id="b2"></a>

```
procedure fast multiply(a, b : nonnegative integers)
if a ≤ 1 and b ≤ 1 then return ab
else
    A₁ := ⌊a/2^{n}⌋
    A₀ := a − 2^{n}A₁
    B₁ := ⌊b/2^{n}⌋
    B₀ := b − 2^{n}B₁
    {we assume that these four numbers have length n; pad if necessary}
    x := fast multiply(A₁, B₁)
    answer := (x shifted left 2n places) + (x shifted left n places)
    x := fast multiply(A₀, B₀)
    answer := answer + x + (x shifted left n places)
    if A₁ ≥ A₀ then A₂ := A₁ − A₀ else A₂ := A₀ − A₁
    if B₀ ≥ B₁ then B₂ := B₀ − B₁ else B₂ := B₁ − B₀
    x := fast multiply(A₂, B₂) shifted left n places
    if (A₁ ≥ A₀ ∧ B₀ ≥ B₁) ∨ (A₁ < A₀ ∧ B₀ < B₁) then answer := answer + x
    else answer := answer − x
    return answer
```

<a id="b3"></a>

<strong>6.</strong> The recurrence relation is f(n) = 7f(n/2) + 15n<sup>2</sup>/4, with f(1) = 1. Thus we have, iterating, f(2) = 7·1 + 15· 2<sup>2</sup>/4 = 22, f(4) = 7·22 + 15·4<sup>2</sup>/4 = 214, f(8) = 7·214 + 15·8<sup>2</sup>/4 = 1738, f(16) = 7·1738 + 15·16<sup>2</sup>/4 = 13126, and f(32) = 7 · 13126 + 15 · 32<sup>2</sup>/4 = 95,722.

[原题](dm-8-3.md#b110)

<a id="b4"></a>

<strong>8. a)</strong>

$$
f(2) = 2 \cdot 5 + 3 = 13
$$

<strong>b)</strong>

$$
f(4) = 2 \cdot 13 + 3 = 29, f(8) = 2 \cdot 29 + 3 = 61
$$

[原题](dm-8-3.md#b115)

<a id="b5"></a>

<strong>c)</strong>

$$
f(16) = 2 \cdot 61 + 3 = 125, f(32) = 2 \cdot 125 + 3 = 253, f(64) = 2 \cdot 253 + 3 = 509
$$

<a id="b6"></a>

<strong>d)</strong>

$$
f(128) = 2 \cdot 509 + 3 = 1021, f(256) = 2 \cdot 1021 + 3 = 2045, f(512) = 2 \cdot 2045 + 3 = 4093, f(1024) = 2 \cdot 4093 + 3 = 8189
$$

<a id="b7"></a>

<strong>10.</strong> Since f increases one for each factor of 2 in n, it is clear that f(2<sup>k</sup>) = k + 1.

[原题](dm-8-3.md#b124)

<a id="b8"></a>

<strong>12.</strong> An exact formula comes from the proof of Theorem 1, namely $f(n)=[f(1)+c/(a-1)]n^{\log_b a}-c/(a-1)$, where a = 2, b = 3, and c = 4 in this exercise. Therefore the answer is $f(n)=5n^{\log_3 2}-4$.

[原题](dm-8-3.md#b126)

<a id="b9"></a>

<strong>14.</strong> If there is only one team, then no rounds are needed, so the base case is R(1) = 0. Since it takes one round to cut the number of teams in half, we have R(n) = 1 + R(n/2).

[原题](dm-8-3.md#b128)

<a id="b10"></a>

<strong>16.</strong> The solution of this recurrence relation for n = 2<sup>k</sup> is R(2<sup>k</sup>) = k, for the same reason as in Exercise 10.

[原题](dm-8-3.md#b130)

<a id="b11"></a>

<strong>18. a)</strong> Our recursive algorithm will take a sequence of 2n names (two different names provided by each of n voters) and determine whether the two top vote-getters occur on our list more than n/2 times each, and if so, who they are. We assume that our list has the votes of each voter adjacent (the first voter’s choices are in positions 1 and 2, the second voter’s choices are in positions 3 and 4, and so on). Note that it is possible for more than two candidates to receive more than n/2 votes; for example, three voters could have choices AB, AC, and BC, and then all three would qualify. However, there cannot be more than three candidates qualifying, since the sum of four numbers each larger than n/2 is larger than 2n, the total number of votes cast. If n = 1, then the two people on the list are both winners. For the recursive step, divide the list into two parts of even size—the first half and the second half—as equally as possible. As is pointed out in the hint in Exercise 17, no one could have gotten a majority (here that means more than n/2 votes) on the whole list without having a majority in one half or the other, since if a candidate got approval from less than or equal to half of the voters in each half, then he got approval from less than or equal to half of the voters in all (this is essentially just the distributive law). Apply the algorithm recursively to each half to come up with at most six names (three from each half). Then run through the entire list to count the number of occurrences of each of those names to decide which, if any, are the winners. This requires at most 12n additional comparisons for a list of length 2n. At the outermost stage of this recursion (i.e., when dealing with the entire list), we have to compare the actual numbers of votes each of the candidates in the running got, since only the top two can be declared winners (subject to the anomaly of three people tied, as illustrated above).

[原题](dm-8-3.md#b134)

<a id="b12"></a>

<strong>b)</strong> We apply the master theorem with a = 2, b = 2, c = 12, and d = 1. Since a = b<sup>d</sup>, we know that the number of comparisons is O(n<sup>d</sup> log n) = O(n log n).

<a id="b13"></a>

<strong>20. a)</strong> We compute a<sup>n</sup> <strong>mod</strong> m, when n is even, by first computing y := a<sup>n/2</sup> <strong>mod</strong> m recursively and then doing one modular multiplication, namely y · y. When n is odd, we first compute y := a<sup>(n−1)/2</sup> recursively and then do two multiplications, namely y · y · a. So if f(n) is the number of multiplications required, assuming the worst, then we have essentially f(n) = f(n/2) + 2.

[原题](dm-8-3.md#b139)

<a id="b14"></a>

<strong>b)</strong> By the master theorem, with a = 1, b = 2, c = 2, and d = 0, we see that f(n) is O(n<sup>0</sup> log n) = O(log n).

<a id="b15"></a>

<strong>22. a)</strong>

$$
f(16) = 2f(4) + 4 = 2(2f(2) + 2) + 4 = 2(2 \cdot 1 + 2) + 4 = 12
$$

[原题](dm-8-3.md#b144)

<a id="b16"></a>

<strong>b)</strong> Let m = log n, so that n = 2<sup>m</sup>. Also, let g(m) = f(2<sup>m</sup>). Then our recurrence becomes f(2<sup>m</sup>) = 2f(2<sup>m/2</sup>) + m, since $\sqrt {2^m}=(2^m)^{1/2}=2^{m/2}$. Rewriting this in terms of g we have g(m) = 2g(m/2) + m. Theorem 2 (with a = 2, b = 2, c = 1, and d = 1 now tells us that g(m) is O(m log m). Since m = log n, this says that our function is O(log n · log log n).

<a id="b17"></a>

<strong>24.</strong> To carry this down to its base level would require applying the algorithm three times, so we will show only the outermost step. The points are already sorted for us, and so we divide them into two groups, using x coordinate. The left side will have the first four points listed in it (they all have x coordinates less than 2.5), and the right side will have the rest, all of which have x coordinates greater than 2.5. Thus our vertical line will be taken to be x = 2.5. Now assume that we have already applied the algorithm recursively to find the minimum distance between two points on the left, and the minimum distance on the right. It turns out that $d_L=\sqrt 2$ and $d_R=\sqrt 5$, so $d=\sqrt 2$. This is achieved by the points (1, 3) and (2, 4). Thus we want to concentrate on the strip from $x=2.5-\sqrt 2\approx 1.1$ to $x=2.5+\sqrt 2\approx 3.9$ of width 2d. The only points in this strip are (2, 4), (2, 9), (3, 1), and (3, 5), Working from the bottom up, we compute distances from these points to points as much as $d=\sqrt 2\approx 1.4$ vertical units above them. According to the discussion in the text, there can never be more than seven such computations for each point in the strip. In this case there is in fact only one, namely $\overline{(2,4)(3,5)}$. This distance is again $\sqrt 2$, and it ties the minimum distance already obtained. So the minimum distance is $\sqrt 2$.

[原题](dm-8-3.md#b154)

<a id="b18"></a>

<strong>26.</strong> In our algorithm d contains the shortest distance and is the value returned by the algorithm. We assume a function <em>dist</em> that computes Euclidean distance given two points (a, b) and (c, d), namely $\sqrt {(a-c)^2+(b-d)^2}$. We also assume that some global preprocessing has been done to sort the points in nondecreasing order of x coordinates before calling this program, and to produce a separate list P of the points in nondecreasing order of y coordinates, but having an identification as to which points in the original list they are.

[原题](dm-8-3.md#b156)

<a id="b19"></a>

```
procedure closest((x₁, y₁),..., (x_{n}, y_{n}) : points in the plane)
if n = 2 then d := dist((x₁, y₁), (x₂, y₂))
else
    m := (x_{⌊n/2⌋} + x_{⌈n/2⌉})/2
    d_{L} := closest((x₁, y₁),..., (x_{⌊n/2⌋}, y_{⌊n/2⌋}))
    d_{R} := closest((x_{⌈n/2⌉}, y_{⌈n/2⌉}),..., (x_{n}, y_{n}))
    d := min(d_{L}, d_{R})
    form the sublist P^{′} of P consisting of those points whose x-coordinates are within d of m
    for each point (x, y) in P^{′}
        for each point (x^{′}, y^{′}) in P^{′} after (x, y) such that y^{′} − y < d
            if dist((x, y), (x^{′}, y^{′})) < d then d := dist((x, y), (x^{′}, y^{′}))
return d { d is the minimum distance between the points in the list}
```

<a id="b20"></a>

<strong>28. a)</strong> We follow the discussion given here. At each stage, we ask the question twice, “Is x in this part of the set?” if the two answers agree, then we know that they are truthful, and we proceed recursively on the half we then know contains the number. If the two answers disagree, then we ask the question a third time to determine the truth (the first person cannot lie twice, so the third answer is truthful). After we have detected the lie, we no longer need to ask each question twice, since all answers have to be truthful. If the lie occurs on our last query, however, then we have used a full 2 log n + 1 questions (the last 1 being the third question when the lie was detected).

[原题](dm-8-3.md#b158)

<a id="b21"></a>

<strong>b)</strong> Divide the set into four (nearly) equal-sized parts, A, B, C, and D. To determine which of the four subsets contains the first person’s number, ask these questions: “Is your number in A ∪ B?” and “Is your number in A ∪ C?” If the answers are both “yes,” then we can eliminate D, since we know that at least one of these answers was truthful and therefore the secret number is in A ∪ B ∪ C. By similar reasoning, if both answers are “no,” then we can eliminate A; if the answers are first “yes” and then “no,” then we can eliminate C; and if the answers are first “no” and then “yes,” then we can eliminate B. Therefore after two questions we have a problem of size about 3n/4 (exactly this when 4 | n).

<a id="b22"></a>

<strong>c)</strong> Since we reduce the problem to one problem of size 3n/4 at each stage, the number f(n) of questions satisfies f(n) = f(3n/4) + 2 when n is divisible by 4.

<a id="b23"></a>

<strong>d)</strong> Using iteration, we solve the recurrence relation in part (c). We have f(n) = 2 + f((3/4)n) = 2 + 2 + f((3/4)<sup>2</sup>n) = 2 + 2 + 2 + f((3/4)<sup>3</sup>n) = · · · = 2 + 2 + · · · + 2, where there are about log<sub>4/3</sub> n 2’s in the sum. Noting that log<sub>4/3</sub> n = log n/ log 4/3 ≈ 2.4 log n, we have that f(n) ≈ 4.8 log n.

<a id="b24"></a>

<strong>e)</strong> The naive way is better, with fewer than half the number of questions. Another way to see this is to observe that after four questions in the second method, the size of our set is down to 9/16 of its original size, but after only two questions in the first method, the size of the set is even smaller (1/2).

<a id="b25"></a>

<strong>30.</strong> The second term obviously dominates the first. Also, log<sub>b</sub> n is just a constant times log n. The statement now follows from the fact that f is increasing.

[原题](dm-8-3.md#b166)

<a id="b26"></a>

<strong>32.</strong> If a &lt; b<sup>d</sup>, then log<sub>b</sub> a &lt; d, so the first term dominates. The statement now follows from the fact that f is increasing.

[原题](dm-8-3.md#b168)

<a id="b27"></a>

<strong>34.</strong> From Exercise 31 (note that here a = 5, b = 4, c = 6, and d = 1) we have $f(n)=-24n+25n^{\log_4 5}$.

[原题](dm-8-3.md#b170)

<a id="b28"></a>

<strong>36.</strong> From Exercise 31 (note that here a = 8, b = 2, c = 1, and d = 2) we have f(n) = −n<sup>2</sup> + 2n<sup>log8</sup> = −n<sup>2</sup> + 2n<sup>3</sup>.

[原题](dm-8-3.md#b172)
