---
title: vnc-use
date: 2026-12-09
description: 让助手在虚拟机里操作桌面，不占用主机的鼠标。
stack: [Python, VNC, MCP]
tags: [MCP, VNC]
links:
  github: https://github.com/JerryRigEmbedded/vnc-use
---

我想让助手在虚拟机里点按钮、填表单，自己还能照常用电脑。

vnc-use 通过 VNC 把虚拟机的桌面接入 MCP。助手看到的是远程画面，点击和键盘输入也发往远程桌面，主机上的鼠标可以继续做自己的事。

## 相关项目

如果需要把操作放到手机的虚拟副屏上，可以看看 [phone-use](/projects/phone-use/)。vnc-use 的配置方法见 [GitHub 仓库](https://github.com/JerryRigEmbedded/vnc-use)。
