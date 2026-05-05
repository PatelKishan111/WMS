package com.find.wms.controller;

import com.find.wms.dto.PatientRequest;
import com.find.wms.dto.PatientResponse;
import com.find.wms.model.Patient;
import com.find.wms.service.PatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/patients")
@RequiredArgsConstructor
public class PatientController {

    private final PatientService patientService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<List<PatientResponse>> getAllPatients() {
        List<PatientResponse> patients = patientService.getAllPatients().stream()
                .map(this::mapToPatientResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(patients);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<PatientResponse> getPatientById(@PathVariable Long id) {
        return patientService.getPatientById(id)
                .map(this::mapToPatientResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_RECEPTIONIST')")
    public ResponseEntity<PatientResponse> createPatient(@RequestBody PatientRequest patientRequest) {
        Patient patient = mapToPatient(patientRequest);
        Patient createdPatient = patientService.createPatient(patient);
        return ResponseEntity.ok(mapToPatientResponse(createdPatient));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_RECEPTIONIST')")
    public ResponseEntity<PatientResponse> updatePatient(@PathVariable Long id, @RequestBody PatientRequest patientRequest) {
        Patient patient = mapToPatient(patientRequest);
        Patient updatedPatient = patientService.updatePatient(id, patient);
        return ResponseEntity.ok(mapToPatientResponse(updatedPatient));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<Void> deletePatient(@PathVariable Long id) {
        patientService.deletePatient(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/count")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<Long> getPatientsCount() {
        long count = patientService.countPatients();
        return ResponseEntity.ok(count);
    }

    private Patient mapToPatient(PatientRequest patientRequest) {
        return Patient.builder()
                .name(patientRequest.getName())
                .email(patientRequest.getEmail())
                .contactNumber(patientRequest.getContactNumber())
                .gender(patientRequest.getGender())
                .birthDate(patientRequest.getBirthDate())
                .address(patientRequest.getAddress())
                .city(patientRequest.getCity())
                .state(patientRequest.getState())
                .country(patientRequest.getCountry())
                .zipCode(patientRequest.getZipCode())
                .build();
    }

    private PatientResponse mapToPatientResponse(Patient patient) {
        return PatientResponse.builder()
                .id(patient.getId())
                .name(patient.getName())
                .email(patient.getEmail())
                .contactNumber(patient.getContactNumber())
                .gender(patient.getGender())
                .birthDate(patient.getBirthDate())
                .address(patient.getAddress())
                .city(patient.getCity())
                .state(patient.getState())
                .country(patient.getCountry())
                .zipCode(patient.getZipCode())
                .build();
    }
}
