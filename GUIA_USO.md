# Sistema de Controle de Caixa

Sistema web para gerenciamento de caixa, com relatórios por data, cliente, fornecedor e débitos.

## ⚙️ Setup Inicial

### 1. Instalar Dependências
```bash
npm install
```

### 2. Configurar Banco de Dados
Edite o arquivo `.env` com suas credenciais MySQL:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=caixa_db
PORT=3000
```

### 3. Inicializar Banco de Dados
```bash
npm run init-db
```

### 4. Inserir Dados de Teste (Opcional)
```bash
npm run test-data
```

### 5. Iniciar o Servidor
```bash
npm start
```

O servidor estará disponível em: **http://localhost:3000**

## 🚀 Usando o Sistema

### Acessar o Sistema
1. Abra o arquivo `Assistência/caixa.html` no navegador
2. Ou navegue para um servidor web local se disponível

### Fluxo Principal

#### 1. **Caixa (caixa.html)**
   - Adicionar novos lançamentos
   - Editar registros existentes
   - Pesquisar por cliente, fornecedor, etc.
   - Exportar/Importar CSV
   - Ver resumo em tempo real

#### 2. **Resumo Geral (resumo.html)**
   - Ver totais de entradas, saídas e saldo
   - Registrar despesas adicionais
   - Gerenciar despesas não relacionadas aos lançamentos

#### 3. **Relatórios (Assistência/Relatorios/)**
   - **Relatório Diário**: Fechamento de caixa por dia
   - **Relatório Mensal**: Consolidado do mês
   - **Relatório por Fornecedor**: Análise por fornecedor
   - **Relatório por Cliente**: Análise por cliente
   - **Relatório de Débitos**: Pendências a receber

## 📊 Definições de Campos

- **Preço da Peça**: Custo do componente/material
- **Mão de Obra**: Valor do serviço técnico
- **Valor Total**: Preço + Mão de Obra (automático)
- **Entrada Paga**: Valor recebido pelo cliente
- **Restante**: Valor Total - Entrada (automático)

## 💰 Cálculos de Resumo

- **Entradas**: Soma de todos os "Entrada Paga"
- **Saídas**: Soma de todas as "Mão de Obra"
- **Saldo**: Entradas - Saídas - Despesas Adicionais

## 🔍 Diagnóstico

Se o relatório diário não está funcionando:

1. **Abra a página de debug**: `Assistência/Relatorios/teste-debug.html`
2. **Clique em "Testar API"** para verificar se o servidor está rodando
3. **Clique em "Listar Lançamentos"** para ver se há dados
4. **Clique em "Testar Resumo"** para verificar cálculos

## 🛠️ Troubleshooting

### Erro: "Não consegue conectar ao servidor"
- Verifique se o MySQL está rodando
- Verifique as credenciais no `.env`
- Execute: `npm run init-db`

### Erro: "Nenhum lançamento encontrado"
- Adicione dados via formulário em `caixa.html`
- Ou use: `npm run test-data` para dados de exemplo

### Relatório não mostra dados
- Abra `teste-debug.html` e teste a API
- Verifique se a data dos registros corresponde ao filtro

## 📁 Estrutura do Projeto

```
Controle de Caixa/
├── server.js                 # Servidor Node.js
├── package.json              # Dependências
├── .env                      # Configuração (não commitar)
├── config/
│   └── database.js           # Config do MySQL
├── routes/
│   └── lancamentos.js        # Rotas da API
├── scripts/
│   ├── init-database.js      # Criar banco
│   └── insert-test-data.js   # Dados de teste
└── Assistência/
    ├── caixa.html            # Tela principal
    ├── caixa.js              # Lógica principal
    ├── resumo.html           # Resumo geral
    ├── resumo.js             # Lógica de resumo
    └── Relatorios/
        ├── relatorio-diario.html
        ├── relatorio-diario.js
        ├── relatorio.html     # Relatório mensal
        ├── teste-debug.html   # Diagnóstico
        └── ...outros relatórios
```

## 🔗 Endpoints da API

### Lançamentos
- `GET /api/lancamentos` - Listar todos
- `GET /api/lancamentos?search=termo` - Buscar
- `GET /api/lancamentos/:id` - Detalhes
- `POST /api/lancamentos` - Criar novo
- `PUT /api/lancamentos/:id` - Atualizar
- `DELETE /api/lancamentos/:id` - Deletar
- `GET /api/lancamentos/resumo/geral` - Resumo

## 📝 Exemplo de Requisição

```javascript
// Criar novo lançamento
fetch('http://localhost:3000/api/lancamentos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    data: '2026-01-19',
    nome: 'João Silva',
    fornecedor: 'Fornecedor XYZ',
    aparelho: 'Celular',
    descricao: 'Tela quebrada',
    preco: 50.00,
    mao_obra: 100.00,
    entrada: 100.00
  })
})
```

## 🎨 Customização de Estilos

Os arquivos CSS estão em `Assistência/`:
- `caixa.css` - Estilos do caixa principal
- `resumo.css` - Estilos do resumo
- `Relatorios/relatorio.css` - Estilos dos relatórios

## 🐛 Debug

Para ver logs da API, verifique o console do navegador (F12) quando usar as páginas.

Para ver logs do servidor, verifique o terminal onde rodou `npm start`.
