package pt.com.petcarepro.application.port.out;

import pt.com.petcarepro.domain.model.cliente.Cliente;
import pt.com.petcarepro.domain.model.vo.ClienteId;
import pt.com.petcarepro.domain.model.vo.CPF;
import pt.com.petcarepro.domain.model.vo.Email;

import java.util.List;
import java.util.Optional;

public interface ClienteRepositoryPort {

    Cliente salvar(Cliente cliente);

    Optional<Cliente> buscarPorId(ClienteId id);

    List<Cliente> buscarTodos();

    boolean existePorCpf(CPF cpf);

    boolean existePorEmail(Email email);

    boolean existePorCpfExcluindoId(CPF cpf, ClienteId id);

    boolean existePorEmailExcluindoId(Email email, ClienteId id);
}
