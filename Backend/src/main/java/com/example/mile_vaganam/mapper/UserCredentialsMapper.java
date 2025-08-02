package com.example.mile_vaganam.mapper;

import com.example.mile_vaganam.dto.UserCredentialsDto;
import com.example.mile_vaganam.schema.UserCredentials;

public class UserCredentialsMapper {
    public static UserCredentialsDto mapToDto(UserCredentials user) {
        return new UserCredentialsDto(user.getUsername(), user.getPassword(), user.getEmail());
    }

    public static UserCredentials mapToEntity(UserCredentialsDto dto) {
        UserCredentials user = new UserCredentials();
        user.setUsername(dto.getUsername());
        user.setPassword(dto.getPassword());
        user.setEmail(dto.getEmail());
        return user;
    }
}