package pt.com.petcarepro.application.port.out;

import org.springframework.security.core.userdetails.UserDetails;

public interface JwtIssuerPort {

    String generateAccessToken(UserDetails userDetails);

    long getExpirationMs();
}
