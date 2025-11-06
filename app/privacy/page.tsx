"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
            隐私政策
          </h1>

          <p className="text-gray-600 dark:text-gray-300 mb-8">
            最后更新时间：{new Date().toLocaleDateString('zh-CN')}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              信息收集
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Nano Banana 致力于保护您的隐私。我们收集的信息类型包括：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>账户信息：您在注册账户时提供的电子邮件地址和用户名</li>
              <li>使用数据：您使用我们服务的方式、频率和偏好设置</li>
              <li>技术信息：IP地址、浏览器类型、设备信息和操作系统</li>
              <li>内容数据：您上传的图像和生成的AI内容</li>
              <li>支付信息：处理付款时所需的必要信息（通过安全的第三方支付处理器）</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              信息使用
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们使用收集的信息用于：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>提供、维护和改进我们的AI图像编辑服务</li>
              <li>处理您的请求和交易</li>
              <li>向您发送重要通知和服务更新</li>
              <li>个性化您的用户体验</li>
              <li>保护我们平台的安全和完整性</li>
              <li>遵守法律法规要求</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              信息共享
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们不会出售、交易或租借您的个人信息给第三方。我们仅在以下情况下共享信息：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>获得您的明确同意</li>
              <li>向提供服务的第三方服务提供商（如支付处理器、云存储服务）</li>
              <li>遵守法律义务或保护我们的权利</li>
              <li>防止欺诈或保护用户安全</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              数据安全
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们采用行业标准的安全措施保护您的信息：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>SSL加密技术保护数据传输</li>
              <li>安全的云存储基础设施</li>
              <li>定期的安全审计和漏洞扫描</li>
              <li>员工访问权限限制</li>
              <li>数据备份和恢复系统</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              Cookie 和跟踪技术
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们使用Cookie和类似技术来：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>记住您的登录状态和偏好设置</li>
              <li>分析网站使用情况以改善服务</li>
              <li>提供个性化内容和推荐</li>
              <li>确保网站安全运行</li>
            </ul>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              您可以通过浏览器设置管理Cookie偏好。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              数据保留
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们保留您个人信息的时间长度为：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>账户存在期间：为了提供服务而必要的信息</li>
              <li>法律要求期间：遵守法律义务所需的记录</li>
              <li>合理商业目的期间：处理争议、执行协议等</li>
            </ul>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              您可以随时删除账户和相关数据。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              您的权利
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              根据适用的数据保护法律，您有权：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>访问我们持有的关于您的个人信息</li>
              <li>更正不准确或不完整的信息</li>
              <li>删除您的个人信息</li>
              <li>限制或反对某些处理活动</li>
              <li>数据可携带性</li>
              <li>撤回同意</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              国际数据传输
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们的服务可能涉及国际数据传输。我们采取适当措施确保您的数据在传输过程中得到充分保护。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              儿童隐私
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们的服务不面向13岁以下的儿童。我们不会故意收集13岁以下儿童的个人信息。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              隐私政策更新
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们可能会不时更新本隐私政策。重大变更将通过电子邮件或网站通知通知您。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              联系我们
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              如果您对本隐私政策有任何疑问或关注，请通过以下方式联系我们：
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                电子邮件：privacy@zilai.online
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                网站：https://nanobanana.zilai.online
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}