package com.example.cafeorder.order;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class CafeOrderController {
    private final CafeOrderService cafeOrderService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','CUSTOMER')")
    public CafeOrder create(@Valid @RequestBody CafeOrderRequest request, Authentication authentication) {
        return cafeOrderService.create(request, authentication);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','STAFF','CUSTOMER')")
    public List<CafeOrder> getAll(Authentication authentication) {
        return cafeOrderService.getAll(authentication);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','STAFF','CUSTOMER')")
    public CafeOrder getById(@PathVariable Long id, Authentication authentication) {
        return cafeOrderService.getById(id, authentication);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public CafeOrder update(@PathVariable Long id, @Valid @RequestBody CafeOrderRequest request, Authentication authentication) {
        return cafeOrderService.update(id, request, authentication);
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','STAFF')")
    public CafeOrder updateStatus(@PathVariable Long id, @Valid @RequestBody OrderStatusRequest request, Authentication authentication) {
        return cafeOrderService.updateStatus(id, request, authentication);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String delete(@PathVariable Long id, Authentication authentication) {
        cafeOrderService.delete(id, authentication);
        return "Order berhasil dihapus";
    }
}
