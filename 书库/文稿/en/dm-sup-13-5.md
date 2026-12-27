# 13.5 Turing Machines

原版第 17–19 页 · [中文](../zh/dm-sup-13-5.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We will indicate the configuration of the Turing machine using a notation such as 0\[s<sub>2</sub>\]1B1, as described in the solution to Exercise 1. (This means that the machine is in state s<sub>2</sub>, the tape is blank except for a portion that reads 01B1, and the tape head points to the left-most 1.) We indicate the successive configurations with arrows.

[原题](dm-13-5.md#b99)

<a id="b1"></a>

<strong>a)</strong> Initially the configuration is \[s<sub>0</sub>\]0101. Using the first five-tuple, the machine next enters configuration 0\[s<sub>1</sub>\]101. Thereafter it proceeds as follows: 0\[s<sub>1</sub>\]101 → 01\[s<sub>1</sub>\]01 → 011\[s<sub>2</sub>\]1. Since there is no five-tuple for this combination (in state s<sub>2</sub> reading a 1), the machine halts. Thus (the nonblank portion of) the final tape reads 0111.

<a id="b2"></a>

<strong>b)</strong> \[s<sub>0</sub>\]111 → \[s<sub>1</sub>\]B011 → 0\[s<sub>2</sub>\]011 → halt; final tape 0011

<a id="b3"></a>

<strong>c)</strong> \[s<sub>0</sub>\]00B00 → 0\[s<sub>1</sub>\]0B00 → 01\[s<sub>2</sub>\]B00 → 010\[s<sub>3</sub>\]00 → halt; final tape 01000

<a id="b4"></a>

<strong>d)</strong> \[s<sub>0</sub>\]B → 1\[s<sub>1</sub>\]B → 10\[s<sub>2</sub>\]B → 100\[s<sub>3</sub>\]B → halt; final tape 100

<a id="b5"></a>

<strong>4. a)</strong> The machine starts in state s<sub>0</sub> and sees the first 1. Therefore using the first five-tuple, it replaces the 1 by a 1 (i.e., leaves it unchanged), moves to the right, and stays in state s<sub>0</sub>. Now it sees the 0, so, using the second five-tuple, it replaces the 0 by a 1, moves to the right, and stays in state s<sub>0</sub>. When it sees the second 1, it again leaves it unchanged, moves to the right, and stays in state s<sub>0</sub>. Now it reads the blank, so, using the third five-tuple, it leaves the blank alone, moves left, and enters state s<sub>1</sub>. At this point it sees the 1 and so leaves it alone and enters state s<sub>2</sub> (using the fourth five-tuple). Since there are no five-tuples telling the machine what to do in state s<sub>2</sub>, it halts. Note that 111 is on the tape, and the input was accepted, because s<sub>2</sub> is a final state.

[原题](dm-13-5.md#b111)

<a id="b6"></a>

<strong>b)</strong> This is essentially the same as part (a). Every 0 on the tape is changed to a 1 (and the 1’s are left unchanged), and the input is accepted. (The only exception is that if the input is initially blank, then the machine will, after one transition, be in state s<sub>1</sub> looking at a blank and have no five-tuple to apply. Therefore it will halt without accepting.)

<a id="b7"></a>

<strong>6.</strong> We need to scan from left to right, leaving things unchanged, until we come to the blank. The five-tuples (s<sub>0</sub>, 0, s<sub>0</sub>, 0, R) and (s<sub>0</sub>, 1, s<sub>0</sub>, 1, R) do this. One more five-tuple will take care of adding the new bit: (s<sub>0</sub>, B, s<sub>1</sub>, 1, R).

[原题](dm-13-5.md#b117)

<a id="b8"></a>

<strong>8.</strong> We can do this with just one state. The five-tuples are (s<sub>0</sub>, 0, s<sub>0</sub>, 1, R) and (s<sub>0</sub>, 1, s<sub>0</sub>, 1, R). When the input is exhausted, the machine just halts.

[原题](dm-13-5.md#b119)

<a id="b9"></a>

<strong>10.</strong> We need to have the machine look for a pair of consecutive 1’s. The following five-tuples will do that: (s<sub>0</sub>, 0, s<sub>0</sub>, 0, R), (s<sub>0</sub>, 1, s<sub>1</sub>, 1, R), (s<sub>1</sub>, 0, s<sub>0</sub>, 0, R), and (s<sub>1</sub>, 1, s<sub>2</sub>, 0, L). Once the machine is in state s<sub>2</sub>, it has just replaced the second 1 in the first pair of consecutive 1’s with a 0 and backed up to the first 1 in this pair. Thus the five-tuple (s<sub>2</sub>, 1, s<sub>3</sub>, 0, R) will complete the job.

[原题](dm-13-5.md#b121)

<a id="b10"></a>

<strong>12.</strong> We can stay in state s<sub>0</sub> until we have hit the first 1; then stay in state s<sub>1</sub> until we have hit the second 1. At that point we can enter state s<sub>2</sub> which will be an accepting state. If we come to the final blank while still in states s<sub>0</sub> or s<sub>1</sub>, then we will not accept. The five-tuples are simply (s<sub>0</sub>, 0, s<sub>0</sub>, 0, R), (s<sub>0</sub>, 1, s<sub>1</sub>, 1, R), (s<sub>1</sub>, 0, s<sub>1</sub>, 0, R), and (s<sub>1</sub>, 1, s<sub>2</sub>, 1, R).

[原题](dm-13-5.md#b123)

<a id="b11"></a>

<strong>14.</strong> We use the notation mentioned in the solution to Exercise 2. The tape contents are the symbols shown in each configuration, without the state.

[原题](dm-13-5.md#b125)

<a id="b12"></a>

<strong>a)</strong> \[s<sub>0</sub>\]0011 → M\[s<sub>1</sub>\]011 → M0\[s<sub>1</sub>\]11 → M01\[s<sub>1</sub>\]1 → M011\[s<sub>1</sub>\]B → M01\[s<sub>2</sub>\]1 → M0\[s<sub>3</sub>\]1M → M\[s<sub>3</sub>\]01M → \[s<sub>4</sub>\]M01M → M\[s<sub>0</sub>\]01M → MM\[s<sub>1</sub>\]1M → MM1\[s<sub>1</sub>\]M → MM\[s<sub>2</sub>\]1M → M\[s<sub>3</sub>\]MMM → MM\[s<sub>5</sub>\]MM → MMM\[s<sub>6</sub>\]M → halt and accept

<a id="b13"></a>

<strong>b)</strong> \[s<sub>0</sub>\]00011 → M\[s<sub>1</sub>\]0011 → M0\[s<sub>1</sub>\]011 → M00\[s<sub>1</sub>\]11 → M001\[s<sub>1</sub>\]1 → M0011\[s<sub>1</sub>\]B → M001\[s<sub>2</sub>\]1 → M00\[s<sub>3</sub>\]1M → M0\[s<sub>3</sub>\]01M → M\[s<sub>4</sub>\]001M → \[s<sub>4</sub>\]M001M → M\[s<sub>0</sub>\]001M → MM\[s<sub>1</sub>\]01M → MM0\[s<sub>1</sub>\]1M → MM01\[s<sub>1</sub>\]M → MM0\[s<sub>2</sub>\]1M → MM\[s<sub>3</sub>\]0MM → M\[s<sub>4</sub>\]M0MM → MM\[s<sub>0</sub>\]0MM → MMM\[s<sub>1</sub>\]MM → MM\[s<sub>2</sub>\]MMM → halt and reject

<a id="b14"></a>

<strong>c)</strong> \[s<sub>0</sub>\]101100 → halt and reject

<a id="b15"></a>

<strong>d)</strong> \[s<sub>0</sub>\]000111 → M\[s<sub>1</sub>\]00111 → M0\[s<sub>1</sub>\]0111 → M00\[s<sub>1</sub>\]111 → M001\[s<sub>1</sub>\]11 → M0011\[s<sub>1</sub>\]1 → M00111\[s<sub>1</sub>\]B → M0011\[s<sub>2</sub>\]1 → M001\[s<sub>3</sub>\]1M → M00\[s<sub>3</sub>\]11M → M0\[s<sub>3</sub>\]011M → M\[s<sub>4</sub>\]0011M → \[s<sub>4</sub>\]M0011M → M\[s<sub>0</sub>\]0011M → MM\[s<sub>1</sub>\]011M → MM0\[s<sub>1</sub>\]11M → MM01\[s<sub>1</sub>\]1M → MM011\[s<sub>1</sub>\]M → MM01\[s<sub>2</sub>\]1M → MM0\[s<sub>3</sub>\]1MM → MM\[s<sub>3</sub>\]01MM → M\[s<sub>4</sub>\]M01MM → MM\[s<sub>0</sub>\]01MM → MMM\[s<sub>1</sub>\]1MM → MMM1\[s<sub>1</sub>\]MM → MMM\[s<sub>2</sub>\]1MM → MM\[s<sub>3</sub>\]MMMM → MMM\[s<sub>5</sub>\]MMM → MMMM\[s<sub>6</sub>\]MM → halt and accept

<a id="b16"></a>

<strong>16.</strong> This task is similar to the task accomplished in Example 3. There is one sense in which it is simpler: since we are allowing n = 0, we do not need to make any special efforts to reject the empty string. There is one sense, of course, in which it is harder, namely the need to change two 0’s to M’s at the left for every one 1 changed to an M at the right. The following five-tuples should accomplish the job: (s<sub>0</sub>, 0, s<sub>1</sub>, M, R), (s<sub>0</sub>, B, s<sub>5</sub>, B, R), (s<sub>0</sub>, M, s<sub>5</sub>, M, R), (s<sub>1</sub>, 0, s<sub>2</sub>, M, R), (s<sub>2</sub>, 0, s<sub>2</sub>, 0, R), (s<sub>2</sub>, 1, s<sub>2</sub>, 1, R), (s<sub>2</sub>, M, s<sub>3</sub>, M, L), (s<sub>2</sub>, B, s<sub>3</sub>, B, L), (s<sub>3</sub>, 1, s<sub>4</sub>, M, L), (s<sub>4</sub>, 0, s<sub>4</sub>, 0, L), (s<sub>4</sub>, 1, s<sub>4</sub>, 1, L), (s<sub>4</sub>, M, s<sub>0</sub>, M, R).

[原题](dm-13-5.md#b131)

<a id="b17"></a>

<strong>18.</strong> This is pretty simple, since all we need to do is to put in two extra 1’s. The following five-tuples will do the job: (s<sub>0</sub>, 1, s<sub>1</sub>, 1, L), (s<sub>1</sub>, B, s<sub>2</sub>, 1, L), (s<sub>2</sub>, B, s<sub>3</sub>, 1, L).

[原题](dm-13-5.md#b133)

<a id="b18"></a>

<strong>20.</strong> We want to erase 1’s in sets of three, as long as there are at least four 1’s left. We can accomplish this by first checking for the presence of the four 1’s, then erasing them, and then repositioning the tape head to repeat this task. The following five-tuples will do the job: (s<sub>0</sub>, 1, s<sub>1</sub>, 1, R), (s<sub>1</sub>, 1, s<sub>2</sub>, 1, R), (s<sub>2</sub>, 1, s<sub>3</sub>, 1, R), (s<sub>3</sub>, 1, s<sub>4</sub>, 1, L), (s<sub>4</sub>, 1, s<sub>5</sub>, B, L), (s<sub>5</sub>, 1, s<sub>6</sub>, B, L), (s<sub>6</sub>, 1, s<sub>7</sub>, B, R), (s<sub>7</sub>, B, s<sub>8</sub>, B, R), (s<sub>8</sub>, B, s<sub>0</sub>, B, R).

[原题](dm-13-5.md#b135)

<a id="b19"></a>

<strong>22.</strong> We start with a string of n + 1 1’s, and we want to end up with a string of 2n + 1 1’s. Our idea will be to replace the last 1 with a 0, then for each 1 to the left of the 0, write a new 1 to the right of the 0. To keep track of which 1’s we have processed so far, we will change each left-side 1 with a 0 as we process it. At the end, we will change all the 0’s back to 1’s. Basically our states will mean the following (“first” means “first encountered”): s<sub>0</sub>, scan right for last 1; s<sub>1</sub>, change the last 1 to 0; s<sub>2</sub>, scan left to first 1; s<sub>3</sub>, scan right for end of tape (having replaced the 1 where we started with a 0) and add a 1 at the end; s<sub>4</sub>, scan left to first 0; s<sub>5</sub>, replace the remaining 0’s with 1’s; s<sub>6</sub>, halt.

[原题](dm-13-5.md#b137)

<a id="b20"></a>

The needed five-tuples are as follows: (s<sub>0</sub>, 1, s<sub>0</sub>, 1, R), (s<sub>0</sub>, B, s<sub>1</sub>, B, L), (s<sub>1</sub>, 1, s<sub>2</sub>, 0, L), (s<sub>2</sub>, 0, s<sub>2</sub>, 0, L), (s<sub>2</sub>, 1, s<sub>3</sub>, 0, R), (s<sub>2</sub>, B, s<sub>5</sub>, B, R), (s<sub>3</sub>, 0, s<sub>3</sub>, 0, R), (s<sub>3</sub>, 1, s<sub>3</sub>, 1, R), (s<sub>3</sub>, B, s<sub>4</sub>, 1, L), (s<sub>4</sub>, 1, s<sub>4</sub>, 1, L), (s<sub>4</sub>, 0, s<sub>2</sub>, 0, L), (s<sub>5</sub>, 0, s<sub>5</sub>, 1, R), (s<sub>5</sub>, 1, s<sub>6</sub>, 1, R), (s<sub>5</sub>, B, s<sub>6</sub>, B, R).

<a id="b21"></a>

<strong>24.</strong> We need to erase the first input, then replace the asterisk by a 1 and write one more 1. This straightforward task can be done with the following five-tuples: (s<sub>0</sub>, 1, s<sub>0</sub>, B, R), (s<sub>0</sub>, ∗, s<sub>1</sub>, 1, L), (s<sub>1</sub>, B, s<sub>2</sub>, 1, L).

[原题](dm-13-5.md#b139)

<a id="b22"></a>

<strong>26.</strong> Since the number n is represented by n + 1 1’s, we need to be a little careful here. The most straightforward approach is to replace the middle asterisk by a 1 and erase one 1 from each end of the input. The following five-tuples will do the job: (s<sub>0</sub>, 1, s<sub>1</sub>, B, R), (s<sub>1</sub>, 1, s<sub>1</sub>, 1, R), (s<sub>1</sub>, ∗, s<sub>2</sub>, 1, R), (s<sub>2</sub>, 1, s<sub>2</sub>, 1, R), (s<sub>2</sub>, B, s<sub>3</sub>, B, L), (s<sub>3</sub>, 1, s<sub>4</sub>, B, R).

[原题](dm-13-5.md#b141)

<a id="b23"></a>

<strong>28.</strong> The discussion in the preamble tells how to take the machines from Exercises 18 and 23 and create a new machine. The only catch is that the tape head needs to be back at the leftmost 1. Suppose that s<sub>m</sub>, where m is the largest index, is the state in which the Turing machine for Exercise 18 halts after completing its work, and suppose that we have designed that machine so that when the machine halts the tape head is reading the leftmost 1 of the answer. Then we renumber each state in the machine for Exercise 23 by adding m to each subscript, and take the union of the two sets of five-tuples.

[原题](dm-13-5.md#b144)

<a id="b24"></a>

<strong>30.</strong> A decision problem is one with a yes/no answer. These are all decision problems except for part (c); in that case, the answer is a vertex number rather than “yes” or “no.”

[原题](dm-13-5.md#b150)

<a id="b25"></a>

<strong>32.</strong> The technical details here are rather messy. The reader should consult the article on the busy beaver problem in A. K. Dewdney’s <em>The New Turing Omnibus:</em> 66 <em>Excursions in Computer Science</em> (Freeman, 1993); further references are given there.

[原题](dm-13-5.md#b158)
