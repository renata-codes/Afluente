package br.com.renata.vivo_oportunidades.controller;

import br.com.renata.vivo_oportunidades.model.RecomendacaoRequest;
import br.com.renata.vivo_oportunidades.model.RecomendacaoResponse;
import br.com.renata.vivo_oportunidades.service.MlClientService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/recomendacoes")
public class RecomendacaoController {

    private final MlClientService mlClient;

    public RecomendacaoController(MlClientService mlClient) {
        this.mlClient = mlClient;
    }

    @PostMapping
    public RecomendacaoResponse recomendar(@RequestBody RecomendacaoRequest request) {
        return mlClient.recomendar(request);
    }
}