package com.example.backend.controller;

import com.example.backend.repository.Task;
import com.example.backend.service.TaskService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }
    //alltasks
    @GetMapping
    public List<Task> getAllTasks() {
        return taskService.getAllTasks();
    }
    //olytask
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

    //createtask 
    @PostMapping
    public ResponseEntity<Task> createTask(
        @RequestBody Task task
    ){
        Task result = taskService.createTask(task);

        return ResponseEntity.status(201).body(result);
    }
    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(
        @PathVariable("id") int id,
        @RequestBody Task task
    ) {

        if (taskService.getOnlyTask(id) == null) {
            return ResponseEntity.notFound().build();
        }

        Task result = taskService.updateTask(id, task);

        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(
        @PathVariable("id") int id
    ) {

        if (taskService.getOnlyTask(id) == null) {
            return ResponseEntity.notFound().build();
        }

        taskService.deleteTask(id);

        return ResponseEntity.noContent().build();
    }
    // 入力チェックで発生したエラーを返す
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<String> handleException(
        IllegalArgumentException e
    ) {
        return ResponseEntity.badRequest()
            .body(e.getMessage());
    }
}
