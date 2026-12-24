import { notFound } from "next/navigation";
import { TASKS_API_URL } from "@/app/lib/api";
import type { Task } from "@/app/lib/task-schema";

// サーバーコンポーネントから使うデータ取得処理

export async function getTasks(): Promise<Task[]> {
    const response = await fetch(TASKS_API_URL, { cache: "no-store" });
    if (!response.ok) {
        throw new Error("タスクの取得に失敗しました");
    }
    return response.json();
}

export async function getTask(id: string): Promise<Task> {
    const response = await fetch(`${TASKS_API_URL}/${id}`, { cache: "no-store" });
    if (response.status === 404) {
        notFound();
    }
    if (!response.ok) {
        throw new Error("タスクの取得に失敗しました");
    }
    return response.json();
}
