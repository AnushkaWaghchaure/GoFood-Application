package com.gofood.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.gofood.model.Item;
import com.gofood.repo.ItemRepository;
import org.springframework.security.core.Authentication;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class PublicController {
    private final ItemRepository itemRepo;
    public PublicController(ItemRepository itemRepo){this.itemRepo=itemRepo;}

    @GetMapping("/items")
    public List<Item> items(){return itemRepo.findAll();}

    @PostMapping("/checkout")
    public Map<String,String> checkout(@RequestBody Map<String,Object> payload, Authentication auth){
        String user = auth != null ? auth.getName() : "anonymous";
        // In production: create order tied to user in DB. Here return success with username.
        return Map.of("status","ok","user", user);
    }
}
