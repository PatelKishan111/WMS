package com.find.wms.service;

import com.find.wms.model.Department;
import com.find.wms.model.Therapist;
import com.find.wms.model.Role;
import com.find.wms.model.User;
import com.find.wms.repository.DepartmentRepository;
import com.find.wms.repository.TherapistRepository;
import com.find.wms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TherapistService {

    private final TherapistRepository therapistRepository;
    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder passwordEncoder;

    public List<Therapist> getAllTherapists() {
        return therapistRepository.findAll();
    }

    public Optional<Therapist> getTherapistById(Long id) {
        return therapistRepository.findById(id);
    }

    public Optional<Therapist> getTherapistByUsername(String username) {
        return therapistRepository.findByUsername(username);
    }

    public Optional<Therapist> getTherapistByEmail(String email) {
        return therapistRepository.findByEmail(email);
    }

    @Transactional
    public Therapist createTherapist(Therapist therapist, Long departmentId) {
        // Check if username or email already exists
        if (therapistRepository.existsByUsername(therapist.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (therapistRepository.existsByEmail(therapist.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // Check if department exists
        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new RuntimeException("Department not found with id: " + departmentId));

        // Set department in therapist
        therapist.setDepartment(department);

        // Encode password
        therapist.setPassword(passwordEncoder.encode(therapist.getPassword()));

        // Create User entity for authentication
        User user = User.builder()
                .username(therapist.getUsername())
                .password(therapist.getPassword())
                .fullName(therapist.getName())
                .role(Role.ROLE_THERPAPIST)
                .build();

        // Save User entity
        user = userRepository.save(user);

        // Set User entity in Therapist
        therapist.setUser(user);

        // Save Therapist entity
        return therapistRepository.save(therapist);
    }

    @Transactional
    public Therapist updateTherapist(Long id, Therapist therapistDetails, Long departmentId) {
        // Check if department exists
        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new RuntimeException("Department not found with id: " + departmentId));

        return therapistRepository.findById(id)
                .map(therapist -> {
                    // Update fields
                    therapist.setName(therapistDetails.getName());
                    therapist.setEmail(therapistDetails.getEmail());
                    therapist.setContactNumber(therapistDetails.getContactNumber());
                    therapist.setGender(therapistDetails.getGender());
                    therapist.setBirthDate(therapistDetails.getBirthDate());
                    therapist.setAddress(therapistDetails.getAddress());
                    therapist.setCity(therapistDetails.getCity());
                    therapist.setState(therapistDetails.getState());
                    therapist.setCountry(therapistDetails.getCountry());
                    therapist.setZipCode(therapistDetails.getZipCode());
                    therapist.setDepartment(department);

                    // Update User entity
                    User user = therapist.getUser();
                    user.setFullName(therapistDetails.getName());
                    userRepository.save(user);

                    return therapistRepository.save(therapist);
                })
                .orElseThrow(() -> new RuntimeException("Therapist not found with id: " + id));
    }

    @Transactional
    public void deleteTherapist(Long id) {
        therapistRepository.findById(id)
                .ifPresent(therapist -> {
                    // Delete User entity
                    userRepository.delete(therapist.getUser());
                    // Delete Therapist entity
                    therapistRepository.delete(therapist);
                });
    }

    public long countTherapists() {
        return therapistRepository.count();
    }

    public List<Therapist> getTherapistsByDepartmentId(Long departmentId) {
        return therapistRepository.findByDepartmentId(departmentId);
    }
}
