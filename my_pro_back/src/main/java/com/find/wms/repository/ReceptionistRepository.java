package com.find.wms.repository;

import com.find.wms.model.Receptionist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ReceptionistRepository extends JpaRepository<Receptionist, Long> {
    Optional<Receptionist> findByUsername(String username);
    Optional<Receptionist> findByEmail(String email);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
}