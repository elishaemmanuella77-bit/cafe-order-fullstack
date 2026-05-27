package com.example.cafeorder.order;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CafeOrderRequest {
    private Long customerId;

    @NotNull(message = "Menu item id tidak boleh kosong")
    private Long menuItemId;

    @NotNull(message = "Jumlah tidak boleh kosong")
    @Min(value = 1, message = "Jumlah order harus lebih dari 0")
    private Integer jumlah;

    private StatusOrder statusOrder;
    private String catatan;
}
