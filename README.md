# AI Chat Frontend

基于 Vue 3 + Vite 构建的 AI 聊天前端模板项目，开箱即用，支持 SSE 流式对话、Markdown 实时渲染、代码高亮与复制等功能。可作为 AI 聊天应用的基础模板快速二次开发。

## 功能特性

- **SSE 流式对话** — 基于 EventSource 实现流式消息接收，逐字输出 AI 回复
- **Markdown 实时渲染** — 使用 markdown-it 将流式 Markdown 文本实时渲染为 HTML
- **代码高亮** — 集成 highlight.js，自动检测语言并高亮代码块
- **代码复制** — 代码块一键复制，带视觉反馈
- **SVG 图标管理** — 基于 vite-plugin-svg-icons + 自定义 SvgIcon 组件，按需加载图标
- **Ant Design Vue** — 组件库按需引入，无需手动导入组件和样式
- **Tailwindcss 4.x** — 原子化 CSS，通过 Vite 插件零配置集成
- **Vue Router** — Hash 模式路由，无需服务端配置

## 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | Vue | 3.5.x |
| 构建工具 | Vite | 8.x |
| 路由 | Vue Router | 5.x |
| UI 组件库 | Ant Design Vue | 4.x |
| CSS 框架 | Tailwindcss | 4.x |
| Markdown 渲染 | markdown-it | 14.x |
| 代码高亮 | highlight.js | 11.x |
| SVG 图标 | vite-plugin-svg-icons | 2.x |

## 项目结构

```
aichat-frontend/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── icons/                  # SVG 图标目录
│   │   │   ├── deepseek-logo.svg
│   │   │   └── up-arrow.svg
│   │   ├── base.css                # 全局基础样式
│   │   └── main.css                # 入口样式（Tailwindcss）
│   ├── components/
│   │   ├── StreamMarkdownRender.vue # Markdown 流式渲染组件
│   │   └── SvgIcon.vue             # SVG 图标组件
│   ├── router/
│   │   └── index.js                # 路由配置
│   ├── views/
│   │   └── Index.vue               # 聊天主页
│   ├── App.vue                     # 根组件
│   └── main.js                     # 入口文件
├── index.html
├── package.json
└── vite.config.js
```

## 快速开始

### 环境要求

- Node.js: `^20.19.0` 或 `>=22.12.0`

### 安装与运行

```bash
# 克隆项目
git clone <repository-url>
cd aichat-frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

项目默认运行在 `http://localhost:15173`。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 对接后端 API

项目使用浏览器原生 EventSource 对接 SSE（Server-Sent Events）接口。默认接口地址为：

```
GET http://localhost:28080/ali/v1/generateStream?message=用户消息
```

后端 SSE 响应格式要求：

```
data: {"v": "文本片段1"}

data: {"v": "文本片段2"}

data: {"v": "文本片段3"}
```

每条消息为 JSON 格式，`v` 字段为文本片段，前端会持续拼接并实时渲染。

### 修改接口地址

编辑 `src/views/Index.vue` 中的 EventSource URL：

```js
eventSource = new EventSource(`http://your-api-host/your-endpoint?message=${encodeURIComponent(userMessage)}`)
```

### 使用代理避免跨域

编辑 `vite.config.js`，取消注释并修改 proxy 配置：

```js
server: {
  port: 15173,
  //取消注释并根据项目实际情况修改 proxy 配置：
  proxy: {
    '/api': {
      target: 'http://localhost:28080',
      changeOrigin: true,
      secure: false,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  },
}
```

## 自定义指南

### 添加新页面

1. 在 `src/views/` 下创建 `.vue` 文件
2. 在 `src/router/index.js` 中注册路由：

```js
const routes = [
    { path: '/', component: () => import('@/views/Index.vue'), meta: { title: 'AI聊天' } },
    { path: '/settings', component: () => import('@/views/Settings.vue'), meta: { title: '设置' } }
]
```

### 添加 SVG 图标

1. 将 `.svg` 文件放入 `src/assets/icons/` 目录
2. 在组件中使用 SvgIcon 组件：

```html
<SvgIcon name="icon-file-name" customCss="w-6 h-6 text-blue-500" />
```

### 使用 Ant Design Vue 组件

模板已配置按需引入，直接在模板中使用即可，无需手动 import：

```html
<a-button type="primary">按钮</a-button>
<a-input v-model:value="text" placeholder="请输入" />
<a-modal v-model:open="visible" title="对话框">内容</a-modal>
```

## 开发工具推荐

- [VS Code](https://code.visualstudio.com/)
- [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar)（VS Code 扩展）
- [Vue.js DevTools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)（浏览器扩展）

## License

[MIT](./LICENSE)
