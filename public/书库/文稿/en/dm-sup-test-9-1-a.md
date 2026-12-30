# Chapter 9 · Test 1 Solutions

原版第 35 页 · [中文](../zh/dm-sup-test-9-1-a.md) · [目录](../目录.md)

[试卷](dm-sup-test-9-1-q.md#b0)

<a id="b0"></a>

<strong>1.</strong> The ordered pairs in this relation are (3, 1), (4, 1), and (4, 2).

[原题](dm-sup-test-9-1-q.md#b0)

<a id="b1"></a>

<strong>2.</strong> (a) R<sub>2</sub> is reflexive since it contains (1, 1), (2, 2), and (3, 3). The relations R<sub>1</sub>, R<sub>3</sub>, and R<sub>4</sub> are not reflexive since they do not contain all three of these ordered pairs.

[原题](dm-sup-test-9-1-q.md#b1)

<a id="b2"></a>

(b) R<sub>1</sub> and R<sub>3</sub> are symmetric since they contains (i, j) whenever they contain (j, i). To check this for R<sub>1</sub> requires only that we note that both (1, 3) and (3, 1) are in the relation and to check this for R<sub>3</sub> requires only that we note that both (1, 2) and (2, 1) are in the relation. R<sub>2</sub> and R<sub>4</sub> are not symmetric since each contains one of (3, 1) and (1, 3), but not the other.

<a id="b3"></a>

(c) R<sub>2</sub> and R<sub>4</sub> are antisymmetric since neither contains ordered pairs (i, j) and (j, i) where i ≠ j. To check this for R<sub>2</sub> requires only that we check that (1, 3) is not in R<sub>2</sub>, since (3, 1) is the only ordered pair in the relation with different first and second elements; to check this for R<sub>4</sub> requires only that we check that neither (3, 1) nor (3, 2) is in the relation. We see that R<sub>1</sub> is not antisymmetric since both (1, 3) and (3, 1) are in R<sub>1</sub>. We see that R<sub>3</sub> is not antisymmetric since both (1, 2) and (2, 1) are in R<sub>3</sub>.

<a id="b4"></a>

(d) R<sub>2</sub> and R<sub>4</sub> are transitive. This is easily verified since neither relation has pairs (a, b) and (b, c) with a ≠ b and b ≠ c. R<sub>1</sub> is not transitive since (3, 1) and (1, 3) belong to R<sub>1</sub> but (3, 3) is not in R<sub>1</sub>. R<sub>3</sub> is not transitive since (1, 2) and (2, 1) belong to R<sub>3</sub> but (1, 1) does not belong to R<sub>3</sub>.

<a id="b5"></a>

<strong>3.</strong> The reflexive closure is obtained by adding the pairs (1, 1), (2, 2), (3, 3), and (4, 4). The symmetric closure is obtained by adding the pairs (1, 3), (2, 1), (2, 4), (3, 2), and (4, 1).

[原题](dm-sup-test-9-1-q.md#b7)

<a id="b6"></a>

<strong>4.</strong> We add the pairs (1, 3), (2, 1), (3, 2), (3, 4), and (4, 3) at the first stage; these represent paths of length two. At the second stage we add (1, 1), (2, 2), (2, 4), (3, 3), (4, 1) and (4, 4). We conclude that the transitive closure contains all possible ordered pairs.

[原题](dm-sup-test-9-1-q.md#b8)

<a id="b7"></a>

<strong>5.</strong> (a) Let x be a bit string. Then (x, x) ∈ R since x has the same number of 0’s as itself. Hence R is reflexive. Now suppose that (x, y) ∈ R. Then x and y have the same number of 0’s. Consequently y and x have the same number of 0’s. It follows that (y, x) ∈ R. Next, suppose that (x, y) ∈ R and (y, z) ∈ R. Then x and y contain the same number of 0’s, and y and z contain the same number of 0’s. It follows that x and z contain the same number of 0’s. Hence (x, z) ∈ R. We conclude that R is transitive.

[原题](dm-sup-test-9-1-q.md#b9)

<a id="b8"></a>

(b) The equivalence class of 1 is the set of all bit strings that contain no 0’s; explicitly, \[1\]<sub>R</sub> = {λ, 1, 11, 111, 1111, . . .}. The equivalence class of 00 is the set of all bit strings that contain exactly two 0’s, that is \[00\]<sub>R</sub> = {00, 100, 010, 001, 1100, 1010, 1001, 0110, 0101, 0011, . . .}. The equivalence class of 101 is the set of all bit strings that contain exactly one 0, that is, \[101\]<sub>R</sub> = {0, 10, 01, 110, 101, 011, 1110, 1101, 1011, 0111, . . .}.

<a id="b9"></a>

<strong>6.</strong> (a) The subsets listed form a partition of {1, 2, 3, 4, 5, 6, 7} since they are pairwise disjoint nonempty sets and their union is this set.

[原题](dm-sup-test-9-1-q.md#b11)

<a id="b10"></a>

(b) These subsets are not pairwise disjoint so they do not form a partition.

<a id="b11"></a>

<strong>7.</strong> We see that set inclusion is reflexive since A ⊆ A whenever A is a subset of <strong>Z</strong>. Since A ⊆ B and B ⊆ A imply that A = B whenever A and B are subsets of <strong>Z</strong>, we see that set inclusion is antisymmetric. Now suppose that A ⊆ B and B ⊆ C where A, B, and C are subsets of <strong>Z</strong>. Then A ⊆ C, so set inclusion is transitive.

[原题](dm-sup-test-9-1-q.md#b13)

<a id="b12"></a>

<strong>8.</strong> The minimal elements are a and d. The maximal elements are h and g. There is no least element and there is no greatest element. If there were a least element then there would be exactly one minimal element, and if there were a greatest element then there would be exactly one maximal element.

[原题](dm-sup-test-9-1-q.md#b14)
