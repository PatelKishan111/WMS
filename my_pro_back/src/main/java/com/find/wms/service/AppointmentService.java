package com.find.wms.service;

import com.find.wms.model.Appointment;
import com.find.wms.model.Department;
import com.find.wms.model.Patient;
import com.find.wms.model.Therapist;
import com.find.wms.repository.AppointmentRepository;
import com.find.wms.repository.DepartmentRepository;
import com.find.wms.repository.PatientRepository;
import com.find.wms.repository.TherapistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final DepartmentRepository departmentRepository;
    private final PatientRepository patientRepository;
    private final TherapistRepository therapistRepository;

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Optional<Appointment> getAppointmentById(Long id) {
        return appointmentRepository.findById(id);
    }

    public Appointment createAppointment(Appointment appointment) {
        return appointmentRepository.save(appointment);
    }

    public Appointment createAppointmentWithIds(Long departmentId, Long patientId, Long therapistId, Appointment appointmentDetails) {
        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new RuntimeException("Department not found with id: " + departmentId));

        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + patientId));

        Therapist therapist = therapistRepository.findById(therapistId)
                .orElseThrow(() -> new RuntimeException("Therapist not found with id: " + therapistId));

        appointmentDetails.setDepartment(department);
        appointmentDetails.setPatient(patient);
        appointmentDetails.setTherapist(therapist);

        return appointmentRepository.save(appointmentDetails);
    }

    public Appointment updateAppointment(Long id, Appointment appointmentDetails) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));

        appointment.setDate(appointmentDetails.getDate());
        appointment.setTime(appointmentDetails.getTime());
        appointment.setDepartment(appointmentDetails.getDepartment());
        appointment.setPatient(appointmentDetails.getPatient());
        appointment.setTherapist(appointmentDetails.getTherapist());

        return appointmentRepository.save(appointment);
    }

    public Appointment updateAppointmentWithIds(Long id, Long departmentId, Long patientId, Long therapistId, Appointment appointmentDetails) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));

        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new RuntimeException("Department not found with id: " + departmentId));

        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + patientId));

        Therapist therapist = therapistRepository.findById(therapistId)
                .orElseThrow(() -> new RuntimeException("Therapist not found with id: " + therapistId));

        appointment.setDate(appointmentDetails.getDate());
        appointment.setTime(appointmentDetails.getTime());
        appointment.setDepartment(department);
        appointment.setPatient(patient);
        appointment.setTherapist(therapist);

        return appointmentRepository.save(appointment);
    }

    public void deleteAppointment(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
        appointmentRepository.delete(appointment);
    }

    public List<Appointment> getAppointmentsByPatient(Patient patient) {
        return appointmentRepository.findByPatient(patient);
    }

    public List<Appointment> getAppointmentsByTherapist(Therapist therapist) {
        return appointmentRepository.findByTherapist(therapist);
    }

    public List<Appointment> getAppointmentsByDepartment(Department department) {
        return appointmentRepository.findByDepartment(department);
    }

    public List<Appointment> getAppointmentsByDate(LocalDate date) {
        return appointmentRepository.findByDate(date);
    }

    public long countAppointmentsByDate(LocalDate date) {
        return appointmentRepository.countByDate(date);
    }


    public List<Appointment> getAppointmentsByDateAndTherapist(LocalDate date, Therapist therapist) {
        return appointmentRepository.findByDateAndTherapist(date, therapist);
    }

    public List<Appointment> getAppointmentsByDateAndDepartment(LocalDate date, Department department) {
        return appointmentRepository.findByDateAndDepartment(date, department);
    }

    public long countAppointments() {
        return appointmentRepository.count();
    }
}
