package com.systemcham.web;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class GerenciadorChamados {

    private final List<Chamado> chamados = new ArrayList<>();
    private int proximoId = 1;


    public List<Chamado> listarChamados() {
        List<Chamado> abertos = new ArrayList<>();
        for (Chamado c : this.chamados) {
            if ("ABERTO".equalsIgnoreCase(c.getStatus())) {
                abertos.add(c);
            }
        }
        return chamados;
    }

    public Chamado abrirChamado(String titulo,String solicitante,String relato,String dataChamado,String urgencia){
        Chamado novoChamado = new Chamado(this.proximoId++,titulo,solicitante,relato,dataChamado,urgencia);
        this.chamados.add(novoChamado);
        return novoChamado;

    }

    public Chamado fecharChamado(int id, String resposta){
        for (Chamado c: this.chamados){
            if (c.getId() == id){
                c.setResposta(resposta);
                c.setStatus("FECHADO");
                return c;
            }
        }
        return null;
    }
    public boolean deletarChamado(int id){
        return this.chamados.removeIf(c -> c.getId() == id);

    }

}

