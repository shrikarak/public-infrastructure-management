package com.shrikara.infrastructure.backend.store;

import com.shrikara.infrastructure.backend.model.Contract;
import org.springframework.content.commons.repository.ContentStore;
import org.springframework.content.rest.StoreRestResource;

@StoreRestResource(path = "contracts")
public interface ContractStore extends ContentStore<Contract, String> {
}
