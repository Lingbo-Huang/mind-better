/**
 * PaperDoll —— 纸剪小人组件
 * =========================
 * 这是"角色库"的灵魂：一个小人 = 一个 React 组件，
 * 通过 props（参数）控制它的 表情 / 手臂 / 状态 / 位置，
 * 代码就能"提线"这个小人了。不用为每个动作画一张图。
 *
 * TS 小课堂：
 * - `interface PaperDollProps` 定义了这个组件能接受哪些参数、各是什么类型
 * - 用 `React.FC<PaperDollProps>` 表示"这是一个接收这些 props 的函数组件"
 */
import React from "react";

/** 小人能有的表情（对应脸部的眼/嘴变化） */
export type Expression = "neutral" | "think" | "talk" | "smile" | "sad" | "surprise";
/** 小人的状态滤镜 */
export type DollStatus = "normal" | "focus" | "dim";
/** 手臂姿势 */
export type ArmPose = "down" | "up";

export interface PaperDollProps {
  /** 表情 */
  expression?: Expression;
  /** 状态：正常 / 聚焦高亮 / 被淘汰变暗 */
  status?: DollStatus;
  /** 左手臂姿势 */
  armLeft?: ArmPose;
  /** 右手臂姿势 */
  armRight?: ArmPose;
  /** 身体主色（默认纸白） */
  bodyColor?: string;
  /** 轮廓色（默认墨黑） */
  lineColor?: string;
  /** 高亮色（focus 时的光圈） */
  accentColor?: string;
  /** 尺寸（高度 px） */
  size?: number;
}

/**
 * 用内联 SVG 画一个"大头细身"的纸剪小人。
 * 脸（眼睛/嘴）根据 expression 变化，手臂根据 armLeft/armRight 变化。
 */
export const PaperDoll: React.FC<PaperDollProps> = ({
  expression = "neutral",
  status = "normal",
  armLeft = "down",
  armRight = "down",
  bodyColor = "#f0ead9",
  lineColor = "#0b0b0d",
  accentColor = "#d4a24a",
  size = 200,
}) => {
  // 状态 → 透明度与滤镜（这就是"程序化生成状态"，不用画新图）
  const opacity = status === "dim" ? 0.3 : 1;
  const grayscale = status === "dim" ? "grayscale(1)" : "none";

  // 表情 → 眼睛和嘴的 SVG 片段（数据驱动：表情即配置）
  const eyes = renderEyes(expression, lineColor);
  const mouth = renderMouth(expression, lineColor);

  return (
    <div
      style={{
        width: size * 0.6,
        height: size,
        opacity,
        filter: grayscale,
        position: "relative",
        // focus 时加一圈光圈并放大一点（镜头聚焦感）
        transform: status === "focus" ? "scale(1.1)" : "none",
        transition: "transform 0.4s",
      }}
    >
      {status === "focus" && (
        // 聚焦光圈
        <div
          style={{
            position: "absolute",
            inset: -18,
            borderRadius: "50%",
            boxShadow: `0 0 40px 6px ${accentColor}`,
            opacity: 0.5,
          }}
        />
      )}
      <svg viewBox="0 0 120 200" width="100%" height="100%">
        {/* 手臂（先画手臂，身体盖在上面，层级感） */}
        {armLeft === "up" ? (
          <line x1="30" y1="95" x2="10" y2="60" stroke={lineColor} strokeWidth="7" strokeLinecap="round" />
        ) : (
          <line x1="30" y1="95" x2="18" y2="140" stroke={lineColor} strokeWidth="7" strokeLinecap="round" />
        )}
        {armRight === "up" ? (
          <line x1="90" y1="95" x2="110" y2="60" stroke={lineColor} strokeWidth="7" strokeLinecap="round" />
        ) : (
          <line x1="90" y1="95" x2="102" y2="140" stroke={lineColor} strokeWidth="7" strokeLinecap="round" />
        )}
        {/* 身体 */}
        <rect x="35" y="80" width="50" height="105" rx="22" fill={bodyColor} stroke={lineColor} strokeWidth="4" />
        {/* 头 */}
        <circle cx="60" cy="52" r="34" fill={bodyColor} stroke={lineColor} strokeWidth="4" />
        {/* 脸 */}
        {eyes}
        {mouth}
      </svg>
    </div>
  );
};

/** 根据表情画眼睛（返回一段 SVG） */
function renderEyes(expression: Expression, color: string) {
  switch (expression) {
    case "think": // 思考：眼睛眯起 + 一条斜眉
      return (
        <g stroke={color} strokeWidth="3" strokeLinecap="round">
          <line x1="44" y1="50" x2="54" y2="50" />
          <line x1="66" y1="50" x2="76" y2="50" />
          <line x1="42" y1="40" x2="54" y2="36" />
        </g>
      );
    case "surprise": // 惊讶：大眼睛
      return (
        <g fill={color}>
          <circle cx="48" cy="50" r="5" />
          <circle cx="72" cy="50" r="5" />
        </g>
      );
    case "sad": // 沮丧：下垂眼
      return (
        <g stroke={color} strokeWidth="3" strokeLinecap="round">
          <path d="M44 52 Q49 48 54 52" fill="none" />
          <path d="M66 52 Q71 48 76 52" fill="none" />
        </g>
      );
    default: // neutral / talk / smile：两个圆点眼
      return (
        <g fill={color}>
          <circle cx="48" cy="50" r="3.5" />
          <circle cx="72" cy="50" r="3.5" />
        </g>
      );
  }
}

/** 根据表情画嘴 */
function renderMouth(expression: Expression, color: string) {
  switch (expression) {
    case "talk": // 说话：张开的嘴
      return <ellipse cx="60" cy="66" rx="7" ry="9" fill={color} />;
    case "smile": // 笑：上扬弧线
      return <path d="M48 62 Q60 74 72 62" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />;
    case "sad": // 沮丧：下弯弧线
      return <path d="M48 70 Q60 60 72 70" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />;
    case "think": // 思考：抿嘴一条线
      return <line x1="52" y1="66" x2="68" y2="66" stroke={color} strokeWidth="3" strokeLinecap="round" />;
    default:
      return <line x1="52" y1="64" x2="68" y2="64" stroke={color} strokeWidth="3" strokeLinecap="round" />;
  }
}
