package com.example.backend.repository;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "tasks")
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String title;
    private LocalDate dueDate;
    private int durationMinutes;
    private boolean completed;
    private String taskDetailsLink;

    // JPAで必要となる引数なしのコンストラクタ
    public Task() {
    }

    // 既存のTaskServiceで使用するコンストラクタ
    public Task(
        Integer id,
        String title,
        LocalDate dueDate,
        int durationMinutes,
        boolean completed,
        String taskDetailsLink
    ) {
        this.id = id;
        this.title = title;
        this.dueDate = dueDate;
        this.durationMinutes = durationMinutes;
        this.completed = completed;
        this.taskDetailsLink = taskDetailsLink;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public int getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(int durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public boolean getCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public String getTaskDetailsLink() {
        return taskDetailsLink;
    }

    public void setTaskDetailsLink(String taskDetailsLink) {
        this.taskDetailsLink = taskDetailsLink;
    }


}
