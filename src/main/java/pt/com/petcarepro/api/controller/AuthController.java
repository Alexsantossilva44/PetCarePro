package pt.com.petcarepro.api.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pt.com.petcarepro.api.dto.request.LoginRequest;
import pt.com.petcarepro.api.dto.response.TokenResponse;
import pt.com.petcarepro.application.port.out.JwtIssuerPort;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@Tag(name = "Autenticação", description = "Login e emissão de JWT")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtIssuerPort jwtIssuerPort;
    private final UserDetailsService userDetailsService;

    @PostMapping("/login")
    @Operation(summary = "Autenticar e obter token JWT",
               description = "Retorna um Bearer token válido para uso nos demais endpoints")
    public TokenResponse login(@Valid @RequestBody LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password()));

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.username());
        String token = jwtIssuerPort.generateAccessToken(userDetails);
        return new TokenResponse(token, jwtIssuerPort.getExpirationMs());
    }
}
