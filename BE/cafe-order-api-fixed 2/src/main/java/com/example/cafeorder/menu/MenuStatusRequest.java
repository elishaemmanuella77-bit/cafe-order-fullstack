package com.example.cafeorder.menu;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class MenuStatusRequest {
    @NotNull(message = "Status menu tidak boleh kosong")
    private StatusMenu statusMenu;
}
