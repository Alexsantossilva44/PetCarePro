package pt.com.petcarepro.api.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Token JWT de acesso")
public record TokenResponse(

    @Schema(description = "Bearer token JWT")
    String accessToken,

    @Schema(description = "Tipo do token", example = "Bearer")
    String tokenType,

    @Schema(description = "Expiração em milissegundos")
    long expiresIn
) {
    public TokenResponse(String accessToken, long expiresIn) {
        this(accessToken, "Bearer", expiresIn);
    }
}
