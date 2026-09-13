/**
 * PuzzleVideo —— 一道题的完整视频
 * =================================
 * 把"题目铺垫 + 推理演绎"的所有分镜，按顺序用 <Series> 串起来。
 *
 * Remotion 核心概念：
 * - <Series>：把多个片段首尾相接排成时间线。
 * - <Series.Sequence durationInFrames={n}>：一个片段占 n 帧。
 * 这样第 1 幕放 90 帧，接着第 2 幕放 150 帧……自动接龙。
 */
import React from "react";
import { Series, AbsoluteFill } from "remotion";
import type { Puzzle } from "../types/puzzle";
import { ScenePlayer } from "./ScenePlayer";

export const PuzzleVideo: React.FC<{ puzzle: Puzzle }> = ({ puzzle }) => {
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

/** 计算整片总帧数（Remotion 注册时需要） */
export function totalFrames(p: Puzzle): number {
  return [...p.introScenes, ...p.reasonScenes].reduce(
    (sum, s) => sum + s.durationInFrames,
    0
  );
}
