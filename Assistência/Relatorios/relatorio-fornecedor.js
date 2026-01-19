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
const fornecedorSelect = document.getElementById("fornecedorSelect");
const tabelaBody = document.querySelector("#tabelaFornecedor tbody");
const msgVazia = document.getElementById("mensagemVazia");
const qtdCompras = document.getElementById("qtdCompras");
const totalGasto = document.getElementById("totalGasto");
const btnExportar = document.getElementById("btnExportar");
const btnImprimir = document.getElementById("btnImprimir");

// Dados
let lancamentos = [];

// Carregar lançamentos do servidor
async function carregarLancamentos() {
  try {
    lancamentos = await apiRequest('/lancamentos');
    popularSelectFornecedores();
  } catch (error) {
    console.error('Erro ao carregar lançamentos:', error);
    alert('Erro ao carregar dados. Verifique se o servidor está rodando.');
    lancamentos = [];
  }
}

// Popular select com fornecedores únicos
function popularSelectFornecedores() {
  fornecedorSelect.innerHTML = '<option value="">Selecione um fornecedor</option>';
  const fornecedores = [...new Set(lancamentos.map(l => l.fornecedor).filter(Boolean))];
  fornecedores.forEach(nome => {
    const opt = document.createElement("option");
    opt.value = nome;
    opt.textContent = nome;
    fornecedorSelect.appendChild(opt);
  });
  
  if (fornecedores.length) {
    fornecedorSelect.value = fornecedores[0];
    atualizarTabela(fornecedores[0]);
  }
}

// Atualizar tabela do fornecedor selecionado
function atualizarTabela(nomeFornecedor) {
  if (!nomeFornecedor) return;
  
  const registros = lancamentos.filter(l => l.fornecedor === nomeFornecedor);
  tabelaBody.innerHTML = "";

  if (!registros.length) {
    msgVazia.hidden = false;
    qtdCompras.textContent = "0";
    totalGasto.textContent = BRL(0);
    return;
  }

  msgVazia.hidden = true;

  registros.forEach(l => {
    const tr = document.createElement("tr");
    const preco = parseFloat(l.preco) || 0;
    
    tr.innerHTML = `
      <td>${formatarData(l.data)}</td>
      <td>${l.descricao || ""}</td>
      <td>${l.nome || ""}</td>
      <td>${BRL(preco)}</td>
    `;
    tabelaBody.appendChild(tr);
  });

  qtdCompras.textContent = registros.length;
  totalGasto.textContent = BRL(registros.reduce((s, l) => s + (parseFloat(l.preco) || 0), 0));
}

// Exportar CSV
btnExportar.addEventListener("click", () => {
  const nomeFornecedor = fornecedorSelect.value;
  const registros = lancamentos.filter(l => l.fornecedor === nomeFornecedor);
  if (!registros.length) {
    alert("Nenhum registro para exportar.");
    return;
  }
  const cabecalho = ["Data","Descricao","Cliente","Valor_Peca"];
  const linhas = registros.map(l => [
    formatarData(l.data),
    l.descricao || "",
    l.nome || "",
    l.preco
  ].join(","));
  const csv = [cabecalho.join(","), ...linhas].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `relatorio-${nomeFornecedor}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

// Imprimir
btnImprimir.addEventListener("click", () => window.print());

// Evento ao trocar fornecedor
fornecedorSelect.addEventListener("change", () => {
  atualizarTabela(fornecedorSelect.value);
});

// Carregar dados quando a página carregar
document.addEventListener('DOMContentLoaded', async () => {
  await carregarLancamentos();
});
