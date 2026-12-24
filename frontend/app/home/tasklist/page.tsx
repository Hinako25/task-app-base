import { getTasks } from "@/app/lib/tasks";
import TaskList from "./TaskList";

export default async function TasklistPage() {
  const tasks = await getTasks();
  return (
    <main className="flex flex-col">
        <div className="w-full">
            <div className="mb-4">
                <h1 className='font-sans text-2xl text-violet-400'>タスク一覧</h1>
                <p className='font-normal text-sm md:text-base my-2'>全てのタスクを確認し、進捗を管理しましょう</p>
            </div>
            <div className='w-full p-2 md:p-4 bg-violet-100 rounded-xl shadow-xl'>
                <TaskList tasks={tasks} />
            </div>
        </div>
    </main>
  );
}
