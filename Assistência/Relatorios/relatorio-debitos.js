// Configuração da API
const API_URL = 'http://localhost:3000/api';

// Utilitários
const BRL = (n) => {
  const num = parseFloat(n) || 0;
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

const formatarData = (dataString) => {
  if (!dataString) return "";
  
  // Se já estiver no formato YYYY-MM-DD, converter diretamente
  if (typeof dataString === 'string' && dataString.match(/^\d{4}-\d{2}-\d{2}$/)) {
    const [ano, mes, dia] = dataString.split("-");
    return `${dia}/${mes}/${ano}`;
  }
  
  // Se for um objeto Date ou string ISO, converter
  try {
    const data = new Date(dataString);
    if (isNaN(data.getTime())) return "";
    const dia = String(data.getDate()).padStart(2, "0");
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const ano = data.getFullYear();
    return `${dia}/${mes}/${ano}`;
  } catch (e) {
    return "";
  }
};

// Função de requisição HTTP
async function apiRequest(endpoint, method = 'GET', data = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (data && method !== 'GET') {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    if (!response.ok) {
      throw new Error(`Erro ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erro na requisição:', error);
    throw error;
  }
}

// DOM
const tabelaBody = document.querySelector("#tabelaDebitos tbody");
const msgVazia = document.getElementById("mensagemVazia");
const totalDebitos = document.getElementById("totalDebitos");
const btnAtualizar = document.getElementById("btnAtualizar");
const btnExportar = document.getElementById("btnExportar");
const btnImprimir = document.getElementById("btnImprimir");

// Dados
let lancamentos = [];

// Carregar lançamentos do servidor
async function carregarLancamentos() {
  try {
    lancamentos = await apiRequest('/lancamentos');
    atualizarTabela();
  } catch (error) {
    console.error('Erro ao carregar lançamentos:', error);
    alert('Erro ao carregar dados. Verifique se o servidor está rodando.');
    lancamentos = [];
    atualizarTabela();
  }
}

// Atualizar tabela
function atualizarTabela() {
  const devedores = lancamentos.filter(l => parseFloat(l.restante) > 0);
  tabelaBody.innerHTML = "";

  if (!devedores.length) {
    msgVazia.hidden = false;
    totalDebitos.textContent = BRL(0);
    return;
  }

  msgVazia.hidden = true;

  devedores.forEach(l => {
    const tr = document.createElement("tr");
    const valorTotal = parseFloat(l.valor_total) || 0;
    const entrada = parseFloat(l.entrada) || 0;
    const restante = parseFloat(l.restante) || 0;
    
    tr.innerHTML = `
      <td>${formatarData(l.data)}</td>
      <td>${l.nome || ""}</td>
      <td>${l.contato || ""}</td>
      <td>${l.endereco || ""}</td>
      <td>${l.aparelho || ""}</td>
      <td>${l.descricao || ""}</td>
      <td>${BRL(valorTotal)}</td>
      <td>${BRL(entrada)}</td>
      <td><b>${BRL(restante)}</b></td>
    `;
    tabelaBody.appendChild(tr);
  });

  totalDebitos.textContent = BRL(
    devedores.reduce((s, l) => s + (parseFloat(l.restante) || 0), 0)
  );
}

// Exportar CSV
btnExportar.addEventListener("click", () => {
  const devedores = lancamentos.filter(l => parseFloat(l.restante) > 0);
  if (!devedores.length) {
    alert("Nenhum débito para exportar.");
    return;
  }

  const cabecalho = ["Data","Cliente","Contato","Endereco","Aparelho","Descricao","Valor_Total","Entrada","Debito"];
  const linhas = devedores.map(l => [
    formatarData(l.data),
    l.nome || "",
    l.contato || "",
    l.endereco || "",
    l.aparelho || "",
    l.descricao || "",
    l.valor_total || 0,
    l.entrada || 0,
    l.restante || 0
  ].join(","));
  const csv = [cabecalho.join(","), ...linhas].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `relatorio-debitos.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

// Imprimir
btnImprimir.addEventListener("click", () => window.print());

// Inicializar
btnAtualizar.addEventListener("click", async () => {
  await carregarLancamentos();
});

// Carregar dados quando a página carregar
document.addEventListener('DOMContentLoaded', async () => {
  await carregarLancamentos();
});
