// Configuração da API
const API_URL = 'http://localhost:3000/api';

// Utilitários
const BRL = (n) => {
  const num = parseFloat(n) || 0;
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

const formatarData = (dataString) => {
  if (!dataString) return "";
  
  if (typeof dataString === 'string' && dataString.match(/^\d{4}-\d{2}-\d{2}$/)) {
    const [ano, mes, dia] = dataString.split("-");
    return `${dia}/${mes}/${ano}`;
  }
  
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
const clienteSelect = document.getElementById("clienteSelect");
const tabelaBody = document.querySelector("#tabelaCliente tbody");
const msgVazia = document.getElementById("mensagemVazia");
const qtdServicos = document.getElementById("qtdServicos");
const totalPago = document.getElementById("totalPago");
const totalRestante = document.getElementById("totalRestante");
const btnExportar = document.getElementById("btnExportar");
const btnImprimir = document.getElementById("btnImprimir");

// Dados
let lancamentos = [];

// Carregar lançamentos do servidor
async function carregarLancamentos() {
  try {
    lancamentos = await apiRequest('/lancamentos');
    popularSelectClientes();
  } catch (error) {
    console.error('Erro ao carregar lançamentos:', error);
    alert('Erro ao carregar dados. Verifique se o servidor está rodando.');
    lancamentos = [];
  }
}

// Popular select com clientes únicos
function popularSelectClientes() {
  clienteSelect.innerHTML = '<option value="">Selecione um cliente</option>';
  const clientes = [...new Set(lancamentos.map(l => l.nome).filter(Boolean))];
  clientes.forEach(nome => {
    const opt = document.createElement("option");
    opt.value = nome;
    opt.textContent = nome;
    clienteSelect.appendChild(opt);
  });
  
  if (clientes.length) {
    clienteSelect.value = clientes[0];
    atualizarTabela(clientes[0]);
  }
}

// Atualizar tabela do cliente selecionado
function atualizarTabela(nomeCliente) {
  if (!nomeCliente) return;
  
  const registros = lancamentos.filter(l => l.nome === nomeCliente);
  tabelaBody.innerHTML = "";

  if (!registros.length) {
    msgVazia.hidden = false;
    qtdServicos.textContent = "0";
    totalPago.textContent = BRL(0);
    totalRestante.textContent = BRL(0);
    return;
  }

  msgVazia.hidden = true;

  registros.forEach(l => {
    const tr = document.createElement("tr");
    const valorTotal = parseFloat(l.valor_total) || 0;
    const entrada = parseFloat(l.entrada) || 0;
    const restante = parseFloat(l.restante) || 0;
    
    tr.innerHTML = `
      <td>${formatarData(l.data)}</td>
      <td>${l.aparelho || ""}</td>
      <td>${l.descricao || ""}</td>
      <td>${BRL(valorTotal)}</td>
      <td>${BRL(entrada)}</td>
      <td>${BRL(restante)}</td>
    `;
    tabelaBody.appendChild(tr);
  });

  qtdServicos.textContent = registros.length;
  totalPago.textContent = BRL(registros.reduce((s, l) => s + (parseFloat(l.entrada) || 0), 0));
  totalRestante.textContent = BRL(registros.reduce((s, l) => s + (parseFloat(l.restante) || 0), 0));
}

// Exportar CSV
btnExportar.addEventListener("click", () => {
  const nomeCliente = clienteSelect.value;
  const registros = lancamentos.filter(l => l.nome === nomeCliente);
  if (!registros.length) {
    alert("Nenhum registro para exportar.");
    return;
  }
  const cabecalho = ["Data","Aparelho","Serviço","Valor_Total","Entrada","Restante"];
  const linhas = registros.map(l => [
    formatarData(l.data),
    l.aparelho || "",
    l.descricao || "",
    l.valor_total,
    l.entrada,
    l.restante
  ].join(","));
  const csv = [cabecalho.join(","), ...linhas].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `relatorio-${nomeCliente}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

// Imprimir
btnImprimir.addEventListener("click", () => window.print());

// Evento ao trocar cliente
clienteSelect.addEventListener("change", () => {
  atualizarTabela(clienteSelect.value);
});

// Carregar dados quando a página carregar
document.addEventListener('DOMContentLoaded', async () => {
  await carregarLancamentos();
});
