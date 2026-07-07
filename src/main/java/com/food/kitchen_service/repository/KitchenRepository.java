package com.food.kitchen_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.food.kitchen_service.entity.Kitchen;

public interface KitchenRepository extends JpaRepository<Kitchen, Long> {

}