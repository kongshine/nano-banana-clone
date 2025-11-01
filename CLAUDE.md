# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个基于 Next.js 16 和 shadcn/ui 的现代 React 应用。项目采用了典型的组件化架构，主要用于展示产品特性。

## 开发命令

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run start` - 启动生产服务器
- `npm run lint` - 运行 ESLint 检查

## 技术栈

- **框架**: Next.js 16 (App Router)
- **UI 库**: shadcn/ui (New York 风格)
- **样式**: Tailwind CSS v4
- **表单**: React Hook Form + Zod 验证
- **图标**: Lucide React
- **语言**: TypeScript

## 项目结构

- `app/` - Next.js App Router 页面和布局
  - `page.tsx` - 主页面，组合所有组件
  - `layout.tsx` - 根布局
  - `globals.css` - 全局样式
- `components/` - 项目特定组件
  - `ui/` - shadcn/ui 基础组件库
  - `hero.tsx`, `features.tsx`, `editor.tsx` 等页面区块组件
- `lib/` - 工具函数和配置
  - `utils.ts` - 样式工具函数 (cn)
- `hooks/` - 自定义 React hooks

## 重要配置

- **路径别名**: `@/*` 映射到项目根目录
- **TypeScript**: 忽略构建错误 (ignoreBuildErrors: true)
- **图片**: 未优化配置 (unoptimized: true)
- **shadcn/ui**: 使用 neutral 基础色，支持 CSS 变量

## 环境变量配置

项目需要以下环境变量（在 `.env.local` 文件中）：

```env
# SeeDream-4 API
ARK_API_KEY=your_api_key
ARK_MODEL_ID=your_model_id

# Supabase 认证
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

## 认证系统

- **GitHub OAuth**: 使用 Supabase Auth 实现 GitHub 登录
- **服务端认证**: 采用服务器端渲染模式，确保安全性
- **认证流程**:
  1. 用户点击登录 → 重定向到 GitHub OAuth
  2. GitHub 授权后回调 → `/api/auth/github` 处理
  3. 交换代码获取会话 → 更新用户状态
- **认证中间件**: 保护需要登录的路由
- **详细配置**: 参见 `docs/AUTH_SETUP.md`

## API 集成

- **SeeDream-4**: AI 图像生成 API，支持文生图和图生图
- **API 路由**: `/api/generate` 处理图像生成请求
- **错误处理**: 完整的错误处理和用户反馈机制

## 组件架构

主页面采用组合式设计，包含以下主要区块：
- Header - 页头导航
- Hero - 主要展示区
- Features - 特性展示
- Editor - 编辑器组件
- Showcase - 案例展示
- Testimonials - 用户评价
- FAQ - 常见问题
- Footer - 页脚

所有 UI 组件都基于 shadcn/ui 构建，使用 class-variance-authority (CVA) 进行样式变体管理。