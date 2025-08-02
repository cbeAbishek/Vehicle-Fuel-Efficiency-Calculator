package com.example.mile_vaganam.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UserCredentialsDto {
    private String username;
    private String password;
    private String email;
}