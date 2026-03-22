// 登录表单验证
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;
        if (!phone || !password) {
            alert('请输入完整的账号和密码！');
        } else {
            alert('登录成功！（模拟效果，实际需对接后端）');
        }
    });
}

// 注册表单验证
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = document.getElementById('reg-phone').value;
        const code = document.getElementById('verify-code').value;
        const password = document.getElementById('reg-password').value;
        if (!phone || !code || !password) {
            alert('请填写完整的注册信息！');
        } else if (password.length < 8 || password.length > 20) {
            alert('密码长度需在8-20位之间！');
        } else {
            alert('注册成功！（模拟效果，实际需对接后端）');
        }
    });

    // 模拟发送验证码
    const sendCodeBtn = document.querySelector('.send-code');
    if (sendCodeBtn) {
        sendCodeBtn.addEventListener('click', () => {
            alert('验证码已发送至您的手机（模拟）');
            sendCodeBtn.disabled = true;
            let count = 60;
            const timer = setInterval(() => {
                sendCodeBtn.textContent = `${count}秒后重新获取`;
                count--;
                if (count < 0) {
                    clearInterval(timer);
                    sendCodeBtn.disabled = false;
                    sendCodeBtn.textContent = '获取验证码';
                }
            }, 1000);
        });
    }
}