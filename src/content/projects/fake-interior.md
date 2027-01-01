---
title: 假室内渲染
project: 明日之后
direction: 渲染
summary: 玩家经过街边建筑时，窗框与室内陈设产生视差，呈现窗后空间的纵深。
featured: true
order: 2
role: 建筑窗内空间的渲染与材质开发
video: https://video.milespeng.com/Interior.mp4
cover: /image/V1_Interior.webp
poster: /image/V1_Interior.webp
---

采用基于 Cubemap 的 Interior Mapping，在切线空间计算观察方向，让窗内景物随视角变化。

根据窗户尺寸调整映射比例，结合玻璃表面和窗帘动态，丰富建筑外立面的变化。
