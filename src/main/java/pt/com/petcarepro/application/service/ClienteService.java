package pt.com.petcarepro.application.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pt.com.petcarepro.application.port.out.ClienteRepositoryPort;
import pt.com.petcarepro.domain.exception.ClienteJaExisteException;
import pt.com.petcarepro.domain.exception.ClienteNotFoundException;
import pt.com.petcarepro.domain.model.cliente.Cliente;
import pt.com.petcarepro.domain.model.vo.*;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ClienteService {

    private final ClienteRepositoryPort clienteRepository;

    @Transactional
    public Cliente cadastrar(Cliente cliente) {
        if (clienteRepository.existePorCpf(cliente.getCpf())) {
            throw new ClienteJaExisteException("CPF", cliente.getCpf().valor());
        }
        if (clienteRepository.existePorEmail(cliente.getEmail())) {
            throw new ClienteJaExisteException("e-mail", cliente.getEmail().valor());
        }
        return clienteRepository.salvar(cliente);
    }

    public Cliente buscarPorId(UUID id) {
        return clienteRepository.buscarPorId(ClienteId.of(id))
                .orElseThrow(() -> new ClienteNotFoundException(id));
    }

    public List<Cliente> listarTodos() {
        return clienteRepository.buscarTodos();
    }

    @Transactional
    public Cliente atualizar(UUID id, ClienteNome novoNome, Email novoEmail,
                             Telefone novoTelefone, Endereco novoEndereco) {
        Cliente cliente = buscarPorId(id);

        if (clienteRepository.existePorEmailExcluindoId(novoEmail, ClienteId.of(id))) {
            throw new ClienteJaExisteException("e-mail", novoEmail.valor());
        }

        cliente.atualizarNome(novoNome);
        cliente.atualizarContato(novoEmail, novoTelefone);
        cliente.atualizarEndereco(novoEndereco);
        return clienteRepository.salvar(cliente);
    }

    @Transactional
    public void desativar(UUID id) {
        Cliente cliente = buscarPorId(id);
        cliente.desativar();
        clienteRepository.salvar(cliente);
    }

    @Transactional
    public void reativar(UUID id) {
        Cliente cliente = buscarPorId(id);
        cliente.reativar();
        clienteRepository.salvar(cliente);
    }
}
