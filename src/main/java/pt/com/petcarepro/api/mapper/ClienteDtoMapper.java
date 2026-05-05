package pt.com.petcarepro.api.mapper;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import pt.com.petcarepro.api.dto.request.ClienteRequest;
import pt.com.petcarepro.api.dto.request.EnderecoRequest;
import pt.com.petcarepro.api.dto.response.ClienteResponse;
import pt.com.petcarepro.api.dto.response.EnderecoResponse;
import pt.com.petcarepro.domain.model.cliente.Cliente;
import pt.com.petcarepro.domain.model.vo.*;

@Component
@RequiredArgsConstructor
public class ClienteDtoMapper {

    private final PetDtoMapper petDtoMapper;

    public Cliente toDomain(ClienteRequest request) {
        return Cliente.create(
                new ClienteNome(request.primeiroNome(), request.sobrenome()),
                new CPF(request.cpf()),
                new Email(request.email()),
                new Telefone(request.telefone()),
                enderecoFromRequest(request.endereco()));
    }

    public ClienteResponse toResponse(Cliente cliente) {
        return new ClienteResponse(
                cliente.getId().valor(),
                cliente.getNome().primeiroNome(),
                cliente.getNome().sobrenome(),
                cliente.getNomeCompleto(),
                cliente.getCpf().formatado(),
                cliente.getEmail().valor(),
                cliente.getTelefone().formatado(),
                toEnderecoResponse(cliente.getEndereco()),
                cliente.isAtivo(),
                cliente.getPets().stream()
                        .map(petDtoMapper::toResumoResponse)
                        .toList(),
                cliente.getCriadoEm());
    }

    public Endereco enderecoFromRequest(EnderecoRequest request) {
        if (request == null) {
            return null;
        }
        return new Endereco(
                request.logradouro(),
                request.numero(),
                request.complemento(),
                request.bairro(),
                request.cidade(),
                request.estado(),
                request.cep());
    }

    private EnderecoResponse toEnderecoResponse(Endereco endereco) {
        if (endereco == null) {
            return null;
        }
        return new EnderecoResponse(
                endereco.logradouro(),
                endereco.numero(),
                endereco.complemento(),
                endereco.bairro(),
                endereco.cidade(),
                endereco.estado(),
                endereco.cep());
    }
}
