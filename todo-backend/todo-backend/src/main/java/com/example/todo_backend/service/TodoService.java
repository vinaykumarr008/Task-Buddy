package com.example.todo_backend.service;

import com.example.todo_backend.entity.Todo;
import com.example.todo_backend.repository.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TodoService {

    @Autowired
    private TodoRepository todoRepository;

    // Get all todos
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    // Add new todo
    public Todo addTodo(Todo todo) {
        return todoRepository.save(todo);
    }

    // Update todo
    public Todo updateTodo(Todo todo) {
        return todoRepository.save(todo);
    }

    // Delete todo
    public void deleteTodo(Long id) {
        todoRepository.deleteById(id);
    }
}
