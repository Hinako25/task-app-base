import * as z from "zod";

// タスクの型（バックエンドの Task と同じ形）
export type Task = {
    id: number;
    title: string;
    dueDate: string;
    durationMinutes: number;
    completed: boolean;
    taskDetailsLink: string;
};

// 今日の日付を "YYYY-MM-DD" で返す（ブラウザ・サーバーの現地時刻）
function todayString(): string {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${mm}-${dd}`;
}

// 登録・編集で共通の入力チェック
// バックエンドと同じく、過去の日付は受け付けない
export const TaskFormSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "タスク名を入力してください")
        .max(255, "タスク名は255文字以内で入力してください"),
    dueDate: z
        .string()
        .min(1, "期限を入力してください")
        .refine((v) => v >= todayString(), "過去の日付は登録できません"),
    durationMinutes: z
        .number({ message: "作業時間を入力してください" })
        .int("整数を入力してください")
        .min(1, "1分以上入力してください"),
});

export type TaskFormInput = z.infer<typeof TaskFormSchema>;

// 編集では完了状態も変更できる
export const TaskEditSchema = TaskFormSchema.extend({
    completed: z.boolean(),
});

export type TaskEditInput = z.infer<typeof TaskEditSchema>;
