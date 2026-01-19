const express = require("express");
const router = express.Router();
const db = require("../db");

/* ===============================
   🔹 GET – LISTAR TODOS
================================ */
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM lancamentos ORDER BY data DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

/* ===============================
   🔹 GET – POR ID
================================ */
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM lancamentos WHERE id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Lançamento não encontrado" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ===============================
   🔹 POST – CRIAR
================================ */
router.post("/", async (req, res) => {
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

    const [result] = await db.query(
      `INSERT INTO lancamentos
      (data, fornecedor, nome, contato, endereco, aparelho, descricao,
       preco, mao_obra, valor_total, entrada, restante)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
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
      ]
    );

    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ===============================
   🔹 PUT – ATUALIZAR
================================ */
router.put("/:id", async (req, res) => {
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

    await db.query(
      `UPDATE lancamentos SET
        data = ?, fornecedor = ?, nome = ?, contato = ?, endereco = ?,
        aparelho = ?, descricao = ?, preco = ?, mao_obra = ?,
        valor_total = ?, entrada = ?, restante = ?
      WHERE id = ?`,
      [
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
        req.params.id
      ]
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ===============================
   🔹 DELETE – EXCLUIR
================================ */
router.delete("/:id", async (req, res) => {
  try {
    await db.query(
      "DELETE FROM lancamentos WHERE id = ?",
      [req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
