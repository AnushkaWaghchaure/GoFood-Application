package com.gofood.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.gofood.model.Item;

public interface ItemRepository extends JpaRepository<Item, Long> {}
