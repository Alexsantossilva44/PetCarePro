package pt.com.petcarepro.infrastructure.persistence.mapper;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import pt.com.petcarepro.domain.model.cliente.Cliente;
import pt.com.petcarepro.domain.model.vo.*;
import pt.com.petcarepro.infrastructure.persistence.entity.ClienteJpaEntity;
import pt.com.petcarepro.infrastructure.persistence.entity.EnderecoEmbeddable;

@Component
@RequiredArgsConstructor
public class ClientePersistenceMapper {

    private final PetPersistenceMapper petPersistenceMapper;

    public Cliente toDomain(ClienteJpaEntity entity) {
        var pets = entity.getPets().stream()
                .map(petPersistenceMapper::toDomain)
                .toList();

        return Cliente.reconstituir(
                ClienteId.of(entity.getId()),
                toNome(entity.getPrimeiroNome(), entity.getSobrenome()),
                new CPF(entity.getCpf()),
                new Email(entity.getEmail()),
                new Telefone(entity.getTelefone()),
                toEndereco(entity.getEndereco()),
                pets,
                entity.isAtivo(),
                entity.getCriadoEm());
    }

    public ClienteJpaEntity toJpaEntity(Cliente cliente) {
        var entity = new ClienteJpaEntity();
        return preencherJpaEntity(entity, cliente);
    }

    public ClienteJpaEntity toJpaEntity(Cliente cliente, ClienteJpaEntity entityExistente) {
        return preencherJpaEntity(entityExistente, cliente);
    }

    /**
     * Atualiza apenas campos escalares do cliente (incl. endereço), sem sincronizar a coleção de pets.
     * Usado pelo adaptador na persistência de alterações quando os pets são geridos por {@code PetRepositoryAdapter}.
     */
    public void copyClienteScalarsFromDomain(ClienteJpaEntity entity, Cliente cliente) {
        entity.setPrimeiroNome(cliente.getNome().primeiroNome());
        entity.setSobrenome(cliente.getNome().sobrenome());
        entity.setCpf(cliente.getCpf().valor());
        entity.setEmail(cliente.getEmail().valor());
        entity.setTelefone(cliente.getTelefone().numero());
        entity.setEndereco(toEnderecoEmbeddable(cliente.getEndereco()));
        entity.setAtivo(cliente.isAtivo());
    }

    private ClienteJpaEntity preencherJpaEntity(ClienteJpaEntity entity, Cliente cliente) {
        entity.setId(cliente.getId().valor());
        entity.setPrimeiroNome(cliente.getNome().primeiroNome());
        entity.setSobrenome(cliente.getNome().sobrenome());
        entity.setCpf(cliente.getCpf().valor());
        entity.setEmail(cliente.getEmail().valor());
        entity.setTelefone(cliente.getTelefone().numero());
        entity.setEndereco(toEnderecoEmbeddable(cliente.getEndereco()));
        entity.setAtivo(cliente.isAtivo());
        entity.setCriadoEm(cliente.getCriadoEm());

        entity.getPets().clear();
        cliente.getPets().stream()
                .map(petPersistenceMapper::toJpaEntity)
                .forEach(entity::adicionarPet);

        return entity;
    }

    private ClienteNome toNome(String primeiroNome, String sobrenome) {
        return new ClienteNome(primeiroNome, sobrenome);
    }

    private Endereco toEndereco(EnderecoEmbeddable embeddable) {
        if (embeddable == null || embeddable.getLogradouro() == null) {
            return null;
        }
        return new Endereco(
                embeddable.getLogradouro(),
                embeddable.getNumero(),
                embeddable.getComplemento(),
                embeddable.getBairro(),
                embeddable.getCidade(),
                embeddable.getEstado(),
                embeddable.getCep());
    }

    private EnderecoEmbeddable toEnderecoEmbeddable(Endereco endereco) {
        if (endereco == null) {
            return null;
        }
        return new EnderecoEmbeddable(
                endereco.logradouro(),
                endereco.numero(),
                endereco.complemento(),
                endereco.bairro(),
                endereco.cidade(),
                endereco.estado(),
                endereco.cep());
    }
}
