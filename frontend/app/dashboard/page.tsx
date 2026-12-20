import Link from "next/link";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6">
      <div>
        <div>
            <p className='font-sans text-2xl text-blue-400'>直近のタスク</p>
            <p className='font-normal text-sm'>期限の近いものを確認し、タスクをこなしましょう。</p>
        </div>
        <div className='W-3/5 m-8 border-gary-200 rounded-xl shadow-xl'>
           <div className='grid grid-cols-2'>
            <Link
                href="/dashboard/tasklist"
                className="text-blue-400 text-sm"
             >
               全て見る
            </Link>
           </div>
           <div className='m-2'>
                <div className='grid grid-cols-3 border-gary-200 rounded-xl'>
                    <label htmlFor="">
                        <input type="checkbox" name='agree'value="complete" />
                    </label>
                    <button className='mx-2'>
                        <span>2/14</span>
                        <span>書類の作成をする</span>
                        <span className='mx-4'>30分</span>
                    </button>
                </div>
            </div>
            <div className='border-gray-200 m-3'>
                <div>
                    <details>
                    <summary >
                        +タスクを作る
                    </summary>
                    </details>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}
