// ClienteResponse.java — REFATORADO
package pt.com.petcarepro.api.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Schema(description = "Dados do cliente retornados pela API")
public record ClienteResponse(
    UUID id,
    String primeiroNome,
    String sobrenome,
    String nomeCompleto,        // derivado do VO ClienteNome.nomeCompleto()
    String cpf,                 // retorna formatado via CPF.formatado()
    String email,
    String telefone,            // retorna formatado via Telefone.formatado()
    EnderecoResponse endereco,
    boolean ativo,
    List<PetResumoResponse> pets,
    LocalDateTime criadoEm
) {}