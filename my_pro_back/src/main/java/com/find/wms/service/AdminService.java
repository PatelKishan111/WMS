package com.find.wms.service;

import com.find.wms.model.Admin;
import com.find.wms.model.Role;
import com.find.wms.model.User;
import com.find.wms.repository.AdminRepository;
import com.find.wms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final AdminRepository adminRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public List<Admin> getAllAdmins() {
        return adminRepository.findAll();
    }

    public Optional<Admin> getAdminById(Long id) {
        return adminRepository.findById(id);
    }

    public Optional<Admin> getAdminByUsername(String username) {
        return adminRepository.findByUsername(username);
    }

    public Optional<Admin> getAdminByEmail(String email) {
        return adminRepository.findByEmail(email);
    }

    @Transactional
    public Admin createAdmin(Admin admin) {
        // Check if username or email already exists
        if (adminRepository.existsByUsername(admin.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (adminRepository.existsByEmail(admin.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // Encode password
        admin.setPassword(passwordEncoder.encode(admin.getPassword()));

        // Create User entity for authentication
        User user = User.builder()
                .username(admin.getUsername())
                .password(admin.getPassword())
                .fullName(admin.getName())
                .role(Role.ROLE_ADMIN)
                .build();

        // Save User entity
        user = userRepository.save(user);

        // Set User entity in Admin
        admin.setUser(user);

        // Save Admin entity
        return adminRepository.save(admin);
    }

    @Transactional
    public Admin updateAdmin(Long id, Admin adminDetails) {
        return adminRepository.findById(id)
                .map(admin -> {
                    // Update fields
                    admin.setName(adminDetails.getName());
                    admin.setEmail(adminDetails.getEmail());
                    admin.setContactNumber(adminDetails.getContactNumber());
                    admin.setGender(adminDetails.getGender());
                    admin.setBirthDate(adminDetails.getBirthDate());
                    admin.setAddress(adminDetails.getAddress());
                    admin.setCity(adminDetails.getCity());
                    admin.setState(adminDetails.getState());
                    admin.setCountry(adminDetails.getCountry());
                    admin.setZipCode(adminDetails.getZipCode());

                    // Update User entity
                    User user = admin.getUser();
                    user.setFullName(adminDetails.getName());
                    userRepository.save(user);

                    return adminRepository.save(admin);
                })
                .orElseThrow(() -> new RuntimeException("Admin not found with id: " + id));
    }

    @Transactional
    public void deleteAdmin(Long id) {
        adminRepository.findById(id)
                .ifPresent(admin -> {
                    // Delete User entity
                    userRepository.delete(admin.getUser());
                    // Delete Admin entity
                    adminRepository.delete(admin);
                });
    }
}