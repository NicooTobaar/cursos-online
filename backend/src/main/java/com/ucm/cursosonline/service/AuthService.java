package com.ucm.cursosonline.service;

import com.ucm.cursosonline.dto.in.LoginRequest;
import com.ucm.cursosonline.dto.in.RegisterRequest;
import com.ucm.cursosonline.dto.out.LoginResponse;
import com.ucm.cursosonline.dto.out.RegisterResponse;

public interface AuthService {
    RegisterResponse register(RegisterRequest request);
    LoginResponse login(LoginRequest request);
}
