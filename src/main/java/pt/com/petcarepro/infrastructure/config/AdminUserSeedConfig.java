package pt.com.petcarepro.infrastructure.config;

import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import pt.com.petcarepro.infrastructure.persistence.entity.UsuarioJpaEntity;
import pt.com.petcarepro.infrastructure.persistence.jpa.UsuarioJpaRepository;

import java.time.LocalDateTime;
import java.util.UUID;

@Configuration
@ConditionalOnProperty(name = "app.seed-admin.enabled", havingValue = "true", matchIfMissing = true)
public class AdminUserSeedConfig {

    @Bean
    ApplicationRunner seedAdminUser(UsuarioJpaRepository repo, PasswordEncoder encoder) {
        return args -> {
            if (!repo.existsByUsername("admin")) {
                UsuarioJpaEntity admin = new UsuarioJpaEntity();
                admin.setId(UUID.randomUUID());
                admin.setUsername("admin");
                admin.setSenha(encoder.encode("petcare123"));
                admin.setRole("ADMIN");
                admin.setAtivo(true);
                admin.setCriadoEm(LocalDateTime.now());
                repo.save(admin);
            }
        };
    }
}
