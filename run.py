#!/usr/bin/env python
"""DeepSeek Chat Demo - 免费演示版"""

from app import create_app

# 创建应用实例
app = create_app()

if __name__ == '__main__':
    print("=" * 60)
    print("🤖 DeepSeek Chat Demo")
    print("=" * 60)
    print("🎯 免费演示版 · 无需API密钥")
    print("🌐 访问地址: http://127.0.0.1:5000")
    print("📝 所有回复都是模拟数据，展示界面效果")
    print("=" * 60)
    print("按 Ctrl+C 停止服务")
    print("=" * 60)
    
    app.run(host='127.0.0.1', port=5000, debug=True)