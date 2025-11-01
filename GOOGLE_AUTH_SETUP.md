# Google OAuth 认证配置指南

## 配置步骤

### 1. 创建 Google Cloud 项目

1. 访问 [Google Cloud Console](https://console.cloud.google.com/)
2. 创建新项目或选择现有项目
3. 在左侧导航栏中，选择 "APIs & Services" > "Credentials"

### 2. 配置 OAuth 2.0 客户端 ID

1. 点击 "Create Credentials" > "OAuth client ID"
2. 选择应用类型：**Web application**
3. 在 "Authorized redirect URIs" 中添加：
   ```
   https://[你的项目ID].supabase.co/auth/v1/callback
   ```
   注意：将 `[你的项目ID]` 替换为你的 Supabase 项目 ID（从 `.env.local` 中的 `NEXT_PUBLIC_SUPABASE_URL` 获取）

4. 点击 "Create" 完成创建
5. 记录下 **Client ID** 和 **Client Secret**

### 3. 配置 Supabase 认证

1. 访问 [Supabase Dashboard](https://app.supabase.com)
2. 选择你的项目
3. 在左侧导航栏中，选择 "Authentication" > "Providers"
4. 找到 **Google** 提供商
5. 点击展开，切换到 "Enabled"
6. 填入从 Google 获取的 **Client ID** 和 **Client Secret**
7. 点击 "Save" 保存配置

### 4. 更新环境变量（可选）

在 `.env.local` 文件中，Google OAuth 的配置会自动使用 Supabase 的设置，无需额外配置：

```env
# Supabase 配置（已存在）
NEXT_PUBLIC_SUPABASE_URL=https://你的项目ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的匿名密钥
```

### 5. 测试登录

1. 启动开发服务器：
   ```bash
   npm run dev
   ```

2. 访问登录页面：
   ```
   http://localhost:3000/auth/login
   ```

3. 点击 "Continue with Google" 按钮
4. 如果配置正确，会跳转到 Google 登录页面
5. 登录成功后会重定向回应用首页

## 常见问题

### 问题 1：重定向 URI 不匹配
**错误信息**：`redirect_uri_mismatch`

**解决方案**：
- 确保 Google Cloud Console 中的重定向 URI 与 Supabase 项目回调 URL 完全一致
- 格式必须是：`https://[项目ID].supabase.co/auth/v1/callback`

### 问题 2：客户端密钥错误
**错误信息**：认证失败

**解决方案**：
- 仔细检查 Google Cloud Console 中的 Client ID 和 Client Secret
- 确保在 Supabase 中正确复制了这些值

### 问题 3：未启用 Google 提供商
**错误信息**：Google provider not enabled

**解决方案**：
- 在 Supabase Dashboard 的 Authentication > Providers 中确保 Google 已启用

## 安全注意事项

1. **不要暴露客户端密钥**：确保 Client Secret 只存储在 Supabase 控制台中
2. **使用 HTTPS**：生产环境必须使用 HTTPS
3. **验证域名**：在 Google Cloud Console 中添加生产域名到授权的重定向 URI

## 实现细节

本项目中 Google OAuth 登录采用 **服务器端认证** 方式：

- 使用 Supabase 的服务器端客户端 (`@/lib/supabase/server`)
- 在 Server Action 中处理 OAuth 流程
- 支持与现有的 GitHub 登录并行使用
- 自动处理认证状态和用户会话

认证流程与 GitHub 登录完全一致，确保用户体验的一致性。