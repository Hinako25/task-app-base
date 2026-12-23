import TaskCheckbox from "./tasklist/TaskCheckbox";
import { motion } from 'motion/react';
import TaskListMotion from "./TaskListMotion";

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



export default async function Page() {
  const tasks = await getTasks();

  return (
    <main className="flex min-h-screen flex-col p-6">
      <div>
        <div>
            <p className='font-sans text-2xl text-blue-400'>直近のタスク</p>
            <p className='font-normal text-sm'>期限の近いものを確認し、タスクをこなしましょう。</p>
        </div>
        <div className='w-3/5 m-8 p-2 bg-violet-100 border-gray-200 rounded-xl shadow-xl'>
           <div className='grid grid-cols-2'>
            <motion.link
                href="/dashboard/tasklist"
                className="text-blue-400 text-sm text-left mx-2"
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
             >
               全て見る
            </motion.link>
           </div>
           <div>
             <TaskListMotion tasks={tasks} />
           </div>
           <div className='m-2'>
                <div className='border-gary-200 rounded-xl text-base'>
                    <div className="border-y-gray-200 hover:bg-gray-100 rounded-xl min-h-0 overflow-y-auto">
                        {tasks.map((task) => (
                            <div key={task.id} className="grid grid-cols-4 pb-3 flex items-center shrink-0">
                                <label>
                                    <TaskCheckbox completed={task.completed} />
                                </label>
                                <span>{task.dueDate}</span>
                                <span>{task.title}</span>
                                <span>{task.durationMinutes}分</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
     </div>
   </main>
  );
}
