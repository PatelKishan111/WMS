package com.find.wms.service;

import com.find.wms.dto.AuthenticationRequest;
import com.find.wms.dto.AuthenticationResponse;
import com.find.wms.model.Role;
import com.find.wms.model.User;
import com.find.wms.repository.UserRepository;
import com.find.wms.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        // Authenticate the user
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        // If authentication is successful, generate a token
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow();

        String token = jwtUtil.generateToken(user);

        return AuthenticationResponse.builder()
                .token(token)
                .username(user.getUsername())
                .fullName(user.getFullName())
                .role(user.getRole())
                .build();
    }

    public AuthenticationResponse register(String username, String password, String fullName, Role role) {
        // Check if user already exists
        if (userRepository.existsByUsername(username)) {
            throw new RuntimeException("Username already exists");
        }

        // Create new user
        User user = User.builder()
                .username(username)
                .password(passwordEncoder.encode(password))
                .fullName(fullName)
                .role(role)
                .build();

        // Save user to database
        userRepository.save(user);

        // Generate token
        String token = jwtUtil.generateToken(user);

        return AuthenticationResponse.builder()
                .token(token)
                .username(user.getUsername())
                .fullName(user.getFullName())
                .role(user.getRole())
                .build();
    }

    /**
     * Invalidates a JWT token by adding it to the blacklist
     * @param token the token to invalidate
     */
    public void logout(String token) {
        if (token != null && !token.isEmpty()) {
            jwtUtil.blacklistToken(token);
        }
    }
}
