package com.shrikara.infrastructure.backend.repository;

import com.shrikara.infrastructure.backend.model.Contract;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContractRepository extends JpaRepository<Contract, Long> {
    List<Contract> findByProjectId(Long projectId);
}
