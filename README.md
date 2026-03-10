# Navigator · 轻量网站导航

一个无需后端、开箱即用的个人网站导航页，支持导航管理与私密分类保护。

## 功能

| 功能 | 说明 |
|------|------|
| 🌙 深/亮主题 | 一键切换，偏好持久化 |
| 🔍 实时搜索 | 即时过滤卡片，支持关键词高亮 |
| 🏷️ 分类过滤 | 点击分类标签快速筛选 |
| 🌐 搜索引擎跳转 | Google / Bing / 百度 / B站 / GitHub |
| ⚙️ 导航管理 | 添加、编辑、删除、上下排序 |
| 🔒 私密分类 | 指定分类加密存储，保护个人内容 |
| ⌨️ 快捷键 | `/` 聚焦搜索，`ESC` 清空/关闭 |
| 📱 响应式 | 移动端自适应布局 |

## 文件结构

```
Navigator/
├── index.html       # 页面结构
├── style.css        # 样式（深/亮主题）
├── app.js           # 核心逻辑（数据、管理、交互）
└── crypto-util.js   # 加密工具（AES-GCM + PBKDF2）
```

## 快速使用

### 直接打开

用浏览器直接打开 `index.html` 即可，无需服务器。

### 本地服务器（推荐，解锁跨域 favicon）

```bash
python -m http.server 8080
# 然后访问 http://localhost:8080
```

### 部署到 GitHub Pages

1. 推送到 GitHub 仓库
2. 进入 Settings → Pages → Source 选择 `main` 分支
3. 访问 `https://你的用户名.github.io/仓库名`

## 添加你的网站

点击右上角 **⚙️ 管理** → **➕ 添加**，填写信息后保存即可。

数据持久化在浏览器 `localStorage`，清除浏览器数据会丢失（可提前导出/备份 localStorage）。


## 本地开发

```bash
git clone <仓库地址>
cd Navigator
python -m http.server 8080
```
