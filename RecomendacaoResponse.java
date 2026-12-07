package br.com.renata.vivo_oportunidades.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public record RecomendacaoResponse(
        String evento,
        String status,
        @JsonProperty("produto_recomendado") String produtoRecomendado,
        Double confianca,
        List<Alternativa> alternativas,
        String explicacao,
        @JsonProperty("origem_explicacao") String origemExplicacao,
        String modelo,
        String origem
) {
    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Alternativa(String produto, Double probabilidade) {}
}
