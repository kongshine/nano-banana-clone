"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
            服务条款
          </h1>

          <p className="text-gray-600 dark:text-gray-300 mb-8">
            最后更新时间：{new Date().toLocaleDateString('zh-CN')}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              接受条款
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              欢迎使用 Nano Banana AI 图像编辑服务。通过访问和使用我们的服务，您同意遵守这些服务条款。
              如果您不同意这些条款，请不要使用我们的服务。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              服务描述
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Nano Banana 是一个基于人工智能的图像编辑平台，提供以下服务：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>AI 图像生成和编辑</li>
              <li>图像上传和处理</li>
              <li>批量图像处理</li>
              <li>订阅制付费服务</li>
              <li>API 访问（专业版和企业版）</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              用户账户
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              要使用我们的服务，您需要：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>提供准确、完整的注册信息</li>
              <li>保护您的账户密码安全</li>
              <li>对您账户下的所有活动负责</li>
              <li>及时更新您的账户信息</li>
              <li>不与他人共享您的账户凭据</li>
            </ul>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们保留暂停或终止违反这些条款的账户的权利。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              可接受的使用
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              您同意不会：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>使用服务进行非法活动或内容创作</li>
              <li>生成或传播虚假、误导性或有害内容</li>
              <li>侵犯他人的知识产权、隐私权或其他权利</li>
              <li>上传包含病毒、恶意软件或其他有害代码的文件</li>
              <li>尝试反向工程、分解或以其他方式获取服务的源代码</li>
              <li>使用自动化工具（如机器人）访问服务</li>
              <li>干扰或破坏服务的正常运行</li>
              <li>创建深度伪造内容用于欺骗或伤害他人</li>
              <li>生成色情、暴力或仇恨内容</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              知识产权
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              关于知识产权的约定：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>您保留对上传图像的所有权</li>
              <li>您对使用我们服务生成的AI内容拥有权利，但需遵守我们的使用条款</li>
              <li>Nano Banana 保留服务、技术和平台的所有权</li>
              <li>您授予我们使用您上传内容的许可，以便提供和改进服务</li>
              <li>商业用户获得完整的商业使用许可</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              付费服务
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们的付费服务条款：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>订阅费用按您选择的计费周期自动收取</li>
              <li>您可以在账户设置中随时取消订阅</li>
              <li>取消后，您可以使用服务直到当前计费期结束</li>
              <li>我们可能不时调整价格，调整前会通知现有用户</li>
              <li>所有付款通过安全的第三方支付处理器处理</li>
              <li>某些计划可能有使用限制（如生成次数）</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              内容责任
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              关于内容的责任：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>您对上传到服务的内容负全责</li>
              <li>我们不预审用户生成的内容</li>
              <li>我们保留删除违反条款内容的权利</li>
              <li>AI 生成内容的准确性不作保证</li>
              <li>用户应自行验证生成内容的适用性</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              服务可用性
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              关于服务可用性：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>我们努力保持服务的高可用性，但不保证100%的正常运行时间</li>
              <li>我们可能因维护、升级或其他原因暂时中断服务</li>
              <li>我们不对因服务中断造成的损失承担责任</li>
              <li>某些AI功能可能需要时间处理，结果可能因系统负载而异</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              隐私保护
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们如何保护您的隐私请参阅我们的隐私政策。使用我们的服务即表示您同意我们按照隐私政策处理您的信息。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              免责声明
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              在法律允许的最大范围内：
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>服务按"现状"提供，不提供任何明示或暗示的保证</li>
              <li>我们不保证服务的准确性、可靠性或适用性</li>
              <li>我们对使用服务造成的任何损失不承担责任</li>
              <li>AI生成内容的质量和结果不作保证</li>
              <li>用户承担使用服务的所有风险</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              责任限制
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              在任何情况下，我们的总责任不超过您在过去12个月内支付给我们的费用总额。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              争议解决
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              如果发生争议，我们首先鼓励友好协商解决。如果无法协商解决，争议应通过适当的法律途径解决。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              服务变更和终止
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们保留随时修改、暂停或终止全部或部分服务的权利，恕不另行通知。重要变更将通过电子邮件或网站通知通知用户。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              条款修改
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              我们可能会不时更新这些服务条款。重大变更将至少提前30天通知用户。继续使用服务即表示您接受更新后的条款。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              联系我们
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              如果您对这些服务条款有任何疑问，请联系我们：
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                电子邮件：legal@zilai.online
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