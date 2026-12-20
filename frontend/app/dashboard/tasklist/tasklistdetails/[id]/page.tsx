import Link from "next/link";
import TaskCheckbox from "../../TaskCheckbox";
import { notFound } from "next/navigation";

// ① タスクの型を定義
type Task = {
    id: number;
    title: string;
    dueDate: string;
    durationMinutes: number;
    completed: boolean;
    taskDetailsLink : string;
};

async function getOnlyTask(id: string): Promise<Task> {
    const url = `http://localhost:8080/api/tasks/${id}`;
    console.log("取得したID:", id);
    console.log("アクセス先:", url);

    const response = await fetch(url, {
        cache: "no-store"
    });

    console.log("HTTPステータス:", response.status);

    if (response.status === 404) {
        notFound();
    }

    if (!response.ok) {
        throw new Error("タスクの取得に失敗しました");
    }

    const data: Task = await response.json();

    return data;
}

export default async function TaskListDetailsPage({params}: {params: Promise<{ id: string }>}) {

    const { id } = await params;
    const task = await getOnlyTask(id);
  return (
    <main className="flex min-h-screen flex-col p-6">
      <div>
        <Link
            href="/dashboard/tasklist/"
            className="text-violet-400 text-sm hover:bg-violet-200"
          >
            ←タスク一覧に戻る
        </Link>
      </div>
      <div>
        <div className='w-3/5 m-8 p-2 bg-violet-100 border-gray-200 rounded-xl shadow-xl'>
            <p>説明</p>
            <p>ここでは各タスクの内容の確認ができます</p>
        </div>
        <div>
            {/* <div>
                <button>編集/タスクの作成</button>
            </div> */}
            </div>
            <div className='w-3/5 mx-8 p-2 bg-violet-200 border-gray-200 rounded-xl shadow-xl'>
            <div className="grid grid-cols-2 mx-8 my-2">
                <label htmlFor="inputData">日付選択</label>
                <input
                    type="date"
                    id="inputCalendar"
                    defaultValue={task.dueDate}
                />
            </div>
            <div className="grid grid-cols-2 mx-8 my-2">
                <label htmlFor="situation">ステータス</label>
                <select
                    id="situation"
                    name="situation"
                    defaultValue={task.completed ? "complete" : "yet"}
                >
                    <option className="bg-orange-200 text-white" value="yet">これから</option>
                    <option className="bg-green-200 text-white" value="complete">完了</option>
                </select>
            </div>
            <div className='mx-8 my-2'>
                    <div className='grid grid-cols-4 border-gray-100 rounded-xl'>
                                <label>
                                <TaskCheckbox completed={task.completed} />
                                </label>
                                <span>{task.dueDate}</span>
                                <span>{task.title}</span>
                                <span>{task.durationMinutes}分</span>
                        <div>
                        </div>
                    </div>
                </div>
            </div>
      </div>
    </main>
  )

}