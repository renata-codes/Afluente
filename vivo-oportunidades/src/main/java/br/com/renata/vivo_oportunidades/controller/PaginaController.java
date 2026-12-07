package br.com.renata.vivo_oportunidades.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PaginaController {

    @GetMapping("/recomendar")
    public String recomendar() {
        return "recomendar";
    }
}