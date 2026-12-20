import Link from "next/link";

// ① タスクの型を定義
type Task = {
    id: number;
    title: string;
    dueDate: string;
    durationMinutes: number;
    completed: boolean;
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
        <div>
            <div>
                <p className='font-sans text-2xl text-blue-400'>タスク一覧</p>
                <p className='font-normal text-sm'>全てのタスクを確認し、進捗を管理しましょう</p>
            </div>
            <div className='W-3/5 m-8 border-gary-200 rounded-xl shadow-xl'>
                <div className='m-2'>
                    <div className='grid grid-cols-3 border-gary-200 rounded-xl'>
                            <label htmlFor="">
                                <input type="checkbox" name='agree'value="complete" />
                            </label>
                            <div>
                                <button className='mx-2'>
                                    {tasks.map((task) => (
                                        <div key={task.id}>
                                            <span>{task.dueDate}</span>
                                            <span>{task.title}</span>
                                            <span>{task.durationMinutes}分</span>
                                        </div>
                                    ))}
                                </button>
                            </div>
                            <div>
                                <Link
                                    href="/dashboard/tasklist/tasklistdetails"
                                    className="text-blue-400 text-sm"
                                >
                                    詳細
                                </Link>
                           </div>
                     </div>
                </div>
            </div>
        </div>
    </main>
  );
}
