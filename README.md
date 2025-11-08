# 島田侑汰 - 自己紹介サイト

Next.js + TypeScript + Tailwind CSS + Framer Motion で構築した自己紹介サイトです。

## 技術スタック

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (アニメーション)

## セットアップ手順

### 1. 依存関係のインストール

プロジェクトのルートディレクトリで以下のコマンドを実行してください。

```bash
# npm の場合
npm install

# yarn の場合
yarn install

# pnpm の場合
pnpm install
```

### 2. 開発サーバーの起動

```bash
# npm の場合
npm run dev

# yarn の場合
yarn dev

# pnpm の場合
pnpm dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くと、サイトが表示されます。

### 3. ビルド

本番環境用にビルドする場合は以下のコマンドを実行してください。

```bash
# npm の場合
npm run build

# yarn の場合
yarn build

# pnpm の場合
pnpm build
```

### 4. 本番環境での起動

```bash
# npm の場合
npm start

# yarn の場合
yarn start

# pnpm の場合
pnpm start
```

## カスタマイズ方法

### 1. プロフィール画像の変更

現在、プロフィール画像は外部URLを使用しています。本番環境では、以下の手順で画像をローカルに保存してください。

1. `public/images/profile.jpg` などの場所に画像を保存
2. `components/Hero.tsx` の `PROFILE_IMAGE_URL` を変更

```typescript
// 変更前
const PROFILE_IMAGE_URL = 'https://d.kuku.lu/de6g63m88'

// 変更後
const PROFILE_IMAGE_URL = '/images/profile.jpg'
```

### 2. キャッチコピーの変更

`components/Hero.tsx` の冒頭にある定数を編集してください。

```typescript
const CATCH_COPY_MAIN = 'あなたのキャッチコピー'
const CATCH_COPY_SUB = 'サブキャッチコピー'
```

### 3. 連絡先メールアドレスの変更

`components/ContactSection.tsx` の `CONTACT_EMAIL` を変更してください。

```typescript
// 変更前
const CONTACT_EMAIL = 'your.name@example.com'

// 変更後
const CONTACT_EMAIL = 'shimada.yuta@example.com'
```

### 4. プロフィール情報の変更

`components/AboutSection.tsx` の自己紹介文とプロフィールカードを編集してください。

### 5. 個人開発プロジェクトの変更

`components/SideProjectsSection.tsx` の `projects` 配列を編集してください。

### 6. キャリアタイムラインの変更

`components/CareerTimeline.tsx` の `timeline` 配列を編集してください。

### 7. カラーテーマの変更

`tailwind.config.ts` のカラー設定を変更することで、サイト全体の配色を変更できます。

```typescript
colors: {
  primary: {
    // ブルー系の色を変更
  },
  accent: {
    // グリーン系の色を変更
  },
}
```

## プロジェクト構成

```
introduce2/
├── app/
│   ├── layout.tsx          # 共通レイアウト
│   ├── page.tsx            # メインページ
│   └── globals.css         # グローバルスタイル
├── components/
│   ├── Header.tsx          # ヘッダー（ナビゲーション）
│   ├── Hero.tsx            # トップセクション
│   ├── AboutSection.tsx    # 自己紹介セクション
│   ├── ValuesSection.tsx   # 提供価値セクション
│   ├── CareerTimeline.tsx  # キャリアタイムライン
│   ├── SideProjectsSection.tsx # 個人開発プロジェクト
│   ├── ContactSection.tsx  # お問い合わせセクション
│   └── Footer.tsx          # フッター
├── lib/
│   └── navLinks.ts         # ナビゲーションリンク定義
├── package.json
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── next.config.js
```

## 主な機能

- **スムーススクロール**: ナビゲーションからセクションへのスムーススクロール
- **レスポンシブデザイン**: モバイル、タブレット、デスクトップに対応
- **アニメーション**: Framer Motion によるスクロールアニメーション、ホバーエフェクト
- **ハンバーガーメニュー**: スマホサイズではハンバーガーメニューに変形
- **パフォーマンス最適化**: Next.js の App Router による最適化

## デプロイ

### Vercel にデプロイ

1. [Vercel](https://vercel.com) にサインアップ
2. GitHub リポジトリと連携
3. プロジェクトをインポート
4. 自動的にビルド・デプロイされます

### その他のプラットフォーム

- **Netlify**
- **AWS Amplify**
- **CloudFlare Pages**

など、Next.js に対応したプラットフォームであればデプロイ可能です。

## ライセンス

MIT License

## 作成者

島田侑汰（Yuta Shimada）
