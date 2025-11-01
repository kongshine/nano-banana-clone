# GitHub OAuth 认证配置指南

本指南解释如何为 Nano Banana AI 图像编辑器设置基于 Supabase 的 GitHub OAuth 认证。

## 前提条件

- 一个 Supabase 账户
- 一个 GitHub 账户

## 第一步：创建 Supabase 项目

1. 访问 [Supabase 控制台](https://supabase.com/dashboard)
2. 点击 "New Project"
3. 选择你的组织
4. 输入项目详细信息：
   - **项目名称**: `nano-banana-ai`
   - **数据库密码**: 生成一个强密码
   - **区域**: 选择离用户最近的区域
5. 点击 "Create new project"
6. 等待项目创建完成（2-3分钟）

## 第二步：获取 Supabase 凭据

1. 在你的 Supabase 项目控制台中，进入 **Settings** → **API**
2. 复制以下值：
   - **Project URL**（以 `https://` 开头）
   - **Anon/public key**（以 `eyJ...` 开头）
   - **Service Role key**（以 `eyJ...` 开头）

## 第三步：配置环境变量

用你的 Supabase 凭据更新 `.env.local` 文件：

```env
ARK_API_KEY=your_api_key
ARK_MODEL_ID=your_model_id

# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

替换为：
- `https://your-project-id.supabase.co` 替换为你的实际项目 URL
- `your_anon_key_here` 替换为你的实际匿名密钥
- `your_service_role_key_here` 替换为你的实际服务角色密钥

## 第四步：创建 GitHub OAuth 应用

1. 访问 [GitHub 开发者设置](https://github.com/settings/developers)
2. 在左侧边栏中点击 "OAuth Apps"
3. 点击 "New OAuth App"
4. 填写应用程序详细信息：
   - **Application name**: `Nano Banana AI Editor`
   - **Homepage URL**: `http://localhost:3001`（用于开发）
   - **Authorization callback URL**: `http://localhost:3001/api/auth/github/callback`
5. 点击 "Register application"

## 第五步：获取 GitHub OAuth 凭据

创建 OAuth 应用后：
1. 点击 "Generate a new client secret"
2. 复制 **Client ID**（显示在应用页面上）
3. 复制 **Client Secret**（生成后显示）

## 第六步：在 Supabase 中配置 GitHub 提供商

1. 回到你的 Supabase 项目控制台
2. 导航到 **Authentication** → **Providers**
3. 在列表中找到 "GitHub" 并点击展开图标
4. 启用 GitHub 提供商
5. 输入你的 GitHub OAuth 凭据：
   - **Client ID**: 你的 GitHub 应用客户端 ID
   - **Client Secret**: 你的 GitHub 应用客户端密钥
6. 将 **Redirect URL** 设置为：`http://localhost:3001/api/auth/github/callback`
7. 点击 "Save"

## 第七步：测试认证功能

1. 重启开发服务器：
   ```bash
   npm run dev
   ```
2. 访问 `http://localhost:3001`
3. 点击 "Sign In" 或 "Launch Now"
4. 你应该被重定向到 GitHub 进行认证
5. 授权后，你将被重定向回应用

## 第八步：生产环境部署

对于生产环境部署：

1. 更新你的 GitHub OAuth 应用：
   - **Homepage URL**: 你的生产环境 URL（如 `https://your-app.vercel.app`）
   - **Authorization callback URL**: `https://your-app.vercel.app/api/auth/github/callback`

2. 更新你的 Supabase GitHub 提供商：
   - **Redirect URL**: `https://your-app.vercel.app/api/auth/github/callback`

3. 在你的托管平台上设置生产环境变量。

## 认证流程

1. 用户点击 "Sign In" → 重定向到 `/auth/login`
2. 用户点击 "Continue with GitHub" → 重定向到 GitHub OAuth
3. 用户授权应用 → 重定向回 `/api/auth/github`
4. 服务器交换代码获取会话 → 用户登录成功
5. 用户现在可以访问受保护的路由和功能

## 故障排除

### 常见问题

1. **"Invalid redirect_uri" 错误**
   - 确保 GitHub OAuth 应用中的回调 URL 与 Supabase 设置完全匹配
   - 检查是否有尾随斜杠或缺少 `http://` 前缀

2. **"Authentication failed" 错误**
   - 验证 `.env.local` 中的 Supabase 凭据
   - 确保在 Supabase 中启用了 GitHub 提供商
   - 检查重定向 URL 是否匹配

3. **"CORS" 错误**
   - 确保你的开发 URL（`http://localhost:3001`）已添加到 Supabase CORS 设置中

### 调试

1. 检查浏览器控制台是否有 JavaScript 错误
2. 检查网络选项卡中是否有失败的请求
3. 在控制台 → 日志中查看 Supabase 日志
4. 验证环境变量是否正确加载

## 安全注意事项

- 永远不要将 `.env.local` 提交到版本控制
- 为开发和生产环境使用不同的 OAuth 应用
- 定期轮换你的客户端密钥
- 在你的 GitHub 账户上启用双因素认证