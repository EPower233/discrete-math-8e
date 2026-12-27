# Appendix 3 · Pseudocode

原版第 3 页 · [中文](../zh/dm-sup-a-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong>2.</strong> We need three assignment statements to do the interchange, in order not to lose one of the values.

[原题](dm-app-3.md#b93)

<a id="b1"></a>

```
procedure interchange(x, y)
temp := x
x := y
y := temp
```
