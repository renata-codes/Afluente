package br.com.renata.vivo_oportunidades.model;

import com.fasterxml.jackson.annotation.JsonProperty;

public record RecomendacaoResponse(
        String evento,
        String status,
        @JsonProperty("produto_recomendado") String produtoRecomendado
) {}