package com.find.wms.try_error;

import com.find.wms.dto.AppointmentResponse;
import com.find.wms.dto.CheckInStatusResponse;
import com.find.wms.dto.PatientResponse;
import com.find.wms.model.Appointment;
import com.find.wms.model.CheckInStatus;
import com.find.wms.model.Patient;
import com.find.wms.service.AppointmentService;
import com.find.wms.service.CheckInStatusService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@AllArgsConstructor
@RequestMapping("/api/auth")
public class count_in {

    private final AppointmentService appointmentService;


    @GetMapping("/count/try")
    public ResponseEntity<Long> getTodayAppointmentsCount() {
        LocalDate today = LocalDate.now();
        long count = appointmentService.countAppointmentsByDate(today);
        return ResponseEntity.ok(count);
    }
}
