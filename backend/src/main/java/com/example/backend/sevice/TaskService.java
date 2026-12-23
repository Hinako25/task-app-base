package com.example.backend.service;

import com.example.backend.model.Task;
import org.springframework.stereotype.Service;
import com.example.backend.repository.TaskRepository;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class TaskService {

    // メモリ上にタスク一覧を定義
    private final List<Task> tasks = new ArrayList<>();
    // メモリ上に新規タスク用のレポジトリを定義
    private final TaskRepository taskRepository;

    // コンストラクタ
    public TaskService(TaskRepository taskRepository) {

        tasks.add(new Task(
            1,
            "書類の作成をする",
            LocalDate.of(2027, 2, 14),
            30,
            false,
            "/dashboard/tasklist/tasklistDetails"
        ));

        tasks.add(new Task(
            2,
            "ミスの確認",
            LocalDate.of(2027, 2, 15),
            60,
            true,
            "/dashboard/tasklist/tasklistDetails"
        ));

        tasks.add(new Task(
            3,
            "課題の提出",
            LocalDate.of(2027, 2, 16),
            45,
            false,
            "/dashboard/tasklist/tasklistDetails"
        ));
    }
    //こんすとらくた
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public insertTask(Task task) {

     // 期限の入力確認
        if (task.getDueDate() == null) {
            throw new IllegalArgumentException(
                "期限を入力してください"
            );
        }

     //過去の日付は入力しない
     if(task.getDueDate().isBefore(LocalDate.now())){
        //例外や原因を書き足す
        throw new IllegalArgumentException(
            "過去の日付は登録できません"
        );
     }

     //新規タスクを跳ね飛ばす
     task.setCompleted(false);

     //戻り値の型を一致させるため、preparedStatement.excuseUpdateを使用
     return preparedStatement.excuseUpdate();
    }

    // 全てのタスクを取得するTask クラスのインスタンスを複数格納できるリストを作成しています。
    public List<Task> getAllTasks() {
        return tasks;
    }
    //ここのタスクを取得するTask。TasklistDetailsで使用
    public Task getOnlyTask(int id) {
        for(int i = 0; i < tasks.size() ; i++){
            Task task = tasks.get(i);
            if(task.getId()== id){
                return task;
            }
        }
        return null;
    }
}

