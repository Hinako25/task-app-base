// データ取得中に表示するスケルトン（灰色の枠が点滅するプレースホルダー）

function Bar({ className }: { className: string }) {
    return <div className={`rounded-md bg-gray-200 ${className}`} />;
}

function PageTitleSkeleton() {
    return (
        <div className="mb-4 space-y-3">
            <Bar className="h-7 w-40" />
            <Bar className="h-4 w-64 max-w-full" />
        </div>
    );
}

export function TaskRowSkeleton() {
    return (
        <div className="rounded-lg bg-white p-4 shadow-sm md:grid md:grid-cols-[2rem_7rem_1fr_6rem_7rem] md:items-center md:gap-4 md:py-3">
            <div className="flex items-center gap-3 md:contents">
                <Bar className="h-4 w-4" />
                <Bar className="h-4 w-40 md:hidden" />
            </div>
            <div className="mt-3 flex gap-4 md:mt-0 md:contents">
                <Bar className="h-4 w-24" />
                <Bar className="hidden h-4 w-48 md:block" />
                <Bar className="h-4 w-12" />
            </div>
            <div className="mt-3 flex justify-end gap-3 md:mt-0">
                <Bar className="h-4 w-10" />
                <Bar className="h-5 w-5" />
            </div>
        </div>
    );
}

export function TaskListSkeleton({ rows = 4 }: { rows?: number }) {
    return (
        <div role="status" aria-label="読み込み中" className="animate-pulse">
            <PageTitleSkeleton />
            <div className="flex flex-col gap-2 rounded-xl bg-violet-100 p-2 shadow-xl md:p-4">
                {Array.from({ length: rows }).map((_, i) => (
                    <TaskRowSkeleton key={i} />
                ))}
            </div>
        </div>
    );
}

export function TaskFormSkeleton() {
    return (
        <div role="status" aria-label="読み込み中" className="animate-pulse">
            <Bar className="mb-4 h-4 w-32" />
            <PageTitleSkeleton />
            <div className="w-full space-y-5 rounded-xl bg-white p-5 shadow-xl md:w-3/5 md:p-8">
                <div className="space-y-2">
                    <Bar className="h-4 w-20" />
                    <Bar className="h-10 w-full" />
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Bar className="h-4 w-16" />
                        <Bar className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Bar className="h-4 w-24" />
                        <Bar className="h-10 w-full" />
                    </div>
                </div>
                <Bar className="h-4 w-28" />
                <div className="flex justify-between border-t border-gray-200 pt-5">
                    <Bar className="h-9 w-20" />
                    <Bar className="h-9 w-20" />
                </div>
            </div>
        </div>
    );
}
