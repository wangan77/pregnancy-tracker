# 孕期饮食记录小程序

Vue3 + Uni-app 开发的孕期饮食记录和血糖监测应用，支持微信小程序 + Web 端跨平台部署。

## ✨ 功能特性

- 🍽️ **饮食记录**
  - 记录每日三餐及加餐
  - 选择食物类别（碳水、蛋白、脂肪、蔬菜、水果等）
  - 记录摄入量（克数）
  - 添加自定义食物

- 🩺 **血糖监测**
  - 记录空腹血糖和餐后血糖
  - 血糖值输入（mg/dL 或 mmol/L 可切换）
  - 记录时间和餐次
  - 血糖趋势图表

- 📊 **孕期信息**
  - 孕周计算和预估
  - 体重追踪
  - 营养建议推送

- 💾 **数据管理**
  - 本地存储 + 云同步预留
  - 数据导出
  - 温馨提示

## 📋 环境要求

- Node.js >= 16.x
- npm 或 yarn
- 微信开发者工具

## 🚀 安装依赖

```bash
npm install
```

## 💻 开发运行

### Web 端
```bash
npm run dev:web
```
访问: http://localhost:3000

### 微信小程序
```bash
npm run dev:mp-weixin
```
使用微信开发者工具打开 `dist/dev/mp-weixin` 目录

## 📦 构建

### Web 构建
```bash
npm run build:web
```

### 微信小程序发布包
```bash
npm run build:mp-weixin
```
构建产物: `dist/build/mp-weixin/`

## 📱 部署到微信小程序

1. 配置 `src/manifest.json` 中的 `applet.appid`
   ```json
   {
     "mp-weixin": {
       "appid": "your-weapp-appid"
     }
   }
   ```

2. 构建小程序：
   ```bash
   npm run build:mp-weixin
   ```

3. 打开微信开发者工具
   - 导入项目: 选择 `dist/build/mp-weixin`
   - 填写项目名称和路径
   - 点击"确定"

4. 点击"上传"
   - 填写版本号
   - 填写备注
   - 上传到微信后台

5. 在微信公众平台提交审核发布

## 🌐 部署到 Web

使用 Vercel/Netlify/Docker 部署：

```bash
# 构建产物在 dist/build/ 目录
# 将 dist/build 目录部署到静态服务器
```

### Vercel 部署
```bash
npm i -g vercel
vercel
```

### Docker 部署
```Dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build:web
EXPOSE 3000
CMD ["npm", "run", "dev:web"]
```

## 📦 项目结构

```
pregnancy-tracker/
├── src/
│   ├── pages/              # 页面组件
│   │   ├── index/         # 首页引导页
│   │   ├── home/          # 首页
│   │   ├── blood-sugar/   # 血糖记录
│   │   ├── dietary/       # 饮食记录
│   │   ├── statistics/    # 数据统计
│   │   ├── settings/      # 设置
│   │   └── food-catalog/  # 食物库
│   ├── components/        # 公共组件
│   ├── data/              # 数据类型定义
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia 状态管理
│   ├── static/            # 静态资源
│   ├── App.vue            # 根组件
│   ├── main.ts            # 入口文件
│   ├── manifest.json      # 应用配置
│   ├── pages.json         # 页面路由配置
│   └── uni.scss           # 全局样式
├── dist/                  # 构建产物
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🔧 配置说明

### 修改应用名称
编辑 `src/manifest.json`:
```json
{
  "name": "你的应用名称"
}
```

### 修改主题色
编辑 `src/uni.scss`：
```scss
$primary-color: #4285F4;  // 你的主题色
```

### 自定义食物库
编辑 `src/stores/index.ts` 中的 `foodDatabase` 数组

### 添加新的页面
1. 在 `src/pages/` 创建 Vue 组件
2. 在 `src/pages.json` 中注册页面
3. 配置 TabBar（如需显示在底部菜单）

## 📊 孕期血糖参考标准

| 类型 | 正常范围 |
|------|---------|
| 空腹血糖 | 3.9 - 5.6 mmol/L |
| 餐后2小时血糖 | < 7.8 mmol/L |

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

ISC

## 🙏 致谢

- Uni-app 框架
- Pinia 状态管理
- Vue 3