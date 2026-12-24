"use server";

import { revalidatePath } from "next/cache";
import { TASKS_API_URL } from "@/app/lib/api";
import type { TaskEditInput, TaskFormInput } from "@/app/lib/task-schema";

// サーバー側で実行するので、ブラウザから 8080 番に直接アクセスする場合の CORS 設定は不要

export type ActionResult = { ok: boolean; message?: string };

// バックエンドが返したエラーメッセージ（例：「過去の日付は登録できません」）を取り出す
async function toResult(response: Response, fallback: string): Promise<ActionResult> {
    if (response.ok) {
        return { ok: true };
    }
    if (response.status === 400) {
        const text = await response.text();
        return { ok: false, message: text || fallback };
    }
    if (response.status === 404) {
        return { ok: false, message: "タスクが見つかりません" };
    }
    return { ok: false, message: fallback };
}

function refreshTaskPages() {
    revalidatePath("/home");
    revalidatePath("/home/tasklist");
}

export async function createTask(input: TaskFormInput): Promise<ActionResult> {
    const response = await fetch(TASKS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            ...input,
            completed: false,
            taskDetailsLink: "/home/tasklist/tasklistDetails",
        }),
        cache: "no-store",
    });
    const result = await toResult(response, "タスクの登録に失敗しました");
    if (result.ok) refreshTaskPages();
    return result;
}

export async function updateTask(id: number, input: TaskEditInput): Promise<ActionResult> {
    const response = await fetch(`${TASKS_API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            ...input,
            taskDetailsLink: "/home/tasklist/tasklistDetails",
        }),
        cache: "no-store",
    });
    const result = await toResult(response, "タスクの更新に失敗しました");
    if (result.ok) {
        refreshTaskPages();
        revalidatePath(`/home/tasklist/tasklistDetails/${id}`);
    }
    return result;
}

export async function deleteTask(id: number): Promise<ActionResult> {
    const response = await fetch(`${TASKS_API_URL}/${id}`, {
        method: "DELETE",
        cache: "no-store",
    });
    const result = await toResult(response, "タスクの削除に失敗しました");
    if (result.ok) refreshTaskPages();
    return result;
}
