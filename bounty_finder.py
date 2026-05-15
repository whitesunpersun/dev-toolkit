#!/usr/bin/env python3
"""
赚钱机会追踪器
帮助追踪和管理各种赚钱机会
"""

import json
from datetime import datetime

# 已发现的机会
opportunities = {
    "algora": {
        "url": "https://algora.io/bounties/",
        "min_bounty": 500,
        "status": "待注册",
        "notes": "最低$500，最快速的途径"
    },
    "hackerone": {
        "url": "https://hackerone.com",
        "min_bounty": 50,
        "status": "待探索",
        "notes": "已支付$300M+，需要安全知识"
    },
    "gitcoin": {
        "url": "https://gitcoin.co",
        "min_bounty": 10,
        "status": "待探索",
        "notes": "加密货币赏金，有小额任务"
    }
}

def show_progress():
    """显示当前进度"""
    print("=== 赚钱目标追踪器 ===")
    print(f"目标: $8+ USD")
    print(f"当前: $0")
    print(f"\n发现的机会:")
    for name, info in opportunities.items():
        print(f"- {name}: ${info['min_bounty']}+ ({info['status']})")
    print(f"\n推荐: 从Algora开始，最低赏金${opportunities['algora']['min_bounty']}")

if __name__ == "__main__":
    show_progress()
