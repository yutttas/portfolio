'use client'

import { motion } from 'framer-motion'

export default function AboutSection() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-20 md:py-32 bg-white"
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
            About
          </h2>
          <p className="text-xl text-gray-600">私について</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* 左側: 自己紹介文 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-gray-700 leading-relaxed"
          >
            <p>
              栃木県出身、現在は東京都に住んでいます。立教大学社会学部を卒業後、人材系企業にて営業職に従事する傍ら、個人でのクリエイティブ活動にも力を入れています。
            </p>
            <p>
              「あったらいいな」を形にすることが好きで、AI技術を活用したアプリ開発や、
              写真・動画といったビジュアルコンテンツの制作を行っています。時間管理アプリ、家計管理ツール、
              旅行計画の自動生成など、日常の「ちょっと面倒」を解決するプロダクトづくりに取り組んでいます。
            </p>
            <p>
              また、企業や個人事業主様向けのホームページ制作、結婚式などの招待用サイト制作も承っています。
              技術とデザインを掛け合わせて、「伝えたい想い」を形にするお手伝いをさせていただきます。
            </p>
            <p>
              趣味はサウナとピックルボール、そしてAIをいじること。オンとオフを切り替えながら、
              新しいことに挑戦し続けることを大切にしています。
            </p>
          </motion.div>

          {/* 右側: プロフィールカード */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Profile</h3>
            <dl className="space-y-4">
              <div>
                <dt className="text-sm font-medium text-gray-600 mb-1">名前</dt>
                <dd className="text-base text-gray-900">島田 侑汰（Yuta Shimada）</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-600 mb-1">年齢</dt>
                <dd className="text-base text-gray-900">25歳</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-600 mb-1">居住地</dt>
                <dd className="text-base text-gray-900">東京都</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-600 mb-1">学歴</dt>
                <dd className="text-base text-gray-900">
                  栃木県の公立高校 → 立教大学社会学部
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-600 mb-1">経歴</dt>
                <dd className="text-base text-gray-900">
                  人材系企業にて営業
                  <br />
                  <span className="text-sm text-gray-600">
                    個人活動として、アプリ開発・写真撮影・動画編集・サイト制作などを行っています
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-600 mb-1">趣味</dt>
                <dd className="text-base text-gray-900">サウナ、ピックルボール、AIをいじること</dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
