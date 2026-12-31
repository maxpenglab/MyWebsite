---
title: 《对马岛之魂》草地渲染练习
project: 个人作品
direction: 渲染
summary: 在 Unity 中用 GPU 生成和绘制大面积草地，按观察距离控制细节。
featured: false
order: 6
role: 个人独立项目
video: https://video.maxpeng.dev/Grass.mp4
cover: /image/Cover_Grass.webp
poster: /image/Poster_Grass.webp
---

我参考《对马岛之魂》的草地表现，在 Unity 中尝试用 GPU 驱动草地渲染。

用 Compute Shader 计算草叶的几何与动态数据，再通过 DrawProceduralIndirect 批量绘制。将地形分块，按相机距离选择细节层级，并尝试让相邻区块的计算和绘制并行。

[阅读我的草地渲染技术博客（知乎）](https://zhuanlan.zhihu.com/p/671157323)
