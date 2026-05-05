// ClienteJpaEntity.java
package pt.com.petcarepro.infrastructure.persistence.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "clientes", indexes = {
    @Index(name = "idx_cliente_cpf",   columnList = "cpf",   unique = true),
    @Index(name = "idx_cliente_email", columnList = "email", unique = true),
    @Index(name = "idx_cliente_nome",  columnList = "primeiro_nome, sobrenome")
})
@Getter
@Setter
@NoArgsConstructor
public class ClienteJpaEntity {

    @Id
    @Column(columnDefinition = "uuid", updatable = false, nullable = false)
    private UUID id;

    // ── ClienteNome (VO achatado) ──────────────────────────────────────────
    @Column(name = "primeiro_nome", nullable = false, length = 100)
    private String primeiroNome;

    @Column(name = "sobrenome", nullable = false, length = 150)
    private String sobrenome;

    // ── VOs simples ────────────────────────────────────────────────────────
    @Column(name = "cpf", nullable = false, length = 11, unique = true)
    private String cpf;                  // sempre normalizado (sem máscara)

    @Column(name = "email", nullable = false, length = 255, unique = true)
    private String email;

    @Column(name = "telefone", nullable = false, length = 11)
    private String telefone;             // sempre normalizado (só dígitos)

    // ── Endereco (VO achatado — @Embedded) ────────────────────────────────
    @Embedded
    private EnderecoEmbeddable endereco; // nullable — endereço opcional

    // ── Estado ────────────────────────────────────────────────────────────
    @Column(name = "ativo", nullable = false)
    private boolean ativo = true;

    @Column(name = "criado_em", nullable = false, updatable = false)
    private LocalDateTime criadoEm;

    // ── Relacionamento com Pet ─────────────────────────────────────────────
    @OneToMany(
        mappedBy = "cliente",
        cascade = CascadeType.ALL,       // Pet não existe sem Cliente
        orphanRemoval = true,            // remover pet do cliente = delete no banco
        fetch = FetchType.LAZY
    )
    private List<PetJpaEntity> pets = new ArrayList<>();

    // ── Helpers de relacionamento ──────────────────────────────────────────
    public void adicionarPet(PetJpaEntity pet) {
        pet.setCliente(this);
        this.pets.add(pet);
    }

    public void removerPet(PetJpaEntity pet) {
        pet.setCliente(null);
        this.pets.remove(pet);
    }
}