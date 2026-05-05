//package com.find.wms.config;
//
//import com.find.wms.model.*;
//import com.find.wms.repository.*;
//import lombok.RequiredArgsConstructor;
//import org.springframework.boot.CommandLineRunner;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.stereotype.Component;
//
//import java.time.LocalDate;
//
//@Component
//@RequiredArgsConstructor
//public class DataInitializer implements CommandLineRunner {
//
//    private final UserRepository userRepository;
//    private final AdminRepository adminRepository;
//    private final ReceptionistRepository receptionistRepository;
//    private final TherapistRepository therapistRepository;
//    private final DepartmentRepository departmentRepository;
//    private final PasswordEncoder passwordEncoder;
//
//    @Override
//    public void run(String... args) {
//        // Create departments if the database is empty
//        if (departmentRepository.count() == 0) {
//            Department physicalTherapy = Department.builder()
//                    .name("Physical Therapy")
//                    .build();
//            departmentRepository.save(physicalTherapy);
//
//            Department occupationalTherapy = Department.builder()
//                    .name("Occupational Therapy")
//                    .build();
//            departmentRepository.save(occupationalTherapy);
//
//            Department speechTherapy = Department.builder()
//                    .name("Speech Therapy")
//                    .build();
//            departmentRepository.save(speechTherapy);
//
//            System.out.println("Departments created successfully!");
//        }
//
//        // Only add test users if the database is empty
//        if (userRepository.count() == 0) {
//            // Create admin user
//            User adminUser = User.builder()
//                    .username("admin")
//                    .password(passwordEncoder.encode("admin123"))
//                    .fullName("Admin User")
//                    .role(Role.ROLE_ADMIN)
//                    .build();
//            adminUser = userRepository.save(adminUser);
//
//            // Create admin entity
//            Admin admin = Admin.builder()
//                    .name("Admin User")
//                    .email("admin@example.com")
//                    .contactNumber("1234567890")
//                    .username("admin")
//                    .password(adminUser.getPassword())
//                    .gender("Male")
//                    .birthDate(LocalDate.of(1990, 1, 1))
//                    .address("123 Admin St")
//                    .city("Admin City")
//                    .state("Admin State")
//                    .country("Admin Country")
//                    .zipCode("12345")
//                    .user(adminUser)
//                    .build();
//            adminRepository.save(admin);
//
//            // Create receptionist user
//            User receptionistUser = User.builder()
//                    .username("receptionist")
//                    .password(passwordEncoder.encode("receptionist123"))
//                    .fullName("Receptionist User")
//                    .role(Role.ROLE_RECEPTIONIST)
//                    .build();
//            receptionistUser = userRepository.save(receptionistUser);
//
//            // Create receptionist entity
//            Receptionist receptionist = Receptionist.builder()
//                    .name("Receptionist User")
//                    .email("receptionist@example.com")
//                    .contactNumber("1234567891")
//                    .username("receptionist")
//                    .password(receptionistUser.getPassword())
//                    .gender("Female")
//                    .birthDate(LocalDate.of(1992, 2, 2))
//                    .address("123 Receptionist St")
//                    .city("Receptionist City")
//                    .state("Receptionist State")
//                    .country("Receptionist Country")
//                    .zipCode("12346")
//                    .user(receptionistUser)
//                    .build();
//            receptionistRepository.save(receptionist);
//
//            // Create therapist user
//            User therapistUser = User.builder()
//                    .username("therapist")
//                    .password(passwordEncoder.encode("therapist123"))
//                    .fullName("Therapist User")
//                    .role(Role.ROLE_THERPAPIST)
//                    .build();
//            therapistUser = userRepository.save(therapistUser);
//
//            // Get a department for the therapist
//            Department department = departmentRepository.findByName("Physical Therapy")
//                    .orElseThrow(() -> new RuntimeException("Department not found"));
//
//            // Create therapist entity
//            Therapist therapist = Therapist.builder()
//                    .name("Therapist User")
//                    .email("therapist@example.com")
//                    .contactNumber("1234567892")
//                    .username("therapist")
//                    .password(therapistUser.getPassword())
//                    .gender("Male")
//                    .birthDate(LocalDate.of(1988, 3, 3))
//                    .address("123 Therapist St")
//                    .city("Therapist City")
//                    .state("Therapist State")
//                    .country("Therapist Country")
//                    .zipCode("12347")
//                    .user(therapistUser)
//                    .department(department)
//                    .build();
//            therapistRepository.save(therapist);
//
//            System.out.println("Test users created successfully!");
//        }
//    }
//}
