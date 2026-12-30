# 13.2 Finite-State Machines with Output

原版第 5–8 页 · [中文](../zh/dm-sup-13-2.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> In each case we need to write down, in a table, all the information contained in the arrows in the diagram. In part (a), for example, there are arrows from state s<sub>1</sub> to s<sub>1</sub> labeled 1, 0 and from s<sub>1</sub> to s<sub>2</sub> labeled 0, 0. Therefore the row of our table for this machine that gives the information for transitions from s<sub>1</sub> shows that on input 1 the transition is to state s<sub>1</sub> and the output is 0, and on input 0 the transition is to state s<sub>2</sub> and the output is 0.

[原题](dm-13-2.md#b68)

<a id="b1"></a>

<table><thead><tr><th><strong>a)</strong></th><th colspan="2">Next State</th><th colspan="2">Output</th></tr><tr><th>State</th><th>0</th><th>1</th><th>0</th><th>1</th></tr></thead><tbody><tr><th><span>s<sub>0</sub></span></th><td><span>s<sub>1</sub></span></td><td><span>s<sub>2</sub></span></td><td><span>0</span></td><td><span>1</span></td></tr><tr><th><span>s<sub>1</sub></span></th><td><span>s<sub>2</sub></span></td><td><span>s<sub>1</sub></span></td><td><span>0</span></td><td><span>0</span></td></tr><tr><th><span>s<sub>2</sub></span></th><td><span>s<sub>2</sub></span></td><td><span>s<sub>0</sub></span></td><td><span>1</span></td><td><span>0</span></td></tr></tbody></table>

<a id="b2"></a>

<table><thead><tr><th><strong>b)</strong></th><th colspan="2">Next State</th><th colspan="2">Output</th></tr><tr><th>State</th><th>0</th><th>1</th><th>0</th><th>1</th></tr></thead><tbody><tr><th><span>s<sub>0</sub></span></th><td><span>s<sub>1</sub></span></td><td><span>s<sub>2</sub></span></td><td><span>1</span></td><td><span>0</span></td></tr><tr><th><span>s<sub>1</sub></span></th><td><span>s<sub>0</sub></span></td><td><span>s<sub>3</sub></span></td><td><span>1</span></td><td><span>0</span></td></tr><tr><th><span>s<sub>2</sub></span></th><td><span>s<sub>3</sub></span></td><td><span>s<sub>0</sub></span></td><td><span>0</span></td><td><span>0</span></td></tr><tr><th><span>s<sub>3</sub></span></th><td><span>s<sub>1</sub></span></td><td><span>s<sub>2</sub></span></td><td><span>1</span></td><td><span>1</span></td></tr></tbody></table>

<a id="b3"></a>

<table><thead><tr><th><strong>c)</strong></th><th colspan="2">Next State</th><th colspan="2">Output</th></tr><tr><th>State</th><th>0</th><th>1</th><th>0</th><th>1</th></tr></thead><tbody><tr><th><span>s<sub>0</sub></span></th><td><span>s<sub>3</sub></span></td><td><span>s<sub>1</sub></span></td><td><span>0</span></td><td><span>1</span></td></tr><tr><th><span>s<sub>1</sub></span></th><td><span>s<sub>0</sub></span></td><td><span>s<sub>1</sub></span></td><td><span>0</span></td><td><span>1</span></td></tr><tr><th><span>s<sub>2</sub></span></th><td><span>s<sub>3</sub></span></td><td><span>s<sub>1</sub></span></td><td><span>0</span></td><td><span>1</span></td></tr><tr><th><span>s<sub>3</sub></span></th><td><span>s<sub>1</sub></span></td><td><span>s<sub>3</sub></span></td><td><span>0</span></td><td><span>0</span></td></tr></tbody></table>

<a id="b4"></a>

<strong>4. a)</strong> The machine starts in state s<sub>0</sub>. On input 1 it moves to state s<sub>2</sub> and outputs 0. The next three inputs (all 0’s) drive it to s<sub>3</sub>, then s<sub>1</sub>, then back to s<sub>0</sub>, with outputs 011. The final 1 drives it back to s<sub>2</sub> and outputs 0 again. So the output generated is 00110.

[原题](dm-13-2.md#b80)

<a id="b5"></a>

<strong>b)</strong> The machine starts in state s<sub>0</sub>. On input 1 it moves to state s<sub>2</sub> and outputs 1. The next three inputs (all 0’s) keep it at s<sub>2</sub>, outputting 1 each time. The final 1 drives it back to s<sub>0</sub> and outputs 0. So the output generated is 11110.

<a id="b6"></a>

<strong>c)</strong> The machine starts in state s<sub>0</sub>. Since the first input symbol is 1, the machine goes to state s<sub>1</sub> and gives 1 as output. The next input symbol is 0, so the machine moves back to state s<sub>0</sub> and gives 0 as output. The third input is 0, so the machine moves to state s<sub>3</sub> and gives 0 as output. The fourth input is 0, so the machine moves to state s<sub>1</sub> and gives 0 as output. The fifth input is 1, so the machine stays in state s<sub>1</sub> and gives 1 as output. Thus the output is 10001.

<a id="b7"></a>

<strong>6. a)</strong> The machine starts in state s<sub>0</sub>. On input 0 it moves to state s<sub>1</sub> and outputs 1. On the next three inputs it stays in state s<sub>1</sub> and outputs 1. Therefore the output is 1111.

[原题](dm-13-2.md#b88)

<a id="b8"></a>

<strong>b)</strong> The machine starts in state s<sub>0</sub>. On input 1 it moves to state s<sub>3</sub> and outputs 0. Then on the next input, which is 0, it moves to state s<sub>1</sub> and outputs 0. The next four moves are to states s<sub>2</sub>, s<sub>3</sub>, s<sub>0</sub>, and s<sub>1</sub>, with outputs 1001. Thus the answer is 001001.

<a id="b9"></a>

<strong>c)</strong> The idea is the same as in the other parts. The answer is 00110000110.

<a id="b10"></a>

<strong>8.</strong> We need 9 states. The middle row of states in our picture correspond to no quarters or nickels having been deposited. The top row takes care of the cases in which a nickel has been deposited, and the bottom row handles the cases in which a quarter has been deposited. The columns record the number of dimes (0, 1, or 2). The transitions back to state s<sub>0</sub> are shown as leading off into open space to avoid clutter. Furthermore to avoid clutter we have not drawn six loops, namely loops at states s<sub>3</sub>, s<sub>4</sub>, and s<sub>5</sub> on input N (since additional nickels are not recorded), and loops at states s<sub>6</sub>, s<sub>7</sub>, and s<sub>8</sub> on input Q (since additional quarters are not recorded). We do not show the output, since there is none except for all the transitions back to state s<sub>0</sub>; there the output is “unlock the door.” The letters stand for the obvious coins.

[原题](dm-13-2.md#b93)

<a id="b11"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 6](../../assets/dm-sup/17-006-001.svg)

<a id="b12"></a>

<strong>10.</strong> We need only two states, since the action depends only on the parity of the number of bits we have read in so far. Transitions from state s<sub>0</sub> to state s<sub>1</sub> are made on the odd-numbered bits, so there we output the same bit as the input. The transitions back to s<sub>0</sub> are made on the even-numbered bits, and there we make the output opposite to the input.

[原题](dm-13-2.md#b95)

<a id="b13"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 6](../../assets/dm-sup/17-006-002.svg)

<a id="b14"></a>

<strong>12.</strong> To avoid having the machine being too complex, we will keep the model very simple, assuming that the lock opens if and only if the input is (10, R, 1)(8, L, 2)(37, R, 1). In our picture, the “input” A stands for all the inputs other than the inputs shown leading elsewhere. The output 0 means nothing happens; the output U means the lock is unlocked. If we wished to make our model more realistic, we could, for instance, allow the input (10, R, 1)(8, L, 1)(8, L, 1)(37, R, 1) to open the lock, as well as, say, (10, R, 1)(8, L, 2)(30, R, 1)(37, R, 1) (assuming the numbers on the dial are arranged counterclockwise).

[原题](dm-13-2.md#b97)

<a id="b15"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 7](../../assets/dm-sup/17-007-001.svg)

<a id="b16"></a>

<strong>14.</strong> The picture for this machine would be a little cumbersome to draw; it has 25 states. Instead, we will describe the machine verbally. We assume that possible inputs are the digits 0 through 9. We will let s<sub>0</sub> be the start state. States s<sub>1</sub>, s<sub>2</sub>, s<sub>3</sub>, and s<sub>4</sub> will be the states reached after the user has entered the successive digits of the correct password, so on the transition from s<sub>3</sub> to s<sub>4</sub>, the output is the welcome screen. No output is given for the transitions from s<sub>0</sub> to s<sub>1</sub>, from s<sub>1</sub> to s<sub>2</sub>, or from s<sub>2</sub> to s<sub>3</sub>. States s<sub>11</sub>, s<sub>12</sub>, s<sub>13</sub>, and s<sub>14</sub> will correspond to wrong digits. Thus there is a transition from s<sub>0</sub> to s<sub>11</sub> if the first digit is wrong, from s<sub>1</sub> to s<sub>12</sub> if the second digit is wrong, and so on. There are transitions from s<sub>11</sub> to s<sub>12</sub> to s<sub>13</sub> to s<sub>14</sub> on all inputs. No output is given for the transitions to s<sub>11</sub>, s<sub>12</sub>, or s<sub>13</sub>. On transition to s<sub>14</sub> an error message is given.

[原题](dm-13-2.md#b99)

<a id="b17"></a>

Now state s<sub>14</sub> plays the role of s<sub>0</sub>, with eight more states to take care of the user’s second attempt at a correct password, either terminating in a successful sign-on (say, state s<sub>104</sub>) or another failure (say, state s<sub>114</sub>). Then another set of eight states takes care of the third attempt. State s<sub>214</sub> is the last straw—transitions to it tell the user that the account is locked.

<a id="b18"></a>

<strong>16.</strong> We need just three states, to keep track of the remainder when the number of bits read so far is divided by 3. We output 1 when we enter the state s<sub>0</sub> (remainder equals 0).

[原题](dm-13-2.md#b102)

<a id="b19"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 7](../../assets/dm-sup/17-007-002.svg)

<a id="b20"></a>

<strong>18.</strong> Here we just need to keep track of the number of consecutive 1’s most recently encountered.

[原题](dm-13-2.md#b104)

<a id="b21"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 8](../../assets/dm-sup/17-008-001.svg)

<a id="b22"></a>

<strong>20.</strong> We draw the diagram just as we draw diagrams for finite-state machines with output, except that the transitions are labeled with just an input (since no outputs are associated with the transitions), and each state is labeled with an output. For example, since the table tells us that the output of state s<sub>2</sub> is 1, we write a 1 next to state s<sub>2</sub>; and since the transition from state s<sub>3</sub> on input 1 is to state s<sub>0</sub>, we draw an arrow from s<sub>3</sub> to s<sub>0</sub> labeled 1.

[原题](dm-13-2.md#b107)

<a id="b23"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 8](../../assets/dm-sup/17-008-002.svg)

<a id="b24"></a>

<strong>22.</strong> Note that the output for a Moore machine is one bit longer than the input: it always starts with the output for state s<sub>0</sub> (which is 0 for this machine).

[原题](dm-13-2.md#b111)

<a id="b25"></a>

<strong>a)</strong> The states that are encountered, after s<sub>0</sub>, are s<sub>0</sub>, s<sub>2</sub>, s<sub>2</sub>, and s<sub>1</sub>, in that order. Therefore the output is 00111.

<a id="b26"></a>

<strong>b)</strong> The states visited are s<sub>2</sub>, s<sub>1</sub>, s<sub>0</sub>, s<sub>2</sub>, s<sub>1</sub>, s<sub>0</sub>, in that order (after the initial state). Therefore the output is 0110110.

<a id="b27"></a>

<strong>c)</strong> The procedure is similar to the other parts. The answer is 011001100110.

<a id="b28"></a>

<strong>24.</strong> The machine is shown here. Note that state s<sub>i</sub> represents the condition that the number of symbols read in so far is congruent to i modulo 4. Thus we make the output 1 at state s<sub>0</sub> and 0 for each of the other states. Each arrow, labeled 0, 1, stands for two arrows with the same beginning and end, one labeled 0 and one labeled 1.

[原题](dm-13-2.md#b116)

<a id="b29"></a>

![Diagram · 13.2 Finite-State Machines with Output · p. 8](../../assets/dm-sup/17-008-003.svg)
