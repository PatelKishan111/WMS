package com.find.wms.dto;

import com.find.wms.model.CheckInStatus.CheckInStatusType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CheckInStatusResponse {
    private Long id;
    private AppointmentResponse appointment;
    private PatientResponse patient;
    private LocalDateTime checkInTime;
    private LocalDateTime checkOutTime;
    private CheckInStatusType status;
}