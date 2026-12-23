package com.example.demo.repository;

import com.example.backend.service.TaskService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.TaskRepository;
import jakarta.persistence.Entity;

@Entity
public class Task {

    @Id
    private int id;
    private String title;
    private LocalDate dueDate;
    private int durationMinutes;
    private boolean completed;
    private String taskDetailsLink;

    // getter・setter省略
}


// 1. DemoRepositoryを継承したインターフェース
public interface TaskRepository extends JpaRepository<Task, Integer> {
    
}
