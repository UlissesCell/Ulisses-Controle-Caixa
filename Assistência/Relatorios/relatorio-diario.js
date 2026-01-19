const API_URL = 'http://localhost:3000/api';

// Elementos do DOM
const dataDiaInput = document.getElementById('dataDia');
const filtroForm = document.getElementById('filtroForm');
const btnHoje = document.getElementById('btnHoje');
const btnLimpar = document.getElementById('btnLimpar');
const btnExportar = document.getElementById('btnExportar');
const btnImprimir = document.getElementById('btnImprimir');
const tabelaRelatorio = document.getElementById('tabelaRelatorio');
const tbody = tabelaRelatorio.querySelector('tbody');
const mensagemVazia = document.getElementById('mensagemVazia');
const totalEntradas = document.getElementById('totalEntradas');
const totalSaidas = document.getElementById('totalSaidas');
const saldo = document.getElementById('saldo');
const qtdRegistros = document.getElementById('qtdRegistros');

// Definir data de hoje no input
function definirDataHoje() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');
  dataDiaInput.value = `${ano}-${mes}-${dia}`;
}

// Formatar data para o banco de dados
function formatarDataParaBD(dataISO) {
  // Já está no formato correto YYYY-MM-DD
  return dataISO;
}

// Formatar data para exibição
function formatarDataExibicao(dataISO) {
  // dataISO pode vir em formato YYYY-MM-DD ou com timestamp
  let dataParte = dataISO;
  if (dataISO.includes('T')) {
    dataParte = dataISO.split('T')[0];
  }
  
  const [ano, mes, dia] = dataParte.split('-');
  return `${dia}/${mes}/${ano}`;
}

// Formatar valores em moeda
function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor || 0);
}

// Buscar lançamentos da data selecionada
async function buscarLancamentosDia(data) {
  try {
    // Buscar todos os lançamentos
    const response = await fetch(`${API_URL}/lancamentos`);
    
    if (!response.ok) {
      throw new Error('Erro ao buscar lançamentos');
    }
    
    const lancamentos = await response.json();
    
    // Filtrar por data
    const dataBuscada = formatarDataParaBD(data);
    const lancamentosDia = lancamentos.filter(lancamento => {
      const dataLancamento = lancamento.data.split('T')[0]; // Pega apenas a data (YYYY-MM-DD)
      return dataLancamento === dataBuscada;
    });
    
    exibirRegistros(lancamentosDia);
    calcularTotais(lancamentosDia);
    
  } catch (error) {
    console.error('Erro:', error);
    mostrarMensagemErro('Erro ao buscar lançamentos');
  }
}

// Exibir registros na tabela
function exibirRegistros(registros) {
  tbody.innerHTML = '';
  
  if (registros.length === 0) {
    mensagemVazia.hidden = false;
    tabelaRelatorio.hidden = true;
    return;
  }
  
  mensagemVazia.hidden = true;
  tabelaRelatorio.hidden = false;
  
  registros.forEach(registro => {
    const linha = document.createElement('tr');
    const dataBR = formatarDataExibicao(registro.data);
    
    linha.innerHTML = `
      <td>${dataBR}</td>
      <td>${registro.fornecedor || '-'}</td>
      <td>${registro.nome || '-'}</td>
      <td>${registro.aparelho || '-'}</td>
      <td>${registro.descricao || '-'}</td>
      <td>${formatarMoeda(registro.preco)}</td>
      <td>${formatarMoeda(registro.mao_obra)}</td>
      <td>${formatarMoeda(registro.valor_total)}</td>
      <td>${formatarMoeda(registro.entrada)}</td>
      <td>${formatarMoeda(registro.restante)}</td>
    `;
    
    tbody.appendChild(linha);
  });
}

// Calcular totais
function calcularTotais(registros) {
  let somaEntradas = 0;
  let somaSaidas = 0;
  
  registros.forEach(registro => {
    somaEntradas += parseFloat(registro.entrada) || 0;
    somaSaidas += parseFloat(registro.preco) || 0;
  });
  
  const saldoDia = somaEntradas - somaSaidas;
  
  totalEntradas.textContent = formatarMoeda(somaEntradas);
  totalSaidas.textContent = formatarMoeda(somaSaidas);
  saldo.textContent = formatarMoeda(saldoDia);
  qtdRegistros.textContent = registros.length;
}

// Mostrar mensagem de erro
function mostrarMensagemErro(mensagem) {
  alert(mensagem);
}

// Exportar para CSV
function exportarCSV() {
  if (tbody.children.length === 0) {
    alert('Nenhum registro para exportar');
    return;
  }
  
  const data = dataDiaInput.value;
  const dataBR = formatarDataExibicao(data);
  
  let csv = 'Data,Fornecedor,Cliente,Aparelho,Serviço,Preço Peça,Mão de Obra,Valor Total,Entrada,Restante\n';
  
  const linhas = tbody.querySelectorAll('tr');
  linhas.forEach(linha => {
    const colunas = linha.querySelectorAll('td');
    const valores = Array.from(colunas).map(col => {
      const valor = col.textContent.trim();
      // Escapar valores com vírgula
      return valor.includes(',') ? `"${valor}"` : valor;
    });
    csv += valores.join(',') + '\n';
  });
  
  // Criar blob e fazer download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `relatorio-diario-${data}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Imprimir
function imprimir() {
  if (tbody.children.length === 0) {
    alert('Nenhum registro para imprimir');
    return;
  }
  
  window.print();
}

// Event listeners
filtroForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = dataDiaInput.value;
  if (data) {
    buscarLancamentosDia(data);
  }
});

btnHoje.addEventListener('click', () => {
  definirDataHoje();
  buscarLancamentosDia(dataDiaInput.value);
});

btnLimpar.addEventListener('click', () => {
  dataDiaInput.value = '';
  tbody.innerHTML = '';
  mensagemVazia.hidden = false;
  tabelaRelatorio.hidden = true;
  totalEntradas.textContent = 'R$ 0,00';
  totalSaidas.textContent = 'R$ 0,00';
  saldo.textContent = 'R$ 0,00';
  qtdRegistros.textContent = '0';
});

btnExportar.addEventListener('click', exportarCSV);
btnImprimir.addEventListener('click', imprimir);

// Inicializar com data de hoje
window.addEventListener('DOMContentLoaded', () => {
  definirDataHoje();
});
