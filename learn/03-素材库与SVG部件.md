# 03 · 素材库与 SVG 部件（让小人能被代码提线）

## 做了什么

我们把角色（`PaperDoll.tsx`）、道具（`Prop.tsx`）、背景（`SceneBackdrop.tsx`）都做成了 **React 组件**。这就是素材库的"可被代码操控"的形态。

## 核心思想：组件 = 会画的函数

React 组件本质是一个"**接收参数（props），返回画面**"的函数。看 `PaperDoll`：
```tsx
export const PaperDoll = ({ expression, status, armRight, size }) => {
  return (<svg>...</svg>); // 根据参数画出小人
};
```
- 你给它 `expression="think"`，它就画思考的表情
- 你给它 `status="focus"`，它就画一圈发光
- **一个小人组件，能画出无数种状态**——这就是"不用为每个动作画图"

**TS 小课堂 · props 类型**：`interface PaperDollProps` 规定了能传哪些参数。你传 `expression="thik"`（拼错），TS 会报错，因为 `Expression` 类型只允许 `"neutral" | "think" | ...` 这几个值。这就是**字面量联合类型**在保护你。

## SVG 是怎么被"操控"的

`PaperDoll` 里，表情不是一张图，而是**一段根据参数返回的 SVG**：
```tsx
function renderMouth(expression, color) {
  if (expression === "talk")  return <ellipse .../>; // 张嘴
  if (expression === "smile") return <path .../>;    // 上扬
  ...
}
```
**数据驱动**的精髓：表情是个"配置"，代码根据配置选不同的 SVG 片段。想加新表情？在 switch 里加一个 case 就行，不用动其他代码。

## 组件是怎么"注册"成素材的

看 `Prop.tsx` 的注册表：
```tsx
function renderProp(assetId) {
  switch (assetId) {
    case "coin-gold": return <g>...金币...</g>;
    case "door":      return <g>...门...</g>;
  }
}
```
**新增一个道具 = 在这里加一条 case**。这就是"素材库"的最小实现——一个 id → SVG 的映射。

## 模块化分级（重要）

我们刻意把组件分三层：
| 层 | 组件 | 职责 |
|---|---|---|
| 零件 | 眼睛/嘴/手臂的 SVG 片段 | 最小单元 |
| 角色/道具 | PaperDoll / Prop | 把零件拼成一个"演员" |
| 场景 | SceneBackdrop | 提供背景 |

改表情只动零件层，加角色只动角色层，换背景只动场景层——**各司其职，互不干扰**。

## 🛠️ 动手练习

1. 打开 `Prop.tsx`，照 `coin-gold` 的样子，给 `renderProp` 加一个 `"chest"`（宝箱）的 case（画个矩形+盖子即可），然后在 `pirate-001.ts` 里把某个 `assetId` 改成 `"chest"`，渲染看看。
2. 给 `PaperDoll` 加一个新表情 `"wink"`（眨眼：一只眼睛是点，一只是横线），在 `renderEyes` 里加 case，并在 `Expression` 类型里加上 `"wink"`。

## 下一步

`04-Remotion入门第一个镜头.md`：理解 Remotion 的核心——帧、插值、弹性动画，明白小人是怎么"动起来"的。
