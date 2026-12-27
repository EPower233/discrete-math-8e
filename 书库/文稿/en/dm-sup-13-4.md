# 13.4 Language Recognition

原版第 14–17 页 · [中文](../zh/dm-sup-13-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2. a)</strong> This regular expression generates all strings consisting of exactly two 0’s followed by zero or more 1’s.

[原题](dm-13-4.md#b101)

<a id="b1"></a>

<strong>b)</strong> This regular expression generates all strings consisting of zero or more repetitions of 01.

<a id="b2"></a>

<strong>c)</strong> This is the string 01 together with all strings consisting of exactly two 0’s followed by zero or more 1’s.

<a id="b3"></a>

<strong>d)</strong> This set contains all strings that start with a 0 and satisfy the condition that all the maximal substrings of 1’s have an even number of 1’s in them.

<a id="b4"></a>

<strong>e)</strong> This set consists of all strings in which every 0 is preceded by a 1, and furthermore the string must start 10 if it is not empty.

<a id="b5"></a>

<strong>f)</strong> This gives us all strings that consist of zero or more 0’s followed by 11, together with the string 111.

<a id="b6"></a>

<strong>4. a)</strong> The string is in the set, since it is 10<sup>1</sup>1<sup>2</sup>.

[原题](dm-13-4.md#b117)

<a id="b7"></a>

<strong>b)</strong> The string is in the set, since it is (10)(11).

<a id="b8"></a>

<strong>c)</strong> The string is in the set, since it is 1(01)1.

<a id="b9"></a>

<strong>d)</strong> The string is in the set: take the first ∗ to be 1, and take the 1 in the union.

<a id="b10"></a>

<strong>e)</strong> The string is in the set, since it is (10)(11).

<a id="b11"></a>

<strong>f)</strong> The strings in this set must have odd length, so the given string is not in the set.

<a id="b12"></a>

<strong>g)</strong> The string is in the set: take ∗ to be 0.

<a id="b13"></a>

<strong>h)</strong> The string is in the set: choose 1 from the first group, 01 from the second, and take ∗ = 1.

<a id="b14"></a>

<strong>6. a)</strong> There are many ways to do this, such as (λ ∪ <strong>0</strong> ∪ <strong>1</strong>)(λ ∪ <strong>0</strong> ∪ <strong>1</strong>)(λ ∪ <strong>0</strong> ∪ <strong>1</strong>).

[原题](dm-13-4.md#b132)

<a id="b15"></a>

<strong>b)</strong> <strong>001</strong><sup>∗</sup><strong>0</strong>

<a id="b16"></a>

<strong>c)</strong> We assume it is not intended that every 1 is followed by <em>exactly</em> two 0’s, so we can write <strong>0</strong><sup>∗</sup>(<strong>100</strong> ∪ <strong>0</strong>)<sup>∗</sup>.

<a id="b17"></a>

<strong>d)</strong> One way to say this is that every 1 must be followed by a 0. Thus we can write <strong>0</strong><sup>∗</sup>(<strong>10</strong> ∪ <strong>0</strong>)<sup>∗</sup><strong>00</strong>.

<a id="b18"></a>

<strong>e)</strong> To get an even number of 1’s, we can write something like (<strong>0</strong><sup>∗</sup><strong>10</strong><sup>∗</sup><strong>10</strong><sup>∗</sup>)<sup>∗</sup>.

<a id="b19"></a>

<strong>8. a)</strong> Since we want to accept no strings, we will have no final states. We need only one state, the start state, and there is a transition from this state to itself on all inputs.

[原题](dm-13-4.md#b143)

<a id="b20"></a>

<strong>b)</strong> This is just like part (a), except that we want to accept the empty string. Our machine will have two states. The start state will be final, the other state will not be final. On all inputs, there is a transition from each of the states to the nonfinal state.

<a id="b21"></a>

<strong>c)</strong> This time we need three states, s<sub>0</sub> (the start state), s<sub>1</sub>, and s<sub>2</sub>. Only s<sub>1</sub> is final. On input a, there is a transition from s<sub>0</sub> to s<sub>1</sub>: this will make sure that a is accepted. All other transitions are to s<sub>2</sub>, which serves as a graveyard state: from s<sub>0</sub> on all inputs except a, and from s<sub>1</sub> and s<sub>2</sub> on all inputs. (It is not clear from the exercise whether a is meant to be one fixed element of I, as we have assumed, or rather whether we are to accept all strings of length 1. If the latter is intended, then we have a transition from state s<sub>0</sub> to state s<sub>1</sub> for every a ∈ I.)

<a id="b22"></a>

<strong>10.</strong> The construction is straightforward in each case: we just lead to final states on the desired inputs.

[原题](dm-13-4.md#b148)

<a id="b23"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-001.svg)

<a id="b24"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-002.svg)

<a id="b25"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-003.svg)

<a id="b26"></a>

<strong>12.</strong> These are quite messy to draw in detail.

[原题](dm-13-4.md#b153)

<a id="b27"></a>

<strong>a)</strong> The machine for 0 is shown in Figure 3 (third machine). The machine for 1<sup>∗</sup> is shown in Figure 3 (second machine). We need to concatenate them, so we get the following picture:

<a id="b28"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-004.svg)

<a id="b29"></a>

<strong>b)</strong> The machine for 0 is shown in Figure 3 (third machine). The machine for 1 is similar. We need to take their union. Then we need to concatenate that with the machine for 1<sup>∗</sup>, shown in Figure 3 (second machine). So we get the following picture:

<a id="b30"></a>

![Diagram · 13.4 Language Recognition · p. 15](../../assets/dm-sup/17-015-005.svg)

<a id="b31"></a>

<strong>c)</strong> The machine for 10<sup>∗</sup> is like our answer for part (a), with the roles of 0 and 1 reversed. We need to take the union of that with the machine for 1<sup>∗</sup> shown in Figure 3 (second machine). We then need to concatenate two copies of the machine for 0 (third machine in Figure 3) in front of this, so we get the following picture:

<a id="b32"></a>

![Diagram · 13.4 Language Recognition · p. 16](../../assets/dm-sup/17-016-001.svg)

<a id="b33"></a>

<strong>14.</strong> In each case we follow the construction inherent in the proof of Theorem 2. There is one state for each nonterminal symbol (which we have denoted with the name of the symbol), and there is one more state—the only final one unless S → λ is a transition—which we call F.

[原题](dm-13-4.md#b161)

<a id="b34"></a>

![Diagram · 13.4 Language Recognition · p. 16](../../assets/dm-sup/17-016-002.svg)

<a id="b35"></a>

![Diagram · 13.4 Language Recognition · p. 16](../../assets/dm-sup/17-016-003.svg)

<a id="b36"></a>

<strong>16.</strong> The transitions between states cause us to put in the rules S → 0A, S → 1B, A → 0B, A → 1A, B → 0B, and B → 1A. The transitions to final states cause us to put in the rules S → 0, A → 1, and B → 1. Finally, since s<sub>0</sub> is a final state, we add the rule S → λ.

[原题](dm-13-4.md#b168)

<a id="b37"></a>

<strong>18.</strong> This is clear, since the unique derivation of every terminal string in the grammar is exactly reflected in the operation of the machine. Precisely those nonempty strings that are generated drive the machine to its final state, and the empty string is accepted if and only if it is in the language.

[原题](dm-13-4.md#b172)

<a id="b38"></a>

<strong>20.</strong> We construct a new nondeterministic finite-state automaton from a given one as follows. A new state $s'_0$ is added (but s<sub>0</sub> is still the start state). The new state is final if and only if s<sub>0</sub> is final. All transitions into s<sub>0</sub> are redirected so that they end at $s'_0$. Then all transitions out of s<sub>0</sub> are copied to become transitions out of $s'_0$. It is clear that s<sub>0</sub> can never be revisited, since all the transitions into it were redirected. Furthermore, $s'_0$ is playing the same role that s<sub>0</sub> used to play (after one or more symbols of input have been read), so exactly the same set of strings is accepted.

[原题](dm-13-4.md#b174)

<a id="b39"></a>

<strong>22.</strong> Let the states that were encountered on input x be, in order, $s_0,\ s_{i_1},\ s_{i_2},\ \ldots,\ s_{i_n}$, where n = l(x). Since we are given that n ≥ |S|, this list of n + 1 states must, by the pigeonhole principle, contain a repetition; suppose that the first repeated state is s<sub>r</sub>. Let v be that portion of x that caused the machine to move from s<sub>r</sub> on its first encounter back to s<sub>r</sub> for the second encounter. Let u be the portion of x before v, and let w be the portion of x after v. In particular l(v) ≥ 1 and l(uv) ≤ |S| (since all the states appearing before the second encounter with s<sub>r</sub> are different). Furthermore, the string uv<sup>i</sup>w, for each nonnegative integer i, must drive the machine to exactly the same final state as x = uvw did, since the v<sup>i</sup> part of the string simply drives the machine around and around in a loop starting and ending at s<sub>r</sub> (the loop is traversed i times). Therefore all these strings are accepted (since x was accepted), and so all of them are in the language.

[原题](dm-13-4.md#b176)

<a id="b40"></a>

<strong>24.</strong> Assume that this set is regular, accepted by a deterministic finite-state automaton with state set S. Let $x=1^{n^2}$ for some $n\ge \sqrt {|S|}$. By the pumping lemma, we can write x = uvw with v nonempty, so that uv<sup>i</sup>w is in our set for all i. Since there is only one symbol involved, we can write u = 1<sup>r</sup> , v = 1<sup>s</sup> and w = 1<sup>t</sup>, so that the statement that uv<sup>i</sup>w is in our set is the statement that (r + t) + si is a perfect square. But this cannot be, since successive perfect squares differ by increasing large amounts as they grow larger, whereas the terms in the sequence (r + t) + si have a constant difference for i = 0, 1, . . .. This contradiction tells us that the set is not regular.

[原题](dm-13-4.md#b178)

<a id="b41"></a>

<strong>26.</strong> This (far from easy) proof is similar in spirit to Warshall’s algorithm. The interested reader should consult a reference in computation theory, such as <em>Elements of the Theory of Computation</em> by H. R. Lewis and C. H. Papadimitriou (Prentice-Hall, 1981).

[原题](dm-13-4.md#b180)

<a id="b42"></a>

<strong>28.</strong> It’s just a matter of untangling the definition. If x and y are distinguishable with respect to L(M), then without loss of generality there must be a string z such that xz ∈ L(M) and yz ∉ L(M). This means that the string xz drives M from its initial state to a final state, and the string yz drives M from its initial state to a nonfinal state. For a proof by contradiction, suppose that f(s<sub>0</sub>, x) = f(s<sub>0</sub>, y); in other words, x and y both drive M to the same state. But then xz and yz both drive M to the same state, after l(z) more steps of computation (where l(z) is the length of z), and this state can’t be both final and nonfinal. This contradiction shows that f(s<sub>0</sub>, x) ≠ f(s<sub>0</sub>, y).

[原题](dm-13-4.md#b183)

<a id="b43"></a>

<strong>30.</strong> We claim that all 2<sup>n</sup> bit strings of length n are distinguishable with respect to L. If x and y are two bit strings of length n that differ in bit i, where i ≤ 1 ≤ n, then they are distinguished by any string z of length i − 1, because one of xz and yz has a 0 in the n<sup>th</sup> position from the end and the other has a 1. Therefore by Exercise 29, any deterministic finite-state automaton recognizing L<sub>n</sub> must have at least 2<sup>n</sup> states.

[原题](dm-13-4.md#b186)
