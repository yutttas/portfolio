'use client'

import { motion } from 'framer-motion'

// プレースホルダーのプロジェクト情報（実際のプロダクト名に書き換えやすいよう設計）
const projects = [
  // ※がついていないサービス（リリース済み）
  {
    title: 'Book Store：お気に入りの本屋登録アプリ',
    description:
      '訪れた本屋の情報や、お気に入りの本屋や本棚を登録・管理できるアプリ。本好きのための、シンプルで使いやすいログツールです。',
    tags: ['ライフログ', 'モバイル', 'React Native'],
    link: 'https://apps.apple.com/jp/app/book-store-%E3%81%8A%E6%B0%97%E3%81%AB%E5%85%A5%E3%82%8A%E3%81%AE%E6%9B%B8%E5%BA%97%E3%82%92%E7%99%BB%E9%8C%B2/id6754752972',
  },
  {
    title: 'チリツモ：サブスク管理アプリ',
    description:
      'サブスクリプションサービスを一元管理できるアプリ。月額料金の把握や、使っていないサービスの見直しをサポートします。',
    tags: ['家計管理', 'サブスク', 'モバイル'],
    link: 'https://apps.apple.com/jp/app/%E3%83%81%E3%83%AA%E3%83%84%E3%83%A2-%E3%82%B5%E3%83%96%E3%82%B9%E3%82%AF%E3%81%8B%E3%82%93%E3%81%9F%E3%82%93%E7%AE%A1%E7%90%86/id6754695781',
  },
  {
    title: 'Pro Maker：AIがマッチ率を上げてくれる',
    description:
      'マッチングアプリのプロフィール用に、ちょっとした画像修正ができるアプリ。簡単な編集で、より魅力的なプロフィール写真を作成できます。',
    tags: ['画像編集', 'マッチング', 'Web'],
    link: 'https://pro-maker.vercel.app/',
  },
  // ※リリース予定
  {
    title: 'タイムログ　※リリース予定',
    description:
      'AIが日々の予定やタスクを分析し、最適な時間配分を提案してくれるアプリ。「やりたいこと」と「やるべきこと」のバランスを可視化します。',
    tags: ['AI', 'タスク管理', 'Next.js'],
  },
  {
    title: 'Money Swipe　※リリース予定',
    description:
      'マッチングアプリのように使ったお金をスワイプして「我慢した」か「使っちゃった」かを記録。無駄使いのパターンが見えてくる、ゲーム感覚で続けられる家計管理アプリです。',
    tags: ['家計管理', 'AI', 'React'],
  },
  {
    title: 'Tabimo：旅行のしおりを自動生成するアプリ　※リリース予定',
    description:
      '行き先と日数を入力するだけで、AIが観光スポット、レストラン、移動ルートを組み合わせた旅のしおりを自動生成。旅行計画の時間を大幅に短縮できます。',
    tags: ['旅行', 'AI', 'TypeScript'],
  },
  // ※サービス一時停止中
  {
    title: '初めの一言メーカー　※サービス一時停止中',
    description:
      'マッチングアプリの一言目を、相手のプロフィールをAIが分析して考えてくれるツール。悩む時間を減らして、自然な会話のきっかけを作ります。',
    tags: ['マッチング', 'AI', 'Web'],
  },
]

export default function SideProjectsSection() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-20 md:py-32 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Side Projects
          </h2>
          <p className="text-xl text-gray-600">個人開発・プロジェクト</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-600 transition-colors underline decoration-2 underline-offset-4"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-primary-100 text-primary-700 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 leading-relaxed">
            ※これらは個人開発中のプロジェクトです。実際の公開状況や詳細は随時更新していきます。
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}
