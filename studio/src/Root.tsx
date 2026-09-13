/**
 * Root —— Remotion 的入口
 * ========================
 * 在这里把"PuzzleVideo"注册成一个 Remotion 能识别的 <Composition>。
 * 告诉它：用哪个组件、尺寸多大、帧率多少、总帧数多少、默认数据是什么。
 */
import React from "react";
import { Composition } from "remotion";
import { PuzzleVideo, totalFrames } from "./compositions/PuzzleVideo";
import { pirate001 } from "../puzzles/pirate-001";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PiratePuzzle"          // 这个片子的 id（渲染时用）
        component={PuzzleVideo}     // 用哪个组件渲染
        durationInFrames={totalFrames(pirate001)} // 总帧数
        fps={30}                    // 帧率
        width={1080}                // 竖屏宽
        height={1920}               // 竖屏高
        defaultProps={{ puzzle: pirate001 }}      // 默认传入的数据
      />
    </>
  );
};
