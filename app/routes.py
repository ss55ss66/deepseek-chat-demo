from flask import render_template, session, request, jsonify
import random
import time

def init_app(app):
    """初始化路由"""
    
    @app.route('/')
    def index():
        """首页"""
        return render_template('index.html')
    
    @app.route('/api/chat', methods=['POST'])
    def chat():
        """聊天API - 使用模拟数据"""
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "error": "无效的请求"}), 400
        
        user_message = data.get('message', '').strip()
        
        if not user_message:
            return jsonify({"success": False, "error": "消息不能为空"}), 400
        
        # 模拟思考时间
        time.sleep(0.5)
        
        # 从session获取对话历史
        messages = session.get('messages', [])
        messages.append({"role": "user", "content": user_message})
        
        # 根据用户输入生成模拟回复
        reply = generate_mock_reply(user_message, messages)
        
        # 添加AI回复到历史
        messages.append({"role": "assistant", "content": reply})
        
        # 只保留最近10轮对话
        if len(messages) > 20:
            messages = messages[-20:]
        
        session['messages'] = messages
        session.modified = True
        
        # 模拟token用量
        mock_usage = {
            "total_tokens": random.randint(50, 200),
            "prompt_tokens": random.randint(20, 100),
            "completion_tokens": random.randint(30, 100)
        }
        
        return jsonify({
            "success": True,
            "content": reply,
            "usage": mock_usage,
            "elapsed": round(random.uniform(0.5, 1.5), 2)
        })
    
    @app.route('/api/clear', methods=['POST'])
    def clear():
        """清空对话历史"""
        session['messages'] = []
        return jsonify({"success": True})
    
    @app.route('/api/balance', methods=['GET'])
    def balance():
        """获取余额 - 模拟数据"""
        return jsonify({
            "success": True,
            "balance": "9.99",
            "currency": "CNY",
            "is_demo": True
        })
    
    @app.route('/api/history', methods=['GET'])
    def history():
        """获取对话历史"""
        messages = session.get('messages', [])
        return jsonify({
            "success": True,
            "history": messages
        })

def generate_mock_reply(user_message, history):
    """生成模拟回复"""
    
    # 预设的回复模板
    responses = [
        "这是一个模拟回复！在实际项目中，这里会调用DeepSeek API。",
        "我理解你的问题。作为演示版本，我使用预设的回复来展示界面效果。",
        f"你刚刚说的是：'{user_message[:20]}...' 这是一个很好的问题！",
        "在真实的DeepSeek应用中，你会得到更智能的回答。",
        "这个项目展示了DeepSeek聊天的界面和交互流程。",
        "你可以看到消息是如何发送和接收的，还有打字机效果和token统计。",
        "要体验真实的AI能力，需要配置DeepSeek API密钥。",
        "这个演示版本完全免费，任何人都可以克隆运行！"
    ]
    
    # 根据输入内容选择不同的回复风格
    user_lower = user_message.lower()
    
    if any(word in user_lower for word in ['你好', 'hi', 'hello', '在吗']):
        return "你好！我是DeepSeek AI助手（演示版）。有什么可以帮你的吗？"
    
    elif any(word in user_lower for word in ['名字', '你是谁', '叫什么']):
        return "我是DeepSeek AI聊天演示程序，基于Flask构建，展示了完整的聊天界面功能。"
    
    elif any(word in user_lower for word in ['功能', '能做什么', '你会什么']):
        return "作为演示版本，我展示了：多轮对话、模型切换、余额显示、token统计、清空历史等功能。"
    
    elif any(word in user_lower for word in ['api', '密钥', 'key', '收费']):
        return "这个演示版本不需要API密钥，完全免费！如果你想体验真实API，可以在项目中配置你的DeepSeek密钥。"
    
    elif any(word in user_lower for word in ['谢谢', '感谢']):
        return "不客气！希望这个演示对你有帮助。"
    
    elif any(word in user_lower for word in ['代码', 'github', '开源']):
        return "这个项目的代码完全开源，可以在GitHub上找到。欢迎Star和贡献！"
    
    # 随机回复
    return random.choice(responses)