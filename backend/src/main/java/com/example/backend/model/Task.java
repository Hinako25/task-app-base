package com.example.backend.model;

import java.time.LocalDate;

public class Task {

    private int id;
    private String title;
    private LocalDate dueDate;
    private int durationMinutes;
    private boolean completed;
    private String taskDetailsLink;


    // コンストラクタ
    public Task(
        int id,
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

    // Getter
    public int getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public int getDurationMinutes() {
        return durationMinutes;
    }

    public boolean setCompleted(boolean completed) {
        this.completed = completed;
        return completed;
    }

    public String getTaskDetailsLink(){
        return taskDetailsLink;
    }
}