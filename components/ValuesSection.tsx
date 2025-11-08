'use client'

import { motion } from 'framer-motion'

const values = [
  {
    title: 'アプリ・ツール開発',
    description:
      'AI技術を活用した時間管理アプリ、家計管理ツール、旅行計画の自動生成など、日常の「あったらいいな」を形にします。業務効率化ツールから個人向けアプリまで、幅広く対応可能です。',
    icon: '💻',
  },
  {
    title: '写真撮影',
    description:
      'ポートレート、イベント撮影、商品撮影など、様々なシーンでの撮影を承ります。自然な表情や雰囲気を大切にしながら、想いを形に残すお手伝いをさせていただきます。',
    icon: '📸',
  },
  {
    title: '動画編集',
    description:
      'YouTube動画、プロモーション映像、イベント記録など、目的に応じた動画編集を行います。テロップ挿入、BGM選定、カット編集など、視聴者に伝わる映像づくりをサポートします。',
    icon: '🎬',
  },
  {
    title: 'サイト作成',
    description:
      '企業・個人事業主様向けのホームページ制作から、結婚式の招待状サイトなど個人向けのサイト制作まで対応。レスポンシブデザインで、スマホでも見やすいサイトを制作します。',
    icon: '🌐',
  },
]

export default function ValuesSection() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.section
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
            What I Can Do
          </h2>
          <p className="text-xl text-gray-600">提供価値・できること</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {value.title}
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">{value.description}</p>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToContact}
                className="w-full px-6 py-3 bg-primary-600 text-white font-medium rounded-lg shadow-md hover:bg-primary-700 hover:shadow-lg transition-all"
              >
                相談・依頼する
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
