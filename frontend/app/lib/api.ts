// バックエンド API の URL をまとめて管理する
// 変更したい場合は .env.local に BACKEND_URL=http://localhost:8080 のように
// 「/api を付けずに」書く（未設定ならローカル開発用の値を使う）
const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8080";

export const TASKS_API_URL = `${BACKEND_URL}/api/tasks`;
