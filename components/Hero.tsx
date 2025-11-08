'use client'

import { motion } from 'framer-motion'

// キャッチコピー（編集しやすいように定数として定義）
const CATCH_COPY_MAIN = 'アイディアを形に、暮らしを豊かに。'
const CATCH_COPY_SUB = 'AI×開発×クリエイティブで、あなたの「あったらいいな」を実現します。'

// プロフィール画像
const PROFILE_IMAGE_URL = '/profile.jpg'

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-primary-50/30"
    >
      {/* 背景のふわふわ動くグラデーション（blurred blob） */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-primary-200/40 rounded-full blur-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, 50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-accent-200/30 rounded-full blur-3xl"
        animate={{
          x: [0, -40, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* 左側: キャッチコピーとボタン */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                アイディアを形に、<br />暮らしを豊かに。
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-lg md:text-xl text-gray-600 leading-relaxed"
              >
                {CATCH_COPY_SUB}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-base text-gray-700 leading-relaxed"
            >
              はじめまして、島田侑汰と申します。アプリ開発・写真撮影・動画編集・サイト制作など、
              テクノロジーとクリエイティブを掛け合わせて、個人や企業の「実現したい」をサポートしています。
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('#about')}
                className="px-8 py-4 bg-primary-600 text-white font-medium rounded-lg shadow-lg hover:bg-primary-700 hover:shadow-xl transition-all"
              >
                私について
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('#contact')}
                className="px-8 py-4 bg-white text-primary-600 font-medium rounded-lg shadow-lg hover:shadow-xl border-2 border-primary-600 transition-all"
              >
                相談したい
              </motion.button>
            </motion.div>
          </motion.div>

          {/* 右側: プロフィール画像 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl ring-4 ring-white">
                <img
                  src={PROFILE_IMAGE_URL}
                  alt="島田侑汰のプロフィール写真"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* 画像の周りに装飾的な要素 */}
              <div className="absolute -z-10 inset-0 bg-primary-400/20 rounded-full blur-2xl scale-110" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
