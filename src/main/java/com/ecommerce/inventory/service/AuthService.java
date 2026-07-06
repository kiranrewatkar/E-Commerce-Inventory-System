package com.ecommerce.inventory.service;

import com.ecommerce.inventory.dto.AuthRequest;
import com.ecommerce.inventory.dto.AuthResponse;
import com.ecommerce.inventory.dto.RegisterRequest;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse authenticate(AuthRequest request);
}
