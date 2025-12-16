package com.shrikara.infrastructure.backend.controller;

import com.shrikara.infrastructure.backend.model.Document;
import com.shrikara.infrastructure.backend.repository.DocumentRepository;
import com.shrikara.infrastructure.backend.store.DocumentStore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private DocumentStore documentStore;

    @GetMapping
    public List<Document> getDocumentsByProjectId(@RequestParam Long projectId) {
        return documentRepository.findByProjectId(projectId);
    }

    @PostMapping
    public Document createDocument(@RequestPart("document") Document document, @RequestPart("file") MultipartFile file) throws IOException {
        documentStore.setContent(document, file.getInputStream());
        return documentRepository.save(document);
    }
}
