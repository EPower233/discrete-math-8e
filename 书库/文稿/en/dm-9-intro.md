# Chapter 9 overview

原版第 623 页 · [中文](../zh/dm-9-intro.md) · [目录](../目录.md)

[样卷 1](dm-sup-test-9-1-q.md#b0) · [样卷 2](dm-sup-test-9-2-q.md#b0) · [题库](dm-sup-bank-9-q.md#b0) · [教学建议](dm-sup-teaching-9.md#b0)

参校 · 中文第 8 版 · 第 9 章　关系 · 第 531 页

<a id="b0"></a>

Relationships between elements of sets occur in many contexts. Every day we deal with relationships such as those between a business and its telephone number, an employee and his or her salary, a person and a relative, and so on. In mathematics we study relationships such as those between a positive integer and one that it divides, an integer and one that it is congruent to modulo 5, a real number and one that is larger than it, a real number <em>x</em> and the value <em>f</em> (<em>x</em>) where <em>f</em> is a function, and so on. Relationships such as that between a program and a variable it uses, and that between a computer language and a valid statement in this language, often arise in computer science. Relationships between elements of two sets are represented using the structure called a binary relation, which is just a subset of the Cartesian product of the sets. Relations can be used to solve problems such as determining which pairs of cities are linked by airline flights in a network, or finding a viable order for the different phases of a complicated project. We will introduce a number of different properties binary relations may enjoy.

<a id="b1"></a>

Relationships between elements of more than two sets arise in many contexts. These relationships can be represented by <em>n</em>-ary relations, which are collections of <em>n</em>-tuples. Such relations are the basis of the relational data model, the most common way to store information in computer databases. We will introduce the terminology used to study relational databases, define some important operations on them, and introduce the database query language SQL. We will conclude our brief study of <em>n</em>-ary relations and databases with an important application from data mining. In particular, we will show how databases of transactions, represented by <em>n</em>-ary relations, are used to measure the likelihood that someone buys a particular product from a store when they buy one or more other products.

<a id="b2"></a>

Two methods for representing relations, using square matrices and using directed graphs, consisting of vertices and directed edges, will be introduced and used in later sections of the chapter. We will also study relationships that have certain collections of properties that relations may enjoy. For example, in some computer languages, only the first 31 characters of the name of a variable matter. The relation consisting of ordered pairs of strings in which the first string has the same initial 31 characters as the second string is an example of a special type of relation, known as an equivalence relation. Equivalence relations arise throughout mathematics and computer science. Finally, we will study relations called partial orderings, which generalize the notion of the less than or equal to relation. For example, the set of all pairs of strings of English letters in which the second string is the same as the first string or comes after the first in dictionary order is a partial ordering.
