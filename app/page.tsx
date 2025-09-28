import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans min-h-screen flex flex-col">
      {/* 导航栏 */}
      <header className="bg-foreground text-background py-4 px-8 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="公司标志"
              width={30}
              height={30}
              priority
            />
            <h1 className="text-xl font-bold">未来科技有限公司</h1>
          </div>
          <nav>
            <ul className="flex gap-6">
              <li><a href="#about" className="hover:underline">关于我们</a></li>
              <li><a href="#services" className="hover:underline">业务范围</a></li>
              <li><a href="#team" className="hover:underline">团队介绍</a></li>
              <li><a href="#contact" className="hover:underline">联系我们</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="flex-grow">
        {/* 横幅区域 */}
        <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20 px-8">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">创新科技，引领未来</h2>
            <p className="text-xl max-w-2xl mx-auto mb-8">我们致力于为客户提供最前沿的技术解决方案，帮助企业实现数字化转型</p>
            <button className="bg-white text-blue-600 font-bold py-2 px-6 rounded-full hover:bg-blue-100 transition-colors">
              了解更多
            </button>
          </div>
        </section>

        {/* 关于我们 */}
        <section id="about" className="py-16 px-8 bg-background">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">关于我们</h2>
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <Image
                  src="/globe.svg"
                  alt="公司图片"
                  width={400}
                  height={300}
                  className="rounded-lg shadow-lg dark:invert mx-auto"
                />
              </div>
              <div className="md:w-1/2">
                <p className="text-lg mb-4">未来科技有限公司成立于2020年，是一家专注于人工智能、大数据分析和云计算的高科技企业。</p>
                <p className="text-lg mb-4">我们拥有一支由行业专家组成的精英团队，致力于为各行各业提供创新的技术解决方案。</p>
                <p className="text-lg">公司秉承"创新、专业、诚信、共赢"的核心价值观，不断探索科技前沿，为客户创造更大的价值。</p>
              </div>
            </div>
          </div>
        </section>

        {/* 业务范围 */}
        <section id="services" className="py-16 px-8 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">业务范围</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="flex justify-center mb-4">
                  <Image src="/window.svg" alt="AI图标" width={50} height={50} className="dark:invert" />
                </div>
                <h3 className="text-xl font-bold text-center mb-3">人工智能解决方案</h3>
                <p className="text-center">提供机器学习、自然语言处理和计算机视觉等AI技术服务，帮助企业实现智能化转型。</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="flex justify-center mb-4">
                  <Image src="/file.svg" alt="数据图标" width={50} height={50} className="dark:invert" />
                </div>
                <h3 className="text-xl font-bold text-center mb-3">大数据分析</h3>
                <p className="text-center">通过先进的数据分析技术，挖掘数据价值，为企业决策提供数据支持。</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="flex justify-center mb-4">
                  <Image src="/globe.svg" alt="云计算图标" width={50} height={50} className="dark:invert" />
                </div>
                <h3 className="text-xl font-bold text-center mb-3">云计算服务</h3>
                <p className="text-center">提供安全、稳定、高效的云计算基础设施和平台服务，满足企业多样化的IT需求。</p>
              </div>
            </div>
          </div>
        </section>

        {/* 团队介绍 */}
        <section id="team" className="py-16 px-8 bg-background">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">核心团队</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-gray-300 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl">张</span>
                </div>
                <h3 className="text-xl font-bold">张总经理</h3>
                <p className="text-gray-600 dark:text-gray-400">创始人兼CEO</p>
                <p className="mt-2">拥有15年IT行业经验，曾任多家知名科技公司高管</p>
              </div>
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-gray-300 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl">李</span>
                </div>
                <h3 className="text-xl font-bold">李技术总监</h3>
                <p className="text-gray-600 dark:text-gray-400">CTO</p>
                <p className="mt-2">人工智能专家，拥有多项技术专利</p>
              </div>
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-gray-300 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl">王</span>
                </div>
                <h3 className="text-xl font-bold">王市场总监</h3>
                <p className="text-gray-600 dark:text-gray-400">CMO</p>
                <p className="mt-2">拥有丰富的市场营销经验，精通品牌建设</p>
              </div>
            </div>
          </div>
        </section>

        {/* 联系我们 */}
        <section id="contact" className="py-16 px-8 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">联系我们</h2>
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/2">
                <form className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block mb-1">姓名</label>
                    <input type="text" id="name" className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block mb-1">邮箱</label>
                    <input type="email" id="email" className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block mb-1">留言</label>
                    <textarea id="message" rows={4} className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700"></textarea>
                  </div>
                  <button type="submit" className="bg-foreground text-background py-2 px-6 rounded hover:opacity-90 transition-opacity">
                    提交
                  </button>
                </form>
              </div>
              <div className="md:w-1/2">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">公司地址</h3>
                    <p>北京市朝阳区科技园区88号未来大厦15层</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">联系电话</h3>
                    <p>010-12345678</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">电子邮箱</h3>
                    <p>contact@weilaikeji.com</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">工作时间</h3>
                    <p>周一至周五 9:00-18:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer className="bg-foreground text-background py-8 px-8">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-2">
                <Image
                  className="dark:invert"
                  src="/vercel.svg"
                  alt="公司标志"
                  width={24}
                  height={24}
                />
                <span className="font-bold">未来科技有限公司</span>
              </div>
              <p className="mt-2 text-sm">© 2023 未来科技有限公司. 保留所有权利</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:underline">隐私政策</a>
              <a href="#" className="hover:underline">使用条款</a>
              <a href="#" className="hover:underline">网站地图</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
