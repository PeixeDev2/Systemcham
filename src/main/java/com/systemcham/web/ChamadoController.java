package com.systemcham.web;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/chamados")

public class ChamadoController {
    private final GerenciadorChamados gerenciador;

    public ChamadoController(GerenciadorChamados gerenciador) {
        this.gerenciador = gerenciador;
    }

    @GetMapping
    public List<Chamado> listar() {
        return this.gerenciador.listarChamados();
    }

    @PostMapping
    public Chamado criar(@RequestBody Chamado dados){
        return this.gerenciador.abrirChamado(dados.getTitulo(), dados.getSolicitante(), dados.getRelato(), dados.getDataChamado(), dados.getUrgencia());
    }

    @PutMapping("/{id}")
    public Chamado fechar(@PathVariable int id, @RequestBody Chamado dados) {
        return this.gerenciador.fecharChamado(id, dados.getResposta());
    }

    @DeleteMapping("/{id}")
    public String deletar(@PathVariable int id){
        if (this.gerenciador.deletarChamado(id)){
            return"Chamado removido com sucesso!";
        }else {
            return "Chamado não encontrado.";
        }
    }
}
