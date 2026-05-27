package com.example.cafeorder.order;

import com.example.cafeorder.customer.Customer;
import com.example.cafeorder.customer.CustomerRepository;
import com.example.cafeorder.menu.MenuItem;
import com.example.cafeorder.menu.MenuItemRepository;
import com.example.cafeorder.user.Role;
import com.example.cafeorder.user.User;
import com.example.cafeorder.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CafeOrderService {
    private final CafeOrderRepository cafeOrderRepository;
    private final CustomerRepository customerRepository;
    private final MenuItemRepository menuItemRepository;
    private final UserRepository userRepository;

    public CafeOrder create(CafeOrderRequest request, Authentication authentication) {
        User currentUser = getCurrentUser(authentication);

        Customer customer;
        if (currentUser.getRole() == Role.CUSTOMER) {
            customer = customerRepository.findByEmail(currentUser.getEmail())
                    .orElseGet(() -> customerRepository.save(Customer.builder()
                            .namaCustomer(currentUser.getName())
                            .email(currentUser.getEmail())
                            .noHp("Belum diisi")
                            .alamat("Belum diisi")
                            .build()));
        } else {
            if (request.getCustomerId() == null) {
                throw new RuntimeException("Customer id wajib diisi untuk ADMIN/STAFF");
            }
            customer = customerRepository.findById(request.getCustomerId())
                    .orElseThrow(() -> new RuntimeException("Customer tidak ditemukan"));
        }

        MenuItem menuItem = menuItemRepository.findById(request.getMenuItemId())
                .orElseThrow(() -> new RuntimeException("Menu item tidak ditemukan"));

        BigDecimal totalHarga = menuItem.getHarga().multiply(BigDecimal.valueOf(request.getJumlah()));

        CafeOrder order = CafeOrder.builder()
                .customer(customer)
                .menuItem(menuItem)
                .jumlah(request.getJumlah())
                .totalHarga(totalHarga)
                .tanggalOrder(LocalDateTime.now())
                .statusOrder(request.getStatusOrder() == null ? StatusOrder.PENDING : request.getStatusOrder())
                .catatan(request.getCatatan())
                .build();

        return cafeOrderRepository.save(order);
    }

    public List<CafeOrder> getAll(Authentication authentication) {
        User currentUser = getCurrentUser(authentication);
        if (currentUser.getRole() == Role.CUSTOMER) {
            return cafeOrderRepository.findByCustomer_Email(currentUser.getEmail());
        }
        return cafeOrderRepository.findAll();
    }

    public CafeOrder getById(Long id, Authentication authentication) {
        CafeOrder order = cafeOrderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order tidak ditemukan"));

        User currentUser = getCurrentUser(authentication);
        if (currentUser.getRole() == Role.CUSTOMER && !order.getCustomer().getEmail().equals(currentUser.getEmail())) {
            throw new RuntimeException("Tidak boleh melihat order customer lain");
        }

        return order;
    }

    public CafeOrder update(Long id, CafeOrderRequest request, Authentication authentication) {
        CafeOrder order = getById(id, authentication);
        User currentUser = getCurrentUser(authentication);

        if (currentUser.getRole() == Role.CUSTOMER) {
            throw new RuntimeException("CUSTOMER tidak boleh update order");
        }

        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer tidak ditemukan"));
        MenuItem menuItem = menuItemRepository.findById(request.getMenuItemId())
                .orElseThrow(() -> new RuntimeException("Menu item tidak ditemukan"));

        order.setCustomer(customer);
        order.setMenuItem(menuItem);
        order.setJumlah(request.getJumlah());
        order.setTotalHarga(menuItem.getHarga().multiply(BigDecimal.valueOf(request.getJumlah())));
        order.setStatusOrder(request.getStatusOrder() == null ? order.getStatusOrder() : request.getStatusOrder());
        order.setCatatan(request.getCatatan());

        return cafeOrderRepository.save(order);
    }

    public CafeOrder updateStatus(Long id, OrderStatusRequest request, Authentication authentication) {
        CafeOrder order = getById(id, authentication);
        User currentUser = getCurrentUser(authentication);

        if (currentUser.getRole() == Role.CUSTOMER) {
            throw new RuntimeException("CUSTOMER tidak boleh update status order");
        }

        order.setStatusOrder(request.getStatusOrder());
        return cafeOrderRepository.save(order);
    }

    public void delete(Long id, Authentication authentication) {
        CafeOrder order = getById(id, authentication);
        User currentUser = getCurrentUser(authentication);

        if (currentUser.getRole() != Role.ADMIN) {
            throw new RuntimeException("Hanya ADMIN yang boleh hapus order");
        }

        cafeOrderRepository.delete(order);
    }

    private User getCurrentUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User login tidak ditemukan"));
    }
}
