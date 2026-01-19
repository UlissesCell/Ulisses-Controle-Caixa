const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDatabase() {
  let connection;
  
  try {
    // Conectar sem especificar o banco de dados para criá-lo
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'jucie1805',
      multipleStatements: true
    });

    console.log('🔌 Conectado ao MySQL...');

    const dbName = process.env.DB_NAME || 'caixa_db';

    // Criar banco de dados se não existir
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    console.log(`✅ Banco de dados '${dbName}' criado/verificado`);

    // Usar o banco de dados
    await connection.query(`USE ${dbName}`);

    // Criar tabela de lançamentos
    await connection.query(`
      CREATE TABLE IF NOT EXISTS lancamentos (
        id INT AUTO_INCREMENT PRIMARY KEY,
        data DATE NOT NULL,
        fornecedor VARCHAR(255),
        nome VARCHAR(255),
        contato VARCHAR(255),
        endereco VARCHAR(500),
        aparelho VARCHAR(255),
        descricao TEXT,
        preco DECIMAL(10, 2) DEFAULT 0.00,
        mao_obra DECIMAL(10, 2) DEFAULT 0.00,
        valor_total DECIMAL(10, 2) DEFAULT 0.00,
        entrada DECIMAL(10, 2) DEFAULT 0.00,
        restante DECIMAL(10, 2) DEFAULT 0.00,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_data (data),
        INDEX idx_nome (nome),
        INDEX idx_fornecedor (fornecedor)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('✅ Tabela "lancamentos" criada/verificada');

    // Criar tabela de outras despesas
    await connection.query(`
      CREATE TABLE IF NOT EXISTS despesas (
        id INT AUTO_INCREMENT PRIMARY KEY,
        data DATE NOT NULL,
        descricao VARCHAR(500) NOT NULL,
        fornecedor VARCHAR(255),
        valor DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_data (data)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('✅ Tabela "despesas" criada/verificada');

    console.log('\n🎉 Banco de dados inicializado com sucesso!');
    
  } catch (error) {
    console.error('❌ Erro ao inicializar banco de dados:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Executar se chamado diretamente
if (require.main === module) {
  initDatabase();
}

module.exports = initDatabase;
