package com.food.order_service.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.food.order_service.entity.Order;
import com.food.order_service.repository.OrderRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    // Saving the Order
    public Order saveOrder(Order order) {
        order.setStatus("PLACED");
        return orderRepository.save(order);
    }

    // Getting All Orders
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    // Getting the Order By ID
    public Order getOrderById(Long id) {
        return orderRepository.findById(id).orElse(null);
    }
}