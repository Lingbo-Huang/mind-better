/**
 * 海盗分金 · 第 1 题
 * ------------------
 * 注意这个文件是 .ts 而不是 .json —— 这样我们能用 `Puzzle` 类型来约束它，
 * 写错字段名或类型，编辑器会立刻报错。这就是"用类型保护数据"。
 */
import type { Puzzle } from "../src/types/puzzle";
import { makeFlyingCoins } from "../src/components/FlyingCoins";

export const pirate001: Puzzle = {
  id: "pirate-001",
  title: "五个海盗分100枚金币",
  category: "博弈论",
  theme: "分金死局",
  options: [
    "100 枚全给自己",
    "97 枚（自己留 97）",
    "51 枚（自己留 51）",
    "33 枚（自己留 33）",
  ],
  answerIndex: 1,
  answerText: "97 枚",
  insight:
    "真正的高手，不是争眼前的多少，而是能倒推出每个人的底线。谈判、竞争、做决策时——站在最后一幕往前想，你就掌握了主动权。",

  // —— 题目铺垫部分：制造悬念 ——
  introScenes: [
    {
      sceneId: "titlecard-dark",
      cast: [],
      narration: "五个海盗，要分一百枚金币。",
      durationInFrames: 90, // 3 秒
    },
    {
      sceneId: "abstract-dark",
      cast: [
        { assetId: "pirate-captain", x: 18, expression: "neutral" },
        { assetId: "pirate-crew", x: 38, expression: "neutral" },
        { assetId: "pirate-crew", x: 56, expression: "neutral" },
        { assetId: "pirate-crew", x: 72, expression: "neutral" },
        { assetId: "coin-gold", x: 50, status: "focus" },
      ],
      narration: "规则是，从 A 开始提方案，半数同意就通过，否则——扔进海里。",
      durationInFrames: 150, // 5 秒
    },
    {
      sceneId: "abstract-dark",
      cast: [
        { assetId: "pirate-captain", x: 30, focus: true, expression: "think", bubble: "怎么分才能活命？" },
        { assetId: "coin-gold", x: 62, status: "focus" },
      ],
      narration: "你是 A。你最多能给自己留多少金币，还能活命？",
      durationInFrames: 120, // 4 秒
    },
  ],

  // —— 推理演绎部分：倒推法 ——
  reasonScenes: [
    {
      sceneId: "paper-texture",
      cast: [],
      narration: "我们用倒推法。先假设，只剩最后两个人，D 和 E。",
      durationInFrames: 120,
    },
    {
      sceneId: "paper-texture",
      cast: [
        { assetId: "pirate-crew", x: 35, focus: true, expression: "talk", bubble: "我100，你0" },
        { assetId: "pirate-crew", x: 62, status: "dim", expression: "sad" },
      ],
      narration: "只剩 D 和 E。D 说，我拿一百，你拿零。D 自己一票，就够半数。",
      durationInFrames: 150,
    },
    {
      sceneId: "paper-texture",
      cast: [
        { assetId: "pirate-crew", x: 30, focus: true, expression: "talk", bubble: "给E 1，他就投我" },
        { assetId: "coin-gold", x: 58 },
      ],
      narration: "回到 C。C 只要给 E 一枚，E 就比拿零强，会投 C。",
      durationInFrames: 150,
    },
    {
      sceneId: "paper-texture",
      cast: [
        { assetId: "pirate-captain", x: 32, focus: true, expression: "talk", bubble: "给C 1、给E 2" },
        { assetId: "coin-gold", x: 60 },
      ],
      narration: "回到 A。A 只要再给 C 一枚、给 E 两枚，他们就会投 A。",
      durationInFrames: 150,
    },
    {
      sceneId: "paper-texture",
      cast: [
        { assetId: "pirate-captain", x: 40, focus: true, expression: "smile", bubble: "我留 97，过！" },
        { assetId: "coin-gold", x: 62, status: "focus" },
      ],
      narration: "A 给自己留九十七枚，方案，通过！",
      durationInFrames: 120,
      // 【逃生口演示】金币一枚枚飞到主角 A 手里（纯代码动画）
      customRender: makeFlyingCoins(6, 40, 360),
    },
  ],
};
