package com.find.wms.controller;

import com.find.wms.dto.AppointmentResponse;
import com.find.wms.dto.CheckInStatusRequest;
import com.find.wms.dto.CheckInStatusResponse;
import com.find.wms.dto.PatientResponse;
import com.find.wms.model.Appointment;
import com.find.wms.model.CheckInStatus;
import com.find.wms.model.CheckInStatus.CheckInStatusType;
import com.find.wms.model.Patient;
import com.find.wms.service.AppointmentService;
import com.find.wms.service.CheckInStatusService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/check-in")
@RequiredArgsConstructor
public class CheckInStatusController {

    private final CheckInStatusService checkInStatusService;
    private final AppointmentService appointmentService;


    @GetMapping("/today")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<List<CheckInStatusResponse>> getTodayCheckInStatuses() {
        // Initialize check-in statuses for today's appointments if they don't exist
        checkInStatusService.initializeCheckInStatusesForToday();
        
        List<CheckInStatusResponse> checkInStatuses = checkInStatusService.getTodayCheckInStatuses().stream()
                .map(this::mapToCheckInStatusResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(checkInStatuses);
    }

    @GetMapping("/today/count")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<Long> getTodayCheckInCount() {
        checkInStatusService.initializeCheckInStatusesForToday();
        long count = checkInStatusService.countTodayCheckInStatuses();
        return ResponseEntity.ok(count);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<CheckInStatusResponse> getCheckInStatusById(@PathVariable Long id) {
        return checkInStatusService.getCheckInStatusById(id)
                .map(this::mapToCheckInStatusResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/appointment/{appointmentId}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<CheckInStatusResponse> getCheckInStatusByAppointmentId(@PathVariable Long appointmentId) {
        return checkInStatusService.getCheckInStatusByAppointmentId(appointmentId)
                .map(this::mapToCheckInStatusResponse)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/check-in")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<CheckInStatusResponse> checkInPatient(@RequestBody CheckInStatusRequest request) {
        CheckInStatus checkInStatus = checkInStatusService.checkInPatient(request.getAppointmentId());
        return ResponseEntity.ok(mapToCheckInStatusResponse(checkInStatus));
    }

    @PostMapping("/check-out")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<CheckInStatusResponse> checkOutPatient(@RequestBody CheckInStatusRequest request) {
        CheckInStatus checkInStatus = checkInStatusService.checkOutPatient(request.getAppointmentId());
        return ResponseEntity.ok(mapToCheckInStatusResponse(checkInStatus));
    }

    @PostMapping("/no-show")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<CheckInStatusResponse> markPatientAsNoShow(@RequestBody CheckInStatusRequest request) {
        CheckInStatus checkInStatus = checkInStatusService.markPatientAsNoShow(request.getAppointmentId());
        return ResponseEntity.ok(mapToCheckInStatusResponse(checkInStatus));
    }

    @GetMapping("/date/{date}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_RECEPTIONIST')")
    public ResponseEntity<List<CheckInStatusResponse>> getCheckInStatusesByDate(@PathVariable LocalDate date) {
        List<CheckInStatusResponse> checkInStatuses = checkInStatusService.getCheckInStatusesByDate(date).stream()
                .map(this::mapToCheckInStatusResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(checkInStatuses);
    }

    private CheckInStatusResponse mapToCheckInStatusResponse(CheckInStatus checkInStatus) {
        return CheckInStatusResponse.builder()
                .id(checkInStatus.getId())
                .appointment(mapToAppointmentResponse(checkInStatus.getAppointment()))
                .patient(mapToPatientResponse(checkInStatus.getPatient()))
                .checkInTime(checkInStatus.getCheckInTime())
                .checkOutTime(checkInStatus.getCheckOutTime())
                .status(checkInStatus.getStatus())
                .build();
    }

    private AppointmentResponse mapToAppointmentResponse(Appointment appointment) {
        return AppointmentResponse.builder()
                .id(appointment.getId())
                .date(appointment.getDate())
                .time(appointment.getTime())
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