package com.systemcham.web;
import jakarta.persistence.*;
@Entity
@Table(name = "chamados")
public class Chamado {

    private String solicitante;
    private String relato;
    private String dataChamado;
    private String urgencia;
    private String caminhoAnexo;
    private String resposta;
    private String status;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String titulo;

    public Chamado(){

    }


    public Chamado(int id, String titulo, String solicitante, String relato, String dataChamado, String urgencia){
        this.status="ABERTO";
        this.id=id;
        this.titulo=titulo;
        this.solicitante=solicitante;
        this.relato=relato;
        this.dataChamado=dataChamado;
        this.urgencia=urgencia;

    }
    public int getId() {
        return id;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getSolicitante() {
        return solicitante;
    }

    public String getRelato() {
        return relato;
    }

    public String getDataChamado() {
        return dataChamado;
    }

    public String getUrgencia() {
        return urgencia;
    }

    public String getCaminhoAnexo() {
        return caminhoAnexo;
    }

    public String getResposta() {
        return resposta;
    }

    public void setSolicitante(String solicitante) {
        this.solicitante = solicitante;
    }

    public void setRelato(String relato) {
        this.relato = relato;
    }

    public void setDataChamado(String dataChamado) {
        this.dataChamado = dataChamado;
    }

    public void setUrgencia(String urgencia) {
        this.urgencia = urgencia;
    }

    public void setCaminhoAnexo(String caminhoAnexo) {
        this.caminhoAnexo = caminhoAnexo;
    }

    public void setResposta(String resposta) {
        this.resposta = resposta;
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}

