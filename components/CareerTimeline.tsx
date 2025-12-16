'use client'

import { motion } from 'framer-motion'

const timeline = [
  {
    period: '2015 - 2018',
    title: '栃木県の公立高校',
  },
  {
    period: '2018 - 2022',
    title: '立教大学社会学部',
    link: 'https://www.rikkyo.ac.jp/undergraduate/sociology/',
  },
  {
    period: '2022 - 現在',
    title: '総合人材サービス企業にて営業職',
    description:
      '新卒入社後、採用コンサルティングに従事。法人・個人両面のコンサルティング営業を担当し、現場のリアルな課題と向き合っています。',
  },
  {
    period: '2024 - 現在',
    title: 'AI×個人開発の本格スタート',
    description:
      '社内のAI推進プロジェクトに一部参画しつつ、個人でもAIを活用したアプリ開発に挑戦。時間管理、家計管理、旅行計画など、生活を便利にする小さなプロダクトづくりを楽しんでいます。',
  },
  {
    period: '2025.12',
    title: 'You ware ハッカソン東京2025 準優勝',
    description:
      '個人開発学習を初めて3ヶ月でハッカソンに出場。残り物でレシピを生成する献立ガチャサービスのアイディア性を評価いただき準優勝',
  },
]

export default function CareerTimeline() {
  return (
    <motion.section
      id="career"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Career Timeline
          </h2>
          <p className="text-xl text-gray-600">これまでの道のり</p>
        </motion.div>

        <div className="relative">
          {/* タイムラインの縦線 */}
          <div className="absolute left-8 md:left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-primary-400 to-primary-200" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.period}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-20 md:pl-28"
              >
                {/* タイムラインの丸 */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                  className="absolute left-6 md:left-9 top-2 w-5 h-5 bg-primary-500 rounded-full ring-4 ring-white shadow-lg"
                />

                {/* コンテンツカード */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 8 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gradient-to-br from-gray-50 to-primary-50/30 rounded-xl p-6 shadow-md hover:shadow-xl transition-all"
                >
                  <div className="text-sm font-semibold text-primary-600 mb-2">
                    {item.period}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary-600 transition-colors underline decoration-2 underline-offset-4"
                      >
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
