package com.ucm.cursosonline.service.impl;

import com.ucm.cursosonline.dto.in.LoginRequest;
import com.ucm.cursosonline.dto.in.RegisterRequest;
import com.ucm.cursosonline.dto.out.LoginResponse;
import com.ucm.cursosonline.dto.out.RegisterResponse;
import com.ucm.cursosonline.entity.Estudiante;
import com.ucm.cursosonline.entity.Role;
import com.ucm.cursosonline.entity.User;
import com.ucm.cursosonline.error.ConflictException;
import com.ucm.cursosonline.repository.EstudianteRepository;
import com.ucm.cursosonline.repository.RoleRepository;
import com.ucm.cursosonline.repository.UserRepository;
import com.ucm.cursosonline.security.JwtUtil;
import com.ucm.cursosonline.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final EstudianteRepository estudianteRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    @Override
    public RegisterResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new ConflictException("El username ya está en uso");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ConflictException("El email ya está en uso");
        }

        String rolNombre = normalizarRol(request.getRol());

        Role role = roleRepository.findByNombre(rolNombre)
                .orElseThrow(() -> new IllegalArgumentException("Rol no válido: " + request.getRol()));

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        Set<Role> roles = new HashSet<>();
        roles.add(role);
        user.setRoles(roles);

        User savedUser = userRepository.save(user);

        // Si el rol es USER, se crea automáticamente el perfil de Estudiante asociado
        if (rolNombre.equals("ROLE_USER")) {
            Estudiante estudiante = new Estudiante();
            estudiante.setNombreCompleto(request.getUsername());
            estudiante.setEmail(request.getEmail());
            estudiante.setUser(savedUser);
            estudianteRepository.save(estudiante);
        }

        return new RegisterResponse(savedUser.getUsername(), savedUser.getEmail(), rolNombre);
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        Authentication authentication;
        try {
            authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
            );
        } catch (org.springframework.security.core.AuthenticationException e) {
            throw new BadCredentialsException("Usuario o contraseña incorrectos");
        }

        List<String> roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        String token = jwtUtil.generateToken(request.getUsername(), roles);
        return new LoginResponse(token);
    }

    private String normalizarRol(String rol) {
        if (rol == null) {
            throw new IllegalArgumentException("El rol es obligatorio");
        }
        String r = rol.trim().toUpperCase();
        if (r.equals("USER") || r.equals("ROLE_USER")) {
            return "ROLE_USER";
        }
        if (r.equals("ADMIN") || r.equals("ROLE_ADMIN")) {
            return "ROLE_ADMIN";
        }
        throw new IllegalArgumentException("Rol no válido: " + rol);
    }
}
