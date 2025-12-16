package com.shrikara.infrastructure.backend.store;

import com.shrikara.infrastructure.backend.model.Document;
import org.springframework.content.commons.repository.ContentStore;
import org.springframework.content.rest.StoreRestResource;

@StoreRestResource(path = "documents")
public interface DocumentStore extends ContentStore<Document, String> {
}
