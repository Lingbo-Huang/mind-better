/**
 * ScenePlayer —— 单幕播放器
 * ==========================
 * 这是"数据 → 画面"的核心：给一个 Scene 数据（哪一幕、谁出场、说什么），
 * 它就渲染出对应的画面，并加上"入场/聚焦"动画。
 *
 * Remotion 核心概念：
 * - useCurrentFrame()：当前是第几帧（0,1,2,...）。动画 = 让属性随帧数变化。
 * - interpolate()：把帧数映射成数值（比如 0→30帧 映射成 透明度0→1，就是淡入）。
 * - spring()：弹性动画（让小人"弹"着入场，比线性生动）。
 */
import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import type { Scene, CastMember } from "../types/puzzle";
import { PaperDoll } from "../components/PaperDoll";
import { Prop } from "../components/Prop";
import { SceneBackdrop } from "../components/SceneBackdrop";
import { Subtitle } from "../components/Subtitle";

/** 判断一个 cast 是不是道具（道具 id 在 Prop 组件的注册表里） */
const PROP_IDS = new Set(["coin-gold", "door"]);

export const ScenePlayer: React.FC<{ scene: Scene; theme?: string }> = ({
  scene,
  theme,
}) => {
  const frame = useCurrentFrame(); // 当前帧
  const { fps } = useVideoConfig(); // 帧率（30）

  // 字幕淡入：前 15 帧从透明到不透明
  const subtitleOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* 1. 背景 */}
      <SceneBackdrop sceneId={scene.sceneId} title={theme} />

      {/* 2. 出场的角色和道具（各自带入动画） */}
      {scene.cast.map((member, i) => (
        <CastView key={i} member={member} index={i} frame={frame} fps={fps} />
      ))}

      {/* 3. 【逃生口】自定义动画层：数据描述不了时，直接吃代码 */}
      {scene.customRender && (
        <div style={{ position: "absolute", inset: 0 }}>
          {scene.customRender(frame)}
        </div>
      )}

      {/* 4. 底部字幕 */}
      <div style={{ opacity: subtitleOpacity }}>
        <Subtitle text={scene.narration} />
      </div>
    </div>
  );
};

/** 单个出场成员（角色或道具），带入"弹入"动画 */
const CastView: React.FC<{
  member: CastMember;
  index: number;
  frame: number;
  fps: number;
}> = ({ member, index, frame, fps }) => {
  // 让每个成员错开几帧入场（i*5），画面更有层次
  const enter = spring({
    frame: frame - index * 5,
    fps,
    config: { damping: 12, stiffness: 120 },
  });
  // 从下方弹入 + 淡入
  const translateY = interpolate(enter, [0, 1], [80, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  const status = member.status ?? (member.focus ? "focus" : "normal");
  const isProp = PROP_IDS.has(member.assetId);

  return (
    <div
      style={{
        position: "absolute",
        left: `${member.x}%`,
        bottom: 230, // 站在字幕上方
        transform: `translateX(-50%) translateY(${translateY}px)`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* 气泡台词 */}
      {member.bubble && <Bubble text={member.bubble} />}
      {isProp ? (
        <Prop assetId={member.assetId} focus={status === "focus"} size={110} />
      ) : (
        <PaperDoll
          expression={(member.expression as any) ?? "neutral"}
          status={status}
          armRight={member.bubble ? "up" : "down"}
          size={220}
        />
      )}
    </div>
  );
};

/** 对话气泡 */
const Bubble: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      background: "#fff",
      color: "#111",
      padding: "10px 20px",
      borderRadius: 20,
      fontSize: 30,
      fontWeight: 700,
      marginBottom: 12,
      position: "relative",
      boxShadow: "0 6px 20px rgba(0,0,0,.4)",
      whiteSpace: "nowrap",
    }}
  >
    {text}
    <div
      style={{
        position: "absolute",
        top: "100%",
        left: "50%",
        transform: "translateX(-50%)",
        border: "12px solid transparent",
        borderTopColor: "#fff",
      }}
    />
  </div>
);
