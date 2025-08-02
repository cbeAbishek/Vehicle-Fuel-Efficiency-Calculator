package com.example.mile_vaganam.controller;

import com.example.mile_vaganam.dto.UserCredentialsDto;
import com.example.mile_vaganam.service.UserCredentialsService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@AllArgsConstructor
public class UserCredentialsController {

    private final UserCredentialsService userCredentialsService;

    // Endpoint to create a new user
    @PostMapping
    public ResponseEntity<UserCredentialsDto> createUser(@RequestBody UserCredentialsDto dto) {
        UserCredentialsDto createdUser = userCredentialsService.createUser(dto);
        return ResponseEntity.ok(createdUser);
    }

    // Endpoint to get user details by username
    @GetMapping("/{username}")
    public ResponseEntity<UserCredentialsDto> getUserByUsername(@PathVariable String username) {
        return userCredentialsService.getUserByUsername(username)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}