/**
 * PuzzleVideo —— 一道题的完整视频
 * =================================
 * 把"题目铺垫 + 推理演绎"的所有分镜，按顺序用 <Series> 串起来。
 *
 * 【重要设计说明 · customRender 为什么不能走 props】
 * Remotion 渲染时会把 defaultProps 做 JSON 序列化，而"函数"无法被序列化，
 * 会被悄悄丢弃 —— 这就是自定义动画 customRender 通过 props 传会失效的原因。
 * 解法：题目数据**直接 import 进来**（模块引用，函数原样保留），不走 props。
 * 批量生产时，我们会用"题目注册表"按 id 动态 import，同样避开序列化。
 */
import React from "react";
import { Series, AbsoluteFill } from "remotion";
import type { Puzzle } from "../types/puzzle";
import { ScenePlayer } from "./ScenePlayer";
import { pirate001 } from "../../puzzles/pirate-001";

export const PuzzleVideo: React.FC = () => {
  // 直接 import 数据（函数引用完整保留，customRender 才能生效）
  const puzzle: Puzzle = pirate001;
  const all = [...puzzle.introScenes, ...puzzle.reasonScenes];
  return (
    <AbsoluteFill style={{ background: "#050506" }}>
      <Series>
        {all.map((scene, i) => (
          <Series.Sequence key={i} durationInFrames={scene.durationInFrames}>
            <ScenePlayer scene={scene} theme={puzzle.theme} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};

export function totalFrames(p: Puzzle): number {
  return [...p.introScenes, ...p.reasonScenes].reduce(
    (sum, s) => sum + s.durationInFrames,
    0
  );
}
