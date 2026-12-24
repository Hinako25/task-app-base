import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { getTask } from "@/app/lib/tasks";
import EditTaskForm from "./EditTaskForm";

export default async function TaskListDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const task = await getTask(id);

    return (
        <main className="flex flex-col">
            <Link
                href="/home/tasklist"
                className="mb-4 inline-flex w-fit items-center gap-1 rounded-md text-sm text-violet-500 hover:text-violet-700"
            >
                <ArrowLeftIcon className="h-4 w-4" />
                タスク一覧に戻る
            </Link>

            <div className="mb-4">
                <h1 className="font-sans text-2xl text-violet-400">タスクの編集</h1>
                <p className="my-2 text-sm md:text-base">内容を変更して「保存」を押してください。</p>
            </div>

            <div className="w-full rounded-xl bg-white p-5 shadow-xl md:w-3/5 md:p-8">
                <EditTaskForm task={task} />
            </div>
        </main>
    );
}
