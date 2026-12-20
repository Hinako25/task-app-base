import Link from "next/link";
import TaskCheckbox from "./tasklist/TaskCheckbox";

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
            <Link
                href="/dashboard/tasklist"
                className="text-blue-400 text-sm"
             >
               全て見る
            </Link>
           </div>
           <div className='m-2'>
                <div className='border-gary-200 rounded-xl'>
                    <div className="border-y-gray-200">
                        {tasks.map((task) => (
                            <div key={task.id} className="grid grid-cols-4">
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
