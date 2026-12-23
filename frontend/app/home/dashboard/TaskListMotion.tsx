"use client";

import { motion } from "motion/react";
import TaskCheckbox from "./tasklist/TaskCheckbox";

type Task = {
    id: number;
    title: string;
    dueDate: string;
    durationMinutes: number;
    completed: boolean;
    taskDetailsLink: string;
};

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
        >
            {tasks.map((task) => (
                <motion.li
                    key={task.id}
                    variants={TaskItemMotion}
                    className="grid grid-cols-4"
                >
                    <label>
                        <TaskCheckbox
                            completed={task.completed}
                        />
                    </label>

                    <span>{task.dueDate}</span>
                    <span>{task.title}</span>
                    <span>{task.durationMinutes}分</span>

                </motion.li>
            ))}
        </motion.ul>
    );
}