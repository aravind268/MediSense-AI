package com.medisense.ai.security;

import com.medisense.ai.entity.User;
import com.medisense.ai.repository.UserRepository;

import io.jsonwebtoken.JwtException;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.Locale;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserRepository userRepository) {
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getRequestURI();
        String authorizationHeader = request.getHeader("Authorization");

        if (authorizationHeader == null
                || !authorizationHeader.startsWith("Bearer ")) {
            System.out.println("[JWT] " + path + " -> Authorization header missing");
            filterChain.doFilter(request, response);
            return;
        }

        String token = authorizationHeader.substring(7).trim();

        if (token.isEmpty()) {
            System.out.println("[JWT] " + path + " -> Empty token");
            filterChain.doFilter(request, response);
            return;
        }

        try {
            String email = jwtService.extractEmail(token)
                    .toLowerCase(Locale.ROOT);

            User user = userRepository.findByEmail(email).orElse(null);

            if (user == null) {
                System.out.println("[JWT] " + path + " -> User not found");
            } else if (!Boolean.TRUE.equals(user.getEnabled())) {
                System.out.println("[JWT] " + path + " -> User disabled");
            } else if (!jwtService.isTokenValid(token, user.getEmail())) {
                System.out.println("[JWT] " + path + " -> Token validation failed");
            } else {
                var authorities = List.of(
                        new SimpleGrantedAuthority("ROLE_" + user.getRole())
                );

                var authentication =
                        new UsernamePasswordAuthenticationToken(
                                user.getEmail(),
                                null,
                                authorities
                        );

                authentication.setDetails(
                        new WebAuthenticationDetailsSource()
                                .buildDetails(request)
                );

                SecurityContextHolder.getContext()
                        .setAuthentication(authentication);

                System.out.println("[JWT] " + path + " -> Authentication successful");
            }

        } catch (JwtException | IllegalArgumentException exception) {
            SecurityContextHolder.clearContext();
            System.out.println("[JWT] " + path + " -> JWT error: "
                    + exception.getClass().getSimpleName());
        }

        filterChain.doFilter(request, response);
    }
}
