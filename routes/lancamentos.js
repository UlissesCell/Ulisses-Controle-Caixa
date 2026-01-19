const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET - Listar todos os lançamentos
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    
    let sql = 'SELECT * FROM lancamentos';
    let params = [];
    
    if (search) {
      sql += ` WHERE 
        nome LIKE ? OR 
        fornecedor LIKE ? OR 
        aparelho LIKE ? OR 
        descricao LIKE ? OR 
        contato LIKE ? OR 
        endereco LIKE ? OR
        DATE_FORMAT(data, '%d/%m/%Y') LIKE ?
      `;
      const searchTerm = `%${search}%`;
      params = [searchTerm, searchTerm, searchTerm, searchTerm, searchTerm, searchTerm, searchTerm];
    }
    
    sql += ' ORDER BY data DESC';
    
    const lancamentos = await db.query(sql, params);
    res.json(lancamentos);
  } catch (error) {
    console.error('Erro ao listar lançamentos:', error);
    res.status(500).json({ error: 'Erro ao buscar lançamentos' });
  }
});

// GET - Buscar lançamento por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const lancamentos = await db.query('SELECT * FROM lancamentos WHERE id = ?', [id]);
    
    if (lancamentos.length === 0) {
      return res.status(404).json({ error: 'Lançamento não encontrado' });
    }
    
    res.json(lancamentos[0]);
  } catch (error) {
    console.error('Erro ao buscar lançamento:', error);
    res.status(500).json({ error: 'Erro ao buscar lançamento' });
  }
});

// POST - Criar novo lançamento
router.post('/', async (req, res) => {
  try {
    const {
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
      restante
    } = req.body;

    // Validar campos obrigatórios
    if (!data) {
      return res.status(400).json({ error: 'Data é obrigatória' });
    }

    // Calcular valor_total e restante se não fornecidos
    const precoValue = parseFloat(preco) || 0;
    const maoObraValue = parseFloat(mao_obra) || 0;
    const entradaValue = parseFloat(entrada) || 0;
    const valorTotal = valor_total || (precoValue + maoObraValue);
    const restanteValue = restante || (valorTotal - entradaValue);

    const sql = `
      INSERT INTO lancamentos 
      (data, fornecedor, nome, contato, endereco, aparelho, descricao, preco, mao_obra, valor_total, entrada, restante)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const params = [
      data,
      fornecedor || null,
      nome || null,
      contato || null,
      endereco || null,
      aparelho || null,
      descricao || null,
      precoValue,
      maoObraValue,
      valorTotal,
      entradaValue,
      restanteValue
    ];

    const result = await db.query(sql, params);
    res.status(201).json({ 
      id: result.insertId,
      message: 'Lançamento criado com sucesso'
    });
  } catch (error) {
    console.error('Erro ao criar lançamento:', error);
    res.status(500).json({ error: 'Erro ao criar lançamento' });
  }
});

// PUT - Atualizar lançamento
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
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
      restante
    } = req.body;

    // Verificar se o lançamento existe
    const existing = await db.query('SELECT * FROM lancamentos WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Lançamento não encontrado' });
    }

    // Calcular valores se necessário
    const precoValue = parseFloat(preco) !== undefined ? parseFloat(preco) : existing[0].preco;
    const maoObraValue = parseFloat(mao_obra) !== undefined ? parseFloat(mao_obra) : existing[0].mao_obra;
    const entradaValue = parseFloat(entrada) !== undefined ? parseFloat(entrada) : existing[0].entrada;
    const valorTotal = valor_total || (precoValue + maoObraValue);
    const restanteValue = restante || (valorTotal - entradaValue);

    const sql = `
      UPDATE lancamentos 
      SET data = ?, fornecedor = ?, nome = ?, contato = ?, endereco = ?, 
          aparelho = ?, descricao = ?, preco = ?, mao_obra = ?, valor_total = ?, 
          entrada = ?, restante = ?
      WHERE id = ?
    `;

    const params = [
      data || existing[0].data,
      fornecedor !== undefined ? fornecedor : existing[0].fornecedor,
      nome !== undefined ? nome : existing[0].nome,
      contato !== undefined ? contato : existing[0].contato,
      endereco !== undefined ? endereco : existing[0].endereco,
      aparelho !== undefined ? aparelho : existing[0].aparelho,
      descricao !== undefined ? descricao : existing[0].descricao,
      precoValue,
      maoObraValue,
      valorTotal,
      entradaValue,
      restanteValue,
      id
    ];

    await db.query(sql, params);
    res.json({ message: 'Lançamento atualizado com sucesso' });
  } catch (error) {
    console.error('Erro ao atualizar lançamento:', error);
    res.status(500).json({ error: 'Erro ao atualizar lançamento' });
  }
});

// DELETE - Excluir lançamento
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await db.query('DELETE FROM lancamentos WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Lançamento não encontrado' });
    }
    
    res.json({ message: 'Lançamento excluído com sucesso' });
  } catch (error) {
    console.error('Erro ao excluir lançamento:', error);
    res.status(500).json({ error: 'Erro ao excluir lançamento' });
  }
});

// GET - Resumo (entradas, saídas, saldo)
router.get('/resumo/geral', async (req, res) => {
  try {
    const sql = `
      SELECT 
        COALESCE(SUM(entrada), 0) as total_entradas,
        COALESCE(SUM(mao_obra), 0) as total_saidas,
        COALESCE(SUM(entrada), 0) - COALESCE(SUM(mao_obra), 0) as saldo
      FROM lancamentos
    `;
    
    const result = await db.query(sql);
    res.json(result[0]);
  } catch (error) {
    console.error('Erro ao buscar resumo:', error);
    res.status(500).json({ error: 'Erro ao buscar resumo' });
  }
});

module.exports = router;
