# 📦 npm 发布指南

## 包名更新
✅ 已将包名从 `dev-toolkit` 更改为 `dev-tools-kit`（原包名已被占用）

## 步骤1: 登录npm

在命令行运行:
```bash
npm login
```

然后按提示输入:
- **Username**: 你的npm用户名（如果没有，先访问 https://npmjs.com/signup 注册）
- **Password**: 你的密码
- **Email**: 你的邮箱
- **OTP**: 如果启用了两步验证，输入验证码

## 步骤2: 验证登录
```bash
npm whoami
```

应该显示你的npm用户名。

## 步骤3: 发布包
```bash
cd F:/aimoney/dev-toolkit
npm publish --access public
```

## 步骤4: 验证发布
访问 https://www.npmjs.com/package/dev-tools-kit 确认发布成功

## 步骤5: 测试安装
```bash
npm install -g dev-tools-kit
devkit --help
```

---

## ⚠️ 常见问题

### 问题1: "You do not have permission to publish"
**解决**: 确保包名没有被其他人占用，或者使用你的用户名作为scope: `@yourusername/dev-tools-kit`

### 问题2: "403 Forbidden"
**解决**: 检查邮箱是否已验证，访问 https://www.npmjs.com/email-edit

### 问题3: "E404"
**解决**: 确保使用 `--access public` 参数（对于scoped包）

---

## 📝 发布后
- 包安装命令: `npm install -g dev-tools-kit`
- 包页面: https://www.npmjs.com/package/dev-tools-kit
- 命令: `devkit` (不是 dev-tools-kit)

---

准备好了就告诉我！我会帮你执行发布命令。
