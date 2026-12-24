# task-app memo

タスク管理アプリです。フロントエンド（Next.js）とバックエンド（Spring Boot + MySQL）で構成されています。

## 構成

| ディレクトリ | 内容 | ポート |
|---|---|---|
| `frontend/` | Next.js（App Router / TypeScript / Tailwind CSS） | 3000 |
| `backend/` | Spring Boot（Java 21 / JPA / Flyway） | 8080 |
| `docker-compose.yml` | MySQL 8.4 | 3306 |

## 必要なもの

- Docker Desktop
- Java 21
- Node.js と pnpm

## 起動方法

次の順番で起動してください。バックエンドが起動していないと、フロントエンドで `fetch failed`（`ECONNREFUSED :8080`）が表示されます。

### 1. データベース（MySQL）

```bash
docker compose up -d
```

### 2. バックエンド

```bash
cd backend
./mvnw spring-boot:run
```

初回起動時に Flyway が `backend/src/main/resources/db/migration/` の SQL を実行し、`tasks` テーブルと初期データを作成します。

動作確認： http://localhost:8080/api/tasks にアクセスして JSON が返れば成功です。

### 3. フロントエンド

```bash
cd frontend
pnpm install
pnpm dev
```

http://localhost:3000 を開きます。

## データベースの変更方法

テーブルを変更するときは、既存の SQL ファイルを書き換えず、新しいファイルを追加してください。

```
backend/src/main/resources/db/migration/V3__add_xxx_column.sql
```

一度実行したマイグレーションを書き換えると、Flyway のチェックで起動エラーになります。

## 本番環境で使う前に（必ず対応）

現在の `docker-compose.yml` と `backend/src/main/resources/application.properties` には、開発用の DB パスワード（`pass123` など）が直接書かれています。**本番環境では、パスワードをファイルに直接書かないよう変更してください。**

`docker-compose.yml` は、`.env` から値を読み込む形に変更します。

```yaml
environment:
  MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD}
  MYSQL_DATABASE: task_app
  MYSQL_USER: task_user
  MYSQL_PASSWORD: ${MYSQL_PASSWORD}
```

`application.properties` は、環境変数から読み込む形に変更します。

```properties
spring.datasource.password=${DB_PASSWORD}
```

`docker compose up` を本番で実行する前に、上の変更が済んでいるか確認してください。

## コミットしてはいけないもの

`.gitignore` で次のファイルを除外しています。

- `.env`、`.env.*`：パスワードや API キー（`.env.example` だけはコミットできます）
- `*.log`：ログファイル
- `node_modules/`、`backend/target/`、`frontend/.next/`：自動生成されるファイル
- `.vscode/`、`.claude/settings.local.json`：個人の設定

`package.json`、`pnpm-lock.yaml`、`tsconfig.json` は、プロジェクトを動かすために必要なのでコミットします。

## Claude Code の安全設定

`.claude/settings.json` で、Claude Code が `.env` を読むこと、`git push`、`rm -rf` を実行することを禁止しています。
