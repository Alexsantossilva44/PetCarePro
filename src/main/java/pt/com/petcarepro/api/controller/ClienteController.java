package pt.com.petcarepro.api.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import pt.com.petcarepro.api.dto.request.ClienteRequest;
import pt.com.petcarepro.api.dto.response.ClienteResponse;
import pt.com.petcarepro.api.mapper.ClienteDtoMapper;
import pt.com.petcarepro.application.service.ClienteService;
import pt.com.petcarepro.domain.model.cliente.Cliente;
import pt.com.petcarepro.domain.model.vo.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/clientes")
@RequiredArgsConstructor
@Tag(name = "Clientes", description = "Gerenciamento de clientes")
public class ClienteController {

    private final ClienteService clienteService;
    private final ClienteDtoMapper clienteDtoMapper;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cadastrar novo cliente")
    public ClienteResponse cadastrar(@Valid @RequestBody ClienteRequest request) {
        Cliente cliente = clienteDtoMapper.toDomain(request);
        return clienteDtoMapper.toResponse(clienteService.cadastrar(cliente));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar cliente por ID")
    public ClienteResponse buscarPorId(@PathVariable UUID id) {
        return clienteDtoMapper.toResponse(clienteService.buscarPorId(id));
    }

    @GetMapping
    @Operation(summary = "Listar todos os clientes")
    public List<ClienteResponse> listarTodos() {
        return clienteService.listarTodos().stream()
                .map(clienteDtoMapper::toResponse)
                .toList();
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualizar dados do cliente")
    public ClienteResponse atualizar(@PathVariable UUID id,
                                     @Valid @RequestBody ClienteRequest request) {
        ClienteNome novoNome = new ClienteNome(request.primeiroNome(), request.sobrenome());
        Email novoEmail = new Email(request.email());
        Telefone novoTelefone = new Telefone(request.telefone());
        Endereco novoEndereco = clienteDtoMapper.enderecoFromRequest(request.endereco());

        Cliente cliente = clienteService.atualizar(id, novoNome, novoEmail, novoTelefone, novoEndereco);
        return clienteDtoMapper.toResponse(cliente);
    }

    @PatchMapping("/{id}/desativar")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Desativar cliente")
    public void desativar(@PathVariable UUID id) {
        clienteService.desativar(id);
    }

    @PatchMapping("/{id}/reativar")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Reativar cliente")
    public void reativar(@PathVariable UUID id) {
        clienteService.reativar(id);
    }
}
