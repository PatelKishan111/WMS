package com.find.wms.controller;

import com.find.wms.dto.DepartmentResponse;
import com.find.wms.dto.TherapistRequest;
import com.find.wms.dto.TherapistResponse;
import com.find.wms.model.Therapist;
import com.find.wms.service.TherapistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/therapists")
@RequiredArgsConstructor
@PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST' )")
public class TherapistController {

    private final TherapistService therapistService;

    @GetMapping
    public ResponseEntity<List<TherapistResponse>> getAllTherapists() {
        List<TherapistResponse> therapists = therapistService.getAllTherapists().stream()
                .map(this::mapToTherapistResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(therapists);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TherapistResponse> getTherapistById(@PathVariable Long id) {
        return therapistService.getTherapistById(id)
                .map(this::mapToTherapistResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<TherapistResponse> createTherapist(@RequestBody TherapistRequest therapistRequest) {
        Therapist therapist = mapToTherapist(therapistRequest);
        Therapist createdTherapist = therapistService.createTherapist(therapist, therapistRequest.getDepartmentId());
        return ResponseEntity.ok(mapToTherapistResponse(createdTherapist));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TherapistResponse> updateTherapist(@PathVariable Long id, @RequestBody TherapistRequest therapistRequest) {
        Therapist therapist = mapToTherapist(therapistRequest);
        Therapist updatedTherapist = therapistService.updateTherapist(id, therapist, therapistRequest.getDepartmentId());
        return ResponseEntity.ok(mapToTherapistResponse(updatedTherapist));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTherapist(@PathVariable Long id) {
        therapistService.deleteTherapist(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/count")
    public ResponseEntity<Long> getTherapistsCount() {
        long count = therapistService.countTherapists();
        return ResponseEntity.ok(count);
    }

    @GetMapping("/department/{departmentId}")
    public ResponseEntity<List<TherapistResponse>> getTherapistsByDepartment(@PathVariable Long departmentId) {
        List<TherapistResponse> therapists = therapistService.getTherapistsByDepartmentId(departmentId).stream()
                .map(this::mapToTherapistResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(therapists);
    }

    private Therapist mapToTherapist(TherapistRequest therapistRequest) {
        return Therapist.builder()
                .name(therapistRequest.getName())
                .email(therapistRequest.getEmail())
                .contactNumber(therapistRequest.getContactNumber())
                .username(therapistRequest.getUsername())
                .password(therapistRequest.getPassword())
                .gender(therapistRequest.getGender())
                .birthDate(therapistRequest.getBirthDate())
                .address(therapistRequest.getAddress())
                .city(therapistRequest.getCity())
                .state(therapistRequest.getState())
                .country(therapistRequest.getCountry())
                .zipCode(therapistRequest.getZipCode())
                .build();
    }

    private TherapistResponse mapToTherapistResponse(Therapist therapist) {
        DepartmentResponse departmentResponse = null;
        if (therapist.getDepartment() != null) {
            departmentResponse = DepartmentResponse.builder()
                    .id(therapist.getDepartment().getId())
                    .name(therapist.getDepartment().getName())
                    .build();
        }

        return TherapistResponse.builder()
                .id(therapist.getId())
                .name(therapist.getName())
                .email(therapist.getEmail())
                .contactNumber(therapist.getContactNumber())
                .username(therapist.getUsername())
                .gender(therapist.getGender())
                .birthDate(therapist.getBirthDate())
                .address(therapist.getAddress())
                .city(therapist.getCity())
                .state(therapist.getState())
                .country(therapist.getCountry())
                .zipCode(therapist.getZipCode())
                .department(departmentResponse)
                .build();
    }
}
