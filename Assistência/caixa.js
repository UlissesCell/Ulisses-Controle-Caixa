// Configuração da API
const API_URL = 'http://localhost:3000/api';

// Lista de lançamentos (carregada do servidor)
let lancamentos = [];

// Referências
const form = document.getElementById("caixaForm");

// Funções de requisição HTTP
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
    alert(`Erro ao comunicar com o servidor: ${error.message}`);
    throw error;
  }
}

// Carregar lançamentos do servidor
async function carregarLancamentos() {
  try {
    lancamentos = await apiRequest('/lancamentos');
    if (lancamentos && Array.isArray(lancamentos)) {
      atualizarTabela();
      await atualizarResumo();
      atualizarTodosDatalists();
    } else {
      console.warn('Resposta da API não é um array:', lancamentos);
      lancamentos = [];
      atualizarTabela();
    }
  } catch (error) {
    console.error('Erro ao carregar lançamentos:', error);
    // Mostrar mensagem de erro mas não bloquear a interface
    alert('Erro ao carregar lançamentos. Verifique se o servidor está rodando em http://localhost:3000');
    lancamentos = [];
    atualizarTabela();
  }
}

function toggleTabela() {
  const tabela = document.getElementById("tabelaLancamentos");
  if (tabela.style.display === "none") {
    tabela.style.display = "table";
  } else {
    tabela.style.display = "none";
  }
}

// Ordenar por data
function ordenarPorData() {
  lancamentos.sort((a, b) => new Date(b.data) - new Date(a.data));
}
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

// Exportar para CSV
function exportarCSV() {
  if (lancamentos.length === 0) {
    alert("Não há registros para exportar.");
    return;
  }

  const cabecalho = Object.keys(lancamentos[0]).join(",");
  const linhas = lancamentos.map((l) => Object.values(l).join(","));
  const csv = [cabecalho, ...linhas].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "lancamentos.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// Importar de CSV
async function importarCSV(event) {
  const arquivo = event.target.files[0];
  if (!arquivo) return;

  const leitor = new FileReader();
  leitor.onload = async function (e) {
    const linhas = e.target.result
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l);
    const cabecalho = linhas.shift().split(",");

    const novosLancamentos = linhas.map((linha) => {
      const valores = linha.split(",");
      const obj = {};
      cabecalho.forEach((key, i) => {
        obj[key] = isNaN(valores[i]) ? valores[i] : Number(valores[i]);
      });
      return obj;
    });

    // Salvar cada lançamento no servidor
    try {
      for (const lancamento of novosLancamentos) {
        await apiRequest('/lancamentos', 'POST', lancamento);
      }
      alert(`${novosLancamentos.length} lançamento(s) importado(s) com sucesso!`);
      await carregarLancamentos();
    } catch (error) {
      console.error('Erro ao importar CSV:', error);
    }
  };
  leitor.readAsText(arquivo);
}

// Atualizar datalist de forma genérica
function atualizarDatalist(campo, idLista) {
  let listaSalva = [];

  lancamentos.forEach((l) => {
    if (l[campo] && !listaSalva.includes(l[campo])) {
      listaSalva.push(l[campo]);
    }
  });

  const lista = document.getElementById(idLista);
  if (lista) {
    lista.innerHTML = listaSalva.map((v) => `<option value="${v}">`).join("");
  }
}

// Atualizar todos os datalists de uma vez
function atualizarTodosDatalists() {
  atualizarDatalist("fornecedor", "listaFornecedores");
  atualizarDatalist("nome", "listaNomes");
  atualizarDatalist("contato", "listaContatos");
  atualizarDatalist("endereco", "listaEnderecos");
  atualizarDatalist("aparelho", "listaAparelhos");
  atualizarDatalist("descricao", "listaDescricoes");
}

// Atualizar valor_total e restante em tempo real
function atualizarCalculo() {
  const preco = parseFloat(document.getElementById("preco").value) || 0;
  const mao_obra = parseFloat(document.getElementById("mao_obra").value) || 0;
  const entrada = parseFloat(document.getElementById("entrada").value) || 0;

  const valor_total = preco + mao_obra;
  const restante = valor_total - entrada;

  document.getElementById("valor_total").value = valor_total.toFixed(2);
  document.getElementById("restante").value = restante.toFixed(2);
}

document.getElementById("preco").addEventListener("input", atualizarCalculo);
document.getElementById("mao_obra").addEventListener("input", atualizarCalculo);
document.getElementById("entrada").addEventListener("input", atualizarCalculo);

// Salvar ou editar lançamento
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = document.getElementById("data").value;
  const fornecedor = document.getElementById("fornecedor").value;
  const nome = document.getElementById("nome").value;
  const contato = document.getElementById("contato").value;
  const endereco = document.getElementById("endereco").value;
  const aparelho = document.getElementById("aparelho").value;
  const descricao = document.getElementById("descricao").value;
  const preco = parseFloat(document.getElementById("preco").value) || 0;
  const mao_obra = parseFloat(document.getElementById("mao_obra").value) || 0;
  const valor_total = preco + mao_obra;
  const entrada = parseFloat(document.getElementById("entrada").value) || 0;
  const restante = valor_total - entrada;

  const lancamentoData = {
    data,
    fornecedor,
    nome,
    contato,
    endereco,
    aparelho,
    descricao,
    preco,
    mao_obra,
    valor_total,
    entrada,
    restante,
  };

  const lancamentoId = document.getElementById("editIndex").value;

  try {
    if (lancamentoId !== "") {
      // Atualizar lançamento existente
      await apiRequest(`/lancamentos/${lancamentoId}`, 'PUT', lancamentoData);
      alert('Lançamento atualizado com sucesso!');
    } else {
      // Criar novo lançamento
      await apiRequest('/lancamentos', 'POST', lancamentoData);
      alert('Lançamento salvo com sucesso!');
    }

    // Recarregar dados do servidor
    await carregarLancamentos();

    form.reset();
    document.getElementById("editIndex").value = "";
    atualizarCalculo();
  } catch (error) {
    console.error('Erro ao salvar lançamento:', error);
  }
});

// 🔍 Pesquisar lançamentos
async function pesquisarLancamentos() {
  const termo = document.getElementById("pesquisa").value;

  try {
    if (!termo) {
      // Se não há termo de pesquisa, carregar todos
      await carregarLancamentos();
      return;
    }

    // Buscar no servidor usando a API de busca
    lancamentos = await apiRequest(`/lancamentos?search=${encodeURIComponent(termo)}`);
    atualizarTabela();
    await atualizarResumo();
  } catch (error) {
    console.error('Erro ao pesquisar lançamentos:', error);
  }
}

// 📋 Atualizar tabela
function atualizarTabela(lista = lancamentos) {
  const tabela = document.querySelector("#tabelaLancamentos tbody");
  if (!tabela) {
    console.warn('Elemento tbody não encontrado');
    return;
  }

  tabela.innerHTML = "";

  // Garantir que lista é um array
  if (!Array.isArray(lista)) {
    lista = [];
  }

  const lancamentosOrdenados = [...lista].sort((a, b) => {
    if (!a || !a.data) return 1;
    if (!b || !b.data) return -1;
    return new Date(b.data) - new Date(a.data);
  });

  if (lancamentosOrdenados.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="13" style="text-align:center">Nenhum registro encontrado</td>`;
    tabela.appendChild(tr);
    return;
  }

  lancamentosOrdenados.forEach((l) => {
    if (!l) return; // Pular itens inválidos
    
    const tr = document.createElement("tr");
    // Converter valores para número (MySQL retorna DECIMAL como string)
    const preco = parseFloat(l.preco) || 0;
    const maoObra = parseFloat(l.mao_obra) || 0;
    const valorTotal = parseFloat(l.valor_total) || 0;
    const entrada = parseFloat(l.entrada) || 0;
    const restante = parseFloat(l.restante) || 0;
    
    tr.innerHTML = `
      <td>${formatarData(l.data)}</td>
      <td>${l.fornecedor || ""}</td>
      <td>${l.nome || ""}</td>
      <td>${l.contato || ""}</td>
      <td>${l.endereco || ""}</td>
      <td>${l.aparelho || ""}</td>
      <td>${l.descricao || ""}</td>
      <td>R$ ${preco.toFixed(2)}</td>
      <td>R$ ${maoObra.toFixed(2)}</td>
      <td>R$ ${valorTotal.toFixed(2)}</td>
      <td>R$ ${entrada.toFixed(2)}</td>
      <td>R$ ${restante.toFixed(2)}</td>
      <td>
        <button onclick="editarLancamento(${l.id})">Editar</button>
        <button onclick="excluirLancamento(${l.id})">Excluir</button>
      </td>
    `;
    tabela.appendChild(tr);
  });
}

// ❌ Excluir lançamento
async function excluirLancamento(id) {
  if (!confirm('Tem certeza que deseja excluir este lançamento?')) {
    return;
  }

  try {
    await apiRequest(`/lancamentos/${id}`, 'DELETE');
    alert('Lançamento excluído com sucesso!');
    await carregarLancamentos();
  } catch (error) {
    console.error('Erro ao excluir lançamento:', error);
  }
}

// ✏️ Editar lançamento
function editarLancamento(id) {
  const lancamento = lancamentos.find(l => l.id == id);
  if (!lancamento) {
    alert('Lançamento não encontrado!');
    return;
  }

  // Converter valores para número antes de exibir
  const preco = parseFloat(lancamento.preco) || 0;
  const maoObra = parseFloat(lancamento.mao_obra) || 0;
  const entrada = parseFloat(lancamento.entrada) || 0;
  const valorTotal = parseFloat(lancamento.valor_total) || 0;
  const restante = parseFloat(lancamento.restante) || 0;

  document.getElementById("data").value = lancamento.data; // mantém yyyy-mm-dd
  document.getElementById("fornecedor").value = lancamento.fornecedor || "";
  document.getElementById("nome").value = lancamento.nome || "";
  document.getElementById("contato").value = lancamento.contato || "";
  document.getElementById("endereco").value = lancamento.endereco || "";
  document.getElementById("aparelho").value = lancamento.aparelho || "";
  document.getElementById("descricao").value = lancamento.descricao || "";
  document.getElementById("preco").value = preco;
  document.getElementById("mao_obra").value = maoObra;
  document.getElementById("entrada").value = entrada;
  document.getElementById("restante").value = restante;
  document.getElementById("valor_total").value = valorTotal;

  document.getElementById("editIndex").value = id;
  
  // Rolar para o formulário
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// 📊 Resumo
async function atualizarResumo() {
  // Calcular resumo a partir dos lançamentos locais
  let entradas = 0;
  let saidas = 0;

  lancamentos.forEach((l) => {
    entradas += parseFloat(l.entrada) || 0;
    saidas += parseFloat(l.mao_obra) || 0;  // Mão de obra, não preço
  });

  const saldo = entradas - saidas;

  document.getElementById("totalEntradas").textContent = entradas.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );
  document.getElementById("totalSaidas").textContent = saidas.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );
  document.getElementById("saldo").textContent = saldo.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Inicialização - Carregar dados do servidor quando a página carregar
document.addEventListener('DOMContentLoaded', async () => {
  await carregarLancamentos();
});