package com.example.cafeorder.menu;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MenuItemService {
    private final MenuItemRepository menuItemRepository;

    public MenuItem create(MenuItemRequest request) {
        MenuItem menuItem = MenuItem.builder()
                .namaMenu(request.getNamaMenu())
                .kategoriMenu(request.getKategoriMenu())
                .harga(request.getHarga())
                .deskripsi(request.getDeskripsi())
                .statusMenu(request.getStatusMenu())
                .build();
        return menuItemRepository.save(menuItem);
    }

    public List<MenuItem> getAll() {
        return menuItemRepository.findAll();
    }

    public MenuItem getById(Long id) {
        return menuItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Menu item tidak ditemukan"));
    }

    public MenuItem update(Long id, MenuItemRequest request) {
        MenuItem menuItem = getById(id);
        menuItem.setNamaMenu(request.getNamaMenu());
        menuItem.setKategoriMenu(request.getKategoriMenu());
        menuItem.setHarga(request.getHarga());
        menuItem.setDeskripsi(request.getDeskripsi());
        menuItem.setStatusMenu(request.getStatusMenu());
        return menuItemRepository.save(menuItem);
    }

    public MenuItem updateStatus(Long id, MenuStatusRequest request) {
        MenuItem menuItem = getById(id);
        menuItem.setStatusMenu(request.getStatusMenu());
        return menuItemRepository.save(menuItem);
    }

    public void delete(Long id) {
        MenuItem menuItem = getById(id);
        menuItemRepository.delete(menuItem);
    }
}
