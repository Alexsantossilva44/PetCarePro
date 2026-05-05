package pt.com.petcarepro.infrastructure.security;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pt.com.petcarepro.infrastructure.persistence.jpa.UsuarioJpaRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UsuarioJpaRepository usuarioRepository;

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return usuarioRepository.findByUsernameAndAtivoTrue(username)
                .map(u -> User.builder()
                        .username(u.getUsername())
                        .password(u.getSenha())
                        .authorities(List.of(new SimpleGrantedAuthority("ROLE_" + u.getRole())))
                        .build())
                .orElseThrow(() -> new UsernameNotFoundException(
                        "Usuário não encontrado ou inativo: " + username));
    }
}
