# Backend - Sistema de Controle de Caixa

Backend REST API para o sistema de controle de caixa utilizando Node.js, Express e MySQL.

## 📋 Requisitos

- Node.js (versão 14 ou superior)
- MySQL (versão 5.7 ou superior)
- npm ou yarn

## 🚀 Instalação

1. **Instalar dependências:**
```bash
npm install
```

2. **Configurar variáveis de ambiente:**
   - Copie o arquivo `.env.example` para `.env`
   - Edite o arquivo `.env` com suas credenciais do MySQL:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=caixa_db
PORT=3000
```

3. **Inicializar o banco de dados:**
```bash
npm run init-db
```

Este comando irá:
- Verificar/criar o banco de dados `caixa_db` (se não existir)
- Criar as tabelas `lancamentos` e `despesas` (se não existirem)

## ▶️ Executando o servidor

**Modo desenvolvimento (com auto-reload):**
```bash
npm run dev
```

**Modo produção:**
```bash
npm start
```

O servidor estará disponível em `http://localhost:3000`

## 📡 Endpoints da API

### Lançamentos

- `GET /api/lancamentos` - Listar todos os lançamentos
  - Query params: `?search=termo` (busca em vários campos)
  
- `GET /api/lancamentos/:id` - Buscar lançamento por ID

- `POST /api/lancamentos` - Criar novo lançamento
  ```json
  {
    "data": "2024-01-15",
    "fornecedor": "Fornecedor XYZ",
    "nome": "Cliente ABC",
    "contato": "123456789",
    "endereco": "Rua Exemplo, 123",
    "aparelho": "Celular",
    "descricao": "Troca de tela",
    "preco": 150.00,
    "mao_obra": 50.00,
    "entrada": 100.00
  }
  ```

- `PUT /api/lancamentos/:id` - Atualizar lançamento

- `DELETE /api/lancamentos/:id` - Excluir lançamento

- `GET /api/lancamentos/resumo/geral` - Obter resumo (entradas, saídas, saldo)

### Despesas

- `GET /api/despesas` - Listar todas as despesas
- `GET /api/despesas/:id` - Buscar despesa por ID
- `POST /api/despesas` - Criar nova despesa
- `PUT /api/despesas/:id` - Atualizar despesa
- `DELETE /api/despesas/:id` - Excluir despesa

### Health Check

- `GET /api/health` - Verificar status da conexão com o banco

## 📊 Estrutura do Banco de Dados

### Tabela: lancamentos
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `data` (DATE, NOT NULL)
- `fornecedor` (VARCHAR(255))
- `nome` (VARCHAR(255))
- `contato` (VARCHAR(255))
- `endereco` (VARCHAR(500))
- `aparelho` (VARCHAR(255))
- `descricao` (TEXT)
- `preco` (DECIMAL(10, 2))
- `mao_obra` (DECIMAL(10, 2))
- `valor_total` (DECIMAL(10, 2))
- `entrada` (DECIMAL(10, 2))
- `restante` (DECIMAL(10, 2))
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Tabela: despesas
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `data` (DATE, NOT NULL)
- `descricao` (VARCHAR(500), NOT NULL)
- `fornecedor` (VARCHAR(255))
- `valor` (DECIMAL(10, 2), NOT NULL)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## 🔧 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MySQL2** - Driver MySQL para Node.js
- **dotenv** - Gerenciamento de variáveis de ambiente
- **CORS** - Middleware para Cross-Origin Resource Sharing

## 📝 Notas

- O cálculo de `valor_total` e `restante` é feito automaticamente se não fornecido
- `valor_total = preco + mao_obra`
- `restante = valor_total - entrada`
- Todos os endpoints retornam JSON
