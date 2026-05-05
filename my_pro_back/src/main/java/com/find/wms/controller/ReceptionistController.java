package com.find.wms.controller;

import com.find.wms.dto.AppointmentResponse;
import com.find.wms.dto.DepartmentResponse;
import com.find.wms.dto.PatientResponse;
import com.find.wms.dto.ReceptionistRequest;
import com.find.wms.dto.ReceptionistResponse;
import com.find.wms.dto.TherapistResponse;
import com.find.wms.model.Appointment;
import com.find.wms.model.Department;
import com.find.wms.model.Patient;
import com.find.wms.model.Receptionist;
import com.find.wms.model.Therapist;
import com.find.wms.service.AppointmentService;
import com.find.wms.service.ReceptionistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/receptionists")
@RequiredArgsConstructor
public class ReceptionistController {

    private final ReceptionistService receptionistService;
    private final AppointmentService appointmentService;

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<List<ReceptionistResponse>> getAllReceptionists() {
        List<ReceptionistResponse> receptionists = receptionistService.getAllReceptionists().stream()
                .map(this::mapToReceptionistResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(receptionists);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ReceptionistResponse> getReceptionistById(@PathVariable Long id) {
        return receptionistService.getReceptionistById(id)
                .map(this::mapToReceptionistResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ReceptionistResponse> createReceptionist(@RequestBody ReceptionistRequest receptionistRequest) {
        Receptionist receptionist = mapToReceptionist(receptionistRequest);
        Receptionist createdReceptionist = receptionistService.createReceptionist(receptionist);
        return ResponseEntity.ok(mapToReceptionistResponse(createdReceptionist));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ReceptionistResponse> updateReceptionist(@PathVariable Long id, @RequestBody ReceptionistRequest receptionistRequest) {
        Receptionist receptionist = mapToReceptionist(receptionistRequest);
        Receptionist updatedReceptionist = receptionistService.updateReceptionist(id, receptionist);
        return ResponseEntity.ok(mapToReceptionistResponse(updatedReceptionist));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<Void> deleteReceptionist(@PathVariable Long id) {
        receptionistService.deleteReceptionist(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/count")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<Long> getReceptionistsCount() {
        long count = receptionistService.countReceptionists();
        return ResponseEntity.ok(count);
    }

    private Receptionist mapToReceptionist(ReceptionistRequest receptionistRequest) {
        return Receptionist.builder()
                .name(receptionistRequest.getName())
                .email(receptionistRequest.getEmail())
                .contactNumber(receptionistRequest.getContactNumber())
                .username(receptionistRequest.getUsername())
                .password(receptionistRequest.getPassword())
                .gender(receptionistRequest.getGender())
                .birthDate(receptionistRequest.getBirthDate())
                .address(receptionistRequest.getAddress())
                .city(receptionistRequest.getCity())
                .state(receptionistRequest.getState())
                .country(receptionistRequest.getCountry())
                .zipCode(receptionistRequest.getZipCode())
                .build();
    }

    private ReceptionistResponse mapToReceptionistResponse(Receptionist receptionist) {
        return ReceptionistResponse.builder()
                .id(receptionist.getId())
                .name(receptionist.getName())
                .email(receptionist.getEmail())
                .contactNumber(receptionist.getContactNumber())
                .username(receptionist.getUsername())
                .gender(receptionist.getGender())
                .birthDate(receptionist.getBirthDate())
                .address(receptionist.getAddress())
                .city(receptionist.getCity())
                .state(receptionist.getState())
                .country(receptionist.getCountry())
                .zipCode(receptionist.getZipCode())
                .build();
    }

    @GetMapping("/appointments/today")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<List<AppointmentResponse>> getTodayAppointments() {
        LocalDate today = LocalDate.now();
        List<AppointmentResponse> appointments = appointmentService.getAppointmentsByDate(today).stream()
                .map(this::mapToAppointmentResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(appointments);
    }

    private AppointmentResponse mapToAppointmentResponse(Appointment appointment) {
        return AppointmentResponse.builder()
                .id(appointment.getId())
                .date(appointment.getDate())
                .time(appointment.getTime())
                .department(mapToDepartmentResponse(appointment.getDepartment()))
                .patient(mapToPatientResponse(appointment.getPatient()))
                .therapist(mapToTherapistResponse(appointment.getTherapist()))
                .build();
    }

    private DepartmentResponse mapToDepartmentResponse(Department department) {
        return DepartmentResponse.builder()
                .id(department.getId())
                .name(department.getName())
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

    private TherapistResponse mapToTherapistResponse(Therapist therapist) {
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
                .build();
    }
}
