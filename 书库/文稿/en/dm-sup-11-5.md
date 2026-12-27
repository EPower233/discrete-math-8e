# 11.5 Minimum Spanning Trees

原版第 18–20 页 · [中文](../zh/dm-sup-11-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We start with the minimum weight edge {a, b}. The least weight edge incident to the tree constructed so far is edge {a, e}, with weight 2, so we add it to the tree. Next we add edge {d, e}, and then edge {c, d}. This completes the tree, whose total weight is 6.

[原题](dm-11-5.md#b49)

<a id="b1"></a>

<strong>4.</strong> The edges are added in the order {a, b}, {a, e}, {a, d}, {c, d}, {d, h}, {a, m}, {d, p}, {e, f}, {e, i}, {g, h}, {l, p}, {m, n}, {n, o}, {f, j}, and {k, l}, for a total weight of 28.

[原题](dm-11-5.md#b53)

<a id="b2"></a>

<strong>6.</strong> With Kruskal’s algorithm, we add at each step the shortest edge that will not complete a simple circuit. Thus we pick edge {a, b} first, and then edge {c, d} (alphabetical order breaks ties), followed by {a, e} and {d, e}.The total weight is 6.

[原题](dm-11-5.md#b56)

<a id="b3"></a>

<strong>8.</strong> The edges are added in the order {a, b}, {a, e}, {c, d}, {d, h}, {a, d}, {a, m}, {d, p}, {e, f}, {e, i}, {g, h}, {l, p}, {m, n}, {n, o}, {f, j}, and {k, l}, for a total weight of 28.

[原题](dm-11-5.md#b58)

<a id="b4"></a>

<strong>10.</strong> One way to do this is simply to apply the algorithm of choice to each component. In practice it is not clear what that means, since we would have to determine the components first. More to the point, we can implement the procedures as follows. For Prim’s algorithm, start with the first vertex and repeatedly add to the tree the shortest edge adjacent to it that does not complete a simple circuit. When no such edges remain, we find a vertex that is not yet in the spanning forest and grow a new tree from this vertex. We repeat this process until no new vertices remain. Kruskal’s algorithm is even simpler to implement. We keep choosing the shortest edge that does not complete a simple circuit, until no such edges remain. The result is a spanning forest of minimum weight.

[原题](dm-11-5.md#b60)

<a id="b5"></a>

<strong>12.</strong> If we simply replace the word “smallest” with the word “largest” (and replace the word “minimum” in the comment with the word “maximum”) in Algorithm 2, then the resulting algorithm will find a maximum spanning tree.

[原题](dm-11-5.md#b63)

<a id="b6"></a>

<strong>14.</strong> The answer is unique. It uses edges {d, h}, {d, e}, {b, f}, {d, g}, {a, b}, {b, e}, {b, c}, and {f, i}.

[原题](dm-11-5.md#b65)

<a id="b7"></a>

<strong>16.</strong> We follow the procedure outlined in the solution to Exercise 17. Recall that the minimum spanning tree uses the edges Atlanta–Chicago, Atlanta–New York, Denver–San Francisco, and Chicago–San Francisco. First we delete the edge from Atlanta to Chicago. The minimum spanning tree for the remaining graph has cost $3900. Next we delete the edge from Atlanta to New York (and put the previously deleted edge back). The minimum spanning tree now has cost $3800. Next we look at the graph with the edge from Denver to San Francisco deleted. The minimum spanning tree has cost $4000. Finally we look at the graph with the edge from Chicago to San Francisco deleted. The minimum spanning tree has cost $3700. This last tree is our answer, then; it consists of the links Atlanta–Chicago, Atlanta–New York, Denver–San Francisco, and Chicago–Denver.

[原题](dm-11-5.md#b67)

<a id="b8"></a>

<strong>18.</strong> Suppose that an edge e with smallest weight is not included in some minimum spanning tree; in other words, suppose that the minimum spanning tree T contains only edges with weights larger than that of e. If we add e to T, then we will obtain a graph with exactly one simple circuit, which contains e. We can then delete some other edge in this circuit, resulting in a spanning tree with weight strictly less than that of T (since all the other edges have larger weight than e has). This is a contradiction to the fact that T is a minimum spanning tree. Therefore an edge with smallest weight must be included in T.

[原题](dm-11-5.md#b69)

<a id="b9"></a>

<strong>20.</strong> We start with the New York to Denver link and then form a spanning tree by successively adding the cheapest edges that do not form a simple circuit. In fact the three cheapest edges will do: Atlanta–Chicago, Atlanta– New York, and Denver–San Francisco. This gives a cost of $4000.

[原题](dm-11-5.md#b71)

<a id="b10"></a>

<strong>22.</strong> The algorithm is the same as Kruskal’s, except that instead of starting with the empty tree, we start with the given set of edges. (If there is already a simple circuit among these edges, then there is no solution.)

[原题](dm-11-5.md#b73)

<a id="b11"></a>

<strong>24.</strong> We prove this by contradiction. Suppose that there is a simple circuit formed after the addition of edges at some stage in the algorithm. The circuit will contain some edges that were added at that stage and perhaps some edges that were already present. Let e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>r</sub> be the edges that are new, in the order they are traversed in the circuit. Thus the circuit can be thought of as the sequence e<sub>1</sub>, T<sub>1</sub>, e<sub>2</sub>, T<sub>2</sub>, . . . , e<sub>r</sub> , T<sub>r</sub> , e<sub>1</sub>, where each T<sub>i</sub> is a tree that existed before the addition of new edges. Each edge in this sequence was the edge picked by the tree containing one of its two endpoints, so since there are the same number of trees as there are edges in this sequence, each tree must have picked a different edge. However, let e be the shortest edge (after tie-breaking) among {e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>r</sub>}. Then the tree at both of its ends necessarily picked e to add to the tree, a contradiction. Therefore there are no simple circuits.

[原题](dm-11-5.md#b76)

<a id="b12"></a>

<strong>26.</strong> The actual implementation of this algorithm is more difficult than this pseudocode shows, of course.

[原题](dm-11-5.md#b80)

<a id="b13"></a>

```
procedure Sollin(G : simple graph)
initialize the set of trees to be the set of vertices
while |set of trees| > 1 do
    for each tree T_{i} in the set of trees
        e_{i} := the shortest edge from a vertex in T_{i} to a vertex not in T_{i}
    add all the e_{i}’s to the trees already present and
        reorganize the resulting graph into a set of trees
```

<a id="b14"></a>

<strong>28.</strong> This is a special case of Exercise 29, with r equal to the number of vertices in the graph (each vertex is a tree by itself at the beginning of the algorithm); see the solution to that exercise.

[原题](dm-11-5.md#b82)

<a id="b15"></a>

<strong>30.</strong> As argued in the solution to Exercise 29, each stage in the algorithm reduces the number of trees by a factor of at least 2. Therefore after k stages at most n/2<sup>k</sup> trees remain. Since the number of trees is an integer, the number must be less than or equal to ⌊n/2<sup>k</sup>⌋.

[原题](dm-11-5.md#b84)

<a id="b16"></a>

<strong>32.</strong> Let G be a connected weighted graph. Suppose that the successive edges chosen by Kruskal’s algorithm are e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>n−1</sub>, in that order, so that the tree S containing these edges is the tree constructed by the algorithm. Let T be a minimum spanning tree of G containing e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>k</sub>, with k chosen as large as possible (possibly 0). If k = n − 1, then we are done, since S = T. Otherwise k &lt; n − 1, and in this case we will derive a contradiction by finding a minimum spanning tree T<sup>′</sup> which gives us a larger value of k. Consider T ∪ {e<sub>k+1</sub>}. Since T is a tree, this graph has a simple circuit which must contain e<sub>k+1</sub>. Some edge e in this simple circuit is not in S, since S is a tree. Furthermore, e was available to be chosen by Kruskal’s algorithm at the point at which e<sub>k+1</sub> was chosen, since there is no simple circuit among {e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>k</sub>, e} (these edges are all in T ). Therefore the weight of e<sub>k+1</sub> is less than or equal to the weight of e (otherwise the algorithm would have chosen e instead of e<sub>k+1</sub>). Now add e<sub>k+1</sub> to T and delete e; call the resulting tree T<sup>′</sup>. The weight of T<sup>′</sup> cannot be any greater than the weight of T. Therefore T<sup>′</sup> is also a minimum spanning tree, which contains the edges e<sub>1</sub>, e<sub>2</sub>, . . . , e<sub>k</sub> , e<sub>k+1</sub>. This contradicts the choice of T, and our proof is complete.

[原题](dm-11-5.md#b86)

<a id="b17"></a>

<strong>34.</strong> This algorithm converts G into its minimum spanning tree. To implement it, it is best to order the edges by decreasing weight before we start.

[原题](dm-11-5.md#b89)

<a id="b18"></a>

```
procedure reverse-delete(G : weighted connected undirected graph with n vertices)
while G has more than n − 1 edges
    e := any edge of largest weight that is in a simple circuit in G
        (i.e., whose removal would not disconnect G)
    G := G with edge e deleted
```
