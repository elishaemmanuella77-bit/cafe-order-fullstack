package com.example.cafeorder.customer;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerService {
    private final CustomerRepository customerRepository;

    public Customer create(CustomerRequest request) {
        Customer customer = Customer.builder()
                .namaCustomer(request.getNamaCustomer())
                .email(request.getEmail())
                .noHp(request.getNoHp())
                .alamat(request.getAlamat())
                .build();
        return customerRepository.save(customer);
    }

    public List<Customer> getAll() {
        return customerRepository.findAll();
    }

    public Customer getById(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer tidak ditemukan"));
    }

    public Customer update(Long id, CustomerRequest request) {
        Customer customer = getById(id);
        customer.setNamaCustomer(request.getNamaCustomer());
        customer.setEmail(request.getEmail());
        customer.setNoHp(request.getNoHp());
        customer.setAlamat(request.getAlamat());
        return customerRepository.save(customer);
    }

    public void delete(Long id) {
        Customer customer = getById(id);
        customerRepository.delete(customer);
    }
}
