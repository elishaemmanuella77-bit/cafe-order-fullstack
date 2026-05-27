package com.example.cafeorder.config;

import com.example.cafeorder.customer.Customer;
import com.example.cafeorder.customer.CustomerRepository;
import com.example.cafeorder.menu.KategoriMenu;
import com.example.cafeorder.menu.MenuItem;
import com.example.cafeorder.menu.MenuItemRepository;
import com.example.cafeorder.menu.StatusMenu;
import com.example.cafeorder.order.CafeOrder;
import com.example.cafeorder.order.CafeOrderRepository;
import com.example.cafeorder.order.StatusOrder;
import com.example.cafeorder.user.Role;
import com.example.cafeorder.user.User;
import com.example.cafeorder.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final UserRepository userRepository;
    private final MenuItemRepository menuItemRepository;
    private final CustomerRepository customerRepository;
    private final CafeOrderRepository cafeOrderRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            userRepository.saveAll(List.of(
                    User.builder().name("Admin Cafe").email("admin@cafe.com").password(passwordEncoder.encode("password123")).role(Role.ADMIN).build(),
                    User.builder().name("Staff Cafe").email("staff@cafe.com").password(passwordEncoder.encode("password123")).role(Role.STAFF).build(),
                    User.builder().name("Customer One").email("customer1@cafe.com").password(passwordEncoder.encode("password123")).role(Role.CUSTOMER).build(),
                    User.builder().name("Customer Two").email("customer2@cafe.com").password(passwordEncoder.encode("password123")).role(Role.CUSTOMER).build()
            ));
        }

        if (menuItemRepository.count() == 0) {
            menuItemRepository.saveAll(List.of(
                    MenuItem.builder().namaMenu("Americano").kategoriMenu(KategoriMenu.COFFEE).harga(new BigDecimal("25000")).deskripsi("Kopi hitam klasik").statusMenu(StatusMenu.TERSEDIA).build(),
                    MenuItem.builder().namaMenu("Caffe Latte").kategoriMenu(KategoriMenu.COFFEE).harga(new BigDecimal("32000")).deskripsi("Kopi susu creamy").statusMenu(StatusMenu.TERSEDIA).build(),
                    MenuItem.builder().namaMenu("Matcha Latte").kategoriMenu(KategoriMenu.NON_COFFEE).harga(new BigDecimal("35000")).deskripsi("Minuman matcha premium").statusMenu(StatusMenu.TERSEDIA).build(),
                    MenuItem.builder().namaMenu("Chicken Sandwich").kategoriMenu(KategoriMenu.FOOD).harga(new BigDecimal("45000")).deskripsi("Sandwich ayam dan sayuran").statusMenu(StatusMenu.TERSEDIA).build(),
                    MenuItem.builder().namaMenu("Chocolate Cake").kategoriMenu(KategoriMenu.DESSERT).harga(new BigDecimal("30000")).deskripsi("Cake coklat lembut").statusMenu(StatusMenu.HABIS).build()
            ));
        }

        if (customerRepository.count() == 0) {
            customerRepository.saveAll(List.of(
                    Customer.builder().namaCustomer("Customer One").email("customer1@cafe.com").noHp("081111111111").alamat("Denpasar").build(),
                    Customer.builder().namaCustomer("Customer Two").email("customer2@cafe.com").noHp("082222222222").alamat("Badung").build(),
                    Customer.builder().namaCustomer("Nadia Putri").email("nadia@cafe.com").noHp("083333333333").alamat("Gianyar").build()
            ));
        }

        if (cafeOrderRepository.count() == 0) {
            List<Customer> customers = customerRepository.findAll();
            List<MenuItem> menus = menuItemRepository.findAll();

            cafeOrderRepository.saveAll(List.of(
                    createOrder(customers.get(0), menus.get(0), 2, StatusOrder.PENDING, "Less sugar"),
                    createOrder(customers.get(1), menus.get(1), 1, StatusOrder.DIPROSES, "Take away"),
                    createOrder(customers.get(2), menus.get(2), 3, StatusOrder.SELESAI, "No ice"),
                    createOrder(customers.get(0), menus.get(3), 1, StatusOrder.PENDING, "Extra sauce"),
                    createOrder(customers.get(1), menus.get(4), 2, StatusOrder.DIBATALKAN, "Customer cancel")
            ));
        }
    }

    private CafeOrder createOrder(Customer customer, MenuItem menuItem, int jumlah, StatusOrder statusOrder, String catatan) {
        return CafeOrder.builder()
                .customer(customer)
                .menuItem(menuItem)
                .jumlah(jumlah)
                .totalHarga(menuItem.getHarga().multiply(BigDecimal.valueOf(jumlah)))
                .tanggalOrder(LocalDateTime.now())
                .statusOrder(statusOrder)
                .catatan(catatan)
                .build();
    }
}
