CREATE TABLE tasks (
    id INT AUTH_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    due_date Date NOT NULL,
    duration_minutes INT NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    task_details_link VARCHAR(255)
);
