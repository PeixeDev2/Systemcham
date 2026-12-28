const API_URL = "/chamados";

let chamados = [];
let chamadoSelecionadoId = null;

// Elementos da interface
const tabelaChamados = document.getElementById("tabelaChamados");
const emptyState = document.getElementById("emptyState");
const inputBusca = document.getElementById("inputBusca");
const filtroStatus = document.getElementById("filtroStatus");
const filtroUrgencia = document.getElementById("filtroUrgencia");

const statTotal = document.getElementById("statTotal");
const statAbertos = document.getElementById("statAbertos");
const statFechados = document.getElementById("statFechados");
const statAlta = document.getElementById("statAlta");

const formNovoChamado = document.getElementById("formNovoChamado");
const formFecharChamado = document.getElementById("formFecharChamado");
const dataChamadoInput = document.getElementById("dataChamado");

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
    definirDataHoje();
    carregarChamados();

    document.getElementById("btnAtualizar").addEventListener("click", carregarChamados);
    document.getElementById("btnNovoChamado").addEventListener("click", abrirModalNovo);
    document.getElementById("btnNovoEmpty").addEventListener("click", abrirModalNovo);

    inputBusca.addEventListener("input", renderizarTabela);
    filtroStatus.addEventListener("change", renderizarTabela);
    filtroUrgencia.addEventListener("change", renderizarTabela);

    formNovoChamado.addEventListener("submit", criarChamado);
    formFecharChamado.addEventListener("submit", fecharChamado);

    document.querySelectorAll("[data-close]").forEach((btn) => {
        btn.addEventListener("click", () => fecharModal(btn.dataset.close));
    });

    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) overlay.classList.add("hidden");
        });
    });
});

function definirDataHoje() {
    const hoje = new Date().toISOString().split("T")[0];
    dataChamadoInput.value = hoje;
}

function abrirModal(id) {
    document.getElementById(id).classList.remove("hidden");
}

function fecharModal(id) {
    document.getElementById(id).classList.add("hidden");
}

function abrirModalNovo() {
    formNovoChamado.reset();
    definirDataHoje();
    abrirModal("modalNovo");
}

function mostrarToast(mensagem, tipo = "success") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast toast-${tipo}`;
    toast.textContent = mensagem;
    container.appendChild(toast);

    setTimeout(() => toast.remove(), 3500);
}

// 1. GET /chamados
async function carregarChamados() {
    try {
        const resp = await fetch(API_URL);
        if (!resp.ok) throw new Error(`Erro HTTP ${resp.status}`);
        chamados = await resp.json();
        atualizarEstatisticas();
        renderizarTabela();
    } catch (err) {
        mostrarToast(`Erro ao carregar chamados: ${err.message}`, "error");
    }
}

// 2. POST /chamados
async function criarChamado(e) {
    e.preventDefault();

    const payload = {
        id: 0,
        titulo: document.getElementById("titulo").value.trim(),
        solicitante: document.getElementById("solicitante").value.trim(),
        relato: document.getElementById("relato").value.trim(),
        dataChamado: dataChamadoInput.value,
        urgencia: document.getElementById("urgencia").value
    };

    try {
        const resp = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!resp.ok) {
            const erroTexto = await resp.text();
            throw new Error(`HTTP ${resp.status}${erroTexto ? " - " + erroTexto : ""}`);
        }

        fecharModal("modalNovo");
        mostrarToast("Chamado criado com sucesso!");
        await carregarChamados();
    } catch (err) {
        mostrarToast(`Falha ao criar chamado: ${err.message}`, "error");
    }
}

// 3. PUT /chamados/{id}
async function fecharChamado(e) {
    e.preventDefault();
    if (chamadoSelecionadoId === null) return;

    const resposta = document.getElementById("textoResposta").value.trim();

    try {
        const resp = await fetch(`${API_URL}/${chamadoSelecionadoId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: chamadoSelecionadoId, resposta })
        });

        if (!resp.ok) {
            const erroTexto = await resp.text();
            throw new Error(`HTTP ${resp.status}${erroTexto ? " - " + erroTexto : ""}`);
        }

        fecharModal("modalDetalhes");
        mostrarToast("Chamado respondido e fechado!");
        await carregarChamados();
    } catch (err) {
        mostrarToast(`Falha ao fechar chamado: ${err.message}`, "error");
    }
}

// 4. DELETE /chamados/{id}
async function excluirChamado(id) {
    if (!confirm(`Tem certeza que deseja excluir o chamado #${id}?`)) return;

    try {
        const resp = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const mensagem = await resp.text();
        mostrarToast(mensagem || "Chamado excluído!");
        await carregarChamados();
    } catch (err) {
        mostrarToast(`Falha ao excluir chamado: ${err.message}`, "error");
    }
}

// Abrir modal de detalhes/resposta
function abrirDetalhes(id) {
    const c = chamados.find((item) => item.id === id);
    if (!c) return;

    chamadoSelecionadoId = c.id;

    document.getElementById("detalheTitulo").textContent = c.titulo || "Sem título";
    document.getElementById("detalheId").textContent = `#${c.id}`;
    document.getElementById("detalheSolicitante").textContent = c.solicitante || "-";
    document.getElementById("detalheData").textContent = c.dataChamado || "-";
    document.getElementById("detalheRelato").textContent = c.relato || "-";

    const urgBadge = document.getElementById("detalheUrgencia");
    urgBadge.textContent = c.urgencia || "MEDIA";
    urgBadge.className = `badge ${classeUrgencia(c.urgencia)}`;

    const statusBadge = document.getElementById("detalheStatus");
    statusBadge.textContent = c.status || "ABERTO";
    statusBadge.className = `badge ${c.status === "FECHADO" ? "badge-fechado" : "badge-aberto"}`;

    const blocoRespostaSalva = document.getElementById("blocoRespostaSalva");
    const footerFechado = document.getElementById("footerDetalhesFechado");

    if (c.status === "FECHADO") {
        blocoRespostaSalva.classList.remove("hidden");
        document.getElementById("detalheResposta").textContent = c.resposta || "Sem resposta registrada.";
        formFecharChamado.classList.add("hidden");
        footerFechado.classList.remove("hidden");
    } else {
        blocoRespostaSalva.classList.add("hidden");
        document.getElementById("textoResposta").value = "";
        formFecharChamado.classList.remove("hidden");
        footerFechado.classList.add("hidden");
    }

    abrirModal("modalDetalhes");
}

function atualizarEstatisticas() {
    const total = chamados.length;
    const fechados = chamados.filter((c) => {
        const st = (c.status || "").toUpperCase();
        return st === "FECHADO" || st === "FINALIZADO" || st === "RESOLVIDO";
    }).length;
    const abertos = total - fechados;
    const alta = chamados.filter((c) => {
        const st = (c.status || "").toUpperCase();
        const isFechado = st === "FECHADO" || st === "FINALIZADO" || st === "RESOLVIDO";
        return !isFechado && (c.urgencia || "").toUpperCase() === "ALTA";
    }).length;

    statTotal.textContent = total;
    statAbertos.textContent = abertos;
    statFechados.textContent = fechados;
    statAlta.textContent = alta;
}

function classeUrgencia(urgencia) {
    const u = (urgencia || "").toUpperCase();
    if (u === "ALTA") return "badge-alta";
    if (u === "BAIXA") return "badge-baixa";
    return "badge-media";
}

function escaparHtml(str) {
    return String(str ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function renderizarTabela() {
    const termo = inputBusca.value.trim().toLowerCase();
    const status = filtroStatus.value;
    const urgencia = filtroUrgencia.value;

    const filtrados = chamados.filter((c) => {
        const matchBusca =
            !termo ||
            String(c.id).includes(termo) ||
            (c.titulo || "").toLowerCase().includes(termo) ||
            (c.solicitante || "").toLowerCase().includes(termo);

        const matchStatus = status === "TODOS" || (c.status || "ABERTO").toUpperCase() === status;
        const matchUrgencia = urgencia === "TODAS" || (c.urgencia || "").toUpperCase() === urgencia;

        return matchBusca && matchStatus && matchUrgencia;
    });

    if (filtrados.length === 0) {
        tabelaChamados.innerHTML = "";
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    tabelaChamados.innerHTML = filtrados
        .map(
            (c) => `
      <tr>
        <td><span class="badge badge-neutral">#${c.id}</span></td>
        <td><strong>${escaparHtml(c.titulo)}</strong></td>
        <td>${escaparHtml(c.solicitante)}</td>
        <td>${escaparHtml(c.dataChamado || "-")}</td>
        <td><span class="badge ${classeUrgencia(c.urgencia)}">${escaparHtml(c.urgencia || "MEDIA")}</span></td>
        <td><span class="badge ${c.status === "FECHADO" ? "badge-fechado" : "badge-aberto"}">${escaparHtml(c.status || "ABERTO")}</span></td>
        <td>
          <div class="actions-cell">
            <button class="btn btn-secondary btn-sm" onclick="abrirDetalhes(${c.id})">
              ${c.status === "FECHADO" ? "Ver" : "Responder"}
            </button>
            <button class="btn btn-danger btn-sm" onclick="excluirChamado(${c.id})">
              Excluir
            </button>
          </div>
        </td>
      </tr>
    `
        )
        .join("");
}