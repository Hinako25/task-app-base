"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ChevronRightIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { createTask } from "@/app/lib/actions";
import { TaskFormSchema, type TaskFormInput } from "@/app/lib/task-schema";

// ---------- パンくずリスト（今いる場所の表示） ----------

type Crumb = { label: string; href?: string };

// URL から「ワークスペース > トップ」のような表示を作る
// ページを増やしたら、ここに条件を追加する
function getBreadcrumbs(pathname: string): Crumb[] {
    const root: Crumb = { label: "ワークスペース", href: "/home" };

    if (pathname.startsWith("/home/tasklist/tasklistDetails/")) {
        return [root, { label: "タスク一覧", href: "/home/tasklist" }, { label: "タスク詳細" }];
    }
    if (pathname.startsWith("/home/tasklist")) {
        return [root, { label: "タスク一覧" }];
    }
    if (pathname.startsWith("/home/customers")) {
        return [root, { label: "ユーザー" }];
    }
    return [root, { label: "トップ" }];
}

function Breadcrumbs() {
    const pathname = usePathname();
    const crumbs = getBreadcrumbs(pathname);

    return (
        <nav aria-label="現在の場所">
            <ol className="flex items-center gap-2 text-sm">
                {crumbs.map((crumb, i) => {
                    const isCurrent = i === crumbs.length - 1;
                    return (
                        // スマホ幅では今いるページだけを表示し、ヘッダーからはみ出さないようにする
                        <li key={crumb.label} className={`${isCurrent ? "flex" : "hidden sm:flex"} items-center gap-2`}>
                            {i > 0 && <ChevronRightIcon className="hidden h-4 w-4 text-gray-400 sm:block" />}
                            {isCurrent || !crumb.href ? (
                                <span
                                    aria-current={isCurrent ? "page" : undefined}
                                    className={isCurrent ? "font-bold text-gray-900" : "text-gray-500"}
                                >
                                    {crumb.label}
                                </span>
                            ) : (
                                <Link href={crumb.href} className="text-gray-500 hover:text-violet-600">
                                    {crumb.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

// ---------- 新規タスク登録フォーム ----------

// 入力チェックは編集画面と共通（app/lib/task-schema.ts）
const TaskSchema = TaskFormSchema;
type IFormInput = TaskFormInput;

function NewTaskModal({ onClose }: { onClose: () => void }) {
    const router = useRouter();
    const [serverError, setServerError] = useState<string>();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<IFormInput>({ resolver: zodResolver(TaskSchema) });

    // Esc キーで閉じる
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [onClose]);

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        setServerError(undefined);
        const result = await createTask(data);
        if (!result.ok) {
            setServerError(result.message);
            return;
        }
        onClose();
        router.refresh();
    };

    const inputClass =
        "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200";

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="new-task-title"
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-5 flex items-center justify-between">
                    <h2 id="new-task-title" className="text-lg font-bold text-gray-900">
                        新規タスク登録
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="閉じる"
                        className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                    >
                        <XMarkIcon className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label htmlFor="title" className="mb-1 block text-sm font-medium text-gray-700">
                            タスク名
                        </label>
                        <input id="title" autoFocus {...register("title")} className={inputClass} />
                        <p className="mt-1 text-xs text-red-500">{errors.title?.message}</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="dueDate" className="mb-1 block text-sm font-medium text-gray-700">
                                期限
                            </label>
                            <input id="dueDate" type="date" {...register("dueDate")} className={inputClass} />
                            <p className="mt-1 text-xs text-red-500">{errors.dueDate?.message}</p>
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
                            <p className="mt-1 text-xs text-red-500">{errors.durationMinutes?.message}</p>
                        </div>
                    </div>

                    {serverError && <p className="text-sm text-red-500">{serverError}</p>}

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
                        >
                            キャンセル
                        </button>
                        <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            whileTap={{ scale: 0.95 }}
                            className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-bold text-white hover:bg-violet-700 disabled:opacity-50"
                        >
                            {isSubmitting ? "登録中..." : "登録"}
                        </motion.button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
}

// ---------- ヘッダー本体 ----------

export default function HeaderNav() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 md:px-8">
                <Breadcrumbs />
                <motion.button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="flex items-center gap-1 rounded-lg bg-violet-600 px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-violet-700"
                >
                    <PlusIcon className="h-4 w-4" />
                    新規タスク
                </motion.button>
            </header>

            <AnimatePresence>
                {isOpen && <NewTaskModal onClose={() => setIsOpen(false)} />}
            </AnimatePresence>
        </>
    );
}
