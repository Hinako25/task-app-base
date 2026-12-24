"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { deleteTask, updateTask } from "@/app/lib/actions";
import { TaskEditSchema, type Task, type TaskEditInput } from "@/app/lib/task-schema";

export default function EditTaskForm({ task }: { task: Task }) {
    const router = useRouter();
    const [serverError, setServerError] = useState<string>();
    const [saved, setSaved] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isDirty },
        reset,
    } = useForm<TaskEditInput>({
        resolver: zodResolver(TaskEditSchema),
        defaultValues: {
            title: task.title,
            dueDate: task.dueDate,
            durationMinutes: task.durationMinutes,
            completed: task.completed,
        },
    });

    const onSubmit: SubmitHandler<TaskEditInput> = async (data) => {
        setServerError(undefined);
        setSaved(false);
        const result = await updateTask(task.id, data);
        if (!result.ok) {
            setServerError(result.message);
            return;
        }
        // 保存した値を「変更なし」の基準にする
        reset(data);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    const onDelete = async () => {
        if (!confirm(`「${task.title}」を削除しますか？`)) return;
        setIsDeleting(true);
        const result = await deleteTask(task.id);
        if (!result.ok) {
            setServerError(result.message);
            setIsDeleting(false);
            return;
        }
        router.push("/home/tasklist");
    };

    const inputClass =
        "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200";
    const errorClass = "mt-1 text-xs text-red-500";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div>
                <label htmlFor="title" className="mb-1 block text-sm font-medium text-gray-700">
                    タスク名
                </label>
                <input id="title" {...register("title")} className={inputClass} />
                <p className={errorClass}>{errors.title?.message}</p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="dueDate" className="mb-1 block text-sm font-medium text-gray-700">
                        期限
                    </label>
                    <input id="dueDate" type="date" {...register("dueDate")} className={inputClass} />
                    <p className={errorClass}>{errors.dueDate?.message}</p>
                </div>
                <div>
                    <label htmlFor="durationMinutes" className="mb-1 block text-sm font-medium text-gray-700">
                        作業時間（分）
                    </label>
                    <input
                        id="durationMinutes"
                        type="number"
                        {...register("durationMinutes", { valueAsNumber: true })}
                        className={inputClass}
                    />
                    <p className={errorClass}>{errors.durationMinutes?.message}</p>
                </div>
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <input type="checkbox" {...register("completed")} className="h-4 w-4 rounded accent-violet-600" />
                完了にする
            </label>

            {serverError && <p className="text-sm text-red-500">{serverError}</p>}

            <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <motion.button
                    type="button"
                    onClick={onDelete}
                    disabled={isDeleting}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                    {isDeleting ? "削除中..." : "削除"}
                </motion.button>

                <div className="flex items-center justify-end gap-3">
                    <AnimatePresence>
                        {saved && (
                            <motion.span
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center gap-1 text-sm text-green-600"
                            >
                                <CheckCircleIcon className="h-4 w-4" />
                                保存しました
                            </motion.span>
                        )}
                    </AnimatePresence>
                    <motion.button
                        type="submit"
                        disabled={isSubmitting || !isDirty}
                        whileTap={{ scale: 0.95 }}
                        className="rounded-lg bg-violet-600 px-5 py-2 text-sm font-bold text-white hover:bg-violet-700 disabled:opacity-50"
                    >
                        {isSubmitting ? "保存中..." : "保存"}
                    </motion.button>
                </div>
            </div>
        </form>
    );
}
