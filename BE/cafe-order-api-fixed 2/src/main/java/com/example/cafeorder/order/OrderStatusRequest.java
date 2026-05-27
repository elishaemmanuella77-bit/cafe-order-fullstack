package com.example.cafeorder.order;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class OrderStatusRequest {
    @NotNull(message = "Status order tidak boleh kosong")
    private StatusOrder statusOrder;
}
