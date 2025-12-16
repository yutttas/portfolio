import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Yuta　Shimada | AI×開発×クリエイティブ',
  description: 'アイディアを形に、暮らしを豊かに。アプリ開発・写真撮影・動画編集・サイト制作など、テクノロジーとクリエイティブを掛け合わせて、あなたの「実現したい」をサポートします。',
  openGraph: {
    title: 'Yuta Shimada | AI×開発×クリエイティブ',
    description: 'アイディアを形に、暮らしを豊かに。AI×開発×クリエイティブで、あなたの「あったらいいな」を実現します。',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
