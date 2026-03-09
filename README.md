# DeepSeek Chat Demo 🤖

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.8+](https://img.shields.io/badge/python-3.8+-blue.svg)](https://www.python.org/downloads/)
[![Flask](https://img.shields.io/badge/Flask-2.3.3-green.svg)](https://flask.palletsprojects.com/)

## 🎯 项目特点

**完全免费 · 无需API密钥 · 零配置 · 即克隆即运行**

这是一个 DeepSeek 聊天界面的演示项目，展示了完整的聊天应用功能，**所有回复都是模拟数据**，不需要任何 API 密钥，克隆下来就能直接运行！

## ✨ 功能展示

- 💬 **多轮对话** - 模拟真实对话流程
- 🎯 **双模型切换** - 通用/推理模型界面
- 💰 **余额显示** - 模拟账户余额
- 📊 **Token统计** - 展示使用量统计
- 🧹 **清空历史** - 一键清空对话
- 📱 **响应式设计** - 支持电脑和手机
- 🎨 **精美UI** - 现代化聊天界面

## 🖥️ 在线预览
方法2：使用虚拟环境
bash
# 克隆项目
git clone https://github.com/yourusername/deepseek-chat-demo.git
cd deepseek-chat-demo

# 创建虚拟环境
python -m venv venv

# 激活虚拟环境
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# 安装依赖
pip install -r requirements.txt

# 运行
python run.py
📂 项目结构
text
deepseek-chat-demo/
├── app/
│   ├── __init__.py          # 应用工厂
│   ├── routes.py             # 路由和模拟数据
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css    # 样式文件
│   │   └── js/
│   │       └── main.js       # 前端交互
│   └── templates/
│       └── index.html        # 主页面
├── .gitignore                 # Git忽略文件
├── requirements.txt           # 依赖列表（只有Flask）
├── run.py                     # 启动脚本
└── README.md                  # 项目说明
🎨 界面预览
功能	预览
聊天界面	现代化UI，支持消息动画
侧边栏	余额显示、模型切换、历史记录
响应式	完美适配移动端
🔧 自定义修改
如果你想基于此项目开发真实版本：

在 routes.py 中替换 generate_mock_reply 函数

添加真实的 DeepSeek API 调用

在 .env 中配置你的 API 密钥

📝 注意事项
⚠️ 这是一个演示项目，所有AI回复都是模拟的

✅ 完全免费，无需任何配置

🔒 不涉及任何敏感信息，可以安全上传GitHub

🎓 适合学习Flask和前端开发

🤝 贡献
欢迎提交Issue和PR！

📄 许可证
MIT License

🙏 致谢
DeepSeek - 真实的AI模型

Flask - Web框架

如果这个项目对你有帮助，请给个Star ⭐️

text

## 🚀 如何使用

### 1. 克隆项目
```bash
git clone https://github.com/yourusername/deepseek-chat-demo.git
cd deepseek-chat-demo
2. 安装依赖
bash
pip install flask
3. 运行
bash
python run.py
4. 访问
打开浏览器，输入 http://127.0.0.1:5000