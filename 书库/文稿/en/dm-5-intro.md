# Chapter 5 overview

原版第 355 页 · [中文](../zh/dm-5-intro.md) · [目录](../目录.md)

[样卷 1](dm-sup-test-5-1-q.md#b0) · [样卷 2](dm-sup-test-5-2-q.md#b0) · [题库](dm-sup-bank-5-q.md#b0) · [教学建议](dm-sup-teaching-5.md#b0)

参校 · 中文第 8 版 · 第 5 章　归纳与递归 · 第 309 页

<a id="b0"></a>

Many mathematical statements assert that a property is true for all positive integers. Examples of such statements are that for every positive integer <em>n</em>: <em>n</em>! ≤ <em>n</em><sup><em>n</em></sup>, <em>n</em><sup>3</sup> − <em>n</em> is divisible by 3; a set with <em>n</em> elements has 2<sup><em>n</em></sup> subsets; and the sum of the first <em>n</em> positive integers is <em>n</em>(<em>n</em> + 1)∕2. A major goal of this chapter, and the book, is to provide a thorough understanding of mathematical induction, which is used to prove results of this kind.

<a id="b1"></a>

Proofs using mathematical induction have two parts. First, they show that the statement holds for the positive integer 1. Second, they show that if the statement holds for a positive integer then it must also hold for the next larger integer. Mathematical induction is based on the rule of inference that tells us that if <em>P</em>(1) and ∀<em>k</em>(<em>P</em>(<em>k</em>) → <em>P</em>(<em>k</em> + 1)) are true for the domain of positive integers, then ∀<em>nP</em>(<em>n</em>) is true. Mathematical induction can be used to prove a tremendous variety of results. Understanding how to read and construct proofs by mathematical induction is a key goal of learning discrete mathematics.

<a id="b2"></a>

In [Chapter 2](dm-2-intro.md) we explicitly defined sets and functions. That is, we described sets by listing their elements or by giving some property that characterizes these elements. We gave formulae for the values of functions. There is another important way to define such objects, based on mathematical induction. To define functions, some initial terms are specified, and a rule is given for finding subsequent values from values already known. (We briefly touched on this sort of definition in [Chapter 2](dm-2-intro.md) when we showed how sequences can be defined using recurrence relations.) Sets can be defined by listing some of their elements and giving rules for constructing elements from those already known to be in the set. Such definitions, called <em>recursive defini</em><em>tions,</em> are used throughout discrete mathematics and computer science. Once we have defined a set recursively, we can use a proof method called structural induction to prove results about this set.

<a id="b3"></a>

When a procedure is specified for solving a problem, this procedure must <em>always</em> solve the problem correctly. Just testing to see that the correct result is obtained for a set of input values does not show that the procedure always works correctly. The correctness of a procedure can be guaranteed only by proving that it always yields the correct result. The final section of this chapter contains an introduction to the techniques of program verification. This is a formal technique to verify that procedures are correct. Program verification serves as the basis for attempts under way to prove in a mechanical fashion that programs are correct.
