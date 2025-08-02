package com.example.mile_vaganam.service;

import com.example.mile_vaganam.dto.UserCredentialsDto;
import com.example.mile_vaganam.mapper.UserCredentialsMapper;
import com.example.mile_vaganam.repo.UserCredentialsRepo;
import com.example.mile_vaganam.schema.UserCredentials;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
@AllArgsConstructor
public class UserCredentialsServiceImpl implements UserCredentialsService {
    private final UserCredentialsRepo userCredentialsRepo;
    private final BCryptPasswordEncoder passwordEncoder;

    @Override
    public UserCredentialsDto createUser(UserCredentialsDto dto) {
        // Hash the password before saving
        UserCredentials user = UserCredentialsMapper.mapToEntity(dto);
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        UserCredentials savedUser = userCredentialsRepo.save(user);
        return UserCredentialsMapper.mapToDto(savedUser);
    }

    @Override
    public Optional<UserCredentialsDto> getUserByUsername(String username) {
        return userCredentialsRepo.findByUsername(username)
                .map(UserCredentialsMapper::mapToDto);
    }
}