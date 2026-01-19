# PDF Editor

Appleライクなデザインの美しいPDF編集ツールです。ドラッグ&ドロップでPDFをアップロードし、ページの並び替え、削除、結合が簡単にできます。

## 機能

### PDF編集モード
- ✅ ドラッグ&ドロップでPDFアップロード
- ✅ PDFビューアー（選択中のページを大きく表示）
- ✅ サムネイルグリッド（全ページ一覧表示）
- ✅ ページのドラッグ&ドロップで並び替え
- ✅ ページ削除（各サムネイルにホバーで削除ボタン表示）
- ✅ 元に戻す機能
- ✅ 編集後のPDFダウンロード

### PDF結合モード
- ✅ 複数PDFのアップロード
- ✅ ファイル順序の管理
- ✅ PDFの結合とダウンロード

### UIデザイン
- ✅ Appleライクなクリーンなデザイン
- ✅ スムーズなアニメーション（Framer Motion）
- ✅ レスポンシブ対応
- ✅ ローディング状態の表示

## 起動方法

### 🚀 最も簡単な方法（推奨）- サーバー不要

**`release/win-unpacked/PDF Editor.exe`** をダブルクリックするだけ！

- ✅ **インストール不要**
- ✅ **サーバー起動不要**
- ✅ **完全オフライン動作**
- ✅ すぐに使える

**注意:** `win-unpacked` フォルダ全体を保持してください（依存ファイルが含まれています）

---

### その他の起動方法（開発者向け）

#### 1. Pythonで起動

```bash
python main.py
```

自動的にブラウザが開き、http://localhost:8080 でPDF Editorが起動します。

#### 2. 開発サーバーで起動

```bash
npm install
npm run dev
```

ブラウザで http://localhost:5173 を開いてください。

#### 3. Electronアプリとして起動

```bash
npm install
npm run build
npm run electron
```

#### 4. .exeファイルをビルド

Windows用の実行ファイルを作成：

```bash
npm run electron:build
```

`release` フォルダに以下が生成されます：
- **PDF Editor 1.0.0.exe** - ポータブル版（推奨）
- **PDF Editor Setup 1.0.0.exe** - インストーラー版

## 技術スタック

- **フレームワーク**: React 18 + TypeScript
- **ビルドツール**: Vite
- **スタイリング**: Tailwind CSS
- **PDF処理**:
  - PDF.js（表示・レンダリング）
  - pdf-lib（編集・保存）
- **ドラッグ&ドロップ**: @dnd-kit
- **アニメーション**: Framer Motion
- **デスクトップアプリ**: Electron

## 使い方

1. **PDF編集**タブまたは**PDF結合**タブを選択
2. PDFファイルをドラッグ&ドロップまたはクリックしてアップロード
3. ページを編集：
   - サムネイルをクリックしてページを選択
   - サムネイルをドラッグして順序を変更
   - サムネイルにホバーして削除ボタンをクリック
4. **ダウンロード**ボタンで編集後のPDFを保存

## ディレクトリ構造

```
pdf-editor/
├── src/                    # ソースコード
│   ├── components/         # Reactコンポーネント
│   ├── hooks/             # カスタムフック
│   ├── utils/             # ユーティリティ関数
│   └── types/             # TypeScript型定義
├── electron/              # Electronメインプロセス
├── dist/                  # ビルド済みファイル
├── main.py               # Pythonサーバー起動スクリプト
└── package.json          # npm設定
```

## ライセンス

MIT License

## 開発

```bash
# 依存関係のインストール
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# Electron開発モード
npm run electron:dev

# .exeビルド
npm run electron:build
```
