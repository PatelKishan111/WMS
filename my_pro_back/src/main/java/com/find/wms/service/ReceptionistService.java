package com.find.wms.service;

import com.find.wms.model.Receptionist;
import com.find.wms.model.Role;
import com.find.wms.model.User;
import com.find.wms.repository.ReceptionistRepository;
import com.find.wms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ReceptionistService {

    private final ReceptionistRepository receptionistRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public List<Receptionist> getAllReceptionists() {
        return receptionistRepository.findAll();
    }

    public Optional<Receptionist> getReceptionistById(Long id) {
        return receptionistRepository.findById(id);
    }

    public Optional<Receptionist> getReceptionistByUsername(String username) {
        return receptionistRepository.findByUsername(username);
    }

    public Optional<Receptionist> getReceptionistByEmail(String email) {
        return receptionistRepository.findByEmail(email);
    }

    @Transactional
    public Receptionist createReceptionist(Receptionist receptionist) {
        // Check if username or email already exists
        if (receptionistRepository.existsByUsername(receptionist.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (receptionistRepository.existsByEmail(receptionist.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // Encode password
        receptionist.setPassword(passwordEncoder.encode(receptionist.getPassword()));

        // Create User entity for authentication
        User user = User.builder()
                .username(receptionist.getUsername())
                .password(receptionist.getPassword())
                .fullName(receptionist.getName())
                .role(Role.ROLE_RECEPTIONIST)
                .build();

        // Save User entity
        user = userRepository.save(user);

        // Set User entity in Receptionist
        receptionist.setUser(user);

        // Save Receptionist entity
        return receptionistRepository.save(receptionist);
    }

    @Transactional
    public Receptionist updateReceptionist(Long id, Receptionist receptionistDetails) {
        return receptionistRepository.findById(id)
                .map(receptionist -> {
                    // Update fields
                    receptionist.setName(receptionistDetails.getName());
                    receptionist.setEmail(receptionistDetails.getEmail());
                    receptionist.setContactNumber(receptionistDetails.getContactNumber());
                    receptionist.setGender(receptionistDetails.getGender());
                    receptionist.setBirthDate(receptionistDetails.getBirthDate());
                    receptionist.setAddress(receptionistDetails.getAddress());
                    receptionist.setCity(receptionistDetails.getCity());
                    receptionist.setState(receptionistDetails.getState());
                    receptionist.setCountry(receptionistDetails.getCountry());
                    receptionist.setZipCode(receptionistDetails.getZipCode());

                    // Update User entity
                    User user = receptionist.getUser();
                    user.setFullName(receptionistDetails.getName());
                    userRepository.save(user);

                    return receptionistRepository.save(receptionist);
                })
                .orElseThrow(() -> new RuntimeException("Receptionist not found with id: " + id));
    }

    @Transactional
    public void deleteReceptionist(Long id) {
        receptionistRepository.findById(id)
                .ifPresent(receptionist -> {
                    // Delete User entity
                    userRepository.delete(receptionist.getUser());
                    // Delete Receptionist entity
                    receptionistRepository.delete(receptionist);
                });
    }

    public long countReceptionists() {
        return receptionistRepository.count();
    }
}
