#!/usr/bin/env python3
"""小米 MiMo TTS 样音生成器
用法:
  export MIMO_API_KEY=你的key
  python3 mimo_tts.py
"""
import base64, os, sys
from openai import OpenAI

API_KEY = os.environ.get("MIMO_API_KEY")
if not API_KEY:
    print("❌ 请先设置环境变量: export MIMO_API_KEY=你的key")
    sys.exit(1)

client = OpenAI(api_key=API_KEY, base_url="https://api.xiaomimimo.com/v1")

# 同一段测试文案（葬经人式悬疑旁白）
TEXT = "五个海盗分一百枚金币。规则是，从 A 开始提方案，半数同意就通过，否则，扔进海里。你是 A。你最多能给自己留多少金币，还能活命？"

# 候选音色：预置 + 音色设计
CANDIDATES = [
    ("preset_suda",   "mimo-v2.5-tts",            {"voice": "苏打"}, "预置·苏打(男)"),
    ("preset_baihua", "mimo-v2.5-tts",            {"voice": "白桦"}, "预置·白桦(男)"),
    ("design_suspense","mimo-v2.5-tts-voicedesign",{"user_message": "低沉悬疑的男声旁白，语速偏慢，带一点神秘感和压迫感，像讲一个细思极恐的故事"}, "设计·悬疑旁白"),
]

def gen(tag, model, extra, label):
    try:
        kwargs = dict(model=model, messages=[{"role":"user","content":TEXT}], audio={"format":"wav"})
        if "user_message" in extra:
            kwargs["messages"]=[{"role":"user","content":extra["user_message"]+"。"+TEXT}]
        else:
            kwargs["audio"]["voice"]=extra["voice"]
        r = client.chat.completions.create(**kwargs)
        msg = r.choices[0].message
        data = base64.b64decode(msg.audio.data)
        out = f"sample_{tag}.wav"
        with open(out,"wb") as f: f.write(data)
        print(f"✅ {label}: {out} ({len(data)} bytes)")
        return out
    except Exception as e:
        print(f"❌ {label}: {e}")
        return None

if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    for tag, model, extra, label in CANDIDATES:
        gen(tag, model, extra, label)
    print("\n完成。用播放器打开 sample_*.wav 试听对比。")
