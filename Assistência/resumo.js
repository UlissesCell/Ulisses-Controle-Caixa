// Configuração da API
const API_URL = 'http://localhost:3000/api';

// Dados
let lancamentos = [];
let despesas = JSON.parse(localStorage.getItem("despesas")) || [];

// Referências
const tabelaBody = document.querySelector("#tabelaDespesas tbody");
const form = document.getElementById("despesaForm");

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

// Carregar lançamentos do servidor
async function carregarLancamentos() {
  try {
    lancamentos = await apiRequest('/lancamentos');
    if (!Array.isArray(lancamentos)) {
      lancamentos = [];
    }
    atualizarResumo();
  } catch (error) {
    console.error('Erro ao carregar lançamentos:', error);
    lancamentos = [];
    atualizarResumo();
  }
}

// Função de formatação de valores
function formatarValor(valor) {
  return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Função de formatação de data
function formatarData(dataString) {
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
}

// Atualizar resumo
function atualizarResumo() {
  let somaEntradas = 0;
  let somaSaidas = 0;
  let somaDespesas = 0;

  // Entradas e saídas do caixa (dados da API)
  lancamentos.forEach(l => {
    somaEntradas += Number(l.entrada) || 0;
    somaSaidas += Number(l.mao_obra) || 0;  // Mão de obra, não preço
  });

  // Outras despesas
  despesas.forEach(d => {
    somaDespesas += Number(d.valor) || 0;
  });

  const saldoGeral = somaEntradas - (somaSaidas + somaDespesas);

  document.getElementById("somaEntradas").textContent = formatarValor(somaEntradas);
  document.getElementById("somaSaidas").textContent = formatarValor(somaSaidas);
  document.getElementById("somaDespesas").textContent = formatarValor(somaDespesas);
  document.getElementById("saldoGeral").textContent = formatarValor(saldoGeral);
}

// Atualizar tabela de despesas
function atualizarTabela() {
  tabelaBody.innerHTML = ""; // limpa antes de redesenhar

  // ordenar por data (mais recente primeiro)
  let despesasOrdenadas = [...despesas].sort((a, b) => new Date(b.data) - new Date(a.data));

  despesasOrdenadas.forEach(d => {
    const indexReal = despesas.indexOf(d);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${formatarData(d.data)}</td>
      <td>${d.descricao}</td>
      <td>${d.fornecedor}</td>
      <td>${formatarValor(d.valor)}</td>
      <td>
        <button class="btn-edit" onclick="editarDespesa(${indexReal})">Editar</button>
        <button class="btn-delete" onclick="excluirDespesa(${indexReal})">Excluir</button>
      </td>
    `;
    tabelaBody.appendChild(tr);
  });
}

// Salvar despesa
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const data = document.getElementById("dataDespesa").value;
  const descricao = document.getElementById("descricaoDespesa").value;
  const fornecedor = document.getElementById("fornecedorDespesa").value;
  const valor = parseFloat(document.getElementById("valorDespesa").value) || 0;

  const editIndex = document.getElementById("editDespesaIndex").value;

  if (editIndex !== "") {
    despesas[editIndex] = { data, descricao, fornecedor, valor };
  } else {
    despesas.push({ data, descricao, fornecedor, valor });
  }

  localStorage.setItem("despesas", JSON.stringify(despesas));
  atualizarTabela();
  atualizarResumo();

  form.reset();
  document.getElementById("editDespesaIndex").value = "";
});

// Editar despesa
function editarDespesa(index) {
  const d = despesas[index];
  document.getElementById("dataDespesa").value = d.data;
  document.getElementById("descricaoDespesa").value = d.descricao;
  document.getElementById("fornecedorDespesa").value = d.fornecedor;
  document.getElementById("valorDespesa").value = d.valor;
  document.getElementById("editDespesaIndex").value = index;
}

// Excluir despesa
function excluirDespesa(index) {
  despesas.splice(index, 1);
  localStorage.setItem("despesas", JSON.stringify(despesas));
  atualizarTabela();
  atualizarResumo();
}

// Inicialização
document.addEventListener('DOMContentLoaded', async () => {
  await carregarLancamentos();  // Carregar dados da API
  atualizarTabela();            // Mostrar despesas armazenadas localmente
  atualizarResumo();            // Atualizar resumo
});
