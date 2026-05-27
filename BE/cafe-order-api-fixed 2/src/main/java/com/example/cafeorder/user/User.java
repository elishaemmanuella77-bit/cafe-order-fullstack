package com.example.cafeorder.user;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Name tidak boleh kosong")
    private String name;

    @Email(message = "Email harus valid")
    @NotBlank(message = "Email tidak boleh kosong")
    @Column(unique = true, nullable = false)
    private String email;

    @NotBlank(message = "Password tidak boleh kosong")
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;
}
