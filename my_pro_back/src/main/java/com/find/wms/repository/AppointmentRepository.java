package com.find.wms.repository;

import com.find.wms.model.Appointment;
import com.find.wms.model.Department;
import com.find.wms.model.Patient;
import com.find.wms.model.Therapist;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatient(Patient patient);
    @EntityGraph(attributePaths = {"patient", "department", "therapist"})
    List<Appointment> findByTherapist(Therapist therapist);
    List<Appointment> findByDepartment(Department department);
    List<Appointment> findByDate(LocalDate date);
    List<Appointment> findByDateAndTherapist(LocalDate date, Therapist therapist);
    List<Appointment> findByDateAndDepartment(LocalDate date, Department department);
    long countByDate(LocalDate date);


}