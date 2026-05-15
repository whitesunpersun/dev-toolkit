# 🚀 GitHub 仓库创建和推送指南

## 方法1: 手动创建GitHub仓库（推荐）

### 步骤1: 创建GitHub仓库

1. **打开浏览器访问**: https://github.com/new

2. **填写仓库信息**:
   - Repository name: `dev-toolkit`
   - Description: `One-stop CLI toolkit for developers`
   - 选择 ☑️ Public
   - ☐ 不要勾选 "Add a README file"
   - ☐ 不要勾选 "Add .gitignore"
   - ☐ 不要勾选 "Choose a license"

3. **点击 "Create repository"**

### 步骤2: 推送代码到GitHub

创建仓库后，GitHub会显示推送命令。**在Git Bash中运行**:

```bash
cd F:/aimoney
git remote add origin https://github.com/YOUR_USERNAME/dev-toolkit.git
git branch -M main
git push -u origin main
```

**将 `YOUR_USERNAME` 替换为你的GitHub用户名**

### 步骤3: 验证

访问 `https://github.com/YOUR_USERNAME/dev-toolkit` 确认代码已推送

---

## 方法2: 安装GitHub CLI（可选）

如果想用命令行创建仓库:

### Windows安装:
```bash
winget install --id GitHub.cli
```

### 然后运行:
```bash
gh auth login
gh repo create dev-toolkit --public --source=F:/aimoney --push
```

---

## ✅ 完成后

1. 访问你的仓库: `https://github.com/YOUR_USERNAME/dev-toolkit`
2. 确认所有文件都已上传
3. 继续下一步: 发布到npm

## 需要帮助?
如果遇到问题，告诉我错误信息！
