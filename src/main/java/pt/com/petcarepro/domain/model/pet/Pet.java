// Pet.java
package pt.com.petcarepro.domain.model.pet;

import pt.com.petcarepro.domain.model.vo.*;
import lombok.Getter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Period;
import java.util.Objects;

@Getter
public class Pet {

    private final PetId id;
    private String nome;
    private Especie especie;
    private Sexo sexo;
    private LocalDate dataNascimento;
    private Peso peso;
    private String corPelagem;           // ← característica física permanente
    private final ClienteId clienteId;
    private RacaId racaId;
    private boolean ativo;
    private final LocalDateTime criadoEm;

    protected Pet(PetId id, String nome, Especie especie, Sexo sexo,
                  LocalDate dataNascimento, Peso peso, String corPelagem,
                  ClienteId clienteId, RacaId racaId) {
        this(id, nome, especie, sexo, dataNascimento, peso, corPelagem, clienteId, racaId, true, LocalDateTime.now());
    }

    protected Pet(PetId id, String nome, Especie especie, Sexo sexo,
                  LocalDate dataNascimento, Peso peso, String corPelagem,
                  ClienteId clienteId, RacaId racaId, boolean ativo, LocalDateTime criadoEm) {
        this.id = Objects.requireNonNull(id, "PetId é obrigatório");
        this.nome = validarNome(nome);
        this.especie = Objects.requireNonNull(especie, "Espécie é obrigatória");
        this.sexo = sexo != null ? sexo : Sexo.NAO_INFORMADO;
        this.dataNascimento = validarDataNascimento(dataNascimento);
        this.peso = peso;
        this.corPelagem = normalizarCorPelagem(corPelagem);
        this.clienteId = Objects.requireNonNull(clienteId, "Cliente é obrigatório");
        this.racaId = racaId;
        this.ativo = ativo;
        this.criadoEm = validarCriadoEm(criadoEm);
    }

    public static Pet create(String nome, Especie especie, Sexo sexo,
                              LocalDate dataNascimento, Peso peso, String corPelagem,
                              ClienteId clienteId, RacaId racaId) {
        return new Pet(PetId.newId(), nome, especie, sexo,
                       dataNascimento, peso, corPelagem, clienteId, racaId);
    }

    public static Pet reconstituir(PetId id, String nome, Especie especie, Sexo sexo,
                                   LocalDate dataNascimento, Peso peso, String corPelagem,
                                   ClienteId clienteId, RacaId racaId, boolean ativo, LocalDateTime criadoEm) {
        return new Pet(id, nome, especie, sexo, dataNascimento, peso, corPelagem, clienteId, racaId, ativo, criadoEm);
    }

    // Comportamentos ricos
    public void atualizarCorPelagem(String novaCorPelagem) {
        exigirPetAtivo("atualizar cor de pelagem");
        this.corPelagem = normalizarCorPelagem(novaCorPelagem);
    }

    public void atualizarNome(String novoNome) {
        exigirPetAtivo("atualizar nome");
        this.nome = validarNome(novoNome);
    }

    public void atualizarPeso(Peso novoPeso) {
        exigirPetAtivo("atualizar peso");
        this.peso = Objects.requireNonNull(novoPeso, "Peso do pet é obrigatório");
    }

    public void atualizarRaca(RacaId novaRaca) {
        exigirPetAtivo("atualizar raça");
        this.racaId = novaRaca;
    }

    public void desativar() { this.ativo = false; }
    public void reativar()  { this.ativo = true;  }

    // Comportamento calculado — evita lógica vazando pro serviço
    public int getIdadeAnos() {
        if (dataNascimento == null) return -1;
        return Period.between(dataNascimento, LocalDate.now()).getYears();
    }

    public boolean isFilhote() {
        int idadeAnos = getIdadeAnos();
        return idadeAnos >= 0 && idadeAnos < 1;
    }

    private static String validarNome(String nome) {
        if (nome == null || nome.isBlank()) {
            throw new IllegalArgumentException("Nome do pet é obrigatório");
        }
        String nomeNormalizado = nome.strip();
        if (nomeNormalizado.length() > 100) {
            throw new IllegalArgumentException("Nome do pet deve ter no máximo 100 caracteres");
        }
        return nomeNormalizado;
    }

    private static LocalDate validarDataNascimento(LocalDate dataNascimento) {
        if (dataNascimento != null && dataNascimento.isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("Data de nascimento não pode estar no futuro");
        }
        return dataNascimento;
    }

    private static String normalizarCorPelagem(String corPelagem) {
        if (corPelagem == null) {
            return null;
        }
        String valorNormalizado = corPelagem.strip();
        if (valorNormalizado.isEmpty()) {
            return null;
        }
        if (valorNormalizado.length() > 100) {
            throw new IllegalArgumentException("Cor de pelagem deve ter no máximo 100 caracteres");
        }
        return valorNormalizado;
    }

    private static LocalDateTime validarCriadoEm(LocalDateTime criadoEm) {
        if (criadoEm == null) {
            throw new IllegalArgumentException("Data de criação do pet é obrigatória");
        }
        if (criadoEm.isAfter(LocalDateTime.now())) {
            throw new IllegalArgumentException("Data de criação do pet não pode estar no futuro");
        }
        return criadoEm;
    }

    private void exigirPetAtivo(String operacao) {
        if (!ativo) {
            throw new IllegalStateException("Pet inativo não pode " + operacao);
        }
    }
}