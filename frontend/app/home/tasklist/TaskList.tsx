"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarIcon, ClockIcon, TrashIcon } from "@heroicons/react/24/outline";
import MotionLink from "@/app/ui/MotionLink";
import TaskCheckbox from "./TaskCheckbox";
import { deleteTask } from "@/app/lib/actions";
import type { Task } from "@/app/lib/task-schema";

export default function TaskList({ tasks }: { tasks: Task[] }) {
    // 削除ボタンを押した直後に一覧から外し、フェードアウトさせる
    const [removedIds, setRemovedIds] = useState<number[]>([]);
    const [error, setError] = useState<string>();
    const visibleTasks = tasks.filter((task) => !removedIds.includes(task.id));

    const handleDelete = async (task: Task) => {
        if (!confirm(`「${task.title}」を削除しますか？`)) return;

        setError(undefined);
        setRemovedIds((ids) => [...ids, task.id]);
        const result = await deleteTask(task.id);
        if (!result.ok) {
            // 失敗したら一覧に戻す
            setRemovedIds((ids) => ids.filter((id) => id !== task.id));
            setError(result.message);
        }
    };

    return (
        <div>
            {error && <p className="mb-2 text-sm text-red-500">{error}</p>}

            {/* 見出し行（PC幅のみ） */}
            <div className="hidden grid-cols-[2rem_7rem_1fr_6rem_7rem] items-center gap-4 px-4 py-2 text-xs font-medium text-gray-500 md:grid">
                <span />
                <span>期限</span>
                <span>タスク名</span>
                <span>作業時間</span>
                <span />
            </div>

            <ul className="flex flex-col gap-2">
                {/* initial={false}：最初の表示ではアニメーションせず、追加・削除のときだけ動かす */}
                <AnimatePresence initial={false}>
                    {visibleTasks.map((task) => (
                        <motion.li
                            key={task.id}
                            layout
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                            className="rounded-lg bg-white p-4 shadow-sm md:grid md:grid-cols-[2rem_7rem_1fr_6rem_7rem] md:items-center md:gap-4 md:py-3"
                        >
                            {/* スマホ：チェックボックスとタスク名を横並び */}
                            <div className="flex items-center gap-3 md:contents">
                                <label className="flex items-center">
                                    <TaskCheckbox completed={task.completed} />
                                </label>
                                <span className="font-medium text-gray-900 md:hidden">{task.title}</span>
                            </div>

                            <div className="mt-2 flex items-center gap-4 text-sm text-gray-500 md:contents">
                                <span className="flex items-center gap-1 md:text-gray-700">
                                    <CalendarIcon className="h-4 w-4 md:hidden" />
                                    {task.dueDate}
                                </span>
                                <span className="hidden font-medium text-gray-900 md:block">{task.title}</span>
                                <span className="flex items-center gap-1 md:text-gray-700">
                                    <ClockIcon className="h-4 w-4 md:hidden" />
                                    {task.durationMinutes}分
                                </span>
                            </div>

                            <div className="mt-3 flex items-center justify-end gap-3 md:mt-0">
                                <MotionLink
                                    href={`/home/tasklist/tasklistDetails/${task.id}`}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                    className="inline-block text-sm font-medium text-violet-600"
                                >
                                    編集
                                </MotionLink>
                                <motion.button
                                    type="button"
                                    onClick={() => handleDelete(task)}
                                    whileTap={{ scale: 0.9 }}
                                    aria-label={`「${task.title}」を削除`}
                                    className="rounded-md p-1 text-gray-400 hover:bg-red-50 hover:text-red-500"
                                >
                                    <TrashIcon className="h-5 w-5" />
                                </motion.button>
                            </div>
                        </motion.li>
                    ))}
                </AnimatePresence>
            </ul>

            {visibleTasks.length === 0 && (
                <p className="py-8 text-center text-sm text-gray-500">
                    タスクはありません。「新規タスク」から追加しましょう。
                </p>
            )}
        </div>
    );
}
