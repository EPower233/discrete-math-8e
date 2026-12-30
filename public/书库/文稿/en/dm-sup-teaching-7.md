# Chapter 7 · Discrete Probability

原版第 22–24 页 · [中文](../zh/dm-sup-teaching-7.md) · [目录](../目录.md)

[教材](dm-7-intro.md#b0)

<a id="b0"></a>

<strong>Overview:</strong> The goal of [Chapter 7](dm-7-intro.md) is to develop basic concepts of discrete probability, including conditional probability and expected values, and we show how to use these concepts to study the average case complexity of an algorithm.

<a id="b1"></a>

### 7.1 An Introduction to Discrete Probability

[教材](dm-7-1.md#b0)

<a id="b2"></a>

<strong>Goals:</strong> To introduce discrete probability theory.

<a id="b3"></a>

<strong>Prerequisites:</strong> Chapters 1 and 2 and [Sections 3.3](dm-3-3.md), [5.1](dm-5-1.md)–[5.2](dm-5-2.md), and [6.3](dm-6-3.md)–[6.4](dm-6-4.md).

<a id="b4"></a>

<strong>Advice:</strong> Students in a first course in discrete mathematics should be exposed to the concept of probability. There are many reasons why probability is important for all students, but it is particularly important for computer science students, who need to understand the concept of the average-case complexity of an algorithm, a topic covered in [Section 7.4](dm-7-4.md).

<a id="b5"></a>

Probability can be illustrated in an appealing way by discussing how it applies to lotteries and to card games. Students enjoy learning how to compute the odds of winning the “pick six” lottery by picking six correct numbers out of the first n positive integers where n is between 40 and 50. If you calculate probabilities from poker, make sure that all your students know the contents of a standard deck of cards, what the 13 kinds of cards are, and what the four suits are. Finding the probability of a full house involves some careful counting; it is done in Example 6. Subtle aspects of probabilistic reasoning are illustrated by the notorious Monty Hall Three Door Puzzle (Example 10). Exploring correct and incorrect lines of reasoning involving this puzzle can be quite instructive.

<a id="b6"></a>

<strong>Exercises:</strong> Exercises 8–20 ask for the probability of various kinds of poker hands. Exercise 35 asks for an analysis of different bets in roulette, and Exercises 38–41 are about various lotteries. Exercise 42 introduces the concept of independent events. Exercise 45 is of historical interest— it poses the famous problem that lead to the development of probability theory in the 17th century.

<a id="b7"></a>

### 7.2 Probability Theory

[教材](dm-7-2.md#b0)

<a id="b8"></a>

<strong>Goals:</strong> To introduce important concepts from discrete probability, including conditional probability, independence, random variables, and the binomial distribution. To introduce the notions of probabilistic algorithms and the probabilistic method.

<a id="b9"></a>

<strong>Prerequisites:</strong> [Section 7.1](dm-7-1.md) and its prerequisites.

<a id="b10"></a>

<strong>Advice:</strong> Describe the rules that probabilities of finitely many outcomes must obey. Then show how these rules are met by probabilities determined using Laplace’s definition. Examples 3 and 4 determine the conditional probabilities of events, and Examples 5, 6, and 7 deal with independence of events.

<a id="b11"></a>

Be sure to cover the famous birthday problem (Example 13) and its extension to computing the probability of collisions in hashing functions (Example 14). You may want to introduce probabilistic algorithms; Example 16, which covers probabilistic primality testing, is important for generating large primes for cryptographic applications.

<a id="b12"></a>

You may want to introduce the probabilistic method, which shows how probability theory can be used in nonconstructive existence proofs. Theorem 4 illustrates how this method can be used to establish a lower bound on some Ramsey numbers.

<a id="b13"></a>

<strong>Exercises:</strong> Exercises 18–22 involve variations of the birthday problem. Exercises 36–37 establish a formula for the probability of the union of pairwise disjoint events. Exercises 39 provides another example of how the probabilistic method is used. Exercise 40 describes a probabilistic algorithm for determining whether a permutation of the integers 1 through n has already been sorted.

<a id="b14"></a>

### 7.3 Bayes’ Theorem

[教材](dm-7-3.md#b0)

<a id="b15"></a>

<strong>Goals:</strong> To introduce Bayes’ Theorem and to demonstrate how it can be applied to solve problems involving conditional probabilities. Also, to illustrate how Bayes’ Theorem can be used to construct spam filters.

<a id="b16"></a>

<strong>Prerequisites:</strong> [Sections 7.1](dm-7-1.md) and [7.2](dm-7-2.md) and their prerequisites.

<a id="b17"></a>

<strong>Advice:</strong> Use Example 1 to motivate the key concept behind Bayes’ Theorem that makes it so useful, namely that extra information allows you to derive a more realistic estimate of the probability that a particular event occurs. Then state Bayes’ Theorem. I recommend that you prove this important theorem in your course; its proof is straightforward and relatively short and uses basic notions from probability theory. After covering Bayes’ Theorem, present Example 2, which shows how it can be used to realistically interpret the results of a diagnostic medical test. Make sure to mention explicitly the notion of a false positive, as well as the notion of a false negative.

<a id="b18"></a>

If you cover this section, be sure to cover the application of Bayes’ Theorem to spam filters. Explain how to develop the formulae here that estimate the probability that a message is spam based on the appearance of certain words in the message. Be sure to describe the assumptions needed to derive these formulae.

<a id="b19"></a>

<strong>Exercises:</strong> Exercises 5–10 require the use of Bayes’ Theorem to find probabilities of true positives, false positives, true negatives, and false negatives of different types of drug tests and diagnostic tests. Exercise 15 shows how Bayes’ Theorem can be used to solve the Monty Hall puzzle. Exercises 18–23 involve the use of Bayes’ Theorem in spam filters.

<a id="b20"></a>

### 7.4 Expected Value and Variance

[教材](dm-7-4.md#b0)

<a id="b21"></a>

<strong>Goals:</strong> To introduce the concept of the expected value of a random variable. To show how the linearity of expectations can be used to solve a variety of problems. To show how expected values and their properties can be used to find the average case complexity of algorithms. To introduce the notion of the variance of a random variable and to introduce Chebyshev’s inequality.

<a id="b22"></a>

<strong>Prerequisites:</strong> [Sections 7.1](dm-7-1.md) and [7.2](dm-7-2.md) and their prerequisites.

<a id="b23"></a>

<strong>Advice:</strong> Describe how expected values are found; be sure to cover Theorem 1 and illustrate how it is used to compute expected values with Example 3 and in the proof of Theorem 2, which gives the expected number of success in n Bernoulli trials. Make sure to cover the linearity of expectations and illustrate the usefulness of this property by covering Examples 6 and 7, which find the expected number of hats returned correctly in the famous hatcheck problem and the expected number of inversions in a permutation.

<a id="b24"></a>

Explain how the properties of expected values are used in average-case complexity analysis. Cover Example 8, which finds the average-case complexity of linear search, or Example 9, which finds the average-case complexity of the insertion sort.

<a id="b25"></a>

Introduce the geometric distribution, which provides an example of an infinite sample space, and find the expectation of random variables that follow a geometric distribution (Theorem 4). Cover independence of random variables and Theorem 5, which states that the expected value of the product of independent random variables is the product of their expected values. Introduce the notion of the variance of a random variable and cover Bienaymé’s formula that shows that the variance of the sum of two independent random variables is the sum of their variances. Introduce Chebyshev’s inequality and explain how it is used.

<a id="b26"></a>

Instructors should note that probability generating functions and how they are used for calculating expected values and variances are introduced in the exercise set of [Section 8.4](dm-8-4.md).

<a id="b27"></a>

<strong>Exercises:</strong> Markov’s inequality is introduced in Exercise 37. The average-case complexity of a variant of bubble sort and the quick sort are studied in Exercises 41 and 42, respectively. The variance in the number of fixed elements in a random permutation is studied in Exercise 43. Covariance is introduced in Exercises 44–46.
