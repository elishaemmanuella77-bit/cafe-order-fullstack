package com.example.cafeorder.order;

import com.example.cafeorder.customer.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CafeOrderRepository extends JpaRepository<CafeOrder, Long> {
    List<CafeOrder> findByCustomer(Customer customer);
    List<CafeOrder> findByCustomer_Email(String email);
}
