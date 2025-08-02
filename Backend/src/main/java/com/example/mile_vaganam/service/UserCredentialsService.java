package com.example.mile_vaganam.service;

import com.example.mile_vaganam.dto.UserCredentialsDto;
import java.util.Optional;

public interface UserCredentialsService {
    UserCredentialsDto createUser(UserCredentialsDto dto);

    Optional<UserCredentialsDto> getUserByUsername(String username);
}