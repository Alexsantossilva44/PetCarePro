package pt.com.petcarepro.infrastructure.persistence.jpa;

import org.springframework.data.jpa.repository.JpaRepository;
import pt.com.petcarepro.infrastructure.persistence.entity.PetJpaEntity;

import java.util.List;
import java.util.UUID;

public interface PetJpaRepository extends JpaRepository<PetJpaEntity, UUID> {

    List<PetJpaEntity> findByCliente_Id(UUID clienteId);

    List<PetJpaEntity> findByCliente_IdAndAtivoTrue(UUID clienteId);
}
