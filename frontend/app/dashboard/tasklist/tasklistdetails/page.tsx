import Link from "next/link";

type Task = {
    id: number;
    title: string;
    dueDate: string;
    durationMinutes: number;
    completed: boolean;
};


export default function TaskListDetailsPage() {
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
        <p>説明</p>
        <p>ここでは各タスクの内容の確認ができます</p>
      </div>
      <div>
        <div>
            <p className='font-sans text-2xl text-blue-400'>情報</p>
          <button>編集/タスクの作成</button>
        </div>
        </div>
        <div className='W-3/5 m-8 border-gary-200 rounded-xl shadow-xl'>
           <div>
            <label htmlFor="inputData">日付選択</label>
            <input type="data" id="inputCalendar" />
            <p><span id="dateResult"></span></p>
           </div>
           <div>
              <label htmlFor="situation">ステータス</label>
              <select name="situation">
                <option className="bg-orange-200 text-white" value="yet">これから</option>
                <option className="bg-blue-200 text-white" value="doing">進行中</option>
                <option className="bg-green-200 text-white" value="complete">完了</option>
              </select>
           </div>
           <div className='m-2'>
                <div className='grid grid-cols-3 border-gary-200 rounded-xl'>
                    <label htmlFor="">
                        <input type="checkbox" name='agree'value="complete" />
                    </label>
                    <button className='mx-2'>
                        <span>書類の作成をする</span>
                        <span className='mx-4'>30分</span>
                    </button>
                    <div>
                    </div>
                </div>
            </div>
        </div>
    </main>
  )

}