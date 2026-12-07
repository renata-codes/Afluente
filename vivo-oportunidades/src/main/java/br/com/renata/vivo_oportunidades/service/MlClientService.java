package br.com.renata.vivo_oportunidades.service;

import br.com.renata.vivo_oportunidades.model.RecomendacaoRequest;
import br.com.renata.vivo_oportunidades.model.RecomendacaoResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.client.JdkClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import java.net.http.HttpClient;

@Service
public class MlClientService {

    private final RestClient restClient;

    public MlClientService(@Value("${ml.api.url}") String baseUrl) {
        // Força HTTP/1.1 para evitar o problema de upgrade h2c com uvicorn/FastAPI
        HttpClient httpClient = HttpClient.newBuilder()
                .version(HttpClient.Version.HTTP_1_1)
                .build();

        this.restClient = RestClient.builder()
                .baseUrl(baseUrl)
                .requestFactory(new JdkClientHttpRequestFactory(httpClient))
                .build();
    }

    public RecomendacaoResponse recomendar(RecomendacaoRequest request) {

        System.out.println("\n==============================");
        System.out.println("CHAMANDO API PYTHON");
        System.out.println("Evento: " + request.evento());
        System.out.println("Status: " + request.status());
        System.out.println("==============================");

        try {
            RecomendacaoResponse response = restClient.post()
                    .uri("/recomendar")
                    .contentType(MediaType.APPLICATION_JSON)
                    .accept(MediaType.APPLICATION_JSON)
                    .body(request)
                    .retrieve()
                    .body(RecomendacaoResponse.class);

            System.out.println("RESPOSTA OK:");
            System.out.println(response);

            return response;

        } catch (RestClientResponseException e) {

            System.out.println("\n==============================");
            System.out.println("ERRO DA API PYTHON");
            System.out.println("Status: " + e.getStatusCode());
            System.out.println("Body:");
            System.out.println(e.getResponseBodyAsString());
            System.out.println("==============================");

            throw e;
        }
    }
}