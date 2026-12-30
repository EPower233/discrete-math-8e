# 附录 3 · 伪代码

原版第 3 页 · [English](../en/dm-sup-a-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> 为了在交换时不丢失其中一个值，需要使用三条赋值语句。

[原题](dm-app-3.md#b93)

<a id="b1"></a>

```
procedure interchange(x, y)
temp := x
x := y
y := temp
```
