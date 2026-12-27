# Appendix 3 Pseudocode

原版第 977–982 页 · [中文](../zh/dm-app-3.md) · [目录](../目录.md)

[参校 · 中文第 8 版 · 附录 C 伪代码](../../references/dm.pdf#page=840)

<a id="b0"></a>

The algorithms in this text are described both in English and in <strong>pseudocode</strong>. Pseudocode is an intermediate step between an English language description of the steps of a procedure and a specification of this procedure using an actual programming language. The advantages of using pseudocode include the simplicity with which it can be written and understood and the ease of producing actual computer code (in a variety of programming languages) from the pseudocode. We will describe the particular types of <strong>statements</strong>, or high-level instructions, of the pseudocode that we will use. Each of these statements in pseudocode can be translated into one or more statements in a particular programming language, which in turn can be translated into one or more (possibly many) low-level instructions for a computer.

<a id="b1"></a>

This appendix describes the format and syntax of the pseudocode used in the text. This pseudocode is designed so that its basic structure resembles that of commonly used programming languages, such as C++ and Java, which are currently the most commonly taught programming languages. However, the pseudocode we use will be a lot looser than a formal programming language because a lot of English language descriptions of steps will be allowed.

<a id="b2"></a>

This appendix is not meant for formal study. Rather, it should serve as a reference guide for students when they study the descriptions of algorithms given in the text and when they write pseudocode solutions to exercises.

<a id="b3"></a>

## A3.1 Procedure Statements

<a id="b4"></a>

The pseudocode for an algorithm begins with a <strong>procedure</strong> statement that gives the name of an algorithm, lists the input variables, and describes what kind of variable each input is. For instance, the statement

<a id="b5"></a>

```
procedure maximum(L: list of integers)
```

<a id="b6"></a>

is the first statement in the pseudocode description of the algorithm, which we have named <em>maximum</em>, that finds the maximum of a list <em>L</em> of integers.

<a id="b7"></a>

## A3.2 Assignments and Other Types of Statements

<a id="b8"></a>

An assignment statement is used to assign values to variables. In an assignment statement the left-hand side is the name of the variable and the right-hand side is an expression that involves constants, variables that have been assigned values, or functions defined by procedures. The right-hand side may contain any of the usual arithmetic operations. However, in the pseudocode in this book it may include any well-defined operation, even if this operation can be carried out only by using a large number of statements in an actual programming language.

<a id="b9"></a>

The symbol := is used for assignments. Thus, an assignment statement has the form

<a id="b10"></a>

<em>variable</em> := <em>expression</em>

<a id="b11"></a>

For example, the statement

<a id="b12"></a>

<em>max</em> := <em>a</em>

<a id="b13"></a>

assigns the value of <em>a</em> to the variable <em>max</em>. A statement such as

<a id="b14"></a>

<em>x</em> := largest integer in the list <em>L</em>

<a id="b15"></a>

can also be used. This sets <em>x</em> equal to the largest integer in the list <em>L</em>. To translate this statement into an actual programming language would require more than one statement. Also, the instruction

<a id="b16"></a>

interchange <em>a</em> and <em>b</em>

<a id="b17"></a>

can be used to interchange <em>a</em> and <em>b</em>. We could also express this one statement with several assignment statements (see [Exercise 2](dm-app-3.md#b93)), but for simplicity, we will often prefer this abbreviated form of pseudocode.

<a id="b18"></a>

## A3.3 Comments

<a id="b19"></a>

In the pseudocode in this book, statements enclosed in curly braces are not executed. Such statements serve as comments or reminders that help explain how the procedure works. For instance, the statement

<a id="b20"></a>

{<em>x</em> is the largest element in <em>L</em>}

<a id="b21"></a>

can be used to remind the reader that at that point in the procedure the variable <em>x</em> equals the largest element in the list <em>L</em>.

<a id="b22"></a>

## A3.4 Conditional Constructions

<a id="b23"></a>

The simplest form of the conditional construction that we will use is

<a id="b24"></a>

<strong>if</strong> condition <strong>then</strong> statement

<a id="b25"></a>

or

<a id="b26"></a>

<strong>if</strong> condition <strong>then</strong>

<a id="b27"></a>

block of statements

<a id="b28"></a>

Here, the condition is checked, and if it is true, then the statement or block of statements given is carried out. In particular, the pseudocode

<a id="b29"></a>

<strong>if</strong> condition <strong>then</strong>

<a id="b30"></a>

statement 1

<a id="b31"></a>

statement 2

<a id="b32"></a>

statement 3

<a id="b33"></a>

$$
\vdots
$$

<a id="b34"></a>

statement <em>n</em>

<a id="b35"></a>

tells us that the statements in the block are executed sequentially if the condition is true.

<a id="b36"></a>

For example, in [Algorithm 1](dm-3-1.md#b21) in [Section 3.1](dm-3-1.md), which finds the maximum of a set of integers, we use a conditional statement to check whether <em>max &lt; a</em><sub><em>i</em></sub> for each variable; if it is, we assign the value of <em>a</em><sub><em>i</em></sub> to <em>max</em>.

<a id="b37"></a>

Often, we require the use of a more general type of construction. This is used when we wish to do one thing when the indicated condition is true, but another when it is false. We use the construction

<a id="b38"></a>

<strong>if</strong> condition <strong>then</strong> statement 1

<a id="b39"></a>

<strong>else</strong> statement 2

<a id="b40"></a>

Note that either one or both of statement 1 and statement 2 can be replaced with a block of statements.

<a id="b41"></a>

Sometimes, we require the use of an even more general form of a conditional. The general form of the conditional construction that we will use is

<a id="b42"></a>

<strong>if</strong> condition 1 <strong>then</strong> statement 1

<a id="b43"></a>

<strong>else if</strong> condition 2 <strong>then</strong> statement 2

<a id="b44"></a>

<strong>else if</strong> condition 3 <strong>then</strong> statement 3

<a id="b45"></a>

$$
\vdots
$$

<a id="b46"></a>

<strong>else if</strong> condition <em>n</em> <strong>then</strong> statement <em>n</em>

<a id="b47"></a>

<strong>else</strong> statement <em>n</em> + 1

<a id="b48"></a>

When this construction is used, if condition 1 is true, then statement 1 is carried out, and the program exits this construction. In addition, if condition 1 is false, the program checks whether condition 2 is true; if it is, statement 2 is carried out, and so on. Thus, if none of the first <em>n</em> − 1 conditions hold, but condition <em>n</em> does, statement <em>n</em> is carried out. Finally, if none of condition 1, condition 2, condition 3, … <em>,</em> condition <em>n</em> is true, then statement <em>n</em> + 1 is executed. Note that any of the <em>n</em> + 1 statements can be replaced by a block of statements.

<a id="b49"></a>

## A3.5 Loop Constructions

<a id="b50"></a>

There are two types of loop construction in the pseudocode in this book. The first is the “for” construction, which has the form

<a id="b51"></a>

<strong>for</strong> <em>variable</em> := <em>initial value</em> <strong>to</strong> <em>final value</em>

<a id="b52"></a>

statement

<a id="b53"></a>

or

<a id="b54"></a>

<strong>for</strong> <em>variable</em> := <em>initial value</em> <strong>to</strong> <em>final value</em>

<a id="b55"></a>

block of statements

<a id="b56"></a>

where <em>initial value</em> and <em>final value</em> are integers. Here, at the start of the loop, <em>variable</em> is assigned <em>initial value</em> if <em>initial value</em> is less than or equal to <em>final value</em>, and the statements at the end of this construction are carried out with this value of <em>variable</em>. Then <em>variable</em> is increased by one, and the statement, or the statements in the block, are carried out with this new value of <em>variable</em>. This is repeated until <em>variable</em> reaches <em>final value</em>. After the instructions are carried out with <em>variable</em> equal to <em>final value</em>, the algorithm proceeds to the next statement. When <em>initial value</em> exceeds <em>final value</em>, none of the statements in the loop is executed.

<a id="b57"></a>

We can use the “for” loop construction to find the sum of the positive integers from 1 to <em>n</em> with the following pseudocode.

<a id="b58"></a>

<em>sum</em> := 0

<a id="b59"></a>

<strong>for</strong> <em>i</em> := 1 <strong>to</strong> <em>n</em>

<a id="b60"></a>

<em>sum</em> := <em>sum</em> + <em>i</em>

<a id="b61"></a>

Also, the more general “for” statement, of the form

<a id="b62"></a>

<strong>for</strong> all elements with a certain property

<a id="b63"></a>

is used in this text. This means that the statement or block of statements that follow are carried out successively for the elements with the given property.

<a id="b64"></a>

The second type of loop construction that we will use is the “while” construction. This has the form

<a id="b65"></a>

<strong>while</strong> condition

<a id="b66"></a>

statement

<a id="b67"></a>

or

<a id="b68"></a>

<strong>while</strong> condition

<a id="b69"></a>

block of statements

<a id="b70"></a>

When this construction is used, the condition given is checked, and if it is true, the statements that follow are carried out, which may change the values of the variables that are part of the condition. If the condition is still true after these instructions have been carried out, the instructions are carried out again. This is repeated until the condition becomes false. As an example, we can find the sum of the integers from 1 to <em>n</em> using the following block of pseudocode including a “while” construction.

<a id="b71"></a>

<em>sum</em> := 0

<a id="b72"></a>

<strong>while</strong> <em>n &gt;</em> 0

<a id="b73"></a>

<em>sum</em> := <em>sum</em> + <em>n</em>

<a id="b74"></a>

<em>n</em> := <em>n</em> − 1

<a id="b75"></a>

Note that any “for” construction can be turned into a “while” construction (see [Exercise 3](dm-app-3.md#b94)). However, it is often easier to understand the “for” construction. So, when it makes sense, we will use the “for” construction in preference to the corresponding “while” construction.

<a id="b76"></a>

## A3.6 Loops within Loops

<a id="b77"></a>

Loops or conditional statements are often used within other loops or conditional statements. In the pseudocode used in this book, we use successive levels of indentation to indicate nested loops, which are loops within loops, and which blocks of commands correspond to which loops.

<a id="b78"></a>

## A3.7 Using Procedures in Other Procedures

<a id="b79"></a>

We can use a procedure from within another procedure (or within itself in a recursive program) simply by writing the name of this procedure followed by the inputs to this procedure. For instance,

<a id="b80"></a>

<em>max</em>(<em>L</em>)

<a id="b81"></a>

will carry out the procedure <em>max</em> with the input list <em>L</em>. After all the steps of this procedure have been carried out, execution carries on with the next statement in the procedure.

<a id="b82"></a>

## A3.8 Return Statements

<a id="b83"></a>

We use a <strong>return</strong> statement to show where a procedure produces output. A return statement of the form

<a id="b84"></a>

<strong>return</strong> <em>x</em>

<a id="b85"></a>

produces the current value of <em>x</em> as output. The output <em>x</em> can involve the value of one or more functions, including the same function under evaluation, but at a smaller value. For instance, the statement

<a id="b86"></a>

<strong>return</strong> <em>f</em> (<em>n</em> − 1)

<a id="b87"></a>

is used to call the algorithm with input of <em>n</em> − 1. This means that the algorithm is run again with input equal to <em>n</em> − 1.

<a id="b88"></a>

## Exercises

<a id="b89"></a>

<strong>1.</strong> What is the difference between the following blocks of two assignment statements?

[答案](dm-answers-a.md#b18)

<a id="b90"></a>

<em>a</em> := <em>b</em> <em>b</em> := <em>c</em>

<a id="b91"></a>

and

<a id="b92"></a>

<em>b</em> := <em>c</em> <em>a</em> := <em>b</em>

<a id="b93"></a>

<strong>2.</strong> Give a procedure using assignment statements to interchange the values of the variables <em>x</em> and <em>y</em>. What is the minimum number of assignment statements needed to do this?

[题解](dm-sup-a-3.md#b0)

<a id="b94"></a>

<strong>3.</strong> Show how a loop of the form

[答案](dm-answers-a.md#b19)

<a id="b95"></a>

<strong>for</strong> <em>i</em> := <em>initial value</em> <strong>to</strong> <em>final value</em> statement

<a id="b96"></a>

can be written using the “while” construction.
