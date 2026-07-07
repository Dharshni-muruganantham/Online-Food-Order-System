package com.food.kitchen_service.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.food.kitchen_service.entity.Kitchen;
import com.food.kitchen_service.repository.KitchenRepository;

@Service
public class KitchenService {

    @Autowired
    private KitchenRepository kitchenRepository;

    public Kitchen saveKitchenOrder(Kitchen kitchen) {
        kitchen.setStatus("PREPARING");
        return kitchenRepository.save(kitchen);
    }

    public List<Kitchen> getAllKitchenOrders() {
        return kitchenRepository.findAll();
    }

    public Kitchen getKitchenOrderById(Long id) {
        return kitchenRepository.findById(id).orElse(null);
    }
}