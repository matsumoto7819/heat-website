# Vercel でサイトを公開する手順

HEAT 卓球サークルの公式サイトを Vercel で公開する簡単な手順です。

## 📋 前提条件

-   GitHub アカウント（無料）
-   Vercel アカウント（無料、GitHub アカウントで作成可能）

---

## 🚀 公開手順

### ステップ 1: GitHub にコードをアップロード

1. **GitHub でリポジトリを作成**

    - https://github.com にアクセス
    - 右上の「+」→「New repository」をクリック
    - リポジトリ名を入力（例: `heat-table-tennis`）
    - 「Public」を選択（無料で公開可能）
    - 「Create repository」をクリック

2. **ローカルで Git を初期化してプッシュ**

    プロジェクトのルートディレクトリ（`C:\Users\hsong\Desktop\HEAT`）で以下を実行：

    ```bash
    git init
    git add .
    git commit -m "Initial commit: HEAT website"
    git branch -M main
    git remote add origin https://github.com/<あなたのユーザー名>/<リポジトリ名>.git
    git push -u origin main
    ```

    **注意**: `<あなたのユーザー名>` と `<リポジトリ名>` は実際の値に置き換えてください。

---

### ステップ 2: Vercel でデプロイ

1. **Vercel にアクセス**

    - https://vercel.com にアクセス
    - 「Sign Up」をクリック
    - 「Continue with GitHub」を選択して GitHub アカウントでログイン

2. **プロジェクトをインポート**

    - ダッシュボードで「Add New...」→「Project」をクリック
    - 「Import Git Repository」で作成した GitHub リポジトリを選択
    - 「Import」をクリック

3. **設定を確認**

    - **Framework Preset**: Nuxt.js（自動検出される）
    - **Build Command**: `npm run generate`（自動設定される）
    - **Output Directory**: `.output/public`（自動設定される）
    - **Install Command**: `npm install`（自動設定される）

    設定は `vercel.json` に基づいて自動的に検出されます。

4. **デプロイを開始**

    - 「Deploy」ボタンをクリック
    - 数分待つとデプロイが完了します

5. **公開 URL を確認**
    - デプロイ完了後、`https://<プロジェクト名>.vercel.app` のような URL が発行されます
    - この URL でサイトにアクセスできます！

---

## 🔄 サイトの更新方法

サイトの内容を更新する場合は、以下の手順で簡単に更新できます：

1. **ローカルで変更**

    - `contents/members.json` や `contents/activities.json` を編集
    - その他のファイルも編集可能

2. **GitHub にプッシュ**

    ```bash
    git add .
    git commit -m "Update content"
    git push
    ```

3. **自動デプロイ**
    - Vercel が自動的に変更を検知
    - 数分で新しいバージョンが公開されます

---

## 🌐 カスタムドメインの設定（オプション）

独自のドメイン（例: `heat-table-tennis.com`）を使いたい場合：

1. **Vercel ダッシュボードで設定**

    - プロジェクトの「Settings」→「Domains」を開く
    - カスタムドメインを入力
    - Vercel が DNS 設定の手順を案内します

2. **DNS 設定**
    - ドメイン提供者（例: お名前.com、ムームードメイン）で DNS 設定
    - Vercel が案内する CNAME レコードを追加

---

## ✅ 確認事項

デプロイ前に以下を確認してください：

-   [ ] `public/heat-logo.png` が存在する（背景画像）
-   [ ] `public/image/HEAT_logo.jpg` が存在する（ヘッダーロゴ）
-   [ ] `contents/members.json` と `contents/activities.json` が正しく設定されている
-   [ ] すべてのファイルが Git に追加されている

---

## 🐛 トラブルシューティング

### デプロイが失敗する

-   **エラー**: "Build failed"
    -   Vercel のデプロイログを確認
    -   Node.js のバージョンが 20 以上であることを確認
    -   `package.json` の依存関係が正しいか確認

### 画像が表示されない

-   `public` ディレクトリ内のファイルは自動的に配信されます
-   パスが `/image/HEAT_logo.jpg` のように正しいか確認

### ページが 404 エラーになる

-   `nuxt.config.ts` の `nitro.prerender.routes` にページが含まれているか確認
-   または `crawlLinks: true` で自動検出されるはずです

---

## 📚 参考リンク

-   Vercel 公式ドキュメント: https://vercel.com/docs
-   Nuxt.js 公式ドキュメント: https://nuxt.com/docs

---

## 🎉 完了！

これでサイトが公開されました！メンバーに URL を共有して、みんなでサイトを見ることができます。
