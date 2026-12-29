---
title: phone-use
date: 2026-11-25
description: 给 Android 手机开一块虚拟副屏，让助手和人各用一块屏幕。
stack: [Python, Android, MCP]
tags: [Android, MCP]
links:
  github: https://github.com/JerryRigEmbedded/phone-use
---

手机上只有一块屏幕，助手操作应用时，人还能继续用手机吗？

phone-use 在 Android 上创建虚拟副屏，通过 MCP 把副屏交给助手。主屏留给你，助手可以在另一块屏幕里查看界面、点击和输入。

## 运行环境

适用于已取得 root 权限并配置 Debian chroot 的 Android 设备。项目结合 scrcpy 和 OCR 读取副屏内容，具体的设备要求和安装步骤见 [GitHub 仓库](https://github.com/JerryRigEmbedded/phone-use)。
