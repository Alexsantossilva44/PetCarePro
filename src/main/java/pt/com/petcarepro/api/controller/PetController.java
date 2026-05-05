package pt.com.petcarepro.api.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import pt.com.petcarepro.api.dto.request.PetRequest;
import pt.com.petcarepro.api.dto.request.PetUpdateRequest;
import pt.com.petcarepro.api.dto.response.PetResponse;
import pt.com.petcarepro.api.mapper.PetDtoMapper;
import pt.com.petcarepro.application.service.PetService;
import pt.com.petcarepro.domain.model.pet.Pet;
import pt.com.petcarepro.domain.model.vo.Peso;
import pt.com.petcarepro.domain.model.vo.RacaId;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/pets")
@RequiredArgsConstructor
@Tag(name = "Pets", description = "Gerenciamento de pets")
public class PetController {

    private final PetService petService;
    private final PetDtoMapper petDtoMapper;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cadastrar novo pet")
    public PetResponse cadastrar(@Valid @RequestBody PetRequest request) {
        Pet pet = petDtoMapper.toDomain(request);
        return petDtoMapper.toResponse(petService.cadastrar(pet));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar pet por ID")
    public PetResponse buscarPorId(@PathVariable UUID id) {
        return petDtoMapper.toResponse(petService.buscarPorId(id));
    }

    @GetMapping
    @Operation(summary = "Listar todos os pets")
    public List<PetResponse> listarTodos() {
        return petService.listarTodos().stream()
                .map(petDtoMapper::toResponse)
                .toList();
    }

    @GetMapping("/cliente/{clienteId}")
    @Operation(summary = "Listar pets de um cliente")
    public List<PetResponse> listarPorCliente(@PathVariable UUID clienteId) {
        return petService.listarPorCliente(clienteId).stream()
                .map(petDtoMapper::toResponse)
                .toList();
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualizar dados do pet",
               description = "Atualiza nome, peso, cor da pelagem e raça. Dono do pet não é alterável por este endpoint.")
    public PetResponse atualizar(@PathVariable UUID id,
                                 @Valid @RequestBody PetUpdateRequest request) {
        Peso novoPeso = request.pesoKg() != null ? Peso.of(request.pesoKg()) : null;
        RacaId novaRaca = request.racaId() != null ? RacaId.of(request.racaId()) : null;
        return petDtoMapper.toResponse(
                petService.atualizar(id, request.nome(), novoPeso, request.corPelagem(), novaRaca));
    }

    @PatchMapping("/{id}/desativar")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Desativar pet")
    public void desativar(@PathVariable UUID id) {
        petService.desativar(id);
    }

    @PatchMapping("/{id}/reativar")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Reativar pet")
    public void reativar(@PathVariable UUID id) {
        petService.reativar(id);
    }
}
