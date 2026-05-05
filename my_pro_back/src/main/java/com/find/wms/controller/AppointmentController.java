package com.find.wms.controller;

import com.find.wms.dto.AppointmentRequest;
import com.find.wms.dto.AppointmentResponse;
import com.find.wms.dto.DepartmentResponse;
import com.find.wms.dto.PatientResponse;
import com.find.wms.dto.TherapistResponse;
import com.find.wms.model.Appointment;
import com.find.wms.model.Department;
import com.find.wms.model.Patient;
import com.find.wms.model.Therapist;
import com.find.wms.service.AppointmentService;
import com.find.wms.service.DepartmentService;
import com.find.wms.service.PatientService;
import com.find.wms.service.TherapistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;
    private final DepartmentService departmentService;
    private final PatientService patientService;
    private final TherapistService therapistService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<List<AppointmentResponse>> getAllAppointments() {
        List<AppointmentResponse> appointments = appointmentService.getAllAppointments().stream()
                .map(this::mapToAppointmentResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<AppointmentResponse> getAppointmentById(@PathVariable Long id) {
        return appointmentService.getAppointmentById(id)
                .map(this::mapToAppointmentResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_RECEPTIONIST')")
    public ResponseEntity<AppointmentResponse> createAppointment(@RequestBody AppointmentRequest appointmentRequest) {
        Appointment appointment = new Appointment();
        appointment.setDate(appointmentRequest.getDate());
        appointment.setTime(appointmentRequest.getTime());

        Appointment createdAppointment = appointmentService.createAppointmentWithIds(
                appointmentRequest.getDepartmentId(),
                appointmentRequest.getPatientId(),
                appointmentRequest.getTherapistId(),
                appointment

        );

        return ResponseEntity.ok(mapToAppointmentResponse(createdAppointment));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_RECEPTIONIST')")
    public ResponseEntity<AppointmentResponse> updateAppointment(
            @PathVariable Long id,
            @RequestBody AppointmentRequest appointmentRequest) {

        Appointment appointment = new Appointment();
        appointment.setDate(appointmentRequest.getDate());
        appointment.setTime(appointmentRequest.getTime());

        Appointment updatedAppointment = appointmentService.updateAppointmentWithIds(
                id,
                appointmentRequest.getDepartmentId(),
                appointmentRequest.getPatientId(),
                appointmentRequest.getTherapistId(),
                appointment
        );

        return ResponseEntity.ok(mapToAppointmentResponse(updatedAppointment));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_RECEPTIONIST')")
    public ResponseEntity<Void> deleteAppointment(@PathVariable Long id) {
        appointmentService.deleteAppointment(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/patient/{patientId}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<List<AppointmentResponse>> getAppointmentsByPatient(@PathVariable Long patientId) {
        Patient patient = patientService.getPatientById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + patientId));

        List<AppointmentResponse> appointments = appointmentService.getAppointmentsByPatient(patient).stream()
                .map(this::mapToAppointmentResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/therapist/{therapistId}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<List<AppointmentResponse>> getAppointmentsByTherapist(@PathVariable Long therapistId) {
        Therapist therapist = therapistService.getTherapistById(therapistId)
                .orElseThrow(() -> new RuntimeException("Therapist not found with id: " + therapistId));

        List<AppointmentResponse> appointments = appointmentService.getAppointmentsByTherapist(therapist).stream()
                .map(this::mapToAppointmentResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/department/{departmentId}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<List<AppointmentResponse>> getAppointmentsByDepartment(@PathVariable Long departmentId) {
        Department department = departmentService.getDepartmentById(departmentId)
                .orElseThrow(() -> new RuntimeException("Department not found with id: " + departmentId));

        List<AppointmentResponse> appointments = appointmentService.getAppointmentsByDepartment(department).stream()
                .map(this::mapToAppointmentResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/date/{date}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<List<AppointmentResponse>> getAppointmentsByDate(@PathVariable LocalDate date) {
        List<AppointmentResponse> appointments = appointmentService.getAppointmentsByDate(date).stream()
                .map(this::mapToAppointmentResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/count")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<Long> getAppointmentsCount() {
        long count = appointmentService.countAppointments();
        return ResponseEntity.ok(count);
    }

    @GetMapping("/today/count")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    public ResponseEntity<Long> getTodayAppointmentsCount() {
        LocalDate today = LocalDate.now();
        long count = appointmentService.countAppointmentsByDate(today);
        return ResponseEntity.ok(count);
    }

    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST', 'ROLE_THERPAPIST')")
    private AppointmentResponse mapToAppointmentResponse(Appointment appointment) {

        System.out.println("Mapping patient: " + (appointment.getPatient() != null ? appointment.getPatient().getName() : "null"));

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
