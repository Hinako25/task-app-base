import Link from "next/link";
import TaskCheckbox from "./TaskCheckbox";
import { motion } from 'motion/react';

// ① タスクの型を定義
type Task = {
    id: number;
    title: string;
    dueDate: string;
    durationMinutes: number;
    completed: boolean;
    taskDetailsLink : string;
};

async function getTasks(): Promise<Task[]> {

    const response = await fetch(
        "http://localhost:8080/api/tasks",
        {
            cache: "no-store"
        }
    );

    if (!response.ok) {
        throw new Error("タスクの取得に失敗しました");
    }

    const data: Task[] = await response.json();

    return data;
}

export default async function TasklistPage() {
  const tasks = await getTasks();
  return (
    <main className="flex min-h-screen flex-col p-6">
        <div className="w-max m-out h-1/2 min-h-3/4">
            <div>
                <p className='font-sans text-2xl text-violet-400'>タスク一覧</p>
                <p className='font-normal text-base'>全てのタスクを確認し、進捗を管理しましょう</p>
            </div>
            <div className='w-3/5 min-w-3/4 m-8 p-2 bg-violet-100 rounded-xl shadow-xl'>
                <div className="">
                    {tasks.map((task) => (
                        <div key={task.id} className="grid grid-cols-5 items-center shrink-0 text-base border-y-gray-200 hover:bg-gray-100 rounded-md">
                            <label>
                                <TaskCheckbox completed={task.completed} />
                            </label>
                            <span>{task.dueDate}</span>
                            <span>{task.title}</span>
                            <span>{task.durationMinutes}分</span>
                            <motion.link
                            href={`${task.taskDetailsLink}/${task.id}`}
                            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                            className="text-blue-400 text-sm"
                            >
                                詳細
                            </motion.link>
                        </div>
                    ))}
                    <Link
                        href="/dashboard/tasklist/tasklistDetails/form"
                        className="text-blue-400 text-sm"
                    >
                      タスクの追加
                    </Link>
                </div>
            </div>
        </div>
    </main>
  );
}
