package com.find.wms.repository;

import com.find.wms.model.Appointment;
import com.find.wms.model.CheckInStatus;
import com.find.wms.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface CheckInStatusRepository extends JpaRepository<CheckInStatus, Long> {
    List<CheckInStatus> findByAppointment(Appointment appointment);
    List<CheckInStatus> findByPatient(Patient patient);
    Optional<CheckInStatus> findByAppointmentId(Long appointmentId);
    List<CheckInStatus> findByAppointment_Date(LocalDate date);
    long countByAppointment_Date(LocalDate date);
    long countByAppointment_DateAndStatus(LocalDate date, CheckInStatus.CheckInStatusType status);
}