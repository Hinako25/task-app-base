"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from 'motion/react';

// ① Zodによるスキーマの定義
const TaskSchema = z.object({
    title: z.string()
        .min(1, "タスク名を入力してください"),

    dueDate: z.string()
        .min(1, "日付を入力してください"),

    durationMinutes: z.number()
        .int("整数を入力してください")
        .min(1, "1分以上入力してください"),
});

// ② スキーマから型を生成
type IFormInput = z.infer<typeof TaskSchema>;

// ③ コンポーネント
export default function TaskForm() {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>({
        resolver: zodResolver(TaskSchema),
    });

    // ④ 入力検証に成功した場合の処理
    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        console.log(data);
    };

    // ⑤ フォームの表示
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-4/5 h-2/3 min-h-1/3 min-w-md items-center">

            <h2 className="m-out">新規タスク登録</h2>
            <div className="">
                <div className="">
                    <label 
                      htmlFor="title"
                      className="text-lg mx-2 my-1"
                    >
                        タスク名
                    </label>
                    <input
                        id="title"
                        {...register("title")}
                        className="border-2 rounded-md p-2 border-gray-300 hover:border-black"
                    />
                    <p>{errors.title?.message}</p>

                </div>
                <div>
                    <label 
                     htmlFor="dueDate"
                     className="text-lg mx-2 my-1"
                    >
                        日付
                    </label>
                    <input
                        id="dueDate"
                        type="date"
                        {...register("dueDate")}
                        className="border-2 rounded-md p-2 border-gray-300 hover:border-black"
                    />
                    <p>{errors.dueDate?.message}</p>
                </div>
                <div>
                    <label 
                      htmlFor="durationMinutes"
                      className="text-lg mx-2 my-1"
                    >
                        作業時間（分）
                    </label>
                    <input
                        id="durationMinutes"
                        type="number"
                        {...register("durationMinutes", {
                            valueAsNumber: true,
                        })}
                        className="border-2 rounded-md p-2 border-gray-300 hover:border-black"
                    />
                    <p>{errors.durationMinutes?.message}</p>
                </div>
            </div>

            <motion.button
                type="submit"
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="text-white bg-violet-300"
            >
                登録
            </motion.button>

        </form>
    );
}