# 🎫 Systemcham — Sistema de Gerenciamento de Chamados (Help Desk)

Aplicação **Full-Stack** de controle de tickets de suporte técnico desenvolvida com **Java**, **Spring Boot** e interface web moderna em **HTML5, CSS3 e JavaScript**.

Este projeto marca a evolução da **v1 (Console em Java puro)** para a **v2 (Aplicação Web com API REST)**, mantendo o foco em boas práticas de arquitetura em camadas e aprendizado prático.

---

## 🚀 Funcionalidades (v2 — Web)

- **Dashboard em Tempo Real:** Cards com contadores dinâmicos de *Total de chamados*, *Abertos*, *Fechados* e *Urgência alta (abertos)*.
- **Abertura de Chamados:** Modal para cadastro com título, solicitante, data, nível de urgência (`BAIXA`, `MEDIA`, `ALTA`) e relato do problema.
- **Atendimento e Histórico:** Visualização de detalhes, registro de resposta técnica e fechamento do ticket (mantendo o chamado no histórico com status `FECHADO`).
- **Busca e Filtros:** Pesquisa instantânea por ID, título ou solicitante, além de filtros combináveis por status e urgência.
- **Exclusão de Chamados:** Remoção de registros com confirmação e feedback visual por notificações (*toast*).

---

## 🛠️ Tecnologias Utilizadas

- **Back-end:** Java 17, Spring Boot (v4.1.3), Maven, API REST
- **Front-end:** HTML5, CSS3 (Dark Mode responsivo), JavaScript (Fetch API)
- **Armazenamento atual:** Em memória (`ArrayList`)

---

## 🔌 Endpoints da API

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/chamados` | Lista todos os chamados (abertos e fechados) |
| `POST` | `/chamados` | Cria um novo chamado |
| `PUT` | `/chamados/{id}` | Registra a resposta técnica e fecha o chamado |
| `DELETE` | `/chamados/{id}` | Remove um chamado pelo ID |

---

## ▶️ Como Executar Localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/PeixeDev2/Systemcham.git](https://github.com/PeixeDev2/Systemcham.git)
   cd Systemcham

  2. Execute a aplicação com Maven:

Bash
./mvnw spring-boot:run
(Ou execute a classe SystemchamWebApplication.java diretamente pelo IntelliJ IDEA.)

3. Acesse no navegador:

http://localhost:8080

👨‍💻 Autor

Desenvolvido por Daniel (@PeixeDev2).
