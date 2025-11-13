# サイト公開ガイド

HEAT 卓球サークルの公式サイトを公開する方法です。

## 公開方法の選択

以下の 3 つの方法から選べます。**Vercel**が最も簡単でおすすめです。

---

## 方法 1: Vercel（推奨・最も簡単）

### 手順

1. **Vercel アカウントを作成**

    - https://vercel.com にアクセス
    - GitHub アカウントでサインアップ（推奨）

2. **プロジェクトを GitHub にプッシュ**

    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin <あなたのGitHubリポジトリURL>
    git push -u origin main
    ```

3. **Vercel でデプロイ**
    - Vercel にログイン
    - "New Project" をクリック
    - GitHub リポジトリを選択
    - 設定は自動検出されるので、そのまま "Deploy" をクリック
    - 数分で公開 URL が発行されます

### メリット

-   ✅ 無料
-   ✅ 自動デプロイ（GitHub にプッシュするだけで更新）
-   ✅ Nuxt.js に最適化
-   ✅ 高速な CDN 配信

---

## 方法 2: Netlify

### 手順

1. **Netlify アカウントを作成**

    - https://www.netlify.com にアクセス
    - GitHub アカウントでサインアップ

2. **プロジェクトを GitHub にプッシュ**（方法 1 と同じ）

3. **Netlify でデプロイ**
    - Netlify にログイン
    - "Add new site" → "Import an existing project"
    - GitHub リポジトリを選択
    - ビルド設定：
        - Build command: `npm run generate`
        - Publish directory: `.output/public`
    - "Deploy site" をクリック

### メリット

-   ✅ 無料
-   ✅ 自動デプロイ
-   ✅ カスタムドメイン対応

---

## 方法 3: GitHub Pages

### 手順

1. **GitHub リポジトリを作成**

    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin <あなたのGitHubリポジトリURL>
    git push -u origin main
    ```

2. **GitHub Actions を有効化**

    - リポジトリの "Settings" → "Actions" → "General"
    - "Workflow permissions" で "Read and write permissions" を選択
    - "Allow GitHub Actions to create and approve pull requests" にチェック

3. **GitHub Pages を有効化**

    - リポジトリの "Settings" → "Pages"
    - Source: "GitHub Actions" を選択

4. **デプロイ**
    - `.github/workflows/deploy.yml` が自動的に実行されます
    - 完了後、`https://<ユーザー名>.github.io/<リポジトリ名>` でアクセス可能

### メリット

-   ✅ 完全無料
-   ✅ GitHub と統合

### 注意点

-   ⚠️ カスタムドメインは設定可能ですが、HTTPS 証明書の設定が必要

---

## 静的サイトの生成（ローカルで確認）

公開前に、ローカルで静的サイトを生成して確認できます：

```bash
npm run generate
```

生成されたファイルは `.output/public` ディレクトリに出力されます。

```bash
npm run preview
```

でローカルで確認できます。

---

## カスタムドメインの設定

### Vercel/Netlify の場合

1. デプロイ後、プロジェクト設定から "Domains" を選択
2. カスタムドメインを追加
3. DNS 設定を案内に従って変更

### GitHub Pages の場合

1. リポジトリの "Settings" → "Pages"
2. "Custom domain" にドメインを入力
3. DNS 設定で CNAME レコードを追加

---

## トラブルシューティング

### 画像が表示されない

-   `public` ディレクトリ内のファイルは自動的に配信されます
-   パスが `/image/HEAT_logo.jpg` のように正しいか確認

### ページが 404 エラーになる

-   `nuxt.config.ts` の `nitro.prerender.routes` にページを追加
-   または `crawlLinks: true` で自動検出

### デプロイが失敗する

-   Node.js のバージョンを確認（20 以上推奨）
-   `package.json` の依存関係が正しいか確認
-   ビルドログを確認

---

## 更新方法

### Vercel/Netlify の場合

GitHub にプッシュするだけで自動的に再デプロイされます：

```bash
git add .
git commit -m "Update content"
git push
```

### GitHub Pages の場合

同様に、GitHub にプッシュすると自動的に再デプロイされます。

---

## サポート

問題が発生した場合は、各プラットフォームのドキュメントを参照してください：

-   Vercel: https://vercel.com/docs
-   Netlify: https://docs.netlify.com
-   GitHub Pages: https://docs.github.com/pages
