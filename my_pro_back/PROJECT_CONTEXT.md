# Project Context: `fin_wms`

## 1. Project Overview

This project is a Spring Boot based backend for a therapy or wellness management system. It manages:

- authentication with JWT
- role-based access for admins, receptionists, and therapists
- department management
- therapist, receptionist, and admin profile management
- patient registration and maintenance
- appointment scheduling
- patient visit tracking through check-in and check-out status

The codebase is a backend-only application at the moment. There is no frontend source code in this repository. The backend exposes REST APIs under `/api/**` and uses MySQL as the persistent database.

## 2. Tech Stack

- Java 24
- Spring Boot 3.4.5
- Spring Web
- Spring Data JPA
- Spring Security
- JWT via `jjwt`
- MySQL
- Lombok
- Maven

## 3. High-Level Architecture

The project follows a standard layered Spring Boot structure:

- `controller`
  Exposes REST endpoints and maps request/response DTOs.
- `service`
  Contains business logic and coordinates repositories.
- `repository`
  Handles database access through Spring Data JPA.
- `model`
  Defines JPA entities and database relationships.
- `dto`
  Defines API request and response shapes.
- `config`
  Contains security configuration and startup seed data.
- `security`
  Contains JWT utilities and request filtering.

Flow of a typical request:

1. Client calls a controller endpoint.
2. Controller validates role access with `@PreAuthorize`.
3. Controller maps DTO input into entity-like objects.
4. Service performs business logic and loads related records.
5. Repository reads/writes MySQL tables.
6. Controller maps entities back to response DTOs.

## 4. Package Map

### Main application

- `src/main/java/com/find/wms/WmsApplication.java`
  Main Spring Boot entry point.

### Configuration

- `SecurityConfig`
  Configures stateless JWT security, CORS, password encoding, and authentication provider.
- `DataInitializer`
  Seeds default departments and initial users when tables are empty.

### Security

- `JwtAuthenticationFilter`
  Reads `Authorization: Bearer <token>` and populates Spring Security context.
- `JwtUtil`
  Generates and validates JWT tokens and supports in-memory logout blacklisting.

### Domain models

- `User`
  Authentication identity used by Spring Security.
- `Admin`
  Admin profile table linked to `User`.
- `Receptionist`
  Receptionist profile table linked to `User`.
- `Therapist`
  Therapist profile table linked to `User` and a `Department`.
- `Patient`
  Patient demographic and contact profile.
- `Department`
  Clinical/therapy department.
- `Appointment`
  Scheduled visit tying patient, therapist, and department.
- `CheckInStatus`
  Tracks whether the patient is pending, checked in, checked out, or marked no-show.
- `Role`
  Enum for access control.

## 5. Database Configuration

Configured in `src/main/resources/application.properties`:

- database: MySQL
- URL: `jdbc:mysql://localhost:3306/wms`
- username: `root`
- JPA mode: `spring.jpa.hibernate.ddl-auto=update`
- SQL logging: enabled

Important note:

- the project currently contains hardcoded database credentials and JWT secret in `application.properties`
- schema is not managed through versioned migrations like Flyway or Liquibase
- Hibernate updates the schema automatically at runtime

## 6. Database Tables and Relationships

The application uses JPA entities to build the schema. The effective tables are:

### `users`

Purpose:
- central authentication table

Columns:
- `id`
- `username` unique
- `password`
- `full_name`
- `role`
- `therapist_id` optional one-to-one link currently present in the `User` entity

Behavior:
- loaded by Spring Security through `UserService`
- used during login and JWT generation

### `admin`

Purpose:
- admin profile details

Columns include:
- `id`
- `name`
- `email` unique
- `contact_number`
- `username` unique
- `password`
- `gender`
- `birth_date`
- `address`
- `city`
- `state`
- `country`
- `zip_code`
- `user_id`

Relationship:
- one-to-one with `users`

### `receptionist`

Purpose:
- receptionist profile details

Columns are similar to `admin`, including `user_id`.

Relationship:
- one-to-one with `users`

### `therapist`

Purpose:
- therapist profile details and department assignment

Columns include:
- profile fields similar to admin/receptionist
- `user_id`
- `department_id`

Relationships:
- one-to-one with `users`
- many-to-one with `department`

### `patients`

Purpose:
- patient master record

Columns:
- `id`
- `name`
- `email` unique
- `contact_number`
- `gender`
- `birth_date`
- `address`
- `city`
- `state`
- `country`
- `zip_code`

### `department`

Purpose:
- department master record

Columns:
- `id`
- `name` unique

### `appointments`

Purpose:
- scheduled treatment/visit record

Columns:
- `id`
- `date`
- `time`
- `department_id`
- `patient_id`
- `therapist_id`

Relationships:
- many appointments can belong to one department
- many appointments can belong to one patient
- many appointments can belong to one therapist

### `check_in_status`

Purpose:
- tracks attendance and visit lifecycle for appointments

Columns:
- `id`
- `appointment_id`
- `patient_id`
- `check_in_time`
- `check_out_time`
- `status`

Status enum values:
- `PENDING`
- `CHECKED_IN`
- `CHECKED_OUT`
- `NO_SHOW`

Relationships:
- many-to-one with `appointments`
- many-to-one with `patients`

## 7. Entity Relationship Summary

Conceptually the domain looks like this:

- one `User` authenticates one admin, receptionist, or therapist profile
- one `Therapist` belongs to one `Department`
- one `Patient` can have many `Appointment` records
- one `Therapist` can have many `Appointment` records
- one `Department` can have many `Appointment` records
- one `Appointment` can have one check-in lifecycle record in practice, although the entity mapping is many-to-one and the uniqueness is enforced only by service logic

## 8. Roles and Access Control

The system uses Spring Security with method-level authorization.

### Public endpoints

- `/api/auth/**`
- `/api/test/all`

### Roles

- `ROLE_ADMIN`
- `ROLE_RECEPTIONIST`
- `ROLE_THERPAPIST`

Note:
- the enum and role name use `THERPAPIST` instead of `THERAPIST`
- this typo is consistently used through the code, so access checks still work, but it is important for integrations and frontend code

### Access summary

#### Admin

Can manage:
- admins
- receptionists
- therapists
- departments
- patients
- appointments
- check-in views and actions

#### Receptionist

Can manage:
- patients
- appointments
- today’s appointments
- check-in and check-out flows
- departments
- therapist listing

#### Therapist

Can access:
- patient list
- appointment list
- appointment count

In practice, therapists currently do not have a dedicated therapist-only workflow endpoint beyond shared read access.

## 9. Authentication and Security Flow

### Login flow

1. Client calls `POST /api/auth/login` with username and password.
2. `AuthenticationService` authenticates using `AuthenticationManager`.
3. User is loaded from `users`.
4. `JwtUtil` generates a token.
5. Response contains token, username, full name, and role.

### JWT behavior

- JWT is required for all protected endpoints
- token is read from `Authorization` header
- system is stateless
- logout blacklists token in memory only

Important implementation detail:

- token blacklist is not persisted, so all logged-out tokens become valid again after application restart

### Register flow

`POST /api/auth/register` creates a `User` directly with the provided role, full name, username, and password.

Important difference:

- register creates only a `users` row
- admin, receptionist, and therapist management endpoints create both `users` and their profile table rows
- because of this, a user created through `/register` may not have a matching admin/receptionist/therapist profile

## 10. Startup Seed Logic

`DataInitializer` runs on application startup:

- if there are no departments, it creates:
  - Physical Therapy
  - Occupational Therapy
  - Speech Therapy
- if there are no users, it creates:
  - admin / `admin123`
  - receptionist / `receptionist123`
  - therapist / `therapist123`

It also creates matching profile records for those seeded users.

## 11. Core Business Logic

### 11.1 Admin management

Handled by:
- `AdminController`
- `AdminService`

Logic:
- create admin profile
- create matching `User` with role `ROLE_ADMIN`
- encode password before saving
- on update, profile fields change and `User.fullName` is synchronized
- on delete, linked `User` is also deleted

### 11.2 Receptionist management

Handled by:
- `ReceptionistController`
- `ReceptionistService`

Logic is parallel to admin management:
- uniqueness checks on username and email
- password encoding
- matching `User` creation with `ROLE_RECEPTIONIST`
- delete also removes linked `User`

### 11.3 Therapist management

Handled by:
- `TherapistController`
- `TherapistService`

Logic:
- validates department existence
- creates therapist profile
- creates matching `User` with role `ROLE_THERPAPIST`
- assigns therapist to a department
- supports filtering therapists by department

Special JWT-related detail:
- `JwtUtil.generateToken` tries to include `therapist_id` claim if `User.getTherapist()` is set
- however, therapist creation does not currently set `user.setTherapist(therapist)`
- because of that, therapist ID may not actually be embedded in the JWT as intended

### 11.4 Department management

Handled by:
- `DepartmentController`
- `DepartmentService`

Logic:
- CRUD for department master data
- uniqueness check on department name

### 11.5 Patient management

Handled by:
- `PatientController`
- `PatientService`

Logic:
- CRUD for patient records
- count endpoint for dashboard-style totals

Patients are not authenticated users in the current model.

### 11.6 Appointment management

Handled by:
- `AppointmentController`
- `AppointmentService`

Logic:
- creates appointments using `departmentId`, `patientId`, and `therapistId`
- resolves those IDs into actual entities before saving
- supports update and delete
- supports lookup by:
  - patient
  - therapist
  - department
  - date
- supports appointment counts:
  - total appointments
  - today’s appointments

Business meaning:
- receptionist is the primary scheduling role
- appointment record is the center of operational workflow

### 11.7 Check-in and check-out workflow

Handled by:
- `CheckInStatusController`
- `CheckInStatusService`

Workflow:

1. Receptionist or admin fetches `/api/check-in/today`.
2. Service auto-creates `PENDING` records for today’s appointments if none exist.
3. Receptionist/admin can:
   - check in a patient
   - check out a patient
   - mark a patient as no-show

Rules implemented:
- check-in updates existing record or creates a new one
- check-out requires an existing record
- no-show updates existing record or creates a new one
- today’s list is date-driven from appointment date

This is one of the most important operational features in the system.

## 12. Controllers and API Surface

### Authentication

- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/logout`

### Admins

- `GET /api/admins`
- `GET /api/admins/{id}`
- `POST /api/admins`
- `PUT /api/admins/{id}`
- `DELETE /api/admins/{id}`

### Receptionists

- `GET /api/receptionists`
- `GET /api/receptionists/{id}`
- `POST /api/receptionists`
- `PUT /api/receptionists/{id}`
- `DELETE /api/receptionists/{id}`
- `GET /api/receptionists/count`
- `GET /api/receptionists/appointments/today`

### Therapists

- `GET /api/therapists`
- `GET /api/therapists/{id}`
- `POST /api/therapists`
- `PUT /api/therapists/{id}`
- `DELETE /api/therapists/{id}`
- `GET /api/therapists/count`
- `GET /api/therapists/department/{departmentId}`

### Departments

- `GET /api/departments`
- `GET /api/departments/{id}`
- `POST /api/departments`
- `PUT /api/departments/{id}`
- `DELETE /api/departments/{id}`

### Patients

- `GET /api/patients`
- `GET /api/patients/{id}`
- `POST /api/patients`
- `PUT /api/patients/{id}`
- `DELETE /api/patients/{id}`
- `GET /api/patients/count`

### Appointments

- `GET /api/appointments`
- `GET /api/appointments/{id}`
- `POST /api/appointments`
- `PUT /api/appointments/{id}`
- `DELETE /api/appointments/{id}`
- `GET /api/appointments/patient/{patientId}`
- `GET /api/appointments/therapist/{therapistId}`
- `GET /api/appointments/department/{departmentId}`
- `GET /api/appointments/date/{date}`
- `GET /api/appointments/count`
- `GET /api/appointments/today/count`

### Check-in

- `GET /api/check-in/today`
- `GET /api/check-in/{id}`
- `GET /api/check-in/appointment/{appointmentId}`
- `POST /api/check-in/check-in`
- `POST /api/check-in/check-out`
- `POST /api/check-in/no-show`
- `GET /api/check-in/date/{date}`

### Test endpoints

- `GET /api/test/all`
- `GET /api/test/user`
- `GET /api/test/admin`
- `GET /api/test/receptionist`
- `GET /api/test/therapist`

## 13. Repository Layer Summary

Repositories are straightforward JPA interfaces with query-derivation methods.

Notable queries:

- `TherapistRepository.findByDepartmentId`
- `AppointmentRepository.findByDateAndTherapist`
- `AppointmentRepository.findByDateAndDepartment`
- `AppointmentRepository.countByDate`
- `CheckInStatusRepository.findByAppointmentId`
- `CheckInStatusRepository.findByAppointment_Date`

One optimization already present:

- `AppointmentRepository.findByTherapist` uses `@EntityGraph` to eagerly load `patient`, `department`, and `therapist`

## 14. DTO Design

The project separates API contract objects from entities:

- `*Request` DTOs are used for incoming payloads
- `*Response` DTOs are used for outgoing payloads

This keeps raw entity structures from being returned directly and helps shape nested responses such as:

- appointment responses embedding department, patient, and therapist data
- check-in responses embedding appointment and patient data

## 15. Current Logic Gaps and Risks

These are important project context points because they affect how the system behaves today:

### Hardcoded secrets and credentials

- database username, password, and JWT secret are committed in `application.properties`
- this should be moved to environment variables or external config

### No migration tooling

- schema changes depend on Hibernate `ddl-auto=update`
- there is no controlled database migration history

### In-memory logout blacklist

- logout is not durable across server restarts
- not suitable for horizontally scaled deployments

### Role typo is permanent in code

- `ROLE_THERPAPIST` is misspelled everywhere
- fixing it later will require coordinated backend, database, and frontend changes

### Register endpoint can create incomplete user state

- `/api/auth/register` creates only `User`
- it does not create domain profile tables like `Therapist`, `Receptionist`, or `Admin`

### JWT therapist claim may not work as intended

- token generation checks `user.getTherapist()`
- therapist creation never sets that relation back onto the user before save
- therapist-specific claim usage may be unreliable

### Duplicate credential storage

- admin, receptionist, and therapist tables also store username/password in addition to `users`
- this duplicates authentication data and can drift out of sync

### Minimal validation and exception handling

- controllers and services mostly throw generic `RuntimeException`
- no centralized exception handler or structured error response exists
f
### Limited test coverage

- test suite currently contains only a Spring context load test
- no unit or integration tests cover the main business flows

## 16. How the System Works End-to-End

At a business level, the application currently supports this lifecycle:

1. Admin or seed data creates departments and staff accounts.
2. Receptionist creates patient records.
3. Receptionist schedules appointments by selecting patient, therapist, department, date, and time.
4. On the appointment day, receptionist loads today’s appointments or today’s check-in list.
5. System initializes pending attendance records for the day.
6. Patient is marked as checked in, checked out, or no-show.
7. Admin and staff can query counts and lists for operations.

## 17. Suggested Next Improvement Areas

If this project is being extended, the most valuable next steps are:

1. add database migrations with Flyway or Liquibase
2. move secrets to environment-based configuration
3. normalize authentication data so only `users` stores login credentials
4. add validation annotations and global exception handling
5. add tests for auth, appointment scheduling, and check-in workflow
6. fix or redesign therapist linkage in JWT generation
7. consider a cleaner inheritance or profile model for admin/receptionist/therapist

## 18. File Reference Guide

Core files to read first for onboarding:

- `pom.xml`
- `src/main/resources/application.properties`
- `src/main/java/com/find/wms/config/SecurityConfig.java`
- `src/main/java/com/find/wms/config/DataInitializer.java`
- `src/main/java/com/find/wms/model/*`
- `src/main/java/com/find/wms/service/*`
- `src/main/java/com/find/wms/controller/*`

## 19. Current State Summary

This repository is a working backend foundation for a clinic or therapy workflow system. Its strongest implemented logic is around:

- role-based staff management
- patient CRUD
- appointment scheduling
- daily check-in operations

Its main architectural weaknesses today are:

- duplicated auth/profile data
- missing migration strategy
- minimal validation and tests
- some incomplete linking between authenticated users and therapist profile records

Even with those gaps, the overall intent of the project is clear: it is a role-based operational system for managing therapy center staff, patients, appointments, and visit attendance.
