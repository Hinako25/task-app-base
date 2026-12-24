"use client";

import { motion } from "motion/react";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";
import TaskCheckbox from "./tasklist/TaskCheckbox";
import type { Task } from "@/app/lib/task-schema";

// 親要素のアニメーション設定
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

// 子要素のアニメーション設定
const TaskItemMotion = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

export default function TaskListMotion(
    { tasks }: { tasks: Task[] }
) {
    return (
        <motion.ul
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-2"
        >
            {tasks.map((task) => (
                <motion.li
                    key={task.id}
                    variants={TaskItemMotion}
                    className="flex items-start gap-3 rounded-lg bg-white p-4 shadow-sm md:grid md:grid-cols-[2rem_7rem_1fr_6rem] md:items-center md:gap-4 md:py-3"
                >
                    <label className="flex items-center pt-1 md:pt-0">
                        <TaskCheckbox completed={task.completed} />
                    </label>

                    {/* スマホ：タスク名の下に期限と作業時間を並べる / PC：1行に並べる */}
                    <div className="min-w-0 flex-1 md:contents">
                        <span className="block font-medium text-gray-900 md:order-2">{task.title}</span>
                        <div className="mt-1 flex gap-4 text-sm text-gray-500 md:contents">
                            <span className="flex items-center gap-1 md:order-1 md:text-gray-700">
                                <CalendarIcon className="h-4 w-4 md:hidden" />
                                {task.dueDate}
                            </span>
                            <span className="flex items-center gap-1 md:order-3 md:text-gray-700">
                                <ClockIcon className="h-4 w-4 md:hidden" />
                                {task.durationMinutes}分
                            </span>
                        </div>
                    </div>
                </motion.li>
            ))}
        </motion.ul>
    );
}
