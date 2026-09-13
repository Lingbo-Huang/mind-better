/**
 * FlyingCoins —— 纯代码定制的动画（演示 customRender 逃生口）
 * ============================================================
 * 这个动画"金币一枚枚从右侧飞到主角手里"，用 cast 数据很难描述
 * （每个金币的运动轨迹、错开的时间都不同），所以直接写成代码。
 *
 * 这就是 manim 式的玩法：用 frame（帧数）算出每个金币此刻该在哪。
 *
 * TS 小课堂：
 * - 这个函数接收 frame，返回 React 画面 —— 正好符合 Scene.customRender 的签名
 * - Array.from({length: n}) 生成 n 个元素，用来批量画多个金币
 */
import React from "react";
import { interpolate } from "remotion";

/**
 * 生成一个 customRender 函数：count 枚金币依次从右侧飞入，落到目标点。
 * @param count 金币数量
 * @param targetX 目标水平位置（%）
 * @param targetY 目标垂直位置（px，相对底部）
 */
export function makeFlyingCoins(count = 5, targetX = 32, targetY = 320) {
  return (frame: number): React.ReactNode => {
    return (
      <>
        {Array.from({ length: count }).map((_, i) => {
          // 每枚金币错开 8 帧出发（i*8），形成"一个接一个"的队列感
          const start = i * 8;
          // 金币的水平位置：从 110%（屏幕外右侧）飞到 targetX
          const x = interpolate(frame, [start, start + 40], [110, targetX], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          // 垂直位置：先抛高一点再落下（用抛物线的感觉）
          const y = interpolate(frame, [start, start + 40], [targetY - 120, targetY], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          // 透明度：入场淡入
          const opacity = interpolate(frame, [start, start + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          // 还没出发的金币先不画
          if (frame < start) return null;

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${x}%`,
                bottom: y,
                transform: "translateX(-50%)",
                opacity,
                fontSize: 64,
                filter: "drop-shadow(0 0 16px #d4a24a)",
                zIndex: 50,
              }}
            >
              🪙
            </div>
          );
        })}
      </>
    );
  };
}
