/**
 * Script para inserir dados de teste no banco de dados
 * Execute com: npm run test-data
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

async function insertTestData() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'jucie1805',
      database: process.env.DB_NAME || 'caixa_db'
    });

    console.log('🔌 Conectado ao MySQL...');

    // Limpar dados antigos (opcional)
    // await connection.query('DELETE FROM lancamentos');
    // console.log('🗑️  Dados antigos removidos');

    // Inserir dados de teste
    const hoje = new Date().toISOString().split('T')[0];
    const ontem = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    const testData = [
      {
        data: hoje,
        fornecedor: 'Fornecedor A',
        nome: 'João Silva',
        contato: '11999999999',
        endereco: 'Rua A, 123',
        aparelho: 'Celular',
        descricao: 'Tela quebrada',
        preco: 50.00,
        mao_obra: 100.00,
        valor_total: 150.00,
        entrada: 100.00,
        restante: 50.00
      },
      {
        data: hoje,
        fornecedor: 'Fornecedor B',
        nome: 'Maria Santos',
        contato: '11988888888',
        endereco: 'Avenida B, 456',
        aparelho: 'Notebook',
        descricao: 'Bateria com defeito',
        preco: 150.00,
        mao_obra: 80.00,
        valor_total: 230.00,
        entrada: 150.00,
        restante: 80.00
      },
      {
        data: ontem,
        fornecedor: 'Fornecedor A',
        nome: 'Pedro Oliveira',
        contato: '11977777777',
        endereco: 'Rua C, 789',
        aparelho: 'Tablet',
        descricao: 'Não carrega',
        preco: 80.00,
        mao_obra: 60.00,
        valor_total: 140.00,
        entrada: 140.00,
        restante: 0.00
      }
    ];

    for (const data of testData) {
      await connection.query(
        `INSERT INTO lancamentos 
        (data, fornecedor, nome, contato, endereco, aparelho, descricao, preco, mao_obra, valor_total, entrada, restante) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.data, data.fornecedor, data.nome, data.contato, data.endereco,
          data.aparelho, data.descricao, data.preco, data.mao_obra,
          data.valor_total, data.entrada, data.restante
        ]
      );
    }

    console.log('✅ ' + testData.length + ' registros de teste inseridos com sucesso!');
    console.log('📅 Registros adicionados para hoje e ontem');

    // Listar dados inseridos
    const [rows] = await connection.query('SELECT * FROM lancamentos ORDER BY data DESC LIMIT 5');
    console.log('\n📋 Últimos 5 registros:');
    rows.forEach((row, idx) => {
      const entrada = parseFloat(row.entrada) || 0;
      console.log(`${idx + 1}. ${row.data} - ${row.nome} - R$ ${entrada.toFixed(2)}`);
    });

    await connection.end();
  } catch (error) {
    console.error('❌ Erro:', error.message);
    process.exit(1);
  }
}

insertTestData();
