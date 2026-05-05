package pt.com.petcarepro.infrastructure.persistence.jpa;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pt.com.petcarepro.infrastructure.persistence.entity.ClienteJpaEntity;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ClienteJpaRepository extends JpaRepository<ClienteJpaEntity, UUID> {

    boolean existsByCpf(String cpf);

    boolean existsByEmail(String email);

    @Query("SELECT COUNT(c) > 0 FROM ClienteJpaEntity c WHERE c.cpf = :cpf AND c.id <> :id")
    boolean existsByCpfAndIdNot(@Param("cpf") String cpf, @Param("id") UUID id);

    @Query("SELECT COUNT(c) > 0 FROM ClienteJpaEntity c WHERE c.email = :email AND c.id <> :id")
    boolean existsByEmailAndIdNot(@Param("email") String email, @Param("id") UUID id);

    @Query("SELECT c FROM ClienteJpaEntity c LEFT JOIN FETCH c.pets WHERE c.id = :id")
    Optional<ClienteJpaEntity> findByIdWithPets(@Param("id") UUID id);

    @Query("SELECT DISTINCT c FROM ClienteJpaEntity c LEFT JOIN FETCH c.pets")
    List<ClienteJpaEntity> findAllWithPets();
}
