// ClienteRequest.java — REFATORADO
package pt.com.petcarepro.api.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

@Schema(description = "Dados para cadastro de novo cliente")
public record ClienteRequest(

    @Schema(description = "Primeiro nome", example = "João")
    @NotBlank(message = "Primeiro nome é obrigatório")
    @Size(min = 2, max = 100, message = "Primeiro nome deve ter entre 2 e 100 caracteres")
    String primeiroNome,

    @Schema(description = "Sobrenome", example = "Silva")
    @NotBlank(message = "Sobrenome é obrigatório")
    @Size(min = 2, max = 150, message = "Sobrenome deve ter entre 2 e 150 caracteres")
    String sobrenome,

    @Schema(description = "CPF (com ou sem formatação)", example = "123.456.789-00")
    @NotBlank(message = "CPF é obrigatório")
    @Pattern(regexp = "^[0-9]{3}\\.?[0-9]{3}\\.?[0-9]{3}\\-?[0-9]{2}$", message = "CPF inválido")
    String cpf,

    @Schema(description = "E-mail", example = "joao.silva@email.com")
    @NotBlank(message = "E-mail é obrigatório")
    @Email(message = "E-mail inválido")
    String email,

    @Schema(description = "Telefone com DDD", example = "(11) 98765-4321")
    @NotBlank(message = "Telefone é obrigatório")
    String telefone,

    @Schema(description = "Endereço do cliente")
    @Valid                          // valida os campos aninhados do EnderecoRequest
    EnderecoRequest endereco        // nullable — endereço pode ser cadastrado depois
) {}