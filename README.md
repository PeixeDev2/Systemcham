# 🎫 Systemcham — Sistema de Gerenciamento de Chamados (Help Desk)

Sistema de controle de tickets de suporte técnico desenvolvido em **Java**, focado na aplicação prática de Programação Orientada a Objetos (POO) e separação de responsabilidades em camadas.

## 🚀 Funcionalidades (v1 - Console)
- **Abertura de Chamados:** Registro de solicitações com geração automática de protocolo (ID), solicitante, relato, data e nível de urgência.
- **Triagem Automática:** Classificação inteligente de prioridade para chamados em aberto, direcionando tickets urgentes para atendimento prioritário.
- **Encerramento por Protocolo:** Busca de chamados ativos por ID, registro da solução técnica e atualização de status.

## 🏗️ Arquitetura do Projeto
O código foi estruturado separando a interface com o usuário das regras de negócio:

- `Chamado.java` — **Modelo (Entity):** Encapsula os dados do ticket e suas regras individuais de triagem e fechamento.
- `GerenciadorChamados.java` — **Serviço (Service):** Gerencia a fila de atendimento em memória (`ArrayList`), o controle de IDs e as operações do sistema.
- `Main.java` — **Interface (Console):** Responsável apenas pelo menu interativo (`switch` / `do-while`) e leitura de entrada via `Scanner`.

## 🛠️ Tecnologias Utilizadas
- Java (JDK 17+)
- Programação Orientada a Objetos (Encapsulamento, Separação de Responsabilidades)
- Java Collections (`ArrayList`)