package pt.com.petcarepro.infrastructure.persistence.adapter;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import pt.com.petcarepro.application.port.out.ClienteRepositoryPort;
import pt.com.petcarepro.domain.model.cliente.Cliente;
import pt.com.petcarepro.domain.model.vo.ClienteId;
import pt.com.petcarepro.domain.model.vo.CPF;
import pt.com.petcarepro.domain.model.vo.Email;
import pt.com.petcarepro.infrastructure.persistence.entity.ClienteJpaEntity;
import pt.com.petcarepro.infrastructure.persistence.jpa.ClienteJpaRepository;
import pt.com.petcarepro.infrastructure.persistence.mapper.ClientePersistenceMapper;

import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class ClienteRepositoryAdapter implements ClienteRepositoryPort {

    private final ClienteJpaRepository jpaRepository;
    private final ClientePersistenceMapper mapper;

    @Override
    public Cliente salvar(Cliente cliente) {
        Optional<ClienteJpaEntity> existing = jpaRepository.findByIdWithPets(cliente.getId().valor());

        ClienteJpaEntity entity;
        if (existing.isPresent()) {
            entity = existing.get();
            mapper.copyClienteScalarsFromDomain(entity, cliente);
        } else {
            entity = mapper.toJpaEntity(cliente);
        }

        return mapper.toDomain(jpaRepository.save(entity));
    }

    @Override
    public Optional<Cliente> buscarPorId(ClienteId id) {
        return jpaRepository.findByIdWithPets(id.valor())
                .map(mapper::toDomain);
    }

    @Override
    public List<Cliente> buscarTodos() {
        return jpaRepository.findAllWithPets().stream()
                .map(mapper::toDomain)
                .toList();
    }

    @Override
    public boolean existePorCpf(CPF cpf) {
        return jpaRepository.existsByCpf(cpf.valor());
    }

    @Override
    public boolean existePorEmail(Email email) {
        return jpaRepository.existsByEmail(email.valor());
    }

    @Override
    public boolean existePorCpfExcluindoId(CPF cpf, ClienteId id) {
        return jpaRepository.existsByCpfAndIdNot(cpf.valor(), id.valor());
    }

    @Override
    public boolean existePorEmailExcluindoId(Email email, ClienteId id) {
        return jpaRepository.existsByEmailAndIdNot(email.valor(), id.valor());
    }
}
