package com.food.kitchen_service.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.food.kitchen_service.entity.Kitchen;
import com.food.kitchen_service.service.KitchenService;

@RestController
@RequestMapping("/api/kitchen")
public class KitchenController {

    @Autowired
    private KitchenService kitchenService;

    @PostMapping
    public Kitchen createKitchenOrder(@RequestBody Kitchen kitchen) {
        return kitchenService.saveKitchenOrder(kitchen);
    }

    @GetMapping
    public List<Kitchen> getAllKitchenOrders() {
        return kitchenService.getAllKitchenOrders();
    }

    @GetMapping("/{id}")
    public Kitchen getKitchenOrderById(@PathVariable Long id) {
        return kitchenService.getKitchenOrderById(id);
    }
}