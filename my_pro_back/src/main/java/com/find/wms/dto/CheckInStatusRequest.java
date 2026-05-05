package com.find.wms.dto;

import com.find.wms.model.CheckInStatus.CheckInStatusType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CheckInStatusRequest {
    private Long appointmentId;
    private CheckInStatusType status;
}