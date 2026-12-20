package com.example.backend.service;

import com.example.backend.model.Task;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class TaskService {

    // メモリ上にタスク一覧を定義
    private final List<Task> tasks = new ArrayList<>();

    // コンストラクタ
    public TaskService() {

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