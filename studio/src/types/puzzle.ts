/**
 * 题目（Puzzle）的数据模型
 * -----------------------
 * 这是整个工作台的"骨架"：一道题长什么样，全在这里定义。
 * TS 小课堂：`interface` 用来描述一个对象的"形状"——有哪些字段、各是什么类型。
 * 之后所有代码都靠这个类型来约束和自动提示。
 */

/** 一道题的一个分镜（视频里的一小段） */
export interface Scene {
  /** 这一幕的画面 id（对应 scenes 库里哪个场景），比如 "titlecard-dark" / "pirate-deck" */
  sceneId: string;
  /** 这一幕出场的角色与道具（对应 library 里的 id） */
  cast: CastMember[];
  /** 这一幕的字幕/旁白文字（也会拿去配音） */
  narration: string;
  /** 这一幕持续帧数（30fps 下，90 = 3 秒）。后续配音接入后会按语音时长自动调整 */
  durationInFrames: number;
}

/** 一个出场成员（角色或道具），以及它这一幕的状态 */
export interface CastMember {
  /** 素材 id，比如 "pirate-captain" / "coin-gold" */
  assetId: string;
  /** 初始水平位置，0~100（百分比），50 是正中 */
  x: number;
  /** 是否本幕主角（会被高亮聚焦） */
  focus?: boolean;
  /** 表情（对应角色 face 部件），比如 "neutral" / "think" / "talk" */
  expression?: string;
  /** 状态滤镜，比如 "dim"（被淘汰变暗） */
  status?: "normal" | "focus" | "dim";
  /** 可选：气泡台词 */
  bubble?: string;
}

/** 一道完整的题 */
export interface Puzzle {
  id: string;
  title: string;
  /** 类型标签，比如 "博弈论" / "概率" / "巧思" */
  category: string;
  /** 主题词（用于标题卡大字），比如 "分金死局" */
  theme: string;
  /** 选项（用户要回答的） */
  options: string[];
  /** 正确选项下标（从 0 开始） */
  answerIndex: number;
  /** 答案一句话（揭晓用） */
  answerText: string;
  /** 启迪金句（第四部分） */
  insight: string;
  /** 题目铺垫部分的分镜 */
  introScenes: Scene[];
  /** 推理演绎部分的分镜 */
  reasonScenes: Scene[];
}
