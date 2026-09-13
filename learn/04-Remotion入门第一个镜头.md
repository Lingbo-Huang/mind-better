# 04 · Remotion 入门：让小人动起来

## 做了什么

我们写了 `ScenePlayer.tsx`（单幕播放器）和 `PuzzleVideo.tsx`（把多幕串成一部片子），并用 `remotion still` 渲染出了静态帧验证画面。

## Remotion 的三个核心概念（必须理解）

### 1️⃣ `useCurrentFrame()` —— 当前是第几帧

视频 = 一串静止的画面（帧）。30fps 就是每秒 30 张。
```tsx
const frame = useCurrentFrame(); // 0, 1, 2, 3...
```
**动画的本质**：让某个属性（位置/透明度/大小）**随 frame 变化**。frame=0 时透明度 0，frame=30 时透明度 1，连起来就是"淡入"。

### 2️⃣ `interpolate()` —— 把帧数映射成数值

```tsx
const opacity = interpolate(frame, [0, 15], [0, 1]);
// 读作：frame 从 0 到 15，opacity 从 0 到 1（线性）
```
- `[0, 15]` 是输入范围（帧），`[0, 1]` 是输出范围（透明度）
- `extrapolateRight: "clamp"` 表示超过 15 帧就停在 1（别继续涨）

### 3️⃣ `spring()` —— 弹性动画（比线性生动）

```tsx
const enter = spring({ frame, fps, config: { damping: 12 } });
const translateY = interpolate(enter, [0, 1], [80, 0]);
```
`spring` 让 `enter` 从 0 弹到 1（带"回弹"的物理感），再用它驱动 translateY 从 80 → 0，小人就"弹着入场"了，比干巴巴的线性移动生动。

## `<Series>` —— 把多幕接成龙

```tsx
<Series>
  {all.map((scene, i) => (
    <Series.Sequence durationInFrames={scene.durationInFrames}>
      <ScenePlayer scene={scene} />
    </Series.Sequence>
  ))}
</Series>
```
- 每个 `Series.Sequence` 占 `durationInFrames` 帧
- 第一个放 90 帧，第二个紧接着放 150 帧……自动首尾相接
- **改某一幕的时长，只动那一幕的数据，时间线自动重排**

## 渲染验证：`remotion still`

```bash
npx remotion still PiratePuzzle out/frame.png --frame=300
```
- `PiratePuzzle` 是 Composition 的 id，`--frame=300` 渲染第 300 帧为 PNG
- **先用 still 验证单帧画面，再渲染整个视频**——比每次渲染全片快得多，是调试的利器

## 🛠️ 动手练习

1. 改 `pirate-001.ts` 里某幕的 `durationInFrames`（比如 90 → 150），渲染对比时长变化。
2. 在 `ScenePlayer.tsx` 里，把入场动画的 `translateY` 起点从 80 改成 200，渲染看小人是不是从更低的地方弹上来。
3. 试着给字幕也加个"从下往上滑入"的动画（仿照 CastView 的 spring 写法）。

## 下一步

`05-让SVG小人听代码指挥.md`：把这些零件串起来，理解"读 JSON → 渲染画面"的完整链路，并学会怎么加新角色/新动作。
