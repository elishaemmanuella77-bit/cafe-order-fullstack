package com.example.cafeorder.menu;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MenuItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Nama menu tidak boleh kosong")
    private String namaMenu;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private KategoriMenu kategoriMenu;

    @DecimalMin(value = "0.01", message = "Harga harus lebih dari 0")
    @Column(nullable = false)
    private BigDecimal harga;

    private String deskripsi;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusMenu statusMenu;
}
