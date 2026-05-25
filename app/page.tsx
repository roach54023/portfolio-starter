export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* ===== 导航栏 ===== */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* ✏️ 在这里改成你的名字缩写 */}
          <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Portfolio
          </span>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#projects" className="hover:text-white transition-colors">
              项目
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              技能
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              联系
            </a>
          </div>
        </div>
      </nav>

      {/* ===== Hero 区域 ===== */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* ✏️ 在这里改成你的名字 */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            你好，我是
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              {" "}张三
            </span>
          </h1>

          {/* ✏️ 在这里改成你的头衔 */}
          <p className="text-xl md:text-2xl text-gray-400 mb-6">
            全栈开发者 / AI 爱好者 / 创意探索者
          </p>

          {/* ✏️ 在这里写你的个人简介 */}
          <p className="text-gray-500 max-w-2xl text-lg leading-relaxed">
            我热爱用代码创造有趣的东西。目前专注于 Web 开发和 AI 应用，
            喜欢探索新技术，把想法变成现实。这是我的作品集，记录了我的学习和创造之旅。
          </p>

          {/* 行动按钮 */}
          <div className="mt-10 flex gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              查看项目 ↓
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-white/20 rounded-full font-medium hover:bg-white/5 transition-colors"
            >
              联系我
            </a>
          </div>
        </div>
      </section>

      {/* ===== 项目作品区域 ===== */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">
            🚀 项目作品
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* ✏️ 项目卡片 1 — 改成你的项目 */}
            <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl mb-4">
                🎨
              </div>
              <h3 className="text-xl font-semibold mb-2">项目名称一</h3>
              <p className="text-gray-400 text-sm mb-4">
                这是项目的简短描述。介绍一下这个项目是做什么的，用了什么技术。
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-2 py-1 text-xs rounded-full bg-purple-500/10 text-purple-300">
                  React
                </span>
                <span className="px-2 py-1 text-xs rounded-full bg-blue-500/10 text-blue-300">
                  TypeScript
                </span>
              </div>
            </div>

            {/* ✏️ 项目卡片 2 — 改成你的项目 */}
            <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-2xl mb-4">
                ⚡
              </div>
              <h3 className="text-xl font-semibold mb-2">项目名称二</h3>
              <p className="text-gray-400 text-sm mb-4">
                这是另一个项目的描述。展示你解决了什么问题，学到了什么。
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-2 py-1 text-xs rounded-full bg-green-500/10 text-green-300">
                  Next.js
                </span>
                <span className="px-2 py-1 text-xs rounded-full bg-yellow-500/10 text-yellow-300">
                  AI
                </span>
              </div>
            </div>

            {/* ✏️ 项目卡片 3 — 改成你的项目 */}
            <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-2xl mb-4">
                🤖
              </div>
              <h3 className="text-xl font-semibold mb-2">项目名称三</h3>
              <p className="text-gray-400 text-sm mb-4">
                第三个项目的描述。可以是你的课程作品、个人项目或开源贡献。
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-2 py-1 text-xs rounded-full bg-orange-500/10 text-orange-300">
                  Python
                </span>
                <span className="px-2 py-1 text-xs rounded-full bg-pink-500/10 text-pink-300">
                  API
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 技能区域 ===== */}
      <section id="skills" className="py-20 px-6 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">
            💡 技能
          </h2>

          {/* ✏️ 修改下面的技能标签，换成你自己会的技术 */}
          <div className="flex flex-wrap gap-3">
            {[
              "JavaScript",
              "TypeScript",
              "React",
              "Next.js",
              "Node.js",
              "Tailwind CSS",
              "Python",
              "Git",
              "AI Prompt",
              "HTML/CSS",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 hover:border-purple-500/50 hover:text-white transition-all"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 联系方式区域 ===== */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            📬 联系我
          </h2>
          <p className="text-gray-400 mb-10 max-w-md mx-auto">
            想和我合作或者聊聊天？随时联系我！
          </p>

          {/* ✏️ 改成你自己的联系方式链接 */}
          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all"
            >
              GitHub
            </a>
            <a
              href="mailto:your-email@example.com"
              className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all"
            >
              Email
            </a>
            <a
              href="https://twitter.com/your-handle"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all"
            >
              Twitter
            </a>
          </div>
        </div>
      </section>

      {/* ===== 底部 ===== */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto text-center text-sm text-gray-500">
          {/* ✏️ 可以改成你自己的名字和年份 */}
          <p>© 2024 张三. Built with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </main>
  );
}
