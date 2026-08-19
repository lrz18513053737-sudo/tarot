# 月隐塔罗

神秘优雅风格的完整塔罗占卜体验，基于 Next.js 构建。

当前版本包含：

- 首页塔罗文化介绍与完整占卜流程说明
- 5 类问题：发展趋势、行动决策、感情关系、二选一、自我困惑
- AI 在抽牌前校验问题有效性、信息完整度及类型匹配度
- 快速单张、自动映射三牌阵、凯尔特十字三种深度
- 手动选牌与一键抽取，包含正位 / 逆位
- 完整 78 张 Rider–Waite–Smith 公版牌面与中文牌义
- 牌库分类筛选、关键词搜索和牌面详情
- 服务端 AI 综合解读，失败时自动回退本地基础解读
- 浏览器本地仅保存最近一次完整结果
- 桌面、平板和手机响应式界面

## 本地运行

本项目使用 Next.js。

```bash
pnpm install
pnpm dev
```

打开：

```text
http://127.0.0.1:3000
```

## 配置 AI 解读

复制 `.env.example` 为 `.env.local`：

```bash
cp .env.example .env.local
```

然后填入：

```text
AI_API_URL=兼容 OpenAI Chat Completions 的完整接口地址
AI_API_KEY=你的 API Key
AI_MODEL=gpt-5.6-sol
```

密钥仅由 Next.js 服务端读取，`.env.local` 已在 `.gitignore` 中排除。没有配置密钥或远程服务不可用时，网站自动使用本地基础校验与解读。

## 构建检查

```bash
pnpm typecheck
pnpm build
```

## 部署到 Vercel

1. 把项目推送到 GitHub。
2. 在 Vercel 导入这个仓库。
3. 在 Vercel 项目的 Environment Variables 中添加：
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL`
4. 部署后即可得到可分享网页链接。

## 主要文件

- `app/page.tsx`：首页、占卜、牌库、最近解读与完整交互流程
- `app/api/validate-question/route.ts`：AI 问题校验接口
- `app/api/reading/route.ts`：AI 综合解读及本地回退接口
- `lib/tarot.ts`：问题类型、牌阵和 78 张牌数据
- `lib/reading.ts`：本地基础解读和 AI 返回格式整理
- `app/globals.css`：神秘优雅深色视觉与响应式样式
- `public/tarot-cards/`：本地托管的公版 Rider–Waite–Smith 牌面

牌面图像取自公共领域的 Rider–Waite–Smith Tarot（Pamela Colman Smith 绘制，1910 年版本），本地托管以保证页面稳定加载。
