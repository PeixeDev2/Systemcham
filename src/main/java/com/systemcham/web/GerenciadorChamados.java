package com.systemcham.web;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

@Service
public class GerenciadorChamados {

    private final ChamadoRepository repository;

    public GerenciadorChamados(ChamadoRepository repository) {
        this.repository = repository;
    }

    public List<Chamado> listarChamados() {
        return repository.findAll();
    }

    public Chamado abrirChamado(String titulo, String solicitante, String relato, String dataChamado, String urgencia) {
        Chamado novoChamado = new Chamado(0, titulo, solicitante, relato, dataChamado, urgencia);
        return repository.save(novoChamado);
    }

    public Chamado fecharChamado(int id, String resposta) {
        Optional<Chamado> optional = repository.findById(id);
        if (optional.isPresent()) {
            Chamado c = optional.get();
            c.setResposta(resposta);
            c.setStatus("FECHADO");
            return repository.save(c);
        }
        return null;
    }

    public boolean deletarChamado(int id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }
}