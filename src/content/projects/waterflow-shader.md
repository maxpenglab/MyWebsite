---
title: 程序化屏幕雨滴
project: 七日世界
direction: 渲染
summary: 通过独立后处理表现雨滴沿屏幕滑落、拖出水痕的过程。
featured: true
order: 4
role: 屏幕雨滴后处理开发与性能优化
video: https://video.milespeng.com/Raindrop_v2.mp4
cover: /image/V1_Raindrop.webp
poster: /image/V1_Raindrop.webp
---

根据雨滴的高度变化估算法线，让背景在雨滴边缘产生折射。

用屏幕空间导数代替有限差分后，主机端该后处理 Pass 的 GPU 耗时降低约 60%。
