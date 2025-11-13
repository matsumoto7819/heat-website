# GitHub にコードをプッシュする手順

## 📋 ステップ 1: GitHub で新しいリポジトリを作成

1. **GitHub にアクセス**

    - https://github.com にログイン

2. **新しいリポジトリを作成**

    - 右上の「+」アイコンをクリック
    - 「New repository」を選択

3. **リポジトリの設定**

    - **Repository name**: `heat-table-tennis` または `heat-website`（お好みで）
    - **Description**: 「HEAT 卓球サークル公式サイト」（任意）
    - **Public** を選択（無料で公開可能）
    - **「Add a README file」はチェックしない**（既にファイルがあるため）
    - **「Add .gitignore」はチェックしない**
    - **「Choose a license」は選択しない**
    - 「Create repository」をクリック

4. **リポジトリの URL をコピー**
    - 作成後、表示されるページの URL をコピー
    - 例: `https://github.com/matsumoto7819/heat-website.git`

---

## 📤 ステップ 2: ローカルで Git を初期化してプッシュ

プロジェクトのフォルダ（`C:\Users\hsong\Desktop\HEAT`）で、以下のコマンドを順番に実行してください。

### PowerShell またはコマンドプロンプトで実行

```bash
# 1. Gitを初期化
git init

# 2. すべてのファイルを追加
git add .

# 3. 最初のコミットを作成
git commit -m "Initial commit: HEAT website"

# 4. ブランチ名をmainに設定
git branch -M main

# 5. GitHubリポジトリと接続（URLは実際のものに置き換えてください）
git remote add origin https://github.com/matsumoto7819/heat-table-tennis.git

# 6. コードをプッシュ
git push -u origin main
```

### 注意事項

-   **5 番目のコマンド**の URL は、ステップ 1 で作成したリポジトリの URL に置き換えてください
-   初回プッシュ時、GitHub の認証が求められる場合があります
    -   ユーザー名: `matsumoto7819`
    -   パスワード: GitHub の Personal Access Token（パスワードではなく）が必要な場合があります

---

## 🔐 GitHub 認証について

もし認証エラーが出た場合：

1. **Personal Access Token を作成**

    - GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
    - 「Generate new token (classic)」をクリック
    - スコープで「repo」にチェック
    - トークンを生成してコピー

2. **プッシュ時に使用**
    - ユーザー名: `matsumoto7819`
    - パスワード: 作成した Personal Access Token

---

## ✅ 確認

プッシュが成功すると、GitHub のリポジトリページにすべてのファイルが表示されます。

次は、Vercel でデプロイする手順に進みます！
