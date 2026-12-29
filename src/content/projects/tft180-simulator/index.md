---
title: TFT180 模拟器
date: 2026-09-04
description: 在 Windows 上预览逐飞 TFT180 屏幕的绘制效果。
stack: [C, Windows, TFT180]
tags: [mcu, C]
links:
  github: https://github.com/JerryRigEmbedded/tft180_simulator
---

调试嵌入式显示程序时，改一条线的位置也要重新烧录。这个模拟器把逐飞 TFT180 的显示窗口搬到了电脑上。

## 使用场景

画线、排布文字或显示灰度图时，可以先在 Windows 上查看结果，调整好坐标和布局，再把程序放到开发板上验证。源码与使用说明见 [GitHub 仓库](https://github.com/JerryRigEmbedded/tft180_simulator)。
