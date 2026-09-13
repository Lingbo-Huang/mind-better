/**
 * Prop —— 道具组件
 * ----------------
 * 道具和角色一样，也是"数据驱动"的组件。
 * 给一个道具 id，就渲染对应的 SVG，并支持高亮、缩放等状态。
 */
import React from "react";

export interface PropProps {
  /** 道具 id，比如 "coin-gold" */
  assetId: string;
  /** 是否聚焦高亮 */
  focus?: boolean;
  /** 尺寸 px */
  size?: number;
  /** 高亮色 */
  accentColor?: string;
}

export const Prop: React.FC<PropProps> = ({
  assetId,
  focus = false,
  size = 80,
  accentColor = "#d4a24a",
}) => {
  const inner = renderProp(assetId);
  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        transform: focus ? "scale(1.15)" : "none",
        transition: "transform 0.4s",
        filter: focus ? `drop-shadow(0 0 18px ${accentColor})` : "none",
      }}
    >
      <svg viewBox="0 0 80 80" width="100%" height="100%">
        {inner}
      </svg>
    </div>
  );
};

/** 道具注册表：id → SVG 片段。新增道具只要在这里加一条。 */
function renderProp(assetId: string) {
  switch (assetId) {
    case "coin-gold":
      return (
        <g>
          <circle cx="40" cy="40" r="30" fill="#d4a24a" stroke="#8a6a1f" strokeWidth="4" />
          <circle cx="40" cy="40" r="22" fill="none" stroke="#8a6a1f" strokeWidth="2" />
          <text x="40" y="48" fontSize="22" textAnchor="middle" fill="#8a6a1f" fontWeight="bold">¥</text>
        </g>
      );
    case "door":
      return (
        <g>
          <rect x="15" y="10" width="50" height="70" fill="#2a2418" stroke="#0b0b0d" strokeWidth="4" rx="3" />
          <circle cx="55" cy="46" r="4" fill="#d4a24a" />
        </g>
      );
    default:
      return <circle cx="40" cy="40" r="20" fill="#666" />;
  }
}
