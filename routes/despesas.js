const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET - Listar todas as despesas
router.get('/', async (req, res) => {
  try {
    const despesas = await db.query('SELECT * FROM despesas ORDER BY data DESC');
    res.json(despesas);
  } catch (error) {
    console.error('Erro ao listar despesas:', error);
    res.status(500).json({ error: 'Erro ao buscar despesas' });
  }
});

// GET - Buscar despesa por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const despesas = await db.query('SELECT * FROM despesas WHERE id = ?', [id]);
    
    if (despesas.length === 0) {
      return res.status(404).json({ error: 'Despesa não encontrada' });
    }
    
    res.json(despesas[0]);
  } catch (error) {
    console.error('Erro ao buscar despesa:', error);
    res.status(500).json({ error: 'Erro ao buscar despesa' });
  }
});

// POST - Criar nova despesa
router.post('/', async (req, res) => {
  try {
    const { data, descricao, fornecedor, valor } = req.body;

    if (!data || !descricao || !valor) {
      return res.status(400).json({ error: 'Data, descrição e valor são obrigatórios' });
    }

    const sql = `
      INSERT INTO despesas (data, descricao, fornecedor, valor)
      VALUES (?, ?, ?, ?)
    `;

    const params = [
      data,
      descricao,
      fornecedor || null,
      parseFloat(valor) || 0
    ];

    const result = await db.query(sql, params);
    res.status(201).json({ 
      id: result.insertId,
      message: 'Despesa criada com sucesso'
    });
  } catch (error) {
    console.error('Erro ao criar despesa:', error);
    res.status(500).json({ error: 'Erro ao criar despesa' });
  }
});

// PUT - Atualizar despesa
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, descricao, fornecedor, valor } = req.body;

    const existing = await db.query('SELECT * FROM despesas WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Despesa não encontrada' });
    }

    const sql = `
      UPDATE despesas 
      SET data = ?, descricao = ?, fornecedor = ?, valor = ?
      WHERE id = ?
    `;

    const params = [
      data || existing[0].data,
      descricao || existing[0].descricao,
      fornecedor !== undefined ? fornecedor : existing[0].fornecedor,
      valor !== undefined ? parseFloat(valor) : existing[0].valor,
      id
    ];

    await db.query(sql, params);
    res.json({ message: 'Despesa atualizada com sucesso' });
  } catch (error) {
    console.error('Erro ao atualizar despesa:', error);
    res.status(500).json({ error: 'Erro ao atualizar despesa' });
  }
});

// DELETE - Excluir despesa
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await db.query('DELETE FROM despesas WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Despesa não encontrada' });
    }
    
    res.json({ message: 'Despesa excluída com sucesso' });
  } catch (error) {
    console.error('Erro ao excluir despesa:', error);
    res.status(500).json({ error: 'Erro ao excluir despesa' });
  }
});

module.exports = router;
