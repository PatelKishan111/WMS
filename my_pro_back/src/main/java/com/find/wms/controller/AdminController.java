package com.find.wms.controller;

import com.find.wms.dto.AdminRequest;
import com.find.wms.dto.AdminResponse;
import com.find.wms.model.Admin;
import com.find.wms.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admins")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public class AdminController {

    private final AdminService adminService;

    @GetMapping
    public ResponseEntity<List<AdminResponse>> getAllAdmins() {
        List<AdminResponse> admins = adminService.getAllAdmins().stream()
                .map(this::mapToAdminResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(admins);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AdminResponse> getAdminById(@PathVariable Long id) {
        return adminService.getAdminById(id)
                .map(this::mapToAdminResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<AdminResponse> createAdmin(@RequestBody AdminRequest adminRequest) {
        Admin admin = mapToAdmin(adminRequest);
        Admin createdAdmin = adminService.createAdmin(admin);
        return ResponseEntity.ok(mapToAdminResponse(createdAdmin));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AdminResponse> updateAdmin(@PathVariable Long id, @RequestBody AdminRequest adminRequest) {
        Admin admin = mapToAdmin(adminRequest);
        Admin updatedAdmin = adminService.updateAdmin(id, admin);
        return ResponseEntity.ok(mapToAdminResponse(updatedAdmin));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAdmin(@PathVariable Long id) {
        adminService.deleteAdmin(id);
        return ResponseEntity.noContent().build();
    }

    private Admin mapToAdmin(AdminRequest adminRequest) {
        return Admin.builder()
                .name(adminRequest.getName())
                .email(adminRequest.getEmail())
                .contactNumber(adminRequest.getContactNumber())
                .username(adminRequest.getUsername())
                .password(adminRequest.getPassword())
                .gender(adminRequest.getGender())
                .birthDate(adminRequest.getBirthDate())
                .address(adminRequest.getAddress())
                .city(adminRequest.getCity())
                .state(adminRequest.getState())
                .country(adminRequest.getCountry())
                .zipCode(adminRequest.getZipCode())
                .build();
    }

    private AdminResponse mapToAdminResponse(Admin admin) {
        return AdminResponse.builder()
                .id(admin.getId())
                .name(admin.getName())
                .email(admin.getEmail())
                .contactNumber(admin.getContactNumber())
                .username(admin.getUsername())
                .gender(admin.getGender())
                .birthDate(admin.getBirthDate())
                .address(admin.getAddress())
                .city(admin.getCity())
                .state(admin.getState())
                .country(admin.getCountry())
                .zipCode(admin.getZipCode())
                .build();
    }
}