package com.find.wms.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TherapistRequest {
    private String name;
    private String email;
    private String contactNumber;
    private String username;
    private String password;
    private String gender;
    private LocalDate birthDate;
    private String address;
    private String city;
    private String state;
    private String country;
    private String zipCode;
    private Long departmentId;
}
