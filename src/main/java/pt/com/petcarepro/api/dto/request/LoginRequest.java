package pt.com.petcarepro.api.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "Credenciais de autenticação")
public record LoginRequest(

    @Schema(description = "Nome de usuário", example = "admin")
    @NotBlank(message = "Username é obrigatório")
    String username,

    @Schema(description = "Senha", example = "petcare123")
    @NotBlank(message = "Senha é obrigatória")
    String password
) {}
