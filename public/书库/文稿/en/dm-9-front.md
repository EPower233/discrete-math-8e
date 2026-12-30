# Preface

原版第 9–15 页 · [中文](../zh/dm-9-front.md) · [目录](../目录.md)

参校 · 中文第 8 版 · 前言 · 第 6 页

<a id="b0"></a>

In writing this book, I was guided by my long-standing experience and interest in teaching discrete mathematics. For the student, my purpose was to present material in a precise, readable manner, with the concepts and techniques of discrete mathematics clearly presented and demonstrated. My goal was to show the relevance and practicality of discrete mathematics to students, who are often skeptical. I wanted to give students studying computer science all of the mathematical foundations they need for their future studies. I wanted to give mathematics students an understanding of important mathematical concepts together with a sense of why these concepts are important for applications. And most importantly, I wanted to accomplish these goals without watering down the material.

<a id="b1"></a>

For the instructor, my purpose was to design a flexible, comprehensive teaching tool using proven pedagogical techniques in mathematics. I wanted to provide instructors with a package of materials that they could use to teach discrete mathematics effectively and efficiently in the most appropriate manner for their particular set of students. I hope that I have achieved these goals.

<a id="b2"></a>

I have been extremely gratified by the tremendous success of this text, including its use by more than one million students around the world over the last 30 years and its translation into many different languages. The many improvements in the eighth edition have been made possible by the feedback and suggestions of a large number of instructors and students at many of the more than 600 North American schools, and at many universities in different parts of the world, where this book has been successfully used. I have been able to significantly improve the appeal and effectiveness of this book edition to edition because of the feedback I have received and the significant investments that have been made in the evolution of the book.

<a id="b3"></a>

This text is designed for a one- or two-term introductory discrete mathematics course taken by students in a wide variety of majors, including mathematics, computer science, and engineering. College algebra is the only explicit prerequisite, although a certain degree of mathematical maturity is needed to study discrete mathematics in a meaningful way. This book has been designed to meet the needs of almost all types of introductory discrete mathematics courses. It is highly flexible and extremely comprehensive. The book is designed not only to be a successful textbook, but also to serve as a valuable resource students can consult throughout their studies and professional life.

<a id="b4"></a>

## Goals of a Discrete Mathematics Course

<a id="b5"></a>

A discrete mathematics course has more than one purpose. Students should learn a particular set of mathematical facts and how to apply them; more importantly, such a course should teach students how to think logically and mathematically. To achieve these goals, this text stresses mathematical reasoning and the different ways problems are solved. Five important themes are interwoven in this text: mathematical reasoning, combinatorial analysis, discrete structures, algorithmic thinking, and applications and modeling. A successful discrete mathematics course should carefully blend and balance all five themes.

<a id="b6"></a>

1\. <em>Mathematical Reasoning:</em> Students must understand mathematical reasoning in order to read, comprehend, and construct mathematical arguments. This text starts with a discussion of mathematical logic, which serves as the foundation for the subsequent discussions of methods of proof. Both the science and the art of constructing proofs are addressed. The technique of mathematical induction is stressed through many different types of examples of such proofs and a careful explanation of why mathematical induction is a valid proof technique.

<a id="b7"></a>

2\. <em>Combinatorial Analysis:</em> An important problem-solving skill is the ability to count or enumerate objects. The discussion of enumeration in this book begins with the basic techniques of counting. The stress is on performing combinatorial analysis to solve counting problems and analyze algorithms, not on applying formulae.

<a id="b8"></a>

3\. <em>Discrete Structures:</em> A course in discrete mathematics should teach students how to work with discrete structures, which are the abstract mathematical structures used to represent discrete objects and relationships between these objects. These discrete structures include sets, permutations, relations, graphs, trees, and finite-state machines.

<a id="b9"></a>

4\. <em>Algorithmic Thinking:</em> Certain classes of problems are solved by the specification of an algorithm. After an algorithm has been described, a computer program can be constructed implementing it. The mathematical portions of this activity, which include the specification of the algorithm, the verification that it works properly, and the analysis of the computer memory and time required to perform it, are all covered in this text. Algorithms are described using both English and an easily understood form of pseudocode.

<a id="b10"></a>

5\. <em>Applications and Modeling:</em> Discrete mathematics has applications to almost every conceivable area of study. There are many applications to computer science and data networking in this text, as well as applications to such diverse areas as chemistry, biology, linguistics, geography, business, and the Internet. These applications are natural and important uses of discrete mathematics and are not contrived. Modeling with discrete mathematics is an extremely important problem-solving skill, which students have the opportunity to develop by constructing their own models in some of the exercises.

<a id="b11"></a>

## Changes in the Eighth Edition

<a id="b12"></a>

Although the seventh edition has been an extremely effective text, many instructors have requested changes to make the book more useful to them. I have devoted a significant amount of time and energy to satisfy their requests and I have worked hard to find my own ways to improve the book and to keep it up-to-date.

<a id="b13"></a>

The eighth edition includes changes based on input from more than 20 formal reviewers, feedback from students and instructors, and my insights. The result is a new edition that I expect will be a more effective teaching tool. Numerous changes in the eighth edition have been designed to help students learn the material. Additional explanations and examples have been added to clarify material where students have had difficulty. New exercises, both routine and challenging, have been added. Highly relevant applications, including many related to the Internet, to computer science, and to mathematical biology, have been added. The companion website has benefited from extensive development; it now provides extensive tools students can use to master key concepts and to explore the world of discrete mathematics. Furthermore, additional effective and comprehensive learning and assessment tools are available, complementing the textbook.

<a id="b14"></a>

I hope that instructors will closely examine this new edition to discover how it might meet their needs. Although it is impractical to list all the changes in this edition, a brief list that highlights some key changes, listed by the benefits they provide, may be useful.

<a id="b15"></a>

## Changes in the Eighth Edition

<a id="b16"></a>

This new edition of the book includes many enhancements, updates, additions, and edits, all designed to make the book a more effective teaching tool for a modern discrete mathematics course. Instructors who have used the book previously will notice overall changes that have been made throughout the book, as well as specific changes. The most notable revisions are described here.

<a id="b17"></a>

## Overall Changes

<a id="b18"></a>

<sup>▶</sup> Exposition has been improved throughout the book with a focus on providing more clarity to help students read and comprehend concepts.

<a id="b19"></a>

<sup>▶</sup> Many proofs have been enhanced by adding more details and explanations, and by reminding the reader of the proof methods used.

<a id="b20"></a>

<sup>▶</sup> New examples have been added, often to meet needs identified by reviewers or to illustrate new material. Many of these examples are found in the text, but others are available only on the companion website.

<a id="b21"></a>

<sup>▶</sup> Many new exercises, both routine and challenging, address needs identified by instructors or cover new material, while others strengthen and broaden existing exercise sets.

<a id="b22"></a>

<sup>▶</sup> More second and third level heads have been used to break sections into smaller coherent parts, and a new numbering scheme has been used to identify subsections of the book.

<a id="b23"></a>

<sup>▶</sup> The online resources for this book have been greatly expanded, providing extensive support for both instructors and students. These resources are described later in the front matter.

<a id="b24"></a>

## Topic Coverage

<a id="b25"></a>

<sup>▶</sup> <strong>Logic</strong> Several logical puzzles have been introduced. A new example explains how to model the <em>n</em>-queens problem as a satisfiability problem that is both concise and accessible to students.

<a id="b26"></a>

<sup>▶</sup> <strong>Set theory</strong> Multisets are now covered in the text. (Previously they were introduced in the exercises.)

<a id="b27"></a>

<sup>▶</sup> <strong>Algorithms</strong> The string matching problem, an important algorithm for many applications, including spell checking, key-word searching, string-matching, and computational biology, is now discussed. The brute-force algorithm for solving string-matching exercises is presented.

<a id="b28"></a>

<sup>▶</sup> <strong>Number theory</strong> The new edition includes the latest numerical and theoretic discoveries relating to primes and open conjectures about them. The extended Euclidean algorithm, a one-pass algorithm, is now discussed in the text. (Previously it was covered in the exercises.)

<a id="b29"></a>

<sup>▶</sup> <strong>Cryptography</strong> The concept of homomorphic encryption, and its importance to cloud computing, is now covered.

<a id="b30"></a>

<sup>▶</sup> <strong>Mathematical induction</strong> The template for proofs by mathematical induction has been expanded. It is now placed in the text before examples of proof by mathematical induction.

<a id="b31"></a>

<sup>▶</sup> <strong>Counting methods</strong> The coverage of the division rule for counting has been expanded.

<a id="b32"></a>

<sup>▶</sup> <strong>Data mining</strong> Association rules—key concepts in data mining—are now discussed in the section on <em>n</em>-ary relations. Also, the Jaccard metric, which is used to find the distance between two sets and which is used in data mining, is introduced in the exercises.

<a id="b33"></a>

<sup>▶</sup> <strong>Graph theory applications</strong> A new example illustrates how semantic networks, an important structure in artificial intelligence, can be modeled using graphs.

<a id="b34"></a>

<sup>▶</sup> <strong>Biographies</strong> New biographies of Wiles, Bhaskaracharya, de la Vallée-Poussin, Hadamard, Zhang, and Gentry have been added. Existing biographies have been expanded and updated. This adds diversity by including more historically important Eastern mathematicians, major nineteenth and twentieth century researchers, and currently active twenty-first century mathematicians and computer scientists.

<a id="b35"></a>

## Features of the Book

<a id="b36"></a>

<strong>ACCESSIBILITY</strong> This text has proven to be easily read and understood by many beginning students. There are no mathematical prerequisites beyond college algebra for almost all the contents of the text. Students needing extra help will find tools on the companion website for bringing their mathematical maturity up to the level of the text. The few places in the book where calculus is referred to are explicitly noted. Most students should easily understand the pseudocode used in the text to express algorithms, regardless of whether they have formally studied programming languages. There is no formal computer science prerequisite.

<a id="b37"></a>

Each chapter begins at an easily understood and accessible level. Once basic mathematical concepts have been carefully developed, more difficult material and applications to other areas of study are presented.

<a id="b38"></a>

<strong>FLEXIBILITY</strong> This text has been carefully designed for flexible use. The dependence of chapters on previous material has been minimized. Each chapter is divided into sections of approximately the same length, and each section is divided into subsections that form natural blocks of material for teaching. Instructors can easily pace their lectures using these blocks.

<a id="b39"></a>

<strong>WRITING STYLE</strong> The writing style in this book is direct and pragmatic. Precise mathematical language is used without excessive formalism and abstraction. Care has been taken to balance the mix of notation and words in mathematical statements.

<a id="b40"></a>

<strong>MATHEMATICAL RIGOR AND PRECISION</strong> All definitions and theorems in this text are stated extremely carefully so that students will appreciate the precision of language and rigor needed in mathematics. Proofs are motivated and developed slowly; their steps are all carefully justified. The axioms used in proofs and the basic properties that follow from them are explicitly described in an appendix, giving students a clear idea of what they can assume in a proof. Recursive definitions are explained and used extensively.

<a id="b41"></a>

<strong>WORKED EXAMPLES</strong> Over 800 examples are used to illustrate concepts, relate different topics, and introduce applications. In most examples, a question is first posed, then its solution is presented with the appropriate amount of detail.

<a id="b42"></a>

<strong>APPLICATIONS</strong> The applications included in this text demonstrate the utility of discrete mathematics in the solution of real-world problems. This text includes applications to a wide variety of areas, including computer science, data networking, psychology, chemistry, engineering, linguistics, biology, business, and the Internet.

<a id="b43"></a>

<strong>ALGORITHMS</strong> Results in discrete mathematics are often expressed in terms of algorithms; hence, key algorithms are introduced in most chapters of the book. These algorithms are expressed in words and in an easily understood form of structured pseudocode, which is described and specified in [Appendix 3](dm-app-3.md). The computational complexity of the algorithms in the text is also analyzed at an elementary level.

<a id="b44"></a>

<strong>HISTORICAL INFORMATION</strong> The background of many topics is succinctly described in the text. Brief biographies of 89 mathematicians and computer scientists are included as footnotes. These biographies include information about the lives, careers, and accomplishments of these important contributors to discrete mathematics, and images, when available, are displayed.

<a id="b45"></a>

In addition, numerous historical footnotes are included that supplement the historical information in the main body of the text. Efforts have been made to keep the book up-to-date by reflecting the latest discoveries.

<a id="b46"></a>

<strong>KEY TERMS AND RESULTS</strong> A list of key terms and results follows each chapter. The key terms include only the most important that students should learn, and not every term defined in the chapter.

<a id="b47"></a>

<strong>EXERCISES</strong> There are over 4200 exercises in the text, with many different types of questions posed. There is an ample supply of straightforward exercises that develop basic skills, a large number of intermediate exercises, and many challenging exercises. Exercises are stated clearly and unambiguously, and all are carefully graded for level of difficulty. Exercise sets contain special discussions that develop new concepts not covered in the text, enabling students to discover new ideas through their own work.

<a id="b48"></a>

Exercises that are somewhat more difficult than average are marked with a single star, <sup>∗</sup>; those that are much more challenging are marked with two stars, <sup>∗∗</sup>. Exercises whose solutions require calculus are explicitly noted. Exercises that develop results used in the text are clearly identified with the right pointing hand symbol, . Answers or outlined solutions to all odd-numbered exercises are provided at the back of the text. The solutions include proofs in which most of the steps are clearly spelled out.

<a id="b49"></a>

<strong>REVIEW QUESTIONS</strong> A set of review questions is provided at the end of each chapter. These questions are designed to help students focus their study on the most important concepts and techniques of that chapter. To answer these questions students need to write long answers, rather than just perform calculations or give short replies.

<a id="b50"></a>

<strong>SUPPLEMENTARY EXERCISE SETS</strong> Each chapter is followed by a rich and varied set of supplementary exercises. These exercises are generally more difficult than those in the exercise sets following the sections. The supplementary exercises reinforce the concepts of the chapter and integrate different topics more effectively.

<a id="b51"></a>

<strong>COMPUTER PROJECTS</strong> Each chapter is followed by a set of computer projects. The approximately 150 computer projects tie together what students may have learned in computing and in discrete mathematics. Computer projects that are more difficult than average, from both a mathematical and a programming point of view, are marked with a star, and those that are extremely challenging are marked with two stars.

<a id="b52"></a>

<strong>COMPUTATIONS AND EXPLORATIONS</strong> A set of computations and explorations is included at the conclusion of each chapter. These exercises (approximately 120 in total) are designed to be completed using existing software tools, such as programs that students or instructors have written or mathematical computation packages such as Maple<sup>TM</sup> or Mathematica<sup>TM</sup>. Many of these exercises give students the opportunity to uncover new facts and ideas through computation. (Some of these exercises are discussed in the <em>Exploring Discrete Mathematics</em> companion workbooks available online.)

<a id="b53"></a>

<strong>WRITING PROJECTS</strong> Each chapter is followed by a set of writing projects. To do these projects students need to consult the mathematical literature. Some of these projects are historical in nature and may involve looking up original sources. Others are designed to serve as gateways to new topics and ideas. All are designed to expose students to ideas not covered in depth in the text. These projects tie mathematical concepts together with the writing process and help expose students to possible areas for future study. (Suggested references for these projects can be found online or in the printed <em>Student’s</em> <em>Solutions Guide</em>.)

<a id="b54"></a>

<strong>APPENDICES</strong> There are three appendices to the text. The first introduces axioms for real numbers and the positive integers, and illustrates how facts are proved directly from these axioms. The second covers exponential and logarithmic functions, reviewing some basic material used heavily in the course. The third specifies the pseudocode used to describe algorithms in this text.

<a id="b55"></a>

<strong>SUGGESTED READINGS</strong> A list of suggested readings for the overall book and for each chapter is provided after the appendices. These suggested readings include books at or below the level of this text, more difficult books, expository articles, and articles in which discoveries in discrete mathematics were originally published. Some of these publications are classics, published many years ago, while others have been published in the last few years. These suggested readings are complemented by the many links to valuable resources available on the web that can be found on the website for this book.

<a id="b56"></a>

## How to Use This Book

<a id="b57"></a>

This text has been carefully written and constructed to support discrete mathematics courses at several levels and with differing foci. The following table identifies the core and optional sections. An introductory one-term course in discrete mathematics at the sophomore level can be based on the core sections of the text, with other sections covered at the discretion of the instructor. A two-term introductory course can include all the optional mathematics sections in addition to the core sections. A course with a strong computer science emphasis can be taught by covering some or all of the optional computer science sections. Instructors can find sample syllabi for a wide range of discrete mathematics courses and teaching suggestions for using each section of the text can be found in the <em>Instructor’s</em> <em>Resource Guide</em> available on the website for this book.

<a id="b58"></a>

| <strong><em>Chapter</em></strong> | <strong><em>Core</em></strong> | <strong><em>Optional</em></strong> <strong><em>CS</em></strong> | <strong><em>Optional Math</em></strong> |
| --- | --- | --- | --- |
| 1 | 1.1–1.8 (as needed) |   |   |
| 2 | 2.1–2.4, 2.6 (as needed) |   | 2.5 |
| 3 |   | 3.1–3.3 (as needed) |   |
| 4 | 4.1–4.4 (as needed) | 4.5, 4.6 |   |
| 5 | 5.1–5.3 | 5.4, 5.5 |   |
| 6 | 6.1–6.3 | 6.6 | 6.4, 6.5 |
| 7 | 7.1 | 7.4 | 7.2, 7.3 |
| 8 | 8.1, 8.5 | 8.3 | 8.2, 8.4, 8.6 |
| 9 | 9.1, 9.3, 9.5 | 9.2 | 9.4, 9.6 |
| 10 | 10.1–10.5 |   | 10.6–10.8 |
| 11 | 11.1 | 11.2, 11.3 | 11.4, 11.5 |
| 12 |   | 12.1–12.4 |   |
| 13 |   | 13.1–13.5 |   |

<a id="b59"></a>

Instructors using this book can adjust the level of difficulty of their course by choosing either to cover or to omit the more challenging examples at the end of sections, as well as the more challenging exercises. The chapter dependency chart shown here displays the strong dependencies. A star indicates that only relevant sections of the chapter are needed for study of a later chapter. Weak dependencies have been ignored. More details can be found in the <em>Instructor’s</em> <em>Resource Guide</em>.

<a id="b60"></a>

![Chapter dependencies. Asterisks denote chapters for which only selected sections are prerequisites.](../../assets/dm/drawings/p0015-fig01-en.svg)

<a id="b61"></a>

## Ancillaries

<a id="b62"></a>

<strong>STUDENT’S SOLUTIONS GUIDE</strong> This student manual, available separately, contains full solutions to all odd-numbered exercises in the exercise sets. These solutions explain why a particular method is used and why it works. For some exercises, one or two other possible approaches are described to show that a problem can be solved in several different ways. Suggested references for the writing projects found at the end of each chapter are also included in this volume. Also included are a guide to writing proofs and an extensive description of common mistakes students make in discrete mathematics, plus sample tests and a sample crib sheet for each chapter designed to help students prepare for exams.

<a id="b63"></a>

<strong>INSTRUCTOR’S RESOURCE GUIDE</strong> This manual, available on the website and in printed form by request for instructors, contains full solutions to even-numbered exercises in the text. Suggestions on how to teach the material in each chapter of the book are provided, including the points to stress in each section and how to put the material into perspective. It also offers sample tests for each chapter and a test bank containing over 1500 exam questions to choose from. Answers to all sample tests and test bank questions are included. Finally, sample syllabi are presented for courses with differing emphases and student ability levels.
