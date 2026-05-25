# 🚀 Portfolio Starter — AI Coder Quest

这是一个极简的个人作品集模板，专为 AI Coder Quest 第二章学员设计。
克隆这个项目，修改内容，部署你自己的个人网站！

## ✨ 特点

- 🌙 深色主题，渐变高亮，开箱即美
- ⚡ 基于 Next.js 14 + React 18 + Tailwind CSS
- 📱 完全响应式，手机电脑都好看
- 🎯 零数据库、零登录，纯静态站点
- 🛠️ 代码中有中文注释，告诉你在哪里修改

## 📦 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 打开浏览器访问
# http://localhost:3000
```

## 🎨 如何自定义

打开 `app/page.tsx`，你会看到类似这样的注释：

```tsx
{/* ✏️ 在这里改成你的名字 */}
```

按照注释提示，把占位内容替换成你自己的信息：

1. **名字和头衔** — 在 Hero 区域修改
2. **个人简介** — 在 Bio 部分修改
3. **项目作品** — 在 Projects 区域添加你的项目
4. **技能标签** — 在 Skills 区域修改
5. **联系方式** — 在 Contact 区域修改

## 🚢 部署

推荐使用 [Vercel](https://vercel.com) 一键部署：

1. 把代码推送到 GitHub
2. 在 Vercel 导入你的仓库
3. 点击 Deploy，完成！

## 📁 项目结构

```
portfolio-starter/
├── app/
│   ├── layout.tsx    # 页面布局（字体、主题）
│   ├── page.tsx      # 主页内容（在这里修改！）
│   └── globals.css   # 全局样式
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

## 💡 小贴士

- 修改代码后保存，页面会自动刷新
- 想改颜色？搜索 `from-` 和 `to-` 修改渐变色
- 想加页面？在 `app/` 下新建文件夹即可

---

Made with ❤️ for AI Coder Quest
