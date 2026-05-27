package com.example.cafeorder.customer;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CustomerRequest {
    @NotBlank(message = "Nama customer tidak boleh kosong")
    private String namaCustomer;

    @Email(message = "Email harus valid")
    @NotBlank(message = "Email tidak boleh kosong")
    private String email;

    @NotBlank(message = "No HP tidak boleh kosong")
    private String noHp;

    private String alamat;
}
