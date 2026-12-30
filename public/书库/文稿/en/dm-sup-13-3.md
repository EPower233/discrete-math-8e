# 13.3 Finite-State Machines with No Output

原版第 9–14 页 · [中文](../zh/dm-sup-13-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> By definition A∅ = { xy | x ∈ A ∧ y ∈ ∅ }. Since there are no elements of the empty set, this set is empty. Similarly ∅A = ∅. (This result is also a corollary of Exercise 6, since a set is empty if and only if its cardinality is 0.)

[原题](dm-13-3.md#b112)

<a id="b1"></a>

<strong>4. a)</strong> If we concatenate any number of copies of the empty string, then we get the empty string.

[原题](dm-13-3.md#b114)

<a id="b2"></a>

<strong>b)</strong> Clearly A<sup>∗</sup> ⊆ (A<sup>∗</sup>)<sup>∗</sup>, since B ⊆ B<sup>∗</sup> for all sets B. To show that (A<sup>∗</sup>)<sup>∗</sup> ⊆ A<sup>∗</sup>, let w be an element of (A<sup>∗</sup>)<sup>∗</sup>. Then w = w<sub>1</sub>w<sub>2</sub> . . . w<sub>k</sub> for some strings w<sub>i</sub> ∈ A<sup>∗</sup>. This means that each $w_i=w_{i1}w_{i2}\ldots w_{in_i}$ for some strings w<sub>ij</sub> ∈ A. But then $w=w_{11}w_{12}\ldots w_{1n_1}w_{21}w_{22}\ldots w_{2n_2}\ldots w_{k1}w_{k2}\ldots w_{kn_k}$, a concatenation of elements of A, so w ∈ A<sup>∗</sup>.

<a id="b3"></a>

<strong>6.</strong> At most, AB contains one element for each element in A × B, namely uv ∈ AB when (u, v) ∈ A × B. (It might contain fewer elements than this, since the same string in AB may arise in two different ways, i.e., from two different ordered pairs.) Therefore |AB| ≤ |A × B| = |A||B|.

[原题](dm-13-3.md#b122)

<a id="b4"></a>

<strong>8. a)</strong> This is false; take A = {1}, so that A<sup>2</sup> = {11}.

[原题](dm-13-3.md#b124)

<a id="b5"></a>

<strong>b)</strong> This is not true if we take A = ∅. If we exclude that possibility, then the length of every string in A<sup>2</sup> would be greater than the length of the shortest string in A if λ ∉ A. Thus the statement is true for A ≠ ∅.

<a id="b6"></a>

<strong>c)</strong> This is true since wλ = w for all strings.

<a id="b7"></a>

<strong>d)</strong> This was Exercise 4b.

<a id="b8"></a>

<strong>e)</strong> This is false if λ ∉ A, since then the right-hand side contains the empty string but the left-hand side does not.

<a id="b9"></a>

<strong>f)</strong> This is false. Take A = {0, λ}. Then A<sup>2</sup> = {λ, 0, 00}, so |A<sup>2</sup>| = 3 ≠ 4 = |A|<sup>2</sup>.

<a id="b10"></a>

<strong>10. a)</strong> This set contains all bit strings, so of course the answer is yes.

[原题](dm-13-3.md#b138)

<a id="b11"></a>

<strong>b)</strong> Every string in this set cannot have two consecutive 0’s except possibly at the very start of the string. Because 01001 violates this condition, it is not in the set.

<a id="b12"></a>

<strong>c)</strong> Our string is (010)<sup>1</sup>0<sup>1</sup>1 and so is in this set.

<a id="b13"></a>

<strong>d)</strong> The answer is yes; just take 010 from the first set and 01 from the second.

<a id="b14"></a>

<strong>e)</strong> Every string in this set must begin 00; since our string does not, it is not in the set.

<a id="b15"></a>

<strong>f)</strong> Every string in this set cannot have two consecutive 0’s. Because 01001 violates this condition, it is not in the set.

<a id="b16"></a>

<strong>12. a)</strong> The first input keeps the machine in state s<sub>0</sub>. The second input drives it to state s<sub>1</sub>. The third input drives it back to state s<sub>0</sub>. Since this state (s<sub>0</sub>) is final, the string is accepted.

[原题](dm-13-3.md#b150)

<a id="b17"></a>

<strong>b)</strong> The input string drives the machine to states s<sub>1</sub>, s<sub>2</sub>, s<sub>0</sub>, and s<sub>1</sub>, respectively. Since s<sub>1</sub> is not a final state, this string is not accepted.

<a id="b18"></a>

<strong>c)</strong> The input string drives the machine to states s<sub>1</sub>, s<sub>2</sub>, s<sub>0</sub>, s<sub>1</sub>, s<sub>2</sub>, s<sub>0</sub>, and s<sub>1</sub>, respectively. Since s<sub>1</sub> is not a final state, this string is not accepted.

<a id="b19"></a>

<strong>d)</strong> The input string drives the machine to states s<sub>0</sub>, s<sub>1</sub>, s<sub>0</sub>, s<sub>1</sub>, s<sub>0</sub>, s<sub>1</sub>, s<sub>0</sub>, s<sub>1</sub>, and s<sub>0</sub>, respectively. Since s<sub>0</sub> is a final state, this string is accepted.

<a id="b20"></a>

<strong>14.</strong> We can prove this by mathematical induction. For n = 0 (the basis step) we want to show that f(s, λ) = s, and this is true by the basis step of the recursive definition following Example 4. The inductive step follows directly from Exercise 15, since x<sup>n+1</sup> = x<sup>n</sup>x.

[原题](dm-13-3.md#b162)

<a id="b21"></a>

<strong>16.</strong> Since s<sub>0</sub> is a final state, the empty string is in the language recognized by this machine; note that no other string leads to s<sub>0</sub>. The only other final state is s<sub>1</sub>, and it is clear that it can be reached if the input string is in {1}{0, 1}<sup>∗</sup> or in {0}{1}<sup>∗</sup>{0}{0, 1}<sup>∗</sup>. Therefore the answer can be summarized as {λ} ∪ {1}{0, 1}<sup>∗</sup> ∪ {0}{1}<sup>∗</sup>{0}{0, 1}<sup>∗</sup>.

[原题](dm-13-3.md#b165)

<a id="b22"></a>

<strong>18.</strong> Since state s<sub>0</sub> is final, the empty string is accepted. The only other strings that are accepted are those that drive the machine to state s<sub>1</sub>, namely a 0 followed by any number of 1’s. Therefore the answer is {λ} ∪ { 01<sup>n</sup> | n ≥ 0 }.

[原题](dm-13-3.md#b169)

<a id="b23"></a>

<strong>20.</strong> We need to write down the strings that drive the machine to states s<sub>1</sub> or s<sub>3</sub>. It is not hard to see that the answer is {1}<sup>∗</sup>{0}{0}<sup>∗</sup> ∪ {1}<sup>∗</sup>{0}{0}<sup>∗</sup>{10, 11}{0, 1}<sup>∗</sup>.

[原题](dm-13-3.md#b173)

<a id="b24"></a>

<strong>22.</strong> We need to write down the strings that drive the machine to states s<sub>0</sub>, s<sub>1</sub>, or s<sub>5</sub>. It is not hard to see that the answer is {0}<sup>∗</sup> ∪ {0}<sup>∗</sup>{1} ∪ {0}<sup>∗</sup>{100}{1}<sup>∗</sup> ∪ {0}<sup>∗</sup>{1110}{1}<sup>∗</sup>. This can be written more compactly as {0}<sup>∗</sup>{λ, 1} ∪ {0}<sup>∗</sup>{100, 1110}{1}<sup>∗</sup>.

[原题](dm-13-3.md#b177)

<a id="b25"></a>

<strong>24.</strong> We need states to keep track of what the last two symbols of input were, so we create four states, s<sub>0</sub>, s<sub>1</sub>, s<sub>2</sub>, and s<sub>3</sub>, corresponding to having just seen 00, 01, 10, and 11, respectively. Only s<sub>2</sub> will be final, because we want to accept precisely those strings that end with 10. We make s<sub>0</sub> the start state, so in effect we are pretending that the string began with two 0’s before we started accepting input; this causes no harm.

[原题](dm-13-3.md#b180)

<a id="b26"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 10](../../assets/dm-sup/17-010-001.svg)

<a id="b27"></a>

<strong>26.</strong> This is very similar to Exercise 29, except that the role of 0 and 1 are reversed, and we want to accept exactly those strings that are not accepted in Exercise 29. Therefore we take the machine given in the solution to that exercise, interchange inputs 0’s and 1’s throughout, and make s<sub>3</sub> the only nonfinal state (see Exercise 39).

[原题](dm-13-3.md#b182)

<a id="b28"></a>

<strong>28.</strong> We have four states: s<sub>0</sub> (the start state) represents having seen no 0’s; s<sub>1</sub> represents having seen exactly one 0; s<sub>2</sub> represents having seen exactly two 0’s; and s<sub>3</sub> represents having seen at least three 0’s. Only state s<sub>3</sub> is final. The transitions are the obvious ones: from each state to itself on input 1, from s<sub>i</sub> to s<sub>i+1</sub> on input 0 for i = 0, 1, 2, and from s<sub>3</sub> to itself on input 0.

[原题](dm-13-3.md#b184)

<a id="b29"></a>

<strong>30.</strong> We have five states: nonfinal state s<sub>0</sub> (the start state); final state s<sub>1</sub> representing that the string began with 0; nonfinal state s<sub>2</sub> representing that the first symbol in the string was 1; final state s<sub>3</sub> representing that the first two symbols in the string were 11; and nonfinal state s<sub>4</sub>, a graveyard. The transitions are from s<sub>0</sub> to s<sub>1</sub> on input 0, from s<sub>0</sub> to s<sub>2</sub> on input 1, from s<sub>2</sub> to s<sub>3</sub> on input 1, from s<sub>2</sub> to s<sub>4</sub> on input 0, and from each of the states s<sub>1</sub>, s<sub>3</sub>, and s<sub>4</sub> to itself on either input.

[原题](dm-13-3.md#b186)

<a id="b30"></a>

<strong>32.</strong> This is very similar to Exercise 33, except that the role of 0 and 1 are reversed, and we want to accept exactly those strings that are not accepted in Exercise 33. Therefore we take the machine given in the solution to that exercise, interchange inputs 0’s and 1’s throughout, and make s<sub>0</sub> the only final state (see Exercise 39).

[原题](dm-13-3.md#b188)

<a id="b31"></a>

<strong>34.</strong> This is exactly the same as Exercise 36, except that s<sub>1</sub> is the one and only final state here.

[原题](dm-13-3.md#b190)

<a id="b32"></a>

<strong>36.</strong> This deterministic machine is the obvious choice. The top row represents having seen an even number of 0’s (and the bottom row represents having seen an odd number of 0’s); the left column represents having seen an even number of 1’s (and the right column represents having seen an odd number of 1’s).

[原题](dm-13-3.md#b192)

<a id="b33"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 11](../../assets/dm-sup/17-011-001.svg)

<a id="b34"></a>

<strong>38.</strong> We prove this by contradiction. Suppose that such a machine exists, with start state s<sub>0</sub>. Because the empty string is in the language, s<sub>0</sub> must be a final state. There must be transitions from s<sub>0</sub> on each input, but they cannot be to s<sub>0</sub> itself, because neither the string 0 nor the string 1 is accepted. Furthermore, it cannot be that both transitions from s<sub>0</sub> lead to the same state s<sup>′</sup>, because a 0 transition from s<sup>′</sup> would have to lead to an accepting state (since 00 is in the language), but that would cause our machine also to accept 10, which is not in the language. Therefore there must be nonfinal states s<sub>1</sub> and s<sub>2</sub> with transitions from s<sub>0</sub> to s<sub>1</sub> on input 0 and from s<sub>0</sub> to s<sub>2</sub> on input 1. If our machine has only three states, then there are no other states. Since the string 00 is accepted, there has to be a transition from s<sub>1</sub> to s<sub>0</sub> on input 0. Similarly, since the string 11 is accepted, there has to be a transition from s<sub>2</sub> to s<sub>0</sub> on input 1. Since the string 01 is not accepted (but some longer strings that start this way are accepted), there has to be a transition from s<sub>1</sub> on input 1 either to itself or to s<sub>2</sub>. If it goes to s<sub>1</sub>, then our machine accepts 010, which it should not; and if it goes to s<sub>2</sub>, then our machine accepts 011, which it should not. Having obtained a contradiction, we conclude that no such finite-state automaton exists.

[原题](dm-13-3.md#b194)

<a id="b35"></a>

<strong>40.</strong> By the solution to Exercise 39, all we have to do is take the deterministic automata constructed in the relevant parts ((a), (d), and (e)) of Example 6 and change the status of each state (from final to nonfinal, and from nonfinal to final).

[原题](dm-13-3.md#b196)

<a id="b36"></a>

<strong>42.</strong> We use exactly the same machine as in Exercise 29, but make s<sub>0</sub>, s<sub>1</sub>, and s<sub>2</sub> the final states and make s<sub>3</sub> nonfinal. See also Exercise 26.

[原题](dm-13-3.md#b201)

<a id="b37"></a>

<strong>44.</strong> The empty string is accepted, since the start state is final. No other string drives the machine to state s<sub>0</sub>, so the only other accepted strings are the ones that can drive the machine to state s<sub>1</sub>. Clearly the strings 0 and 1 do so. Also, every string of one or more 1’s can drive the machine to state s<sub>2</sub>, after which a 0 will take it to state s<sub>1</sub>. Therefore all the strings of the form 1<sup>n</sup>0 for n ≥ 1 are also accepted. Thus the answer is {λ, 0, 1} ∪ { 1<sup>n</sup>0 | n ≥ 1 }. (This can also be written as {λ, 1} ∪ { 1<sup>n</sup>0 | n ≥ 0 }, since 0 = 1<sup>0</sup>0.)

[原题](dm-13-3.md#b205)

<a id="b38"></a>

<strong>46.</strong> We can end up at state s<sub>0</sub> by doing nothing, and we can end up at state s<sub>1</sub> by reading a 1. We can also end up at these final states by reading {10}{0, 1} first, any number of times. Therefore the answer is ({10}{0, 1})<sup>∗</sup>{λ, 1}.

[原题](dm-13-3.md#b209)

<a id="b39"></a>

<strong>48.</strong> We just write down the paths that take us to state s<sub>0</sub> (namely, {0}<sup>∗</sup>), to state s<sub>1</sub> (namely, {0}<sup>∗</sup>{0, 1}{0}<sup>∗</sup>), and to state s<sub>4</sub> via s<sub>3</sub> (namely {0}<sup>∗</sup>{0, 1}{0}<sup>∗</sup>{10}{0}<sup>∗</sup>) or via s<sub>2</sub> (namely {0}<sup>∗</sup>{0, 1}{0}<sup>∗</sup>{1}{0}<sup>∗</sup>{0, 1}{0}<sup>∗</sup>). Our final answer is then the union of these:

[原题](dm-13-3.md#b213)

<a id="b40"></a>

$$
\{ 0\} ^{\ast } \cup \{ 0\} ^{\ast }\{ 0, 1\} \{ 0\} ^{\ast } \cup \{ 0\} ^{\ast }\{ 0, 1\} \{ 0\} ^{\ast }\{ 10\} \{ 0\} ^{\ast } \cup \{ 0\} ^{\ast }\{ 0, 1\} \{ 0\} ^{\ast }\{ 1\} \{ 0\} ^{\ast }\{ 0, 1\} \{ 0\} ^{\ast }
$$

<a id="b41"></a>

<strong>50.</strong> One way to do Exercises 50–54 is to construct a machine following the proof of Theorem 1. Rather than do that, we construct the machines in an ad hoc way, using the answers obtained in Exercises 43–47. As we saw in the solution to Exercise 43, the language recognized by this machine is {0, 01, 11}. A deterministic machine to recognize this language is shown below. Note that state s<sub>5</sub> is a graveyard state.

[原题](dm-13-3.md#b217)

<a id="b42"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 12](../../assets/dm-sup/17-012-001.svg)

<a id="b43"></a>

<strong>52.</strong> This is similar to Exercise 44; here is the machine.

[原题](dm-13-3.md#b219)

<a id="b44"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 12](../../assets/dm-sup/17-012-002.svg)

<a id="b45"></a>

<strong>54.</strong> This one is fairly simple, since the nondeterministic machine is almost deterministic. In fact, all we need to do is to eliminate the transition from s<sub>1</sub> to the graveyard state s<sub>2</sub> on input 0, and the transition from s<sub>3</sub> to s<sub>2</sub> on input 0.

[原题](dm-13-3.md#b221)

<a id="b46"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 12](../../assets/dm-sup/17-012-003.svg)

<a id="b47"></a>

<strong>56.</strong> The machines in the solutions to Exercise 55, with the graveyard state removed, satisfy the requirements of this exercise.

[原题](dm-13-3.md#b226)

<a id="b48"></a>

<strong>58. a)</strong> That R<sub>k</sub> is reflexive is tautological; and that R<sub>k</sub> is symmetric is clear from the symmetric nature of its definition. To see that R<sub>k</sub> is transitive, suppose sR<sub>k</sub>t and tR<sub>k</sub>u; we must show that sR<sub>k</sub>u. Let x be an arbitrary string of length at most k. If f(s, x) is final, then f(t, x) is final, and so f(u, x) is final; similarly, if f(s, x) is nonfinal, then f(t, x) is nonfinal, and so f(u, x) is nonfinal. This is the definition of tR<sub>k</sub>u.

[原题](dm-13-3.md#b229)

<a id="b49"></a>

<strong>b)</strong> Notice that R<sub>0</sub> ⊇ R<sub>1</sub> ⊇ R<sub>2</sub> ⊇ · · · (see part (c)) and that $R_\ast =\bigcap _{k=0}^\infty R_k$ (see part (e)). To see that R<sub>∗</sub> is reflexive, just note that for every state s and every nonnegative integer k we have (s, s) ∈ R<sub>k</sub>, so (s, s) ∈ R<sub>∗</sub>. To see that R<sub>∗</sub> is symmetric, suppose that sR<sub>∗</sub>t. Then sR<sub>k</sub>t for every k, whence tR<sub>k</sub>s, whence tR<sub>∗</sub>s. To see that R<sub>∗</sub> is transitive, suppose that sR<sub>∗</sub>t and tR<sub>∗</sub>u. Then sR<sub>k</sub>t and tR<sub>k</sub>u for every k. By the transitivity of R<sub>k</sub> we have sR<sub>k</sub>u, whence sR<sub>∗</sub>u.

<a id="b50"></a>

<strong>c)</strong> The condition sR<sub>k</sub>t is stronger than the condition sR<sub>k−1</sub>t, because all the strings considered for sR<sub>k−1</sub>t are also strings under consideration for sR<sub>k</sub>t. Therefore if sR<sub>k</sub>t, then sR<sub>k−1</sub>t.

<a id="b51"></a>

<strong>d)</strong> This is an example of the general result proved in [Exercise 54](dm-9-5.md#b237) in [Section 9.5](dm-9-5.md).

<a id="b52"></a>

<strong>e)</strong> Suppose that s and t are k-equivalent for every k. Let x be a string of length k. Then f(s, x) and f(t, x) are either both final or both nonfinal, so by definition, s and t are ∗-equivalent.

<a id="b53"></a>

<strong>f)</strong> If s and t are ∗-equivalent, then in particular the empty string drives them both to a final state or drives them both to a nonfinal state. But the empty string drives a state to itself, and the result follows.

<a id="b54"></a>

<strong>g)</strong> We must show that f(f(s, a), x) and f(f(t, a), x) are either both final or both nonfinal. By Exercise 15 we have f(f(s, a), x) = f(s, ax) and f(f(t, a), x) = f(t, ax). But because s and t are ∗-equivalent, we know that f(s, ax) and f(t, ax)are either both final or both nonfinal.

<a id="b55"></a>

<strong>60. a)</strong> Two states are 0-equivalent if the empty string drives both to a final state or drives both to a nonfinal state. But the empty string drives a state to itself. Therefore two states are 0-equivalent if they are both final states or both nonfinal states. Thus each equivalence class of R<sub>0</sub> consists of only final states or of only nonfinal states. Since the equivalence classes of R<sub>∗</sub> are a refinement of the equivalence classes of R<sub>0</sub>, each equivalence class of R<sub>∗</sub> consists of only final states or of only nonfinal states.

[原题](dm-13-3.md#b239)

<a id="b56"></a>

<strong>b)</strong> First suppose that s and t are k-equivalent. By Exercise 58c, s and t are (k−1)-equivalent. Furthermore, if f(s, a) and f(t, a) were not (k − 1)-equivalent, then some string x of length k − 1 would drive f(s, a) and f(t, a) to different types of states (one final, one nonfinal). That would mean that ax, which is a string of length k, would drive s and t to different types of states, contradicting the fact that s and t are k-equivalent. Conversely, suppose that s and t are (k−1)-equivalent and f(s, a) and f(t, a) are (k−1)-equivalent for every a ∈ I. We must show that s and t are k-equivalent. A string of length less than k drives both to the same type of state because s and t are (k−1)-equivalent. So suppose x = aw is a string of length k. Then x drives both s and t to the same type of state because the machine moves first to f(s, a) and f(t, a), respectively, but we are given that f(s, a) and f(t, a) are (k −1)-equivalent. Thus the definition of the transition function $\overline f$ does not depend on the choice of representative from the equivalence class and so is well defined.

<a id="b57"></a>

<strong>c)</strong> There are only a finite number of strings of length k for each k. Therefore we can test two states for k-equivalence in a finite length of time by just tracing all possible computations. If we do this for k = 0, 1, 2, . . ., then by Exercise 59 we know that eventually we will find nothing new, and at that point we have determined the equivalence classes of R<sub>∗</sub>. This tells us the states of $\overline M$, and the definition in the preamble to this exercise gives us the transition function, the start state, and the set of final states of $\overline M$. For more details, see a source such as <em>Introduction to Automata Theory, Languages, and Computation</em> (3rd Edition) by John E. Hopcroft, Rajeev Motwani, and Jeffrey D. Ullman (Addison Wesley, 2008).

<a id="b58"></a>

<strong>62. a)</strong> For k = 0 the only issue is whether the states are final or not. Thus one equivalence class is {s<sub>0</sub>, s<sub>1</sub>, s<sub>2</sub>, s<sub>4</sub>} (the nonfinal states) and the other is {s<sub>3</sub>, s<sub>5</sub>, s<sub>6</sub>} (the final states). For k = 1, we need to try to refine these classes by seeing whether strings of length 1 drive the machine from the given state to final or nonfinal states. The string 0 takes us from s<sub>0</sub> to a nonfinal state, and the string 1 takes us from s<sub>0</sub> to a nonfinal state, so let’s call s<sub>0</sub> type NN. Then we see that s<sub>1</sub> is type FN, that s<sub>2</sub> is type FF, and that s<sub>4</sub> is type FF. Therefore s<sub>2</sub> and s<sub>4</sub> are still equivalent (they have the same type, so they behave the same, in terms of driving to final states, on strings of length 1), but s<sub>0</sub> and s<sub>1</sub> are not 1-equivalent to either of them or to each other. Similarly, states s<sub>3</sub>, s<sub>5</sub>, and s<sub>6</sub> are types FN, FN, and FF, respectively, so s<sub>3</sub> and s<sub>5</sub> are 1-equivalent, but s<sub>6</sub> is not 1-equivalent to either of them. This gives us the following 1-equivalence classes: {s<sub>0</sub>}, {s<sub>1</sub>}, {s<sub>2</sub>, s<sub>4</sub>}, {s<sub>3</sub>, s<sub>5</sub>}, and {s<sub>6</sub>}. Notice that not only are s<sub>2</sub> and s<sub>4</sub> 1-equivalent, but they will be k-equivalent for all k, because they have exactly the same transitions (to s<sub>5</sub> on input 0, and to s<sub>6</sub> on input 1). The same can be said for s<sub>3</sub> and s<sub>5</sub>. Therefore the 2-equivalence classes will be the same as the 1-equivalence classes, and these will be the k-equivalence classes for all k ≥ 1, as well as the ∗-equivalence classes.

[原题](dm-13-3.md#b244)

<a id="b59"></a>

<strong>b)</strong> We turn s<sub>2</sub> and s<sub>4</sub> into one state (labeled s<sub>2</sub> below), and we turn s<sub>3</sub> and s<sub>5</sub> into one state (labeled s<sub>3</sub> below). The transitions can be copied from the diagram for M.

<a id="b60"></a>

![Diagram · 13.3 Finite-State Machines with No Output · p. 14](../../assets/dm-sup/17-014-001.svg)
