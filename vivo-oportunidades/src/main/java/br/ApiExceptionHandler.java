package br.com.renata.vivo_oportunidades.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClientResponseException;

import java.util.Map;

@RestControllerAdvice
public class ApiExceptionHandler {

    // Python fora do ar ou timeout
    @ExceptionHandler(ResourceAccessException.class)
    public ResponseEntity<Map<String, String>> mlIndisponivel(ResourceAccessException e) {
        return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                .body(Map.of("message", "Serviço de ML indisponível"));
    }

    // Python respondeu 4xx/5xx
    @ExceptionHandler(RestClientResponseException.class)
    public ResponseEntity<Map<String, String>> erroDoMl(RestClientResponseException e) {
        HttpStatus status = e.getStatusCode().value() == 400
                ? HttpStatus.BAD_REQUEST
                : HttpStatus.BAD_GATEWAY;
        return ResponseEntity.status(status)
                .body(Map.of("message", "Erro ao consultar o serviço de ML"));
    }
}
