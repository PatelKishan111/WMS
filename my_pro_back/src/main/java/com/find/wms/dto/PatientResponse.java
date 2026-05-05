package com.find.wms.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PatientResponse {
    private Long id;
    private String name;
    private String email;
    private String contactNumber;
    private String gender;
    private LocalDate birthDate;
    private String address;
    private String city;
    private String state;
    private String country;
    private String zipCode;
}