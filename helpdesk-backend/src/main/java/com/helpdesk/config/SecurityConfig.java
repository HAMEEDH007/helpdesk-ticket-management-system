
package com.helpdesk.config;

import java.util.List;
import java.util.Collection;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                .csrf(csrf -> csrf.disable())

                .authorizeHttpRequests(auth -> auth

                        .requestMatchers(HttpMethod.GET, "/api/users/support-agents")
                        .hasRole("ADMIN")

                        // Allow CORS preflight requests
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                        // Public authentication APIs
                        .requestMatchers(
                                "/api/auth/register",
                                "/api/auth/login"
                        ).permitAll()

                        // All roles can create tickets
                        .requestMatchers(HttpMethod.POST, "/api/tickets")
                        .hasAnyRole(
                                RoleConstants.EMPLOYEE,
                                RoleConstants.SUPPORT_AGENT,
                                RoleConstants.ADMIN
                        )

                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/tickets/assigned-tickets"
                        )
                        .hasAnyRole(
                                RoleConstants.SUPPORT_AGENT,
                                RoleConstants.ADMIN
                        )

                        // All roles can access their own tickets and details
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/tickets/my-tickets",
                                "/api/tickets/my-tickets/**"
                        )
                        .hasAnyRole(
                                RoleConstants.EMPLOYEE,
                                RoleConstants.SUPPORT_AGENT,
                                RoleConstants.ADMIN
                        )

                        // Only Admins can view all tickets
                        .requestMatchers(HttpMethod.GET, "/api/tickets")
                        .hasRole(RoleConstants.ADMIN)

                        // Support Agents and Admins can access ticket detail routes
                        .requestMatchers(HttpMethod.GET, "/api/tickets/**")
                        .hasAnyRole(
                                RoleConstants.SUPPORT_AGENT,
                                RoleConstants.ADMIN
                        )

                        .requestMatchers(HttpMethod.PUT, "/api/tickets/*/assign")
                        .hasRole(RoleConstants.ADMIN)
                        // Support Agents and Admins can update tickets
                        .requestMatchers(HttpMethod.PUT, "/api/tickets/*/status")
                        .hasAnyRole(
                                RoleConstants.SUPPORT_AGENT,
                                RoleConstants.ADMIN
                        )

                        .requestMatchers(HttpMethod.PUT, "/api/tickets/**")
                        .hasAnyRole(
                                RoleConstants.SUPPORT_AGENT,
                                RoleConstants.ADMIN
                        )

                        // Only Admins can delete tickets
                        .requestMatchers(HttpMethod.DELETE, "/api/tickets/**")
                        .hasRole(RoleConstants.ADMIN)

                        // Deny unmatched requests
                        .anyRequest().denyAll()
                )

                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(jwt -> jwt
                                .jwtAuthenticationConverter(jwtAuthenticationConverter())
                        )
                );

        return http.build();
    }

    @Bean
    public JwtAuthenticationConverter jwtAuthenticationConverter() {

        JwtAuthenticationConverter converter =
                new JwtAuthenticationConverter();

        converter.setJwtGrantedAuthoritiesConverter(jwt -> {

            String role = jwt.getClaimAsString("role");

            if (role == null || role.isBlank()) {
                return List.of();
            }

            Collection<GrantedAuthority> authorities = List.of(
                    new SimpleGrantedAuthority("ROLE_" + role)
            );

            return authorities;
        });

        return converter;
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
                List.of("http://localhost:4200")
        );

        configuration.setAllowedMethods(
                List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")
        );

        configuration.setAllowedHeaders(List.of("*"));

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}
