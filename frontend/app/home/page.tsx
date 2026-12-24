import { getTasks } from "@/app/lib/tasks";
import MotionLink from "@/app/ui/MotionLink";
import TaskListMotion from "./TaskListMotion";

export default async function Page() {
  const tasks = await getTasks();
  // 期限の近い順に並べる（"YYYY-MM-DD" は文字列のまま比較できる）
  const upcomingTasks = [...tasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <main className="flex flex-col">
      <div className="mb-4">
        <h1 className='font-sans text-2xl text-violet-400'>直近のタスク</h1>
        <p className='font-normal text-sm my-2'>期限の近いものを確認し、タスクをこなしましょう。</p>
      </div>
      <div className='w-full p-2 md:p-4 bg-violet-100 rounded-xl shadow-xl'>
        <div className='mb-2 flex justify-end'>
          <MotionLink
            href="/home/tasklist"
            className="inline-block text-violet-600 text-sm font-medium mx-2"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            すべて見る →
          </MotionLink>
        </div>
        <TaskListMotion tasks={upcomingTasks} />
      </div>
    </main>
  );
}
