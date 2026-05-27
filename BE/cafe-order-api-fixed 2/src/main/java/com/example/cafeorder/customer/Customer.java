package com.example.cafeorder.customer;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Nama customer tidak boleh kosong")
    private String namaCustomer;

    @Email(message = "Email harus valid")
    @NotBlank(message = "Email tidak boleh kosong")
    @Column(unique = true)
    private String email;

    @NotBlank(message = "No HP tidak boleh kosong")
    private String noHp;

    private String alamat;
}
