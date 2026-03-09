// DOM 元素
const messagesContainer = document.getElementById('messagesContainer');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearBtn');
const newChatBtn = document.getElementById('newChatBtn');
const modelSelect = document.getElementById('modelSelect');
const balanceSpan = document.getElementById('balance');
const tokenUsage = document.getElementById('tokenUsage');
const githubLink = document.getElementById('githubLink');

// 状态
let isLoading = false;
let messageCount = 0;

// 设置GitHub链接
githubLink.href = 'https://github.com/yourusername/deepseek-chat-demo';

// 工具函数：格式化时间
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('zh-CN', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    });
}

// 工具函数：转义HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 添加消息到界面
function addMessage(content, role) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    messageDiv.id = `msg-${Date.now()}`;
    
    const avatar = role === 'user' ? '👤' : '🤖';
    const time = getCurrentTime();
    const escapedContent = escapeHtml(content).replace(/\n/g, '<br>');
    
    messageDiv.innerHTML = `
        <div class="avatar">${avatar}</div>
        <div class="content">
            ${escapedContent}
            <div class="message-time">${time}</div>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
    
    // 添加动画类
    setTimeout(() => {
        messageDiv.style.opacity = '1';
    }, 10);
    
    messageCount++;
}

// 显示加载动画
function showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.id = 'loading';
    loadingDiv.innerHTML = '<div class="loading-dots"><span></span><span></span><span></span></div>';
    messagesContainer.appendChild(loadingDiv);
    scrollToBottom();
}

// 隐藏加载动画
function hideLoading() {
    const loading = document.getElementById('loading');
    if (loading) {
        loading.remove();
    }
}

// 显示错误信息
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = `❌ ${message}`;
    messagesContainer.appendChild(errorDiv);
    scrollToBottom();
    
    setTimeout(() => {
        errorDiv.style.opacity = '0';
        errorDiv.style.transform = 'translateY(-20px)';
        setTimeout(() => errorDiv.remove(), 300);
    }, 3000);
}

// 显示提示信息
function showInfo(message) {
    const infoDiv = document.createElement('div');
    infoDiv.className = 'error-message';
    infoDiv.style.background = '#e3f2fd';
    infoDiv.style.color = '#1976d2';
    infoDiv.style.borderLeftColor = '#1976d2';
    infoDiv.textContent = `ℹ️ ${message}`;
    messagesContainer.appendChild(infoDiv);
    scrollToBottom();
    
    setTimeout(() => {
        infoDiv.style.opacity = '0';
        infoDiv.style.transform = 'translateY(-20px)';
        setTimeout(() => infoDiv.remove(), 300);
    }, 3000);
}

// 滚动到底部
function scrollToBottom() {
    messagesContainer.scrollTo({
        top: messagesContainer.scrollHeight,
        behavior: 'smooth'
    });
}

// 自动调整文本框高度
userInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 150) + 'px';
});

// 发送消息
async function sendMessage() {
    const message = userInput.value.trim();
    if (!message || isLoading) return;
    
    // 清空输入框
    userInput.value = '';
    userInput.style.height = 'auto';
    
    // 显示用户消息
    addMessage(message, 'user');
    
    // 显示加载动画
    showLoading();
    
    isLoading = true;
    sendBtn.disabled = true;
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                model: modelSelect.value
            })
        });
        
        const data = await response.json();
        hideLoading();
        
        if (data.success) {
            addMessage(data.content, 'assistant');
            
            if (data.usage && data.usage.total_tokens) {
                const elapsed = data.elapsed ? ` (${data.elapsed}s)` : '';
                tokenUsage.textContent = `本次使用: ${data.usage.total_tokens} tokens${elapsed}`;
            }
            
            // 更新余额
            updateBalance();
            
            // 显示提示
            if (messageCount === 2) {
                showInfo('提示：这是演示版本，所有回复都是模拟的！');
            }
        } else {
            showError(data.error || '请求失败');
        }
    } catch (error) {
        hideLoading();
        showError('网络错误，请检查连接');
        console.error('Error:', error);
    } finally {
        isLoading = false;
        sendBtn.disabled = false;
        userInput.focus();
    }
}

// 更新余额
async function updateBalance() {
    try {
        const response = await fetch('/api/balance');
        const data = await response.json();
        if (data.success !== false) {
            balanceSpan.textContent = data.balance || '9.99';
        }
    } catch (error) {
        console.error('更新余额失败:', error);
    }
}

// 清空对话
async function clearChat() {
    try {
        const response = await fetch('/api/clear', { method: 'POST' });
        const data = await response.json();
        
        if (data.success) {
            messagesContainer.innerHTML = `
                <div class="message assistant">
                    <div class="avatar">🤖</div>
                    <div class="content">
                        对话已清空！我是 DeepSeek AI 助手（演示版）。<br><br>
                        这是一个完全免费的演示项目，不需要任何API密钥。<br>
                        你可以体验完整的聊天界面功能，所有回复都是模拟的。<br><br>
                        有什么想聊的吗？
                        <div class="message-time">${getCurrentTime()}</div>
                    </div>
                </div>
            `;
            tokenUsage.textContent = '';
            messageCount = 0;
        }
    } catch (error) {
        showError('清空失败');
    }
}

// 新对话
function newChat() {
    messagesContainer.innerHTML = `
        <div class="message assistant">
            <div class="avatar">🤖</div>
            <div class="content">
                你好！我是 DeepSeek AI 助手（演示版）。<br><br>
                这是一个完全免费的演示项目，不需要任何API密钥。<br>
                你可以体验完整的聊天界面功能，所有回复都是模拟的。<br><br>
                有什么想聊的吗？
                <div class="message-time">${getCurrentTime()}</div>
            </div>
        </div>
    `;
    tokenUsage.textContent = '';
    messageCount = 0;
    userInput.focus();
    
    // 清空服务器历史
    fetch('/api/clear', { method: 'POST' }).catch(() => {});
}

// 加载历史对话
async function loadHistory() {
    try {
        const response = await fetch('/api/history');
        const data = await response.json();
        
        if (data.success && data.history.length > 0) {
            messagesContainer.innerHTML = '';
            data.history.forEach(msg => {
                addMessage(msg.content, msg.role);
            });
        }
    } catch (error) {
        console.error('加载历史失败:', error);
    }
}

// 事件监听
sendBtn.addEventListener('click', sendMessage);
clearBtn.addEventListener('click', clearChat);
newChatBtn.addEventListener('click', newChat);

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// 初始化
userInput.focus();
setInterval(updateBalance, 30000); // 每30秒更新一次余额

// 添加欢迎消息
window.addEventListener('load', () => {
    console.log('DeepSeek Chat Demo 已加载');
    console.log('这是一个免费演示项目，无需API密钥');
});