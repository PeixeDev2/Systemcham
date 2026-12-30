# 🎫 Systemcham — Sistema de Gerenciamento de Chamados (Help Desk)

Aplicação Full-Stack de controle de tickets de suporte técnico desenvolvida com **Java, Spring Boot, PostgreSQL e Docker**, com interface web em HTML5, CSS3 e JavaScript.

Este projeto marca a evolução da v1 (Console em Java puro) para a v2 (Aplicação Web com API REST e persistência real em banco de dados), criado como **projeto prático de estudo** para aprender desenvolvimento back-end na prática (com apoio de documentação e IA como guia durante o processo).

## 🚀 Funcionalidades (v2 — Web)
- **Dashboard em Tempo Real:** Cards com contadores dinâmicos de Total de chamados, Abertos, Fechados e Urgência alta (abertos).
- **Abertura de Chamados:** Modal para cadastro com título, solicitante, data, nível de urgência (`BAIXA`, `MEDIA`, `ALTA`) e relato do problema.
- **Atendimento e Histórico:** Visualização de detalhes, registro de resposta técnica e fechamento do ticket (mantendo o chamado no histórico com status `FECHADO`).
- **Busca e Filtros:** Pesquisa instantânea por ID, título ou solicitante, além de filtros combináveis por status e urgência.
- **Exclusão de Chamados:** Remoção de registros com confirmação e feedback visual por notificações (toast).
- **Persistência de Dados:** Chamados salvos de forma persistente no PostgreSQL via Spring Data JPA.

## 🛠️ Tecnologias Utilizadas
- **Back-end:** Java 17, Spring Boot (v4.1.3), Spring Data JPA, Maven, API REST
- **Banco de Dados & Infra:** PostgreSQL, Docker (Docker Compose com volume persistente)
- **Front-end:** HTML5, CSS3 (Dark Mode responsivo), JavaScript (Fetch API)

## 🔌 Endpoints da API

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/chamados` | Lista todos os chamados (abertos e fechados) |
| `POST` | `/chamados` | Cria um novo chamado |
| `PUT` | `/chamados/{id}` | Registra a resposta técnica e fecha o chamado |
| `DELETE` | `/chamados/{id}` | Remove um chamado pelo ID |

## ▶️ Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/PeixeDev2/Systemcham.git](https://github.com/PeixeDev2/Systemcham.git)
   cd Systemcham
2. Suba o banco de dados PostgreSQL com Docker:

Bash
docker compose up -d
Execute a aplicação com Maven:

Bash
./mvnw spring-boot:run
(Ou execute a classe SystemchamWebApplication.java diretamente pelo IntelliJ IDEA.)

3.Acesse no navegador:

http://localhost:8080

👨‍💻 Autor
Desenvolvido por Daniel (@PeixeDev2) como projeto contínuo de aprendizado prático em Java e desenvolvimento back-end.
