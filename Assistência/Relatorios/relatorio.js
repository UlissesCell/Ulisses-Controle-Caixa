// Carregar configurações da API
const API_URL = 'http://localhost:3000/api';

// Dados
let lancamentos = [];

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

// Função para formatar data
function formatarData(dataString) {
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
}

// Função para formatar valores
function formatarValor(valor) {
  const num = parseFloat(valor) || 0;
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Converte valor brasileiro "100,50" ou string para número
function parseBRL(valor) {
  if (!valor) return 0;
  const num = parseFloat(valor);
  if (!isNaN(num)) return num;
  return parseFloat(valor.toString().replace(/\./g, "").replace(",", ".")) || 0;
}

const tabelaBody = document.querySelector("#tabelaRelatorio tbody");
const form = document.getElementById("filtroForm");

// Carregar lançamentos do servidor
async function carregarLancamentos() {
  try {
    lancamentos = await apiRequest('/lancamentos');
  } catch (error) {
    console.error('Erro ao carregar lançamentos:', error);
    alert('Erro ao carregar dados. Verifique se o servidor está rodando.');
    lancamentos = [];
  }
}

// Gerar relatório
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  await carregarLancamentos(); // Recarregar dados antes de filtrar

  const dataInicio = new Date(document.getElementById("dataInicio").value);
  const dataFim = new Date(document.getElementById("dataFim").value);
  dataFim.setHours(23, 59, 59, 999); // inclui o dia completo

  // Filtrar os lançamentos dentro do período
  const filtrados = lancamentos.filter(l => {
    const dataLanc = new Date(l.data);
    return dataLanc >= dataInicio && dataLanc <= dataFim;
  });

  atualizarTabela(filtrados);
  atualizarResumo(filtrados);
});

// Atualizar tabela
function atualizarTabela(lista) {
  tabelaBody.innerHTML = "";

  lista.sort((a, b) => new Date(b.data) - new Date(a.data));

  lista.forEach(l => {
    const preco = parseFloat(l.preco) || 0;
    const maoObra = parseFloat(l.mao_obra) || 0;
    const entrada = parseFloat(l.entrada) || 0;
    const total = parseFloat(l.valor_total) || (preco + maoObra);
    const restante = parseFloat(l.restante) || (total - entrada);

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${formatarData(l.data)}</td>
      <td>${l.fornecedor || ""}</td>
      <td>${l.nome || ""}</td>
      <td>${l.aparelho || ""}</td>
      <td>${l.descricao || ""}</td>
      <td>${formatarValor(preco)}</td>
      <td>${formatarValor(maoObra)}</td>
      <td>${formatarValor(total)}</td>
      <td>${formatarValor(entrada)}</td>
      <td>${formatarValor(restante)}</td>
    `;
    tabelaBody.appendChild(tr);
  });
}

// Atualizar resumo
function atualizarResumo(lista) {
  let entradas = 0;
  let saidas = 0;
  let totalRestante = 0; // Total a Receber

  lista.forEach(l => {
    const preco = parseFloat(l.preco) || 0;
    const maoObra = parseFloat(l.mao_obra) || 0;
    const entrada = parseFloat(l.entrada) || 0;
    const total = parseFloat(l.valor_total) || (preco + maoObra);
    const restante = parseFloat(l.restante) || (total - entrada);

    entradas += entrada;
    saidas += preco;
    totalRestante += restante;
  });

  const saldo = entradas - saidas;

  document.getElementById("totalEntradas").textContent = formatarValor(entradas);
  document.getElementById("totalSaidas").textContent = formatarValor(saidas);
  document.getElementById("saldo").textContent = formatarValor(saldo);
  if (document.getElementById("totalAReceber")) {
    document.getElementById("totalAReceber").textContent = formatarValor(totalRestante);
  }
}

// Carregar dados quando a página carregar
document.addEventListener('DOMContentLoaded', async () => {
  await carregarLancamentos();
});
