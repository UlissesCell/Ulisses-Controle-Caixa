// Script auxiliar para integrar todos os relatórios com a API
// Funções comuns que podem ser usadas por todos os relatórios

const API_URL = 'http://localhost:3000/api';

// Função de formatação de data comum
function formatarDataComum(dataString) {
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

// Função de formatação de valor comum
const BRLComum = (n) => {
  const num = parseFloat(n) || 0;
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

// Função de requisição HTTP comum
async function apiRequestComum(endpoint, method = 'GET', data = null) {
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
