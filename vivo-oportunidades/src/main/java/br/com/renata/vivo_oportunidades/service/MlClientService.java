package br.com.renata.vivo_oportunidades.service;

import br.com.renata.vivo_oportunidades.model.RecomendacaoRequest;
import br.com.renata.vivo_oportunidades.model.RecomendacaoResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.server.ResponseStatusException;

@Service
public class MlClientService {

    private final RestClient restClient;

    public MlClientService(@Value("${ml.api.url}") String baseUrl) {
        this.restClient = RestClient.builder()
                .baseUrl(baseUrl)
                .build();
    }

    public RecomendacaoResponse recomendar(RecomendacaoRequest request) {
        try {
            return restClient.post()
                    .uri("/recomendar")
                    .body(request)
                    .retrieve()
                    .body(RecomendacaoResponse.class);
        } catch (RestClientResponseException e) {
            if (e.getStatusCode().is4xxClientError()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Evento ou status desconhecido");
            }
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY, "Falha no serviço de ML");
        }
    }
}