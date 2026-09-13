/**
 * Subtitle —— 底部旁白字幕条
 * 模仿葬经人：底部半透明黑条 + 左侧金色竖线 + 文字。
 */
import React from "react";

export const Subtitle: React.FC<{ text: string; accent?: string }> = ({
  text,
  accent = "#d4a24a",
}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      padding: "40px 60px 60px",
      background: "linear-gradient(0deg, rgba(0,0,0,0.9), transparent)",
    }}
  >
    <div
      style={{
        borderLeft: `6px solid ${accent}`,
        paddingLeft: 24,
        color: "#fff",
        fontSize: 44,
        lineHeight: 1.5,
        textShadow: "0 2px 12px #000",
        fontFamily: "sans-serif",
      }}
    >
      {text}
    </div>
  </div>
);
