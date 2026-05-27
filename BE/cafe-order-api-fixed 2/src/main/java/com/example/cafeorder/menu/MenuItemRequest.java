package com.example.cafeorder.menu;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class MenuItemRequest {
    @NotBlank(message = "Nama menu tidak boleh kosong")
    private String namaMenu;

    @NotNull(message = "Kategori menu tidak boleh kosong")
    private KategoriMenu kategoriMenu;

    @NotNull(message = "Harga tidak boleh kosong")
    @DecimalMin(value = "0.01", message = "Harga harus lebih dari 0")
    private BigDecimal harga;

    private String deskripsi;

    @NotNull(message = "Status menu tidak boleh kosong")
    private StatusMenu statusMenu;
}
