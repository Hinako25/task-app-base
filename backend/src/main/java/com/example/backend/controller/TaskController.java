package com.example.backend.controller;

import com.example.backend.model.Task;
import com.example.backend.service.TaskService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping
    public List<Task> getAllTasks() {
        return taskService.findAll();
    }
    // 個別取得
    public Task getOnlyTask(int id) {
        return taskRepository.findById(id).orElse(null);
    }

    // 削除
    public void deleteTask(int id) {
        taskRepository.deleteById(id);
    }

    // タイトルと期限の更新
    public Task updateTask(
            int id, String title, LocalDate dueDate) {

        Task task = taskRepository.findById(id)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "タスクが見つかりません"
                )
            );

        task.setTitle(title);
        task.setDueDate(dueDate);

        return taskRepository.save(task);
    }
    @GetMapping("/{id}")
    public ResponseEntity<Task> getTask(
        @PathVariable("id") int id
    ){

        Task task = taskService.getOnlyTask(id);

        if(task == null){
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(task);
    }
    @PostMapping
    public ResponseEntity<String> interTask(@RequestBody Task Task){
        int Result = taskService.TaskService.inserTask(task);

        if(Result == 1){
            return ResponseEntity.status(201).body("タスク登録完了");
        }

        return ResponseEntity.status(500).body("タスク登録失敗");
    }

}
