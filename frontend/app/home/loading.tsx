import { TaskListSkeleton } from "@/app/ui/task-skeletons";

// /home 以下のページでデータを取得している間に表示される
export default function Loading() {
    return <TaskListSkeleton rows={3} />;
}
