# Chapter 5 · Test 1 Solutions

原版第 19 页 · [中文](../zh/dm-sup-test-5-1-a.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>1.</strong> The basis step follows since $\displaystyle \sum_{j=0}^0(j+1)=0+1=(0+1)(0+2)/2$. For the inductive step assume that

[原题](dm-sup-test-5-1-q.md#b0)

<a id="b1"></a>

$\displaystyle \sum_{j=0}^k(j+1)=(k+1)(k+2)/2$. It follows that

<a id="b2"></a>

$$
\begin{aligned}\sum_{j=0}^{k+1}(j+1)&=\sum_{j=0}^k(j+1)+[(k+1)+1]\\&=(k+1)(k+2)/2+[(k+1)+1]\\&=(k+1)(k+2)/2+(k+2)\\&=(k+2)[(k+1)/2+1]\\&=(k+2)(k+3)/2\\&=[(k+1)+1][(k+1)+2]/2.\end{aligned}
$$

<a id="b3"></a>

This completes the proof by mathematical induction.

<a id="b4"></a>

<strong>2.</strong> The basis step holds since 3<sup>7</sup> = 2187 &lt; 5040 = 7!. For the inductive step assume that 3<sup>k</sup> &lt; k! where k is a positive integer greater than or equal to 7. Using the inductive hypothesis we see that 3<sup>k+1</sup> = 3 · 3<sup>k</sup> &lt; 3 · k! &lt; (k + 1)k! = (k + 1)!. This completes the proof.

[原题](dm-sup-test-5-1-q.md#b1)

<a id="b5"></a>

<strong>3.</strong> We find that 18 dollars can be made using six 3-dollar bills. Now suppose that n dollars can be formed, where n ≥ 18. Suppose that at least two 10-dollar bills were used. Then two 10-dollar bills can be replaced by seven 3-dollar bills to form n + 1 dollars. Otherwise, if zero or one 10-dollar bill were used, then at least three 3-dollar bills were used. Then replace three 3-dollar bills by one 10-dollar bill to form n + 1 dollars.

[原题](dm-sup-test-5-1-q.md#b2)

<a id="b6"></a>

<strong>4.</strong> We have <math><msub><mi>a</mi><mn>0</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><mn>2</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>1</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mi>a</mi><mn>0</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>2</mn><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">=</mo><mn>3</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>2</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mi>a</mi><mn>1</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>3</mn><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">=</mo><mn>8</mn><mo>,</mo></math> <math><msub><mi>a</mi><mn>3</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mi>a</mi><mn>2</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>8</mn><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">=</mo><mn>63</mn></math>, and <math><msub><mi>a</mi><mn>4</mn></msub><mo lspace=".1em" rspace=".1em">=</mo><msubsup><mi>a</mi><mn>3</mn><mn>2</mn></msubsup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn></math> <math><mo lspace=".1em" rspace=".1em">=</mo><msup><mn>63</mn><mn>2</mn></msup><mo lspace=".1em" rspace=".1em">−</mo><mn>1</mn><mo lspace=".1em" rspace=".1em">=</mo><mn>3968</mn></math>.

[原题](dm-sup-test-5-1-q.md#b3)

<a id="b7"></a>

<strong>5.</strong> We can compute na recursively using the following procedure.

[原题](dm-sup-test-5-1-q.md#b4)

<a id="b8"></a>

```
procedure mult(a : real number, n : positive integer)
if n = 1 then return a
else return a + mult(a, n − 1)
```
