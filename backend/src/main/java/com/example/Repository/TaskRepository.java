import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@Controller
public class TaskController {

    @Autowired
    private TaskRepository taskRepository;

    @GetMapping("/id")
    public String listTasks(Model Task) {
        List<Task> tasks = userRepository.findAll();
        model.addAttribute("task", tasks);
        return "Task-list";
    }
}