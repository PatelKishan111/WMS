package com.find.wms.service;

import com.find.wms.model.Appointment;
import com.find.wms.model.CheckInStatus;
import com.find.wms.model.CheckInStatus.CheckInStatusType;
import com.find.wms.model.Patient;
import com.find.wms.repository.AppointmentRepository;
import com.find.wms.repository.CheckInStatusRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CheckInStatusService {

    private final CheckInStatusRepository checkInStatusRepository;
    private final AppointmentRepository appointmentRepository;

    public List<CheckInStatus> getAllCheckInStatuses() {
        return checkInStatusRepository.findAll();
    }

    public Optional<CheckInStatus> getCheckInStatusById(Long id) {
        return checkInStatusRepository.findById(id);
    }

    public Optional<CheckInStatus> getCheckInStatusByAppointmentId(Long appointmentId) {
        return checkInStatusRepository.findByAppointmentId(appointmentId);
    }

    public List<CheckInStatus> getCheckInStatusesByDate(LocalDate date) {
        return checkInStatusRepository.findByAppointment_Date(date);
    }

    public List<CheckInStatus> getTodayCheckInStatuses() {
        return getCheckInStatusesByDate(LocalDate.now());
    }

    public CheckInStatus checkInPatient(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + appointmentId));

        Optional<CheckInStatus> existingStatus = checkInStatusRepository.findByAppointmentId(appointmentId);
        
        if (existingStatus.isPresent()) {
            CheckInStatus status = existingStatus.get();
            status.setStatus(CheckInStatusType.CHECKED_IN);
            status.setCheckInTime(LocalDateTime.now());
            return checkInStatusRepository.save(status);
        } else {
            CheckInStatus newStatus = CheckInStatus.builder()
                    .appointment(appointment)
                    .patient(appointment.getPatient())
                    .status(CheckInStatusType.CHECKED_IN)
                    .checkInTime(LocalDateTime.now())
                    .build();
            return checkInStatusRepository.save(newStatus);
        }
    }

    public CheckInStatus checkOutPatient(Long appointmentId) {
        Optional<CheckInStatus> existingStatus = checkInStatusRepository.findByAppointmentId(appointmentId);
        
        if (existingStatus.isPresent()) {
            CheckInStatus status = existingStatus.get();
            status.setStatus(CheckInStatusType.CHECKED_OUT);
            status.setCheckOutTime(LocalDateTime.now());
            return checkInStatusRepository.save(status);
        } else {
            throw new RuntimeException("Patient must be checked in before checking out");
        }
    }

    public CheckInStatus markPatientAsNoShow(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + appointmentId));

        Optional<CheckInStatus> existingStatus = checkInStatusRepository.findByAppointmentId(appointmentId);
        
        if (existingStatus.isPresent()) {
            CheckInStatus status = existingStatus.get();
            status.setStatus(CheckInStatusType.NO_SHOW);
            return checkInStatusRepository.save(status);
        } else {
            CheckInStatus newStatus = CheckInStatus.builder()
                    .appointment(appointment)
                    .patient(appointment.getPatient())
                    .status(CheckInStatusType.NO_SHOW)
                    .build();
            return checkInStatusRepository.save(newStatus);
        }
    }

    public List<CheckInStatus> getCheckInStatusesByPatient(Patient patient) {
        return checkInStatusRepository.findByPatient(patient);
    }

    public void initializeCheckInStatusesForToday() {
        LocalDate today = LocalDate.now();
        List<Appointment> todayAppointments = appointmentRepository.findByDate(today);
        
        for (Appointment appointment : todayAppointments) {
            if (!checkInStatusRepository.findByAppointmentId(appointment.getId()).isPresent()) {
                CheckInStatus status = CheckInStatus.builder()
                        .appointment(appointment)
                        .patient(appointment.getPatient())
                        .status(CheckInStatusType.PENDING)
                        .build();
                checkInStatusRepository.save(status);
            }
        }
    }

    public long countTodayCheckInStatuses() {
        return checkInStatusRepository.countByAppointment_DateAndStatus(LocalDate.now(), CheckInStatusType.CHECKED_IN);
    }
}