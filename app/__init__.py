from flask import Flask

def create_app():
    """应用工厂函数"""
    app = Flask(__name__)
    app.secret_key = 'demo-secret-key'
    
    # 注册路由
    from app import routes
    routes.init_app(app)
    
    return app