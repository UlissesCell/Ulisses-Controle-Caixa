# CHECKLIST DE DIAGNÓSTICO - Relatório Diário Não Funciona

## ✅ Verificações Necessárias

### 1️⃣ Servidor Node.js Está Rodando?
```bash
# No terminal, execute:
npm start
```
- ✓ Deve ver: "🚀 Servidor rodando na porta 3000"
- ✗ Se der erro de porta em uso, algo já está rodando na 3000

### 2️⃣ Banco de Dados Existe?
```bash
# Execute:
npm run init-db
```
- ✓ Deve criar/verificar banco `caixa_db`
- ✗ Se der erro, MySQL não está rodando ou credenciais estão erradas

### 3️⃣ Há Dados no Banco?
```bash
# Para adicionar dados de teste:
npm run test-data
```
- ✓ Deve inserir 3 registros de exemplo
- Se não houver dados, o relatório mostrará "Nenhum lançamento"

### 4️⃣ Verificar via Diagnóstico
1. Abra: `Assistência/Relatorios/teste-debug.html`
2. Clique em "Testar API" - deve retornar status "ok"
3. Clique em "Listar Lançamentos" - deve mostrar registros
4. Clique em "Testar Resumo" - deve calcular totais

---

## 🔧 Problemas Comuns

### Problema: "Erro ao conectar ao servidor"
**Causa**: Servidor não está rodando ou está em outra porta

**Solução**:
```bash
# Terminal 1: Iniciar servidor
npm start

# Terminal 2: Testar
curl http://localhost:3000/api/lancamentos
```

### Problema: "Nenhum lançamento para a data selecionada"
**Causa**: Não há registros no banco ou a data não corresponde

**Solução**:
```bash
npm run test-data
```
Isso vai adicionar registros para hoje e ontem.

### Problema: "Erro 404 ao buscar /api/lancamentos"
**Causa**: A rota não está registrada no servidor

**Solução**:
1. Verifique `server.js` - deve ter: `app.use('/api/lancamentos', lancamentosRoutes);`
2. Verifique `routes/lancamentos.js` - deve exportar: `module.exports = router;`

### Problema: Tabela vazia mas sem mensagem de erro
**Causa**: Os elementos do DOM não estão sendo encontrados

**Solução**:
1. Abra o DevTools (F12)
2. Vá em "Console"
3. Procure por erros em vermelho
4. Verifique se `#tabelaRelatorio tbody` existe no HTML

---

## 📋 Checklist Final

- [ ] MySQL está rodando
- [ ] `.env` tem credenciais corretas
- [ ] `npm run init-db` foi executado com sucesso
- [ ] `npm start` está rodando em outro terminal
- [ ] `npm run test-data` foi executado
- [ ] `teste-debug.html` mostra "✓ API respondendo"
- [ ] `teste-debug.html` mostra lançamentos listados
- [ ] Abrindo `relatorio-diario.html` carrega os dados
- [ ] Selecionando uma data mostra os registros

---

## 🚀 Próximos Passos

1. Crie dados via `caixa.html` (adicione alguns lançamentos)
2. Abra `relatorio-diario.html`
3. Selecione uma data e clique "Gerar"
4. Os registros devem aparecer na tabela

Se ainda não funcionar, abra o DevTools (F12) em `relatorio-diario.html`:
- Vá na aba "Network" 
- Selecione uma data
- Procure por requisições GET para `/api/lancamentos`
- Verifique se retorna os dados
