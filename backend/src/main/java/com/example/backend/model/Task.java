package com.example.backend.model;

import java.time.LocalDate;

@Entity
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
    ); {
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

    public boolean setCompleted() {
        return completed;
    }

    public String getTaskDetailsLink(){
        return taskDetailsLink;
    }

    // データベースに新しいタスクを挿入する例
    //SQLでServiceに投げます。Javaのメソッド宣言で「このメソッド内で発生しうる例外を自分では処理せず、呼び出し元に投げます」と宣言する仕組み
    public void insertTask() throws Exception {
        String idOrigin = "your_database_task_id";
        int id = Integer.parseInt(id);
        String title = "your_db_task_title";
        LocalDate dueDate = "your_db_task_dueDate";
        String durationMinutesOrigin = "your_db_task_durationMinutes";
        int durationMinutes = Integer.parseInt(durationMinutesOrigin);
        String completedOrigin = "your_db_task_completed";
        boolean completed = Integer.parseBoolean(completedOrigin);
        String SQL = "INSERT INTO Task(id, title, dueDate, durationMinutes) VALUES (?, ?, ?, ?)";

        //PreparedStatementを利用、SQL文をあらかじめ“プリコンパイル（準備）”しておき、後からパラメータを安全に埋め込んで実行できるJavaの仕組み
        try (java.sql.PreparedStatement preparedStatement = connection.prepareStatement(SQL)) {

            preparedStatement.setInt(1, this.id);
            preparedStatement.setString(2, this.title);
            preparedStatement.setObject(3, this.dueDate);
            preparedStatement.setInt(4, this.durationMinutes);
            preparedStatement.executeUpdate();
        }
        return TaskService();
    }
}
