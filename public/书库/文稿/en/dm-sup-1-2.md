# 1.2 Applications of Propositional Logic

原版第 6–9 页 · [中文](../zh/dm-sup-1-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> Recall that p only if q means p → q. In this case, if you can see the movie then you must have fulfilled one of the two requirements. Therefore the statement is m → (e ∨ p). Notice that in everyday life one might actually say “You can see the movie <em>if</em> you meet one of these conditions,” but logically that is not what the rules really say.

[原题](dm-1-2.md#b76)

<a id="b1"></a>

<strong>4.</strong> The condition stated here is that if you use the network, then either you pay the fee or you are a subscriber. Therefore the proposition in symbols is w → (d ∨ s).

[原题](dm-1-2.md#b78)

<a id="b2"></a>

<strong>6.</strong> This is similar to Exercise 2: u → (b<sub>32</sub> ∧ g<sub>1</sub> ∧ r<sub>1</sub> ∧ h<sub>16</sub>) ∨ (b<sub>64</sub> ∧ g<sub>2</sub> ∧ r<sub>2</sub> ∧ h<sub>32</sub>).

[原题](dm-1-2.md#b80)

<a id="b3"></a>

<strong>8. a)</strong> “But” means “and”: r ∧ ¬p.

[原题](dm-1-2.md#b87)

<a id="b4"></a>

<strong>b)</strong> “Whenever” means “if”: (r ∧ p) → q.

<a id="b5"></a>

<strong>c)</strong> Access being denied is the negation of q, so we have ¬r → ¬q.

<a id="b6"></a>

<strong>d)</strong> The hypothesis is a conjunction: (¬p ∧ r) → q.

<a id="b7"></a>

<strong>10.</strong> We write these symbolically: u → ¬a, a → s, ¬s → ¬u. Note that we can make all the conclusion true by making a false, s true, and u false. Therefore if the users cannot access the file system, they can save new files, and the system is not being upgraded, then all the conditional statements are true. Thus the system is consistent.

[原题](dm-1-2.md#b93)

<a id="b8"></a>

<strong>12.</strong> This system is consistent. We use L, Q, N, and B to stand for the basic propositions here, “The file system is locked,” “New messages will be queued,” “The system is functioning normally,” and “New messages will be sent to the message buffer,” respectively. Then the given specifications are ¬L → Q, ¬L ↔ N , ¬Q → B, ¬L → B, and ¬B. If we want consistency, then we had better have B false in order that ¬B be true. This requires that both L and Q be true, by the two conditional statements that have B as their consequence. The first conditional statement therefore is of the form F → T, which is true. Finally, the biconditional ¬L ↔ N can be satisfied by taking N to be false. Thus this set of specifications is consistent. Note that there is just this one satisfying truth assignment.

[原题](dm-1-2.md#b95)

<a id="b9"></a>

<strong>14.</strong> This is similar to Example 6, about universities in New Mexico. To search for hiking in West Virginia, we could enter WEST <em>AND</em> VIRGINIA <em>AND</em> HIKING. If we enter (VIRGINIA <em>AND</em> HIKING) <em>NOT</em> WEST, then we’ll get websites about hiking in Virginia but not in West Virginia, except for sites that happen to use the word “west” in a different context (e.g., “Follow the stream west until you come to a clearing”).

[原题](dm-1-2.md#b97)

<a id="b10"></a>

<strong>16.</strong> This is similar to Exercise 14, except that problem asked about conducting a general Boolean search, while this specifically asked about a Google search. Thus we use a hyphen rather than the word <em>NOT</em>, and we can omit the word <em>AND</em> since Google defaults to requiring the presence of all search terms. Entering MEN’S (SHOES <em>OR</em> BOOTS) -WORK is an effective and efficient search.

[原题](dm-1-2.md#b99)

<a id="b11"></a>

<strong>18. a)</strong> Queen cannot say this. In particular, the inscriptions on Trunks 1 and 2 cannot both be false, because if Trunk 1’s inscription is false, then it is not empty, but if Trunk 2’s inscription is false, then there is no treasure in Trunk 1. These are contradictory.

[原题](dm-1-2.md#b105)

<a id="b12"></a>

<strong>b)</strong> Queen can say this; treasures are in Trunks 1 and 3. If exactly one of the inscriptions is true, it cannot be that of Trunk 3, by the argument in part (a). The inscription on Trunk 1 being true is consistent with Trunk 2 bearing a false statement. Since there are treasures in two of the trunks, this means Trunks 2 and 3 contain the treasures, which means that the inscription on Trunk 3 is true making two true inscriptions, rather than one. The final possibility is that the inscription on Trunk 2 is true, in which case Trunk 1 contains a treasure making its claim of being empty false. Knowing that the inscription on Trunk 3 is false then means that Trunk 2 does not contain a treasure, and so the other treasure is in Trunk 3.

<a id="b13"></a>

<strong>c)</strong> Queen can say this, but one cannot determine the location of the treasures. If the inscription on Trunk 1 is false, then the treasures are in Trunks 1 and 2. If the inscription on Trunk 2 is false, then the treasures are in Trunks 2 and 3. The inscription on Trunk 3 cannot be false, since the inscriptions on Trunks 1 and 2 are contradictory.

<a id="b14"></a>

<strong>d)</strong> Queen cannot say this. The inscriptions on Trunks 1 and 2 cannot both be true.

<a id="b15"></a>

<strong>20. a)</strong> If the explorer (a woman, so that our pronouns will not get confused here—the cannibals will be male) encounters a truth-teller, then he will honestly answer “no” to her question. If she encounters a liar, then the honest answer to her question is “yes,” so he will lie and answer “no.” Thus everybody will answer “no” to the question, and the explorer will have no way to determine which type of cannibal she is speaking to.

[原题](dm-1-2.md#b111)

<a id="b16"></a>

<strong>b)</strong> There are several possible correct answers. One is the following question: “If I were to ask you if you always told the truth, would you say that you did?” Then if the cannibal is a truth teller, he will answer yes (truthfully), while if he is a liar, then, since in fact he would have said that he did tell the truth if questioned, he will now lie and answer no.

<a id="b17"></a>

<strong>22.</strong> We will translate these conditions into statements in symbolic logic, using j, s, and k for the propositions that Jasmine, Samir, and Kanti attend, respectively. The first statement is j → ¬s. The second statement is s → k. The last statement is ¬k ∨ j, because “unless” means “or.” (We could also translate this as k → j. From the comments following [Definition 5](dm-1-1.md#b81) in [Section 1.1](dm-1-1.md), we know that p → q is equivalent to “q unless ¬p.” In this case p is ¬j and q is ¬k.) First, suppose that s is true. Then the second statement tells us that k is also true, and then the last statement forces j to be true. But now the first statement forces s to be false. So we conclude that s must be false; Samir cannot attend. On the other hand, if s is false, then the first two statements are automatically true, not matter what the truth values of k and j are. If we look at the last statement, we see that it will be true as long as it is not the case that k is true and j is false. So the only combinations of friends that make everybody happy are Jasmine and Kanti, or Jasmine alone (or no one!).

[原题](dm-1-2.md#b116)

<a id="b18"></a>

<strong>24.</strong> If A is a knight, then his statement that both of them are knights is true, and both will be telling the truth. But that is impossible, because B is asserting otherwise (that A is a knave). If A is a knave, then B’s assertion is true, so he must be a knight, and A’s assertion is false, as it should be. Thus we conclude that A is a knave and B is a knight.

[原题](dm-1-2.md#b119)

<a id="b19"></a>

<strong>26.</strong> We can draw no conclusions. A knight will declare himself to be a knight, telling the truth. A knave will lie and assert that he is a knight. Since everyone will say “I am a knight,” we can determine nothing.

[原题](dm-1-2.md#b121)

<a id="b20"></a>

<strong>28.</strong> Suppose that A is the knight. Then because he told the truth, C is the knave and therefore B is the spy. In this case both B and C are lying, which is consistent with their identities. To see that this is the only solution, first note that B cannot be the knight, because of his claim that A is the knight (which would then have to be a lie). Similarly, C cannot be the knight, because he would be lying when stating that he is the spy.

[原题](dm-1-2.md#b124)

<a id="b21"></a>

<strong>30.</strong> There is no solution, because neither a knight nor a knave would ever claim to be the knave.

[原题](dm-1-2.md#b126)

<a id="b22"></a>

<strong>32.</strong> Suppose that A is the knight. Then B’s statement is true, so he must be the spy, which means that C’s statement is also true, but that is impossible because C would have to be the knave. Therefore A is not the knight. Next suppose that B is the knight. His true statement forces A to be the spy, which in turn forces C to be the knave; once more that is impossible because C said something true. The only other possibility is that C is the knight, which then forces B to be the spy and A the knave. This works out fine, because A is lying and B is telling the truth.

[原题](dm-1-2.md#b128)

<a id="b23"></a>

<strong>34.</strong> Neither A nor B can be the knave, because the knave cannot make the truthful statement that he is not the spy. Therefore C is the knave, and consequently A is not the spy. It follows that A is the knight and B is the spy. This works out fine, because A and B are then both telling the truth and C is lying.

[原题](dm-1-2.md#b130)

<a id="b24"></a>

<strong>36. a)</strong> We look at the three possibilities of who the innocent men might be. If Smith and Jones are innocent (and therefore telling the truth), then we get an immediate contradiction, since Smith said that Jones was a friend of Cooper, but Jones said that he did not even know Cooper. If Jones and Williams are the innocent truth-tellers, then we again get a contradiction, since Jones says that he did not know Cooper and was out of town, but Williams says he saw Jones with Cooper (presumably in town, and presumably if we was with him, then he knew him). Therefore it must be the case that Smith and Williams are telling the truth. Their statements do not contradict each other. Based on Williams’ statement, we know that Jones is lying, since he said that he did not know Cooper when in fact he was with him. Therefore Jones is the murderer.

[原题](dm-1-2.md#b133)

<a id="b25"></a>

<strong>b)</strong> This is just like part (a), except that we are not told ahead of time that one of the men is guilty. Can none of them be guilty? If so, then they are all telling the truth, but this is impossible, because as we just saw, some of the statements are contradictory. Can more than one of them be guilty? If, for example, they are all guilty, then their statements give us no information. So that is certainly possible.

<a id="b26"></a>

<strong>38.</strong> This information is enough to determine the entire system. Let each letter stand for the statement that the person whose name begins with that letter is chatting. Then the given information can be expressed symbolically as follows: ¬K → H , R → ¬V , ¬R → V , A → R, V → K , K → V , H → A, H → K. Note that we were able to convert all of these statements into conditional statements. In what follows we will sometimes make use of the contrapositives of these conditional statements as well. First suppose that H is true. Then it follows that A and K are true, whence it follows that R and V are true. But R implies that V is false, so we get a contradiction. Therefore H must be false. From this it follows that K is true; whence V is true, and therefore R is false, as is A. We can now check that this assignment leads to a true value for each conditional statement. So we conclude that Kevin and Vijay are chatting but Heather, Randy, and Abby are not.

[原题](dm-1-2.md#b137)

<a id="b27"></a>

<strong>40.</strong> Note that Diana’s statement is merely that she didn’t do it.

[原题](dm-1-2.md#b139)

<a id="b28"></a>

<strong>a)</strong> John did it. There are four cases to consider. If Alice is the sole truth-teller, then Carlos did it; but this means that John is telling the truth, a contradiction. If John is the sole truth-teller, then Diana must be lying, so she did it, but then Carlos is telling the truth, a contradiction. If Carlos is the sole truth-teller, then Diana did it, but that makes John truthful, again a contradiction. So the only possibility is that Diana is the sole truth-teller. This means that John is lying when he denied it, so he did it. Note that in this case both Alice and Carlos are indeed lying.

<a id="b29"></a>

<strong>b)</strong> Again there are four cases to consider. Since Carlos and Diana are making contradictory statements, the liar must be one of them (we could have used this approach in part (a) as well). Therefore Alice is telling the truth, so Carlos did it. Note that John and Diana are telling the truth as well here, and it is Carlos who is lying.

<a id="b30"></a>

<strong>42.</strong> This is often given as an exercise in constraint programming, and it is difficult to solve by hand. The following table shows a solution consistent with all the clues, with the houses listed from left to right. Reportedly the solution is unique.

[原题](dm-1-2.md#b145)

<a id="b31"></a>

| NATIONALITY | Norwegian | Italian | Englishman | Spaniard | Japanese |
| --- | --- | --- | --- | --- | --- |
| COLOR | Yellow | Blue | Red | White | Green |
| PET | Fox | Horse | Snail | Dog | Zebra |
| JOB | Diplomat | Physician | Photographer | Violinist | Painter |
| DRINK | Water | Tea | Milk | Juice | Coffee |

<a id="b32"></a>

In this solution the Japanese man owns the zebra, and the Norwegian drinks water. The logical reasoning needed to solve the problem is rather extensive, and the reader is referred to the following website containing the solution to a similar problem: `mathforum.org/library/drmath/view/55627.html`.

<a id="b33"></a>

<strong>44. a)</strong> Each of p and q is negated and fed to the OR gate. Therefore the output is (¬p) ∨ (¬q).

[原题](dm-1-2.md#b147)

<a id="b34"></a>

<strong>b)</strong>

$$
\neg (p \lor ((\neg p) \land q)))
$$

> 校注　教师手册第 9 页第 44 题 (b) 的式末多印了一个右圆括号。此处保留原式，阅读时可略去最后一个右圆括号。

<a id="b35"></a>

<strong>46.</strong> We have the inputs come in from the left, in some cases passing through an inverter to form their negations. Certain pairs of them enter AND gates, and the outputs of these enter the final OR gate.

[原题](dm-1-2.md#b151)

<a id="b36"></a>

![Diagram · 1.2 Applications of Propositional Logic · p. 9](../../assets/dm-sup/05-009-001.svg)
