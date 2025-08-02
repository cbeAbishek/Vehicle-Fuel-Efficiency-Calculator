package com.example.mile_vaganam.repo;

import com.example.mile_vaganam.schema.UserCredentials;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserCredentialsRepo extends JpaRepository<UserCredentials, Long> {
    Optional<UserCredentials> findByUsername(String username);
}