package com.example.cafeorder.order;

import com.example.cafeorder.customer.Customer;
import com.example.cafeorder.menu.MenuItem;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CafeOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToOne(optional = false)
    @JoinColumn(name = "menu_item_id")
    private MenuItem menuItem;

    @Min(value = 1, message = "Jumlah order harus lebih dari 0")
    @Column(nullable = false)
    private Integer jumlah;

    @Column(nullable = false)
    private BigDecimal totalHarga;

    @Column(nullable = false)
    private LocalDateTime tanggalOrder;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusOrder statusOrder;

    private String catatan;
}
