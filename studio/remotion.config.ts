// Remotion 配置文件：告诉 Remotion 视频渲染的全局设置
import { Config } from "@remotion/cli/config";

// 视频分辨率：竖屏 1080x1920（小红书/视频号竖版）
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
