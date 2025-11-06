# Creem 支付集成配置指南

## 配置步骤

### 1. 创建 Creem 账户

1. 访问 [Creem 官网](https://creem.io) 并注册账户
2. 完成商户身份验证和 KYC 流程
3. 获取 API 密钥和 Webhook 密钥

### 2. 配置 Creem 项目

1. 在 Creem Dashboard 中创建新项目
2. 配置项目设置：
   - 项目名称：Nano Banana
   - 描述：AI Image Editor
   - 网站 URL：`https://your-domain.com`
   - 成功回调 URL：`https://your-domain.com/payment/success`
   - 取消回调 URL：`https://your-domain.com/payment/cancel`
   - 订阅成功 URL：`https://your-domain.com/subscription/success`

3. 设置订阅计划：
   - Pro Plan: $9.99/月
   - Enterprise Plan: $29.99/月

### 3. 环境变量配置

在 `.env.local` 文件中添加以下环境变量：

```env
# Creem Payment Configuration
CREEM_API_KEY=your_creem_api_key_here
CREEM_WEBHOOK_SECRET=your_creem_webhook_secret_here
CREEM_API_BASE_URL=https://api.creem.io

# Next.js Base URL (for production)
NEXT_PUBLIC_BASE_URL=https://your-domain.com
```

### 4. 数据库表结构

在 Supabase 中创建以下表：

```sql
-- 支付会话表
CREATE TABLE payment_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  session_id TEXT UNIQUE NOT NULL,
  plan TEXT NOT NULL,
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 订阅表
CREATE TABLE subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  session_id TEXT UNIQUE NOT NULL,
  creem_subscription_id TEXT,
  plan TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  activated_at TIMESTAMP WITH TIME ZONE,
  cancelled_at TIMESTAMP WITH TIME ZONE
);

-- 用户订阅表
CREATE TABLE user_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  plan TEXT NOT NULL DEFAULT 'free',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. Webhook 配置

1. 在 Creem Dashboard 中配置 Webhook URL：
   ```
   https://your-domain.com/api/webhooks/creem
   ```

2. 选择需要接收的事件类型：
   - `payment.completed`
   - `payment.failed`
   - `subscription.created`
   - `subscription.activated`
   - `subscription.cancelled`
   - `subscription.updated`

### 6. 测试支付流程

1. 启动开发服务器：
   ```bash
   npm run dev
   ```

2. 访问定价页面：
   ```
   http://localhost:3000/pricing
   ```

3. 登录后点击"Start Free Trial"按钮
4. 测试完整的支付流程：
   - 创建订阅会话
   - 重定向到 Creem 支付页面
   - 完成支付
   - 接收 Webhook 事件
   - 更新用户订阅状态

## 功能特性

### 已实现功能

1. **定价页面**：
   - 三个订阅方案（Free、Pro、Enterprise）
   - 响应式设计
   - 交互式按钮和加载状态

2. **支付集成**：
   - 服务器端 API 路由
   - 安全的支付会话创建
   - 用户认证验证

3. **Webhook 处理**：
   - 事件验证和解析
   - 自动更新用户订阅状态
   - 错误处理和日志记录

4. **页面路由**：
   - 支付成功/取消页面
   - 订阅成功页面
   - 用户体验优化

### 支付流程

1. 用户选择订阅方案
2. 系统验证用户认证状态
3. 创建 Creem 支付会话
4. 重定向到 Creem 支付页面
5. 用户完成支付
6. Creem 发送 Webhook 事件
7. 系统更新用户订阅状态
8. 用户重定向到成功页面

### 安全特性

- API 密钥服务器端存储
- Webhook 签名验证
- 用户认证检查
- 输入验证和错误处理
- 安全的支付会话创建

## 故障排除

### 常见问题

1. **API 密钥错误**：
   - 确保 `CREEM_API_KEY` 正确设置
   - 检查 Creem Dashboard 中的 API 权限

2. **Webhook 未触发**：
   - 验证 Webhook URL 可访问性
   - 检查 `CREEM_WEBHOOK_SECRET` 配置

3. **支付失败**：
   - 查看控制台错误日志
   - 验证 Creem 项目配置
   - 检查网络连接

4. **订阅状态未更新**：
   - 检查数据库表结构
   - 验证 Webhook 事件处理
   - 查看 Supabase 错误日志

## 生产部署

### 部署清单

- [ ] 更新生产环境域名
- [ ] 配置生产环境变量
- [ ] 设置生产 Webhook URL
- [ ] 测试完整支付流程
- [ ] 配置监控和日志
- [ ] 设置支付失败告警

### 性能优化

- 数据库索引优化
- Webhook 事件队列处理
- 支付状态缓存
- 错误重试机制

## 支持和联系

如遇到问题，请：

1. 查看控制台日志
2. 检查 Creem Dashboard
3. 验证 Supabase 配置
4. 联系技术支持团队