/**
 * SceneBackdrop —— 场景背景
 * --------------------------
 * 给一幕提供背景：黑场标题卡 / 暗黑抽象底 / 暖黄纸纹底。
 * 背景也是组件，后续要做"纸纹""海边"都可以在这里加。
 */
import React from "react";

export interface SceneBackdropProps {
  sceneId: string;
  /** 标题卡大标题（仅 titlecard 场景用） */
  title?: string;
}

export const SceneBackdrop: React.FC<SceneBackdropProps> = ({ sceneId, title }) => {
  switch (sceneId) {
    case "titlecard-dark":
      return (
        <Absolute fill bg="#050506" center>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#c0392b", fontSize: 90, fontWeight: 900, letterSpacing: 12, textShadow: "0 0 40px rgba(192,57,43,.6)" }}>
              {title ?? ""}
            </div>
            <div style={{ color: "#8a8578", fontSize: 28, letterSpacing: 10, marginTop: 30 }}>START</div>
          </div>
        </Absolute>
      );
    case "paper-texture":
      return <Absolute fill bg="#F5EBD7" />;
    case "abstract-dark":
    default:
      return (
        <Absolute
          fill
          bg="radial-gradient(120% 100% at 50% 0%, #14161d 0%, #08090c 70%)"
        />
      );
  }
};

/** 一个便捷的全屏容器小组件（减少重复样式） */
const Absolute: React.FC<{
  fill?: boolean;
  bg?: string;
  center?: boolean;
  children?: React.ReactNode;
}> = ({ bg, center, children }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: bg,
      display: center ? "flex" : "block",
      alignItems: center ? "center" : undefined,
      justifyContent: center ? "center" : undefined,
    }}
  >
    {children}
  </div>
);
