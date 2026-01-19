const express = require('express');
const cors = require('cors');
const db = require('./config/database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: false
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos da pasta Assistência
app.use(express.static('Assistência'));

// Rotas
const lancamentosRoutes = require('./routes/lancamentos');
const despesasRoutes = require('./routes/despesas');

app.use('/api/lancamentos', lancamentosRoutes);
app.use('/api/despesas', despesasRoutes);

// Rota de teste - redireciona para caixa.html
app.get('/', (req, res) => {
  res.redirect('/caixa.html');
});

// Rota de teste de conexão
app.get('/api/health', async (req, res) => {
  const isConnected = await db.testConnection();
  res.json({ 
    status: isConnected ? 'ok' : 'error',
    database: isConnected ? 'conectado' : 'desconectado'
  });
});

// Tratamento de erros
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo deu errado!' });
});

// Iniciar servidor
async function startServer() {
  // Testar conexão com banco de dados
  const isConnected = await db.testConnection();
  
  if (!isConnected) {
    console.log('\n⚠️  Aviso: Não foi possível conectar ao banco de dados.');
    console.log('   Certifique-se de que o MySQL está rodando e as credenciais estão corretas no arquivo .env\n');
  }

  app.listen(PORT, () => {
    console.log(`\n🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📡 API disponível em http://localhost:${PORT}/api`);
    console.log(`🏥 Health check em http://localhost:${PORT}/api/health\n`);
  });
}

startServer();
