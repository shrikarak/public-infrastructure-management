package com.shrikara.infrastructure.backend.repository;

import com.shrikara.infrastructure.backend.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {
}
