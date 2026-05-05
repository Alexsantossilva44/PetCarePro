package pt.com.petcarepro.infrastructure.persistence.jpa;

import org.springframework.data.jpa.repository.JpaRepository;
import pt.com.petcarepro.infrastructure.persistence.entity.UsuarioJpaEntity;

import java.util.Optional;
import java.util.UUID;

public interface UsuarioJpaRepository extends JpaRepository<UsuarioJpaEntity, UUID> {

    Optional<UsuarioJpaEntity> findByUsernameAndAtivoTrue(String username);

    boolean existsByUsername(String username);
}
