package com.example.backend.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.repository.Task;
import com.example.backend.repository.TaskRepository;

import java.time.LocalDate;
import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    // コンストラクタ
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // CREATE：新規タスクの作成
    public Task createTask(Task task) {

        // 期限の入力確認
        if (task.getDueDate() == null) {
            throw new IllegalArgumentException(
                "期限を入力してください"
            );
        }

        // 過去の日付を登録しない
        if (task.getDueDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                "過去の日付は登録できません"
            );
        }

        // IDは自動採番
        task.setId(null);

        // 新規タスクは未完了
        task.setCompleted(false);

        return taskRepository.save(task);
    }

    // READ：全てのタスクを取得
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // READ：個別タスクを取得
    public Task getOnlyTask(int id) {
        return taskRepository.findById(id).orElse(null);
    }

    // UPDATE：既存タスクを更新
    @Transactional
    public Task updateTask(int id, Task updateTask) {

        // 更新対象を取得
        Task task = taskRepository.findById(id)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "タスクが見つかりません"
                )
            );

        // 更新する期限を確認
        if (updateTask.getDueDate() == null) {
            throw new IllegalArgumentException(
                "期限を入力してください"
            );
        }

        if (updateTask.getDueDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                "過去の日付は登録できません"
            );
        }

        // 既存のタスクを書き換える
        task.setTitle(updateTask.getTitle());
        task.setDueDate(updateTask.getDueDate());
        task.setDurationMinutes(
            updateTask.getDurationMinutes()
        );
        task.setCompleted(updateTask.getCompleted());
        task.setTaskDetailsLink(
            updateTask.getTaskDetailsLink()
        );

        return taskRepository.save(task);
    }

    // DELETE：タスクを削除
    @Transactional
    public void deleteTask(int id) {

        Task task = taskRepository.findById(id)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "タスクが見つかりません"
                )
            );

        taskRepository.delete(task);
    }
}