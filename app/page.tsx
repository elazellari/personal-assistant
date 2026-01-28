// app/page.tsx
import AgentChat from '@/components/AgentChat';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Agent Chat | LangChain + Next.js',
  description: 'Chat with an intelligent AI agent powered by LangChain and OpenAI',
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-950">
      {/* Header/Navigation */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600" />
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                AI Agent Chat
              </h1>
            </div>
            <nav className="flex items-center gap-6">
              <a
                href="https://js.langchain.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              >
                LangChain Docs
              </a>
              <a
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              >
                Next.js Docs
              </a>
              <a
                href="https://github.com/langchain-ai/langchainjs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              >
                GitHub
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-6">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
              Powered by LangChain & OpenAI
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
            Chat with an{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Intelligent AI Agent
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Experience the power of LangChain.js with a fully-functional AI agent that can help with questions, 
            reasoning, and problem-solving. Built with Next.js 14 and TypeScript.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a
              href="https://js.langchain.com/docs/get_started/introduction"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Get Started with LangChain
            </a>
            <a
              href="https://github.com/vercel/next.js"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium rounded-lg transition-colors duration-200"
            >
              View Source Code
            </a>
          </div>
        </div>
      </section>

      {/* Main Chat Section */}
      <section className="container mx-auto px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  AI Assistant
                </h2>
                <span className="ml-auto text-sm text-gray-500 dark:text-gray-400">
                  Powered by GPT-4
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Ask me anything! I can help with questions, explanations, and problem-solving.
              </p>
            </div>
            <AgentChat />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Built with Modern Technologies
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
              <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                LangChain.js
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Framework for developing applications powered by language models. Enables complex AI workflows and tool calling.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
              <div className="h-12 w-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Next.js 14
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                React framework with App Router, Server Components, and TypeScript support. Built for performance and scalability.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
              <div className="h-12 w-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                OpenAI GPT-4
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Advanced language model providing intelligent responses. Supports reasoning, explanations, and creative tasks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-600 dark:text-gray-400">
                © {new Date().getFullYear()} AI Agent Chat Demo
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                Built with Next.js, LangChain.js, and OpenAI
              </p>
            </div>
            <div className="flex gap-6">
              <a
                href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                Deploy on Vercel
              </a>
              <a
                href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                Next.js Docs
              </a>
              <a
                href="https://openai.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                OpenAI
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}