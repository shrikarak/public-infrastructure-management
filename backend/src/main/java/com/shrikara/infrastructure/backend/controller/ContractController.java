package com.shrikara.infrastructure.backend.controller;

import com.shrikara.infrastructure.backend.model.Contract;
import com.shrikara.infrastructure.backend.repository.ContractRepository;
import com.shrikara.infrastructure.backend.store.ContractStore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/contracts")
public class ContractController {

    @Autowired
    private ContractRepository contractRepository;

    @Autowired
    private ContractStore contractStore;

    @GetMapping
    public List<Contract> getContractsByProjectId(@RequestParam Long projectId) {
        return contractRepository.findByProjectId(projectId);
    }

    @PostMapping
    public Contract createContract(@RequestPart("contract") Contract contract, @RequestPart("file") MultipartFile file) throws IOException {
        contractStore.setContent(contract, file.getInputStream());
        return contractRepository.save(contract);
    }
}
